// Smoke: node cdp_smoke.mjs "<baseUrl>/?map=<id>&ui=off&probe=1" <outJson> [maxWaveWaitSec=120]
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const url = process.argv[2];
const outJson = process.argv[3] || '';
const maxWaveWait = Number(process.argv[4] || 120);
const PORT = 9200 + Math.floor(Math.random() * 400);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const chrome = spawn('chromium', [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist', '--window-size=1024,576', '--hide-scrollbars',
  '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows',
  '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required',
  `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/cdp-smoke-' + PORT, 'about:blank'
], { stdio: ['ignore', 'ignore', 'ignore'] });

async function getWs() {
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const p = list.find(t => t.type === 'page');
      if (p) return p.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('no devtools target');
}
const ws = new WebSocket(await getWs());
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pending = new Map();
const events = { console: [], exceptions: [], failed: [], statuses: {} };
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id); pending.delete(m.id);
    m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result);
    return;
  }
  if (m.method === 'Runtime.consoleAPICalled') {
    events.console.push({ type: m.params.type, text: m.params.args.map(a => a.value ?? a.description ?? a.type).join(' ').slice(0, 300) });
  } else if (m.method === 'Runtime.exceptionThrown') {
    const d = m.params.exceptionDetails;
    events.exceptions.push((d.exception && (d.exception.description || d.exception.value)) || d.text);
  } else if (m.method === 'Network.responseReceived') {
    const r = m.params.response;
    events.statuses[r.status] = (events.statuses[r.status] || 0) + 1;
    if (r.status >= 400) events.failed.push(r.status + ' ' + r.url);
  } else if (m.method === 'Network.loadingFailed') {
    events.failed.push('LOADFAIL ' + m.params.errorText);
  }
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++id; pending.set(i, { resolve, reject });
  ws.send(JSON.stringify({ id: i, method, params }));
});
async function ev(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) return { __err: r.exceptionDetails.text + ' ' + ((r.exceptionDetails.exception || {}).description || '') };
  return r.result.value;
}
async function key(type, k, code, kc) {
  await send('Input.dispatchKeyEvent', { type, key: k, code, windowsVirtualKeyCode: kc, nativeVirtualKeyCode: kc });
}

await send('Runtime.enable'); await send('Page.enable'); await send('Network.enable');
await send('Page.navigate', { url });

let ready = null;
for (let i = 0; i < 120; i++) {
  await sleep(300);
  ready = await ev(`(() => {
    if (!window.__awmp) return null;
    const M = window.__awmp.map();
    if (!M || !M.id) return null;
    const mod = window.__MAP_MODULES__ && window.__MAP_MODULES__[M.id];
    return { state: window.__awmp.getState(), mapId: M.id, mapVer: M.version, mapSha: M.sha,
      obstacles: (M.obstacles || []).length, hasBuild: !!(mod && mod.build),
      zones: mod ? mod.data.play.spawnZones.map(z => z.name + ':' + z.weight) : [],
      spawn: mod ? mod.data.play.playerSpawn : null,
      hit: window.__awmp.hitTargets().length, calls: window.__awmp.renderer.info.render.calls,
      tris: window.__awmp.renderer.info.render.triangles };
  })()`);
  if (ready && ready.calls > 0) break;
}
await sleep(1200);

const removedLaunch = await ev(`(() => { const l = document.getElementById('launch'); if (l) l.remove(); document.body.classList.remove('booting'); return true; })()`);
await sleep(400);
const ctaInfo = await ev(`(() => { const b = document.querySelector('#screens #cta'); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width/2, y: r.top + r.height/2, w: r.width, h: r.height, text: b.textContent.trim().slice(0,40) }; })()`);
let clicked = false;
if (ctaInfo && ctaInfo.w > 0) {
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: ctaInfo.x, y: ctaInfo.y });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: ctaInfo.x, y: ctaInfo.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: ctaInfo.x, y: ctaInfo.y, button: 'left', clickCount: 1 });
  clicked = true;
}
await sleep(1500);
const afterClick = await ev(`({ state: __awmp.getState(), pos: [__awmp.player.pos.x, __awmp.player.pos.z], yaw: __awmp.player.yaw })`);

// move forward (W) 1.5s real time
const p0 = await ev(`[__awmp.player.pos.x, __awmp.player.pos.z]`);
await key('keyDown', 'w', 'KeyW', 87);
await sleep(1500);
await key('keyUp', 'w', 'KeyW', 87);
await sleep(300);
const p1 = await ev(`[__awmp.player.pos.x, __awmp.player.pos.z]`);
const moved = p0 && p1 ? Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) : -1;

// fire
const ammo0 = await ev(`(document.getElementById('ammoN') || {}).textContent || ''`);
const fireRes = await ev(`(() => { try { const r = (window.__awmp.fire && window.__awmp.fire()); return r === undefined ? 'undefined' : JSON.stringify(r); } catch (e) { return 'ERR ' + e; } })()`);
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 512, y: 288, button: 'left', clickCount: 1 });
await sleep(250);
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 512, y: 288, button: 'left', clickCount: 1 });
await sleep(300);
const ammo1 = await ev(`(document.getElementById('ammoN') || {}).textContent || ''`);

// wait for wave 1
let wave = null; const waveTimeline = [];
const t0 = Date.now();
for (let k = 0; k < Math.ceil(maxWaveWait / 2); k++) {
  await sleep(2000);
  wave = await ev(`({ state: __awmp.getState(), title: (document.getElementById('wtTitle')||{}).textContent||'', sub: (document.getElementById('wtSub')||{}).textContent||'', ammo: (document.getElementById('ammoN')||{}).textContent||'', hp: __awmp.player.hp })`);
  waveTimeline.push({ t: ((Date.now() - t0) / 1000).toFixed(0), ...wave });
  if (wave && wave.state === 'playing' && /(Left|剩)/.test(wave.sub || '') && !/Standby/.test(wave.sub || '')) break;
}

const out = {
  url, ready, removedLaunch, ctaFound: !!ctaInfo, ctaInfo, clicked, afterClick,
  move: { p0, p1, distance: moved },
  fire: { ammo0, ammo1, fireReturn: fireRes },
  waveFirst: wave, waveTimelineFirst3: waveTimeline.slice(0, 3), waveTimelineLast: waveTimeline.slice(-2),
  errors: events.exceptions.slice(0, 10),
  consoleErrors: events.console.filter(c => c.type === 'error').slice(0, 10),
  failedRequests: events.failed.slice(0, 10),
  statuses: events.statuses,
};
if (outJson) writeFileSync(outJson, JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
ws.close(); chrome.kill('SIGKILL'); process.exit(0);

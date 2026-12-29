// View captures: node cdp_shots.mjs "<baseUrl>/?map=<id>&ui=off&probe=1" <outDir> <prefix> <viewsJson>
// 960x540 PNG per view, HUD hidden (all body children except #c display:none), crisp pixelRatio 1.
import { spawn } from 'node:child_process';
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';

const url = process.argv[2];
const outDir = process.argv[3];
const prefix = process.argv[4] || 'unfinished_view';
const viewsFile = process.argv[5] || '';
if (!viewsFile) { console.error('usage: node cdp_shots.mjs <url> <outDir> <prefix> <viewsJson>'); process.exit(1); }
const VIEWS = JSON.parse(readFileSync(viewsFile, 'utf8'));   // [{name,x,z,yaw,pitch}]
mkdirSync(outDir, { recursive: true });
const PORT = 9700 + Math.floor(Math.random() * 300);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const chrome = spawn('chromium', [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist', '--window-size=960,540', '--hide-scrollbars',
  '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows',
  '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required',
  `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/cdp-shot-' + PORT, 'about:blank'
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
const events = { console: [], exceptions: [], failed: [] };
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id); pending.delete(m.id);
    m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result);
    return;
  }
  if (m.method === 'Runtime.consoleAPICalled') {
    if (m.params.type === 'error') events.console.push(m.params.args.map(a => a.value ?? a.description ?? a.type).join(' ').slice(0, 300));
  } else if (m.method === 'Runtime.exceptionThrown') {
    const d = m.params.exceptionDetails;
    events.exceptions.push((d.exception && (d.exception.description || d.exception.value)) || d.text);
  } else if (m.method === 'Network.responseReceived') {
    const r = m.params.response;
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

await send('Runtime.enable'); await send('Page.enable'); await send('Network.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 960, height: 540, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });

let ready = null;
for (let i = 0; i < 120; i++) {
  await sleep(300);
  ready = await ev(`(() => {
    if (!window.__awmp) return null;
    const M = window.__awmp.map();
    if (!M || !M.id) return null;
    return { state: window.__awmp.getState(), mapId: M.id, mapVer: M.version, mapSha: M.sha,
      obstacles: (M.obstacles || []).length, hit: window.__awmp.hitTargets().length,
      calls: window.__awmp.renderer.info.render.calls, tris: window.__awmp.renderer.info.render.triangles };
  })()`);
  if (ready && ready.calls > 0) break;
}
await sleep(1200);

await ev(`(() => { const l = document.getElementById('launch'); if (l) l.remove(); document.body.classList.remove('booting'); return true; })()`);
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

// HUD off: hide every direct body child except the canvas; lock pixelRatio to 1 for crisp 960x540 frames.
const hideRes = await ev(`(() => {
  const hid = [];
  for (const el of Array.from(document.body.children)) { if (el.id !== 'c') { el.style.display = 'none'; hid.push(el.id || el.tagName); } }
  const c = document.getElementById('c'); if (c) c.style.display = 'block';
  const r = __awmp.renderer; const orig = r.setPixelRatio.bind(r); orig(1); r.setSize(window.innerWidth, window.innerHeight, false); r.setPixelRatio = () => {};
  return { hid, inner: [window.innerWidth, window.innerHeight], pr: r.getPixelRatio(), buf: [c.width, c.height] };
})()`);

// wait 3 rAF frames helper runs in page
const waitFrames = `(n) => new Promise(res => { let k = 0; const f = () => { if (++k >= n) res(true); else requestAnimationFrame(f); }; requestAnimationFrame(f); })`;
await ev(`window.__shotWait = ${waitFrames}; true;`);
await ev(`window.__shotWait(3)`);

const stats = await ev(`(() => {
  const A = window.__awmp, S = A.scene, R = A.renderer;
  let meshes = 0, inst = 0, points = 0, lines = 0, lights = 0, ptLights = 0;
  let tris = 0, instTris = 0;
  const mats = new Set(), geos = new Set(), texs = new Set();
  S.traverse(o => {
    if (o.isLight) { lights++; if (o.isPointLight) ptLights++; }
    if (o.isPoints) points++;
    if (o.isLine || o.isLineSegments) lines++;
    const g = o.geometry;
    if (g) {
      geos.add(g);
      const n = g.index ? g.index.count / 3 : (g.attributes && g.attributes.position ? g.attributes.position.count / 3 : 0);
      if (o.isInstancedMesh) { inst++; instTris += n * o.count; }
      else if (o.isMesh) { meshes++; tris += n; }
    }
    const m = o.material;
    if (m) {
      const ms = Array.isArray(m) ? m : [m];
      for (const one of ms) {
        mats.add(one);
        for (const k of ['map', 'emissiveMap', 'alphaMap', 'bumpMap', 'roughnessMap', 'normalMap']) if (one[k]) texs.add(one[k]);
      }
    }
  });
  return { state: A.getState(), calls: R.info.render.calls, renderTris: R.info.render.triangles,
    meshes, instancedMeshes: inst, instTris: Math.round(instTris), meshTris: Math.round(tris),
    points, lines, lights, pointLightsInScene: ptLights,
    materials: mats.size, geometries: geos.size, texturesOnMaterials: texs.size,
    memTextures: R.info.memory.textures, memGeometries: R.info.memory.geometries, programs: R.info.programs ? R.info.programs.length : -1,
    hitTargets: A.hitTargets().length, obstacles: (A.map().obstacles || []).length };
})()`);

const shots = [];
for (const v of VIEWS) {
  const set = await ev(`(() => {
    const p = __awmp.player;
    p.pos.x = ${v.x}; p.pos.z = ${v.z}; p.vel.x = 0; p.vel.z = 0; p.y = 0;
    p.yaw = ${v.yaw}; p.pitch = ${v.pitch}; p.bobAmt = 0; p.shake = 0;
    return true;
  })()`);
  await ev(`window.__shotWait(3)`);
  await sleep(900);
  await ev(`window.__shotWait(1)`);
  const pose = await ev(`({ pos: [__awmp.player.pos.x, __awmp.player.pos.z, __awmp.player.y], yaw: __awmp.player.yaw, pitch: __awmp.player.pitch, cam: [__awmp.camera.position.x, __awmp.camera.position.y, __awmp.camera.position.z] })`);
  const cap = await send('Page.captureScreenshot', { format: 'png' });
  const file = `${outDir}/${prefix}_${v.name}.png`;
  writeFileSync(file, Buffer.from(cap.data, 'base64'));
  shots.push({ name: v.name, file, pose, bytes: Buffer.from(cap.data, 'base64').length });
}

const out = { url, ready, ctaInfo, clicked, afterClick, hideRes, stats, shots,
  errors: events.exceptions.slice(0, 10), consoleErrors: events.console.slice(0, 10), failedRequests: events.failed.slice(0, 10) };
writeFileSync(`${outDir}/${prefix}_shots.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify({ ready, clicked, afterClick, hideRes, stats, shots: shots.map(s => ({ name: s.name, bytes: s.bytes, pose: s.pose })), errors: out.errors, consoleErrors: out.consoleErrors, failedRequests: out.failedRequests }, null, 2));
ws.close(); chrome.kill('SIGKILL'); process.exit(0);

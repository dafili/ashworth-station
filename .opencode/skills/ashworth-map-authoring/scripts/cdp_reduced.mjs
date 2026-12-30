// reduced-effects toggle check: node cdp_reduced.mjs "<baseUrl>/?map=<id>&ui=off&probe=1" <outDir> [x z yaw pitch]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
const POSE = { x: +(process.argv[4] ?? 0), z: +(process.argv[5] ?? 14.8), yaw: +(process.argv[6] ?? 0), pitch: +(process.argv[7] ?? 0.02) };

const url = process.argv[2];
const outDir = process.argv[3];
mkdirSync(outDir, { recursive: true });
const PORT = 9600 + Math.floor(Math.random() * 200);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const chrome = spawn('chromium', [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist', '--window-size=960,540', '--hide-scrollbars',
  '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows',
  '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required',
  `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/cdp-red-' + PORT, 'about:blank'
], { stdio: ['ignore', 'ignore', 'ignore'] });
async function getWs() {
  for (let i = 0; i < 80; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const p = l.find(t => t.type === 'page'); if (p) return p.webSocketDebuggerUrl; } catch {}
    await sleep(200);
  }
  throw new Error('no devtools target');
}
const ws = new WebSocket(await getWs());
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pending = new Map();
const errors = []; const consoleErrors = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result); return; }
  if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; errors.push((d.exception && (d.exception.description || d.exception.value)) || d.text); }
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') consoleErrors.push(m.params.args.map(a => a.value ?? a.description ?? a.type).join(' ').slice(0, 300));
};
const send = (method, params = {}) => new Promise((resolve, reject) => { const i = ++id; pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); });
async function ev(expr) { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) return { __err: r.exceptionDetails.text + ' ' + ((r.exceptionDetails.exception || {}).description || '') }; return r.result.value; }
const shot = async (name) => { const cap = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${outDir}/${name}.png`, Buffer.from(cap.data, 'base64')); };

await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 960, height: 540, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });
for (let i = 0; i < 120; i++) { await sleep(300); const ok = await ev(`!!(window.__awmp && __awmp.map && __awmp.map().id && __awmp.renderer.info.render.calls>0)`); if (ok === true) break; }
await sleep(1000);
await ev(`(() => { const l = document.getElementById('launch'); if (l) l.remove(); document.body.classList.remove('booting'); return true; })()`);
await sleep(400);
const c = await ev(`(() => { const b = document.querySelector('#screens #cta'); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width/2, y: r.top + r.height/2, w: r.width }; })()`);
if (c && c.w > 0) { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y }); await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: c.x, y: c.y, button: 'left', clickCount: 1 }); await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: c.x, y: c.y, button: 'left', clickCount: 1 }); }
await sleep(1500);
await ev(`(() => {
  for (const el of Array.from(document.body.children)) if (el.id !== 'c') el.style.display = 'none';
  const r = __awmp.renderer; const orig = r.setPixelRatio.bind(r); orig(1); r.setSize(innerWidth, innerHeight, false); r.setPixelRatio = () => {};
  const p = __awmp.player; p.pos.x = ${POSE.x}; p.pos.z = ${POSE.z}; p.vel.x = 0; p.vel.z = 0; p.yaw = ${POSE.yaw}; p.pitch = ${POSE.pitch}; window.__shotWait = (n) => new Promise(res => { let k = 0; const f = () => { if (++k >= n) res(true); else requestAnimationFrame(f); }; requestAnimationFrame(f); });
  return true;
})()`);
await ev(`window.__shotWait(4)`); await sleep(900); await ev(`window.__shotWait(1)`);
await shot('reduced_off');
const offInfo = await ev(`({ state: __awmp.getState(), calls: __awmp.renderer.info.render.calls })`);
await ev(`document.body.classList.add('reduced-effects'); true`);
await ev(`window.__shotWait(4)`); await sleep(900); await ev(`window.__shotWait(1)`);
await shot('reduced_on');
const onInfo = await ev(`({ state: __awmp.getState(), cls: document.body.className, calls: __awmp.renderer.info.render.calls })`);
await ev(`document.body.classList.remove('reduced-effects'); true`);
await ev(`window.__shotWait(4)`); await sleep(900); await ev(`window.__shotWait(1)`);
await shot('reduced_back');
const backInfo = await ev(`({ state: __awmp.getState(), cls: document.body.className, calls: __awmp.renderer.info.render.calls })`);
console.log(JSON.stringify({ offInfo, onInfo, backInfo, errors, consoleErrors }, null, 2));
ws.close(); chrome.kill('SIGKILL'); process.exit(0);

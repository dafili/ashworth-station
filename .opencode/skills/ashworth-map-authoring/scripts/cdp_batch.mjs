// Batch map-entry regression: node cdp_batch.mjs <baseUrl> <outJson> <id1,id2,...>
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const base = process.argv[2];
const outJson = process.argv[3];
const ids = process.argv[4].split(',');
const PORT = 9500 + Math.floor(Math.random() * 300);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const chrome = spawn('chromium', [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist', '--window-size=960,540', '--hide-scrollbars',
  '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding',
  `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/cdp-batch-' + PORT, 'about:blank'
], { stdio: ['ignore', 'ignore', 'ignore'] });

async function getWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const p = list.find(t => t.type === 'page');
      if (p) return p.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('no target');
}
const ws = new WebSocket(await getWs());
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0;
const pending = new Map();
let cur = null;
const resetCur = () => { cur = { errors: [], consoleErrors: [], failed: [], statuses: {} }; };
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const p = pending.get(msg.id); pending.delete(msg.id);
    msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result);
    return;
  }
  if (!cur) return;
  if (msg.method === 'Runtime.consoleAPICalled') {
    if (msg.params.type === 'error') cur.consoleErrors.push(msg.params.args.map(a => a.value ?? a.description ?? a.type).join(' ').slice(0, 300));
  } else if (msg.method === 'Runtime.exceptionThrown') {
    const d = msg.params.exceptionDetails;
    cur.errors.push((d.exception && (d.exception.description || d.exception.value)) || d.text);
  } else if (msg.method === 'Network.responseReceived') {
    const r = msg.params.response;
    cur.statuses[r.status] = (cur.statuses[r.status] || 0) + 1;
    if (r.status >= 400) cur.failed.push(r.status + ' ' + r.url);
  } else if (msg.method === 'Network.loadingFailed') {
    cur.failed.push('LOADFAIL ' + msg.params.errorText);
  }
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++id; pending.set(i, { resolve, reject });
  ws.send(JSON.stringify({ id: i, method, params }));
});
async function ev(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) return { __err: r.exceptionDetails.text };
  return r.result.value;
}
await send('Runtime.enable'); await send('Page.enable'); await send('Network.enable');

const results = [];
for (const mid of ids) {
  resetCur();
  await send('Page.navigate', { url: `${base}?map=${mid}&ui=off&probe=1` });
  let info = null;
  for (let i = 0; i < 80; i++) {
    await sleep(300);
    info = await ev(`(() => {
      if (!window.__awmp) return null;
      const M = window.__awmp.map && window.__awmp.map();
      if (!M || !M.id) return null;
      return { mapId: M.id, version: M.version, obstacles: (M.obstacles || []).length,
        mod: !!(window.__MAP_MODULES__ && window.__MAP_MODULES__[M.id]),
        hasBuild: !!(window.__MAP_MODULES__ && window.__MAP_MODULES__[M.id] && window.__MAP_MODULES__[M.id].build),
        calls: window.__awmp.renderer.info.render.calls, tris: window.__awmp.renderer.info.render.triangles,
        hitTargets: window.__awmp.hitTargets().length, state: window.__awmp.getState(),
        docH: document.body.scrollHeight };
    })()`);
    if (info && info.calls > 0) break;
  }
  results.push({ requested: mid, info, errors: cur.errors.slice(0, 5), consoleErrors: cur.consoleErrors.slice(0, 5), failed: cur.failed.slice(0, 10), statuses: cur.statuses });
}
writeFileSync(outJson, JSON.stringify(results, null, 2));
for (const r of results) {
  console.log(`${r.requested.padEnd(18)} -> mapId=${r.info && r.info.mapId} build=${r.info && r.info.hasBuild} obst=${r.info && r.info.obstacles} calls=${r.info && r.info.calls} err=${r.errors.length} cerr=${r.consoleErrors.length} failed=${r.failed.length}`);
}
ws.close(); chrome.kill('SIGKILL'); process.exit(0);

// hitTargets 1:1 校验：node cdp_hit_verify.mjs "<url>" <outJson> [probesJson]
// 校验内容：
//   1) hitTargets().length === obstacles.filter(h >= 0.9).length（默认约定 1:1，仅 h>=0.9 各 1 个）
//   2) 顺序与 MAP.obstacles 中 h>=0.9 的一一对应；AABB 与 obstacle 同 bounds（box: minX..maxX/y0..y0+h/minZ..maxZ；
//      circle: x,z,r/y0..y0+h）；userData.hitKind 与 kind 一致；材质不可见（material.visible === false，不增 draw call）
//   3) 每个障碍自上向下 2m 打一条射线，第一条命中必须是它自己的 hit 体（距离≈2m）
//   4) 可选 probesJson：[{name, from:[x,y,z], dir:[x,y,z], far, expect:"kind"|null}]，expect=null 表示应打空
//      （用来断言“低障碍/地面/门柱无 hit”“补上的脚手架/木笼/门洞缝能挡子弹”等）
import { spawn } from 'node:child_process';
import { writeFileSync, readFileSync } from 'node:fs';

const url = process.argv[2];
const outJson = process.argv[3] || '';
const probesFile = process.argv[4] || '';
const PROBES = probesFile ? JSON.parse(readFileSync(probesFile, 'utf8')) : [];
const PORT = 9400 + Math.floor(Math.random() * 200);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const chrome = spawn('chromium', [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist', '--window-size=1024,576', '--hide-scrollbars',
  '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows',
  '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required',
  `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/cdp-hv-' + PORT, 'about:blank'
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
let id = 0; const pending = new Map(); const errors = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result); return; }
  if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; errors.push((d.exception && (d.exception.description || d.exception.value)) || d.text); }
};
const send = (method, params = {}) => new Promise((resolve, reject) => { const i = ++id; pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); });
async function ev(expr) { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) return { __err: r.exceptionDetails.text + ' ' + ((r.exceptionDetails.exception || {}).description || '') }; return r.result.value; }

await send('Runtime.enable'); await send('Page.enable');
await send('Page.navigate', { url });
for (let i = 0; i < 120; i++) { await sleep(300); const ok = await ev(`!!(window.__awmp && __awmp.map && __awmp.map().id && __awmp.renderer.info.render.calls>0)`); if (ok === true) break; }
await sleep(800);

const res = await ev(`(() => {
  const A = window.__awmp, T = A.THREE, M = A.map();
  const H = A.hitTargets(), O = M.obstacles;
  const tall = O.filter(o => (o.h === undefined ? 2.6 : o.h) >= 0.9);
  const low = O.filter(o => (o.h === undefined ? 2.6 : o.h) < 0.9);
  const box = new T.Box3(), rc = new T.Raycaster();
  const out = { hitCount: H.length, tallCount: tall.length, lowCount: low.length,
    lowKinds: low.map(o => o.kind + ':' + o.h), allInvisibleMat: true, allMesh: true,
    aabbBad: 0, rayBad: 0, rayPass: 0, bad: [], probes: [] };
  for (let i = 0; i < H.length; i++) {
    const m = H[i], o = tall[i];
    if (!o) { out.allMesh = false; out.bad.push({ i, why: 'more hits than tall obstacles' }); break; }
    const h = o.h === undefined ? 2.6 : o.h, y0 = o.y0 || 0;
    if (!m.isMesh) out.allMesh = false;
    if (!m.material || m.material.visible !== false) out.allInvisibleMat = false;
    box.setFromObject(m);
    const exp = o.type === 'circle'
      ? [o.x - o.r, y0, o.z - o.r, o.x + o.r, y0 + h, o.z + o.r]
      : [o.minX, y0, o.minZ, o.maxX, y0 + h, o.maxZ];
    const got = [box.min.x, box.min.y, box.min.z, box.max.x, box.max.y, box.max.z];
    const dv = Math.max(...got.map((v, k) => Math.abs(v - exp[k])));
    const kindOk = m.userData.hitKind === o.kind;
    if (!kindOk || dv > 0.02) { out.aabbBad++; out.bad.push({ i, kind: o.kind, kindOk, dv: +dv.toFixed(3) }); }
    // downward ray 2m above top center
    rc.set(new T.Vector3((box.min.x + box.max.x) / 2, box.max.y + 2, (box.min.z + box.max.z) / 2), new T.Vector3(0, -1, 0));
    rc.far = 10;
    const hits = rc.intersectObjects(H, false);
    const first = hits[0];
    if (!first || first.object !== m || Math.abs(first.distance - 2) > 0.03) {
      out.rayBad++; out.bad.push({ i, kind: o.kind, ray: first ? { kind: first.object.userData.hitKind, d: +first.distance.toFixed(3) } : null });
    }
  }
  out.rayPass = H.length - out.rayBad;
  const PROBES = ${JSON.stringify(PROBES)};
  for (const p of PROBES) {
    rc.set(new T.Vector3(...p.from), new T.Vector3(...p.dir).normalize()); rc.far = p.far || 10;
    const h = rc.intersectObjects(H, false);
    const hit = h.length ? { kind: h[0].object.userData.hitKind, d: +h[0].distance.toFixed(3) } : null;
    const ok = p.expect === null ? hit === null : (!!hit && hit.kind === p.expect);
    out.probes.push({ name: p.name, expect: p.expect, hit, ok });
  }
  out.calls = A.renderer.info.render.calls; out.tris = A.renderer.info.render.triangles;
  out.sha = M.sha; out.ver = M.version;
  return out;
})()`);
if (outJson) writeFileSync(outJson, JSON.stringify(res, null, 2));
console.log(JSON.stringify(res, null, 2));
console.log('exceptions', JSON.stringify(errors));
ws.close(); chrome.kill('SIGKILL'); process.exit(0);

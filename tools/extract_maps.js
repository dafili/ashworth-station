/* tools/extract_maps.js — 把 maps/*.js 里的地图模块在沙箱里求值，导出纯 JSON。
 *
 * 为什么要跑 JS 而不是 JSON.parse：clinic.js 是 `data: DATA` + 自定义 build，
 * 还有 IIFE 里的 addNormal/document 逻辑，严格 JSON 解不出来。
 * 这里给一个最小 window/document 桩，只求模块能跑到注册那一步，随后把
 * window.__MAP_MODULES__ 原样落盘（build 函数仅记录有无，不序列化）。
 *
 * 用法：node tools/extract_maps.js            → 写 tools/mapdata.json
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const MAPS = path.join(ROOT, 'maps');
const OUT = path.join(__dirname, 'mapdata.json');

function stub() {
  const noop = () => {};
  const el = {
    style: {}, dataset: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    appendChild: noop, removeChild: noop, remove: noop, setAttribute: noop, getAttribute: () => null,
    addEventListener: noop, removeEventListener: noop, querySelector: () => null,
    querySelectorAll: () => [], getContext: () => null, getBoundingClientRect: () => ({ width: 0, height: 0 }),
    insertBefore: noop, cloneNode: () => el, focus: noop, click: noop, offsetWidth: 0, offsetHeight: 0,
    innerHTML: '', textContent: '', children: [], parentNode: null,
  };
  const documentStub = {
    body: el, documentElement: el, head: el,
    createElement: () => el, createElementNS: () => el,
    getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
    addEventListener: noop, removeEventListener: noop, readyState: 'complete',
    createTextNode: () => el, createDocumentFragment: () => el,
  };
  const sandbox = {
    window: { __MAP_MODULES__: {}, addEventListener: noop, innerWidth: 1280, innerHeight: 720 },
    document: documentStub,
    navigator: { userAgent: 'node', language: 'zh-CN' },
    MutationObserver: class { observe() {} disconnect() {} },
    requestAnimationFrame: noop, cancelAnimationFrame: noop,
    performance: { now: () => 0 },
    setTimeout: noop, clearTimeout: noop, setInterval: noop, clearInterval: noop,
    matchMedia: () => ({ matches: false, addEventListener: noop, addListener: noop }),
    console: { log: noop, warn: noop, error: noop },
  };
  sandbox.window.window = sandbox.window;
  sandbox.globalThis = sandbox;
  return sandbox;
}

function loadOne(file) {
  const code = fs.readFileSync(file, 'utf8');
  const sandbox = stub();
  sandbox.window.document = sandbox.document;
  vm.createContext(sandbox);
  try {
    vm.runInContext(code, sandbox, { filename: file, timeout: 5000 });
  } catch (e) {
    return { file: path.basename(file), error: String(e && e.message || e) };
  }
  const reg = sandbox.window.__MAP_MODULES__ || {};
  const out = [];
  for (const id of Object.keys(reg)) {
    const m = reg[id] || {};
    out.push({
      file: path.basename(file),
      id: m.id || id,
      name: m.name || '',
      version: m.version || 0,
      hasBuild: typeof m.build === 'function',
      data: m.data || null,
    });
  }
  return out.length ? out : { file: path.basename(file), error: 'no module registered' };
}

const files = fs.readdirSync(MAPS).filter((f) => f.endsWith('.js') && f !== 'catalog.js').sort();
const maps = [];
const errors = [];
for (const f of files) {
  const r = loadOne(path.join(MAPS, f));
  if (Array.isArray(r)) maps.push(...r);
  else errors.push(r);
}

/* catalog.js 是纯数组字面量，单独求值拿 size/blurb（只读展示用） */
let catalog = [];
try {
  const s = stub();
  vm.createContext(s);
  vm.runInContext(fs.readFileSync(path.join(MAPS, 'catalog.js'), 'utf8'), s, { filename: 'catalog.js' });
  catalog = (s.window.__MAP_CATALOG__ || []).map((c) => ({ id: c.id, name: c.name, size: c.size, sub: c.sub, subEn: c.subEn, blurb: c.blurb, blurbEn: c.blurbEn }));
} catch (e) {
  errors.push({ file: 'catalog.js', error: String(e && e.message || e) });
}

fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), maps, catalog, errors }, null, 1));
console.log(`maps: ${maps.length} 个 → ${OUT}`);
for (const m of maps) {
  const d = m.data || {};
  const play = d.play || {};
  console.log(
    `  ${m.id.padEnd(18)} v${m.version} build=${m.hasBuild ? 'Y' : 'n'} obstacles=${(play.obstacles || []).length} spawnZones=${(play.spawnZones || []).length} visual=${m.data && m.data.visual ? 'Y' : 'n'}`
  );
}
for (const e of errors) console.log(`  !! ${e.file}: ${e.error}`);

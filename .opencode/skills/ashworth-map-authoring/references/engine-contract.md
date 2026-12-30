# 引擎契约（index.html 与地图模块的接口）

> 行号会随引擎演进而漂移（本轮约在 3300–5020 / 7400–9400 行附近）；以函数名 / 字符串 grep 定位：`function addHit`、`const fixtures`、`const OPEN_LOT`、`const POOL`、`function updateSupermarketFX`、`window.__awmp`。

## 1. 模块注册与加载

- 地图文件是**经典脚本 IIFE**，不是 ES module；`maps/catalog.js` 列出目录，页面按需 `<script>` 注入 `maps/<id>.js`，随后读 `window.__MAP_MODULES__[id]`。
- 导出契约：
  ```js
  window.__MAP_MODULES__["<id>"] = { id: "<id>", version: <int>, data: DATA, build: function (ctx) { ... } };
  ```
- `DATA` 顶层：`{ version, id, name, env, play, visual }`。
- 握手校验（联机）：`mapId` / `mapVer` / `mapSha` 三者不一致即拒绝进入 → **数据层定稿后不得静默修改**；必须改时同步 `version++`（模块 `version` 与 `DATA.version`）。
- `mapSha`：`MAP.sha` 由引擎对 `[env, play, visual]` 做 `JSON.stringify` 后算 FNV-1a（8 位 hex）。不要手写进 DATA；用 `__awmp.map().sha` 读回。本轮 `unfinished` = `ee6fed78`。

## 2. OPEN_LOT 分支（非 ashworth-station 地图都走这里）

`const OPEN_LOT = (MAP.id !== 'ashworth-station');`

OPEN_LOT 时引擎：
1. 隐藏车站硬搭内景（world 子节点、dust、rats、express）。
2. **`hitTargets.length = 0; fixtures.length = 0; flickers/signals/rats.length = 0;`** —— 所以你的 `addHit` 与 `fixtures.push` 是干净起点。
3. 把 AmbientLight / HemisphereLight 改成读 `MAP.env.ambient` / `MAP.env.hemi`。
4. 若 `window.__MAP_MODULES__[MAP.id].build` 存在则调用，注入 `ctx`：
   ```js
   { THREE, MAP, MAT, world, fixtures, SM_FX, TAU, rand, cvs, bench, cardGeo, smFree,
     addHit, addNormal, chamferBox, mkTex,
     texAsphaltYard, texBarrelDrum, texContainerPanel, texCrateWood, texRibWall, texBackyardSky,
     texBark, texBrick, texClothPlaid, texClothStripe, texConcretePath, texFlowerBush,
     texFoliage, texGrassTuft, texGrassYard, texGravel, texPicketFence, texPlanks, texPoolRing,
     texShingle, texShutter, texSiding, texTruckPaint, texUmbrella, texWaterRipple,
     texWornPatch, texCeilPanel, texFlagText, texFridgeGlass, texPoster, texPriceStrip,
     texProductRow, texShelfSide, texTileFloor, texAisleSign, texCardboard, texCheckoutBand,
     texFloorDecal, texFrostPane, texVentGrill, texWetFloorSign }
   ```
   （以实际文件为准，不要假设有未列出的注入；**不要**依赖 `MAT` 里不存在的键。）
5. 无 `build` 时回退“程序化空地”皮肤（不用于正式地图）。

`MAP` 由 `makeMap(data)` 生成：包含 `id/name/version/sha/bounds/enemyBounds/obstacles/spawnZones/spawn/playerSpawn/look/env/lights` 等。`play` 中常用字段：
- `playerBounds` / `enemyBounds`：`{minX,maxX,minZ,maxZ}`（本轮 36×34 m → `-18..18` / `-17..17`）。
- `playerSpawn`：`{x,y,z}`（y 一般 0）。
- `spawnZones`：`[{name, rect:{minX,maxX,minZ,maxZ}, weight, ...}]`。

## 3. 碰撞 vs 命中（两套独立系统）

| 系统 | 数据源 | 用途 | 谁消费 |
|---|---|---|---|
| 碰撞 | `MAP.obstacles`（box/circle） | 玩家/僵尸移动、台阶、卡位 | `MAP.clampPlayer/clampEnemy` |
| 命中 | `hitTargets[]`（THREE.Mesh） | 子弹射线、友伤、AI 视线 | `rc.intersectObjects(hitTargets,false)`、`dmTagSeen`、`dmHasLOS` |

要点：
- 碰撞常量：玩家半径 0.38、僵尸半径 0.50、STEP_UP 0.55；障碍缺省 `h=2.6`、`y0=0`。
- `addHit(m)` 仅仅 `hitTargets.push(m)`。
- **hitTargets 1:1 规则**：对 `MAP.obstacles` 中 `h >= 0.9` 的每个障碍生成 1 个不可见命中体：
  - box → `BoxGeometry(maxX-minX, h, maxZ-minZ)`，中心 `((minX+maxX)/2, y0+h/2, (minZ+maxZ)/2)`
  - circle → `CylinderGeometry(r, r, h, 14)`，中心 `(x, y0+h/2, z)`
  - 材质 `new THREE.MeshBasicMaterial({ visible: false })` 共享一份；`visible:false` 不进入 draw call；`userData.hitKind = o.kind` 便于调试。
  - 生成函数 `buildObstacleHits()` 是**全图唯一 addHit 调用点**；在 `build(ctx)` 末尾、所有 `InstancedMesh.flush()` 之后调用。
- 地面 / 门柱 / 桌面 / 低障碍（h<0.9）/ 视觉拆分件 / InstancedMesh **不加 hit**。地面不挡子弹是引擎既有行为（射线 origin 在眼高 1.68，向下打地由弹着点回退处理）。
- 校验脚本：`scripts/cdp_hit_verify.mjs`。

## 4. 灯光

- 地图只能通过 `fixtures.push({ p: Vector3|可含距离/颜色, c: 十六进制色, i: 强度, d: 距离 })`（`p` 需要是 `THREE.Vector3` 或至少带 `distanceToSquared` 与 `copy` 的对象；用 `new THREE.Vector3` 最稳）。
- 引擎固定创建 `POOL = COARSE ? 4 : 6` 个 `PointLight`，每 0.25 s 取距玩家最近的 6（4）个 fixture 生效；`prefs.reducedEffects` 时不闪烁。
- 地图内**不得** `new THREE.PointLight/SpotLight`（会绕过池化，拉高每片元开销并可能泄漏）。
- 环境光/半球光由 `data.env.ambient` / `env.hemi` 控制，`env.background` / `env.fog` 控制底色与雾（OPEN_LOT 时引擎读 `MAP.env`）。

## 5. FX（SM_FX）

引擎每帧在 `playing` 时调用 `updateSupermarketFX(dt)`：

```js
const SM_FX = { sway: [], flicker: [], dust: null, fog: null, t: 0 };
function updateSupermarketFX(dt){
  if (!SM_FX.dust) return;              // ← 关键闸门：dust 必须非空，sway/flicker 才会跑
  SM_FX.t += dt; const t = SM_FX.t;
  for (const s of SM_FX.sway) s.node.rotation.z = (s.base||0) + Math.sin(t*s.spd+s.ph)*s.amp;
  for (const f of SM_FX.flicker) { /* 随机将 mat.emissiveIntensity 在 0.1–0.45 与 1 间切换 */ }
  // 漂移 SM_FX.dust 与 SM_FX.fog 的 position 属性（每帧 needsUpdate）
}
```

地图可用的挂载方式（本轮实证）：
- `SM_FX.sway`：每个 `{ node, base, spd, ph, amp }`，引擎直接改 `node.rotation.z`；只适合单轴摆动。
- **自定义逐帧 tick**：推入一个 dummy 条目，其 `node.rotation` 用 `Object.defineProperty` 给 `z` 加 setter：
  ```js
  var node = { rotation: { z: 0 } }, _z = 0;
  Object.defineProperty(node.rotation, 'z', { get: function () { return _z; },
    set: function (v) { _z = v; if (U.tick) U.tick(); } });
  SM_FX.sway.push({ __unfinished: true, node: node, base: 0, amp: 0, spd: 0, ph: 0 });
  ```
  引擎每次写 `z` 都会调 `U.tick()`，借此驱动灯塔闪烁、积水涟漪、光柱呼吸、灯管光晕联动。
- `SM_FX.flicker.push({ t, mat, ... })`：只对 `mat.emissiveIntensity` 做随机抖动；其他联动（如 halo 透明度）在 `U.tick` 里读 `mat.emissiveIntensity` 跟随。
- `SM_FX.dust = U.dust`：`THREE.Points`（建议 80 点左右、`frustumCulled=false`、Additive Blending、`depthWrite:false`）。非空 => 引擎每帧漂移其 position。
- `SM_FX.fog`：地图一般设为 `null`。
- 构建开始先清空：`SM_FX.sway.length=0; SM_FX.flicker.length=0; SM_FX.dust=null; SM_FX.fog=null;`（避免复用已隐藏的超市 FX，本轮模块就是这么做的）。

### reduced-effects 兼容

`document.body.classList` 上的 `reduced-effects` 决定 `prefs.reducedEffects`。引擎会：
- `updatePoolGlow` 不闪烁；子弹闪光/后座/摇晃减弱；CSS 停动画。
- **但 `updateSupermarketFX` 仍会跑** → 地图必须自己冻结：

模式（本轮实现）：
- `rdn()` 读 `document.body.classList.contains('reduced-effects')`。
- `frz(state)`：为 true 时
  - `SM_FX.dust = dummyDust`（0 点 `THREE.Points`，保持 `dust` 真值以让 `U.tick` 闸门继续通过，同时引擎漂移循环 0 点无副作用）；
  - 把 flicker 条目从 `SM_FX.flicker` 移除（避免引擎改 `emissiveIntensity`）；
  - 将 beacon 亮度、光晕、积水缩放、光柱透明度、灯管强度恢复到静止值；
  - `U.tick` 开头 `if (now) return;`（但先检测状态变化再返回）。
- 为 false 时恢复 `SM_FX.dust = U.dust`、重新 push flicker、并让 `U.tick` 继续。
- 用 `new MutationObserver(...)` 监听 `body` 的 `class` 变化，侦测 `reduced-effects` 切换（`body.classList.toggle('reduced-effects')`）。

## 6. 自动化探针 `window.__awmp`

在 `?probe=1` 时暴露（仅调试用）：`map()`, `hitTargets()`, `player`, `camera`, `scene`, `renderer`, `THREE`, `weapons`, `getState()`, `fire()`, `Net`, `DM` 等。常用：
- `__awmp.map()` → `{ id, version, sha, obstacles, spawnZones, ... }`
- `__awmp.renderer.info.render.calls` / `.triangles` → draw call / 三角面回归对比
- `__awmp.player.pos` / `.yaw` / `.pitch` → 机位
- `__awmp.getState()` → 游戏状态（`playing` 等）
- `__awmp.fire()` → 开火（冒烟测试）

## 7. 不得碰的文件（验收会查 diff）

`index.html`、`tools/*`、`.github/*`、`maps/<其他地图>.js`、`zombies/*`、`characters/*`、`live.json`、`ship.sh`、`maps/README.md`。

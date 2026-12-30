# 程序化美术、灯光与 FX（阶段 2）

> 目标：一张“看起来像设计过的”夜战地图，而不是“方块加纯色”。`unfinished` 被验收方评价为“所有地图里质量最高”，核心经验：**统一的冷/暖光色脚本 + 大量低对比度污渍贴图 + 每个视觉体都有倒角与磨损 + 灯光只放在路径关键点**。

## 1. 美术方向先定三件事

1. **时间与天气**：深夜、雨停、有薄雾（`fog density 0.017`），远处城市冷蓝剪影。
2. **主色/辅色/点缀色**：
   - 主：冷灰蓝混凝土 `#7b8592`、`#74808d`、夜空 `#0b1016`；
   - 辅：泥褐 `#6a645a`、锈红 `#8e5834`；
   - 点缀：暖钠灯 `0xffb45e` / `0xffc07a`、警示琥珀 `0xd9a441`、积水反光青 `#5c6b7e`。
3. **三个“看得到的锚点”**：电梯井黑洞（视觉中心）、积水楼板反光（水平镜面）、远处塔吊/塔灯（天际线）。评审截图时先确保这三个点出现在至少 3 个视角里。

## 2. 贴图（全部 canvas 程序化）

用 `ctx.cvs(w,h)` 创建 canvas，`ctx.mkTex(canvas, repeatX, repeatY)` 转贴图（可配合 `addNormal` 做法线）。512×512 为主，天空 1024×256，小件 128/256。

通用工具函数（本轮 `p1_head.js`）：

```js
function grain(c, amt)                 // 逐像素 ± amt/2 噪点，最后统一调用，避免“干净矢量感”
function blob(x, cx, cy, r, col, a, seed)  // 不规则圆斑（污渍/水渍/锈/苔），9 点星形路径
function drip(x, px, y0, len, w, col, a)   // 自上而下的水渍/锈痕渐变
function crack(x, px, py, len, col, lw)    // 带随机游走的裂缝折线
function specks(x, w, h, n, lo, hi, a)     // 小颗粒（砂、铁屑、木屑）
```

贴图配方（每个 512² 贴图都按“底色 → 大 blob 云 → 结构缝/砖缝 → 水渍/锈迹 → 细颗粒 → grain”六步做）：
- `texWall`（混凝土立面）：底色 `#7b8592`，70 个大 blob 明暗交织，4×4 模板孔/模板锚点（`rgba(200,210,222,0.13)` 小圆），30 条深色水渍 + 10 条锈痕。
- `texSlab`（楼板）：`#74808d` + 90 blob + 800 specks + grain 9。
- `texMud`（泥地）：`#6a645a` + 120 blob + 7 个积水椭圆（`#5c6b7e`，加高光弧）+ 700 小石 + 30 砖屑 + grain 14。
- `texSky`（天空穹顶）：1024×256 垂直渐变 `#070b12 → #101a28 → #1a2839`；34 条横向云带（椭圆叠三层）；城市剪影用随机矩形楼群（可在几何里做更好）。
- 其余：砖墙（`texBrick` 注入可复用）、通风栅（`texVentGrill`）、钢筋/木方/油罐/围挡等各做 256²–512²。
- **贴图用 `NearestFilter`/`RepeatWrapping`** 按引擎 `mkTex` 默认即可；注意 `anisotropy = renderer.capabilities.getMaxAnisotropy()`（如可用）避免远处糊。

## 3. 材质

- 用 `MeshStandardMaterial`；混凝土 roughness 0.9–0.98、metalness 0.0–0.05；湿泥 roughness 0.75 + 轻微 metalness；积水 roughness 0.05–0.15、metalness 0.3–0.6（或 `MeshPhysicalMaterial` 省事）。
- 玻璃/黑窗：深色 `emissive` 略亮 + 低 opacity。
- 黑色电梯井：`MeshBasicMaterial({color:0x020305})` 内盒 + 井口边缘 `PointLight` 不现实 → 用 `emissive` 边缘条与泛光片。

## 4. 结构构建

- `ctx.chamferBox(w,h,d, r?)`（若有）或 `THREE.BoxGeometry` + 每条边倒角（用 `BoxGeometry` 缩放 + 上下叠片也行）；柱子用 `Chamfer` 或 `CylinderGeometry(r, r*1.05, h, 8)`。
- 墙体按 obstacle 生成（`kind` 分支）：
  ```js
  for (o of MAP.obstacles) {
    if (o.kind === 'perimeter-wall') bPerimeter(o);
    else if (o.kind === 'facade-wall' || o.kind === 'side-wall' || o.kind === 'north-wall') bWall(o);
    else if (o.kind === 'pillar') bPillar(o);
    ...
  }
  ```
  同时**不调用 addHit**（命中统一由 `buildObstacleHits()` 生成）。
- 重复件用 `InstancedMesh`（如 >20 个同类钢筋/木方/托盘），在 `p6_extras.js` 末尾 `for (k in X) X[k].flush()` 一次性提交；不要给 InstancedMesh 加 hit。
- **低面数意识**：总 draw call 目标 ≤ ~400（本轮 playing ~355）；同材质合并、少用独立小 mesh；移动端（COARSE）会减少灯池。
- 视觉下沉/空洞：在障碍位置放一个 `y = -2.5` 深色盒 + 井壁四片 + 底部黑面，外面用矮边/围栏遮住空隙；碰撞仍靠 obstacle 完整挡人。
- 积水：在楼板贴图上加 `PlaneGeometry` 半透明贴地片 + `MeshStandardMaterial` 低粗糙度，配 `U.tick` 缩放涟漪（0.8–1.2% 抖动）。
- 风化物：灰尘/污迹用透明黑色 `PlaneGeometry`（`depthWrite:false`, `polygonOffset`）叠在墙面；比改大贴图更省。
- 远景：天空球/穹顶（贴 `texSky` 或 `env.background`）+ 外围低模城市块 + 塔吊剪影（用 2–3 个 `BoxGeometry`/`CylinderGeometry`）。

## 5. 灯光与 fixtures

- 位置策略：主路径每 8–12 m 一盏；关键节点（入口、大厅中央、电梯井口、工棚、脚手架走廊拐角）必须有灯；总数 15–25 个 fixtures（引擎只激活最近 6 盏，但切换时不要出现整段黑区）。
- 典型强度：大面积冷色补光 `i: 18–45, d: 22–28`；暖钠灯 `i: 20–35, d: 14–18`；小点（工棚灯、危险警示灯）`i: 6–14, d: 8–12`。
- 每个 fixture 都要配视觉载体：灯罩 mesh（自发光材质）+ 小光晕 sprite/片（`U.beams` / `U.flick`）+ 可选光锥（`ConeGeometry` 半透明自适应叠加）。
- 灯管：用细长 `BoxGeometry` + `emissive` 材质，推入 `SM_FX.flicker` 做随机频闪。
- 警示灯塔（beacon）：红色小球 + halo，`U.tick` 里按 `sin` 做 0.5–2.4 的 `emissiveIntensity` 呼吸。
- `reduced-effects` 下：所有呼吸/频闪冻结到静止值，光柱/光晕不闪（见 `engine-contract.md` §5）。
- 不要在地图里创建灯对象；全部走 `fixtures`。

## 6. FX 清单（`unfinished` 实现）

- 尘埃：`U.dust` = 80 点 `THREE.Points`（位置在 34×32×3.2 盒子内随机），`size 0.16, color 0xbccadc, opacity .22, AdditiveBlending, depthWrite:false, frustumCulled:false`。
- 灯塔闪烁：`U.beacons[]`（mat + halo + e0/h0）。
- 积水涟漪：`U.puddles[]`（o.scale + sx/sz + ph）。
- 光柱呼吸：`U.beams[]`（mat + base）。
- 灯管频闪联动：`U.flick[]`（mat + halo + base，halo opacity 跟随 `mat.emissiveIntensity`）。
- 挂载：dummy sway 条目 → `U.tick()`；`SM_FX.dust = U.dust`；`SM_FX.flicker.push(tubeRow)`；`MutationObserver(body class)` → `frz(rdn())`；`frz(true)` 时把 `SM_FX.dust` 换成 0 点 dummy 并移除 flicker（保持 tick 存活但不漂移/不闪烁）。

## 7. 代码拼装（parts 流水线）

- `parts/p1_head.js`、`data_line.txt`、`p2_tex.js`、`p3_build_a.js`、`p4_structural.js`、`p5a_props.js`、`p5b_props.js`、`p6_extras.js`。
- `build_final.py`：按顺序拼接 → 标识符重命名（短化）→ 去空白/注释（不用模板字符串、不用正则字面量）→ 输出 `maps/<id>.js` 与 `<work>/...readable.js`。
- 修改后重跑 `node --check maps/<id>.js`；`sha` 仅由 DATA 决定，改视觉后应保持不变。
- 别直接改压缩后的 `maps/<id>.js`。

## 8. 材质 metalness 上限（引擎光照前提）

引擎已有环境光照，但强度很低：`index.html:2642-2644` 用 `PMREMGenerator` + `RoomEnvironment` 生成 `scene.environment`，同时把 `environmentIntensity` 压到 `0.24`（另有 `AmbientLight(0x2a3138,0.6)`、`Hemi(0x6b7b86,0x161a1c,0.45)`、ACES + `exposure 1.04`）。金属完全靠环境贴图出反射，因此金属度一高就发黑。硬约束（与 `SKILL.md` §8.5 同源）：

- 涂装/喷塑件 `metalness ≤ 0.15`，粗糙度 `0.5–0.6`。
- 黄铜/小五金 `metalness ≤ 0.55`，粗糙度 `0.35–0.45`。
- 铸铁/底座 `metalness ≤ 0.10`，粗糙度 `0.7–0.8`。
- 改完必须用无头浏览器在引擎里实测平均亮度：`engine-check.html` 那套页面录 `meanLuma` / `p95`；实测参考值（同一场景）旧材质 `38.0 / 76.2`、新材质 `44.5 / 103.4`。参数没重测就别说"调好了"。
- 不要为了亮而把 `metalness` 拉到 0.9 再补 emissive——那是自发光，不是金属反射，`reduced-effects` 下还会露馅。

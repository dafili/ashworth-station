# props/ — 资产来源与许可（2026-12-30）

本目录收录 **Ashworth Repair Yard** 的 3 件 Sculta 硬表面道具（原 Auto Repair / Motel 的地图与道具已下线）。
全部由 **Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）** 生成，
源文件 `.sculta` 可复现，未使用任何贴图（`textures=0`），未修改上游包内任何文件。

## 生成命令（可复现）

```bash
npm i --no-save sculta-3d@0.6.0
./node_modules/.bin/sculta eval --strict --scene \
  --out props/<kind>.glb --render props/<kind>.preview.png \
  --draw /tmp/<kind>.svg --view quad --size 768 props/<kind>.sculta
```

## 许可

- 工具：**Sculta 0.6.0 — MIT**（`LICENSE.sculta` 为包内 LICENSE 原文）。
- 仅允许 `sculta-3d@0.6.0`；`0.4.6 – 0.5.1` 的 npm license 为 GPL-3.0-or-later，禁止使用（`check_sculta_license.sh` 硬拦）。
- 资产本体（`.sculta` 源与生成的 `.glb`）为本项目原创，随本仓库分发。
- 几何校验：全部 part `watertight=true / non_manifold=0 / nan=0`（`--strict` 通过）。
- 材质：涂装金属 metalness 0.12 / 粗糙度 0.55；铸铁 0.10 / 0.75；小件钢/黄铜 0.50 / 0.35–0.40（适配引擎 `environmentIntensity = 0.24`）。

## 引擎侧接入

- 仅 `maps/repair-yard.js` 的 `buildProps()` 动态加载 `./props/<kind>.glb`（atlas-cabinet / repair-workbench / repair-parts-rack）。
- 碰撞不走 props：仍由 `buildObstacleHits()` 依 `MAP.obstacles` 生成。
- `ship.sh` 的 `props/` 上传块（`PROP_FILES`）按 `props/` 目录全量收集。

## Ashworth Repair Yard（`maps/repair-yard.js`）

新增 3 件 Sculta 0.6.0 硬表面道具；导出 GLB 均为 3 mesh / 3 材质 / 0 贴图，逐 part `watertight=true / non_manifold=0 / nan_verts=0`（`eval --strict` 通过）。本地坐标为 Sculta Z-up（X 宽、Y 深、Z 高），glTF 导出为 Y-up（X 宽、Y 高、Z 深）；三件正面均朝本地 -Y，原点在 X/Y 居中、底面落在 z=0。

| 文件 | kind（用途） | 碰撞/尺寸契约 | glTF 实测 bbox（X × Y × Z） | y0 | 导出统计 |
|---|---|---|---|---|---|
| `atlas-cabinet.sculta` / `.glb` / `.preview.png` | `atlas-cabinet`（宽幅工具/抽屉柜，双列五层抽屉） | `{type:'box', kind:'atlas-cabinet', w:2.00, d:1.00, h:1.15, y0:0}`；本地 X 2.00 × Y 1.00 × Z 1.15 | 2.000 × 1.150 × 1.000 | 0.000 | 3 mesh / 3 mat / 0 tex / 592 tris / 41,212 B |
| `repair-workbench.sculta` / `.glb` / `.preview.png` | `repair-workbench`（维修工作台，含台钳与下层架） | `{type:'box', kind:'repair-workbench', w:2.00, d:0.80, h:0.90, y0:0}`；本地 X 2.00 × Y 0.80 × Z 0.90 | 2.000 × 0.900 × 0.800 | 0.000 | 3 mesh / 3 mat / 0 tex / 524 tris / 37,004 B |
| `repair-parts-rack.sculta` / `.glb` / `.preview.png` | `repair-parts-rack`（零件货架，4 层 × 3 只开口料箱） | `{type:'box', kind:'repair-parts-rack', w:1.80, d:0.60, h:2.00, y0:0}`；本地 X 1.80 × Y 0.60 × Z 2.00 | 1.800 × 2.000 × 0.600 | 0.000 | 3 mesh / 3 mat / 0 tex / 1,128 tris / 75,092 B |

### atlas-cabinet

- **kind / 碰撞契约**：`atlas-cabinet`；`{type:'box', kind:'atlas-cabinet', w:2.00, d:1.00, h:1.15, y0:0}`。本地 X 2.00 × Y 1.00 × Z 1.15；glTF 实测 bbox X 2.000 × Y 1.150 × Z 1.000，`y0 = 0.000`；正面 -Y（抽屉与拉手）。
- **导出统计**：3 mesh / 3 mat / 0 tex / 592 tris / 41,212 B。parts：`shell` 204 tris（柜体、顶板、10 块抽屉面板，z 0.06–1.15，X ±1.00 / Y ±0.50），`base` 268 tris（内缩踢脚底座 + 4 个调平脚垫，z 0–0.08），`steel` 120 tris（10 根拉手，X ±0.635 / Y -0.50—-0.475 / z 0.18–0.99）。
- **watertight**：`shell` / `base` / `steel` 全部 `watertight=true / non_manifold=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict --json`，`ok=true`，parts=3）。
- **金属度 / 粗糙度**：`atlas_paint` metallic 0.12 / roughness 0.55（涂装钢板）；`atlas_iron` metallic 0.08 / roughness 0.76（铸铁底座）；`atlas_steel` metallic 0.50 / roughness 0.36（小五金拉手）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行；`<workdir tmp>` 本次为 `C:\Users\DAFILI\AppData\Local\Temp\dsh-dZMynw\repair-yard-props`）：
  `"C:\Users\DAFILI\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe" "C:\Users\DAFILI\Documents\deepseek-harness\default-workspace\.tools\sculta\node_modules\sculta-3d\bin\sculta.mjs" eval --strict --scene --out props\atlas-cabinet.glb --render props\atlas-cabinet.preview.png --draw "<workdir tmp>\atlas-cabinet.svg" --view quad --size 768 props\atlas-cabinet.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### repair-workbench

- **kind / 碰撞契约**：`repair-workbench`；`{type:'box', kind:'repair-workbench', w:2.00, d:0.80, h:0.90, y0:0}`。本地 X 2.00 × Y 0.80 × Z 0.90；glTF 实测 bbox X 2.000 × Y 0.900 × Z 0.800，`y0 = 0.000`；正面 -Y（抽屉、台钳）。
- **导出统计**：3 mesh / 3 mat / 0 tex / 524 tris / 37,004 B。parts：`shell` 212 tris（钢台面、4 条腿、前后横档、下层架、2 块抽屉面板；台面 z 0.79–0.84，X ±1.00 / Y ±0.40），`base` 48 tris（4 个铸铁脚座，z 0–0.04），`steel` 264 tris（紧凑台钳 5 件 + 2 根拉手；台钳顶面 z = 0.90，X 最大 0.95 / Y 最小 -0.3975）。
- **watertight**：`shell` / `base` / `steel` 全部 `watertight=true / non_manifold=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict --json`，`ok=true`，parts=3）；整体高度上限由台钳精确到 0.90，低于/等于契约。
- **金属度 / 粗糙度**：`bench_paint` metallic 0.12 / roughness 0.55（涂装钢板/台面）；`bench_iron` metallic 0.08 / roughness 0.76（铸铁脚座）；`bench_steel` metallic 0.50 / roughness 0.38（台钳与拉手）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行；`<workdir tmp>` 本次为 `C:\Users\DAFILI\AppData\Local\Temp\dsh-dZMynw\repair-yard-props`）：
  `"C:\Users\DAFILI\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe" "C:\Users\DAFILI\Documents\deepseek-harness\default-workspace\.tools\sculta\node_modules\sculta-3d\bin\sculta.mjs" eval --strict --scene --out props\repair-workbench.glb --render props\repair-workbench.preview.png --draw "<workdir tmp>\repair-workbench.svg" --view quad --size 768 props\repair-workbench.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### repair-parts-rack

- **kind / 碰撞契约**：`repair-parts-rack`；`{type:'box', kind:'repair-parts-rack', w:1.80, d:0.60, h:2.00, y0:0}`。本地 X 1.80 × Y 0.60 × Z 2.00；glTF 实测 bbox X 1.800 × Y 2.000 × Z 0.600，`y0 = 0.000`；正面 -Y（料箱标签朝前）。
- **导出统计**：3 mesh / 3 mat / 0 tex / 1,128 tris / 75,092 B。parts：`frame` 392 tris（4 立柱 + 5 层板，z 0.04–2.00，X ±0.88 / Y ±0.285），`base` 48 tris（4 块铸铁脚板，X ±0.90 / Y ±0.30 / z 0–0.04），`stock` 688 tris（12 只开口料箱 + 12 块标签牌，X ±0.80 / Y -0.221—-0.21 / z 0.18–1.86，全部在包络内）。
- **watertight**：`frame` / `base` / `stock` 全部 `watertight=true / non_manifold=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict --json`，`ok=true`，parts=3）。
- **金属度 / 粗糙度**：`rack_paint` metallic 0.12 / roughness 0.55（涂装钢框架/层板）；`rack_iron` metallic 0.08 / roughness 0.76（铸铁脚板）；`rack_bins` metallic 0.05 / roughness 0.78（模压料箱，按 ≤0.10 / ≥0.7 低金属高粗糙档控制）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行；`<workdir tmp>` 本次为 `C:\Users\DAFILI\AppData\Local\Temp\dsh-dZMynw\repair-yard-props`）：
  `"C:\Users\DAFILI\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe" "C:\Users\DAFILI\Documents\deepseek-harness\default-workspace\.tools\sculta\node_modules\sculta-3d\bin\sculta.mjs" eval --strict --scene --out props\repair-parts-rack.glb --render props\repair-parts-rack.preview.png --draw "<workdir tmp>\repair-parts-rack.svg" --view quad --size 768 props\repair-parts-rack.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

- **原始统计（已保存）**：逐 part `--json` 输出位于 `<workdir tmp>\atlas-cabinet.stats.json`、`<workdir tmp>\repair-workbench.stats.json`、`<workdir tmp>\repair-parts-rack.stats.json`；GLB accessor 复核输出位于 `<workdir tmp>\glb-verify.txt`（三件均 meshes=3 / materials=3 / textures=0 / images=0）。
- **许可硬拦记录**：已原样运行 `check_sculta_license.sh .tools/sculta/node_modules/sculta-3d` 并通过（exit 0）：`name=sculta-3d version=0.6.0 license=MIT`，包内 LICENSE 首行含 “MIT License” 且无 GPL 字样；`Copyright (c) 2026 wrong-nebula and Sculta contributors`。

## Ashworth Parcel Depot（`maps/parcel-depot.js`，2027-01-01）

新增 3 件 Sculta 0.6.0 硬表面道具；导出 GLB 均为 3 mesh / 3 材质 / 0 贴图，逐 part `watertight=true / non_manifold=0 / nan_verts=0`（`eval --strict` 通过）。本地坐标为 Sculta Z-up（X 宽、Y 深、Z 高），glTF 导出为 Y-up（X 宽、Y 高、Z 深）；三件正面均朝本地 -Y，原点在 X/Y 居中、底面落在 y=0。

| 文件 | kind（用途） | 碰撞/尺寸契约 | glTF 实测 bbox（X × Y × Z） | y0 | 导出统计 |
|---|---|---|---|---|---|
| `sorting-bench.sculta` / `.glb` / `.preview.png` | `sorting-bench`（滚筒分拣台，11 根辊筒 + 下层架 + 标签牌） | `{type:'box', kind:'sorting-bench', w:2.00, d:0.80, h:0.90, y0:0}` | 2.000 × 0.900 × 0.800 | 0.000 | 3 mesh / 3 mat / 0 tex / 1,112 tris / 59,420 B |
| `cage-cart.sculta` / `.glb` / `.preview.png` | `cage-cart`（快递笼车，钢管框 + 四面钢丝网 + 4 脚轮） | `{type:'box', kind:'cage-cart', w:1.20, d:0.60, h:1.80, y0:0}` | 1.200 × 1.800 × 0.600 | 0.000 | 3 mesh / 3 mat / 0 tex / 2,688 tris / 132,208 B |
| `parcel-locker.sculta` / `.glb` / `.preview.png` | `parcel-locker`（12 门包裹柜，3 列 × 4 行 + 键盘） | `{type:'box', kind:'parcel-locker', w:1.80, d:0.60, h:2.00, y0:0}` | 1.800 × 2.000 × 0.600 | 0.000 | 3 mesh / 3 mat / 0 tex / 586 tris / 53,404 B |

### sorting-bench

- **kind / 碰撞契约**：`sorting-bench`；`{type:'box', kind:'sorting-bench', w:2.00, d:0.80, h:0.90, y0:0}`。本地 X 2.00 × Y 0.80 × Z 0.90；glTF 实测 bbox X 2.000 × Y 0.900 × Z 0.800，`y0 = 0.000`；正面 -Y（前裙板标签牌）。
- **导出统计**：3 mesh / 3 mat / 0 tex / 1,112 tris / 59,420 B。parts：`shell` 248 faces（4 腿、台面板、下层架、2 侧裙板、2 前/后横档、2 纵撑，z 0.04–0.84），`base` 96 faces（4 铸铁脚座，z 0–0.04），`steel` 810 faces（11 根辊筒 r0.032 × 0.72，顶面精确 0.90；护栏 + 标签牌）。
- **watertight**：`shell` / `base` / `steel` 全部 `watertight=true / non_manifold=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict`，parts=3）。
- **金属度 / 粗糙度**：`bench_paint` metallic 0.12 / roughness 0.55（涂装钢板/台架）；`bench_iron` metallic 0.08 / roughness 0.76（铸铁脚座）；`bench_steel` metallic 0.50 / roughness 0.38（辊筒与牌件）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行）：
  `node <sculta-3d@0.6.0>/bin/sculta.mjs eval --strict --scene --out props/sorting-bench.glb --render props/sorting-bench.preview.png --draw <tmp>/sorting-bench.svg --view quad --size 768 props/sorting-bench.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### cage-cart

- **kind / 碰撞契约**：`cage-cart`；`{type:'box', kind:'cage-cart', w:1.20, d:0.60, h:1.80, y0:0}`。本地 X 1.20 × Y 0.60 × Z 1.80；glTF 实测 bbox X 1.200 × Y 1.800 × Z 0.600，`y0 = 0.000`；底框 + 脚轮触地，顶框精确 1.80。
- **导出统计**：3 mesh / 3 mat / 0 tex / 2,688 tris / 132,208 B。parts：`frame` 236 faces（4 立柱、顶框 4 边、底框 4 边、底板，z 0.12–1.80），`base` 212 faces（4 脚轮 r0.055 + 4 叉架，触地 z=0），`mesh` 2,240 faces（四面钢丝网：长边 5 竖 + 4 横、短边 3 竖 + 4 横，z 0.24–1.70）。
- **watertight**：`frame` / `base` / `mesh` 全部 `watertight=true / non_manifold=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict`，parts=3）。
- **金属度 / 粗糙度**：`cage_paint` metallic 0.12 / roughness 0.55（安全黄涂装框架）；`cage_iron` metallic 0.08 / roughness 0.76（脚轮与叉架）；`cage_wire` metallic 0.50 / roughness 0.40（镀锌钢丝）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行）：
  `node <sculta-3d@0.6.0>/bin/sculta.mjs eval --strict --scene --out props/cage-cart.glb --render props/cage-cart.preview.png --draw <tmp>/cage-cart.svg --view quad --size 768 props/cage-cart.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### parcel-locker

- **kind / 碰撞契约**：`parcel-locker`；`{type:'box', kind:'parcel-locker', w:1.80, d:0.60, h:2.00, y0:0}`。本地 X 1.80 × Y 0.60 × Z 2.00；glTF 实测 bbox X 1.800 × Y 2.000 × Z 0.600，`y0 = 0.000`；正面 -Y（12 门 + 拉手 + 标签牌 + 键盘）。
- **导出统计**：3 mesh / 3 mat / 0 tex / 586 tris / 53,404 B。parts：`shell` 262 faces（柜体、顶盖、两侧板、3 列 × 4 行门板，z 0.06–2.00），`base` 6 faces（铸铁踢脚底座，z 0–0.06），`steel` 254 faces（12 拉手 + 12 标签牌 + 键盘，y -0.30—-0.27）。
- **watertight**：`shell` / `base` / `steel` 全部 `watertight=true / non_manifold=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict`，parts=3）。
- **金属度 / 粗糙度**：`locker_paint` metallic 0.12 / roughness 0.55（墨绿涂装柜体）；`locker_iron` metallic 0.08 / roughness 0.76（底座）；`locker_steel` metallic 0.50 / roughness 0.38（拉手/牌/键盘）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行）：
  `node <sculta-3d@0.6.0>/bin/sculta.mjs eval --strict --scene --out props/parcel-locker.glb --render props/parcel-locker.preview.png --draw <tmp>/parcel-locker.svg --view quad --size 768 props/parcel-locker.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### Parcel Depot 引擎侧接入

- 仅 `maps/parcel-depot.js` 的 `buildProps()` 动态加载 `./props/{sorting-bench,cage-cart,parcel-locker}.glb`；三处占位与 `MAP.obstacles` 的 `sorting-bench` / `cage-cart` / `parcel-locker` 1:1（原地不旋转 0°，glTF Z 深 0.6 对齐数据层 Z 向 0.6）。
- 碰撞不走 props：仍由 `buildObstacleHits()` 依 `MAP.obstacles` 生成不可见命中体（47 个 = 49 − 2 个低台）。
- `props/` 由 `ship.sh` 现有 `PROP_FILES` 块全量收集（本次未改 `ship.sh`）。
- 许可硬拦记录：`check_sculta_license.sh` 通过（exit 0）：`name=sculta-3d version=0.6.0 license=MIT`，包内 LICENSE 首行含 "MIT License" 且无 GPL 字样；`Copyright (c) 2026 wrong-nebula and Sculta contributors`。

## Ashworth Laundromat（`maps/laundromat.js`，2027-01-01）

新增 3 件 Sculta 0.6.0 硬表面道具；导出 GLB 均为 3 mesh / 3 材质 / 0 贴图，逐 part `watertight=true / non_manifold=0 / nan_verts=0`（`eval --strict` 通过，且用全新安装的 `sculta-3d@0.6.0` 重导与仓库内 `.glb` 逐字节一致）。本地坐标为 Sculta Z-up（X 宽、Y 深、Z 高），glTF 导出为 Y-up（X 宽、Y 高、Z 深）；`washer-bank` / `folding-table` 正面朝本地 -Y，`laundry-cart` 的推手在本地 +X（进深沿 Y 0.70）；三件原点均在 X/Y 居中、底面落在 y=0。

| 文件 | kind（用途） | 碰撞/尺寸契约 | glTF 实测 bbox（X × Y × Z） | y0 | 导出统计 |
|---|---|---|---|---|---|
| `washer-bank.sculta` / `.glb` / `.preview.png` | `washer-bank`（3 台 0.78 宽滚筒洗衣机 + 共用顶板 + 控制带/皂液抽屉/圆门玻璃/钢件） | `{type:'box', kind:'washer-bank', w:2.40, d:1.00, h:0.90, y0:0}` | 2.400 × 0.900 × 1.000 | 0.000 | 3 mesh / 3 mat / 0 tex / 1,184 tris / 76,760 B |
| `folding-table.sculta` / `.glb` / `.preview.png` | `folding-table`（叠衣台，顶板 + 4 腿 + 裙板 + 下层板 + 2 只洗衣篮 + 毛巾杆） | `{type:'box', kind:'folding-table', w:1.80, d:0.70, h:0.90, y0:0}` | 1.800 × 0.900 × 0.700 | 0.000 | 3 mesh / 3 mat / 0 tex / 616 tris / 41,928 B |
| `laundry-cart.sculta` / `.glb` / `.preview.png` | `laundry-cart`（布草推车，管框托盘 + 4 立柱 + 顶框 + 推手 + 4 脚轮 + 亚麻布袋/叠衣） | `{type:'box', kind:'laundry-cart', w:1.20, d:0.70, h:1.00, y0:0}` | 1.200 × 1.000 × 0.700 | 0.000 | 3 mesh / 3 mat / 0 tex / 1,212 tris / 82,196 B |

### washer-bank

- **kind / 碰撞契约**：`washer-bank`；`{type:'box', kind:'washer-bank', w:2.40, d:1.00, h:0.90, y0:0}`。本地 X 2.40 × Y 1.00 × Z 0.90；glTF 实测 bbox X 2.400 × Y 0.900 × Z 1.000，`y0 = 0.000`；正面 -Y（滚筒圆门 + 控制带）；顶板面精确 0.90。
- **导出统计**：3 mesh / 3 mat / 0 tex / 1,184 tris / 76,760 B。parts：`shell` 236 faces（3 台机身 0.78 宽 z 0.06–0.86 + 顶板 2.40×1.00 z 0.86–0.90 + 3 控制带 + 3 皂液抽屉），`dark` 420 tris（12 铸铁脚 z 0–0.06 + 3 圆门玻璃 r0.155），`steel` 528 tris（3 圆门钢圈 r0.24 + 3 门闩 + 3 旋钮 + 3 投币口）。
- **watertight**：`shell` / `dark` / `steel` 全部 `watertight=true / non_manifold_edges=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict`，parts=3）。
- **金属度 / 粗糙度**：`washer_paint` metallic 0.12 / roughness 0.55（浅绿灰涂装）；`washer_iron` metallic 0.08 / roughness 0.70（铸铁脚/门玻璃座）；`washer_steel` metallic 0.50 / roughness 0.38（门圈/旋钮/投币口）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行）：
  `node <sculta-3d@0.6.0>/bin/sculta.mjs eval --strict --scene --out props/washer-bank.glb --render props/washer-bank.preview.png --draw <tmp>/washer-bank.svg --view quad --size 768 props/washer-bank.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### folding-table

- **kind / 碰撞契约**：`folding-table`；`{type:'box', kind:'folding-table', w:1.80, d:0.70, h:0.90, y0:0}`。本地 X 1.80 × Y 0.70 × Z 0.90；glTF 实测 bbox X 1.800 × Y 0.900 × Z 0.700，`y0 = 0.000`；正面 -Y（毛巾杆/标签牌）；台面顶精确 0.90。
- **导出统计**：3 mesh / 3 mat / 0 tex / 616 tris / 41,928 B。parts：`shell` 420 faces（顶板 1.80×0.70 z 0.86–0.90 + 4 腿 + 前后裙板 + 下层板 + 2 只洗衣篮），`base` 48 tris（4 个铸铁脚座 z 0–0.04），`steel` 148 tris（毛巾杆 r0.012 × 0.90 与 2 支架 + 标签牌）。
- **watertight**：`shell` / `base` / `steel` 全部 `watertight=true / non_manifold_edges=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict`，parts=3）。
- **金属度 / 粗糙度**：`table_paint` metallic 0.12 / roughness 0.55（台面与篮体）；`table_iron` metallic 0.08 / roughness 0.76（脚座）；`table_steel` metallic 0.50 / roughness 0.38（毛巾杆与牌件）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行）：
  `node <sculta-3d@0.6.0>/bin/sculta.mjs eval --strict --scene --out props/folding-table.glb --render props/folding-table.preview.png --draw <tmp>/folding-table.svg --view quad --size 768 props/folding-table.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### laundry-cart

- **kind / 碰撞契约**：`laundry-cart`；`{type:'box', kind:'laundry-cart', w:1.20, d:0.70, h:1.00, y0:0}`。本地 X 1.20 × Y 0.70 × Z 1.00；glTF 实测 bbox X 1.200 × Y 1.000 × Z 0.700，`y0 = 0.000`；推手在 +X 侧、顶框精确 1.00。
- **导出统计**：3 mesh / 3 mat / 0 tex / 1,212 tris / 82,196 B。parts：`frame` 776 faces（管框托盘 + 4 立柱 + 顶框 4 边 + 推手 x+0.58 + 护角 x-0.58，z 0.12–1.00），`base` 384 tris（4 脚轮 r0.045 + 4 叉架，触地 z=0），`linen` 52 faces（亚麻布袋 1.00×0.60 z 0.15–0.90 + 叠衣堆至 z 0.935）。
- **watertight**：`frame` / `base` / `linen` 全部 `watertight=true / non_manifold_edges=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict`，parts=3）。
- **金属度 / 粗糙度**：`cart_paint` metallic 0.12 / roughness 0.55（灰绿涂装管框）；`cart_iron` metallic 0.08 / roughness 0.76（脚轮叉架）；`cart_linen` metallic 0.04 / roughness 0.86（亚麻布袋与叠衣）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行）：
  `node <sculta-3d@0.6.0>/bin/sculta.mjs eval --strict --scene --out props/laundry-cart.glb --render props/laundry-cart.preview.png --draw <tmp>/laundry-cart.svg --view quad --size 768 props/laundry-cart.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### Laundromat 引擎侧接入

- 仅 `maps/laundromat.js` 的 `buildProps()` 动态加载 `./props/{washer-bank,folding-table,laundry-cart}.glb`，每种 kind 只挂 **1 件**（其余同 kind 仍走程序化 `buildWasherProc` / `buildTableProc` / `buildCartProc`）：
  - `washer-bank`：数据层 5 件中取中心 (1.2, 2.5)（box 0..2.4 × 2..3）那件，`ry = π`（正面朝 -Z 面向中央通道）；其余 4 件程序化。
  - `folding-table`：3 件中取中心 (0, -0.35)（box -0.9..0.9 × -0.7..0）那件，`ry = 0`（正面朝 +Z）；其余 2 件程序化。
  - `laundry-cart`：2 件中取中心 (12.6, 6.35)（box 12..13.2 × 6..6.7，东翼）那件，`ry = 0`；其余 1 件程序化。
- 三件在浏览器内实测 GLB 包围盒与对应 `MAP.obstacles` 逐轴偏差 0（x0/x1/y0/y1/z0/z1 全 0），未新增障碍、未改障碍尺寸（`mapSha` 冻结为 `1e443eea`）。
- 碰撞不走 props：仍由 `buildObstacleHits()` 依 `MAP.obstacles` 生成不可见命中体，唯一 `addHit` 调用点；45 个命中体 = 47 障碍 − `drain-grate`(0.15) − `low-step`(0.25)。
- 绘制开销：每件 3 mesh、0 geometry group ⇒ 每件 3 次 draw call；3 件全部入画时的理论上限 +9（实测出生点视角 222 vs 隐藏 props 216 → +6，该视角只有洗衣房 2 件入画；上限 +9 ≤ 约束 +12）。
- `props/` 由 `ship.sh` 现有 `PROP_FILES` 块全量收集（本次未改 `ship.sh`）。
- 许可硬拦记录：`check_sculta_license.sh` 通过（exit 0）：`name=sculta-3d version=0.6.0 license=MIT`，包内 LICENSE 含 "MIT License" 且无 GPL 字样；`Copyright (c) 2026 wrong-nebula and Sculta contributors`。

## Ashworth Ruin（`maps/ashworth-ruin.js`，2027-01-02）

新增 3 件 Sculta 0.6.0 硬表面道具；导出 GLB 均为 3 mesh / 3 材质 / 0 贴图，逐 part `watertight=true / non_manifold_edges=0 / boundary_edges=0 / nan_verts=0`（`eval --strict` 通过，`ok=true`，parts=3）。本地坐标为 Sculta Z-up（X 宽、Y 深、Z 高），glTF 导出为 Y-up（X 宽、Y 高、Z 深）；三件正面（抽屉/搭扣/柜门）朝本地 -Y（glTF +Z），原点在 X/Y 居中、底面落在 y=0。

| 文件 | kind（用途） | 碰撞/尺寸契约 | glTF 实测 bbox（X × Y × Z） | y0 | 导出统计 |
|---|---|---|---|---|---|
| `field-bench.sculta` / `.glb` / `.preview.png` | `field-bench`（野战工作台：抽屉台面 + 下层板 + 2 只木箱 + 角铁） | `{type:'box', kind:'field-bench'}` 数据层占位 0.70(X) × 1.80(Z) × 0.90(H)；本地 X 1.80 × Y 0.70 × Z 0.90 | 1.800 × 0.900 × 0.700 | 0.000 | 3 mesh / 3 mat / 0 tex / 928 tris / 67,828 B |
| `ammo-crate.sculta` / `.glb` / `.preview.png` | `ammo-crate`（弹药箱：滑撬 + 箱体 + 顶筋 + 角护 + 搭扣/提手） | `{type:'box', kind:'ammo-crate'}` 数据层占位 1.20(X) × 0.70(Z) × 0.90(H)；本地 X 1.20 × Y 0.70 × Z 0.90 | 1.200 × 0.900 × 0.700 | 0.000 | 3 mesh / 3 mat / 0 tex / 684 tris / 56,992 B |
| `ruin-locker.sculta` / `.glb` / `.preview.png` | `ruin-locker`（废弃储物柜：立柜 + 门板百叶 + 拉手 + 合页 + 挂锁 + 侧通风口） | `{type:'box', kind:'ruin-locker'}` 数据层占位 1.00(X) × 0.60(Z) × 1.90(H)；本地 X 1.00 × Y 0.60 × Z 1.90 | 1.000 × 1.900 × 0.600 | 0.000 | 3 mesh / 3 mat / 0 tex / 808 tris / 59,452 B |

### field-bench

- **kind / 碰撞契约**：`field-bench`；数据层占位 0.70(X) × 1.80(Z) × 0.90(H)，本地 X 1.80 × Y 0.70 × Z 0.90；glTF 实测 bbox X 1.800 × Y 0.900 × Z 0.700，`y0 = 0.000`；正面 -Y（抽屉面板/拉手/角铁）。摆放 `ry = -π/2`，长边（本地 X 1.80）转到世界 Z，与数据层 0.70(X) × 1.80(Z) 的障碍 footprint 逐轴 1:1。
- **导出统计**：3 mesh / 3 mat / 0 tex / 928 tris / 67,828 B。parts：`wood` 460 tris（台面板、4 腿、下层板、2 只木箱，z 0.06–0.90），`iron` 136 tris（抽屉滑轨/支架/下层横档，z 0–0.25），`steel` 332 tris（2 根抽屉拉手 + 角铁/包边，y -0.35—-0.31，z 0.705–0.898）。
- **watertight**：`wood` / `iron` / `steel` 全部 `watertight=true / non_manifold_edges=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict`，parts=3）。
- **金属度 / 粗糙度**：`bench_wood` metallic 0.04 / roughness 0.82（风化木）；`bench_iron` metallic 0.10 / roughness 0.70（铸铁支架）；`bench_steel` metallic 0.50 / roughness 0.38（拉手/角铁）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行）：
  `node <sculta-3d@0.6.0>/bin/sculta.mjs eval --strict --scene --out props/field-bench.glb --render props/field-bench.preview.png --draw <tmp>/field-bench.svg --view quad --size 768 props/field-bench.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### ammo-crate

- **kind / 碰撞契约**：`ammo-crate`；数据层占位 1.20(X) × 0.70(Z) × 0.90(H)，本地 X 1.20 × Y 0.70 × Z 0.90；glTF 实测 bbox X 1.200 × Y 0.900 × Z 0.700，`y0 = 0.000`；正面 -Y（搭扣/钢带/提手）。摆放 `ry = 0`，与数据层 footprint 逐轴 1:1。
- **导出统计**：3 mesh / 3 mat / 0 tex / 684 tris / 56,992 B。parts：`shell` 116 tris（箱体 + 箱盖，z 0.10–0.90），`dark` 344 tris（2 条滑撬 + 4 角护 + 边角包条，z 0–0.84），`steel` 224 tris（顶筋/钢带 + 正面搭扣与提手，y -0.35，z 0.643–0.86）。
- **watertight**：`shell` / `dark` / `steel` 全部 `watertight=true / non_manifold_edges=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict`，parts=3）。
- **金属度 / 粗糙度**：`crate_olive` metallic 0.06 / roughness 0.78（军绿涂装箱体）；`crate_iron` metallic 0.10 / roughness 0.72（滑撬/角护）；`crate_steel` metallic 0.50 / roughness 0.40（搭扣/钢带）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行）：
  `node <sculta-3d@0.6.0>/bin/sculta.mjs eval --strict --scene --out props/ammo-crate.glb --render props/ammo-crate.preview.png --draw <tmp>/ammo-crate.svg --view quad --size 768 props/ammo-crate.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### ruin-locker

- **kind / 碰撞契约**：`ruin-locker`；数据层占位 1.00(X) × 0.60(Z) × 1.90(H)，本地 X 1.00 × Y 0.60 × Z 1.90；glTF 实测 bbox X 1.000 × Y 1.900 × Z 0.600，`y0 = 0.000`；正面 -Y（柜门百叶/拉手/合页/挂锁）。摆放 `ry = 0`，与数据层 footprint 逐轴 1:1。
- **导出统计**：3 mesh / 3 mat / 0 tex / 808 tris / 59,452 B。parts：`shell` 154 tris（柜体 + 柜门 + 百叶，z 0.06–1.90），`dark` 280 tris（底座/侧通风口/顶部压条/合页，z 0–1.76），`steel` 374 tris（门拉手 + 挂锁 + 门闩，y -0.30—-0.276，z 0.295–1.84）。
- **watertight**：`shell` / `dark` / `steel` 全部 `watertight=true / non_manifold_edges=0 / non_manifold_verts=0 / boundary_edges=0 / nan_verts=0`（`eval --strict`，parts=3）。
- **金属度 / 粗糙度**：`locker_paint` metallic 0.12 / roughness 0.62（灰绿涂装柜体）；`locker_iron` metallic 0.08 / roughness 0.72（底座/通风口）；`locker_steel` metallic 0.50 / roughness 0.40（拉手/挂锁）。
- **生成命令**（在 `ashworth-station` 仓库根目录执行）：
  `node <sculta-3d@0.6.0>/bin/sculta.mjs eval --strict --scene --out props/ruin-locker.glb --render props/ruin-locker.preview.png --draw <tmp>/ruin-locker.svg --view quad --size 768 props/ruin-locker.sculta`
- **许可**：Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）。

### Ruin 引擎侧接入

- 仅 `maps/ashworth-ruin.js` 的 `buildProps()` 动态加载 `./props/{field-bench,ammo-crate,ruin-locker}.glb`，每种 kind 只挂 **1 件**（其余同 kind 仍走程序化）：
  - `field-bench`：数据层 2 件中取中心 (8.91, -1.70)（box 8.56..9.26 × -2.60..-0.80，东墙边沿 Z 摆放）那件，`ry = -π/2`（正面朝 -X，面向东室内部）；其余 1 件（中心 (8.91, 2.16)）程序化。
  - `ammo-crate`：2 件中取中心 (7.00, -4.01)（box 6.40..7.60 × -4.36..-3.66，靠后室北墙）那件，`ry = 0`（正面朝 +Z 南）；其余 1 件（中心 (3.89, 0.50)，沿 Z 长）程序化。
  - `ruin-locker`：数据层唯一 1 件，中心 (-1.30, 3.74)（box -1.80..-0.80 × 3.44..4.04，紧贴大厅北墙），`ry = 0`（正面朝 +Z 南）；无程序化同 kind。
- 三件在浏览器内实测 GLB 世界包围盒与对应 `MAP.obstacles` 逐轴偏差 0（x0/x1/y0/y1/z0/z1 全 0，见阶段 3 探针 q_props），未新增障碍、未改障碍尺寸（`mapSha` 冻结为 `45d31887`）。
- 碰撞不走 props：仍由 `buildObstacleHits()` 依 `MAP.obstacles` 生成不可见命中体（唯一 `addHit` 调用点）；45 个命中体 = 47 障碍 − `collapsed-slab`(0.30) − `low-step`(0.25)。
- 绘制开销：每件 3 mesh、0 geometry group、0 贴图 ⇒ 每件 3 次 draw call；三件全入画实测 244 vs 隐藏 props 235 → **+9**（3 件上限 +9 ≤ 约束 +12）。
- `props/` 由 `ship.sh` 现有 `PROP_FILES` 块全量收集（本次未改 `ship.sh`）。
- 许可硬拦记录：`check_sculta_license.sh` 通过（exit 0）：`name=sculta-3d version=0.6.0 license=MIT`，包内 LICENSE 首行含 "MIT License" 且无 GPL 字样；`Copyright (c) 2026 wrong-nebula and Sculta contributors`。

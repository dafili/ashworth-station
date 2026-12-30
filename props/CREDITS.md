# props/ — 资产来源与许可（2026-12-30）

本目录收录三张地图的 Sculta 硬表面道具：**Ashworth Auto Repair**（3 件）、**Ashworth Motel**（3 件）与 **Ashworth Repair Yard**（3 件）。
全部由 **Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）** 生成，
源文件 `.sculta` 可复现，未使用任何贴图（`textures=0`），未修改上游包内任何文件。

## Ashworth Auto Repair（`maps/auto-repair.js`）

| 文件 | 用途（对应 `MAP.obstacles` kind） | 碰撞/尺寸契约（w × d × h） | GLB 统计 |
|---|---|---|---|
| `part-shelf.sculta` / `.glb` / `.preview.png` | `part-shelf`（零件货架） | 2.20 × 0.60 × 2.20 | 3 mesh / 3 mat / 0 tex / 474 tris / 34,436 B |
| `workbench.sculta` / `.glb` / `.preview.png` | `workbench`（工作台含台钳） | 2.40 × 0.60 × 1.00 | 3 mesh / 3 mat / 0 tex / 552 tris / 31,420 B |
| `tool-cabinet.sculta` / `.glb` / `.preview.png` | `tool-cabinet`（移动工具柜） | 0.60 × 1.40 × 1.15 | 3 mesh / 3 mat / 0 tex / 752 tris / 38,772 B |

- 三个 part 全部 `watertight=true / non_manifold=0 / nan=0`；bbox 与 `MAP.obstacles` 逐维 1:1（误差 <0.005 m），`y0 = 0` 落地。

## Ashworth Motel（`maps/motel.js`）

| 文件 | 用途（对应 `MAP.obstacles` kind） | 导出 GLB 实测 X×Y×Z（读 accessor POSITION） | y0 | mesh（≤3） | GLB 统计 |
|---|---|---|---|---|---|
| `vending-machine.sculta` / `.glb` / `.preview.png` | `vending-machine`（售货机，2 台） | 1.000 × 1.200 × 1.200，正面 -Y | 0.000 | 3（base / front / shell） | 3 mesh / 0 tex / 876 tris / 45,188 B |
| `nightstand.sculta` / `.glb` / `.preview.png` | `nightstand`（客房床头柜，1 件） | 0.800 × 1.200 × 0.800（无台灯/灯罩；柜体 0.10–1.15 + 台面 1.15–1.20，抽屉饰板/旋钮在正面 -Y），正面 -Y | 0.000 | 3（body / legs / trim） | 3 mesh / 0 tex / 438 tris / 26,596 B |
| `ac-unit.sculta` / `.glb` / `.preview.png` | `ac-unit`（空调外机，2 台） | 0.800 × 1.000 × 0.800（含风扇面 -Y） | 0.000 | 3（base / fan / shell） | 3 mesh / 0 tex / 684 tris / 35,244 B |

- 三件导出外框均**等于**对应障碍 `w×d×h`（误差 <0.005 m）且 `y0=0`；校验脚本为 `sculta-props.md` §6 的 accessor min/max 读法，原始输出见 motel 的 `review/run-<时间戳>/props_bbox.txt`。
- 底脚（nightstand `legs` / ac-unit `base`）落在 z=0..0.10，不是悬空。
- 修法记录：`bevel(vertical, r, 1)` 在 cut(cyl)/add 与边界共面时会把 bbox 撑大（+0.012/侧），改为 2 段；`move()` 是 min-corner 定位；`add()` 合并 bbox，突出的部件并入 bbox 更大的 part；vending 顶板改 box 尺寸补偿 shell 前伸 0.005。
- **nightstand v3（审核反馈：台面悬空 33 cm 修复）**：`_body = box(0.74, 0.72, 1.05) | bevel(vertical, 0.010, 2) | align_z0(0.10)`，柜体 z=0.10–1.15 直接接到 0.10 的 `legs` 上；`_top = box(0.80, 0.80, 0.05) | align_z0(1.15)`（z=1.15–1.20）压在柜体上沿，无悬空；`lampstem`/`lampbase` 已删除；`trim` 改为两块贴正面的抽屉饰板（0.012 厚，z=0.93–1.12）+ 旋钮，均在 0.800×1.200×0.800 包络内。实测 bbox 0.800×1.200×0.800、y0=0、438 tris、26,596 B，`--strict` 通过、watertight。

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

- `maps/auto-repair.js` 的 `buildProps()` 以 `import('../vendor/jsm/loaders/GLTFLoader.js')` 动态加载
  `./props/<kind>.glb`，按 `U.props` 列表定位（x/z 取自 `MAP.obstacles` 中心，`tool-cabinet` 绕 Y 轴 π 让抽屉朝室内）。
- `maps/motel.js` 的 `buildProps()` 同样动态加载 `./props/<kind>.glb`，按 `U_props` 列表定位（`{kind,x,y,z,ry}`）；**不做运行时缩放**（`sx/sy/sz` 已删，GLB 导出即 1:1 障碍）。
  - `vending-machine`：正面（-Y）朝南（ry=π）；长边沿 Z 的实例绕 Y 转 π/2（ry=π/2）。
  - `nightstand` / `ac-unit`：ry=0，正面朝南。
- 碰撞不走 props：仍由 `buildObstacleHits()` 依 `MAP.obstacles` 生成。
- `ship.sh` 的 `props/` 上传块（`PROP_FILES`）按 `props/` 目录全量收集，两张图共用，无需再改。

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

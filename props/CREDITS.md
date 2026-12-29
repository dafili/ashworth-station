# props/ — 资产来源与许可（2026-12-30）

本目录是 Ashworth Motel（`maps/motel.js`）的三类 Sculta 硬表面道具（源文件 3 个，实例 5 个）。
全部由 **Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）** 生成，
源文件 `.sculta` 可复现，未使用任何贴图（`textures=0`），未修改上游包内任何文件。

| 文件 | 用途（对应 `MAP.obstacles` kind） | 导出 GLB 实测 X×Y×Z（读 accessor POSITION） | y0 | mesh（≤3） | GLB 统计 |
|---|---|---|---|---|---|
| `vending-machine.sculta` / `.glb` / `.preview.png` | `vending-machine`（售货机，2 台） | 1.000 × 1.200 × 1.200，正面 -Y | 0.000 | 3（base / front / shell） | 3 mesh / 0 tex / 876 tris / 45,188 B |
| `nightstand.sculta` / `.glb` / `.preview.png` | `nightstand`（客房床头柜，1 件） | 0.800 × 1.200 × 0.800（无台灯/灯罩；柜体 0.10–1.15 + 台面 1.15–1.20，抽屉饰板/旋钮在正面 -Y），正面 -Y | 0.000 | 3（body / legs / trim） | 3 mesh / 0 tex / 438 tris / 26,596 B |
| `ac-unit.sculta` / `.glb` / `.preview.png` | `ac-unit`（空调外机，2 台） | 0.800 × 1.000 × 0.800（含风扇面 -Y） | 0.000 | 3（base / fan / shell） | 3 mesh / 0 tex / 684 tris / 35,244 B |

- 三件导出外框均**等于**对应障碍 `w×d×h`（误差 <0.005 m）且 `y0=0`；校验脚本为 `sculta-props.md` §6 的 accessor min/max 读法，原始输出见 `review/run-<时间戳>/props_bbox.txt`。
- 底脚（nightstand `legs` / ac-unit `base`）落在 z=0..0.10，不是悬空。
- 修法记录：`bevel(vertical, r, 1)` 在 cut(cyl)/add 与边界共面时会把 bbox 撑大（+0.012/侧），改为 2 段；`move()` 是 min-corner 定位；`add()` 合并 bbox，突出的部件并入 bbox 更大的 part；vending 顶板改 box 尺寸补偿 shell 前伸 0.005。
- **nightstand v3（审核 v2 反馈：台面悬空 33 cm 修复）**：`_body = box(0.74, 0.72, 1.05) | bevel(vertical, 0.010, 2) | align_z0(0.10)`，柜体 z=0.10–1.15 直接接到 0.10 的 `legs` 上；`_top = box(0.80, 0.80, 0.05) | align_z0(1.15)`（z=1.15–1.20）压在柜体上沿，无悬空；`lampstem`/`lampbase` 已删除（不再有伸进空气的部件）；`trim` 改为两块贴正面的抽屉饰板（0.012 厚，z=0.93–1.12）+ 旋钮，均在 0.800×1.200×0.800 包络内。实测 bbox 0.800×1.200×0.800、y0=0、438 tris、26,596 B，`--strict` 通过、watertight。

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

- `maps/motel.js` 的 `buildProps()` 以 `import('../vendor/jsm/loaders/GLTFLoader.js')` 动态加载
  `./props/<kind>.glb`，按 `U_props` 列表定位（`{kind,x,y,z,ry}`）；**不做运行时缩放**（`sx/sy/sz` 已删，GLB 导出即 1:1 障碍）。
  - `vending-machine`：正面（-Y）朝南（ry=π）；长边沿 Z 的实例绕 Y 转 π/2（ry=π/2）。
  - `nightstand` / `ac-unit`：ry=0，正面朝南。
- 碰撞不走 props：仍由 `buildObstacleHits()` 依 `MAP.obstacles` 生成。
- `ship.sh` 未改动；交付 zip 自行包含 `props/`（GLB 404 时静默保留碰撞区，不报错）。

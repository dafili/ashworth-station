# props/ — 资产来源与许可（2026-12-29）

本目录是 Ashworth Auto Repair（`maps/auto-repair.js`）的三件 Sculta 硬表面道具。
全部由 **Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）** 生成，
源文件 `.sculta` 可复现，未使用任何贴图（`textures=0`），未修改上游包内任何文件。

| 文件 | 用途（对应 `MAP.obstacles` kind） | 碰撞/尺寸契约（w × d × h） | GLB 统计 |
|---|---|---|---|
| `part-shelf.sculta` / `.glb` / `.preview.png` | `part-shelf`（零件货架） | 2.20 × 0.60 × 2.20 | 3 mesh / 3 mat / 0 tex / 474 tris / 34,436 B |
| `workbench.sculta` / `.glb` / `.preview.png` | `workbench`（工作台含台钳） | 2.40 × 0.60 × 1.00 | 3 mesh / 3 mat / 0 tex / 552 tris / 31,420 B |
| `tool-cabinet.sculta` / `.glb` / `.preview.png` | `tool-cabinet`（移动工具柜） | 0.60 × 1.40 × 1.15 | 3 mesh / 3 mat / 0 tex / 752 tris / 38,772 B |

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
- 几何校验：三个 part 全部 `watertight=true / non_manifold=0 / nan=0`；
  bbox 与 `MAP.obstacles` 逐维 1:1（误差 <0.005 m），`y0 = 0` 落地。
- 材质：涂装金属 metalness 0.12 / 粗糙度 0.55；铸铁 0.10 / 0.75；小件钢 0.50 / 0.35（适配引擎 `environmentIntensity = 0.24`）。

## 引擎侧接入

- `maps/auto-repair.js` 的 `buildProps()` 以 `import('../vendor/jsm/loaders/GLTFLoader.js')` 动态加载
  `./props/<kind>.glb`，按 `U.props` 列表定位（x/z 取自 `MAP.obstacles` 中心，`tool-cabinet` 绕 Y 轴 π 让抽屉朝室内）。
- 碰撞不走 props：仍由 `buildObstacleHits()` 依 `MAP.obstacles` 生成（48 = 48）。
- `ship.sh` 需要 `props/` 上传块（见 `ship.sh.props.patch`），否则线上 404 道具静默消失。

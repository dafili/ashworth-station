# props/ — 资产来源与许可（2026-12-30）

本目录是 Ashworth Motel（`maps/motel.js`）的三类 Sculta 硬表面道具（源文件 3 个，实例 5 个）。
全部由 **Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors）** 生成，
源文件 `.sculta` 可复现，未使用任何贴图（`textures=0`），未修改上游包内任何文件。

| 文件 | 用途（对应 `MAP.obstacles` kind） | 源文件尺寸 X×Y×Z（Sculta Z-up） | GLB 统计 |
|---|---|---|---|
| `vending-machine.sculta` / `.glb` / `.preview.png` | `vending-machine`（室外售货机，2 台） | 1.00 × 1.20 × 1.20，正面 -Y | 3 mesh / 3 mat / 0 tex / 768 tris / 43,208 B |
| `nightstand.sculta` / `.glb` / `.preview.png` | `nightstand`（客房床头柜含台灯，1 件） | 0.80 × 0.80 × 1.20（灯罩上探不计碰撞） | 4 mesh / 4 mat / 0 tex / 876 tris / 41,784 B |
| `ac-unit.sculta` / `.glb` / `.preview.png` | `ac-unit`（空调外机，2 台） | 0.78 × 0.78 × 1.00（含风扇面 -Y） | 3 mesh / 3 mat / 0 tex / 830 tris / 41,008 B |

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
- 几何校验：全部 part `watertight=true / non_manifold=0 / nan=0`。
- 材质：涂装金属 metalness 0.12 / 粗糙度 0.55；铸铁 0.10 / 0.75；小件钢/黄铜 0.50 / 0.35–0.40（适配引擎 `environmentIntensity = 0.24`）。

## 引擎侧接入

- `maps/motel.js` 的 `buildProps()` 以 `import('../vendor/jsm/loaders/GLTFLoader.js')` 动态加载
  `./props/<kind>.glb`，按 `U_props` 列表定位；每件按障碍外框（w×d×h）给 `sx/sy/sz`，保证 GLB 外框 = `MAP.obstacles` 1:1（误差 <0.005 m）。
  - `vending-machine`：正面（-Y）朝南（ry=π）；长边沿 Z 的实例绕 Y 转 π/2。
  - `nightstand` / `ac-unit`：ry=0，正面朝南。
- 碰撞不走 props：仍由 `buildObstacleHits()` 依 `MAP.obstacles` 生成。
- `ship.sh` 未改动；交付 zip 自行包含 `props/`（GLB 404 时静默保留碰撞区，不报错）。

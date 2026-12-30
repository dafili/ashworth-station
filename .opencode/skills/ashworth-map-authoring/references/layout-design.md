# 数据层布局设计规则（阶段 1）

> 全部口径与 `tools/map_audit.py`、`scripts/map_selfcheck.py` 一致：网格 `RES=0.25 m`，4 邻接洪水，净距 = 到最近障碍表面距离（玩家 r=0.38，僵尸 r=0.50，STEP_UP=0.55）。

## 1. 硬约束

| 项 | 要求 | 来源 |
|---|---|---|
| 障碍数量 | ≤ 49（当前 audit 上限；`unfinished` 用满 49） | `tools/map_audit.py` / `newmap.sh` |
| 尺寸 | 适合 4 人合作：约 30–40 m 见方；本轮 36×34 m = 1224 m² | 任务书 / 经验 |
| `spawnZones` | 5 个；单区权重占比 ≤ 50%（`weight*2 <= total`）；每区有效可达格距出生点 ≥ 8 m | map_selfcheck C |
| 出生点视野 | 出生点对每个 spawnZone 的矩形格 **0 直视**（必须有 >=0.9 m 障碍遮挡） | map_selfcheck D |
| 腰高障碍 | `0.9 <= h <= 1.4` 占全部障碍 ≥ 1/3（本轮 17/49 = 34.7%） | map_selfcheck B |
| 全遮挡 | `h >= 2.6` 至少 2 个（本轮 28 个） | map_selfcheck B |
| 台阶/低障碍 | `h <= 0.55`（可跨） | 引擎 STEP_UP |
| 主通道 | 净宽 ≥ 1.8 m（瓶颈净距 ≥ 0.90 m） | map_selfcheck E/F |
| 门洞 | 净宽 ≥ 1.4 m（瓶颈净距 ≥ 0.70 m） | map_selfcheck E/F |
| 假通道 | 可达区内禁止 0.05–1.40 m 的障碍间隙（尤其 0.6–1.0 m 不可过又像路）；理想是全部对接（0）或 ≥ 1.40 m | map_selfcheck G |
| 环线 | 至少 2 条闭合环线可走（外环 + 内环），每段 zombie 可达 | map_selfcheck F |
| 来敌方向 | spawnZones 覆盖 ≥ 3 个象限（含北/西/东至少一侧） | map_selfcheck H |
| 出生点净距 | 出生点 clearance > 1.5 m（本轮 2.4 m） | map_selfcheck I |
| 窄缝 | 避免 0.6–1.0 m：玩家 r0.38 能过而僵尸 r0.50 不能 → 僵尸卡死/绕过 | map_selfcheck G2 |

## 2. 设计套路（以 `unfinished` 为例）

1. **先画“功能分区图”再数字化**：南侧外围施工区（出生点，玩家背靠大门）→ 主入口柱分道 → 中央大厅（柱网 + 天井 + 电梯井）→ 西/北/东三侧走廊（脚手架、工棚、堆料）→ 外围环路（西巷/北巷/东巷）。
2. **出生点选在开阔区外侧**：`(0, 0, 14.8)` 靠近南墙 `z=17`，净距 2.4 m；对 5 个 zone 都有遮挡。
3. **5 个 spawnZone 分居五角**：nw-lane、ne-lane、west-alley、east-alley、north-mid（权重 2/1/1/1/2）。每个 zone 是 ≤ 3–4 m 的矩形，放在边缘通道里，便于僵尸成列涌入。
4. **“环 + 十字”拓扑**：外环（施工区→西巷→北巷→东巷→施工区）+ 内环（大厅→天井北→脚手走廊→东巷→施工区→主入口）+ 中央核心内环（绕天井+电梯井），给玩家绕圈和拉扯空间。
5. **障碍预算 49 的分配参考**：
   - 外围墙/围挡 4–6（perimeter-wall）
   - 主建筑墙段/立面 ~8
   - 柱子 ~8（0.8×0.8 或 1.0×1.0，高 3.6，成网格）
   - 核心不可穿越体 2（天井 4×4、电梯井 2.8×2.8，做下沉视觉但碰撞按高障碍）
   - 脚手架 3（2×2、高 2.6）
   - 堆料/道具 10–14（木方堆 1.0、油罐 1.2、工棚 2.4、卷扬机、钢筋架…）—— 尽量让非墙障碍落在腰高段以凑够 1/3。
   - 其余留门柱/矮障（h<0.9）作为视觉细节，但仍计入 49 上限。
6. **门洞/分道**：主入口中间放一根柱（C6）制造“左右分道”，两侧净宽约 1.7 m（瓶颈 0.85 m ≥ 0.7）→ 属于门洞标准而非主通道。
7. **走廊宽度**：脚手架东走廊最窄处 1.8 m（瓶颈 0.90 m），刚好满足僵尸 r=0.50 且视觉不拥挤。
8. **不要造“死区”**（DEAD_ZONE）：被围死、没有任何 spawn 或玩家不可达的小块区域；mapcheck 会报。
9. **`y0` 的用法**：只有叠加在其它障碍上方的障碍才用 `y0>0`（如门楣、横杆需 h 顶到 y0+h）；对 hitTargets 校验时 bounds 为 `y0..y0+h`。

## 3. 工作流

1. 先写 `DATA.play`（bounds、playerSpawn、spawnZones、obstacles）与最小 `env`/`visual` 占位，`node --check`。
2. 写 `<work>/config.json`：`points`（所有门洞/走廊/环线节点坐标）+ `loops`（闭合环线，首尾重复）。
3. 跑：
   ```bash
   node tools/extract_maps.js && ./tools/mapcheck.sh --strict
   python3 <skill>/scripts/map_selfcheck.py <id> <config.json>
   ```
4. 依据输出逐项改坐标直到全 PASS：`err=0 warn=0`、`DEAD_ZONE` 无、每个 checkpoint 瓶颈 ≥ 门槛、两环线 ≥ 1.4/1.8。
5. 把 `DATA` 冻结（记录 sha / version / 49 障碍清单），此后只改视觉。

## 4. `DATA` 结构样例（`unfinished`，节选）

```json
{
  "version": 1, "id": "unfinished", "name": "Ashworth Unfinished",
  "env": { "background": "#0b1016", "fog": { "color": "#0d141c", "density": 0.017 },
           "ambient": { "color": "#3a4654", "intensity": 0.7 },
           "hemi": { "sky": "#5a6b7d", "ground": "#161b1f", "intensity": 0.6 } },
  "play": {
    "playerBounds": { "minX": -18, "maxX": 18, "minZ": -17, "maxZ": 17 },
    "enemyBounds":  { "minX": -18, "maxX": 18, "minZ": -17, "maxZ": 17 },
    "playerSpawn":  { "x": 0, "y": 0, "z": 14.8 },
    "spawnZones": [ { "name": "nw-lane", "rect": {...}, "weight": 2 }, ... ],
    "obstacles": [
      { "type": "box", "kind": "elevator-shaft", "minX": 1.2, "maxX": 4.0, "minZ": -8.6, "maxZ": -5.8, "y0": 0, "h": 3.6 },
      { "type": "circle", "kind": "oil-drum", "x": -9.5, "z": 11.2, "r": 0.45, "y0": 0, "h": 1.2 }
    ]
  },
  "visual": { "...": "颜色/贴图种子/柱网列表等纯视觉参数，不影响碰撞" }
}
```

- `kind` 是视觉/校验/调试的关联键：`hit.userData.hitKind === obstacle.kind`。
- `type` 仅 `"box"` 与 `"circle"`（当前 audit 支持）。
- 所有数用米，原点在地图中心，+x 东/+z 南（出生点在南侧 z=+14.8，北侧为 -z）。

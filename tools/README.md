# 地图体检台（只读那半）

给《丧尸围城》八张地图做「看得见 + 查得出」的工具，不碰游戏运行时代码。

## 一条命令

```bash
./tools/mapcheck.sh          # 抽数据 → 体检 → 生成可视化
./tools/mapcheck.sh --open   # 跑完打印 mapviz.html 绝对路径
```

产物：

| 文件 | 是什么 |
|---|---|
| `tools/mapdata.json` | 沙箱求值 `maps/*.js` 得到的原始地图数据（clinic 是 `data: DATA`，只能跑 JS 不能 `JSON.parse`） |
| `tools/mapaudit.json` | 体检结果：栅格掩码 + 每图问题清单 |
| `tools/mapviz.html` | 自包含页面（数据内嵌），双击就开，不用起服务：左边选图、中间俯视图、右边问题清单，点问题会定位闪烁 |

改了地图就重跑一遍 `mapcheck.sh`，三个产物一起刷新。

## 判据（对齐引擎真实行为）

| 项 | 取值 | 引擎出处 |
|---|---|---|
| 栅格边长 | 0.25 m | — |
| 玩家碰撞半径 | 0.38 m | `MAP.clampPlayer(x, z, 0.38)` |
| 僵尸半径 | 0.50 m（估） | `clampEnemy(e.pos.x, e.pos.z, e.radius)` |
| 可走 | 在 `playerBounds` 内且与最近障碍净距 ≥ 半径 | `resolveObstacles()` 圆 vs 圆 / 圆 vs 轴对齐盒 |
| 刷怪区 | `spawnZones[].rect` 内均匀取点 | `pickSpawn()` |
| 死区阈值 | ≥ 0.5 m² 才报 | 更小的多半是障碍夹角形成的格子噪声 |
| 贴脸阈值 | 刷怪区最近点 < 10 m 到出生点 | 提示，不是错误 |

检查项：

- `SPAWN_OUT` / `SPAWN_IN_OBSTACLE` — 出生点在 `playerBounds` 外、或离障碍比玩家半径还近（开局被推出）
- `UNREACHABLE` / `DEAD_ZONE` — 可走格从出生点洪水到不了的区域（面积 + 坐标）；落在刷怪区里的小死角会被标出来
- `ZONE_BLOCKED` — 刷怪区里一个能站僵尸的格子都没有
- `ZONE_CUT_OFF` — 该区僵尸沿可走面走不到玩家出生点（被彻底隔断）
- `ZONE_OUT` — 刷怪区超出 `enemyBounds` 超过 0.5 m（贴边刷、随即夹回是正常手法，不算）
- `ZONE_CLOSE` — 刷怪区离出生点太近（贴脸）
- `OBSTACLE_DUP` — 两个障碍重叠面积占较小者一半以上，疑似摆了两遍
- `OBSTACLE_OUTSIDE` — 障碍完全在 `playerBounds` 外，玩家永远碰不到
- `SIZE_MISMATCH` — `maps/catalog.js` 里手写的 `size` 与实际 `playerBounds` 差超过 1 m

## 已知局限

- 只管数据层（`play` 里的碰撞与刷怪）。`visual.solids` 那些装饰几何、以及 `clinic` 那种自定义 `build()` 场景，工具只画不判；视觉上像墙但没进 `obstacles` 的东西，体检器看不见。
- 僵尸半径 0.5 m 是估值，`e.radius` 实际按怪物类型有浮动；刷怪区可达性判定对半径敏感的场景要人工复核。
- 只算静态可达性，不算「被尸体/箱子动态堵住」「一波怪挤在一起互相卡」这类运行时情况。

## 上次体检结论（2026-12-26）

八张图 `err 0 / warn 6`：

- `gas-station` 刷怪区 `south-road` 最近 3.2 m 就贴到出生点 —— 最值得复核的一条
- `ashworth-station` `funnel-n` 9.5 m、`backyard` `south-gate` 7.9 m、`shipment` 两个南侧区 9.0 m、`supermarket` `south-door` 4.9 m
- `clinic` 有一块 3.6 m² 的死角在楼梯井旁，玩家走不进去（多半是墙体错位的小凹槽，无害）

其余六张图出生点可达 100%，没有死区，没有重复障碍。

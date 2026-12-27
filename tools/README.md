# 地图体检

八张手写地图（`maps/*.js`）的回归闸：抽出数据 → 跑栅格体检，CI 每次 push / PR 都跑 `./tools/mapcheck.sh --strict`。

```bash
./tools/mapcheck.sh            # 抽数据 + 体检
./tools/mapcheck.sh --strict   # DEAD_ZONE（站得下、走不进去的空腔）也算失败，CI 用这个
```

| 文件 | 是什么 |
|---|---|
| `tools/extract_maps.js` | 沙箱求值 `maps/*.js`，把模块注册的 `data` 落成 JSON（clinic 是 `data: DATA`，纯 `JSON.parse` 解不出来） |
| `tools/map_audit.py` | 体检本体：0.25 m 栅格 / 玩家半径 0.38 m / 死区阈值 0.5 m² / 贴脸 7 m |
| `tools/mapcheck.sh` | 上面两步的壳，CI 入口 |
| `tools/newmap.sh` | 生成一张新图骨架（空地 + 四边刷怪区 + 出生点）并登记到 `maps/catalog.js` |
| `tools/mapdata.json` | 生成物，不进仓 |
| `tools/mapaudit.json` | 生成物，不进仓 |

判据与历史背景见 `tools/map_audit.py` 顶部注释。

> 地图编辑器（`mapviz` / `mapcraft`）与地图广场已于 2026-12-28 停做并下线，源码只留在 git 历史里。

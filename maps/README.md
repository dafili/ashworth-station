# maps/ — 地图外包：交付要求与验收标准

> 一句话验收：**`./tools/mapcheck.sh --strict` 退出码 0**。CI（`.github/workflows/map-audit.yml`）跑的就是这一条，
> PR 上红的就是没过。判据常量全部写在 `tools/map_audit.py` 顶部，这份文档只是把它们翻成人话，冲突以脚本为准。

现状基线（2026-12-28 实测，8 张图全部 `err 0 / warn 0`）：

```
== 体检完成：8 张图 | err 0 / warn 0
== STRICT PASS：err 0，且无结构性死区
```

新图交上来，输出里必须出现上面这两行里的第二行。

---

## 1. 交什么（四件套，缺一件退回）

| 路径 | 必交 | 要求 |
|---|---|---|
| `maps/<id>.js` | 是 | 地图模块：`data`（碰撞与刷怪）+ 可选 `build(ctx)`（外观） |
| `maps/catalog.js` 一行 | 是 | `{id,name,size,sub,subEn,blurb,blurbEn}`；用 `tools/newmap.sh` 起手会自动登记（`--sub` / `--sub-en` 写游戏内短名） |
| `shots/<id>.jpg` | 是 | 选图屏卡面：**960 × 540**、≤ 160 KB（现有 8 张 31–128 KB） |
| 贴图 | 否 | 只准两种来源：`ctx.mkTex()` 运行时程序化生成，或仓库内 `tex/` 下的本地文件 |

三条硬性禁止：

- **禁外链**：不许 CDN、不许 `https://…` 贴图、不许运行时 fetch。
- **禁新依赖**：THREE 只准用 `build(ctx)` 里传进来的 `ctx.THREE`，不许 import 别的库。
- **禁改公共件**：`index.html` / `tools/` / `.github/` / 别人已交的图，一个字节都不许动。要加通用能力先单独提 PR 说清楚。

---

## 2. 命名

- `id`：`^[a-z0-9][a-z0-9-]*$`，小写字母 / 数字 / 连字符；`catalog` 是保留名。
- 文件名、`catalog.id`、`shots/<id>.jpg`、分支名 `map-<id>` **四处必须一字不差**（`newmap.sh` 会拦住非法 id）。
- `name`：英文专名（选图屏上显示），例 `Frozen Warehouse`。
- `sub` / `subEn`：游戏内标题条、暂停与胜负面板显示的短名（中文 / 英文），**必交**。中文写贴近场景的 4–6 字（例 `雨夜加油站`），英文写对应短名（例 `Rainy Night Gas Station`）。`index.html` 直接读这两个字段，不再按 id 硬编码；缺了会退回 `name`，体检直接 `err`（`MAP_SUB_MISSING` / `MAP_SUBEN_MISSING`），`--strict` 过不了。
- `blurb`：**35–70 汉字**（现有 8 张是 38–69），一句话说清「场地 + 主要掩体 + 怪从哪来」。别写形容词堆砌，玩家看的是这句。
- `blurbEn`：`blurb` 的英文版，**必交**。界面语言是英文时选图屏显示这一条，缺了中文会被留在英文界面里。写法：一大写字母开头、一句话、以句号收尾，30–60 词，别逐字直译中文，把场地 / 掩体 / 怪从哪来照样说清。

---

## 3. 数据契约

`maps/<id>.js` 是一个经典脚本，加载后注册到 `window.__MAP_MODULES__[id]`：

```js
(function () {
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  M["<id>"] = {
    id: "<id>",
    version: 1,
    data: { /* 见下表 */ },
    build: function (ctx) { /* 可选：只加视觉 */ }
  };
})();
```

单位一律**米**，Y 轴向上，原点在地图中心，`+Z` 朝南。别用像素、别用英尺。

### `data` 字段

| 字段 | 必填 | 说明与约束 |
|---|---|---|
| `version` | 是 | 从 `1` 起；改数据要 +1（进联机握手 `mapVer`） |
| `id` / `name` | 是 | 与 `catalog.js` 完全一致 |
| `env.background` | 是 | 天空底色，`#rrggbb` |
| `env.fog` | 是 | `{color, density}`，`density` 现有 0.013–0.018 |
| `env.ambient` / `env.hemi` | 是 | 环境光 / 半球光；`hemi` 用 `{sky, ground, intensity}` |
| `play.playerBounds` | **是** | 玩家可走矩形 `{minX,maxX,minZ,maxZ}`；缺了引擎退化成无限平面（`NO_BOUNDS`，err） |
| `play.enemyBounds` | 建议 | 僵尸夹取矩形。省掉等于复制 `playerBounds`；要比玩家区更小就把差值控制在 0.5 m 内，否则刷怪区会被夹回（`ZONE_OUT`） |
| `play.playerSpawn` | **是** | `{x,y,z}`，必须在 `playerBounds` 内，且距最近障碍 **≥ 0.38 m**（`SPAWN_IN_OBSTACLE`，err） |
| `play.floor` | 是 | `{bands:[{to, y}]}`，平地就一条 `[{to:1e9, y:0}]` |
| `play.obstacles` | **是** | 碰撞唯一来源，见 §4 |
| `play.spawnZones` | **是** | 3–5 个，见 §5 |
| `play.look` | 否 | 只在没写 `build` 时生效：`{ground: asphalt\|concrete\|gravel\|tile\|dirt, wall: ribsteel\|brick\|concrete\|wood}` |
| `play.lights` | 否 | 同上：`[{x,z,h,color,intensity,range}]`，缺省是四角泛光灯 |
| `data.visual` | 否 | 完整 3D 场景描述（`solids` / `platforms` / `links`），比 `build` 更省代码但表现力弱 |

`build` 为 `null` 或省掉时，引擎退化成程序化空地（沥青地面 + 车道线 + 波纹钢围栏），障碍按 `kind` 出外形：
`wall`（可带 `h`）/ `crate` / `car` / `pillar` / `container`（缺省）/ `circle`=油桶。先跑通、再手写。

### `build(ctx)` 能用的东西

`THREE`、`MAP`（含 `obstacles` / `enemyBounds` / `playerSpawn()`）、`MAT`、`world`（加进去就渲染）、
`fixtures`（灯池，喂 `{p,c,i,d}` 随距离点亮）、`addHit`、`addNormal`、`chamferBox`、`mkTex`、
`rand`、`TAU`、以及一长串 `tex*` 贴图工厂（`texRibWall` / `texCrateWood` / `texConcretePath` …，见 `index.html` 调用点）。

**铁律**：`build` 只准加视觉，碰撞只认 `play.obstacles`。所以——

- 视觉里挡人的东西，必须在 `obstacles` 里登记，否则玩家穿模；
- `obstacles` 里有的，视觉里必须有对应实体，否则是空气墙。

两边对不上（哪怕只差半个集装箱）一律退回。这条脚本量不出来，靠人工跑图。

---

## 4. `play.obstacles` 两种形状

```js
{"type":"box","minX":-18.25,"maxX":-15.75,"minZ":-18.75,"maxZ":-6.25}          // 轴对齐盒
{"type":"box","minX":…, "y0":0,"h":1.1}                                          // 可带高度：y0 默认 0，h 默认 2.6
{"type":"circle","x":-11.0,"z":-16.5,"r":0.42}                                  // 圆柱（油桶 / 柱脚）
```

- 只有这两种 `type`，别的直接 `BAD_OBSTACLE`（err）。缺 `min/max` 或缺 `x/z/r` 同样 err。
- 高度语义：盒顶 ≤ 脚底 + `0.55 m`（`STEP_UP`）就能站上去，所以**矮箱 = 可跳的掩体**，`h ≥ 2.6` 才是全遮挡。
- `circle` 的 `r` 是真实半径（油桶 0.42 这种），别写包围盒半径。
- 障碍完全落在 `playerBounds` 外 = `OBSTACLE_OUTSIDE`（warn）：玩家碰不到，白画。
- 两个盒互相重叠、且重叠面积占较小者的 ≥50%、大小比 ≥0.25 = `OBSTACLE_DUP`（warn）：拆开或合成一个。

---

## 5. `play.spawnZones` 刷怪区

```js
{"name":"north","weight":2,"rect":{"minX":-20.0,"maxX":20.0,"minZ":-23.2,"maxZ":-19.4}}
{"name":"brute-only","weight":1,"type":"brute","rect":{…}}   // 可选 type：只出该类型
```

- **3–5 个**。1 个 = 单方向挨打，6 个以上 = 四面糊脸，都不收。
- `weight ≥ 1`，按权重随机；**单区权重不得超过总和的一半**（否则等于只有一个方向）。
- `rect` 整体落在 `enemyBounds` 内，出界 > 0.5 m 报案 `ZONE_OUT`（warn）。
- 区内必须至少有一个僵尸站得住的格子（全被障碍吃掉 = `ZONE_BLOCKED`，err）。
- 区内僵尸必须走得到 `playerSpawn`（被墙彻底隔断 = `ZONE_CUT_OFF`，err）。
- 整区最远点到出生点 < 7 m（`SPAWN_CLEARANCE`）= `ZONE_TOO_CLOSE`（warn）：贴脸刷怪。

本节只有 `3–5 个` 与 `单区权重 ≤ 总和一半` 两条是人工验收，其余五个码脚本都会量。

---

## 6. 硬判据（脚本量，PR 上自动跑）

| 码 | 级别 | 判据 |
|---|---|---|
| `NO_BOUNDS` | err | 缺 `playerBounds` |
| `BAD_OBSTACLE` | err | 未知 `type`、`box` 缺 min/max、`circle` 缺 x/z/r |
| `SPAWN_OUT` | err | 出生点在 `playerBounds` 外 |
| `SPAWN_IN_OBSTACLE` | err | 出生点距最近障碍 < 0.38 m |
| `BAD_ZONE` | err | 刷怪区 `rect` 缺 min/max |
| `ZONE_BLOCKED` | err | 刷怪区里没有一个能站僵尸的格子 |
| `ZONE_CUT_OFF` | err | 刷怪区的僵尸走不到出生点 |
| `UNREACHABLE` | warn | 可走格里从出生点走不到的 ≥ 5%（可达率必须 ≥ 95%） |
| `DEAD_ZONE` | info / `--strict` 下失败 | 站得进去但走不进去的空腔；≥ 6 m² 或落在刷怪区里升 warn |
| `ZONE_OUT` | warn | 刷怪区超出 `enemyBounds` > 0.5 m |
| `ZONE_TOO_CLOSE` | warn | 刷怪区整区最远点 < 7 m |
| `OBSTACLE_DUP` | warn | 两盒重叠占较小者 ≥ 50% |
| `OBSTACLE_OUTSIDE` | warn | 障碍完全在 `playerBounds` 外 |
| `SIZE_MISMATCH` | warn | `catalog.size` 与 `playerBounds` 宽/深差 > 1.0 m |

**交付标准：`err` 与 `warn` 都必须 0**（现有 8 张就是 0 / 0）。`warn` 不是「有空再修」，是退回项。
脚本判据：栅格 0.25 m、玩家半径 0.38 m、僵尸半径 0.50 m、死区阈值 0.5 m²（小于它的当墙体夹角噪声忽略）、贴脸阈值 7.0 m。

`catalog.size` 写法是 `"42 × 36 m"`（乘号两边有空格），数字必须等于 `playerBounds` 的宽 × 深，四舍五入到整米。

---

## 7. 脚本量不出来的四条（人工验收，跑三分钟就露）

1. **出生点 8 m 内不许有怪**。`ZONE_TOO_CLOSE` 只量整区最远点，管不住「角落贴脸」。
2. **有一条能跑起来的环线**：从出生点出发能绕场一圈回出生点。可达率 100% 也可能是条死胡同。
3. **掩体有高低差**：至少 1/3 的障碍是腰高（`h` 0.9–1.4，挡身体不挡视线），至少 2 处全遮挡（`h ≥ 2.6`）。清一色等高 = 平地。
4. **至少三个方向来怪**，别让玩家开局就能背墙堵一个口。

---

## 8. 体量预算（现有 8 张的实测区间，超出先问）

| 项 | 现有区间 |
|---|---|
| 场地平面（`playerBounds`） | 780 – 2116 m²（26×30 到 46×46） |
| 障碍数 | 14 – 49 |
| 刷怪区 | 3 – 5 个 |
| `maps/<id>.js` 体积 | 3 KB – 93 KB（`clinic` 最大 93,266 B） |

一张图超过 100 KB 就该想想是不是贴图堆太多了。

---

## 9. 起手与自查命令

```bash
# 1. 生成骨架（自动登记 catalog，写完立刻跑一次体检）
./tools/newmap.sh my-yard "My Yard" 36x30 "一句选图屏文案" --sub "我的院子" --sub-en "My Yard"

# 2. 手写 play.obstacles 与 build，随时自查（--strict 必须绿）
./tools/mapcheck.sh --strict

# 3. 只看结论
tail -3 /tmp/map-audit-last.md
```

`mapcheck.sh` 需要 node 20+（CI 用 `actions/setup-node`）。产物 `tools/mapdata.json` / `tools/mapaudit.json` 是生成物，已在 `.gitignore` 里，别提交。

---

## 10. 提交规范

- 分支 `map-<id>`，PR 标题 `feat(map): <id>`。
- PR 正文贴三段证据，缺一段直接退回：
  1. `./tools/mapcheck.sh --strict` 的最后三行（含 `== STRICT PASS：err 0，且无结构性死区`）；
  2. 你那张图的体检明细行（`[<id>] … m² | 障碍 N | 可走 M 格 | 可达 x% | 死区 0 m²`）；
  3. `shots/<id>.jpg` 的卡面 + 一句设计意图（几米纵深、主要掩体、怪从哪来）。
- 联机握手带 `mapId / mapVer / mapSha`（`sha` 是 `data` 的稳定哈希）：**改了数据就必须 +version**，否则同房间的房主与客人对不上地形，握手直接拒进（`reason:'map'`）。

---

## 11. 现有 8 张图的基线数字（2026-12-28 实测）

| id | 占地 m² | 障碍 | 刷怪区 | 可走格 | 可达 | 死区 | 文件 |
|---|---|---|---|---|---|---|---|
| ashworth-station | 948.5 | 39 | 4 | 12831 | 100.0% | 0 m² | 3.1 KB |
| backyard | 1132.8 | 14 | 3 | 16984 | 100.0% | 0 m² | 52.9 KB |
| clinic | 1156 | 49 | 5 | 12592 | 100.0% | 0 m² | 93.3 KB |
| frozen-warehouse | 1512 | 21 | 3 | 21635 | 100.0% | 0 m² | 25.4 KB |
| gas-station | 1080 | 28 | 4 | 14383 | 100.0% | 0 m² | 40.2 KB |
| rooftop | 780 | 20 | 3 | 10567 | 100.0% | 0 m² | 49.1 KB |
| shipment | 2116 | 24 | 5 | 26755 | 100.0% | 0 m² | 13.1 KB |
| supermarket | 920.2 | 31 | 3 | 9264 | 100.0% | 0 m² | 48.6 KB |

注：`ashworth-station` 是老站台，场景还在 `index.html` 里硬搭（`build=null`），**外包一律开新 `id`，别照它抄**。

---

## 12. 直接不收

- 只给外观不给 `play.obstacles`（等于一张贴图，玩家能穿墙）。
- 视觉与碰撞对不上（穿模 / 空气墙）。
- 出生点、刷怪区靠「反正玩起来差不多」糊过去。
- 改 `index.html`、改别人的图、加依赖、外链资源。
- 编数字：`catalog.size`、`blurb`、体检输出手抄或改写。CI 会重新算一遍，对不上就是退回。

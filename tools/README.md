# 地图体检台

给《丧尸围城》八张地图做「看得见 + 查得出 + 改得动 + 能试玩」的工具，不碰游戏运行时代码。

## 一条命令

```bash
./tools/mapcheck.sh              # 抽数据 → 体检 → 生成可视化
./tools/mapcheck.sh --open       # 跑完打印 mapviz.html 绝对路径
./tools/mapcheck.sh --serve 8802 # 顺便起 http 服务（编辑器试玩要用）
```

产物：

| 文件 | 是什么 |
|---|---|
| `tools/mapdata.json` | 沙箱求值 `maps/*.js` 得到的原始地图数据（clinic 是 `data: DATA`，只能跑 JS 不能 `JSON.parse`） |
| `tools/mapaudit.json` | 体检结果：栅格掩码 + 每图问题清单 + 原始 `data`（编辑器要拿 `play.floor` / `env` / `visual` 重建草稿） |
| `tools/mapviz.html` | 自包含页面（数据内嵌），双击就开，不用起服务：左边选图、中间俯视图、右边问题清单，点问题会定位闪烁 |

改了地图就重跑一遍 `mapcheck.sh`，三个产物一起刷新。

**在线入口（手机也能开）**：`https://siege.dafili.cn/tools/mapviz.html?edit=1`。
它跟游戏同源，所以「试玩」能把草稿直接塞进 `index.html?draft=1`（跳过封面自动开局）。
`ship.sh` 会随发车把这个生成物传到线上；`tools/mapviz.tpl.html` 是模板（带 `__DATA__` 占位符，**别直接传线上**），
`tools/mapviz_app.html` 只是给老书签的跳转壳。

两个编辑器互链，不用记地址：体检台顶栏「**草图搭建 ↗**」→ `tools/mapcraft.html`（3D 房间/推拉那套，`import ../vendor/three.module.min.js`）；
mapcraft 顶栏「**地图库 →**」回体检台。两边「试玩」走同一条路（塞 `localStorage.ashworthDraft` → `../index.html?draft=1`），
mapcraft 导出的 play JSON 跟 mapviz 草稿同形，直接喂 `tools/map_intake.py` 上架。新建默认场地 36×30 m，跟 `newmap.sh` 默认一致。

## 做一张全新地图

```bash
./tools/newmap.sh <id> "名字" 36x30 ["选图屏文案"]
```

写两处：`maps/<id>.js` 骨架（生在 `playerBounds` + 3 个刷怪区 + 出生点，0 障碍）与 `maps/catalog.js` 的一行登记（不登记选图屏里选不到）。
骨架 `build: null` ⇒ `index.html` 退化成程序化空地（沥青地面 + 车道线 + 波纹钢围栏），碰撞永远只认 `play.obstacles`。
跑完默认跟一次 `./tools/mapcheck.sh --strict`，新图直接进编辑器左栏；细调后把导出的 `<id>.play.js` 贴回覆盖 `play` 段，再 `ship.sh` 发车。

## 玩家投稿 → 上架（闭环）

玩家在 `tools/mapviz.html?edit=1` 里造完图，点「**保存到本机**」存到浏览器；要上架就去广场「**我的**」卡片点「**上架官方**」——那是真 `POST /api/map-submit`，审核状态直接显示在卡片上。

> 编辑器里原来还有个「上架码」纯复制按钮（给出一行 `MP1.xxx`），2026-12-27 已删（两个入口两套流程容易乱）。
> 老码还能用：玩家/旧文档里留下的 `MP1.` 码照样能走下面这条命令行入库。

```bash
/usr/local/bin/python3 tools/map_intake.py --code-file /tmp/submit.txt   # 文件/stdin 里的 MP1 码
/usr/local/bin/python3 tools/map_intake.py --issue 106 --reply            # 直接从 issue 取码，结论回贴该单
```

它做七件事：解包（MP1 码 / 导出的 `.js` / 裸 JSON 都吃）→ 校验（边长 16–120 m、出生点净距 ≥0.55 m 且不埋障碍、障碍 ≤300、刷怪区在 enemyBounds 内）→ **补缺**（没刷怪区就沿四边扫空位自动生成 north/west/east，权重按离出生点距离给 2/1；没 env 用默认夜色）→ 落 `maps/<id>.js` + `maps/catalog.js` → 无头 chromium 按「出生点平视中心」截 `shots/<id>.jpg`（960×540，render 补丁糊引擎每帧回写的相机）→ 跑 extract/audit/build → 打印审图报告。

体检有 err 默认**回滚**（maps/ catalog/ shots/ 全部还原），`--keep` 才留；`--dry-run` 只审不落盘；`--replace` 覆盖同 id；`--id` 改名；`--ship` 过了直接发车。

刷怪区为什么必须补：`MAP.pickSpawn()` 在 `spawnZones` 为空时返回 null，`spawnOne()` 只能落到 `{x:0, z:enemyBounds.minZ+1}` 一个点，等于全图僵尸从一个点涌出来。

缩略图靠无头 chromium 真渲染（`--use-gl=swiftshader`），容器里没中文字体时 HUD 会变方框 ⇒ 装一份 Noto Sans SC 到 `/usr/share/fonts/truetype/notosc/` 再 `fc-cache -f`。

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

## 编辑器（`mapviz.html` 里的「编辑」按钮）

- `?edit=1` 直接进编辑模式。点障碍选中并拖（Shift 拖 = 平移视野），方向键微调 0.05 m（Shift 0.5 m），Delete 删，Ctrl+Z 撤销。
- 「+圆 / +盒」后在图上点一下落件；拖白点改出生点；右栏直接改 `kind` / 坐标 / `playerBounds` / `enemyBounds` / `playerSpawn`。
- 改一下就按同一套判据在浏览器里复算（0.25 m 栅格 + 0.38 m 半径 + 洪水），右栏给「草稿问题 / 基准问题」对照，热区跟着变——不跑 python 就知道改完是好还是坏。
- 「导出 play」下载 `<id>.play.js`（`play: { ... }` 段），贴回 `maps/<id>.js` 的 `data.play`，`build()` 一个字不动；同一份草稿顺手存进 localStorage，重开还在。
- 「试玩」把草稿塞进 `localStorage.ashworthDraft` 再开 `../index.html?draft=1`：走真引擎（`makeMap` 吃草稿，视觉仍由 `loadMapModule` 提供），能跑能撞。**必须用 http 打开**（`./tools/mapcheck.sh --serve`），file:// 下每个页面是独立源，localStorage 传不过去。
- 自动化探针：`window.__MAPEDIT__.state()` / `.exportText()` 只读当前状态，方便脚本验收。

## 已知局限

- 只管数据层（`play` 里的碰撞与刷怪）。`visual.solids` 那些装饰几何、以及 `clinic` 那种自定义 `build()` 场景，工具只画不判；视觉上像墙但没进 `obstacles` 的东西，体检器看不见。
- 僵尸半径 0.5 m 是估值，`e.radius` 实际按怪物类型有浮动；刷怪区可达性判定对半径敏感的场景要人工复核。
- 只算静态可达性，不算「被尸体/箱子动态堵住」「一波怪挤在一起互相卡」这类运行时情况。

## 上次体检结论（2026-12-27）

八张图 `err 0 / warn 0`，`--strict` 通过，全部 100% 可达、0 m² 死区：

| 地图 | 面积 | 障碍 | 可走格 |
|---|---|---|---|
| ashworth-station | 948.5 m² | 39 | 12831 |
| backyard | 1132.8 m² | 14 | 16984 |
| clinic | 1156 m² | 49 | 12592 |
| frozen-warehouse | 1512 m² | 21 | 21635 |
| gas-station | 1080 m² | 28 | 14383 |
| rooftop | 780 m² | 20 | 10567 |
| shipment | 2116 m² | 24 | 26755 |
| supermarket | 920.2 m² | 31 | 9264 |

上一轮（12-26）那六条 warn 全消了：`gas-station` `south-road` 贴脸、`supermarket` `south-door` 4.9 m 靠出生点外移解决；
`clinic` 楼梯井旁那块 3.6 m² 死角靠东护栏内收归零。

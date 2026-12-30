---
name: ashworth-map-authoring
description: 为 dafili/ashworth-station（Ashworth Station 合作生存 FPS）新增或改造一张地图的端到端工作流：一句话场景需求单 → 只读审计 → 数据层与布局自检 → canvas 程序化视觉与灯光 → hitTargets 1:1 校验 → 无头 Chromium 冒烟/截图/回归 → Git 与 Draft PR 交付。当用户说“给 ashworth-station 画一张新图 / 加地图 / 新 map / 写 maps/<id>.js / 地图审计 / mapcheck / hitTargets 不一致 / 地图验收 / 交接地图任务”时使用。
---

# Ashworth Station 地图作者工作流（Stage 0 → 5，含交付）

> 本技能来自 `unfinished`（Ashworth Unfinished，废弃烂尾楼）一图的实战：36×34 m、49 障碍、5 spawnZones、mapSha `ee6fed78`，一次通过验收并合并。照此执行可避免本轮踩过的所有坑。
>
> 参考文档（按需读）：
> - `references/engine-contract.md` —— 引擎契约、`build(ctx)` 注入、mapSha/version、hitTargets 与碰撞真源、灯光与 FX 机制
> - `references/layout-design.md` —— 数据层 layout 设计规则与自检口径（障碍上限、通道宽度、腰高比例、出生点视野、环线）
> - `references/art-and-lighting.md` —— canvas 程序化贴图、材质、`fixtures` 灯光预算、FX 与 reduced-effects
> - `references/cdp-validation.md` —— 无头 Chromium（SwiftShader）环境、探针 `__awmp`、截图力学、6 视角/8 图回归
> - `references/brief-template.md` —— 一句话场景需求单模板（id/name/元素→障碍映射/拓扑默认/自动补全规则）
> - `references/pr-and-git.md` —— 分支、提交范围、fork 流程、Draft PR 正文模板、token 与权限陷阱
> - `references/sculta-props.md` —— Sculta 硬表面道具：语法 3 坑（含复现命令）、三 part 合并范式、导出/校验、引擎光照实测、许可核对
> - 脚本（`scripts/`）：`map_selfcheck.py`、`cdp_smoke.mjs`、`cdp_shots.mjs`、`cdp_batch.mjs`、`cdp_hit_verify.mjs`、`cdp_reduced.mjs`、`deliver.sh`、`check_sculta_license.sh`
> - 示例：`references/example-unfinished-selfcheck.json`（selfcheck 的 points/loops 配置样例）
> - 占位（不参与流程，勿当规范读）：`references/api-docs.md`、`scripts/process.py`、`assets/template.json`

## 0. 铁律（任何阶段都不可违反）

1. **不改禁止清单**：`index.html`、`tools/`、`.github/`、其他 `maps/*.js`、`zombies/`、`characters/`、`live.json`、`ship.sh`、`maps/README.md`。新地图只新增 `maps/<id>.js`、`maps/catalog.js` 一行、`shots/<id>.jpg`。
2. **数据不可变**：一旦数据层（`DATA` 的 `env/play/visual`）定稿并自检通过，后续只改 `build(ctx)` 视觉/命中，**不得再改数据**；`mapSha = FNV-1a(JSON.stringify([env,play,visual]))` 与 `version` 必须保持不变。真要改数据 → 必须同时 bump `version`（模块与数据两处）并在汇报中写明新 sha。
3. **无外部资源**：贴图全部 canvas 程序化（`cvs/mkTex`）；禁止外链图片/CDN/模型/字体。
   - **唯一例外：硬表面道具（Sculta GLB）** —— 2026-12-29 试点通过后生效，边界见 §5.6。仅限「柜 / 架 / 机箱 / 管道 / 路障」这类**静态硬表面小件**，产出放 `props/<kind>.glb`；必须同时满足 §5.6 全部硬规则（单件 ≤3 mesh、metalness 上限、`sculta-3d@0.6.0` MIT 版本硬拦、CREDITS）。
   - **例外不覆盖**：人物 / 僵尸 / 枪模 / 植被 / 有机与曲面主体仍**禁止**外部或生成模型，只能只读引用仓库既有 `characters/`、`weapons/`、`zombies/` 资源。
4. **碰撞只认 `MAP.obstacles`**：视觉网格不得被当作碰撞真源；`hitTargets` 只用于子弹/视线射线。
5. **hitTargets 1:1**：只对 `MAP.obstacles` 中 `h >= 0.9` 的障碍各生成 **1 个**不可见命中体（`MeshBasicMaterial({visible:false})`，不渲染 = 不增 draw call），尺寸与 obstacle 同 bounds。**禁止**给视觉网格、地面、门柱、低障碍（h<0.9）、拆分件、`InstancedMesh` 调 `addHit`。首次落地就按此规则写，别事后返工。
6. **灯只走 `fixtures.push({p,c,i,d})`**：地图内不得自建 PointLight/SpotLight；引擎只取最近 POOL=6（COARSE 4）盏。
7. **FX 只走 `ctx.SM_FX`**：`sway`/`flicker`/`dust` 由引擎 tick 驱动；不得自定义 `window.update<Map>FX`。`SM_FX.dust` 非空会启用 `updateSupermarketFX`，注意兼容 `reduced-effects`。
8. **阶段门禁**：默认每个阶段（0/1/2/3/4）先汇报、等确认再进下一阶段。**自动模式**：当用户明确说“一口气做完 / 直接出图 / 自动模式 / 不用每步确认”时，阶段 0–3 连续执行，只在以下情况停下确认：(a) 需要修改已定稿的数据（会改 mapSha/version）；(b) 触发 commit/push/开 PR；(c) 遇到权限受阻或验收失败无法自行修复。未获授权不 commit/push/开 PR；PR 永远 Draft，不推 main、不合并、不转 Ready（除非用户明确指示）。
9. **不编造验证结果**：所有验收命令贴原文；SwiftShader 软件渲染必须如实标注（1–4 fps，非真机性能）。
10. **密钥不落盘**：token 只放环境变量或临时文件，用完删除并提醒轮换。

## 0.5 需求单：用户只说一句场景怎么开工

用户给“公园 / 地铁站 / 医院 / 码头 / 游乐场”这类一句话需求时，先读 `references/brief-template.md`，自动补全：`id`（查重 `maps/catalog.js`）、`name`、主题三元素、时间/天气（缺省夜+薄雾）、尺寸（缺省 36×34 m）、障碍预算（≤49）、5 个 spawnZones 权重（2/1/1/1/2）、出生点（南侧，`(0,0,+D/2-2.2)` 附近）、色调（冷底+暖点缀）、2 个视觉地标；并按模板里的“主题元素 → 障碍映射”保证腰高障碍 ≥1/3。缺失项在阶段 0/1 汇报用一行“已按默认补全”说明。若用户给了明确值，以用户为准。

## 1. 阶段 0：只读审计（不写代码、不改仓库）

目的：确认基线、引擎契约、验收工具与现有地图惯例。

```bash
cd <repo>                      # 本地仓库（如 /home/user/1777897/ashworth-station）
git status && git log --oneline -5
git remote -v                  # 注意 origin 可能是镜像代理；fork 流程见 references/pr-and-git.md
ls maps shots tools
sed -n '1,120p' maps/README.md # 只读：地图约定与验收口径
```

必读锚点（在 `index.html` 中 grep，行号会漂，按函数名定位）：

- `function addHit(m)`、`hitTargets.length=0; fixtures.length=0`（OPEN_LOT 分支，`build(ctx)` 调用点与注入表）
- `SM_FX` / `updateSupermarketFX` / `freezeFX`（`reduced-effects`）
- `window.__awmp`（自动化探针：`map()`, `hitTargets()`, `player`, `renderer`, `getState()`, `fire()`, `THREE`, `scene`, `camera`）
- `OPEN_LOT`、`mapSha`、`MAP_SUB`（新地图 = OPEN_LOT 分支；`MAP_LABEL`/`MAP_SUB` 取自 `maps/catalog.js` 的 `name`/`sub`/`subEn`，新图登记 catalog 即自动同步，不再硬编码）
- 碰撞常量：玩家 r=0.38、僵尸 r=0.50、STEP_UP 0.55、障碍默认 h=2.6 / y0=0

验收工具（`tools/`）：

```bash
node tools/extract_maps.js          # 必须先跑：map_audit.py 读 tools/mapdata.json，不认文件参数！
./tools/mapcheck.sh --strict        # 与 CI(.github/workflows/map-audit.yml) 等价；目标 err 0 / warn 0 / 无 DEAD_ZONE
```

阶段 0 产出：基线 commit、现有地图文件形态（`maps/<id>.js` 的模块契约：IIFE 注册 `window.__MAP_MODULES__[id] = {id, version, data, build(ctx)}`）、`maps/catalog.js` 条目格式、`shots/*.jpg` 规格（960×540、无 HUD/标题、≤160 KB）、障碍上限（看 `tools/map_audit.py` 与 `tools/newmap.sh`；本轮为 49 个，已达上限）。**确认基线干净后再进阶段 1。**

## 2. 阶段 1：数据层 + 布局自检

### 2.1 模块骨架

```js
(function () {
  "use strict";
  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});
  var DATA = { version: 1, id: "<id>", name: "<Title>", env: {...}, play: {...}, visual: {...} };
  // build(ctx) 见阶段 2/3
  M["<id>"] = { id: "<id>", version: 1, data: DATA, build: buildMap };
})();
```

`DATA.sha` 不手写：由引擎从 `[env, play, visual]` 计算 FNV-1a（8 位 hex）。写完用探针 `__awmp.map().sha` 读回核对。

### 2.2 play 段必须满足（判据见 `references/layout-design.md`）

- `playerSpawn` 放南侧开阔施工区（例：`(0, 0, 14.8)`）；出生点净距 > 1.5 m。
- 5 个 `spawnZones`，权重合计后**单区 ≤ 50%**（本轮 7 总权重：2/1/1/1/2 → 28.6% max）；每区有效格距出生点 ≥ 8 m；**出生点对每区矩形 0 直视**（有遮挡物）。
- 障碍总数 ≤ 49（audit 上限）；`kind` 唯一命名、可读；`type: "box"`（minX/maxX/minZ/maxZ）或 `"circle"`（x,z,r），`y0`、`h`。
- 腰高障碍 `0.9 ≤ h ≤ 1.4` 占全部障碍 **≥ 33.3%**；全遮挡 `h ≥ 2.6` ≥ 2；台阶类 `h ≤ 0.55`。
- 主通道净宽 ≥ 1.8 m，门洞 ≥ 1.4 m；任意两障碍/边界之间禁止 0.6–1.0 m 的“假通道”缝（0.05–1.4 m 间隙自查）；至少 3 个方向来敌；至少 2 条闭合环线（外环 + 内环）。
- 不要设计“玩家能钻、僵尸不能钻”的窄巷（r 0.38 vs 0.50 阴影带）。

### 2.3 布局自检（每改一次数据都跑）

```bash
node tools/extract_maps.js
./tools/mapcheck.sh --strict
python3 <skill>/scripts/map_selfcheck.py <id> <config.json>   # config: {"points":[{name,x,z}],"loops":{name:[[x,z],...]}}
```

`map_selfcheck.py` 分 A–J 节：A 尺寸/面积、B 高度分布与腰高/全遮挡/台阶比例、C spawnZones 数量/权重/8m/可达、D 出生点对各区直视、E 最宽路径瓶颈（spawn→zone、spawn→关键点）、F 环线各段瓶颈、G 假通道间隙、G2 r0.38/r0.50 阴影带、H 来敌方向 ≥3、I 出生点净距、J 玩家/僵尸可达格。配置样例见 `references/example-unfinished-selfcheck.json`。**阶段 1 报告必须贴 mapcheck 与 selfcheck 原文 + mapSha + 49 障碍清单。**

## 3. 阶段 2：程序化视觉（canvas 贴图 + 灯光 + 结构）

### 3.1 大文件走“parts 拼装”流水线（推荐）

手写 minified 单文件不可维护。本轮做法（可复用）：

```
<work>/.tmp/audit/parts/
  p1_head.js        头 + 工具函数（grain/blob/drip/crack/specks）
  data_line.txt     一行 DATA（由数据脚本生成）
  p2_tex.js         全部 canvas 贴图函数
  p3_build_a.js     build 入口、材质、光照 fixtures、基础几何、buildObstacleHits()
  p4_structural.js  墙体/柱/楼板/楼梯/脚手架壳
  p5a_props.js      道具批 A（堆料、工棚、油罐…）
  p5b_props.js      道具批 B（围挡、泥地、积水…）
  p6_extras.js      天空/远景/灯光细节/FX 注册/收尾
build_final.py      拼接 + 标识符改名 + 去空白/注释（无模板字符串、无正则字面量，避免破坏）
```

**永远不要直接编辑 `maps/<id>.js`**——改 parts，重跑 `build_final.py` 生成 `maps/<id>.js` 与可读副本 `<work>/tmp/...readable.js`。若引擎侧要求“不改数据只改 build”，parts 里保持 `data_line.txt` 不变即可保证 sha 不变。

### 3.2 美术要点（详见 `references/art-and-lighting.md`）

- 主题先定“光的方向与色温”：废弃工地 = 冷月光 + 靛蓝天 + 暖钠灯点缀；材质避免大块纯色，cvs 512² 基色 + blob 污渍 + drip 水渍/锈痕 + specks 颗粒 + grain 噪点。
- 结构元素清单（来自本轮验收）：裸露立柱、脚手架、楼板/天井、电梯井黑洞（纯视觉下沉盒 + 深色材质，非空洞）、积水（低反光/高光贴图）、临时工棚、钢筋堆、木方堆、卷扬机、围挡/大门、外围泥地、远处城市剪影 + 塔吊/屋顶灯。
- 几何用 `chamferBox` 做倒角，重复件用 `InstancedMesh`（但**不要**给它 addHit）。
- 灯：`fixtures.push({p:[x,y,z], c:0xRRGGBB, i:强度, d:距离})`；再加视觉灯罩/光晕/光柱（`U.beams`）营造氛围；遵守 POOL=6 预算，重要灯位放主路径。
- FX：`SM_FX.sway.push({node, base, spd, ph, amp})`、`SM_FX.flicker.push({...})`、`SM_FX.dust = U.dust`（非空触发 `updateSupermarketFX`，需实现 `U.dust` 几何/材质与 `U.tick` 更新）；`U.tick` 注册方式见引擎 `SM_FX` 惯例；`reduced-effects` 下 `freezeFX(true)` 应冻结摆动/闪烁但画面仍完整。

### 3.3 命中体（首次就写对）

```js
function buildObstacleHits() {
  var O = MAP.obstacles || [], i, o, h, y0, m, hitMat = new THREE.MeshBasicMaterial({ visible: false });
  for (i = 0; i < O.length; i++) {
    o = O[i]; h = o.h === undefined ? 2.6 : o.h; y0 = o.y0 || 0;
    if (h < 0.9) continue;                         // 低障碍不挡子弹
    if (o.type === "circle") {
      m = new THREE.Mesh(new THREE.CylinderGeometry(o.r, o.r, h, 14), hitMat);
      m.position.set(o.x, y0 + h / 2, o.z);
    } else {
      m = new THREE.Mesh(new THREE.BoxGeometry(o.maxX - o.minX, h, o.maxZ - o.minZ), hitMat);
      m.position.set((o.minX + o.maxX) / 2, y0 + h / 2, (o.minZ + o.maxZ) / 2);
    }
    m.userData.hitKind = o.kind || "";
    world.add(m); addHit(m);                       // 全图唯一 addHit 调用点
  }
}
```

在 `build(ctx)` 末尾（所有 `InstancedMesh.flush()` 之后）调用一次。任何其他 `addHit` 都是 bug。

## 4. 阶段 3：验证与截图（无头浏览器）

所有命令在仓库根起静态服务器（例：`python3 -m http.server 8765`），URL 带 `?map=<id>&ui=off&probe=1`。

```bash
node <skill>/scripts/cdp_smoke.mjs "http://127.0.0.1:8765/?map=<id>&ui=off&probe=1" out/smoke.json 150
node <skill>/scripts/cdp_hit_verify.mjs "http://127.0.0.1:8765/?map=<id>&ui=off&probe=1" out/hit.json out/probes.json
node <skill>/scripts/cdp_shots.mjs "http://127.0.0.1:8765/?map=<id>&ui=off&probe=1" out/views <id> views.json
node <skill>/scripts/cdp_batch.mjs "http://127.0.0.1:8765/" out/batch.json ashworth-station,backyard,clinic,frozen-warehouse,gas-station,rooftop,shipment,supermarket,<id>
node <skill>/scripts/cdp_reduced.mjs "http://127.0.0.1:8765/?map=<id>&ui=off&probe=1" out/reduced 0 14.8 0 0
```

**关键坑（详见 `references/cdp-validation.md`）**：

- 无头 Chromium + ANGLE/SwiftShader 只能写“软件渲染”，帧率 1–4 fps → 游戏 dt=min(frameDt, 0.05) 走得很慢；**第一波需 ≥150 s 等待**（40 s 不够）。
- `?ui=off&probe=1` 仍会显示静态 `#launch` 与 `body.booting`；脚本需移除 `#launch`、去 `booting` class，再 **真实 click `#screens #cta`** 才能进 `playing`。
- 截图前：`Emulation.setDeviceMetricsOverride {width:960,height:540,deviceScaleFactor:1}`；锁 `renderer` pixelRatio=1 并 `setSize(innerWidth, innerHeight, false)`；隐藏 HUD：`for (el of document.body.children) if (el.id !== 'c') el.style.display = 'none'`；机位用 `player.pos.x/z, yaw (0=朝北 -z, +yaw 朝西), pitch`，眼高 1.68。
- 6 视角覆盖：主入口/大厅/核心天井/脚手架走廊/外围施工区/鸟瞰或标志物；发现画面瑕疵就改 parts 重抓。
- 缩略图 `shots/<id>.jpg`：从最佳视角（例：`shots_02_hall_columns`）用 Chromium 整页截图后转 960×540 JPEG（质量 ~72–80，≤160 KB），**必须无 HUD、无标题文字、无 launch 屏**。
- 8 图回归：`cdp_batch.mjs` 对全部已有地图跑 playing/移动/开火/第一波 0 错误，确认新地图未破坏引擎。
- 随机/动画导致的像素差：若只改命中体，允许用同机位截图做“噪声对比”说明画面未变（本轮做法）。

阶段 3 验收清单（必须全部贴原文）：`node --check maps/<id>.js`、`node tools/extract_maps.js`、`./tools/mapcheck.sh --strict`（9 图 err0/warn0/无 DEAD_ZONE）、selfcheck、smoke（hit=高障碍数、playing、移动/开火/第一波 0 错误）、hit_verify（数量、AABB、射线 N/N、calls/tris 与改前一致）、6 视角截图、8 图回归、reduced-effects。

## 5. 阶段 4：Git 与 Draft PR

- 新分支基于最新 upstream main（例 `01da193`），只提交 3 个文件：`maps/<id>.js`、`maps/catalog.js`（仅 +1 行）、`shots/<id>.jpg`。不改 `index.html`、不 bump build stamp。
- 提交信息：`feat(map): add <Name> (<id>) co-op survival map`（末行 `Co-Authored-By: Nuwax <noreply@anthropic.com>`）。
- 无原仓库写权限 → fork 流程：推到自己的 fork 的 `map-<id>` 分支，开跨仓库 Draft PR：`base <upstream>:main`，`head <fork>:map-<id>`，标题 `feat(map): <Name> (<id>)`，正文按 8 项模板（见 `references/pr-and-git.md`）。**先验证远端 main 与本地父 commit 一致**；fork main 落后 + classic PAT 缺 `workflow` scope 会导致 push/merge-upstream 全部失败，此时停手汇报并请用户 Sync fork 或换带 `workflow` scope 的 token，**不要**试图绕过或用 API 造孤立 commit。
- 汇报：PR 链接、head SHA、Draft 状态、diff 文件列表（确认 3 个且无 index.html）；临时 token 删除并提醒轮换。

## 5.5 交付物：三件套 zip + 可直下链接（默认执行，必做）

验收全绿后**不要只报“文件在哪”**，必须把可下载的东西直接给到用户。默认自动执行（用户说过“做完直接交付，不用问”），只有推 main / 合并 / 转为 Ready PR 才需要确认。

```bash
bash <skill>/scripts/deliver.sh <repo_root> <map_id> [base_ref]
# 例：bash scripts/deliver.sh /home/user/1777897/ashworth-station library
# stdout 最后一行 = S3 直链；stderr = 打包清单与上传记录
```

产物：`/tmp/opencode/<id>-map.zip`，内含 `maps/<id>.js`、`maps/catalog.js`、`shots/<id>.jpg`、`catalog.patch`（catalog 的 +1 行 diff，便于人工只贴一行）。

**硬规则**

1. 贴给用户的必须是 **302 解析后的 S3 直链**（`https://s3p.nuwax.com:9443/<hash>.zip`）。**禁止只贴 `/api/f/...?ak=...`** —— 该地址是 302 跳转，部分浏览器/下载器不跟随，用户会下到 0 字节文件（已真实发生）。
2. 贴出前自检，把真实结果附在汇报里：
   ```bash
   curl -sL -w '%{http_code} %{size_download}\n' -o /tmp/chk.zip "<直链>" && unzip -l /tmp/chk.zip | tail -4
   ```
   期望 `200` + 与 zip 一致的字节数。
3. 链接是**临时**的，必须在消息里明说；用户回头说“失效了”，直接重跑 `deliver.sh` 重发，不要辩解不是自己问题。
4. 打包只装那 3 个文件（+ patch），不带 `.tmp/`、不带其他地图、不带 `index.html`。
5. 交付消息要给：提交号、`mapSha`、包内各文件字节数、自检结果（状态码/字节数）、链接。

## 5.6 props 交付规范：Sculta 硬表面道具（试点通过，受控使用）

铁律 3 的唯一例外落地在这里。**先看预算再动手**：现有地图 draw calls 151–493，预算上限 400。

### 5.6.1 目录与交付物

```
props/
  <kind>.glb            # 引擎加载的唯一产物（对应 MAP.obstacles 里的 kind）
  <kind>.sculta         # 可复现源文件，必须进仓
  <kind>.preview.png    # 四视图渲染，进 PR 便于人工看图
  CREDITS.md            # 来源 + 工具版本 + 许可（见 §8.3）
  LICENSE.sculta        # 上游包内 LICENSE 原文，随包分发时留存
```

### 5.6.2 硬规则（缺一即不予交付）

1. **同材质必须合并成单 mesh**。Sculta 里用 `add()` 把同材质的 part 并成一个 part，导出即单 mesh。标准范式是**三 part**：
   ```sculta
   shell = _carcass | add(_hood) | add(_door_l) | add(_door_r)   # 涂装钢板
   base  = _plinth  | add(_conduit)                              # 铸铁底座
   brass = _latch   | add(_hinge_l0) | add(_hinge_l1) | add(_hinge_r0) | add(_hinge_r1) | add(_gland)
   ```
   **每道具 ≤3 mesh（= ≤3 draw call，含地板共 4）**。实测：不合并是 12 mesh / 13 calls，合并后 3 / 4，triangles 1,674、GLB 74 KB，几何与 bbox 不变。
2. **预算口径**：每图 10 个道具 = **+30 calls**（合并前是 +120）。放超过 10 个必须先跑 `cdp_hit_verify.mjs` 看 `calls` 再加。
3. **metalness 上限**（否则道具在游戏里发黑，比 canvas 还难看）：
   - 涂装金属 / 大面积钢板 **≤0.15**，粗糙度 0.5–0.6
   - 小件金属（黄铜铰链、闩锁、管件）**≤0.55**，粗糙度 0.3–0.4
   - 铸铁 / 底座 **≤0.10**，粗糙度 ≥0.7
   - **前提**：这套数值依赖 `index.html:2642-2644` 现状 —— `scene.environment = PMREM(RoomEnvironment)` 但 **`environmentIntensity = 0.24`**，配 `AmbientLight(0x2a3138,0.6)` + `HemisphereLight(0x6b7b86,0x161a1c,0.45)` + ACES / exposure 1.04。**这些参数一改，必须用 `engine-check.html` 复测亮度再定数值**（实测 met 0.55/0.9 → 0.12/0.55 后平均亮度 38.0 → 44.5、p95 76.2 → 103.4）。
4. **可动件默认静态**：柜门、检修门、抽屉一律做静态几何，不做交互。某张图真要开合 → 门拆成**独立 mesh**（draw call 约回到 5），并在 PR 正文写明交互由谁驱动；**不得**为此改 `index.html`（铁律 1）。
5. **尺寸 1:1 对齐障碍**：导出后 bbox 必须等于 `MAP.obstacles` 该条的 `w × d × h`，且 `y0 = 0`（落地）。误差 >0.005 m 视为不合格。同时确认三个 part 全部 `watertight=true / non_manifold=0 / nan=0`、`textures=0`。
6. **许可硬拦**：只允许 `sculta-3d@0.6.0`（MIT）。`≤0.5.1` 是 **GPL-3.0-or-later，禁止使用**（会污染分发）。交付前跑：
   ```bash
   bash scripts/check_sculta_license.sh <path-to>/node_modules/sculta-3d
   ```
   非 MIT 或版本不是 0.6.0 → 直接 die。核对方法见 §8.5。
7. **上线清单**：`props/` 是新增目录，`ship.sh` 需要按 `weapons/` 模式加 `PROP_FILES` 收集块 + 上传块（dry-run 先看清单），不做这一步道具在线上会 404 静默消失。

### 5.6.3 最小流程

```bash
sculta eval --strict --scene --out props/<kind>.glb \
  --render props/<kind>.preview.png --draw /tmp/<kind>.svg --view quad --size 768 props/<kind>.sculta
bash scripts/check_sculta_license.sh node_modules/sculta-3d   # MIT + 0.6.0
node <bbox 校验>                                              # 见 references/sculta-props.md
```

## 6. 交付前自检（逐项打勾）

- [ ] 只新增/改动了允许的 3 个文件；`git diff --stat` 干净
- [ ] `DATA` 未偏离阶段 1 定稿；`__awmp.map().sha` 与 version 符合预期
- [ ] `mapcheck.sh --strict`：err 0 / warn 0 / 无 DEAD_ZONE；selfcheck 全 PASS
- [ ] `hitTargets().length == obstacles.filter(h>=0.9).length`；逐障碍 Ray 全中；无额外 addHit；draw calls 未增
- [ ] smoke：playing、移动、开火、第一波 0 错误、无 console exception
- [ ] 6 视角截图复查；`shots/<id>.jpg` ≤160 KB、960×540、无 HUD
- [ ] 8 图回归通过；reduced-effects 正常
- [ ] 报告如实标注 SwiftShader、已知瑕疵、回滚方式
- [ ] 资产来源已确认：全部 canvas 程序化，或已在 CREDITS/PR 正文列明来源与许可（§8）
- [ ] 交付链接已自检 `200` + 字节数与自己一致，且给的是 S3 直链（§5.5）
- [ ] 若用了 props：每道具 ≤3 mesh、metalness 在 §5.6.2 上限内、bbox 与 `MAP.obstacles` 1:1、`check_sculta_license.sh` 通过、`props/` 已进 `ship.sh` 清单（§5.6）
- [ ] props 的 CREDITS 已写明「Sculta 0.6.0（MIT）」与生成命令，PR 正文「资产来源」一节已同步（§8.3）

## 7. 反模式速查

| 反模式 | 后果 / 正确做法 |
|---|---|
| 在 `maps/<id>.js` 直接改并手工压缩 | 不可维护；改 parts 重跑 `build_final.py` |
| 给视觉网格/地面/门柱/InstancedMesh 加 `addHit` | hitTargets 膨胀（本轮 83 vs 45）；只由 `buildObstacleHits()` 对高障碍生成 |
| 改了数据不 bump version | 多人握手 `mapVer/mapSha` 校验失败 |
| 自建 PointLight / `window.updateXxxFX` | 引擎灯光池与 reduced-effects 失效 |
| 等 40 s 就断言第一波没过 | SwiftShader 慢，等 ≥150 s |
| 直接用 `map_audit.py maps/<id>.js` | 它忽略文件参数；先 `extract_maps.js` |
| 在不 secure/缺 workflow scope 的 token 上硬推 fork | 403/422；停手报告，请用户 Sync fork 或换 token |
| 把 PAT 写进文件/命令回显/技能 | 泄露；只放环境变量，用后删并提醒轮换 |
| 未确认就正式 PR / 合并 / 推 main | 违反阶段门禁 |
| 只给 `/api/f/...?ak=` 地址当交付 | 用户下到 0 字节；必须给 302 解析后的 S3 直链（§5.5） |
| 把工具生成的资产直接塞进地图却不改许可/CREDITS | 违反上游 GPL/CC-BY 归属要求；见 §8 |
| Sculta 导出不做同材质合并（12 mesh/13 calls/件） | 10 个道具就是 +120 calls，直接顶穿 400 预算；用 `add()` 并成 3 part（§5.6.2） |
| 直接搬 Blender 味的金属参数（metallic 0.8–1.0） | 引擎 `environmentIntensity` 只有 0.24，道具渲染发黑；涂装 ≤0.15、小件 ≤0.55（§5.6.2） |
| 用 `sculta-3d@0.5.x`（或更早）生成资产 | 该版本是 GPL-3.0-or-later，会污染分发；只许 0.6.0（MIT），`check_sculta_license.sh` 硬拦（§8.5） |
| 给 `add()`/`cut()` 的参数里再套 `| at=(...)` | 解析报 `expected '(', got '='`；`at=` 只能作为 `add/cut` 的关键字参数（§references/sculta-props.md） |

## 8. 许可、来源与 CREDITS

地图代码本身随 `dafili/ashworth-station` 仓库走，**不改该仓库的许可**；本节约束的是“我们往地图里塞了什么资产”以及“怎么标注”。

### 8.1 资产来源的三类，各有各的规矩

| 来源 | 允许？ | 许可/标注要求 |
|---|---|---|
| canvas 程序化贴图（`cvs`/`mkTex` 现画） | ✅ 默认唯一正道 | 无第三方权利，无需标注；仅受仓库自身许可约束 |
| 引擎/仓库已有资源（`zombies/`、`characters/`、`maps/*.js` 内的既有贴图） | ✅ 只读引用 | 沿用仓库许可，不改其文件（见铁律 1） |
| 第三方工具/AI 生成的几何或贴图（Sculta 生成的硬表面 GLB） | ✅ 仅限硬表面道具，规则见 §5.6 | 必须写进 CREDITS + 在交付汇报里列明生成工具、版本、许可；工具版本硬锁 |

### 8.2 许可口径（写清楚，别含糊）

- **Sculta**：**`0.6.0` 是 MIT**（2026-12-29 核实，三处证据见 §8.5）。旧口径「GPL-3.0」只对 **≤0.5.1** 成立，已作废。
  - **只许 `sculta-3d@0.6.0`**；`0.4.6 – 0.5.1` 的 npm `license` 字段是 `GPL-3.0-or-later`，**禁止使用**（产物与本仓许可混装会污染分发）。
  - CREDITS 写：「`<kind>.glb` — Sculta 0.6.0（MIT, Copyright (c) 2026 wrong-nebula and Sculta contributors） — 生成命令 `<cmd>` — 用于 maps/`<id>`.js 的 `<kind>`」。
  - 升级版本前：重核 §8.5 三处证据 + 重跑 `check_sculta_license.sh`，许可只要不是 MIT 立即停用。
- **CC-BY / CC0 素材**（贴图、HDR、字体外的一切）：CC0 无义务（仍建议标注）；**CC-BY 必须署名**，CREDITS 写“标题 / 作者 / 来源链接 / 许可版本”。
- **禁止**：任何 ND（禁止演绎）素材进地图；任何要求“仅非商业”的素材进本仓库（与仓库许可可能冲突）；来源不明/爬取的贴图。
- **SPDX**：新增的独立源文件（如自建 JS/Python 工具）在文件头一行写 `SPDX-License-Identifier: <仓库许可>`；地图模块 `maps/<id>.js` 由引擎加载压缩产物，**不加** 注释头（会进 hash/体积），许可信息写在 PR 正文与 CREDITS。

### 8.3 CREDITS 放哪

1. **构建期**：`CREDITS.md` 放仓库根（若上游已有则追加小节，不新建重复文件）；每条格式：
   `- <资产名> — <作者/工具> <版本> — <许可> — <来源链接>（用于 <地图 id> 的 <kind>）`
2. **PR 正文**：`references/pr-and-git.md` 的 8 项模板里“## 数据与验收”之后补一行“## 资产来源”——列出第三方资产与许可；没有就写 `全部为 canvas 程序化，无第三方资产`。
3. **运行期**：不在地图内挂 UI 版权字样（会污染画面/截图）；如需在游戏内展示，走上层页面而**不是** `maps/<id>.js`。
4. **交付 zip**：`deliver.sh` 只装 3 个文件，**不含** CREDITS —— 交付消息里单独说明 CREDITS 落在哪个 PR 的哪一节。

### 8.4 一条硬检查

交付前在 PR 正文回答一句：**“这张图里有任何不是 canvas 现画的东西吗？”** 答“有” → 必须同时给出来源 + 许可 + CREDITS 位置，否则不得交付。

### 8.5 材质与工具链硬约束（试点结论）

1. **metalness 上限**（与 §5.6.2 同源）：涂装金属 ≤0.15、小件金属 ≤0.55、铸铁 ≤0.10；前提是引擎当前光照（`environmentIntensity = 0.24` + Ambient/Hemi + ACES/exposure 1.04）。**光照一变就复测**，别照抄数值。
2. **版本硬锁 + 自动拦截**：交付脚本在检测到 `props/` 时自动跑
   ```bash
   bash scripts/check_sculta_license.sh <repo>/node_modules/sculta-3d
   ```
   判据：`package.json` 的 `name == sculta-3d`、`version == 0.6.0`、`license == MIT`，且包内 `LICENSE` 首行含 `MIT License`。任一不符 → `die` 并打印哪一项不符、当前值是什么。
3. **核对方法（三处一致才算数）**：
   ```bash
   # ① npm 全版本 license 字段（看清楚 ≤0.5.1 是 GPL）
   python3 -c "import json,urllib.request;d=json.load(urllib.request.urlopen('https://registry.npmjs.org/sculta-3d'));[print(v,d['versions'][v].get('license')) for v in d['versions']]"
   # ② 包内 LICENSE 原文（随包分发，最权威）
   head -3 node_modules/sculta-3d/LICENSE
   # ③ 上游仓库 main 的 LICENSE + README §License（GitHub 直连不通时走 gh-proxy）
   curl -sL https://gh-proxy.org/https://raw.githubusercontent.com/wrong-nebula/sculta/main/LICENSE | head -3
   ```
   **判据**：三处都指向 MIT 才写 `CREDITS` 为 MIT；任一处是 GPL → 停用该版本，不要“取最宽松”也不要“取最严格”，先问。
4. **禁止**把 Sculta 源码或其 WASM 二进制打进本仓库 / 地图包；只提交生成的 `.glb` + `.sculta` 源 + CREDITS + LICENSE 原文。

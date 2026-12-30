# Git / 分支 / Draft PR 交付（阶段 4）

## 1. 提交范围（只允许 3 个文件）

```
maps/<id>.js       新增
maps/catalog.js    仅 +1 行（新地图条目，保持原有缩进/逗号风格）
shots/<id>.jpg     新增（960×540，≤160 KB）
```

- **不**改 `index.html`（不 bump build stamp）、`tools/`、`.github/`、其他 `maps/*.js`、`zombies/`、`characters/`、`live.json`、`ship.sh`、`maps/README.md`。
- `git diff --stat` 必须只有这 3 个文件；提交前 `git status` 干净（未跟踪的临时文件不在仓库内）。
- 分支基于最新 upstream main（本轮 `01da193`）；不要基于旧 fork main。
- 提交信息：
  ```
  feat(map): add <Name> (<id>) co-op survival map

  Co-Authored-By: Nuwax <noreply@anthropic.com>
  ```
- 本地先 commit（不要 push main）。PR 永远 **Draft**，不转 Ready、不合并、不推 upstream main（除非用户明确授权）。

## 2. 远程情况与 fork 流程

- 上游：`dafili/ashworth-station`（可能本身是 fork；本轮其主仓为 `AUAggy/ashworth-station` 的 fork）。
- 本地 `origin` 可能是镜像代理 URL（如 `https://gh-proxy.org/https://github.com/...`）；push 前确认 `git remote -v`。
- 若 token 对原仓库只有只读权限（403），用户授权后走 fork：
  1. 确认 `<fork>/ashworth-station` 存在且其 `main` **已经包含** upstream main 最新提交（本轮 `01da193`，包含 `.github/workflows/map-audit.yml`）。
  2. `git remote add fork https://github.com/<fork>/ashworth-station.git`，认证用环境变量（`GIT_ASKPASS`/`credential.helper=!f()` 或 `git -c http.extraHeader="Authorization: Basic $(printf x-access-token:$GITHUB_TOKEN | base64 -w0)"`），**不要把 token 写进 remote URL、`.git/config`、命令历史文件或任何仓库文件**；API 调用用 `curl -H "Authorization: Bearer $GITHUB_TOKEN"`。
  3. 推分支：`git push fork map-<id>`（只推该分支）。
  4. 开跨仓库 Draft PR（`gh` 或 REST API）：
     - `base = dafili:main`，`head = <fork>:map-<id>`
     - `title = feat(map): <Name> (<id>)`
     - `draft = true`
  5. 汇报：PR 链接、head SHA、Draft 状态、diff 文件列表、确认只有 3 个文件且无 index.html。

### 权限陷阱（本轮真实踩坑）

| 现象 | 原因 | 处理 |
|---|---|---|
| 推原仓库 403 | token 用户对 `dafili/ashworth-station` 只有 pull | 走 fork 流程 |
| 推 fork 被拒：`refusing to allow a Personal Access Token to create or update workflow .github/workflows/map-audit.yml without workflow scope` | fork 的 `main` 落后于 upstream（缺该 workflow），分支基线包含它；classic PAT 只有 `public_repo`，无 `workflow` scope | **停手**：请用户点 fork 页 “Sync fork” 把 fork main 同步到 upstream main，或换带 `workflow` scope 的 token / 给写权限协作者 |
| `merge-upstream` API 422 同因 | 同上 | 同上 |
| 用 Git Data API 在 fork 上直接造分支 ref 返回 404 | 只能为 fork 已有 ref 可达的 commit 建 ref | 放弃此路，不要反复试 |
| 用户说已 Sync fork 但 fork main 未变 | 同步未成功/同步的是别的分支 | 用 API/`git ls-remote` 核实 fork main SHA；仍不符就再次停手报告，不要继续重试推送 |

**永远不要把 token 写进仓库文件、`.git/config`、技能文件或日志；临时文件用完 `rm`；token 在对话中出现过就提醒用户轮换/作废。**

## 3. Draft PR 正文模板（8 项）

```markdown
## 概述
新增合作生存地图 `<id>`（<Name>）：<一句话主题>。尺寸 <W>×<D> m，<N> 个障碍，<K> 个 spawnZones（权重 …），playerSpawn (<x>, <z>)。

## 改动文件
- `maps/<id>.js`（新增，<size> B）
- `maps/catalog.js`（+1 行：<id> 条目）
- `shots/<id>.jpg`（新增，960×540，<size> B）
未改 `index.html`（未 bump build stamp）、未改 `tools/`、`.github/` 及其他地图/文件。

## 数据与验收
- `version` = 1（模块与数据），`mapSha` = `<sha>`（引擎 FNV-1a，探针读回）
- `mapcheck.sh --strict`（9 图）：`<贴原文摘要>` err 0 / warn 0 / 无 DEAD_ZONE
- 布局自检 `map_selfcheck.py`：A–J 全 PASS（腰高 17/49=34.7%，5 zones max 28.6%，出生点 0 直视，瓶颈/环线/假通道…）`<贴关键行>`

## hitTargets 1:1 校验
- `hitTargets().length` = 45 = `obstacles.filter(h≥0.9).length`（低障碍 4 个 h<0.9 无 hit）
- 逐障碍射线：45/45 命中自身；AABB 与 obstacle bounds 偏差 0（≤0.02）；材质 `visible:false`；唯一 addHit 调用点为 `buildObstacleHits()`
- 无新增 draw call（calls 与修复/基线一致）
- 修复说明（若曾不一致）：原先视觉网格/拆分件/InstancedMesh 等多余 addHit 已全部移除，改为以 `MAP.obstacles` 为唯一真源；补齐遗漏的高障碍（脚手架×3、木方堆本体、卷扬机笼身、电梯井门洞横杆，如适用）

## 冒烟（无头 Chromium 156 + ANGLE/SwiftShader 软件渲染）
- `?map=<id>&ui=off&probe=1`：state=playing，移动 ✔，开火 ✔，第一波 ✔（等待 150 s），errors=0
- 如实说明：SwiftShader 软件渲染 1–4 fps，非真机性能

## 截图与缩略图
- 6 视角：`<目录>/shots_01_...png` … `shots_06_...png`（说明各机位）
- 缩略图：`shots/<id>.jpg`（960×540，<size> B，无 HUD/标题）

## 8 图回归
- `cdp_batch.mjs` 对 ashworth-station, backyard, clinic, frozen-warehouse, gas-station, rooftop, shipment, supermarket, <id>：全部 playing / 移动 / 开火 / 第一波 / 0 错误
- `reduced-effects` 正常（FX 冻结、画面完整）

## 已知瑕疵
- SwiftShader 软件渲染验证，非真机性能
- <如实列出>：如露天无屋顶（背景为夜空穹顶）、主入口立柱分道较窄、泛光灯悬臂/灯杆是纯视觉、泥地贴图重复感、电梯井黑洞为纯视觉下沉盒（碰撞按高障碍完整阻挡）、等

## 回滚方式
删分支 / 关闭本 PR，或 `git revert <commit>`；本改动不涉及 `index.html` 与其他共享文件，回滚无副作用。
```

## 4. 交付汇报格式（发给用户）

- PR 链接
- head SHA
- Draft 状态（Draft / Ready）
- diff 文件列表（3 个，无 index.html）
- 若失败：停在哪一步、原文报错、可选方案

## 5. 收尾

- 删除临时 token 文件；提醒用户“这枚 classic PAT 已在对话中出现，请轮换/作废”。
- 本地仓库保持在任务分支上，不要切回/推 main。

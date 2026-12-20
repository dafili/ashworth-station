# AGENTS.md — 给在这个仓库里干活的 agent 看的约定

这个仓库是多人/多 agent 并行开发用的：`main` = 线上 `https://siege.dafili.cn/` 的现状（`2d.html` 发布在 `https://siege.dafili.cn/2d.html`），任何改版都从 `main` 拉分支、提 PR 回来。

> English version: see [`AGENTS.md`](AGENTS.md).

## 硬规则

1. **不直推 `main`**。分支名 `agent/<来源>-<主题>`（例 `agent/nuwax-deathmatch`），PR 写清 base build、新 build、改了哪几个函数。
2. **只做最小 diff**。`index.html` 是约 690 KB 单文件，禁止整份重排/展开/格式化——一旦变成 3.5 MB 全文件 diff，别人就没法合。
3. 页面里的版本戳 `build YYYYMMDD-xxxxxxxx` 每次改动要换新，合并后用它核对线上是不是同一份。
4. `live.json` 是公开运行期配置（音效、平衡、角色、联机地址），不写密钥。
5. 动语音/音频（`audioSession`、`getUserMedia`、`MediaRecorder`）必须在真实浏览器里验一遍，写清测过的浏览器。
6. 不引外部 CDN、不加构建步骤：站点 = `index.html` + `maps/*.js`（经典脚本，`<script src>` 加载），只要 `maps/` 目录与 `index.html` 放在一起就能直接打开（不再要求单文件）。地图数据与建造函数留在 `maps/<id>.js`，不要再内嵌回 `index.html`。

## 双语

- 游戏内置 zh/en 语言切换；玩家可见文案放在 `index.html` 的运行期 i18n 表和 `admin.html` 各自的表里。新增 UI 文案时同时补英文，并在英文模式下确认无残留中文。
- `live.json` 的数据驱动名称（角色名）带 `nameEn` 字段，同时保留中文 `name`。

## 本地验证

- 直接开 `index.html` 或打 `https://siege.dafili.cn/`。
- 联机/语音走 `wss://siege.dafili.cn/mqtt`（见 `live.json` 的 `config.net`），要 HTTPS + 真实麦克风权限。

## 许可

MIT，见 `LICENSE`（上游版权归 AUAggy）；`vendor/LICENSE` 为 three.js 的许可。

# 丧尸围城（Undead Siege）· 联机合作 / 死斗

单文件浏览器僵尸生存 FPS，three.js + WebGL，无构建步骤。
最多 4 人联机合作，另有死斗模式；界面中英文可切换。

**3D 版（丧尸围城）：<https://siege.dafili.cn/>**

**2D 版（丧尸围城 2D 版）：<https://siege.dafili.cn/2d.html>**

基于 [AUAggy/ashworth-station](https://github.com/AUAggy/ashworth-station)（MIT）的改版；本仓库的 `main` 就是线上 `https://siege.dafili.cn/`（`index.html`）与
`https://siege.dafili.cn/2d.html`（`2d.html`）当前部署的文件。

> English docs: see [`README.md`](README.md).

## 与上游的差别

- 改名「丧尸围城 / Undead Siege」，进场改成启动台（选模式 → 选地图 → 选角色），不再是上游那套菜单
- 双语界面（English / 中文），菜单内可切换，默认按 `navigator.language`
- 两张地图：Ashworth Station / Shipment
- 最多 4 人联机合作（MQTT over WSS，见 `live.json` 的 `config.net`）
- 死斗模式（房主权威 FFA），可带机器人
- 2D 版（`2d.html`）：自包含单文件，无尽波次打到死为止
- 参数后台 `admin.html`，读写 `live.json`
- 手机触屏 HUD，竖屏出「请横屏游玩」遮罩
- 页面版本戳 `build YYYYMMDD-xxxxxxxx`

## 多方开发

这个仓库给多个 agent/开发者并行改版用：`main` = 线上 `/`，改版一律从 `main` 拉分支提 PR，不直推。约定见 `AGENTS.md`（最小 diff、分支命名、build 戳换新）。

## 目录

| 路径 | 内容 |
|---|---|
| `AGENTS.md` | 多 agent 并行开发的约定 |
| `index.html` | 游戏本体（单文件） |
| `2d.html` | 丧尸围城 2D 版（无尽波次），自包含单文件 |
| `live.json` | 运行期配置：联机 / 平衡数值 / 角色 |
| `admin.html` | 参数后台页面 |
| `vendor/` | three.js、GLTFLoader、模型、许可 |
| `tex/` | 贴图 |
| `shots/` | 地图缩略图 |

## 许可

MIT，见 `LICENSE`（上游版权归 AUAggy）；`vendor/LICENSE` 为 three.js 的许可。

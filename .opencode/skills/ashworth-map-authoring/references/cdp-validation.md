# 无头 Chromium 验证与截图（阶段 3）

## 1. 环境事实（本轮实测）

- 容器内只有 **headless Chromium 156 + ANGLE/SwiftShader 软件渲染**，无真 GPU → 帧率约 **1–4 fps**。
- 游戏逻辑 `dt = min(frameDt, 0.05)` → 游戏时间比真实时间慢约 10–20 倍。**等待第一波需要 ≥ 150 s 真实时间**（40 s 不够，第一波刷出约需 80 s）。
- 所有结果必须标注“SwiftShader 软件渲染，不代表真机性能/帧率”。
- 静态服务器：`python3 -m http.server 8765`（仓库根），URL 形如 `http://127.0.0.1:8765/?map=<id>&ui=off&probe=1`。

## 2. 通用启动参数（脚本已内置）

```
chromium --headless=new --no-sandbox --disable-dev-shm-usage
  --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist
  --window-size=1024,576 --hide-scrollbars
  --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-renderer-backgrounding
  --remote-debugging-port=<port> --user-data-dir=/tmp/cdp-<x>-<port> about:blank
```

- 用 CDP（Node 22+ 内置 `WebSocket`/`fetch`；`import { spawn } from 'node:child_process'`）。
- 等待就绪：轮询 `!!(window.__awmp && __awmp.map().id && __awmp.renderer.info.render.calls > 0)`。
- `?ui=off&probe=1` 仍会显示启动屏 `#launch` 和 `body.booting`：
  ```js
  document.getElementById('launch')?.remove();
  document.body.classList.remove('booting');
  // 再真实点击：#screens #cta → 进入 playing
  ```
- 收集 `Runtime.exceptionThrown` 与 `console` 错误，冒烟要求 `exceptions.length === 0`。

## 3. 脚本用法（`scripts/`）

```bash
# 1) 冒烟：加载、playing、移动、开火、第一波、错误
node <skill>/scripts/cdp_smoke.mjs "http://127.0.0.1:8765/?map=<id>&ui=off&probe=1" out/smoke.json 150
#    输出：state、hit、calls、tris、sha、ver、moved、fired、wave、errors

# 2) 命中体 1:1 校验（+可选 probes）
node <skill>/scripts/cdp_hit_verify.mjs "<url>" out/hit.json [out/probes.json]
#    probes.json: [{"name":"scaffold-1", "from":[x,y,z], "dir":[0,0,1], "far":8, "expect":"scaffold"}, {"name":"ground", ..., "expect":null}]

# 3) 多视角截图（views.json 为数组 [{name, x, z, yaw, pitch}]（yaw=0 朝北，+yaw 朝西；输出 <outDir>/<prefix>_<name>.png））
node <skill>/scripts/cdp_shots.mjs "<url>" out/views <id> views.json

# 4) 多地图回归（8 张旧图 + 新图）
node <skill>/scripts/cdp_batch.mjs "http://127.0.0.1:8765/" out/batch.json ashworth-station,backyard,clinic,frozen-warehouse,gas-station,rooftop,shipment,supermarket,<id>

# 5) reduced-effects 检查
node <skill>/scripts/cdp_reduced.mjs "<url>" out/reduced 0 14.8 0 0
```

> 若脚本参数与你的使用不一致，以 `--help`/首行注释为准，必要时复制修改到工作目录，别改技能本体。

## 4. 截图力学（关键）

1. `Emulation.setDeviceMetricsOverride({ width: 960, height: 540, deviceScaleFactor: 1, mobile: false })`。
2. 锁像素比，保证 1:1 输出 960×540：
   ```js
   const r = __awmp.renderer;
   const orig = r.setPixelRatio.bind(r);
   orig(1); r.setSize(innerWidth, innerHeight, false);
   r.setPixelRatio = () => {};
   ```
3. 隐藏全部 HUD/overlay：`for (const el of document.body.children) if (el.id !== 'c') el.style.display = 'none';`（canvas id 为 `c`）。
4. 摆放机位：
   ```js
   const p = __awmp.player;
   p.pos.x = X; p.pos.z = Z; p.pos.y = 0; p.yaw = YAW; p.pitch = PITCH;
   ```
   - `yaw = 0` 朝北（-z）；`+yaw` 向西（-x）；相机眼高 1.68。
5. 等 2–5 个渲染帧（`await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))` 多次，或 sleep 1–2 s）后 `Page.captureScreenshot({ format: 'png', captureBeyondViewport: false })`。
6. 6 个视角建议覆盖：① 南门/主入口外看大厅；② 大厅柱网+天井；③ 核心区（天井+电梯井）；④ 脚手架走廊；⑤ 西/北外围（工棚/堆料/泥地）；⑥ 高空鸟瞰或标志物（塔吊/灯塔/远景）。命名 `shots_01_...` 到 `shots_06_...`。
7. 缩略图 `shots/<id>.jpg`：选画面信息量与构图最好的视角（本轮 `shots_02_hall_columns`），PNG → JPEG（PIL `quality≈76`, `optimize=True`），**确认 960×540、≤160 KB（本轮 80,529 B）、无 HUD/标题/启动屏**。转换命令示例：
   ```python
   from PIL import Image
   im = Image.open('shots_02_hall_columns.png').convert('RGB').resize((960,540), Image.LANCZOS)
   im.save('shots/<id>.jpg', quality=76, optimize=True)
   ```
8. 像素差异核对（改命中体等应无画面变化时）：用 PIL 比对同一机位 6 张图，统计 `|diff| > 阈值` 的像素占比（噪声量级 < 1%），写进报告。

## 5. 冒烟判定

- `state === 'playing'`
- `hit === __awmp.map().obstacles.filter(o => (o.h??2.6) >= 0.9).length`（本轮 45）
- 移动：按住 W/`sendKey` 0.5 s 后 `player.pos` 位移 > 0.3 m（或直接改 `pos` 验证 clamp）
- 开火：`__awmp.fire()` 后 `weapons` 弹药减少、无异常
- 第一波：等待 ≥150 s 直到 `getState().wave >= 1` / 敌人数 > 0；记录“第一波已刷”
- `errors` / `exceptions` 为空
- `calls` / `tris` 与修复前对比（hitTargets 修复应不增 draw call；本轮 355）

## 6. 回归

- `cdp_batch.mjs` 逐图跑：加载 → playing → 移动 → 开火 → 报错为空。任何旧图变红都要排查是否碰了公共文件（本任务本不该碰）。
- `./tools/mapcheck.sh --strict` 覆盖全部 9 张图：`err 0 / warn 0 / 无 DEAD_ZONE`。
- `node --check maps/<id>.js` 语法检查。
- `node tools/extract_maps.js` 后 `python3 tools/map_audit.py` / `mapcheck.sh`（记住 `map_audit.py` 忽略文件参数，读 `tools/mapdata.json` 全量）。

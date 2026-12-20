# zombies/ — 丧尸样式模块（外包包契约）

丧尸外观从 `index.html` 拆出来，跟 `maps/` 一个思路：**目录同步装载，本体开局按需注入**。
默认样式 `classic` 仍指向 `vendor/zombie.glb`（Quaternius "Animated Zombie"，CC-BY 3.0），老路径不变。

```
zombies/
  catalog.js      window.__ZOMBIE_CATALOG__ = [{id, name, nameEn, blurb}, ...]   ← 启动台只读这一份
  classic.js      window.__ZOMBIE_MODULES__["classic"] = {id, version, data}
  <id>/           外包交付包（见下）
    meta.json
    model.glb
    LICENSE
    thumb.png
```

## 运行时契约

`zombies/catalog.js` 在 `index.html` 的 module 脚本之前以经典 `<script src>` 同步加载；页面只读 `id / name / nameEn / blurb`。

玩家在启动台「丧尸样式」里选中后，点开始才动态注入 `zombies/<id>.js`（经典脚本）：

```js
(function () {
  var Z = (window.__ZOMBIE_MODULES__ = window.__ZOMBIE_MODULES__ || {});
  Z["<id>"] = {
    id: "<id>",
    version: 1,
    data: {
      model: "./zombies/<id>/model.glb",
      targetH: 2.6,                       // 归一化后的目标身高（米），引擎按包围盒自动缩放/居中/落地
      clips: { walker: "...", runner: "...", crawler: "...", brute: "...", conductor: "..." },
      author: "...",
      license: "CC-BY 3.0"
    }
  };
})();
```

- `data.clips` 是「敌人类型 → GLB 里的动画名」。匹配规则：先精确名，再忽略大小写的子串（例如 `Walk` 能命中 `Zombie|ZombieWalk`）。缺项按 `walker:Walk / runner:Run / crawler:Crawl / brute:Walk / conductor:Walk` 兜底。
- URL 参数 `?zombie=<id>` 预选；`?ui=off` 跳过启动台时按 `?zombie=` → `localStorage.ashworthZombie` → 目录首项 顺序取。
- 模块拉不到 ⇒ 退回目录首项；样式与模型都失败 ⇒ 退回程序化方块僵尸（游戏不空场）。
- 联机握手包带 `zombieId / zombieVer / zombieSha`（`sha` = `djb2(stableStringify(data))`）；任一项与房主不一致 ⇒ 协商返回 `{ok:false, reason:'zombie'}`，不让人进。
- 老后台配置 `config.assets.zombieModel` / `config.assets.zombieTargetH` 改成非默认值时仍然覆盖样式模块（兼容旧 preset）。

## 外包交付包（`zombies/<id>/`）

| 文件 | 必填 | 说明 |
|---|---|---|
| `meta.json` | 是 | 见下 |
| `model.glb`（或 `meta.model`） | 是 | glTF 2.0 二进制，带骨骼 + 动画 |
| `LICENSE` | 是 | 原始许可全文，≥40 字节；必须是可再分发的许可（CC0 / CC-BY 等） |
| `thumb.png` | 是 | ≥200 字节的 PNG，选样式屏/验收用 |

`meta.json` 字段（全部必填）：

```json
{
  "id": "classic",
  "name": "经典尸群",
  "nameEn": "Classic horde",
  "blurb": "一句话卖点",
  "author": "Quaternius",
  "license": "CC-BY 3.0",
  "source": "https://quaternius.com/",
  "targetH": 2.6,
  "model": "model.glb",
  "clips": { "walker": "Walk", "runner": "Run", "crawler": "Crawl", "brute": "Walk", "conductor": "Walk" }
}
```

硬性要求（`verify_zombie_pack.py` 逐条量，不过就没收）：

1. `model.glb` 是合法 glTF 2.0 GLB（`magic=glTF`、`version=2`、头长度等于文件大小），≤ 4 MB。
2. 至少一条骨架（`skins >= 1`），三角形 1..20000，内嵌贴图 ≤ 4 张。
3. 动画里必须有 `Walk`、`Run`、`Crawl` 三条（子串匹配），且 `meta.clips` 的五个类型都能在动画名里找到。
4. `meta.id` 是 `[a-z0-9-]+`，`meta.license` 不能是 empty / none / proprietary / unknown。
5. 坐标朝向：**Y 轴向上、面朝 +Z（与 `vendor/zombie.glb` 一致）**；引擎按包围盒高度缩放到 `targetH`，原点不必在脚底，但水平居中假定对称。
6. 交付时随包附上原始许可与来源 URL；写进 `meta.author` / `meta.license` / `meta.source`。

验收命令（本机，退出码 0 才算过）：

```
/usr/local/bin/python3 verify_zombie_pack.py zombies/<id>
```

过了之后在 `zombies/<id>.js` 写 14 行模块（照 `classic.js` 抄，`model` 改成 `./zombies/<id>/model.glb`），并在 `zombies/catalog.js` 追加一条 `{id, name, nameEn, blurb}`。

## 投稿

在本仓库开 issue 或 PR，附 `zombies/<id>/` 目录、`zombies/<id>.js` 和 `zombies/catalog.js` 条目；先跑上面的闸，退出码 0 才收。样式 `data` 进联机握手（`zombieId / zombieVer / zombieSha`），同房间必须同一个包。


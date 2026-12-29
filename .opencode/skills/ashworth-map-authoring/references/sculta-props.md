# Sculta 硬表面道具参考（试点结论，2026-12-29）

配套 `SKILL.md` §5.6 与 §8.5。本文件只写“怎么做 + 踩过的坑”，不重复规则条文。

## 1. 适用边界

| 可以做 | 不要做 |
|---|---|
| 配电柜、机柜、货架、管束、路障、通风箱、配电箱等**静态硬表面**小件 | 人物 / 僵尸 / 枪模 / 植被 / 有机曲面主体（铁律 3 例外不覆盖） |
| 单件 ≤3 mesh、≤20k tris、≤150 KB | 可交互动画（门/抽屉要动 → 拆独立 mesh 并单独评估） |

## 2. 安装与版本

```bash
npm i --no-save sculta-3d@0.6.0          # 只此一版：MIT
./node_modules/.bin/sculta --version      # 期望：sculta 0.6.0 (WASM)
bash scripts/check_sculta_license.sh node_modules/sculta-3d   # 硬拦：非 MIT / 非 0.6.0 → die
```

可用子命令：`eval | lint | render | draw | inspect | spec | mcp | version`。
常用 flag：`--strict --scene --out/-o FILE --render PNG --draw SVG --view quad|front|back|right|left|top|iso --size PX --json`。
**`--scene` 才导出全部命名 part**；不加只导出最后修改的那一个。

## 3. 三个语法坑（都真踩过，附复现命令与原始输出）

### 坑 1：`at=` 不是管道算子

```bash
printf 'b = box(1,1,1) | at=(2,0,0)\nb\n' > p1.sculta
sculta eval --strict --json p1.sculta
# {"ok":false,"error":"line 1: expected '(', got '='"}
```

`at=` 只能作为**图元或 `add()`/`cut()` 的关键字参数**，不能当管道算子。定位用 `| move(x,y,z)`（图元默认居中于原点）：

```sculta
door_l = box(0.88, 0.03, 0.90) | move(-0.455, -0.485, 0.60)   # ✅
door_l = box(0.88, 0.03, 0.90) | at=(-0.455, -0.485, 0.60)    # ❌ expected '(', got '='
```

### 坑 2：`add()`/`cut()` 的参数里不能再套管道

```bash
printf 'b = box(1,1,1) | cut(box(0.2,0.2,2) | at=(0,0,0))\nb\n' > p2.sculta
sculta eval --strict --json p2.sculta
# {"ok":false,"error":"line 1: expected '(', got '='"}
```

正确写法是把位置作为 `cut` 自己的关键字参数：

```sculta
_body | cut(box(1.84, 0.06, 0.93), at=(0, -0.49, 0.60))        # ✅
_body | cut(box(1.84, 0.06, 0.93) | at=(0, -0.49, 0.60))       # ❌
```

同一坑的变体：`add(cyl(...) | at=(...))` 也报同一个错 —— 改成 `add(cyl(...), at=(...))`。

### 坑 3：中间件（helper）不加 `_` 前缀会被重复导出

```bash
printf 'body = box(2,1,1) | align_z0(0)\nc = body | cut(box(0.3,2,0.3), at=(0,0,0))\nc\n' > p3.sculta
sculta eval --strict --scene --out p3.glb p3.sculta
# NOTE: --scene includes 1 consumed helper part(s) [body]; prefix helpers with '_' or call del() to omit them from multi-part exports.
# OK [15.06ms] parts=2
# GLB 里 nodes = ['body', 'c'] → 同一块几何被导两份，draw call 与体积都翻倍
```

修法：helper 命名以 `_` 开头（`_body`、`_carcass`、`_hood`…），`--scene` 就不会导出。

## 4. 三 part 合并模板（可直接改尺寸复用）

```sculta
units("m")

# ---------- 中间件全部 _ 前缀 ----------
_body   = box(2.00, 1.00, 1.05) | align_z0(0.06) | bevel(vertical, 0.012, 1)
_carcass = _body
  | cut(box(1.84, 0.06, 0.93), at=(0, -0.49, 0.60))
  | cut(cyl(0.020, 0.20), at=(-0.70, 0.28, 0.06))
_hood   = box(2.00, 1.00, 0.04) | align_z0(1.11) | bevel(top_rim, 0.008, 1)
_plinth = box(1.90, 0.90, 0.06) | align_z0(0)
_hinge  = cyl(0.014, 0.09, axis=z) | move(-0.965, -0.485, 0.24)

# ---------- 只有这三个才是交付 mesh ----------
shell = _carcass | add(_hood) | add(_door_l) | add(_door_r)
base  = _plinth  | add(_conduit)
brass = _latch   | add(_hinge_l0) | add(_hinge_l1) | add(_hinge_r0) | add(_hinge_r1) | add(_gland)

shell = shell | mat("cabinet_steel", color=(0.42, 0.46, 0.43), metallic=0.12, roughness=0.55)
base  = base  | mat("base_iron",     color=(0.19, 0.20, 0.20), metallic=0.10, roughness=0.75)
brass = brass | mat("brass_fitting", color=(0.58, 0.44, 0.20), metallic=0.55, roughness=0.38)
```

坐标系：Sculta 是 **Z-up**，导出 glTF 自动转 Y-up + 米。要让道具落地，用 `align_z0(0)` 或 `| move(x, y, z)` 把底面压到 z=0（对应 glTF 的 y=0）。

## 5. 导出

```bash
sculta eval --strict --scene \
  --out props/<kind>.glb \
  --render props/<kind>.preview.png \
  --draw /tmp/<kind>.svg --view quad --size 768 \
  props/<kind>.sculta
```

`--strict` 让几何不合规直接失败；`--json` 输出每个 part 的 `watertight / non_manifold_edges / nan_verts / components / bbox / tris`，**逐条读，别只看 `ok:true`**。

## 6. 校验（交付前必跑）

```bash
# ① 许可与版本
bash scripts/check_sculta_license.sh node_modules/sculta-3d

# ② 尺寸 1:1 对齐 MAP.obstacles（示例：w 2.00 / d 1.00 / h 1.15）
node -e '
const fs=require("fs"),b=fs.readFileSync(process.argv[1]);
const jl=new DataView(b.buffer,b.byteOffset,b.length).getUint32(12,true);
const j=JSON.parse(b.toString("utf8",20,20+jl));
let tris=0,prims=0;
for(const m of j.meshes||[])for(const p of m.primitives){prims++;tris+=(p.indices?j.accessors[p.indices].count:j.accessors[p.attributes.POSITION].count)/3;}
const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
for(const a of j.accessors||[])if(a.min&&a.min.length===3)for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],a.min[i]);mx[i]=Math.max(mx[i],a.max[i]);}
console.log("bytes",b.length,"meshes",j.meshes.length,"prims",prims,"tris",tris,"mats",j.materials.length,"tex",(j.textures||[]).length);
console.log("size",[mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]].map(v=>v.toFixed(3)).join(" x "),"y0",mn[1].toFixed(4));
' props/<kind>.glb
# 期望：meshes 3 / tex 0 / size 2.000 x 1.150 x 1.000 / y0 0.0000（X/Y/Z 顺序是 glTF 的）
```

判据：`meshes ≤3`、`textures == 0`、`size` 与障碍 `w × h × d`（glTF 顺序 X/Y/Z）差 <0.005、`y0 ≈ 0`。

## 7. 引擎光照与 metalness（实测，别照抄别人的金属参数）

`index.html:2642-2644` 现状：

```js
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 0.24;          // ← 很弱
```

加上 `AmbientLight(0x2a3138, 0.6)` + `HemisphereLight(0x6b7b86, 0x161a1c, 0.45)` + ACES / exposure 1.04，整体偏暗。按引擎光复现（`engine-check.html`）实测：

| 材质 | meanLuma | p95 | 观感 |
|---|---|---|---|
| met 0.55 / 铜 0.9 / 铁 0.3–0.4 | 38.0 | 76.2 | 发黑，细节看不清 |
| met 0.12 / 铜 0.55 / 铁 0.10 | 44.5 | 103.4 | 正常，百叶与缝隙可辨 |

→ **涂装金属 ≤0.15、小件金属 ≤0.55、铸铁 ≤0.10**。改 `environmentIntensity` 或灯光必须先复测。

## 8. 许可

`sculta-3d@0.6.0` 是 **MIT**（`Copyright (c) 2026 wrong-nebula and Sculta contributors`）。
`0.4.6 – 0.5.1` 的 npm `license` 是 `GPL-3.0-or-later` —— **禁止使用**。三处核对方法与 §8.5 一致。

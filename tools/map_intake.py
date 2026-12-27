#!/usr/bin/env python3
"""tools/map_intake.py — 审图入库：玩家交的图 → 官方图，一条命令跑完。

编辑器（tools/mapviz.html?edit=1）底栏的「上架码」按钮吐一段 MP1 码，玩家把码交上来，
这边一条命令：解包 → 校验 → 补刷怪区/env → 落 maps/<id>.js + catalog 行 → 截 shots/<id>.jpg
→ 跑 extract/audit/build → 打印审图报告。

  /usr/local/bin/python3 tools/map_intake.py --code-file /tmp/submit.txt   # 粘进来的 MP1 码 / 导出的 .js / 裸 JSON
  cat /tmp/submit.txt | /usr/local/bin/python3 tools/map_intake.py         # 也能走 stdin
  /usr/local/bin/python3 tools/map_intake.py --code MP1.eyJ2Ijox...        # 直接给码
  ... --dry-run          # 只审，不落盘不截图
  ... --replace          # 允许覆盖已有同 id
  ... --id rain-night    # 强制改名（默认用提交里的 id）
  ... --no-shot          # 跳过缩略图（无头 chromium 不在时）
  ... --ship             # 体检过了就 ./ship.sh 上线

（本机直接 `./tools/map_intake.py` 也行；这个容器里 exec 的 env 沙箱要求绝对路径，所以上面写全。）

退出码：0 通过（已落盘）· 1 拒收（有问题，报告里逐条写）· 2 用法/解析错。

判据对齐引擎真实行为，和 tools/map_audit.py 同一套半径：
  · 玩家移动半径 0.38（MAP.clampPlayer）⇒ 出生点净距留 0.55 以上才算不卡墙。
  · 僵尸半径 ~0.5 ⇒ 刷怪区任何采样点净距 >= 0.7 才算不挤。
  · 碰撞只认 play.obstacles，刷怪只认 play.spawnZones ⇒ 缺刷怪区就当废图（自动补，补不上就拒）。
"""
import argparse
import base64
import json
import math
import os
import re
import shutil
import subprocess
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
MAPS = os.path.join(ROOT, "maps")
CATALOG = os.path.join(MAPS, "catalog.js")
SHOTS = os.path.join(ROOT, "shots")

R_PLAYER = 0.38
R_ENEMY = 0.50
ZONE_CLEAR = R_ENEMY + 0.2      # 刷怪区采样点最小净距
SPAWN_CLEAR = R_PLAYER + 0.17   # 出生点最小净距（0.55）
MIN_SIDE, MAX_SIDE = 16.0, 120.0
MAX_OBS, WARN_OBS = 300, 140
MAX_ZONES = 6

GROUND_KINDS = {"asphalt", "concrete", "gravel", "tile", "dirt"}
WALL_KINDS = {"ribsteel", "brick", "concrete", "wood"}
DEFAULT_ENV = {
    "background": "#0a0e14",
    "fog": {"color": "#0b1016", "density": 0.018},
    "ambient": {"color": "#2a3138", "intensity": 0.6},
    "hemi": {"sky": "#6b7b86", "ground": "#161a1c", "intensity": 0.45},
}
HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
ID_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
PY = sys.executable or "/usr/local/bin/python3"
GH_REPO = os.environ.get("MAP_INTAKE_REPO", "dafili/ashworth-station")


def gh(*args, timeout=60):
    """跑 gh CLI（容器里是 /usr/bin/gh，PATH 里可能没有，写全）。"""
    env = dict(os.environ)
    env["PATH"] = "/usr/bin:/usr/local/bin:/bin" + (":" + env["PATH"] if env.get("PATH") else "")
    return subprocess.run(["/usr/bin/gh"] + list(args), capture_output=True,
                          text=True, env=env, timeout=timeout)


def post_issue_reply(number, body, dry):
    """把审核结论回贴到提交 issue。dry=True 只打印不发。"""
    if dry:
        print("\n== 回贴草稿（加 --reply 才真发）\n" + body)
        return
    r = gh("issue", "comment", str(number), "-R", GH_REPO, "--body", body)
    if r.returncode == 0:
        print(f"\n== 已回贴 issue #{number}")
    else:
        print(f"\n== 回贴失败（{r.returncode}）：{(r.stderr or r.stdout).strip()[:200]}", file=sys.stderr)


# ---------------------------------------------------------------- 报告
class Review:
    def __init__(self):
        self.errors = []
        self.warns = []
        self.fixes = []
        self.notes = []

    def err(self, code, msg):
        self.errors.append((code, msg))

    def warn(self, code, msg):
        self.warns.append((code, msg))

    def fix(self, msg):
        self.fixes.append(msg)

    def note(self, msg):
        self.notes.append(msg)

    def ok(self):
        return not self.errors


# ---------------------------------------------------------------- 解包
class SubmissionError(Exception):
    pass


def _b64d(s):
    s = s.strip().replace("-", "+").replace("_", "/")
    s += "=" * (-len(s) % 4)
    return base64.b64decode(s)


def _json_object_at(text, start):
    """从 start（一个 '{' 位置）起做花括号配平，尊重字符串与转义，返回 JSON 子串。"""
    if start < 0:
        return None
    depth = 0
    in_str = False
    esc = False
    for i in range(start, len(text)):
        ch = text[i]
        if in_str:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == '"':
                in_str = False
            continue
        if ch == '"':
            in_str = True
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return text[start:i + 1]
    return None


def parse_submission(text):
    """吃三种形态：MP1 码 / 编辑器导出的 .js / 裸 JSON。返回 (record, 来源描述)。"""
    t = (text or "").strip()
    if not t:
        raise SubmissionError("交上来的是空内容")

    m = re.search(r"MP1\.([A-Za-z0-9_\-=]+)", t)
    if m:
        raw = _b64d(m.group(1))
        try:
            return json.loads(raw.decode("utf-8")), f"MP1 码（{len(m.group(1))} 字符）"
        except Exception as e:
            raise SubmissionError(f"MP1 码解不开：{e}")

    i = t.find("data:")
    start = t.find("{", i if i >= 0 else 0)
    blob = _json_object_at(t, start)
    if blob is None:
        raise SubmissionError("没找到地图 JSON（既不是 MP1 码，也不像导出的 .js）")
    try:
        return json.loads(blob), "导出的 .js / 裸 JSON"
    except Exception as e:
        raise SubmissionError(f"JSON 解析失败：{e}")


def unwrap(rec):
    """统一成 {id,name,size,env,play}；纯 play 段也能认。"""
    if not isinstance(rec, dict):
        raise SubmissionError("顶层不是对象")
    if "play" in rec and "playerBounds" not in rec:
        return rec
    if "playerBounds" in rec:
        return {"id": rec.get("id"), "name": rec.get("name"), "size": rec.get("size"),
                "env": rec.get("env"), "play": rec, "playOnly": True}
    # 有的提交会套一层 data
    if isinstance(rec.get("data"), dict) and "play" in rec["data"]:
        inner = dict(rec["data"])
        inner.setdefault("id", rec.get("id"))
        inner.setdefault("name", rec.get("name"))
        return inner
    raise SubmissionError("没有 play 段，也不是 play 本身")


# ---------------------------------------------------------------- 几何
def box_dist(px, pz, o):
    dx = max(o["minX"] - px, 0.0, px - o["maxX"])
    dz = max(o["minZ"] - pz, 0.0, pz - o["maxZ"])
    if dx == 0.0 and dz == 0.0:
        return -min(px - o["minX"], o["maxX"] - px, pz - o["minZ"], o["maxZ"] - pz)
    return math.hypot(dx, dz)


def clearance(px, pz, obstacles):
    best = float("inf")
    for o in obstacles:
        if o["type"] == "circle":
            d = math.hypot(px - o["x"], pz - o["z"]) - o["r"]
        else:
            d = box_dist(px, pz, o)
        if d < best:
            best = d
            if best <= -5:
                break
    return best


def _num(v, default=None):
    if isinstance(v, bool) or not isinstance(v, (int, float)):
        return default
    return float(v) if math.isfinite(float(v)) else default


def rect_ok(r):
    if not isinstance(r, dict):
        return False
    vals = [_num(r.get(k)) for k in ("minX", "maxX", "minZ", "maxZ")]
    if any(v is None for v in vals):
        return False
    return vals[0] < vals[1] and vals[2] < vals[3]


def rect_area(r):
    return (r["maxX"] - r["minX"]) * (r["maxZ"] - r["minZ"])


# ---------------------------------------------------------------- 规范化
def norm_bounds(rv, play):
    for key in ("playerBounds", "enemyBounds"):
        b = play.get(key)
        if not rect_ok(b):
            if key == "enemyBounds" and rect_ok(play.get("playerBounds")):
                play["enemyBounds"] = dict(play["playerBounds"])
                rv.fix("enemyBounds 缺失/非法 ⇒ 跟 playerBounds 一致")
            else:
                rv.err("BOUNDS", f"{key} 不是合法矩形（minX<maxX、minZ<maxZ，四个数都要有）")
                return None
    pb = play["playerBounds"]
    pb = {"minX": float(pb["minX"]), "maxX": float(pb["maxX"]),
          "minZ": float(pb["minZ"]), "maxZ": float(pb["maxZ"])}
    eb = play["enemyBounds"]
    eb = {"minX": float(eb["minX"]), "maxX": float(eb["maxX"]),
          "minZ": float(eb["minZ"]), "maxZ": float(eb["maxZ"])}
    w = pb["maxX"] - pb["minX"]
    d = pb["maxZ"] - pb["minZ"]
    if w < MIN_SIDE or d < MIN_SIDE:
        rv.err("SIZE", f"场地太小：{w:g} × {d:g} m（最小 {MIN_SIDE:g} × {MIN_SIDE:g}，挤不下刷怪区和出生点）")
    if w > MAX_SIDE or d > MAX_SIDE:
        rv.err("SIZE", f"场地太大：{w:g} × {d:g} m（上限 {MAX_SIDE:g} m，引擎栅格算不过来）")
    play["playerBounds"] = pb
    play["enemyBounds"] = eb
    return pb, eb


def norm_obstacles(rv, play, pb):
    raw = play.get("obstacles")
    if raw is None:
        play["obstacles"] = []
        rv.fix("没有 obstacles 段 ⇒ 当空场地")
        return []
    if not isinstance(raw, list):
        rv.err("OBS", "obstacles 不是数组")
        return []
    out = []
    dropped = 0
    for i, o in enumerate(raw):
        if not isinstance(o, dict):
            dropped += 1
            continue
        typ = o.get("type")
        if typ == "circle":
            x, z, r = _num(o.get("x")), _num(o.get("z")), _num(o.get("r"))
            if x is None or z is None or r is None or r <= 0:
                dropped += 1
                continue
            if r > 12:
                rv.warn("OBS", f"第 {i + 1} 个圆半径 {r:g} m 太大（>12），截到 12")
                r = 12.0
            rec = {"type": "circle", "x": x, "z": z, "r": r}
            if o.get("y") is not None and _num(o.get("y")) is not None:
                rec["y"] = _num(o.get("y"))
            if o.get("kind"):
                rec["kind"] = str(o["kind"])[:24]
            out.append(rec)
        elif typ == "box":
            if not rect_ok(o):
                dropped += 1
                continue
            rec = {"type": "box",
                   "minX": float(o["minX"]), "maxX": float(o["maxX"]),
                   "minZ": float(o["minZ"]), "maxZ": float(o["maxZ"])}
            h = _num(o.get("h"))
            if h is not None and h > 0:
                rec["h"] = min(h, 30.0)
            if o.get("kind"):
                rec["kind"] = str(o["kind"])[:24]
            out.append(rec)
        else:
            dropped += 1
    if dropped:
        rv.fix(f"丢掉 {dropped} 个形状不对的障碍（type 不是 box/circle 或坐标不全）")
    if len(out) > MAX_OBS:
        rv.err("OBS", f"障碍 {len(out)} 个，超过上限 {MAX_OBS}（引擎逐帧扫碰撞，太多了会掉帧）")
    elif len(out) > WARN_OBS:
        rv.warn("OBS", f"障碍 {len(out)} 个偏多（>140），低端手机会掉帧")
    # 越界障碍：整体都在场地外 ⇒ 纯装饰残留，报 warn 不拒
    for o in out:
        if o["type"] == "box":
            cx, cz = (o["minX"] + o["maxX"]) / 2, (o["minZ"] + o["maxZ"]) / 2
        else:
            cx, cz = o["x"], o["z"]
        if not (pb["minX"] <= cx <= pb["maxX"] and pb["minZ"] <= cz <= pb["maxZ"]):
            rv.warn("OBS", f"有障碍中心 ({cx:g}, {cz:g}) 在场地外，玩家碰不到（当装饰）")
            break
    play["obstacles"] = out
    return out


def norm_spawn(rv, play, pb, obstacles):
    sp = play.get("playerSpawn")
    if not isinstance(sp, dict):
        sp = {}
    x, z = _num(sp.get("x")), _num(sp.get("z"))
    y = _num(sp.get("y"), 0.0)
    if x is None or z is None:
        x, z = 0.0, pb["minZ"] + 3.0
        rv.fix(f"出生点缺失 ⇒ 贴南边放到 (0, {z:g})")
    # 收到边界内（留玩家半径）
    cx = min(max(x, pb["minX"] + R_PLAYER), pb["maxX"] - R_PLAYER)
    cz = min(max(z, pb["minZ"] + R_PLAYER), pb["maxZ"] - R_PLAYER)
    if abs(cx - x) > 1e-6 or abs(cz - z) > 1e-6:
        rv.fix(f"出生点 ({x:g}, {z:g}) 在边界外 ⇒ 夹到 ({cx:g}, {cz:g})")
        x, z = cx, cz
    cl = clearance(x, z, obstacles)
    if cl < 0:
        rv.err("SPAWN", f"出生点 ({x:g}, {z:g}) 埋在障碍里（净距 {cl:.2f} m）")
    elif cl < SPAWN_CLEAR:
        # 就近挪 0.5 m 网格找空位
        best = None
        for dx in [i * 0.5 for i in range(-8, 9)]:
            for dz in [i * 0.5 for i in range(-8, 9)]:
                nx = min(max(x + dx, pb["minX"] + R_PLAYER), pb["maxX"] - R_PLAYER)
                nz = min(max(z + dz, pb["minZ"] + R_PLAYER), pb["maxZ"] - R_PLAYER)
                c = clearance(nx, nz, obstacles)
                if c >= SPAWN_CLEAR + 0.35:
                    d = math.hypot(nx - x, nz - z)
                    if best is None or d < best[0]:
                        best = (d, nx, nz, c)
        if best:
            rv.fix(f"出生点离墙只有 {cl:.2f} m ⇒ 挪到 ({best[1]:g}, {best[2]:g})，净距 {best[3]:.2f} m")
            x, z = best[1], best[2]
        else:
            rv.err("SPAWN", f"出生点周围 4 m 内找不到空位（净距只有 {cl:.2f} m），玩家一出生就卡墙")
    play["playerSpawn"] = {"x": round(x, 3), "y": round(y or 0.0, 3), "z": round(z, 3)}
    return play["playerSpawn"]


def _zone_free(r, obstacles):
    """矩形内 3×3 采样点都要留出僵尸半径余量。"""
    xs = [r["minX"], (r["minX"] + r["maxX"]) / 2, r["maxX"]]
    zs = [r["minZ"], (r["minZ"] + r["maxZ"]) / 2, r["maxZ"]]
    best = float("inf")
    for px in xs:
        for pz in zs:
            c = clearance(px, pz, obstacles)
            if c < ZONE_CLEAR:
                return None
            best = min(best, c)
    return best


def derive_zones(eb, obstacles, spawn):
    """按四边扫描找能站僵尸的边带，返回 [{name,weight,rect}]，最多 3 个。"""
    depth, inset, width = 1.6, 0.25, 3.2
    cands = []
    # 横向边（north/south）：z 方向厚度 depth，x 方向长度 width
    for name, zedge, inward in (("north", eb["maxZ"] - inset, -1), ("south", eb["minZ"] + inset, +1)):
        z0, z1 = (zedge + inward * depth, zedge) if inward < 0 else (zedge, zedge + inward * depth)
        if z0 > z1:
            z0, z1 = z1, z0
        span = eb["maxX"] - eb["minX"]
        w = min(width, max(1.6, span - 0.5))
        x = eb["minX"] + inset + w / 2
        while x + w / 2 <= eb["maxX"] - inset + 1e-9:
            r = {"minX": round(x - w / 2, 3), "maxX": round(x + w / 2, 3),
                 "minZ": round(z0, 3), "maxZ": round(z1, 3)}
            c = _zone_free(r, obstacles)
            if c is not None:
                cands.append((name, c, math.hypot((r["minX"] + r["maxX"]) / 2 - spawn["x"],
                                                 (r["minZ"] + r["maxZ"]) / 2 - spawn["z"]), r))
            x += 1.0
    # 纵向边（west/east）
    for name, xedge, inward in (("west", eb["minX"] + inset, +1), ("east", eb["maxX"] - inset, -1)):
        x0, x1 = (xedge, xedge + inward * depth) if inward > 0 else (xedge + inward * depth, xedge)
        if x0 > x1:
            x0, x1 = x1, x0
        span = eb["maxZ"] - eb["minZ"]
        d = min(width, max(1.6, span - 0.5))
        z = eb["minZ"] + inset + d / 2
        while z + d / 2 <= eb["maxZ"] - inset + 1e-9:
            r = {"minX": round(x0, 3), "maxX": round(x1, 3),
                 "minZ": round(z - d / 2, 3), "maxZ": round(z + d / 2, 3)}
            c = _zone_free(r, obstacles)
            if c is not None:
                cands.append((name, c, math.hypot((r["minX"] + r["maxX"]) / 2 - spawn["x"],
                                                 (r["minZ"] + r["maxZ"]) / 2 - spawn["z"]), r))
            z += 1.0
    if not cands:
        return []
    # 每条边只留余量最大的一处；离出生点最远的给 weight 2
    per_edge = {}
    for name, c, dist, r in cands:
        if name not in per_edge or c > per_edge[name][1]:
            per_edge[name] = (name, c, dist, r)
    picked = sorted(per_edge.values(), key=lambda t: -t[2])[:3]
    zones = []
    for idx, (name, c, dist, r) in enumerate(picked):
        zones.append({"name": name, "weight": 2 if idx == 0 else 1, "rect": r})
    return zones


def norm_zones(rv, play, eb, obstacles, spawn):
    raw = play.get("spawnZones")
    zones = []
    if isinstance(raw, list):
        for z in raw:
            if not isinstance(z, dict) or not rect_ok(z.get("rect")):
                continue
            r = {k: float(z["rect"][k]) for k in ("minX", "maxX", "minZ", "maxZ")}
            if not (r["minX"] >= eb["minX"] - 1e-6 and r["maxX"] <= eb["maxX"] + 1e-6
                    and r["minZ"] >= eb["minZ"] - 1e-6 and r["maxZ"] <= eb["maxZ"] + 1e-6):
                rv.warn("ZONE", f"刷怪区「{z.get('name') or '?'}」跑到 enemyBounds 外面了，丢掉")
                continue
            rec = {"name": str(z.get("name") or f"zone{len(zones) + 1}")[:16],
                   "weight": max(0.1, min(10.0, _num(z.get("weight"), 1.0))), "rect": r}
            if _num(z.get("y")) is not None:
                rec["y"] = _num(z.get("y"))
            zones.append(rec)
    if not zones:
        zones = derive_zones(eb, obstacles, spawn)
        if zones:
            rv.fix(f"刷怪区缺/全废（提交里 {len(raw) if isinstance(raw, list) else 0} 个有效）"
                   f"⇒ 自动沿 {len(zones)} 条边生成：{', '.join(z['name'] for z in zones)}")
        else:
            rv.err("ZONE", "找不到一处能站僵尸的空地（障碍铺太满）⇒ 没有刷怪区这张图跑不起来")
            return []
    if len(zones) > MAX_ZONES:
        rv.fix(f"刷怪区 {len(zones)} 个太多 ⇒ 只留前 {MAX_ZONES} 个")
        zones = zones[:MAX_ZONES]
    # 刷怪区离出生点太近 ⇒ 一开局贴脸
    near = [z for z in zones
            if math.hypot((z["rect"]["minX"] + z["rect"]["maxX"]) / 2 - spawn["x"],
                          (z["rect"]["minZ"] + z["rect"]["maxZ"]) / 2 - spawn["z"]) < 6.0]
    if near and len(near) == len(zones):
        rv.warn("ZONE", "所有刷怪区离出生点都不到 6 m，开局会贴脸（能玩但体验差）")
    play["spawnZones"] = zones
    return zones


def norm_look(rv, play):
    look = play.get("look")
    if not isinstance(look, dict):
        play.pop("look", None)
        return
    out = {}
    g = look.get("ground")
    if isinstance(g, str):
        if g in GROUND_KINDS:
            out["ground"] = g
        else:
            rv.fix(f"地面材质 {g!r} 不认识 ⇒ 用 asphalt")
    w = look.get("wall")
    if isinstance(w, str):
        if w in WALL_KINDS:
            out["wall"] = w
        else:
            rv.fix(f"墙面材质 {w!r} 不认识 ⇒ 用 ribsteel")
    if out:
        play["look"] = out
    else:
        play.pop("look", None)


def norm_lights(rv, play):
    raw = play.get("lights")
    if not isinstance(raw, list):
        play.pop("lights", None)
        return
    out = []
    for L in raw:
        if not isinstance(L, dict):
            continue
        x, z = _num(L.get("x")), _num(L.get("z"))
        if x is None or z is None:
            continue
        col = L.get("color")
        rec = {"x": x, "z": z,
               "h": min(20.0, max(0.0, _num(L.get("h"), 5.0))),
               "color": col if isinstance(col, str) and HEX_RE.match(col) else "#fff0c0",
               "intensity": max(0.0, min(400.0, _num(L.get("intensity"), 45.0))),
               "range": max(1.0, min(80.0, _num(L.get("range"), 26.0)))}
        out.append(rec)
    if len(out) > 16:
        rv.fix(f"光源 {len(out)} 个 ⇒ 只留前 16 个（多了掉帧）")
        out = out[:16]
    if out:
        play["lights"] = out
    else:
        play.pop("lights", None)


def norm_floor(rv, play):
    f = play.get("floor")
    if isinstance(f, dict) and isinstance(f.get("bands"), list) and f["bands"]:
        bands = []
        for b in f["bands"]:
            if isinstance(b, dict) and _num(b.get("to")) is not None and _num(b.get("y")) is not None:
                bands.append({"to": _num(b["to"]), "y": _num(b["y"])})
        if bands:
            play["floor"] = {"bands": bands}
            return
    play["floor"] = {"bands": [{"to": 1e9, "y": 0}]}
    rv.fix("floor 缺失/非法 ⇒ 平地 y=0")


def norm_env(rv, env):
    if not isinstance(env, dict):
        rv.fix("env 缺失 ⇒ 用默认夜色（#0a0e14 / 雾 0.018）")
        return json.loads(json.dumps(DEFAULT_ENV))
    out = json.loads(json.dumps(DEFAULT_ENV))
    bg = env.get("background")
    if isinstance(bg, str) and HEX_RE.match(bg):
        out["background"] = bg
    else:
        rv.fix("env.background 不是 #rrggbb ⇒ 用默认")
    fog = env.get("fog")
    if isinstance(fog, dict):
        c = fog.get("color")
        d = _num(fog.get("density"))
        if isinstance(c, str) and HEX_RE.match(c):
            out["fog"]["color"] = c
        if d is not None:
            out["fog"]["density"] = max(0.0, min(0.2, d))
    amb = env.get("ambient")
    if isinstance(amb, dict):
        c = amb.get("color")
        i = _num(amb.get("intensity"))
        if isinstance(c, str) and HEX_RE.match(c):
            out["ambient"]["color"] = c
        if i is not None:
            out["ambient"]["intensity"] = max(0.0, min(3.0, i))
    hemi = env.get("hemi")
    if isinstance(hemi, dict):
        for k in ("sky", "ground"):
            c = hemi.get(k)
            if isinstance(c, str) and HEX_RE.match(c):
                out["hemi"][k] = c
        i = _num(hemi.get("intensity"))
        if i is not None:
            out["hemi"]["intensity"] = max(0.0, min(3.0, i))
    return out


def slug(s, fallback="map"):
    s = re.sub(r"[^a-z0-9]+", "-", str(s or "").lower()).strip("-")[:24].strip("-")
    return s or fallback


# ---------------------------------------------------------------- 落盘
def build_module(rec):
    body = json.dumps(rec, ensure_ascii=False, separators=(",", ":"))
    head = (f"/* maps/{rec['id']}.js — {rec['name']}（玩家投稿，tools/map_intake.py 审图入库）。\n"
            "   build: null ⇒ index.html 退化成程序化空地（外观读 play.look / play.lights）；\n"
            "   碰撞只认 play.obstacles，刷怪只认 play.spawnZones。改完跑 ./tools/mapcheck.sh --strict。 */\n")
    return (head + "(function () {\n" + '  "use strict";\n'
            + "  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});\n"
            + f'  M["{rec["id"]}"] = {{\n    id: "{rec["id"]}",\n    version: 1,\n'
            + f"    data: {body},\n    build: null\n  }};\n}})();\n")


def find_catalog_row(src, mid):
    for line in src.splitlines(True):
        if f'"id": "{mid}"' in line or f'"id":"{mid}"' in line:
            return line
    return None


def upsert_catalog(src, mid, row_text):
    old = find_catalog_row(src, mid)
    if old is not None:
        return src.replace(old, row_text, 1), True
    end = src.rindex("];")
    prev = src[:end].rstrip()
    joiner = ",\n" if prev.endswith("}") else "\n"
    return prev + joiner + row_text + src[end:], False


# ---------------------------------------------------------------- 截图
class _Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def shoot(mid, out_path, rv):
    try:
        from playwright.sync_api import sync_playwright
    except Exception as e:
        rv.warn("SHOT", f"没装 playwright，缩略图跳过（手工补 shots/{mid}.jpg）：{e}")
        return False
    exe = "/root/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome"
    if not os.path.exists(exe):
        rv.warn("SHOT", "找不到无头 chromium，缩略图跳过")
        return False

    handler = lambda *a, **kw: _Quiet(*a, directory=ROOT, **kw)
    srv = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = srv.server_address[1]
    th = threading.Thread(target=srv.serve_forever, daemon=True)
    th.start()
    url = f"http://127.0.0.1:{port}/index.html?ui=off&map={mid}&probe=1"
    ok = False
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=exe,
                                  args=["--no-sandbox", "--use-gl=swiftshader",
                                        "--enable-unsafe-swiftshader"])
            pg = b.new_page(viewport={"width": 960, "height": 540}, device_scale_factor=1)
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(url, wait_until="load", timeout=45000)
            pg.wait_for_timeout(1500)
            pg.evaluate("""() => {
                const l = document.getElementById('launch'); if (l) l.style.display = 'none';
                const c = document.getElementById('cta'); if (c) c.click();
            }""")
            pg.wait_for_timeout(2600)
            # 摆机位：站在出生点平视场地中心（跟开局第一眼一致）。
            # 引擎每帧回写相机，所以给 renderer.render 打补丁，在补丁里摆好再渲染。
            diag = pg.evaluate("""() => {
                const A = window.__awmp; if (!A) return {ok: false, why: 'no-probe'};
                const M = A.map && A.map();
                if (!M) return {ok: false, why: 'no-map'};
                const bx = M.bounds || {};
                const sp = (typeof M.playerSpawn === 'function' ? M.playerSpawn() : M.spawn) || {};
                const cx = (bx.minX + bx.maxX) / 2, cz = (bx.minZ + bx.maxZ) / 2;
                const sx = (sp.x === undefined ? cx : sp.x), sz = (sp.z === undefined ? cz : sp.z);
                window.__shotCam = {x: sx, y: 1.62, z: sz, tx: cx, ty: 1.15, tz: cz};
                if (!window.__shotPatch) {
                    const R = A.renderer, orig = R.render.bind(R);
                    R.render = function (sc, cam) {
                        const s = window.__shotCam;
                        if (s) { cam.position.set(s.x, s.y, s.z); cam.lookAt(s.tx, s.ty, s.tz); cam.updateMatrixWorld(true); }
                        return orig(sc, cam);
                    };
                    window.__shotPatch = 1;
                }
                let obs = 0;
                if (Array.isArray(M.obstacles)) obs = M.obstacles.length;
                return {ok: true, id: M.id, obstacles: obs,
                        spawn: [Math.round(sx * 10) / 10, Math.round(sz * 10) / 10]};
            }""")
            if not diag.get("ok"):
                rv.warn("SHOT", f"摆机位失败（{diag.get('why')}）：缩略图可能停在默认视角")
            else:
                rv.note(f"缩略图机位：出生点 {diag['spawn']} 平视中心 · 障碍 {diag['obstacles']} 处")
            pg.wait_for_timeout(420)
            pg.screenshot(path=out_path, type="jpeg", quality=82)
            b.close()
        ok = os.path.exists(out_path) and os.path.getsize(out_path) > 12000
        if not ok:
            rv.warn("SHOT", "截图文件太小/没生成，手工补一张")
        if errs:
            rv.warn("SHOT", f"截图期页面报错 {len(errs)} 条：{errs[0][:120]}")
    except Exception as e:
        rv.warn("SHOT", f"截图失败：{str(e)[:160]}")
    finally:
        srv.shutdown()
        srv.server_close()
    return ok


# ---------------------------------------------------------------- 体检链路
def run(cmd, env_extra=None):
    env = dict(os.environ)
    env["PATH"] = "/root/work/node/bin:" + env.get("PATH", "/usr/local/bin:/usr/bin:/bin")
    if env_extra:
        env.update(env_extra)
    return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, env=env, timeout=300)


def run_checks(rv):
    node = shutil.which("node") or "/root/work/node/bin/node"
    r1 = run([node, "tools/extract_maps.js"])
    if r1.returncode != 0:
        rv.err("EXTRACT", f"extract_maps.js 失败：{(r1.stderr or r1.stdout).strip()[:300]}")
        return None
    r2 = run([PY, "tools/map_audit.py", "--md", "/tmp/map-intake-audit.md"])
    if r2.returncode != 0:
        rv.err("AUDIT", f"map_audit.py 失败：{(r2.stderr or r2.stdout).strip()[:300]}")
        return None
    r3 = run([PY, "tools/build_mapviz.py"])
    if r3.returncode != 0:
        rv.err("MAPVIZ", f"build_mapviz.py 失败：{(r3.stderr or r3.stdout).strip()[:300]}")
    try:
        with open(os.path.join(HERE, "mapaudit.json"), encoding="utf-8") as f:
            payload = json.load(f)
    except Exception as e:
        rv.err("AUDIT", f"mapaudit.json 读不出来：{e}")
        return None
    return payload


# ---------------------------------------------------------------- main
def main(argv=None):
    ap = argparse.ArgumentParser(add_help=True, description="玩家交的图 → 官方图（一条命令）")
    ap.add_argument("--code", help="MP1 码 / 导出的 .js 正文 / 裸 JSON")
    ap.add_argument("--code-file", help="从文件读（不认 - 之外的花样）")
    ap.add_argument("--id", help="强制 id（小写字母/数字/连字符）")
    ap.add_argument("--name", help="强制名字")
    ap.add_argument("--blurb", help="选图屏文案（默认自动生成）")
    ap.add_argument("--replace", action="store_true", help="允许覆盖已有同 id 地图")
    ap.add_argument("--dry-run", action="store_true", help="只审不落盘、不截图")
    ap.add_argument("--no-shot", action="store_true", help="不截缩略图")
    ap.add_argument("--keep", action="store_true", help="体检报 err 也保留落盘结果（默认回滚）")
    ap.add_argument("--ship", action="store_true", help="通过后跑 ./ship.sh 上线")
    ap.add_argument("--issue", type=int, help="直接从 GitHub issue 取提交码（仓库 dafili/ashworth-station）")
    ap.add_argument("--reply", action="store_true", help="把审核结论回贴到 --issue 那个单（不发就只打印草稿）")
    ap.add_argument("-m", "--msg", default="", help="配合 --ship 的提交信息")
    args = ap.parse_args(argv)

    rv = Review()
    issue_title = ""
    if args.issue:
        r = gh("issue", "view", str(args.issue), "-R", GH_REPO, "--json", "body,title,state")
        if r.returncode != 0:
            print(f"map_intake: 取 issue #{args.issue} 失败：{(r.stderr or r.stdout).strip()[:200]}",
                  file=sys.stderr)
            return 2
        j = json.loads(r.stdout or "{}")
        text = j.get("body") or ""
        issue_title = re.sub(r"^\s*(地图上架|地图提交|Map submission|\[map\])\s*[:：\-]?\s*", "",
                             j.get("title") or "", flags=re.I).strip()
        if not text.strip():
            print(f"map_intake: issue #{args.issue} 正文是空的", file=sys.stderr)
            return 2
    elif args.code_file:
        try:
            with open(args.code_file, encoding="utf-8") as f:
                text = f.read()
        except OSError as e:
            print(f"map_intake: 读不了 {args.code_file}：{e}", file=sys.stderr)
            return 2
    elif args.code:
        text = args.code
    elif not sys.stdin.isatty():
        text = sys.stdin.read()
    else:
        ap.print_help()
        return 2

    try:
        rec, how = parse_submission(text)
        rec = unwrap(rec)
    except SubmissionError as e:
        print(f"map_intake: 解包失败 · {e}", file=sys.stderr)
        if args.issue:
            post_issue_reply(args.issue, "码解不开：%s\n在编辑器底栏点「上架码」重新复制一遍（整行贴，别换行）。" % e,
                             dry=not args.reply)
        return 2

    rv.note(f"来源：{how} · 正文 {len(text.strip())} 字符")

    play = rec.get("play")
    if not isinstance(play, dict):
        print("map_intake: 没有 play 段", file=sys.stderr)
        return 2

    # ---- 名字 / id
    name = (args.name or "").strip()[:24]
    if not name:
        cand = (rec.get("name") or "").strip()
        name = (cand if cand and cand != (rec.get("id") or "") else issue_title).strip()[:24]
    mid = slug(args.id or rec.get("id") or name, fallback="")
    if not mid:
        rv.err("ID", "给不出合法 id：提交里没 id/name，也没 --id")
    elif not ID_RE.match(mid):
        rv.err("ID", f"id {mid!r} 不合法（只能小写字母/数字/连字符）")
    elif mid == "catalog":
        rv.err("ID", "catalog 是保留名")
    elif os.path.exists(os.path.join(MAPS, mid + ".js")) and not args.replace and not args.dry_run:
        rv.err("ID", f"maps/{mid}.js 已存在；要覆盖加 --replace，要改名加 --id 别的")
    if not name:
        name = mid

    # ---- 规范化 play
    bounds = norm_bounds(rv, play)
    if bounds:
        pb, eb = bounds
        obstacles = norm_obstacles(rv, play, pb)
        spawn = norm_spawn(rv, play, pb, obstacles)
        norm_zones(rv, play, eb, obstacles, spawn)
        norm_look(rv, play)
        norm_lights(rv, play)
        norm_floor(rv, play)
    env = norm_env(rv, rec.get("env"))

    w = pb["maxX"] - pb["minX"] if bounds else 0.0
    d = pb["maxZ"] - pb["minZ"] if bounds else 0.0
    out_rec = {"version": 1, "id": mid, "name": name, "env": env, "play": play}

    # ---- 报告头
    print(f"== 审图 [{mid}] {name}")
    for n in rv.notes:
        print(f"   · {n}")
    if bounds:
        nbox = sum(1 for o in play.get("obstacles", []) if o["type"] == "box")
        ncir = sum(1 for o in play.get("obstacles", []) if o["type"] == "circle")
        sp = play["playerSpawn"]
        print(f"   · 场地 {w:g} × {d:g} m · 障碍 {nbox + ncir}（盒 {nbox} / 圆 {ncir}）"
              f" · 刷怪区 {len(play.get('spawnZones', []))} 个")
        print(f"   · 出生点 ({sp['x']:g}, {sp['z']:g}) 净距 {clearance(sp['x'], sp['z'], play['obstacles']):.2f} m")
    for f in rv.fixes:
        print(f"   ~ 修：{f}")
    for code, msg in rv.warns:
        print(f"   ! {code:<9} {msg}")
    for code, msg in rv.errors:
        print(f"   ✗ {code:<9} {msg}")

    if not rv.ok():
        print(f"\n== 拒收：{len(rv.errors)} 条硬伤（修完重新交，或 --dry-run 反复试）")
        if args.issue:
            bullets = "\n".join("- " + msg for _c, msg in rv.errors)
            post_issue_reply(args.issue,
                             f"这版先上不了，{len(rv.errors)} 条硬伤：\n{bullets}\n\n"
                             "改完在编辑器底栏点「上架码」重新贴一行就行。",
                             dry=not args.reply)
        return 1

    if args.dry_run:
        print("\n== 通过（--dry-run，没落盘）")
        return 0

    # ---- 落盘
    map_path = os.path.join(MAPS, mid + ".js")
    prev_map = None
    if os.path.exists(map_path):
        with open(map_path, encoding="utf-8") as f:
            prev_map = f.read()
    with open(CATALOG, encoding="utf-8") as f:
        prev_cat = f.read()

    with open(map_path, "w", encoding="utf-8") as f:
        f.write(build_module(out_rec))
    row = (f'  {{"id": "{mid}", "name": "{name}", "size": "{w:g} × {d:g} m", '
           f'"blurb": "{args.blurb or (name + "：" + str(len(play["obstacles"])) + " 处掩体，玩家投稿。")}"}}\n')
    cat_src, replaced = upsert_catalog(prev_cat, mid, row)
    with open(CATALOG, "w", encoding="utf-8") as f:
        f.write(cat_src)
    print(f"\n== 落盘：maps/{mid}.js {os.path.getsize(map_path)} B · catalog "
          + ("改了一行" if replaced else "追加一行"))

    # ---- 缩略图
    shot_path = os.path.join(SHOTS, mid + ".jpg")
    if args.no_shot:
        rv.warn("SHOT", "--no-shot：缩略图没生成，选图屏这张图会缺图")
    else:
        if shoot(mid, shot_path, rv):
            print(f"   shots/{mid}.jpg {os.path.getsize(shot_path)} B（960×540）")

    # ---- 体检
    payload = run_checks(rv)
    audit_errs = []
    if payload:
        me = next((m for m in payload.get("maps", []) if m["id"] == mid), None)
        if me is None:
            rv.err("AUDIT", f"mapaudit.json 里没有 {mid}（extract 没抽到这张图）")
        else:
            s = me["stats"]
            print(f"\n== 体检 [{mid}] 可走 {s['walkable']} 格 · 可达 {s['reachPct']}% · "
                  f"死区 {s['deadArea']} m² · 障碍 {s['obstacles']}")
            for i in me["issues"]:
                print(f"   {'✗' if i['level'] == 'err' else '!'} {i['code']:<15} {i['msg']}")
                if i["level"] == "err":
                    audit_errs.append(i)
            if not me["issues"]:
                print("   ✓ 无问题")

    if not rv.ok() or audit_errs:
        if args.keep:
            print(f"\n== 体检没过，但 --keep 保留落盘结果（{len(rv.errors) + len(audit_errs)} 条硬伤），别上线")
            return 1
        # 回滚
        if prev_map is None:
            os.path.exists(map_path) and os.remove(map_path)
        else:
            with open(map_path, "w", encoding="utf-8") as f:
                f.write(prev_map)
        with open(CATALOG, "w", encoding="utf-8") as f:
            f.write(prev_cat)
        if os.path.exists(shot_path):
            os.remove(shot_path)
        run_checks(Review())  # 把 mapdata/mapaudit/mapviz 还原到没这张图的状态
        print(f"\n== 拒收并回滚（{len(rv.errors) + len(audit_errs)} 条硬伤），maps/ catalog/ shots/ 已还原")
        if args.issue:
            bad = [m for _c, m in rv.errors] + [i["msg"] for i in audit_errs]
            post_issue_reply(args.issue,
                             "这版不行，体检没过：\n" + "\n".join("- " + m for m in bad)
                             + "\n\n最常惹祸的是出生点埋在障碍里、障碍堵死一片区域、刷怪区没落脚地方。",
                             dry=not args.reply)
        return 1

    print(f"\n== 通过：maps/{mid}.js + catalog 行 + shots/{mid}.jpg")
    print(f"   上线：./ship.sh -m \"feat(map): {mid}\" -t map-{mid}")
    shipped = False
    if args.ship:
        msg = args.msg or f"feat(map): {mid}（玩家投稿，审图入库）"
        print(f"\n== 上线：ship.sh -m {msg!r} -t map-{mid}")
        r = subprocess.run(["./ship.sh", "-m", msg, "-t", f"map-{mid}"], cwd=ROOT)
        if r.returncode != 0:
            print(f"== ship.sh 退出码 {r.returncode}：图已入库但没上线，查日志后重跑")
            if args.issue:
                post_issue_reply(args.issue,
                                 f"图审完进仓库了，但发车这步失败了（ship.sh {r.returncode}），"
                                 "我再看日志补一次，不用你重交。", dry=not args.reply)
            return 1
        shipped = True

    if args.issue:
        extra = ""
        if rv.fixes:
            extra = "\n\n顺带补的：\n" + "\n".join("- " + f for f in rv.fixes)
        head = (f"上线了：{mid}（{name}）" if shipped else f"审过了，进仓库了：{mid}（{name}）")
        body = (head + f"\n场地 {w:g}×{d:g} m，障碍 {len(play['obstacles'])} 处，"
                f"刷怪区 {len(play['spawnZones'])} 个。" + extra
                + (f"\n\n在线：https://siege.dafili.cn/index.html?map={mid}" if shipped else ""))
        post_issue_reply(args.issue, body, dry=not args.reply)
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""tools/map_audit.py — 丧尸围城地图体检器（只读）。

读 tools/mapdata.json（由 tools/extract_maps.js 求值 maps/*.js 得到），对每张图算
可走栅格 + 连通性 + 实体重叠，输出问题清单（给 CI 做上闸，不再生成可视化页面）。

判据全部对齐引擎真实行为（index.html）：
  · 障碍推出用 resolveObstacles()：圆 vs 圆 / 圆 vs 轴对齐盒，玩家移动半径 0.38
    (MAP.clampPlayer(..., 0.38))，僵尸用各自 e.radius（≈0.5 估）。
  · 出生点 = play.playerSpawn；刷怪区 = play.spawnZones[].rect，pickSpawn() 在矩形内均匀取点。
  · 可走 = 在 playerBounds 内 且 与最近障碍的净距 >= 半径。

用法：/usr/local/bin/python3 tools/map_audit.py [--md 输出.md]
"""
import json
import math
import os
import sys
from collections import deque

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "mapdata.json")
OUT_JSON = os.path.join(HERE, "mapaudit.json")

RES = 0.25          # 栅格边长（米）
R_PLAYER = 0.38     # 引擎 player 移动半径
R_ENEMY = 0.50      # 僵尸半径估算（e.radius 在 0.42~0.55 之间）
MIN_DEAD_AREA = 0.5 # 死区小于这个面积（m²）当障碍夹角噪声忽略
SPAWN_CLEARANCE = 7.0  # 引擎 spawnOne() 的重试距离：≪这个值的刷怪区算贴脸
CLOSE_SPAWN = SPAWN_CLEARANCE

# --strict（CI 用）把这些 code 当失败，哪怕它们平时只是 info：
# DEAD_ZONE 面积小、可能只是墙体夹角噪声，但每一处都该修（诊所楼梯井 3.6 m² 就是这么攒下来的）；
# ZONE_CLOSE 不在名单里 —— 「近端贴脸、远端 7 m+ 可用」的刷怪区是已知可接受形态，只提示不拦。
STRICT_CODES = {"DEAD_ZONE"}


def box_dist(px, pz, o):
    dx = max(o["minX"] - px, 0.0, px - o["maxX"])
    dz = max(o["minZ"] - pz, 0.0, pz - o["maxZ"])
    if dx == 0.0 and dz == 0.0:
        # 点在盒内：到最近边的距离取负，保证「盒内 = 负距」
        return -min(px - o["minX"], o["maxX"] - px, pz - o["minZ"], o["maxZ"] - pz)
    return math.hypot(dx, dz)


def clearance(px, pz, obstacles):
    """到最近障碍表面的净距（米）：>0 在外面，<0 在盒体/圆内。"""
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
    return best if obstacles else float("inf")


def grid_axes(b):
    x0, x1, z0, z1 = b["minX"], b["maxX"], b["minZ"], b["maxZ"]
    nx = int(math.floor((x1 - x0) / RES)) + 1
    nz = int(math.floor((z1 - z0) / RES)) + 1
    return x0, z0, nx, nz


def union_bounds(pb, eb):
    return {"minX": min(pb["minX"], eb["minX"]), "maxX": max(pb["maxX"], eb["maxX"]),
            "minZ": min(pb["minZ"], eb["minZ"]), "maxZ": max(pb["maxZ"], eb["maxZ"])}


def build_field(b, obstacles):
    """返回 (dist[iz][ix], xs, zs)：每格中心到最近障碍的净距。"""
    x0, z0, nx, nz = grid_axes(b)
    xs = [x0 + i * RES for i in range(nx)]
    zs = [z0 + i * RES for i in range(nz)]
    dist = [[0.0] * nx for _ in range(nz)]
    for iz, pz in enumerate(zs):
        row = dist[iz]
        for ix, px in enumerate(xs):
            row[ix] = clearance(px, pz, obstacles)
    return dist, xs, zs


def flood(mask, start):
    """在 mask 为真的格上做 4 邻接洪水，返回 (掩码, 格数)。"""
    nx, nz = len(mask[0]), len(mask)
    seen = [[False] * nx for _ in range(nz)]
    sx, sz = start
    if not (0 <= sx < nx and 0 <= sz < nz) or not mask[sz][sx]:
        return seen, 0
    q = deque([(sx, sz)])
    seen[sz][sx] = True
    n = 1
    while q:
        ix, iz = q.popleft()
        for jx, jz in ((ix + 1, iz), (ix - 1, iz), (ix, iz + 1), (ix, iz - 1)):
            if 0 <= jx < nx and 0 <= jz < nz and not seen[jz][jx] and mask[jz][jx]:
                seen[jz][jx] = True
                n += 1
                q.append((jx, jz))
    return seen, n


def cell_of(x, z, x0, z0, nx, nz):
    ix = int(round((x - x0) / RES))
    iz = int(round((z - z0) / RES))
    return max(0, min(nx - 1, ix)), max(0, min(nz - 1, iz))


def _area(a):
    if a["type"] == "circle":
        return math.pi * a["r"] ** 2
    return max(0.0, a["maxX"] - a["minX"]) * max(0.0, a["maxZ"] - a["minZ"])


def heavy_overlap(a, b, ratio=0.5):
    """两个障碍是不是「近乎重复地摆了两遍」。

    墙角相接、货架端盖接在货架上、桶贴着桶摆堆，都是故意拼出来的，不能当 bug；
    只有重叠面积占较小者一半以上才算复制粘贴留下的重复件。
    """
    if a["type"] == "box" and b["type"] == "box":
        w = min(a["maxX"], b["maxX"]) - max(a["minX"], b["minX"])
        h = min(a["maxZ"], b["maxZ"]) - max(a["minZ"], b["minZ"])
        if w <= 0 or h <= 0:
            return False, 0.0
        inter = w * h
        small, big = min(_area(a), _area(b)), max(_area(a), _area(b))
        r = inter / small if small > 0 else 0.0
        # 小件完全包在大件里（加油机立在加油岛上）是结构，不是重复
        if big > 0 and small / big < 0.25:
            return False, r
        return r >= ratio, r
    if a["type"] == "circle" and b["type"] == "circle":
        d = math.hypot(a["x"] - b["x"], a["z"] - b["z"])
        ra, rb = a["r"], b["r"]
        if d >= ra + rb or d <= abs(ra - rb):
            return False, 0.0
        # 两圆相交面积
        a1 = ra * ra * math.acos(max(-1.0, min(1.0, (d * d + ra * ra - rb * rb) / (2 * d * ra))))
        a2 = rb * rb * math.acos(max(-1.0, min(1.0, (d * d + rb * rb - ra * ra) / (2 * d * rb))))
        a3 = 0.5 * math.sqrt(max(0.0, (-d + ra + rb) * (d + ra - rb) * (d - ra + rb) * (d + ra + rb)))
        inter = a1 + a2 - a3
        m = min(_area(a), _area(b))
        return (inter / m >= ratio if m > 0 else False), (inter / m if m > 0 else 0.0)
    c, o = (a, b) if a["type"] == "circle" else (b, a)
    inside = o["minX"] <= c["x"] <= o["maxX"] and o["minZ"] <= c["z"] <= o["maxZ"]
    return inside, 1.0 if inside else 0.0


def components(mask_walk, mask_reach, xs, zs):
    """可走但不可达的连通块 → [(面积, 中心, 包围盒)]"""
    nx, nz = len(xs), len(zs)
    seen = [[False] * nx for _ in range(nz)]
    out = []
    for iz in range(nz):
        for ix in range(nx):
            if not mask_walk[iz][ix] or mask_reach[iz][ix] or seen[iz][ix]:
                continue
            q = deque([(ix, iz)])
            seen[iz][ix] = True
            cells = 0
            xs_, zs_ = [xs[ix]], [zs[iz]]
            while q:
                cx, cz = q.popleft()
                cells += 1
                xs_.append(xs[cx]); zs_.append(zs[cz])
                for jx, jz in ((cx + 1, cz), (cx - 1, cz), (cx, cz + 1), (cx, cz - 1)):
                    if 0 <= jx < nx and 0 <= jz < nz and not seen[jz][jx] \
                            and mask_walk[jz][jx] and not mask_reach[jz][jx]:
                        seen[jz][jx] = True
                        q.append((jx, jz))
            area = cells * RES * RES
            if area >= MIN_DEAD_AREA:
                out.append({
                    "area": round(area, 2),
                    "cx": round(sum(xs_) / len(xs_), 2),
                    "cz": round(sum(zs_) / len(zs_), 2),
                    "bbox": [round(min(xs_), 2), round(max(xs_), 2), round(min(zs_), 2), round(max(zs_), 2)],
                })
    out.sort(key=lambda d: -d["area"])
    return out


def rle(mask):
    rows = []
    for row in mask:
        runs = []
        cur = 1 if row[0] else 0
        n = 0
        for v in row:
            b = 1 if v else 0
            if b == cur:
                n += 1
            else:
                runs.append([cur, n]); cur, n = b, 1
        runs.append([cur, n])
        rows.append(runs)
    return rows


def parse_size(s):
    m = str(s or "").replace("×", "x").replace("X", "x")
    try:
        a, b = [float(t.strip()) for t in m.split("x")[:2]]
        return a, b
    except Exception:
        return None


def audit_map(m, cat):
    data = m["data"] or {}
    play = data.get("play") or {}
    obs = [o for o in (play.get("obstacles") or []) if o]
    pb = play.get("playerBounds")
    eb = play.get("enemyBounds") or pb
    spawn = play.get("playerSpawn") or {"x": 0, "z": 0}
    zones = play.get("spawnZones") or []
    issues = []

    def add(level, code, msg, where=None):
        issues.append({"level": level, "code": code, "msg": msg, "where": where})

    if not pb:
        add("err", "NO_BOUNDS", "缺 playerBounds，引擎会退化成无限大平面")
        pb = {"minX": -1e9, "maxX": 1e9, "minZ": -1e9, "maxZ": 1e9}

    # 字段完整性
    for i, o in enumerate(obs):
        t = o.get("type")
        if t == "circle" and not all(k in o for k in ("x", "z", "r")):
            add("err", "BAD_OBSTACLE", f"第 {i} 个 circle 缺 x/z/r")
        elif t == "box" and not all(k in o for k in ("minX", "maxX", "minZ", "maxZ")):
            add("err", "BAD_OBSTACLE", f"第 {i} 个 box 缺 min/max")
        elif t not in ("circle", "box"):
            add("err", "BAD_OBSTACLE", f"第 {i} 个障碍 type={t!r} 不认识")

    # 出生点
    if not (pb["minX"] <= spawn["x"] <= pb["maxX"] and pb["minZ"] <= spawn["z"] <= pb["maxZ"]):
        add("err", "SPAWN_OUT", f"玩家出生点 ({spawn['x']}, {spawn['z']}) 在 playerBounds 外")
    cp = clearance(spawn["x"], spawn["z"], obs)
    if cp < R_PLAYER:
        add("err", "SPAWN_IN_OBSTACLE", f"玩家出生点距障碍净距 {cp:.2f} m < 玩家半径 {R_PLAYER} m，开局会被推出")

    # 栅格 + 洪水（网格覆盖 playerBounds ∪ enemyBounds：车站的轨道床刷怪区在 playerBounds 外，
    # 只用 playerBounds 建网格会把它误判成「没一个能站僵尸的格子」）
    gb = union_bounds(pb, eb)
    dist, xs, zs = build_field(gb, obs)
    nx, nz = len(xs), len(zs)

    def in_box(b, ix, iz):
        return b["minX"] <= xs[ix] <= b["maxX"] and b["minZ"] <= zs[iz] <= b["maxZ"]

    walk = [[dist[iz][ix] >= R_PLAYER and in_box(pb, ix, iz) for ix in range(nx)] for iz in range(nz)]
    ewalk = [[dist[iz][ix] >= R_ENEMY and in_box(eb, ix, iz) for ix in range(nx)] for iz in range(nz)]
    sx, sz = cell_of(spawn["x"], spawn["z"], xs[0], zs[0], nx, nz)
    reach, n_reach = flood(walk, (sx, sz))
    e_reach, _ = flood(ewalk, (sx, sz))
    n_walk = sum(1 for iz in range(nz) for ix in range(nx) if walk[iz][ix])
    dead = components(walk, reach, xs, zs)
    dead_area = sum(d["area"] for d in dead)
    if n_walk:
        pct = 100.0 * n_reach / n_walk
        if pct < 95.0:
            add("warn", "UNREACHABLE", f"可走格里有 {100 - pct:.1f}% 从出生点走不到（{dead_area:.1f} m²，{len(dead)} 块）")
        for d in dead[:6]:
            # 小面积死角（墙体错位形成的小凹槽）玩家进不去也无害，但对刷怪区必须查
            in_zone = any(
                (z.get("rect") or {}).get("minX", 1e9) <= d["cx"] <= (z.get("rect") or {}).get("maxX", -1e9)
                and (z.get("rect") or {}).get("minZ", 1e9) <= d["cz"] <= (z.get("rect") or {}).get("maxZ", -1e9)
                for z in zones
            )
            lvl = "warn" if (d["area"] >= 6.0 or in_zone) else "info"
            tail = "（落在刷怪区里，僵尸也站不进去）" if in_zone else "（多半是墙体错位的小凹槽）"
            add(lvl, "DEAD_ZONE",
                f"死区 {d['area']:.1f} m² @({d['cx']}, {d['cz']}) 玩家走不进去{tail}",
                {"x": d["cx"], "z": d["cz"]})

    # 敌人可达（僵尸从每个刷怪区能不能走到玩家）
    spawn_paths = []
    for z in zones:
        r = z.get("rect") or {}
        name = z.get("name") or "?"
        if not all(k in r for k in ("minX", "maxX", "minZ", "maxZ")):
            add("err", "BAD_ZONE", f"刷怪区 {name} 的 rect 缺 min/max")
            continue
        out_b = max(eb["minX"] - r["minX"], r["maxX"] - eb["maxX"],
                    eb["minZ"] - r["minZ"], r["maxZ"] - eb["maxZ"], 0.0)
        if out_b > 0.5:
            add("warn", "ZONE_OUT", f"刷怪区 {name} 超出 enemyBounds {out_b:.1f} m（怪会被夹回边界）",
                {"x": (r["minX"] + r["maxX"]) / 2, "z": (r["minZ"] + r["maxZ"]) / 2})
        # 区内可走格（僵尸半径）
        cells = []
        ix0 = max(0, int(math.floor((r["minX"] - xs[0]) / RES)))
        ix1 = min(nx - 1, int(math.ceil((r["maxX"] - xs[0]) / RES)))
        iz0 = max(0, int(math.floor((r["minZ"] - zs[0]) / RES)))
        iz1 = min(nz - 1, int(math.ceil((r["maxZ"] - zs[0]) / RES)))
        for iz in range(iz0, iz1 + 1):
            for ix in range(ix0, ix1 + 1):
                if xs[ix] < r["minX"] or xs[ix] > r["maxX"] or zs[iz] < r["minZ"] or zs[iz] > r["maxZ"]:
                    continue
                if ewalk[iz][ix]:
                    cells.append((ix, iz))
        if not cells:
            add("err", "ZONE_BLOCKED", f"刷怪区 {name} 里没有一个能站僵尸的格子（全被障碍吃掉）")
            spawn_paths.append({"zone": name, "ok": False, "cells": 0})
            continue
        # 僵尸侧可达性：从 playerSpawn 洪水（僵尸半径），看这个区能不能走到玩家
        ok = any(e_reach[iz][ix] for ix, iz in cells)
        if not ok:
            add("err", "ZONE_CUT_OFF", f"刷怪区 {name} 的僵尸走不到玩家出生点（被障碍彻底隔断）")
        # 距离 playerSpawn 统计（引擎 spawnOne 会重试 10 次找 >= SPAWN_CLEARANCE 的点）
        dmin = min(math.hypot(xs[ix] - spawn["x"], zs[iz] - spawn["z"]) for ix, iz in cells)
        dmax = max(math.hypot(xs[ix] - spawn["x"], zs[iz] - spawn["z"]) for ix, iz in cells)
        if dmax < SPAWN_CLEARANCE:
            add("warn", "ZONE_TOO_CLOSE",
                f"刷怪区 {name} 整区都在引擎保护圈内（最远 {dmax:.1f} m < SPAWN_CLEARANCE {SPAWN_CLEARANCE:.0f} m），重试 10 次也没用，必定贴脸刷",
                {"x": (r["minX"] + r["maxX"]) / 2, "z": (r["minZ"] + r["maxZ"]) / 2})
        elif dmin < SPAWN_CLEARANCE:
            add("info", "ZONE_CLOSE",
                f"刷怪区 {name} 近端离出生点 {dmin:.1f} m，会被引擎的 {SPAWN_CLEARANCE:.0f} m 重试跳过（远端 {dmax:.1f} m）",
                {"x": (r["minX"] + r["maxX"]) / 2, "z": (r["minZ"] + r["maxZ"]) / 2})
        spawn_paths.append({"zone": name, "ok": ok, "cells": len(cells), "minDist": round(dmin, 2), "maxDist": round(dmax, 2)})

    # 障碍结构重叠（只报「近乎摆了两遍」的重叠；墙角相接 / 端盖接柜子 / 桶贴桶不算问题）
    for i in range(len(obs)):
        for j in range(i + 1, len(obs)):
            bad, ratio = heavy_overlap(obs[i], obs[j])
            if bad:
                a, b = obs[i], obs[j]
                ax = a.get("x", (a.get("minX", 0) + a.get("maxX", 0)) / 2)
                az = a.get("z", (a.get("minZ", 0) + a.get("maxZ", 0)) / 2)
                bx = b.get("x", (b.get("minX", 0) + b.get("maxX", 0)) / 2)
                bz = b.get("z", (b.get("minZ", 0) + b.get("maxZ", 0)) / 2)
                add("warn", "OBSTACLE_DUP",
                    f"障碍 #{i}({a.get('kind', a['type'])}) 与 #{j}({b.get('kind', b['type'])}) 重叠 {ratio * 100:.0f}%，像是摆了两遍",
                    {"x": round((ax + bx) / 2, 2), "z": round((az + bz) / 2, 2)})
    for i, o in enumerate(obs):
        if o["type"] == "circle":
            inside = pb["minX"] <= o["x"] <= pb["maxX"] and pb["minZ"] <= o["z"] <= pb["maxZ"]
        else:
            inside = not (o["maxX"] < pb["minX"] or o["minX"] > pb["maxX"]
                          or o["maxZ"] < pb["minZ"] or o["minZ"] > pb["maxZ"])
        if not inside:
            add("warn", "OBSTACLE_OUTSIDE", f"障碍 #{i}({o.get('kind', o['type'])}) 完全在 playerBounds 外，玩家碰不到")

    # catalog 缺短名（游戏内标题条/暂停/胜负面板读 sub / subEn，缺了退回 name）
    if cat:
        if not (cat.get("sub") or "").strip():
            add("warn", "MAP_SUB_MISSING",
                "catalog 缺 sub（中文短名），中文界面会退回 map name")
        if not (cat.get("subEn") or "").strip():
            add("warn", "MAP_SUBEN_MISSING",
                "catalog 缺 subEn（英文短名），英文界面会退回 map name")

    # catalog 尺寸对不上
    catalog_issues = []
    if cat and cat.get("size"):
        got = parse_size(cat["size"])
        if got:
            w, h = pb["maxX"] - pb["minX"], pb["maxZ"] - pb["minZ"]
            if abs(got[0] - w) > 1.0 or abs(got[1] - h) > 1.0:
                add("warn", "SIZE_MISMATCH",
                    f"catalog 写 {cat['size']}，实际可走区 {w:.1f} × {h:.1f} m")
                catalog_issues.append({"catalog": cat["size"], "actual": [round(w, 1), round(h, 1)]})

    # 掩码给前端：0 不可走 / 1 可走可达 / 2 可走但不可达
    code = [[(1 if reach[iz][ix] else (2 if walk[iz][ix] else 0)) for ix in range(nx)] for iz in range(nz)]
    return {
        "id": m["id"],
        "name": m["name"],
        "version": m["version"],
        "hasBuild": m["hasBuild"],
        # 原始 data 一并带上：问题清单要能定位到具体障碍，屏幕外的读者也看得懂
        "data": data,
        "bounds": {k: round(pb[k], 2) for k in ("minX", "maxX", "minZ", "maxZ")},
        "enemyBounds": {k: round(eb[k], 2) for k in ("minX", "maxX", "minZ", "maxZ")},
        "spawn": {"x": spawn["x"], "z": spawn["z"]},
        "obstacles": obs,
        "zones": [{"name": z.get("name"), "rect": z.get("rect"), "weight": z.get("weight", 1)} for z in zones],
        "stats": {
            "cells": nx * nz, "walkable": n_walk, "reachable": n_reach,
            "walkablePct": round(100.0 * n_walk / (nx * nz), 1) if nx * nz else 0,
            "reachPct": round(100.0 * n_reach / n_walk, 1) if n_walk else 0,
            "deadArea": round(dead_area, 2), "deadZones": len(dead),
            "obstacles": len(obs), "area": round((pb["maxX"] - pb["minX"]) * (pb["maxZ"] - pb["minZ"]), 1),
        },
        "deadZones": dead,
        "spawnPaths": spawn_paths,
        "issues": issues,
        "grid": {"x0": round(xs[0], 3), "z0": round(zs[0], 3), "res": RES, "nx": nx, "nz": nz, "rle": rle(code)},
    }


def main():
    with open(DATA, encoding="utf-8") as f:
        src = json.load(f)
    cats = {c["id"]: c for c in src.get("catalog", [])}
    results = []
    for m in src["maps"]:
        results.append(audit_map(m, cats.get(m["id"])))

    payload = {
        "generatedAt": src.get("generatedAt"),
        "res": RES, "rPlayer": R_PLAYER, "rEnemy": R_ENEMY, "spawnClearance": SPAWN_CLEARANCE,
        "catalog": src.get("catalog", []),
        "maps": results,
    }
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False)

    errs = sum(1 for r in results for i in r["issues"] if i["level"] == "err")
    warns = sum(1 for r in results for i in r["issues"] if i["level"] == "warn")
    print(f"== 体检完成：{len(results)} 张图 | err {errs} / warn {warns} | {OUT_JSON}")
    for r in results:
        s = r["stats"]
        print(f"\n[{r['id']}] {s['area']} m² | 障碍 {s['obstacles']} | 可走 {s['walkable']} 格 "
              f"| 可达 {s['reachPct']}% | 死区 {s['deadArea']} m²")
        for i in r["issues"]:
            print(f"   {'✗' if i['level']=='err' else '!'} {i['code']:<16} {i['msg']}")
        if not r["issues"]:
            print("   ✓ 无问题")

    if "--md" in sys.argv:
        path = sys.argv[sys.argv.index("--md") + 1]
        write_md(payload, path)
        print(f"\n报告 → {path}")

    if "--strict" in sys.argv:
        bad = [(r["id"], i) for r in results for i in r["issues"]
               if i["level"] == "err" or i["code"] in STRICT_CODES]
        if bad:
            for mid, i in bad:
                print(f"STRICT FAIL [{mid}] {i['code']} {i['msg']}")
            return 1
        print("== STRICT PASS：err 0，且无结构性死区")
    return 0


def write_md(payload, path):
    L = ["# 丧尸围城地图体检报告", "",
         f"生成时间：{payload['generatedAt']}（数据源 `tools/mapdata.json`）",
         f"判据：栅格 {RES} m；玩家半径 {R_PLAYER} m 判可走，僵尸半径 {R_ENEMY} m 判刷怪区可达；"
         f"死区阈值 {MIN_DEAD_AREA} m²；贴脸阈值 {CLOSE_SPAWN} m。", "",
         "| 地图 | 面积 m² | 障碍 | 可走格 | 出生点可达 | 死区 m² | err | warn |",
         "|---|---|---|---|---|---|---|---|"]
    for r in payload["maps"]:
        s = r["stats"]
        e = sum(1 for i in r["issues"] if i["level"] == "err")
        w = sum(1 for i in r["issues"] if i["level"] == "warn")
        L.append(f"| {r['id']} | {s['area']} | {s['obstacles']} | {s['walkable']} | {s['reachPct']}% | {s['deadArea']} | {e} | {w} |")
    for r in payload["maps"]:
        L += ["", f"## {r['id']}（{r['name']}）", ""]
        if not r["issues"]:
            L.append("无问题。")
            continue
        for i in r["issues"]:
            L.append(f"- `{i['code']}` {'**错误**' if i['level']=='err' else '警告'} — {i['msg']}")
    open(path, "w", encoding="utf-8").write("\n".join(L) + "\n")


if __name__ == "__main__":
    sys.exit(main())

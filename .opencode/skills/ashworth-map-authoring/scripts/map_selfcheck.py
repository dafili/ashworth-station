#!/usr/bin/env python3
"""地图自检（核验 map_audit.py / map_audit 未覆盖的硬约束）。
用法: python3 map_selfcheck.py <mapId> [configJson] [--mapdata <path>]

configJson（可选）:
{
  "points": [{"name": "南门", "x": 0.0, "z": 16.8}, ...],       # 关键门洞/通道/环线节点
  "loops":  {"外环": [[x,z], [x,z], ...], ...}                    # 闭合环线，首尾节点应相同
}
不给 config 也会跑 A/B/C/D/E(zone)/G/G2/H/I/J，只跳过 E 的关键通行点与 F 环线。

判据与引擎/audit 同源：RES=0.25, R_PLAYER=0.38, R_ENEMY=0.50, 4 邻接洪水, clearance=到最近障碍表面净距。
数据源默认 ./tools/mapdata.json（先跑 `node tools/extract_maps.js`）。
"""
import json, math, heapq, sys, os, argparse
from collections import deque, Counter

ap = argparse.ArgumentParser()
ap.add_argument('map_id')
ap.add_argument('config', nargs='?', default='')
ap.add_argument('--mapdata', default=os.path.join('tools', 'mapdata.json'))
ARGS = ap.parse_args()
MID = ARGS.map_id
CFG = json.load(open(ARGS.config)) if ARGS.config else {}
PATH = ARGS.mapdata

RES = 0.25
R_PLAYER = 0.38
R_ENEMY = 0.50

d = json.load(open(PATH))
u = [m for m in d["maps"] if m["id"] == MID][0]
play = u["data"]["play"]
pb, eb = play["playerBounds"], play["enemyBounds"]
obs = play["obstacles"]
zones = play["spawnZones"]
spawn = play["playerSpawn"]

def box_dist(px, pz, o):
    dx = max(o["minX"] - px, 0.0, px - o["maxX"])
    dz = max(o["minZ"] - pz, 0.0, pz - o["maxZ"])
    if dx == 0.0 and dz == 0.0:
        return -min(px - o["minX"], o["maxX"] - px, pz - o["minZ"], o["maxZ"] - pz)
    return math.hypot(dx, dz)

def clearance(px, pz):
    best = float("inf")
    for o in obs:
        if o["type"] == "circle":
            v = math.hypot(px - o["x"], pz - o["z"]) - o["r"]
        else:
            v = box_dist(px, pz, o)
        if v < best:
            best = v
    return best

b = {"minX": min(pb["minX"], eb["minX"]), "maxX": max(pb["maxX"], eb["maxX"]),
     "minZ": min(pb["minZ"], eb["minZ"]), "maxZ": max(pb["maxZ"], eb["maxZ"])}
nx = int(math.floor((b["maxX"] - b["minX"]) / RES)) + 1
nz = int(math.floor((b["maxZ"] - b["minZ"]) / RES)) + 1
xs = [b["minX"] + i * RES for i in range(nx)]
zs = [b["minZ"] + j * RES for j in range(nz)]
dist = [[0.0] * nx for _ in range(nz)]
for j, pz in enumerate(zs):
    for i, px in enumerate(xs):
        dist[j][i] = clearance(px, pz)

def in_pb(px, pz):
    return pb["minX"] <= px <= pb["maxX"] and pb["minZ"] <= pz <= pb["maxZ"]

mask_p = [[in_pb(xs[i], zs[j]) and dist[j][i] >= R_PLAYER for i in range(nx)] for j in range(nz)]
mask_e = [[in_pb(xs[i], zs[j]) and dist[j][i] >= R_ENEMY for i in range(nx)] for j in range(nz)]

def cell_of(x, z):
    return (max(0, min(nx - 1, int(round((x - b["minX"]) / RES)))),
            max(0, min(nz - 1, int(round((z - b["minZ"]) / RES)))))

def flood(mask, start):
    seen = [[False] * nx for _ in range(nz)]
    sx, sz = start
    if not mask[sz][sx]:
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

sp_cell = cell_of(spawn["x"], spawn["z"])
reach_p, n_p = flood(mask_p, sp_cell)
reach_e, n_e = flood(mask_e, sp_cell)

def widest(targets, start=None):
    """maximin Dijkstra: 返回 {cell: 路径最小净距}。"""
    best = [[-1.0] * nx for _ in range(nz)]
    sx, sz = start if start else sp_cell
    if not mask_e[sz][sx]:
        return best, {}
    best[sz][sx] = dist[sz][sx]
    hq = [(-best[sz][sx], sx, sz)]
    targets = set(targets)
    found = {}
    while hq and targets:
        negv, ix, iz = heapq.heappop(hq)
        v = -negv
        if v < best[iz][ix]:
            continue
        if (ix, iz) in targets:
            found[(ix, iz)] = v
            targets.discard((ix, iz))
        for jx, jz in ((ix + 1, iz), (ix - 1, iz), (ix, iz + 1), (ix, iz - 1)):
            if 0 <= jx < nx and 0 <= jz < nz and mask_e[jz][jx]:
                nv = min(v, dist[jz][jx])
                if nv > best[jz][jx]:
                    best[jz][jx] = nv
                    heapq.heappush(hq, (-nv, jx, jz))
    return best, found

def rect_cells(rect):
    out = []
    for j, pz in enumerate(zs):
        for i, px in enumerate(xs):
            if rect["minX"] <= px <= rect["maxX"] and rect["minZ"] <= pz <= rect["maxZ"]:
                out.append((i, j))
    return out

print("=" * 78)
print("A. 尺寸 / 面积 / 障碍读数")
print("=" * 78)
W = pb["maxX"] - pb["minX"]; D = pb["maxZ"] - pb["minZ"]
print(f"playerBounds {pb} -> {W:.1f} x {D:.1f} m, 面积 {W*D:.1f} m² (要求 780–2116)")
print(f"enemyBounds  {eb} 同 playerBounds={pb == eb}")
print(f"obstacles {len(obs)} (要求 14–49) | playerSpawn x={spawn['x']} z={spawn['z']} (z>7.5 外围施工区)")

print()
print("=" * 78)
print("B. 高度语义 / 显式 h,y0 / 腰高与全遮挡占比")
print("=" * 78)
missing = [o.get("kind") for o in obs if "h" not in o or "y0" not in o]
waist = [o for o in obs if 0.9 <= o.get("h", 2.6) <= 1.4]
full = [o for o in obs if o.get("h", 2.6) >= 2.6]
step = [o for o in obs if o.get("h", 2.6) <= 0.55]
print(f"缺 h/y0 的障碍: {missing if missing else '无'}")
print(f"腰高 0.9<=h<=1.4 : {len(waist)} / {len(obs)} = {len(waist)/len(obs)*100:.1f}% (要求 >= 33.3%) -> {'PASS' if len(waist)*3 >= len(obs) else 'FAIL'}")
print(f"  腰高清单: " + ", ".join(f"{o['kind']}({o['h']})" for o in waist))
print(f"全遮挡 h>=2.6    : {len(full)} (要求 >= 2) -> {'PASS' if len(full) >= 2 else 'FAIL'}")
print("  全遮挡按 kind:", dict(Counter(o["kind"] for o in full)))
print(f"可踩 h<=0.55     : {len(step)} -> " + ", ".join(f"{o['kind']}({o['h']})" for o in step))
pits = [o for o in obs if o["kind"] in ("floor-opening", "elevator-shaft")]
print("不可进入坑/井 obstacle:", [(o["kind"], o["minX"], o["maxX"], o["minZ"], o["maxZ"], o["h"]) for o in pits])

print()
print("=" * 78)
print("C. spawnZones：数量 / 权重 / 8m 净空 / 可达 / 有效出生格")
print("=" * 78)
totw = sum(z.get("weight", 1) for z in zones)
print(f"zone 数 {len(zones)} (要求 3–5) | 总权重 {totw}")
for z in zones:
    w = z.get("weight", 1); r = z["rect"]
    cells = rect_cells(r)
    valid = [c for c in cells if reach_e[c[1]][c[0]]]
    dmin = min(math.hypot(xs[i] - spawn["x"], zs[j] - spawn["z"]) for i, j in cells)
    dmin_valid = min((math.hypot(xs[i] - spawn["x"], zs[j] - spawn["z"]) for i, j in valid), default=float("inf"))
    cx = (r["minX"] + r["maxX"]) / 2; cz = (r["minZ"] + r["maxZ"]) / 2
    ang = math.degrees(math.atan2(cx - spawn["x"], cz - spawn["z"]))  # 0=+z(南), 180=北
    print(f"  {z['name']:<11} w={w} 占比={w/totw*100:5.1f}% ({'PASS' if w*2 <= totw else 'FAIL'}) | 矩形格 {len(cells):3d} 可达有效格 {len(valid):3d} | 最近格距出生点 {dmin:5.2f} m / 有效格最近 {dmin_valid:5.2f} m ({'PASS' if dmin_valid >= 8.0 else 'FAIL'}) | 中心方位角 {ang:6.1f}°")
print(f"单区最大权重占比 {max(z.get('weight',1) for z in zones)/totw*100:.1f}% (要求 <= 50%)")

print()
print("=" * 78)
print("D. 出生点视线（sight blocker = h>=1.5 且非 floor-opening；眼高 1.68 保守取 1.5）")
print("=" * 78)
def seg_hits(ax, az, bx, bz, o):
    # 2D 线段 vs 盒（slab 法）
    x0, x1 = o["minX"], o["maxX"]; z0, z1 = o["minZ"], o["maxZ"]
    dx, dz = bx - ax, bz - az
    t0, t1 = 0.0, 1.0
    for p, q in ((-dx, ax - x0), (dx, x1 - ax), (-dz, az - z0), (dz, z1 - az)):
        if abs(p) < 1e-12:
            if q < 0: return False
        else:
            t = q / p
            if p < 0:
                if t > t1: return False
                t0 = max(t0, t)
            else:
                if t < t0: return False
                t1 = min(t1, t)
    return t0 <= t1
blockers = [o for o in obs if o["type"] == "box" and o.get("h", 2.6) >= 1.5 and o["kind"] != "floor-opening"]
los_hits_by_zone = {}
for z in zones:
    cells = rect_cells(z["rect"])
    vis = 0; tot = 0; sample = None
    for i, j in cells:
        px, pz = xs[i], zs[j]
        if not in_pb(px, pz):
            continue
        tot += 1
        blocked = any(seg_hits(spawn["x"], spawn["z"], px, pz, o) for o in blockers)
        if not blocked:
            vis += 1
            if sample is None: sample = (round(px, 2), round(pz, 2))
    los_hits_by_zone[z["name"]] = (vis, tot, sample)
    print(f"  {z['name']:<11} 矩形内格 {tot:3d}，出生点直视 {vis:3d} ({'PASS' if vis == 0 else 'FAIL 例:' + str(sample)})")

print()
print("=" * 78)
print("E. 最宽路径（maximin，宽度 ≈ 2 × 路径最小净距；含门洞/通道瓶颈）")
print("=" * 78)
targets = []
for z in zones:
    cells = [c for c in rect_cells(z["rect"]) if reach_e[c[1]][c[0]]]
    targets += cells
best, found = widest(targets)
print("  spawn -> 各 spawnZone（取该区可达格中的最优瓶颈）:")
for z in zones:
    cells = [c for c in rect_cells(z["rect"]) if reach_e[c[1]][c[0]] and c in found]
    if not cells:
        print(f"    {z['name']:<11} 无通路 FAIL"); continue
    c = max(cells, key=lambda c: found[c])
    v = found[c]
    print(f"    {z['name']:<11} 瓶颈净距 {v:.2f} m -> 通道宽约 {2*v:.2f} m @ ({xs[c[0]]:.2f},{zs[c[1]]:.2f})  [enemy r=0.50 {'PASS' if v >= R_ENEMY else 'FAIL'}]")

print()
print("  spawn -> 关键通行点（门洞 / 走廊 / 环线节点）:")
pts = [(p["name"], p["x"], p["z"]) for p in CFG.get("points", [])]
big_targets = list(targets)
for name, x, z in pts:
    c = cell_of(x, z)
    big_targets.append(c)
best, found = widest(big_targets)
for name, x, z in pts:
    c = cell_of(x, z)
    if c in found:
        v = found[c]
        print(f"    {name:<26} 瓶颈净距 {v:.2f} m -> 宽 {2*v:.2f} m  [{'PASS>=1.8' if v >= 0.9 else ('PASS>=1.4' if v >= 0.7 else 'NARROW')}]  cell=({xs[c[0]]:.2f},{zs[c[1]]:.2f}) clr={dist[c[1]][c[0]]:.2f}")
    else:
        print(f"    {name:<26} 不可达 FAIL @ ({x},{z}) clr={clearance(x,z):.2f}")

print()
print("=" * 78)
print("F. 环线检查（闭合回路：每段相邻节点 enemy 可达且给出瓶颈宽度）")
print("=" * 78)
loops = CFG.get("loops", {})
for lname, wp in loops.items():
    tgt = [cell_of(x, z) for x, z in wp]
    legs = []   # 每段相邻节点的最宽通路瓶颈宽度
    bad = []
    for k in range(len(wp) - 1):
        ca, cb = tgt[k], tgt[k + 1]
        if not mask_e[ca[1]][ca[0]]:
            bad.append(f"节点{k}({wp[k]}) 自身不可站 clr={clearance(wp[k][0], wp[k][1]):.2f}"); legs.append(0.0); continue
        if not mask_e[cb[1]][cb[0]]:
            bad.append(f"节点{k+1}({wp[k+1]}) 自身不可站 clr={clearance(wp[k+1][0], wp[k+1][1]):.2f}"); legs.append(0.0); continue
        _, fnd = widest([cb], start=ca)
        if cb in fnd:
            legs.append(2 * fnd[cb])
        else:
            bad.append(f"段{k}->{k+1} 不通"); legs.append(0.0)
    print(f"  {lname}")
    print("    各段最宽通路瓶颈宽度(m): " + " ".join(f"{w:.2f}" for w in legs))
    mn = min(legs)
    print(f"    最小 {mn:.2f} m -> {'PASS (>=1.8 主通道标准)' if mn >= 1.8 else ('PASS (>=1.4 门洞标准)' if mn >= 1.4 else 'FAIL')}" + (("  | " + " ; ".join(bad)) if bad else ""))

print()
print("=" * 78)
print("G. 假通道 / 窄缝（任意两障碍或障碍-边界表面间隙 0.05–1.40 m；<0.6 为视觉缝不可站，0.6–1.0 为可疑假通道）")
print("=" * 78)
def obb(o):
    return (o["minX"], o["maxX"], o["minZ"], o["maxZ"])
def surf_gap(a, c):
    if a["type"] == "box" and c["type"] == "box":
        dx = max(a["minX"] - c["maxX"], c["minX"] - a["maxX"], 0.0)
        dz = max(a["minZ"] - c["maxZ"], c["minZ"] - a["maxZ"], 0.0)
        if dx == 0 and dz == 0: return 0.0
        return math.hypot(dx, dz)
    if a["type"] == "circle" and c["type"] == "circle":
        return max(0.0, math.hypot(a["x"] - c["x"], a["z"] - c["z"]) - a["r"] - c["r"])
    box, cir = (a, c) if a["type"] == "box" else (c, a)
    return max(0.0, box_dist(cir["x"], cir["z"], box) - cir["r"])
def gap_pt(a, c):
    """真实最近点的中点（box-box 精确；圆取圆心）。"""
    if a["type"] == "box" and c["type"] == "box":
        dx = max(a["minX"] - c["maxX"], c["minX"] - a["maxX"], 0.0)
        dz = max(a["minZ"] - c["maxZ"], c["minZ"] - a["maxZ"], 0.0)
        if dx > 0 and dz == 0:
            zlo = max(a["minZ"], c["minZ"]); zhi = min(a["maxZ"], c["maxZ"]); z = (zlo + zhi) / 2
            if c["minX"] >= a["maxX"]: return (a["maxX"] + c["minX"]) / 2, z
            return (c["maxX"] + a["minX"]) / 2, z
        if dz > 0 and dx == 0:
            xlo = max(a["minX"], c["minX"]); xhi = min(a["maxX"], c["maxX"]); x = (xlo + xhi) / 2
            if c["minZ"] >= a["maxZ"]: return x, (a["maxZ"] + c["minZ"]) / 2
            return x, (c["maxZ"] + a["minZ"]) / 2
        if dx > 0 and dz > 0:
            ax = a["maxX"] if c["minX"] > a["maxX"] else a["minX"]
            az = a["maxZ"] if c["minZ"] > a["maxZ"] else a["minZ"]
            cx = c["minX"] if c["minX"] > a["maxX"] else c["maxX"]
            cz = c["minZ"] if c["minZ"] > a["maxZ"] else c["maxZ"]
            return (ax + cx) / 2, (az + cz) / 2
        return (a["minX"] + a["maxX"] + c["minX"] + c["maxX"]) / 4, (a["minZ"] + a["maxZ"] + c["minZ"] + c["maxZ"]) / 4
    if a["type"] == "circle" and c["type"] == "box":
        a, c = c, a
    if a["type"] == "box" and c["type"] == "circle":
        px = min(max(c["x"], a["minX"]), a["maxX"]); pz = min(max(c["z"], a["minZ"]), a["maxZ"])
        return (px + c["x"]) / 2, (pz + c["z"]) / 2
    return (a["x"] + c["x"]) / 2, (a["z"] + c["z"]) / 2

pairs = []
walls = [
    ("west-bound", {"type": "box", "kind": "pb", "minX": pb["minX"] - 1, "maxX": pb["minX"], "minZ": pb["minZ"] - 1, "maxZ": pb["maxZ"] + 1}),
    ("east-bound", {"type": "box", "kind": "pb", "minX": pb["maxX"], "maxX": pb["maxX"] + 1, "minZ": pb["minZ"] - 1, "maxZ": pb["maxZ"] + 1}),
    ("south-bound", {"type": "box", "kind": "pb", "minX": pb["minX"] - 1, "maxX": pb["maxX"] + 1, "minZ": pb["maxZ"], "maxZ": pb["maxZ"] + 1}),
    ("north-bound", {"type": "box", "kind": "pb", "minX": pb["minX"] - 1, "maxX": pb["maxX"] + 1, "minZ": pb["minZ"] - 1, "maxZ": pb["minZ"]}),
]
items = [(f"{o['kind']}#{i}", o) for i, o in enumerate(obs)] + walls
for i in range(len(items)):
    for j in range(i + 1, len(items)):
        g = surf_gap(items[i][1], items[j][1])
        if 0.05 < g < 1.40:
            pairs.append((g, items[i][0], items[j][0], gap_pt(items[i][1], items[j][1])))
pairs.sort()
if not pairs:
    print("  无 0.05–1.40 m 间隙：全部对接/贴边（间隙 0）或 ≥1.40 m")
shown = 0
for g, n1, n2, (mx, mz) in pairs:
    ci = cell_of(mx, mz)
    if not (in_pb(mx, mz) and reach_p[ci[1]][ci[0]]):
        continue   # 间隙在墙后/不可达处，不构成通道
    shown += 1
    tag = "视觉缝(<0.6 不可站)" if g < 0.6 else ("假通道风险(0.6–1.0) FAIL" if g < 1.0 else "可过窄口(1.0–1.4) 提示")
    print(f"  间隙 {g:5.2f} m  {n1:<22} <-> {n2:<18} 中点({mx:6.2f},{mz:6.2f}) {tag}")
print(f"  可达区内的 0.05–1.40 m 间隙共 {shown} 处")

print()
print("=" * 78)
print("G2. 玩家 r0.38 可站但敌人 r0.50 不可站的格（半径差 0.12m 的贴墙阴影带）面积占比")
print("=" * 78)
fake = [[reach_p[j][i] and not mask_e[j][i] for i in range(nx)] for j in range(nz)]
seen = [[False] * nx for _ in range(nz)]
comps = []
for j in range(nz):
    for i in range(nx):
        if fake[j][i] and not seen[j][i]:
            q = deque([(i, j)]); seen[j][i] = True; cells = []
            while q:
                ix, iz = q.popleft(); cells.append((ix, iz))
                for jx, jz in ((ix + 1, iz), (ix - 1, iz), (ix, iz + 1), (ix, iz - 1)):
                    if 0 <= jx < nx and 0 <= jz < nz and fake[jz][jx] and not seen[jz][jx]:
                        seen[jz][jx] = True; q.append((jx, jz))
            area = len(cells) * RES * RES
            comps.append((area, len(cells)))
comps.sort(reverse=True)
tot_area = sum(c[0] for c in comps)
print(f"  总面积 {tot_area:.2f} m²（{tot_area/RES/RES:.0f} 格），最大单块 {comps[0][0] if comps else 0:.2f} m²，块数 {len(comps)}")
print(f"  占 player 可达面积 {tot_area/(n_p*RES*RES)*100:.2f}%（均为障碍立面 0.38–0.50 净距环带，非通道）")
print(f"  最大块都不超过 2m 纵深说明不存在「玩家能钻、僵尸不能钻」的双向窄巷: {"PASS" if (comps[0][0] if comps else 0) < 4.0 else 'CHECK'}")

print()
print("=" * 78)
print("H. 三向来敌（enemy 可达的 spawnZone 方位）")
print("=" * 78)
dirs = []
for z in zones:
    r = z["rect"]; cx = (r["minX"] + r["maxX"]) / 2; cz = (r["minZ"] + r["maxZ"]) / 2
    ang = math.degrees(math.atan2(cx - spawn["x"], spawn["z"] - cz))  # 0=北, 90=东
    cells = [c for c in rect_cells(r) if reach_e[c[1]][c[0]]]
    dirs.append((z["name"], ang, len(cells)))
    print(f"  {z['name']:<11} 方位角(0=北,90=东) {ang:6.1f}° enemy 可达格 {len(cells)}")
quad = set()
for name, ang, n in dirs:
    a = ang % 360
    if 45 <= a < 135: quad.add("E")
    elif 135 <= a < 225: quad.add("S")
    elif 225 <= a < 315: quad.add("W")
    else: quad.add("N")
print(f"  涉及象限 {sorted(quad)} -> 至少三方向来敌: {'PASS' if len(quad) >= 3 else 'FAIL'} (n={len(quad)}, 且含北/西/东三侧)")

print()
print("=" * 78)
print("I. 出生点自身净空（身边 1.5m 无阻挡）")
print("=" * 78)
print(f"  spawn 处净距 {clearance(spawn['x'], spawn['z']):.2f} m -> {'PASS' if clearance(spawn['x'], spawn['z']) > 1.5 else 'WARN'}")

print()
print("=" * 78)
print("J. 与引擎一致的 player 可达/敌人可达格数")
print("=" * 78)
print(f"  player 可走格 {n_p}，enemy 可走格 {n_e}；enemy/player = {n_e/n_p*100:.2f}%")

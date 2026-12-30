#!/usr/bin/env bash
# tools/newmap.sh — 生成一张全新地图的骨架 + 自动登记到选图屏目录。
#
#   ./tools/newmap.sh <id> "名字" 36x30
#   ./tools/newmap.sh <id> "名字" 36x30 "一句选图屏文案"
#   ./tools/newmap.sh <id> "名字" 36x30 "文案" --sub "中文短名" --sub-en "English short name" --blurb-en "English blurb"
#   ./tools/newmap.sh <id> "名字" 36x30 --no-check     只写文件，不跑体检
#
# 产出：
#   maps/<id>.js    地图模块骨架（空场地：平整地面 + 四边刷怪区 + 出生点，无遮挡）
#   maps/catalog.js 追加一行 {id/name/size/sub/subEn/blurb/blurbEn}，否则选图屏看不到这张图；
#                   sub / subEn 是游戏内标题条、暂停与胜负面板用的短名（新图上架自动同步），
#                   不传就退回名字本身，建议中文界面用 --sub 写中文短名。
#
# 骨架里 build 是 null ⇒ index.html 会退化成程序化空地（沥青地面 + 车道线 + 波纹钢围栏），
# 碰撞永远只认 play.obstacles，所以先跑通、再手写 obstacles。
#
# 默认随后跑一遍 ./tools/mapcheck.sh --strict（抽数据 + 体检）。
set -euo pipefail

die() { printf 'newmap: %s\n' "$*" >&2; exit 1; }
say() { printf '== %s\n' "$*"; }

[ $# -ge 3 ] || { sed -n '2,19p' "${BASH_SOURCE[0]}"; exit 1; }

ID="$1"; NAME="$2"; SIZE="$3"; shift 3
BLURB=""
BLURB_EN=""
SUB=""
SUB_EN=""
CHECK=1
while [ $# -gt 0 ]; do
  case "$1" in
    --no-check) CHECK=0; shift ;;
    --sub) [ $# -ge 2 ] || die "--sub 需要参数（中文短名）"; SUB="$2"; shift 2 ;;
    --sub-en) [ $# -ge 2 ] || die "--sub-en 需要参数（英文短名）"; SUB_EN="$2"; shift 2 ;;
    --blurb-en) [ $# -ge 2 ] || die "--blurb-en 需要参数（英文文案）"; BLURB_EN="$2"; shift 2 ;;
    -*) die "未知参数 $1" ;;
    *)
      [ -z "$BLURB" ] || die "多余参数 $1（文案只能给一条）"
      BLURB="$1"; shift ;;
  esac
done
SUB="${SUB:-$NAME}"
SUB_EN="${SUB_EN:-$NAME}"

[[ "$ID" =~ ^[a-z0-9][a-z0-9-]*$ ]] || die "id 只能是小写字母/数字/连字符：$ID"
[ "$ID" != "catalog" ] || die "catalog 是保留名"

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
OUT="maps/$ID.js"
[ -e "$OUT" ] && die "$OUT 已存在，换个 id（或先删掉它）"

# node 不在这里找：体检子脚本 tools/mapcheck.sh 自己探测（command -v node）。
export PATH="$PATH:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
PY="$(command -v python3)"

"$PY" - "$ID" "$NAME" "$SIZE" "$BLURB" "$BLURB_EN" "$SUB" "$SUB_EN" "$OUT" <<'PYEOF'
import json, os, re, sys

mid, name, size, blurb, blurb_en, sub, sub_en, out = sys.argv[1:9]
if not re.search(r"[\u4e00-\u9fff]", sub):
    print(f"  ! --sub 没给中文短名（当前 {sub!r}），中文界面标题条会显示英文名")
m = re.match(r"^\s*([0-9.]+)\s*[x×X]\s*([0-9.]+)\s*$", size)
if not m:
    sys.exit("newmap: 尺寸写成 36x30 这种（宽x深，米）")
W, D = float(m.group(1)), float(m.group(2))
if W < 16 or D < 16:
    sys.exit(f"newmap: 场地太小（{W}x{D}），至少 16x16，否则刷怪区和玩家出生点挤在一起")

hx, hz = W / 2.0, D / 2.0
r2 = lambda v: round(v, 2)
spawn_z = r2(-hz + 3.0)          # 出生点贴南边（-z），留 3 米余量
inset = 0.2                      # 刷怪区离 enemyBounds 边缘留一点，避免 ZONE_OUT

play = {
    "playerBounds": {"minX": r2(-hx), "maxX": r2(hx), "minZ": r2(-hz), "maxZ": r2(hz)},
    "enemyBounds": {"minX": r2(-hx), "maxX": r2(hx), "minZ": r2(-hz), "maxZ": r2(hz)},
    "playerSpawn": {"x": 0, "y": 0, "z": spawn_z},
    "floor": {"bands": [{"to": 1000000000.0, "y": 0}]},
    "obstacles": [],
    "spawnZones": [
        {"name": "north", "weight": 2,
         "rect": {"minX": -1.6, "maxX": 1.6, "minZ": r2(hz - inset - 1.6), "maxZ": r2(hz - inset)}},
        {"name": "west", "weight": 1,
         "rect": {"minX": r2(-hx + inset), "maxX": r2(-hx + inset + 1.6), "minZ": -1.6, "maxZ": 1.6}},
        {"name": "east", "weight": 1,
         "rect": {"minX": r2(hx - inset - 1.6), "maxX": r2(hx - inset), "minZ": -1.6, "maxZ": 1.6}},
    ],
}

data = {
    "version": 1,
    "id": mid,
    "name": name,
    "env": {
        "background": "#0a0e14",
        "fog": {"color": "#0b1016", "density": 0.018},
        "ambient": {"color": "#2a3138", "intensity": 0.6},
        "hemi": {"sky": "#6b7b86", "ground": "#161a1c", "intensity": 0.45},
    },
    "play": play,
}

head = (
    f"/* maps/{mid}.js — {name}：只有地图数据（骨架由 tools/newmap.sh 生成）。\n"
    "   build: null ⇒ index.html 退化成程序化空地（沥青地面 + 车道线 + 波纹钢围栏）；\n"
    "   碰撞永远只认 play.obstacles，所以先跑通再手写 obstacles。\n"
    "   早期编辑器（mapviz / mapcraft）已下线，源码只在 git 历史里。 */\n"
)
body = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
js = (
    head
    + "(function () {\n"
    + '  "use strict";\n'
    + "  var M = (window.__MAP_MODULES__ = window.__MAP_MODULES__ || {});\n"
    + f'  M["{mid}"] = {{\n'
    + f'    id: "{mid}",\n'
    + "    version: 1,\n"
    + f"    data: {body},\n"
    + "    build: null\n"
    + "  };\n"
    + "})();\n"
)
with open(out, "w", encoding="utf-8") as f:
    f.write(js)

# 登记到选图屏（maps/catalog.js 是纯数组字面量，按文本插一行，别整份重排）
cat = "maps/catalog.js"
src = open(cat, encoding="utf-8").read()
row = {"id": mid, "name": name,
       "size": f"{W:g} × {D:g} m",
       "sub": sub, "subEn": sub_en,
       "blurb": blurb or "新场地：空白水泥地，先跑通再拖障碍。",
       "blurbEn": blurb_en or "New site: bare concrete — get it running, then add cover."}
line = "  " + json.dumps(row, ensure_ascii=False) + "\n"
end = src.rindex("];")
prev = src[:end].rstrip()
if prev.endswith("}"):
    src = prev + ",\n" + line + src[end:]
else:
    src = prev + "\n" + line + src[end:]
with open(cat, "w", encoding="utf-8") as f:
    f.write(src)

print(f"  已写 {out}（{os.path.getsize(out)} B，{W:g}×{D:g} m，3 个刷怪区，0 障碍）")
print(f"  已登记 {cat}（sub={sub} / subEn={sub_en}）")
PYEOF

if [ "$CHECK" = "1" ]; then
  say "体检"
  ./tools/mapcheck.sh --strict
fi

say "下一步"
printf '  1. 手写或改 play.obstacles（碰撞只认这里），改完 ./tools/mapcheck.sh --strict\n'
printf '  2. ./ship.sh -m "feat(map): %s" -t map-%s 发车\n' "$ID" "$ID"

#!/usr/bin/env bash
# deliver.sh — 打包 + 上传 + 打印可直下的完整链接（交付三件套，一处不漏）
#
#   <skill>/scripts/deliver.sh <repo_root> <map_id> [base_ref]
#
# 产物：
#   /tmp/opencode/<map_id>-map.zip   含 maps/<id>.js、maps/catalog.js、shots/<id>.jpg、catalog.patch
#   平台文件记录（id/url）+ 解析 302 后的直链（stdout 最后一行是链接）
#
# 约定：不做任何 Git 写操作；只读工作区文件。
# 交付纪律：禁止只贴 /api/f/...?ak= 形态的地址（不跟随 302 会拿到 0 字节），必须给 S3 直链。
set -euo pipefail

REPO="${1:?usage: deliver.sh <repo_root> <map_id> [base_ref]}"
ID="${2:?missing map id}"
BASE="${3:-}"

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
UPLOADER="$SKILL_DIR/../file-upload/scripts/upload.py"
[ -f "$UPLOADER" ] || { echo "deliver: 找不到 $UPLOADER" >&2; exit 1; }

cd "$REPO"
for f in "maps/$ID.js" "maps/catalog.js" "shots/$ID.jpg"; do
  [ -s "$f" ] || { echo "deliver: 缺少或为空 $f" >&2; exit 1; }
done

# ---- props/ 存在时：Sculta 版本与许可硬拦（SKILL.md §5.6.2 / §8.5）----
# 有 props/*.glb 就说明这张图用了 Sculta 生成资产，交付前必须证明用的是 MIT 的 0.6.0。
if [ -d props ] && [ -n "$(find props -maxdepth 1 -name '*.glb' -print -quit 2>/dev/null)" ]; then
  GATE="$SKILL_DIR/scripts/check_sculta_license.sh"
  [ -x "$GATE" ] || { echo "deliver: 缺少许可门禁 $GATE（技能脚本不完整）" >&2; exit 1; }
  SCULTA_PKG="${SCULTA_PKG:-node_modules/sculta-3d}"
  bash "$GATE" "$SCULTA_PKG" || { echo "deliver: Sculta 许可/版本校验未通过，拒绝交付（详见上方 FATAL 原因）" >&2; exit 1; }
  echo "deliver: props/*.glb 不在本 zip 内，必须随 ship.sh 的 props/ 清单上线（否则线上 404 静默消失）" >&2
  find props -maxdepth 1 -type f | LC_ALL=C sort | sed 's/^/  props → /' >&2
fi

WORK="/tmp/opencode/$ID-deliver"
rm -rf "$WORK"; mkdir -p "$WORK/maps" "$WORK/shots"
cp "maps/$ID.js" "maps/catalog.js" "$WORK/maps/"
cp "shots/$ID.jpg" "$WORK/shots/"

# catalog 只允许 +1 行：把 diff 一并给出，便于审阅
if [ -z "$BASE" ]; then
  BASE="$(git merge-base HEAD origin/main 2>/dev/null || git rev-parse HEAD~1 2>/dev/null || echo HEAD)"
fi
git diff "$BASE" -- maps/catalog.js > "$WORK/catalog.patch" 2>/dev/null || true
[ -s "$WORK/catalog.patch" ] || echo "# catalog.js 无差异（相对 $BASE）" > "$WORK/catalog.patch"

ZIP="/tmp/opencode/$ID-map.zip"
rm -f "$ZIP"
( cd "$WORK" && zip -qr9 "$ZIP" maps shots catalog.patch )

SIZE=$(stat -c%s "$ZIP")
echo "== 打包完成 $ZIP ($SIZE B)" >&2
unzip -l "$ZIP" | sed -n '4,12p' >&2

OUT="$(python3 "$UPLOADER" "$ZIP")"
# upload.py 先打人类可读摘要、再打 JSON，所以从首个顶格 "{" 之后开始解析，解析失败再退回正则
URL="$(printf '%s\n' "$OUT" | python3 -c '
import sys, json, re
s = sys.stdin.read()
try:
    i = s.index("{\n")
    print(json.loads(s[i:])["data"]["url"])
except Exception:
    m = re.search(r"\"url\"\s*:\s*\"([^\"]+)\"", s)
    if not m:
        sys.exit("deliver: 上传成功但解析不到 url")
    print(m.group(1))
')"

# 302 跳到 S3；打印能直下的那一条（部分浏览器/下载器不跟随 302）
DIRECT="$(curl -sI -m 30 -o /dev/null -w '%{redirect_url}' "$URL" || true)"
[ -n "$DIRECT" ] || DIRECT="$URL"

echo "$URL" >&2
echo "$DIRECT"

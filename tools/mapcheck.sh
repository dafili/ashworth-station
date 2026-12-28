#!/usr/bin/env bash
# tools/mapcheck.sh — 一条命令跑完地图体检：抽数据 → 体检（CI 就跑这条）。
#
#   ./tools/mapcheck.sh             正常跑
#   ./tools/mapcheck.sh --strict    DEAD_ZONE 也算失败（CI 用这个）
#
# 产物（生成物，不进仓）：
#   tools/mapdata.json   地图原始数据（沙箱求值 maps/*.js 得到）
#   tools/mapaudit.json  体检结果（栅格掩码 + 问题清单）
set -euo pipefail
# node 走 PATH 探测，找不到再扫几个常规安装位置（CI 与各机器通用，不写死某个人的路径）。
export PATH="$PATH:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
NODE_BIN="$(command -v node || true)"
if [ -z "$NODE_BIN" ]; then
  for c in /usr/local/bin/node /usr/bin/node /opt/homebrew/bin/node; do
    if [ -x "$c" ]; then NODE_BIN="$c"; break; fi
  done
fi
[ -n "$NODE_BIN" ] || { echo "mapcheck: 找不到 node，先装 node 20+（CI 用 actions/setup-node）" >&2; exit 1; }
PY="$(command -v python3)"
STRICT=()
for a in "$@"; do [[ "$a" == "--strict" ]] && STRICT+=(--strict); done
cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo "== 1/2 抽取地图数据"
"$NODE_BIN" tools/extract_maps.js

echo
echo "== 2/2 体检"
"$PY" tools/map_audit.py --md /tmp/map-audit-last.md "${STRICT[@]}"
echo "   （Markdown 版：/tmp/map-audit-last.md）"

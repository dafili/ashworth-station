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
# 只在本机把 node 的私有目录塞前面，CI（ubuntu runner）上走系统 PATH。
if [[ -d /root/work/node/bin ]]; then export PATH="/root/work/node/bin:$PATH"; fi
export PATH="$PATH:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
PY="$(command -v python3)"
STRICT=()
for a in "$@"; do [[ "$a" == "--strict" ]] && STRICT+=(--strict); done
cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo "== 1/2 抽取地图数据"
node tools/extract_maps.js

echo
echo "== 2/2 体检"
"$PY" tools/map_audit.py --md /tmp/map-audit-last.md "${STRICT[@]}"
echo "   （Markdown 版：/tmp/map-audit-last.md）"

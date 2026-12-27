#!/usr/bin/env bash
# tools/mapcheck.sh — 一条命令跑完整体检链路：抽数据 → 体检 → 生成可视化页面。
#
#   ./tools/mapcheck.sh            正常跑
#   ./tools/mapcheck.sh --open     跑完顺便打印 mapviz.html 的绝对路径
#
# 产物：
#   tools/mapdata.json   地图原始数据（沙箱求值 maps/*.js 得到）
#   tools/mapaudit.json  体检结果（栅格掩码 + 问题清单）
#   tools/mapviz.html    自包含可视化页面（双击就能开，不用起服务）
set -euo pipefail
export PATH=/root/work/node/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin
cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo "== 1/3 抽取地图数据"
node tools/extract_maps.js

echo
echo "== 2/3 体检"
/usr/local/bin/python3 tools/map_audit.py --md /tmp/map-audit-last.md
echo "   （Markdown 版：/tmp/map-audit-last.md）"

echo
echo "== 3/3 生成可视化"
/usr/local/bin/python3 tools/build_mapviz.py

if [[ "${1:-}" == "--open" ]]; then
  echo
  echo "文件：$(pwd)/tools/mapviz.html"
fi

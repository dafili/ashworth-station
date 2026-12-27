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
# 只在本机把 node 的私有目录塞前面，CI（ubuntu runner）上走系统 PATH。
if [[ -d /root/work/node/bin ]]; then export PATH="/root/work/node/bin:$PATH"; fi
export PATH="$PATH:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
PY="$(command -v python3)"
STRICT=()
for a in "$@"; do [[ "$a" == "--strict" ]] && STRICT+=(--strict); done
cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo "== 1/3 抽取地图数据"
node tools/extract_maps.js

echo
echo "== 2/3 体检"
/usr/local/bin/python3 tools/map_audit.py --md /tmp/map-audit-last.md "${STRICT[@]}"
echo "   （Markdown 版：/tmp/map-audit-last.md）"

echo
echo "== 3/3 生成可视化"
/usr/local/bin/python3 tools/build_mapviz.py

if [[ "${1:-}" == "--open" ]]; then
  echo
  echo "文件：$(pwd)/tools/mapviz.html"
fi

# 试玩（index.html?draft=1）必须走 http：file:// 下每个页面是独立源，
# localStorage 里的草稿传不过去。
if [[ "${1:-}" == "--serve" ]]; then
  PORT="${2:-8802}"
  echo
  echo "== 起本地服务（仓库根目录）"
  echo "   编辑器：http://127.0.0.1:${PORT}/tools/mapviz.html?edit=1"
  echo "   试玩：点编辑器里的「试玩」按钮，会开 http://127.0.0.1:${PORT}/index.html?draft=1"
  echo "   Ctrl+C 结束"
  cd "$(dirname "${BASH_SOURCE[0]}")/.."
  exec /usr/local/bin/python3 -m http.server "$PORT" --bind 127.0.0.1
fi

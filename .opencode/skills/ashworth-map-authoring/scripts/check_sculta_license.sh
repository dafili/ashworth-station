#!/usr/bin/env bash
# check_sculta_license.sh — Sculta 版本与许可硬拦（非 MIT / 版本不符 → die）
#
#   <skill>/scripts/check_sculta_license.sh <path-to>/node_modules/sculta-3d
#
# 判据（三项全过才放行）：
#   1. package.json  name    == sculta-3d
#   2. package.json  version == 0.6.0      （0.4.6–0.5.1 是 GPL-3.0-or-later，禁止使用）
#   3. package.json  license == MIT  且  包内 LICENSE 正文含 "MIT License"、不含 GPL 字样
#
# 退出码：0 通过；1 拦截（stderr 打印是哪一项、当前值是什么，便于直接定位）
set -uo pipefail

die() { printf 'FATAL[sculta-license]: %s\n' "$*" >&2; exit 1; }

PKG_DIR="${1:-node_modules/sculta-3d}"
EXPECT_NAME="sculta-3d"
EXPECT_VER="0.6.0"
EXPECT_LIC="MIT"

[ -e "$PKG_DIR" ] || die "找不到 Sculta 包目录：$PKG_DIR（先 npm i --no-save sculta-3d@0.6.0）"
[ -d "$PKG_DIR" ] || die "$PKG_DIR 不是目录"

PJ="$PKG_DIR/package.json"
[ -f "$PJ" ] || die "缺少 $PJ，无法核对版本/许可"

if command -v python3 >/dev/null 2>&1; then
  FACTS="$(python3 - "$PJ" <<'PY'
import json, sys
try:
    d = json.load(open(sys.argv[1], encoding='utf-8'))
except Exception as e:
    print("PARSE_ERROR\t%s" % e); sys.exit(0)
lic = d.get("license")
if isinstance(lic, dict):
    lic = lic.get("type")
if not lic and isinstance(d.get("licenses"), list):
    lic = ",".join(str(x.get("type", x)) for x in d["licenses"])
print("\t".join([str(d.get("name", "")), str(d.get("version", "")), str(lic or "")]))
PY
)"
else
  command -v node >/dev/null 2>&1 || die "既没有 python3 也没有 node，无法解析 package.json"
  FACTS="$(node -e 'const p=require(process.argv[1]);let l=p.license;if(l&&typeof l==="object")l=l.type;if(!l&&Array.isArray(p.licenses))l=p.licenses.map(x=>x.type||x).join(",");console.log([p.name||"",p.version||"",l||""].join("\t"))' "$PWD/$PJ" 2>/dev/null)"
fi

NAME="$(printf '%s' "$FACTS" | cut -f1)"
VERSION="$(printf '%s' "$FACTS" | cut -f2)"
LICENSE="$(printf '%s' "$FACTS" | cut -f3)"

[ "$NAME" = "PARSE_ERROR" ] && die "package.json 解析失败（$PJ）"

echo "[sculta-license] package.json: name=$NAME version=$VERSION license=$LICENSE" >&2

[ "$NAME" = "$EXPECT_NAME" ] || die "包名不符：期望 $EXPECT_NAME，实际 ${NAME:-<空>}（路径指错或装错包）"

case "$VERSION" in
  "$EXPECT_VER") : ;;
  0.4.6|0.4.7|0.4.8|0.5.0|0.5.1)
    die "版本 $VERSION 是 GPL-3.0-or-later，禁止使用（会污染分发）；请降到/升到 sculta-3d@0.6.0（MIT）。当前许可字段：${LICENSE:-<空>}" ;;
  *)
    die "版本不符：期望 $EXPECT_VER（MIT），实际 ${VERSION:-<空>}；换版本前先按 SKILL.md §8.5 三处重新核对许可" ;;
esac

case "$(printf '%s' "$LICENSE" | tr 'A-Z' 'a-z')" in
  mit) : ;;
  "") die "package.json 没有 license 字段，无法确认 MIT；请人工核对 $PKG_DIR/LICENSE 后再交付" ;;
  *) die "许可字段不是 MIT：实际 ${LICENSE}；禁止用该版本生成资产（GPL/其他传染性许可会污染分发）" ;;
esac

LIC_FILE=""
for cand in LICENSE LICENSE.md LICENSE.txt license LICENCE; do
  if [ -f "$PKG_DIR/$cand" ]; then LIC_FILE="$PKG_DIR/$cand"; break; fi
done
[ -n "$LIC_FILE" ] || die "包内找不到 LICENSE / LICENSE.md / LICENSE.txt，无法交叉核对正文；MIT 必须看到正文才放行"

HEAD1="$(head -3 "$LIC_FILE" | tr -d '\r')"
if printf '%s' "$HEAD1" | grep -qi "MIT License"; then
  :
else
  die "包内 LICENSE 首行不是 MIT 正文：$(printf '%s' "$HEAD1" | head -1)；实际文件 $LIC_FILE"
fi

if grep -qiE "GNU GENERAL PUBLIC LICENSE|GPL-3|GPLv3" "$LIC_FILE"; then
  die "包内 LICENSE 含 GPL 字样（$LIC_FILE），与 package.json 的 MIT 冲突；停用该版本并向维护者核实"
fi

COPYRIGHT="$(grep -m1 -i "copyright" "$LIC_FILE" | sed 's/^[[:space:]]*//' || true)"

cat >&2 <<EOF
[sculta-license] OK
  version : $VERSION
  license : $LICENSE ($LIC_FILE)
  notice  : ${COPYRIGHT:-<LICENSE 内无 Copyright 行>}
  CREDITS : <kind>.glb — Sculta $VERSION（MIT, ${COPYRIGHT:-wrong-nebula and Sculta contributors}） — 生成命令 <cmd> — 用于 maps/<id>.js 的 <kind>
EOF

exit 0

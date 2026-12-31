#!/usr/bin/env bash
# ship.sh — 一条命令走完「新分支 → 改 build stamp → commit → push → PR → 合并 → scp 上线 → 逐字节验收」
#
#   ./ship.sh -m "fix(launch): 说明" -t launch-card-hover
#
#   -m  提交说明（必填，同时当 PR 标题）
#   -t  主题（必填），决定分支名 agent/nime-<topic>
#   --no-deploy  只走 git（合并完就停，不碰服务器）
#   --dry-run    只打印将要做什么，不改文件、不推、不发
#
#   环境变量（部署相关，一个都不写死；不设 = 只走 git，不碰服务器）：
#             SHIP_REMOTE          ssh 目标（~/.ssh/config 别名或 user@host），部署必填
#             SHIP_REMOTE_DIR      线上站点根目录，部署必填
#             SHIP_ARCHIVE         线上现文件备份根，留空 = 不备份
#             SHIP_ARCHIVE_KEEP    只留最近 N 个日期目录，默认 3；0 = 完全不备份
#             SHIP_PRUNE_TOOL      远端日内快照轮换脚本的绝对路径，留空 = 不轮换
#
#   上传清单 = FILES(3 页) + ASSETS(manifest/图标/分享图) + maps/*.js + shots/* +
#              vendor/mqtt.js + zombies/** + characters/** + weapons/**；
#              多一个少一个都会在「清单外线上文件」里点名。
#
# 约定来自 AGENTS.md：不直推 main、每次改都 bump `build YYYYMMDD-xxxxxxxx`、
# main == https://siege.dafili.cn/ 的线上内容。
set -euo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REMOTE="${SHIP_REMOTE:-}"
REMOTE_DIR="${SHIP_REMOTE_DIR:-}"
# 备份根、远端轮换脚本路径都只从环境变量来：仓库是公开的，不写死任何真实主机/路径。
ARCHIVE_BASE="${SHIP_ARCHIVE:-}"
ARCHIVE_KEEP="${SHIP_ARCHIVE_KEEP:-3}"   # 只保留最近 N 个日期目录，0 = 不做备份
PRUNE_TOOL="${SHIP_PRUNE_TOOL:-}"
SITE="https://siege.dafili.cn"
FILES=(index.html 2d.html)
# 页面之外的零散站点资源（2d.html 引用的 manifest/图标 + 分享图）：之前不在上传清单里
# ⇒ 改了也发不上去，线上会静默留旧版。
ASSETS=(manifest.webmanifest icon-192.png icon-512.png apple-touch-icon.png og-image.jpg sw-2d.js)
# 线上自己产生的顶层文件（不由 ship 管，只在「清单外文件」检查里免报）：
#   live.json   线上手改，仓库里那份只是初值
SERVER_ONLY=(live.json)
MAPS_DIR=maps
SHOTS_DIR=shots
EXTRA_DIRS=(vendor)
SSH_OPTS=(-o ConnectTimeout=5 -o BatchMode=yes)

MSG=""
TOPIC=""
DEPLOY=1
DRY=0

die() { printf 'ship: %s\n' "$*" >&2; exit 1; }
say() { printf '== %s\n' "$*"; }

while [ $# -gt 0 ]; do
  case "$1" in
    -m|--message) MSG="${2:-}"; shift 2 || die "-m 缺值" ;;
    -t|--topic)   TOPIC="${2:-}"; shift 2 || die "-t 缺值" ;;
    --no-deploy)  DEPLOY=0; shift ;;
    --dry-run)    DRY=1; shift ;;
    -h|--help)    sed -n '2,14p' "${BASH_SOURCE[0]}"; exit 0 ;;
    *) die "未知参数 $1（-h 看用法）" ;;
  esac
done

[ -n "$MSG" ]   || die '缺 -m "提交说明"'
[ -n "$TOPIC" ] || die '缺 -t 主题，例如 -t launch-card-hover'
SLUG="$(printf '%s' "$TOPIC" | tr 'A-Z' 'a-z' | tr -cs 'a-z0-9.-' '-' | sed 's/^-*//; s/-*$//')"
[ -n "$SLUG" ] || die "主题 $TOPIC 里没有可用作分支名的字符"

# 部署参数全部来自环境变量（仓库公开，不写死主机/路径）：开工前先查，别等合并完才死。
if [ "$DEPLOY" = "1" ] && [ "$DRY" = "0" ]; then
  [ -n "$REMOTE" ]     || die "部署需要 SHIP_REMOTE（ssh 目标，例如 ~/.ssh/config 里的别名）"
  [ -n "$REMOTE_DIR" ] || die "部署需要 SHIP_REMOTE_DIR（线上站点根目录）"
fi

cd "$REPO_DIR"
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || die "不是 git 仓库: $REPO_DIR"

# 必须先同步 main 再生成上线清单：同一版里新增的文件（maps/<新图>.js、shots/<新图>.jpg）
# 若清单在 merge 之前就定死，新文件会被静默漏传、线上 404（2026-12-28 ashworth-park 实测）。
BRANCH_CUR="$(git rev-parse --abbrev-ref HEAD)"
[ "$BRANCH_CUR" = "main" ] || die "当前在 $BRANCH_CUR，先 git checkout main"

say "同步 main"
git fetch --prune origin main >/dev/null
git merge --ff-only origin/main >/dev/null || die "本地 main 与 origin/main 分叉，先手工处理"

# 上线清单 = 三个页面 + maps/*.js 全目录 + shots/ 缩略图 + vendor 下新增件（index.html 与 maps/ 一起才是完整站点）
UPLOAD_FILES=("${FILES[@]}")
MAP_NAMES=()
if [ -d "$MAPS_DIR" ]; then
  while IFS= read -r f; do
    UPLOAD_FILES+=("$f")
    MAP_NAMES+=("${f#$MAPS_DIR/}")
  done < <(LC_ALL=C ls "$MAPS_DIR"/*.js 2>/dev/null | sort)
fi
[ "${#MAP_NAMES[@]}" -gt 0 ] || die "本地缺 $MAPS_DIR/*.js"
# 丧尸样式：zombies/ 下所有文件（catalog.js / <id>.js / 外包包目录 <id>/*）
ZOMBIE_FILES=()
if [ -d zombies ]; then
  while IFS= read -r f; do
    ZOMBIE_FILES+=("$f")
    UPLOAD_FILES+=("$f")
  done < <(find zombies -type f | LC_ALL=C sort)
fi
# 硬表面道具：props/ 下所有文件（<kind>.glb，Sculta 产出；含 CREDITS.md / LICENSE.sculta / *.sculta 源）
# 漏传时道具加载 404，地图上的柜子/机架会静默消失，因此必须随清单上传并参与 sha256 回读。
PROP_FILES=()
if [ -d props ]; then
  while IFS= read -r f; do
    PROP_FILES+=("$f")
    UPLOAD_FILES+=("$f")
  done < <(find props -type f | LC_ALL=C sort)
fi
# 人物样式：characters/ 下所有文件（characters/<id>/model.glb / LICENSE / CREDITS.md / character.json / thumb.png）
# 漏传时 preloadCharacterModels 404，线上远端 avatar 会静默退回 survivor，因此必须随清单上传并参与 sha256 回读。
CHARACTER_FILES=()
if [ -d characters ]; then
  while IFS= read -r f; do
    CHARACTER_FILES+=("$f")
    UPLOAD_FILES+=("$f")
  done < <(find characters -type f | LC_ALL=C sort)
fi
# 枪模：weapons/ 下所有文件（<k>.glb，第一人称枪模；缺了退回程序化方块枪，不空场）
WEAPON_FILES=()
if [ -d weapons ]; then
  while IFS= read -r f; do
    WEAPON_FILES+=("$f")
    UPLOAD_FILES+=("$f")
  done < <(find weapons -type f | LC_ALL=C sort)
fi
# 地图缩略图：shots/ 下所有文件（index.html 的 thumb() 指向 shots/<id>.jpg，缺了卡面会没图）
SHOTS_FILES=()
if [ -d "$SHOTS_DIR" ]; then
  while IFS= read -r f; do
    SHOTS_FILES+=("$f")
    UPLOAD_FILES+=("$f")
  done < <(find "$SHOTS_DIR" -type f | LC_ALL=C sort)
fi
# vendor 只传列在清单里的文件（three/zombie/survivor 等已在线上，不重复推）
VENDOR_FILES=(vendor/mqtt.js)
for f in "${VENDOR_FILES[@]}"; do
  [ -f "$f" ] || die "本地缺 $f"
  UPLOAD_FILES+=("$f")
done
# 地图工具已停做（2026-12-28 老板拍板：mapviz / mapcraft 都不弄了，启动台广场同批下线）。
# 文件还留在仓里当历史，但不再上传 —— 行写空数组，下面两段循环自然跳过。
TOOLS_FILES=()
for f in "${TOOLS_FILES[@]}"; do
  [ -f "$f" ] || die "本地缺 $f"
  UPLOAD_FILES+=("$f")
done
# 站点零散资源：有就传，缺了不拦（可能是被有意删掉的）
ASSET_FILES=()
for f in "${ASSETS[@]}"; do
  if [ -f "$f" ]; then
    ASSET_FILES+=("$f")
    UPLOAD_FILES+=("$f")
  else
    printf '   注意：本地缺 %s，本次不传\n' "$f" >&2
  fi
done
BASE_STAMP="$(git show HEAD:index.html | grep -o "const DEMO_VER='[^']*'" | head -1 | sed "s/const DEMO_VER='//; s/'$//")"
[ -n "$BASE_STAMP" ] || die "HEAD 的 index.html 里找不到 DEMO_VER"

HEX="$(od -An -tx1 -N4 /dev/urandom | tr -d ' \n')"
NEW_STAMP="build $(TZ=Asia/Shanghai date +%Y%m%d)-$HEX"
STAMP_COUNT="$(grep -c "const DEMO_VER='build " index.html || true)"
[ "$STAMP_COUNT" = "1" ] || die "index.html 里 DEMO_VER 出现 $STAMP_COUNT 次，只应 1 次"

CHANGED="$(git status --porcelain | wc -l | tr -d ' ')"
say "改动文件: ${CHANGED} 个 | build: $BASE_STAMP → $NEW_STAMP"

if [ "$DRY" = "1" ]; then
  printf '   [dry-run] 分支 agent/nime-%s\n' "$SLUG"
  printf '   [dry-run] 会改 index.html 的 DEMO_VER，然后 add/commit/push/PR/合并\n'
  [ "$DEPLOY" = "1" ] && printf '   [dry-run] 合并后 scp %s → %s:%s 并回读 sha256 + 公网逐字节\n' \
    "${UPLOAD_FILES[*]}" "${REMOTE:-<SHIP_REMOTE 未设>}" "${REMOTE_DIR:-<SHIP_REMOTE_DIR 未设>}"
  exit 0
fi

BRANCH="agent/nime-$SLUG"
git checkout -q -b "$BRANCH"

say "改 build stamp"
sed -i "s/const DEMO_VER='[^']*'/const DEMO_VER='$NEW_STAMP'/" index.html
grep -q "const DEMO_VER='$NEW_STAMP'" index.html || die "stamp 没写进去"
# 首屏预渲染的静态戳（JS 接管前那一帧）也要跟着走，否则刷新会先闪一眼旧版本号
sed -i "s|id=\"verStamp\">build [0-9a-z-]*|id=\"verStamp\">$NEW_STAMP|" index.html
grep -q "id=\"verStamp\">$NEW_STAMP" index.html || die "预渲染静态戳没写进去"

say "提交"
git add -A
git commit -q -m "$MSG" -m "build: $BASE_STAMP → $NEW_STAMP"
COMMIT="$(git rev-parse --short HEAD)"

say "推分支 $BRANCH ($COMMIT)"
git -c http.version=HTTP/1.1 push -q -u origin "$BRANCH"

say "开 PR"
PR_URL="$(gh pr create --base main --head "$BRANCH" --title "$MSG" \
  --body "Base build: \`$BASE_STAMP\`
New build: \`$NEW_STAMP\`

Deployed with \`ship.sh\`; the merge commit is what \`$SITE\` serves after deploy.

Verification: \`ship.sh\` re-reads the remote \`sha256\` and byte-compares the public
\`index.html\` / \`2d.html\` / \`maps/*.js\` against the merged working tree." 2>&1 | tail -1)"
printf '   %s\n' "$PR_URL"

say "合并 PR"
gh pr merge "$BRANCH" --merge --admin --delete-branch >/dev/null || die "合并失败，分支和 PR 都留着，先看 $PR_URL"

git checkout -q main
git pull -q --ff-only origin main
MERGED_STAMP="$(grep -o "const DEMO_VER='[^']*'" index.html | head -1)"
say "main 已更新 ${MERGED_STAMP}"

if [ "$DEPLOY" = "0" ]; then
  say "跳过上线（--no-deploy）"
  exit 0
fi

STAMP_TS="$(TZ=Asia/Shanghai date +%Y%m%d-%H%M%S)"
ARCHIVE_DIR="$ARCHIVE_BASE/$(TZ=Asia/Shanghai date +%Y%m%d)"

if [ "$ARCHIVE_KEEP" = "0" ] || [ -z "$ARCHIVE_BASE" ]; then
  say "跳过备份（SHIP_ARCHIVE 未设或 SHIP_ARCHIVE_KEEP=0）"
else
  say "备份线上现文件 → $ARCHIVE_DIR（保留最近 $ARCHIVE_KEEP 份）"
  ssh "${SSH_OPTS[@]}" "$REMOTE" "mkdir -p '$ARCHIVE_DIR' && cd '$REMOTE_DIR' && n=0; for f in ${UPLOAD_FILES[*]}; do if [ -f \"\$f\" ]; then mkdir -p '$ARCHIVE_DIR'/\"\$(dirname \"\$f\")\"; cp -p \"\$f\" '$ARCHIVE_DIR/'\"\$f\".bak_ship-$STAMP_TS; n=\$((n+1)); fi; done; echo \"ARCHIVE \$n file(s)\""
  # 轮换：只留最近 ARCHIVE_KEEP 个日期目录，旧的直接删（线上只留现役）
  KEEP_PLUS="$((ARCHIVE_KEEP + 1))"
  ssh "${SSH_OPTS[@]}" "$REMOTE" "cd '$ARCHIVE_BASE' 2>/dev/null || exit 0; ls -1dt */ 2>/dev/null | tail -n +$KEEP_PLUS | xargs -r rm -rf; echo \"ARCHIVE 现存 \$(ls -1d */ 2>/dev/null | wc -l) 份\""
  # 日内轮换：一天发多次版就攒多批全量快照（12-27 一天 232 份 / 383 MB）⇒ 每个日期目录只留最后 3 批
  if [ -n "$PRUNE_TOOL" ]; then
    ssh "${SSH_OPTS[@]}" "$REMOTE" "/usr/bin/python3 '$PRUNE_TOOL' --base '$ARCHIVE_BASE' --keep 3 --apply"
  fi
fi

say "上传"
for f in "${UPLOAD_FILES[@]}"; do
  [ -f "$f" ] || die "本地缺 $f"
done
scp -q "${SSH_OPTS[@]}" "${FILES[@]}" "$REMOTE:$REMOTE_DIR/"
ssh "${SSH_OPTS[@]}" "$REMOTE" "mkdir -p '$REMOTE_DIR/$MAPS_DIR' '$REMOTE_DIR/vendor'"
for n in "${MAP_NAMES[@]}"; do
  scp -q "${SSH_OPTS[@]}" "$MAPS_DIR/$n" "$REMOTE:$REMOTE_DIR/$MAPS_DIR/$n"
done
if [ "${#ZOMBIE_FILES[@]}" -gt 0 ]; then
  ZHERE=""
  while IFS= read -r zd; do ZHERE="$ZHERE '$REMOTE_DIR/$zd'"; done < <(find zombies -type d | LC_ALL=C sort)
  ssh "${SSH_OPTS[@]}" "$REMOTE" "mkdir -p $ZHERE"
  for f in "${ZOMBIE_FILES[@]}"; do
    scp -q "${SSH_OPTS[@]}" "$f" "$REMOTE:$REMOTE_DIR/$f"
  done
fi
if [ "${#CHARACTER_FILES[@]}" -gt 0 ]; then
  CHHERE=""
  while IFS= read -r cd; do CHHERE="$CHHERE '$REMOTE_DIR/$cd'"; done < <(find characters -type d | LC_ALL=C sort)
  ssh "${SSH_OPTS[@]}" "$REMOTE" "mkdir -p $CHHERE"
  for f in "${CHARACTER_FILES[@]}"; do
    scp -q "${SSH_OPTS[@]}" "$f" "$REMOTE:$REMOTE_DIR/$f"
  done
fi
if [ "${#PROP_FILES[@]}" -gt 0 ]; then
  PHERE=""
  while IFS= read -r pd; do PHERE="$PHERE '$REMOTE_DIR/$pd'"; done < <(find props -type d | LC_ALL=C sort)
  ssh "${SSH_OPTS[@]}" "$REMOTE" "mkdir -p $PHERE"
  for f in "${PROP_FILES[@]}"; do
    scp -q "${SSH_OPTS[@]}" "$f" "$REMOTE:$REMOTE_DIR/$f"
  done
fi
if [ "${#WEAPON_FILES[@]}" -gt 0 ]; then
  ssh "${SSH_OPTS[@]}" "$REMOTE" "mkdir -p '$REMOTE_DIR/weapons'"
  for f in "${WEAPON_FILES[@]}"; do
    scp -q "${SSH_OPTS[@]}" "$f" "$REMOTE:$REMOTE_DIR/$f"
  done
fi
for f in "${VENDOR_FILES[@]}"; do
  scp -q "${SSH_OPTS[@]}" "$f" "$REMOTE:$REMOTE_DIR/$f"
done
if [ "${#TOOLS_FILES[@]}" -gt 0 ]; then
  ssh "${SSH_OPTS[@]}" "$REMOTE" "mkdir -p '$REMOTE_DIR/tools'"
  for f in "${TOOLS_FILES[@]}"; do
    scp -q "${SSH_OPTS[@]}" "$f" "$REMOTE:$REMOTE_DIR/$f"
  done
fi
if [ "${#SHOTS_FILES[@]}" -gt 0 ]; then
  ssh "${SSH_OPTS[@]}" "$REMOTE" "mkdir -p '$REMOTE_DIR/$SHOTS_DIR'"
  for f in "${SHOTS_FILES[@]}"; do
    scp -q "${SSH_OPTS[@]}" "$f" "$REMOTE:$REMOTE_DIR/$f"
  done
fi

say "远端 sha256 回读"
LOCAL_SUM="$(sha256sum "${UPLOAD_FILES[@]}" | awk '{print $1}' | tr '\n' ' ')"
REMOTE_SUM="$(ssh "${SSH_OPTS[@]}" "$REMOTE" "cd '$REMOTE_DIR' && sha256sum ${UPLOAD_FILES[*]}" | awk '{print $1}' | tr '\n' ' ')"
[ "$LOCAL_SUM" = "$REMOTE_SUM" ] || die "远端 sha256 与本地不符
本地: $LOCAL_SUM
远端: $REMOTE_SUM"
say "sha256 一致"

say "清单外线上文件（只提示，不拦）"
ssh "${SSH_OPTS[@]}" "$REMOTE" "cd '$REMOTE_DIR' && find . -maxdepth 1 -type f | sed 's|^\\./||' | sort" \
  | grep -vxF -f <(printf '%s\n' "${UPLOAD_FILES[@]}" "${SERVER_ONLY[@]}") \
  | while IFS= read -r extra; do printf '   + %s（线上有、清单里没有 → ship 不会更新它）\n' "$extra"; done || true

say "公网逐字节（连打 3 次，取最后一次）"
/usr/bin/python3 - "$SITE" "${ASSET_FILES[@]}" <<'PY'
import sys, os, hashlib, urllib.request
site = sys.argv[1].rstrip("/")
assets = sys.argv[2:]
files = [("index.html", site + "/"),
         ("2d.html", site + "/2d.html")]
if os.path.exists("sw-2d.js"):
    files.append(("sw-2d.js", site + "/sw-2d.js"))
for a in assets:
    if os.path.exists(a):
        files.append((a, site + "/" + a))
if os.path.isdir("maps"):
    for name in sorted(os.listdir("maps")):
        if name.endswith(".js"):
            files.append(("maps/" + name, site + "/maps/" + name))
if os.path.isdir("zombies"):
    for root, _, names in os.walk("zombies"):
        for name in sorted(names):
            rel = os.path.join(root, name).replace(os.sep, "/")
            files.append((rel, site + "/" + rel))
for name in ("vendor/mqtt.js",):
    if os.path.exists(name):
        files.append((name, site + "/" + name))
if os.path.isdir("shots"):
    for name in sorted(os.listdir("shots")):
        if os.path.isfile(os.path.join("shots", name)):
            files.append(("shots/" + name, site + "/shots/" + name))
ua = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"}
bad = []
for name, url in files:
    local = open(name, "rb").read()
    got = None
    for _ in range(3):
        with urllib.request.urlopen(urllib.request.Request(url, headers=ua), timeout=30) as r:
            got = r.read()
        if got == local:
            break
    ok = got == local
    print("   %-26s 公网 %7d B sha256 %s | 与本地一致: %s" % (
        name, len(got or b""), hashlib.sha256(got or b"").hexdigest()[:16], ok))
    if not ok:
        bad.append(name)
if bad:
    sys.exit("ship: 公网内容与本地不符: %s" % ", ".join(bad))
PY

say "完成"
printf '   PR      %s\n   提交    %s\n   构建    %s\n   线上    %s/\n' "$PR_URL" "$COMMIT" "$NEW_STAMP" "$SITE"

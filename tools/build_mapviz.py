#!/usr/bin/env python3
"""tools/build_mapviz.py — 把 tools/mapaudit.json 注入模板，生成自包含的 tools/mapviz.html。

生成物双击（file://）就能看，不需要起 http 服务。改了地图就重跑：
  node tools/extract_maps.js && /usr/local/bin/python3 tools/map_audit.py && /usr/local/bin/python3 tools/build_mapviz.py

自检模式（防「手改生成物、模板没跟着改」的老坑）：
  /usr/local/bin/python3 tools/build_mapviz.py --check HEAD
  用该 ref 里的 mapviz.tpl.html + mapaudit.json 重新生成一遍，跟该 ref 里的
  mapviz.html 逐字节比。不一致 = 有人绕过模板直接改生成物（PR #110 就是这么把
  编辑器「上架码」按钮删成半截的：生成物删了、模板留着，下次 mapcheck 重跑生成
  物又把按钮长回来）。退出码 3 = 漂移。
"""
import difflib
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
TPL = os.path.join(HERE, "mapviz.tpl.html")
DATA = os.path.join(HERE, "mapaudit.json")
OUT = os.path.join(HERE, "mapviz.html")
REL = {"tpl": "tools/mapviz.tpl.html", "data": "tools/mapaudit.json", "out": "tools/mapviz.html"}


def render(tpl, payload):
    blob = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return tpl.replace("__DATA__", blob)


def git_show(ref, rel):
    r = subprocess.run(["git", "show", f"{ref}:{rel}"], cwd=REPO,
                       capture_output=True)
    if r.returncode != 0:
        sys.exit(f"build_mapviz: 取不到 {ref}:{rel} — {r.stderr.decode('utf-8', 'replace').strip()}")
    return r.stdout.decode("utf-8")


def check(ref):
    tpl = git_show(ref, REL["tpl"])
    payload = json.loads(git_show(ref, REL["data"]))
    got = git_show(ref, REL["out"])
    want = render(tpl, payload)
    if got == want:
        print(f"artifact sync OK（{ref}: mapviz.html == 模板+mapaudit 重新生成）")
        return 0
    print(f"ARTIFACT DRIFT：{ref} 里的 tools/mapviz.html 跟「模板 + mapaudit.json 重新生成」"
          f"的结果不一致 —— 有人直接改了生成物、没改 tools/mapviz.tpl.html。", file=sys.stderr)
    diff = list(difflib.unified_diff(got.splitlines(), want.splitlines(),
                                     fromfile=f"{ref}:mapviz.html", tofile="重新生成", lineterm="", n=0))
    for line in diff[:24]:
        print("   " + line, file=sys.stderr)
    print("   修法：改模板 + 重跑 build_mapviz.py，把 tpl 和生成物一起提交。", file=sys.stderr)
    return 3


def build():
    with open(DATA, encoding="utf-8") as f:
        payload = json.load(f)
    with open(TPL, encoding="utf-8") as f:
        tpl = f.read()
    html = render(tpl, payload)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(html)
    errs = sum(1 for m in payload["maps"] for i in m["issues"] if i["level"] == "err")
    warns = sum(1 for m in payload["maps"] for i in m["issues"] if i["level"] == "warn")
    print(f"mapviz.html {os.path.getsize(OUT)} B · {len(payload['maps'])} 张图 · err {errs} / warn {warns}")
    return 0


def main(argv):
    if len(argv) > 1 and argv[1] in ("--check", "-c"):
        return check(argv[2] if len(argv) > 2 else "HEAD")
    if len(argv) > 1 and argv[1] in ("-h", "--help"):
        print(__doc__)
        return 0
    return build()


if __name__ == "__main__":
    sys.exit(main(sys.argv))

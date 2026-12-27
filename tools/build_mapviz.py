#!/usr/bin/env python3
"""tools/build_mapviz.py — 把 tools/mapaudit.json 注入模板，生成自包含的 tools/mapviz.html。

生成物双击（file://）就能看，不需要起 http 服务。改了地图就重跑：
  node tools/extract_maps.js && /usr/local/bin/python3 tools/map_audit.py && /usr/local/bin/python3 tools/build_mapviz.py
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
TPL = os.path.join(HERE, "mapviz.tpl.html")
DATA = os.path.join(HERE, "mapaudit.json")
OUT = os.path.join(HERE, "mapviz.html")

with open(DATA, encoding="utf-8") as f:
    payload = json.load(f)
with open(TPL, encoding="utf-8") as f:
    tpl = f.read()

blob = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
html = tpl.replace("__DATA__", blob)
with open(OUT, "w", encoding="utf-8") as f:
    f.write(html)

errs = sum(1 for m in payload["maps"] for i in m["issues"] if i["level"] == "err")
warns = sum(1 for m in payload["maps"] for i in m["issues"] if i["level"] == "warn")
print(f"mapviz.html {os.path.getsize(OUT)} B · {len(payload['maps'])} 张图 · err {errs} / warn {warns}")

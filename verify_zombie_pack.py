#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_zombie_pack.py — 丧尸样式「外包包」硬闸（glTF 2.0 二进制 + 资产声明）

用法:
  /usr/local/bin/python3 verify_zombie_pack.py <pack-dir>
  /usr/local/bin/python3 verify_zombie_pack.py <pack-dir> --json

包目录契约（详见 zombies/README.md）:
  <pack-dir>/meta.json    必须字段 id / name / nameEn / blurb / author / license / targetH / clips
  <pack-dir>/model.glb    （或 meta.model 指的文件名）glTF 2.0 GLB
  <pack-dir>/LICENSE      原始许可文本（≥40 字节）
  <pack-dir>/thumb.png    缩略图（PNG，≥200 字节）

退出码: 0 全过 · 1 有不过项 · 2 用法/目录错误
"""
import json
import os
import re
import struct
import sys

REQUIRED_META = ("id", "name", "nameEn", "blurb", "author", "license", "targetH", "clips")
TYPES = ("walker", "runner", "crawler", "brute", "conductor")
MAX_BYTES = 4 * 1024 * 1024
MAX_TRIS = 20000
MAX_TEX = 4  # textures embedded


class Gate:
    def __init__(self):
        self.fails = []

    def chk(self, ok, label, detail=""):
        print(("PASS " if ok else "FAIL ") + label + ((" | " + str(detail)) if detail != "" else ""))
        if not ok:
            self.fails.append(label)


def parse_glb(path):
    with open(path, "rb") as f:
        data = f.read()
    info = {"size": len(data)}
    if len(data) < 20:
        raise ValueError("file too short")
    magic, ver, length = struct.unpack("<4sII", data[:12])
    if magic != b"glTF":
        raise ValueError("bad magic %r" % magic)
    if ver != 2:
        raise ValueError("glTF version %r != 2" % ver)
    if length != len(data):
        raise ValueError("header length %d != file size %d" % (length, len(data)))
    off = 12
    jlen, jtype = struct.unpack("<I4s", data[off:off + 8])
    if jtype != b"JSON":
        raise ValueError("first chunk is %r not JSON" % jtype)
    j = json.loads(data[off + 8:off + 8 + jlen].decode("utf-8"))
    info["asset"] = j.get("asset", {})
    anims = [str(a.get("name", "")) for a in j.get("animations", [])]
    info["animations"] = anims
    info["skins"] = len(j.get("skins", []))
    tris = 0
    for m in j.get("meshes", []):
        for p in m.get("primitives", []):
            pos = p.get("attributes", {}).get("POSITION")
            if pos is None:
                continue
            acc = j["accessors"][pos]
            if "indices" in p:
                tris += j["accessors"][p["indices"]]["count"] // 3
            else:
                tris += acc["count"] // 3
    info["tris"] = tris
    info["textures"] = len(j.get("textures", []))
    info["images"] = len(j.get("images", []))
    info["meshes"] = len(j.get("meshes", []))
    return info


def clip_matches(want, anims):
    """引擎匹配规则：先精确名，再忽略大小写子串。闸用同一把尺。"""
    w = want.strip().lower()
    if not w:
        return None
    for a in anims:
        if a == want:
            return a
    for a in anims:
        if w in a.lower():
            return a
    return None


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    as_json = "--json" in sys.argv[1:]
    if len(args) != 1:
        print("usage: verify_zombie_pack.py <pack-dir> [--json]", file=sys.stderr)
        return 2
    d = os.path.abspath(args[0])
    if not os.path.isdir(d):
        print("pack dir not found: %s" % d, file=sys.stderr)
        return 2
    g = Gate()
    meta_path = os.path.join(d, "meta.json")
    meta = {}
    try:
        with open(meta_path, encoding="utf-8") as f:
            meta = json.load(f)
        g.chk(isinstance(meta, dict), "meta.json is an object")
    except Exception as e:
        g.chk(False, "meta.json readable JSON", str(e))
        meta = {}

    for k in REQUIRED_META:
        v = meta.get(k)
        g.chk(v not in (None, "", {}, []), "meta.%s present" % k, repr(v)[:60])

    mid = str(meta.get("id", ""))
    g.chk(bool(re.fullmatch(r"[a-z0-9][a-z0-9-]*", mid)), "meta.id slug shape", mid)
    g.chk(str(meta.get("license", "")).strip().lower() not in ("", "none", "proprietary", "unknown"),
          "meta.license redistributable", repr(meta.get("license"))[:60])
    th = meta.get("targetH")
    g.chk(isinstance(th, (int, float)) and 0.5 <= float(th) <= 6.0, "meta.targetH in 0.5..6 m", th)

    clips = meta.get("clips") if isinstance(meta.get("clips"), dict) else {}
    for t in TYPES:
        v = clips.get(t)
        g.chk(isinstance(v, str) and bool(v.strip()), "meta.clips.%s is a clip name" % t, repr(v)[:40])

    lic_path = os.path.join(d, "LICENSE")
    lic_len = os.path.getsize(lic_path) if os.path.isfile(lic_path) else -1
    g.chk(lic_len >= 40, "LICENSE present (>=40 bytes)", lic_len)

    thumb = os.path.join(d, "thumb.png")
    thumb_ok = False
    ts = -1
    if os.path.isfile(thumb):
        ts = os.path.getsize(thumb)
        with open(thumb, "rb") as f:
            head = f.read(8)
        thumb_ok = ts >= 200 and head == b"\x89PNG\r\n\x1a\n"
    g.chk(thumb_ok, "thumb.png is a PNG (>=200 bytes)", ts)

    model_rel = str(meta.get("model") or "model.glb")
    g.chk(not os.path.isabs(model_rel) and ".." not in model_rel.split("/"),
          "meta.model stays inside pack", model_rel)
    model_path = os.path.join(d, model_rel)
    info = None
    if os.path.isfile(model_path):
        try:
            info = parse_glb(model_path)
        except Exception as e:
            g.chk(False, "model.glb parses as glTF 2.0", str(e))
    else:
        g.chk(False, "model file present", model_path)

    if info:
        g.chk(info["size"] <= MAX_BYTES, "model size <= 4 MB", "%d bytes (%.0f KB)" % (info["size"], info["size"] / 1024.0))
        anims = info["animations"]
        g.chk(len(anims) > 0, "model has animations", len(anims))
        for t in TYPES:
            want = str(clips.get(t) or "")
            hit = clip_matches(want, anims)
            g.chk(bool(hit), "clip for %s: %r -> %r" % (t, want, hit), hit or anims)
        for must in ("Walk", "Run", "Crawl"):
            hit = clip_matches(must, anims)
            g.chk(bool(hit), "model ships a %s clip" % must, hit or anims)
        g.chk(info["skins"] >= 1, "skinned (skins >= 1)", info["skins"])
        g.chk(0 < info["tris"] <= MAX_TRIS, "triangles 1..%d" % MAX_TRIS, info["tris"])
        g.chk(info["textures"] <= MAX_TEX, "embedded textures <= %d" % MAX_TEX, info["textures"])
        ver = str(info["asset"].get("version", ""))
        g.chk(ver.startswith("2."), "asset.version 2.x", ver or "(empty)")

    # 仓库内的样式模块（若已登记）：id 要注册上，且模块指向的模型与包内 GLB 逐字节一致
    repo = os.path.dirname(os.path.abspath(__file__))
    mod_path = os.path.join(repo, "zombies", mid + ".js") if mid else ""
    if mid and os.path.isfile(mod_path) and os.path.isfile(model_path):
        import hashlib
        with open(mod_path, encoding="utf-8") as f:
            js = f.read()
        g.chk(('"%s"' % mid) in js or ("'%s'" % mid) in js, "zombies/%s.js registers id" % mid)
        mm = re.search(r"model\s*:\s*['\"]([^'\"]+)['\"]", js)
        ref = mm.group(1) if mm else ""
        ref_path = os.path.normpath(os.path.join(repo, ref)) if ref.startswith("./") else ""
        if ref_path and os.path.isfile(ref_path):
            same = (hashlib.sha256(open(ref_path, "rb").read()).hexdigest()
                    == hashlib.sha256(open(model_path, "rb").read()).hexdigest())
            g.chk(same, "zombies/%s.js model %s == pack model" % (mid, ref), "sha256")
        else:
            g.chk(ref.rstrip("/").split("/")[-1] == model_rel.rstrip("/").split("/")[-1],
                  "zombies/%s.js references the model" % mid, "%r vs %r" % (ref, model_rel))

    print("RESULT %s | pack=%s | fails=%d" % ("PASS" if not g.fails else "FAIL", mid or "?", len(g.fails)))
    if as_json:
        print(json.dumps({"pack": mid, "ok": not g.fails, "fails": g.fails}, ensure_ascii=False))
    return 0 if not g.fails else 1


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""tools/map_submit_review.py — 审「上架官方」队列（广场按钮交上来的地图）。

线上队列在阿里云 /var/lib/siege-map-submit/queue/<receipt>.json；本工具只做三件事：
拉下来看、收一张（跑 map_intake.py 入库）、退一张（写 state 让前端显示原因）。

  /usr/local/bin/python3 tools/map_submit_review.py --list
  /usr/local/bin/python3 tools/map_submit_review.py --accept <receipt> [--id new-id] [--name 名字] [--ship]
  /usr/local/bin/python3 tools/map_submit_review.py --reject <receipt> --note "缩略图糊了/尺寸太小"

  --accept 只在 map_intake.py 退出码 0 时才写 approved、才删队列文件；
  intake 报错就把它的尾巴打出来、队列原样留着，绝不半推半就标成已上架。
  --keep-local 保留本地拉下来的原始码（默认处理完就删）。

环境变量：MAP_SUBMIT_HOST（默认 root@47.108.249.218）、MAP_SUBMIT_REMOTE_DIR
"""
import argparse
import base64
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
from datetime import datetime, timedelta, timezone

HOST = os.environ.get("MAP_SUBMIT_HOST", "root@47.108.249.218")
RDIR = os.environ.get("MAP_SUBMIT_REMOTE_DIR", "/var/lib/siege-map-submit")
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INTAKE = os.path.join(REPO, "tools", "map_intake.py")
SSH_OPTS = ["-o", "ConnectTimeout=5", "-o", "BatchMode=yes",
            "-o", "StrictHostKeyChecking=no", "-o", "UserKnownHostsFile=/tmp/kh_ali"]
CST = timezone(timedelta(hours=8))


def ssh(cmd, timeout=30, stdin_bytes=None):
    r = subprocess.run(["timeout", str(timeout), "ssh"] + SSH_OPTS + [HOST, cmd],
                       input=stdin_bytes, capture_output=True)
    return r.returncode, r.stdout.decode("utf-8", "replace"), r.stderr.decode("utf-8", "replace")


def pull(dst):
    """把整个 queue 目录拉下来（tar 走 ssh，不装额外依赖）。"""
    rc, out, err = ssh("tar -C %s/queue -cf - . 2>/dev/null" % RDIR, timeout=60)
    if rc != 0:
        print("拉队列失败 rc=%s %s" % (rc, err.strip()[:200]))
        return False
    os.makedirs(dst, exist_ok=True)
    p = subprocess.run(["tar", "-C", dst, "-xf", "-"], input=out.encode(), capture_output=True)
    if p.returncode != 0:
        print("解包失败:", p.stderr.decode()[:200])
        return False
    return True


def load(path):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception as e:
        print("读不了 %s: %s" % (os.path.basename(path), e))
        return None


def set_state(receipt, payload, drop_queue):
    body = base64.b64encode(json.dumps(payload, ensure_ascii=False).encode()).decode()
    cmd = "echo %s | base64 -d > %s/state/%s.json" % (body, RDIR, receipt)
    if drop_queue:
        cmd += " && rm -f %s/queue/%s.json" % (RDIR, receipt)
    cmd += " && ls %s/state/%s.json" % (RDIR, receipt)
    rc, out, err = ssh(cmd, timeout=20)
    if rc != 0:
        print("写 state 失败 rc=%s %s" % (rc, err.strip()[:200]))
        return False
    return True


def cmd_list(qdir):
    files = sorted(f for f in os.listdir(qdir) if f.endswith(".json"))
    if not files:
        print("队列空（0 张待审）")
        return 0
    print("待审 %d 张：" % len(files))
    for f in files:
        r = load(os.path.join(qdir, f)) or {}
        print("  %s  %-14s %-8s %s  id=%s" % (r.get("receipt", f[:-5]), (r.get("name") or "?")[:14],
                                              r.get("size") or "-", r.get("received_at", "?")[:19],
                                              r.get("submitted_id") or "-"))
    return 0


def main():
    ap = argparse.ArgumentParser()
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--list", action="store_true")
    g.add_argument("--accept")
    g.add_argument("--reject")
    ap.add_argument("--id", help="入库用的 id（默认按名字生成）")
    ap.add_argument("--name", help="入库用的名字")
    ap.add_argument("--note", default="", help="拒绝理由 / 收录说明")
    ap.add_argument("--ship", action="store_true", help="通过后直接跑 ship.sh 上线")
    ap.add_argument("--no-shot", action="store_true", help="不截缩略图")
    ap.add_argument("--keep-local", action="store_true", help="保留本地拉取的原始码")
    a = ap.parse_args()

    qdir = tempfile.mkdtemp(prefix="mapsub-queue-")
    try:
        if not pull(qdir):
            return 3
        if a.list:
            return cmd_list(qdir)

        receipt = a.accept or a.reject
        if not (receipt.isalnum() and len(receipt) == 12):
            print("receipt 应该是 12 位十六进制，收到：%r" % receipt)
            return 2
        qp = os.path.join(qdir, receipt + ".json")
        if not os.path.exists(qp):
            print("队列里没有 %s（可能已处理过）" % receipt)
            return cmd_list(qdir)
        rec = load(qp)
        if not rec:
            return 2

        now = datetime.now(CST).strftime("%Y-%m-%dT%H:%M:%S%z")

        if a.reject:
            ok = set_state(receipt, {"status": "rejected", "note": a.note or "质检没过", "at": now}, True)
            print(("已退回 %s（%s）：%s" % (receipt, rec.get("name") or "?", a.note or "质检没过")) if ok
                  else "退回失败")
            return 0 if ok else 3

        # accept：先真入库，成功才标 approved
        codef = os.path.join(qdir, receipt + ".mp1")
        with open(codef, "w", encoding="utf-8") as f:
            f.write(rec["code"])
        args = ["/usr/local/bin/python3", INTAKE, "--code-file", codef,
                "--name", a.name or (rec.get("name") or "未命名"), "-m", "feat(maps): 收录广场提交 %s" % receipt]
        if a.id:
            args += ["--id", a.id]
        if a.ship:
            args.append("--ship")
        if a.no_shot:
            args.append("--no-shot")
        print("跑 intake：", " ".join(args[:5]), "…")
        p = subprocess.run(args, cwd=REPO, capture_output=True)
        tail = (p.stdout.decode("utf-8", "replace") + p.stderr.decode("utf-8", "replace")).strip().splitlines()
        print("\n".join(tail[-12:]))
        if p.returncode != 0:
            print("intake 退出码 %d ⇒ 不标已上架，队列原样保留" % p.returncode)
            return p.returncode
        mid = a.id or ""
        if not mid:
            # intake 会打印落盘 id；拿不到就用提交里的 id
            for line in tail:
                if " id=" in line or "→" in line:
                    mid = mid or ""
            mid = mid or (rec.get("submitted_id") or "")
        ok = set_state(receipt, {"status": "approved", "mapId": mid, "note": a.note, "at": now}, True)
        print(("已收录 %s → %s" % (receipt, mid or "?")) if ok else "入库成功但写 state 失败")
        return 0 if ok else 3
    finally:
        if a.keep_local if 'a' in dir() else False:
            print("本地留存:", qdir)
        else:
            shutil.rmtree(qdir, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""tools/map_submit_api.py — 地图广场「上架官方」的接收端（跑在阿里云 127.0.0.1:18085）。

线上位置：/opt/siege-map-submit/app.py，systemd 单元 siege-map-submit.service；
nginx 在 zzz-siege.dafili.cn.conf 里把 POST /api/map-submit 与 GET /api/map-submit/status
反代到本服务。前端只发 MP1 码，服务端只做三件事：限流、验形状、落盘排队。

  POST /submit   {"code":"MP1....","name":"雨夜停车场","size":"32x24"}
                 → {"ok":true,"receipt":"ab12cd34","status":"pending"}
  GET  /status?receipt=ab12cd34
                 → {"ok":true,"status":"pending|approved|rejected","mapId":..,"note":..}
  GET  /health   → {"ok":true,"queued":N}

落盘：$DIR/queue/<UTC时间>-<receipt>.json（原样存码 + 来源 IP 哈希 + UA）
      $DIR/state/<receipt>.json（审核结果，0 号审完写进来，前端靠它显示状态）

本地自测：
  /usr/local/bin/python3 tools/map_submit_api.py --dir /tmp/mapsub --port 18085
"""
import argparse
import base64
import hashlib
import json
import os
import re
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

MAX_BODY = 256 * 1024          # 一张图 base64 后一般 2–20 KB，256 KB 很宽松
MAX_CODE = 200_000
RATE_N, RATE_WIN = 5, 600      # 同一 IP 10 分钟最多 5 次
NAME_MAX = 24
ID_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")

_DIR = "/var/lib/siege-map-submit"
_LOCK = threading.Lock()
_HITS = {}                     # ip_hash -> [ts, ...]


class Handler(BaseHTTPRequestHandler):
    server_version = "siege-map-submit/1"
    protocol_version = "HTTP/1.1"

    # ---------- 工具 ----------
    def _json(self, code, obj):
        b = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def _ip(self):
        return (self.headers.get("X-Real-IP") or self.headers.get("X-Forwarded-For")
                or self.client_address[0] or "").split(",")[0].strip()

    def _rate_ok(self):
        ip = hashlib.sha256(self._ip().encode()).hexdigest()[:16]
        now = time.time()
        with _LOCK:
            hits = [t for t in _HITS.get(ip, []) if now - t < RATE_WIN]
            if len(hits) >= RATE_N:
                _HITS[ip] = hits
                return False
            hits.append(now)
            _HITS[ip] = hits
        return True

    def _decode_code(self, code):
        """只认 MP1 码，并且必须 base64 解出一张有 play.playerBounds 的图。"""
        if not isinstance(code, str):
            return None, "code 必须是字符串"
        s = code.strip()
        if not s.startswith("MP1."):
            return None, "码必须以 MP1. 开头"
        body = s[4:]
        if not (0 < len(body) <= MAX_CODE):
            return None, "码长度不对"
        try:
            raw = base64.urlsafe_b64decode(body + "=" * (-len(body) % 4))
            obj = json.loads(raw.decode("utf-8"))
        except Exception:
            return None, "码解不开（可能复制时被截断）"
        play = obj.get("play") if isinstance(obj, dict) else None
        if not isinstance(play, dict) or not isinstance(play.get("playerBounds"), dict):
            return None, "码里没有地图数据"
        return obj, ""

    # ---------- 路由 ----------
    def do_GET(self):
        u = urlparse(self.path)
        if u.path == "/health":
            return self._json(200, {"ok": True, "queued": self._count("queue")})
        if u.path == "/status":
            r = (parse_qs(u.query).get("receipt") or [""])[0]
            if not re.fullmatch(r"[0-9a-f]{8,32}", r or ""):
                return self._json(400, {"ok": False, "error": "bad receipt"})
            p = os.path.join(_DIR, "state", r + ".json")
            if os.path.exists(p):
                try:
                    with open(p, encoding="utf-8") as f:
                        st = json.load(f)
                    return self._json(200, {"ok": True, **st, "receipt": r})
                except Exception:
                    pass
            if os.path.exists(os.path.join(_DIR, "queue", r + ".json")):
                return self._json(200, {"ok": True, "status": "pending", "receipt": r})
            # 队列里没有、结果里也没有：这张小票根本不存在（服务端重置过 / 本地存储是旧的）。
            # 回 pending 会让前端「审核中」挂一辈子，等于假绿灯。
            return self._json(200, {"ok": True, "status": "unknown", "receipt": r,
                                    "note": "查不到这张小票"})
        return self._json(404, {"ok": False, "error": "not found"})

    def do_POST(self):
        if urlparse(self.path).path != "/submit":
            return self._json(404, {"ok": False, "error": "not found"})
        if not self._rate_ok():
            return self._json(429, {"ok": False, "error": "太频繁了，过几分钟再交"})
        try:
            n = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            n = 0
        if n <= 0:
            return self._json(411, {"ok": False, "error": "empty body"})
        if n > MAX_BODY:
            return self._json(413, {"ok": False, "error": "body 太大"})
        try:
            data = json.loads(self.rfile.read(n).decode("utf-8"))
        except Exception:
            return self._json(400, {"ok": False, "error": "bad json"})
        if not isinstance(data, dict):
            return self._json(400, {"ok": False, "error": "bad json"})

        obj, why = self._decode_code(data.get("code"))
        if obj is None:
            return self._json(400, {"ok": False, "error": why})

        name = str(data.get("name") or obj.get("name") or obj.get("id") or "")[:NAME_MAX].strip()
        size = str(data.get("size") or "")[:16]
        code = data["code"].strip()
        receipt = hashlib.sha256(code.encode()).hexdigest()[:12]

        qp = os.path.join(_DIR, "queue", receipt + ".json")
        if os.path.exists(qp):
            # 同一张图重复提交：同一张小票，不重复排队
            return self._json(200, {"ok": True, "receipt": receipt, "status": "pending",
                                    "deduped": True})
        rec = {
            "receipt": receipt,
            "received_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
            "ip_sha": hashlib.sha256(self._ip().encode()).hexdigest()[:16],
            "ua": (self.headers.get("User-Agent") or "")[:180],
            "name": name,
            "size": size,
            "submitted_id": str(obj.get("id") or "")[:32],
            "code": code,
        }
        tmp = qp + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(rec, f, ensure_ascii=False)
        os.replace(tmp, qp)
        return self._json(200, {"ok": True, "receipt": receipt, "status": "pending"})

    # ---------- 小工具 ----------
    def _count(self, sub):
        try:
            return len([f for f in os.listdir(os.path.join(_DIR, sub)) if f.endswith(".json")])
        except OSError:
            return 0

    def log_message(self, fmt, *args):
        print("%s %s" % (self.log_date_time_string(), fmt % args), flush=True)


def main():
    global _DIR
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=18085)
    ap.add_argument("--bind", default="127.0.0.1")
    ap.add_argument("--dir", default=_DIR)
    a = ap.parse_args()
    _DIR = a.dir
    os.makedirs(os.path.join(_DIR, "queue"), exist_ok=True)
    os.makedirs(os.path.join(_DIR, "state"), exist_ok=True)
    srv = ThreadingHTTPServer((a.bind, a.port), Handler)
    print(f"map-submit listening on {a.bind}:{a.port} dir={_DIR}", flush=True)
    srv.serve_forever()


if __name__ == "__main__":
    main()

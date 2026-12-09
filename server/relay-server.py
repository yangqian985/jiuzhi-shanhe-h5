#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
《九秩山河 · 纸雕长征卷》真实接力计数器轻量服务端
- 零第三方依赖（仅 Python 3 标准库 + SQLite WAL 持久化）
- 从 1 开始严格递增（00001 起），按 clientId 幂等去重
- 仅监听 127.0.0.1:3001，由 Nginx 反代 /api/relay 并做限流
"""

import hashlib
import json
import os
import re
import sqlite3
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HOST = os.environ.get("RELAY_HOST", "127.0.0.1")
PORT = int(os.environ.get("RELAY_PORT", "3001"))
DB_PATH = os.environ.get("RELAY_DB", "/var/lib/jiuzhi-relay/relay.db")
CLIENT_ID_RE = re.compile(r"^[A-Za-z0-9_-]{8,64}$")

DB_LOCK = threading.Lock()


def init_db() -> sqlite3.Connection:
    db_dir = os.path.dirname(os.path.abspath(DB_PATH))
    if db_dir:
        os.makedirs(db_dir, exist_ok=True)
    conn = sqlite3.connect(DB_PATH, check_same_thread=False, timeout=10.0)
    conn.execute("PRAGMA journal_mode=WAL;")
    conn.execute("PRAGMA synchronous=NORMAL;")
    conn.execute("PRAGMA busy_timeout=5000;")
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS relay_claims (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            client_id TEXT NOT NULL UNIQUE,
            created_at INTEGER NOT NULL,
            ip_hash TEXT
        );
        """
    )
    conn.commit()
    return conn


CONN = init_db()


def get_total() -> int:
    with DB_LOCK:
        row = CONN.execute("SELECT COUNT(*) FROM relay_claims;").fetchone()
        return int(row[0]) if row else 0


def claim_number(client_id: str, remote_ip: str) -> tuple[int, int, bool]:
    ip_hash = hashlib.sha256(f"jiuzhi-relay:{remote_ip}".encode("utf-8")).hexdigest()[:16]
    now = int(time.time())
    with DB_LOCK:
        row = CONN.execute(
            "SELECT id FROM relay_claims WHERE client_id = ?;", (client_id,)
        ).fetchone()
        if row:
            relay_num = int(row[0])
            is_new = False
        else:
            cur = CONN.execute(
                "INSERT INTO relay_claims (client_id, created_at, ip_hash) VALUES (?, ?, ?);",
                (client_id, now, ip_hash),
            )
            CONN.commit()
            relay_num = int(cur.lastrowid)
            is_new = True
        total_row = CONN.execute("SELECT COUNT(*) FROM relay_claims;").fetchone()
        total = int(total_row[0]) if total_row else relay_num
        return relay_num, total, is_new


class RelayHandler(BaseHTTPRequestHandler):
    server_version = "JiuzhiRelay/1.0"

    def log_message(self, fmt, *args):
        # 精简日志，减少磁盘 IO
        pass

    def _send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Allow", "GET, POST, OPTIONS")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()

    def do_GET(self):
        path = self.path.split("?", 1)[0].rstrip("/")
        if path in ("/api/relay", "/api/relay/health"):
            self._send_json(200, {"ok": True, "total": get_total()})
            return
        self._send_json(404, {"ok": False, "error": "not_found"})

    def do_POST(self):
        path = self.path.split("?", 1)[0].rstrip("/")
        if path != "/api/relay/claim":
            self._send_json(404, {"ok": False, "error": "not_found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"ok": False, "error": "invalid_length"})
            return
        if length <= 0 or length > 1024:
            self._send_json(413, {"ok": False, "error": "payload_too_large"})
            return

        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except Exception:
            self._send_json(400, {"ok": False, "error": "invalid_json"})
            return

        client_id = str((data or {}).get("clientId", "")).strip()
        if not CLIENT_ID_RE.match(client_id):
            self._send_json(400, {"ok": False, "error": "invalid_client_id"})
            return

        remote_ip = (
            self.headers.get("X-Real-IP")
            or (self.headers.get("X-Forwarded-For", "").split(",")[0].strip())
            or self.client_address[0]
        )
        relay_num, total, is_new = claim_number(client_id, remote_ip)
        self._send_json(
            200,
            {
                "ok": True,
                "relayNumber": relay_num,
                "total": total,
                "isNew": is_new,
            },
        )


def main():
    httpd = ThreadingHTTPServer((HOST, PORT), RelayHandler)
    print(f"JiuzhiRelay listening on http://{HOST}:{PORT} (db={DB_PATH})", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()
        CONN.close()


if __name__ == "__main__":
    main()

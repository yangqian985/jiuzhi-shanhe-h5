#!/usr/bin/env bash
# 一键在杭州 ECS 部署《九秩山河 · 纸雕长征卷》真实接力计数器（SQLite + systemd + Nginx）
# 安全幂等：重复执行不会清空已有计数数据，Nginx 改动前自动备份并在校验失败时回滚
set -euo pipefail

APP_DIR="/var/www/jiuzhi-shanhe-h5"
SCRIPT_SRC="${APP_DIR}/server/relay-server.py"
SERVICE_FILE="/etc/systemd/system/jiuzhi-relay.service"
DB_DIR="/var/lib/jiuzhi-relay"
LIMIT_CONF="/etc/nginx/conf.d/00-jiuzhi-relay-limit.conf"

if [ ! -f "${SCRIPT_SRC}" ]; then
  echo "ERROR: 未找到 ${SCRIPT_SRC}，请先运行 update-sites 同步最新代码。" >&2
  exit 1
fi

mkdir -p "${DB_DIR}"
chmod 750 "${DB_DIR}"
chmod +x "${SCRIPT_SRC}"

cat <<'EOF' > "${SERVICE_FILE}"
[Unit]
Description=Jiuzhi Shanhe H5 Real Relay Counter (SQLite)
After=network.target

[Service]
Type=simple
WorkingDirectory=/var/lib/jiuzhi-relay
Environment=RELAY_HOST=127.0.0.1
Environment=RELAY_PORT=3001
Environment=RELAY_DB=/var/lib/jiuzhi-relay/relay.db
ExecStart=/usr/bin/python3 /var/www/jiuzhi-shanhe-h5/server/relay-server.py
Restart=always
RestartSec=2

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable --now jiuzhi-relay
systemctl restart jiuzhi-relay

# 等待本地端口就绪
sleep 1
curl -fsS http://127.0.0.1:3001/api/relay/health
echo ""

# 写入 Nginx 单 IP 限流区（防刷）
cat <<'EOF' > "${LIMIT_CONF}"
limit_req_zone $binary_remote_addr zone=jiuzhi_relay_req:5m rate=6r/m;
EOF

# 自动查找挂载了 /var/www/jiuzhi-shanhe-h5 或 /h5/ 的 Nginx 站点配置并安全注入 /api/relay 反代
python3 - <<'PY'
import glob, os, re, shutil, subprocess, sys

candidates = sorted(
    glob.glob("/etc/nginx/conf.d/*.conf")
    + glob.glob("/etc/nginx/sites-enabled/*")
)
target = None
for p in candidates:
    if not os.path.isfile(p) or os.path.basename(p).startswith("00-"):
        continue
    txt = open(p, "r", encoding="utf-8", errors="ignore").read()
    if "jiuzhi-shanhe-h5" in txt or "location /h5" in txt:
        target = p
        break

if not target:
    print("WARN: 未自动定位到包含 /h5 的 Nginx 配置文件，请手动添加 location /api/relay 反代。", file=sys.stderr)
    sys.exit(1)

orig = open(target, "r", encoding="utf-8").read()
if "location ^~ /api/relay" in orig or "location /api/relay" in orig:
    print(f"Nginx 配置 {target} 已包含 /api/relay 反代，跳过注入。")
    sys.exit(0)

snippet = """
    location ^~ /api/relay {
        limit_req zone=jiuzhi_relay_req burst=6 nodelay;
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        add_header Cache-Control "no-store" always;
    }
"""

# 精准注入到包含 /h5 或 jiuzhi-shanhe-h5 的 server 块内（紧邻 location /h5 或 location / 之前）
m = re.search(r'(?m)^([ \t]*)location\s+(?:\^~\s+)?(?:/h5|/)', orig)
if m:
    pos = m.start()
else:
    pos = orig.rfind("}")
if pos == -1:
    print(f"ERROR: 无法解析 {target}", file=sys.stderr)
    sys.exit(1)

# 清理可能残留的 sites-enabled 备份文件（Nginx 会加载 sites-enabled/*）
for old_bak in glob.glob("/etc/nginx/sites-enabled/*.bak.relay"):
    try:
        os.remove(old_bak)
    except OSError:
        pass

backup = "/tmp/" + os.path.basename(target) + ".bak.relay"
shutil.copy2(target, backup)
updated = orig[:pos] + snippet + "\n" + orig[pos:]
open(target, "w", encoding="utf-8").write(updated)

chk = subprocess.run(["nginx", "-t"], capture_output=True, text=True)
if chk.returncode != 0:
    shutil.copy2(backup, target)
    print("ERROR: nginx -t 校验失败，已自动回滚原配置：", chk.stderr, file=sys.stderr)
    sys.exit(1)

print(f"已注入 /api/relay 反代至 {target}（备份：{backup}）")
PY

nginx -t && systemctl reload nginx

echo "=== 验证公网同源入口（只读健康检查，不消耗 00001 编号） ==="
curl -fsS http://127.0.0.1/api/relay/health
echo ""
echo "=== 部署完成！现在打开 http://118.31.220.194/h5/ 滑到终章即可领取真实 00001 编号 ==="

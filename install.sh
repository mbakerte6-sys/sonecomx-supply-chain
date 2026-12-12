#!/bin/bash
# Sonecomx Supply Chain: first installation on an Ubuntu server.
# Run as root from the folder of the app:  bash install.sh
# It installs a private copy of Node 22 in /opt/sonecomx/node (the system Node, if any, is not touched),
# runs the app as the user "sonecomx" on 127.0.0.1:3100, and keeps the data in /opt/sonecomx/data.
set -e
APP=/opt/sonecomx/app; BASE=/opt/sonecomx; PORT=${PORT:-3100}
[ "$(id -u)" = 0 ] || { echo "Run as root."; exit 1; }
[ -f "$APP/server.js" ] || { echo "The app must be in $APP (git clone it there first)."; exit 1; }
id sonecomx >/dev/null 2>&1 || useradd --system --home $BASE --shell /usr/sbin/nologin sonecomx
mkdir -p $BASE/data
if [ ! -x $BASE/node/bin/node ]; then
  echo "Downloading Node 22..."
  ARCH=$(uname -m); case $ARCH in x86_64) A=x64;; aarch64) A=arm64;; *) echo "Unknown CPU $ARCH"; exit 1;; esac
  V=$(curl -fsSL https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt | grep -o "node-v22[0-9.]*-linux-$A.tar.xz" | head -1)
  curl -fsSL "https://nodejs.org/dist/latest-v22.x/$V" -o /tmp/node.tar.xz
  mkdir -p $BASE/node && tar -xJf /tmp/node.tar.xz -C $BASE/node --strip-components=1 && rm /tmp/node.tar.xz
fi
chown -R sonecomx:sonecomx $BASE/data
cat > /etc/systemd/system/sonecomx.service <<UNIT
[Unit]
Description=Sonecomx Supply Chain
After=network.target
[Service]
User=sonecomx
WorkingDirectory=$APP
Environment=DATA_DIR=$BASE/data
Environment=PORT=$PORT
Environment=HOST=127.0.0.1
ExecStart=$BASE/node/bin/node $APP/server.js
Restart=always
RestartSec=3
MemoryMax=300M
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable --now sonecomx
sleep 2
if [ ! -f $BASE/data/.admin-set ]; then
  echo; read -r -s -p "Choose the password for the admin (mohamad): " PW; echo
  sudo -u sonecomx DATA_DIR=$BASE/data $BASE/node/bin/node $APP/server.js set-password mohamad "$PW" && touch $BASE/data/.admin-set && chown sonecomx $BASE/data/.admin-set
fi
systemctl --no-pager --lines=3 status sonecomx | head -5
echo; echo "The app runs on 127.0.0.1:$PORT. Next: the web address (see README)."

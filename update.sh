#!/bin/bash
# Get the latest version of the app from GitHub and restart it. Run on the server: sudo bash /opt/sonecomx/app/update.sh
set -e
cd /opt/sonecomx/app
sudo -u sonecomx git pull --ff-only
systemctl restart sonecomx
sleep 2
systemctl --no-pager --lines=3 status sonecomx | head -5
echo "Updated."

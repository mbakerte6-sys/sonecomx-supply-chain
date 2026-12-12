# Sonecomx Supply Chain (server version)

The Sonecomx supply chain control app (plan, tasks, approvals, follow ups, alerts, escalations, KPIs), running on your own server. Staff sign in with a username and password; no Claude account is needed.

* `server.js`: the server (Node 22, no other package). Data in one SQLite file, uploaded files in `data/files`, a copy of the database every night in `data/backups` (last 14 days).
* `public/`: the app itself, the same as the Claude version.
* `install.sh`: first installation on the server. `update.sh`: get the latest version and restart.

## Commands on the server

| What | Command |
|---|---|
| Update to the latest version | `sudo bash /opt/sonecomx/app/update.sh` |
| Restart | `sudo systemctl restart sonecomx` |
| See the last messages | `sudo journalctl -u sonecomx -n 50` |
| Reset a password | `sudo -u sonecomx DATA_DIR=/opt/sonecomx/data /opt/sonecomx/node/bin/node /opt/sonecomx/app/server.js set-password <staff id> <new password>` |
| Backup now | `sudo -u sonecomx DATA_DIR=/opt/sonecomx/data /opt/sonecomx/node/bin/node /opt/sonecomx/app/server.js backup` |

Admins are listed in `/opt/sonecomx/data/config.json` (default `{"admins":["mohamad"]}`).

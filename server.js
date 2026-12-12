/* Sonecomx Supply Chain: server version.
   Same app as the Claude version; this file replaces the Claude data store, sign in and file storage.
   Node 22 or newer, no other package needed.
   Commands:
     node server.js                         start the app (PORT, default 3100)
     node server.js set-password <id> <pw>  set a password for a staff id (for example mohamad)
     node server.js import <file.json>      load data exported from the Claude version
     node server.js backup                  write a copy of the database in data/backups */
'use strict';
process.removeAllListeners('warning');
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');

const ROOT = __dirname, DATA = process.env.DATA_DIR || path.join(ROOT, 'data'), PUB = path.join(ROOT, 'public');
fs.mkdirSync(path.join(DATA, 'files'), { recursive: true }); fs.mkdirSync(path.join(DATA, 'backups'), { recursive: true });
const CONF_FILE = path.join(DATA, 'config.json');
const CONF = Object.assign({ port: 3100, admins: ['mohamad'], sessionDays: 30 }, fs.existsSync(CONF_FILE) ? JSON.parse(fs.readFileSync(CONF_FILE, 'utf8')) : {});
const PORT = +(process.env.PORT || CONF.port);
const db = new DatabaseSync(path.join(DATA, 'app.db'));
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS docs (col TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, updated TEXT NOT NULL, PRIMARY KEY (col, id));
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, staff TEXT NOT NULL, admin INTEGER NOT NULL, created TEXT NOT NULL, expires TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS accounts (staff TEXT PRIMARY KEY, salt TEXT, iter INTEGER, hash TEXT, setAt TEXT);
CREATE TABLE IF NOT EXISTS files (id TEXT PRIMARY KEY, name TEXT, type TEXT, size INTEGER, at TEXT, by TEXT);
CREATE TABLE IF NOT EXISTS fails (key TEXT PRIMARY KEY, n INTEGER, at TEXT);`);

/* ---------- documents ---------- */
const now = () => new Date().toISOString();
const qGet = db.prepare('SELECT data, updated FROM docs WHERE col=? AND id=?');
const qCol = db.prepare('SELECT id, data, updated FROM docs WHERE col=?');
const qPut = db.prepare('INSERT INTO docs(col,id,data,updated) VALUES(?,?,?,?) ON CONFLICT(col,id) DO UPDATE SET data=excluded.data, updated=excluded.updated');
const qDel = db.prepare('DELETE FROM docs WHERE col=? AND id=?');
const split = p => { const s = String(p || '').split('/').filter(Boolean); if (s.length !== 2 || !/^[\w.-]+$/.test(s[0])) throw new Error('bad path'); return s; };
const getDoc = (col, id) => { const r = qGet.get(col, id); return r ? JSON.parse(r.data) : null; };
function putDoc(col, id, data) { qPut.run(col, id, JSON.stringify(data), now()); emit(col, id); }
function delDoc(col, id) { qDel.run(col, id); emit(col, id); }

/* password hashes never leave the server */
function stripPw(col, d) { if (!d || !d.pw || (col !== 'staff' && col !== 'links')) return d; return { ...d, pw: { setAt: d.pw.setAt || '', iter: d.pw.iter || 0 } }; }
function keepPw(col, id, data) { if ((col !== 'staff' && col !== 'links') || !data || !data.pw || data.pw.hash) return data; const old = getDoc(col, id); if (old && old.pw && old.pw.hash && (old.pw.setAt || '') === (data.pw.setAt || '')) return { ...data, pw: old.pw }; const { pw, ...rest } = data; return old && old.pw ? { ...rest, pw: old.pw } : rest; }

const ADMIN_COLS = new Set(['settings', 'staff', 'chains', 'processes', 'bots', 'itemparams', 'changelog', 'agencies', 'warehouses', 'categories', 'departments', 'schedule', 'plan', 'assign']);
function canWrite(sess, col, id, data) {
  if (sess.admin) return true;
  if (ADMIN_COLS.has(col)) return false;
  if (col === 'links') return id === 'u_' + sess.staff && (!data || !data.staffId || data.staffId === sess.staff);
  return true;
}
function cmp(a, op, b) { switch (op) { case '==': return a === b; case '!=': return a !== b; case '<': return a < b; case '<=': return a <= b; case '>': return a > b; case '>=': return a >= b; case 'in': return Array.isArray(b) && b.includes(a); case 'not-in': return Array.isArray(b) && !b.includes(a); case 'array-contains': return Array.isArray(a) && a.includes(b); default: return false; } }
function query(col, q) {
  let rows = qCol.all(col).map(r => ({ id: r.id, data: stripPw(col, JSON.parse(r.data)) }));
  for (const w of (q.where || [])) rows = rows.filter(r => cmp(r.data[w[0]], w[1], w[2]));
  for (const o of (q.orderBy || []).slice().reverse()) { const dir = o[1] === 'desc' ? -1 : 1; rows.sort((x, y) => { const a = x.data[o[0]], b = y.data[o[0]]; return (a === b ? 0 : a == null ? -1 : b == null ? 1 : a < b ? -1 : 1) * dir; }); }
  if (q.limit) rows = rows.slice(0, q.limit);
  return rows;
}

/* ---------- live updates (server sent events) ---------- */
const clients = new Set(); let pending = new Map(), timer = null;
function emit(col, id) { if (!pending.has(col)) pending.set(col, new Set()); pending.get(col).add(id); if (!timer) timer = setTimeout(flush, 120); }
function flush() { timer = null; const msg = JSON.stringify([...pending.entries()].map(([c, s]) => [c, [...s].slice(0, 50)])); pending = new Map(); for (const c of clients) { try { c.write(`data: ${msg}\n\n`); } catch (e) { clients.delete(c); } } }
setInterval(() => { for (const c of clients) { try { c.write(': ping\n\n'); } catch (e) { clients.delete(c); } } }, 25000);

/* ---------- passwords and sessions ---------- */
const hashPw = (pw, salt, iter) => crypto.pbkdf2Sync(String(pw), String(salt), iter, 32, 'sha256').toString('hex');
const makePw = pw => { const salt = crypto.randomBytes(16).toString('hex'); const iter = 150000; return { salt, iter, hash: hashPw(pw, salt, iter), setAt: now() }; };
function currentPw(staffId) {
  const cands = []; const s = getDoc('staff', staffId); if (s && s.pw && s.pw.hash) cands.push(s.pw);
  for (const r of qCol.all('links')) { const l = JSON.parse(r.data); if (l.staffId === staffId && l.pw && l.pw.hash) cands.push(l.pw); }
  const a = db.prepare('SELECT * FROM accounts WHERE staff=?').get(staffId); if (a && a.hash) cands.push(a);
  return cands.sort((x, y) => (y.setAt || '').localeCompare(x.setAt || ''))[0] || null;
}
function findStaff(un) { un = String(un || '').trim().toLowerCase(); if (!un) return null; for (const r of qCol.all('staff')) { const s = JSON.parse(r.data); if (s.active === false) continue; if (String(s.username || '').toLowerCase() === un || r.id.toLowerCase() === un) return { id: r.id, ...s }; } return null; }
const isAdmin = id => (CONF.admins || []).includes(id);
function newSession(staffId) { const token = crypto.randomBytes(32).toString('hex'); const exp = new Date(Date.now() + CONF.sessionDays * 864e5).toISOString(); db.prepare('INSERT INTO sessions VALUES(?,?,?,?,?)').run(token, staffId, isAdmin(staffId) ? 1 : 0, now(), exp); return token; }
function session(req) { const m = /(?:^|;\s*)sid=([a-f0-9]{64})/.exec(req.headers.cookie || ''); if (!m) return null; const s = db.prepare('SELECT * FROM sessions WHERE token=?').get(m[1]); if (!s || s.expires < now()) return null; const st = getDoc('staff', s.staff); if (!st || st.active === false) return null; return { token: s.token, staff: s.staff, admin: isAdmin(s.staff), name: st.name || s.staff }; }
function ensureLink(staffId) { const id = 'u_' + staffId; const old = getDoc('links', id) || {}; putDoc('links', id, { ...old, staffId, at: now(), account: 'server', out: false }); }

/* ---------- http helpers ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json' };
const send = (res, code, body, type, headers) => { res.writeHead(code, { 'Content-Type': type || 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...(headers || {}) }); res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
function readBody(req, max) { return new Promise((ok, no) => { const chunks = []; let n = 0; req.on('data', c => { n += c.length; if (n > max) { no(new Error('too large')); req.destroy(); } else chunks.push(c); }); req.on('end', () => ok(Buffer.concat(chunks))); req.on('error', no); }); }
const json = async req => JSON.parse((await readBody(req, 40e6)).toString('utf8') || '{}');
const cookie = (token, age) => `sid=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${process.env.HTTPS === '0' ? '' : '; Secure'}`;
function serveStatic(res, file) {
  const p = path.normalize(path.join(PUB, file)); if (!p.startsWith(PUB) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) return send(res, 404, 'Not found', 'text/plain');
  let body = fs.readFileSync(p); if (file === 'index.html') body = Buffer.from(body.toString('utf8').replace('<script src="logic.js">', '<script src="runtime.js"></script>\n<script src="logic.js">'));
  send(res, 200, body, MIME[path.extname(p)] || 'application/octet-stream', { 'Cache-Control': file.endsWith('.png') ? 'max-age=86400' : 'no-cache' });
}

/* ---------- routes ---------- */
async function handle(req, res) {
  const url = new URL(req.url, 'http://x'); const p = url.pathname; const sess = session(req);
  if (p === '/api/login' && req.method === 'POST') {
    const b = await json(req); const key = 'ip:' + (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    const f = db.prepare('SELECT * FROM fails WHERE key=?').get(key); if (f && f.n >= 8 && Date.now() - Date.parse(f.at) < 15 * 60e3) return send(res, 429, { error: 'Too many tries. Wait 15 minutes.' });
    const s = findStaff(b.username); const cur = s && currentPw(s.id); const ok = !!(cur && crypto.timingSafeEqual(Buffer.from(hashPw(b.password || '', cur.salt, cur.iter)), Buffer.from(cur.hash)));
    if (!ok) { const n = f && Date.now() - Date.parse(f.at) < 15 * 60e3 ? f.n + 1 : 1; db.prepare('INSERT INTO fails VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET n=excluded.n, at=excluded.at').run(key, n, now()); return send(res, 401, { error: 'Wrong username or password.' }); }
    db.prepare('DELETE FROM fails WHERE key=?').run(key); ensureLink(s.id); const token = newSession(s.id);
    return send(res, 200, { ok: true }, null, { 'Set-Cookie': cookie(token, CONF.sessionDays * 86400) });
  }
  if (p === '/api/logout') { if (sess) db.prepare('DELETE FROM sessions WHERE token=?').run(sess.token); return send(res, 200, { ok: true }, null, { 'Set-Cookie': cookie('', 0) }); }
  if (p === '/login' || p === '/login.html') return serveStatic(res, 'login.html');
  if (p.startsWith('/api/') && !sess) return send(res, 401, { error: 'Sign in first.' });
  if (!p.startsWith('/api/') && !p.startsWith('/files/') && (p === '/' || p === '/index.html') && !sess) { res.writeHead(302, { Location: '/login' }); return res.end(); }
  if (p === '/api/me') { const l = getDoc('links', 'u_' + sess.staff); if (!l || l.out || l.staffId !== sess.staff) ensureLink(sess.staff); return send(res, 200, { id: 'u_' + sess.staff, staffId: sess.staff, name: sess.name, admin: sess.admin }); }
  if (p === '/api/password' && req.method === 'POST') {
    const b = await json(req); const cur = currentPw(sess.staff);
    if (!cur || hashPw(b.old || '', cur.salt, cur.iter) !== cur.hash) return send(res, 400, { error: 'The current password is wrong.' });
    if (String(b.new || '').length < 6) return send(res, 400, { error: 'The password needs at least 6 characters.' });
    const id = 'u_' + sess.staff; putDoc('links', id, { ...(getDoc('links', id) || { staffId: sess.staff }), staffId: sess.staff, pw: makePw(b.new) }); return send(res, 200, { ok: true });
  }
  if (p === '/api/events') { res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' }); res.write(': hi\n\n'); clients.add(res); req.on('close', () => clients.delete(res)); return; }
  if (p === '/api/db/query' && req.method === 'POST') { const b = await json(req); return send(res, 200, { docs: query(String(b.col), b) }); }
  if (p === '/api/db/get') { const [c, i] = split(url.searchParams.get('path')); return send(res, 200, { exists: !!getDoc(c, i), data: stripPw(c, getDoc(c, i)) }); }
  if (p === '/api/db/set' && req.method === 'POST') {
    const b = await json(req); const [c, i] = split(b.path); if (!canWrite(sess, c, i, b.data)) return send(res, 403, { error: 'Not allowed.' });
    let data = b.merge ? { ...(getDoc(c, i) || {}), ...b.data } : b.data; if (c === 'links' && !sess.admin) data = { ...data, staffId: sess.staff };
    putDoc(c, i, keepPw(c, i, data));
    if (c === 'links' && data.out && data.staffId && sess.admin && i === 'u_' + data.staffId && data.staffId !== sess.staff) db.prepare('DELETE FROM sessions WHERE staff=?').run(data.staffId);
    if (c === 'staff' && data.active === false) db.prepare('DELETE FROM sessions WHERE staff=?').run(i);
    return send(res, 200, { ok: true });
  }
  if (p === '/api/db/add' && req.method === 'POST') { const b = await json(req); const c = String(b.col); if (!/^[\w.-]+$/.test(c) || !canWrite(sess, c, '', b.data)) return send(res, 403, { error: 'Not allowed.' }); const id = crypto.randomBytes(10).toString('hex'); putDoc(c, id, b.data); return send(res, 200, { id }); }
  if (p === '/api/db/delete' && req.method === 'POST') { const b = await json(req); const [c, i] = split(b.path); if (!canWrite(sess, c, i)) return send(res, 403, { error: 'Not allowed.' }); delDoc(c, i); return send(res, 200, { ok: true }); }
  if (p === '/api/files' && req.method === 'POST') {
    const buf = await readBody(req, 30e6); const id = crypto.randomBytes(12).toString('hex'); fs.writeFileSync(path.join(DATA, 'files', id), buf);
    const name = decodeURIComponent(req.headers['x-name'] || 'file'); db.prepare('INSERT INTO files VALUES(?,?,?,?,?,?)').run(id, name, req.headers['content-type'] || '', buf.length, now(), sess.staff);
    return send(res, 200, { id, url: '/files/' + id, name });
  }
  if (p.startsWith('/files/')) { if (!sess) return send(res, 401, 'Sign in first.', 'text/plain'); const id = p.slice(7); const f = /^[a-f0-9]{24}$/.test(id) && db.prepare('SELECT * FROM files WHERE id=?').get(id); if (!f) return send(res, 404, 'Not found', 'text/plain'); return send(res, 200, fs.readFileSync(path.join(DATA, 'files', id)), f.type || 'application/octet-stream', { 'Content-Disposition': `attachment; filename="${encodeURIComponent(f.name)}"` }); }
  if (p === '/api/backup') { if (!sess.admin) return send(res, 403, { error: 'Not allowed.' }); const out = { exportedAt: now(), collections: {} }; for (const r of db.prepare('SELECT col, id, data FROM docs').all()) { (out.collections[r.col] = out.collections[r.col] || {})[r.id] = JSON.parse(r.data); } return send(res, 200, JSON.stringify(out), 'application/json', { 'Content-Disposition': `attachment; filename="sonecomx-backup-${now().slice(0, 10)}.json"` }); }
  if (p === '/api/import' && req.method === 'POST') {
    if (!sess.admin) return send(res, 403, { error: 'Not allowed.' });
    const j = await json(req); const cols = j.collections || {}; let n = 0; backup();
    db.exec('BEGIN'); try { for (const [c, docs] of Object.entries(cols)) { if (!/^[\w.-]+$/.test(c)) continue; db.prepare('DELETE FROM docs WHERE col=?').run(c); for (const [id, d] of Object.entries(docs || {})) { qPut.run(c, id, JSON.stringify(d), now()); n++; } } db.exec('COMMIT'); } catch (e) { db.exec('ROLLBACK'); throw e; }
    if (!getDoc('staff', sess.staff)) putDoc('staff', sess.staff, { name: sess.name, role: 'Senior Supply Chain Manager', active: true, username: sess.staff, locations: [] });
    ensureLink(sess.staff); for (const c of Object.keys(cols)) emit(c, '*'); return send(res, 200, { ok: true, n });
  }
  if (p.startsWith('/api/')) return send(res, 404, { error: 'Unknown.' });
  return serveStatic(res, p === '/' ? 'index.html' : p.slice(1));
}

/* ---------- command line ---------- */
function importFile(file) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8')); const cols = j.collections || j; let n = 0;
  db.exec('BEGIN'); try { for (const [c, docs] of Object.entries(cols)) for (const [id, d] of Object.entries(docs)) { qPut.run(c, id, JSON.stringify(d), now()); n++; } db.exec('COMMIT'); } catch (e) { db.exec('ROLLBACK'); throw e; }
  console.log(`Imported ${n} documents in ${Object.keys(cols).length} collections.`);
}
function backup() { const f = path.join(DATA, 'backups', `app-${now().slice(0, 10)}.db`); if (fs.existsSync(f)) fs.unlinkSync(f); db.exec(`VACUUM INTO '${f.replace(/'/g, "''")}'`); const all = fs.readdirSync(path.join(DATA, 'backups')).filter(x => x.endsWith('.db')).sort(); all.slice(0, -14).forEach(x => fs.unlinkSync(path.join(DATA, 'backups', x))); console.log('Backup: ' + f); }
const [cmd, a1, a2] = process.argv.slice(2);
if (cmd === 'set-password') { if (!a1 || !a2) { console.log('Use: node server.js set-password <staff id> <password>'); process.exit(1); } const pw = makePw(a2); db.prepare('INSERT INTO accounts VALUES(?,?,?,?,?) ON CONFLICT(staff) DO UPDATE SET salt=excluded.salt, iter=excluded.iter, hash=excluded.hash, setAt=excluded.setAt').run(a1, pw.salt, pw.iter, pw.hash, pw.setAt); if (!getDoc('staff', a1)) console.log(`Note: no staff "${a1}" yet. Import the data first, or create the person in the app.`); console.log('Password set for ' + a1); process.exit(0); }
else if (cmd === 'import') { importFile(a1); process.exit(0); }
else if (cmd === 'backup') { backup(); process.exit(0); }
else {
  if (!getDoc('staff', CONF.admins[0])) { putDoc('staff', CONF.admins[0], { name: 'Administrator', role: 'Senior Supply Chain Manager', active: true, username: CONF.admins[0], locations: [] }); }
  setInterval(() => { db.prepare('DELETE FROM sessions WHERE expires < ?').run(now()); }, 36e5);
  let last = ''; setInterval(() => { const d = now().slice(0, 10); if (d !== last && new Date().getUTCHours() === 1) { last = d; try { backup(); } catch (e) { console.error(e); } } }, 6e5);
  http.createServer((req, res) => handle(req, res).catch(e => { console.error(e); try { send(res, 500, { error: String(e.message || e) }); } catch (x) {} })).listen(PORT, process.env.HOST || '127.0.0.1', () => console.log(`Sonecomx Supply Chain on port ${PORT}`));
}

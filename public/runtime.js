/* Server version of the app platform: gives the app the same data store, user and file calls it used inside Claude. */
(function () {
  const api = async (url, body) => {
    const r = await fetch(url, body === undefined ? { credentials: 'same-origin' } : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (r.status === 401) { location.href = '/login'; throw new Error('Sign in first.'); }
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || ('Error ' + r.status)); return j;
  };
  const docSnap = (id, data) => ({ id, exists: data != null, data: () => (data == null ? undefined : JSON.parse(JSON.stringify(data))) });
  const subs = new Set();
  function subscribe(col, run) { const s = { col, run }; subs.add(s); run(); return () => subs.delete(s); }
  let es = null, retry = 1000;
  function connect() {
    es = new EventSource('/api/events');
    es.onmessage = e => { retry = 1000; let list; try { list = JSON.parse(e.data); } catch (x) { return; } const cols = new Set(list.map(x => x[0])); subs.forEach(s => { if (cols.has(s.col)) s.run(); }); };
    es.onerror = () => { es.close(); setTimeout(() => { connect(); subs.forEach(s => s.run()); }, retry); retry = Math.min(retry * 2, 30000); };
  }
  function Query(col, q) { this.col = col; this.q = q || { where: [], orderBy: [], limit: 0 }; }
  Query.prototype.where = function (f, op, v) { return new Query(this.col, { ...this.q, where: this.q.where.concat([[f, op, v]]) }); };
  Query.prototype.orderBy = function (f, dir) { return new Query(this.col, { ...this.q, orderBy: this.q.orderBy.concat([[f, dir || 'asc']]) }); };
  Query.prototype.limit = function (n) { return new Query(this.col, { ...this.q, limit: n }); };
  Query.prototype.get = async function () { const j = await api('/api/db/query', { col: this.col, ...this.q }); const docs = j.docs.map(d => docSnap(d.id, d.data)); return { docs, empty: !docs.length, size: docs.length, forEach: f => docs.forEach(f) }; };
  Query.prototype.onSnapshot = function (next, err) { let busy = false, again = false; const run = async () => { if (busy) { again = true; return; } busy = true; try { next(await this.get()); } catch (e) { err && err(e); } busy = false; if (again) { again = false; run(); } }; return subscribe(this.col, run); };
  Query.prototype.add = async function (data) { const j = await api('/api/db/add', { col: this.col, data }); return { id: j.id }; };
  Query.prototype.doc = function (id) { return new Doc(this.col + '/' + (id || Math.random().toString(36).slice(2, 12))); };
  function Doc(path) { this.path = path; this.id = path.split('/').pop(); }
  Doc.prototype.get = async function () { const j = await api('/api/db/get?path=' + encodeURIComponent(this.path)); return docSnap(this.id, j.exists ? j.data : null); };
  Doc.prototype.set = function (data, opt) { return api('/api/db/set', { path: this.path, data, merge: !!(opt && opt.merge) }); };
  Doc.prototype.update = function (data) { return api('/api/db/set', { path: this.path, data, merge: true }); };
  Doc.prototype.delete = function () { return api('/api/db/delete', { path: this.path }); };
  Doc.prototype.onSnapshot = function (next, err) { const col = this.path.split('/')[0]; let busy = false; const run = async () => { if (busy) return; busy = true; try { next(await this.get()); } catch (e) { err && err(e); } busy = false; }; return subscribe(col, run); };
  const store = { collection: c => new Query(c), doc: p => new Doc(p) };
  let me = null;
  const user = { me: async () => me, canEdit: async () => !!me.admin, can: async () => true };
  const assets = { upload: async f => { const r = await fetch('/api/files', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': f.type || 'application/octet-stream', 'X-Name': encodeURIComponent(f.name || 'file') }, body: f }); if (!r.ok) throw new Error('Upload failed'); return r.json(); } };
  window.__srv = {
    logout: async () => { try { await fetch('/api/logout', { credentials: 'same-origin' }); } catch (e) {} location.href = '/login'; },
    changePassword: (o, n) => api('/api/password', { old: o, new: n }),
    backup: () => { location.href = '/api/backup'; }
  };
  window.claude = { use: async name => {
    if (name === 'db') { if (!me) me = await api('/api/me'); if (!es) connect(); return store; }
    if (name === 'user') { if (!me) me = await api('/api/me'); return user; }
    if (name === 'assets') return assets;
    throw new Error('Not available on this server');
  } };
})();

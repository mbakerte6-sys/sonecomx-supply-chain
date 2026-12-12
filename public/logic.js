/* Sonecomx Supply Chain app: shared logic (browser and node) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SCL = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const TZ = 'Africa/Douala';
  const DECISIONS = ['Order', 'Removed supplier out of stock', 'Removed other', 'Optimal not logical'];

  /* ---------- text helpers ---------- */
  const norm = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9%]+/g, ' ').trim();
  const clean = v => (v == null ? '' : typeof v === 'string' ? v.replace(/\s+\n/g, '\n').trim() : v);
  const str = v => (v == null ? '' : String(v).trim());
  const num = v => { if (v === '' || v == null) return null; const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : null; };
  const pid = v => { const s = str(v).toUpperCase().replace(/\s/g, ''); const m = s.match(/^([A-Z]{3})-?(\d{3})$/); return m ? m[1] + m[2] : null; };
  const isFormulaText = v => typeof v === 'string' && v.startsWith('=');

  function sheetRows(XLSX, wb, name) {
    const key = wb.SheetNames.find(n => norm(n) === norm(name));
    if (!key) return null;
    return XLSX.utils.sheet_to_json(wb.Sheets[key], { header: 1, defval: null, raw: true, blankrows: false });
  }
  function headerMap(row, spec) {
    const h = (row || []).map(norm); const out = {};
    for (const [k, alts] of Object.entries(spec)) {
      const list = Array.isArray(alts) ? alts : [alts];
      let i = -1;
      for (const a of list) { i = h.indexOf(norm(a)); if (i >= 0) break; }
      if (i < 0) for (const a of list) { i = h.findIndex(x => x && x.startsWith(norm(a))); if (i >= 0) break; }
      out[k] = i;
    }
    return out;
  }
  const pick = (row, i) => (i >= 0 ? row[i] : null);

  /* ---------- time helpers ---------- */
  const two = n => String(n).padStart(2, '0');
  function localParts(d, tz) {
    const f = new Intl.DateTimeFormat('en-GB', { timeZone: tz || TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false });
    const p = Object.fromEntries(f.formatToParts(d).map(x => [x.type, x.value]));
    const hour = p.hour === '24' ? '00' : p.hour;
    return { date: `${p.year}-${p.month}-${p.day}`, time: `${hour}:${p.minute}`, weekday: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday) };
  }
  const toMin = hhmm => { const m = String(hhmm || '').match(/(\d{1,2})[:h](\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : null; };
  const fromMin = m => `${two(Math.floor(m / 60) % 24)}:${two(m % 60)}`;
  function isoWeek(dateStr) {
    const d = new Date(dateStr + 'T12:00:00Z'); const day = (d.getUTCDay() + 6) % 7;
    d.setUTCDate(d.getUTCDate() - day + 3);
    const y = d.getUTCFullYear(); const jan4 = new Date(Date.UTC(y, 0, 4));
    const w = 1 + Math.round(((d - jan4) / 864e5 - 3 + ((jan4.getUTCDay() + 6) % 7)) / 7);
    return { year: y, week: w, key: `${y}_W${two(w)}` };
  }
  function weekDates(year, week) {
    const jan4 = new Date(Date.UTC(year, 0, 4)); const mon = new Date(jan4);
    mon.setUTCDate(jan4.getUTCDate() - ((jan4.getUTCDay() + 6) % 7) + (week - 1) * 7);
    const days = []; for (let i = 0; i < 7; i++) { const x = new Date(mon); x.setUTCDate(mon.getUTCDate() + i); days.push(x.toISOString().slice(0, 10)); }
    return days; // Monday .. Sunday
  }
  function addDays(dateStr, n) { const d = new Date(dateStr + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function excelDate(v) {
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Date.UTC(1899, 11, 30) + v * 864e5).toISOString().slice(0, 10);
    const s = str(v); let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return `${m[1]}-${m[2]}-${m[3]}`;
    m = s.match(/^(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})/); if (m) return `${m[3]}-${two(m[2])}-${two(m[1])}`;
    return null;
  }

  /* ---------- rule parsers ---------- */
  function parseDueRule(rule, frequency) {
    const s = str(rule); const times = [...s.matchAll(/(\d{1,2})[:h](\d{2})/g)].map(m => `${two(m[1])}:${m[2]}`);
    let remind = null; const rm = s.match(/(remind|rappel)[^\d]*(\d{1,2})[:h](\d{2})/i);
    if (rm) remind = `${two(rm[2])}:${rm[3]}`;
    const due = times.find(t => t !== remind) || times[0] || null;
    if (!remind && due) remind = fromMin(Math.max(0, toMin(due) - 60));
    let dayOfWeek = null;
    const dn = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const fr = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    dn.forEach((d, i) => { if (norm(s).includes(d) || norm(s).includes(fr[i])) dayOfWeek = i; });
    let dayOfMonth = null; const dm = s.match(/(\d{1,2})(st|nd|rd|th|e|er)?\s+(of|de|du)/i); if (dm) dayOfMonth = +dm[1];
    const f = norm(frequency);
    const schedule = f === 'daily' ? 'workdays' : f === 'weekly' ? 'weekly' : f === 'monthly' ? 'monthly' : (f === 'per event' || f === 'on request') ? 'event' : 'workdays';
    return { dueTime: due, remindTime: remind, schedule, dayOfWeek: dayOfWeek ?? (schedule === 'weekly' ? 1 : null), dayOfMonth: dayOfMonth ?? (schedule === 'monthly' ? 5 : null) };
  }
  function parseDuration(s) {
    const t = norm(s); const n = num((t.match(/\d+(\.\d+)?/) || [])[0]) || 0;
    if (/week|semaine/.test(t)) return { weeks: n || 1, minutes: null };
    if (/day|jour/.test(t)) return { minutes: n * 1440, weeks: null };
    if (/hour|heure|\bh\b/.test(t)) return { minutes: n * 60, weeks: null };
    if (/min/.test(t)) return { minutes: n, weeks: null };
    return { minutes: null, weeks: null };
  }

  /* ---------- chain workbook import ---------- */
  function parseChainWorkbook(XLSX, wb, fileName) {
    const warnings = [];
    const P = sheetRows(XLSX, wb, 'Processes');
    if (!P) throw new Error('Sheet "Processes" not found');
    const ph = headerMap(P[0], {
      id: 'Process ID', sector: 'Sector', valueChain: 'Value Chain', name: 'Process Name',
      customer: ['Customer / Stakeholder', 'Customer'], value: 'Value Delivered', owner: 'Owner (Role)', frequency: 'Frequency',
      start: 'Process Start', end: 'Process End', control: ['Start Control / Alert', 'Controls / Alerts', 'Start Control'],
      escalation: 'Escalation Rule', evidence: ['Report / Evidence', 'Report/evidence'], kpiRefs: 'KPI', reviewCycle: 'Review Cycle',
      handoffFrom: 'Handoff From', handoffTo: 'Handoff To', procStatus: ['Procedure Status', 'Procedure Document Status'],
      en: 'English Version', fr: 'French Version', flowchart: 'Flowchart', status: 'Status', notes: 'Notes'
    });
    if (ph.id < 0 || ph.name < 0) throw new Error('Columns "Process ID" and "Process Name" are required on the Processes sheet');
    const processes = []; const byId = {};
    P.slice(1).forEach((r, i) => {
      const id = pid(pick(r, ph.id)); if (!id) return;
      if (byId[id]) { warnings.push(`Duplicate process ID ${id}`); return; }
      const g = k => clean(pick(r, ph[k]));
      const p = {
        id, chain: id.slice(0, 3), order: i, sector: str(g('sector')), valueChain: str(g('valueChain')), name: str(g('name')),
        customer: str(g('customer')), value: str(g('value')), owner: str(g('owner')), frequency: str(g('frequency')),
        start: str(g('start')), end: str(g('end')), control: str(g('control')), escalation: str(g('escalation')),
        evidence: str(g('evidence')), kpiRefs: str(g('kpiRefs')), reviewCycle: str(g('reviewCycle')),
        handoffFrom: str(g('handoffFrom')), handoffTo: str(g('handoffTo')), procStatus: str(g('procStatus')) || 'Not started',
        en: str(g('en')) || 'No', fr: str(g('fr')) || 'No', flowchart: str(g('flowchart')) || 'No',
        status: str(g('status')) || 'Active', notes: str(g('notes')),
        subs: [], raci: {}, reports: [], kpis: [], alerts: [], checks: []
      };
      processes.push(p); byId[id] = p;
    });
    const parent = (childId, sheet) => {
      const m = str(childId).match(/^([A-Z]{3}-?\d{3})\./i); const p = m ? byId[pid(m[1])] : null;
      if (!p) warnings.push(`${sheet}: ${childId} has no matching process`);
      return p;
    };
    const S = sheetRows(XLSX, wb, 'Sub Processes');
    if (S) {
      const h = headerMap(S[0], { id: 'Sub Process ID', pid: 'Process ID', step: 'Step No', name: 'Sub Process Name', role: 'Role', site: 'Site / Zone', volume: 'Volume per Month', std: 'Standard Time', system: 'System', output: 'Output', notes: 'Notes' });
      S.slice(1).forEach(r => {
        const id = str(pick(r, h.id)); if (!id || !str(pick(r, h.name))) return;
        const p = byId[pid(pick(r, h.pid))] || parent(id, 'Sub Processes'); if (!p) return;
        p.subs.push({ id, step: num(pick(r, h.step)) ?? p.subs.length + 1, name: str(pick(r, h.name)), role: str(pick(r, h.role)), site: str(pick(r, h.site)), volume: num(pick(r, h.volume)), stdTime: num(pick(r, h.std)), system: str(pick(r, h.system)), output: str(pick(r, h.output)), notes: str(pick(r, h.notes)) });
      });
      processes.forEach(p => p.subs.sort((a, b) => a.step - b.step));
    } else warnings.push('Sheet "Sub Processes" not found');
    const roles = [];
    const RO = sheetRows(XLSX, wb, 'Roles');
    if (RO) {
      const h = headerMap(RO[0], { code: 'Role Code', name: 'Role Name', category: 'Category', reportsTo: 'Reports To', sites: 'Sites', headcount: 'Headcount', jd: 'Job Description Status' });
      RO.slice(1).forEach(r => { const name = str(pick(r, h.name)); if (!name || name.startsWith('Example')) return; roles.push({ code: str(pick(r, h.code)) || name.replace(/[^A-Z]/g, ''), name, category: str(pick(r, h.category)), reportsTo: str(pick(r, h.reportsTo)), sites: str(pick(r, h.sites)), headcount: num(pick(r, h.headcount)), jd: str(pick(r, h.jd)) || 'Not started' }); });
    } else warnings.push('Sheet "Roles" not found');
    const R = sheetRows(XLSX, wb, 'RACI');
    if (R) {
      const head = R[0] || []; const pidCol = head.findIndex(x => norm(x) === 'process id');
      const roleCols = head.map((x, i) => ({ i, name: str(x) })).filter(c => c.name && !isFormulaText(c.name) && !['process id', 'process name', 'a count'].includes(norm(c.name)));
      if (head.some(isFormulaText)) warnings.push('RACI headers are formulas without saved values: open and save the file in Excel, then import again');
      R.slice(1).forEach(r => {
        const p = byId[pid(pick(r, pidCol))]; if (!p) return;
        roleCols.forEach(c => { const v = str(r[c.i]).toUpperCase(); if (['R', 'A', 'C', 'I'].includes(v)) p.raci[c.name] = v; });
        if (Object.values(p.raci).filter(v => v === 'A').length !== 1 && Object.keys(p.raci).length) warnings.push(`RACI ${p.id}: needs exactly one A`);
      });
    }
    const RP = sheetRows(XLSX, wb, 'Reports');
    if (RP) {
      const h = headerMap(RP[0], { id: 'Report ID', name: 'Report Name', prep: 'Prepared By', rev: 'Reviewed By', freq: 'Frequency', due: 'Due Rule', remind: 'Reminder Before', esc: 'Escalate To', escAfter: 'Escalate After', format: 'Format', source: 'Source System' });
      RP.slice(1).forEach(r => {
        const id = str(pick(r, h.id)); if (!id || !str(pick(r, h.name))) return; const p = parent(id, 'Reports'); if (!p) return;
        const freq = str(pick(r, h.freq)); const due = parseDueRule(pick(r, h.due), freq);
        p.reports.push({ id, name: str(pick(r, h.name)), preparedBy: str(pick(r, h.prep)), reviewedBy: str(pick(r, h.rev)), frequency: freq, dueRule: str(pick(r, h.due)), remindBeforeDays: num(pick(r, h.remind)) || 0, escalateTo: str(pick(r, h.esc)), escalateAfterDays: num(pick(r, h.escAfter)) || 0, format: str(pick(r, h.format)), source: str(pick(r, h.source)), ...due, perLocation: false, kind: 'generic' });
      });
    }
    const K = sheetRows(XLSX, wb, 'KPIs');
    if (K) {
      const h = headerMap(K[0], { id: 'KPI ID', name: 'KPI Name', formula: 'Formula', unit: 'Unit', dir: 'Direction', target: 'Target', green: 'Green', amber: 'Amber', red: 'Red', freq: 'Frequency', source: 'Data Source', owner: 'Owner' });
      K.slice(1).forEach(r => { const id = str(pick(r, h.id)); if (!id || !str(pick(r, h.name))) return; const p = parent(id, 'KPIs'); if (!p) return; p.kpis.push({ id, name: str(pick(r, h.name)), formula: str(pick(r, h.formula)), unit: str(pick(r, h.unit)), direction: str(pick(r, h.dir)) || 'Higher is better', target: num(pick(r, h.target)), green: num(pick(r, h.green)), amber: num(pick(r, h.amber)), red: num(pick(r, h.red)), frequency: str(pick(r, h.freq)), source: str(pick(r, h.source)), owner: str(pick(r, h.owner)) }); });
    }
    const A = sheetRows(XLSX, wb, 'Alerts');
    if (A) {
      const h = headerMap(A[0], { id: 'Alert ID', trigger: 'Trigger', threshold: 'Threshold', notify: 'Notify', esc: 'Escalate To', escAfter: 'Escalate After', sev: 'Severity' });
      A.slice(1).forEach(r => { const id = str(pick(r, h.id)); if (!id || !str(pick(r, h.trigger))) return; const p = parent(id, 'Alerts'); if (!p) return; p.alerts.push({ id, trigger: str(pick(r, h.trigger)), threshold: str(pick(r, h.threshold)), notify: str(pick(r, h.notify)), escalateTo: str(pick(r, h.esc)), escalateAfter: str(pick(r, h.escAfter)), severity: str(pick(r, h.sev)) || 'Medium', enabled: true }); });
    }
    const C = sheetRows(XLSX, wb, 'Audit Checks');
    if (C) {
      const h = headerMap(C[0], { id: 'Check ID', what: 'What Is Checked', evidence: 'Evidence Used', pass: 'Pass Rule', freq: 'Frequency', sev: 'Severity', notify: 'Notify' });
      C.slice(1).forEach(r => { const id = str(pick(r, h.id)); if (!id || !str(pick(r, h.what))) return; const p = parent(id, 'Audit Checks'); if (!p) return; p.checks.push({ id, what: str(pick(r, h.what)), evidence: str(pick(r, h.evidence)), passRule: str(pick(r, h.pass)), frequency: str(pick(r, h.freq)) || 'Weekly', severity: str(pick(r, h.sev)) || 'Medium', notify: str(pick(r, h.notify)), enabled: true }); });
    }
    const lists = {}; const L = sheetRows(XLSX, wb, 'Lists');
    if (L) { const head = L[0] || []; head.slice(0, 12).forEach((n, i) => { if (!n) return; lists[str(n)] = L.slice(1).map(r => str(r[i])).filter(Boolean); }); }
    processes.forEach(enrichProcess);
    const sector = (processes.find(p => p.sector) || {}).sector || '';
    const chain = (processes[0] || {}).chain || '';
    return { chain: { code: chain, sector, fileName: fileName || '', roles, lists, processOrder: processes.map(p => p.id) }, processes, warnings };
  }

  /* Detect app behaviour from the text of reports, alerts and checks. Editable later in the app. */
  function enrichProcess(p) {
    const byName = n => p.reports.find(r => norm(n).includes(norm(r.name).split(' (')[0]) || norm(r.name).includes(norm(n)));
    p.reports.forEach(r => {
      const n = norm(r.name);
      if (/\baor\b|automatic order/.test(n)) { r.kind = 'decision'; r.decisions = DECISIONS.slice(); r.perLocation = true; r.perCategory = true; }
      if (/daily purchases/.test(n)) { r.kind = 'match'; r.matchWith = (p.reports.find(x => /\baor\b/.test(norm(x.name))) || {}).id || ''; r.matchDecision = 'Order'; }
    });
    p.alerts.forEach(a => {
      const t = norm(a.trigger + ' ' + a.threshold); const d = parseDuration(a.escalateAfter);
      a.escalateMinutes = d.minutes; a.escalateWeeks = d.weeks;
      if (/not uploaded|non charge|pas charge/.test(t)) { a.kind = 'report_late'; a.reportId = (byName(a.trigger.replace(/not uploaded/i, '')) || {}).id || ''; }
      else if (/removed supplier out of stock/.test(t)) { a.kind = 'decision'; a.decision = 'Removed supplier out of stock'; a.classFilter = /class a|category a/.test(t) ? 'A' : ''; }
      else if (/optimal not logical/.test(t)) { a.kind = 'decision'; a.decision = 'Optimal not logical'; a.classFilter = ''; }
      else if (/\bred\b/.test(t) && /k\d/.test(t)) { a.kind = 'kpi_red'; a.weeksInRow = d.weeks || 1; }
      else a.kind = 'manual';
    });
    p.checks.forEach(c => {
      const t = norm(c.what + ' ' + c.passRule); const ev = str(c.evidence).split(/[;,]/).map(s => s.trim()).filter(Boolean);
      c.reportId = ev.find(e => /\.R\d+$/i.test(e)) || '';
      if (/uploaded on time|uploaded before/.test(t)) c.method = 'upload_on_time';
      else if (/without a decision|has a decision/.test(t)) c.method = 'all_lines_decided';
      else if (/match/.test(t) && ev.length > 1) { c.method = 'order_match'; c.reportId = ev[ev.length - 1]; c.tolerance = 0; }
      else c.method = 'manual';
    });
    if (p.kpis.some(k => /30% and 130%/.test(k.formula))) {
      const cls = {}; p.kpis.forEach(k => { const m = k.name.match(/class\s+([ABC])\b/i); if (m) cls[m[1].toUpperCase()] = k.id; });
      const over = (p.kpis.find(k => /overstock/i.test(k.name)) || {}).id || '';
      p.kpiCalc = { type: 'stock_range', low: 0.3, high: 1.3, classKpi: cls, overKpi: over, excludeDecision: 'Removed supplier out of stock', decisionReport: (p.reports.find(r => r.kind === 'decision') || {}).id || '', feedDay: 6, feedTime: '10:00', feedRemind: '09:00', feedRole: 'Purchase Manager' };
    }
    return p;
  }

  /* ---------- generic upload parsing ---------- */
  const COLS = {
    code: ['Item Code', 'Code Article', 'Code Item', 'Item', 'Article', 'Code'],
    desc: ['Desc', 'Description', 'Designation', 'Item Name', 'Libelle'],
    location: ['Location', 'Agency', 'Branch', 'Agence', 'Depot', 'Magasin', 'Site', 'Warehouse'],
    qty: ['Order Qty', 'Qty to order', 'Quantity', 'Qty', 'Qte', 'Quantite', 'Qnt'],
    decision: ['Decision', 'Décision'],
    cls: ['ABC', 'Class', 'Classe'],
    supplier: ['Real Supplier', 'Supplier', 'Fournisseur'],
    po: ['PO', 'PO Number', 'Purchase Order', 'Bon de commande', 'Document'],
    date: ['Date', 'PO Date', 'Doc Date'],
    optimal: ['Optimal Stock', 'Optimal', 'Stock Optimal'],
    stock: ['Stock', 'Qty On Hand', 'On Hand', 'Stock Qty']
  };
  function findHeaderRow(rows) {
    let best = 0, score = -1;
    for (let i = 0; i < Math.min(rows.length, 15); i++) {
      const h = (rows[i] || []).map(norm); let s = 0;
      for (const alts of Object.values(COLS)) if (alts.some(a => h.includes(norm(a)))) s++;
      if (s > score) { score = s; best = i; }
    }
    return best;
  }
  function readTable(XLSX, wb, preferSheet) {
    const name = (preferSheet && wb.SheetNames.find(n => norm(n) === norm(preferSheet))) || wb.SheetNames[0];
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, defval: null, raw: true, blankrows: false });
    const hr = findHeaderRow(rows); const headers = (rows[hr] || []).map(x => str(x));
    const map = {}; const h = headers.map(norm);
    for (const [k, alts] of Object.entries(COLS)) {
      let i = -1; for (const a of alts) { i = h.indexOf(norm(a)); if (i >= 0) break; }
      map[k] = i;
    }
    if (map.stock >= 0 && map.stock === map.optimal) map.stock = -1;
    return { sheet: name, headers, map, rows: rows.slice(hr + 1).filter(r => r && r.some(v => v != null && v !== '')) };
  }

  /* Decision report (AOR). Returns compact lines and stats. */
  function buildDecisionUpload(table, opts) {
    const m = table.map; const allowed = (opts.decisions || DECISIONS).map(norm);
    const lines = []; const errors = [];
    table.rows.forEach((r, i) => {
      const code = str(pick(r, m.code)); if (!code) return;
      const loc = str(pick(r, m.location)) || opts.location || '';
      const raw = str(pick(r, m.decision)); const di = allowed.indexOf(norm(raw));
      const decision = di >= 0 ? (opts.decisions || DECISIONS)[di] : '';
      if (!decision) errors.push({ row: i + 1, code, value: raw });
      lines.push([code, loc, num(pick(r, m.qty)), decision, str(pick(r, m.cls)).toUpperCase().slice(0, 1), str(pick(r, m.desc)).slice(0, 60)]);
    });
    const count = d => lines.filter(l => l[3] === d).length;
    const stats = { lines: lines.length, undecided: lines.filter(l => !l[3]).length };
    (opts.decisions || DECISIONS).forEach(d => { stats['n_' + norm(d).replace(/ /g, '_')] = count(d); });
    return { cols: ['code', 'location', 'qty', 'decision', 'cls', 'desc'], lines, stats, errors: errors.slice(0, 50) };
  }
  /* AOR in the Sonecomx format: Status per line and Truck # for the lines to be ordered.
     lines: [code, store, qty, status, cls, desc, supplier, truck, load, weightKg, pctOpt, catCode, locCode] */
  const AOR_STATUS = ['To be ordered', 'OOS', 'No truck available', 'Not priority'];
  function aorStatus(v) {
    const n = norm(v); if (!n) return '';
    if (/no truck/.test(n)) return 'No truck available';
    if (/not prio/.test(n)) return 'Not priority';
    if (n === 'oos' || /out of stock|rupture/.test(n)) return 'OOS';
    if (/to be order|^order/.test(n)) return 'To be ordered';
    return '';
  }
  function buildAorUpload(table, opts) {
    opts = opts || {};
    const h = headerMap(table.headers, { supplier: 'Supplier', code: ['Item Code', 'Code'], desc: ['Description', 'Desc'], cls: ['Class', 'ABC'], cat: 'Category', loc: ['Locations', 'Location', 'Agency'],
      qty: ['Qnt to be ordered', 'Qty to be ordered', 'Quantity to order'], status: 'Status', load: 'Trucks', truck: ['Truck #', 'Truck', 'Truck No'], opt: ['Optimal Stock', 'Optimal'], stock: 'Stock', pct: '% from Optimal', wpc: 'Weight/PC', order: 'Order in PC' });
    if (h.truck >= 0 && h.truck === h.load) { const i = table.headers.map(norm).indexOf('truck #'); if (i >= 0) h.truck = i; }
    const lines = []; const errors = []; const other = []; const noTruck = [];
    table.rows.forEach((r, i) => {
      const code = str(pick(r, h.code)); if (!code) return;
      const locCode = str(pick(r, h.loc)); const store = (opts.whMap && opts.whMap[locCode.toUpperCase()]) || opts.store || locCode;
      const status = aorStatus(pick(r, h.status)); if (!status) errors.push({ row: i + 2, code, value: str(pick(r, h.status)) });
      const qty = num(pick(r, h.qty)); const wpc = num(pick(r, h.wpc)) || 0;
      const truck = str(pick(r, h.truck)); if (status === 'To be ordered' && !truck) noTruck.push(code);
      if (opts.store && norm(store) !== norm(opts.store)) other.push(code);
      lines.push([code, opts.store || store, qty, status, str(pick(r, h.cls)).toUpperCase().slice(0, 1), str(pick(r, h.desc)).slice(0, 70), str(pick(r, h.supplier)).slice(0, 40), truck,
        Math.round((num(pick(r, h.load)) || 0) * 10000) / 10000, Math.round((qty || 0) * wpc), Math.round((num(pick(r, h.pct)) || 0) * 1000) / 1000, str(pick(r, h.cat)).toUpperCase(), locCode]);
    });
    const stats = { lines: lines.length, undecided: errors.length };
    AOR_STATUS.forEach(st => { stats['n_' + norm(st).replace(/ /g, '_')] = lines.filter(l => l[3] === st).length; });
    stats.oosA = lines.filter(l => l[3] === 'OOS' && l[4] === 'A').length; stats.missingTruck = noTruck.length; stats.otherStore = other.length;
    const tr = {}; lines.filter(l => l[3] === 'To be ordered' && l[7]).forEach(l => { const k = l[7] + '|' + l[6]; const x = tr[k] = tr[k] || { truck: l[7], supplier: l[6], lines: 0, load: 0, weight: 0 }; x.lines++; x.load += l[8]; x.weight += l[9]; });
    const trucks = Object.values(tr).map(x => ({ ...x, load: Math.round(x.load * 100) / 100 })).sort((a, b) => (parseInt(a.truck.replace(/\D/g, ''), 10) || 0) - (parseInt(b.truck.replace(/\D/g, ''), 10) || 0) || a.supplier.localeCompare(b.supplier));
    const cats = [...new Set(lines.map(l => l[11]).filter(Boolean))];
    return { cols: ['code', 'location', 'qty', 'decision', 'cls', 'desc', 'supplier', 'truck', 'load', 'weight', 'pctOpt', 'cat', 'locCode'], lines, stats, trucks, cats, errors: errors.slice(0, 50), noTruck: noTruck.slice(0, 50), otherStore: other.slice(0, 50), found: h };
  }
  /* Weekly KPI file: Agency, Min/Opt WH, Item Code, Description, Category, Brand, Supplier, Class, Cost, Stock, Min, Opt */
  function parseKpiStock(table) {
    const h = headerMap(table.headers, { agency: ['Agency', 'Branch', 'Location'], code: ['Item Code', 'Code'], desc: ['Description', 'Desc'], cat: 'Category', cls: ['Class', 'ABC'], stock: ['Stock', 'Qty'], opt: ['Opt', 'Optimal', 'Optimal Stock'], min: 'Min', status: ['Status', 'Comments', 'Comment'] });
    if (h.agency < 0 || h.code < 0 || h.stock < 0 || h.opt < 0) throw new Error('Columns needed: Agency, Item Code, Class, Stock, Opt');
    const items = {}; const stock = new Map(); const cats = new Set(); const excluded = new Set(); let n = 0;
    table.rows.forEach(r => {
      const ag = str(pick(r, h.agency)); const code = str(pick(r, h.code)); if (!ag || !code) return; n++;
      (items[ag] = items[ag] || []).push([code, num(pick(r, h.opt)) || 0, str(pick(r, h.cls)).toUpperCase().slice(0, 1), str(pick(r, h.desc)).slice(0, 50)]);
      const k = norm(ag) + '|' + norm(code); stock.set(k, (stock.get(k) || 0) + (num(pick(r, h.stock)) || 0));
      if (/\boos\b|out of stock|rupture/i.test(str(pick(r, h.status)))) excluded.add(k);
      const c = str(pick(r, h.cat)).toUpperCase(); if (c) cats.add(c);
    });
    return { items, stock, cats: [...cats], lines: n, agencies: Object.keys(items), excluded, hasStatus: h.status >= 0 };
  }
  /* ---------- generic engine: templates, conditions, lines ---------- */
  const LINE_ALIAS = { code: 'item', location: 'store', decision: 'status', cls: 'class', pctOpt: 'pct', locCode: 'loc' };
  function lineObjs(cols, lines) { const ks = (cols || []).map(c => LINE_ALIAS[c] || c); return (lines || []).map(l => { const o = {}; ks.forEach((k, i) => { o[k] = l[i]; }); return o; }); }
  function valueOf(col, raw) {
    const v = str(raw); if (!v) return '';
    const vals = col.values || []; if (!vals.length) return v;
    const n = norm(v); const exact = vals.find(x => norm(x) === n); if (exact) return exact;
    for (const [k, target] of Object.entries(col.aliases || {})) { if (n === norm(k) || (k.length > 2 && n.includes(norm(k)))) return target; }
    return null;
  }
  /* table from readTable; tpl = { rowKey, columns:[{key,name,alts,type,required,values,aliases,fate,first,calc,map}], checks:[{when,need,msg}] } */
  function parseTemplate(table, tpl, ctx) {
    ctx = ctx || {}; const cols = tpl.columns || []; const spec = {}; cols.filter(c => !c.calc).forEach(c => { spec[c.key] = [c.name].concat(c.alts || []).filter(Boolean); });
    const h = headerMap(table.headers, spec);
    const missing = cols.filter(c => !c.calc && c.required && h[c.key] < 0).map(c => c.name);
    const rowKey = tpl.rowKey || (cols.find(c => c.required && !c.calc) || cols[0] || {}).key;
    const rows = [], errors = [], warnings = []; const counts = {};
    table.rows.forEach((r, i) => {
      if (rowKey && h[rowKey] >= 0 && !str(pick(r, h[rowKey]))) return;
      const o = {}; let bad = false;
      cols.filter(c => !c.calc).forEach(c => {
        if (h[c.key] < 0) { o[c.key] = c.type === 'number' ? null : ''; return; }
        const raw = pick(r, h[c.key]);
        if (c.type === 'number') { o[c.key] = num(raw); return; }
        let v = valueOf(c, raw);
        if (v === null) { errors.push({ row: i + 2, col: c.name, value: str(raw), msg: 'not allowed' }); bad = true; v = ''; }
        if (v && c.first) v = v.toUpperCase().slice(0, 1);
        if (v && c.map === 'store' && ctx.whMap) { const st = ctx.whMap[v.toUpperCase()] || v; o._store = st; }
        if (c.required && !v && !bad) { errors.push({ row: i + 2, col: c.name, value: '', msg: 'empty' }); bad = true; }
        o[c.key] = v;
      });
      cols.filter(c => c.calc).forEach(c => { const [a, b] = String(c.calc).split('*').map(x => x.trim()); const va = num(o[a]), vb = b ? num(o[b]) : 1; o[c.key] = va == null || vb == null ? null : Math.round(va * vb * 100) / 100; });
      (tpl.checks || []).forEach(ch => { if (matchConds(o, ch.when, tpl) && !str(o[colKey(ch.need, o, tpl)])) warnings.push({ row: i + 2, msg: ch.msg || ('missing ' + ch.need), item: o[rowKey] }); });
      if (ctx.store && o._store && norm(o._store) !== norm(ctx.store)) warnings.push({ row: i + 2, msg: 'other store', item: o[rowKey] });
      cols.filter(c => c.count).forEach(c => { const cc = counts[c.key] = counts[c.key] || {}; cc[o[c.key] || ''] = (cc[o[c.key] || ''] || 0) + 1; });
      rows.push(o);
    });
    return { rows, errors: errors.slice(0, 200), errorCount: errors.length, warnings: warnings.slice(0, 200), warningCount: warnings.length, missing, counts, found: h };
  }
  /* conditions: [{col, op, value}] or text "Status = OOS; Class = A; Truck notempty; Status in A, B" */
  function parseConds(text) {
    if (Array.isArray(text)) return text; const out = [];
    String(text || '').split(';').map(x => x.trim()).filter(Boolean).forEach(p => {
      let m = p.match(/^(.+?)\s+(not empty|notempty|is empty|empty)$/i); if (m) { out.push({ col: m[1].trim(), op: /not/i.test(m[2]) ? 'notempty' : 'empty' }); return; }
      m = p.match(/^(.+?)\s+in\s+(.+)$/i); if (m) { out.push({ col: m[1].trim(), op: 'in', value: m[2].split(',').map(x => x.trim()).filter(Boolean) }); return; }
      m = p.match(/^(.+?)\s*(!=|>=|<=|=|>|<)\s*(.*)$/); if (m) out.push({ col: m[1].trim(), op: m[2], value: m[3].trim() });
    });
    return out;
  }
  function condText(conds) { return (conds || []).map(c => c.op === 'in' ? `${c.col} in ${(c.value || []).join(', ')}` : c.op === 'empty' || c.op === 'notempty' ? `${c.col} ${c.op === 'empty' ? 'empty' : 'not empty'}` : `${c.col} ${c.op} ${c.value}`).join('; '); }
  function colKey(name, o, tpl) { const n = norm(name); const t = tpl && (tpl.columns || []).find(c => norm(c.key) === n || norm(c.name) === n || (c.alts || []).some(x => norm(x) === n)); if (t) return t.key; return Object.keys(o || {}).find(x => norm(x) === n) || name; }
  function matchConds(o, conds, tpl) {
    return parseConds(conds).every(c => { const k = colKey(c.col, o, tpl); const v = o[k];
      if (c.op === 'empty') return v == null || v === ''; if (c.op === 'notempty') return !(v == null || v === '');
      if (c.op === 'in') return (c.value || []).some(x => norm(x) === norm(v));
      if (['>', '<', '>=', '<='].includes(c.op)) { const a = num(v), b = num(c.value); if (a == null || b == null) return false; return c.op === '>' ? a > b : c.op === '<' ? a < b : c.op === '>=' ? a >= b : a <= b; }
      const eq = norm(v) === norm(c.value); return c.op === '!=' ? !eq : eq; });
  }
  function groupRows(rows, keys) { const g = new Map(); rows.forEach(r => { const k = keys.map(x => str(r[x])).join('|'); if (!g.has(k)) g.set(k, []); g.get(k).push(r); }); return g; }

  /* Match report (Daily Purchases) against decision lines of the same day. */
  function buildMatchLines(table, opts) {
    const m = table.map; const lines = [];
    table.rows.forEach(r => { const code = str(pick(r, m.code)); if (!code) return; lines.push([code, str(pick(r, m.location)) || opts.location || '', num(pick(r, m.qty)), str(pick(r, m.po)), str(pick(r, m.supplier)).slice(0, 40)]); });
    return { cols: ['code', 'location', 'qty', 'po', 'supplier'], lines };
  }
  function matchOrders(decisionLines, purchaseLines, decisionValue) {
    const key = (c, l) => norm(c) + '|' + norm(l);
    const bought = new Map(); purchaseLines.forEach(l => { const k = key(l[0], l[1]); bought.set(k, (bought.get(k) || 0) + (l[2] || 0)); });
    const anyLoc = new Set(purchaseLines.filter(l => !l[1]).map(l => norm(l[0])));
    const ordered = decisionLines.filter(l => l[3] === (decisionValue || 'Order'));
    const missing = []; let matched = 0;
    ordered.forEach(l => { if (bought.has(key(l[0], l[1])) || anyLoc.has(norm(l[0]))) matched++; else missing.push([l[0], l[1], l[2], l[5] || '']); });
    const orderKeys = new Set(ordered.map(l => key(l[0], l[1])));
    const extra = purchaseLines.filter(l => l[1] && !orderKeys.has(key(l[0], l[1]))).map(l => [l[0], l[1], l[2]]);
    return { ordered: ordered.length, matched, missing: missing.slice(0, 300), missingCount: missing.length, extra: extra.slice(0, 300), extraCount: extra.length, rate: ordered.length ? matched / ordered.length : null };
  }

  /* ---------- item parameters and weekly KPI ---------- */
  function parseItemParams(XLSX, wb) {
    const t = readTable(XLSX, wb, wb.SheetNames.find(n => norm(n) === 'details') || null);
    const m = t.map; const byAgency = {};
    t.rows.forEach(r => {
      const code = str(pick(r, m.code)); const ag = str(pick(r, m.location)); const opt = num(pick(r, m.optimal));
      if (!code || !ag) return;
      (byAgency[ag] = byAgency[ag] || []).push([code, opt || 0, str(pick(r, m.cls)).toUpperCase().slice(0, 1), str(pick(r, m.desc)).slice(0, 50)]);
    });
    return byAgency;
  }
  function parseStock(XLSX, wb) {
    const t = readTable(XLSX, wb, wb.SheetNames.find(n => norm(n) === 'stock') || null);
    const m = t.map; if (m.stock < 0) { const qi = t.headers.map(norm).indexOf('qty'); m.stock = qi; }
    const map = new Map();
    t.rows.forEach(r => { const code = str(pick(r, m.code)); const ag = str(pick(r, m.location)); if (!code || !ag) return; const k = norm(ag) + '|' + norm(code); map.set(k, (map.get(k) || 0) + (num(pick(r, m.stock)) || 0)); });
    return map;
  }
  function statusOf(pct, low, high) { return pct < low ? 'U' : pct > high ? 'O' : 'R'; }
  /* items: {agency: [[code, optimal, cls, desc]]}; stock: Map agency|code -> qty; excluded: Set agency|code */
  function computeWeek(items, stock, excluded, cfg) {
    const low = cfg.low ?? 0.3, high = cfg.high ?? 1.3; const rows = []; const k4 = []; const detail = {};
    for (const [ag, list] of Object.entries(items)) {
      const acc = {}; let tot = 0, over = 0; const det = [];
      list.forEach(([code, opt, cls, desc]) => {
        if (!(opt > 0)) return;
        const k = norm(ag) + '|' + norm(code);
        const q = stock.get(k) || 0; const pct = q / opt; const st = statusOf(pct, low, high);
        if (excluded && excluded.has(k)) { det.push([code, cls, opt, q, 'X', desc]); return; }
        const c = cls || '?'; const a = acc[c] = acc[c] || { total: 0, inRange: 0, under: 0, over: 0 };
        a.total++; tot++; if (st === 'R') a.inRange++; else if (st === 'U') a.under++; else { a.over++; over++; }
        det.push([code, cls, opt, q, st, desc]);
      });
      Object.entries(acc).sort().forEach(([c, a]) => rows.push({ agency: ag, cls: c, ...a, rate: a.total ? a.inRange / a.total : null, excluded: det.filter(d => d[4] === 'X' && d[1] === c).length }));
      k4.push({ agency: ag, total: tot, over, rate: tot ? over / tot : null });
      detail[ag] = det;
    }
    return { rows, k4, detail };
  }
  /* History from "Weekly data" sheet. Excludes comments RUPTURE as supplier out of stock. */
  function parseHistory(XLSX, wb, year, cfg) {
    const key = wb.SheetNames.find(n => norm(n) === 'weekly data'); if (!key) throw new Error('Sheet "Weekly data" not found');
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[key], { header: 1, defval: null, raw: true, blankrows: false });
    const h = headerMap(rows[0], { week: 'Week', agency: 'Agency', code: 'Item Code', desc: 'Desc', optimal: 'Optimal Stock', stock: 'Stock', abc: 'ABC', comments: 'Comments' });
    const weeks = {};
    rows.slice(1).forEach(r => {
      const wk = parseInt(String(pick(r, h.week)).replace(/[^0-9]/g, ''), 10); if (!wk) return;
      const w = weeks[wk] = weeks[wk] || { items: {}, stock: new Map(), excluded: new Set() };
      const ag = str(pick(r, h.agency)); const code = str(pick(r, h.code)); if (!ag || !code) return;
      (w.items[ag] = w.items[ag] || []).push([code, num(pick(r, h.optimal)) || 0, str(pick(r, h.abc)).toUpperCase().slice(0, 1), str(pick(r, h.desc)).slice(0, 50)]);
      const k = norm(ag) + '|' + norm(code); w.stock.set(k, num(pick(r, h.stock)) || 0);
      if (/rupture/i.test(str(pick(r, h.comments)))) w.excluded.add(k);
    });
    return Object.keys(weeks).map(Number).sort((a, b) => a - b).map(wk => {
      const res = computeWeek(weeks[wk].items, weeks[wk].stock, weeks[wk].excluded, cfg);
      const days = weekDates(year, wk);
      return { key: `${year}_W${two(wk)}`, year, week: wk, date: days[5], source: 'history', ...res };
    });
  }
  /* Three-band colour: higher is better: >= green is green, >= red limit is amber, below red limit is red. */
  function band(k, v) {
    if (v == null || !k) return '';
    const hi = !/lower/i.test(k.direction || ''); const g = k.green ?? k.target; const r = k.red ?? k.amber;
    if (hi) return v >= g ? 'g' : v >= r ? 'a' : 'r';
    return v <= g ? 'g' : v <= r ? 'a' : 'r';
  }

  /* ---------- schedule helpers ---------- */
  function isDue(report, dateStr, workdays) {
    const wd = new Date(dateStr + 'T12:00:00Z').getUTCDay();
    if (report.schedule === 'event') return false;
    if (report.schedule === 'weekly') return wd === (report.dayOfWeek ?? 1);
    if (report.schedule === 'monthly') return +dateStr.slice(8, 10) === (report.dayOfMonth || 5);
    return (workdays || [1, 2, 3, 4, 5, 6]).includes(wd);
  }
  function datesBetween(from, to) { const out = []; let d = from; while (d <= to) { out.push(d); d = addDays(d, 1); } return out; }

  /* ---------- audit checks ---------- */
  /* uploads: array of upload docs {reportId,date,location,onTime,stats,match} */
  function evaluateCheck(check, ctx) {
    const { uploads, from, to, locations, workdays, reports, holidays } = ctx;
    const rep = reports[check.reportId] || null;
    const ups = uploads.filter(u => u.reportId === check.reportId && u.date >= from && u.date <= to);
    if (check.method === 'upload_on_time') {
      if (!rep) return { status: 'n/a', detail: 'Report not set' };
      const days = datesBetween(from, to).filter(d => isDue(rep, d, workdays) && !(holidays || []).includes(d));
      const slots = ctx.slots || (rep.perLocation ? locations : ['']).map(l => ({ loc: l, cat: '' }));
      let expected = 0, onTime = 0, late = 0; const missing = [];
      days.forEach(d => slots.forEach(s => {
        if (s.days && !s.days.includes(new Date(d + 'T12:00:00Z').getUTCDay())) return;
        expected++; const u = ups.find(x => x.date === d && (!s.loc || norm(x.location) === norm(s.loc)) && norm(x.category || '') === norm(s.cat || ''));
        const lab = [s.loc, s.cat].filter(Boolean).join(' ');
        if (!u) missing.push(lab ? `${d} ${lab}` : d); else if (u.onTime) onTime++; else late++;
      }));
      return { status: missing.length || late ? 'fail' : 'pass', metric: expected ? onTime / expected : null, detail: `${onTime}/${expected} on time, ${late} late, ${missing.length} missing`, missing: missing.slice(0, 40) };
    }
    if (check.method === 'all_lines_decided') {
      const und = ups.reduce((s, u) => s + ((u.stats || {}).undecided || 0), 0); const tot = ups.reduce((s, u) => s + ((u.stats || {}).lines || 0), 0);
      if (!ups.length) return { status: 'n/a', detail: 'No upload in the period' };
      return { status: und ? 'fail' : 'pass', metric: tot ? 1 - und / tot : null, detail: `${und} of ${tot} lines without a decision` };
    }
    if (check.method === 'order_match') {
      const withMatch = ups.filter(u => u.match);
      if (!withMatch.length) return { status: 'n/a', detail: 'No matched report in the period' };
      const ord = withMatch.reduce((s, u) => s + u.match.ordered, 0); const mat = withMatch.reduce((s, u) => s + u.match.matched, 0);
      const rate = ord ? mat / ord : 1; const tol = check.tolerance || 0;
      return { status: rate >= 1 - tol ? 'pass' : 'fail', metric: rate, detail: `${mat}/${ord} lines decided Order found in the purchases` };
    }
    return { status: 'manual', detail: 'Manual check: record the result in the app' };
  }
  function periodFor(freq, today) {
    const f = norm(freq);
    if (f === 'monthly') { const d = today.slice(0, 8) + '01'; return { from: addDays(d, -1).slice(0, 8) + '01', to: addDays(d, -1) }; }
    if (f === 'daily') return { from: addDays(today, -1), to: addDays(today, -1) };
    return { from: addDays(today, -7), to: addDays(today, -1) };
  }

  return { TZ, DECISIONS, norm, str, num, pid, two, localParts, toMin, fromMin, isoWeek, weekDates, addDays, excelDate, parseDueRule, parseDuration,
    parseChainWorkbook, enrichProcess, readTable, buildDecisionUpload, LINE_ALIAS, lineObjs, parseTemplate, parseConds, condText, matchConds, colKey, groupRows, buildAorUpload, aorStatus, AOR_STATUS, parseKpiStock, buildMatchLines, matchOrders, parseItemParams, parseStock, computeWeek, parseHistory,
    band, isDue, datesBetween, evaluateCheck, periodFor };
});

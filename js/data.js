/* Single data layer. Every screen talks only to Data.*, so localStorage can be
   replaced by a real API later without touching the screens. */
window.Data = (() => {
  const KEY = 'cloudischool_demo_v1';
  const CONFIGS = {};
  (window.MODULES_CORE || []).concat(window.MODULES_ADMIN || []).forEach(c => CONFIGS[c.id] = c);
  let db = null;

  function cfg(id) {
    if (!CONFIGS[id]) throw new Error('Unknown module: ' + id);
    return CONFIGS[id];
  }

  function load() {
    if (db) return db;
    try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; }
    if (!db) { db = {}; seed(); persist(); }
    return db;
  }
  function persist() { localStorage.setItem(KEY, JSON.stringify(db)); }

  function seed() {
    db = { audit: [] };
    Object.values(CONFIGS).forEach(c => { db[c.id] = (c.seed || []).map(s => Object.assign({}, s)); });
    log('seeded', 'system', 'demo data', '');
  }

  function log(action, module, ref, note) {
    db.audit = db.audit || [];
    db.audit.unshift({
      time: new Date().toISOString().slice(0, 16).replace('T', ' '),
      action, module, ref: String(ref || ''), note: String(note || '')
    });
  }

  function nextId(id) {
    const rows = load()[id] || [];
    return rows.reduce((m, r) => Math.max(m, Number(r.id) || 0), 1000) + 1;
  }

  const api = {
    cfg,
    ids: () => Object.keys(CONFIGS),

    /* Read: list with search q, filter {key:val}, sort key/dir, page, perPage */
    list(id, opts) {
      const o = opts || {};
      let rows = (load()[id] || []).slice();
      if (o.q) {
        const q = String(o.q).toLowerCase();
        rows = rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(q)));
      }
      if (o.filterKey && o.filterVal) rows = rows.filter(r => String(r[o.filterKey]) === o.filterVal);
      const k = o.sortKey || 'id';
      const dir = o.sortDir === 'desc' ? -1 : 1;
      rows.sort((a, b) => (String(a[k]) > String(b[k]) ? 1 : -1) * dir);
      const per = o.perPage || 6;
      const page = Math.max(1, o.page || 1);
      return { rows: rows.slice((page - 1) * per, page * per), total: rows.length, page, per };
    },

    get(id, pk) {
      const row = (load()[id] || []).find(r => String(r.id) === String(pk));
      if (!row) throw new Error('Record not found');
      return row;
    },

    create(id, obj) {
      const c = cfg(id);
      if (c.readOnly) throw new Error('This module is read only.');
      const row = Object.assign({ id: nextId(id) }, obj);
      load()[id].push(row);
      log('create', id, row.id, firstLabel(c, row));
      persist();
      return row;
    },

    update(id, pk, patch) {
      const c = cfg(id);
      if (c.readOnly) throw new Error('This module is read only.');
      const row = this.get(id, pk);
      Object.assign(row, patch);
      log('update', id, row.id, firstLabel(c, row));
      persist();
      return row;
    },

    remove(id, pk) {
      const c = cfg(id);
      if (c.readOnly) throw new Error('This module is read only.');
      if (c.money) throw new Error('Financial records are never erased — use cancel() with a reason.');
      const rows = load()[id];
      const i = rows.findIndex(r => String(r.id) === String(pk));
      const [gone] = rows.splice(i, 1);
      log('delete', id, pk, firstLabel(c, gone));
      persist();
      return gone;
    },

    /* Cancel/Reverse for money modules: keep the record, mark it, store the reason. */
    cancel(id, pk, reason) {
      const c = cfg(id);
      if (!c.money) throw new Error('cancel() applies only to financial modules.');
      if (!reason || !reason.trim()) throw new Error('A reason is required.');
      const row = this.get(id, pk);
      row.status = /reversed/i.test(row.status || '') || row.status === 'Cancelled' ? row.status
        : (row.status === 'Unpaid' ? 'Cancelled' : 'Reversed');
      row.cancelReason = reason.trim();
      log('cancel', id, row.id, reason.trim());
      persist();
      return row;
    },

    exportJSON() { return JSON.stringify(load(), null, 2); },
    importJSON(text) {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object') throw new Error('Not a valid backup file.');
      db = parsed;
      persist();
    },
    resetDemo() { localStorage.removeItem(KEY); db = null; load(); }
  };

  function firstLabel(c, row) {
    const f = (c.fields || []).find(x => x.k !== 'id');
    return f && row ? String(row[f.k]) : '';
  }
  return api;
})();
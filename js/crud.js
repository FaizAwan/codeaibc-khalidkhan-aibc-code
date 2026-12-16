/* Generic CRUD screen engine: search, filter, sort, pagination, detail view,
   validated forms, confirm-before-delete, cancel-with-reason, empty states. */
window.Crud = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const fmt = v => (typeof v === 'number' ? v.toLocaleString('en-PK') : esc(v)) || '—';

  function toast(msg, isErr) {
    const t = document.createElement('div');
    t.className = 'toast' + (isErr ? ' err' : '');
    t.textContent = msg;
    document.getElementById('toastHost').appendChild(t);
    setTimeout(() => t.remove(), 3500);
  }

  function dialog(html) {
    const host = document.getElementById('modalHost');
    host.innerHTML = '<dialog open>' + html + '</dialog>';
    const d = host.querySelector('dialog');
    d.addEventListener('close', () => { host.innerHTML = ''; });
    return d;
  }

  /* ---------- form ---------- */
  function fieldInput(f, val) {
    const v = val == null ? '' : esc(val);
    if (f.t === 'select') {
      return '<select id="f_' + f.k + '" data-k="' + f.k + '">' +
        (f.o || []).map(o => '<option' + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>').join('') +
        '</select>';
    }
    if (f.t === 'textarea') return '<textarea id="f_' + f.k + '" data-k="' + f.k + '" rows="3">' + v + '</textarea>';
    return '<input id="f_' + f.k + '" data-k="' + f.k + '" type="' +
      (f.t === 'number' ? 'number' : f.t === 'date' ? 'date' : f.t === 'email' ? 'email' : 'text') + '" value="' + v + '">';
  }

  function validate(cfg, values) {
    const errs = {};
    cfg.fields.forEach(f => {
      const v = String(values[f.k] == null ? '' : values[f.k]).trim();
      if (f.r && !v) errs[f.k] = f.l + ' is required.';
      else if (v && f.t === 'number' && isNaN(Number(v))) errs[f.k] = f.l + ' must be a number.';
      else if (v && f.t === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) errs[f.k] = 'Enter a valid email.';
    });
    return errs;
  }

  function openForm(cfg, row, onSaved) {
    const editing = !!row;
    const d = dialog(
      '<h2>' + (editing ? 'Edit ' : 'New ') + esc(cfg.name) + '</h2>' +
      '<form id="crudForm" novalidate><div class="form-grid">' +
      cfg.fields.map(f =>
        '<div><label for="f_' + f.k + '">' + esc(f.l) + (f.r ? ' *' : '') + '</label>' +
        fieldInput(f, row ? row[f.k] : '') + '<div class="err" data-err="' + f.k + '"></div></div>').join('') +
      '</div><p style="color:var(--muted);font-size:.85rem">Demo only — never enter real passwords or card details.</p>' +
      '<div class="toolbar" style="margin-top:1rem">' +
      '<button class="btn btn-primary" type="submit">Save</button>' +
      '<button class="btn" type="button" data-close>Cancel</button></div></form>');
    d.querySelector('[data-close]').addEventListener('click', () => d.close());
    d.querySelector('#crudForm').addEventListener('submit', e => {
      e.preventDefault();
      const values = {};
      d.querySelectorAll('[data-k]').forEach(el => { values[el.dataset.k] = el.value; });
      const errs = validate(cfg, values);
      d.querySelectorAll('[data-err]').forEach(el => { el.textContent = errs[el.dataset.err] || ''; });
      if (Object.keys(errs).length) { toast('Please fix the highlighted fields.', true); return; }
      try {
        if (editing) Data.update(cfg.id, row.id, values);
        else Data.create(cfg.id, values);
        d.close();
        toast((editing ? 'Updated ' : 'Created ') + cfg.name + ' record.');
        onSaved();
      } catch (err) { toast(err.message, true); }
    });
  }

  /* ---------- detail ---------- */
  function openDetail(cfg, row) {
    dialog('<h2>' + esc(cfg.name) + ' details</h2><dl class="detail">' +
      cfg.fields.map(f => '<dt>' + esc(f.l) + '</dt><dd>' + fmt(row[f.k]) + '</dd>').join('') +
      (row.cancelReason ? '<dt>Cancel reason</dt><dd>' + esc(row.cancelReason) + '</dd>' : '') +
      '</dl><div class="toolbar" style="margin-top:1rem"><button class="btn" data-close>Close</button></div>')
      .querySelector('[data-close]').addEventListener('click', e => e.target.closest('dialog').close());
  }

  /* ---------- delete / cancel ---------- */
  function confirmDelete(cfg, row, onDone) {
    const d = dialog('<h2>Delete this record?</h2><p>' +
      esc(firstLabel(cfg, row)) + ' will be permanently removed from ' + esc(cfg.name) + '.</p>' +
      '<div class="toolbar"><button class="btn btn-danger" data-yes>Yes, delete</button>' +
      '<button class="btn" data-close>No, keep it</button></div>');
    d.querySelector('[data-close]').addEventListener('click', () => d.close());
    d.querySelector('[data-yes]').addEventListener('click', () => {
      try { Data.remove(cfg.id, row.id); d.close(); toast('Record deleted.'); onDone(); }
      catch (err) { toast(err.message, true); d.close(); }
    });
  }

  function confirmCancel(cfg, row, onDone) {
    const d = dialog('<h2>Cancel / reverse this record?</h2>' +
      '<p>Financial records are never erased. The record stays with status changed and your reason stored.</p>' +
      '<label for="reason">Reason *</label>' +
      '<input id="reason" style="width:100%;padding:.5rem;margin:.4rem 0 1rem" placeholder="e.g. entered twice by mistake">' +
      '<div class="err" id="reasonErr"></div>' +
      '<div class="toolbar"><button class="btn btn-danger" data-yes>Confirm</button>' +
      '<button class="btn" data-close>Back</button></div>');
    d.querySelector('[data-close]').addEventListener('click', () => d.close());
    d.querySelector('[data-yes]').addEventListener('click', () => {
      const reason = d.querySelector('#reason').value.trim();
      if (!reason) { d.querySelector('#reasonErr').textContent = 'A reason is required.'; return; }
      try { Data.cancel(cfg.id, row.id, reason); d.close(); toast('Record cancelled with reason.'); onDone(); }
      catch (err) { toast(err.message, true); }
    });
  }

  function firstLabel(cfg, row) {
    const f = cfg.fields[0];
    return row ? String(row[f.k]) : '';
  }

  /* ---------- module screen ---------- */
  function render(cfg, mount, state) {
    state = state || { q: '', filterVal: '', sortKey: 'id', sortDir: 'asc', page: 1 };
    const res = Data.list(cfg.id, {
      q: state.q, filterKey: cfg.filter, filterVal: state.filterVal,
      sortKey: state.sortKey, sortDir: state.sortDir, page: state.page, perPage: 6
    });
    const canWrite = !cfg.readOnly;
    const pages = Math.max(1, Math.ceil(res.total / res.per));

    mount.innerHTML =
      '<div class="toolbar">' +
      '<input id="q" type="search" placeholder="Search ' + esc(cfg.name) + '…" value="' + esc(state.q) + '" aria-label="Search">' +
      (cfg.filter ? '<select id="flt" aria-label="Filter"><option value="">All ' + esc(cfg.filter) + '</option>' +
        (cfg.fields.find(f => f.k === cfg.filter).o || []).map(o =>
          '<option' + (o === state.filterVal ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>' : '') +
      '<span style="flex:1"></span>' +
      '<button class="btn" id="printBtn">Print</button>' +
      (canWrite ? '<button class="btn btn-primary" id="addBtn">Add new</button>' : '') +
      '</div>' +
      (res.rows.length ? '<div class="table-wrap"><table><thead><tr>' +
        cfg.cols.map(k => '<th><button data-sort="' + k + '">' +
          esc((cfg.fields.find(f => f.k === k) || { l: k }).l) +
          (state.sortKey === k ? (state.sortDir === 'asc' ? ' ↑' : ' ↓') : '') + '</button></th>').join('') +
        '<th>Actions</th></tr></thead><tbody>' +
        res.rows.map(r => '<tr>' + cfg.cols.map(k => '<td>' + fmt(r[k]) + '</td>').join('') +
          '<td><button class="btn btn-sm" data-view="' + r.id + '">View</button> ' +
          (canWrite ? '<button class="btn btn-sm" data-edit="' + r.id + '">Edit</button> ' : '') +
          (canWrite ? (cfg.money
            ? '<button class="btn btn-sm btn-danger" data-cancel="' + r.id + '">Cancel</button>'
            : '<button class="btn btn-sm btn-danger" data-del="' + r.id + '">Delete</button>') : '') +
          '</td></tr>').join('') +
        '</tbody></table></div>' +
        '<div class="pager"><button class="btn btn-sm" id="prev" ' + (res.page <= 1 ? 'disabled' : '') + '>Previous</button>' +
        '<span>Page ' + res.page + ' of ' + pages + ' — ' + res.total + ' record' + (res.total === 1 ? '' : 's') + '</span>' +
        '<button class="btn btn-sm" id="next" ' + (res.page >= pages ? 'disabled' : '') + '>Next</button></div>'
        : '<div class="card empty"><p>No records yet.</p>' +
          (canWrite ? '<p><button class="btn btn-primary" id="addBtn2">Create the first record</button></p>' : '') + '</div>');

    const rerender = () => render(cfg, mount, state);
    const on = (sel, ev, fn) => (mount.querySelector(sel) || {}).addEventListener && mount.querySelector(sel).addEventListener(ev, fn);

    const qEl = mount.querySelector('#q');
    if (qEl) qEl.addEventListener('input', () => { state.q = qEl.value; state.page = 1; rerender(); mount.querySelector('#q').focus(); });
    const fltEl = mount.querySelector('#flt');
    if (fltEl) fltEl.addEventListener('change', () => { state.filterVal = fltEl.value; state.page = 1; rerender(); });
    mount.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.sort;
      if (state.sortKey === k) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      else { state.sortKey = k; state.sortDir = 'asc'; }
      rerender();
    }));
    const prev = mount.querySelector('#prev'), next = mount.querySelector('#next');
    if (prev) prev.addEventListener('click', () => { state.page--; rerender(); });
    if (next) next.addEventListener('click', () => { state.page++; rerender(); });
    mount.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () =>
      openDetail(cfg, Data.get(cfg.id, b.dataset.view))));
    mount.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () =>
      openForm(cfg, Data.get(cfg.id, b.dataset.edit), rerender)));
    mount.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () =>
      confirmDelete(cfg, Data.get(cfg.id, b.dataset.del), rerender)));
    mount.querySelectorAll('[data-cancel]').forEach(b => b.addEventListener('click', () =>
      confirmCancel(cfg, Data.get(cfg.id, b.dataset.cancel), rerender)));
    [mount.querySelector('#addBtn'), mount.querySelector('#addBtn2')].forEach(b =>
      b && b.addEventListener('click', () => openForm(cfg, null, rerender)));
    const pBtn = mount.querySelector('#printBtn');
    if (pBtn) pBtn.addEventListener('click', () => {
      const w = window.open('', '_blank');
      w.document.write('<title>' + esc(cfg.name) + ' report</title><style>body{font-family:sans-serif}table{border-collapse:collapse}td,th{border:1px solid #999;padding:6px}</style>' +
        '<h1>' + esc(cfg.name) + '</h1><p>Printed from CloudiSchool demo</p>' +
        mount.querySelector('table').outerHTML);
      w.document.close(); w.print();
    });
  }

  return { render, toast, dialog, esc };
})();
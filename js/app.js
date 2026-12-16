/* Shell: router, sidebar, dashboard (computed from data), public pages,
   SaaS screens, role switcher, export/import, DYNAMIC upgrade page. */
(() => {
  const CONFIGS = {};
  window.MODULES_CORE.concat(window.MODULES_ADMIN).forEach(c => CONFIGS[c.id] = c);
  const main = document.getElementById('main');
  const sidebar = document.getElementById('sidebar');
  const roleSwitch = document.getElementById('roleSwitch');
  let role = 'admin';
  const esc = Crud.esc;

  /* ---------- sidebar ---------- */
  const ROLE_MODULES = {
    admin: null, // all
    teacher: ['students', 'classes', 'subjects', 'timetable', 'homework', 'student-attendance', 'exams', 'marks', 'events'],
    student: ['students', 'timetable', 'homework', 'exams', 'marks', 'fee-challans', 'library', 'events'],
    parent: ['students', 'fee-challans', 'fee-payments', 'events', 'messages']
  };
  function buildSidebar() {
    const allowed = ROLE_MODULES[role];
    const groups = {};
    Object.values(CONFIGS).forEach(c => {
      if (allowed && !allowed.includes(c.id)) return;
      (groups[c.group] = groups[c.group] || []).push(c);
    });
    sidebar.innerHTML = '<h3>Menu</h3><a href="#/dashboard">Dashboard</a>' +
      '<a href="#/superadmin">Super admin</a>' +
      Object.keys(groups).map(g =>
        '<h3>' + esc(g) + '</h3>' + groups[g].map(c =>
          '<a href="#/m/' + c.id + '">' + esc(c.name) + '</a>').join('')).join('');
    highlight(location.hash);
  }
  function highlight(hash) {
    document.querySelectorAll('.sidebar a, .topnav a').forEach(a =>
      a.classList.toggle('active', a.getAttribute('href') === hash));
  }
  roleSwitch.addEventListener('change', () => { role = roleSwitch.value; buildSidebar(); Crud.toast('Viewing as ' + role + '.'); });
  document.getElementById('menuBtn').addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    document.getElementById('menuBtn').setAttribute('aria-expanded', open);
  });

  /* ---------- computed dashboard ---------- */
  function dashboard() {
    const students = Data.list('students', { perPage: 999 }).rows;
    const teachers = Data.list('teachers', { perPage: 999 }).rows;
    const classes = Data.list('classes', { perPage: 999 }).rows;
    const payments = Data.list('fee-payments', { perPage: 999 }).rows;
    const challans = Data.list('fee-challans', { perPage: 999 }).rows;
    const att = Data.list('student-attendance', { perPage: 999 }).rows;
    const marks = Data.list('marks', { perPage: 999 }).rows;
    const expenses = Data.list('expenses', { perPage: 999 }).rows;
    const collected = payments.filter(p => p.status === 'Paid').reduce((s, p) => s + Number(p.amount), 0);
    const pending = challans.filter(c => c.status === 'Unpaid').reduce((s, c) => s + Number(c.amount), 0);
    const present = att.filter(a => a.status === 'Present').length;
    const attPct = att.length ? Math.round(present / att.length * 100) : 0;
    const avgMarks = marks.length
      ? Math.round(marks.reduce((s, m) => s + Number(m.obtained) / Number(m.total) * 100, 0) / marks.length) : 0;
    const expTotal = expenses.filter(e => e.status === 'Recorded').reduce((s, e) => s + Number(e.amount), 0);
    const kpi = (v, l) => '<div class="kpi"><b>' + v + '</b><span>' + l + '</span></div>';
    main.innerHTML =
      '<div class="banner"><p>Do you want to make this DYNAMIC?</p>' +
      '<a class="btn" href="#/dynamic" style="background:#fff;color:var(--accent)">See the upgrade steps</a></div>' +
      '<h1>Dashboard</h1><p style="color:var(--muted)">All figures below are calculated live from the demo data.</p>' +
      '<div class="kpis">' +
      kpi(students.length, 'Students') + kpi(teachers.length, 'Teachers') + kpi(classes.length, 'Classes') +
      kpi('PKR ' + collected.toLocaleString('en-PK'), 'Fees collected') +
      kpi('PKR ' + pending.toLocaleString('en-PK'), 'Fees pending') +
      kpi(attPct + '%', 'Student attendance') +
      kpi(avgMarks + '%', 'Average exam score') +
      kpi('PKR ' + expTotal.toLocaleString('en-PK'), 'Expenses') +
      '</div>' +
      '<div class="card"><h2>Data tools</h2><div class="toolbar">' +
      '<button class="btn" id="exportBtn">Export JSON</button>' +
      '<label class="btn" for="importFile" style="margin:0">Import JSON</label>' +
      '<input type="file" id="importFile" accept="application/json" hidden>' +
      '<button class="btn" id="resetBtn">Reset demo data</button></div>' +
      '<p style="color:var(--muted);font-size:.9rem">Data lives only in this browser (localStorage).</p></div>';
    document.getElementById('exportBtn').addEventListener('click', () => {
      const blob = new Blob([Data.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'cloudischool-demo.json'; a.click();
      Crud.toast('Backup exported.');
    });
    document.getElementById('importFile').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const fr = new FileReader();
      fr.onload = () => { try { Data.importJSON(fr.result); Crud.toast('Data imported.'); dashboard(); } catch (err) { Crud.toast(err.message, true); } };
      fr.readAsText(file);
    });
    document.getElementById('resetBtn').addEventListener('click', () => {
      const d = Crud.dialog('<h2>Reset demo data?</h2><p>All your changes in this browser are replaced by the original sample data.</p>' +
        '<div class="toolbar"><button class="btn btn-danger" data-yes>Reset</button><button class="btn" data-close>Cancel</button></div>');
      d.querySelector('[data-close]').addEventListener('click', () => d.close());
      d.querySelector('[data-yes]').addEventListener('click', () => { Data.resetDemo(); d.close(); Crud.toast('Demo data restored.'); dashboard(); });
    });
  }

  /* ---------- public & SaaS pages ---------- */
  const pages = {
    home: () => page('<div class="hero"><h1>Run your whole school from one calm screen</h1>' +
      '<p class="lead">Students, classes, attendance, fees, exams and results — 33 modules in one place. This is a front-end demo; your data stays in this browser.</p>' +
      '<p><a class="btn btn-primary" href="#/dashboard">Open the dashboard</a> ' +
      '<a class="btn" href="#/pricing">See pricing</a></p></div>'),
    about: () => page('<h1>About</h1><p class="lead">CloudiSchool demo shows how a school management system looks and behaves: admissions to result cards, fee challans to payroll. It is built with plain HTML, CSS and JavaScript so you can open it by double-clicking index.html.</p>'),
    features: () => page('<h1>Features</h1><div class="grid3">' +
      ['Students & admissions', 'Classes, subjects, timetable', 'Attendance for students and staff', 'Exams, marks and result cards', 'Fee structures, challans and payments', 'Library, transport and hostel', 'Payroll and expenses', 'Audit log of every change'].map(f => '<div class="card"><h2 style="font-size:1.1rem">' + f + '</h2></div>').join('') + '</div>'),
    services: () => page('<h1>Services</h1><div class="grid3">' +
      ['Setup and data import for your school', 'Staff training on the modules', 'Report and result card printing', 'Backup of your data as JSON'].map(f => '<div class="card"><h2 style="font-size:1.1rem">' + f + '</h2></div>').join('') + '</div>'),
    pricing: () => page('<h1>Pricing</h1><div class="grid3">' +
      '<div class="card"><h2>Standard</h2><p class="price">PKR 6,000<span style="font-size:1rem"> /month</span></p><p>One branch, all 33 modules, email support.</p><a class="btn btn-primary" href="#/signup">Start free demo</a></div>' +
      '<div class="card"><h2>Multi-branch</h2><p class="price">PKR 12,000<span style="font-size:1rem"> /month</span></p><p>Up to 5 branches, consolidated reports.</p><a class="btn" href="#/signup">Start free demo</a></div></div>' +
      '<p style="color:var(--muted)">Demo only — no card details are collected.</p>'),
    contact: () => {
      page('<h1>Contact us</h1><div class="card"><form id="contactForm"><div class="form-grid">' +
        '<div><label for="cName">Your name *</label><input id="cName" required></div>' +
        '<div><label for="cEmail">Email *</label><input id="cEmail" type="email" required></div>' +
        '<div style="grid-column:1/-1"><label for="cMsg">Message *</label><textarea id="cMsg" rows="4" required></textarea></div>' +
        '</div><button class="btn btn-primary" style="margin-top:1rem">Send message</button></form></div>');
      document.getElementById('contactForm').addEventListener('submit', e => {
        e.preventDefault();
        try {
          Data.create('messages', {
            name: cName.value, email: cEmail.value, detail: cMsg.value
          });
          Crud.toast('Message saved — see it in Contact messages.');
          e.target.reset();
        } catch (err) { Crud.toast(err.message, true); }
      });
    },
    login: () => {
      page('<h1>Login</h1><div class="card"><p>This demo has no real passwords. Pick a role and press the button.</p>' +
        '<div class="form-grid"><div><label for="lRole">Role</label><select id="lRole">' +
        ['admin', 'teacher', 'student', 'parent'].map(r => '<option>' + r + '</option>').join('') + '</select></div></div>' +
        '<button class="btn btn-primary" id="lGo" style="margin-top:1rem">Sign in (demo)</button></div>');
      document.getElementById('lGo').addEventListener('click', () => {
        role = document.getElementById('lRole').value;
        roleSwitch.value = role; buildSidebar();
        Crud.toast('Signed in as ' + role + ' (demo).');
        location.hash = '#/dashboard';
      });
    },
    signup: () => {
      page('<h1>Sign up</h1><div class="card"><p>Demo sign up — nothing is sent anywhere and no password is stored.</p>' +
        '<div class="form-grid">' +
        '<div><label for="sSchool">School name *</label><input id="sSchool"></div>' +
        '<div><label for="sEmail">Email *</label><input id="sEmail" type="email"></div>' +
        '</div><div class="err" id="sErr"></div>' +
        '<button class="btn btn-primary" id="sGo" style="margin-top:1rem">Create demo tenant</button></div>');
      document.getElementById('sGo').addEventListener('click', () => {
        const school = sSchool.value.trim(), email = sEmail.value.trim();
        if (!school || !email.includes('@')) { sErr.textContent = 'School name and a valid email are required.'; return; }
        Data.create('tenants', { school, owner: email, status: 'Active' });
        Crud.toast('Demo tenant created — see it in Tenants.');
        location.hash = '#/dashboard';
      });
    },
    superadmin: () => {
      page('<h1>Super admin</h1><p style="color:var(--muted)">Platform-wide view. Totals come from the demo data.</p>');
      const tenants = Data.list('tenants', { perPage: 999 }).rows;
      const subs = Data.list('subscriptions', { perPage: 999 }).rows;
      const subPay = Data.list('subscription-payments', { perPage: 999 }).rows;
      main.innerHTML += '<div class="kpis">' +
        '<div class="kpi"><b>' + tenants.length + '</b><span>Tenants</span></div>' +
        '<div class="kpi"><b>' + subs.filter(s => s.status === 'Active').length + '</b><span>Active subscriptions</span></div>' +
        '<div class="kpi"><b>PKR ' + subPay.filter(p => p.status === 'Paid').reduce((s, p) => s + Number(p.amount), 0).toLocaleString('en-PK') + '</b><span>Subscription revenue</span></div>' +
        '</div><p style="margin-top:1rem"><a class="btn" href="#/m/tenants">Manage tenants</a> ' +
        '<a class="btn" href="#/m/plans">Manage plans</a> <a class="btn" href="#/m/audit">Audit log</a></p>';
    },
    dynamic: () => page('<h1>Do you want to make this DYNAMIC?</h1>' +
      '<div class="card"><p><b>Right now this is a static demo.</b> All data lives only in this browser (localStorage): refresh on another computer and it is not there. There are no real logins and only one user at a time.</p>' +
      '<h2>The next step: Python + PostgreSQL</h2><ol>' +
      '<li>Keep the screens — they already talk to one data layer (js/data.js), so we swap its inside for API calls.</li>' +
      '<li>Build a Flask app with a PostgreSQL database (tables for every module).</li>' +
      '<li>Add real logins with sessions and hashed passwords, one account per admin, teacher, student and parent.</li>' +
      '<li>Move every list/create/update/remove to server endpoints with validation.</li>' +
      '<li>Host it on a live server so many users work on the same data at once.</li>' +
      '<li>Keep the audit log on the server, written by the database, not the browser.</li>' +
      '</ol><p><a class="btn btn-primary" href="#/dashboard">Back to dashboard</a></p></div>')
  };
  function page(html) { main.innerHTML = html + ''; }

  /* ---------- router ---------- */
  function route() {
    const hash = location.hash || '#/home';
    highlight(hash);
    const parts = hash.replace('#/', '').split('/');
    if (parts[0] === 'm' && CONFIGS[parts[1]]) {
      main.innerHTML = '<h1>' + esc(CONFIGS[parts[1]].name) + '</h1>';
      Crud.render(CONFIGS[parts[1]], main.appendChild(document.createElement('div')), null);
    } else if (parts[0] === 'dashboard') dashboard();
    else if (pages[parts[0]]) pages[parts[0]]();
    else pages.home();
    main.focus();
    if (window.innerWidth <= 860) sidebar.classList.remove('open');
  }
  window.addEventListener('hashchange', route);
  buildSidebar();
  route();
})();
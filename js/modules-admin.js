/* Admin, finance and SaaS modules (20–33). money:1 = no delete, Cancel/Reverse with reason. readOnly: audit log. */
window.MODULES_ADMIN = [
  { id: 'certificates', name: 'Certificates', group: 'Operations',
    fields: [
      { k: 'student', l: 'Student', t: 'text', r: 1 },
      { k: 'type', l: 'Type', t: 'select', o: ['Leaving certificate', 'Character certificate', 'Bonafide'], r: 1 },
      { k: 'date', l: 'Issue date', t: 'date', r: 1 } ],
    cols: ['student', 'type', 'date'],
    seed: [ { student: 'Hamza Tariq', type: 'Bonafide', date: '2026-01-09' } ] },

  { id: 'events', name: 'Events & notices', group: 'Operations',
    fields: [
      { k: 'title', l: 'Title', t: 'text', r: 1 },
      { k: 'date', l: 'Date', t: 'date', r: 1 },
      { k: 'detail', l: 'Detail', t: 'textarea', r: 1 } ],
    cols: ['title', 'date'],
    seed: [
      { title: 'Parent-teacher meeting', date: '2026-01-25', detail: 'All parents are invited, 9am to 12pm.' },
      { title: 'Mid-term exams begin', date: '2026-02-10', detail: 'Date sheet is available from the office.' } ] },

  { id: 'expenses', name: 'Expenses', group: 'Finance', money: 1,
    fields: [
      { k: 'title', l: 'Expense', t: 'text', r: 1 },
      { k: 'date', l: 'Date', t: 'date', r: 1 },
      { k: 'amount', l: 'Amount (PKR)', t: 'number', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Recorded', 'Reversed'], r: 1 } ],
    cols: ['title', 'date', 'amount', 'status'],
    seed: [ { title: 'Electricity bill', date: '2026-01-05', amount: 28000, status: 'Recorded' } ] },

  { id: 'payroll', name: 'Payroll', group: 'Finance', money: 1,
    fields: [
      { k: 'staff', l: 'Staff member', t: 'text', r: 1 },
      { k: 'month', l: 'Month', t: 'text', r: 1 },
      { k: 'amount', l: 'Amount (PKR)', t: 'number', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Paid', 'Reversed'], r: 1 } ],
    cols: ['staff', 'month', 'amount', 'status'],
    seed: [ { staff: 'Mr. Adnan', month: 'December 2025', amount: 65000, status: 'Paid' } ] },

  { id: 'users', name: 'Users & roles', group: 'Admin',
    fields: [
      { k: 'name', l: 'Name', t: 'text', r: 1 },
      { k: 'email', l: 'Email', t: 'email', r: 1 },
      { k: 'role', l: 'Role', t: 'select', o: ['admin', 'teacher', 'student', 'parent'], r: 1 } ],
    cols: ['name', 'email', 'role'],
    filter: 'role',
    seed: [
      { name: 'Principal Office', email: 'principal@demo.school', role: 'admin' },
      { name: 'Mr. Adnan', email: 'adnan@demo.school', role: 'teacher' } ] },

  { id: 'branches', name: 'Branches', group: 'Admin',
    fields: [
      { k: 'name', l: 'Branch name', t: 'text', r: 1 },
      { k: 'city', l: 'City', t: 'text', r: 1 } ],
    cols: ['name', 'city'],
    seed: [ { name: 'Main campus', city: 'Lahore' } ] },

  { id: 'settings', name: 'Settings', group: 'Admin',
    fields: [
      { k: 'schoolName', l: 'School name', t: 'text', r: 1 },
      { k: 'session', l: 'Academic session', t: 'text', r: 1 },
      { k: 'currency', l: 'Currency label', t: 'text', r: 1 } ],
    cols: ['schoolName', 'session', 'currency'],
    seed: [ { schoolName: 'Demo Public School', session: '2025–26', currency: 'PKR' } ] },

  { id: 'notifications', name: 'Notifications', group: 'Admin',
    fields: [
      { k: 'title', l: 'Title', t: 'text', r: 1 },
      { k: 'audience', l: 'Audience', t: 'select', o: ['All', 'Teachers', 'Students', 'Parents'], r: 1 },
      { k: 'detail', l: 'Detail', t: 'textarea', r: 1 } ],
    cols: ['title', 'audience'],
    seed: [ { title: 'Winter sports day', audience: 'All', detail: 'Sports day is on 30 January.' } ] },

  { id: 'audit', name: 'Audit log', group: 'Admin', readOnly: 1,
    fields: [
      { k: 'time', l: 'Time', t: 'text', r: 1 },
      { k: 'action', l: 'Action', t: 'text', r: 1 },
      { k: 'module', l: 'Module', t: 'text', r: 1 },
      { k: 'ref', l: 'Reference', t: 'text' },
      { k: 'note', l: 'Note', t: 'text' } ],
    cols: ['time', 'action', 'module', 'ref', 'note'],
    seed: [ { time: '2026-01-01 09:00', action: 'seeded', module: 'system', ref: 'demo data', note: 'Sample data loaded' } ] },

  { id: 'messages', name: 'Contact messages', group: 'Admin',
    fields: [
      { k: 'name', l: 'From', t: 'text', r: 1 },
      { k: 'email', l: 'Email', t: 'email', r: 1 },
      { k: 'detail', l: 'Message', t: 'textarea', r: 1 } ],
    cols: ['name', 'email'],
    seed: [] },

  { id: 'tenants', name: 'Tenants', group: 'SaaS',
    fields: [
      { k: 'school', l: 'School', t: 'text', r: 1 },
      { k: 'owner', l: 'Owner', t: 'text', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Active', 'Suspended'], r: 1 } ],
    cols: ['school', 'owner', 'status'],
    seed: [ { school: 'Demo Public School', owner: 'Principal Office', status: 'Active' } ] },

  { id: 'plans', name: 'Plans', group: 'SaaS',
    fields: [
      { k: 'name', l: 'Plan', t: 'text', r: 1 },
      { k: 'price', l: 'Price (PKR / month)', t: 'number', r: 1 },
      { k: 'detail', l: 'Detail', t: 'text' } ],
    cols: ['name', 'price', 'detail'],
    seed: [
      { name: 'Standard', price: 6000, detail: 'One branch, all 33 modules' },
      { name: 'Multi-branch', price: 12000, detail: 'Up to 5 branches' } ] },

  { id: 'subscriptions', name: 'Subscriptions', group: 'SaaS', money: 1,
    fields: [
      { k: 'tenant', l: 'Tenant', t: 'text', r: 1 },
      { k: 'plan', l: 'Plan', t: 'text', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Active', 'Cancelled'], r: 1 } ],
    cols: ['tenant', 'plan', 'status'],
    seed: [ { tenant: 'Demo Public School', plan: 'Standard', status: 'Active' } ] },

  { id: 'subscription-payments', name: 'Subscription payments', group: 'SaaS', money: 1,
    fields: [
      { k: 'tenant', l: 'Tenant', t: 'text', r: 1 },
      { k: 'month', l: 'Month', t: 'text', r: 1 },
      { k: 'amount', l: 'Amount (PKR)', t: 'number', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Paid', 'Reversed'], r: 1 } ],
    cols: ['tenant', 'month', 'amount', 'status'],
    seed: [ { tenant: 'Demo Public School', month: 'January 2026', amount: 6000, status: 'Paid' } ] }
];
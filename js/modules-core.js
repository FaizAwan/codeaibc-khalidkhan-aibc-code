/* Core school modules (1–19): config drives the generic CRUD engine.
   fields: k=key, l=label, t=type(text|number|date|select|email|textarea), o=select options, r=required */
window.MODULES_CORE = [
  { id: 'students', name: 'Students', group: 'People',
    fields: [
      { k: 'name', l: 'Full name', t: 'text', r: 1 },
      { k: 'class', l: 'Class', t: 'select', o: ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'], r: 1 },
      { k: 'section', l: 'Section', t: 'select', o: ['A', 'B'] },
      { k: 'rollNo', l: 'Roll no', t: 'number', r: 1 },
      { k: 'guardian', l: 'Guardian', t: 'text' },
      { k: 'phone', l: 'Phone', t: 'text' } ],
    cols: ['name', 'class', 'section', 'rollNo', 'guardian'],
    filter: 'class',
    seed: [
      { name: 'Ayesha Khan', class: 'Class 9', section: 'A', rollNo: 901, guardian: 'Imran Khan', phone: '0300-1234567' },
      { name: 'Bilal Ahmed', class: 'Class 9', section: 'B', rollNo: 902, guardian: 'Sara Ahmed', phone: '0301-2345678' },
      { name: 'Hamza Tariq', class: 'Class 10', section: 'A', rollNo: 1001, guardian: 'Tariq Mehmood', phone: '0302-3456789' },
      { name: 'Zainab Ali', class: 'Class 8', section: 'A', rollNo: 801, guardian: 'Nadia Ali', phone: '0303-4567890' } ] },

  { id: 'parents', name: 'Parents', group: 'People',
    fields: [
      { k: 'name', l: 'Parent name', t: 'text', r: 1 },
      { k: 'student', l: 'Student', t: 'text', r: 1 },
      { k: 'relation', l: 'Relation', t: 'select', o: ['Father', 'Mother', 'Guardian'] },
      { k: 'phone', l: 'Phone', t: 'text', r: 1 } ],
    cols: ['name', 'student', 'relation', 'phone'],
    seed: [
      { name: 'Imran Khan', student: 'Ayesha Khan', relation: 'Father', phone: '0300-1234567' },
      { name: 'Sara Ahmed', student: 'Bilal Ahmed', relation: 'Mother', phone: '0301-2345678' } ] },

  { id: 'admissions', name: 'Admissions', group: 'People',
    fields: [
      { k: 'name', l: 'Applicant', t: 'text', r: 1 },
      { k: 'classApplied', l: 'Class applied', t: 'text', r: 1 },
      { k: 'date', l: 'Date', t: 'date', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Pending', 'Interview', 'Admitted', 'Rejected'], r: 1 } ],
    cols: ['name', 'classApplied', 'date', 'status'],
    filter: 'status',
    seed: [
      { name: 'Fatima Noor', classApplied: 'Class 6', date: '2026-01-10', status: 'Pending' },
      { name: 'Usman Raza', classApplied: 'Class 7', date: '2026-01-12', status: 'Interview' } ] },

  { id: 'classes', name: 'Classes & sections', group: 'Academics',
    fields: [
      { k: 'name', l: 'Class name', t: 'text', r: 1 },
      { k: 'section', l: 'Section', t: 'text', r: 1 },
      { k: 'teacher', l: 'Class teacher', t: 'text' } ],
    cols: ['name', 'section', 'teacher'],
    seed: [
      { name: 'Class 9', section: 'A', teacher: 'Mr. Adnan' },
      { name: 'Class 9', section: 'B', teacher: 'Ms. Farah' },
      { name: 'Class 10', section: 'A', teacher: 'Mr. Adnan' } ] },

  { id: 'subjects', name: 'Subjects', group: 'Academics',
    fields: [
      { k: 'name', l: 'Subject', t: 'text', r: 1 },
      { k: 'class', l: 'Class', t: 'text', r: 1 },
      { k: 'teacher', l: 'Teacher', t: 'text' } ],
    cols: ['name', 'class', 'teacher'],
    seed: [
      { name: 'Mathematics', class: 'Class 9', teacher: 'Mr. Adnan' },
      { name: 'English', class: 'Class 9', teacher: 'Ms. Farah' },
      { name: 'Physics', class: 'Class 10', teacher: 'Mr. Waqas' } ] },

  { id: 'teachers', name: 'Teachers', group: 'People',
    fields: [
      { k: 'name', l: 'Name', t: 'text', r: 1 },
      { k: 'subject', l: 'Subject', t: 'text', r: 1 },
      { k: 'phone', l: 'Phone', t: 'text' },
      { k: 'salary', l: 'Monthly salary (PKR)', t: 'number', r: 1 } ],
    cols: ['name', 'subject', 'phone', 'salary'],
    seed: [
      { name: 'Mr. Adnan', subject: 'Mathematics', phone: '0311-1111111', salary: 65000 },
      { name: 'Ms. Farah', subject: 'English', phone: '0312-2222222', salary: 60000 },
      { name: 'Mr. Waqas', subject: 'Physics', phone: '0313-3333333', salary: 70000 } ] },

  { id: 'timetable', name: 'Timetable', group: 'Academics',
    fields: [
      { k: 'class', l: 'Class', t: 'text', r: 1 },
      { k: 'day', l: 'Day', t: 'select', o: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], r: 1 },
      { k: 'period', l: 'Period', t: 'text', r: 1 },
      { k: 'subject', l: 'Subject', t: 'text', r: 1 } ],
    cols: ['class', 'day', 'period', 'subject'],
    seed: [
      { class: 'Class 9', day: 'Mon', period: '1', subject: 'Mathematics' },
      { class: 'Class 9', day: 'Mon', period: '2', subject: 'English' } ] },

  { id: 'student-attendance', name: 'Student attendance', group: 'Attendance',
    fields: [
      { k: 'student', l: 'Student', t: 'text', r: 1 },
      { k: 'date', l: 'Date', t: 'date', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Present', 'Absent', 'Leave'], r: 1 } ],
    cols: ['student', 'date', 'status'],
    filter: 'status',
    seed: [
      { student: 'Ayesha Khan', date: '2026-01-15', status: 'Present' },
      { student: 'Bilal Ahmed', date: '2026-01-15', status: 'Present' },
      { student: 'Hamza Tariq', date: '2026-01-15', status: 'Absent' },
      { student: 'Zainab Ali', date: '2026-01-15', status: 'Present' },
      { student: 'Ayesha Khan', date: '2026-01-16', status: 'Present' },
      { student: 'Bilal Ahmed', date: '2026-01-16', status: 'Leave' } ] },

  { id: 'staff-attendance', name: 'Staff attendance', group: 'Attendance',
    fields: [
      { k: 'staff', l: 'Staff member', t: 'text', r: 1 },
      { k: 'date', l: 'Date', t: 'date', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Present', 'Absent', 'Leave'], r: 1 } ],
    cols: ['staff', 'date', 'status'],
    seed: [
      { staff: 'Mr. Adnan', date: '2026-01-15', status: 'Present' },
      { staff: 'Ms. Farah', date: '2026-01-15', status: 'Present' } ] },

  { id: 'homework', name: 'Homework', group: 'Academics',
    fields: [
      { k: 'class', l: 'Class', t: 'text', r: 1 },
      { k: 'subject', l: 'Subject', t: 'text', r: 1 },
      { k: 'dueDate', l: 'Due date', t: 'date', r: 1 },
      { k: 'detail', l: 'Details', t: 'textarea', r: 1 } ],
    cols: ['class', 'subject', 'dueDate'],
    seed: [
      { class: 'Class 9', subject: 'Mathematics', dueDate: '2026-01-20', detail: 'Exercise 4.2, questions 1 to 10.' } ] },

  { id: 'exams', name: 'Exams', group: 'Exams',
    fields: [
      { k: 'title', l: 'Exam title', t: 'text', r: 1 },
      { k: 'class', l: 'Class', t: 'text', r: 1 },
      { k: 'date', l: 'Date', t: 'date', r: 1 },
      { k: 'totalMarks', l: 'Total marks', t: 'number', r: 1 } ],
    cols: ['title', 'class', 'date', 'totalMarks'],
    seed: [
      { title: 'Mid-term Mathematics', class: 'Class 9', date: '2026-02-10', totalMarks: 100 },
      { title: 'Mid-term English', class: 'Class 9', date: '2026-02-12', totalMarks: 100 } ] },

  { id: 'marks', name: 'Marks & result cards', group: 'Exams',
    fields: [
      { k: 'student', l: 'Student', t: 'text', r: 1 },
      { k: 'exam', l: 'Exam', t: 'text', r: 1 },
      { k: 'subject', l: 'Subject', t: 'text', r: 1 },
      { k: 'obtained', l: 'Marks obtained', t: 'number', r: 1 },
      { k: 'total', l: 'Total marks', t: 'number', r: 1 } ],
    cols: ['student', 'exam', 'subject', 'obtained', 'total'],
    seed: [
      { student: 'Ayesha Khan', exam: 'Mid-term Mathematics', subject: 'Mathematics', obtained: 82, total: 100 },
      { student: 'Bilal Ahmed', exam: 'Mid-term Mathematics', subject: 'Mathematics', obtained: 67, total: 100 },
      { student: 'Ayesha Khan', exam: 'Mid-term English', subject: 'English', obtained: 88, total: 100 } ] },

  { id: 'fee-structures', name: 'Fee structures', group: 'Fees',
    fields: [
      { k: 'class', l: 'Class', t: 'text', r: 1 },
      { k: 'monthlyFee', l: 'Monthly fee (PKR)', t: 'number', r: 1 },
      { k: 'admissionFee', l: 'Admission fee (PKR)', t: 'number' } ],
    cols: ['class', 'monthlyFee', 'admissionFee'],
    seed: [
      { class: 'Class 9', monthlyFee: 4500, admissionFee: 8000 },
      { class: 'Class 10', monthlyFee: 5000, admissionFee: 8000 } ] },

  { id: 'fee-challans', name: 'Fee challans', group: 'Fees', money: 1,
    fields: [
      { k: 'student', l: 'Student', t: 'text', r: 1 },
      { k: 'month', l: 'Month', t: 'text', r: 1 },
      { k: 'amount', l: 'Amount (PKR)', t: 'number', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Unpaid', 'Paid', 'Cancelled'], r: 1 } ],
    cols: ['student', 'month', 'amount', 'status'],
    filter: 'status',
    seed: [
      { student: 'Ayesha Khan', month: 'January 2026', amount: 4500, status: 'Paid' },
      { student: 'Bilal Ahmed', month: 'January 2026', amount: 4500, status: 'Unpaid' },
      { student: 'Hamza Tariq', month: 'January 2026', amount: 5000, status: 'Unpaid' } ] },

  { id: 'fee-payments', name: 'Fee payments', group: 'Fees', money: 1,
    fields: [
      { k: 'student', l: 'Student', t: 'text', r: 1 },
      { k: 'date', l: 'Date', t: 'date', r: 1 },
      { k: 'amount', l: 'Amount (PKR)', t: 'number', r: 1 },
      { k: 'method', l: 'Method', t: 'select', o: ['Cash', 'Bank transfer', 'Card'], r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Paid', 'Reversed'], r: 1 } ],
    cols: ['student', 'date', 'amount', 'method', 'status'],
    seed: [
      { student: 'Ayesha Khan', date: '2026-01-08', amount: 4500, method: 'Cash', status: 'Paid' } ] },

  { id: 'scholarships', name: 'Scholarships & discounts', group: 'Fees',
    fields: [
      { k: 'student', l: 'Student', t: 'text', r: 1 },
      { k: 'type', l: 'Type', t: 'select', o: ['Merit scholarship', 'Sibling discount', 'Need-based'], r: 1 },
      { k: 'percent', l: 'Discount %', t: 'number', r: 1 } ],
    cols: ['student', 'type', 'percent'],
    seed: [
      { student: 'Zainab Ali', type: 'Merit scholarship', percent: 25 } ] },

  { id: 'library', name: 'Library books', group: 'Operations',
    fields: [
      { k: 'title', l: 'Title', t: 'text', r: 1 },
      { k: 'author', l: 'Author', t: 'text', r: 1 },
      { k: 'copies', l: 'Copies', t: 'number', r: 1 },
      { k: 'status', l: 'Status', t: 'select', o: ['Available', 'Issued'], r: 1 } ],
    cols: ['title', 'author', 'copies', 'status'],
    seed: [
      { title: 'Concise Physics 10', author: 'S. L. Arora', copies: 5, status: 'Available' },
      { title: 'Oxford English Grammar', author: 'Sidney Greenbaum', copies: 3, status: 'Issued' } ] },

  { id: 'transport', name: 'Transport routes', group: 'Operations',
    fields: [
      { k: 'route', l: 'Route', t: 'text', r: 1 },
      { k: 'driver', l: 'Driver', t: 'text', r: 1 },
      { k: 'fare', l: 'Monthly fare (PKR)', t: 'number', r: 1 } ],
    cols: ['route', 'driver', 'fare'],
    seed: [
      { route: 'Route 1 — Gulberg', driver: 'Rashid', fare: 3000 },
      { route: 'Route 2 — Model Town', driver: 'Nasir', fare: 3500 } ] },

  { id: 'hostel', name: 'Hostel', group: 'Operations',
    fields: [
      { k: 'room', l: 'Room', t: 'text', r: 1 },
      { k: 'capacity', l: 'Capacity', t: 'number', r: 1 },
      { k: 'occupied', l: 'Occupied', t: 'number', r: 1 } ],
    cols: ['room', 'capacity', 'occupied'],
    seed: [
      { room: 'H-101', capacity: 4, occupied: 3 },
      { room: 'H-102', capacity: 4, occupied: 2 } ] }
];
/* =============================================
   PeopleOS HR — Shared Data & Utilities
   ============================================= */

// ---- AVATAR COLOURS ----
const AVATAR_COLORS = [
  ['#dbeafe','#1e40af'], ['#d1fae5','#065f46'], ['#ede9fe','#5b21b6'],
  ['#fef3c7','#92400e'], ['#fce7f3','#9d174d'], ['#e0f2fe','#075985'],
  ['#dcfce7','#166534'], ['#fef9c3','#713f12'], ['#ffedd5','#9a3412'],
  ['#f0fdf4','#14532d']
];

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

function avatarHTML(name, idx, size = 34) {
  const [bg, fg] = AVATAR_COLORS[idx % AVATAR_COLORS.length];
  return `<div class="emp-avatar" style="width:${size}px;height:${size}px;background:${bg};color:${fg};font-size:${size <= 34 ? 12 : 15}px">${getInitials(name)}</div>`;
}

function fmt(n) { return Math.round(n).toLocaleString(); }

// ---- EMPLOYEES ----
const EMPLOYEES = [
  { id:1,  name:'Sara Johnson',  dept:'Engineering', pos:'Senior Engineer',       status:'Active',   joined:'2020-03-15', salary:95000, email:'sara.j@peopleos.io' },
  { id:2,  name:'Mike Kim',      dept:'Sales',       pos:'Account Manager',       status:'Active',   joined:'2019-07-22', salary:72000, email:'mike.k@peopleos.io' },
  { id:3,  name:'Lisa Park',     dept:'Design',      pos:'UX Designer',           status:'Active',   joined:'2021-01-10', salary:80000, email:'lisa.p@peopleos.io' },
  { id:4,  name:'Tom Wilson',    dept:'Marketing',   pos:'Marketing Lead',        status:'On Leave', joined:'2018-11-05', salary:76000, email:'tom.w@peopleos.io' },
  { id:5,  name:'Priya Sharma',  dept:'HR',          pos:'HR Specialist',         status:'Active',   joined:'2022-06-20', salary:65000, email:'priya.s@peopleos.io' },
  { id:6,  name:'James Lee',     dept:'Finance',     pos:'Financial Analyst',     status:'Active',   joined:'2020-06-14', salary:82000, email:'james.l@peopleos.io' },
  { id:7,  name:'Nina Patel',    dept:'Engineering', pos:'Backend Developer',     status:'Active',   joined:'2023-02-01', salary:88000, email:'nina.p@peopleos.io' },
  { id:8,  name:'Carlos Rivera', dept:'Sales',       pos:'Sales Representative',  status:'Active',   joined:'2022-06-22', salary:60000, email:'carlos.r@peopleos.io' },
  { id:9,  name:'Amy Chen',      dept:'Marketing',   pos:'Content Strategist',    status:'Active',   joined:'2021-09-14', salary:68000, email:'amy.c@peopleos.io' },
  { id:10, name:'David Brown',   dept:'Engineering', pos:'DevOps Engineer',       status:'Inactive', joined:'2019-04-08', salary:91000, email:'david.b@peopleos.io' },
  { id:11, name:'Rachel Green',  dept:'Design',      pos:'Product Designer',      status:'Active',   joined:'2022-03-11', salary:77000, email:'rachel.g@peopleos.io' },
  { id:12, name:'Kevin Patel',   dept:'Finance',     pos:'Senior Accountant',     status:'Active',   joined:'2020-09-01', salary:85000, email:'kevin.p@peopleos.io' },
];

// ---- LEAVE DATA ----
const LEAVES = [
  { emp:'Sara Johnson',  type:'Annual Leave', from:'Jun 15', to:'Jun 20', days:5, reason:'Family vacation',       status:'Pending'  },
  { emp:'Mike Kim',      type:'Sick Leave',   from:'Jun 10', to:'Jun 11', days:2, reason:'Flu',                   status:'Approved' },
  { emp:'Lisa Park',     type:'WFH',          from:'Jun 12', to:'Jun 12', days:1, reason:'Home repair',           status:'Approved' },
  { emp:'Tom Wilson',    type:'Unpaid Leave', from:'Jun 18', to:'Jun 25', days:8, reason:'Personal reasons',      status:'Declined' },
  { emp:'Nina Patel',    type:'Annual Leave', from:'Jun 22', to:'Jun 26', days:5, reason:'Holiday trip',          status:'Pending'  },
  { emp:'Carlos Rivera', type:'Sick Leave',   from:'Jun 9',  to:'Jun 9',  days:1, reason:'Doctor appointment',   status:'Approved' },
  { emp:'Amy Chen',      type:'Annual Leave', from:'Jun 30', to:'Jul 4',  days:5, reason:'Summer break',          status:'Pending'  },
];

// ---- ATTENDANCE ----
const ATTENDANCE = [
  { emp:'Sara Johnson',  in:'08:52', out:'17:30', hrs:8.6, status:'Present'  },
  { emp:'Mike Kim',      in:'09:10', out:'18:00', hrs:8.8, status:'Present'  },
  { emp:'Lisa Park',     in:'—',     out:'—',     hrs:0,   status:'WFH'      },
  { emp:'Tom Wilson',    in:'—',     out:'—',     hrs:0,   status:'Absent'   },
  { emp:'Priya Sharma',  in:'08:30', out:'17:00', hrs:8.5, status:'Present'  },
  { emp:'James Lee',     in:'09:45', out:'17:30', hrs:7.7, status:'Late'     },
  { emp:'Nina Patel',    in:'08:55', out:'18:15', hrs:9.3, status:'Present'  },
  { emp:'Carlos Rivera', in:'08:48', out:'17:10', hrs:8.4, status:'Present'  },
  { emp:'Amy Chen',      in:'09:00', out:'17:30', hrs:8.5, status:'Present'  },
  { emp:'David Brown',   in:'—',     out:'—',     hrs:0,   status:'Absent'   },
  { emp:'Rachel Green',  in:'09:05', out:'17:45', hrs:8.7, status:'Present'  },
  { emp:'Kevin Patel',   in:'08:40', out:'17:20', hrs:8.7, status:'Present'  },
];

// ---- PAYROLL ----
const PAYROLL = [
  { emp:'Sara Johnson',  dept:'Engineering', base:95000, bonus:5000,  deduct:18200, status:'Processed' },
  { emp:'Mike Kim',      dept:'Sales',       base:72000, bonus:8000,  deduct:14400, status:'Processed' },
  { emp:'Lisa Park',     dept:'Design',      base:80000, bonus:3000,  deduct:16600, status:'Processed' },
  { emp:'Tom Wilson',    dept:'Marketing',   base:76000, bonus:0,     deduct:15200, status:'Pending'   },
  { emp:'Priya Sharma',  dept:'HR',          base:65000, bonus:2000,  deduct:13400, status:'Processed' },
  { emp:'James Lee',     dept:'Finance',     base:82000, bonus:4000,  deduct:17200, status:'Processed' },
  { emp:'Nina Patel',    dept:'Engineering', base:88000, bonus:4000,  deduct:18400, status:'Processed' },
  { emp:'Carlos Rivera', dept:'Sales',       base:60000, bonus:6000,  deduct:13200, status:'Pending'   },
  { emp:'Rachel Green',  dept:'Design',      base:77000, bonus:2500,  deduct:15900, status:'Processed' },
  { emp:'Kevin Patel',   dept:'Finance',     base:85000, bonus:3500,  deduct:17600, status:'Pending'   },
];

// ---- PERFORMANCE ----
const PERFORMANCE = [
  { emp:'Sara Johnson',  reviewer:'Alex Davis', period:'Q2 2025', goals:92, rating:4.6, status:'Submitted' },
  { emp:'Mike Kim',      reviewer:'Alex Davis', period:'Q2 2025', goals:78, rating:3.9, status:'Submitted' },
  { emp:'Lisa Park',     reviewer:'Alex Davis', period:'Q2 2025', goals:88, rating:4.4, status:'Draft'     },
  { emp:'Nina Patel',    reviewer:'Alex Davis', period:'Q2 2025', goals:95, rating:4.8, status:'Submitted' },
  { emp:'Carlos Rivera', reviewer:'Alex Davis', period:'Q2 2025', goals:65, rating:3.2, status:'Draft'     },
  { emp:'Priya Sharma',  reviewer:'Alex Davis', period:'Q2 2025', goals:80, rating:4.0, status:'Submitted' },
  { emp:'Rachel Green',  reviewer:'Alex Davis', period:'Q2 2025', goals:85, rating:4.2, status:'Submitted' },
  { emp:'Kevin Patel',   reviewer:'Alex Davis', period:'Q2 2025', goals:72, rating:3.6, status:'Draft'     },
];

// ---- CALENDAR EVENTS ----
const CAL_EVENTS = {
  '2025-6-9':  [{ t:'leave',   l:'Carlos: Leave' }],
  '2025-6-10': [{ t:'leave',   l:'Sara: Leave' }],
  '2025-6-12': [{ t:'meeting', l:'All-Hands Sync' }, { t:'leave', l:'Tom: Leave' }],
  '2025-6-14': [{ t:'meeting', l:'James 5yr Ann.' }],
  '2025-6-15': [{ t:'holiday', l:'Company Day' }, { t:'leave', l:'Sara: Leave' }],
  '2025-6-18': [{ t:'leave',   l:'Nina: Leave' }],
  '2025-6-20': [{ t:'meeting', l:'Perf. Reviews' }, { t:'leave', l:'Sara: Leave' }],
  '2025-6-22': [{ t:'leave',   l:'Carlos: Leave' }],
  '2025-6-25': [{ t:'meeting', l:'Q3 Planning' }],
  '2025-6-30': [{ t:'leave',   l:'Amy: Leave' }],
};

// ---- BADGE HELPERS ----
function statusBadge(status) {
  const map = {
    'Active': 'badge-green', 'Approved': 'badge-green', 'Processed': 'badge-green', 'Submitted': 'badge-green',
    'Pending': 'badge-amber', 'On Leave': 'badge-amber', 'Draft': 'badge-amber', 'Late': 'badge-amber',
    'Declined': 'badge-red', 'Inactive': 'badge-gray',
    'Present': 'badge-green', 'Absent': 'badge-red', 'WFH': 'badge-blue',
    'Annual Leave': 'badge-blue', 'Sick Leave': 'badge-red', 'Unpaid Leave': 'badge-gray',
    'Maternity/Paternity': 'badge-purple', 'WFH': 'badge-cyan',
  };
  return `<span class="badge ${map[status] || 'badge-gray'}">${status}</span>`;
}

// ---- SIDEBAR ACTIVE LINK ----
function setActiveSidebarLink() {
  const page = window.location.pathname.split('/').pop();
  document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    if (href === page) link.classList.add('active');
  });
}

// ---- MOBILE SIDEBAR TOGGLE ----
function initSidebarToggle() {
  const btn = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (btn) {
    btn.addEventListener('click', () => {
      sidebar.classList.toggle('show');
      overlay.classList.toggle('show');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('show');
      overlay.classList.remove('show');
    });
  }
}

// ---- INIT COMMON ----
document.addEventListener('DOMContentLoaded', () => {
  setActiveSidebarLink();
  initSidebarToggle();
});

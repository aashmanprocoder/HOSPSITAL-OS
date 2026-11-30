(() => {
  const STORE = 'haven-hospital-os-v1';
  const day = () => new Date().toISOString().slice(0, 10);
  const uid = prefix => `${prefix}-${Math.floor(1000 + Math.random() * 8999)}`;
  const sample = {
    hospital: { name: 'Haven Hospital', admin: 'Alex Morgan', phone: '+1 (555) 010-2040', email: 'hello@haven.example', address: '18 Willow Park, Brookfield', currency: 'USD' },
    patients: [
      { id:'PT-1048', name:'Mara Ellis', age:34, gender:'Female', blood:'O+', phone:'(555) 010-1048', doctor:'Dr. Nadia Brooks', department:'Cardiology', condition:'Arrhythmia', status:'In care', joined:'2026-11-28' },
      { id:'PT-1047', name:'Owen Carter', age:52, gender:'Male', blood:'A+', phone:'(555) 010-1047', doctor:'Dr. Julian Park', department:'Neurology', condition:'Migraine', status:'In care', joined:'2026-11-27' },
      { id:'PT-1046', name:'Sofia Bennett', age:27, gender:'Female', blood:'B+', phone:'(555) 010-1046', doctor:'Dr. Rebecca Lin', department:'Orthopedics', condition:'Recovery check', status:'Outpatient', joined:'2026-11-27' },
      { id:'PT-1045', name:'Ethan Cole', age:41, gender:'Male', blood:'O−', phone:'(555) 010-1045', doctor:'Dr. Emon Patel', department:'Ophthalmology', condition:'Eye exam', status:'Outpatient', joined:'2026-11-26' },
      { id:'PT-1044', name:'Amira Hayes', age:63, gender:'Female', blood:'AB+', phone:'(555) 010-1044', doctor:'Dr. Nadia Brooks', department:'Cardiology', condition:'Blood pressure review', status:'In care', joined:'2026-11-25' },
      { id:'PT-1043', name:'Leo Ramirez', age:19, gender:'Male', blood:'B−', phone:'(555) 010-1043', doctor:'Dr. Rebecca Lin', department:'General Medicine', condition:'Follow-up', status:'Outpatient', joined:'2026-11-25' },
      { id:'PT-1042', name:'Harper James', age:38, gender:'Female', blood:'A−', phone:'(555) 010-1042', doctor:'Dr. Julian Park', department:'Neurology', condition:'Consultation', status:'Outpatient', joined:'2026-11-24' },
      { id:'PT-1041', name:'Noah Turner', age:71, gender:'Male', blood:'O+', phone:'(555) 010-1041', doctor:'Dr. Nadia Brooks', department:'Cardiology', condition:'Observation', status:'In care', joined:'2026-11-24' },
      { id:'PT-1040', name:'Priya Shah', age:30, gender:'Female', blood:'AB−', phone:'(555) 010-1040', doctor:'Dr. Emon Patel', department:'Ophthalmology', condition:'Routine review', status:'Outpatient', joined:'2026-11-23' },
      { id:'PT-1039', name:'Theo Miller', age:46, gender:'Male', blood:'A+', phone:'(555) 010-1039', doctor:'Dr. Rebecca Lin', department:'Orthopedics', condition:'Mobility review', status:'In care', joined:'2026-11-22' }
    ],
    doctors: [
      { id:'DR-201', name:'Nadia Brooks', title:'Dr.', specialty:'Cardiology', experience:12, status:'On duty', initials:'NB', tone:'green' },
      { id:'DR-202', name:'Julian Park', title:'Dr.', specialty:'Neurology', experience:9, status:'On duty', initials:'JP', tone:'' },
      { id:'DR-203', name:'Rebecca Lin', title:'Dr.', specialty:'Orthopedics', experience:11, status:'On duty', initials:'RL', tone:'warm' },
      { id:'DR-204', name:'Emon Patel', title:'Dr.', specialty:'Ophthalmology', experience:7, status:'On duty', initials:'EP', tone:'gold' },
      { id:'DR-205', name:'Ava Martin', title:'Dr.', specialty:'Pediatrics', experience:8, status:'On call', initials:'AM', tone:'green' },
      { id:'DR-206', name:'Miles Carter', title:'Dr.', specialty:'General Medicine', experience:14, status:'On duty', initials:'MC', tone:'' },
      { id:'DR-207', name:'Layla Chen', title:'Dr.', specialty:'Dermatology', experience:6, status:'Off duty', initials:'LC', tone:'warm' },
      { id:'DR-208', name:'Noah Wright', title:'Dr.', specialty:'Emergency Medicine', experience:10, status:'On call', initials:'NW', tone:'gold' }
    ],
    appointments: [
      { id:'AP-5031', time:'09:00', patient:'Mara Ellis', doctor:'Dr. Nadia Brooks', department:'Cardiology', type:'Follow-up', status:'Checked in' },
      { id:'AP-5032', time:'09:30', patient:'Owen Carter', doctor:'Dr. Julian Park', department:'Neurology', type:'Consultation', status:'Scheduled' },
      { id:'AP-5033', time:'10:00', patient:'Sofia Bennett', doctor:'Dr. Rebecca Lin', department:'Orthopedics', type:'Review', status:'Scheduled' },
      { id:'AP-5034', time:'10:30', patient:'Ethan Cole', doctor:'Dr. Emon Patel', department:'Ophthalmology', type:'Eye exam', status:'Scheduled' },
      { id:'AP-5035', time:'11:15', patient:'Amira Hayes', doctor:'Dr. Nadia Brooks', department:'Cardiology', type:'Consultation', status:'In progress' },
      { id:'AP-5036', time:'13:00', patient:'Leo Ramirez', doctor:'Dr. Rebecca Lin', department:'General Medicine', type:'Follow-up', status:'Scheduled' },
      { id:'AP-5037', time:'14:15', patient:'Harper James', doctor:'Dr. Julian Park', department:'Neurology', type:'Consultation', status:'Scheduled' },
      { id:'AP-5038', time:'15:00', patient:'Priya Shah', doctor:'Dr. Emon Patel', department:'Ophthalmology', type:'Review', status:'Scheduled' }
    ],
    beds: [
      { id:'A-101', ward:'General ward', status:'Occupied', patient:'Amira Hayes' }, { id:'A-102', ward:'General ward', status:'Occupied', patient:'Noah Turner' },
      { id:'A-103', ward:'General ward', status:'Available', patient:'' }, { id:'A-104', ward:'General ward', status:'Occupied', patient:'Theo Miller' },
      { id:'A-105', ward:'General ward', status:'Cleaning', patient:'' }, { id:'A-106', ward:'General ward', status:'Available', patient:'' },
      { id:'A-107', ward:'General ward', status:'Occupied', patient:'Mara Ellis' }, { id:'A-108', ward:'General ward', status:'Available', patient:'' },
      { id:'B-201', ward:'Private room', status:'Occupied', patient:'Owen Carter' }, { id:'B-202', ward:'Private room', status:'Occupied', patient:'Harper James' },
      { id:'B-203', ward:'Private room', status:'Available', patient:'' }, { id:'B-204', ward:'Private room', status:'Cleaning', patient:'' },
      { id:'C-301', ward:'Semi-private', status:'Occupied', patient:'Leo Ramirez' }, { id:'C-302', ward:'Semi-private', status:'Available', patient:'' },
      { id:'C-303', ward:'Semi-private', status:'Occupied', patient:'Sofia Bennett' }, { id:'C-304', ward:'Semi-private', status:'Available', patient:'' },
      { id:'E-401', ward:'Emergency', status:'Occupied', patient:'Ethan Cole' }, { id:'E-402', ward:'Emergency', status:'Available', patient:'' },
      { id:'I-501', ward:'ICU', status:'Occupied', patient:'Mara Ellis' }, { id:'I-502', ward:'ICU', status:'Available', patient:'' }
    ],
    labs: [
      { id:'LR-8712', patient:'Mara Ellis', test:'Complete blood count', orderedBy:'Dr. Nadia Brooks', ordered:day(), status:'In progress', priority:'Routine' },
      { id:'LR-8711', patient:'Owen Carter', test:'MRI scan', orderedBy:'Dr. Julian Park', ordered:day(), status:'Ready', priority:'Priority' },
      { id:'LR-8710', patient:'Amira Hayes', test:'Lipid panel', orderedBy:'Dr. Nadia Brooks', ordered:day(), status:'In progress', priority:'Routine' },
      { id:'LR-8709', patient:'Sofia Bennett', test:'X-ray · right knee', orderedBy:'Dr. Rebecca Lin', ordered:'2026-11-29', status:'Ready', priority:'Routine' },
      { id:'LR-8708', patient:'Ethan Cole', test:'Visual acuity exam', orderedBy:'Dr. Emon Patel', ordered:'2026-11-29', status:'Collected', priority:'Routine' },
      { id:'LR-8707', patient:'Noah Turner', test:'Electrocardiogram', orderedBy:'Dr. Nadia Brooks', ordered:'2026-11-28', status:'Ready', priority:'Priority' }
    ],
    bills: [
      { id:'BL-2208', patient:'Mara Ellis', service:'Cardiology consultation', amount:340, date:day(), status:'Pending' },
      { id:'BL-2207', patient:'Owen Carter', service:'MRI scan', amount:780, date:day(), status:'Paid' },
      { id:'BL-2206', patient:'Sofia Bennett', service:'Orthopedic review', amount:225, date:'2026-11-29', status:'Pending' },
      { id:'BL-2205', patient:'Ethan Cole', service:'Eye examination', amount:160, date:'2026-11-29', status:'Paid' },
      { id:'BL-2204', patient:'Amira Hayes', service:'Lipid panel', amount:95, date:'2026-11-28', status:'Pending' },
      { id:'BL-2203', patient:'Noah Turner', service:'ECG and observation', amount:440, date:'2026-11-28', status:'Paid' }
    ],
    activity: [
      { text:'Lab report for <strong>Owen Carter</strong> is ready', time:'8 min ago', tone:'green', mark:'✓' },
      { text:'<strong>Mara Ellis</strong> checked in for Cardiology', time:'24 min ago', tone:'', mark:'↗' },
      { text:'New patient <strong>Sofia Bennett</strong> was registered', time:'1 hr ago', tone:'amber', mark:'+' },
      { text:'<strong>Dr. Nadia Brooks</strong> started her shift', time:'2 hrs ago', tone:'', mark:'✚' }
    ]
  };
  let state;
  try { state = JSON.parse(localStorage.getItem(STORE) || 'null'); } catch { state = null; }
  if (!state || !Array.isArray(state.patients) || !Array.isArray(state.beds)) state = structuredClone(sample);
  state.hospital = { ...sample.hospital, ...(state.hospital || {}) };
  if (state.theme === 'dark') document.body.classList.add('dark-mode');
  const view = document.querySelector('#view');
  const modalRoot = document.querySelector('#modalRoot');
  let page = 'dashboard';
  let tableQuery = '';
  let pageFilter = 'All';

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const money = value => new Intl.NumberFormat('en-US', { style:'currency', currency:state.hospital.currency || 'USD', maximumFractionDigits:0 }).format(Number(value) || 0);
  const fmtDate = value => value ? new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric'}).format(new Date(`${value}T12:00:00`)) : '—';
  const statusClass = status => ({'In care':'status-blue','Outpatient':'status-gray','Checked in':'status-green','In progress':'status-orange','Scheduled':'status-blue','Completed':'status-green','Cancelled':'status-gray','Ready':'status-green','Collected':'status-blue','Pending':'status-orange','Paid':'status-green','Occupied':'status-blue','Available':'status-green','Cleaning':'status-orange','On duty':'status-green','On call':'status-blue','Off duty':'status-gray'}[status] || 'status-gray');
  const pill = status => `<span class="status-pill ${statusClass(status)}">${esc(status)}</span>`;
  const titleCase = word => word.charAt(0).toUpperCase() + word.slice(1);
  const initials = name => String(name || '?').split(/\s+/).map(part => part[0]).slice(0,2).join('').toUpperCase();
  const avatar = (name, tone='') => `<span class="person-avatar ${tone}">${esc(initials(name))}</span>`;
  const setSaved = () => localStorage.setItem(STORE, JSON.stringify(state));
  const addActivity = (text, tone='', mark='✓') => {
    state.activity.unshift({ text, time:'Just now', tone, mark });
    state.activity = state.activity.slice(0, 24);
    setSaved();
  };
  const toast = message => {
    const root = document.querySelector('#toastRoot');
    const node = document.createElement('div');
    node.className = 'toast'; node.innerHTML = `<span class="toast-mark">✓</span><span>${esc(message)}</span>`;
    root.append(node); setTimeout(() => node.remove(), 3200);
  };
  const setTitle = value => {
    document.querySelector('#crumbCurrent').textContent = value;
    document.querySelector('.breadcrumb > span:first-child').textContent = state.hospital.name;
    document.title = `${value} · ${state.hospital.name} OS`;
  };
  const go = next => {
    page = next; tableQuery = ''; pageFilter = 'All';
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.page === next));
    document.querySelector('#sidebar').classList.remove('open');
    document.querySelector('#globalSearch').value = '';
    render(); window.scrollTo({ top:0, behavior:'smooth' });
  };
  const pageHead = (eyebrow,title,sub,actions='') => `<div class="welcome-row"><div><p class="eyebrow">${eyebrow}</p><h1 class="page-title">${title}</h1><p class="page-subtitle">${sub}</p></div>${actions ? `<div class="welcome-actions">${actions}</div>` : ''}</div>`;
  const actionBtn = (label, action, primary=false, symbol='') => `<button class="btn ${primary?'btn-primary':''}" data-action="${action}">${symbol?`<span class="btn-icon">${symbol}</span>`:''}${label}</button>`;
  const cardHead = (title,caption='',link='') => `<div class="card-head"><div><h2 class="card-title">${title}</h2>${caption?`<div class="card-caption">${caption}</div>`:''}</div>${link}</div>`;
  const metric = (label,value,note,icon,tone,percent) => `<article class="metric-card"><div class="metric-head"><span class="metric-label">${label}</span><span class="metric-icon ${tone}">${icon}</span></div><div class="metric-value">${value}</div><div class="metric-note">${note}</div><div class="metric-line"><span style="width:${percent}%"></span></div></article>`;
  const apptRows = (items, compact=false) => items.map(a => `<div class="appointment-row">${avatar(a.patient, initials(a.patient).charCodeAt(0)%2?'':'green')}<div class="appointment-person"><strong>${esc(a.patient)}</strong><small>${esc(a.department)} · ${esc(a.type || 'Appointment')}</small></div><div class="doctor-name">${esc(a.doctor)}</div><div class="appointment-time">${fmtDate(day())}<strong>${esc(a.time)}</strong></div>${compact?'':pill(a.status)}</div>`).join('');
  const activityItems = limit => state.activity.slice(0,limit).map(a => `<div class="activity-item"><span class="activity-mark ${a.tone||''}">${esc(a.mark||'·')}</span><div class="activity-copy">${a.text}<small>${esc(a.time)}</small></div><span class="activity-time">Today</span></div>`).join('');

  function dashboard() {
    const todayAppts = state.appointments.filter(a => (a.date || day()) === day() && a.status !== 'Completed' && a.status !== 'Cancelled').slice(0,4);
    const occupied = state.beds.filter(b => b.status === 'Occupied').length;
    const available = state.beds.filter(b => b.status === 'Available').length;
    const waitingLabs = state.labs.filter(l => l.status !== 'Ready').length;
    return `${pageHead(new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric'}).format(new Date()).toUpperCase(),'Good morning, Alex','Here’s what’s happening across your hospital today.',`${actionBtn('New patient','new-patient',false,'＋')}${actionBtn('Schedule visit','new-appointment',true,'＋')}`)}
      <section class="grid metrics-grid">${metric('Total patients',state.patients.length,'<span class="positive">+8.2%</span> &nbsp;from last month','♙','blue',62)}${metric('Care team',state.doctors.length,'<span class="positive">6 on duty</span> &nbsp;right now','✚','teal',74)}${metric('Room occupancy',`${Math.round((occupied/(state.beds.length||1))*100)}%`,`<span class="positive">${available} beds</span> &nbsp;available`,'▱','purple',Math.round(occupied/state.beds.length*100))}${metric('Lab reports',state.labs.length,`<span class="negative">${waitingLabs} in progress</span> &nbsp;today`,'⚗','amber',53)}</section>
      <section class="grid dash-row"><article class="card">${cardHead('Today’s appointments','Your upcoming schedule for today',`<button class="text-link" data-page-link="appointments">View all →</button>`)}<div class="appointment-list">${apptRows(todayAppts,true) || '<div class="empty-state"><strong>No upcoming appointments</strong><span>Schedule a visit to fill the day.</span></div>'}</div><div style="margin-top:12px"><button class="btn btn-small btn-quiet" data-page-link="appointments">Open full schedule <span>→</span></button></div></article>
      <article class="card occupancy-card">${cardHead('Room availability','Live bed status across all wards',`<button class="text-link" data-page-link="beds">Details →</button>`)}<div class="occupancy-summary"><div class="ring-chart"><div class="ring-center"><strong>${Math.round(occupied/(state.beds.length||1)*100)}%</strong><small>occupied</small></div></div><div class="occupancy-legend"><div class="legend-item"><i class="legend-dot"></i>Occupied <b>${occupied}</b></div><div class="legend-item"><i class="legend-dot green"></i>Available <b>${available}</b></div><div class="legend-item"><i class="legend-dot orange"></i>Cleaning <b>${state.beds.filter(b=>b.status==='Cleaning').length}</b></div></div></div><div class="capacity-footer"><span>Sample beds shown</span><strong>${occupied} of ${state.beds.length}</strong></div></article></section>
      <section class="grid bottom-row"><article class="card">${cardHead('Department activity','Patient visits by department',`<button class="text-link" data-page-link="reports">This week⌄</button>`)}<div class="department-list">${[['Cardiology',31,'blue'],['Neurology',24,'mint'],['Orthopedics',19,'orange'],['Ophthalmology',14,'purple'],['General Medicine',12,'rose']].map(([name,num,tone],i)=>`<div class="department-row"><span class="dept-icon ${tone}">${['♡','✣','⌁','◉','✚'][i]}</span><div class="dept-info"><strong>${name}</strong><small>${num} visits this week</small><div class="bar-track"><span style="width:${num*2.2}%"></span></div></div><span class="dept-number">${num}</span></div>`).join('')}</div></article>
      <article class="card">${cardHead('Recent activity','Updates from across the hospital',`<button class="text-link" data-action="activity">Activity log →</button>`)}<div class="activity-list">${activityItems(4)}</div></article>
      <article class="card">${cardHead('Quick actions','Common tasks, one click away')}<div class="quick-grid"><button class="quick-action" data-action="new-patient"><span>♙</span><strong>Add patient</strong><small>Register a new patient</small></button><button class="quick-action" data-action="new-appointment"><span>▦</span><strong>Book appointment</strong><small>Find an open time</small></button><button class="quick-action" data-page-link="beds"><span>▱</span><strong>Manage beds</strong><small>Update room status</small></button><button class="quick-action" data-action="new-lab"><span>⚗</span><strong>Order a test</strong><small>Create lab request</small></button></div></article></section>`;
  }

  const tableToolbar = (placeholder, filters='') => `<div class="toolbar"><div class="toolbar-left">${filters}</div><div class="toolbar-right"><input class="filter-input" data-table-search placeholder="${placeholder}" value="${esc(tableQuery)}"><button class="btn btn-small" data-action="export-current">Export ↓</button></div></div>`;
  const filtered = items => {
    const q = tableQuery.trim().toLowerCase();
    return items.filter(item => !q || Object.values(item).join(' ').toLowerCase().includes(q));
  };
  function patientsPage() {
    const rows = filtered(state.patients.filter(p=>pageFilter==='All'||p.status===pageFilter));
    return `${pageHead('PATIENT SERVICES','Patients','Keep patient records, care notes, and visit history together.',`${actionBtn('Export list','export-patients',false,'↓')}${actionBtn('Add patient','new-patient',true,'＋')}`)}${tableToolbar('Search by name, ID, or department…',`<select class="filter-select" data-filter="status"><option ${pageFilter==='All'?'selected':''}>All</option><option ${pageFilter==='In care'?'selected':''}>In care</option><option ${pageFilter==='Outpatient'?'selected':''}>Outpatient</option></select>`)}<article class="card table-card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Patient</th><th>Patient ID</th><th>Department</th><th>Assigned doctor</th><th>Last visit</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(p=>`<tr><td><div class="table-person">${avatar(p.name,p.gender==='Female'?'warm':'')}<span><strong>${esc(p.name)}</strong><small>${esc(p.age)} yrs · ${esc(p.gender)}</small></span></div></td><td>${esc(p.id)}</td><td>${esc(p.department)}</td><td>${esc(p.doctor)}</td><td>${fmtDate(p.joined)}</td><td>${pill(p.status)}</td><td><button class="table-action" data-action="patient-detail" data-id="${esc(p.id)}">View →</button></td></tr>`).join('') || `<tr><td colspan="7"><div class="empty-state"><strong>No patients found</strong><span>Try another search or add a patient.</span></div></td></tr>`}</tbody></table></div><div class="pagination"><span>Showing ${rows.length} of ${state.patients.length} patient records</span><span>Sample data · saved on this device</span></div></article>`;
  }
  function doctorsPage() {
    const rows = filtered(state.doctors);
    return `${pageHead('PEOPLE & CARE','Care team','Your clinical team, specialties, and duty status.',`${actionBtn('Add clinician','new-doctor',true,'＋')}`)}${tableToolbar('Search clinicians by name or specialty…')}<article class="card table-card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Clinician</th><th>Specialty</th><th>Experience</th><th>Today’s appointments</th><th>Availability</th><th></th></tr></thead><tbody>${rows.map(d=>{const visits=state.appointments.filter(a=>a.doctor===`${d.title} ${d.name}`&&a.status!=='Completed').length;return `<tr><td><div class="table-person">${avatar(d.name,d.tone)}<span><strong>${esc(d.title)} ${esc(d.name)}</strong><small>${esc(d.id)}</small></span></div></td><td>${esc(d.specialty)}</td><td>${esc(d.experience)} years</td><td>${visits} appointments</td><td>${pill(d.status)}</td><td><button class="table-action" data-action="doctor-detail" data-id="${esc(d.id)}">View →</button></td></tr>`}).join('')||`<tr><td colspan="6"><div class="empty-state"><strong>No clinicians found</strong><span>Try another search.</span></div></td></tr>`}</tbody></table></div><div class="pagination"><span>${rows.length} care team members</span><span>Duty status can be updated in the clinician profile</span></div></article>`;
  }
  function appointmentsPage() {
    const all = state.appointments.filter(a => pageFilter==='All' || a.status===pageFilter);
    const rows = filtered(all);
    const filters = `<div class="filter-tabs">${['All','Scheduled','Checked in','Completed'].map(f=>`<button class="filter-tab ${pageFilter===f?'selected':''}" data-appt-filter="${f}">${f}</button>`).join('')}</div>`;
    return `${pageHead('SCHEDULING','Appointments','A shared schedule for visits, clinicians, and front desk.',`${actionBtn('Schedule appointment','new-appointment',true,'＋')}`)}${tableToolbar('Search patient, clinician, or visit…',filters)}<article class="card table-card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Date</th><th>Time</th><th>Patient</th><th>Clinician</th><th>Department</th><th>Visit type</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(a=>`<tr><td>${fmtDate(a.date||day())}</td><td><strong>${esc(a.time)}</strong></td><td>${esc(a.patient)}</td><td>${esc(a.doctor)}</td><td>${esc(a.department)}</td><td>${esc(a.type)}</td><td>${pill(a.status)}</td><td>${a.status==='Completed'?'<span class="muted">Done</span>':`<button class="table-action" data-action="complete-appt" data-id="${esc(a.id)}">Complete</button>`}</td></tr>`).join('')||`<tr><td colspan="8"><div class="empty-state"><strong>No appointments match</strong><span>Change the filter or schedule a new visit.</span></div></td></tr>`}</tbody></table></div><div class="pagination"><span>${rows.length} appointments in this view</span><span>Times shown in hospital local time</span></div></article>`;
  }
  function bedsPage() {
    const groups = ['General ward','Private room','Semi-private','Emergency','ICU'];
    const available = state.beds.filter(b=>b.status==='Available').length;
    return `${pageHead('FACILITIES','Rooms & beds','View bed availability and update room assignments.',`${actionBtn('Assign a bed','assign-bed',true,'＋')}`)}<div class="beds-summary"><span class="bed-chip"><strong>${state.beds.filter(b=>b.status==='Occupied').length}</strong> occupied</span><span class="bed-chip"><strong>${available}</strong> available</span><span class="bed-chip"><strong>${state.beds.filter(b=>b.status==='Cleaning').length}</strong> being cleaned</span><span class="bed-chip"><strong>${state.beds.length}</strong> sample beds</span></div>${groups.map(g=>{const beds=state.beds.filter(b=>b.ward===g);if(!beds.length)return '';return `<article class="card" style="margin-bottom:15px">${cardHead(g,`${beds.filter(b=>b.status==='Available').length} available · ${beds.length} shown`)}<div class="bed-grid">${beds.map(b=>`<div class="bed-card ${b.status.toLowerCase()}"><div class="bed-head"><strong class="bed-name">${esc(b.id)}</strong><span class="bed-state">${esc(b.status)}</span></div><div class="bed-person">${b.patient?`<strong>${esc(b.patient)}</strong>Patient assigned`:'Ready for assignment'}</div>${b.status==='Occupied'?`<button class="bed-action" data-action="release-bed" data-id="${esc(b.id)}">Discharge patient →</button>`:b.status==='Available'?`<button class="bed-action" data-action="assign-one" data-id="${esc(b.id)}">Assign patient →</button>`:`<button class="bed-action" data-action="bed-ready" data-id="${esc(b.id)}">Mark room ready →</button>`}</div>`).join('')}</div></article>`}).join('')}`;
  }
  function labsPage() {
    const rows=filtered(state.labs);
    return `${pageHead('DIAGNOSTICS','Lab reports','Track requested tests and review-ready results.',`${actionBtn('New lab request','new-lab',true,'＋')}`)}<div class="lab-cards"><div class="lab-stat"><small>Total reports</small><strong>${state.labs.length}</strong></div><div class="lab-stat"><small>In progress</small><strong>${state.labs.filter(l=>l.status==='In progress'||l.status==='Collected').length}</strong></div><div class="lab-stat"><small>Ready to review</small><strong>${state.labs.filter(l=>l.status==='Ready').length}</strong></div></div>${tableToolbar('Search patient, test, or report ID…')}<article class="card table-card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Report ID</th><th>Patient</th><th>Test</th><th>Ordered by</th><th>Date ordered</th><th>Priority</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(l=>`<tr><td><strong>${esc(l.id)}</strong></td><td>${esc(l.patient)}</td><td>${esc(l.test)}</td><td>${esc(l.orderedBy)}</td><td>${fmtDate(l.ordered)}</td><td>${l.priority==='Priority'?'<span class="status-pill status-red">Priority</span>':'<span class="muted">Routine</span>'}</td><td>${pill(l.status)}</td><td>${l.status==='Ready'?'<span class="muted">Ready</span>':`<button class="table-action" data-action="lab-ready" data-id="${esc(l.id)}">Mark ready</button>`}</td></tr>`).join('')||`<tr><td colspan="8"><div class="empty-state"><strong>No lab reports found</strong><span>Try another search or add a lab request.</span></div></td></tr>`}</tbody></table></div><div class="pagination"><span>${rows.length} lab reports</span><span>Sample reports · fictional data</span></div></article>`;
  }
  function billingPage() {
    const rows=filtered(state.bills);
    const outstanding=state.bills.filter(b=>b.status==='Pending').reduce((s,b)=>s+b.amount,0);
    const collected=state.bills.filter(b=>b.status==='Paid').reduce((s,b)=>s+b.amount,0);
    return `${pageHead('REVENUE CYCLE','Billing & transactions','A clear view of charges, payments, and outstanding balances.',`${actionBtn('Add charge','new-bill',true,'＋')}`)}<div class="lab-cards"><div class="lab-stat"><small>Collected</small><strong>${money(collected)}</strong></div><div class="lab-stat"><small>Outstanding</small><strong>${money(outstanding)}</strong></div><div class="lab-stat"><small>Transactions</small><strong>${state.bills.length}</strong></div></div>${tableToolbar('Search patient, service, or transaction ID…')}<article class="card table-card"><div class="table-scroll"><table class="data-table"><thead><tr><th>Transaction</th><th>Patient</th><th>Service</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(b=>`<tr><td><strong>${esc(b.id)}</strong></td><td>${esc(b.patient)}</td><td>${esc(b.service)}</td><td>${fmtDate(b.date)}</td><td><strong>${money(b.amount)}</strong></td><td>${pill(b.status)}</td><td>${b.status==='Paid'?'<span class="muted">Receipt →</span>':`<button class="table-action" data-action="mark-paid" data-id="${esc(b.id)}">Record payment</button>`}</td></tr>`).join('')||`<tr><td colspan="7"><div class="empty-state"><strong>No transactions found</strong><span>Try another search or add a charge.</span></div></td></tr>`}</tbody></table></div><div class="pagination"><span>${rows.length} transactions</span><button data-action="export-billing">Download CSV ↓</button></div></article>`;
  }
  function reportsPage() {
    const bars=[45,61,53,72,67,88,76,92,70,84,64,98];
    return `${pageHead('INSIGHTS','Reports & insights','An at-a-glance view of activity across your care teams.',`${actionBtn('Download report','export-report',false,'↓')}`)}<div class="grid metrics-grid">${metric('Patient visits','248','<span class="positive">+12.4%</span> &nbsp;vs last week','♙','blue',78)}${metric('Avg. wait time','18 min','<span class="positive">−4 min</span> &nbsp;this week','◷','teal',62)}${metric('Bed occupancy',`${Math.round(state.beds.filter(b=>b.status==='Occupied').length/state.beds.length*100)}%`,'<span class="positive">Within target</span> &nbsp;this week','▱','purple',Math.round(state.beds.filter(b=>b.status==='Occupied').length/state.beds.length*100))}${metric('Patient satisfaction','4.8 / 5','<span class="positive">+0.2</span> &nbsp;this month','♡','amber',93)}</div><section class="grid report-grid"><article class="card chart-card">${cardHead('Patient visits','Daily visits across all departments · last 12 days',`<select class="filter-select"><option>Last 12 days</option><option>This month</option><option>Last 90 days</option></select>`)}<div class="chart-bars">${bars.map((v,i)=>`<div class="chart-column"><span class="chart-bar" style="height:${v}%"></span><span class="chart-bar alt" style="height:${Math.round(v*(.48+(i%3)*.08))}%"></span><small class="chart-label">${i+1}</small></div>`).join('')}</div><div class="chart-legend"><span><i></i>Outpatient</span><span><i class="alt"></i>Inpatient</span></div></article><article class="card">${cardHead('Department overview','Weekly visits by specialty')}<div class="department-list">${[['Cardiology',31,'blue'],['Neurology',24,'mint'],['Orthopedics',19,'orange'],['Ophthalmology',14,'purple'],['General Medicine',12,'rose']].map(([name,n,tone],i)=>`<div class="department-row"><span class="dept-icon ${tone}">${['♡','✣','⌁','◉','✚'][i]}</span><div class="dept-info"><strong>${name}</strong><div class="bar-track"><span style="width:${n*2.2}%"></span></div></div><span class="dept-number">${n}</span></div>`).join('')}</div></article></section><section class="card" style="margin-top:16px">${cardHead('Report notes','For planning and operational review')}<div class="grid" style="grid-template-columns:repeat(3,1fr);gap:18px"><div class="detail-block"><small>BUSIEST DAY</small><strong>Wednesday · 42 appointments</strong></div><div class="detail-block"><small>ROOM TURNAROUND</small><strong>Average 34 minutes</strong></div><div class="detail-block"><small>DATA RANGE</small><strong>Sample report · This week</strong></div></div></section>`;
  }
  function settingsPage() {
    return `${pageHead('WORKSPACE','Settings','Manage your hospital workspace and personal preferences.',`${actionBtn('Save changes','save-settings',true)}`)}<section class="grid settings-layout"><nav class="settings-menu"><button class="selected">Hospital profile</button><button data-action="settings-scroll" data-target="preferences">Preferences</button><button data-action="settings-scroll" data-target="data">Data & privacy</button></nav><div class="card" style="padding:0"><section class="settings-section"><h3>Hospital profile</h3><p>These details appear in your workspace and printed reports.</p><div class="form-grid"><div class="field"><label for="settingName">Hospital name</label><input id="settingName" value="${esc(state.hospital.name)}"></div><div class="field"><label for="settingAdmin">Administrator</label><input id="settingAdmin" value="${esc(state.hospital.admin)}"></div><div class="field"><label for="settingPhone">Phone number</label><input id="settingPhone" value="${esc(state.hospital.phone)}"></div><div class="field"><label for="settingEmail">Contact email</label><input id="settingEmail" type="email" value="${esc(state.hospital.email)}"></div><div class="field full"><label for="settingAddress">Hospital address</label><input id="settingAddress" value="${esc(state.hospital.address)}"></div></div></section><section class="settings-section" id="preferences"><h3>Preferences</h3><p>Choose how your workspace looks and how updates are shown.</p><div class="setting-row"><span><strong>Dark appearance</strong><small>Use a darker color palette for the workspace.</small></span><button class="switch ${document.body.classList.contains('dark-mode')?'on':''}" role="switch" aria-checked="${document.body.classList.contains('dark-mode')}" data-action="theme-toggle"></button></div><div class="setting-row"><span><strong>Activity updates</strong><small>Show recent workspace changes on the overview page.</small></span><button class="switch on" role="switch" aria-checked="true" data-action="toggle-switch"></button></div></section><section class="settings-section" id="data"><h3>Data & privacy</h3><p>Demo data stays in this browser profile. Export a copy whenever you need one.</p><div class="setting-row"><span><strong>Back up workspace data</strong><small>Download a JSON copy of records stored on this device.</small></span><button class="btn btn-small" data-action="backup-data">Download backup ↓</button></div><div class="setting-row"><span><strong>Sample records</strong><small>This workspace contains fictional example records only.</small></span><span class="status-pill status-blue">Local demo</span></div></section></div></section>`;
  }
  function render() {
    const renders={ dashboard, patients:patientsPage, doctors:doctorsPage, appointments:appointmentsPage, beds:bedsPage, lab:labsPage, billing:billingPage, reports:reportsPage, settings:settingsPage };
    const labels={ dashboard:'Overview', patients:'Patients', doctors:'Care team', appointments:'Appointments', beds:'Rooms & beds', lab:'Lab reports', billing:'Billing', reports:'Reports', settings:'Settings' };
    setTitle(labels[page] || 'Overview');
    view.innerHTML=(renders[page]||dashboard)();
    document.querySelector('#patientNavCount').textContent=state.patients.length;
    document.querySelector('#labNavCount').textContent=state.labs.filter(l=>l.status!=='Ready').length;
    document.querySelector('#apptNavCount').textContent=state.appointments.filter(a=>a.status!=='Completed'&&a.status!=='Cancelled').length;
  }

  const field = (label,name,type='text',value='',options=null,required=true) => `<div class="field"><label for="f-${name}">${label}${required?' *':''}</label>${options?`<select id="f-${name}" name="${name}" ${required?'required':''}>${options.map(o=>`<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select>`:`<input id="f-${name}" name="${name}" type="${type}" value="${esc(value)}" ${required?'required':''} ${type==='number'?'min="0"':''}>`}</div>`;
  const patientOptions = () => state.patients.map(p=>p.name);
  const doctorOptions = () => state.doctors.map(d=>`${d.title} ${d.name}`);
  const showModal = (title,subtitle,body,submitLabel='Save record',formType='') => {
    modalRoot.innerHTML=`<div class="modal-backdrop" data-action="backdrop-close"><section class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header class="modal-header"><div><h2>${esc(title)}</h2><p>${esc(subtitle)}</p></div><button class="modal-close" data-action="close-modal" aria-label="Close">×</button></header><form data-form="${formType}"><div class="modal-body">${body}</div><footer class="modal-footer"><button type="button" class="btn" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">${esc(submitLabel)}</button></footer></form></section></div>`;
    modalRoot.querySelector('.modal').addEventListener('click',e=>e.stopPropagation());
    setTimeout(()=>modalRoot.querySelector('input,select')?.focus(),50);
  };
  const closeModal = () => { modalRoot.innerHTML=''; };
  function newPatient() {
    showModal('Add a patient','Create a new patient record in this workspace.',`<div class="form-grid">${field('Full name','name')}${field('Age','age','number')}${field('Gender','gender','text','Female',['Female','Male','Non-binary','Prefer not to say'])}${field('Blood group','blood','text','O+',['Unknown','O+','O−','A+','A−','B+','B−','AB+','AB−'])}${field('Phone number','phone','tel','',null,false)}${field('Department','department','text','Cardiology',['Cardiology','Neurology','Orthopedics','Ophthalmology','Pediatrics','General Medicine','Emergency Medicine'])}${field('Assigned doctor','doctor','text',doctorOptions()[0],doctorOptions())}${field('Visit status','status','text','Outpatient',['Outpatient','In care'])}${field('Primary reason','condition') }</div>`,'Add patient','patient');
  }
  function newDoctor() {
    showModal('Add clinician','Add a clinician to the hospital care team.',`<div class="form-grid">${field('Full name','name')}${field('Title','title','text','Dr.',['Dr.','Dr. (Prof.)','Nurse','PA'])}${field('Specialty','specialty','text','General Medicine',['Cardiology','Neurology','Orthopedics','Ophthalmology','Pediatrics','General Medicine','Emergency Medicine','Dermatology'])}${field('Years of experience','experience','number','1')}${field('Availability','status','text','On duty',['On duty','On call','Off duty'])}</div>`,'Add clinician','doctor');
  }
  function newAppointment() {
    if(!state.patients.length) return toast('Add a patient before scheduling a visit.');
    showModal('Schedule an appointment','Add a visit to today’s shared schedule.',`<div class="form-grid">${field('Patient','patient','text',patientOptions()[0],patientOptions())}${field('Clinician','doctor','text',doctorOptions()[0],doctorOptions())}${field('Department','department','text','Cardiology',['Cardiology','Neurology','Orthopedics','Ophthalmology','Pediatrics','General Medicine','Emergency Medicine'])}${field('Visit type','type','text','Consultation',['Consultation','Follow-up','Review','Routine checkup','Procedure'])}${field('Date','date','date',day())}${field('Time','time','time','16:00')}</div>`,'Schedule visit','appointment');
  }
  function newLab() {
    if(!state.patients.length) return toast('Add a patient before ordering a test.');
    showModal('New lab request','Create a test request for the diagnostics team.',`<div class="form-grid">${field('Patient','patient','text',patientOptions()[0],patientOptions())}${field('Test','test','text','Complete blood count',['Complete blood count','Lipid panel','MRI scan','X-ray · chest','X-ray · right knee','Electrocardiogram','Visual acuity exam','Urinalysis'])}${field('Ordering clinician','orderedBy','text',doctorOptions()[0],doctorOptions())}${field('Priority','priority','text','Routine',['Routine','Priority'])}</div>`,'Create request','lab');
  }
  function newBill() {
    if(!state.patients.length) return toast('Add a patient before creating a charge.');
    showModal('Add a patient charge','Record a service charge in the local billing list.',`<div class="form-grid">${field('Patient','patient','text',patientOptions()[0],patientOptions())}${field('Service','service')}${field('Amount','amount','number','0')}${field('Date','date','date',day())}</div>`,'Add charge','bill');
  }
  function bedForm(bedId='') {
    const bed=state.beds.find(b=>b.id===bedId)||state.beds.find(b=>b.status==='Available');
    if(!bed) return toast('No available beds at the moment.');
    if(!state.patients.length) return toast('Add a patient before assigning a bed.');
    showModal(`Assign bed ${bed.id}`,'Choose a patient for this available bed.',`<div class="form-grid">${field('Bed','bed','text',bed.id,state.beds.filter(b=>b.status==='Available').map(b=>b.id))}${field('Patient','patient','text',patientOptions()[0],patientOptions())}</div><p class="card-caption" style="margin-top:12px">This is a sample bed board. Confirm the assignment with your facility team.</p>`,'Assign bed','bed');
  }

  function handleForm(form) {
    const data=Object.fromEntries(new FormData(form).entries());
    if(form.dataset.form==='patient') {
      const item={id:uid('PT'),name:data.name.trim(),age:Number(data.age),gender:data.gender,blood:data.blood,phone:data.phone||'Not provided',doctor:data.doctor,department:data.department,condition:data.condition.trim(),status:data.status,joined:day()};
      state.patients.unshift(item); addActivity(`New patient <strong>${esc(item.name)}</strong> was registered`,'green','+'); closeModal(); go('patients'); toast('Patient record added.');
    } else if(form.dataset.form==='doctor') {
      const item={id:uid('DR'),name:data.name.trim(),title:data.title,specialty:data.specialty,experience:Number(data.experience),status:data.status,initials:initials(data.name),tone:''};
      state.doctors.unshift(item); addActivity(`<strong>${esc(item.title)} ${esc(item.name)}</strong> joined the care team`,'green','✚'); closeModal(); go('doctors'); toast('Clinician added to the care team.');
    } else if(form.dataset.form==='appointment') {
      const item={id:uid('AP'),time:data.time,patient:data.patient,doctor:data.doctor,department:data.department,type:data.type,status:'Scheduled',date:data.date};
      state.appointments.push(item); addActivity(`Appointment booked for <strong>${esc(item.patient)}</strong>`,'','▦'); closeModal(); go('appointments'); toast('Appointment scheduled.');
    } else if(form.dataset.form==='lab') {
      const item={id:uid('LR'),patient:data.patient,test:data.test,orderedBy:data.orderedBy,ordered:day(),status:'In progress',priority:data.priority};
      state.labs.unshift(item); addActivity(`New <strong>${esc(item.test)}</strong> request for ${esc(item.patient)}`,'amber','⚗'); closeModal(); go('lab'); toast('Lab request created.');
    } else if(form.dataset.form==='bill') {
      const item={id:uid('BL'),patient:data.patient,service:data.service.trim(),amount:Number(data.amount),date:data.date,status:'Pending'};
      state.bills.unshift(item); addActivity(`New ${money(item.amount)} charge added for <strong>${esc(item.patient)}</strong>`,'amber','$'); closeModal(); go('billing'); toast('Charge added to billing.');
    } else if(form.dataset.form==='bed') {
      const bed=state.beds.find(b=>b.id===data.bed);
      if(bed){bed.status='Occupied';bed.patient=data.patient;addActivity(`<strong>${esc(data.patient)}</strong> assigned to bed ${esc(bed.id)}`,'blue','▱');}
      closeModal(); go('beds'); toast('Bed assignment saved.');
    }
  }

  function patientDetail(id) {
    const p=state.patients.find(x=>x.id===id); if(!p)return;
    const labs=state.labs.filter(l=>l.patient===p.name).length;
    const appts=state.appointments.filter(a=>a.patient===p.name).length;
    const bed=state.beds.find(b=>b.patient===p.name);
    showModal(p.name,`Patient record · ${p.id}`,`<div class="patient-profile">${avatar(p.name,p.gender==='Female'?'warm':'')}<div><h3>${esc(p.name)}</h3><p>${esc(p.age)} years · ${esc(p.gender)} · ${esc(p.blood||'Blood group not recorded')}</p></div>${pill(p.status)}</div><div class="profile-detail-grid"><div class="detail-block"><small>DEPARTMENT</small><strong>${esc(p.department)}</strong></div><div class="detail-block"><small>PRIMARY REASON</small><strong>${esc(p.condition)}</strong></div><div class="detail-block"><small>ASSIGNED CLINICIAN</small><strong>${esc(p.doctor)}</strong></div><div class="detail-block"><small>CONTACT</small><strong>${esc(p.phone||'Not provided')}</strong></div><div class="detail-block"><small>ROOM / BED</small><strong>${bed?`${esc(bed.ward)} · ${esc(bed.id)}`:'Outpatient'}</strong></div><div class="detail-block"><small>RECORD CREATED</small><strong>${fmtDate(p.joined)}</strong></div></div><div class="timeline"><div class="timeline-item">${appts} appointment${appts===1?'':'s'} on record<small>Appointments are managed from the schedule.</small></div><div class="timeline-item">${labs} lab report${labs===1?'':'s'} on record<small>Results are tracked in the diagnostics workspace.</small></div></div>`,'Close','');
    modalRoot.querySelector('form button[type="submit"]').style.display='none';
  }
  function doctorDetail(id) {
    const d=state.doctors.find(x=>x.id===id); if(!d)return;
    const full=`${d.title} ${d.name}`;
    const visits=state.appointments.filter(a=>a.doctor===full&&a.status!=='Completed');
    showModal(full,`Care team profile · ${d.id}`,`<div class="patient-profile">${avatar(d.name,d.tone)}<div><h3>${esc(full)}</h3><p>${esc(d.specialty)} · ${esc(d.experience)} years’ experience</p></div>${pill(d.status)}</div><div class="profile-detail-grid"><div class="detail-block"><small>SPECIALTY</small><strong>${esc(d.specialty)}</strong></div><div class="detail-block"><small>EXPERIENCE</small><strong>${esc(d.experience)} years</strong></div><div class="detail-block"><small>UPCOMING APPOINTMENTS</small><strong>${visits.length}</strong></div></div><div class="field"><label for="doctorStatus">Duty status</label><select id="doctorStatus"><option ${d.status==='On duty'?'selected':''}>On duty</option><option ${d.status==='On call'?'selected':''}>On call</option><option ${d.status==='Off duty'?'selected':''}>Off duty</option></select></div>`,'Save status','');
    modalRoot.querySelector('form button[type="submit"]').addEventListener('click',e=>{e.preventDefault();d.status=modalRoot.querySelector('#doctorStatus').value;addActivity(`<strong>${esc(full)}</strong> status updated to ${esc(d.status)}`,'','✚');closeModal();render();toast('Clinician status updated.');});
  }
  function showActivity() {
    showModal('Activity log','A timeline of changes in this workspace.',`<div class="activity-list">${activityItems(16)||'<p class="muted">No recent activity.</p>'}</div>`,'Close','');
    modalRoot.querySelector('form button[type="submit"]').style.display='none';
  }
  function exportCSV(items,columns,filename) {
    const quote = value => `"${String(value??'').replace(/"/g,'""')}"`;
    const csv=[columns.map(c=>quote(c.label)).join(','),...items.map(row=>columns.map(c=>quote(row[c.key])).join(','))].join('\r\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=filename;a.click();URL.revokeObjectURL(a.href);toast('CSV report downloaded.');
  }
  const patientCols=[['id','Patient ID'],['name','Name'],['age','Age'],['gender','Gender'],['blood','Blood group'],['department','Department'],['doctor','Clinician'],['condition','Reason'],['status','Status'],['phone','Phone'],['joined','Date added']].map(([key,label])=>({key,label}));
  const billCols=[['id','Transaction'],['patient','Patient'],['service','Service'],['amount','Amount'],['date','Date'],['status','Status']].map(([key,label])=>({key,label}));

  document.addEventListener('click', event => {
    const pageButton=event.target.closest('[data-page]');
    if(pageButton){go(pageButton.dataset.page);return;}
    const pageLink=event.target.closest('[data-page-link]');
    if(pageLink){go(pageLink.dataset.pageLink);return;}
    const apptFilter=event.target.closest('[data-appt-filter]');
    if(apptFilter){pageFilter=apptFilter.dataset.apptFilter;render();return;}
    const button=event.target.closest('[data-action]'); if(!button)return;
    const id=button.dataset.id;
    switch(button.dataset.action){
      case 'new-patient': newPatient(); break;
      case 'new-doctor': newDoctor(); break;
      case 'new-appointment': newAppointment(); break;
      case 'new-lab': newLab(); break;
      case 'new-bill': newBill(); break;
      case 'assign-bed': bedForm(); break;
      case 'assign-one': bedForm(id); break;
      case 'patient-detail': patientDetail(id); break;
      case 'doctor-detail': doctorDetail(id); break;
      case 'activity': showActivity(); break;
      case 'close-modal': closeModal(); break;
      case 'backdrop-close': if(event.target===button)closeModal(); break;
      case 'menu': document.querySelector('#sidebar').classList.toggle('open'); break;
      case 'profile': go('settings'); break;
      case 'help': showModal('Welcome to Haven','A quick guide to this local hospital workspace.','<div class="timeline"><div class="timeline-item"><strong>Patients</strong><small>Register people and review their visit details.</small></div><div class="timeline-item"><strong>Appointments</strong><small>Book visits and keep the schedule current.</small></div><div class="timeline-item"><strong>Rooms & beds</strong><small>Assign an available bed or release one after discharge.</small></div><div class="timeline-item"><strong>Lab and billing</strong><small>Track sample requests and charges in a single list.</small></div></div><p class="card-caption" style="margin-top:18px">All changes stay in this browser. Use Settings to download a backup.</p>','Got it',''); modalRoot.querySelector('form button[type="submit"]').style.display='none'; break;
      case 'date': toast(new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}).format(new Date())); break;
      case 'complete-appt': {const a=state.appointments.find(x=>x.id===id);if(a){a.status='Completed';addActivity(`Appointment for <strong>${esc(a.patient)}</strong> marked complete`,'green','✓');render();toast('Appointment marked complete.');}} break;
      case 'release-bed': {const b=state.beds.find(x=>x.id===id);if(b){const p=b.patient;b.patient='';b.status='Cleaning';addActivity(`Bed ${esc(b.id)} released after ${esc(p)}`,'amber','▱');render();toast('Bed moved to cleaning status.');}} break;
      case 'bed-ready': {const b=state.beds.find(x=>x.id===id);if(b){b.status='Available';addActivity(`Bed ${esc(b.id)} is ready for a new patient`,'green','▱');render();toast('Bed is available.');}} break;
      case 'lab-ready': {const l=state.labs.find(x=>x.id===id);if(l){l.status='Ready';addActivity(`Lab report for <strong>${esc(l.patient)}</strong> is ready`,'green','✓');render();toast('Lab report marked ready.');}} break;
      case 'mark-paid': {const b=state.bills.find(x=>x.id===id);if(b){b.status='Paid';addActivity(`${money(b.amount)} payment recorded for <strong>${esc(b.patient)}</strong>`,'green','$');render();toast('Payment recorded.');}} break;
      case 'export-current': if(page==='patients')exportCSV(state.patients,patientCols,'haven-patients.csv');else if(page==='billing')exportCSV(state.bills,billCols,'haven-billing.csv');else if(page==='appointments')exportCSV(state.appointments,Object.keys(state.appointments[0]||{}).map(k=>({key:k,label:titleCase(k)})),'haven-appointments.csv');else if(page==='lab')exportCSV(state.labs,Object.keys(state.labs[0]||{}).map(k=>({key:k,label:titleCase(k)})),'haven-lab-reports.csv');else toast('Choose a list to export.'); break;
      case 'export-patients': exportCSV(state.patients,patientCols,'haven-patients.csv'); break;
      case 'export-billing': exportCSV(state.bills,billCols,'haven-billing.csv'); break;
      case 'export-report': exportCSV([{metric:'Patient visits',value:248},{metric:'Average wait time',value:'18 min'},{metric:'Bed occupancy',value:`${Math.round(state.beds.filter(b=>b.status==='Occupied').length/state.beds.length*100)}%`},{metric:'Patient satisfaction',value:'4.8 / 5'}],[{key:'metric',label:'Metric'},{key:'value',label:'This week'}],'haven-weekly-report.csv'); break;
      case 'save-settings': {const name=document.querySelector('#settingName').value.trim();if(!name)return toast('Hospital name cannot be blank.');state.hospital.name=name;state.hospital.admin=document.querySelector('#settingAdmin').value.trim()||'Hospital admin';state.hospital.phone=document.querySelector('#settingPhone').value.trim();state.hospital.email=document.querySelector('#settingEmail').value.trim();state.hospital.address=document.querySelector('#settingAddress').value.trim();addActivity('Hospital workspace settings were updated','','⚙');document.querySelector('#adminName').textContent=state.hospital.admin;render();toast('Workspace settings saved.');} break;
      case 'theme-toggle': document.body.classList.toggle('dark-mode');state.theme=document.body.classList.contains('dark-mode')?'dark':'light';setSaved();render();break;
      case 'toggle-switch': button.classList.toggle('on');button.setAttribute('aria-checked',button.classList.contains('on'));toast(button.classList.contains('on')?'Activity updates enabled.':'Activity updates paused.');break;
      case 'backup-data': {const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.download='haven-workspace-backup.json';a.click();URL.revokeObjectURL(a.href);toast('Workspace backup downloaded.');} break;
      case 'settings-scroll': document.getElementById(button.dataset.target)?.scrollIntoView({behavior:'smooth',block:'start'});break;
    }
  });
  document.addEventListener('submit',event=>{const form=event.target.closest('form[data-form]');if(form){event.preventDefault();handleForm(form);}});
  document.addEventListener('change',event=>{
    if(event.target.matches('[data-filter="status"]')){pageFilter=event.target.value;render();}
  });
  document.addEventListener('input',event=>{
    if(event.target.matches('[data-table-search]')){tableQuery=event.target.value;const cursor=event.target.selectionStart;render();const input=view.querySelector('[data-table-search]');if(input){input.focus();input.setSelectionRange(cursor,cursor);}}
    if(event.target.id==='globalSearch'){
      const term=event.target.value.trim().toLowerCase();
      let box=document.querySelector('#searchResults');
      if(!term){box?.remove();return;}
      const results=[...state.patients.filter(p=>`${p.name} ${p.id} ${p.department}`.toLowerCase().includes(term)).slice(0,4).map(p=>({kind:'Patient',label:p.name,sub:`${p.id} · ${p.department}`,action:'patient-detail',id:p.id})),...state.doctors.filter(d=>`${d.name} ${d.specialty}`.toLowerCase().includes(term)).slice(0,3).map(d=>({kind:'Clinician',label:`${d.title} ${d.name}`,sub:d.specialty,action:'doctor-detail',id:d.id}))];
      if(!box){box=document.createElement('div');box.id='searchResults';box.style.cssText='position:fixed;top:60px;right:130px;width:min(340px,calc(100vw - 30px));z-index:35;background:white;border:1px solid #e8edf2;border-radius:12px;box-shadow:0 16px 40px rgba(25,45,70,.15);overflow:hidden';document.body.append(box);}
      box.innerHTML=results.length?results.map(r=>`<button data-action="${r.action}" data-id="${esc(r.id)}" class="search-result" style="width:100%;border:0;border-bottom:1px solid #f0f2f5;background:white;padding:11px 13px;text-align:left;display:flex;justify-content:space-between;align-items:center;cursor:pointer"><span><strong style="display:block;color:#344451;font-size:11px">${esc(r.label)}</strong><small style="color:#98a3ad;font-size:9px">${esc(r.sub)}</small></span><small style="color:#91a0ad;font-size:9px">${r.kind}</small></button>`).join(''):'<div style="padding:15px;color:#8895a0;font-size:11px">No matching patients or clinicians.</div>';
    }
  });
  document.addEventListener('click',event=>{if(!event.target.closest('.topbar-actions'))document.querySelector('#searchResults')?.remove();});
  document.addEventListener('keydown',event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();document.querySelector('#globalSearch').focus();}if(event.key==='Escape')closeModal();});

  document.querySelector('#todayLabel').textContent=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(new Date());
  document.querySelector('#adminName').textContent=state.hospital.admin;
  render();
})();

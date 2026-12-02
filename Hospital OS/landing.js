(() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Scroll progress bar
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
    if (bar) bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
  }, { passive: true });

  // Theme toggle
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
    });
  }

  // Mobile menu
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // 1. Loose Threads (7 steps)
  const threads = [
    { group: 'PATIENT INTAKE', title: 'Patient details are re-typed at every desk.', body: 'Intake sheets, clinician notes, and billing profiles drift out of sync. Haven anchors every visit, lab order, and bed assignment to one patient record.', lines: [['♙', 'Single patient record', 'PT-2026-1048 links visits, clinicians, labs, and room status.'], ['✓', 'Live activity trail', 'Every change logs who updated what and when.']], link: 'workspace.html?page=patients', linkText: 'Open patient directory' },
    { group: 'SCHEDULING', title: 'Clinician schedules live in separate silos.', body: 'Front desk, specialty clinics, and ward teams need the same live queue of today’s appointments without calling across floors.', lines: [['▦', 'Shared day schedule', 'See scheduled, checked-in, and completed visits in one view.'], ['◷', 'One-click check-in', 'Update visit status and notify downstream teams immediately.']], link: 'workspace.html?page=appointments', linkText: 'Open appointments' },
    { group: 'ROOMS & BEDS', title: 'Bed turnover lags behind real discharges.', body: 'An open bed sitting unlogged in cleaning delays admissions. Haven turns ward occupancy into a live, actionable board.', lines: [['▱', 'Ward-by-ward board', 'Filter General, Private, Semi-Private, ICU, and Emergency beds.'], ['↗', '3-state turnover', 'Assign patient → Release to cleaning → Mark available.']], link: 'workspace.html?page=beds', linkText: 'Open bed board' },
    { group: 'DIAGNOSTICS', title: 'Lab requests sit without clear sign-off.', body: 'Ordering clinicians and charge nurses shouldn’t have to hunt for whether a CBC or MRI is still running or ready for review.', lines: [['⚗', 'Unified lab queue', 'Every order linked to its patient and ordering clinician.'], ['✓', 'Instant ready status', 'Mark reports ready and surface them in Today’s briefing.']], link: 'workspace.html?page=lab', linkText: 'Open lab reports' },
    { group: 'SHIFT HAND-OFFS', title: 'Shift changes lose operational context.', body: 'Incoming staff need to see what is urgent, what is pending a decision, and who is on duty right now.', lines: [['✚', 'Live care roster', 'On-duty and on-call clinicians across every specialty.'], ['✦', 'Today’s briefing', 'Overdue labs, bed turnovers, and arrivals summarized upfront.']], link: 'workspace.html?page=doctors', linkText: 'View care team' },
    { group: 'REVENUE CYCLE', title: 'Service charges disconnect from visits.', body: 'Consultations, imaging, and procedures often get reconciled days later. Haven keeps charges attached to the patient ledger.', lines: [['▤', 'Connected billing list', 'Track pending vs. collected amounts with tabular clarity.'], ['✓', 'Record payment', 'Mark charges paid and update net collections live.']], link: 'workspace.html?page=billing', linkText: 'Open billing' },
    { group: 'LEADERSHIP', title: 'Directors lack a single live pulse.', body: 'Hospital leaders need occupancy, wait times, lab backlogs, and revenue in one place — with one click into the underlying rows.', lines: [['◷', 'Executive overview', 'Real-time KPIs driven directly by workspace records.'], ['↓', 'Exportable snapshots', 'Download CSV reports or JSON workspace backups anytime.']], link: 'workspace.html?page=reports', linkText: 'View insights' }
  ];
  let activeThread = 0;
  const threadStepsEl = document.getElementById('threadSteps');
  const threadStageEl = document.getElementById('threadStage');
  function renderThreads() {
    threadStepsEl.innerHTML = threads.map((t, i) => `
      <button class="thread-step-btn ${i === activeThread ? 'active' : ''}" role="tab" aria-selected="${i === activeThread}" data-t="${i}">
        <span class="thread-num">0${i + 1}</span>
        <strong>${esc(t.title)}</strong>
        <em>${esc(t.group)}</em>
      </button>`).join('');
    const cur = threads[activeThread];
    threadStageEl.innerHTML = `
      <div class="record-header">
        <span class="dash-badge gold">THREAD 0${activeThread + 1} / 07 · ${esc(cur.group)}</span>
        <span class="dash-badge emerald">LIVE IN DEMO</span>
      </div>
      <h3 style="margin:0 0 8px;font-size:22px;letter-spacing:-0.02em">${esc(cur.title)}</h3>
      <p style="margin:0;font-size:14px;color:var(--ink-2)">${esc(cur.body)}</p>
      <div class="thread-preview-box">
        <div class="mini-card-head"><span>HAVEN · ONE RECORD</span><span>SYNCED</span></div>
        ${cur.lines.map(([ic, h, d], idx) => `
          <div class="thread-demo-row">
            <span class="thread-demo-icon ${idx ? 'emerald' : ''}">${ic}</span>
            <div><b>${esc(h)}</b><small>${esc(d)}</small></div>
          </div>`).join('')}
      </div>
      <a class="pill-btn gold" href="${cur.link}">${esc(cur.linkText)} →</a>
      <div class="thread-dots-bar">
        <div class="dots-group">${threads.map((_, i) => `<button class="story-dot ${i === activeThread ? 'active' : ''}" data-t="${i}" aria-label="Step ${i + 1}"></button>`).join('')}</div>
        <a href="#moments" style="font-size:12px;color:var(--muted)">Skip the story ↓</a>
      </div>`;
    threadStepsEl.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { activeThread = Number(b.dataset.t); renderThreads(); }));
    threadStageEl.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { activeThread = Number(b.dataset.t); renderThreads(); }));
  }
  renderThreads();

  // 2. One Patient, Four Moments
  const moments = [
    { step: '01', name: 'Arrived', badge: 'CHECKED IN', badgeClass: 'cyan', title: 'Registered once at the front desk.', copy: 'Mara Ellis checks in for Cardiology at 09:00. Her demographics, clinician assignment, and visit status appear across the workspace immediately.', room: 'Lobby · Intake', lab: 'Pending order', charge: '$340.00 (Staged)' },
    { step: '02', name: 'Triaged', badge: 'IN TRIAGE', badgeClass: 'gold', title: 'Assigned to Ward A-107 & labs ordered.', copy: 'Charge nurse assigns an open room on the bed board and queues a Complete Blood Count for Dr. Nadia Brooks.', room: 'General Ward · A-107', lab: 'LR-8712 · In progress', charge: '$340.00 (Open)' },
    { step: '03', name: 'Treated', badge: 'LAB READY', badgeClass: 'violet', title: 'Clinician reviews results & completes visit.', copy: 'Diagnostics marks LR-8712 ready. Dr. Brooks reviews the report and marks the appointment complete in one click.', room: 'General Ward · A-107', lab: 'LR-8712 · Ready', charge: '$340.00 (Pending)' },
    { step: '04', name: 'Discharged', badge: 'SETTLED', badgeClass: 'emerald', title: 'Bed moves to cleaning & ledger settles.', copy: 'Room A-107 releases to cleaning automatically, billing records the payment, and the visit snapshot locks to the audit trail.', room: 'A-107 → Cleaning', lab: 'Archived to chart', charge: '$340.00 (Paid)' }
  ];
  let activeMoment = 0;
  function renderMoments() {
    document.getElementById('momentStepper').innerHTML = moments.map((m, i) => `
      <button class="moment-btn ${i === activeMoment ? 'active' : ''}" data-m="${i}">
        <span>MOMENT ${m.step}</span><strong>${m.name}</strong>
      </button>`).join('');
    const cur = moments[activeMoment];
    document.getElementById('momentCopy').innerHTML = `
      <h3 style="margin:0 0 8px;font-size:22px;letter-spacing:-0.02em">${esc(cur.title)}</h3>
      <p style="margin:0 0 18px;color:var(--ink-2);font-size:14px">${esc(cur.copy)}</p>
      <a class="pill-btn" href="workspace.html?page=patients">Inspect PT-2026-1048 in workspace →</a>`;
    document.getElementById('momentCard').innerHTML = `
      <div class="record-header">
        <span class="dash-badge magenta">SAMPLE RECORD</span>
        <span class="dash-badge ${cur.badgeClass}">● ${cur.badge}</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:baseline">
        <div><strong style="font-size:17px">Mara Ellis</strong><div style="font-size:12px;color:var(--muted)" class="tabular">PT-2026-1048 · Cardiology</div></div>
        <strong class="tabular" style="font-size:18px;color:var(--emerald)">$340.00</strong>
      </div>
      <div class="record-meta-grid">
        <div><small>Clinician</small><strong>Dr. Nadia Brooks</strong></div>
        <div><small>Room / Bed</small><strong>${esc(cur.room)}</strong></div>
        <div><small>Lab Diagnostics</small><strong>${esc(cur.lab)}</strong></div>
        <div><small>Billing Status</small><strong class="tabular">${esc(cur.charge)}</strong></div>
      </div>
      <div class="stepper-track">
        ${moments.map((m, i) => `<div class="stepper-node ${i <= activeMoment ? 'done' : ''}"><i></i><span>${m.name}</span></div>`).join('')}
      </div>`;
    document.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { activeMoment = Number(b.dataset.m); renderMoments(); }));
  }
  renderMoments();

  // 3. Use Cases (5 tabs)
  const usecases = [
    { label: 'Urgent lab alert', badge: 'DIAGNOSTICS', title: 'Turn a pending MRI into a signed-off review in minutes.', metric: 'LR-8711 · Owen Carter', sub: 'Neurology · Dr. Julian Park', steps: [['Lab order queued', 'Clinician logs MRI scan request tied to PT-1047.'], ['Diagnostics tracks run', 'Status stays visible in the lab queue and overview briefing.'], ['Report marked ready', 'One-click status update notifies the care team.'], ['Clinician reviews', 'Report links directly back to Owen Carter’s visit.'], ['Audit trail updated', 'Timestamped completion recorded automatically.']], link: 'workspace.html?page=lab' },
    { label: 'Bed turnover', badge: 'FACILITIES', title: 'Move a discharged room from occupied to clean to ready.', metric: 'Bed A-105 · General Ward', sub: '12 of 20 beds open across 5 wards', steps: [['Patient discharged', 'Nurse clicks Release bed on the live bed board.'], ['Cleaning state triggered', 'Card highlights in amber so housekeeping sees it immediately.'], ['Room sanitized', 'Staff clicks Mark ready once turnover finishes.'], ['Occupancy updates', 'Overview ring and KPI count recalculate automatically.'], ['Next admission assigned', 'Front desk assigns the next waiting patient in one modal.']], link: 'workspace.html?page=beds' },
    { label: 'New admission', badge: 'FRONT DESK', title: 'Register a patient and link their first visit in 30 seconds.', metric: 'PT-2026-1049 · New Intake', sub: 'Zero duplicate entry across tabs', steps: [['Open Add Patient modal', 'Enter name, age, department, and assigned clinician.'], ['Record created', 'Unique PT-ID generated and added to the directory.'], ['Schedule visit', 'Patient appears immediately in the appointment picker.'], ['Assign bed if needed', 'Same patient name available on the ward bed board.'], ['Billing ready', 'Service charges link cleanly to the same profile.']], link: 'workspace.html?page=patients' },
    { label: 'Shift hand-off', badge: 'OPERATIONS', title: 'Give the incoming shift an instant briefing.', metric: 'Today’s Briefing · 4 Alerts', sub: 'Urgent labs, check-ins, turnovers & bills', steps: [['Switch role view', 'Incoming charge nurse selects their persona in the top bar.'], ['Scan Today’s briefing', 'See urgent labs, pending check-ins, and cleaning beds upfront.'], ['Check Work that needs you', 'Actionable queue highlights next steps with one-click buttons.'], ['Ask the Orb', 'Query "What needs attention?" for a concise shift summary.'], ['Keep moving', 'Every action stays synced in local browser storage.']], link: 'workspace.html?page=dashboard' },
    { label: 'Billing reconciliation', badge: 'REVENUE CYCLE', title: 'Reconcile pending service charges without spreadsheets.', metric: '$1,345 Total Sample Ledger', sub: 'Pending vs. collected tracked live', steps: [['Add service charge', 'Log consultation, imaging, or procedure by patient.'], ['Review pending total', 'Outstanding KPI updates in tabular currency format.'], ['Filter by status', 'Quick-filter Pending vs. Paid rows in one click.'], ['Record payment', 'Mark transaction paid directly from the ledger row.'], ['Export snapshot', 'Download CSV or JSON backup for external review.']], link: 'workspace.html?page=billing' }
  ];
  let activeUC = 0;
  function renderUseCases() {
    document.getElementById('usecaseTabs').innerHTML = usecases.map((u, i) => `
      <button class="pill-tab ${i === activeUC ? 'active' : ''}" data-uc="${i}">${esc(u.label)}</button>`).join('');
    const cur = usecases[activeUC];
    document.getElementById('usecaseTimeline').innerHTML = cur.steps.map(([h, d], i) => `
      <div class="timeline-item">
        <span class="timeline-idx">${i + 1}</span>
        <div><b>${esc(h)}</b><small>${esc(d)}</small></div>
      </div>`).join('');
    document.getElementById('usecasePreview').innerHTML = `
      <div>
        <div class="record-header">
          <span class="dash-badge gold">${esc(cur.badge)}</span>
          <span class="dash-badge emerald">LIVE IN DEMO</span>
        </div>
        <h3 style="margin:8px 0 8px;font-size:22px;letter-spacing:-0.02em">${esc(cur.title)}</h3>
        <p style="margin:0 0 20px;color:var(--ink-2);font-size:13px">${esc(cur.sub)}</p>
        <div style="padding:16px;border-radius:12px;background:var(--bg-elev);border:1px solid var(--border-strong);margin-bottom:24px">
          <small style="display:block;font-size:10px;letter-spacing:0.1em;color:var(--muted);text-transform:uppercase">ACTIVE RECORD</small>
          <strong style="font-size:16px;display:block;margin-top:4px" class="tabular">${esc(cur.metric)}</strong>
        </div>
      </div>
      <div style="padding-bottom:26px">
        <a class="pill-btn gold" href="${cur.link}">Try this workflow in workspace →</a>
      </div>`;
    document.querySelectorAll('[data-uc]').forEach(b => b.addEventListener('click', () => { activeUC = Number(b.dataset.uc); renderUseCases(); }));
  }
  renderUseCases();

  // 4. Who Uses It (8 Roles)
  const roles = [
    { id: 'director', name: 'Medical Director', sub: 'Hospital-wide clinical & capacity pulse', opens: 'Overview', page: 'dashboard', caps: [['Today’s briefing', 'Urgent labs & occupancy'], ['Department load', 'Cardiology to ER'], ['Care team roster', '40 clinicians'], ['Bed occupancy', 'Live 5-ward board'], ['Insights & CSV', 'Exportable metrics'], ['The Orb', 'Natural-language queries']] },
    { id: 'admin', name: 'Hospital Admin', sub: 'Operations, staffing & backups', opens: 'Overview', page: 'dashboard', caps: [['Executive KPIs', 'Census & utilization'], ['Activity trail', 'All workspace changes'], ['Settings & backup', 'JSON state export'], ['Billing ledger', 'Collected vs. pending'], ['Bed capacity', 'Turnover monitoring'], ['Role switcher', 'Preview any view']] },
    { id: 'frontdesk', name: 'Front Desk', sub: 'Arrivals, intake & scheduling', opens: 'Appointments', page: 'appointments', caps: [['Patient registration', 'Add new PT records'], ['Day schedule', 'Check-in & completion'], ['Clinician lookup', 'Specialty matching'], ['Quick search', 'Ctrl+K global filter'], ['Bed availability', 'Check open wards'], ['Billing hand-off', 'Log intake charges']] },
    { id: 'nurse', name: 'Charge Nurse', sub: 'Ward beds, turnover & care coordination', opens: 'Rooms & Beds', page: 'beds', caps: [['Live bed board', '20 beds across 5 wards'], ['Assign patient', 'One-click ward placement'], ['Release to cleaning', 'Housekeeping hand-off'], ['Mark room ready', 'Instant availability'], ['Lab tracking', 'Follow pending tests'], ['Shift briefing', 'Urgent alerts upfront']] },
    { id: 'clinician', name: 'Attending Clinician', sub: 'Assigned visits & diagnostic results', opens: 'Patients', page: 'patients', caps: [['Patient directory', 'Unified visit context'], ['Upcoming visits', 'Today’s assigned slots'], ['Lab requests', 'Order & review tests'], ['Complete visit', 'One-click status update'], ['Care team', 'On-call colleagues'], ['Orb assistant', 'Quick record lookup']] },
    { id: 'lab', name: 'Lab Director', sub: 'Diagnostics queue & sign-off', opens: 'Lab Reports', page: 'lab', caps: [['Lab queue', 'In-progress vs. ready'], ['New test request', 'CBC, MRI, Lipid, X-ray'], ['Mark report ready', 'Notify ordering doctor'], ['Urgent counter', 'Surfaced in briefing'], ['Patient linkage', 'No orphaned orders'], ['Audit trail', 'Sign-off timestamps']] },
    { id: 'billing', name: 'Billing Manager', sub: 'Service charges & payment tracking', opens: 'Billing', page: 'billing', caps: [['Charge ledger', 'Per-patient line items'], ['Add charge', 'Service & amount entry'], ['Record payment', 'Update status to Paid'], ['Outstanding KPI', 'Live tabular totals'], ['Collected KPI', 'Real-time revenue'], ['CSV export', 'Reconciliation ready']] },
    { id: 'portal', name: 'Patient / Family', sub: 'Transparent visit & bill summary', opens: 'Reports', page: 'reports', caps: [['Visit timeline', 'Arrival to discharge'], ['Assigned clinician', 'Clear care team info'], ['Lab status', 'See when results are ready'], ['Transparent charges', 'Itemized services'], ['Sample disclaimer', 'Local demo privacy'], ['Guided tour', 'Interactive walkthrough']] }
  ];
  let activeRole = 0;
  function renderRoles() {
    document.getElementById('rolesGrid').innerHTML = roles.map((r, i) => `
      <button class="role-card-btn ${i === activeRole ? 'active' : ''}" data-r="${i}">
        <strong>${esc(r.name)}</strong>
        <small>${esc(r.sub)}</small>
      </button>`).join('');
    const cur = roles[activeRole];
    document.getElementById('roleDetail').innerHTML = `
      <div class="record-header">
        <div>
          <span class="dash-badge gold">ROLE VIEW · ${esc(cur.name.toUpperCase())}</span>
          <h3 style="margin:8px 0 2px;font-size:20px">${esc(cur.name)} — opens on ${esc(cur.opens)}</h3>
        </div>
        <a class="pill-btn gold" href="workspace.html?role=${cur.id}&page=${cur.page}">Open as ${esc(cur.name)} →</a>
      </div>
      <div class="role-cap-grid">
        ${cur.caps.map(([h, d]) => `<div class="role-cap"><b>${esc(h)}</b><small>${esc(d)}</small></div>`).join('')}
      </div>`;
    document.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => { activeRole = Number(b.dataset.r); renderRoles(); }));
  }
  renderRoles();

  // 5. Human-in-the-loop staged card
  const stagedFeedback = document.getElementById('stagedFeedback');
  document.querySelectorAll('[data-staged]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.staged;
      if (act === 'confirm') stagedFeedback.textContent = '✓ Confirmed: Bed A-103 staged for Owen Carter and logged to the sample activity trail.';
      if (act === 'edit') stagedFeedback.textContent = '✎ Opened for editing: You can change the ward, bed, or assigned clinician before confirming.';
      if (act === 'discard') stagedFeedback.textContent = '✕ Discarded: No workspace record was modified.';
    });
  });

  // 6. 3D Wireframe Orb on Landing Page
  function startWireframeOrb(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2, R = w * 0.36;
    let angle = 0;
    function frame() {
      ctx.clearRect(0, 0, w, h);
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, R * 1.25);
      grad.addColorStop(0, 'rgba(167,139,250,0.42)');
      grad.addColorStop(0.55, 'rgba(139,92,246,0.12)');
      grad.addColorStop(1, 'rgba(139,92,246,0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = 'rgba(167,139,250,0.65)';
      ctx.lineWidth = 1.1;
      // Latitudes
      for (let i = -3; i <= 3; i++) {
        const lat = (i / 4) * (Math.PI / 2);
        const r = Math.cos(lat) * R;
        const y = cy + Math.sin(lat) * R;
        ctx.beginPath();
        ctx.ellipse(cx, y, r, r * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Rotating longitudes
      for (let j = 0; j < 6; j++) {
        const theta = angle + (j * Math.PI) / 6;
        const rx = Math.abs(Math.cos(theta)) * R;
        ctx.strokeStyle = j % 2 === 0 ? 'rgba(196,181,253,0.75)' : 'rgba(56,189,248,0.45)';
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.max(2, rx), R, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      angle += 0.008;
      requestAnimationFrame(frame);
    }
    frame();
  }
  startWireframeOrb(document.getElementById('landingOrbCanvas'));

  // Orb interactive Q&A
  const orbData = {
    Patients: 'There are 5 active sample patients in the directory (Mara Ellis, Owen Carter, Sofia Bennett, Ethan Cole, Amira Hayes) across Cardiology, Neurology, Orthopedics, and Ophthalmology.',
    Beds: '10 beds are occupied, 2 are in cleaning (A-105, B-203), and 8 beds are currently available across General Ward, Private, Semi-Private, ICU, and Emergency.',
    Labs: '3 lab orders are tracked: LR-8711 (MRI scan for Owen Carter) is Ready; LR-8712 (CBC) and LR-8710 (Lipid panel) are In progress.',
    Billing: 'Sample ledger shows $565 pending (Mara Ellis $340, Sofia Bennett $225) and $780 collected (Owen Carter MRI scan).',
    Schedule: '4 visits scheduled today starting at 09:00 (Mara Ellis · Checked in) through 10:30 (Ethan Cole · Scheduled).',
    'Care Team': '4 core clinicians on sample roster: Dr. Nadia Brooks, Dr. Julian Park, Dr. Rebecca Lin (On duty), and Dr. Emon Patel (On call).'
  };
  let orbMode = 'ask';
  const orbChipsEl = document.getElementById('orbChips');
  const orbAnsEl = document.getElementById('orbAnswer');
  const orbInput = document.getElementById('orbInput');
  orbChipsEl.innerHTML = Object.keys(orbData).map(k => `<button type="button" class="orb-chip" data-ok="${k}">${k}</button>`).join('');
  orbChipsEl.querySelectorAll('.orb-chip').forEach(ch => ch.addEventListener('click', () => {
    orbChipsEl.querySelectorAll('.orb-chip').forEach(x => x.classList.remove('active'));
    ch.classList.add('active');
    const k = ch.dataset.ok;
    const prefix = orbMode === 'do' ? 'Staged action suggestion: ' : orbMode === 'go' ? 'Route ready → workspace.html: ' : '';
    orbAnsEl.innerHTML = `<strong>${esc(k)} (${orbMode.toUpperCase()}):</strong> ${prefix}${esc(orbData[k])}`;
  }));
  document.querySelectorAll('[data-orb-mode]').forEach(b => b.addEventListener('click', () => {
    orbMode = b.dataset.orbMode;
    document.querySelectorAll('[data-orb-mode]').forEach(x => x.classList.toggle('active', x === b));
    orbInput.placeholder = orbMode === 'ask' ? 'Ask about open beds, pending labs, or today’s schedule…' : orbMode === 'do' ? 'Stage an action (e.g. assign bed, mark lab ready)…' : 'Jump to a screen (e.g. beds, billing, labs)…';
  }));
  document.getElementById('orbForm').addEventListener('submit', e => {
    e.preventDefault();
    const q = orbInput.value.trim().toLowerCase();
    if (!q) return;
    let reply = 'Open the interactive workspace to inspect live patients, beds, labs, and billing — or ask about beds, labs, patients, schedule, care team, or billing.';
    if (q.includes('bed') || q.includes('room')) reply = orbData.Beds;
    else if (q.includes('lab') || q.includes('mri') || q.includes('test')) reply = orbData.Labs;
    else if (q.includes('bill') || q.includes('pay') || q.includes('money') || q.includes('charge')) reply = orbData.Billing;
    else if (q.includes('patient') || q.includes('mara') || q.includes('owen')) reply = orbData.Patients;
    else if (q.includes('sched') || q.includes('appoint') || q.includes('visit')) reply = orbData.Schedule;
    else if (q.includes('doc') || q.includes('team') || q.includes('nurse')) reply = orbData['Care Team'];
    orbAnsEl.innerHTML = `<strong>Orb (${orbMode.toUpperCase()}):</strong> ${esc(reply)}`;
  });

  // 7. Everything in the Box (24 Modules)
  const modules = [
    ['Patients Directory', 'records', 'LIVE IN DEMO', 'emerald', 'Searchable patient census with registration modal.', 'patients'],
    ['Appointments Queue', 'care', 'LIVE IN DEMO', 'emerald', 'Daily visit schedule with check-in and completion.', 'appointments'],
    ['Live Bed Board', 'facilities', 'LIVE IN DEMO', 'emerald', '20-bed grid across 5 wards with 3-state turnover.', 'beds'],
    ['Lab Reports Queue', 'diagnostics', 'LIVE IN DEMO', 'emerald', 'Create test requests and mark reports ready.', 'lab'],
    ['Care Team Roster', 'records', 'LIVE IN DEMO', 'emerald', 'Clinicians, specialties, and live duty status.', 'doctors'],
    ['Billing & Charges', 'billing', 'LIVE IN DEMO', 'emerald', 'Patient charges, pending totals, and payment recording.', 'billing'],
    ['Executive Overview', 'insights', 'LIVE IN DEMO', 'emerald', 'Today’s briefing, occupancy ring, and KPI cards.', 'dashboard'],
    ['Activity Audit Trail', 'insights', 'LIVE IN DEMO', 'emerald', 'Timestamped feed of every workspace change.', 'dashboard'],
    ['Role Picker (8 Views)', 'care', 'LIVE IN DEMO', 'emerald', 'Switch workspace focus across 8 hospital personas.', 'dashboard'],
    ['Floating Orb Drawer', 'insights', 'LIVE IN DEMO', 'emerald', '3D wireframe assistant for Ask, Do, and Go.', 'dashboard'],
    ['Guided Product Tour', 'care', 'LIVE IN DEMO', 'emerald', 'Step-by-step interactive workspace walkthrough.', 'dashboard'],
    ['CSV & JSON Backups', 'insights', 'LIVE IN DEMO', 'emerald', 'Export reports or full local workspace state.', 'reports'],
    ['Triage Priority Rules', 'care', 'SIMULATED', 'cyan', 'Acuity tags and intake routing presets.', 'appointments'],
    ['Housekeeping Dispatch', 'facilities', 'SIMULATED', 'cyan', 'Automated bed cleaning queue after release.', 'beds'],
    ['Imaging Viewer Link', 'diagnostics', 'SIMULATED', 'cyan', 'Structured radiology status alongside lab orders.', 'lab'],
    ['Insurance Pre-Auth', 'billing', 'SIMULATED', 'cyan', 'Payer status tags staged on high-value procedures.', 'billing'],
    ['Shift Hand-off Brief', 'care', 'SIMULATED', 'cyan', 'Structured incoming shift digest card.', 'dashboard'],
    ['Discharge Checklist', 'records', 'SIMULATED', 'cyan', 'Multi-step sign-off before releasing a patient.', 'patients'],
    ['HL7 / FHIR Bridge', 'records', 'PLANNED', 'violet', 'Standards-based sync with external EHR systems.', 'settings'],
    ['Pharmacy Dispense', 'care', 'PLANNED', 'violet', 'Closed-loop medication administration tracking.', 'patients'],
    ['OR Suite Scheduler', 'facilities', 'PLANNED', 'violet', 'Block time and surgical turnover board.', 'beds'],
    ['Pathology Alerts', 'diagnostics', 'PLANNED', 'violet', 'Critical value escalation with read receipts.', 'lab'],
    ['Claims Clearinghouse', 'billing', 'PLANNED', 'violet', 'Automated 837/835 remittance reconciliation.', 'billing'],
    ['SSO & RBAC Guard', 'records', 'PLANNED', 'violet', 'Enterprise identity and role-based access control.', 'settings']
  ];
  const cats = [['all', 'All 24'], ['care', 'Care Ops 6'], ['records', 'Records 6'], ['diagnostics', 'Diagnostics 3'], ['facilities', 'Facilities 3'], ['billing', 'Billing 3'], ['insights', 'Insights 3']];
  let modCat = 'all';
  const modFiltersEl = document.getElementById('modFilters');
  const modCatalogEl = document.getElementById('modCatalog');
  const modSearchEl = document.getElementById('modSearch');
  function renderModules() {
    modFiltersEl.innerHTML = cats.map(([k, lbl]) => `<button class="pill-tab ${modCat === k ? 'active' : ''}" data-mc="${k}">${lbl}</button>`).join('');
    const q = modSearchEl.value.trim().toLowerCase();
    const list = modules.filter(m => (modCat === 'all' || m[1] === modCat) && (!q || m[0].toLowerCase().includes(q) || m[4].toLowerCase().includes(q)));
    modCatalogEl.innerHTML = list.map(m => `
      <a class="mod-card" href="workspace.html?page=${m[5]}">
        <div class="mod-top"><span class="dash-badge ${m[3]}">${m[2]}</span></div>
        <h3>${esc(m[0])}</h3>
        <p>${esc(m[4])}</p>
        <span class="mod-go">Open in workspace →</span>
      </a>`).join('') || `<p style="color:var(--muted);grid-column:1/-1;text-align:center;padding:24px">No modules match "${esc(q)}".</p>`;
    modFiltersEl.querySelectorAll('[data-mc]').forEach(b => b.addEventListener('click', () => { modCat = b.dataset.mc; renderModules(); }));
  }
  modSearchEl.addEventListener('input', renderModules);
  renderModules();

  // 8. Where to Begin (Checklist + Woven Loom SVG)
  const loomItems = [
    { label: 'Repeated patient intake', sub: 'Unify demographics, visits & clinician', color: '#34d399', checked: true },
    { label: 'Disconnected day schedules', sub: 'One shared appointment queue', color: '#e6b94c', checked: true },
    { label: 'Slow bed turnover', sub: 'Live occupied / cleaning / ready board', color: '#38bdf8', checked: true },
    { label: 'Unfollowed lab reports', sub: 'Clear ordering-to-ready hand-off', color: '#a78bfa', checked: true },
    { label: 'Late billing reconciliation', sub: 'Service charges linked to patient ledger', color: '#ec4899', checked: false },
    { label: 'Blind shift hand-offs', sub: 'Today’s briefing + floating Orb assistant', color: '#f97316', checked: false }
  ];
  function renderLoom() {
    document.getElementById('loomChecks').innerHTML = loomItems.map((it, i) => `
      <label class="check-item">
        <input type="checkbox" ${it.checked ? 'checked' : ''} data-li="${i}">
        <div><b>${esc(it.label)}</b><small>${esc(it.sub)}</small></div>
      </label>`).join('');
    const count = loomItems.filter(x => x.checked).length;
    document.getElementById('loomCount').textContent = `${count} / ${loomItems.length} WOVEN`;
    const svg = document.getElementById('loomSvg');
    const paths = loomItems.map((it, i) => {
      const y1 = 26 + i * 32;
      const opacity = it.checked ? 0.95 : 0.16;
      const width = it.checked ? 3.2 : 1.4;
      return `<path d="M 20 ${y1} C 140 ${y1}, 190 110, 290 110 L 395 110" fill="none" stroke="${it.color}" stroke-width="${width}" stroke-opacity="${opacity}" stroke-linecap="round"/>
              <circle cx="20" cy="${y1}" r="5" fill="${it.color}" fill-opacity="${opacity}"/>`;
    }).join('');
    svg.innerHTML = `${paths}
      <rect x="275" y="76" width="128" height="68" rx="14" fill="#141822" stroke="#e6b94c" stroke-dasharray="5 4" stroke-width="1.5"/>
      <text x="339" y="106" text-anchor="middle" fill="#f4f6fb" font-size="13" font-weight="700" font-family="Inter,sans-serif">One Record</text>
      <text x="339" y="125" text-anchor="middle" fill="#e6b94c" font-size="10" font-family="JetBrains Mono,monospace">${count} THREADS LIVE</text>`;
    document.querySelectorAll('[data-li]').forEach(cb => cb.addEventListener('change', () => {
      loomItems[Number(cb.dataset.li)].checked = cb.checked;
      renderLoom();
    }));
  }
  renderLoom();

  // 9. Book a demo modal
  const modalRoot = document.getElementById('demoModalRoot');
  document.getElementById('bookDemoBtn').addEventListener('click', () => {
    modalRoot.innerHTML = `
      <div class="modal-back" id="demoModalBack">
        <form class="modal-box" id="demoBookForm">
          <div class="record-header"><span class="dash-badge gold">GUIDED DEMO</span><button type="button" class="icon-circle" id="closeDemoModal">✕</button></div>
          <h3>Explore Haven Hospital OS</h3>
          <p>This is a self-contained local demo. Enter a name to personalize your walkthrough, or launch the interactive workspace immediately.</p>
          <div class="modal-field"><label>Your name</label><input name="name" placeholder="Dr. Alex Morgan" required></div>
          <div class="modal-field"><label>Hospital or clinic</label><input name="org" placeholder="Haven General Hospital" required></div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">
            <a class="pill-btn ghost" href="workspace.html?pick=1">Pick a role</a>
            <button class="pill-btn gold" type="submit">Launch personalized demo →</button>
          </div>
        </form>
      </div>`;
    document.getElementById('closeDemoModal').addEventListener('click', () => modalRoot.innerHTML = '');
    document.getElementById('demoModalBack').addEventListener('click', e => { if (e.target.id === 'demoModalBack') modalRoot.innerHTML = ''; });
    document.getElementById('demoBookForm').addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try { localStorage.setItem('haven-demo-user', JSON.stringify({ name: fd.get('name'), org: fd.get('org') })); } catch {}
      window.location.href = 'workspace.html?tour=1';
    });
  });
})();

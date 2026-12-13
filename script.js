/* ==========================================================================
   SmartCampus Facility Ops - Standalone Vanilla ES6 JavaScript
   ========================================================================== */

const STORAGE_KEYS = {
  COMPLAINTS: "sc_complaints_v1",
  NOTIFICATIONS: "sc_notifications_v1",
  THEME: "sc_theme_v1"
};

/* ---------- Reference Master Data ---------- */
const CATEGORIES = [
  { id: "Classroom", label: "Classroom", icon: "bi-easel2" },
  { id: "Hostel", label: "Hostel", icon: "bi-house-door" },
  { id: "Wi-Fi / Network", label: "Wi-Fi / Net", icon: "bi-wifi" },
  { id: "Laboratory", label: "Laboratory", icon: "bi-eyedropper" },
  { id: "Water & Plumb", label: "Water & Plumb", icon: "bi-droplet" },
  { id: "Electrical", label: "Electrical", icon: "bi-lightning-charge" },
  { id: "Cleaning", label: "Cleaning", icon: "bi-stars" },
  { id: "Furniture", label: "Furniture", icon: "bi-lamp" },
  { id: "Civil Work", label: "Civil Work", icon: "bi-bricks" },
  { id: "Other Issue", label: "Other Issue", icon: "bi-box-seam" }
];

const CAMPUS_BUILDINGS = [
  { id: "science_block", name: "Science Block (Block B)", code: "BLK-B", floors: "4 Floors" },
  { id: "block_a", name: "Block A (Engineering & Tech)", code: "BLK-A", floors: "5 Floors" },
  { id: "hostel_b", name: "Hostel Block B (Boys)", code: "HST-B", floors: "4 Floors" },
  { id: "hostel_g", name: "Hostel Block G (Girls)", code: "HST-G", floors: "4 Floors" },
  { id: "central_library", name: "Central Library Complex", code: "LIB-C", floors: "3 Floors" },
  { id: "student_center", name: "Student Center & Cafeteria", code: "STC-1", floors: "2 Floors" }
];

const CAMPUS_DEPARTMENTS = [
  {
    id: "dept-elec",
    name: "Electrical Maintenance Wing",
    shortCode: "ELEC-ENG",
    hodName: "Er. S. Ramanathan",
    hodEmail: "hod.electrical@university.edu",
    leadTechnician: "Eng. Ramesh Kumar",
    technicianPhone: "Ext #402",
    categoryKeys: ["Electrical"],
    slaHours: { critical: 2, high: 6, medium: 24, low: 48 }
  },
  {
    id: "dept-civil",
    name: "Civil Works & Water Supply Services",
    shortCode: "CIVIL-WTR",
    hodName: "Dr. K. Meenakshi",
    hodEmail: "hod.civil@university.edu",
    leadTechnician: "Karthik Rao",
    technicianPhone: "Ext #312",
    categoryKeys: ["Water & Plumb", "Civil Work"],
    slaHours: { critical: 2, high: 6, medium: 24, low: 48 }
  },
  {
    id: "dept-it",
    name: "Campus IT & Network Operations Center (NOC)",
    shortCode: "IT-NOC",
    hodName: "Prof. V. Anand",
    hodEmail: "hod.it@university.edu",
    leadTechnician: "Sanjay Verma",
    technicianPhone: "Ext #108",
    categoryKeys: ["Wi-Fi / Network"],
    slaHours: { critical: 1, high: 4, medium: 12, low: 24 }
  },
  {
    id: "dept-academic",
    name: "Academic Facilities & AV Media Operations",
    shortCode: "ACAD-AV",
    hodName: "Dr. T. Sundaram",
    hodEmail: "dean.acad@university.edu",
    leadTechnician: "David Raj",
    technicianPhone: "Ext #215",
    categoryKeys: ["Classroom", "Furniture"],
    slaHours: { critical: 2, high: 6, medium: 18, low: 36 }
  },
  {
    id: "dept-hostel",
    name: "Hostel & Residential Facilities Desk",
    shortCode: "RES-WARDEN",
    hodName: "Prof. M. Suresh",
    hodEmail: "chief.warden@university.edu",
    leadTechnician: "Inspector Natarajan",
    technicianPhone: "Ext #550",
    categoryKeys: ["Hostel"],
    slaHours: { critical: 2, high: 8, medium: 24, low: 48 }
  },
  {
    id: "dept-lab",
    name: "Laboratory Safety & Science Instrumentation",
    shortCode: "LAB-SAFETY",
    hodName: "Dr. Deepa Swaminathan",
    hodEmail: "lab.safety@university.edu",
    leadTechnician: "Pradeep S.",
    technicianPhone: "Ext #340",
    categoryKeys: ["Laboratory"],
    slaHours: { critical: 1, high: 4, medium: 12, low: 36 }
  },
  {
    id: "dept-sanitation",
    name: "Environmental Sanitation & Housekeeping",
    shortCode: "EST-CLEAN",
    hodName: "Mr. G. Kumar",
    hodEmail: "estate.sanitation@university.edu",
    leadTechnician: "Anil Kumar",
    technicianPhone: "Ext #204",
    categoryKeys: ["Cleaning", "Other Issue"],
    slaHours: { critical: 2, high: 6, medium: 12, low: 24 }
  }
];

const RECURRING_CLUSTERS = [
  {
    title: "Recurrent Air Conditioner Motor Overheating",
    category: "Electrical",
    building: "Science Block (Block B)",
    area: "Kalpana Chawla Hall, 3rd & 4th Floors",
    occurrences: 7,
    severity: "critical",
    rootCause: "Phase voltage unbalance from Substation 3 transformer causing compressor capacitor breakdown during peak thermal load.",
    action: "Install 3-phase automated voltage stabilizer across Block B chillers and replace tap changers."
  },
  {
    title: "Repeated 5GHz Wi-Fi Dropouts & Channel Congestion",
    category: "Wi-Fi / Network",
    building: "Hostel Block B (Boys)",
    area: "Floors 2 & 3 Corridors (AP-04 & AP-07)",
    occurrences: 12,
    severity: "high",
    rootCause: "Over-saturated 80MHz channel width with heavy packet collision during evening peak hours (8:00 PM - 11:30 PM).",
    action: "Split corridor access points onto dedicated DFS channels and deploy secondary Wi-Fi 6 AP."
  },
  {
    title: "Chronic Drainage Valve Backflow in Chemistry Wing",
    category: "Water & Plumb",
    building: "Science Block (Block B)",
    area: "Ground Floor Wet Laboratories 1 & 2",
    occurrences: 5,
    severity: "high",
    rootCause: "Corrosive chemical sediment accumulation in cast iron u-traps leading to partial blockages.",
    action: "Retrofit chemical-resistant HDP piping and schedule monthly pneumatic line purging."
  },
  {
    title: "High Temperature Projector Bulb Failure in Tech Halls",
    category: "Classroom",
    building: "Block A (Engineering & Tech)",
    area: "Lecture Theatres 101, 102 & 205",
    occurrences: 6,
    severity: "medium",
    rootCause: "Exhaust air filter clogging due to chalk dust ingress triggering thermal shutdown sensors.",
    action: "Transition overhead projectors to sealed solid-state laser engines with dust filtration grilles."
  }
];

/* ---------- Initial Demo Complaints & Notifications ---------- */
const INITIAL_COMPLAINTS = [
  {
    id: "CMP-1025",
    title: "Ceiling Fan Not Working in Room 204",
    description: "Ceiling fan stopped spinning and emitted a burning smell with loud noise during lecture.",
    category: "Electrical",
    building: "Science Block (Block B)",
    room: "Block B — Room 204",
    status: "Escalated",
    urgency: "high",
    studentName: "Alex Rivera",
    studentRollNo: "24BAD062",
    createdAt: "18-09-2026 • 09:30 AM",
    updatedAt: "Today, 01:25 PM",
    assignedDept: "Electrical Maintenance Wing",
    assignedHodName: "Er. S. Ramanathan",
    assignedTechName: "Eng. Ramesh Kumar",
    targetSlaHours: 6,
    officialNote: "Fan motor burned out. Replacement unit ordered and escalated to HOD due to SLA breach.",
    progressPercent: 65,
    imageUrl: "",
    mediaUrl: "",
    mediaType: "",
    timeline: [
      { stage: "1. Submitted", time: "09:30 AM", desc: "Reported by Alex Rivera (24BAD062).", state: "completed" },
      { stage: "2. Routed to Electrical Wing", time: "10:15 AM", desc: "Auto-dispatched to Eng. Ramesh Kumar.", state: "completed" },
      { stage: "3. Technician On-Site", time: "01:20 PM", desc: "Dismantling damaged fan assembly.", state: "completed" },
      { stage: "4. Escalated to HOD", time: "01:25 PM", desc: "6-hour SLA exceeded. Escalated to Er. S. Ramanathan.", state: "escalated" }
    ]
  },
  {
    id: "CMP-1026",
    title: "Wi-Fi keeps dropping intermittent signal",
    description: "Wi-Fi connection keeps disconnecting on the 3rd floor during online classes.",
    category: "Wi-Fi / Network",
    building: "Hostel Block B (Boys)",
    room: "Hostel Block B, 3rd Floor",
    status: "Acknowledged",
    urgency: "medium",
    studentName: "Alex Rivera",
    studentRollNo: "24BAD062",
    createdAt: "18-09-2026 • 11:10 AM",
    updatedAt: "2 hrs ago",
    assignedDept: "Campus IT & Network Operations Center (NOC)",
    assignedHodName: "Prof. V. Anand",
    assignedTechName: "Sanjay Verma",
    targetSlaHours: 12,
    officialNote: "Access point channel congestion identified. Re-configuring mesh frequency bands.",
    progressPercent: 35,
    imageUrl: "",
    mediaUrl: "",
    mediaType: "",
    timeline: [
      { stage: "1. Submitted", time: "11:10 AM", desc: "Complaint registered by student.", state: "completed" },
      { stage: "2. Acknowledged", time: "12:00 PM", desc: "NOC team reviewing access point logs.", state: "active" },
      { stage: "3. In Progress", time: "Pending", desc: "Field engineer AP inspection.", state: "pending" }
    ]
  },
  {
    id: "CMP-1027",
    title: "Water pipe leakage under lab sink 2",
    description: "Continuous dripping under wash basin in Organic Chemistry Lab 2 causing puddles near sockets.",
    category: "Water & Plumb",
    building: "Science Block (Block B)",
    room: "Chemistry Lab 2, Ground Floor",
    status: "Resolved",
    urgency: "medium",
    studentName: "Alex Rivera",
    studentRollNo: "24BAD062",
    createdAt: "17-09-2026 • 02:15 PM",
    updatedAt: "Yesterday, 05:40 PM",
    assignedDept: "Civil Works & Water Supply Services",
    assignedHodName: "Dr. K. Meenakshi",
    assignedTechName: "Karthik Rao",
    targetSlaHours: 24,
    officialNote: "Washer and pipe joint replaced. Pressure tested and sealed successfully.",
    progressPercent: 100,
    imageUrl: "",
    mediaUrl: "",
    mediaType: "",
    timeline: [
      { stage: "1. Submitted", time: "02:15 PM", desc: "Complaint captured.", state: "completed" },
      { stage: "2. In Progress", time: "03:30 PM", desc: "Technician Karthik Rao replaced fittings.", state: "completed" },
      { stage: "3. Resolved", time: "05:40 PM", desc: "Confirmed leak-free and verified.", state: "completed" }
    ]
  },
  {
    id: "CMP-1028",
    title: "Ceiling projector lamp flickering in Lecture Hall 1",
    description: "HDMI display blanks out every 3 minutes and the lamp warning LED is blinking red.",
    category: "Classroom",
    building: "Block A (Engineering & Tech)",
    room: "Room 101 Lecture Hall",
    status: "Submitted",
    urgency: "medium",
    studentName: "Priya Sharma",
    studentRollNo: "24CSE014",
    createdAt: "Today, 08:15 AM",
    updatedAt: "Today, 08:15 AM",
    assignedDept: "Academic Facilities & AV Media Operations",
    assignedHodName: "Dr. T. Sundaram",
    assignedTechName: "David Raj",
    targetSlaHours: 18,
    officialNote: "Queued for morning AV technician inspection.",
    progressPercent: 15,
    imageUrl: "",
    mediaUrl: "",
    mediaType: "",
    timeline: [
      { stage: "1. Submitted", time: "08:15 AM", desc: "Submitted by Priya Sharma (24CSE014).", state: "active" }
    ]
  },
  {
    id: "CMP-1029",
    title: "Trash overflow and wet floor in Corridor 2",
    description: "Recycling and food waste bin overfilled after symposium. Needs immediate sweep and mopping.",
    category: "Cleaning",
    building: "Student Center & Cafeteria",
    room: "2nd Floor Corridor",
    status: "In Progress",
    urgency: "low",
    studentName: "Rahul Verma",
    studentRollNo: "23MEC089",
    createdAt: "Today, 07:45 AM",
    updatedAt: "Today, 09:10 AM",
    assignedDept: "Environmental Sanitation & Housekeeping",
    assignedHodName: "Mr. G. Kumar",
    assignedTechName: "Anil Kumar",
    targetSlaHours: 24,
    officialNote: "Housekeeping staff dispatched with sanitation equipment.",
    progressPercent: 55,
    imageUrl: "",
    mediaUrl: "",
    mediaType: "",
    timeline: [
      { stage: "1. Submitted", time: "07:45 AM", desc: "Ticket logged.", state: "completed" },
      { stage: "2. In Progress", time: "09:10 AM", desc: "Cleaning crew on site.", state: "active" }
    ]
  }
];

const INITIAL_NOTIFICATIONS = [
  {
    id: "notif-1",
    complaintId: "CMP-1025",
    title: "SLA Breach Escalation",
    message: "CMP-1025 exceeded its 6-hour SLA and was escalated to Er. S. Ramanathan (HOD).",
    timestamp: "Today, 01:25 PM",
    read: false
  },
  {
    id: "notif-2",
    complaintId: "CMP-1027",
    title: "Complaint Resolved",
    message: "Your complaint CMP-1027 (Water pipe leakage) has been marked Resolved.",
    timestamp: "Yesterday, 05:40 PM",
    read: true
  },
  {
    id: "notif-3",
    complaintId: "",
    title: "Campus Maintenance Notice",
    message: "Routine water tank maintenance scheduled for Block B tomorrow 10:00 AM - 1:00 PM.",
    timestamp: "Yesterday, 09:00 AM",
    read: true
  }
];

/* ---------- Application State ---------- */
let state = {
  role: null, // "student" | "admin"
  currentUser: null,
  activeSection: "sec-student-dashboard",
  selectedBuilding: "ALL",
  complaints: loadFromStorage(STORAGE_KEYS.COMPLAINTS, INITIAL_COMPLAINTS),
  notifications: loadFromStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS),
  draftPhotoDataUrl: "",
  draftMediaDataUrl: "",
  draftMediaType: ""
};

let detailModalInstance;
let adminManageModalInstance;
let toastInstance;

/* ---------- Helpers ---------- */
function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(state.complaints));
  localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(state.notifications));
}

function getDeptForCategory(category) {
  return CAMPUS_DEPARTMENTS.find((d) => d.categoryKeys.includes(category)) || CAMPUS_DEPARTMENTS[0];
}

function getNowLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function statusBadgeHtml(status) {
  const map = {
    Submitted: "text-bg-secondary",
    Acknowledged: "text-bg-info",
    "In Progress": "text-bg-primary",
    Escalated: "text-bg-danger",
    Resolved: "text-bg-success"
  };
  return `<span class="badge ${map[status] || "text-bg-secondary"}">${escapeHtml(status)}</span>`;
}

function urgencyBadgeHtml(urgency) {
  const map = {
    critical: "bg-danger-subtle text-danger border border-danger-subtle",
    high: "bg-warning-subtle text-warning-emphasis border border-warning-subtle",
    medium: "bg-primary-subtle text-primary border border-primary-subtle",
    low: "bg-secondary-subtle text-secondary border border-secondary-subtle"
  };
  return `<span class="badge text-uppercase ${map[urgency] || map.medium}">${escapeHtml(urgency)}</span>`;
}

function showToast(message) {
  document.getElementById("appToastMsg").textContent = message;
  toastInstance.show();
}

/* ---------- View & Navigation Control ---------- */
function showView(viewId) {
  ["portalGateView", "studentLoginView", "adminLoginView", "mainAppView"].forEach((id) => {
    const el = document.getElementById(id);
    if (id === viewId) {
      el.classList.remove("d-none");
      el.classList.add("d-flex");
    } else {
      el.classList.add("d-none");
      el.classList.remove("d-flex");
    }
  });
}

function navigateToSection(sectionId) {
  state.activeSection = sectionId;
  document.querySelectorAll(".app-section").forEach((sec) => {
    sec.classList.toggle("d-none", sec.id !== sectionId);
  });

  const navContainer = state.role === "student" ? "#navStudentTabs" : "#navAdminTabs";
  document.querySelectorAll(`${navContainer} .nav-link`).forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });

  renderCurrentView();
}

function renderCurrentView() {
  updateNotificationBadge();
  if (state.role === "student") {
    renderStudentDashboard();
    renderStudentIssues();
    renderCampusMap();
    renderAlerts();
  } else if (state.role === "admin") {
    renderAdminDashboard();
    renderDepartments();
    renderRecurringAnalytics();
  }
}

/* ---------- Student Views ---------- */
function getStudentTickets() {
  if (!state.currentUser) return [];
  const roll = state.currentUser.rollNo.toLowerCase();
  const mine = state.complaints.filter((c) => c.studentRollNo.toLowerCase() === roll);
  return mine.length > 0 ? mine : state.complaints;
}

function renderStudentDashboard() {
  const tickets = getStudentTickets();
  document.getElementById("dashStudentName").textContent = state.currentUser?.name || "Student";

  const total = tickets.length;
  const active = tickets.filter((t) => ["Submitted", "Acknowledged", "In Progress"].includes(t.status)).length;
  const escalated = tickets.filter((t) => t.status === "Escalated").length;
  const resolved = tickets.filter((t) => t.status === "Resolved").length;

  document.getElementById("studentKpiRow").innerHTML = `
    <div class="col-6 col-lg-3">
      <div class="card border-0 shadow-sm kpi-card p-3">
        <div class="small text-secondary">Total Tickets</div>
        <div class="h3 fw-bold mb-0">${total}</div>
      </div>
    </div>
    <div class="col-6 col-lg-3">
      <div class="card border-0 shadow-sm kpi-card p-3" style="border-left-color:#0dcaf0;">
        <div class="small text-secondary">Active / In Progress</div>
        <div class="h3 fw-bold mb-0">${active}</div>
      </div>
    </div>
    <div class="col-6 col-lg-3">
      <div class="card border-0 shadow-sm kpi-card p-3" style="border-left-color:#dc3545;">
        <div class="small text-secondary">SLA Escalated</div>
        <div class="h3 fw-bold mb-0 text-danger">${escalated}</div>
      </div>
    </div>
    <div class="col-6 col-lg-3">
      <div class="card border-0 shadow-sm kpi-card p-3" style="border-left-color:#198754;">
        <div class="small text-secondary">Resolved</div>
        <div class="h3 fw-bold mb-0 text-success">${resolved}</div>
      </div>
    </div>
  `;

  document.getElementById("quickCategoryGrid").innerHTML = CATEGORIES.map(
    (cat) => `
      <div class="col-4 col-sm-3 col-lg-4">
        <div class="category-tile" data-quick-cat="${escapeHtml(cat.id)}">
          <i class="bi ${cat.icon} fs-4 text-primary d-block mb-1"></i>
          <div class="small fw-semibold text-truncate">${escapeHtml(cat.label)}</div>
        </div>
      </div>
    `
  ).join("");

  document.querySelectorAll("[data-quick-cat]").forEach((tile) => {
    tile.addEventListener("click", () => {
      document.getElementById("issueCategory").value = tile.dataset.quickCat;
      updateAutoRoutingPreview();
      navigateToSection("sec-student-report");
    });
  });

  const recent = tickets.slice(0, 4);
  document.getElementById("studentRecentList").innerHTML = recent.length
    ? recent.map((t) => renderCompactTicketRow(t)).join("")
    : `<p class="text-secondary small mb-0">No complaints reported yet.</p>`;

  bindTicketDetailTriggers();
}

function renderCompactTicketRow(t) {
  return `
    <div class="p-3 rounded border bg-body-tertiary d-flex flex-wrap justify-content-between align-items-center gap-2">
      <div>
        <div class="d-flex align-items-center gap-2 mb-1">
          <span class="fw-bold small text-primary">${escapeHtml(t.id)}</span>
          ${statusBadgeHtml(t.status)}
          ${urgencyBadgeHtml(t.urgency)}
        </div>
        <div class="fw-semibold small">${escapeHtml(t.title)}</div>
        <div class="text-secondary" style="font-size:0.78rem;">
          <i class="bi bi-geo-alt me-1"></i>${escapeHtml(t.building)} &bull; ${escapeHtml(t.room)}
        </div>
      </div>
      <button class="btn btn-sm btn-outline-primary view-ticket-btn" data-id="${escapeHtml(t.id)}">
        Inspect
      </button>
    </div>
  `;
}

function renderStudentIssues() {
  const query = document.getElementById("studentSearchInput").value.trim().toLowerCase();
  const statusFilter = document.getElementById("studentStatusFilter").value;

  const filtered = getStudentTickets().filter((t) => {
    const matchesQuery =
      !query ||
      t.id.toLowerCase().includes(query) ||
      t.title.toLowerCase().includes(query) ||
      t.building.toLowerCase().includes(query);
    const matchesStatus = statusFilter === "ALL" || t.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const grid = document.getElementById("studentIssuesGrid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="col-12"><div class="alert alert-light border text-center">No matching tickets found.</div></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (t) => `
      <div class="col-md-6">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="fw-bold text-primary small">${escapeHtml(t.id)}</span>
              <div class="d-flex gap-1">${urgencyBadgeHtml(t.urgency)} ${statusBadgeHtml(t.status)}</div>
            </div>
            <h6 class="fw-bold mb-1">${escapeHtml(t.title)}</h6>
            <p class="small text-secondary mb-2">${escapeHtml(t.description)}</p>
            <div class="small text-secondary mb-3">
              <i class="bi bi-building me-1"></i>${escapeHtml(t.building)} (${escapeHtml(t.room)})<br />
              <i class="bi bi-wrench-adjustable me-1"></i>${escapeHtml(t.assignedDept)}
            </div>
            <div class="mt-auto">
              <div class="d-flex justify-content-between small mb-1">
                <span>Repair Progress</span>
                <span class="fw-semibold">${t.progressPercent}%</span>
              </div>
              <div class="progress mb-3" style="height: 7px;">
                <div class="progress-bar ${t.status === "Resolved" ? "bg-success" : t.status === "Escalated" ? "bg-danger" : ""}" style="width: ${t.progressPercent}%"></div>
              </div>
              <button class="btn btn-outline-primary btn-sm w-100 view-ticket-btn" data-id="${escapeHtml(t.id)}">
                View Timeline &amp; Details
              </button>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  bindTicketDetailTriggers();
}

function renderCampusMap() {
  const grid = document.getElementById("campusMapGrid");
  grid.innerHTML = CAMPUS_BUILDINGS.map((b) => {
    const count = state.complaints.filter((c) => c.building === b.name && c.status !== "Resolved").length;
    const isSelected = state.selectedBuilding === b.name;
    return `
      <div class="col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm p-3 building-tile ${isSelected ? "selected" : ""}" data-building="${escapeHtml(b.name)}">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <span class="badge text-bg-light border">${escapeHtml(b.code)}</span>
            <span class="badge ${count > 0 ? "text-bg-warning" : "text-bg-success"}">
              ${count} Active
            </span>
          </div>
          <h6 class="fw-bold mb-1">${escapeHtml(b.name)}</h6>
          <div class="small text-secondary"><i class="bi bi-layers me-1"></i>${escapeHtml(b.floors)}</div>
        </div>
      </div>
    `;
  }).join("");

  document.querySelectorAll("[data-building]").forEach((tile) => {
    tile.addEventListener("click", () => {
      const clicked = tile.dataset.building;
      state.selectedBuilding = state.selectedBuilding === clicked ? "ALL" : clicked;
      renderCampusMap();
    });
  });

  const filtered =
    state.selectedBuilding === "ALL"
      ? state.complaints
      : state.complaints.filter((c) => c.building === state.selectedBuilding);

  document.getElementById("selectedBuildingHeading").textContent =
    state.selectedBuilding === "ALL"
      ? `All Campus Tickets (${filtered.length})`
      : `${state.selectedBuilding} (${filtered.length} Tickets)`;

  document.getElementById("buildingTicketList").innerHTML = filtered.length
    ? filtered.map((t) => renderCompactTicketRow(t)).join("")
    : `<p class="text-secondary small mb-0">No tickets logged for this building.</p>`;

  bindTicketDetailTriggers();
}

function renderAlerts() {
  const container = document.getElementById("alertsList");
  if (!state.notifications.length) {
    container.innerHTML = `<div class="alert alert-light border">No notifications available.</div>`;
    return;
  }

  container.innerHTML = state.notifications
    .map(
      (n) => `
      <div class="card border-0 shadow-sm ${n.read ? "" : "border-start border-4 border-primary"}">
        <div class="card-body py-3 d-flex justify-content-between align-items-start gap-3">
          <div>
            <div class="fw-bold small">
              ${escapeHtml(n.title)}
              ${n.read ? "" : `<span class="badge text-bg-primary ms-1">New</span>`}
            </div>
            <div class="small text-secondary">${escapeHtml(n.message)}</div>
            <div class="text-secondary mt-1" style="font-size:0.75rem;">${escapeHtml(n.timestamp)}</div>
          </div>
          ${
            n.complaintId
              ? `<button class="btn btn-sm btn-outline-primary view-ticket-btn" data-id="${escapeHtml(n.complaintId)}">Open</button>`
              : ""
          }
        </div>
      </div>
    `
    )
    .join("");

  bindTicketDetailTriggers();
}

function updateNotificationBadge() {
  const unread = state.notifications.filter((n) => !n.read).length;
  const badge = document.getElementById("navAlertCount");
  badge.textContent = unread;
  badge.classList.toggle("d-none", unread === 0);
}

/* ---------- Admin Views ---------- */
function renderAdminDashboard() {
  const all = state.complaints;
  const total = all.length;
  const open = all.filter((c) => c.status !== "Resolved").length;
  const escalated = all.filter((c) => c.status === "Escalated").length;
  const resolved = all.filter((c) => c.status === "Resolved").length;

  document.getElementById("adminKpiRow").innerHTML = `
    <div class="col-6 col-lg-3">
      <div class="card border-0 shadow-sm kpi-card p-3">
        <div class="small text-secondary">Total Campus Tickets</div>
        <div class="h3 fw-bold mb-0">${total}</div>
      </div>
    </div>
    <div class="col-6 col-lg-3">
      <div class="card border-0 shadow-sm kpi-card p-3" style="border-left-color:#fd7e14;">
        <div class="small text-secondary">Open Dispatch Queue</div>
        <div class="h3 fw-bold mb-0">${open}</div>
      </div>
    </div>
    <div class="col-6 col-lg-3">
      <div class="card border-0 shadow-sm kpi-card p-3" style="border-left-color:#dc3545;">
        <div class="small text-secondary">SLA Escalations</div>
        <div class="h3 fw-bold mb-0 text-danger">${escalated}</div>
      </div>
    </div>
    <div class="col-6 col-lg-3">
      <div class="card border-0 shadow-sm kpi-card p-3" style="border-left-color:#198754;">
        <div class="small text-secondary">Resolved Tickets</div>
        <div class="h3 fw-bold mb-0 text-success">${resolved}</div>
      </div>
    </div>
  `;

  const query = document.getElementById("adminSearchInput").value.trim().toLowerCase();
  const catFilter = document.getElementById("adminCategoryFilter").value;
  const statusFilter = document.getElementById("adminStatusFilter").value;
  const urgencyFilter = document.getElementById("adminUrgencyFilter").value;

  const filtered = all.filter((c) => {
    const matchQuery =
      !query ||
      c.id.toLowerCase().includes(query) ||
      c.title.toLowerCase().includes(query) ||
      c.studentName.toLowerCase().includes(query) ||
      c.building.toLowerCase().includes(query);
    const matchCat = catFilter === "ALL" || c.category === catFilter;
    const matchStatus = statusFilter === "ALL" || c.status === statusFilter;
    const matchUrgency = urgencyFilter === "ALL" || c.urgency === urgencyFilter;
    return matchQuery && matchCat && matchStatus && matchUrgency;
  });

  const tbody = document.getElementById("adminTicketsTableBody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-secondary">No complaints match your filters.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (c) => `
      <tr>
        <td>
          <div class="fw-bold text-primary small">${escapeHtml(c.id)}</div>
          <div class="text-secondary" style="font-size:0.75rem;">${escapeHtml(c.studentRollNo)}</div>
        </td>
        <td>
          <div class="fw-semibold small">${escapeHtml(c.title)}</div>
          <div class="text-secondary" style="font-size:0.78rem;">${escapeHtml(c.building)} &bull; ${escapeHtml(c.room)}</div>
        </td>
        <td><span class="badge text-bg-light border">${escapeHtml(c.category)}</span></td>
        <td>${urgencyBadgeHtml(c.urgency)}</td>
        <td>
          <div class="mb-1">${statusBadgeHtml(c.status)}</div>
          <div class="progress" style="height: 5px; width: 95px;">
            <div class="progress-bar ${c.status === "Resolved" ? "bg-success" : c.status === "Escalated" ? "bg-danger" : ""}" style="width: ${c.progressPercent}%"></div>
          </div>
        </td>
        <td>
          <div class="small fw-medium">${escapeHtml(c.assignedTechName || "Unassigned")}</div>
          <div class="text-secondary" style="font-size:0.75rem;">${escapeHtml(c.assignedDept)}</div>
        </td>
        <td class="text-end text-nowrap">
          <button class="btn btn-sm btn-outline-secondary view-ticket-btn me-1" data-id="${escapeHtml(c.id)}" title="Inspect">
            <i class="bi bi-eye"></i>
          </button>
          <button class="btn btn-sm btn-primary manage-ticket-btn" data-id="${escapeHtml(c.id)}">
            Manage
          </button>
        </td>
      </tr>
    `
    )
    .join("");

  bindTicketDetailTriggers();
  document.querySelectorAll(".manage-ticket-btn").forEach((btn) => {
    btn.addEventListener("click", () => openAdminManageModal(btn.dataset.id));
  });
}

function renderDepartments() {
  document.getElementById("departmentsGrid").innerHTML = CAMPUS_DEPARTMENTS.map((dept) => {
    const activeCount = state.complaints.filter(
      (c) => dept.categoryKeys.includes(c.category) && c.status !== "Resolved"
    ).length;

    return `
      <div class="col-md-6 col-lg-4">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge text-bg-primary">${escapeHtml(dept.shortCode)}</span>
              <span class="badge ${activeCount > 0 ? "text-bg-warning" : "text-bg-success"}">${activeCount} Active</span>
            </div>
            <h6 class="fw-bold mb-2">${escapeHtml(dept.name)}</h6>
            <div class="small text-secondary mb-2">
              <strong>HOD:</strong> ${escapeHtml(dept.hodName)}<br />
              <strong>Lead Tech:</strong> ${escapeHtml(dept.leadTechnician)} (${escapeHtml(dept.technicianPhone)})
            </div>
            <div class="small bg-body-tertiary rounded p-2">
              <strong>SLA Targets:</strong> Critical ${dept.slaHours.critical}h &bull; High ${dept.slaHours.high}h &bull; Med ${dept.slaHours.medium}h
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderRecurringAnalytics() {
  document.getElementById("recurringClustersGrid").innerHTML = RECURRING_CLUSTERS.map(
    (cluster) => `
      <div class="col-lg-6">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-center mb-2">
              ${urgencyBadgeHtml(cluster.severity)}
              <span class="badge text-bg-dark">${cluster.occurrences} Occurrences</span>
            </div>
            <h5 class="h6 fw-bold mb-1">${escapeHtml(cluster.title)}</h5>
            <div class="small text-secondary mb-3">
              <i class="bi bi-geo-alt me-1"></i>${escapeHtml(cluster.building)} &mdash; ${escapeHtml(cluster.area)}
            </div>
            <div class="small mb-2">
              <strong class="text-danger">Root Cause:</strong> ${escapeHtml(cluster.rootCause)}
            </div>
            <div class="small bg-success-subtle text-success-emphasis rounded p-2">
              <strong>Preventative Action:</strong> ${escapeHtml(cluster.action)}
            </div>
          </div>
        </div>
      </div>
    `
  ).join("");
}

/* ---------- Modals ---------- */
function bindTicketDetailTriggers() {
  document.querySelectorAll(".view-ticket-btn").forEach((btn) => {
    btn.addEventListener("click", () => openTicketDetailModal(btn.dataset.id));
  });
}

function openTicketDetailModal(ticketId) {
  const ticket = state.complaints.find((c) => c.id === ticketId);
  if (!ticket) return;

  document.getElementById("detailTicketId").textContent = ticket.id;
  document.getElementById("detailStatusBadge").innerHTML = statusBadgeHtml(ticket.status);
  document.getElementById("detailTitle").textContent = ticket.title;

  let mediaBlock = "";
  if (ticket.imageUrl) {
    mediaBlock += `<div class="mb-3"><div class="small fw-semibold mb-1">Attached Photo</div><img src="${ticket.imageUrl}" class="img-fluid rounded border" style="max-height:240px;" alt="Issue evidence" /></div>`;
  }
  if (ticket.mediaUrl && ticket.mediaType.startsWith("video")) {
    mediaBlock += `<div class="mb-3"><div class="small fw-semibold mb-1">Attached Video</div><video src="${ticket.mediaUrl}" controls class="w-100 rounded border" style="max-height:240px;"></video></div>`;
  } else if (ticket.mediaUrl && ticket.mediaType.startsWith("audio")) {
    mediaBlock += `<div class="mb-3"><div class="small fw-semibold mb-1">Attached Voice Note</div><audio src="${ticket.mediaUrl}" controls class="w-100"></audio></div>`;
  }

  document.getElementById("detailModalBody").innerHTML = `
    <p class="mb-3">${escapeHtml(ticket.description)}</p>
    ${mediaBlock}
    <div class="row g-2 small mb-3 bg-body-tertiary p-3 rounded">
      <div class="col-sm-6"><strong>Category:</strong> ${escapeHtml(ticket.category)}</div>
      <div class="col-sm-6"><strong>Urgency:</strong> ${urgencyBadgeHtml(ticket.urgency)}</div>
      <div class="col-sm-6"><strong>Building:</strong> ${escapeHtml(ticket.building)}</div>
      <div class="col-sm-6"><strong>Room:</strong> ${escapeHtml(ticket.room)}</div>
      <div class="col-sm-6"><strong>Reported By:</strong> ${escapeHtml(ticket.studentName)} (${escapeHtml(ticket.studentRollNo)})</div>
      <div class="col-sm-6"><strong>Target SLA:</strong> ${ticket.targetSlaHours} hours</div>
      <div class="col-sm-6"><strong>Department:</strong> ${escapeHtml(ticket.assignedDept)}</div>
      <div class="col-sm-6"><strong>Technician / HOD:</strong> ${escapeHtml(ticket.assignedTechName || "Pending")} / ${escapeHtml(ticket.assignedHodName || "N/A")}</div>
    </div>

    ${
      ticket.officialNote
        ? `<div class="alert alert-secondary small py-2 mb-3"><strong>Official Dispatch Note:</strong> ${escapeHtml(ticket.officialNote)}</div>`
        : ""
    }

    <h6 class="fw-bold mb-3">Ticket Lifecycle Timeline</h6>
    <div class="timeline-list">
      ${ticket.timeline
        .map(
          (step) => `
          <div class="timeline-item">
            <span class="timeline-dot ${step.state}"></span>
            <div class="d-flex justify-content-between">
              <strong class="small">${escapeHtml(step.stage)}</strong>
              <span class="text-secondary" style="font-size:0.75rem;">${escapeHtml(step.time)}</span>
            </div>
            <div class="small text-secondary">${escapeHtml(step.desc)}</div>
          </div>
        `
        )
        .join("")}
    </div>
  `;

  detailModalInstance.show();
}

function openAdminManageModal(ticketId) {
  const ticket = state.complaints.find((c) => c.id === ticketId);
  if (!ticket) return;

  document.getElementById("manageTicketId").value = ticket.id;
  document.getElementById("manageTicketIdLabel").textContent = ticket.id;
  document.getElementById("manageStatus").value = ticket.status;
  document.getElementById("manageTechName").value = ticket.assignedTechName || "";
  document.getElementById("manageProgress").value = ticket.progressPercent;
  document.getElementById("manageProgressVal").textContent = ticket.progressPercent;
  document.getElementById("manageOfficialNote").value = ticket.officialNote || "";

  adminManageModalInstance.show();
}

/* ---------- Form Setup & Auto-Routing ---------- */
function populateFormSelects() {
  const catOptions = CATEGORIES.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.id)}</option>`).join("");
  document.getElementById("issueCategory").innerHTML = catOptions;
  document.getElementById("adminCategoryFilter").innerHTML = `<option value="ALL">All Categories</option>${catOptions}`;

  document.getElementById("issueBuilding").innerHTML = CAMPUS_BUILDINGS.map(
    (b) => `<option value="${escapeHtml(b.name)}">${escapeHtml(b.name)}</option>`
  ).join("");

  updateAutoRoutingPreview();
}

function updateAutoRoutingPreview() {
  const category = document.getElementById("issueCategory").value;
  const urgency = document.getElementById("issueUrgency").value;
  const dept = getDeptForCategory(category);
  const sla = dept.slaHours[urgency] || 24;

  document.getElementById("autoRoutingPreview").innerHTML = `
    <i class="bi bi-signpost-split-fill fs-5"></i>
    <div>
      Auto-routed to <strong>${escapeHtml(dept.name)}</strong> (Lead: ${escapeHtml(dept.leadTechnician)}) &bull;
      Target SLA: <strong>${sla} hours</strong>
    </div>
  `;
}

/* ---------- Theme Persistence ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  }
}

/* ---------- Event Listeners ---------- */
document.addEventListener("DOMContentLoaded", () => {
  detailModalInstance = new bootstrap.Modal(document.getElementById("ticketDetailModal"));
  adminManageModalInstance = new bootstrap.Modal(document.getElementById("adminManageModal"));
  toastInstance = new bootstrap.Toast(document.getElementById("appToast"));

  applyTheme(localStorage.getItem(STORAGE_KEYS.THEME) || "light");
  populateFormSelects();

  // Portal Gate Navigation
  document.getElementById("enterStudentLoginBtn").addEventListener("click", () => showView("studentLoginView"));
  document.getElementById("enterAdminLoginBtn").addEventListener("click", () => showView("adminLoginView"));
  document.querySelectorAll(".back-to-gate").forEach((btn) =>
    btn.addEventListener("click", () => showView("portalGateView"))
  );

  // Student Login
  document.getElementById("studentLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.role = "student";
    state.currentUser = {
      name: document.getElementById("studentNameInput").value.trim(),
      rollNo: document.getElementById("studentRollInput").value.trim(),
      email: document.getElementById("studentEmailInput").value.trim()
    };

    document.getElementById("navUserName").textContent = state.currentUser.name;
    document.getElementById("navUserBadge").textContent = `Student • ${state.currentUser.rollNo}`;
    document.getElementById("navStudentTabs").classList.remove("d-none");
    document.getElementById("navAdminTabs").classList.add("d-none");

    showView("mainAppView");
    navigateToSection("sec-student-dashboard");
    showToast(`Signed in as ${state.currentUser.name}`);
  });

  // Admin Login
  document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.role = "admin";
    state.currentUser = {
      name: "Sarah Jenkins",
      staffId: document.getElementById("adminStaffIdInput").value.trim(),
      email: document.getElementById("adminEmailInput").value.trim()
    };

    document.getElementById("navUserName").textContent = state.currentUser.name;
    document.getElementById("navUserBadge").textContent = `Admin • ${state.currentUser.staffId}`;
    document.getElementById("navAdminTabs").classList.remove("d-none");
    document.getElementById("navStudentTabs").classList.add("d-none");

    showView("mainAppView");
    navigateToSection("sec-admin-dashboard");
    showToast("Signed in to Admin Dispatch Hub");
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    state.role = null;
    state.currentUser = null;
    showView("portalGateView");
  });

  // Theme Toggle
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-bs-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Navbar Tabs
  document.querySelectorAll("[data-section]").forEach((btn) => {
    btn.addEventListener("click", () => navigateToSection(btn.dataset.section));
  });

  document.getElementById("quickReportBtn").addEventListener("click", () => navigateToSection("sec-student-report"));
  document.getElementById("viewAllMyIssuesBtn").addEventListener("click", () => navigateToSection("sec-student-issues"));

  // Auto-routing listeners
  document.getElementById("issueCategory").addEventListener("change", updateAutoRoutingPreview);
  document.getElementById("issueUrgency").addEventListener("change", updateAutoRoutingPreview);

  // File Previews (Photo & Video/Audio)
  document.getElementById("issuePhoto").addEventListener("change", (e) => {
    const file = e.target.files[0];
    const img = document.getElementById("photoPreview");
    if (!file) {
      state.draftPhotoDataUrl = "";
      img.classList.add("d-none");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      state.draftPhotoDataUrl = reader.result;
      img.src = reader.result;
      img.classList.remove("d-none");
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("issueMedia").addEventListener("change", (e) => {
    const file = e.target.files[0];
    const videoEl = document.getElementById("videoPreview");
    const audioEl = document.getElementById("audioPreview");
    videoEl.classList.add("d-none");
    audioEl.classList.add("d-none");

    if (!file) {
      state.draftMediaDataUrl = "";
      state.draftMediaType = "";
      return;
    }
    const url = URL.createObjectURL(file);
    state.draftMediaDataUrl = url;
    state.draftMediaType = file.type;

    if (file.type.startsWith("video")) {
      videoEl.src = url;
      videoEl.classList.remove("d-none");
    } else if (file.type.startsWith("audio")) {
      audioEl.src = url;
      audioEl.classList.remove("d-none");
    }
  });

  document.getElementById("resetReportFormBtn").addEventListener("click", () => {
    state.draftPhotoDataUrl = "";
    state.draftMediaDataUrl = "";
    state.draftMediaType = "";
    document.getElementById("photoPreview").classList.add("d-none");
    document.getElementById("videoPreview").classList.add("d-none");
    document.getElementById("audioPreview").classList.add("d-none");
  });

  // Submit New Complaint
  document.getElementById("reportIssueForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const category = document.getElementById("issueCategory").value;
    const urgency = document.getElementById("issueUrgency").value;
    const dept = getDeptForCategory(category);
    const slaHours = dept.slaHours[urgency] || 24;
    const nextNum = 1030 + state.complaints.length;
    const ticketId = `CMP-${nextNum}`;
    const timeLabel = getNowLabel();

    const newComplaint = {
      id: ticketId,
      title: document.getElementById("issueTitle").value.trim(),
      description: document.getElementById("issueDescription").value.trim(),
      category,
      building: document.getElementById("issueBuilding").value,
      room: document.getElementById("issueRoom").value.trim(),
      status: "Submitted",
      urgency,
      studentName: state.currentUser.name,
      studentRollNo: state.currentUser.rollNo,
      createdAt: `Today • ${timeLabel}`,
      updatedAt: `Today, ${timeLabel}`,
      assignedDept: dept.name,
      assignedHodName: dept.hodName,
      assignedTechName: dept.leadTechnician,
      targetSlaHours: slaHours,
      officialNote: `Auto-routed to ${dept.name}. SLA target: ${slaHours} hours.`,
      progressPercent: 15,
      imageUrl: state.draftPhotoDataUrl,
      mediaUrl: state.draftMediaDataUrl,
      mediaType: state.draftMediaType,
      timeline: [
        { stage: "1. Submitted", time: timeLabel, desc: `Filed by ${state.currentUser.name} (${state.currentUser.rollNo}).`, state: "completed" },
        { stage: `2. Routed to ${dept.shortCode}`, time: timeLabel, desc: `Assigned to ${dept.leadTechnician} (SLA: ${slaHours}h).`, state: "active" }
      ]
    };

    state.complaints.unshift(newComplaint);
    state.notifications.unshift({
      id: `notif-${Date.now()}`,
      complaintId: ticketId,
      title: "Ticket Created & Routed",
      message: `${ticketId} routed to ${dept.name} with a ${slaHours}-hour SLA target.`,
      timestamp: `Today, ${timeLabel}`,
      read: false
    });

    saveState();
    form.reset();
    form.classList.remove("was-validated");
    document.getElementById("resetReportFormBtn").click();
    updateAutoRoutingPreview();

    navigateToSection("sec-student-issues");
    showToast(`Ticket ${ticketId} created and routed to ${dept.shortCode}!`);
  });

  // Search & Filter Listeners
  document.getElementById("studentSearchInput").addEventListener("input", renderStudentIssues);
  document.getElementById("studentStatusFilter").addEventListener("change", renderStudentIssues);
  document.getElementById("adminSearchInput").addEventListener("input", renderAdminDashboard);
  document.getElementById("adminCategoryFilter").addEventListener("change", renderAdminDashboard);
  document.getElementById("adminStatusFilter").addEventListener("change", renderAdminDashboard);
  document.getElementById("adminUrgencyFilter").addEventListener("change", renderAdminDashboard);

  // Mark All Alerts Read
  document.getElementById("markAllReadBtn").addEventListener("click", () => {
    state.notifications = state.notifications.map((n) => ({ ...n, read: true }));
    saveState();
    renderAlerts();
    updateNotificationBadge();
    showToast("All notifications marked as read.");
  });

  // Admin Progress Range Label
  document.getElementById("manageProgress").addEventListener("input", (e) => {
    document.getElementById("manageProgressVal").textContent = e.target.value;
  });

  // Admin Update Ticket Form
  document.getElementById("adminUpdateForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("manageTicketId").value;
    const status = document.getElementById("manageStatus").value;
    const techName = document.getElementById("manageTechName").value.trim();
    const progress = status === "Resolved" ? 100 : Number(document.getElementById("manageProgress").value);
    const note = document.getElementById("manageOfficialNote").value.trim();
    const timeLabel = getNowLabel();

    state.complaints = state.complaints.map((c) => {
      if (c.id !== id) return c;
      return {
        ...c,
        status,
        assignedTechName: techName || c.assignedTechName,
        progressPercent: progress,
        officialNote: note,
        updatedAt: `Today, ${timeLabel}`,
        timeline: [
          ...c.timeline.map((s) => ({ ...s, state: s.state === "active" ? "completed" : s.state })),
          {
            stage: `Status: ${status}`,
            time: timeLabel,
            desc: note || `Updated by Admin (${techName || "Dispatch Desk"}).`,
            state: status === "Escalated" ? "escalated" : status === "Resolved" ? "completed" : "active"
          }
        ]
      };
    });

    state.notifications.unshift({
      id: `notif-${Date.now()}`,
      complaintId: id,
      title: `Ticket ${id} Updated`,
      message: `Status changed to ${status} (${progress}% complete).`,
      timestamp: `Today, ${timeLabel}`,
      read: false
    });

    saveState();
    adminManageModalInstance.hide();
    renderCurrentView();
    showToast(`Ticket ${id} updated to ${status}.`);
  });

  // Admin Delete Ticket
  document.getElementById("deleteTicketBtn").addEventListener("click", () => {
    const id = document.getElementById("manageTicketId").value;
    state.complaints = state.complaints.filter((c) => c.id !== id);
    saveState();
    adminManageModalInstance.hide();
    renderCurrentView();
    showToast(`Ticket ${id} deleted.`);
  });

  // Reset Demo Data
  document.getElementById("resetDemoDataBtn").addEventListener("click", () => {
    state.complaints = structuredClone(INITIAL_COMPLAINTS);
    state.notifications = structuredClone(INITIAL_NOTIFICATIONS);
    saveState();
    renderCurrentView();
    showToast("Demo data restored.");
  });
});
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

const DB_NAME = "prajanik-vault";
const DB_VERSION = 1;
const STORE = "applications";
const KEY_STORAGE = "prajanik-demo-key-v2";
const USER_STORAGE = "prajanik-demo-user";
const LANG_STORAGE = "prajanik-lang";

const SERVICES = [
  {
    id: "pension",
    value: "Pension assistance",
    icon: "₹",
    sla: "7–15 days",
    title: "Pension assistance",
    summary: "Apply for old-age, widow, or disability welfare pension support.",
    docs: ["Age / identity proof (copy)", "Bank passbook reference", "Residence proof"]
  },
  {
    id: "ration",
    value: "Ration card service",
    icon: "▤",
    sla: "10–20 days",
    title: "Ration card service",
    summary: "New card request, family member addition, or address update.",
    docs: ["Family member details", "Current address proof", "Existing card number (if any)"]
  },
  {
    id: "income",
    value: "Income certificate",
    icon: "◈",
    sla: "5–10 days",
    title: "Income certificate",
    summary: "Annual household income verification for scholarships and schemes.",
    docs: ["Self-declaration note", "Employment / wage detail", "Address proof"]
  },
  {
    id: "residence",
    value: "Residence certificate",
    icon: "⌂",
    sla: "5–10 days",
    title: "Residence certificate",
    summary: "Official proof of local residence for education or public benefits.",
    docs: ["Utility bill or rent note", "Local ward / village name", "Identity proof copy"]
  },
  {
    id: "vital",
    value: "Birth / death certificate",
    icon: "✦",
    sla: "7–14 days",
    title: "Birth / death certificate",
    summary: "Request a certified extract or correction for civil registration records.",
    docs: ["Hospital / registrar reference", "Date & place of event", "Applicant contact details"]
  },
  {
    id: "other",
    value: "Other public service",
    icon: "＋",
    sla: "Varies",
    title: "Other public service",
    summary: "Prepare a general grievance, certificate, or welfare request offline.",
    docs: ["Written summary of request", "Reference number (if available)", "Supporting image or PDF"]
  }
];

const I18N = {
  en: {
    brandSub: "Offline Public Services",
    welcomeTitle: "Public services that keep moving, even offline.",
    welcomeLead: "Prepare welfare, ration, and certificate applications at home or at a CSC centre. Everything is encrypted and stored locally on this device until connectivity returns.",
    getStarted: "Get started",
    browseServices: "View services",
    howTitle: "How to get started",
    availableServices: "Public services directory",
    heroTitle: "Your service, even without a signal.",
    heroSub: "Prepare applications securely. Your work stays encrypted on this device until a connection is available.",
    saved: "Saved on this device",
    queue: "Waiting to sync",
    synced: "Demo synced",
    conn: "Connection",
    tabServices: "Services directory",
    tabNew: "New application",
    tabRecords: "My applications",
    tabProfile: "User details",
    tabHelp: "Help & access",
    servicesHeading: "Available public services",
    formHeading: "Prepare a public-service application",
    recordsHeading: "My applications",
    profileHeading: "Your user details",
    helpHeading: "Help in your language",
    applyNow: "Apply now",
    saveBtn: "Save securely offline",
    updateBtn: "Update encrypted draft",
    speakMsg: "Welcome to Prajanik. Choose a service from the directory, complete the application form, and save it securely offline. When internet is available, open My Applications and select Sync.",
    emptyRecords: "No applications saved yet. Start a draft from Services directory or New application."
  },
  te: {
    brandSub: "ఆఫ్‌లైన్ ప్రజా సేవలు",
    welcomeTitle: "సిగ్నల్ లేకపోయినా ఆగని ప్రజా సేవలు.",
    welcomeLead: "ఇంటి వద్ద లేదా CSC కేంద్రంలో సంక్షేమ, రేషన్ మరియు ధృవీకరణ దరఖాస్తులను సిద్ధం చేయండి. ఇంటర్నెట్ వచ్చే వరకు మీ డేటా ఈ పరికరంలో ఎన్‌క్రిప్ట్ చేసి భద్రపరచబడుతుంది.",
    getStarted: "ప్రారంభించండి",
    browseServices: "సేవలను చూడండి",
    howTitle: "ఎలా ప్రారంభించాలి",
    availableServices: "ప్రజా సేవల జాబితా",
    heroTitle: "సిగ్నల్ లేకపోయినా మీ సేవ అందుబాటులో ఉంటుంది.",
    heroSub: "దరఖాస్తులను సురక్షితంగా సిద్ధం చేయండి. ఇంటర్నెట్ వచ్చే వరకు మీ పని ఈ పరికరంలోనే ఉంటుంది.",
    saved: "ఈ పరికరంలో భద్రపరచినవి",
    queue: "సింక్ కోసం వేచి ఉన్నాయి",
    synced: "డెమో సింక్ అయింది",
    conn: "కనెక్షన్",
    tabServices: "సేవల జాబితా",
    tabNew: "కొత్త దరఖాస్తు",
    tabRecords: "నా దరఖాస్తులు",
    tabProfile: "వినియోగదారు వివరాలు",
    tabHelp: "సహాయం & యాక్సెస్",
    servicesHeading: "అందుబాటులో ఉన్న ప్రజా సేవలు",
    formHeading: "ప్రజా సేవా దరఖాస్తును సిద్ధం చేయండి",
    recordsHeading: "నా దరఖాస్తులు",
    profileHeading: "మీ వినియోగదారు వివరాలు",
    helpHeading: "మీ భాషలో సహాయం",
    applyNow: "ఇప్పుడు దరఖాస్తు చేయండి",
    saveBtn: "ఆఫ్‌లైన్‌లో సురక్షితంగా సేవ్ చేయండి",
    updateBtn: "డ్రాఫ్ట్‌ను అప్‌డేట్ చేయండి",
    speakMsg: "ప్రజానిక్‌కు స్వాగతం. సేవల జాబితా నుండి సేవను ఎంచుకొని, దరఖాస్తు వివరాలను నమోదు చేసి ఆఫ్‌లైన్‌లో భద్రపరచండి. ఇంటర్నెట్ వచ్చినప్పుడు నా దరఖాస్తులు తెరిచి సింక్ చేయండి.",
    emptyRecords: "ఇంకా దరఖాస్తులు సేవ్ చేయబడలేదు. సేవల జాబితా లేదా కొత్త దరఖాస్తు నుండి ప్రారంభించండి."
  },
  hi: {
    brandSub: "ऑफलाइन सार्वजनिक सेवाएं",
    welcomeTitle: "बिना इंटरनेट के भी चलती रहेंगी आपकी सार्वजनिक सेवाएं।",
    welcomeLead: "घर या CSC केंद्र पर कल्याण, राशन और प्रमाण पत्र के आवेदन तैयार करें। इंटरनेट आने तक आपका पूरा डेटा इसी डिवाइस पर एन्क्रिप्ट करके सुरक्षित रखा जाता है।",
    getStarted: "शुरू करें",
    browseServices: "सेवाएं देखें",
    howTitle: "शुरुआत कैसे करें",
    availableServices: "सार्वजनिक सेवाओं की सूची",
    heroTitle: "सिग्नल न होने पर भी आपकी सेवा जारी रहेगी।",
    heroSub: "आवेदन सुरक्षित रूप से तैयार करें। इंटरनेट उपलब्ध होने तक आपका काम इसी डिवाइस पर रहेगा।",
    saved: "इस डिवाइस में सहेजे गए",
    queue: "सिंक होने की प्रतीक्षा",
    synced: "डेमो सिंक हुआ",
    conn: "कनेक्शन",
    tabServices: "सेवाओं की सूची",
    tabNew: "नया आवेदन",
    tabRecords: "मेरे आवेदन",
    tabProfile: "उपयोगकर्ता विवरण",
    tabHelp: "सहायता व एक्सेस",
    servicesHeading: "उपलब्ध सार्वजनिक सेवाएं",
    formHeading: "सार्वजनिक सेवा आवेदन तैयार करें",
    recordsHeading: "मेरे आवेदन",
    profileHeading: "आपका उपयोगकर्ता विवरण",
    helpHeading: "आपकी भाषा में सहायता",
    applyNow: "आवेदन करें",
    saveBtn: "ऑफलाइन सुरक्षित सहेजें",
    updateBtn: "ड्राफ्ट अपडेट करें",
    speakMsg: "प्रजानिक में आपका स्वागत है। सेवाओं की सूची से सेवा चुनें, आवेदन भरें और ऑफलाइन सुरक्षित सहेजें। इंटरनेट आने पर मेरे आवेदन खोलें और सिंक करें।",
    emptyRecords: "अभी कोई आवेदन सहेजा नहीं गया है। सेवाओं की सूची या नया आवेदन से शुरुआत करें।"
  }
};

let db = null;
let cryptoKey = null;
let currentUser = null;
let selectedRole = "Citizen";
let pendingOtp = null;
let otpExpiresAt = 0;
let otpPhone = "";
let cachedRecords = [];
let activeModalRecord = null;
let deferredInstallPrompt = null;

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add("hidden"), 2800);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function getLang() {
  return localStorage.getItem(LANG_STORAGE) || "en";
}

function t(key) {
  const dict = I18N[getLang()] || I18N.en;
  return dict[key] || I18N.en[key] || key;
}

function applyTranslations() {
  $("#brandSub").textContent = t("brandSub");
  $("#welcomeTitle").textContent = t("welcomeTitle");
  $("#welcomeLead").textContent = t("welcomeLead");
  $("#getStartedText").textContent = t("getStarted");
  $("#browseServicesText").textContent = t("browseServices");
  $("#howTitle").textContent = t("howTitle");
  $("#availableServicesTitle").textContent = t("availableServices");
  $("#heroTitle").textContent = t("heroTitle");
  $("#heroSub").textContent = t("heroSub");
  $("#metricSavedLabel").textContent = t("saved");
  $("#metricQueueLabel").textContent = t("queue");
  $("#metricSyncedLabel").textContent = t("synced");
  $("#metricConnLabel").textContent = t("conn");
  $("#tabServices").textContent = t("tabServices");
  $("#tabNew").textContent = t("tabNew");
  $("#tabRecords").textContent = t("tabRecords");
  $("#tabProfile").textContent = t("tabProfile");
  $("#tabHelp").textContent = t("tabHelp");
  $("#servicesHeading").textContent = t("servicesHeading");
  $("#formHeading").textContent = t("formHeading");
  $("#recordsHeading").textContent = t("recordsHeading");
  $("#profileHeading").textContent = t("profileHeading");
  $("#helpHeading").textContent = t("helpHeading");
  $("#saveAppBtn").textContent = $("#editingId").value ? t("updateBtn") : t("saveBtn");
  document.documentElement.lang = getLang();
  renderServices();
  renderRecords();
  if (typeof updateVoiceUI === "function") updateVoiceUI();
}

function renderServices() {
  const applyLabel = escapeHtml(t("applyNow"));
  const buildCard = (svc, isWelcome) => `
    <article class="service-card">
      <div>
        <div class="service-card-top">
          <span class="service-icon" aria-hidden="true">${escapeHtml(svc.icon)}</span>
          <span class="service-sla">${escapeHtml(svc.sla)}</span>
        </div>
        <h3>${escapeHtml(svc.title)}</h3>
        <p>${escapeHtml(svc.summary)}</p>
        <ul class="service-docs">
          ${svc.docs.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
      </div>
      <button class="btn ${isWelcome ? "secondary" : "primary"}" type="button" data-apply-service="${escapeHtml(svc.value)}">
        ${applyLabel} →
      </button>
    </article>
  `;
  $("#welcomeServiceCards").innerHTML = SERVICES.map((s) => buildCard(s, true)).join("");
  $("#serviceCards").innerHTML = SERVICES.map((s) => buildCard(s, false)).join("");

  $$("[data-apply-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const svcValue = btn.getAttribute("data-apply-service");
      if (!currentUser) {
        sessionStorage.setItem("prajanik-pending-service", svcValue);
        showLogin();
        return;
      }
      resetApplicationForm();
      $("#appService").value = svcValue;
      switchTab("new");
      $("#appDetails").focus();
    });
  });
}

/* Navigation */
function showWelcome() {
  $("#welcomeScreen").classList.remove("hidden");
  $("#loginScreen").classList.add("hidden");
  $("#appShell").classList.add("hidden");
}

function showLogin() {
  $("#welcomeScreen").classList.add("hidden");
  $("#loginScreen").classList.remove("hidden");
  $("#appShell").classList.add("hidden");
  $("#loginPhone").focus();
}

function showApp(user) {
  currentUser = user;
  $("#welcomeScreen").classList.add("hidden");
  $("#loginScreen").classList.add("hidden");
  $("#appShell").classList.remove("hidden");
  $("#roleBadge").textContent = `${user.role} (Demo)`;
  $("#roleBadge").classList.remove("hidden");
  $("#logoutBtn").classList.remove("hidden");
  $("#heroUserLine").textContent = `${user.role} · ${user.id}`;
  $("#profileRole").value = `${user.role} (demo)`;
  $("#profileLoginId").value = user.id;
  loadProfile();
  refresh();

  const pendingService = sessionStorage.getItem("prajanik-pending-service");
  if (pendingService) {
    sessionStorage.removeItem("prajanik-pending-service");
    $("#appService").value = pendingService;
    switchTab("new");
  }
}

function switchTab(tabId) {
  $$(".tab").forEach((btn) => {
    const active = btn.dataset.tab === tabId;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  ["services", "new", "records", "profile", "help"].forEach((id) => {
    $("#" + id).classList.toggle("hidden", id !== tabId);
  });
  if (tabId === "records") refresh();
  if (tabId === "profile") loadProfile();
}

/* IndexedDB & Web Crypto */
function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function idbReq(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getCryptoKey() {
  const saved = localStorage.getItem(KEY_STORAGE) || sessionStorage.getItem("prajanik-demo-key");
  if (saved) {
    if (!localStorage.getItem(KEY_STORAGE)) {
      localStorage.setItem(KEY_STORAGE, saved);
    }
    const raw = Uint8Array.from(atob(saved), (c) => c.charCodeAt(0));
    return crypto.subtle.importKey("raw", raw, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
  }
  const generated = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
  const bytes = new Uint8Array(await crypto.subtle.exportKey("raw", generated));
  localStorage.setItem(KEY_STORAGE, btoa(String.fromCharCode(...bytes)));
  return generated;
}

async function encryptPacket(obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(obj));
  const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cryptoKey, encoded);
  return { iv: Array.from(iv), cipher: Array.from(new Uint8Array(cipher)) };
}

async function decryptPacket(packet) {
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: new Uint8Array(packet.iv) },
    cryptoKey,
    new Uint8Array(packet.cipher)
  );
  return JSON.parse(new TextDecoder().decode(plain));
}

async function loadAllRecords() {
  if (!db || !cryptoKey) return [];
  const rows = await idbReq(db.transaction(STORE, "readonly").objectStore(STORE).getAll());
  const out = [];
  for (const row of rows) {
    try {
      const data = await decryptPacket(row.packet);
      out.push({ ...data, id: row.id, status: row.status });
    } catch (err) {
      console.warn("Unable to decrypt stored record:", row.id, err);
    }
  }
  return out.sort((a, b) => b.created - a.created);
}

/* Network Status */
function updateNetwork() {
  const online = navigator.onLine;
  const badge = $("#offlineBadge");
  badge.textContent = online ? "● Online" : "● Offline Mode";
  badge.classList.toggle("online", online);
  badge.classList.toggle("offline", !online);
  $("#heroConnPill").textContent = online ? "Online" : "Offline";
  $("#connectionText").textContent = online ? "Online" : "Offline";
  $("#connectionHint").textContent = online ? "Ready to sync" : "Saving locally";
}

/* Records Rendering */
async function refresh() {
  cachedRecords = await loadAllRecords();
  const pending = cachedRecords.filter((r) => r.status !== "SYNCED").length;
  const synced = cachedRecords.filter((r) => r.status === "SYNCED").length;
  $("#savedCount").textContent = cachedRecords.length;
  $("#queueCount").textContent = pending;
  $("#syncedCount").textContent = synced;
  renderRecords();
}

function renderRecords() {
  const listEl = $("#recordsList");
  const query = ($("#recordSearch").value || "").trim().toLowerCase();
  const filter = $("#recordFilter").value || "ALL";

  const filtered = cachedRecords.filter((r) => {
    const matchesStatus = filter === "ALL" || r.status === filter;
    const hay = `${r.name} ${r.service} ${r.id} ${r.location || ""}`.toLowerCase();
    return matchesStatus && (!query || hay.includes(query));
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div class="empty-state">${escapeHtml(cachedRecords.length ? "No applications match your search/filter." : t("emptyRecords"))}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map((r) => {
    const stateClass = r.status === "SYNCED" ? "synced" : r.status === "CONFLICT" ? "conflict" : "";
    const stateLabel = r.status === "SYNCED" ? "Demo synced" : r.status === "CONFLICT" ? "Needs review" : "Saved offline";
    const ref = r.id.slice(0, 8).toUpperCase();
    const dateStr = new Date(r.date_modified || r.created).toLocaleString();
    return `
      <article class="record">
        <div class="record-main">
          <b>${escapeHtml(r.name)} · ${escapeHtml(r.service)}</b>
          <small>Ref ${escapeHtml(ref)} · ${escapeHtml(dateStr)}${r.attachment ? ` · 📎 ${escapeHtml(r.attachment.name)}` : ""}</small>
        </div>
        <div class="record-actions">
          <span class="state ${stateClass}">${stateLabel}</span>
          <button class="btn secondary" type="button" data-view-id="${escapeHtml(r.id)}">View / Receipt</button>
        </div>
      </article>
    `;
  }).join("");

  $$("[data-view-id]").forEach((btn) => {
    btn.addEventListener("click", () => openRecordModal(btn.getAttribute("data-view-id")));
  });
}

/* Modal / Receipt */
function openRecordModal(id) {
  const rec = cachedRecords.find((r) => r.id === id);
  if (!rec) return;
  activeModalRecord = rec;
  const ref = rec.id.slice(0, 8).toUpperCase();
  const statusLabel = rec.status === "SYNCED" ? "Demo synced" : "Saved offline";
  let attachHtml = "None";
  if (rec.attachment) {
    const kb = Math.max(1, Math.round((rec.attachment.size || 0) / 1024));
    attachHtml = `${escapeHtml(rec.attachment.name)} (${kb} KB) <button class="btn secondary" id="downloadAttachBtn" type="button" style="margin-left:8px;padding:4px 10px;font-size:12px;">Download</button>`;
  }

  $("#modalTitle").textContent = `${rec.service} — Ref ${ref}`;
  $("#modalBody").innerHTML = `
    <div class="receipt-grid">
      <div class="receipt-field"><span>Reference ID</span><strong>${escapeHtml(ref)}</strong></div>
      <div class="receipt-field"><span>Status</span><strong>${escapeHtml(statusLabel)}</strong></div>
      <div class="receipt-field"><span>Applicant Name</span><strong>${escapeHtml(rec.name)}</strong></div>
      <div class="receipt-field"><span>Mobile Number</span><strong>${escapeHtml(rec.mobile)}</strong></div>
      <div class="receipt-field"><span>Service Type</span><strong>${escapeHtml(rec.service)}</strong></div>
      <div class="receipt-field"><span>CSC / Village</span><strong>${escapeHtml(rec.location || "—")}</strong></div>
      <div class="receipt-field"><span>Created</span><strong>${escapeHtml(new Date(rec.created).toLocaleString())}</strong></div>
      <div class="receipt-field"><span>Last Modified</span><strong>${escapeHtml(new Date(rec.date_modified || rec.created).toLocaleString())}</strong></div>
      <div class="receipt-field"><span>Policy Rule Version</span><strong>${escapeHtml(rec.rule_version || "demo-v2")}</strong></div>
      <div class="receipt-field"><span>Role</span><strong>${escapeHtml(rec.submitted_by_role || "Citizen")}</strong></div>
      <div class="receipt-field wide"><span>Application Details</span><strong>${escapeHtml(rec.details)}</strong></div>
      <div class="receipt-field wide"><span>Supporting Attachment</span><strong>${attachHtml}</strong></div>
    </div>
    <p class="note">Acknowledgement generated locally by Prajanik Offline Prototype. Demo status only — no government server contacted.</p>
  `;

  if (rec.attachment) {
    $("#downloadAttachBtn").addEventListener("click", () => {
      const blob = new Blob([new Uint8Array(rec.attachment.data)], { type: rec.attachment.type || "application/octet-stream" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = rec.attachment.name || "attachment";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  $("#detailModal").classList.remove("hidden");
}

function closeModal() {
  $("#detailModal").classList.add("hidden");
  activeModalRecord = null;
}

function resetApplicationForm() {
  $("#editingId").value = "";
  $("#applicationForm").reset();
  $("#formModeChip").textContent = "New draft";
  $("#cancelEditBtn").classList.add("hidden");
  $("#saveAppBtn").textContent = t("saveBtn");
  $("#existingAttachmentNote").textContent = "Stored locally inside your encrypted draft. Avoid uploading sensitive documents on shared devices.";
  loadProfile(true);
}

/* Profile */
function profileKey() {
  return `prajanik-profile-${currentUser?.id || "guest"}`;
}

function loadProfile(onlyEmpty = false) {
  if (!currentUser) return;
  const saved = JSON.parse(localStorage.getItem(profileKey()) || "{}");
  const pf = $("#profileForm");
  for (const field of ["fullName", "mobile", "email", "village", "cscCenterId"]) {
    pf.elements[field].value = saved[field] || (field === "mobile" ? currentUser.id : "");
  }
  const af = $("#applicationForm");
  if (!onlyEmpty || !af.elements.name.value) af.elements.name.value = saved.fullName || af.elements.name.value;
  if (!onlyEmpty || !af.elements.mobile.value) af.elements.mobile.value = saved.mobile || currentUser.id;
  if (!onlyEmpty || !af.elements.location.value) af.elements.location.value = saved.village || af.elements.location.value;
}

/* Event Bindings */
$("#brandHomeBtn").addEventListener("click", () => (currentUser ? switchTab("services") : showWelcome()));
$("#getStartedBtn").addEventListener("click", showLogin);
$("#browseServicesWelcomeBtn").addEventListener("click", () => {
  $("#welcomeServicesPreview").scrollIntoView({ behavior: "smooth" });
});
$("#backToWelcomeBtn").addEventListener("click", showWelcome);

$$(".role-opt").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedRole = btn.dataset.role;
    $$(".role-opt").forEach((x) => x.classList.toggle("active", x === btn));
  });
});

$("#sendOtpBtn").addEventListener("click", () => {
  const phone = $("#loginPhone").value.trim();
  if (!/^[0-9]{10}$/.test(phone)) {
    $("#loginError").textContent = "Please enter a valid 10-digit mobile number.";
    return;
  }
  pendingOtp = String(Math.floor(100000 + Math.random() * 900000));
  otpExpiresAt = Date.now() + 5 * 60 * 1000;
  otpPhone = phone;
  $("#otpDemo").textContent = `Demo OTP: ${pendingOtp} · Valid for 5 minutes`;
  $("#otpDemo").classList.remove("hidden");
  $("#otpLabel").classList.remove("hidden");
  $("#verifyOtpBtn").classList.remove("hidden");
  $("#loginOtp").value = "";
  $("#loginOtp").focus();
  $("#loginError").textContent = "";
});

$("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = $("#loginPhone").value.trim();
  const otp = $("#loginOtp").value.trim();
  if (!pendingOtp || phone !== otpPhone || Date.now() > otpExpiresAt || otp !== pendingOtp) {
    $("#loginError").textContent = "Invalid or expired OTP. Generate a new OTP and try again.";
    return;
  }
  const user = { id: phone, role: selectedRole };
  sessionStorage.setItem(USER_STORAGE, JSON.stringify(user));
  pendingOtp = null;
  $("#loginError").textContent = "";
  toast(`Signed in as ${user.role}`);
  showApp(user);
});

$("#logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem(USER_STORAGE);
  currentUser = null;
  pendingOtp = null;
  $("#roleBadge").classList.add("hidden");
  $("#logoutBtn").classList.add("hidden");
  $("#loginForm").reset();
  $("#otpDemo").classList.add("hidden");
  $("#otpLabel").classList.add("hidden");
  $("#verifyOtpBtn").classList.add("hidden");
  showWelcome();
  toast("Signed out safely");
});

$$(".tab").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));

$("#language").addEventListener("change", (e) => {
  localStorage.setItem(LANG_STORAGE, e.target.value);
  applyTranslations();
});

$("#profileForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.currentTarget;
  const profile = Object.fromEntries(
    ["fullName", "mobile", "email", "village", "cscCenterId"].map((k) => [k, f.elements[k].value.trim()])
  );
  localStorage.setItem(profileKey(), JSON.stringify(profile));
  loadProfile();
  if (navigator.onLine && window.PrajanikCloud?.ready && currentUser?.id) {
    try {
      await window.PrajanikCloud.saveProfile(currentUser.id, profile, currentUser.role);
      $("#profileMessage").textContent = "✓ User details saved locally and synced to Firebase (prajank).";
      toast("Profile saved & synced to Firebase");
      return;
    } catch (err) {
      console.warn("Cloud profile sync failed:", err);
      $("#profileMessage").textContent = "✓ Saved locally (cloud sync failed — check Firestore rules).";
      toast("Profile saved locally");
      return;
    }
  }
  $("#profileMessage").textContent = "✓ User details saved locally. New forms will auto-fill from this profile.";
  toast("Profile saved locally");
});

$("#applicationForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!db || !cryptoKey) {
    $("#validation").textContent = "Secure local storage is unavailable in this browser context.";
    return;
  }
  const f = e.currentTarget;
  if (!f.reportValidity()) return;

  const editingId = $("#editingId").value;
  const existing = editingId ? cachedRecords.find((r) => r.id === editingId) : null;
  const file = $("#document").files[0];
  let attachment = existing?.attachment || null;

  if (file) {
    if (file.size > 5 * 1024 * 1024) {
      $("#validation").textContent = "Please choose a file smaller than 5 MB.";
      return;
    }
    attachment = {
      name: file.name,
      type: file.type,
      size: file.size,
      data: Array.from(new Uint8Array(await file.arrayBuffer()))
    };
  }

  const now = Date.now();
  const data = new FormData(f);
  const record = {
    name: data.get("name").trim(),
    mobile: data.get("mobile").trim(),
    service: data.get("service"),
    location: data.get("location").trim(),
    details: data.get("details").trim(),
    attachment,
    created: existing?.created || now,
    date_modified: now,
    rule_version: "demo-v2",
    submitted_by_role: currentUser?.role || "Citizen",
    client_id: existing?.client_id || crypto.randomUUID()
  };

  const id = editingId || crypto.randomUUID();
  const status = editingId ? "SAVED_OFFLINE" : "SAVED_OFFLINE";
  await idbReq(db.transaction(STORE, "readwrite").objectStore(STORE).put({
    id,
    packet: await encryptPacket(record),
    status
  }));

  resetApplicationForm();
  $("#validation").textContent = editingId ? "✓ Draft updated and re-encrypted locally." : "✓ Encrypted draft saved on this device.";
  toast(editingId ? "Draft updated offline" : "Application saved offline");
  await refresh();
  switchTab("records");
});

$("#cancelEditBtn").addEventListener("click", resetApplicationForm);
$("#recordSearch").addEventListener("input", renderRecords);
$("#recordFilter").addEventListener("change", renderRecords);

$("#syncBtn").addEventListener("click", async () => {
  if (!navigator.onLine) {
    toast("You are offline. Drafts remain safely queued on this device.");
    return;
  }
  if (!window.PrajanikCloud?.ready) {
    toast("Cloud database is still connecting or offline. Try again in a moment.");
    return;
  }
  const rows = await idbReq(db.transaction(STORE, "readonly").objectStore(STORE).getAll());
  let updated = 0;
  let failed = 0;
  let lastErr = "";
  for (const row of rows) {
    if (row.status === "SAVED_OFFLINE") {
      try {
        const plain = await decryptPacket(row.packet);
        await window.PrajanikCloud.syncApplication(row.id, plain, currentUser?.id);
        row.status = "SYNCED";
        await idbReq(db.transaction(STORE, "readwrite").objectStore(STORE).put(row));
        updated++;
      } catch (err) {
        failed++;
        lastErr = err?.code || err?.message || "Unknown error";
        console.warn("Firestore sync failed for", row.id, err);
      }
    }
  }
  await refresh();
  if (updated && !failed) {
    toast(`✓ Synced ${updated} application(s) to Firebase (prajank).`);
  } else if (failed) {
    toast(`Synced ${updated}, failed ${failed} (${lastErr}). Local drafts are safe.`);
  } else {
    toast("All applications are already synced to Firebase.");
  }
});

$("#exportBtn").addEventListener("click", () => {
  if (!cachedRecords.length) {
    toast("No applications to export yet.");
    return;
  }
  const exportData = cachedRecords.map(({ attachment, ...rest }) => ({
    ...rest,
    attachment: attachment ? { name: attachment.name, type: attachment.type, size: attachment.size } : null
  }));
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `prajanik-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("Backup exported as JSON");
});

$("#closeModalBtn").addEventListener("click", closeModal);
$("#detailModal").addEventListener("click", (e) => {
  if (e.target === $("#detailModal")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#detailModal").classList.contains("hidden")) closeModal();
});

$("#modalPrintBtn").addEventListener("click", () => window.print());

$("#modalEditBtn").addEventListener("click", () => {
  if (!activeModalRecord) return;
  const r = activeModalRecord;
  $("#editingId").value = r.id;
  $("#appName").value = r.name;
  $("#appMobile").value = r.mobile;
  $("#appService").value = r.service;
  $("#appLocation").value = r.location || "";
  $("#appDetails").value = r.details;
  $("#formModeChip").textContent = `Editing ${r.id.slice(0, 8).toUpperCase()}`;
  $("#cancelEditBtn").classList.remove("hidden");
  $("#saveAppBtn").textContent = t("updateBtn");
  $("#existingAttachmentNote").textContent = r.attachment
    ? `Current attachment: ${r.attachment.name}. Upload a new file only to replace it.`
    : "No attachment on this draft yet.";
  closeModal();
  switchTab("new");
});

$("#modalDeleteBtn").addEventListener("click", async () => {
  if (!activeModalRecord) return;
  if (!confirm("Delete this local application draft from this device?")) return;
  const delId = activeModalRecord.id;
  await idbReq(db.transaction(STORE, "readwrite").objectStore(STORE).delete(delId));
  if (navigator.onLine && window.PrajanikCloud?.ready && activeModalRecord.status === "SYNCED") {
    window.PrajanikCloud.deleteApplication(delId).catch((err) => console.warn("Cloud delete failed:", err));
  }
  closeModal();
  await refresh();
  toast("Application deleted");
});

$("#speakBtn").addEventListener("click", () => {
  vaSpeak(t("speakMsg"));
});

$("#stopBtn").addEventListener("click", () => window.speechSynthesis?.cancel());

$("#clearDataBtn").addEventListener("click", async () => {
  if (!confirm("Clear all locally saved demo applications and profiles on this device?")) return;
  if (db) {
    await idbReq(db.transaction(STORE, "readwrite").objectStore(STORE).clear());
  }
  Object.keys(localStorage).forEach((k) => {
    if (k.startsWith("prajanik-profile-")) localStorage.removeItem(k);
  });
  await refresh();
  toast("Local demo data cleared");
});

/* PWA Install Prompt */
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  $("#installBtn").classList.remove("hidden");
});

$("#installBtn").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  $("#installBtn").classList.add("hidden");
});

window.addEventListener("online", updateNetwork);
window.addEventListener("offline", updateNetwork);

/* =====================================================================
   OFFLINE-FIRST VOICE ASSISTANT (English, తెలుగు, हिन्दी)
   Designed for citizens in rural / no-network areas
   ===================================================================== */
const VA_TEXT = {
  en: {
    fab: "Voice Help",
    title: "Voice Assistant",
    sub: "Simple spoken help · Works offline",
    ready: "Tap any big button below to hear help in your language.",
    readPage: "Read this page",
    guideForm: "Guide my form",
    listServices: "Hear services",
    checkApps: "My applications",
    mic: "Speak command",
    slow: "Slow voice",
    normal: "Normal speed",
    stop: "Stop",
    note: "Voice reading works offline using your phone’s built-in voice. Voice-to-text may need internet on some phones.",
    noTts: "Spoken voice is not supported on this browser. Follow the highlighted instructions on screen.",
    noStt: "Voice typing is not supported on this browser. Please tap the big buttons instead.",
    sttOffline: "Voice-to-text needs internet on this phone. You can still use all voice-help buttons offline!",
    listening: "Listening… Say Pension, Ration, Income, Form, My applications, or Stop.",
    welcomeSpeech: "Welcome to Prajanik. You can use this website even without internet. Tap the yellow Get started button to sign in with your phone number. Or tap Hear services to listen to what services are available.",
    loginNoOtp: "This is the login page. First choose Citizen or C S C Worker. Then type your 10 digit mobile number and tap Generate O T P.",
    loginWithOtp: "For your safety, I will not read your O T P aloud. Please read the 6 digit code privately on the screen, type it into the box, and tap Verify O T P and sign in. Never share your O T P with anyone.",
    servicesSpeech: "Available public services are: 1, Pension assistance. 2, Ration card service. 3, Income certificate. 4, Residence certificate. 5, Birth or death certificate. 6, Other public service. Tap Apply now under the service you need.",
    formSpeech: "This is the application form. Tap Guide my form and I will help you fill every box one by one, slowly.",
    profileSpeech: "This is your User details page. Save your name, phone number, and village once. They will fill automatically on every new application.",
    helpSpeech: "This is the Help page. Use the Voice Help button anytime at the bottom corner. Your saved work stays safely locked on this phone even without internet.",
    appsCount: (total, pending) => total === 0
      ? "You have no saved applications yet. Tap Guide my form to start a new application."
      : `You have ${total} saved ${total === 1 ? "application" : "applications"} on this phone. ${pending} ${pending === 1 ? "is" : "are"} waiting to sync when internet returns.`,
    formSteps: [
      { sel: "#appName", msg: "Step 1: Type the applicant's full name in this highlighted box." },
      { sel: "#appMobile", msg: "Step 2: Type your 10 digit mobile number here." },
      { sel: "#appService", msg: "Step 3: Choose the service you need, like Pension, Ration card, or Income certificate." },
      { sel: "#appLocation", msg: "Step 4: Type your village, town, or C S C centre name. This is optional." },
      { sel: "#appDetails", msg: "Step 5: Write simply what help you need. Then scroll down and tap Save securely offline." }
    ],
    formDone: "You are ready! Tap the yellow Save securely offline button. Your application will stay safely saved on this phone."
  },
  te: {
    fab: "వాయిస్ సహాయం",
    title: "వాయిస్ సహాయకుడు",
    sub: "సులభమైన తెలుగు సూచనలు · ఆఫ్‌లైన్‌లో పనిచేస్తుంది",
    ready: "మీ భాషలో సహాయం వినడానికి కింది పెద్ద బటన్‌లను నొక్కండి.",
    readPage: "ఈ పేజీని చదువు",
    guideForm: "ఫారమ్ నింపడానికి సహాయం",
    listServices: "సేవలను వినండి",
    checkApps: "నా దరఖాస్తులు",
    mic: "మాట్లాడండి",
    slow: "నెమ్మదిగా చదువు",
    normal: "సాధారణ వేగం",
    stop: "ఆపు",
    note: "వాయిస్ చదవడం మీ ఫోన్ వాయిస్‌తో ఆఫ్‌లైన్‌లో పనిచేస్తుంది. కొన్ని ఫోన్‌లలో మాట్లాడి టైప్ చేయడానికి ఇంటర్నెట్ అవసరం కావచ్చు.",
    noTts: "ఈ బ్రౌజర్‌లో వాయిస్ అందుబాటులో లేదు. స్క్రీన్‌పై చూపిన సూచనలను అనుసరించండి.",
    noStt: "ఈ బ్రౌజర్‌లో వాయిస్ కమాండ్ అందుబాటులో లేదు. దయచేసి పెద్ద బటన్‌లను వాడండి.",
    sttOffline: "మాట్లాడి టైప్ చేయడానికి ఈ ఫోన్‌లో ఇంటర్నెట్ అవసరం. కానీ అన్ని వాయిస్ సహాయ బటన్‌లు ఆఫ్‌లైన్‌లో పనిచేస్తాయి!",
    listening: "వింటున్నాను… పెన్షన్, రేషన్, ఆదాయం, ఫారమ్, లేదా దరఖాస్తులు అని చెప్పండి.",
    welcomeSpeech: "ప్రజానిక్‌కు స్వాగతం. ఇంటర్నెట్ లేకపోయినా ఈ వెబ్‌సైట్ పనిచేస్తుంది. మీ ఫోన్ నంబర్‌తో లాగిన్ అవ్వడానికి పసుపు రంగు ప్రారంభించండి బటన్ నొక్కండి.",
    loginNoOtp: "ఇది లాగిన్ పేజీ. ముందుగా సిటిజన్ లేదా సి ఎస్ సి వర్కర్ ఎంచుకోండి. తర్వాత మీ పది అంకెల మొబైల్ నంబర్ నమోదు చేసి ఓ టీ పీ బటన్ నొక్కండి.",
    loginWithOtp: "భద్రత కోసం నేను మీ ఓ టీ పీ కోడ్‌ను చదవను. దయచేసి స్క్రీన్‌పై ఉన్న ఆరు అంకెలను ఎవరికీ చెప్పకుండా బాక్స్‌లో నమోదు చేసి లాగిన్ అవ్వండి.",
    servicesSpeech: "అందుబాటులో ఉన్న సేవలు: 1, పెన్షన్ సహాయం. 2, రేషన్ కార్డు సేవ. 3, ఆదాయ ధృవీకరణ పత్రం. 4, నివాస ధృవీకరణ పత్రం. 5, జనన లేదా మరణ ధృవీకరణ. 6, ఇతర ప్రజా సేవలు.",
    formSpeech: "ఇది దరఖాస్తు ఫారమ్. ఫారమ్ నింపడానికి సహాయం బటన్ నొక్కండి, నేను ఒక్కో బాక్స్ గురించి నెమ్మదిగా చెబుతాను.",
    profileSpeech: "ఇది మీ వినియోగదారు వివరాల పేజీ. మీ పేరు, ఫోన్ నంబర్, గ్రామం ఒకసారి సేవ్ చేయండి.",
    helpSpeech: "ఇది సహాయ పేజీ. ఎప్పుడైనా కింది మూలలో ఉన్న వాయిస్ సహాయం బటన్ నొక్కండి.",
    appsCount: (total, pending) => total === 0
      ? "ఇంకా ఏ దరఖాస్తులు సేవ్ చేయబడలేదు. కొత్త దరఖాస్తు ప్రారంభించండి."
      : `ఈ ఫోన్‌లో ${total} దరఖాస్తులు సేవ్ అయ్యాయి. ఇంటర్నెట్ వచ్చినప్పుడు సింక్ కోసం ${pending} వేచి ఉన్నాయి.`,
    formSteps: [
      { sel: "#appName", msg: "మొదటి దశ: ఈ బాక్స్‌లో దరఖాస్తుదారుడి పూర్తి పేరు రాయండి." },
      { sel: "#appMobile", msg: "రెండవ దశ: మీ పది అంకెల మొబైల్ నంబర్ రాయండి." },
      { sel: "#appService", msg: "మూడవ దశ: మీకు కావలసిన సేవను ఎంచుకోండి. ఉదాహరణకు పెన్షన్ లేదా రేషన్ కార్డు." },
      { sel: "#appLocation", msg: "నాలుగవ దశ: మీ గ్రామం లేదా పట్టణం పేరు రాయండి." },
      { sel: "#appDetails", msg: "ఐదవ దశ: మీకు కావలసిన సహాయం గురించి రాయండి. తర్వాత ఆఫ్‌లైన్‌లో సేవ్ బటన్ నొక్కండి." }
    ],
    formDone: "అన్నీ సిద్ధం! ఇప్పుడు పసుపు రంగు ఆఫ్‌లైన్‌లో సురక్షితంగా సేవ్ చేయండి బటన్ నొక్కండి."
  },
  hi: {
    fab: "वॉइस सहायता",
    title: "वॉइस सहायक",
    sub: "आसान हिंदी मदद · ऑफलाइन काम करता है",
    ready: "अपनी भाषा में मदद सुनने के लिए नीचे दिए गए बड़े बटन दबाएं।",
    readPage: "यह पेज पढ़ें",
    guideForm: "फॉर्म भरने में मदद",
    listServices: "सेवाएं सुनें",
    checkApps: "मेरे आवेदन",
    mic: "बोलकर बताएं",
    slow: "धीमी आवाज़",
    normal: "सामान्य गति",
    stop: "रोकें",
    note: "आवाज़ में पढ़ना आपके फोन से ऑफलाइन काम करता है। कुछ फोन में बोलकर लिखने के लिए इंटरनेट लग सकता है।",
    noTts: "इस ब्राउज़र में आवाज़ उपलब्ध नहीं है। स्क्रीन पर दिखाए गए निर्देश पढ़ें।",
    noStt: "इस ब्राउज़र में वॉइस कमांड उपलब्ध नहीं है। कृपया बड़े बटन दबाएं।",
    sttOffline: "बोलकर लिखने के लिए इंटरनेट चाहिए, लेकिन सभी वॉइस मदद बटन ऑफलाइन काम करते हैं!",
    listening: "सुन रहा हूँ… पेंशन, राशन, आय, फॉर्म, या आवेदन बोलें।",
    welcomeSpeech: "प्रजानिक में आपका स्वागत है। बिना इंटरनेट के भी यह वेबसाइट काम करती है। लॉगिन करने के लिए पीला शुरू करें बटन दबाएं।",
    loginNoOtp: "यह लॉगिन पेज है। पहले नागरिक या सी एस सी कार्यकर्ता चुनें। फिर अपना दस अंकों का मोबाइल नंबर डालकर ओ टी पी बनाएं।",
    loginWithOtp: "सुरक्षा के लिए मैं आपका ओ टी पी कोड नहीं पढूंगा। कृपया स्क्रीन पर दिख रहे छह अंक किसी को बताए बिना बॉक्स में भरें और लॉगिन करें।",
    servicesSpeech: "उपलब्ध सेवाएं हैं: 1, पेंशन सहायता। 2, राशन कार्ड सेवा। 3, आय प्रमाण पत्र। 4, निवास प्रमाण पत्र। 5, जन्म या मृत्यु प्रमाण पत्र। 6, अन्य सार्वजनिक सेवा।",
    formSpeech: "यह आवेदन फॉर्म है। फॉर्म भरने में मदद बटन दबाएं, मैं एक-एक बॉक्स आपको आराम से बताऊंगा।",
    profileSpeech: "यह आपकी जानकारी का पेज है। अपना नाम, मोबाइल और गांव एक बार सहेज दें।",
    helpSpeech: "यह सहायता पेज है। कभी भी नीचे कोने में वॉइस सहायता बटन दबाएं।",
    appsCount: (total, pending) => total === 0
      ? "अभी कोई आवेदन सहेजा नहीं गया है। नया आवेदन शुरू करें।"
      : `इस फोन में ${total} आवेदन सुरक्षित सहेजे गए हैं। ${pending} आवेदन इंटरनेट आने पर सिंक होने की प्रतीक्षा में हैं।`,
    formSteps: [
      { sel: "#appName", msg: "पहला कदम: इस बॉक्स में आवेदक का पूरा नाम लिखें।" },
      { sel: "#appMobile", msg: "दूसरा कदम: अपना दस अंकों का मोबाइल नंबर लिखें।" },
      { sel: "#appService", msg: "तीसरा कदम: अपनी सेवा चुनें, जैसे पेंशन या राशन कार्ड।" },
      { sel: "#appLocation", msg: "चौथा कदम: अपने गांव या कस्बे का नाम लिखें।" },
      { sel: "#appDetails", msg: "पांचवां कदम: अपनी ज़रूरत सरल शब्दों में लिखें। फिर ऑफलाइन सुरक्षित सहेजें बटन दबाएं।" }
    ],
    formDone: "सब तैयार है! अब पीला ऑफलाइन सुरक्षित सहेजें बटन दबाएं।"
  }
};

let vaSlow = false;
let vaStepIdx = -1;
let vaHighlighted = null;

function vt() {
  return VA_TEXT[getLang()] || VA_TEXT.en;
}

function updateVoiceUI() {
  const dict = vt();
  $("#voiceFabLabel").textContent = dict.fab;
  $("#vaTitle").textContent = dict.title;
  $("#vaSub").textContent = dict.sub;
  $("#vaReadPageLbl").textContent = dict.readPage;
  $("#vaGuideFormLbl").textContent = dict.guideForm;
  $("#vaListServicesLbl").textContent = dict.listServices;
  $("#vaCheckAppsLbl").textContent = dict.checkApps;
  $("#vaMicLbl").textContent = dict.mic;
  $("#vaSpeedLbl").textContent = vaSlow ? dict.normal : dict.slow;
  $("#vaStopLbl").textContent = dict.stop;
  $("#vaOfflineNote").textContent = dict.note;
}

function clearVaHighlight() {
  if (vaHighlighted) {
    vaHighlighted.classList.remove("va-highlight");
    vaHighlighted = null;
  }
}

function highlightElement(selector) {
  clearVaHighlight();
  const el = document.querySelector(selector);
  if (el) {
    vaHighlighted = el;
    el.classList.add("va-highlight");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    if (typeof el.focus === "function") el.focus({ preventScroll: true });
  }
}

let availableVoices = [];
function refreshVoices() {
  if (!("speechSynthesis" in window)) return [];
  availableVoices = window.speechSynthesis.getVoices() || [];
  return availableVoices;
}
if ("speechSynthesis" in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
}

function pickVoiceForLang(lang) {
  const voices = availableVoices.length ? availableVoices : refreshVoices();
  if (!voices.length) return null;
  if (lang === "te") {
    return (
      voices.find((v) => v.lang.toLowerCase() === "te-in") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("te")) ||
      voices.find((v) => /telugu|shruti|mohan|chitra/i.test(v.name)) ||
      null
    );
  }
  if (lang === "hi") {
    return (
      voices.find((v) => v.lang.toLowerCase() === "hi-in") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("hi")) ||
      voices.find((v) => /hindi|swara|madhur|kalpana|hemant/i.test(v.name)) ||
      null
    );
  }
  return (
    voices.find((v) => v.lang.toLowerCase() === "en-in") ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
    null
  );
}

let vaSpeakTimer = null;
function vaSpeak(text) {
  const dict = vt();
  const lang = getLang();
  $("#vaStatus").textContent = text;
  if (!("speechSynthesis" in window)) {
    toast(dict.noTts);
    return;
  }

  const matchedVoice = pickVoiceForLang(lang);
  if ((lang === "te" || lang === "hi") && availableVoices.length > 0 && !matchedVoice) {
    const langName = lang === "te" ? "Telugu (తెలుగు)" : "Hindi (हिन्दी)";
    const hint = lang === "te"
      ? "⚠ మీ పరికరంలో తెలుగు వాయిస్ ప్యాక్ ఇన్‌స్టాల్ కాలేదు. Windows: Settings → Time & language → Speech → Add voices → Telugu. Android: Settings → Text-to-speech → Telugu డౌన్‌లోడ్ చేయండి. (Chrome/Edge లో Online Telugu voice కూడా పనిచేస్తుంది.)"
      : `⚠ ${langName} voice pack is not installed on this device. Install it in Windows/Android Speech settings or use Chrome/Edge with online voices.`;
    $("#vaStatus").textContent = `${text}\n\n${hint}`;
    toast(`No ${langName} voice installed on this device`);
    return;
  }

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = matchedVoice ? matchedVoice.lang : (lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN");
  if (matchedVoice) utter.voice = matchedVoice;
  utter.rate = vaSlow ? 0.78 : 0.94;
  utter.onstart = () => $("#voiceOrb").classList.add("speaking");
  utter.onend = () => $("#voiceOrb").classList.remove("speaking");
  utter.onerror = (ev) => {
    $("#voiceOrb").classList.remove("speaking");
    if (ev.error && ev.error !== "canceled" && ev.error !== "interrupted") {
      toast(`Voice error (${ev.error}). Check ${lang === "te" ? "Telugu" : lang === "hi" ? "Hindi" : "English"} speech pack.`);
    }
  };

  window.speechSynthesis.cancel();
  clearTimeout(vaSpeakTimer);
  // Small delay avoids Chrome/Edge dropping speak() immediately after cancel()
  vaSpeakTimer = setTimeout(() => {
    try {
      window.speechSynthesis.speak(utter);
    } catch (err) {
      $("#voiceOrb").classList.remove("speaking");
      toast(dict.noTts);
    }
  }, 50);
}

function vaStop() {
  window.speechSynthesis?.cancel();
  $("#voiceOrb").classList.remove("speaking");
  clearVaHighlight();
}

function readCurrentPage() {
  const dict = vt();
  $("#vaStepBar").classList.add("hidden");
  clearVaHighlight();
  if (!$("#welcomeScreen").classList.contains("hidden")) {
    vaSpeak(dict.welcomeSpeech);
  } else if (!$("#loginScreen").classList.contains("hidden")) {
    if (pendingOtp && Date.now() <= otpExpiresAt) {
      vaSpeak(dict.loginWithOtp);
    } else {
      vaSpeak(dict.loginNoOtp);
    }
  } else if (!$("#services").classList.contains("hidden")) {
    vaSpeak(dict.servicesSpeech);
  } else if (!$("#new").classList.contains("hidden")) {
    vaSpeak(dict.formSpeech);
  } else if (!$("#records").classList.contains("hidden")) {
    const pending = cachedRecords.filter((r) => r.status !== "SYNCED").length;
    vaSpeak(dict.appsCount(cachedRecords.length, pending));
  } else if (!$("#profile").classList.contains("hidden")) {
    vaSpeak(dict.profileSpeech);
  } else {
    vaSpeak(dict.helpSpeech);
  }
}

function startFormGuide() {
  const dict = vt();
  if (!currentUser) {
    vaSpeak(dict.loginNoOtp);
    showLogin();
    return;
  }
  switchTab("new");
  vaStepIdx = 0;
  playFormStep();
}

function playFormStep() {
  const dict = vt();
  const steps = dict.formSteps;
  if (vaStepIdx < 0 || vaStepIdx >= steps.length) {
    $("#vaStepBar").classList.add("hidden");
    highlightElement("#saveAppBtn");
    vaSpeak(dict.formDone);
    return;
  }
  $("#vaStepBar").classList.remove("hidden");
  $("#vaStepText").textContent = `${vaStepIdx + 1} / ${steps.length}`;
  highlightElement(steps[vaStepIdx].sel);
  vaSpeak(steps[vaStepIdx].msg);
}

$("#voiceFab").addEventListener("click", () => {
  const panel = $("#voicePanel");
  const isOpen = !panel.classList.contains("hidden");
  panel.classList.toggle("hidden", isOpen);
  $("#voiceFab").setAttribute("aria-expanded", String(!isOpen));
  updateVoiceUI();
  if (!isOpen) {
    $("#vaStatus").textContent = vt().ready;
  } else {
    vaStop();
  }
});

$("#closeVoiceBtn").addEventListener("click", () => {
  $("#voicePanel").classList.add("hidden");
  $("#voiceFab").setAttribute("aria-expanded", "false");
  vaStop();
});

$("#vaReadPageBtn").addEventListener("click", readCurrentPage);
$("#vaGuideFormBtn").addEventListener("click", startFormGuide);
$("#vaListServicesBtn").addEventListener("click", () => {
  $("#vaStepBar").classList.add("hidden");
  clearVaHighlight();
  if (currentUser) switchTab("services");
  vaSpeak(vt().servicesSpeech);
});
$("#vaCheckAppsBtn").addEventListener("click", () => {
  $("#vaStepBar").classList.add("hidden");
  clearVaHighlight();
  if (!currentUser) {
    vaSpeak(vt().loginNoOtp);
    showLogin();
    return;
  }
  switchTab("records");
  const pending = cachedRecords.filter((r) => r.status !== "SYNCED").length;
  vaSpeak(vt().appsCount(cachedRecords.length, pending));
});

$("#vaStepRepeatBtn").addEventListener("click", playFormStep);
$("#vaStepNextBtn").addEventListener("click", () => {
  vaStepIdx++;
  playFormStep();
});

$("#vaSpeedBtn").addEventListener("click", () => {
  vaSlow = !vaSlow;
  $("#vaSpeedBtn").dataset.slow = String(vaSlow);
  updateVoiceUI();
  toast(vaSlow ? "Voice speed: Slow" : "Voice speed: Normal");
});

$("#vaStopBtn").addEventListener("click", vaStop);

$("#vaMicBtn").addEventListener("click", () => {
  const dict = vt();
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    vaSpeak(dict.noStt);
    return;
  }
  if (!navigator.onLine) {
    vaSpeak(dict.sttOffline);
    return;
  }
  const rec = new SpeechRec();
  rec.lang = getLang() === "te" ? "te-IN" : getLang() === "hi" ? "hi-IN" : "en-IN";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  $("#vaStatus").textContent = dict.listening;
  $("#voiceOrb").classList.add("speaking");

  rec.onresult = (event) => {
    const cmd = (event.results[0][0].transcript || "").toLowerCase();
    $("#vaStatus").textContent = `“${cmd}”`;
    if (cmd.includes("pension") || cmd.includes("పెన్షన్") || cmd.includes("पेंशन")) {
      if (currentUser) { switchTab("new"); $("#appService").value = "Pension assistance"; }
      startFormGuide();
    } else if (cmd.includes("ration") || cmd.includes("రేషన్") || cmd.includes("राशन")) {
      if (currentUser) { switchTab("new"); $("#appService").value = "Ration card service"; }
      startFormGuide();
    } else if (cmd.includes("income") || cmd.includes("ఆదాయ") || cmd.includes("आय")) {
      if (currentUser) { switchTab("new"); $("#appService").value = "Income certificate"; }
      startFormGuide();
    } else if (cmd.includes("residence") || cmd.includes("నివాస") || cmd.includes("निवास")) {
      if (currentUser) { switchTab("new"); $("#appService").value = "Residence certificate"; }
      startFormGuide();
    } else if (cmd.includes("application") || cmd.includes("record") || cmd.includes("దరఖాస్తు") || cmd.includes("आवेदन")) {
      $("#vaCheckAppsBtn").click();
    } else if (cmd.includes("service") || cmd.includes("సేవ") || cmd.includes("सेवा")) {
      $("#vaListServicesBtn").click();
    } else if (cmd.includes("form") || cmd.includes("guide") || cmd.includes("ఫారమ్") || cmd.includes("फॉर्म")) {
      startFormGuide();
    } else if (cmd.includes("stop") || cmd.includes("ఆపు") || cmd.includes("रोक")) {
      vaStop();
    } else {
      readCurrentPage();
    }
  };
  rec.onerror = () => {
    $("#voiceOrb").classList.remove("speaking");
    vaSpeak(dict.sttOffline);
  };
  rec.onend = () => $("#voiceOrb").classList.remove("speaking");
  rec.start();
});

window.addEventListener("prajanik-cloud-ready", () => {
  const el = $("#cloudStateText");
  if (el) el.textContent = `✓ Connected to Firebase Firestore (${window.PrajanikCloud.projectId}).`;
});

/* Bootstrap */
(async () => {
  const savedLang = getLang();
  $("#language").value = savedLang;
  applyTranslations();
  updateNetwork();

  try {
    if (!window.crypto?.subtle) throw new Error("Web Crypto API unavailable");
    db = await openDB();
    cryptoKey = await getCryptoKey();
    $("#storageState").textContent = "AES-GCM encrypted storage ready";
    $("#storageStateText").textContent = "✓ IndexedDB + Web Crypto AES-GCM active.";
  } catch (err) {
    $("#storageState").textContent = "Secure storage unavailable";
    $("#storageStateText").textContent = "Use HTTPS or localhost in a modern browser to enable encryption.";
    console.error(err);
  }

  const cloudEl = $("#cloudStateText");
  if (cloudEl) {
    cloudEl.textContent = window.PrajanikCloud?.ready
      ? `✓ Connected to Firebase Firestore (${window.PrajanikCloud.projectId}).`
      : "Offline — saving locally until Firebase connects.";
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
      .then(() => {
        $("#swStateText").textContent = "✓ Service worker registered — app works offline.";
      })
      .catch(() => {
        $("#swStateText").textContent = "Service worker unavailable (open over localhost or HTTPS).";
      });
  } else {
    $("#swStateText").textContent = "Service workers are not supported in this browser.";
  }

  try {
    const savedUser = JSON.parse(sessionStorage.getItem(USER_STORAGE) || "null");
    if (savedUser?.id) {
      showApp(savedUser);
    }
  } catch {
    sessionStorage.removeItem(USER_STORAGE);
  }
})();

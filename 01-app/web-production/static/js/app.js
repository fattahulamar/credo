const CREDO_CONTACT_EMAIL = "admin@credo.web.id";
const CREDO_ADMIN_EMAIL = "admin@credo.web.id";
const CREDO_TRAKTEER_URL = "https://trakteer.id/credo/tip";
const CREDO_GOOGLE_CLIENT_ID = "141301353144-3rsd0efclqp0tdj6ipegos8migencp98.apps.googleusercontent.com";
let GOOGLE_GIS_RAW_NONCE = "";
let GOOGLE_GIS_INIT_PROMISE = null;

const ICONS = {
  home: `<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/></svg>`,
  compass: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/></svg>`,
  user: `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>`,
  plus: `<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  search: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`,
  sun: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  moon: `<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`,
  x: `<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  heart: `<svg viewBox="0 0 24 24"><path d="M20.4 4.6a5.4 5.4 0 0 0-7.7 0L12 5.3l-.7-.7a5.4 5.4 0 0 0-7.7 7.7l.7.7L12 20.7l7.7-7.7.7-.7a5.4 5.4 0 0 0 0-7.7z"/></svg>`,
  message: `<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg>`,
  share: `<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>`,
  repeat: `<svg viewBox="0 0 24 24"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
  trash: `<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  lock: `<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  flag: `<svg viewBox="0 0 24 24"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
  check: `<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  book: `<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  edit: `<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
  zap: `<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  mail: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>`,
  globe: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a13 13 0 0 1 0 18 13 13 0 0 1 0-18z"/></svg>`,
  award: `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  upload: `<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  helpCircle: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  alertCircle: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  eye: `<svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg viewBox="0 0 24 24"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.8 21.8 0 0 1 5.06-5.94"/><path d="M9.9 4.24A10.9 10.9 0 0 1 12 5c7 0 11 7 11 7a21.8 21.8 0 0 1-3.17 4.35"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  image: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  fileText: `<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  externalLink: `<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  users: `<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  bell: `<svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  video: `<svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
  link: `<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="13" x2="22" y2="13"/></svg>`,
  download: `<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  camera: `<svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  paperclip: `<svg viewBox="0 0 24 24"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,
  barChart: `<svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
  sliders: `<svg viewBox="0 0 24 24"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
  pin: `<svg viewBox="0 0 24 24"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>`,
  chevronUp: `<svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>`,
  chevronDown: `<svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>`,
  menu: `<svg viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`,
  settings: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  logOut: `<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  flame: `<svg viewBox="0 0 24 24"><path d="M12 2c.5 3.2-1.5 5.2-3 6.8C7.2 10.6 6 12.2 6 14.5a6 6 0 0 0 12 0c0-3.2-1.8-6-4-8.2-.2 1.7-1.1 2.8-2.2 3.4.6-2.2.7-4.7.2-7.7z"/></svg>`,
  star: `<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  clock: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
  atSign: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>`,
  maximize: `<svg viewBox="0 0 24 24"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
  reply: `<svg viewBox="0 0 24 24"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>`,
  github: `<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.65 3.01 8.59 7.19 9.98.53.1.72-.23.72-.51 0-.25-.01-.93-.01-1.82-2.92.64-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.54-1.17-1.54-.96-.65.07-.64.07-.64 1.06.08 1.61 1.09 1.61 1.09.94 1.61 2.47 1.15 3.07.88.1-.68.37-1.15.67-1.41-2.33-.27-4.79-1.17-4.79-5.2 0-1.15.41-2.09 1.09-2.82-.11-.27-.47-1.34.1-2.79 0 0 .89-.28 2.9 1.08a10.1 10.1 0 0 1 5.28 0c2.01-1.36 2.9-1.08 2.9-1.08.58 1.45.21 2.52.1 2.79.68.73 1.09 1.67 1.09 2.82 0 4.04-2.46 4.93-4.81 5.19.38.33.72.97.72 1.96 0 1.42-.01 2.56-.01 2.91 0 .28.19.61.73.51A10.51 10.51 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M19.5 3h-15A1.5 1.5 0 0 0 3 4.5v15A1.5 1.5 0 0 0 4.5 21h15a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 19.5 3zM8.34 18.34H5.67V9.76h2.67v8.58zM7 8.58a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1zm11.34 9.76h-2.66v-4.17c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.24h-2.66V9.76h2.56v1.17h.04c.36-.67 1.22-1.39 2.52-1.39 2.7 0 3.19 1.77 3.19 4.08v4.72z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`,
  ban: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="5.6" y1="5.6" x2="18.4" y2="18.4"/></svg>`,
};

function stripEmojis(text) {
  return String(text || "")
    .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2300-\u23FF\u2B50\u2B55\u2605\u2606\u2665\u2661\u2726\u2727\u2728\u2764\u26A0\u23F3\u2630\uFE0F]/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/* ==================== BILINGUAL I18N (INDONESIA & ENGLISH) ==================== */
let CURRENT_LANG = "id";

function getLang() {
  return CURRENT_LANG === "en" ? "en" : "id";
}

function isEn() {
  return getLang() === "en";
}

function tr(idText, enText) {
  return isEn() ? enText : idText;
}

const CATEGORY_LABELS_EN = {
  "Akademik & Riset": "Academic & Research",
  "Bisnis & Startup": "Business & Startup",
  "Cerita Harian": "Daily Story",
  "Data & AI": "Data & AI",
  "Fotografi & Video": "Photography & Video",
  "Hobi & Kreativitas": "Hobbies & Creativity",
  "Kesehatan & Olahraga": "Health & Fitness",
  "Keuangan & Produktivitas": "Finance & Productivity",
  "Komunitas & Relawan": "Community & Volunteering",
  "Konten & Penulisan": "Content & Writing",
  "Musik & Seni": "Music & Arts",
  "Pemrograman & Web": "Programming & Web",
  "Pengembangan Diri": "Self-Development",
  "Product Design (UI/UX)": "Product Design (UI/UX)",
  "Refleksi & Ibadah": "Reflection & Mindfulness",
  "Visual & Branding": "Visual & Branding",
  "Lainnya": "Other",
};

function tCat(catId) {
  const raw = String(catId || "").trim();
  if (!raw) return "";
  return isEn() ? CATEGORY_LABELS_EN[raw] || raw : raw;
}

const SUB_CATEGORY_LABELS_EN = {
  // Akademik & Riset
  "Karya Ilmiah": "Academic Paper",
  "Riset Pengguna": "User Research",
  "Eksperimen Lab": "Lab Experiment",
  "Analisis Literatur": "Literature Review",
  "Presentasi & Seminar": "Presentation & Seminar",
  "Statistika": "Statistics",
  // Bisnis & Startup
  "Business Plan": "Business Plan",
  "Pitch Deck": "Pitch Deck",
  "Riset Pasar": "Market Research",
  "Strategi Marketing": "Marketing Strategy",
  "Validasi Produk": "Product Validation",
  "Operasional & UMKM": "Operations & SME",
  // Data & AI
  "SQL & Database": "SQL & Database",
  "Machine Learning": "Machine Learning",
  "Visualisasi Data": "Data Visualization",
  "Prompt & AI App": "Prompt & AI App",
  "Data Cleaning": "Data Cleaning",
  "Python Notebook": "Python Notebook",
  // Keuangan & Produktivitas
  "Budgeting": "Budgeting",
  "Analisis Investasi": "Investment Analysis",
  "Sistem Notion": "Notion System",
  "Manajemen Waktu": "Time Management",
  "Audit Keuangan": "Financial Audit",
  "Otomasi Kerja": "Workflow Automation",
  // Konten & Penulisan
  "Copywriting": "Copywriting",
  "Artikel & Esai": "Articles & Essays",
  "Script Video": "Video Script",
  "UX Writing": "UX Writing",
  "Jurnalistik": "Journalism",
  "Newsletter": "Newsletter",
  // Pemrograman & Web
  "Frontend Web": "Frontend Web",
  "Backend & API": "Backend & API",
  "Mobile App": "Mobile App",
  "Fullstack Project": "Fullstack Project",
  "DevOps & Cloud": "DevOps & Cloud",
  "Game & Interaktif": "Games & Interactive",
  // Product Design (UI/UX)
  "Wireframing": "Wireframing",
  "UI Visual Design": "UI Visual Design",
  "Design System": "Design System",
  "Prototyping": "Prototyping",
  "Usability Testing": "Usability Testing",
  "Case Study": "Case Study",
  // Visual & Branding
  "Logo & Identitas": "Logo & Identity",
  "Poster & Editorial": "Poster & Editorial",
  "Ilustrasi Digital": "Digital Illustration",
  "3D & Motion": "3D & Motion",
  "Kemasan Produk": "Product Packaging",
  "Social Media Kit": "Social Media Kit",
  // Cerita Harian
  "Catatan Kampus": "Campus Notes",
  "Refleksi Malam": "Night Reflection",
  "Momen Kecil": "Small Moments",
  "Curhat Progres": "Progress Reflections",
  "Pengalaman Baru": "New Experiences",
  "Cerita Akhir Pekan": "Weekend Stories",
  // Fotografi & Video
  "Street Photography": "Street Photography",
  "Portrait": "Portrait",
  "Sinematografi": "Cinematography",
  "Vlog Harian": "Daily Vlog",
  "Color Grading": "Color Grading",
  "Dokumentasi Event": "Event Documentation",
  // Hobi & Kreativitas
  "Sketsa & Gambar": "Sketching & Drawing",
  "Kerajinan DIY": "DIY Crafts",
  "Memasak & Kuliner": "Cooking & Culinary",
  "Membaca Buku": "Book Reading",
  "Gaming & Esports": "Gaming & Esports",
  "Koleksi & Review": "Collections & Reviews",
  // Kesehatan & Olahraga
  "Lari & Jogging": "Running & Jogging",
  "Gym & Calisthenics": "Gym & Calisthenics",
  "Bersepeda": "Cycling",
  "Renang & Kardio": "Swimming & Cardio",
  "Pola Tidur & Nutrisi": "Sleep & Nutrition",
  "Olahraga Tim": "Team Sports",
  // Komunitas & Relawan
  "Kepanitiaan": "Event Committee",
  "Aksi Sosial": "Social Action",
  "Mentoring": "Mentoring",
  "Diskusi Guild": "Guild Discussions",
  "Organisasi Kampus": "Student Organization",
  "Pengabdian Masyarakat": "Community Service",
  // Musik & Seni
  "Instrumen & Cover": "Instruments & Covers",
  "Produksi Musik": "Music Production",
  "Vokal & Paduan Suara": "Vocals & Choir",
  "Teater & Pertunjukan": "Theater & Performance",
  "Puisi & Sastra": "Poetry & Literature",
  "Kurasi Playlist": "Playlist Curation",
  // Pengembangan Diri
  "Public Speaking": "Public Speaking",
  "Belajar Bahasa": "Language Learning",
  "Habit Building": "Habit Building",
  "Manajemen Emosi": "Emotional Management",
  "Membaca Non-Fiksi": "Non-Fiction Reading",
  "Kepemimpinan": "Leadership",
  // Refleksi & Ibadah
  "Tilawah & Kajian": "Scripture & Study",
  "Jurnal Syukur": "Gratitude Journal",
  "Mindfulness": "Mindfulness",
  "Konsistensi Ibadah": "Daily Devotion",
  "Berbagi Kebaikan": "Acts of Kindness",
  "Evaluasi Diri": "Self-Evaluation",
};

const _SUB_CAT_EN_LOWER = Object.fromEntries(
  Object.entries(SUB_CATEGORY_LABELS_EN).map(([k, v]) => [k.toLowerCase(), v])
);

function tSub(subName) {
  const raw = String(subName || "").trim();
  if (!raw) return "";
  if (!isEn()) return raw;
  return SUB_CATEGORY_LABELS_EN[raw] || _SUB_CAT_EN_LOWER[raw.toLowerCase()] || raw;
}

let _SUB_TO_CAT_CACHE = null;
function findCategoryForSub(subName) {
  const key = String(subName || "").trim().toLowerCase();
  if (!key) return "";
  if (!_SUB_TO_CAT_CACHE) {
    _SUB_TO_CAT_CACHE = new Map();
    Object.entries(_SAFE_SUB_CATS || {}).forEach(([cat, subs]) => {
      if (Array.isArray(subs)) {
        subs.forEach((s) => _SUB_TO_CAT_CACHE.set(String(s).trim().toLowerCase(), cat));
      }
    });
  }
  return _SUB_TO_CAT_CACHE.get(key) || "";
}

function tLimitedTag(tag) {
  const raw = String(tag || "").trim();
  if (!raw || !isEn()) return raw;
  return raw
    .replace(/50 KREATOR PERTAMA/gi, "FIRST 50 CREATORS")
    .replace(/EDISI BETA 2026/gi, "BETA EDITION 2026");
}

function tMissionLabel(m) {
  if (!m) return "";
  if (!isEn()) return m.label || "";
  const min = Number(m.min || 1);
  const entryWord = min === 1 ? "entry" : "entries";
  switch (m.kind) {
    case "cat": {
      const catName = tCat((m.cats || [])[0] || "");
      return `Upload ${min} ${entryWord} in ${catName}`;
    }
    case "sub_cat": {
      const catId = m.cat || findCategoryForSub(m.sub);
      const subLbl = tSub(m.sub);
      return catId
        ? `Upload ${min} ${entryWord} in ${tCat(catId)} (${subLbl})`
        : `Upload ${min} ${entryWord} in ${subLbl}`;
    }
    case "multi_sub": {
      const parts = (m.subs || []).map((s) => {
        const c = findCategoryForSub(s);
        return c ? `1 ${tCat(c)} (${tSub(s)})` : tSub(s);
      });
      return `Combine ${parts.join(" + ")}`;
    }
    case "unique_subs":
      return `Use at least ${min} different sub-categories`;
    case "cat_unique_subs": {
      const catName = tCat((m.cats || [])[0] || "");
      return `Use at least ${min} different sub-categories in ${catName}`;
    }
    case "sub_cats_any": {
      const subsLbl = (m.subs || []).map((s) => tSub(s)).join(" / ");
      return `Upload ${min} ${entryWord} in ${subsLbl}`;
    }
    case "streak":
      return `Reach a ${min}-day active streak`;
    case "logs_or_cat": {
      const catName = tCat((m.cats || [])[0] || "Cerita Harian");
      return `Save ${min} Daily ${min === 1 ? "Log" : "Logs"} in AI Diary or ${catName}`;
    }
    case "multi_cat": {
      const parts = (m.reqs || []).map((r) => `${r.min} ${tCat((r.cats || [])[0] || "")}`);
      return `Combine ${parts.join(" + ")}`;
    }
    case "diff": {
      const allowed = Array.isArray(m.allowed) ? m.allowed : [];
      if (allowed.length === 1 && allowed[0] === "Very Hard") {
        return `Complete ${min} Very Hard ${entryWord}`;
      }
      if (allowed.includes("Hard") && !allowed.includes("Normal")) {
        return `Complete ${min} Hard or Very Hard ${entryWord}`;
      }
      if (allowed.includes("Normal") && !allowed.includes("Easy")) {
        return `At least ${min} Normal or higher ${entryWord}`;
      }
      return `Complete ${min} Easy or higher ${entryWord}`;
    }
    case "certs":
      return `Upload at least ${min} ${min === 1 ? "Certificate" : "Certificates"} to Profile`;
    case "daily_logs":
      return `Record at least ${min} Daily ${min === 1 ? "Log" : "Logs"} in AI Diary`;
    case "missions_posted":
      return `Publish ${min} collaboration ${min === 1 ? "post" : "posts"}`;
    case "level":
      return `Reach at least Level ${min}`;
    case "certs_and_level":
      return `Upload ${m.certsMin} ${m.certsMin === 1 ? "Certificate" : "Certificates"} & reach Level ${m.levelMin}`;
    case "polymath":
      return `Upload across at least ${m.catsMin} categories (${m.totalMin}+ total entries)`;
    case "missions_and_logs":
      return `Publish ${m.missionsMin} collaboration ${m.missionsMin === 1 ? "post" : "posts"} & record ${m.logsMin} Daily Logs`;
    case "missions_and_level":
      return `Publish ${m.missionsMin} collaboration ${m.missionsMin === 1 ? "post" : "posts"} & reach Level ${m.levelMin}`;
    case "certs_and_logs":
      return `Upload ${m.certsMin} ${m.certsMin === 1 ? "Certificate" : "Certificates"} & record ${m.logsMin} Daily Logs`;
    case "logs_and_level":
      return `Record ${m.logsMin} Daily Logs & reach Level ${m.levelMin}`;
    default:
      return m.label || "";
  }
}

function initLang() {
  try {
    const saved = localStorage.getItem("credo_lang");
    CURRENT_LANG = saved === "en" ? "en" : "id";
  } catch (_) {
    CURRENT_LANG = "id";
  }
  document.documentElement.lang = CURRENT_LANG;
  applyStaticTranslations();
}

function setLang(lang) {
  const next = lang === "en" ? "en" : "id";
  CURRENT_LANG = next;
  try {
    localStorage.setItem("credo_lang", next);
  } catch (_) {}
  document.documentElement.lang = next;
  // Reset AI Diary interaction thread so Gemini immediately replies in the newly selected language
  if (typeof UI !== "undefined" && UI) {
    UI.diaryInteractionId = "";
  }
  applyStaticTranslations();
  if (document.getElementById("settingsModal")?.classList.contains("open")) {
    renderSettingsModal();
  }
  if (document.getElementById("authModal")?.classList.contains("open")) {
    renderAuthModal();
  }
  if (document.getElementById("personalStatsModal")?.classList.contains("open")) {
    openPersonalStatsModal();
  }
  if (document.getElementById("streakModal")?.classList.contains("open")) {
    renderStreakModal();
  }
  if (document.getElementById("notificationsModal")?.classList.contains("open")) {
    renderNotificationsModal();
    hydrateIcons();
  }
  if (STATE) renderApp();
  toast(next === "en" ? "Language switched to English" : "Bahasa diubah ke Bahasa Indonesia");
}

function setElText(sel, text) {
  const el = typeof sel === "string" ? document.querySelector(sel) : sel;
  if (el) el.textContent = text;
}

function setElPlaceholder(sel, text) {
  const el = typeof sel === "string" ? document.querySelector(sel) : sel;
  if (el) el.setAttribute("placeholder", text);
}

function applyStaticTranslations() {
  // Header & Navigation
  setElText(".search-trigger-text", tr("Cari pengguna, karya, title...", "Search users, works, titles..."));
  const streakPillEl = document.getElementById("headerStreakPill");
  if (streakPillEl) streakPillEl.setAttribute("title", tr("Streak aktif harianmu", "Your daily active streak"));
  const notifBtnEl = document.getElementById("headerNotifBtn");
  if (notifBtnEl) {
    const nLbl = tr("Notifikasi", "Notifications");
    notifBtnEl.setAttribute("title", nLbl);
    notifBtnEl.setAttribute("aria-label", nLbl);
  }
  setElText("#desktopNavHome span:last-child", "Home");
  setElText("#desktopNavDiary span:last-child", "Diary");
  setElText("#desktopNavProfile span:last-child", tr("Profil", "Profile"));
  setElText("#desktopNavGuide span:last-child", "Guide");
  setElText("#desktopCreateBtn span:last-child", tr("Upload karya", "Upload work"));
  setElText("#footerAboutLink", tr("Tentang", "About"));
  setElText("#footerContactLink", tr("Kontak", "Contact"));
  setElText("#footerPrivacyLink", tr("Kebijakan Privasi", "Privacy Policy"));
  setElText("#footerTermsLink", tr("Syarat & Ketentuan", "Terms of Service"));
  setElText("#mobileNavSearch span:last-child", "Search");
  setElText("#mobileNavProfile span:last-child", tr("Profil", "Profile"));

  // Global Search Modal
  const searchHeadH3 = document.querySelector("#searchModal .modal-head h3");
  if (searchHeadH3) searchHeadH3.innerHTML = tr('Cari di credo<span class="lime">*</span>', 'Search credo<span class="lime">*</span>');
  setElPlaceholder("#globalSearchInput", tr("Ketik nama pengguna, judul karya, atau nama title...", "Type username, work title, or badge name..."));
  const searchPills = document.querySelectorAll("#searchFilterRow .filter-pill");
  if (searchPills[0]) searchPills[0].textContent = tr("Semua", "All");
  if (searchPills[1]) searchPills[1].textContent = tr("Teman Serupa", "Similar Peers");
  if (searchPills[2]) searchPills[2].textContent = tr("Pengguna", "Users");

  // Auth & Streak Modal static headers
  setElText("#authModal .muted-sub", tr("Jangan cuma disimpen sendiri—masuk untuk mulai unggah progresmu.", "Don't just keep it to yourself—sign in to start sharing your progress."));
  setElText("#streakModal .modal-head h3", tr("Streak Ring & Level", "Streak Ring & Level"));

  // Edit Profile Modal
  setElText("#editProfileModal .modal-head h3", tr("Jadi dirimu sendiri.", "Be yourself."));
  setElText("#editProfileModal .modal-head .muted-sub", tr("Perbarui identitas, kontak, dan gelar pilihanmu.", "Update your profile identity, links, and equipped titles."));
  const epAvatarTitle = document.querySelector("#editProfileModal .avatar-upload-row > div:last-child > div:first-child");
  if (epAvatarTitle) epAvatarTitle.textContent = tr("Foto Profil", "Profile Photo");
  const epPickBtn = document.getElementById("epPickPhotoBtn");
  if (epPickBtn) {
    const lbl = tr("Kamera / Galeri", "Camera / Gallery");
    epPickBtn.setAttribute("aria-label", lbl);
    epPickBtn.setAttribute("title", lbl);
  }
  setElText("#epRemoveAvatarBtn", tr("Hapus", "Remove"));
  setElText('label[for="epName"]', tr("Nama Tampilan", "Display Name"));
  setElText('label[for="epHandle"]', tr("Username", "Username"));
  setElText('label[for="epLegalName"]', tr("Nama Lengkap Asli (Privat — Khusus Export CV)", "Legal Full Name (Private — CV Export Only)"));
  setElText("#epLegalPrivateTag", tr("PRIVAT", "PRIVATE"));
  setElPlaceholder("#epLegalName", tr("Tidak terlihat orang lain, hanya untuk CV Profesional", "Hidden from others, used only for Professional CV export"));
  setElText('label[for="epEmail"]', tr("Email Kontak Publik (opsional)", "Public Contact Email (optional)"));
  setElText('label[for="epWebsite"]', tr("Website / Link", "Website / Link"));
  setElText('label[for="epInstagram"]', "Instagram");
  setElPlaceholder("#epInstagram", tr("@username atau URL", "@username or URL"));
  setElText('label[for="epGithub"]', "GitHub");
  setElPlaceholder("#epGithub", tr("username atau URL", "username or URL"));
  setElText('label[for="epLinkedin"]', "LinkedIn");
  setElPlaceholder("#epLinkedin", tr("username atau URL", "username or URL"));
  setElText('label[for="epBio"]', tr("Bio Singkat", "Short Bio"));
  setElText('label[for="epProTitle"]', tr("Gelar Profesional", "Professional Title"));
  setElText('label[for="epLifeTitle"]', tr("Gelar Life / Hobi", "Personal / Hobby Title"));
  setElText("#epLogoutTrigger", tr("Keluar (Logout)", "Log Out"));
  setElText("#epLogoutConfirmBox > div:first-child", tr("Yakin ingin keluar dari akun ini?", "Are you sure you want to log out?"));
  setElText("#epLogoutConfirmBox .btn-ghost", tr("Batal", "Cancel"));
  setElText("#epLogoutConfirmBox .btn-danger-solid", tr("Ya, Keluar", "Yes, Log Out"));
  setElText("#editProfileModal .modal-actions .btn-ghost", tr("Batal", "Cancel"));
  setElText("#editProfileModal .modal-actions .btn-lime", tr("Simpan Profil", "Save Profile"));

  // Create Showcase Modal
  setElText("#createModal .modal-head h3", tr("Upload Karya", "Upload Work"));
  setElText("#createModal .modal-head .muted-sub", tr("Unggah cover, foto tambahan, video singkat (maks. 15 dtk), atau file pendukung ke Showcase-mu.", "Upload a cover, additional photos, a short video (max 15s), or supporting files to your Showcase."));

  // Daily Log Modal
  setElText("#dailyLogModal .modal-head h3", tr("Tinjau & simpan Daily Log", "Review & Save Daily Log"));
  setElText('label[for="dlTitle"]', tr("Judul Aktivitas", "Activity Title"));
  setElText('label[for="dlCategory"]', tr("Kategori", "Category"));
  const dlSubLbl = document.querySelector('label[for="dlSubCategory"]');
  if (dlSubLbl) dlSubLbl.innerHTML = tr('Sub-Kategori <span class="label-hint">(bisa lebih dari 1)</span>', 'Sub-Category <span class="label-hint">(multiple allowed)</span>');
  setElText('label[for="dlCustomSubCategory"]', tr("Ketik Sub-Kategori Sendiri", "Enter Custom Sub-Category"));
  setElText('#dlCustomSubCatWrap .subpick-add-btn', tr("Tambah", "Add"));
  setElText('label[for="dlSummary"]', tr("Ringkasan Kegiatan", "Activity Summary"));
  setElText("#dailyLogModal .modal-actions .btn-ghost", tr("Nanti dulu", "Later"));
  setElText("#dailyLogModal .modal-actions .btn-lime", tr("Simpan ke Daily Logs (+15 XP)", "Save to Daily Logs (+15 XP)"));

  // Delete & Report Modals
  setElText("#deletePostModal .modal-head h3", tr("Hapus postingan ini?", "Delete this post?"));
  setElText("#deletePostModal .modal-head .muted-sub", tr("Postingan akan dihapus permanen dari Beranda & Showcase kamu.", "This post will be permanently removed from your Home & Showcase."));
  setElText("#reportModal .modal-head h3", tr("Laporkan Konten", "Report Content"));
  setElText("#reportModal .modal-head .muted-sub", tr("Bantu jaga ruang credo* tetap aman dan suportif.", "Help keep credo* safe and supportive."));

  // Certificate Modal
  setElText("#certificateModal .modal-head h3", tr("Upload Sertifikat", "Upload Certificate"));
  setElText("#certificateModal .modal-head .muted-sub", tr("Simpan bukti pencapaian atau sertifikasimu ke Profil.", "Save your achievement proof or certificate to your Profile."));
  setElText('label[for="certImgFile"]', tr("Foto / Scan / PDF Sertifikat", "Certificate Photo / Scan / PDF"));
  const certPickBtn = document.getElementById("certPickMediaBtn");
  if (certPickBtn) {
    const lbl = tr("Kamera / Galeri / PDF", "Camera / Gallery / PDF");
    certPickBtn.setAttribute("aria-label", lbl);
    certPickBtn.setAttribute("title", lbl);
  }
  setElText('label[for="certTitle"]', tr("Judul Sertifikat", "Certificate Title"));
  setElPlaceholder("#certTitle", tr("Contoh: Juara 1 UI/UX Hackathon", "e.g. 1st Place UI/UX Hackathon"));
  setElText('label[for="certIssuer"]', tr("Penerbit / Penyelenggara", "Issuer / Organization"));
  setElPlaceholder("#certIssuer", tr("Contoh: Kemendikbudristek / Dicoding", "e.g. Coursera / Google / Dicoding"));
  setElText('label[for="certCategory"]', tr("Kategori", "Category"));
  const certSubLbl = document.querySelector('label[for="certSubCategory"]');
  if (certSubLbl) certSubLbl.innerHTML = tr('Sub-Kategori <span class="label-hint">(bisa lebih dari 1)</span>', 'Sub-Category <span class="label-hint">(multiple allowed)</span>');
  setElText('label[for="certCustomCategory"]', tr("Ketik Nama Kategori Sendiri", "Enter Custom Category"));
  setElText('label[for="certCustomSubCategory"]', tr("Ketik Sub-Kategori Sendiri", "Enter Custom Sub-Category"));
  setElText('#certCustomSubCatWrap .subpick-add-btn', tr("Tambah", "Add"));
  setElText('label[for="certDate"]', tr("Bulan & Tahun", "Month & Year"));
  setElPlaceholder("#certDate", tr("Des 2026", "Dec 2026"));
  setElText('label[for="certCredId"]', tr("ID Kredensial", "Credential ID"));
  setElText("#certificateModal .modal-actions .btn-ghost", tr("Batal", "Cancel"));
  setElText("#certificateModal .modal-actions .btn-lime", tr("Simpan Sertifikat", "Save Certificate"));

  // Notifications Modal
  setElText("#notificationsModal .modal-head h3", tr("Notifikasi", "Notifications"));
  setElText("#notificationsModal .modal-head .muted-sub", tr("Aktivitas sosial, kolaborasi, dan pencapaian Title kamu.", "Social activity, collaborations, and Title unlocks."));
  setElText('#notificationsModal .modal-head .btn-ghost', tr("Tandai dibaca", "Mark all read"));

  // Export Profile Modal
  setElText("#exportProfileModal .modal-head h3", tr("Ekspor & Bagikan", "Export & Share"));
  setElText("#exportProfileModal .modal-head .muted-sub", tr("Pilih format visual yang ingin kamu unduh atau cetak.", "Choose the format you want to download or print."));

  // Personal Stats Modal
  setElText("#personalStatsModal .modal-head h3", tr("Statistik & Perkembanganmu", "Your Statistics & Growth"));
  setElText("#personalStatsModal .modal-head .muted-sub", tr("Visualisasi aktivitas per kategori, tren pertumbuhan akun, dan progres Title.", "Activity breakdown by category, growth trends, and Title progress."));
  setElText("#personalStatsModal .privacy-badge span:last-child", tr("Hanya terlihat oleh kamu", "Only visible to you"));

  // Edit Showcase Modal
  setElText("#editShowcaseModal .modal-head h3", tr("Edit Karya Showcase", "Edit Showcase Work"));
  setElText("#editShowcaseModal .modal-head .muted-sub", tr("Perbarui judul, kategori, cerita, atau tautan karyamu.", "Update your work's title, category, story, or links."));
  setElText('label[for="esTitle"]', tr("Judul Karya", "Work Title"));
  setElText('label[for="esCategory"]', tr("Kategori", "Category"));
  const esSubLbl = document.querySelector('label[for="esSubCategory"]');
  if (esSubLbl) esSubLbl.innerHTML = tr('Sub-Kategori <span class="label-hint">(bisa lebih dari 1)</span>', 'Sub-Category <span class="label-hint">(multiple allowed)</span>');
  setElText('label[for="esCustomCategory"]', tr("Ketik Nama Kategori Sendiri", "Enter Custom Category"));
  setElText('label[for="esCustomSubCategory"]', tr("Ketik Sub-Kategori Sendiri", "Enter Custom Sub-Category"));
  setElText('#esCustomSubCatWrap .subpick-add-btn', tr("Tambah", "Add"));
  setElText('label[for="esStory"]', tr("Cerita & Proses Karya", "Story & Process"));
  setElText('label[for="esProjectUrl"]', tr("Link Proyek / Repo / Demo", "Project / Repo / Demo Link"));
  setElText('label[for="esBentoSize"]', tr("Ukuran Kartu Bento", "Bento Tile Size"));
  const esSizeOpts = document.querySelectorAll("#esBentoSize option");
  if (esSizeOpts[0]) esSizeOpts[0].textContent = tr("Otomatis", "Auto");
  if (esSizeOpts[1]) esSizeOpts[1].textContent = tr("Kecil (1×1)", "Small (1×1)");
  if (esSizeOpts[2]) esSizeOpts[2].textContent = tr("Lebar (2×1)", "Wide (2×1)");
  if (esSizeOpts[3]) esSizeOpts[3].textContent = tr("Tinggi (1×2)", "Tall (1×2)");
  if (esSizeOpts[4]) esSizeOpts[4].textContent = tr("Besar (2×2)", "Large (2×2)");
  const esCoverPickBtn = document.getElementById("esCoverPickBtn");
  if (esCoverPickBtn) {
    const lbl = tr("Ganti Cover (Kamera / Galeri)", "Change Cover (Camera / Gallery)");
    esCoverPickBtn.setAttribute("aria-label", lbl);
    esCoverPickBtn.setAttribute("title", lbl);
  }
  setElText("#esCoverLabel", tr("Cover Kartu", "Tile Cover"));
  setElText("#editShowcaseModal .modal-actions .btn-ghost", tr("Batal", "Cancel"));
  setElText("#esSubmitBtn", tr("Simpan Perubahan", "Save Changes"));

  // Settings Modal
  setElText("#settingsModalTitle", tr("Pengaturan", "Settings"));
  setElText("#settingsModalSub", tr("Atur bahasa dan preferensi tampilan credo*.", "Manage your language and display preferences."));
}

function openSettingsModal() {
  closeProfileMenu();
  renderSettingsModal();
  openModal("settingsModal");
}

function renderSettingsModal() {
  const body = document.getElementById("settingsModalBody");
  if (!body) return;
  const lang = getLang();
  const theme = document.documentElement.getAttribute("data-theme") || "dark";
  body.innerHTML = `
    <div class="settings-section">
      <div class="settings-section-label">
        <span class="mono-tag">${tr("BAHASA APLIKASI", "APP LANGUAGE")}</span>
        <div class="muted-sub" style="margin-top:2px;font-size:12.5px;">${tr("Pilih bahasa utama untuk seluruh tampilan credo*.", "Choose your preferred language across credo*.")}</div>
      </div>
      <div class="lang-choice-grid" role="radiogroup" aria-label="${tr("Pilih Bahasa", "Choose Language")}">
        <button type="button" id="langOptId" class="lang-choice-card ${lang === "id" ? "active" : ""}" onclick="setLang('id')">
          <div class="lang-choice-top">
            <span class="lang-code-pill">ID</span>
            ${lang === "id" ? `<span class="lang-check">${icon("check")}</span>` : ""}
          </div>
          <div class="lang-choice-name">Bahasa Indonesia</div>
          <div class="lang-choice-sub">Tampilan bahasa Indonesia</div>
        </button>
        <button type="button" id="langOptEn" class="lang-choice-card ${lang === "en" ? "active" : ""}" onclick="setLang('en')">
          <div class="lang-choice-top">
            <span class="lang-code-pill">EN</span>
            ${lang === "en" ? `<span class="lang-check">${icon("check")}</span>` : ""}
          </div>
          <div class="lang-choice-name">English</div>
          <div class="lang-choice-sub">English interface</div>
        </button>
      </div>
    </div>

    <div class="settings-section settings-section-divider">
      <div class="settings-row">
        <div>
          <div style="font-weight:600;font-size:13.5px;">${tr("Mode Tampilan", "Appearance")}</div>
          <div class="muted-sub" style="margin:2px 0 0;font-size:12px;">${theme === "dark" ? tr("Mode Gelap aktif", "Dark Mode active") : tr("Mode Terang aktif", "Light Mode active")}</div>
        </div>
        <button type="button" class="btn-ghost" onclick="toggleTheme(); renderSettingsModal();">
          ${icon(theme === "dark" ? "sun" : "moon")}
          <span>${theme === "dark" ? tr("Mode Terang", "Light Mode") : tr("Mode Gelap", "Dark Mode")}</span>
        </button>
      </div>
    </div>

    <div class="settings-section settings-section-divider">
      <div class="settings-section-label">
        <span class="mono-tag">${tr("DUKUNGAN & MASUKAN", "SUPPORT & FEEDBACK")}</span>
      </div>
      <div class="settings-link-list">
        <a class="settings-link-btn support" href="${CREDO_TRAKTEER_URL}" target="_blank" rel="noopener noreferrer">
          <span class="settings-link-btn-left">${icon("heart")}<span>${tr("Dukung credo*", "Support credo*")}</span></span>
          <span class="settings-link-sub">trakteer.id/credo</span>
        </a>
        <a class="settings-link-btn" href="mailto:${CREDO_CONTACT_EMAIL}?subject=${encodeURIComponent("Feedback credo*")}">
          <span class="settings-link-btn-left">${icon("mail")}<span>${tr("Kirim Masukan / Lapor Bug", "Send Feedback / Report Bug")}</span></span>
          <span class="settings-link-sub">${CREDO_CONTACT_EMAIL}</span>
        </a>
      </div>
      <div class="settings-legal-row">
        <a href="./terms.html" target="_blank" rel="noopener">${tr("Syarat & Ketentuan", "Terms of Service")}</a>
        <span>·</span>
        <a href="./privacy.html" target="_blank" rel="noopener">${tr("Kebijakan Privasi", "Privacy Policy")}</a>
      </div>
    </div>

    ${
      CURRENT_SESSION?.user?.id
        ? `<div class="settings-section settings-section-divider">
             <div class="settings-danger-box">
               <div class="settings-row">
                 <div>
                   <div style="font-weight:700;font-size:13.5px;color:#f87171;">${tr("Hapus Akun", "Delete Account")}</div>
                   <div class="muted-sub" style="margin:2px 0 0;font-size:12px;">${tr("Hapus permanen akun, profil, Showcase, dan Daily Logs milikmu.", "Permanently delete your account, profile, Showcase, and Daily Logs.")}</div>
                 </div>
                 <button type="button" class="btn-ghost" id="settingsDeleteTrigger" style="color:#f87171;border-color:rgba(239,68,68,0.4);flex-shrink:0;" onclick="toggleDeleteAccountConfirm(true)">
                   ${icon("trash")}<span>${tr("Hapus", "Delete")}</span>
                 </button>
               </div>
               <div class="settings-danger-confirm" id="settingsDeleteConfirmBox" style="display:none;">
                 <div class="muted-sub" style="font-size:12px;margin:0;line-height:1.45;">
                   ${tr(
                     'Tindakan ini tidak dapat dibatalkan. Ketik <strong>HAPUS</strong> di bawah ini untuk mengonfirmasi.',
                     'This action cannot be undone. Type <strong>DELETE</strong> below to confirm.'
                   )}
                 </div>
                 <input type="text" id="settingsDeleteInput" autocomplete="off" spellcheck="false" placeholder="${tr("Ketik HAPUS", "Type DELETE")}" oninput="onDeleteAccountInput()" />
                 <div class="settings-danger-actions">
                   <button type="button" class="btn-ghost" onclick="toggleDeleteAccountConfirm(false)">${tr("Batal", "Cancel")}</button>
                   <button type="button" class="btn-danger-solid" id="settingsDeleteConfirmBtn" disabled onclick="deleteOwnAccount()">${tr("Hapus Akun Permanen", "Delete Permanently")}</button>
                 </div>
               </div>
             </div>
           </div>`
        : ""
    }

    <div class="modal-actions" style="margin-top:16px;">
      <button type="button" class="btn-lime" style="width:100%;justify-content:center;" onclick="closeModal('settingsModal')">${tr("Selesai", "Done")}</button>
    </div>
  `;
  hydrateIcons();
}

function toggleDeleteAccountConfirm(show) {
  const box = document.getElementById("settingsDeleteConfirmBox");
  const trigger = document.getElementById("settingsDeleteTrigger");
  const input = document.getElementById("settingsDeleteInput");
  const confirmBtn = document.getElementById("settingsDeleteConfirmBtn");
  if (box) box.style.display = show ? "flex" : "none";
  if (trigger) trigger.style.display = show ? "none" : "inline-flex";
  if (input) {
    input.value = "";
    if (show) setTimeout(() => input.focus(), 40);
  }
  if (confirmBtn) confirmBtn.disabled = true;
}

function onDeleteAccountInput() {
  const input = document.getElementById("settingsDeleteInput");
  const confirmBtn = document.getElementById("settingsDeleteConfirmBtn");
  if (!input || !confirmBtn) return;
  const val = input.value.trim().toUpperCase();
  const expected = getLang() === "en" ? "DELETE" : "HAPUS";
  confirmBtn.disabled = val !== expected;
}

async function deleteOwnAccount() {
  const user = requireAuthOrPrompt();
  if (!user || !SB) return;
  const input = document.getElementById("settingsDeleteInput");
  const expected = getLang() === "en" ? "DELETE" : "HAPUS";
  if ((input?.value || "").trim().toUpperCase() !== expected) {
    toast(tr(`Ketik ${expected} untuk melanjutkan.`, `Type ${expected} to continue.`));
    return;
  }

  const btn = document.getElementById("settingsDeleteConfirmBtn");
  setButtonLoading(btn, true, tr("Menghapus...", "Deleting..."));
  startGlobalLoading();
  try {
    const { error: rpcErr } = await SB.rpc("delete_my_account");
    if (rpcErr) {
      const msg = String(rpcErr.message || "").toLowerCase();
      const missingRpc = rpcErr.code === "42883" || msg.includes("delete_my_account") || msg.includes("could not find the function");
      if (!missingRpc) throw rpcErr;
      // Graceful fallback before schema.sql RPC is applied: remove public profile row & sign out
      await SB.from("profiles").delete().eq("id", user.id);
      await SB.auth.signOut().catch(() => {});
      closeModal("settingsModal");
      UI.viewingUserId = null;
      await syncSupabaseData();
      toast(
        tr(
          `Data profilmu telah dihapus. Hubungi ${CREDO_CONTACT_EMAIL} untuk penghapusan akun autentikasi penuh.`,
          `Your profile data has been removed. Contact ${CREDO_CONTACT_EMAIL} for full auth account removal.`
        )
      );
      renderApp();
      enforceAuthGate();
      return;
    }

    await SB.auth.signOut().catch(() => {});
    closeModal("settingsModal");
    UI.viewingUserId = null;
    await syncSupabaseData();
    toast(tr("Akunmu telah dihapus secara permanen.", "Your account has been permanently deleted."));
    renderApp();
    enforceAuthGate();
  } catch (err) {
    toast(err?.message || tr("Gagal menghapus akun. Coba lagi nanti.", "Failed to delete account. Please try again."));
  } finally {
    setButtonLoading(btn, false);
    stopGlobalLoading();
  }
}

/* ==================== PROFILE HAMBURGER MENU HELPERS ==================== */
function toggleProfileMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById("profileHamburgerMenu");
  const btn = document.getElementById("profileMenuBtn");
  if (!menu) return;
  const willOpen = !menu.classList.contains("open");
  menu.classList.toggle("open", willOpen);
  if (btn) btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
}

function closeProfileMenu() {
  const menu = document.getElementById("profileHamburgerMenu");
  const btn = document.getElementById("profileMenuBtn");
  if (menu) menu.classList.remove("open");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function startEditShowcaseTiles() {
  closeProfileMenu();
  const myId = CURRENT_SESSION?.user?.id || STATE?.user?.id || null;
  const myHandleLower = String(STATE?.user?.raw_username || "").toLowerCase();
  const myWorks = myId
    ? SB_SHOWCASES.filter(
        (s) =>
          isShowcaseWork(s) &&
          (s.user_id === myId ||
            (myHandleLower && Array.isArray(s.co_authors) && s.co_authors.some((ca) => String(ca).toLowerCase() === myHandleLower)))
      )
    : [];
  UI.profileSubTab = "showcase";
  if (!myWorks.length) {
    UI.manageShowcaseMode = false;
    renderApp();
    toast(tr("Unggah karya dulu untuk mengatur tile Bento Showcase.", "Upload a work first to customize your Bento Showcase tiles."));
    return;
  }
  UI.manageShowcaseMode = true;
  renderApp();
  setTimeout(() => {
    document.querySelector(".showcase-toolbar-row")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 60);
}

document.addEventListener("click", (e) => {
  const wrap = document.getElementById("profileMenuWrap");
  if (wrap && !wrap.contains(e.target)) {
    closeProfileMenu();
  }
});

/* ==================== TINGKAT KESULITAN & SKALA XP ==================== */
const DIFFICULTY_LEVELS = [
  { id: "Easy", label: "Easy", xp: 20, cls: "diff-easy" },
  { id: "Normal", label: "Normal", xp: 40, cls: "diff-normal" },
  { id: "Hard", label: "Hard", xp: 75, cls: "diff-hard" },
  { id: "Very Hard", label: "Very Hard", xp: 120, cls: "diff-very-hard" },
];

function getDifficultyMeta(diff) {
  return DIFFICULTY_LEVELS.find((d) => d.id.toLowerCase() === String(diff || "Normal").toLowerCase()) || DIFFICULTY_LEVELS[1];
}

/* TITLE_CATALOG (500 Title) & SUB_CATEGORIES_MAP dimuat dari static/js/titles-catalog.js */
const _SAFE_TITLE_CATALOG = typeof TITLE_CATALOG !== "undefined" ? TITLE_CATALOG : [];
const _SAFE_SUB_CATS = typeof SUB_CATEGORIES_MAP !== "undefined" ? SUB_CATEGORIES_MAP : {};

const SHOWCASE_CATEGORIES = [
  { id: "Akademik & Riset", title: "Akademik & Riset", cover: "./static/media/tokens-preview.svg", size: "1x1" },
  { id: "Bisnis & Startup", title: "Bisnis & Startup", cover: "./static/media/sela-cover.svg", size: "1x1" },
  { id: "Cerita Harian", title: "Cerita Harian", cover: "./static/media/tokens-preview.svg", size: "1x1" },
  { id: "Data & AI", title: "Data & AI", cover: "./static/media/data-cover.svg", size: "1x2" },
  { id: "Fotografi & Video", title: "Fotografi & Video", cover: "./static/media/visual-cover.svg", size: "1x1" },
  { id: "Hobi & Kreativitas", title: "Hobi & Kreativitas", cover: "./static/media/visual-cover.svg", size: "1x1" },
  { id: "Kesehatan & Olahraga", title: "Kesehatan & Olahraga", cover: "./static/media/run-cover.svg", size: "1x1" },
  { id: "Keuangan & Produktivitas", title: "Keuangan & Produktivitas", cover: "./static/media/sela-cover.svg", size: "1x1" },
  { id: "Komunitas & Relawan", title: "Komunitas & Relawan", cover: "./static/media/tokens-preview.svg", size: "1x1" },
  { id: "Konten & Penulisan", title: "Konten & Penulisan", cover: "./static/media/visual-cover.svg", size: "1x1" },
  { id: "Musik & Seni", title: "Musik & Seni", cover: "./static/media/visual-cover.svg", size: "1x1" },
  { id: "Pemrograman & Web", title: "Pemrograman & Web", cover: "./static/media/data-cover.svg", size: "2x2" },
  { id: "Pengembangan Diri", title: "Pengembangan Diri", cover: "./static/media/run-cover.svg", size: "1x1" },
  { id: "Product Design (UI/UX)", title: "Product Design (UI/UX)", cover: "./static/media/sela-cover.svg", size: "2x2" },
  { id: "Refleksi & Ibadah", title: "Refleksi & Ibadah", cover: "./static/media/tokens-preview.svg", size: "1x1" },
  { id: "Visual & Branding", title: "Visual & Branding", cover: "./static/media/visual-cover.svg", size: "1x1" },
].sort((a, b) => a.title.localeCompare(b.title, "id"));

const STREAK_TIERS = [
  { min: 150, color: "#8B5CF6", name: "Ungu Elektrik", label: "150+ hari" },
  { min: 100, color: "#A855F7", name: "Ungu Kosmik", label: "100+ hari" },
  { min: 75, color: "#D946EF", name: "Fuchsia", label: "75+ hari" },
  { min: 30, color: "#EC4899", name: "Pink Magenta", label: "30+ hari" },
  { min: 14, color: "#F43F5E", name: "Krimson", label: "14+ hari" },
  { min: 7, color: "#F97316", name: "Oranye Bara", label: "7+ hari" },
  { min: 3, color: "#EF4444", name: "Merah Api", label: "3+ hari" },
];

let SB = null;
let CURRENT_SESSION = null;
let STATE = null;
let SB_PROFILES = [];
let SB_SHOWCASES = [];
let SB_DAILY_LOGS = [];
let SB_MISSIONS = [];
let SB_CERTIFICATES = [];
let SB_FOLLOWS = [];
let SB_PROFILE_LIKES = [];
let SB_REPOSTS = [];
let SB_POST_LIKES = [];
let SB_POST_COMMENTS = [];
let SB_COMMENT_LIKES = [];
let SB_COMMENT_LIKES_READY = true;
let SB_NOTIFICATIONS = [];
let SB_GUILDS = [];
let SB_GUILD_MEMBERS = [];
let SB_COMPETITIONS = [];
let SB_COMPETITION_ENTRIES = [];
let SB_ADMIN_REPORTS = [];
let SB_ADMIN_AUDIT_LOGS = [];
let SB_ADMIN_PAGE_VIEWS = [];
let SB_USER_WARNINGS = [];
let SB_ADMIN_MODERATION_READY = true;
let SB_SCHEMA_READY = true;

function isCurrentUserAdmin() {
  const email = String(CURRENT_SESSION?.user?.email || "").trim().toLowerCase();
  return Boolean(CURRENT_SESSION?.user && email === CREDO_ADMIN_EMAIL);
}

function isCurrentUserBanned() {
  if (!CURRENT_SESSION?.user || isCurrentUserAdmin()) return false;
  return Boolean(STATE?.user?.is_banned);
}

const DEFAULT_COMPETITIONS = [
  {
    id: "comp_impact",
    featured: true,
    title: "Small Steps, Big Impact.",
    organizer: "credo* × Kolektif Kreator Nusantara",
    countdown: "6 hari 14 jam lagi",
    participants: 342,
    reward_title: { name: "Impact Maker", rarity: "legend" },
    xp_bonus: 150,
    desc: "Dokumentasikan 1 proyek nyata atau eksperimen mini yang memecahkan masalah sehari-hari di kampus atau lingkunganmu.",
    criteria: ["Minimal 1 karya baru di Showcase dengan cover gambar.", "Cantumkan cerita proses pengerjaan secara jujur."],
    joined: false,
    is_db: false,
  },
];

const DEFAULT_GUILDS = [
  { id: "g_design", name: "Design Buddies Indonesia", category: "Product & Visual Design", members: 640, activity: "Bedah studi kasus portofolio tiap Kamis malam", joined: true, is_db: false },
  { id: "g_data", name: "Data & AI Kampus ID", category: "Data Science & SQL", members: 485, activity: "Klinik notebook & proyek kualitas udara", joined: false, is_db: false },
];

const UI = {
  tab: "diary",
  lastRenderedTab: "",
  guideSection: "titles",
  homeFilter: "semua",
  adminTab: "reports",
  adminStatsRange: "14d",
  adminReportFilter: "open",
  adminUserQuery: "",
  adminUserFilter: "all",
  adminPostQuery: "",
  warningModalShownId: "",
  quickText: "",
  quickShowLink: false,
  quickLink: "",
  quickShowPortfolioPicker: false,
  quickAttachedShowcaseId: "",
  modalVideoUrl: "",
  modalAttachedFileUrl: "",
  modalAttachedFileName: "",
  quickDifficulty: "Easy",
  modalDifficulty: "Normal",
  expandedPosts: new Set(),
  openComments: new Set(),
  expandedReplies: new Set(),
  replyTargetByPost: {},
  profileSubTab: "showcase",
  showcaseTrack: "pro",
  showcaseTrackExplicit: false,
  activeShowcaseCategory: null,
  activeShowcaseSubCategory: null,
  manageShowcaseMode: false,
  editingShowcaseCoverUrl: "",
  recruiterView: false,
  modalWorkType: "real",
  showProjectIdeaPicker: false,
  editingShowcaseCoverReset: false,
  quickBentoCoverTargetId: "",
  activeCertCategory: null,
  subPick: { up: [], cert: [], es: [], dl: [] },
  viewingUserId: null,
  viewingPostId: null,
  communityTab: "get_help",
  searchFilter: "all",
  titleSearch: "",
  titleTypeFilter: "all",
  titleRarityFilter: "all",
  titleVisibleLimit: 18,
  localReadNotifIds: new Set(JSON.parse(localStorage.getItem("credo_read_notifs") || "[]")),
  authMode: "login",
  showAuthPassword: false,
  createStep: "portfolio",
  pendingAvatarUrl: "",
  pendingCovers: { quick: "", modal: "" },
  pendingModalCover: "",
  pendingQuickMedia: [],
  pendingModalMedia: [],
  pendingDiaryMedia: [],
  mentionState: { el: null, query: "", startIdx: -1, items: [], activeIdx: 0 },
  modalPrefill: null,
  activeGalleryItems: [],
  activeGalleryIdx: 0,
  pendingCertImg: "",
  videoProcessing: false,
  videoCompressAbort: null,
  modalVideoMeta: null,
  diaryLoading: false,
  recapLoading: false,
  showcaseAiLoading: false,
  showcaseAiNote: "",
  certAiLoading: false,
  certAiNote: "",
  lastDiaryPhotos: [],
  weeklyRecap: null,
  diaryInteractionId: "",
  diaryMessages: [
    {
      id: "dm_1",
      sender: "ai",
      text: "Halo, sebelum masuk ke Beranda, tulis singkat progres atau kegiatan yang kamu kerjakan hari ini.",
      time: "Check-in harian",
    },
  ],
  diaryLogDraft: null,
};

function icon(name) {
  return `<span class="icon-wrap">${ICONS[name] || ""}</span>`;
}

function hydrateIcons() {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    const key = el.getAttribute("data-icon");
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==================== @MENTION SYSTEM (BERANDA & KOMENTAR) ==================== */
function extractMentionedUsers(text, excludeUserId = null) {
  const raw = String(text || "");
  const regex = /(?:^|[\s(])@([a-zA-Z0-9._]{2,32})/g;
  const seen = new Set();
  const matched = [];
  let m;
  while ((m = regex.exec(raw)) !== null) {
    const clean = String(m[1] || "").toLowerCase().replace(/\.+$/, "");
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    const prof = SB_PROFILES.find((p) => String(p.username || "").toLowerCase() === clean);
    if (prof && prof.id && prof.id !== excludeUserId) {
      matched.push(prof);
      if (matched.length >= 10) break;
    }
  }
  return matched;
}

function renderTextWithMentions(text) {
  const safe = esc(text || "");
  return safe.replace(/(^|[\s(>])@([a-zA-Z0-9._]{2,32})/g, (full, prefix, handle) => {
    const clean = handle.replace(/\.+$/, "");
    const trailing = handle.slice(clean.length);
    if (clean.length < 2) return full;
    return `${prefix}<button type="button" class="mention-link" onclick="event.stopPropagation();visitUserByUsername('${esc(clean)}')">@${esc(clean)}</button>${trailing}`;
  });
}

function ensureMentionPopover() {
  let box = document.getElementById("mentionSuggestBox");
  if (!box) {
    box = document.createElement("div");
    box.id = "mentionSuggestBox";
    box.className = "mention-suggest-box";
    box.setAttribute("role", "listbox");
    box.style.display = "none";
    document.body.appendChild(box);
  }
  return box;
}

function hideMentionPopover() {
  const box = document.getElementById("mentionSuggestBox");
  if (box) {
    box.style.display = "none";
    box.innerHTML = "";
  }
  UI.mentionState = { el: null, query: "", startIdx: -1, items: [], activeIdx: 0 };
}

function positionMentionPopover(el) {
  const box = ensureMentionPopover();
  if (!el || !document.body.contains(el)) {
    hideMentionPopover();
    return;
  }
  const rect = el.getBoundingClientRect();
  const popW = Math.min(300, Math.max(220, rect.width));
  const left = Math.max(10, Math.min(window.innerWidth - popW - 10, rect.left));
  const spaceBelow = window.innerHeight - rect.bottom;
  box.style.width = `${popW}px`;
  box.style.left = `${left}px`;
  if (spaceBelow < 210 && rect.top > 200) {
    box.style.top = "auto";
    box.style.bottom = `${window.innerHeight - rect.top + 6}px`;
  } else {
    box.style.bottom = "auto";
    box.style.top = `${rect.bottom + 6}px`;
  }
}

function renderMentionPopover() {
  const st = UI.mentionState;
  const box = ensureMentionPopover();
  if (!st.el || !st.items.length) {
    box.style.display = "none";
    box.innerHTML = "";
    return;
  }
  box.innerHTML = `
    <div class="mention-suggest-head">${tr("Sebut pengguna", "Mention a user")}</div>
    ${st.items
      .map((p, idx) => {
        const uname = String(p.username || "").replace(/^@/, "");
        const dname = p.display_name || uname;
        return `
      <button type="button" class="mention-suggest-item ${idx === st.activeIdx ? "active" : ""}" role="option" aria-selected="${idx === st.activeIdx ? "true" : "false"}" onmousedown="event.preventDefault();pickMentionSuggestion('${esc(uname)}')">
        ${renderAvatar(initialsOf(dname), p.streak_count || 1, "avatar-xs", p.avatar_url || "")}
        <span class="mention-suggest-meta">
          <span class="mention-suggest-name">${esc(dname)}</span>
          <span class="mention-suggest-handle">@${esc(uname)}</span>
        </span>
      </button>
    `;
      })
      .join("")}
  `;
  box.style.display = "block";
  positionMentionPopover(st.el);
}

function onMentionInput(el) {
  if (!el) return;
  const val = String(el.value || "");
  const caret = typeof el.selectionStart === "number" ? el.selectionStart : val.length;
  const before = val.slice(0, caret);
  const match = before.match(/(?:^|[\s(])@([a-zA-Z0-9._]{0,24})$/);
  if (!match) {
    if (UI.mentionState.el === el) hideMentionPopover();
    return;
  }
  const query = String(match[1] || "").toLowerCase();
  const startIdx = caret - query.length - 1;
  const myHandle = String(STATE?.user?.raw_username || "").toLowerCase();
  const candidates = SB_PROFILES.filter((p) => {
    const u = String(p.username || "").toLowerCase();
    const d = String(p.display_name || "").toLowerCase();
    if (!u) return false;
    if (!query) return u !== myHandle;
    return u.includes(query) || d.includes(query);
  })
    .sort((a, b) => {
      const au = String(a.username || "").toLowerCase();
      const bu = String(b.username || "").toLowerCase();
      const aStarts = query && au.startsWith(query) ? 1 : 0;
      const bStarts = query && bu.startsWith(query) ? 1 : 0;
      if (aStarts !== bStarts) return bStarts - aStarts;
      return (b.xp || 0) - (a.xp || 0);
    })
    .slice(0, 6);

  if (!candidates.length) {
    hideMentionPopover();
    return;
  }
  UI.mentionState = { el, query, startIdx, items: candidates, activeIdx: 0 };
  renderMentionPopover();
}

function onMentionKeydown(e, el) {
  const st = UI.mentionState;
  if (!st.el || st.el !== el || !st.items.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    st.activeIdx = (st.activeIdx + 1) % st.items.length;
    renderMentionPopover();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    st.activeIdx = (st.activeIdx - 1 + st.items.length) % st.items.length;
    renderMentionPopover();
  } else if (e.key === "Enter" || e.key === "Tab") {
    const picked = st.items[st.activeIdx];
    if (picked?.username) {
      e.preventDefault();
      pickMentionSuggestion(picked.username);
    }
  } else if (e.key === "Escape") {
    e.preventDefault();
    hideMentionPopover();
  }
}

function pickMentionSuggestion(username) {
  const st = UI.mentionState;
  const el = st.el;
  if (!el || !username) {
    hideMentionPopover();
    return;
  }
  const clean = String(username).replace(/^@/, "");
  const val = String(el.value || "");
  const caret = typeof el.selectionStart === "number" ? el.selectionStart : val.length;
  const start = st.startIdx >= 0 ? st.startIdx : caret;
  const nextVal = `${val.slice(0, start)}@${clean} ${val.slice(caret)}`;
  const nextCaret = start + clean.length + 2;
  el.value = nextVal;
  if (el.id === "quickStoryText") {
    UI.quickText = nextVal;
    onQuickTextInput(el);
  }
  el.focus();
  try {
    el.setSelectionRange(nextCaret, nextCaret);
  } catch (_) {}
  hideMentionPopover();
}

function insertAtMentionTrigger(inputId) {
  const el = document.getElementById(inputId);
  if (!el) return;
  el.focus();
  const val = String(el.value || "");
  const caret = typeof el.selectionStart === "number" ? el.selectionStart : val.length;
  const needSpace = caret > 0 && !/\s/.test(val[caret - 1]);
  const insert = `${needSpace ? " " : ""}@`;
  el.value = val.slice(0, caret) + insert + val.slice(caret);
  const nextPos = caret + insert.length;
  try {
    el.setSelectionRange(nextPos, nextPos);
  } catch (_) {}
  if (inputId === "quickStoryText") onQuickTextInput(el);
  onMentionInput(el);
}

document.addEventListener("click", (e) => {
  const box = document.getElementById("mentionSuggestBox");
  if (!box || box.style.display === "none") return;
  if (box.contains(e.target)) return;
  if (e.target && e.target.closest && e.target.closest("#quickMentionBtn")) return;
  if (UI.mentionState.el && UI.mentionState.el === e.target) return;
  hideMentionPopover();
});
window.addEventListener("scroll", () => {
  if (UI.mentionState.el) positionMentionPopover(UI.mentionState.el);
}, true);
window.addEventListener("resize", () => {
  if (UI.mentionState.el) positionMentionPopover(UI.mentionState.el);
});

function findTitleMeta(name) {
  if (!name || !String(name).trim()) return null;
  const found = _SAFE_TITLE_CATALOG.find((t) => t.name.toLowerCase() === String(name).trim().toLowerCase());
  if (found) return { name: found.name, rarity: found.rarity };
  return { name: String(name).trim(), rarity: "silver" };
}

const MAX_MEDIA_ITEMS = 12;

/* ==================== MULTI SUB-KATEGORI (maks. 5, disimpan "A | B | C") ==================== */
const MAX_SUB_CATEGORIES = 5;
const SUB_SEP = " | ";

function parseSubCategories(raw) {
  const list = Array.isArray(raw) ? raw : String(raw || "").split("|");
  const out = [];
  const seen = new Set();
  list.forEach((s) => {
    const clean = String(s || "").trim();
    const key = clean.toLowerCase();
    if (!clean || seen.has(key)) return;
    seen.add(key);
    out.push(clean);
  });
  return out;
}

function joinSubCategories(arr) {
  const cleaned = parseSubCategories(arr)
    .map((s) => s.replace(/\|/g, "/").trim())
    .filter(Boolean);
  return parseSubCategories(cleaned).slice(0, MAX_SUB_CATEGORIES).join(SUB_SEP);
}

function formatSubs(raw) {
  return parseSubCategories(raw).map(tSub).join(", ");
}

function subsSuffix(raw) {
  const f = formatSubs(raw);
  return f ? " \u00b7 " + f : "";
}

const SUBPICK_CATEGORY_FIELD = { up: "upCategory", cert: "certCategory", es: "esCategory", dl: "dlCategory" };

function getSubPickList(p) {
  if (!UI.subPick) UI.subPick = {};
  if (!Array.isArray(UI.subPick[p])) UI.subPick[p] = [];
  return UI.subPick[p];
}

function getSubPickCategory(p) {
  return document.getElementById(SUBPICK_CATEGORY_FIELD[p] || "")?.value || "";
}

function ensureSubChipsHost(p) {
  let host = document.getElementById(`${p}SubChips`);
  if (host) return host;
  const sel = document.getElementById(`${p}SubCategory`);
  if (!sel) return null;
  host = document.createElement("div");
  host.id = `${p}SubChips`;
  host.className = "subpick-chips";
  sel.insertAdjacentElement("beforebegin", host);
  return host;
}

function renderSubChips(p) {
  const host = ensureSubChipsHost(p);
  if (!host) return;
  const list = getSubPickList(p);
  host.innerHTML = list
    .map(
      (s, i) =>
        `<span class="subpick-chip"><span>${esc(tSub(s))}</span><button type="button" class="subpick-chip-x" aria-label="${tr("Hapus", "Remove")} ${esc(tSub(s))}" onclick="removeSubPick('${p}', ${i})">${icon("x")}</button></span>`
    )
    .join("");
  host.style.display = list.length ? "flex" : "none";
  const sel = document.getElementById(`${p}SubCategory`);
  if (sel) sel.disabled = list.length >= MAX_SUB_CATEGORIES;
}

function rebuildSubSelect(p, categoryId) {
  const sel = document.getElementById(`${p}SubCategory`);
  if (!sel) return;
  const chosen = new Set(getSubPickList(p).map((s) => s.toLowerCase()));
  const subs = categoryId === "__other__" ? [] : Array.isArray(_SAFE_SUB_CATS[categoryId]) ? _SAFE_SUB_CATS[categoryId] : [];
  sel.innerHTML =
    `<option value="">${tr("Tambah sub-kategori...", "Add sub-category...")}</option>` +
    subs
      .filter((s) => !chosen.has(s.toLowerCase()))
      .map((s) => `<option value="${esc(s)}">${esc(tSub(s))}</option>`)
      .join("") +
    `<option value="__other_sub__">${tr("Ketik sendiri...", "Type custom...")}</option>`;
  sel.value = "";
}

function hideCustomSubWrap(p) {
  const wrap = document.getElementById(`${p}CustomSubCatWrap`);
  const inp = document.getElementById(`${p}CustomSubCategory`);
  if (wrap) wrap.style.display = "none";
  if (inp) inp.value = "";
}

function resetSubPick(p, categoryId, selected = []) {
  if (!UI.subPick) UI.subPick = {};
  UI.subPick[p] = parseSubCategories(selected).slice(0, MAX_SUB_CATEGORIES);
  rebuildSubSelect(p, categoryId);
  renderSubChips(p);
  hideCustomSubWrap(p);
}

function addSubPick(p, name) {
  const clean = String(name || "").replace(/\|/g, "/").trim();
  if (!clean) return false;
  const list = getSubPickList(p);
  if (list.some((s) => s.toLowerCase() === clean.toLowerCase())) return false;
  if (list.length >= MAX_SUB_CATEGORIES) {
    toast(tr(`Maksimal ${MAX_SUB_CATEGORIES} sub-kategori.`, `Maximum ${MAX_SUB_CATEGORIES} sub-categories.`));
    return false;
  }
  list.push(clean);
  rebuildSubSelect(p, getSubPickCategory(p));
  renderSubChips(p);
  return true;
}

function removeSubPick(p, idx) {
  const list = getSubPickList(p);
  if (idx >= 0 && idx < list.length) list.splice(idx, 1);
  rebuildSubSelect(p, getSubPickCategory(p));
  renderSubChips(p);
}

function onSubPickSelectChange(p) {
  const sel = document.getElementById(`${p}SubCategory`);
  if (!sel) return;
  const v = sel.value;
  if (v === "__other_sub__") {
    const wrap = document.getElementById(`${p}CustomSubCatWrap`);
    const inp = document.getElementById(`${p}CustomSubCategory`);
    if (wrap) wrap.style.display = "flex";
    if (inp) inp.focus();
    sel.value = "";
    return;
  }
  if (v) addSubPick(p, v);
  sel.value = "";
}

function commitCustomSub(p) {
  const inp = document.getElementById(`${p}CustomSubCategory`);
  if (inp && inp.value.trim()) addSubPick(p, inp.value);
  hideCustomSubWrap(p);
}

function onSubCustomKeydown(e, p) {
  if (e.key === "Enter") {
    e.preventDefault();
    commitCustomSub(p);
  }
}

function collectSubPick(p) {
  commitCustomSub(p);
  return getSubPickList(p).slice();
}

function isShowcaseWork(item) {
  return Boolean(item) && String(item.category || "").trim() !== "Cerita Harian";
}

function getShowcaseVisibility(item) {
  if (!item) return { feed: true, showcase: true };
  let feed = typeof item.show_in_feed === "boolean" ? item.show_in_feed : null;
  let showcase = typeof item.show_in_showcase === "boolean" ? item.show_in_showcase : null;
  const arr = Array.isArray(item.media_items) ? item.media_items : [];
  const meta = arr.find((m) => m && typeof m === "object" && m.type === "visibility");
  if (meta) {
    if (feed === null && typeof meta.feed === "boolean") feed = meta.feed;
    if (showcase === null && typeof meta.showcase === "boolean") showcase = meta.showcase;
  }
  return { feed: feed !== false, showcase: showcase !== false };
}

function isVisibleInFeed(item) {
  return Boolean(item) && getShowcaseVisibility(item).feed;
}

function isVisibleInShowcase(item) {
  return Boolean(item) && getShowcaseVisibility(item).showcase;
}

function preserveMediaMetaItems(item) {
  const arr = Array.isArray(item?.media_items) ? item.media_items : [];
  return arr.filter(
    (m) =>
      m &&
      typeof m === "object" &&
      (m.type === "work_type" || m.type === "cv_experience" || m.type === "visibility")
  );
}

function getShowcaseCategoryList() {
  return SHOWCASE_CATEGORIES.filter((c) => c.id !== "Cerita Harian");
}

function isVideoUrl(url) {
  const s = String(url || "").trim().toLowerCase();
  if (!s) return false;
  return s.startsWith("data:video/") || /\.(mp4|webm|mov|m4v)(\?|#|$)/.test(s);
}

function isDownloadableFileUrl(url) {
  const s = String(url || "").trim().toLowerCase();
  if (!s) return false;
  return /\.(pdf|zip|rar|7z|ipynb|sql|pptx|docx|xlsx|csv|txt)(\?|#|$)/.test(s);
}

function extractFileNameFromUrl(url) {
  try {
    const clean = String(url || "").split("?")[0].split("#")[0];
    const seg = decodeURIComponent(clean.split("/").pop() || "Lampiran");
    return seg || "Lampiran";
  } catch (_) {
    return "Lampiran";
  }
}

function normalizeMediaItem(entry) {
  if (!entry) return null;
  if (typeof entry === "string") {
    const u = entry.trim();
    if (!u || u.startsWith("[")) return null;
    if (isDownloadableFileUrl(u)) {
      const name = extractFileNameFromUrl(u);
      const ext = (name.split(".").pop() || "FILE").toUpperCase().slice(0, 6);
      return { type: "file", url: u, name, ext };
    }
    return { type: isVideoUrl(u) ? "video" : "image", url: u };
  }
  const u = String(entry.url || "").trim();
  if (!u) return null;
  if (entry.type === "file" || isDownloadableFileUrl(u)) {
    const name = String(entry.name || extractFileNameFromUrl(u)).trim() || "Lampiran";
    const ext = String(entry.ext || name.split(".").pop() || "FILE").toUpperCase().slice(0, 6);
    return { type: "file", url: u, name, ext };
  }
  const t = entry.type === "video" || isVideoUrl(u) ? "video" : "image";
  return { type: t, url: u };
}

function collectRawMediaItems(item) {
  const all = [];
  const seen = new Set();
  const push = (entry) => {
    const norm = normalizeMediaItem(entry);
    if (!norm || seen.has(norm.url)) return;
    seen.add(norm.url);
    all.push(norm);
  };
  if (Array.isArray(item?.media_items) && item.media_items.length) {
    item.media_items.forEach(push);
  }
  const rawCover = String(item?.cover_url || "").trim();
  if (rawCover.startsWith("[")) {
    try {
      const parsed = JSON.parse(rawCover);
      if (Array.isArray(parsed)) parsed.forEach(push);
    } catch (_) {}
  } else if (rawCover) {
    push(rawCover);
  }
  const rawVid = String(item?.video_url || "").trim();
  if (rawVid) push({ type: "video", url: rawVid });
  return all;
}

function getMediaGallery(item) {
  return collectRawMediaItems(item)
    .filter((m) => m.type === "image" || m.type === "video")
    .slice(0, MAX_MEDIA_ITEMS + 1);
}

function getAttachedFiles(item) {
  const files = collectRawMediaItems(item).filter((m) => m.type === "file");
  const seen = new Set(files.map((f) => f.url));
  const pUrl = String(item?.project_url || "").trim();
  if (pUrl && isDownloadableFileUrl(pUrl) && !seen.has(pUrl)) {
    const norm = normalizeMediaItem(pUrl);
    if (norm) files.push(norm);
  }
  return files;
}

function getRealCoverImage(item) {
  const gal = getMediaGallery(item);
  const firstImg = gal.find((m) => m.type === "image");
  return firstImg ? firstImg.url : "";
}

function getExperienceMeta(item) {
  if (!item) return null;
  const arr = Array.isArray(item.media_items) ? item.media_items : [];
  const found = arr.find((m) => m && typeof m === "object" && m.type === "cv_experience");
  if (!found) return null;
  return {
    role: String(found.role || "").trim(),
    company: String(found.company || "").trim(),
    period: String(found.period || "").trim(),
  };
}

function getWorkTypeMeta(item) {
  if (!item) return "real";
  const arr = Array.isArray(item.media_items) ? item.media_items : [];
  const found = arr.find((m) => m && typeof m === "object" && m.type === "work_type");
  return found?.value === "dummy" ? "dummy" : "real";
}

const MINI_PROJECT_IDEAS = [
  {
    key: "marketing",
    label: "Marketing",
    category: "Bisnis & Startup",
    sub: "Strategi Marketing",
    title: "Case Study: Audit & Strategi Konten Instagram Brand Lokal",
    story: "Masalah: Engagement akun brand lokal stagnan karena konten terlalu fokus jualan.\nLangkah: Menganalisis 15 postingan kompetitor, menyusun 3 pilar konten, dan membuat kalender konten 30 hari lengkap dengan hook & KPI.\nHasil/Pelajaran: Siap dipresentasikan sebagai contoh nyata pola pikir strategis untuk posisi Digital Marketing / Social Media.",
  },
  {
    key: "admin_hr",
    label: "Admin & HR",
    category: "Keuangan & Produktivitas",
    sub: "Otomasi Kerja",
    title: "Dummy Project: Sistem Rekap Data & Template Onboarding Karyawan",
    story: "Masalah: Proses onboarding karyawan baru dan rekap absensi manual rawan tercecer.\nLangkah: Merancang checklist onboarding 30 hari di spreadsheet/Notion dan membuat formula rekap otomatis mingguan.\nHasil/Pelajaran: Menunjukkan kerapian administrasi, ketelitian data, dan inisiatif membuat alur kerja lebih efisien.",
  },
  {
    key: "va",
    label: "Virtual Assistant",
    category: "Keuangan & Produktivitas",
    sub: "Manajemen Waktu",
    title: "Dummy Project: Sistem Manajemen Kalender, Email & Travel Itinerary Eksekutif",
    story: "Masalah: Klien sibuk sering bentrok jadwal dan kewalahan menyortir email penting.\nLangkah: Menyusun SOP pelabelan email prioritas, simulasi jadwal rapat mingguan lintas zona waktu, dan 1 contoh travel itinerary rapi.\nHasil/Pelajaran: Membuktikan kemampuan komunikasi, prioritisasi tugas, dan ketelitian kerja jarak jauh.",
  },
  {
    key: "finance",
    label: "Finance",
    category: "Keuangan & Produktivitas",
    sub: "Budgeting",
    title: "Case Study: Template Budgeting Bulanan & Analisis Arus Kas UMKM",
    story: "Masalah: Banyak usaha kecil sulit membedakan omzet dan laba bersih bulanan.\nLangkah: Membuat template pencatatan pemasukan/pengeluaran, kategori biaya tetap vs variabel, serta ringkasan rasio profit sederhana.\nHasil/Pelajaran: Melatih analisis angka praktis dan penyajian laporan keuangan yang mudah dipahami non-keuangan.",
  },
  {
    key: "edu",
    label: "Guru & Edukasi",
    category: "Akademik & Riset",
    sub: "Presentasi & Seminar",
    title: "Dummy Project: Rancangan Modul Ajar & Kuis Interaktif 1 Pertemuan",
    story: "Masalah: Materi pelajaran sulit dipahami siswa ketika hanya disampaikan lewat ceramah satu arah.\nLangkah: Menyusun tujuan pembelajaran terukur, skenario diskusi 45 menit, contoh visual sederhana, dan 5 soal evaluasi.\nHasil/Pelajaran: Menunjukkan kemampuan menyederhanakan konsep sulit menjadi pengalaman belajar yang menyenangkan.",
  },
  {
    key: "data",
    label: "Data & AI",
    category: "Data & AI",
    sub: "Visualisasi Data",
    title: "Case Study: Eksplorasi Dataset Publik & Dashboard Insight 1 Halaman",
    story: "Masalah: Data mentah sulit diterjemahkan menjadi keputusan cepat oleh tim bisnis.\nLangkah: Membersihkan dataset publik, menghitung 3 metrik utama, dan merangkum temuan visual beserta 2 rekomendasi tindakan.\nHasil/Pelajaran: Melatih data cleaning, visualisasi, dan kemampuan storytelling berbasis data.",
  },
  {
    key: "uiux",
    label: "UI/UX & Web",
    category: "Product Design (UI/UX)",
    sub: "Case Study",
    title: "Case Study: Redesign Alur Checkout 1 Aplikasi Harian",
    story: "Masalah: Alur checkout terasa membingungkan dan banyak langkah berulang.\nLangkah: Memetakan user flow saat ini, mengidentifikasi 3 titik gesekan, lalu merancang wireframe solusi yang lebih ringkas.\nHasil/Pelajaran: Membuktikan empati terhadap pengguna dan cara mengambil keputusan desain berbasis alasan jelas.",
  },
];

function applyMiniProjectIdea(key) {
  const idea = MINI_PROJECT_IDEAS.find((x) => x.key === key);
  if (!idea) return;
  UI.modalWorkType = "dummy";
  UI.showProjectIdeaPicker = false;
  const titleEl = document.getElementById("upTitle");
  const storyEl = document.getElementById("upStory");
  const catEl = document.getElementById("upCategory");
  if (titleEl) titleEl.value = idea.title;
  if (storyEl) storyEl.value = idea.story;
  if (catEl) {
    catEl.value = idea.category;
    onUploadCategoryChange();
    if (idea.sub) addSubPick("up", idea.sub);
  }
  document.querySelectorAll(".work-type-pill").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-work-type") === "dummy");
  });
  const wrap = document.getElementById("projectIdeaPickerWrap");
  if (wrap) wrap.style.display = "none";
  toast(tr(`Template "${idea.label}" dimuat — sesuaikan dengan gayamu sendiri!`, `"${idea.label}" template loaded — customize it in your own words!`));
}

function setModalWorkType(val) {
  UI.modalWorkType = val === "dummy" ? "dummy" : "real";
  document.querySelectorAll(".work-type-pill").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-work-type") === UI.modalWorkType);
  });
}

function toggleProjectIdeaPicker() {
  UI.showProjectIdeaPicker = !UI.showProjectIdeaPicker;
  const wrap = document.getElementById("projectIdeaPickerWrap");
  if (wrap) wrap.style.display = UI.showProjectIdeaPicker ? "block" : "none";
}

function makeCompanyMonogram(company, role) {
  const src = String(company || role || "EX").trim();
  const words = src
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0 && !["pt", "cv", "inc", "ltd", "proyek", "mandiri"].includes(w.toLowerCase()));
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return src.slice(0, 2).toUpperCase() || "EX";
}

function getPrivateLegalFullName() {
  const uid = CURRENT_SESSION?.user?.id || STATE?.user?.id || "";
  const fromMeta = String(CURRENT_SESSION?.user?.user_metadata?.legal_full_name || "").trim();
  if (fromMeta) return fromMeta;
  if (!uid) return "";
  try {
    return String(localStorage.getItem(`credo_legal_name_${uid}`) || "").trim();
  } catch (_) {
    return "";
  }
}

async function savePrivateLegalFullName(fullName) {
  const clean = String(fullName || "").trim().slice(0, 80);
  const uid = CURRENT_SESSION?.user?.id || STATE?.user?.id || "";
  if (uid) {
    try {
      if (clean) localStorage.setItem(`credo_legal_name_${uid}`, clean);
      else localStorage.removeItem(`credo_legal_name_${uid}`);
    } catch (_) {}
  }
  if (CURRENT_SESSION?.user) {
    CURRENT_SESSION.user.user_metadata = {
      ...(CURRENT_SESSION.user.user_metadata || {}),
      legal_full_name: clean,
    };
  }
  if (SB && CURRENT_SESSION?.user?.id) {
    try {
      await SB.auth.updateUser({ data: { legal_full_name: clean } });
    } catch (_) {
      // Local fallback already saved cleanly
    }
  }
  return clean;
}

function getRealVideoUrl(item) {
  const gal = getMediaGallery(item);
  const firstVid = gal.find((m) => m.type === "video");
  return firstVid ? firstVid.url : "";
}

function safeExternalHref(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^\/uploads\/[a-z0-9/_\-.]+$/i.test(s)) return s;
  try {
    const withProto = /^https?:\/\//i.test(s) ? s : `https://${s}`;
    const u = new URL(withProto);
    if (u.protocol === "http:" || u.protocol === "https:") return u.href;
  } catch (_) {}
  return "";
}

function normalizeSocialUrl(platform, raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) {
    return safeExternalHref(s);
  }
  const lower = s.toLowerCase();
  if (platform === "instagram") {
    if (lower.includes("instagram.com/")) return safeExternalHref(s);
    const handle = s.replace(/^@+/, "").replace(/^\/+/, "").split(/[/?#]/)[0].trim();
    return handle ? `https://instagram.com/${encodeURIComponent(handle)}` : "";
  }
  if (platform === "github") {
    if (lower.includes("github.com/")) return safeExternalHref(s);
    const handle = s.replace(/^@+/, "").replace(/^\/+/, "").split(/[/?#]/)[0].trim();
    return handle ? `https://github.com/${encodeURIComponent(handle)}` : "";
  }
  if (platform === "linkedin") {
    if (lower.includes("linkedin.com/")) return safeExternalHref(s);
    const cleaned = s.replace(/^@+/, "").replace(/^\/+/, "").replace(/^in\//i, "").split(/[?#]/)[0].trim();
    return cleaned ? `https://linkedin.com/in/${encodeURIComponent(cleaned)}` : "";
  }
  return safeExternalHref(s);
}

function getLocalSocialLinks(userId) {
  if (!userId) return {};
  try {
    const raw = JSON.parse(localStorage.getItem(`credo_social_links_${userId}`) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch (_) {
    return {};
  }
}

function saveLocalSocialLinks(userId, links) {
  if (!userId) return;
  try {
    localStorage.setItem(`credo_social_links_${userId}`, JSON.stringify(links || {}));
  } catch (_) {}
}

function getStreakMeta(days) {
  for (const t of STREAK_TIERS) {
    if (days >= t.min) return t;
  }
  return { min: 0, color: "#52525B", name: "Pemula", label: "< 3 hari" };
}

function formatTimeAgo(iso) {
  if (!iso) return tr("Baru saja", "Just now");
  const diffMin = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (diffMin < 1) return tr("Baru saja", "Just now");
  if (diffMin < 60) return tr(`${diffMin}m lalu`, `${diffMin}m ago`);
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return tr(`${diffHr}j lalu`, `${diffHr}h ago`);
  const diffDays = Math.floor(diffHr / 24);
  return tr(`${diffDays} hari lalu`, `${diffDays}d ago`);
}

function initialsOf(name) {
  return (
    String(name || "CR")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((x) => x[0]?.toUpperCase() || "")
      .join("") || "CR"
  );
}

function renderAvatar(initials, streak, sizeClass = "avatar-sm", avatarUrl = "") {
  const meta = getStreakMeta(streak);
  const electric = streak >= 150 ? "electric" : "";
  const inner = avatarUrl ? `<img src="${esc(avatarUrl)}" alt="${esc(initials)}" />` : esc(initials);
  return `
    <div class="avatar-ring ${sizeClass} ${electric}" style="--ring-color:${meta.color}" title="Streak ${streak} hari (${meta.name})">
      <div class="avatar-core">${inner}</div>
    </div>
  `;
}

function renderTitleBadge(titleObj) {
  if (!titleObj || !titleObj.name) return "";
  const rarity = (titleObj.rarity || "bronze").toLowerCase();
  return `<span class="title-badge rarity-${esc(rarity)}"><span class="title-dot"></span>${esc(titleObj.name)}</span>`;
}

function renderDifficultySelector(slot, selected) {
  return `
    <div class="diff-grid">
      ${DIFFICULTY_LEVELS.map(
        (d) => `
        <button type="button" class="diff-pill-opt ${selected === d.id ? "active" : ""}" onclick="selectDifficulty('${slot}', '${d.id}')">
          <span>${esc(d.label)}</span>
          <small>+${d.xp} XP</small>
        </button>
      `
      ).join("")}
    </div>
  `;
}

function renderDifficultyHint(diffId) {
  if (diffId === "Hard") {
    return `<div class="diff-hint-box">${tr("Hard (+75 XP): cerita min. 80 karakter + foto/video atau link.", "Hard (+75 XP): story min. 80 chars + photo/video or link.")}</div>`;
  }
  if (diffId === "Very Hard") {
    return `<div class="diff-hint-box">${tr("Very Hard (+120 XP): cerita min. 120 karakter + foto/video + link.", "Very Hard (+120 XP): story min. 120 chars + photo/video + link.")}</div>`;
  }
  return "";
}

function normalizeProjectUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  const withProto = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try {
    const parsed = new URL(withProto);
    if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname.includes(".")) {
      throw new Error("invalid");
    }
    return parsed.href;
  } catch (_) {
    throw new Error(tr("Format Link Proyek tidak valid. Gunakan tautan seperti https://github.com/username/proyek.", "Invalid Project Link format. Use a URL such as https://github.com/username/project."));
  }
}

function parseCoAuthors(raw, excludeUsername = "") {
  const selfClean = String(excludeUsername || "").trim().toLowerCase().replace(/^@/, "");
  const seen = new Set();
  const out = [];
  String(raw || "")
    .split(/[\s,;]+/)
    .forEach((tok) => {
      const clean = tok.trim().toLowerCase().replace(/^@+/, "").replace(/[^a-z0-9._]/g, "");
      if (clean && clean.length >= 2 && clean !== selfClean && !seen.has(clean)) {
        seen.add(clean);
        out.push(clean);
      }
    });
  return out.slice(0, 10);
}

function selectDifficulty(slot, diffId) {
  if (slot === "quick") {
    UI.quickDifficulty = diffId;
    const submitBtn = document.getElementById("quickSubmitBtn");
    if (submitBtn) submitBtn.textContent = `${tr("Posting", "Post")} (+${getDifficultyMeta(diffId).xp} XP)`;
    const wrap = document.getElementById("quickDiffWrap");
    if (wrap) wrap.innerHTML = renderDifficultySelector("quick", diffId);
    const hint = document.getElementById("quickDiffHint");
    if (hint) hint.innerHTML = renderDifficultyHint(diffId);
    const urlInput = document.getElementById("quickProjectUrl");
    if (urlInput) {
      urlInput.placeholder =
        diffId === "Very Hard"
          ? tr("Link GitHub / Proyek / Demo (Wajib untuk Very Hard)...", "GitHub / Project / Demo Link (Required for Very Hard)...")
          : diffId === "Hard"
          ? tr("Link GitHub / Proyek / Demo (Wajib jika tanpa Cover)...", "GitHub / Project / Demo Link (Required without Cover)...")
          : tr("Masukkan link GitHub, Figma, demo, atau lainnya (opsional)...", "Enter GitHub, Figma, demo, or other link (optional)...");
    }
  } else {
    UI.modalDifficulty = diffId;
    const submitBtn = document.getElementById("modalSubmitBtn");
    if (submitBtn) {
      const labelPrefix = UI.createStep === "story" ? tr("Posting Cerita", "Post Story") : tr("Simpan ke Showcase", "Save to Showcase");
      submitBtn.textContent = `${labelPrefix} (+${getDifficultyMeta(diffId).xp} XP)`;
    }
    const wrap = document.getElementById("modalDiffWrap");
    if (wrap) wrap.innerHTML = renderDifficultySelector("modal", diffId);
    const hint = document.getElementById("modalDiffHint");
    if (hint) hint.innerHTML = renderDifficultyHint(diffId);
    const msUrlLabel = document.getElementById("msProjectUrlLabel");
    if (msUrlLabel) {
      msUrlLabel.textContent =
        diffId === "Very Hard"
          ? tr("Link GitHub / Proyek / Lainnya (Wajib untuk Very Hard)", "GitHub / Project / Other Link (Required for Very Hard)")
          : diffId === "Hard"
          ? tr("Link GitHub / Proyek / Lainnya (Wajib jika tanpa Cover)", "GitHub / Project / Other Link (Required without Cover)")
          : tr("Link GitHub / Proyek / Lainnya (opsional)", "GitHub / Project / Other Link (optional)");
    }
    const upUrlLabel = document.getElementById("upProjectUrlLabel");
    if (upUrlLabel) {
      upUrlLabel.textContent =
        diffId === "Very Hard"
          ? tr("Link Proyek / Repo / Demo (Wajib untuk Very Hard)", "Project / Repo / Demo Link (Required for Very Hard)")
          : diffId === "Hard"
          ? tr("Link Proyek / Repo / Demo (Wajib jika tanpa Cover)", "Project / Repo / Demo Link (Required without Cover)")
          : tr("Link Proyek / Repo / Demo (opsional)", "Project / Repo / Demo Link (optional)");
    }
  }
}

function friendlyErrorMessage(err, fallbackId = "", fallbackEn = "") {
  const raw = typeof err === "string" ? err.trim() : String(err?.message || "").trim();
  if (
    raw &&
    /melanggar pedoman|konten dewasa|judi online|batas unggah|karakter|wajib lampirkan|masuk dulu|silakan masuk|diblokir|harian tercapai|tidak ditemukan|tidak valid|minimal|maksimal|nsfw|gambling|explicit|daily upload limit/i.test(
      raw
    )
  ) {
    return raw;
  }
  if (/failed to fetch|networkerror|load failed|network request failed|fetch failed/i.test(raw)) {
    return tr(
      "Koneksi internet terputus. Periksa jaringanmu lalu coba lagi.",
      "Network connection lost. Check your internet and try again."
    );
  }
  if (/row-level security|permission denied|not authorized|jwt|401|403/i.test(raw)) {
    return tr(
      "Sesi login habis atau aksi tidak diizinkan. Coba muat ulang halaman atau masuk ulang.",
      "Session expired or action not permitted. Try refreshing or signing in again."
    );
  }
  if (/duplicate key|23505|already exists|unique constraint/i.test(raw)) {
    return tr(
      "Data sudah digunakan (misalnya username sudah terpakai). Coba gunakan nama lain.",
      "That value is already taken (e.g. username). Please try another."
    );
  }
  if (/value too long|22001|check constraint/i.test(raw)) {
    return tr(
      "Teks terlalu panjang atau format belum sesuai. Persingkat sedikit lalu coba lagi.",
      "Text is too long or invalid format. Shorten it slightly and try again."
    );
  }
  if (/429|rate limit|too many requests/i.test(raw)) {
    return tr(
      "Terlalu banyak percobaan dalam waktu singkat. Tunggu sebentar lalu coba lagi.",
      "Too many requests in a short time. Please wait a moment and try again."
    );
  }
  if (/timeout|timed out|abort/i.test(raw)) {
    return tr(
      "Permintaan terlalu lama merespons. Coba ulangi beberapa detik lagi.",
      "Request timed out. Please try again in a few seconds."
    );
  }
  if (fallbackId || fallbackEn) return tr(fallbackId, fallbackEn);
  return tr(
    "Terjadi kendala sementara. Coba lagi beberapa saat lagi.",
    "Something went wrong. Please try again shortly."
  );
}

let _pendingConfirmCallback = null;

function openConfirmActionModal({
  title = "",
  subtitle = "",
  message = "",
  confirmLabel = "",
  cancelLabel = "",
  danger = true,
  onConfirm = null,
} = {}) {
  _pendingConfirmCallback = typeof onConfirm === "function" ? onConfirm : null;
  const titleEl = document.getElementById("confirmActionTitle");
  const subEl = document.getElementById("confirmActionSub");
  const bodyEl = document.getElementById("confirmActionBody");
  if (!bodyEl) return;
  if (titleEl) titleEl.textContent = title || tr("Konfirmasi Tindakan", "Confirm Action");
  if (subEl) subEl.textContent = subtitle || "";
  const confirmCls = danger ? "btn-danger-solid" : "btn-lime";
  bodyEl.innerHTML = `
    <p style="font-size:13.5px;line-height:1.55;margin:0 0 14px;">${esc(message)}</p>
    <div class="modal-actions">
      <button type="button" class="btn-ghost" onclick="closeModal('confirmActionModal')">${esc(cancelLabel || tr("Batal", "Cancel"))}</button>
      <button type="button" class="${confirmCls}" style="padding:9px 16px;" onclick="runPendingConfirmAction()">${esc(confirmLabel || tr("Ya, Lanjutkan", "Yes, Continue"))}</button>
    </div>
  `;
  openModal("confirmActionModal");
}

function runPendingConfirmAction() {
  const fn = _pendingConfirmCallback;
  _pendingConfirmCallback = null;
  closeModal("confirmActionModal");
  if (typeof fn === "function") fn();
}

const UPLOAD_DRAFT_KEY = "credo_upload_draft_v1";
let _skipUploadDraftSave = false;

function saveUploadModalDraft() {
  try {
    const title = (document.getElementById("upTitle")?.value || "").trim();
    const story = (document.getElementById("upStory")?.value || "").trim();
    const projectUrl = (document.getElementById("upProjectUrl")?.value || "").trim();
    if (!title && !story && !projectUrl) {
      localStorage.removeItem(UPLOAD_DRAFT_KEY);
      return;
    }
    localStorage.setItem(UPLOAD_DRAFT_KEY, JSON.stringify({ title, story, projectUrl, ts: Date.now() }));
  } catch (_) {}
}

function loadUploadModalDraft() {
  try {
    const raw = localStorage.getItem(UPLOAD_DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || typeof d !== "object") return null;
    const ageMs = Date.now() - Number(d.ts || 0);
    if (ageMs > 24 * 60 * 60 * 1000) {
      localStorage.removeItem(UPLOAD_DRAFT_KEY);
      return null;
    }
    if (!String(d.title || "").trim() && !String(d.story || "").trim() && !String(d.projectUrl || "").trim()) {
      return null;
    }
    return {
      title: String(d.title || ""),
      story: String(d.story || ""),
      projectUrl: String(d.projectUrl || ""),
    };
  } catch (_) {
    return null;
  }
}

function clearUploadModalDraft(resetInputs = false) {
  try {
    localStorage.removeItem(UPLOAD_DRAFT_KEY);
  } catch (_) {}
  if (resetInputs) {
    const t = document.getElementById("upTitle");
    const s = document.getElementById("upStory");
    const u = document.getElementById("upProjectUrl");
    if (t) t.value = "";
    if (s) s.value = "";
    if (u) u.value = "";
    document.getElementById("uploadDraftBanner")?.remove();
    toast(tr("Draf dihapus.", "Draft cleared."));
  }
}

function toast(msg) {
  const clean = stripEmojis(msg);
  if (!clean) return;
  const box = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = clean;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

/* ==================== GLOBAL & INLINE LOADING STATES ==================== */
let _globalLoadingCount = 0;

function ensureGlobalLoadingBar() {
  let bar = document.getElementById("globalLoadingBar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "globalLoadingBar";
    bar.className = "global-loading-bar";
    bar.setAttribute("role", "progressbar");
    bar.setAttribute("aria-hidden", "true");
    document.body.prepend(bar);
  }
  return bar;
}

function startGlobalLoading() {
  _globalLoadingCount += 1;
  const bar = ensureGlobalLoadingBar();
  bar.classList.add("active");
  bar.setAttribute("aria-hidden", "false");
}

function stopGlobalLoading() {
  _globalLoadingCount = Math.max(0, _globalLoadingCount - 1);
  if (_globalLoadingCount === 0) {
    const bar = document.getElementById("globalLoadingBar");
    if (bar) {
      bar.classList.remove("active");
      bar.setAttribute("aria-hidden", "true");
    }
  }
}

function setButtonLoading(btnOrId, isLoading, loadingText = "") {
  const btn = typeof btnOrId === "string" ? document.getElementById(btnOrId) : btnOrId;
  if (!btn) return;
  if (isLoading) {
    if (!btn.dataset.origHtml) {
      btn.dataset.origHtml = btn.innerHTML;
    }
    btn.disabled = true;
    btn.classList.add("is-loading");
    const label = loadingText || tr("Memproses...", "Processing...");
    btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${esc(label)}</span>`;
  } else {
    btn.disabled = false;
    btn.classList.remove("is-loading");
    if (btn.dataset.origHtml) {
      btn.innerHTML = btn.dataset.origHtml;
      delete btn.dataset.origHtml;
    }
  }
}

async function api(url, options = {}) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Terjadi kesalahan.");
  return data;
}

/* ==================== HIGH-RES IMAGE & SUPABASE STORAGE HELPER ==================== */
function renderImageCanvas(file, maxW = 1920, maxH = 1280, squareCrop = false) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Pilih file gambar (JPG, PNG, atau WebP)."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak valid."));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        if (squareCrop) {
          canvas.width = maxW;
          canvas.height = maxW;
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, maxW, maxW);
        } else {
          const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
          canvas.width = Math.max(1, Math.round(img.width * ratio));
          canvas.height = Math.max(1, Math.round(img.height * ratio));
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
        resolve(canvas);
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

async function resizeImageFile(file, maxW = 1440, maxH = 960, squareCrop = false, quality = 0.88) {
  const canvas = await renderImageCanvas(file, maxW, maxH, squareCrop);
  return canvas.toDataURL("image/jpeg", quality);
}

function getUploadEndpoint() {
  return document.getElementById("credo-env") ? "/api/upload" : "./api/upload.php";
}

function getModerateEndpoint() {
  return document.getElementById("credo-env") ? "/api/moderate" : "./api/moderate.php";
}

function checkLocalTextSafety(text) {
  const clean = String(text || "").trim().toLowerCase();
  if (!clean) return { action: "allow", category: "safe", reason: "" };
  const judolRe =
    /\b(slot\s*gacor|gacor\s*hari\s*ini|maxwin|zeus\s*gacor|pragmatic\s*play|sbobet|togel\s*online|bandar\s*togel|depo\s*10k|depo\s*pulsa|link\s*gacor|situs\s*slot|judi\s*online|judol|rtp\s*live\s*slot|scatter\s*hitam)\b/i;
  if (judolRe.test(clean)) {
    return {
      action: "block",
      category: "spam_judol",
      reason: tr("Konten terdeteksi sebagai promosi judi online / spam terlarang.", "Content detected as prohibited gambling spam."),
    };
  }
  const nsfwRe =
    /\b(bokep|porno|pornografi|open\s*bo|vcs\s*murah|jual\s*konten\s*18\+|link\s*bokep|ngentot|memek|kontol|pepek|colmek|nude\s*leaks|onlyfans\s*leak)\b/i;
  if (nsfwRe.test(clean)) {
    return {
      action: "block",
      category: "nsfw_text",
      reason: tr("Teks terdeteksi mengandung konten dewasa / eksplisit (NSFW).", "Text detected as explicit NSFW content."),
    };
  }
  return { action: "allow", category: "safe", reason: "" };
}

async function extractVideoKeyframesDataUrls(videoBlob, count = 3) {
  return new Promise((resolve) => {
    const out = [];
    let url = "";
    try {
      url = URL.createObjectURL(videoBlob);
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.src = url;
      const cleanup = () => {
        try {
          if (url) URL.revokeObjectURL(url);
        } catch (_) {}
      };
      const timer = setTimeout(() => {
        cleanup();
        resolve(out);
      }, 6000);

      video.onerror = () => {
        clearTimeout(timer);
        cleanup();
        resolve(out);
      };
      video.onloadedmetadata = async () => {
        try {
          const dur = Number(video.duration || 0);
          const ratios = count <= 1 ? [0.25] : [0.15, 0.5, 0.85].slice(0, count);
          const canvas = document.createElement("canvas");
          const maxDim = 480;
          const vw = video.videoWidth || 480;
          const vh = video.videoHeight || 480;
          const scale = Math.min(maxDim / vw, maxDim / vh, 1);
          canvas.width = Math.max(1, Math.round(vw * scale));
          canvas.height = Math.max(1, Math.round(vh * scale));
          const ctx = canvas.getContext("2d");

          for (const r of ratios) {
            await new Promise((resSeek) => {
              const t = dur > 0.4 ? Math.min(dur - 0.1, Math.max(0.1, dur * r)) : 0;
              const onSeeked = () => {
                video.removeEventListener("seeked", onSeeked);
                try {
                  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                  const durl = canvas.toDataURL("image/jpeg", 0.72);
                  if (durl && durl.startsWith("data:image/")) out.push(durl);
                } catch (_) {}
                resSeek();
              };
              video.addEventListener("seeked", onSeeked);
              try {
                video.currentTime = t;
              } catch (_) {
                video.removeEventListener("seeked", onSeeked);
                resSeek();
              }
            });
          }
        } catch (_) {}
        clearTimeout(timer);
        cleanup();
        resolve(out);
      };
    } catch (_) {
      if (url) {
        try {
          URL.revokeObjectURL(url);
        } catch (_) {}
      }
      resolve(out);
    }
  });
}

async function moderateContentBeforePublish({ text = "", images = [], context = "post" } = {}) {
  if (isCurrentUserAdmin()) {
    return { action: "allow", flagged: false, category: "safe", reason: "" };
  }
  const local = checkLocalTextSafety(text);
  if (local.action === "block") {
    throw new Error(local.reason);
  }
  const hasImages = Array.isArray(images) && images.length > 0;
  const trimmedText = String(text || "").trim();
  if (!hasImages && trimmedText.length < 18) {
    return { action: "allow", flagged: false, category: "safe", reason: "" };
  }
  try {
    const res = await fetch(getModerateEndpoint(), {
      method: "POST",
      headers: getAiAuthHeaders(),
      body: JSON.stringify({
        text: trimmedText.slice(0, 1500),
        images: hasImages ? images.slice(0, 3) : [],
        context,
      }),
    });
    if (!res.ok) return { action: "allow", flagged: false, category: "safe", reason: "" };
    const data = await res.json().catch(() => null);
    if (!data || !data.ok) return { action: "allow", flagged: false, category: "safe", reason: "" };
    if (data.action === "block") {
      throw new Error(
        data.reason ||
          tr("Konten terdeteksi melanggar pedoman komunitas credo* (NSFW/kekerasan/spam).", "Content detected as violating credo* community guidelines (NSFW/violence/spam).")
      );
    }
    if (data.action === "flag") {
      return {
        action: "flag",
        flagged: true,
        category: data.category || "nsfw_flag",
        reason: data.reason || tr("Ditandai otomatis oleh filter NSFW AI untuk tinjauan Admin.", "Auto-flagged by AI NSFW filter for Admin review."),
      };
    }
  } catch (err) {
    if (err && /melanggar pedoman|konten dewasa|judi online|nsfw|gambling|explicit/i.test(String(err.message || ""))) {
      throw err;
    }
    // Fail-open on transient network/API errors so legitimate users are never stuck
  }
  return { action: "allow", flagged: false, category: "safe", reason: "" };
}

async function autoFlagContentToAdmin({ targetType = "showcase", targetId = "", category = "nsfw", reason = "" } = {}) {
  if (!SB || !CURRENT_SESSION?.user?.id || !targetId) return;
  try {
    await SB.from("reports").insert({
      reporter_id: CURRENT_SESSION.user.id,
      target_type: targetType,
      target_id: String(targetId),
      reason: `[AUTO-NSFW-FLAG · ${category}] ${String(reason || "Perlu tinjauan Admin").slice(0, 180)}`,
    });
  } catch (_) {}
}

async function uploadMediaBlobToStorage(blob, folder = "covers", ext = "jpg", contentType = "image/jpeg") {
  const cleanExt = String(ext || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const cleanFolder = String(folder || "covers").toLowerCase().replace(/[^a-z]/g, "") || "covers";
  const lowerType = String(contentType || "").toLowerCase();

  // Pre-upload video keyframe NSFW scan (3 keyframes via canvas -> Gemini Flash)
  if (lowerType.startsWith("video/") || ["mp4", "webm", "mov"].includes(cleanExt)) {
    const frames = await extractVideoKeyframesDataUrls(blob, 3);
    if (frames.length) {
      await moderateContentBeforePublish({ images: frames, context: `video_${cleanFolder}` });
    }
  }

  // 1. Primary: Hybrid Hostinger local storage (includes server-side Gemini Vision NSFW check on images!)
  try {
    const fd = new FormData();
    const uploadFile =
      blob instanceof File
        ? blob
        : new File([blob], `upload_${Date.now()}.${cleanExt}`, { type: contentType || "application/octet-stream" });
    fd.append("file", uploadFile);
    fd.append("folder", cleanFolder);

    const headers = {};
    const token = CURRENT_SESSION?.access_token || "";
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
      headers["X-Credo-Token"] = token;
    }

    const res = await fetch(getUploadEndpoint(), {
      method: "POST",
      headers,
      body: fd,
    });
    if (res.status === 422) {
      const errData = await res.json().catch(() => null);
      throw new Error(
        errData?.error ||
          tr("Gambar terdeteksi melanggar pedoman komunitas (NSFW/kekerasan) dan tidak dapat diunggah.", "Image detected as violating community guidelines (NSFW/violence) and cannot be uploaded.")
      );
    }
    if (res.status === 429) {
      const errData = await res.json().catch(() => null);
      throw new Error(
        errData?.error || tr("Batas unggah harian tercapai. Coba lagi besok ya.", "Daily upload limit reached. Please try again tomorrow.")
      );
    }
    if (res.ok) {
      const data = await res.json().catch(() => null);
      if (data?.ok && data.url) {
        return String(data.url);
      }
    }
  } catch (err) {
    if (err && /batas unggah harian|daily upload limit|melanggar pedoman|nsfw|kekerasan|tidak dapat diunggah/i.test(String(err.message || ""))) {
      throw err;
    }
    // Graceful fallback to Supabase Storage if PHP/local upload endpoint is unavailable
  }

  // 2. Fallback: Supabase Storage bucket (credo-media)
  if (!SB || !SB.storage || !CURRENT_SESSION?.user?.id) return "";
  try {
    const uid = CURRENT_SESSION.user.id;
    const path = `${uid}/${cleanFolder}/${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${cleanExt}`;
    const { error } = await SB.storage.from("credo-media").upload(path, blob, {
      contentType,
      upsert: false,
    });
    if (error) return "";
    const { data } = SB.storage.from("credo-media").getPublicUrl(path);
    return data?.publicUrl || "";
  } catch (_) {
    return "";
  }
}

const AI_IMAGE_CACHE = new Map();

function getAiEndpoint() {
  return document.getElementById("credo-env") ? "/api/diary" : "./api/diary.php";
}

function getAiAuthHeaders() {
  const headers = { "Content-Type": "application/json" };
  const token = CURRENT_SESSION?.access_token || "";
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
    headers["X-Credo-Token"] = token;
  }
  return headers;
}

function cacheAiImageFromCanvas(url, sourceCanvas) {
  if (!url || !sourceCanvas) return;
  try {
    const maxDim = 1024;
    let targetCanvas = sourceCanvas;
    if (sourceCanvas.width > maxDim || sourceCanvas.height > maxDim) {
      const ratio = Math.min(maxDim / sourceCanvas.width, maxDim / sourceCanvas.height, 1);
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(sourceCanvas.width * ratio));
      c.height = Math.max(1, Math.round(sourceCanvas.height * ratio));
      const ctx = c.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(sourceCanvas, 0, 0, c.width, c.height);
      targetCanvas = c;
    }
    const dataUrl = targetCanvas.toDataURL("image/jpeg", 0.72);
    const commaIdx = dataUrl.indexOf(",");
    if (commaIdx > 0) {
      if (AI_IMAGE_CACHE.size >= 24) {
        const oldestKey = AI_IMAGE_CACHE.keys().next().value;
        if (oldestKey) AI_IMAGE_CACHE.delete(oldestKey);
      }
      AI_IMAGE_CACHE.set(url, { data: dataUrl.slice(commaIdx + 1), mime_type: "image/jpeg" });
    }
  } catch (_) {
    // Non-fatal: fallback will parse data URL if available
  }
}

function getAiImagePayload(url) {
  if (!url) return null;
  if (AI_IMAGE_CACHE.has(url)) return AI_IMAGE_CACHE.get(url);
  if (typeof url === "string" && (url.startsWith("data:image/") || url.startsWith("data:application/pdf")) && url.includes(";base64,")) {
    const [header, b64] = url.split(";base64,", 2);
    const mime = header.slice(5).trim().toLowerCase() || "image/jpeg";
    if (b64) return { data: b64, mime_type: mime === "image/jpg" ? "image/jpeg" : mime };
  }
  return null;
}

function isPdfCertificateUrl(url) {
  if (!url || typeof url !== "string") return false;
  const clean = url.trim().toLowerCase();
  return clean.startsWith("data:application/pdf") || /\.pdf(?:$|[?#])/i.test(clean);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error(tr("Gagal membaca file.", "Failed to read file.")));
    reader.readAsDataURL(file);
  });
}

async function processAndUploadImage(file, { maxW = 1280, maxH = 1280, fallbackW = 1080, fallbackH = 1080, squareCrop = false, quality = 0.76, folder = "covers" } = {}) {
  const hdCanvas = await renderImageCanvas(file, maxW, maxH, squareCrop);
  const blob = await new Promise((res) => hdCanvas.toBlob(res, "image/jpeg", quality));
  if (blob) {
    const storageUrl = await uploadMediaBlobToStorage(blob, folder, "jpg", "image/jpeg");
    if (storageUrl) {
      cacheAiImageFromCanvas(storageUrl, hdCanvas);
      return storageUrl;
    }
  }
  const fbCanvas = maxW === fallbackW && maxH === fallbackH ? hdCanvas : await renderImageCanvas(file, fallbackW, fallbackH, squareCrop);
  const dataUrl = fbCanvas.toDataURL("image/jpeg", Math.min(0.74, quality));
  cacheAiImageFromCanvas(dataUrl, fbCanvas);
  return dataUrl;
}

function getPendingMediaList(slot) {
  if (slot === "quick") return UI.pendingQuickMedia;
  if (slot === "diary") return UI.pendingDiaryMedia;
  return UI.pendingModalMedia;
}

function syncLegacyPendingMedia(slot) {
  if (slot === "quick") {
    const firstImg = UI.pendingQuickMedia.find((m) => m.type === "image");
    UI.pendingCovers.quick = firstImg ? firstImg.url : "";
    const btn = document.getElementById("quickPhotoBtn");
    if (btn) btn.classList.toggle("active", UI.pendingQuickMedia.length > 0);
  } else if (slot === "modal") {
    const firstImg = UI.pendingModalMedia.find((m) => m.type === "image");
    const firstVid = UI.pendingModalMedia.find((m) => m.type === "video");
    UI.pendingCovers.modal = UI.pendingModalCover || (firstImg ? firstImg.url : "");
    UI.modalVideoUrl = firstVid ? firstVid.url : "";
  }
}

async function handleModalCoverSelect(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  if (!file.type || !file.type.startsWith("image/")) {
    toast(tr("Pilih file gambar berformat JPG, PNG, atau WebP untuk cover.", "Please choose a JPG, PNG, or WebP image for the cover."));
    e.target.value = "";
    return;
  }
  const previewBox = document.getElementById("modalCoverPreview");
  if (previewBox) {
    previewBox.innerHTML = `<div class="media-loading-card"><span class="btn-spinner" aria-hidden="true"></span><span>${tr("Memproses & mengunggah cover...", "Processing & uploading cover...")}</span></div>`;
  }
  startGlobalLoading();
  try {
    const url = await processAndUploadImage(file, {
      maxW: 1280,
      maxH: 1280,
      fallbackW: 1080,
      fallbackH: 1080,
      quality: 0.80,
      folder: "covers",
    });
    UI.pendingModalCover = url;
    syncLegacyPendingMedia("modal");
    renderModalCoverPreview();
    renderPendingMediaStrip("modal");
    toast(tr("Cover karya ditambahkan!", "Work cover added!"));
  } catch (err) {
    renderModalCoverPreview();
    toast(friendlyErrorMessage(err, "Gagal memproses cover.", "Failed to process cover."));
  } finally {
    stopGlobalLoading();
    e.target.value = "";
  }
}

function clearModalCoverOnly() {
  UI.pendingModalCover = "";
  syncLegacyPendingMedia("modal");
  renderModalCoverPreview();
  renderPendingMediaStrip("modal");
}

function renderModalCoverPreview() {
  const box = document.getElementById("modalCoverPreview");
  if (!box) return;
  if (!UI.pendingModalCover) {
    box.innerHTML = `
      <button type="button" class="cover-upload-dropzone" id="btnPickCover" onclick="openImagePicker('upCoverCamera', 'upCoverGallery')">
        <span class="cover-upload-icon">${icon("camera")}</span>
        <span class="cover-upload-copy">
          <strong>${tr("Pilih atau ambil Cover karya", "Choose or capture Work Cover")}</strong>
          <span>${tr("JPG, PNG, WebP · Tampil sebagai gambar utama di Showcase", "JPG, PNG, WebP · Shown as the main cover on Showcase")}</span>
        </span>
      </button>
    `;
  } else {
    box.innerHTML = `
      <div class="cover-preview-card">
        <img src="${esc(UI.pendingModalCover)}" alt="${tr("Cover Karya", "Work Cover")}" class="cover-preview-img" />
        <span class="cover-preview-badge">COVER</span>
        <div class="cover-preview-actions">
          <button type="button" class="btn-ghost cover-action-btn" onclick="openImagePicker('upCoverCamera', 'upCoverGallery')">
            ${icon("camera")}
            <span>${tr("Ganti", "Change")}</span>
          </button>
          <button type="button" class="icon-btn cover-remove-btn" onclick="clearModalCoverOnly()" aria-label="${tr("Hapus cover", "Remove cover")}" title="${tr("Hapus cover", "Remove cover")}">
            ${icon("x")}
          </button>
        </div>
      </div>
    `;
  }
  hydrateIcons();
}

function renderPendingMediaStrip(slot) {
  const list = getPendingMediaList(slot);
  const boxId =
    slot === "quick"
      ? "quickCoverPreview"
      : slot === "diary"
        ? "diaryMediaPreview"
        : "modalMediaGalleryPreview";
  const box = document.getElementById(boxId);
  if (!box) return;
  const modalHasCoverImg = slot === "modal" && Boolean(UI.pendingModalCover);
  const hasImages = list.some((m) => m.type === "image") || modalHasCoverImg;
  const maxExtraCount = MAX_MEDIA_ITEMS;
  const modalAiAction =
    slot === "modal" && hasImages
      ? `<button type="button" class="ai-vision-btn ${UI.showcaseAiLoading ? "is-loading" : ""}" id="btnAnalyzeShowcaseAI" onclick="analyzeShowcasePhotosWithAI()" ${UI.showcaseAiLoading ? "disabled" : ""}>
           ${UI.showcaseAiLoading ? `<span class="btn-spinner" aria-hidden="true"></span>` : icon("sparkles")}
           <span>${UI.showcaseAiLoading ? tr("Menganalisis foto...", "Analyzing photo...") : tr("Bantu Isi dengan AI", "Auto-fill with AI")}</span>
         </button>`
      : "";
  const modalAiNoteHtml =
    slot === "modal" && UI.showcaseAiNote
      ? `<div class="ai-vision-note">${icon("sparkles")} <span><strong>Gemini Vision:</strong> ${esc(UI.showcaseAiNote)}</span></div>`
      : "";

  if (!list.length) {
    if (slot === "modal" && hasImages) {
      box.innerHTML = `
        <div class="media-strip-wrap media-strip-ai-only">
          <div class="media-strip-head">
            <span class="mono-tag">${tr("SIAP ANALISIS COVER", "COVER READY FOR AI")}</span>
            ${modalAiAction}
          </div>
          ${modalAiNoteHtml}
        </div>
      `;
      const hintEl = document.getElementById("modalAiVisionHint");
      if (hintEl) hintEl.style.display = "none";
      hydrateIcons();
      return;
    }
    box.innerHTML = "";
    if (slot === "modal") {
      const hintEl = document.getElementById("modalAiVisionHint");
      if (hintEl) hintEl.style.display = "flex";
    }
    if (slot === "diary") {
      const diaryInput = document.getElementById("diaryInput");
      if (diaryInput) {
        diaryInput.required = true;
        diaryInput.placeholder = tr("Laporan kegiatan atau progresmu hari ini...", "What did you work on or accomplish today...");
      }
    }
    return;
  }
  const itemsHtml = list
    .map(
      (m, idx) => `
      <div class="media-strip-item">
        ${
          m.type === "video"
            ? `<video src="${esc(m.url)}" muted playsinline preload="metadata"></video><span class="media-strip-play" aria-hidden="true">▶</span>`
            : `<img src="${esc(m.url)}" alt="${tr("Lampiran", "Attachment")} ${idx + 1}" />`
        }
        <button type="button" class="media-strip-remove" onclick="removePendingMedia('${slot}', ${idx})" aria-label="${tr("Hapus media", "Remove media")}">${icon("x")}</button>
      </div>
    `
    )
    .join("");
  const diaryAction =
    slot === "diary"
      ? `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
           ${hasImages ? `<span class="ai-vision-pill">${icon("sparkles")} ${tr("Foto dibaca AI saat kirim", "AI reads photo on send")}</span>` : ""}
           <button type="button" class="btn-lime" style="padding:5px 11px;font-size:12px;" onclick="openShowcaseFromDiary()">${tr("Upload ke Showcase →", "Upload to Showcase →")}</button>
         </div>`
      : "";
  box.innerHTML = `
    <div class="media-strip-wrap">
      <div class="media-strip-head">
        <span class="mono-tag">${list.length}/${maxExtraCount} ${slot === "modal" ? tr("TAMBAHAN", "EXTRA") : "MEDIA"}</span>
        ${diaryAction}
        ${modalAiAction}
      </div>
      <div class="media-strip-grid">${itemsHtml}</div>
      ${modalAiNoteHtml}
    </div>
  `;
  if (slot === "modal") {
    const hintEl = document.getElementById("modalAiVisionHint");
    if (hintEl) hintEl.style.display = hasImages ? "none" : "flex";
  }
  if (slot === "diary") {
    const diaryInput = document.getElementById("diaryInput");
    if (diaryInput) {
      diaryInput.required = !hasImages;
      diaryInput.placeholder = hasImages
        ? tr("Tulis keterangan foto atau langsung kirim ke AI...", "Add a photo note or send straight to AI...")
        : tr("Laporan kegiatan atau progresmu hari ini...", "What did you work on or accomplish today...");
    }
  }
  hydrateIcons();
}

function removePendingMedia(slot, idx) {
  const list = getPendingMediaList(slot);
  if (idx >= 0 && idx < list.length) {
    list.splice(idx, 1);
  }
  syncLegacyPendingMedia(slot);
  renderPendingMediaStrip(slot);
}

async function processImageFileForSlot(file, slot, successMsg = null) {
  if (!file) return false;
  const doneMsg = successMsg || tr("Foto ditambahkan!", "Photo added!");
  if (!file.type || !file.type.startsWith("image/")) {
    toast(tr("Pilih file gambar berformat JPG, PNG, atau WebP.", "Please choose a JPG, PNG, or WebP image file."));
    return false;
  }
  const list = getPendingMediaList(slot);
  if (list.length >= MAX_MEDIA_ITEMS) {
    toast(tr(`Maksimal ${MAX_MEDIA_ITEMS} foto/video per postingan.`, `Maximum ${MAX_MEDIA_ITEMS} photos/videos per post.`));
    return false;
  }
  startGlobalLoading();
  const boxId =
    slot === "quick"
      ? "quickCoverPreview"
      : slot === "diary"
        ? "diaryMediaPreview"
        : "modalMediaGalleryPreview";
  const boxEl = document.getElementById(boxId);
  let loadingPill = null;
  if (boxEl) {
    loadingPill = document.createElement("div");
    loadingPill.className = "media-loading-pill";
    loadingPill.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${tr("Memproses foto...", "Processing photo...")}</span>`;
    boxEl.appendChild(loadingPill);
  }
  try {
    const url = await processAndUploadImage(file, {
      maxW: 1280,
      maxH: 1280,
      fallbackW: 1080,
      fallbackH: 1080,
      quality: 0.76,
      folder: "covers",
    });
    if (list.length >= MAX_MEDIA_ITEMS) {
      toast(tr(`Maksimal ${MAX_MEDIA_ITEMS} foto/video per postingan.`, `Maximum ${MAX_MEDIA_ITEMS} photos/videos per post.`));
      return false;
    }
    list.push({ type: "image", url });
    syncLegacyPendingMedia(slot);
    renderPendingMediaStrip(slot);
    toast(doneMsg);
    return true;
  } catch (err) {
    toast(friendlyErrorMessage(err, "Gagal memproses foto.", "Failed to process photo."));
    return false;
  } finally {
    if (loadingPill && loadingPill.parentNode) loadingPill.remove();
    stopGlobalLoading();
  }
}

async function processCoverFileForSlot(file, slot, successMsg = null) {
  return processImageFileForSlot(file, slot, successMsg);
}

async function handleCoverFileSelect(e, slot) {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  const list = getPendingMediaList(slot);
  const remaining = MAX_MEDIA_ITEMS - list.length;
  if (remaining <= 0) {
    toast(tr(`Maksimal ${MAX_MEDIA_ITEMS} foto/video per postingan.`, `Maximum ${MAX_MEDIA_ITEMS} photos/videos per post.`));
    e.target.value = "";
    return;
  }
  const slice = files.slice(0, remaining);
  if (files.length > remaining) {
    toast(tr(`Hanya ${remaining} file pertama yang ditambahkan (maks. ${MAX_MEDIA_ITEMS}).`, `Only the first ${remaining} file(s) were added (max ${MAX_MEDIA_ITEMS}).`));
  }
  for (const f of slice) {
    await processImageFileForSlot(f, slot, tr("Foto ditambahkan!", "Photo added!"));
  }
  e.target.value = "";
}

function clearQuickCover() {
  UI.pendingQuickMedia = [];
  syncLegacyPendingMedia("quick");
  renderPendingMediaStrip("quick");
  const inp = document.getElementById("quickPhotoFile");
  if (inp) inp.value = "";
}

function clearModalCover() {
  UI.pendingModalMedia = UI.pendingModalMedia.filter((m) => m.type !== "image");
  syncLegacyPendingMedia("modal");
  renderPendingMediaStrip("modal");
  ["upCoverFile", "upCameraPhoto"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
}

function extractImageFromClipboard(clipboardData) {
  if (!clipboardData) return null;
  if (clipboardData.items && clipboardData.items.length) {
    for (let i = 0; i < clipboardData.items.length; i++) {
      const item = clipboardData.items[i];
      if (item && item.kind === "file" && item.type && item.type.startsWith("image/")) {
        const f = item.getAsFile();
        if (f) return f;
      }
    }
  }
  if (clipboardData.files && clipboardData.files.length) {
    for (let i = 0; i < clipboardData.files.length; i++) {
      const f = clipboardData.files[i];
      if (f && f.type && f.type.startsWith("image/")) return f;
    }
  }
  return null;
}

function handleGlobalImagePaste(e) {
  if (isAuthLocked()) return;
  const imgFile = extractImageFromClipboard(e.clipboardData);
  if (!imgFile) return;

  const createOpen = document.getElementById("createModal")?.classList.contains("open");
  if (createOpen) {
    e.preventDefault();
    processImageFileForSlot(imgFile, "modal", "Screenshot ditambahkan!");
    return;
  }

  const anyOtherModalOpen = Array.from(document.querySelectorAll(".modal-backdrop.open")).some(
    (m) => m.id !== "createModal"
  );
  if (!anyOtherModalOpen && UI.tab === "diary") {
    e.preventDefault();
    processImageFileForSlot(imgFile, "diary", "Screenshot dilampirkan untuk Showcase!");
    return;
  }
  if (!anyOtherModalOpen && UI.tab === "home") {
    e.preventDefault();
    processImageFileForSlot(imgFile, "quick", "Screenshot ditambahkan!");
  }
}

document.addEventListener("paste", handleGlobalImagePaste);

/* ==================== EVALUASI MISI 500 TITLE + POIN KATEGORI AI DIARY ==================== */
const PRO_CATEGORY_SET = new Set([
  "Akademik & Riset",
  "Bisnis & Startup",
  "Data & AI",
  "Keuangan & Produktivitas",
  "Konten & Penulisan",
  "Pemrograman & Web",
  "Product Design (UI/UX)",
  "Visual & Branding",
]);

const NON_PRO_CATEGORY_SET = new Set([
  "Cerita Harian",
  "Fotografi & Video",
  "Hobi & Kreativitas",
  "Kesehatan & Olahraga",
  "Komunitas & Relawan",
  "Musik & Seni",
  "Pengembangan Diri",
  "Refleksi & Ibadah",
]);

function isProfessionalCategory(categoryRaw) {
  const clean = String(categoryRaw || "").trim();
  if (!clean) return false;
  if (PRO_CATEGORY_SET.has(clean)) return true;
  if (NON_PRO_CATEGORY_SET.has(clean)) return false;
  return /(code|coding|web|app|dev|software|engineer|robot|arsitek|architect|ui|ux|design|desain|data|ai|ml|bisnis|business|startup|market|finance|keuangan|akuntan|hukum|legal|riset|research|akademik|academic|product|produk|branding|copywrit|analyst|consult|manajemen|management)/i.test(clean);
}

function normalizeAiCategory(rawCat, rawSub) {
  const validCats = SHOWCASE_CATEGORIES.map((c) => c.id);
  const cleanCat = String(rawCat || "").trim();
  const cleanSub = String(rawSub || "").trim();

  let matchedCat = validCats.find((c) => c.toLowerCase() === cleanCat.toLowerCase());
  if (!matchedCat && cleanCat) {
    matchedCat = validCats.find((c) => c.toLowerCase().includes(cleanCat.toLowerCase()) || cleanCat.toLowerCase().includes(c.toLowerCase()));
  }
  if (!matchedCat) matchedCat = "Cerita Harian";

  const subs = Array.isArray(_SAFE_SUB_CATS[matchedCat]) ? _SAFE_SUB_CATS[matchedCat] : [];
  let matchedSub = subs.find((s) => s.toLowerCase() === cleanSub.toLowerCase());
  if (!matchedSub && cleanSub) {
    matchedSub = subs.find((s) => s.toLowerCase().includes(cleanSub.toLowerCase()) || cleanSub.toLowerCase().includes(s.toLowerCase()));
  }
  if (!matchedSub) matchedSub = cleanSub || subs[0] || "";
  return { category: matchedCat, sub_category: matchedSub };
}

function getLocalLogCatCache() {
  try {
    return JSON.parse(localStorage.getItem("credo_log_cats") || "{}");
  } catch (_) {
    return {};
  }
}

function saveLocalLogCatMeta(logId, title, category, subCategory) {
  try {
    const cache = getLocalLogCatCache();
    const val = { category: category || "", sub_category: subCategory || "" };
    if (logId) cache[String(logId)] = val;
    if (title) cache[`t:${String(title).trim().toLowerCase()}`] = val;
    localStorage.setItem("credo_log_cats", JSON.stringify(cache));
  } catch (_) {}
}

function resolveLogCategory(log) {
  if (!log) return { category: "", sub_category: "" };
  const directCat = String(log.category || "").trim();
  const directSub = String(log.sub_category || "").trim();
  if (directCat) return { category: directCat, sub_category: directSub };
  const cache = getLocalLogCatCache();
  const hit = cache[String(log.id || "")] || cache[`t:${String(log.title || "").trim().toLowerCase()}`];
  if (hit && hit.category) return { category: hit.category, sub_category: hit.sub_category || "" };
  return { category: "", sub_category: "" };
}

function getLocalCertCatCache() {
  try {
    return JSON.parse(localStorage.getItem("credo_cert_cats") || "{}");
  } catch (_) {
    return {};
  }
}

function saveLocalCertCatMeta(certId, title, category, subCategory) {
  try {
    const cache = getLocalCertCatCache();
    const val = { category: category || "", sub_category: subCategory || "" };
    if (certId) cache[String(certId)] = val;
    if (title) cache[`t:${String(title).trim().toLowerCase()}`] = val;
    localStorage.setItem("credo_cert_cats", JSON.stringify(cache));
  } catch (_) {}
}

function resolveCertCategory(cert) {
  if (!cert) return { category: "", sub_category: "" };
  const directCat = String(cert.category || "").trim();
  const directSub = String(cert.sub_category || "").trim();
  if (directCat) return { category: directCat, sub_category: directSub };
  const cache = getLocalCertCatCache();
  const hit = cache[String(cert.id || "")] || cache[`t:${String(cert.title || "").trim().toLowerCase()}`];
  if (hit && hit.category) return { category: hit.category, sub_category: hit.sub_category || "" };
  return { category: "", sub_category: "" };
}

function getUserProgressStats(userId) {
  const counts = {};
  const subCounts = {};
  const catSubSets = {};
  const diffCounts = { Easy: 0, Normal: 0, Hard: 0, "Very Hard": 0 };
  if (!userId) {
    return { counts, subCounts, catSubSets, diffCounts, totalWorks: 0, uniqueCats: 0, uniqueSubs: 0, certs: 0, dailyLogs: 0, missions: 0, level: 1, streak: 0 };
  }
  const works = SB_SHOWCASES.filter((s) => s.user_id === userId);
  works.forEach((s) => {
    const c = (s.category || "Cerita Harian").trim();
    counts[c] = (counts[c] || 0) + 1;
    if (!catSubSets[c]) catSubSets[c] = new Set();
    parseSubCategories(s.sub_category).forEach((subName) => {
      const sub = subName.toLowerCase();
      subCounts[sub] = (subCounts[sub] || 0) + 1;
      catSubSets[c].add(sub);
    });
    const d = getDifficultyMeta(s.difficulty).id;
    diffCounts[d] = (diffCounts[d] || 0) + 1;
  });

  // Poin kategori & sub-kategori dari Daily Logs (tebakan AI Diary) juga ikut dihitung!
  const logs = SB_DAILY_LOGS.filter((l) => l.user_id === userId);
  logs.forEach((l) => {
    const { category, sub_category } = resolveLogCategory(l);
    if (category) {
      counts[category] = (counts[category] || 0) + 1;
      if (!catSubSets[category]) catSubSets[category] = new Set();
    }
    parseSubCategories(sub_category).forEach((subName) => {
      const sk = subName.trim().toLowerCase();
      if (sk) {
        subCounts[sk] = (subCounts[sk] || 0) + 1;
        if (category) catSubSets[category].add(sk);
      }
    });
  });

  const prof = SB_PROFILES.find((p) => p.id === userId);
  const profXp = prof?.xp !== undefined ? Number(prof.xp) : Number(STATE?.user?.xp || 0);
  const profStreak = prof?.streak !== undefined ? Number(prof.streak) : Number(STATE?.user?.streak || 0);
  return {
    counts,
    subCounts,
    catSubSets,
    diffCounts,
    totalWorks: works.length + logs.filter((l) => Boolean(resolveLogCategory(l).category)).length,
    uniqueCats: Object.keys(counts).length,
    uniqueSubs: Object.keys(subCounts).length,
    certs: SB_CERTIFICATES.filter((c) => c.user_id === userId).length,
    dailyLogs: logs.length,
    missions: SB_MISSIONS.filter((m) => m.user_id === userId).length,
    level: computeLevelStateFromXp(profXp).level,
    streak: Math.max(0, profStreak),
  };
}

function evaluateSingleMission(m, st) {
  if (m.kind === "cat") {
    const have = m.cats.reduce((s, c) => s + (st.counts[c] || 0), 0);
    return { done: have >= m.min, ratio: Math.min(1, have / Math.max(1, m.min)), text: `${Math.min(have, m.min)}/${m.min}` };
  }
  if (m.kind === "sub_cat") {
    const key = String(m.sub || "").trim().toLowerCase();
    const have = st.subCounts[key] || 0;
    return { done: have >= m.min, ratio: Math.min(1, have / Math.max(1, m.min)), text: `${Math.min(have, m.min)}/${m.min}` };
  }
  if (m.kind === "multi_sub") {
    const subs = m.subs || [];
    let cur = 0;
    subs.forEach((s) => {
      if ((st.subCounts[String(s).trim().toLowerCase()] || 0) >= 1) cur += 1;
    });
    const tgt = Math.max(1, subs.length);
    return { done: cur >= tgt, ratio: Math.min(1, cur / tgt), text: `${cur}/${tgt} sub` };
  }
  if (m.kind === "unique_subs") {
    return { done: st.uniqueSubs >= m.min, ratio: Math.min(1, st.uniqueSubs / Math.max(1, m.min)), text: `${Math.min(st.uniqueSubs, m.min)}/${m.min} sub` };
  }
  if (m.kind === "cat_unique_subs") {
    const merged = new Set();
    (m.cats || []).forEach((c) => {
      const setForCat = st.catSubSets?.[c];
      if (setForCat) setForCat.forEach((v) => merged.add(v));
    });
    const have = merged.size;
    return { done: have >= m.min, ratio: Math.min(1, have / Math.max(1, m.min)), text: `${Math.min(have, m.min)}/${m.min} sub` };
  }
  if (m.kind === "sub_cats_any") {
    const have = (m.subs || []).reduce((s, subName) => s + (st.subCounts[String(subName || "").trim().toLowerCase()] || 0), 0);
    return { done: have >= m.min, ratio: Math.min(1, have / Math.max(1, m.min)), text: `${Math.min(have, m.min)}/${m.min}` };
  }
  if (m.kind === "streak") {
    const have = Number(st.streak || 0);
    return { done: have >= m.min, ratio: Math.min(1, have / Math.max(1, m.min)), text: `${Math.min(have, m.min)}/${m.min} ${tr("hari", "d")}` };
  }
  if (m.kind === "logs_or_cat") {
    const catHave = m.cats.reduce((s, c) => s + (st.counts[c] || 0), 0);
    const have = catHave + st.dailyLogs;
    return { done: have >= m.min, ratio: Math.min(1, have / Math.max(1, m.min)), text: `${Math.min(have, m.min)}/${m.min}` };
  }
  if (m.kind === "multi_cat") {
    let cur = 0;
    let tgt = 0;
    let all = true;
    m.reqs.forEach((r) => {
      const h = r.cats.reduce((s, c) => s + (st.counts[c] || 0), 0);
      cur += Math.min(h, r.min);
      tgt += r.min;
      if (h < r.min) all = false;
    });
    return { done: all, ratio: Math.min(1, cur / Math.max(1, tgt)), text: `${cur}/${tgt}` };
  }
  if (m.kind === "diff") {
    const have = m.allowed.reduce((s, d) => s + (st.diffCounts[d] || 0), 0);
    return { done: have >= m.min, ratio: Math.min(1, have / Math.max(1, m.min)), text: `${Math.min(have, m.min)}/${m.min}` };
  }
  if (m.kind === "certs") {
    return { done: st.certs >= m.min, ratio: Math.min(1, st.certs / Math.max(1, m.min)), text: `${Math.min(st.certs, m.min)}/${m.min}` };
  }
  if (m.kind === "daily_logs") {
    return { done: st.dailyLogs >= m.min, ratio: Math.min(1, st.dailyLogs / Math.max(1, m.min)), text: `${Math.min(st.dailyLogs, m.min)}/${m.min}` };
  }
  if (m.kind === "missions_posted") {
    return { done: st.missions >= m.min, ratio: Math.min(1, st.missions / Math.max(1, m.min)), text: `${Math.min(st.missions, m.min)}/${m.min}` };
  }
  if (m.kind === "level") {
    return { done: st.level >= m.min, ratio: Math.min(1, st.level / Math.max(1, m.min)), text: `Lv ${st.level}/${m.min}` };
  }
  if (m.kind === "certs_and_level") {
    const done = st.certs >= m.certsMin && st.level >= m.levelMin;
    const ratio = (Math.min(1, st.certs / Math.max(1, m.certsMin)) + Math.min(1, st.level / Math.max(1, m.levelMin))) / 2;
    return { done, ratio, text: `${Math.min(st.certs, m.certsMin)}/${m.certsMin} ${tr("sert", "certs")} · Lv ${st.level}/${m.levelMin}` };
  }
  if (m.kind === "polymath") {
    const done = st.uniqueCats >= m.catsMin && st.totalWorks >= m.totalMin;
    const ratio = (Math.min(1, st.uniqueCats / Math.max(1, m.catsMin)) + Math.min(1, st.totalWorks / Math.max(1, m.totalMin))) / 2;
    return { done, ratio, text: `${Math.min(st.uniqueCats, m.catsMin)}/${m.catsMin} ${tr("kat", "cat")} · ${Math.min(st.totalWorks, m.totalMin)}/${m.totalMin} ${tr("karya", "works")}` };
  }
  if (m.kind === "missions_and_logs") {
    const done = st.missions >= m.missionsMin && st.dailyLogs >= m.logsMin;
    const ratio = (Math.min(1, st.missions / Math.max(1, m.missionsMin)) + Math.min(1, st.dailyLogs / Math.max(1, m.logsMin))) / 2;
    return { done, ratio, text: `${Math.min(st.missions, m.missionsMin)}/${m.missionsMin} ${tr("misi", "missions")} · ${Math.min(st.dailyLogs, m.logsMin)}/${m.logsMin} log` };
  }
  if (m.kind === "missions_and_level") {
    const done = st.missions >= m.missionsMin && st.level >= m.levelMin;
    const ratio = (Math.min(1, st.missions / Math.max(1, m.missionsMin)) + Math.min(1, st.level / Math.max(1, m.levelMin))) / 2;
    return { done, ratio, text: `${Math.min(st.missions, m.missionsMin)}/${m.missionsMin} ${tr("misi", "missions")} · Lv ${st.level}/${m.levelMin}` };
  }
  if (m.kind === "certs_and_logs") {
    const done = st.certs >= m.certsMin && st.dailyLogs >= m.logsMin;
    const ratio = (Math.min(1, st.certs / Math.max(1, m.certsMin)) + Math.min(1, st.dailyLogs / Math.max(1, m.logsMin))) / 2;
    return { done, ratio, text: `${Math.min(st.certs, m.certsMin)}/${m.certsMin} ${tr("sert", "certs")} · ${Math.min(st.dailyLogs, m.logsMin)}/${m.logsMin} log` };
  }
  if (m.kind === "logs_and_level") {
    const done = st.dailyLogs >= m.logsMin && st.level >= m.levelMin;
    const ratio = (Math.min(1, st.dailyLogs / Math.max(1, m.logsMin)) + Math.min(1, st.level / Math.max(1, m.levelMin))) / 2;
    return { done, ratio, text: `${Math.min(st.dailyLogs, m.logsMin)}/${m.logsMin} log · Lv ${st.level}/${m.levelMin}` };
  }
  return { done: false, ratio: 0, text: "0/1" };
}

function evaluateTitle(titleDef, userId, precomputedStats = null) {
  const st = precomputedStats || getUserProgressStats(userId);
  const steps = (titleDef.missions || []).map((m) => ({
    label: tMissionLabel(m),
    ...evaluateSingleMission(m, st),
  }));
  const completed = steps.filter((s) => s.done).length;
  const total = steps.length;
  const progressRatio = total > 0 ? steps.reduce((acc, s) => acc + (s.ratio || 0), 0) / total : 0;
  return {
    unlocked: total > 0 && completed === total,
    completed,
    total,
    remaining: Math.max(0, total - completed),
    progressRatio,
    steps,
  };
}

const TITLE_RARITY_RANK = { bronze: 1, silver: 2, gold: 3, epic: 4, legend: 5 };

function getTitleChainList(chainId) {
  if (!chainId) return [];
  return _SAFE_TITLE_CATALOG
    .filter((t) => t.chain === chainId)
    .sort((a, b) => (TITLE_RARITY_RANK[a.rarity] || 0) - (TITLE_RARITY_RANK[b.rarity] || 0));
}

function getTitleSingleCategory(t) {
  if (!t) return "";
  if (t.primaryCat) return t.primaryCat;
  const missions = t.missions || [];
  const hasMulti = missions.some((m) => m.kind === "multi_cat" || m.kind === "polymath" || m.kind === "multi_sub");
  if (hasMulti) return "";
  for (const m of missions) {
    if (m.kind === "cat" && Array.isArray(m.cats) && m.cats.length) return m.cats[0];
    if (m.kind === "sub_cat") return m.cat || findCategoryForSub(m.sub) || "";
    if (m.kind === "logs_or_cat" && Array.isArray(m.cats) && m.cats.length) return m.cats[0];
  }
  return "";
}

function getEvolvedUnlockedTitles(userId, type = null, precomputedStats = null, currentEquippedName = "") {
  const st = precomputedStats || getUserProgressStats(userId);
  const rawUnlocked = _SAFE_TITLE_CATALOG.filter((t) => {
    if (type && t.type !== type) return false;
    return evaluateTitle(t, userId, st).unlocked || (currentEquippedName && t.name === currentEquippedName);
  });

  // 1. Track highest unlocked tier per evolution chain
  const highestByChain = {};
  // 2. Track categories & sub-categories that already have Silver+ unlocked (so redundant Bronze titles auto-upgrade!)
  const upgradedCats = new Set();
  const upgradedSubs = new Set();
  rawUnlocked.forEach((t) => {
    const rank = TITLE_RARITY_RANK[t.rarity] || 1;
    if (t.chain) {
      if (!highestByChain[t.chain] || rank > (TITLE_RARITY_RANK[highestByChain[t.chain].rarity] || 0)) {
        highestByChain[t.chain] = t;
      }
    }
    if (rank >= 2) {
      if (t.primarySub) upgradedSubs.add(String(t.primarySub).toLowerCase());
      if (t.primaryCat && !t.primarySub) upgradedCats.add(t.primaryCat);
      (t.missions || []).forEach((m) => {
        if (m.kind === "sub_cat" && m.sub) upgradedSubs.add(String(m.sub).toLowerCase());
        if (m.kind === "sub_cats_any" && Array.isArray(m.subs)) m.subs.forEach((s) => upgradedSubs.add(String(s).toLowerCase()));
        if (m.kind === "cat" && Array.isArray(m.cats) && !t.primarySub) m.cats.forEach((c) => upgradedCats.add(c));
        if (m.kind === "multi_cat" && Array.isArray(m.reqs)) {
          m.reqs.forEach((r) => (r.cats || []).forEach((c) => upgradedCats.add(c)));
        }
      });
    }
  });

  const filtered = rawUnlocked.filter((t) => {
    if (currentEquippedName && t.name === currentEquippedName) return true;
    // Hide lower tiers in the same evolution chain once upgraded
    if (t.chain && highestByChain[t.chain] && highestByChain[t.chain].id !== t.id) return false;
    // Hide single-category / sub-category Bronze clutter once user has Silver+ in that track
    if ((TITLE_RARITY_RANK[t.rarity] || 1) === 1) {
      const subM = (t.missions || []).find((m) => m.kind === "sub_cat" && m.sub);
      if (subM && upgradedSubs.has(String(subM.sub).toLowerCase())) return false;
      const cat = getTitleSingleCategory(t);
      if (cat && upgradedCats.has(cat)) return false;
    }
    return true;
  });

  // Sort prestigious evolved titles first: Legend -> Epic -> Gold -> Silver -> Bronze
  filtered.sort((a, b) => {
    const rb = TITLE_RARITY_RANK[b.rarity] || 0;
    const ra = TITLE_RARITY_RANK[a.rarity] || 0;
    if (rb !== ra) return rb - ra;
    if (Boolean(b.chain) !== Boolean(a.chain)) return b.chain ? 1 : -1;
    return String(a.name || "").localeCompare(String(b.name || ""));
  });
  return filtered;
}

function getTopAlmostUnlockedTitles(userId, count = 3) {
  const st = getUserProgressStats(userId);
  const rarityRank = { bronze: 1, silver: 2, gold: 3, epic: 4, legend: 5 };
  const candidates = [];
  for (const t of _SAFE_TITLE_CATALOG) {
    const ev = evaluateTitle(t, userId, st);
    if (!ev.unlocked) {
      candidates.push({ title: t, ev });
    }
  }
  candidates.sort((a, b) => {
    // Selalu prioritaskan jumlah sisa misi paling sedikit (tinggal 1 misi lagi di paling atas!),
    // lalu rasio progres tertinggi (yang sudah ada progres nyata mengungguli yang masih 0%), lalu tier lebih mudah.
    if (a.ev.remaining !== b.ev.remaining) return a.ev.remaining - b.ev.remaining;
    if (Math.abs(b.ev.progressRatio - a.ev.progressRatio) > 0.001) return b.ev.progressRatio - a.ev.progressRatio;
    return (rarityRank[a.title.rarity] || 9) - (rarityRank[b.title.rarity] || 9);
  });
  return candidates.slice(0, count);
}

/* ==================== SUPABASE INIT & SYNC ==================== */
async function getSupabaseEnvConfig() {
  const el = document.getElementById("credo-env");
  if (el?.textContent) {
    try {
      const cfg = JSON.parse(el.textContent);
      if (cfg.supabaseUrl && cfg.supabasePublishableKey) return cfg;
    } catch (_) {}
  }
  for (const endpoint of ["./api/config.php", "/api/config"]) {
    try {
      const cfg = await api(endpoint);
      if (cfg.supabaseUrl && cfg.supabasePublishableKey) return cfg;
    } catch (_) {}
  }
  return {};
}

/* ==================== PROGRESSIVE LEVEL CURVE & STREAK FREEZE ==================== */
function getXpNeededForNextLevel(lv) {
  const level = Math.max(1, Math.floor(Number(lv) || 1));
  if (level <= 10) return 15 + (level - 1) * 5;        // Lv 1->2: 15 XP ... Lv 10->11: 60 XP
  if (level <= 50) return 60 + (level - 10);           // Lv 11->12: 61 XP ... Lv 50->51: 100 XP
  return Math.min(150, 100 + (level - 50));            // Lv 51->52: 101 XP ... Lv 100+: 150 XP/lv
}

function computeLevelStateFromXp(totalXp) {
  const xp = Math.max(0, Math.floor(Number(totalXp) || 0));
  let level = 1;
  let levelStartXp = 0;
  let xpForNextLevel = getXpNeededForNextLevel(1);
  while (xp >= levelStartXp + xpForNextLevel && level < 999) {
    levelStartXp += xpForNextLevel;
    level += 1;
    xpForNextLevel = getXpNeededForNextLevel(level);
  }
  const xpInLevel = Math.max(0, xp - levelStartXp);
  const xpRemaining = Math.max(0, xpForNextLevel - xpInLevel);
  const pct = xpForNextLevel > 0 ? Math.min(100, Math.round((xpInLevel / xpForNextLevel) * 100)) : 100;
  return { level, totalXp: xp, levelStartXp, xpInLevel, xpForNextLevel, xpRemaining, pct };
}

function getIsoWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function getLocalDayGap(fromKey, toKey) {
  if (!fromKey || !toKey) return 0;
  const [y1, m1, d1] = String(fromKey).split("-").map(Number);
  const [y2, m2, d2] = String(toKey).split("-").map(Number);
  if (!y1 || !y2) return 0;
  const t1 = Date.UTC(y1, (m1 || 1) - 1, d1 || 1);
  const t2 = Date.UTC(y2, (m2 || 1) - 1, d2 || 1);
  return Math.round((t2 - t1) / 86400000);
}

function hasUsedStreakFreezeThisWeek(userId) {
  if (!userId) return false;
  try {
    const map = JSON.parse(localStorage.getItem("credo_streak_freeze") || "{}");
    return map[userId] === getIsoWeekKey();
  } catch (_) {
    return false;
  }
}

function markStreakFreezeUsed(userId) {
  if (!userId) return;
  try {
    const map = JSON.parse(localStorage.getItem("credo_streak_freeze") || "{}");
    map[userId] = getIsoWeekKey();
    localStorage.setItem("credo_streak_freeze", JSON.stringify(map));
  } catch (_) {}
}

/* ==================== LEVEL UP MODAL & NEAR-MISS TITLE HOOK ==================== */
function getClosestTitleNudge(userId) {
  if (!userId || !Array.isArray(_SAFE_TITLE_CATALOG) || !_SAFE_TITLE_CATALOG.length) return null;
  const top = getTopAlmostUnlockedTitles(userId, 1)[0];
  if (!top) return null;
  const { title, ev } = top;
  const nextStep = (ev.steps || []).find((s) => !s.done) || ev.steps?.[0];
  const pct = Math.max(0, Math.min(99, Math.round((ev.progressRatio || 0) * 100)));
  const remainingText = nextStep
    ? `${nextStep.label}${nextStep.text ? ` (${nextStep.text})` : ""}`
    : tr(`${ev.completed}/${ev.total} syarat selesai`, `${ev.completed}/${ev.total} steps completed`);
  return {
    title,
    ev,
    pct,
    remainingSteps: ev.remaining,
    remainingText,
  };
}

function openTitleFromLevelUp(titleId) {
  closeModal("levelUpModal");
  if (titleId && typeof openTitleDetailModal === "function") {
    openTitleDetailModal(titleId);
  } else {
    switchTab("titles");
  }
}

function showLevelUpModal(xpRes, contextLabel = "") {
  if (!xpRes || !xpRes.leveledUp) return;
  const body = document.getElementById("levelUpModalBody");
  if (!body) return;

  const lv = xpRes.nextState || computeLevelStateFromXp(xpRes.nextXp ?? STATE?.user?.xp ?? 0);
  const userId = CURRENT_SESSION?.user?.id || STATE?.user?.id || null;
  const nudge = getClosestTitleNudge(userId);
  const isMilestone = lv.level % 10 === 0 || lv.level === 5 || lv.level === 25 || lv.level === 50 || lv.level === 100 || lv.level === 150;

  let milestoneNote = tr("Ritme progresmu mulai kebentuk. Lanjut simpan langkah berikutnya.", "Your rhythm is taking shape. Keep logging your next step.");
  if (lv.level <= 3) milestoneNote = tr("Awal yang kenceng! Progres kecilmu langsung terasa.", "Strong start! Your small wins are already adding up.");
  else if (lv.level <= 10) milestoneNote = tr("Momentum awal terjaga—jejak portofoliomu makin nyata.", "Great momentum—your portfolio trail is becoming real.");
  else if (lv.level >= 150) milestoneNote = tr("Konsistensi luar biasa. Kamu sudah di jajaran puncak credo*.", "Extraordinary consistency. You're at the summit of credo*.");
  else if (lv.level >= 50) milestoneNote = tr("Bukan cuma coba-coba lagi—ini sudah jadi kebiasaan solid.", "No longer just trying—this is a rock-solid habit.");
  else if (lv.level >= 25) milestoneNote = tr("Jejak karyamu mulai kebaca jelas dari waktu ke waktu.", "Your body of work is coming together clearly over time.");

  const bonusChips = [
    `<span class="lime-pill">+${xpRes.xpAdded} XP</span>`,
    xpRes.streakBonus > 0 ? `<span class="info-chip">+${xpRes.streakBonus} XP ${tr("Streak Bonus", "Streak Bonus")}</span>` : "",
    xpRes.freezeUsed ? `<span class="info-chip">${tr("Streak Freeze aktif", "Streak Freeze active")}</span>` : "",
  ]
    .filter(Boolean)
    .join("");

  const nudgeHtml = nudge
    ? `
      <div class="levelup-nudge-box">
        <div class="levelup-nudge-head">
          <span class="mono-tag">${tr("TINGGAL SELANGKAH LAGI", "ONE STEP AWAY")}</span>
          <span class="mono-tag" style="color:var(--text-primary);">${nudge.pct}%</span>
        </div>
        <div class="levelup-nudge-title">
          ${renderTitleBadge(nudge.title)}
        </div>
        <p class="levelup-nudge-desc">${esc(nudge.remainingText)}</p>
        <div class="levelup-nudge-bar">
          <div class="levelup-nudge-fill" style="width:${Math.max(8, nudge.pct)}%;"></div>
        </div>
        <button type="button" class="btn-ghost levelup-nudge-btn" onclick="openTitleFromLevelUp('${esc(nudge.title.id)}')">
          ${icon("award")}
          <span>${tr("Lihat Misi Title", "View Title Mission")}</span>
        </button>
      </div>
    `
    : "";

  body.innerHTML = `
    <div class="levelup-hero">
      <div class="levelup-head-row">
        <span class="mono-tag">${isMilestone ? tr("MILESTONE TERCAPAI", "MILESTONE REACHED") : "LEVEL UP"}${contextLabel ? ` · ${esc(contextLabel.toUpperCase())}` : ""}</span>
        <button type="button" class="icon-btn" onclick="closeModal('levelUpModal')" aria-label="${tr("Tutup", "Close")}">${icon("x")}</button>
      </div>

      <div class="levelup-transition" aria-label="Level ${xpRes.prevLevel} -> Level ${xpRes.nextLevel}">
        <span class="levelup-prev">Lv ${xpRes.prevLevel}</span>
        <span class="levelup-arrow">${icon("arrowRight")}</span>
        <span class="levelup-next">Lv ${xpRes.nextLevel}</span>
      </div>

      <p class="levelup-copy">${esc(milestoneNote)}</p>

      <div class="levelup-chips">${bonusChips}</div>

      <div class="levelup-progress-meta">
        <span>Level ${lv.level}</span>
        <span>${lv.xpInLevel}/${lv.xpForNextLevel} XP · ${lv.xpRemaining} ${tr("lagi ke", "to")} Lv ${lv.level + 1}</span>
      </div>
      <div class="levelup-progress-track">
        <div class="levelup-progress-fill" style="width:${Math.max(6, lv.pct)}%;"></div>
      </div>

      ${nudgeHtml}

      <div class="modal-actions" style="margin-top:16px;">
        <button type="button" class="btn-lime" style="width:100%;justify-content:center;" onclick="closeModal('levelUpModal')">${tr("Lanjut", "Continue")}</button>
      </div>
    </div>
  `;

  openModal("levelUpModal");
  hydrateIcons();
}

function formatPostActionToast(baseMsg, xpRes, userId) {
  const parts = [baseMsg];
  if (xpRes?.streakIgnited) {
    parts.push(tr(`Streak menyala (${xpRes.nextStreak} hari)`, `Streak lit (${xpRes.nextStreak}d)`));
  }
  if (xpRes?.streakBonus > 0) parts.push(`+${xpRes.streakBonus} XP ${tr("Bonus Streak", "Streak Bonus")}`);
  if (xpRes?.freezeUsed) parts.push(tr("Streak Freeze melindungi streak-mu", "Streak Freeze protected your streak"));
  if (!xpRes?.leveledUp && userId) {
    const nudge = getClosestTitleNudge(userId);
    if (nudge && nudge.remainingSteps === 1 && nudge.pct >= 50) {
      parts.push(tr(`Hampir buka "${nudge.title.name}" (${nudge.pct}%)`, `Almost unlocked "${nudge.title.name}" (${nudge.pct}%)`));
    }
  }
  return parts.join(" · ");
}

function defaultGuestUser() {
  const lv = computeLevelStateFromXp(0);
  return {
    id: null,
    name: "Tamu Beta",
    handle: "@tamu",
    raw_username: "tamu",
    avatar: "TB",
    avatar_url: "",
    bio: "Masuk atau daftar akun di menu Akun untuk menyimpan profil, karya Showcase, dan misi kolaborasi.",
    email: "",
    website: "",
    streak: 0,
    streak_lit: false,
    streak_raw: 0,
    streak_last_day: "",
    streak_freeze_pending: false,
    level: lv.level,
    xp: 0,
    xp_next: lv.levelStartXp + lv.xpForNextLevel,
    xp_in_level: lv.xpInLevel,
    xp_for_next: lv.xpForNextLevel,
    xp_remaining: lv.xpRemaining,
    xp_pct: lv.pct,
    pro_title_name: "",
    life_title_name: "",
    pro_title: null,
    life_title: null,
  };
}

function getRecordedStreakDays(userId) {
  if (!userId) return [];
  try {
    const arr = JSON.parse(localStorage.getItem(`credo_streak_days_${userId}`) || "[]");
    return Array.isArray(arr) ? arr.filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(String(k))) : [];
  } catch (_) {
    return [];
  }
}

function recordStreakActivityToday(userId, dayKey = null) {
  if (!userId) return;
  const k = dayKey || getLocalDayKey(new Date());
  if (!k) return;
  try {
    const set = new Set(getRecordedStreakDays(userId));
    set.add(k);
    const pruned = Array.from(set).sort().slice(-60);
    localStorage.setItem(`credo_streak_days_${userId}`, JSON.stringify(pruned));
  } catch (_) {}
}

function stepLocalDayKey(dayKey, deltaDays) {
  const parts = String(dayKey || "").split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return "";
  const d = new Date(parts[0], parts[1] - 1, parts[2] + deltaDays);
  return getLocalDayKey(d);
}

function computeUserStreakState(userId, storedCount = 0) {
  const todayKey = getLocalDayKey(new Date());
  const stored = Math.max(0, Number(storedCount || 0));
  if (!userId) {
    return { streak: 0, lit: false, lastActiveDay: "", freezePending: false };
  }

  const daysSet = new Set(getRecordedStreakDays(userId));
  SB_DAILY_LOGS.forEach((l) => {
    if (l.user_id === userId && l.created_at) {
      const k = getLocalDayKey(l.created_at);
      if (k) daysSet.add(k);
    }
  });
  SB_SHOWCASES.forEach((s) => {
    if (s.user_id === userId && s.created_at) {
      const k = getLocalDayKey(s.created_at);
      if (k) daysSet.add(k);
    }
  });

  const daysDesc = Array.from(daysSet)
    .filter((k) => k <= todayKey)
    .sort()
    .reverse();

  const lastActiveDay = daysDesc[0] || "";
  if (!lastActiveDay) {
    return { streak: 0, lit: false, lastActiveDay: "", freezePending: false };
  }

  // Count consecutive days backwards starting from lastActiveDay
  let consecutive = 0;
  let cursor = lastActiveDay;
  while (cursor && daysSet.has(cursor)) {
    consecutive += 1;
    cursor = stepLocalDayKey(cursor, -1);
  }

  const gap = getLocalDayGap(lastActiveDay, todayKey);
  if (gap === 0) {
    return {
      streak: Math.max(1, consecutive, stored),
      lit: true,
      lastActiveDay,
      freezePending: false,
    };
  }
  if (gap === 1) {
    return {
      streak: Math.max(1, consecutive, stored),
      lit: false,
      lastActiveDay,
      freezePending: false,
    };
  }
  if (gap === 2 && !hasUsedStreakFreezeThisWeek(userId)) {
    return {
      streak: Math.max(1, consecutive, stored),
      lit: false,
      lastActiveDay,
      freezePending: true,
    };
  }
  return {
    streak: 0,
    lit: false,
    lastActiveDay,
    freezePending: false,
  };
}

function resolveInitialLandingTab() {
  const uid = CURRENT_SESSION?.user?.id || null;
  if (!uid) return "diary";
  const row = SB_PROFILES.find((p) => p.id === uid);
  const st = computeUserStreakState(uid, row?.streak_count ?? STATE?.user?.streak_raw ?? 0);
  return st.lit ? "home" : "diary";
}

function mapProfileRow(row) {
  const xp = Math.max(0, Number(row.xp ?? 0));
  const lv = computeLevelStateFromXp(xp);
  const proName = (row.pro_title || "").trim();
  const lifeName = (row.life_title || "").trim();
  const st = computeUserStreakState(row.id, row.streak_count);
  return {
    id: row.id,
    name: row.display_name || row.username || "Pengguna credo*",
    handle: row.username?.startsWith("@") ? row.username : `@${row.username || "credo"}`,
    raw_username: (row.username || "").replace(/^@/, ""),
    avatar: initialsOf(row.display_name || row.username),
    avatar_url: row.avatar_url || "",
    bio: row.bio || "",
    email: (row.public_email || "").trim(),
    website: row.website || "",
    instagram_url: (row.instagram_url || getLocalSocialLinks(row.id).instagram_url || "").trim(),
    github_url: (row.github_url || getLocalSocialLinks(row.id).github_url || "").trim(),
    linkedin_url: (row.linkedin_url || getLocalSocialLinks(row.id).linkedin_url || "").trim(),
    streak: st.streak,
    streak_lit: st.lit,
    streak_raw: Math.max(0, Number(row.streak_count ?? 0)),
    streak_last_day: st.lastActiveDay,
    streak_freeze_pending: st.freezePending,
    level: lv.level,
    xp,
    xp_next: lv.levelStartXp + lv.xpForNextLevel,
    xp_in_level: lv.xpInLevel,
    xp_for_next: lv.xpForNextLevel,
    xp_remaining: lv.xpRemaining,
    xp_pct: lv.pct,
    pro_title_name: proName,
    life_title_name: lifeName,
    pro_title: findTitleMeta(proName),
    life_title: findTitleMeta(lifeName),
    is_banned: Boolean(row.is_banned),
    banned_reason: String(row.banned_reason || "").trim(),
    banned_at: row.banned_at || null,
    warning_count: Math.max(0, Number(row.warning_count ?? 0)),
  };
}

async function ensureProfileRow(user, overrides = {}) {
  if (!SB || !user) return null;
  const { data: existing } = await SB.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (existing) return existing;

  const meta = user.user_metadata || {};
  const email = user.email || "";
  const rawName = (
    overrides.display_name ||
    meta.display_name ||
    meta.full_name ||
    meta.name ||
    meta.user_name ||
    email.split("@")[0] ||
    "Kreator Baru"
  ).trim();
  let rawUser = (
    overrides.username ||
    meta.username ||
    meta.user_name ||
    meta.preferred_username ||
    email.split("@")[0] ||
    `credo_${user.id.slice(0, 6)}`
  )
    .toLowerCase()
    .replace(/^@/, "")
    .replace(/[^a-z0-9._]/g, "");
  if (rawUser.length < 3) rawUser = `credo_${user.id.slice(0, 6)}`;
  const rawAvatar = String(overrides.avatar_url || meta.avatar_url || meta.picture || "").trim();

  const payload = {
    id: user.id,
    username: rawUser,
    display_name: rawName,
    email: "",
    public_email: "",
    website: "",
    bio: "",
    avatar_url: rawAvatar,
    pro_title: "",
    life_title: "",
    xp: 0,
    level: 1,
    streak_count: 0,
    updated_at: new Date().toISOString(),
  };

  let { data, error } = await SB.from("profiles").upsert(payload, { onConflict: "id" }).select().single();
  if (error && (error.code === "42703" || String(error.message || "").toLowerCase().includes("public_email"))) {
    const legacyPayload = { ...payload };
    delete legacyPayload.public_email;
    ({ data, error } = await SB.from("profiles").upsert(legacyPayload, { onConflict: "id" }).select().single());
  }
  if (error && (error.code === "23505" || String(error.message || "").toLowerCase().includes("username"))) {
    payload.username = `${rawUser}_${user.id.slice(0, 4)}`;
    ({ data, error } = await SB.from("profiles").upsert(payload, { onConflict: "id" }).select().single());
  }
  if (error) throw error;
  return data;
}

async function syncSupabaseData() {
  if (!SB) return;
  SB_SCHEMA_READY = true;
  startGlobalLoading();

  try {
    const { data: sessionData } = await SB.auth.getSession();
    CURRENT_SESSION = sessionData?.session || null;

    const safeQuery = async (promise) => {
      try {
        const res = await promise;
        return res || { data: [], error: null };
      } catch (err) {
        return { data: [], error: err };
      }
    };

    const [
      profRes,
      scRes,
      logRes,
      misRes,
      certRes,
      folRes,
      likeRes,
      repRes,
      postLikesRes,
      postCommentsRes,
      commentLikesRes,
      notifRes,
      guildsRes,
      guildMembersRes,
      compsRes,
      compEntriesRes,
      userWarningsRes,
      adminReportsRes,
      adminAuditRes,
      adminPageViewsRes,
    ] = await Promise.all([
      safeQuery(SB.from("profiles").select("*").order("xp", { ascending: false }).limit(200)),
      safeQuery(SB.from("showcases").select("*").order("created_at", { ascending: false }).limit(100)),
      safeQuery(SB.from("daily_logs").select("*").order("created_at", { ascending: false }).limit(100)),
      safeQuery(SB.from("missions").select("*").order("created_at", { ascending: false }).limit(100)),
      safeQuery(SB.from("certificates").select("*").order("created_at", { ascending: false }).limit(100)),
      safeQuery(SB.from("follows").select("follower_id, following_id").limit(500)),
      safeQuery(SB.from("profile_likes").select("liker_id, target_user_id").limit(500)),
      safeQuery(SB.from("reposts").select("*").order("created_at", { ascending: false }).limit(200)),
      safeQuery(SB.from("post_likes").select("user_id, showcase_id").limit(500)),
      safeQuery(SB.from("post_comments").select("*").order("created_at", { ascending: true }).limit(500)),
      safeQuery(SB.from("comment_likes").select("comment_id, user_id").limit(1000)),
      CURRENT_SESSION?.user?.id
        ? safeQuery(
            SB.from("notifications")
              .select("*")
              .eq("user_id", CURRENT_SESSION.user.id)
              .order("created_at", { ascending: false })
              .limit(50)
          )
        : Promise.resolve({ data: [], error: null }),
      safeQuery(SB.from("guilds").select("*").order("created_at", { ascending: false }).limit(100)),
      safeQuery(SB.from("guild_members").select("guild_id, user_id").limit(500)),
      safeQuery(SB.from("competitions").select("*").order("created_at", { ascending: false }).limit(100)),
      safeQuery(SB.from("competition_entries").select("competition_id, user_id").limit(500)),
      CURRENT_SESSION?.user?.id
        ? safeQuery(
            isCurrentUserAdmin()
              ? SB.from("user_warnings").select("*").order("created_at", { ascending: false }).limit(200)
              : SB.from("user_warnings")
                  .select("*")
                  .eq("user_id", CURRENT_SESSION.user.id)
                  .order("created_at", { ascending: false })
                  .limit(30)
          )
        : Promise.resolve({ data: [], error: null }),
      isCurrentUserAdmin()
        ? safeQuery(SB.from("reports").select("*").order("created_at", { ascending: false }).limit(200))
        : Promise.resolve({ data: [], error: null }),
      isCurrentUserAdmin()
        ? safeQuery(SB.from("admin_audit_logs").select("*").order("created_at", { ascending: false }).limit(150))
        : Promise.resolve({ data: [], error: null }),
      isCurrentUserAdmin()
        ? safeQuery(
            SB.from("page_views")
              .select("id,page_tab,path,referrer,session_id,created_at")
              .order("created_at", { ascending: false })
              .limit(2500)
          )
        : Promise.resolve({ data: [], error: null }),
    ]);

    if (profRes.error && String(profRes.error.message || "").toLowerCase().includes("does not exist")) {
      SB_SCHEMA_READY = false;
    }

    SB_PROFILES = profRes.data || [];
    const profMap = new Map(SB_PROFILES.map((p) => [p.id, p]));
    const attachProfile = (rows) => (rows || []).map((row) => ({ ...row, profiles: profMap.get(row.user_id) || null }));

    SB_SHOWCASES = attachProfile(scRes.data);
    SB_DAILY_LOGS = logRes.data || [];
    SB_MISSIONS = attachProfile(misRes.data);
    SB_CERTIFICATES = certRes.data || [];
    SB_FOLLOWS = folRes.data || [];
    SB_PROFILE_LIKES = likeRes.data || [];
    SB_REPOSTS = attachProfile(repRes.data);
    SB_POST_LIKES = postLikesRes.data || [];
    SB_POST_COMMENTS = attachProfile(postCommentsRes.data);
    if (commentLikesRes?.error && /does not exist|relation|404/i.test(String(commentLikesRes.error.message || ""))) {
      SB_COMMENT_LIKES_READY = false;
      SB_COMMENT_LIKES = [];
    } else {
      SB_COMMENT_LIKES_READY = !commentLikesRes?.error;
      SB_COMMENT_LIKES = commentLikesRes?.data || [];
    }
    SB_NOTIFICATIONS = (notifRes.data || []).map((row) => ({
      ...row,
      actor: row.actor_id ? profMap.get(row.actor_id) || null : null,
    }));
    SB_GUILDS = guildsRes.data || [];
    SB_GUILD_MEMBERS = guildMembersRes.data || [];
    SB_COMPETITIONS = compsRes.data || [];
    SB_COMPETITION_ENTRIES = compEntriesRes.data || [];
    const modMissing = [userWarningsRes?.error, adminAuditRes?.error].some(
      (e) => e && /does not exist|relation|404/i.test(String(e.message || ""))
    );
    SB_ADMIN_MODERATION_READY = !modMissing;
    SB_USER_WARNINGS = userWarningsRes?.error ? [] : userWarningsRes?.data || [];
    SB_ADMIN_REPORTS = adminReportsRes?.error
      ? []
      : (adminReportsRes?.data || []).map((row) => ({
          ...row,
          status: row.status || "open",
          reporter: row.reporter_id ? profMap.get(row.reporter_id) || null : null,
        }));
    SB_ADMIN_AUDIT_LOGS = adminAuditRes?.error
      ? []
      : (adminAuditRes?.data || []).map((row) => ({
          ...row,
          target_profile: row.target_user_id ? profMap.get(row.target_user_id) || null : null,
        }));
    SB_ADMIN_PAGE_VIEWS = adminPageViewsRes?.error ? [] : adminPageViewsRes?.data || [];

    if (STATE) {
      rebuildCommunityCollections();
    }

    if (CURRENT_SESSION?.user && SB_SCHEMA_READY) {
      let myRow = SB_PROFILES.find((p) => p.id === CURRENT_SESSION.user.id);
      if (!myRow) {
        try {
          myRow = await ensureProfileRow(CURRENT_SESSION.user);
          if (myRow) SB_PROFILES.unshift(myRow);
        } catch (err) {
          console.warn("Gagal membuat profil otomatis:", err);
        }
      }
      STATE.user = myRow ? mapProfileRow(myRow) : defaultGuestUser();
      STATE.auth = { logged_in: true, provider: "Email", email: CURRENT_SESSION.user.email };
    } else {
      STATE.user = defaultGuestUser();
      STATE.auth = { logged_in: false, provider: "" };
    }
  } catch (err) {
    console.warn("Supabase sync fallback:", err);
  } finally {
    stopGlobalLoading();
  }
}

function requireAuthOrPrompt(message = null) {
  if (CURRENT_SESSION?.user) {
    if (isCurrentUserBanned()) {
      openBannedInfoModal();
      return null;
    }
    return CURRENT_SESSION.user;
  }
  toast(message || tr("Silakan masuk atau daftar akun terlebih dahulu.", "Please sign in or create an account first."));
  openAuthModal();
  return null;
}

function getLocalDayKey(dateLike = new Date()) {
  const d = new Date(dateLike);
  if (Number.isNaN(d.getTime())) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

async function addXpToProfile(userId, xpDelta, opts = {}) {
  const myRow = SB_PROFILES.find((p) => p.id === userId);
  const currentXp = Math.max(0, Number(myRow?.xp ?? STATE?.user?.xp ?? 0));
  const prevState = computeLevelStateFromXp(currentXp);

  const todayKey = getLocalDayKey(new Date());
  const beforeStreak = computeUserStreakState(userId, myRow?.streak_count ?? STATE?.user?.streak_raw ?? 0);
  const wasLitToday = beforeStreak.lit;
  let nextStreak = beforeStreak.streak;
  let freezeUsed = false;

  if (!wasLitToday) {
    if (!beforeStreak.lastActiveDay) {
      nextStreak = 1;
    } else {
      const gapDays = getLocalDayGap(beforeStreak.lastActiveDay, todayKey);
      if (gapDays === 1) {
        nextStreak = Math.max(1, beforeStreak.streak) + 1;
      } else if (gapDays === 2 && !hasUsedStreakFreezeThisWeek(userId)) {
        markStreakFreezeUsed(userId);
        freezeUsed = true;
        nextStreak = Math.max(1, beforeStreak.streak) + 1;
      } else {
        nextStreak = 1;
      }
    }
  } else {
    nextStreak = Math.max(1, beforeStreak.streak);
  }

  const baseXp = Math.max(0, Number(xpDelta || 0));
  const streakBonus = opts.allowStreakBonus && nextStreak >= 7 ? 5 : 0;
  const xpAdded = baseXp + streakBonus;
  const nextXp = currentXp + xpAdded;
  const nextState = computeLevelStateFromXp(nextXp);
  const nowIso = new Date().toISOString();

  if (SB && !opts.dryRun) {
    const { error } = await SB.from("profiles")
      .update({
        xp: nextXp,
        level: nextState.level,
        streak_count: Math.max(1, nextStreak),
        updated_at: nowIso,
      })
      .eq("id", userId);
    if (error) throw error;
  }

  recordStreakActivityToday(userId, todayKey);
  markDailyCheckinToday();

  if (myRow) {
    myRow.xp = nextXp;
    myRow.level = nextState.level;
    myRow.streak_count = Math.max(1, nextStreak);
    myRow.updated_at = nowIso;
  }
  if (STATE?.user && STATE.user.id === userId) {
    STATE.user.xp = nextXp;
    STATE.user.level = nextState.level;
    STATE.user.streak = Math.max(1, nextStreak);
    STATE.user.streak_lit = true;
    STATE.user.streak_raw = Math.max(1, nextStreak);
    STATE.user.streak_last_day = todayKey;
    STATE.user.streak_freeze_pending = false;
    STATE.user.xp_next = nextState.levelStartXp + nextState.xpForNextLevel;
    STATE.user.xp_in_level = nextState.xpInLevel;
    STATE.user.xp_for_next = nextState.xpForNextLevel;
    STATE.user.xp_remaining = nextState.xpRemaining;
    STATE.user.xp_pct = nextState.pct;
  }

  if (!wasLitToday) {
    setTimeout(() => {
      const pillWrap = document.getElementById("headerStreakPill");
      if (pillWrap) {
        pillWrap.classList.remove("streak-just-lit");
        void pillWrap.offsetWidth;
        pillWrap.classList.add("streak-just-lit");
      }
    }, 60);
  }

  return {
    prevLevel: prevState.level,
    nextLevel: nextState.level,
    prevXp: currentXp,
    nextXp,
    baseXp,
    streakBonus,
    xpAdded,
    freezeUsed,
    streakIgnited: !wasLitToday,
    nextStreak: Math.max(1, nextStreak),
    leveledUp: nextState.level > prevState.level,
    nextState,
  };
}

/* ==================== THEME ==================== */
function initTheme() {
  const saved = localStorage.getItem("credo_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeButton();
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("credo_theme", next);
  updateThemeButton();
}

function updateThemeButton() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const wrap = document.getElementById("themeIconWrap");
  if (wrap) wrap.innerHTML = current === "dark" ? ICONS.sun : ICONS.moon;
}

/* ==================== MODALS ==================== */
/* ==================== MOBILE BACK & SPA HISTORY STACK ==================== */
let _isHandlingPopstate = false;
let _navModalStack = [];
let _lastRootBackAttemptAt = 0;
let _historyInitialized = false;

function getNavSnapshot() {
  return {
    credoNav: true,
    rootGuard: false,
    tab: UI.tab || "home",
    viewingUserId: UI.viewingUserId || null,
    viewingPostId: UI.viewingPostId || null,
    profileSubTab: UI.profileSubTab || "showcase",
    showcaseTrack: UI.showcaseTrack || "pro",
    guideSection: UI.guideSection || "titles",
    activeShowcaseCategory: UI.activeShowcaseCategory || null,
    modal: null,
  };
}

function sameNavSnapshot(a, b) {
  if (!a || !b) return false;
  return (
    a.tab === b.tab &&
    (a.viewingUserId || null) === (b.viewingUserId || null) &&
    (a.viewingPostId || null) === (b.viewingPostId || null) &&
    (a.profileSubTab || "showcase") === (b.profileSubTab || "showcase") &&
    (a.showcaseTrack || "pro") === (b.showcaseTrack || "pro") &&
    (a.guideSection || "titles") === (b.guideSection || "titles") &&
    (a.activeShowcaseCategory || null) === (b.activeShowcaseCategory || null) &&
    (a.modal || null) === (b.modal || null)
  );
}

function initAppHistory() {
  if (_historyInitialized) return;
  _historyInitialized = true;
  try {
    const snap = getNavSnapshot();
    const url = window.location.pathname + window.location.search + window.location.hash;
    window.history.replaceState({ ...snap, rootGuard: true }, "", url);
    window.history.pushState({ ...snap, rootGuard: false }, "", url);
  } catch (_) {}
}

function pushAppHistory(extra = {}, targetUrl = null) {
  if (_isHandlingPopstate) return;
  try {
    const nextSnap = { ...getNavSnapshot(), ...extra, credoNav: true, rootGuard: false };
    const cur = window.history.state;
    const url = targetUrl || (window.location.pathname + window.location.search);
    if (cur && cur.credoNav && !cur.rootGuard && sameNavSnapshot(cur, nextSnap) && !targetUrl) {
      return;
    }
    window.history.pushState(nextSnap, "", url);
  } catch (_) {}
}

function getTopDismissibleModalId() {
  for (let i = _navModalStack.length - 1; i >= 0; i--) {
    const id = _navModalStack[i];
    if (id === "authModal" && isAuthLocked()) continue;
    const el = document.getElementById(id);
    if (el && el.classList.contains("open")) return id;
  }
  const openEls = Array.from(document.querySelectorAll(".modal-backdrop.open"));
  for (let i = openEls.length - 1; i >= 0; i--) {
    const id = openEls[i].id;
    if (id && !(id === "authModal" && isAuthLocked())) return id;
  }
  return null;
}

window.addEventListener("popstate", (e) => {
  hideMentionPopover();
  const topModal = getTopDismissibleModalId();
  if (topModal) {
    _isHandlingPopstate = true;
    closeModal(topModal, true);
    _isHandlingPopstate = false;
    return;
  }

  const st = e.state;
  if (st && st.credoNav && !st.rootGuard) {
    _isHandlingPopstate = true;
    UI.tab = st.tab || "home";
    UI.viewingUserId = st.viewingUserId || null;
    UI.viewingPostId = st.viewingPostId || null;
    UI.profileSubTab = st.profileSubTab || "showcase";
    UI.showcaseTrack = st.showcaseTrack || "pro";
    UI.guideSection = st.guideSection || "titles";
    UI.activeShowcaseCategory = st.activeShowcaseCategory || null;
    renderApp();
    window.scrollTo({ top: 0, behavior: "instant" });
    _isHandlingPopstate = false;
    return;
  }

  // Reached root guard (mobile Back at first screen) — return to Home or double-back guard
  if (UI.tab !== "home" || UI.viewingUserId || UI.viewingPostId) {
    _isHandlingPopstate = true;
    UI.tab = "home";
    UI.viewingUserId = null;
    UI.viewingPostId = null;
    UI.activeShowcaseCategory = null;
    renderApp();
    window.scrollTo({ top: 0, behavior: "instant" });
    _isHandlingPopstate = false;
    pushAppHistory({}, window.location.pathname);
    return;
  }

  const now = Date.now();
  if (now - _lastRootBackAttemptAt > 2500) {
    _lastRootBackAttemptAt = now;
    try {
      window.history.pushState(getNavSnapshot(), "", window.location.pathname + window.location.search);
    } catch (_) {}
    toast(tr("Tekan kembali sekali lagi untuk keluar.", "Press back again to exit."));
  }
});

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const wasOpen = el.classList.contains("open");
  applyStaticTranslations();
  el.classList.add("open");
  if (!wasOpen && id !== "authModal") {
    _navModalStack = _navModalStack.filter((x) => x !== id);
    _navModalStack.push(id);
    pushAppHistory({ modal: id });
  }
  if (id === "searchModal") {
    document.getElementById("mobileNavSearch")?.classList.add("active");
    renderSearchResults();
    setTimeout(() => document.getElementById("globalSearchInput")?.focus(), 40);
  } else if (id === "streakModal") {
    renderStreakModal();
  }
}

/* ==================== MEDIA SOURCE PICKER POPUP (CAMERA / GALLERY) ==================== */
let MEDIA_PICKER_CFG = null;

function openImagePicker(cameraInputId, galleryInputId, allowPdf = false) {
  openMediaPicker({
    kind: "image",
    cameraInputId,
    galleryInputId,
    allowPdf: Boolean(allowPdf),
  });
}

function openVideoPicker(cameraInputId, galleryInputId) {
  openMediaPicker({
    kind: "video",
    cameraInputId,
    galleryInputId,
    allowPdf: false,
  });
}

function openMediaPicker(cfg) {
  MEDIA_PICKER_CFG = cfg || null;
  const titleEl = document.getElementById("mediaPickerTitle");
  const bodyEl = document.getElementById("mediaPickerBody");
  if (!bodyEl) return;

  const isVideo = cfg?.kind === "video";
  const allowPdf = Boolean(cfg?.allowPdf);

  if (titleEl) {
    titleEl.textContent = isVideo
      ? tr("Pilih Sumber Video", "Choose Video Source")
      : allowPdf
      ? tr("Pilih Sumber Sertifikat", "Choose Certificate Source")
      : tr("Pilih Sumber Foto", "Choose Photo Source");
  }

  const camLabel = isVideo ? tr("Rekam Video", "Record Video") : tr("Kamera", "Camera");
  const galLabel = allowPdf ? tr("Galeri / PDF", "Gallery / PDF") : tr("Galeri", "Gallery");
  const galIcon = isVideo ? "video" : "image";

  bodyEl.innerHTML = `
    <div class="media-picker-grid">
      <button type="button" id="mediaPickerCameraBtn" class="media-picker-option" onclick="triggerMediaPickerChoice('camera')">
        <span class="media-picker-circle">${icon("camera")}</span>
        <span>${esc(camLabel)}</span>
      </button>
      <button type="button" id="mediaPickerGalleryBtn" class="media-picker-option" onclick="triggerMediaPickerChoice('gallery')">
        <span class="media-picker-circle">${icon(galIcon)}</span>
        <span>${esc(galLabel)}</span>
      </button>
    </div>
  `;
  hydrateIcons();
  openModal("mediaPickerModal");
}

function triggerMediaPickerChoice(source) {
  const cfg = MEDIA_PICKER_CFG;
  closeModal("mediaPickerModal");
  if (!cfg) return;
  const targetId = source === "camera" ? cfg.cameraInputId : cfg.galleryInputId;
  const inp = targetId ? document.getElementById(targetId) : null;
  if (inp) {
    try {
      inp.value = "";
    } catch (_) {}
    inp.click();
  }
}

function isAuthLocked() {
  if (CURRENT_SESSION?.user) return false;
  // Izinkan pratinjau 1 postingan yang dibagikan lewat tautan (?post=...)
  if (UI.tab === "post" && UI.viewingPostId) return false;
  return true;
}

function enforceAuthGate() {
  const modal = document.getElementById("authModal");
  if (!modal) return;
  if (UI.passwordRecoveryActive) {
    UI.authMode = "recovery";
    document.body.classList.add("auth-locked");
    modal.classList.add("auth-gate-forced");
    renderAuthModal();
    modal.classList.add("open");
    return;
  }
  if (isAuthLocked()) {
    document.body.classList.add("auth-locked");
    modal.classList.add("auth-gate-forced");
    if (!modal.classList.contains("open")) {
      UI.showAuthPassword = false;
      renderAuthModal();
      modal.classList.add("open");
    }
  } else {
    document.body.classList.remove("auth-locked");
    modal.classList.remove("auth-gate-forced");
    modal.classList.remove("open");
  }
}

function closeModal(id, fromPopstate = false) {
  if (id === "authModal" && isAuthLocked()) return;
  if (id === "confirmActionModal") {
    _pendingConfirmCallback = null;
  }
  if (id === "createModal" && typeof UI.videoCompressAbort === "function") {
    UI.videoCompressAbort();
  }
  const el = document.getElementById(id);
  const wasOpen = Boolean(el && el.classList.contains("open"));
  if (id === "createModal" && wasOpen && !_skipUploadDraftSave) {
    const storyVal = (document.getElementById("upStory")?.value || "").trim();
    const titleVal = (document.getElementById("upTitle")?.value || "").trim();
    if (storyVal.length >= 15 || titleVal.length >= 5) {
      saveUploadModalDraft();
      toast(tr("Draf karyamu tersimpan otomatis. Buka lagi lewat + Upload karya.", "Your draft was auto-saved. Reopen anytime via + Upload work."));
    }
  }
  _skipUploadDraftSave = false;
  el?.classList.remove("open");
  _navModalStack = _navModalStack.filter((x) => x !== id);
  if (wasOpen && !fromPopstate && id !== "authModal") {
    try {
      const cur = window.history.state;
      if (cur && cur.credoNav && cur.modal === id) {
        const nextTop = _navModalStack[_navModalStack.length - 1] || null;
        window.history.replaceState({ ...getNavSnapshot(), modal: nextTop }, "", window.location.pathname + window.location.search);
      }
    } catch (_) {}
  }
  if (id === "searchModal") {
    document.getElementById("mobileNavSearch")?.classList.remove("active");
  }
  if (id === "portfolioModal") {
    const pb = document.getElementById("portfolioModalBody");
    if (pb) pb.innerHTML = "";
  }
}

function backdropClose(event, id) {
  if (id === "authModal" && isAuthLocked()) return;
  if (event.target.id === id) closeModal(id);
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    const activeEl = document.activeElement;
    if (activeEl && ["quickStoryText", "upStory", "esStory"].includes(activeEl.id)) {
      const form = activeEl.closest("form");
      if (form) {
        e.preventDefault();
        if (typeof form.requestSubmit === "function") form.requestSubmit();
        else form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
      }
      return;
    }
  }
  if (e.key === "Escape") {
    const mp = document.getElementById("mediaPickerModal");
    if (mp?.classList.contains("open")) {
      closeModal("mediaPickerModal");
      return;
    }
    const ca = document.getElementById("confirmActionModal");
    if (ca?.classList.contains("open")) {
      closeModal("confirmActionModal");
      return;
    }
    closeProfileMenu();
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => {
      if (m.id === "authModal" && isAuthLocked()) return;
      closeModal(m.id);
    });
  } else if (e.key === "/" && !isAuthLocked() && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
    e.preventDefault();
    openModal("searchModal");
  } else if (
    (e.key === "n" || e.key === "N") &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !isAuthLocked() &&
    !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName) &&
    !document.querySelector(".modal-backdrop.open")
  ) {
    e.preventDefault();
    openCreateModal();
  }
});

/* ==================== HEADER & NAVIGATION ==================== */
function renderChrome() {
  if (!STATE) return;
  applyStaticTranslations();
  const u = STATE.user;
  const pillWrap = document.getElementById("headerStreakPill");
  const pill = document.getElementById("headerStreakText");
  const isLit = Boolean(u.streak_lit);
  if (pill) pill.textContent = String(u.streak || 0);
  if (pillWrap) {
    pillWrap.classList.toggle("streak-lit", isLit);
    pillWrap.classList.toggle("streak-off", !isLit);
    pillWrap.setAttribute(
      "title",
      isLit
        ? tr(`Streak menyala hari ini (${u.streak} hari)`, `Streak lit today (${u.streak} days)`)
        : tr(
            "Streak sedang padam — tambah Daily Log atau Upload Karya hari ini untuk menyalakannya",
            "Streak is off today — add a Daily Log or Upload Work to light it up"
          )
    );
  }

  const authLabel = document.getElementById("headerAuthLabel");
  if (authLabel) authLabel.textContent = CURRENT_SESSION?.user ? u.name.split(" ")[0] : tr("Akun", "Account");

  const activeNavTab = UI.tab === "titles" ? "guide" : UI.tab;
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === activeNavTab);
  });

  const isAdmin = isCurrentUserAdmin();
  const openReportCount = isAdmin
    ? SB_ADMIN_REPORTS.filter((r) => (r.status || "open") === "open").length
    : 0;
  const adminNavBtn = document.getElementById("desktopNavAdmin");
  const adminNavBadge = document.getElementById("adminNavBadge");
  const adminHeaderBtn = document.getElementById("headerAdminBtn");
  const adminHeaderBadge = document.getElementById("adminHeaderBadge");
  if (adminNavBtn) adminNavBtn.style.display = isAdmin ? "" : "none";
  if (adminHeaderBtn) adminHeaderBtn.style.display = isAdmin ? "" : "none";
  if (adminNavBadge) {
    adminNavBadge.style.display = isAdmin && openReportCount > 0 ? "inline-flex" : "none";
    adminNavBadge.textContent = openReportCount > 99 ? "99+" : String(openReportCount);
  }
  if (adminHeaderBadge) {
    adminHeaderBadge.style.display = isAdmin && openReportCount > 0 ? "inline-flex" : "none";
    adminHeaderBadge.textContent = openReportCount > 99 ? "99+" : String(openReportCount);
  }

  const mini = document.getElementById("sidebarMiniCard");
  if (mini) {
    const lv = computeLevelStateFromXp(u.xp);
    mini.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;cursor:pointer;" onclick="openOwnProfile()">
        ${renderAvatar(u.avatar, u.streak, "avatar-sm", u.avatar_url)}
        <div style="min-width:0;">
          <div style="font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px;">
            <span style="overflow:hidden;text-overflow:ellipsis;">${esc(u.name)}</span>
            ${isAdmin ? `<span class="admin-role-pill">ADMIN</span>` : ""}
          </div>
          <div style="font-size:12px;color:var(--text-muted);">${esc(u.handle)}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-secondary);margin-bottom:5px;" title="${tr(`Total ${lv.totalXp} XP · ${lv.xpRemaining} XP lagi ke Level ${lv.level + 1}`, `Total ${lv.totalXp} XP · ${lv.xpRemaining} XP to Level ${lv.level + 1}`)}">
        <span>Level ${lv.level}</span>
        <span>${lv.xpInLevel}/${lv.xpForNextLevel} XP</span>
      </div>
      <div style="height:5px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;">
        <div style="height:100%;width:${lv.pct}%;background:#A74B31;border-radius:999px;transition:width 0.35s ease;"></div>
      </div>
    `;
  }
  updateNotificationBadge();
}

/* ==================== NOTIFIKASI (BELL + MODAL + FALLBACK) ==================== */
function saveLocalReadNotifs() {
  try {
    localStorage.setItem("credo_read_notifs", JSON.stringify(Array.from(UI.localReadNotifIds).slice(-200)));
  } catch (_) {}
}

async function pushNotification({ targetUserId, type, title, body = "", refId = "" }) {
  if (!SB || !targetUserId) return;
  const actorId = CURRENT_SESSION?.user?.id || null;
  if (actorId && targetUserId === actorId && !["title_unlock", "system"].includes(type)) return;
  try {
    await SB.from("notifications").insert({
      user_id: targetUserId,
      actor_id: actorId,
      type: String(type || "info").slice(0, 32),
      title: String(title || "Notifikasi baru").slice(0, 140),
      body: String(body || "").slice(0, 260),
      ref_id: String(refId || "").slice(0, 120),
      is_read: false,
    });
  } catch (_) {
    // Graceful no-op jika tabel notifications belum dimigrasi di Supabase
  }
}

function localizeNotificationItem(n) {
  if (!n) return n;
  let title = stripEmojis(n.title || tr("Aktivitas baru", "New activity"));
  let body = stripEmojis(n.body || "");
  if (!isEn()) {
    return { ...n, title, body };
  }

  // Translate all Indonesian DB-stored notification titles to clean English
  const titleRules = [
    [/^(.+?)\s+menyukai karyamu\s+"(.+)"$/i, '$1 liked your work "$2"'],
    [/^(.+?)\s+menyukai postinganmu$/i, "$1 liked your post"],
    [/^(.+?)\s+menyukai profilmu$/i, "$1 liked your profile"],
    [/^(.+?)\s+menyukai komentarmu$/i, "$1 liked your comment"],
    [/^(.+?)\s+membalas komentarmu di\s+"(.+)"$/i, '$1 replied to your comment on "$2"'],
    [/^(.+?)\s+membalas komentarmu$/i, "$1 replied to your comment"],
    [/^(.+?)\s+menyebutmu di komentar pada\s+"(.+)"$/i, '$1 mentioned you in a comment on "$2"'],
    [/^(.+?)\s+menyebutmu di komentar$/i, "$1 mentioned you in a comment"],
    [/^(.+?)\s+menyebutmu di Beranda$/i, "$1 mentioned you on Home"],
    [/^(.+?)\s+menyebutmu di\s+"(.+)"$/i, '$1 mentioned you in "$2"'],
    [/^(.+?)\s+mulai mengikutimu$/i, "$1 started following you"],
    [/^(.+?)\s+mengomentari\s+"(.+)"$/i, '$1 commented on "$2"'],
    [/^(.+?)\s+mengomentari postinganmu$/i, "$1 commented on your post"],
    [/^(.+?)\s+me-?repost karyamu\s+"(.+)"$/i, '$1 reposted your work "$2"'],
    [/^(.+?)\s+me-?repost postinganmu$/i, "$1 reposted your post"],
    [/^(.+?)\s+menandaimu sebagai Co-Author$/i, "$1 tagged you as Co-Author"],
    [/^(.+?)\s+memberi Respect$/i, "$1 gave you Respect"],
    [/^(.+?)\s+memberi Terinspirasi$/i, "$1 was Inspired by your post"],
    [/^(.+?)\s+ingin membantu misimu\s+"(.+)"$/i, '$1 wants to help with your mission "$2"'],
    [/^Title Baru Terbuka:\s*(.+)$/i, "New Title Unlocked: $1"],
    [/^Hampir terbuka:\s*(.+)$/i, "Almost unlocked: $1"],
    [/^Aktivitas baru$/i, "New activity"],
    [/^Notifikasi baru$/i, "New notification"],
  ];
  for (const [re, rep] of titleRules) {
    if (re.test(title)) {
      title = title.replace(re, rep);
      break;
    }
  }

  // Translate all Indonesian DB-stored notification bodies to clean English
  const bodyRules = [
    [/^Klik untuk (?:membuka detail|melihat) karya di Showcase\.?$/i, "Click to open work details in Showcase."],
    [/^Karyamu (?:makin banyak dilihat|dibagikan ulang) (?:di|ke) Beranda credo\*\.?$/i, "Your work was shared on credo* Home."],
    [/^Kunjungi profilnya untuk melihat karya(?: terbaru| dan berkolaborasi)?\.?$/i, "Visit their profile to view works and collaborate."],
    [/^Profil dan Showcase-mu makin menarik perhatian komunitas!?$/i, "Your profile and Showcase are getting noticed by the community."],
    [/^Progres "(.+)" diapresiasi\.?$/i, 'Your progress "$1" was appreciated.'],
    [/^Klik untuk melihat profil (.+?) dan mulai kolaborasi!?$/i, "Click to view $1's profile and start collaborating."],
    [/^Klik untuk membuka komentar dan membalas\.?$/i, "Click to open the comment and reply."],
    [/^Klik untuk membuka postingan\.?$/i, "Click to open the post."],
    [/^Karya "(.+)" (?:sekarang|kini otomatis) (?:tampil|muncul) di Showcase profilmu\.?$/i, 'Work "$1" now appears on your Showcase profile.'],
    [/^Selamat! Kamu membuka (\d+) Title baru sekaligus\. Klik untuk memasang gelarmu\.?$/i, "You unlocked $1 new Titles at once. Click to equip your badge."],
    [/^Selamat! Kamu berhasil menyelesaikan misi gelar (.+?)\. Klik untuk memasangnya di profil\.?$/i, "You completed the mission for $1. Click to equip it on your profile."],
    [/^Laporan harianmu di (.+?) berhasil membuka gelar (.+?)!?$/i, (_, c, t) => `Your daily log in ${tCat(c)} unlocked the ${t} Title.`],
    [/^Tinggal 1 misi lagi untuk membuka gelar ini! Klik untuk lihat detail misi\.?$/i, "1 mission left to unlock this Title. Click to view mission details."],
    [/^Selesaikan (\d+) misi lagi untuk membuka gelar ini\.?$/i, "Complete $1 more missions to unlock this Title."],
    [/^Seseorang menyukai profilmu di credo\*\.?$/i, "Someone liked your credo* profile."],
  ];
  for (const [re, rep] of bodyRules) {
    if (re.test(body)) {
      body = typeof rep === "function" ? body.replace(re, rep) : body.replace(re, rep);
      break;
    }
  }

  return { ...n, title, body };
}

function getEffectiveNotifications() {
  const uid = CURRENT_SESSION?.user?.id || null;
  const items = [];

  if (uid && SB_NOTIFICATIONS.length) {
    SB_NOTIFICATIONS.forEach((n) => {
      items.push({
        id: String(n.id),
        source: "db",
        type: n.type || "info",
        title: n.title || tr("Aktivitas baru", "New activity"),
        body: n.body || "",
        ref_id: n.ref_id || "",
        actor_id: n.actor_id || "",
        created_at: n.created_at || "",
        is_read: Boolean(n.is_read) || UI.localReadNotifIds.has(String(n.id)),
      });
    });
  } else if (uid) {
    // Fallback cerdas dari interaksi yang sudah ada jika tabel notifications belum memiliki baris
    const profMap = new Map(SB_PROFILES.map((p) => [p.id, p]));
    const myShowcases = SB_SHOWCASES.filter((s) => s.user_id === uid);
    const myShowcaseMap = new Map(myShowcases.map((s) => [s.id, s]));

    SB_POST_COMMENTS.filter((c) => c.user_id !== uid && myShowcaseMap.has(c.showcase_id))
      .slice(-8)
      .reverse()
      .forEach((c) => {
        const sc = myShowcaseMap.get(c.showcase_id);
        const actorName = c.profiles?.display_name || tr("Seseorang", "Someone");
        const nid = `fb_cmt_${c.id}`;
        items.push({
          id: nid,
          source: "fallback",
          type: "comment",
          title: tr(`${actorName} mengomentari "${sc?.title || "karyamu"}"`, `${actorName} commented on "${sc?.title || "your work"}"`),
          body: String(c.content || "").slice(0, 100),
          ref_id: c.showcase_id,
          actor_id: c.user_id,
          created_at: c.created_at,
          is_read: UI.localReadNotifIds.has(nid),
        });
      });

    SB_POST_LIKES.filter((l) => l.user_id !== uid && myShowcaseMap.has(l.showcase_id))
      .slice(-6)
      .reverse()
      .forEach((l) => {
        const sc = myShowcaseMap.get(l.showcase_id);
        const actorName = profMap.get(l.user_id)?.display_name || tr("Seseorang", "Someone");
        const nid = `fb_like_${l.user_id}_${l.showcase_id}`;
        items.push({
          id: nid,
          source: "fallback",
          type: "like",
          title: tr(`${actorName} menyukai karyamu "${sc?.title || "Showcase"}"`, `${actorName} liked your work "${sc?.title || "Showcase"}"`),
          body: tr("Klik untuk membuka detail karya di Showcase.", "Click to open work details in Showcase."),
          ref_id: l.showcase_id,
          actor_id: l.user_id,
          created_at: sc?.created_at || "",
          is_read: UI.localReadNotifIds.has(nid),
        });
      });

    SB_REPOSTS.filter((r) => r.user_id !== uid && myShowcaseMap.has(r.showcase_id))
      .slice(-6)
      .reverse()
      .forEach((r) => {
        const sc = myShowcaseMap.get(r.showcase_id);
        const actorName = r.profiles?.display_name || profMap.get(r.user_id)?.display_name || tr("Seseorang", "Someone");
        const nid = `fb_rep_${r.id}`;
        items.push({
          id: nid,
          source: "fallback",
          type: "repost",
          title: tr(`${actorName} merepost karyamu "${sc?.title || "Showcase"}"`, `${actorName} reposted your work "${sc?.title || "Showcase"}"`),
          body: tr("Karyamu makin banyak dilihat di Beranda credo*.", "Your work is getting more visibility on credo* Home."),
          ref_id: r.showcase_id,
          actor_id: r.user_id,
          created_at: r.created_at,
          is_read: UI.localReadNotifIds.has(nid),
        });
      });

    SB_FOLLOWS.filter((f) => f.following_id === uid && f.follower_id !== uid)
      .slice(-6)
      .reverse()
      .forEach((f) => {
        const actorName = profMap.get(f.follower_id)?.display_name || tr("Kreator baru", "New creator");
        const nid = `fb_fol_${f.follower_id}`;
        items.push({
          id: nid,
          source: "fallback",
          type: "follow",
          title: tr(`${actorName} mulai mengikutimu`, `${actorName} started following you`),
          body: tr("Kunjungi profilnya untuk melihat karya dan berkolaborasi.", "Visit their profile to view works and collaborate."),
          ref_id: f.follower_id,
          actor_id: f.follower_id,
          created_at: "",
          is_read: UI.localReadNotifIds.has(nid),
        });
      });

    const myHandleLower = String(STATE?.user?.raw_username || "").toLowerCase();
    if (myHandleLower) {
      SB_SHOWCASES.filter(
        (s) => s.user_id !== uid && Array.isArray(s.co_authors) && s.co_authors.some((ca) => String(ca).toLowerCase() === myHandleLower)
      )
        .slice(0, 5)
        .forEach((s) => {
          const actorName = s.profiles?.display_name || tr("Rekan tim", "Teammate");
          const nid = `fb_co_${s.id}`;
          items.push({
            id: nid,
            source: "fallback",
            type: "coauthor",
            title: tr(`${actorName} menandaimu sebagai Co-Author`, `${actorName} tagged you as Co-Author`),
            body: tr(`Karya "${s.title}" kini otomatis tampil di Showcase profilmu.`, `Work "${s.title}" now appears on your Showcase profile.`),
            ref_id: s.id,
            actor_id: s.user_id,
            created_at: s.created_at,
            is_read: UI.localReadNotifIds.has(nid),
          });
        });
    }
  }

  // Tambahkan pengingat pintar untuk Title terdekat yang hampir terbuka
  const topAlmost = getTopAlmostUnlockedTitles(uid, 1)[0];
  if (topAlmost) {
    const nid = `sys_almost_${topAlmost.title.id}_${topAlmost.ev.remaining}`;
    items.push({
      id: nid,
      source: "system",
      type: "title_almost",
      title: tr(
        `Hampir terbuka: ${topAlmost.title.name} [${topAlmost.title.rarity.toUpperCase()}]`,
        `Almost unlocked: ${topAlmost.title.name} [${topAlmost.title.rarity.toUpperCase()}]`
      ),
      body:
        topAlmost.ev.remaining === 1
          ? tr("Tinggal 1 misi lagi untuk membuka gelar ini! Klik untuk lihat detail misi.", "1 mission left to unlock this Title! Click to view mission details.")
          : tr(`Selesaikan ${topAlmost.ev.remaining} misi lagi untuk membuka gelar ini.`, `Complete ${topAlmost.ev.remaining} more missions to unlock this Title.`),
      ref_id: topAlmost.title.id,
      actor_id: "",
      created_at: "",
      is_read: UI.localReadNotifIds.has(nid),
    });
  }

  if (!uid) {
    const nid = "sys_welcome_v10";
    items.unshift({
      id: nid,
      source: "system",
      type: "system",
      title: tr("Koleksi Title & Sub-Kategori hadir di credo*!", "Titles & Sub-Categories are live on credo*!"),
      body: tr(
        "Masuk atau daftar akun untuk melacak progres Title, menerima notifikasi kolaborasi, dan menyimpan portofoliomu.",
        "Sign in or sign up to track Title progress, receive collaboration notifications, and save your portfolio."
      ),
      ref_id: "titles",
      actor_id: "",
      created_at: "",
      is_read: UI.localReadNotifIds.has(nid),
    });
  }

  return items;
}

function updateNotificationBadge() {
  const badge = document.getElementById("notifBadge");
  if (!badge) return;
  const list = getEffectiveNotifications();
  const unreadCount = list.filter((n) => !n.is_read).length;
  if (unreadCount > 0) {
    badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
    badge.style.display = "inline-flex";
  } else {
    badge.style.display = "none";
  }
}

function openNotificationsModal() {
  renderNotificationsModal();
  openModal("notificationsModal");
  hydrateIcons();
}

/* ==================== APP PUSH / STREAK REMINDER NOTIFICATIONS (SW) ==================== */
let CREDO_SW_REG = null;

function isAppNotifSupported() {
  return typeof window !== "undefined" && "Notification" in window && "serviceWorker" in navigator;
}

function getAppNotifState() {
  const supported = isAppNotifSupported();
  const permission = supported ? Notification.permission : "unsupported";
  let enabled = false;
  let hour = 19;
  try {
    enabled = localStorage.getItem("credo_streak_notif_enabled") === "1";
    const savedHour = Number(localStorage.getItem("credo_streak_notif_hour"));
    if ([18, 19, 20, 21].includes(savedHour)) hour = savedHour;
  } catch (_) {}
  return { supported, permission, enabled: enabled && permission === "granted", hour };
}

function registerCredoServiceWorker() {
  if (!("serviceWorker" in navigator)) return Promise.resolve(null);
  return navigator.serviceWorker
    .register("./sw.js", { scope: "./" })
    .then((reg) => {
      CREDO_SW_REG = reg;
      return reg;
    })
    .catch(() => null);
}

async function showLocalAppNotification(title, body, targetUrl = "./?tab=diary") {
  if (!("Notification" in window) || Notification.permission !== "granted") return false;
  const opts = {
    body,
    icon: "./static/media/icon-192.png",
    badge: "./static/media/icon-192.png",
    tag: "credo-streak-reminder",
    renotify: true,
    data: { url: targetUrl },
  };
  try {
    if ("serviceWorker" in navigator) {
      const reg = CREDO_SW_REG || (await registerCredoServiceWorker()) || (await navigator.serviceWorker.ready);
      if (reg && reg.showNotification) {
        await reg.showNotification(title, opts);
        return true;
      }
    }
  } catch (_) {}
  try {
    const n = new Notification(title, opts);
    n.onclick = () => {
      window.focus();
      if (typeof switchTab === "function") switchTab("diary");
      n.close();
    };
    return true;
  } catch (_) {
    return false;
  }
}

async function toggleStreakAppNotif() {
  if (!isAppNotifSupported()) {
    toast(
      tr(
        "Browser ini belum mendukung notifikasi aplikasi. Di iPhone, tambahkan credo* ke Home Screen dulu.",
        "This browser doesn't support app notifications yet. On iPhone, add credo* to your Home Screen first."
      )
    );
    return;
  }
  const st = getAppNotifState();
  if (st.enabled) {
    try {
      localStorage.setItem("credo_streak_notif_enabled", "0");
    } catch (_) {}
    toast(tr("Pengingat streak dimatikan.", "Streak reminder turned off."));
    if (document.getElementById("notificationsModal")?.classList.contains("open")) renderNotificationsModal();
    if (document.getElementById("streakModal")?.classList.contains("open")) renderStreakModal();
    return;
  }

  let perm = Notification.permission;
  if (perm === "default") {
    try {
      perm = await Notification.requestPermission();
    } catch (_) {
      perm = "denied";
    }
  }
  if (perm !== "granted") {
    toast(
      tr(
        "Izin notifikasi ditolak browser. Aktifkan izin notifikasi untuk credo.web.id di pengaturan browser.",
        "Notification permission was blocked. Enable notifications for credo.web.id in your browser settings."
      )
    );
    if (document.getElementById("notificationsModal")?.classList.contains("open")) renderNotificationsModal();
    if (document.getElementById("streakModal")?.classList.contains("open")) renderStreakModal();
    return;
  }

  try {
    localStorage.setItem("credo_streak_notif_enabled", "1");
  } catch (_) {}
  await registerCredoServiceWorker();
  await showLocalAppNotification(
    tr("Pengingat streak credo* aktif", "credo* streak reminder is on"),
    tr(
      `Mulai jam ${String(st.hour).padStart(2, "0")}:00 kalau streak belum nyala, credo* bakal ngingetin kamu.`,
      `Starting at ${String(st.hour).padStart(2, "0")}:00 if your streak isn't lit yet, credo* will remind you.`
    )
  );
  toast(tr("Pengingat aplikasi aktif!", "App reminder enabled!"));
  if (document.getElementById("notificationsModal")?.classList.contains("open")) renderNotificationsModal();
  if (document.getElementById("streakModal")?.classList.contains("open")) renderStreakModal();
}

function setStreakNotifHour(val) {
  const h = Number(val);
  if (![18, 19, 20, 21].includes(h)) return;
  try {
    localStorage.setItem("credo_streak_notif_hour", String(h));
  } catch (_) {}
  toast(tr(`Jam pengingat diubah ke ${String(h).padStart(2, "0")}:00.`, `Reminder time updated to ${String(h).padStart(2, "0")}:00.`));
}

function checkAndSendStreakReminder() {
  if (!CURRENT_SESSION?.user?.id || !STATE?.user) return;
  const st = getAppNotifState();
  if (!st.enabled) return;
  if (STATE.user.streak_lit) return;
  const now = new Date();
  if (now.getHours() < st.hour) return;
  const todayKey = getLocalDayKey(now);
  let lastDay = "";
  try {
    lastDay = localStorage.getItem("credo_streak_notif_last_day") || "";
  } catch (_) {}
  if (lastDay === todayKey) return;
  try {
    localStorage.setItem("credo_streak_notif_last_day", todayKey);
  } catch (_) {}
  const count = Math.max(0, Number(STATE.user.streak || 0));
  const title =
    count > 0
      ? tr(`Streak ${count} harimu belum nyala`, `Your ${count}-day streak isn't lit yet`)
      : tr("Yuk catat progres hari ini di credo*", "Log today's progress on credo*");
  const body = tr(
    "Cukup tulis 1 kalimat di Diary malam ini biar perjalananmu tetap jalan.",
    "Write just 1 line in your Diary tonight to keep your journey going."
  );
  showLocalAppNotification(title, body, "./?tab=diary");
}

function renderStreakNotifBanner() {
  const st = getAppNotifState();
  const isIosBrowser = /iPad|iPhone|iPod/.test(navigator.userAgent || "") && !window.matchMedia?.("(display-mode: standalone)").matches;
  const statusText = !st.supported
    ? tr("Tambahkan credo* ke Home Screen untuk mengaktifkan notifikasi aplikasi.", "Add credo* to your Home Screen to enable app notifications.")
    : st.permission === "denied"
      ? tr("Izin notifikasi diblokir di pengaturan browser.", "Notifications are blocked in your browser settings.")
      : st.enabled
        ? tr(`Aktif · diingatkan mulai ${String(st.hour).padStart(2, "0")}:00 jika streak belum nyala.`, `On · reminds you from ${String(st.hour).padStart(2, "0")}:00 if streak is off.`)
        : tr("Notifikasi langsung di perangkat (tanpa email).", "Direct device notification (no email needed).");
  const hourOpts = [18, 19, 20, 21]
    .map((h) => `<option value="${h}" ${st.hour === h ? "selected" : ""}>${String(h).padStart(2, "0")}:00</option>`)
    .join("");
  return `
    <div class="notif-reminder-card">
      <div class="notif-reminder-top">
        <div style="display:flex;align-items:flex-start;gap:9px;min-width:0;flex:1;">
          <span style="margin-top:2px;color:var(--accent-text);flex-shrink:0;">${icon("bell")}</span>
          <div style="min-width:0;">
            <div style="font-weight:700;font-size:13px;">${tr("Pengingat Streak (Notif Aplikasi)", "Streak Reminder (App Notification)")}</div>
            <div class="muted-sub" style="margin-top:2px;font-size:12px;">${statusText}${isIosBrowser && st.supported ? ` ${tr("(Di iPhone, wajib Add to Home Screen.)", "(On iPhone, Add to Home Screen first.)")}` : ""}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          ${st.enabled ? `<select class="notif-hour-select" aria-label="${tr("Jam pengingat", "Reminder hour")}" onchange="setStreakNotifHour(this.value)">${hourOpts}</select>` : ""}
          <button type="button" class="${st.enabled ? "btn-ghost" : "btn-lime"}" style="padding:7px 12px;font-size:12px;white-space:nowrap;" onclick="toggleStreakAppNotif()">
            ${st.enabled ? tr("Matikan", "Turn Off") : tr("Aktifkan", "Enable")}
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderNotificationsModal() {
  const body = document.getElementById("notificationsModalBody");
  if (!body) return;
  const reminderHtml = renderStreakNotifBanner();
  const items = getEffectiveNotifications();
  const iconByType = {
    like: "heart",
    profile_like: "heart",
    comment_like: "heart",
    comment_reply: "reply",
    comment: "message",
    mention: "atSign",
    repost: "repeat",
    follow: "users",
    coauthor: "users",
    title_unlock: "award",
    title_almost: "sparkles",
    admin_warning: "shield",
    admin_notice: "alertCircle",
    system: "bell",
  };

  if (!items.length) {
    body.innerHTML = `${reminderHtml}<div class="muted-sub" style="padding:20px 0;text-align:center;">${tr("Belum ada notifikasi baru. Mulai unggah karya atau sapa teman di Beranda!", "No notifications yet. Start sharing your work or connect with peers on Home!")}</div>`;
    return;
  }

  body.innerHTML = `
    ${reminderHtml}
    <div class="notif-list">
      ${items
        .map((rawItem) => {
          const n = localizeNotificationItem(rawItem);
          return `
        <button type="button" class="notif-item ${n.is_read ? "" : "unread"}" onclick="handleNotificationClick('${esc(n.id)}')">
          <div style="display:flex;align-items:flex-start;gap:10px;min-width:0;flex:1;">
            <span style="margin-top:2px;color:var(--text-secondary);flex-shrink:0;">${icon(iconByType[n.type] || "bell")}</span>
            <div style="min-width:0;">
              <div style="font-weight:700;font-size:13.5px;line-height:1.35;">${esc(n.title)}</div>
              ${n.body ? `<div class="muted-sub" style="margin-top:3px;font-size:12.5px;line-height:1.45;">${esc(n.body)}</div>` : ""}
              ${n.created_at ? `<div class="post-time" style="margin-top:4px;">${esc(formatTimeAgo(n.created_at))}</div>` : ""}
            </div>
          </div>
          ${!n.is_read ? `<span class="notif-dot" aria-label="${tr("Belum dibaca", "Unread")}"></span>` : ""}
        </button>
      `;
        })
        .join("")}
    </div>
  `;
}

async function handleNotificationClick(notifId) {
  const items = getEffectiveNotifications();
  const item = items.find((n) => n.id === notifId);
  UI.localReadNotifIds.add(String(notifId));
  saveLocalReadNotifs();

  if (item?.source === "db" && SB && CURRENT_SESSION?.user?.id) {
    const dbRow = SB_NOTIFICATIONS.find((r) => String(r.id) === String(notifId));
    if (dbRow) dbRow.is_read = true;
    try {
      await SB.from("notifications").update({ is_read: true }).eq("id", notifId).eq("user_id", CURRENT_SESSION.user.id);
    } catch (_) {}
  }

  updateNotificationBadge();
  closeModal("notificationsModal");

  if (!item) return;
  if (["mention", "comment_like", "comment_reply"].includes(item.type) && item.ref_id) {
    UI.openComments.add(item.ref_id);
    openSinglePostView(item.ref_id);
  } else if (["like", "comment", "repost", "coauthor"].includes(item.type) && item.ref_id) {
    openSupabaseShowcaseDetail(item.ref_id);
  } else if (["follow", "profile_like"].includes(item.type) && (item.actor_id || item.ref_id)) {
    visitUserProfile(item.actor_id || item.ref_id);
  } else if (["title_unlock", "title_almost"].includes(item.type) && item.ref_id) {
    openTitleDetailModal(item.ref_id);
  } else if (item.ref_id === "titles") {
    switchTab("titles");
  }
}

async function markAllNotificationsRead() {
  const items = getEffectiveNotifications();
  items.forEach((n) => UI.localReadNotifIds.add(String(n.id)));
  saveLocalReadNotifs();
  SB_NOTIFICATIONS.forEach((r) => {
    r.is_read = true;
  });
  if (SB && CURRENT_SESSION?.user?.id) {
    try {
      await SB.from("notifications").update({ is_read: true }).eq("user_id", CURRENT_SESSION.user.id).eq("is_read", false);
    } catch (_) {}
  }
  updateNotificationBadge();
  renderNotificationsModal();
  hydrateIcons();
  toast(tr("Semua notifikasi ditandai sudah dibaca.", "All notifications marked as read."));
}

function handleHeaderAccountClick() {
  if (CURRENT_SESSION?.user) openOwnProfile();
  else openAuthModal();
}

function updateUrlQueryUser(username = "") {
  try {
    const url = new URL(window.location.href);
    if (username) {
      url.searchParams.set("u", username.replace(/^@/, ""));
      url.searchParams.delete("post");
    } else {
      url.searchParams.delete("u");
    }
    window.history.replaceState(window.history.state || getNavSnapshot(), "", url.pathname + url.search);
  } catch (_) {}
}

function updateUrlQueryPost(postId = "") {
  try {
    const url = new URL(window.location.href);
    if (postId) {
      url.searchParams.set("post", postId);
      url.searchParams.delete("u");
    } else {
      url.searchParams.delete("post");
    }
    window.history.replaceState(window.history.state || getNavSnapshot(), "", url.pathname + url.search);
  } catch (_) {}
}

async function ensureShowcaseLoaded(postId) {
  if (!postId) return false;
  if (SB_SHOWCASES.some((s) => s.id === postId)) return true;
  if (!SB) return false;
  try {
    const { data: row } = await SB.from("showcases").select("*").eq("id", postId).maybeSingle();
    if (!row) return false;
    let prof = SB_PROFILES.find((p) => p.id === row.user_id) || null;
    if (!prof && row.user_id) {
      const { data: pRow } = await SB.from("profiles").select("*").eq("id", row.user_id).maybeSingle();
      if (pRow) {
        SB_PROFILES.push(pRow);
        prof = pRow;
      }
    }
    SB_SHOWCASES.push({ ...row, profiles: prof });
    return true;
  } catch (_) {
    return false;
  }
}

async function openSinglePostView(postId) {
  if (!postId) return;
  startGlobalLoading();
  try {
    await ensureShowcaseLoaded(postId);
  } finally {
    stopGlobalLoading();
  }
  UI.viewingPostId = postId;
  UI.expandedPosts.add(postId);
  UI.openComments.add(postId);
  UI.tab = "post";
  const nextUrl = (() => {
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("post", postId);
      u.searchParams.delete("u");
      return u.pathname + u.search;
    } catch (_) {
      return window.location.pathname;
    }
  })();
  pushAppHistory({}, nextUrl);
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openOwnProfile() {
  UI.viewingUserId = null;
  UI.showcaseTrack = "pro";
  UI.showcaseTrackExplicit = false;
  UI.activeShowcaseCategory = null;
  switchTab("profile", window.location.pathname);
}

function visitUserProfile(userId) {
  if (!userId) return;
  const isSelf = CURRENT_SESSION?.user?.id === userId;
  UI.viewingUserId = isSelf ? null : userId;
  UI.profileSubTab = "showcase";
  UI.showcaseTrack = "pro";
  UI.showcaseTrackExplicit = false;
  UI.activeShowcaseCategory = null;
  const prof = SB_PROFILES.find((p) => p.id === userId);
  let targetUrl = window.location.pathname;
  if (!isSelf && prof?.username) {
    targetUrl = `${window.location.pathname}?u=${encodeURIComponent(prof.username.replace(/^@/, ""))}`;
  }
  switchTab("profile", targetUrl);
}

function visitUserByUsername(handle) {
  const clean = String(handle || "").trim().toLowerCase().replace(/^@+/, "");
  if (!clean) return;
  const found = SB_PROFILES.find((p) => String(p.username || "").toLowerCase() === clean);
  if (found) {
    visitUserProfile(found.id);
  } else {
    toast(tr(`Pengguna @${clean} belum terdaftar di credo*.`, `User @${clean} is not registered on credo* yet.`));
  }
}

let LAST_TRACKED_KEY = "";
let GA_MEASUREMENT_ID = "";

function getAnalyticsSessionId() {
  try {
    let sid = sessionStorage.getItem("credo_sid");
    if (!sid) {
      sid = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      sessionStorage.setItem("credo_sid", sid);
    }
    return sid;
  } catch (_) {
    return "anon";
  }
}

function initAnalytics(cfg) {
  const gaId = String(cfg?.gaMeasurementId || "").trim();
  if (!gaId || !/^G-[A-Z0-9]+$/i.test(gaId) || document.getElementById("credo-ga-script")) return;
  GA_MEASUREMENT_ID = gaId;
  const s = document.createElement("script");
  s.id = "credo-ga-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", gaId, { anonymize_ip: true });
}

function trackPageView(tab) {
  const pathStr = window.location.pathname + window.location.search;
  const key = `${tab}:${pathStr}`;
  if (key === LAST_TRACKED_KEY) return;
  LAST_TRACKED_KEY = key;

  if (GA_MEASUREMENT_ID && typeof window.gtag === "function") {
    try {
      window.gtag("event", "page_view", { page_title: document.title, page_path: pathStr });
    } catch (_) {}
  }

  if (SB) {
    try {
      SB.from("page_views")
        .insert({
          page_tab: String(tab || "home").slice(0, 40),
          path: pathStr.slice(0, 120),
          referrer: String(document.referrer || "").slice(0, 160),
          session_id: getAnalyticsSessionId(),
        })
        .then(() => {}, () => {});
    } catch (_) {}
  }
}

function updatePageMeta() {
  const metaMap = {
    home: {
      title: "credo* — Progres kecil, cerita besar.",
      desc: "Platform AI Diary progres harian privat dan Bento Showcase personal lintas minat (profesional & hobi) untuk mahasiswa dan kreator muda Indonesia.",
    },
    diary: {
      title: "AI Diary — credo*",
      desc: "Ceritakan aktivitas harianmu bersama credo* AI, konfirmasi kegiatan nyata ke Daily Logs, dan jaga streak harianmu.",
    },
    titles: {
      title: "Katalog & Misi Title — credo*",
      desc: "Buka gelar Bronze, Silver, Gold, Epic, hingga Legend lewat jalur Spesialis 1 kategori maupun kombinasi lintas kategori di credo*.",
    },
    guide: {
      title: "Guide & Aturan — credo*",
      desc: "Panduan singkat level, XP, dan streak harian di credo*.",
    },
    privacy: {
      title: "Kebijakan Privasi — credo*",
      desc: "Kebijakan Privasi credo*: transparansi data akun, privasi AI Diary, Supabase, Google Gemini API, dan kendali pengguna.",
    },
  };

  let entry = metaMap[UI.tab] || metaMap.home;
  if (UI.tab === "profile") {
    const isOther = Boolean(UI.viewingUserId && UI.viewingUserId !== CURRENT_SESSION?.user?.id);
    const row = isOther ? SB_PROFILES.find((p) => p.id === UI.viewingUserId) : null;
    const prof = row ? mapProfileRow(row) : STATE?.user || defaultGuestUser();
    entry = {
      title: `${prof.name} (${prof.handle}) — Portofolio credo*`,
      desc: prof.bio || `Lihat portofolio Showcase, gelar, dan perjalanan progres ${prof.name} di credo*.`,
    };
  } else if (UI.tab === "post") {
    const sc = SB_SHOWCASES.find((s) => s.id === UI.viewingPostId);
    const author = sc?.profiles?.display_name || "Kreator credo*";
    entry = {
      title: sc ? `${sc.title || "Postingan"} oleh ${author} — credo*` : "Postingan — credo*",
      desc: sc?.story ? String(sc.story).slice(0, 155) : "Lihat postingan yang dibagikan di credo*.",
    };
  }

  document.title = entry.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", entry.desc);
}

function switchTab(tab, explicitUrl = null) {
  let targetTab = tab;
  if (tab === "titles") {
    targetTab = "guide";
    UI.guideSection = "titles";
  } else if (tab === "community") {
    targetTab = "home";
  }
  UI.tab = targetTab;
  let nextUrl = explicitUrl || window.location.pathname + window.location.search;
  if (!explicitUrl) {
    try {
      const u = new URL(window.location.href);
      if (targetTab !== "profile") u.searchParams.delete("u");
      if (targetTab !== "post") {
        UI.viewingPostId = null;
        u.searchParams.delete("post");
      }
      nextUrl = u.pathname + u.search;
    } catch (_) {}
  } else if (targetTab !== "post") {
    UI.viewingPostId = null;
  }
  pushAppHistory({}, nextUrl);
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderApp() {
  renderChrome();
  const root = document.getElementById("mainContent");
  if (!STATE) return;

  const tabChanged = UI.lastRenderedTab !== UI.tab;
  UI.lastRenderedTab = UI.tab;

  if (UI.tab === "admin" && !isCurrentUserAdmin()) {
    UI.tab = "home";
  }

  const bannedBanner = isCurrentUserBanned() ? renderBannedAccountBanner() : "";
  if (UI.tab === "home") root.innerHTML = bannedBanner + renderHome();
  else if (UI.tab === "post") root.innerHTML = bannedBanner + renderSinglePost();
  else if (UI.tab === "diary") root.innerHTML = bannedBanner + renderDiary();
  else if (UI.tab === "profile") root.innerHTML = bannedBanner + renderProfile();
  else if (UI.tab === "admin") root.innerHTML = renderAdminPanel();
  else if (UI.tab === "titles") {
    UI.guideSection = "titles";
    root.innerHTML = bannedBanner + renderGuide();
  } else if (UI.tab === "guide") root.innerHTML = bannedBanner + renderGuide();
  else if (UI.tab === "privacy") root.innerHTML = bannedBanner + renderPrivacy();
  else root.innerHTML = bannedBanner + renderHome();

  if (tabChanged) {
    root.classList.remove("view-entering");
    void root.offsetWidth;
    root.classList.add("view-entering");
  }

  updatePageMeta();
  trackPageView(UI.tab);
  hydrateIcons();
  maybeShowUnreadWarningModal();
  if (UI.tab === "home") {
    renderPendingMediaStrip("quick");
  } else if (UI.tab === "diary") {
    renderPendingMediaStrip("diary");
    const stream = document.getElementById("diaryStream");
    if (stream) stream.scrollTop = stream.scrollHeight;
  }
}

function mapShowcaseToFeedItem(s, showcaseMap) {
  const repostList = SB_REPOSTS.filter((r) => r.showcase_id === s.id);
  const diffMeta = getDifficultyMeta(s.difficulty);
  const gallery = getMediaGallery(s);
  const realImg = gallery.find((m) => m.type === "image")?.url || "";
  const realVid = gallery.find((m) => m.type === "video")?.url || "";
  const firstMedia = gallery[0] || null;
  const attached = s.attached_showcase_id ? showcaseMap.get(s.attached_showcase_id) || null : null;
  const isQuickDaily = (s.category || "") === "Cerita Harian";

  const previewCards = [];
  if (isQuickDaily && gallery.length) {
    previewCards.push({
      id: s.id,
      title:
        gallery.length > 1
          ? tr(`Galeri (${gallery.length} Media)`, `Gallery (${gallery.length} Media)`)
          : firstMedia?.type === "video"
            ? "Video"
            : tr("Foto", "Photo"),
      subtitle: `${tCat(s.category || "Cerita Harian")} · +${Number(s.xp_earned || diffMeta.xp)} XP`,
      thumb: firstMedia?.type === "image" ? firstMedia.url : realImg,
      video_url: firstMedia?.type === "video" ? firstMedia.url : realVid,
      count: gallery.length,
      label: "",
    });
  }
  if (attached) {
    const aDiff = getDifficultyMeta(attached.difficulty);
    const aGal = getMediaGallery(attached);
    const aFirst = aGal[0] || null;
    const aImg = aGal.find((m) => m.type === "image")?.url || "";
    const aVid = aGal.find((m) => m.type === "video")?.url || "";
    previewCards.push({
      id: attached.id,
      title: attached.title,
      subtitle: `${tCat(attached.category)}${subsSuffix(attached.sub_category)} · ${aDiff.label} (+${Number(attached.xp_earned || aDiff.xp)} XP)${aGal.length > 1 ? ` · ${aGal.length} media` : ""}`,
      thumb: aFirst?.type === "image" ? aFirst.url : aImg,
      video_url: aFirst?.type === "video" ? aFirst.url : aVid,
      count: aGal.length,
      label: tr("PORTOFOLIO DISEMATKAN", "ATTACHED PORTFOLIO"),
    });
  } else if (!isQuickDaily) {
    previewCards.push({
      id: s.id,
      title: s.title,
      subtitle: `${tCat(s.category)}${subsSuffix(s.sub_category)} · ${diffMeta.label} (+${Number(s.xp_earned || diffMeta.xp)} XP)${gallery.length > 1 ? ` · ${gallery.length} media` : realVid ? " · Video" : ""}`,
      thumb: firstMedia?.type === "image" ? firstMedia.url : realImg,
      video_url: firstMedia?.type === "video" ? firstMedia.url : realVid,
      count: gallery.length,
      label: "",
    });
  }
  const showcaseRef = previewCards[0] || null;

  return {
    kind: "showcase",
    id: s.id,
    user_id: s.user_id,
    title: s.title,
    category: s.category,
    difficulty: isQuickDaily ? "" : diffMeta.id,
    difficulty_cls: diffMeta.cls,
    xp_earned: Number(s.xp_earned || diffMeta.xp),
    project_url: s.project_url || "",
    co_authors: Array.isArray(s.co_authors) ? s.co_authors : [],
    author: s.profiles?.display_name || tr("Kreator credo*", "credo* Creator"),
    handle: s.profiles?.username ? `@${s.profiles.username.replace(/^@/, "")}` : "@credo",
    avatar_url: s.profiles?.avatar_url || "",
    streak: s.profiles?.streak_count || 1,
    pro_title: findTitleMeta(s.profiles?.pro_title),
    life_title: findTitleMeta(s.profiles?.life_title),
    created_at: s.created_at || "",
    time: formatTimeAgo(s.created_at),
    content: s.story,
    is_get_help: false,
    media_image: realImg,
    media_video: realVid,
    media_items: gallery,
    repost_count: repostList.length,
    reposted_by_me: Boolean(CURRENT_SESSION?.user && repostList.some((r) => r.user_id === CURRENT_SESSION.user.id)),
    latest_reposter: repostList[0]?.profiles?.display_name || "",
    showcase_ref: showcaseRef,
    preview_cards: previewCards,
  };
}

function renderSinglePost() {
  const showcaseMap = new Map(SB_SHOWCASES.map((x) => [x.id, x]));
  const target = SB_SHOWCASES.find((s) => s.id === UI.viewingPostId);

  if (!target) {
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
        <button class="btn-ghost" onclick="switchTab('home')">${icon("arrowLeft")}<span>${tr("Kembali ke Beranda", "Back to Home")}</span></button>
        <span class="mono-tag">${tr("POSTINGAN", "POST")}</span>
      </div>
      <div class="card">
        <p style="margin:0;font-weight:700;font-size:15.5px;">${tr("Postingan tidak ditemukan.", "Post not found.")}</p>
        <p class="muted-sub">${tr("Tautan postingan mungkin tidak valid atau sudah dihapus oleh pembuatnya.", "This link may be invalid or the post was removed by its author.")}</p>
        <div style="margin-top:14px;">
          <button class="btn-lime" onclick="switchTab('home')">${tr("Jelajahi Beranda →", "Explore Home →")}</button>
        </div>
      </div>
    `;
  }

  UI.expandedPosts.add(target.id);
  UI.openComments.add(target.id);
  const feedItem = mapShowcaseToFeedItem(target, showcaseMap);
  const guestPrompt = !CURRENT_SESSION?.user
    ? `<div class="card" style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-color:rgba(167, 75, 49,0.5);">
         <div>
           <strong style="font-size:14px;">${tr("Suka dengan progres ini?", "Like this progress?")}</strong>
           <div class="muted-sub">${tr("Masuk atau daftar di credo* untuk menyukai, berkomentar, dan menjelajahi karya lainnya.", "Sign in or sign up on credo* to like, comment, and explore more works.")}</div>
         </div>
         <button class="btn-lime" onclick="openAuthModal()">${tr("Masuk / Daftar", "Sign In / Sign Up")}</button>
       </div>`
    : "";

  return `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
      <button class="btn-ghost" onclick="switchTab('home')">${icon("arrowLeft")}<span>${tr("Kembali ke Beranda", "Back to Home")}</span></button>
      <span class="mono-tag">${tr("POSTINGAN DIBAGIKAN", "SHARED POST")}</span>
    </div>
    <div class="feed-list single-post-view">
      ${renderStoryCard(feedItem, { inlineMedia: true })}
    </div>
    ${guestPrompt}
  `;
}

/* ==================== 1. BERANDA (HOME) ==================== */
function renderHome() {
  const u = STATE.user;
  const myId = CURRENT_SESSION?.user?.id || null;

  const schemaBanner = !SB_SCHEMA_READY
    ? `<div class="card" style="border-color:#EF4444;margin-bottom:14px;">
         <strong>Tabel Supabase belum dibuat.</strong>
         <p class="muted-sub">Jalankan isi file <code>schema.sql</code> di SQL Editor Supabase, lalu muat ulang halaman.</p>
       </div>`
    : "";

  const showcaseMap = new Map(SB_SHOWCASES.map((x) => [x.id, x]));
  const feedItems = SB_SHOWCASES.filter((s) => isVisibleInFeed(s)).map((s) => mapShowcaseToFeedItem(s, showcaseMap));

  const myPortfolios = myId
    ? SB_SHOWCASES.filter((s) => s.user_id === myId && isShowcaseWork(s) && isVisibleInShowcase(s))
    : [];
  const attachedPortfolio = UI.quickAttachedShowcaseId ? showcaseMap.get(UI.quickAttachedShowcaseId) || null : null;

  const feedHtml = feedItems.length
    ? feedItems.map((p) => renderStoryCard(p)).join("")
    : `<div class="card">
         <p style="margin:0;font-weight:600;">${tr("Belum ada karya di feed ini.", "No posts in this feed yet.")}</p>
         <p class="muted-sub">${tr("Tulis progresmu di atas atau klik <strong>+ Upload karya</strong> untuk mulai memajang karya pertamamu.", "Write your update above or click <strong>+ Upload work</strong> to publish your first showcase.")}</p>
       </div>`;

  return `
    <section class="section-hero">
      <h1>${tr("Progres kecil, cerita besar.", "Small progress, big story.")}</h1>
      <p>${tr("Jangan cuma disimpen sendiri—unggah karya dan capaianmu biar makin kerasa progresnya.", "Don't just keep it to yourself—share your works and wins so your progress feels real.")}</p>
    </section>

    ${schemaBanner}

    <div class="card quick-composer">
      <form class="quick-single-form" autocomplete="off" onsubmit="submitQuickShowcase(event)">
        <div class="quick-single-row">
          ${renderAvatar(u.avatar, u.streak, "avatar-sm", u.avatar_url)}
          <textarea
            id="quickStoryText"
            class="quick-textarea"
            rows="2"
            autocomplete="off"
            placeholder="${tr("Ceritain progresmu atau ketik @ untuk menyebut teman...", "Share your progress or type @ to mention someone...")}"
            oninput="onQuickTextInput(this); onMentionInput(this);"
            onkeydown="onMentionKeydown(event, this)"
          >${esc(UI.quickText)}</textarea>
        </div>

        <input id="quickCameraPhoto" type="file" accept="image/*" capture="environment" style="display:none;" onchange="handleCoverFileSelect(event, 'quick')" />
        <input id="quickPhotoFile" type="file" accept="image/png,image/jpeg,image/webp" multiple style="display:none;" onchange="handleCoverFileSelect(event, 'quick')" />
        <div id="quickCoverPreview"></div>

        ${
          UI.quickShowLink
            ? `<div class="composer-link-bar">
                 ${icon("link")}
                 <input
                   id="quickProjectUrl"
                   type="text"
                   autocomplete="off"
                   value="${esc(UI.quickLink)}"
                   oninput="onQuickLinkInput(this.value)"
                   placeholder="${tr("Tempel link GitHub, Figma, YouTube, atau demo...", "Paste a GitHub, Figma, YouTube, or demo link...")}"
                 />
                 <button type="button" class="icon-btn" style="width:28px;height:28px;" onclick="toggleQuickLinkBar(false)" aria-label="${tr("Hapus link", "Remove link")}">${icon("x")}</button>
               </div>`
            : ""
        }

        ${
          attachedPortfolio
            ? `<div class="composer-attached-chip">
                 <div style="min-width:0;">
                   <span class="mono-tag" style="font-size:10px;">${tr("PORTOFOLIO DISEMATKAN", "ATTACHED PORTFOLIO")}</span>
                   <div style="font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(attachedPortfolio.title)}</div>
                   <div class="muted-sub" style="margin:0;font-size:12px;">${esc(tCat(attachedPortfolio.category))}${esc(subsSuffix(attachedPortfolio.sub_category))}</div>
                 </div>
                 <button type="button" class="icon-btn" style="width:28px;height:28px;" onclick="clearQuickAttachedPortfolio()" aria-label="${tr("Lepas portofolio", "Detach portfolio")}">${icon("x")}</button>
               </div>`
            : ""
        }

        ${
          UI.quickShowPortfolioPicker
            ? `<div class="composer-portfolio-picker">
                 <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
                   <span class="mono-tag">${tr("PILIH PORTOFOLIO UNTUK DISEMATKAN", "CHOOSE SHOWCASE TO ATTACH")}</span>
                   <button type="button" class="icon-btn" style="width:26px;height:26px;" onclick="toggleQuickPortfolioPicker(false)" aria-label="${tr("Tutup", "Close")}">${icon("x")}</button>
                 </div>
                 ${
                   myPortfolios.length
                     ? myPortfolios
                         .map(
                           (pf) => `
                       <button type="button" class="composer-portfolio-option ${UI.quickAttachedShowcaseId === pf.id ? "selected" : ""}" onclick="selectQuickAttachedPortfolio('${esc(pf.id)}')">
                         <div style="min-width:0;">
                           <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(pf.title)}</div>
                           <div class="muted-sub" style="margin:0;font-size:11.5px;">${esc(tCat(pf.category))}${esc(subsSuffix(pf.sub_category))}</div>
                         </div>
                         <span class="file-ext-pill" style="font-size:11px;">${UI.quickAttachedShowcaseId === pf.id ? tr("Dipilih", "Selected") : tr("Sematkan", "Attach")}</span>
                       </button>
                     `
                         )
                         .join("")
                     : `<div class="muted-sub" style="padding:6px 4px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                          <span>${tr("Kamu belum punya karya di Showcase.", "You don't have any Showcase works yet.")}</span>
                          <button type="button" class="btn-lime" style="padding:5px 10px;font-size:12px;" onclick="openCreateModal('portfolio')">${tr("+ Upload Karya", "+ Upload Work")}</button>
                        </div>`
                 }
               </div>`
            : ""
        }

        <div class="composer-toolbar">
          <div class="composer-tools-left">
            <button type="button" id="quickPhotoBtn" class="composer-tool-btn composer-tool-icon-only ${UI.pendingQuickMedia.length ? "active" : ""}" title="${tr("Kamera / Galeri", "Camera / Gallery")}" aria-label="${tr("Kamera / Galeri", "Camera / Gallery")}" onclick="openImagePicker('quickCameraPhoto', 'quickPhotoFile')">
              ${icon("camera")}
            </button>
            <button type="button" id="quickLinkBtn" class="composer-tool-btn composer-tool-icon-only ${UI.quickShowLink || UI.quickLink ? "active" : ""}" title="${tr("Tambah Link", "Add Link")}" aria-label="${tr("Tambah Link", "Add Link")}" onclick="toggleQuickLinkBar()">
              ${icon("link")}
            </button>
            <button type="button" id="quickPortfolioBtn" class="composer-tool-btn composer-tool-icon-only ${UI.quickAttachedShowcaseId || UI.quickShowPortfolioPicker ? "active" : ""}" title="${tr("Sematkan Showcase", "Attach Showcase")}" aria-label="${tr("Sematkan Showcase", "Attach Showcase")}" onclick="toggleQuickPortfolioPicker()">
              ${icon("briefcase")}
            </button>
            <button type="button" id="quickMentionBtn" class="composer-tool-btn composer-tool-icon-only" title="${tr("Sebut Pengguna (@mention)", "Mention User (@mention)")}" aria-label="${tr("Sebut Pengguna (@mention)", "Mention User (@mention)")}" onclick="event.stopPropagation(); insertAtMentionTrigger('quickStoryText')">
              ${icon("atSign")}
            </button>
          </div>
          <button type="submit" id="quickSubmitBtn" class="btn-lime" style="padding:8px 18px;">${tr("Posting", "Post")}</button>
        </div>
      </form>
    </div>

    <div class="feed-list">
      ${feedHtml}
    </div>
  `;
}

const GALLERY_STORE = {};

function renderCompactPreviewThumb(ref) {
  const countBadge =
    ref.count && ref.count > 1
      ? `<span class="showcase-preview-count" aria-label="${ref.count} media">+${ref.count - 1}</span>`
      : "";
  if (ref.thumb) {
    return `<span class="showcase-preview-thumb-wrap">
      <img class="showcase-preview-thumb" src="${esc(ref.thumb)}" alt="${esc(ref.title)}" />
      ${ref.video_url && !countBadge ? `<span class="showcase-preview-play-dot" aria-hidden="true">▶</span>` : ""}
      ${countBadge}
    </span>`;
  }
  if (ref.video_url) {
    return `<span class="showcase-preview-thumb-wrap showcase-preview-video-box">
      <video class="showcase-preview-thumb" src="${esc(ref.video_url)}" muted playsinline preload="metadata"></video>
      <span class="showcase-preview-play-dot" aria-hidden="true">▶</span>
      ${countBadge}
    </span>`;
  }
  return "";
}

function renderGallerySlideHtml(item, altTitle = "Media") {
  if (!item) return "";
  if (item.type === "video") {
    return `<video class="gallery-stage-media" src="${esc(item.url)}" controls playsinline></video>`;
  }
  return `<img class="gallery-stage-media" src="${esc(item.url)}" alt="${esc(altTitle)}" />`;
}

function renderMediaGalleryViewer(items, galleryId, altTitle = "Media") {
  const list = Array.isArray(items) ? items.filter((m) => m && m.url) : [];
  if (!list.length) return "";
  if (list.length === 1) {
    const only = list[0];
    return `<div class="media-preview-box">${
      only.type === "video"
        ? `<video src="${esc(only.url)}" controls playsinline></video>`
        : `<img src="${esc(only.url)}" alt="${esc(altTitle)}" />`
    }</div>`;
  }
  GALLERY_STORE[galleryId] = { items: list, index: 0, alt: altTitle };
  const thumbsHtml = list
    .map(
      (m, idx) => `
      <button type="button" class="credo-gallery-thumb ${idx === 0 ? "active" : ""}" data-gidx="${idx}" onclick="setGallerySlide('${esc(galleryId)}', ${idx})" aria-label="Media ${idx + 1}">
        ${
          m.type === "video"
            ? `<video src="${esc(m.url)}" muted playsinline preload="metadata"></video><span class="credo-gallery-thumb-play">▶</span>`
            : `<img src="${esc(m.url)}" alt="${esc(altTitle)} ${idx + 1}" />`
        }
      </button>
    `
    )
    .join("");
  return `
    <div class="credo-gallery" id="${esc(galleryId)}">
      <div class="credo-gallery-stage-wrap">
        <div class="credo-gallery-stage" id="${esc(galleryId)}_stage">
          ${renderGallerySlideHtml(list[0], altTitle)}
        </div>
        <button type="button" class="credo-gallery-nav prev" onclick="stepGallerySlide('${esc(galleryId)}', -1)" aria-label="Sebelumnya">‹</button>
        <button type="button" class="credo-gallery-nav next" onclick="stepGallerySlide('${esc(galleryId)}', 1)" aria-label="Berikutnya">›</button>
        <div class="credo-gallery-counter" id="${esc(galleryId)}_counter">1 / ${list.length}</div>
      </div>
      <div class="credo-gallery-thumbs" id="${esc(galleryId)}_thumbs">${thumbsHtml}</div>
    </div>
  `;
}

function setGallerySlide(galleryId, nextIdx) {
  const state = GALLERY_STORE[galleryId];
  if (!state || !state.items.length) return;
  const total = state.items.length;
  const idx = ((nextIdx % total) + total) % total;
  state.index = idx;
  const stage = document.getElementById(`${galleryId}_stage`);
  if (stage) {
    stage.querySelectorAll("video").forEach((v) => {
      try {
        v.pause();
      } catch (_) {}
    });
    stage.innerHTML = renderGallerySlideHtml(state.items[idx], state.alt);
  }
  const counter = document.getElementById(`${galleryId}_counter`);
  if (counter) counter.textContent = `${idx + 1} / ${total}`;
  const thumbs = document.getElementById(`${galleryId}_thumbs`);
  if (thumbs) {
    thumbs.querySelectorAll(".credo-gallery-thumb").forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
    });
  }
}

function stepGallerySlide(galleryId, delta) {
  const state = GALLERY_STORE[galleryId];
  if (!state) return;
  setGallerySlide(galleryId, state.index + delta);
}

function renderStoryCard(p, opts = {}) {
  const showInlineMedia = Boolean(opts.inlineMedia);
  const expanded = UI.expandedPosts.has(p.id);
  const needsTruncate = (p.content || "").length > 220;
  const displayContent = needsTruncate && !expanded ? p.content.slice(0, 220).trimEnd() + "..." : p.content;
  const commentsOpen = UI.openComments.has(p.id);
  const myId = CURRENT_SESSION?.user?.id || null;
  const isShowcase = p.kind === "showcase";
  const postLikes = isShowcase ? SB_POST_LIKES.filter((l) => l.showcase_id === p.id) : [];
  const liked = Boolean(myId && postLikes.some((l) => l.user_id === myId));
  const comments = isShowcase ? SB_POST_COMMENTS.filter((c) => c.showcase_id === p.id) : [];
  const isOwner = Boolean(myId && myId === p.user_id && isShowcase);
  const coAuthors = Array.isArray(p.co_authors) ? p.co_authors.filter(Boolean) : [];
  const previewCards = Array.isArray(p.preview_cards)
    ? p.preview_cards
    : p.showcase_ref
      ? [p.showcase_ref]
      : [];
  const cardsToShow = showInlineMedia
    ? previewCards.filter((c) => c.id !== p.id)
    : previewCards;
  const displayTime = p.created_at ? formatTimeAgo(p.created_at) : p.time;

  return `
    <article class="card story-card">
      ${
        p.repost_count > 0
          ? `<div class="repost-banner">${icon("repeat")}<span>${tr("Direpost oleh", "Reposted by")} ${esc(p.latest_reposter || tr("Pengguna credo*", "credo* User"))}${p.repost_count > 1 ? ` &amp; ${p.repost_count - 1} ${tr("lainnya", "others")}` : ""}</span></div>`
          : ""
      }
      <div class="story-header">
        <div class="story-author-wrap">
          <button class="author-link-btn" onclick="visitUserProfile('${esc(p.user_id || "")}')" title="${tr(`Kunjungi profil ${p.author}`, `Visit ${p.author}'s profile`)}">
            ${renderAvatar(initialsOf(p.author), p.streak || 1, "avatar-sm", p.avatar_url || "")}
            <div class="author-meta">
              <div class="author-line">
                <span class="author-name">${esc(p.author)}</span>
                <span class="author-handle">${esc(p.handle)}</span>
                <span class="post-time">· ${esc(displayTime)}</span>
                ${p.difficulty ? `<span class="diff-badge ${esc(p.difficulty_cls || "")}">${esc(p.difficulty)}</span>` : ""}
              </div>
              ${
                p.pro_title || p.life_title
                  ? `<div class="badges-inline">${renderTitleBadge(p.pro_title)}${renderTitleBadge(p.life_title)}</div>`
                  : ""
              }
            </div>
          </button>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          ${
            isOwner
              ? `<button class="icon-btn" title="${tr("Hapus postingan dari Beranda", "Remove post from Home")}" onclick="openDeletePostModal('${p.id}', '${esc(p.title || "")}', 'feed')" aria-label="${tr("Hapus postingan", "Delete post")}">${icon("trash")}</button>`
              : isCurrentUserAdmin() && isShowcase
                ? `<button class="icon-btn admin-icon-danger" title="${tr("Hapus Postingan (Admin)", "Delete Post (Admin)")}" onclick="openAdminDeletePostModal('${esc(p.id)}')" aria-label="${tr("Hapus Postingan (Admin)", "Delete Post (Admin)")}">${icon("trash")}</button>
                   <button class="icon-btn admin-icon-warn" title="${tr("Peringatkan Penulis (Admin)", "Warn Author (Admin)")}" onclick="openAdminWarnModal('${esc(p.user_id || "")}', '${esc(p.id)}')" aria-label="${tr("Peringatkan Penulis", "Warn Author")}">${icon("shield")}</button>`
                : `<button class="icon-btn" title="${tr("Laporkan postingan", "Report post")}" onclick="openReportModal('${p.kind}', '${p.id}', '${esc(p.title || p.author)}')" aria-label="${tr("Laporkan postingan", "Report post")}">${icon("flag")}</button>`
          }
        </div>
      </div>

      <p class="story-body">
        ${renderTextWithMentions(displayContent)}
        ${
          needsTruncate
            ? `<button class="read-more-btn" onclick="toggleReadMore('${p.id}')">${expanded ? tr("Ringkas", "Show less") : tr("Selengkapnya", "Read more")}</button>`
            : ""
        }
      </p>

      ${
        showInlineMedia && Array.isArray(p.media_items) && p.media_items.length
          ? `<div style="margin:6px 0 10px;">${renderMediaGalleryViewer(p.media_items, `post_gal_${p.id}`, p.title || tr("Media postingan", "Post media"))}</div>`
          : ""
      }

      ${
        p.project_url
          ? `<div style="margin:6px 0 10px;">
               <a class="info-chip" href="${esc(p.project_url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;border-color:var(--border-strong);max-width:100%;">
                 ${icon("externalLink")}
                 <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(p.project_url.replace(/^https?:\/\//i, "").slice(0, 48))}${p.project_url.replace(/^https?:\/\//i, "").length > 48 ? "…" : ""}</span>
               </a>
             </div>`
          : ""
      }

      ${
        coAuthors.length
          ? `<div class="coauthor-row">
               <span class="coauthor-label">${icon("users")} ${tr("Bersama:", "With:")}</span>
               ${coAuthors
                 .map((ca) => `<button type="button" class="coauthor-chip" onclick="visitUserByUsername('${esc(ca)}')">@${esc(ca)}</button>`)
                 .join("")}
             </div>`
          : ""
      }

      ${
        cardsToShow.length
          ? cardsToShow
              .map(
                (card) => `
        <button class="showcase-preview-link" onclick="openSupabaseShowcaseDetail('${card.id}')">
          ${renderCompactPreviewThumb(card)}
          <div class="showcase-preview-info">
            ${card.label ? `<span class="mono-tag" style="font-size:10px;display:block;margin-bottom:2px;">${esc(card.label)}</span>` : ""}
            <div class="showcase-preview-title">${esc(card.title)}</div>
            <div class="showcase-preview-sub">${esc(card.subtitle)}${p.project_url && !card.label ? tr(" · Link Proyek", " · Project Link") : ""}</div>
          </div>
          ${icon("arrowRight")}
        </button>
      `
              )
              .join("")
          : ""
      }

      <div class="story-actions">
        <div class="action-group">
          ${
            isShowcase
              ? `
            <button class="action-btn ${liked ? "liked" : ""}" onclick="toggleLike('${p.id}')" title="${tr("Suka postingan", "Like post")}">
              ${icon("heart")}
              <span>${postLikes.length}</span>
            </button>
            <button class="action-btn" onclick="toggleComments('${p.id}')" title="${tr("Komentar", "Comments")}">
              ${icon("message")}
              <span>${comments.length}</span>
            </button>
            <button class="action-btn ${p.reposted_by_me ? "liked" : ""}" onclick="toggleRepost('${p.id}')" title="${tr("Repost ke Beranda", "Repost to Feed")}">
              ${icon("repeat")}
              <span>${p.repost_count || 0}</span>
            </button>
          `
              : ""
          }
          <button class="action-btn" onclick="shareStory('${p.id}')">
            ${icon("share")}
            <span>${tr("Bagikan", "Share")}</span>
          </button>
        </div>
      </div>

      ${
        isShowcase && commentsOpen
          ? renderCommentDrawerHtml(p.id, comments, myId)
          : ""
      }
    </article>
  `;
}

function renderSingleCommentItemHtml(c, showcaseId, myId, isReply = false, rootId = "") {
  const cAuthor = c.profiles?.display_name || tr("Pengguna credo*", "credo* User");
  const cUsername = String(c.profiles?.username || "").replace(/^@/, "");
  const cHandle = cUsername ? `@${cUsername}` : "";
  const cAvatarUrl = c.profiles?.avatar_url || "";
  const cStreak = c.profiles?.streak_count || 1;
  const isMine = Boolean(myId && c.user_id === myId);
  const cLike = getCommentLikeState(c.id, myId);
  const effectiveRootId = isReply ? (rootId || c.parent_id || c.id) : c.id;
  return `
    <div class="comment-item ${isReply ? "comment-item-reply" : ""}" data-comment-id="${esc(c.id)}">
      <div class="comment-item-head">
        <div class="comment-author-meta">
          <button type="button" class="comment-avatar-btn" onclick="visitUserProfile('${esc(c.user_id || "")}')" title="${esc(cAuthor)}" aria-label="${esc(cAuthor)}">
            ${renderAvatar(initialsOf(cAuthor), cStreak, isReply ? "avatar-2xs" : "avatar-xs", cAvatarUrl)}
          </button>
          <div class="comment-author-info">
            <button type="button" class="comment-author-btn" onclick="visitUserProfile('${esc(c.user_id || "")}')">${esc(cAuthor)}</button>
            <span class="post-time">${esc(cHandle)}${cHandle ? " · " : ""}${esc(formatTimeAgo(c.created_at))}</span>
          </div>
        </div>
        ${
          isMine
            ? `<button type="button" class="comment-del-btn" onclick="deleteComment('${esc(c.id)}')" title="${tr("Hapus komentar", "Delete comment")}">${tr("Hapus", "Delete")}</button>`
            : isCurrentUserAdmin()
              ? `<button type="button" class="comment-del-btn comment-del-admin" onclick="deleteComment('${esc(c.id)}', true)" title="${tr("Hapus komentar (Admin)", "Delete comment (Admin)")}">${tr("Hapus (Admin)", "Delete (Admin)")}</button>`
              : ""
        }
      </div>
      <div class="comment-body">${renderTextWithMentions(c.content)}</div>
      <div class="comment-item-foot">
        <button type="button" class="comment-like-btn ${cLike.liked ? "liked" : ""}" onclick="toggleCommentLike('${esc(c.id)}', '${esc(showcaseId)}')" aria-pressed="${cLike.liked ? "true" : "false"}" title="${tr("Sukai komentar", "Like comment")}">
          ${icon("heart")}
          <span>${cLike.count > 0 ? cLike.count : tr("Suka", "Like")}</span>
        </button>
        <button type="button" class="comment-reply-btn" onclick="startCommentReply('${esc(showcaseId)}', '${esc(c.id)}', '${esc(effectiveRootId)}')" title="${tr("Balas komentar", "Reply to comment")}">
          ${icon("reply")}
          <span>${tr("Balas", "Reply")}</span>
        </button>
      </div>
    </div>
  `;
}

function renderCommentDrawerHtml(showcaseId, comments, myId) {
  const byId = new Map(comments.map((c) => [String(c.id), c]));
  const topLevel = [];
  const repliesByRoot = new Map();

  const resolveRootId = (comment) => {
    let curr = comment;
    let guard = 0;
    while (curr?.parent_id && byId.has(String(curr.parent_id)) && guard < 10) {
      curr = byId.get(String(curr.parent_id));
      guard++;
    }
    return String(curr.id);
  };

  comments.forEach((c) => {
    if (c.parent_id && byId.has(String(c.parent_id))) {
      const rootId = resolveRootId(c);
      if (rootId !== String(c.id)) {
        if (!repliesByRoot.has(rootId)) repliesByRoot.set(rootId, []);
        repliesByRoot.get(rootId).push(c);
        return;
      }
    }
    topLevel.push(c);
  });

  const threadsHtml = topLevel.length
    ? topLevel
        .map((c) => {
          const rootId = String(c.id);
          const replies = repliesByRoot.get(rootId) || [];
          const isExpanded = UI.expandedReplies.has(rootId);
          const needsCollapse = replies.length > 2 && !isExpanded;
          const visibleReplies = needsCollapse ? replies.slice(0, 1) : replies;
          const hiddenCount = replies.length - visibleReplies.length;
          return `
            <div class="comment-thread">
              ${renderSingleCommentItemHtml(c, showcaseId, myId, false, rootId)}
              ${
                replies.length
                  ? `
                <div class="comment-replies">
                  ${visibleReplies.map((r) => renderSingleCommentItemHtml(r, showcaseId, myId, true, rootId)).join("")}
                  ${
                    needsCollapse
                      ? `<button type="button" class="comment-replies-toggle" onclick="toggleCommentReplies('${esc(rootId)}')">${tr(`Lihat ${hiddenCount} balasan lainnya`, `View ${hiddenCount} more ${hiddenCount === 1 ? "reply" : "replies"}`)}</button>`
                      : replies.length > 2
                        ? `<button type="button" class="comment-replies-toggle" onclick="toggleCommentReplies('${esc(rootId)}')">${tr("Sembunyikan balasan", "Hide replies")}</button>`
                        : ""
                  }
                </div>
              `
                  : ""
              }
            </div>
          `;
        })
        .join("")
    : `<div class="muted-sub">${tr("Belum ada komentar. Jadilah yang pertama menyapa!", "No comments yet. Be the first to say hi!")}</div>`;

  const replyTarget = UI.replyTargetByPost?.[showcaseId] || null;
  const replyBannerHtml = replyTarget
    ? `
      <div class="comment-reply-banner">
        <span class="comment-reply-banner-text">
          ${icon("reply")}
          <span>${tr("Membalas", "Replying to")} <strong>${esc(replyTarget.authorName)}</strong>${replyTarget.authorHandle ? ` <span class="comment-reply-handle">${esc(replyTarget.authorHandle)}</span>` : ""}</span>
        </span>
        <button type="button" class="comment-reply-cancel" onclick="cancelCommentReply('${esc(showcaseId)}')" title="${tr("Batal membalas", "Cancel reply")}" aria-label="${tr("Batal membalas", "Cancel reply")}">${icon("x")}</button>
      </div>
    `
    : "";

  const inputPlaceholder = replyTarget
    ? tr(`Balas ${replyTarget.authorName}...`, `Reply to ${replyTarget.authorName}...`)
    : tr("Tulis komentar atau ketik @ untuk mention...", "Write a comment or type @ to mention...");

  return `
    <div class="comment-drawer">
      ${threadsHtml}
      ${replyBannerHtml}
      <form class="comment-form" autocomplete="off" onsubmit="submitComment(event, '${esc(showcaseId)}')">
        <input type="text" id="commentInput_${esc(showcaseId)}" autocomplete="off" oninput="onMentionInput(this)" onkeydown="onMentionKeydown(event, this)" placeholder="${esc(inputPlaceholder)}" maxlength="400" required />
        <button type="submit" class="btn-lime" style="padding:8px 12px;">${replyTarget ? tr("Balas", "Reply") : tr("Kirim", "Send")}</button>
      </form>
    </div>
  `;
}

function toggleCommentReplies(rootCommentId) {
  const key = String(rootCommentId || "");
  if (!key) return;
  if (UI.expandedReplies.has(key)) UI.expandedReplies.delete(key);
  else UI.expandedReplies.add(key);
  renderApp();
}

function startCommentReply(showcaseId, commentId, rootId) {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk membalas komentar.", "Sign in first to reply to a comment."));
  if (!user || !showcaseId || !commentId) return;
  const target = SB_POST_COMMENTS.find((c) => String(c.id) === String(commentId));
  if (!target) return;
  const authorName = target.profiles?.display_name || tr("Pengguna credo*", "credo* User");
  const rawUser = String(target.profiles?.username || "").replace(/^@/, "");
  const authorHandle = rawUser ? `@${rawUser}` : "";
  const effectiveRootId = rootId || target.parent_id || target.id;

  UI.openComments.add(showcaseId);
  UI.expandedReplies.add(String(effectiveRootId));
  UI.replyTargetByPost[showcaseId] = {
    commentId: String(target.id),
    rootId: String(effectiveRootId),
    authorName,
    authorHandle,
    userId: target.user_id || "",
  };
  renderApp();

  setTimeout(() => {
    const input = document.getElementById(`commentInput_${showcaseId}`);
    if (!input) return;
    if (String(target.id) !== String(effectiveRootId) && authorHandle && !input.value.trim()) {
      input.value = `${authorHandle} `;
    }
    input.focus();
    try {
      input.setSelectionRange(input.value.length, input.value.length);
    } catch (_) {}
  }, 30);
}

function cancelCommentReply(showcaseId) {
  if (!showcaseId || !UI.replyTargetByPost) return;
  delete UI.replyTargetByPost[showcaseId];
  renderApp();
}

function onQuickTextInput(el) {
  UI.quickText = el.value;
  el.style.height = "auto";
  el.style.height = `${Math.min(220, Math.max(52, el.scrollHeight))}px`;
}

function toggleQuickLinkBar(forceState) {
  const next = typeof forceState === "boolean" ? forceState : !UI.quickShowLink;
  UI.quickShowLink = next;
  if (!next) UI.quickLink = "";
  renderApp();
  if (next) setTimeout(() => document.getElementById("quickProjectUrl")?.focus(), 20);
}

function onQuickLinkInput(val) {
  UI.quickLink = String(val || "");
}

function toggleQuickPortfolioPicker(forceState) {
  UI.quickShowPortfolioPicker = typeof forceState === "boolean" ? forceState : !UI.quickShowPortfolioPicker;
  renderApp();
}

function selectQuickAttachedPortfolio(showcaseId) {
  UI.quickAttachedShowcaseId = UI.quickAttachedShowcaseId === showcaseId ? "" : showcaseId;
  UI.quickShowPortfolioPicker = false;
  renderApp();
}

function clearQuickAttachedPortfolio() {
  UI.quickAttachedShowcaseId = "";
  renderApp();
}

function setHomeFilter(f) {
  UI.homeFilter = f;
  renderApp();
}

function toggleReadMore(postId) {
  if (UI.expandedPosts.has(postId)) UI.expandedPosts.delete(postId);
  else UI.expandedPosts.add(postId);
  renderApp();
}

function toggleComments(postId) {
  if (UI.openComments.has(postId)) UI.openComments.delete(postId);
  else UI.openComments.add(postId);
  renderApp();
}

/* ==================== MEANINGFUL BERANDA REACTIONS (RESPECT & TERINSPIRASI) ==================== */
function getPostReactionsStore() {
  try {
    const raw = JSON.parse(localStorage.getItem("credo_post_reactions") || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch (_) {
    return {};
  }
}

function savePostReactionsStore(store) {
  try {
    localStorage.setItem("credo_post_reactions", JSON.stringify(store));
  } catch (_) {}
}

function getPostReactionState(postId, userId = null) {
  const store = getPostReactionsStore();
  const entry = store[postId] || {};
  const respectArr = Array.isArray(entry.respect) ? entry.respect : [];
  const inspiredArr = Array.isArray(entry.inspired) ? entry.inspired : [];
  return {
    respectCount: respectArr.length,
    inspiredCount: inspiredArr.length,
    respectedByMe: Boolean(userId && respectArr.includes(userId)),
    inspiredByMe: Boolean(userId && inspiredArr.includes(userId)),
  };
}

function togglePostReaction(postId, type) {
  if (type !== "respect" && type !== "inspired") return;
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk memberi apresiasi.", "Sign in first to appreciate this post."));
  if (!user) return;
  const store = getPostReactionsStore();
  if (!store[postId] || typeof store[postId] !== "object") {
    store[postId] = { respect: [], inspired: [] };
  }
  const list = Array.isArray(store[postId][type]) ? store[postId][type] : [];
  const idx = list.indexOf(user.id);
  let added = false;
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.push(user.id);
    added = true;
  }
  store[postId][type] = list;
  savePostReactionsStore(store);

  if (added) {
    const postObj = SB_SHOWCASES.find((s) => s.id === postId);
    if (postObj && postObj.user_id && postObj.user_id !== user.id) {
      const label = type === "respect" ? "Respect" : "Terinspirasi";
      pushNotification({
        targetUserId: postObj.user_id,
        type: "reaction",
        title: `${STATE.user.name} memberi ${label}`,
        body: `Progres "${(postObj.title || postObj.story || "postinganmu").slice(0, 60)}" diapresiasi.`,
        refId: postId,
      });
    }
  }
  renderApp();
}

async function toggleLike(showcaseId) {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk menyukai postingan.", "Sign in first to like a post."));
  if (!user || !showcaseId) return;
  const already = SB_POST_LIKES.some((l) => l.user_id === user.id && l.showcase_id === showcaseId);
  try {
    if (already) {
      const { error } = await SB.from("post_likes").delete().eq("user_id", user.id).eq("showcase_id", showcaseId);
      if (error) throw error;
    } else {
      const { error } = await SB.from("post_likes").insert({ user_id: user.id, showcase_id: showcaseId });
      if (error) throw error;
      const sc = SB_SHOWCASES.find((s) => s.id === showcaseId);
      if (sc?.user_id && sc.user_id !== user.id) {
        pushNotification({
          targetUserId: sc.user_id,
          type: "like",
          title: `${STATE.user.name} menyukai karyamu "${sc.title}"`,
          body: "Klik untuk membuka detail karya di Showcase.",
          refId: showcaseId,
        });
      }
    }
    await syncSupabaseData();
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err, "Gagal memperbarui suka. Coba lagi sebentar.", "Failed to update like. Please try again."));
  }
}

async function toggleRepost(showcaseId) {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk merepost postingan.", "Sign in first to repost."));
  if (!user) return;
  const already = SB_REPOSTS.some((r) => r.user_id === user.id && r.showcase_id === showcaseId);
  try {
    if (already) {
      const { error } = await SB.from("reposts").delete().eq("user_id", user.id).eq("showcase_id", showcaseId);
      if (error) throw error;
      toast(tr("Repost dibatalkan.", "Repost removed."));
    } else {
      const { error } = await SB.from("reposts").insert({ user_id: user.id, showcase_id: showcaseId });
      if (error) throw error;
      const sc = SB_SHOWCASES.find((s) => s.id === showcaseId);
      if (sc?.user_id && sc.user_id !== user.id) {
        pushNotification({
          targetUserId: sc.user_id,
          type: "repost",
          title: `${STATE.user.name} merepost karyamu "${sc.title}"`,
          body: "Karyamu dibagikan ulang ke Beranda credo*.",
          refId: showcaseId,
        });
      }
      toast(tr("Berhasil direpost!", "Reposted!"));
    }
    await syncSupabaseData();
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

function openDeletePostModal(showcaseId, title, context = "feed") {
  const item = SB_SHOWCASES.find((s) => s.id === showcaseId) || null;
  const isWork = item ? isShowcaseWork(item) : false;
  const vis = getShowcaseVisibility(item);
  const safeTitle = esc(title || tr("Postingan ini", "This post"));
  const safeId = esc(showcaseId);

  const headTitle = document.querySelector("#deletePostModal .modal-head h3");
  const headSub = document.querySelector("#deletePostModal .modal-head .muted-sub");

  if (context === "feed" && isWork && vis.showcase) {
    if (headTitle) headTitle.textContent = tr("Hapus dari Beranda?", "Remove from Home?");
    if (headSub) headSub.textContent = tr("Karya ini tetap aman tersimpan di Showcase profilmu kecuali kamu memilih hapus permanen.", "This work will stay safe in your profile Showcase unless you choose permanent delete.");
    document.getElementById("deletePostModalBody").innerHTML = `
      <p style="font-size:13.5px;margin:0 0 14px;">${tr("Target", "Item")}: <strong>${safeTitle}</strong></p>
      <div class="modal-actions" style="flex-wrap:wrap;gap:8px;">
        <button type="button" class="btn-ghost" onclick="closeModal('deletePostModal')">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn-ghost" style="border-color:#EF4444;color:#EF4444;" onclick="confirmDeleteShowcase('${safeId}')">${tr("Hapus permanen keduanya", "Delete both permanently")}</button>
        <button type="button" class="btn-danger-solid" style="padding:9px 16px;" onclick="confirmHideShowcaseFromScope('${safeId}', 'feed')">${tr("Hapus dari Beranda saja", "Remove from Home only")}</button>
      </div>
    `;
  } else if (context === "showcase" && isWork && vis.feed) {
    if (headTitle) headTitle.textContent = tr("Hapus dari Showcase?", "Remove from Showcase?");
    if (headSub) headSub.textContent = tr("Postingan ini tetap tampil di Beranda kecuali kamu memilih hapus permanen.", "This post will stay visible on Home unless you choose permanent delete.");
    document.getElementById("deletePostModalBody").innerHTML = `
      <p style="font-size:13.5px;margin:0 0 14px;">${tr("Target", "Item")}: <strong>${safeTitle}</strong></p>
      <div class="modal-actions" style="flex-wrap:wrap;gap:8px;">
        <button type="button" class="btn-ghost" onclick="closeModal('deletePostModal')">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn-ghost" style="border-color:#EF4444;color:#EF4444;" onclick="confirmDeleteShowcase('${safeId}')">${tr("Hapus permanen keduanya", "Delete both permanently")}</button>
        <button type="button" class="btn-danger-solid" style="padding:9px 16px;" onclick="confirmHideShowcaseFromScope('${safeId}', 'showcase')">${tr("Hapus dari Showcase saja", "Remove from Showcase only")}</button>
      </div>
    `;
  } else {
    if (headTitle) headTitle.textContent = tr("Hapus postingan ini?", "Delete this post?");
    if (headSub) headSub.textContent = tr("Postingan akan dihapus permanen.", "This post will be permanently deleted.");
    document.getElementById("deletePostModalBody").innerHTML = `
      <p style="font-size:13.5px;margin:0 0 14px;">${tr("Target", "Item")}: <strong>${safeTitle}</strong></p>
      <div class="modal-actions">
        <button type="button" class="btn-ghost" onclick="closeModal('deletePostModal')">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn-danger-solid" style="padding:9px 16px;" onclick="confirmDeleteShowcase('${safeId}')">${tr("Ya, Hapus", "Yes, Delete")}</button>
      </div>
    `;
  }
  openModal("deletePostModal");
}

async function confirmHideShowcaseFromScope(showcaseId, scope) {
  const user = requireAuthOrPrompt();
  if (!user) return;
  const item = SB_SHOWCASES.find((s) => s.id === showcaseId);
  if (!item) return;
  const btn = document.querySelector("#deletePostModalBody .btn-danger-solid");
  setButtonLoading(btn, true, tr("Menyimpan...", "Updating..."));
  startGlobalLoading();
  try {
    const curVis = getShowcaseVisibility(item);
    const nextFeed = scope === "feed" ? false : curVis.feed;
    const nextShowcase = scope === "showcase" ? false : curVis.showcase;

    const colPayload = scope === "feed" ? { show_in_feed: false } : { show_in_showcase: false };
    let { error } = await SB.from("showcases").update(colPayload).eq("id", showcaseId).eq("user_id", user.id);

    if (error && (error.code === "42703" || /show_in_feed|show_in_showcase|schema cache|column/i.test(String(error.message || "")))) {
      // Seamless fallback using existing media_items jsonb column (syncs across devices with zero SQL migration)
      const baseItems = Array.isArray(item.media_items)
        ? item.media_items.filter((m) => !(m && typeof m === "object" && m.type === "visibility"))
        : [];
      const nextItems = [...baseItems, { type: "visibility", feed: nextFeed, showcase: nextShowcase }];
      ({ error } = await SB.from("showcases").update({ media_items: nextItems }).eq("id", showcaseId).eq("user_id", user.id));
    }
    if (error) throw error;

    await syncSupabaseData();
    closeModal("deletePostModal");
    toast(
      scope === "feed"
        ? tr("Dihapus dari Beranda. Karya tetap tersimpan di Showcase profilmu.", "Removed from Home. Your work stays safe in your Showcase.")
        : tr("Dilepas dari Showcase. Postingan tetap tampil di Beranda.", "Removed from Showcase. Your post stays visible on Home.")
    );
    renderApp();
  } catch (err) {
    setButtonLoading(btn, false);
    toast(friendlyErrorMessage(err));
  } finally {
    stopGlobalLoading();
  }
}

async function confirmDeleteShowcase(showcaseId) {
  const user = requireAuthOrPrompt();
  if (!user) return;
  const btn = document.querySelector("#deletePostModalBody .btn-danger-solid");
  setButtonLoading(btn, true, tr("Menghapus...", "Deleting..."));
  startGlobalLoading();
  try {
    const { error } = await SB.from("showcases").delete().eq("id", showcaseId).eq("user_id", user.id);
    if (error) throw error;
    await syncSupabaseData();
    closeModal("deletePostModal");
    toast(tr("Postingan berhasil dihapus.", "Post deleted."));
    renderApp();
  } catch (err) {
    setButtonLoading(btn, false);
    toast(friendlyErrorMessage(err));
  } finally {
    stopGlobalLoading();
  }
}

function openReportModal(targetType, targetId, targetLabel) {
  document.getElementById("reportModalBody").innerHTML = `
    <p class="muted-sub" style="margin-bottom:12px;">${tr("Konten", "Content")}: <strong>${esc(targetLabel)}</strong></p>
    <form onsubmit="submitReport(event, '${esc(targetType)}', '${esc(targetId)}')" class="modal-form">
      <div class="field">
        <label for="reportReason">${tr("Alasan Laporan", "Reason")}</label>
        <select id="reportReason">
          <option value="Spam atau promosi tidak relevan">${tr("Spam atau promosi tidak relevan", "Spam or irrelevant promotion")}</option>
          <option value="Konten tidak pantas / ujaran kasar">${tr("Konten tidak pantas / ujaran kasar", "Inappropriate or abusive content")}</option>
          <option value="Plagiarisme atau klaim palsu">${tr("Plagiarisme atau klaim palsu", "Plagiarism or false claims")}</option>
          <option value="Lainnya">${tr("Lainnya", "Other")}</option>
        </select>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-ghost" onclick="closeModal('reportModal')">${tr("Batal", "Cancel")}</button>
        <button type="submit" class="btn-danger-solid" style="padding:9px 15px;">${tr("Kirim Laporan", "Submit Report")}</button>
      </div>
    </form>
  `;
  openModal("reportModal");
}

async function submitReport(e, targetType, targetId) {
  e.preventDefault();
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk melaporkan konten.", "Sign in first to report content."));
  if (!user) return;
  const reason = document.getElementById("reportReason").value;
  try {
    const { error } = await SB.from("reports").insert({
      reporter_id: user.id,
      target_type: targetType,
      target_id: targetId,
      reason,
    });
    if (error) throw error;
    closeModal("reportModal");
    toast(tr("Laporan terkirim. Terima kasih sudah menjaga komunitas.", "Report submitted. Thank you for keeping the community safe."));
  } catch (err) {
    closeModal("reportModal");
    toast(friendlyErrorMessage(err, "Laporan tercatat.", "Report recorded."));
  }
}

function getLocalCommentLikesMap() {
  try {
    const raw = JSON.parse(localStorage.getItem("credo_local_comment_likes") || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch (_) {
    return {};
  }
}

function saveLocalCommentLikesMap(map) {
  try {
    localStorage.setItem("credo_local_comment_likes", JSON.stringify(map || {}));
  } catch (_) {}
}

function getCommentLikeState(commentId, myId) {
  if (!commentId) return { count: 0, liked: false };
  const users = new Set();
  if (SB_COMMENT_LIKES_READY) {
    SB_COMMENT_LIKES.forEach((l) => {
      if (String(l.comment_id) === String(commentId) && l.user_id) {
        users.add(String(l.user_id));
      }
    });
  } else {
    const localMap = getLocalCommentLikesMap();
    const arr = Array.isArray(localMap[commentId]) ? localMap[commentId] : [];
    arr.forEach((uid) => users.add(String(uid)));
  }
  return {
    count: users.size,
    liked: Boolean(myId && users.has(String(myId))),
  };
}

async function toggleCommentLike(commentId, showcaseId) {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk menyukai komentar.", "Sign in first to like a comment."));
  if (!user || !commentId) return;
  const commentObj = SB_POST_COMMENTS.find((c) => String(c.id) === String(commentId));
  const state = getCommentLikeState(commentId, user.id);
  const willLike = !state.liked;

  if (SB && SB_COMMENT_LIKES_READY) {
    try {
      if (willLike) {
        const { error } = await SB.from("comment_likes").insert({ comment_id: commentId, user_id: user.id });
        if (error) throw error;
        SB_COMMENT_LIKES.push({ comment_id: commentId, user_id: user.id });
      } else {
        const { error } = await SB.from("comment_likes").delete().eq("comment_id", commentId).eq("user_id", user.id);
        if (error) throw error;
        SB_COMMENT_LIKES = SB_COMMENT_LIKES.filter(
          (l) => !(String(l.comment_id) === String(commentId) && String(l.user_id) === String(user.id))
        );
      }
    } catch (err) {
      // Fallback smoothly to localStorage if comment_likes migration isn't run yet
      SB_COMMENT_LIKES_READY = false;
      const localMap = getLocalCommentLikesMap();
      const set = new Set(Array.isArray(localMap[commentId]) ? localMap[commentId] : []);
      if (willLike) set.add(user.id);
      else set.delete(user.id);
      localMap[commentId] = Array.from(set);
      saveLocalCommentLikesMap(localMap);
    }
  } else {
    const localMap = getLocalCommentLikesMap();
    const set = new Set(Array.isArray(localMap[commentId]) ? localMap[commentId] : []);
    if (willLike) set.add(user.id);
    else set.delete(user.id);
    localMap[commentId] = Array.from(set);
    saveLocalCommentLikesMap(localMap);
  }

  if (willLike && commentObj?.user_id && commentObj.user_id !== user.id) {
    pushNotification({
      targetUserId: commentObj.user_id,
      type: "comment_like",
      title: `${STATE.user.name} menyukai komentarmu`,
      body: String(commentObj.content || "").slice(0, 120),
      refId: showcaseId || commentObj.showcase_id || "",
    });
  }
  renderApp();
}

async function submitComment(e, showcaseId) {
  e.preventDefault();
  hideMentionPopover();
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk menulis komentar.", "Sign in first to post a comment."));
  if (!user) return;
  const input = document.getElementById(`commentInput_${showcaseId}`);
  const text = (input?.value || "").trim();
  if (!text) return;
  const replyTarget = UI.replyTargetByPost?.[showcaseId] || null;
  const btn = e.target?.querySelector?.('button[type="submit"]');
  setButtonLoading(btn, true, tr("Mengirim...", "Sending..."));
  startGlobalLoading();
  try {
    await moderateContentBeforePublish({ text, context: "comment" });
    const insertPayload = {
      user_id: user.id,
      showcase_id: showcaseId,
      content: text,
    };
    if (replyTarget?.rootId) {
      insertPayload.parent_id = replyTarget.rootId;
    }
    let { error } = await SB.from("post_comments").insert(insertPayload);
    // Graceful fallback if parent_id column migration has not been run yet in Supabase
    if (error && replyTarget?.rootId && /parent_id|column|schema cache/i.test(String(error.message || ""))) {
      const fallbackText =
        replyTarget.authorHandle && !text.toLowerCase().startsWith(replyTarget.authorHandle.toLowerCase())
          ? `${replyTarget.authorHandle} ${text}`
          : text;
      const retry = await SB.from("post_comments").insert({
        user_id: user.id,
        showcase_id: showcaseId,
        content: fallbackText.slice(0, 450),
      });
      error = retry.error;
    }
    if (error) throw error;

    const sc = SB_SHOWCASES.find((s) => s.id === showcaseId);
    const notifiedIds = new Set();

    if (replyTarget?.userId && replyTarget.userId !== user.id) {
      notifiedIds.add(replyTarget.userId);
      pushNotification({
        targetUserId: replyTarget.userId,
        type: "comment_reply",
        title: sc?.title
          ? `${STATE.user.name} membalas komentarmu di "${sc.title}"`
          : `${STATE.user.name} membalas komentarmu`,
        body: text.slice(0, 120),
        refId: showcaseId,
      });
    }

    if (sc?.user_id && sc.user_id !== user.id && !notifiedIds.has(sc.user_id)) {
      notifiedIds.add(sc.user_id);
      pushNotification({
        targetUserId: sc.user_id,
        type: "comment",
        title: `${STATE.user.name} mengomentari "${sc.title}"`,
        body: text.slice(0, 120),
        refId: showcaseId,
      });
    }
    extractMentionedUsers(text, user.id).forEach((target) => {
      if (notifiedIds.has(target.id)) return;
      notifiedIds.add(target.id);
      pushNotification({
        targetUserId: target.id,
        type: "mention",
        title: sc?.title
          ? `${STATE.user.name} menyebutmu di komentar pada "${sc.title}"`
          : `${STATE.user.name} menyebutmu di komentar`,
        body: text.slice(0, 120),
        refId: showcaseId,
      });
    });

    if (replyTarget?.rootId) {
      UI.expandedReplies.add(String(replyTarget.rootId));
    }
    if (UI.replyTargetByPost) {
      delete UI.replyTargetByPost[showcaseId];
    }
    UI.openComments.add(showcaseId);
    await syncSupabaseData();
    toast(replyTarget ? tr("Balasan terkirim!", "Reply posted!") : tr("Komentar terkirim!", "Comment posted!"));
    renderApp();
  } catch (err) {
    setButtonLoading(btn, false);
    toast(friendlyErrorMessage(err, "Gagal mengirim komentar. Coba lagi sebentar.", "Failed to post comment. Please try again."));
  } finally {
    stopGlobalLoading();
  }
}

function deleteComment(commentId, asAdmin = false) {
  const user = requireAuthOrPrompt();
  if (!user || !commentId) return;
  const adminMode = Boolean(asAdmin && isCurrentUserAdmin());
  openConfirmActionModal({
    title: adminMode ? tr("Hapus Komentar (Admin)?", "Delete Comment (Admin)?") : tr("Hapus Komentar?", "Delete Comment?"),
    subtitle: tr("Komentar yang dihapus tidak dapat dipulihkan.", "Deleted comments cannot be restored."),
    message: adminMode
      ? tr("Yakin ingin menghapus komentar pengguna ini sebagai Admin? Pemilik komentar akan diberi tahu.", "Delete this user's comment as Admin? The author will be notified.")
      : tr("Yakin ingin menghapus komentarmu ini?", "Are you sure you want to delete your comment?"),
    confirmLabel: tr("Ya, Hapus", "Yes, Delete"),
    danger: true,
    onConfirm: () => executeDeleteComment(commentId, adminMode),
  });
}

async function executeDeleteComment(commentId, adminMode = false) {
  const user = requireAuthOrPrompt();
  if (!user || !commentId) return;
  const targetComment = SB_POST_COMMENTS.find((c) => String(c.id) === String(commentId)) || null;
  try {
    let query = SB.from("post_comments").delete().eq("id", commentId);
    if (!adminMode) query = query.eq("user_id", user.id);
    const { error } = await query;
    if (error) throw error;
    if (adminMode && targetComment) {
      await logAdminAudit({
        action: "delete_comment",
        targetUserId: targetComment.user_id || null,
        targetType: "comment",
        targetId: String(commentId),
        reason: tr("Komentar dihapus oleh Admin", "Comment removed by Admin"),
        meta: { content_preview: String(targetComment.content || "").slice(0, 120) },
      });
      if (targetComment.user_id && targetComment.user_id !== user.id) {
        await pushNotification({
          targetUserId: targetComment.user_id,
          type: "admin_notice",
          title: tr("Komentarmu dihapus oleh Admin credo*", "Your comment was removed by credo* Admin"),
          body: String(targetComment.content || "").slice(0, 100),
          refId: targetComment.showcase_id || "",
        });
      }
    }
    await syncSupabaseData();
    toast(adminMode ? tr("Komentar dihapus oleh Admin.", "Comment deleted by Admin.") : tr("Komentar dihapus.", "Comment deleted."));
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

function shareStory(postId) {
  const url = `${window.location.origin}/?post=${encodeURIComponent(postId)}`;
  navigator.clipboard?.writeText(url).catch(() => {});
  toast(tr("Tautan postingan disalin! Buka untuk melihat halaman khusus postingan ini.", "Post link copied! Open it to view this dedicated post page."));
}

/* ==================== SUPABASE SHOWCASE SAVE (SCALED XP + ANTI-FARM + CO-AUTHORS + SUB-KATEGORI + VIDEO + EMBED) ==================== */
async function saveShowcaseToSupabase({
  title,
  category,
  sub_category = "",
  story,
  cover_url = "",
  video_url = "",
  media_items = [],
  attached_files = [],
  attached_showcase_id = "",
  difficulty = "Normal",
  project_url = "",
  co_authors = [],
}) {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk menyimpan karya ke Showcase.", "Sign in first to save work to Showcase."));
  if (!user) return false;

  const cleanStory = String(story || "").trim();
  const cleanTitle = String(title || "").trim() || (cleanStory.split(/\r?\n/)[0] || "Update Progres").slice(0, 60);
  const cleanUrl = normalizeProjectUrl(project_url);
  const diffMeta = getDifficultyMeta(difficulty);

  // Content & NSFW moderation check on post title + story before saving
  const modCheck = await moderateContentBeforePublish({
    text: `${cleanTitle}\n${cleanStory}`,
    context: "post",
  });

  // Gabungkan & rapikan daftar media visual (Cover + maks. 12 foto tambahan / video singkat) + file pendukung
  const cleanMedia = [];
  const seenUrls = new Set();
  const pushVisual = (m) => {
    const norm = normalizeMediaItem(m);
    if (!norm || norm.type === "file" || seenUrls.has(norm.url) || cleanMedia.length >= MAX_MEDIA_ITEMS + 1) return;
    seenUrls.add(norm.url);
    cleanMedia.push(norm);
  };
  if (Array.isArray(media_items)) media_items.forEach(pushVisual);
  if (cover_url) pushVisual({ type: isVideoUrl(cover_url) ? "video" : "image", url: cover_url });
  if (video_url) pushVisual({ type: "video", url: video_url });

  const cleanFiles = [];
  if (Array.isArray(attached_files)) {
    attached_files.forEach((f) => {
      const norm = normalizeMediaItem(f);
      if (!norm || seenUrls.has(norm.url)) return;
      seenUrls.add(norm.url);
      cleanFiles.push(norm);
    });
  }
  const workTypeMeta = Array.isArray(media_items)
    ? media_items.find((m) => m && typeof m === "object" && m.type === "work_type" && m.value === "dummy")
    : null;
  const allPackedItems = [...cleanMedia, ...cleanFiles, ...(workTypeMeta ? [{ type: "work_type", value: "dummy" }] : [])];

  const primaryImage = cleanMedia.find((m) => m.type === "image")?.url || "";
  const primaryVideo = cleanMedia.find((m) => m.type === "video")?.url || "";
  const hasAnyMedia = cleanMedia.length > 0;

  if (diffMeta.id === "Hard") {
    if (cleanStory.length < 80) {
      throw new Error(`Hard butuh cerita min. 80 karakter (saat ini ${cleanStory.length}).`);
    }
    if (!hasAnyMedia && !cleanUrl && !cleanFiles.length) {
      throw new Error("Hard wajib lampirkan foto/video atau link.");
    }
  } else if (diffMeta.id === "Very Hard") {
    if (cleanStory.length < 120) {
      throw new Error(`Very Hard butuh cerita min. 120 karakter (saat ini ${cleanStory.length}).`);
    }
    if (!hasAnyMedia) {
      throw new Error("Very Hard wajib lampirkan foto/video karya.");
    }
    if (!cleanUrl && !cleanFiles.length) {
      throw new Error("Very Hard wajib sertakan link atau file proyek.");
    }
  }

  // Snapshot unlocked titles BEFORE upload so we can notify newly unlocked titles
  const beforeStats = getUserProgressStats(user.id);
  const unlockedBefore = new Set(
    _SAFE_TITLE_CATALOG.filter((t) => evaluateTitle(t, user.id, beforeStats).unlocked).map((t) => t.id)
  );

  const cleanCoAuthors = Array.isArray(co_authors)
    ? co_authors.filter(Boolean)
    : parseCoAuthors(co_authors, STATE.user?.raw_username || "");

  const row = {
    user_id: user.id,
    title: cleanTitle,
    category: String(category || "").trim() || "Cerita Harian",
    sub_category: String(sub_category || "").trim(),
    story: cleanStory,
    cover_url: primaryImage || "",
    video_url: primaryVideo || "",
    media_items: allPackedItems,
    attached_showcase_id: attached_showcase_id || "",
    difficulty: diffMeta.id,
    xp_earned: diffMeta.xp,
    project_url: cleanUrl,
    co_authors: cleanCoAuthors,
  };

  let { data: insertedRows, error: insErr } = await SB.from("showcases").insert(row).select("id");
  if (insErr && String(insErr.message || "").includes("media_items")) {
    delete row.media_items;
    if (allPackedItems.length > 1 || cleanFiles.length > 0) {
      row.cover_url = JSON.stringify(allPackedItems);
    }
    ({ data: insertedRows, error: insErr } = await SB.from("showcases").insert(row).select("id"));
  }
  if (insErr && (String(insErr.message || "").includes("video_url") || String(insErr.message || "").includes("attached_showcase_id"))) {
    if (allPackedItems.length > 1 || cleanFiles.length > 0) {
      row.cover_url = JSON.stringify(allPackedItems);
    } else if (row.video_url && !row.cover_url) {
      row.cover_url = row.video_url;
    }
    delete row.video_url;
    delete row.attached_showcase_id;
    ({ data: insertedRows, error: insErr } = await SB.from("showcases").insert(row).select("id"));
  }
  if (insErr && String(insErr.message || "").includes("sub_category")) {
    delete row.sub_category;
    ({ data: insertedRows, error: insErr } = await SB.from("showcases").insert(row).select("id"));
  }
  if (insErr && (String(insErr.message || "").includes("project_url") || String(insErr.message || "").includes("co_authors"))) {
    delete row.project_url;
    delete row.co_authors;
    ({ data: insertedRows, error: insErr } = await SB.from("showcases").insert(row).select("id"));
  }
  if (insErr && (String(insErr.message || "").includes("difficulty") || String(insErr.message || "").includes("xp_earned"))) {
    delete row.difficulty;
    delete row.xp_earned;
    ({ data: insertedRows, error: insErr } = await SB.from("showcases").insert(row).select("id"));
  }
  if (insErr) throw insErr;

  const newShowcaseId = insertedRows?.[0]?.id || "";
  if (modCheck?.flagged && newShowcaseId) {
    await autoFlagContentToAdmin({
      targetType: "showcase",
      targetId: newShowcaseId,
      category: modCheck.category,
      reason: modCheck.reason,
    });
  }
  const xpRes = await addXpToProfile(user.id, diffMeta.xp);
  await syncSupabaseData();

  // Notify tagged co-authors & @mentioned users
  const notifiedUserIds = new Set();
  if (cleanCoAuthors.length) {
    cleanCoAuthors.forEach((handle) => {
      const target = SB_PROFILES.find((p) => String(p.username || "").toLowerCase() === String(handle).toLowerCase());
      if (target && target.id !== user.id) {
        notifiedUserIds.add(target.id);
        pushNotification({
          targetUserId: target.id,
          type: "coauthor",
          title: `${STATE.user.name} menandaimu sebagai Co-Author`,
          body: `Karya "${cleanTitle}" sekarang muncul di Showcase profilmu.`,
          refId: newShowcaseId,
        });
      }
    });
  }
  extractMentionedUsers(cleanStory, user.id).forEach((target) => {
    if (notifiedUserIds.has(target.id)) return;
    notifiedUserIds.add(target.id);
    pushNotification({
      targetUserId: target.id,
      type: "mention",
      title: category === "Cerita Harian"
        ? `${STATE.user.name} menyebutmu di Beranda`
        : `${STATE.user.name} menyebutmu di "${cleanTitle}"`,
      body: cleanStory.slice(0, 120),
      refId: newShowcaseId,
    });
  });

  // Detect newly unlocked titles!
  const afterStats = getUserProgressStats(user.id);
  const newlyUnlocked = _SAFE_TITLE_CATALOG.filter(
    (t) => !unlockedBefore.has(t.id) && evaluateTitle(t, user.id, afterStats).unlocked
  );
  if (newlyUnlocked.length) {
    const first = newlyUnlocked[0];
    pushNotification({
      targetUserId: user.id,
      type: "title_unlock",
      title: `Title Baru Terbuka: ${first.name} [${first.rarity.toUpperCase()}]!`,
      body:
        newlyUnlocked.length > 1
          ? `Selamat! Kamu membuka ${newlyUnlocked.length} Title baru sekaligus. Klik untuk memasang gelarmu.`
          : `Selamat! Kamu berhasil menyelesaikan misi gelar ${first.name}. Klik untuk memasangnya di profil.`,
      refId: first.id,
    });
    setTimeout(() => {
      toast(
        newlyUnlocked.length > 1
          ? tr(`${newlyUnlocked.length} Title baru terbuka (termasuk "${first.name}").`, `${newlyUnlocked.length} new Titles unlocked (including "${first.name}").`)
          : tr(`Title baru terbuka: "${first.name}".`, `New Title unlocked: "${first.name}".`)
      );
    }, 900);
  }

  return xpRes;
}

async function submitQuickShowcase(e) {
  e.preventDefault();
  hideMentionPopover();
  const story = (document.getElementById("quickStoryText")?.value || UI.quickText || "").trim();
  const projectUrl = (document.getElementById("quickProjectUrl")?.value || UI.quickLink || "").trim();
  const quickMedia = UI.pendingQuickMedia.slice(0, MAX_MEDIA_ITEMS);
  if (!story && !projectUrl && !UI.quickAttachedShowcaseId && !quickMedia.length) {
    toast(tr("Tulis teks, unggah foto, tempel link, atau sematkan Showcase terlebih dahulu.", "Write a note, upload a photo, paste a link, or attach a Showcase first."));
    return;
  }
  const btn = document.getElementById("quickSubmitBtn");
  setButtonLoading(btn, true, tr("Memposting...", "Posting..."));
  startGlobalLoading();
  try {
    const xpRes = await saveShowcaseToSupabase({
      title: "",
      category: "Cerita Harian",
      story: story || (quickMedia.length ? tr("Membagikan foto progres terbaru.", "Sharing a recent progress photo.") : tr("Membagikan progres terbaru.", "Sharing a recent update.")),
      media_items: quickMedia,
      attached_showcase_id: UI.quickAttachedShowcaseId || "",
      difficulty: "Easy",
      project_url: projectUrl,
    });
    if (!xpRes) {
      setButtonLoading(btn, false);
      return;
    }
    UI.quickText = "";
    UI.quickShowLink = false;
    UI.quickLink = "";
    UI.quickShowPortfolioPicker = false;
    UI.quickAttachedShowcaseId = "";
    UI.pendingQuickMedia = [];
    syncLegacyPendingMedia("quick");
    toast(formatPostActionToast(tr(`Postingan terbit! +${xpRes.xpAdded} XP`, `Post published! +${xpRes.xpAdded} XP`), xpRes, CURRENT_SESSION?.user?.id));
    renderApp();
    if (xpRes.leveledUp) showLevelUpModal(xpRes, tr("Beranda", "Home"));
  } catch (err) {
    toast(friendlyErrorMessage(err));
    setButtonLoading(btn, false);
  } finally {
    stopGlobalLoading();
  }
}

/* ==================== 2. PROFIL (TANPA LOKASI, TANPA JUMLAH KARYA/SERTIFIKAT) ==================== */
function renderProfile() {
  const isOther = Boolean(UI.viewingUserId && UI.viewingUserId !== CURRENT_SESSION?.user?.id);
  let targetProfile = STATE.user;
  if (isOther) {
    const row = SB_PROFILES.find((p) => p.id === UI.viewingUserId);
    targetProfile = row ? mapProfileRow(row) : defaultGuestUser();
  }
  const u = targetProfile;
  const targetId = u.id;
  const streakMeta = getStreakMeta(u.streak);
  const myHandleLower = String(u.raw_username || "").toLowerCase();

  const userShowcases = targetId
    ? SB_SHOWCASES.filter(
        (s) =>
          isShowcaseWork(s) &&
          isVisibleInShowcase(s) &&
          (s.user_id === targetId ||
            (myHandleLower && Array.isArray(s.co_authors) && s.co_authors.some((ca) => String(ca).toLowerCase() === myHandleLower)))
      )
    : [];
  const userCerts = targetId ? SB_CERTIFICATES.filter((c) => c.user_id === targetId) : [];
  const userLogs = targetId ? SB_DAILY_LOGS.filter((l) => l.user_id === targetId) : [];
  const followingCount = targetId ? SB_FOLLOWS.filter((f) => f.follower_id === targetId).length : 0;
  const followersCount = targetId ? SB_FOLLOWS.filter((f) => f.following_id === targetId).length : 0;
  const likesCount = targetId ? SB_PROFILE_LIKES.filter((l) => l.target_user_id === targetId).length : 0;

  const myId = CURRENT_SESSION?.user?.id;
  const isFollowing = Boolean(myId && targetId && SB_FOLLOWS.some((f) => f.follower_id === myId && f.following_id === targetId));
  const isLiked = Boolean(myId && targetId && SB_PROFILE_LIKES.some((l) => l.liker_id === myId && l.target_user_id === targetId));

  let subContent = "";
  if (UI.profileSubTab === "showcase") {
    subContent = renderShowcaseFlow(userShowcases, isOther, targetId);
  } else if (UI.profileSubTab === "sertifikat") {
    const uploadCertHeader = !isOther
      ? `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
           <span class="mono-tag">${tr("DAFTAR SERTIFIKAT", "CERTIFICATES LIST")}</span>
           <button class="btn-lime" onclick="openCertificateModal()">${icon("upload")}<span>${tr("Upload Sertifikat", "Upload Certificate")}</span></button>
         </div>`
      : "";

    const certCatCounts = new Map();
    userCerts.forEach((c) => {
      const { category } = resolveCertCategory(c);
      if (category) certCatCounts.set(category, (certCatCounts.get(category) || 0) + 1);
    });
    if (UI.activeCertCategory && !certCatCounts.has(UI.activeCertCategory)) {
      UI.activeCertCategory = null;
    }

    const certFilterBar =
      certCatCounts.size > 0
        ? `<div class="filter-row cert-filter-row" style="margin-bottom:12px;">
             <button type="button" class="filter-pill ${!UI.activeCertCategory ? "active" : ""}" onclick="setCertCategoryFilter('')">${tr("Semua", "All")} (${userCerts.length})</button>
             ${Array.from(certCatCounts.entries())
               .map(
                 ([cat, cnt]) =>
                   `<button type="button" class="filter-pill ${UI.activeCertCategory === cat ? "active" : ""}" onclick="setCertCategoryFilter('${esc(cat)}')">${esc(tCat(cat))} (${cnt})</button>`
               )
               .join("")}
           </div>`
        : "";

    const filteredCerts = UI.activeCertCategory
      ? userCerts.filter((c) => resolveCertCategory(c).category === UI.activeCertCategory)
      : userCerts;

    const certListHtml = filteredCerts.length
      ? `<div class="cert-list">
          ${filteredCerts
            .map((c) => {
              const cMeta = resolveCertCategory(c);
              const isPdf = isPdfCertificateUrl(c.image_url);
              const thumbHtml = c.image_url
                ? isPdf
                  ? `<button type="button" class="cert-thumb cert-thumb-pdf" onclick="openCertPreview('${c.id}')" title="${tr("Lihat PDF sertifikat", "View PDF certificate")}">
                       ${icon("fileText")}
                       <span>PDF</span>
                     </button>`
                  : `<img class="cert-thumb" src="${esc(c.image_url)}" alt="${esc(c.title)}" onclick="openCertPreview('${c.id}')" style="cursor:pointer;" />`
                : "";
              return `
            <div class="cert-item">
              <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                ${thumbHtml}
                <div style="min-width:0;">
                  <div style="font-weight:700;font-size:14.5px;">${esc(c.title)}</div>
                  <div class="muted-sub">${esc(c.issuer)}${c.issue_date ? ` · ${esc(c.issue_date)}` : ""}${c.credential_id ? ` · ID: <span style="font-family:'JetBrains Mono',monospace;">${esc(c.credential_id)}</span>` : ""}</div>
                  ${
                    cMeta.category
                      ? `<div class="chips-row" style="margin-top:6px;">
                           <span class="cat-pill">${esc(tCat(cMeta.category))}${esc(subsSuffix(cMeta.sub_category))}</span>
                         </div>`
                      : ""
                  }
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                ${c.image_url ? `<button class="btn-ghost" style="padding:6px 10px;font-size:12px;" onclick="openCertPreview('${c.id}')">${isPdf ? tr("Buka PDF", "Open PDF") : tr("Lihat", "View")}</button>` : ""}
                ${!isOther ? `<button class="icon-btn" title="${tr("Hapus sertifikat", "Delete certificate")}" onclick="deleteCertificate('${c.id}')">${icon("x")}</button>` : ""}
              </div>
            </div>
          `;
            })
            .join("")}
        </div>`
      : `<div class="card">
           <p style="margin:0;font-weight:700;">${tr("Belum ada sertifikat", "No certificates yet")}${UI.activeCertCategory ? ` ${tr("di kategori", "in")} ${esc(tCat(UI.activeCertCategory))}` : ""}.</p>
           <p class="muted-sub">${isOther ? tr("Pengguna ini belum mengunggah sertifikat.", "This user hasn't uploaded any certificates yet.") : tr("Klik tombol Upload Sertifikat di atas untuk menambahkan gambar atau PDF sertifikatmu.", "Click Upload Certificate above to add your certificate image or PDF.")}</p>
         </div>`;

    subContent = `${uploadCertHeader}${certFilterBar}${certListHtml}`;
  } else {
    subContent = userLogs.length
      ? `
      <div class="log-timeline">
        ${userLogs
          .map((l) => {
            const catMeta = resolveLogCategory(l);
            return `
          <div class="log-item">
            <div style="min-width:0;">
              <div style="font-weight:700;font-size:14px;">${esc(l.title)}</div>
              <div class="muted-sub" style="margin-top:3px;">${esc(l.summary)}</div>
              <div class="chips-row" style="margin-top:6px;">
                <span class="post-time">${esc(formatTimeAgo(l.created_at))}</span>
                ${
                  catMeta.category
                    ? `<span class="cat-pill">${esc(tCat(catMeta.category))}${esc(subsSuffix(catMeta.sub_category))}</span>`
                    : ""
                }
                ${(l.tags || []).map((tg) => `<span class="file-ext-pill">#${esc(tg)}</span>`).join("")}
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
              <span class="lime-pill">+${l.xp_awarded || 15} XP</span>
              ${!isOther ? `<button class="icon-btn" title="${tr("Hapus log", "Delete log")}" onclick="deleteDailyLog('${l.id}')">${icon("trash")}</button>` : ""}
            </div>
          </div>
        `;
          })
          .join("")}
      </div>
    `
      : `<div class="card">
           <p style="margin:0;font-weight:700;">${tr("Belum ada Daily Logs.", "No Daily Logs yet.")}</p>
           <p class="muted-sub">${isOther ? tr("Pengguna ini belum mencatat Daily Log.", "This user hasn't recorded any Daily Logs yet.") : tr("Ceritakan aktivitasmu di menu <strong>Diary</strong> agar AI merangkumnya ke Daily Logs!", "Share your daily activity in <strong>Diary</strong> so AI summarizes it into Daily Logs!")}</p>
         </div>`;
  }

  const topActionButtons = isOther
    ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">
         <button class="btn-ghost ${isLiked ? "active-state" : ""}" onclick="toggleLikeProfile('${esc(targetId)}')">
           ${icon("heart")}
           <span>${isLiked ? tr("Disukai", "Liked") : tr("Suka", "Like")} (${likesCount})</span>
         </button>
         <button class="${isFollowing ? "btn-ghost active-state" : "btn-lime"}" onclick="toggleFollowUser('${esc(targetId)}')">
           ${isFollowing ? icon("check") : icon("plus")}
           <span>${isFollowing ? tr("Mengikuti", "Following") : tr("Ikuti", "Follow")}</span>
         </button>
       </div>`
    : `<div class="profile-menu-wrap" id="profileMenuWrap">
         <button type="button" class="icon-btn profile-hamburger-btn" id="profileMenuBtn" onclick="toggleProfileMenu(event)" aria-label="${tr("Menu Profil", "Profile Menu")}" aria-haspopup="menu" aria-expanded="false" title="${tr("Menu Profil", "Profile Menu")}">
           ${icon("menu")}
         </button>
         <div class="profile-hamburger-menu" id="profileHamburgerMenu" role="menu">
           <button type="button" class="profile-menu-item" role="menuitem" onclick="closeProfileMenu(); openEditProfileModal()">
             ${icon("edit")}
             <span>${tr("Edit Profile", "Edit Profile")}</span>
           </button>
           <button type="button" class="profile-menu-item" role="menuitem" onclick="startEditShowcaseTiles()">
             ${icon("sliders")}
             <span>${tr("Edit Tile", "Edit Tiles")}</span>
           </button>
           <button type="button" class="profile-menu-item" role="menuitem" onclick="closeProfileMenu(); switchTab('titles')">
             ${icon("award")}
             <span>Title</span>
           </button>
           <button type="button" class="profile-menu-item" id="profileMenuGuideItem" role="menuitem" onclick="closeProfileMenu(); switchTab('guide')">
             ${icon("book")}
             <span>Guide</span>
           </button>
           <button type="button" class="profile-menu-item" role="menuitem" onclick="closeProfileMenu(); openPersonalStatsModal()">
             ${icon("barChart")}
             <span>${tr("Statistik", "Statistics")}</span>
           </button>
           <button type="button" class="profile-menu-item" id="profileMenuImportCvItem" role="menuitem" onclick="closeProfileMenu(); openCvImportModal()">
             ${icon("upload")}
             <span>${tr("Impor CV (PDF)", "Import CV (PDF)")}</span>
           </button>
           <button type="button" class="profile-menu-item" role="menuitem" onclick="closeProfileMenu(); openExportProfileModal('${esc(targetId || "")}')">
             ${icon("download")}
             <span>${tr("Ekspor Portofolio", "Export Portfolio")}</span>
           </button>
           <button type="button" class="profile-menu-item" id="profileMenuThemeItem" role="menuitem" onclick="toggleTheme(); renderApp();">
             ${icon((document.documentElement.getAttribute("data-theme") || "dark") === "dark" ? "sun" : "moon")}
             <span style="flex:1;">${(document.documentElement.getAttribute("data-theme") || "dark") === "dark" ? tr("Mode Terang", "Light Mode") : tr("Mode Gelap", "Dark Mode")}</span>
             <span class="profile-menu-badge">${(document.documentElement.getAttribute("data-theme") || "dark") === "dark" ? "DARK" : "LIGHT"}</span>
           </button>
           <button type="button" class="profile-menu-item" role="menuitem" onclick="openSettingsModal()">
             ${icon("settings")}
             <span style="flex:1;">${tr("Pengaturan", "Settings")}</span>
             <span class="profile-menu-badge">${getLang().toUpperCase()}</span>
           </button>
           <div class="profile-menu-divider" role="separator"></div>
           <a class="profile-menu-item support" role="menuitem" href="${CREDO_TRAKTEER_URL}" target="_blank" rel="noopener noreferrer" onclick="closeProfileMenu()">
             ${icon("heart")}
             <span>${tr("Dukung credo*", "Support credo*")}</span>
           </a>
           <a class="profile-menu-item" role="menuitem" href="mailto:${CREDO_CONTACT_EMAIL}?subject=${encodeURIComponent("Feedback credo*")}" onclick="closeProfileMenu()">
             ${icon("mail")}
             <span>${tr("Kirim Masukan", "Send Feedback")}</span>
           </a>
           <div class="profile-menu-divider" role="separator"></div>
           <button type="button" class="profile-menu-item danger" role="menuitem" onclick="closeProfileMenu(); logoutSession()">
             ${icon("logOut")}
             <span>${tr("Keluar", "Log Out")}</span>
           </button>
         </div>
       </div>`;

  const hasAnyTitle = Boolean(u.pro_title || u.life_title);
  const titleSectionHtml = hasAnyTitle
    ? `<div class="badges-inline" style="margin-top:8px;">
         ${renderTitleBadge(u.pro_title)}
         ${renderTitleBadge(u.life_title)}
         ${!isOther && (!u.pro_title || !u.life_title) ? `<button class="empty-title-hint-btn" style="margin-top:0;" onclick="switchTab('titles')" title="${tr("Lihat cara membuka gelar lainnya", "See how to unlock more titles")}">${icon("alertCircle")}<span>${tr("Lengkapi gelar", "Equip more titles")}</span></button>` : ""}
       </div>`
    : `<button class="empty-title-hint-btn" onclick="switchTab('titles')" title="${tr("Klik untuk melihat petunjuk mendapatkan Title", "Click to see how to earn Titles")}">
         ${icon("alertCircle")}
         <span>${tr("Belum ada gelar · Lihat cara mendapatkan Title", "No title yet · See how to earn Titles")}</span>
       </button>`;

  const ownAnalytics = !isOther && targetId ? computePersonalAnalytics(targetId) : null;
  const profileDirectionHtml =
    ownAnalytics && ownAnalytics.totalActivities >= 2 && ownAnalytics.archetype?.ready
      ? `<button type="button" class="profile-direction-strip" onclick="openPersonalStatsModal()" title="${tr("Buka Peta Arah & Statistik Pribadi", "Open Direction Map & Personal Stats")}">
           <span class="profile-direction-left">
             ${icon("compass")}
             <span class="profile-direction-label">${tr("Peta Arah", "Direction")}</span>
             <strong class="profile-direction-value">${esc(ownAnalytics.archetype.label)}</strong>
             ${
               ownAnalytics.categoryBreakdown[0]
                 ? `<span class="profile-direction-meta">· ${tr("Dominan", "Top")} ${esc(tCat(ownAnalytics.categoryBreakdown[0].category))} (${ownAnalytics.categoryBreakdown[0].pct}%)</span>`
                 : ""
             }
           </span>
           <span class="profile-direction-cta">${tr("Statistik", "Statistics")} ${icon("arrowRight")}</span>
         </button>`
      : "";

  return `
    ${
      isOther
        ? `<div style="margin-bottom:12px;">
             <button class="btn-ghost" onclick="openOwnProfile()">${icon("arrowLeft")}<span>${tr("Kembali ke Profilku", "Back to My Profile")}</span></button>
           </div>`
        : ""
    }

    <section class="card profile-hero">
      ${
        UI.recruiterView
          ? `<div class="recruiter-view-banner">
               <span><strong>${tr("Mode Rekruter", "Recruiter View")}</strong> · ${tr("Menampilkan rekam jejak Profesional saja.", "Showing Professional track only.")}</span>
               <button type="button" class="btn-ghost" style="padding:4px 9px;font-size:11.5px;" onclick="UI.recruiterView=false;renderApp();">${tr("Keluar", "Exit")}</button>
             </div>`
          : ""
      }
      <div class="profile-top-row ${isOther ? "has-other-actions" : "has-menu-btn"}">
        <div class="profile-identity">
          <button type="button" class="profile-avatar-trigger" id="profileAvatarTrigger" onclick="openProfilePhotoLightbox('${esc(u.id || "")}')" title="${tr("Lihat foto profil", "View profile photo")}" aria-label="${tr("Lihat foto profil", "View profile photo")}">
            ${renderAvatar(u.avatar, u.streak, "avatar-lg", u.avatar_url)}
            <span class="avatar-zoom-badge" aria-hidden="true">${icon("maximize")}</span>
          </button>
          <div class="profile-identity-text">
            <h1 class="profile-name">
              ${esc(u.name)}
              ${u.is_banned ? `<span class="admin-status-pill is-banned" style="margin-left:6px;vertical-align:middle;">${tr("DIBLOKIR", "BANNED")}</span>` : ""}
            </h1>
            <div class="profile-sub">${esc(u.handle)}</div>
            ${titleSectionHtml}
          </div>
        </div>
        ${topActionButtons}
      </div>
      ${
        isOther && isCurrentUserAdmin() && targetId
          ? `<div class="admin-inline-bar">
               <div class="admin-inline-meta">
                 <span class="admin-role-pill">ADMIN</span>
                 <span>${u.is_banned ? tr(`Akun diblokir (${u.banned_reason || "tanpa alasan"})`, `Account suspended (${u.banned_reason || "no reason"})`) : tr("Status: Aktif", "Status: Active")} · ${u.warning_count || 0} ${tr("peringatan", "warnings")}</span>
               </div>
               <div class="admin-inline-actions">
                 <button type="button" class="btn-ghost admin-btn-warn" onclick="openAdminWarnModal('${esc(targetId)}')">${icon("alertCircle")}<span>${tr("Peringatkan", "Warn")}</span></button>
                 ${
                   u.is_banned
                     ? `<button type="button" class="btn-ghost admin-btn-safe" onclick="adminQuickUnbanUser('${esc(targetId)}')">${icon("check")}<span>${tr("Buka Blokir", "Unban")}</span></button>`
                     : `<button type="button" class="btn-danger-solid" style="padding:6px 11px;font-size:12px;" onclick="openAdminBanModal('${esc(targetId)}')">${icon("ban")}<span>${tr("Blokir User", "Ban User")}</span></button>`
                 }
               </div>
             </div>`
          : ""
      }

      <p class="profile-bio">${esc(u.bio || (isOther ? tr("Belum menuliskan bio.", "No bio yet.") : tr("Belum ada bio. Buka menu Profil → Edit Profile untuk menceritakan dirimu.", "No bio yet. Open Profile Menu → Edit Profile to tell your story.")))}</p>

      <div class="chips-row">
        ${u.email ? `<a class="info-chip" href="mailto:${esc(u.email)}">${icon("mail")}<span>${esc(u.email)}</span></a>` : ""}
        ${safeExternalHref(u.website) ? `<a class="info-chip" href="${esc(safeExternalHref(u.website))}" target="_blank" rel="noopener noreferrer">${icon("globe")}<span>${esc(u.website)}</span></a>` : ""}
        <span class="info-chip info-chip-streak ${u.streak_lit ? "streak-lit" : "streak-off"}">${icon("flame")}<span>${u.streak} ${tr("hari", "days")}${u.streak_lit ? "" : ` · ${tr("padam", "off")}`}</span></span>
      </div>

      ${renderProfileSocialLinksHtml(u, isOther)}

      ${profileDirectionHtml}

      <div class="profile-stats">
        <strong>${followingCount}</strong> following ·
        <strong>${followersCount}</strong> followers ·
        <span class="profile-stat-likes">${icon("heart")}<strong>${likesCount}</strong> ${tr("suka", "likes")}</span>
      </div>

      <div class="profile-utility-row">
        <button class="btn-ghost" onclick="shareProfileLink('${esc(u.raw_username || "")}')">
          ${icon("share")}
          <span>${tr("Bagikan Profil", "Share Profile")}</span>
        </button>
        ${
          isOther
            ? `<button class="btn-ghost" onclick="openExportProfileModal('${esc(targetId || "")}')">
                 ${icon("download")}
                 <span>${tr("Ekspor Portofolio", "Export Portfolio")}</span>
               </button>`
            : ""
        }
      </div>
    </section>

    <div class="profile-tabs" role="tablist" aria-label="${tr("Bagian Profil", "Profile Sections")}">
      <button type="button" class="profile-tab-btn ${UI.profileSubTab === "showcase" ? "active" : ""}" onclick="setProfileSubTab('showcase')">Showcase</button>
      <button type="button" class="profile-tab-btn ${UI.profileSubTab === "sertifikat" ? "active" : ""}" onclick="setProfileSubTab('sertifikat')">${tr("Sertifikat", "Certificates")}</button>
      <button type="button" class="profile-tab-btn ${UI.profileSubTab === "logs" ? "active" : ""}" onclick="setProfileSubTab('logs')">Daily Logs</button>
    </div>

    ${subContent}
  `;
}

function renderProfileSocialLinksHtml(u, isOther) {
  const socials = [
    { key: "instagram", label: "Instagram", href: normalizeSocialUrl("instagram", u.instagram_url), raw: u.instagram_url, inputId: "epInstagram" },
    { key: "github", label: "GitHub", href: normalizeSocialUrl("github", u.github_url), raw: u.github_url, inputId: "epGithub" },
    { key: "linkedin", label: "LinkedIn", href: normalizeSocialUrl("linkedin", u.linkedin_url), raw: u.linkedin_url, inputId: "epLinkedin" },
  ];
  const filled = socials.filter((s) => Boolean(s.href));
  if (isOther && !filled.length) return "";

  const items = (isOther ? filled : socials)
    .map((s) => {
      if (s.href) {
        return `<a class="profile-social-btn active social-${s.key}" href="${esc(s.href)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)} · ${esc(s.raw || s.href)}" aria-label="${esc(s.label)}">${icon(s.key)}</a>`;
      }
      return `<button type="button" class="profile-social-btn empty social-${s.key}" onclick="openEditProfileModal('${s.inputId}')" title="${tr(`Tambahkan ${s.label}`, `Add ${s.label}`)}" aria-label="${tr(`Tambahkan ${s.label}`, `Add ${s.label}`)}">${icon(s.key)}</button>`;
    })
    .join("");

  return `<div class="profile-social-row" aria-label="${tr("Tautan Sosial Media", "Social Media Links")}">${items}</div>`;
}

function openProfilePhotoLightbox(targetUserId) {
  const myId = CURRENT_SESSION?.user?.id || null;
  const isOwn = !targetUserId || (myId && targetUserId === myId);
  const targetRow = !isOwn && targetUserId ? SB_PROFILES.find((p) => p.id === targetUserId) : null;
  const u = targetRow ? mapProfileRow(targetRow) : STATE.user;
  const nameEl = document.getElementById("avatarLightboxName");
  const handleEl = document.getElementById("avatarLightboxHandle");
  const bodyEl = document.getElementById("avatarLightboxBody");
  if (!bodyEl) return;

  if (nameEl) nameEl.textContent = u.name || tr("Foto Profil", "Profile Photo");
  if (handleEl) handleEl.textContent = u.handle || "";

  if (u.avatar_url) {
    bodyEl.innerHTML = `
      <div class="avatar-lightbox-stage">
        <img src="${esc(u.avatar_url)}" alt="${esc(u.name)}" class="avatar-lightbox-img" />
      </div>
      <div class="modal-actions" style="margin-top:14px;">
        ${
          isOwn && CURRENT_SESSION?.user
            ? `<button type="button" class="btn-ghost" onclick="closeModal('avatarLightboxModal');openEditProfileModal()">${icon("camera")}<span>${tr("Ganti Foto", "Change Photo")}</span></button>`
            : ""
        }
        <button type="button" class="btn-lime" onclick="closeModal('avatarLightboxModal')">${tr("Tutup", "Close")}</button>
      </div>
    `;
  } else {
    bodyEl.innerHTML = `
      <div class="avatar-lightbox-empty">
        ${renderAvatar(u.avatar, u.streak, "avatar-xl", "")}
        <p class="muted-sub" style="margin:12px 0 0;text-align:center;">${tr("Belum ada foto profil yang diunggah.", "No profile photo uploaded yet.")}</p>
      </div>
      <div class="modal-actions" style="margin-top:14px;">
        ${
          isOwn && CURRENT_SESSION?.user
            ? `<button type="button" class="btn-lime" onclick="closeModal('avatarLightboxModal');openEditProfileModal()">${icon("camera")}<span>${tr("Unggah Foto Profil", "Upload Profile Photo")}</span></button>`
            : `<button type="button" class="btn-lime" onclick="closeModal('avatarLightboxModal')">${tr("Tutup", "Close")}</button>`
        }
      </div>
    `;
  }
  openModal("avatarLightboxModal");
  hydrateIcons();
}

function deleteDailyLog(logId) {
  const user = requireAuthOrPrompt();
  if (!user || !logId) return;
  openConfirmActionModal({
    title: tr("Hapus Daily Log?", "Delete Daily Log?"),
    subtitle: tr("Catatan progres yang dihapus tidak dapat dipulihkan.", "Deleted logs cannot be restored."),
    message: tr("Yakin ingin menghapus catatan Daily Log ini?", "Are you sure you want to delete this Daily Log entry?"),
    confirmLabel: tr("Ya, Hapus", "Yes, Delete"),
    danger: true,
    onConfirm: () => executeDeleteDailyLog(logId),
  });
}

async function executeDeleteDailyLog(logId) {
  const user = requireAuthOrPrompt();
  if (!user || !logId) return;
  try {
    const { error } = await SB.from("daily_logs").delete().eq("id", logId).eq("user_id", user.id);
    if (error) throw error;
    await syncSupabaseData();
    toast(tr("Daily Log dihapus.", "Daily Log deleted."));
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

async function toggleFollowUser(targetId) {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk mengikuti pengguna lain.", "Sign in first to follow other users."));
  if (!user || !targetId || user.id === targetId) return;
  const already = SB_FOLLOWS.some((f) => f.follower_id === user.id && f.following_id === targetId);
  try {
    if (already) {
      const { error } = await SB.from("follows").delete().eq("follower_id", user.id).eq("following_id", targetId);
      if (error) throw error;
      toast(tr("Berhenti mengikuti.", "Unfollowed."));
    } else {
      const { error } = await SB.from("follows").insert({ follower_id: user.id, following_id: targetId });
      if (error) throw error;
      pushNotification({
        targetUserId: targetId,
        type: "follow",
        title: `${STATE.user.name} mulai mengikutimu`,
        body: "Kunjungi profilnya untuk melihat karya terbaru.",
        refId: user.id,
      });
      toast(tr("Berhasil mengikuti!", "Now following!"));
    }
    await syncSupabaseData();
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

async function toggleLikeProfile(targetId) {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk menyukai profil pengguna lain.", "Sign in first to like a profile."));
  if (!user || !targetId || user.id === targetId) return;
  const already = SB_PROFILE_LIKES.some((l) => l.liker_id === user.id && l.target_user_id === targetId);
  try {
    if (already) {
      const { error } = await SB.from("profile_likes").delete().eq("liker_id", user.id).eq("target_user_id", targetId);
      if (error) throw error;
      toast(tr("Suka profil dibatalkan.", "Profile like removed."));
    } else {
      const { error } = await SB.from("profile_likes").insert({ liker_id: user.id, target_user_id: targetId });
      if (error) throw error;
      pushNotification({
        targetUserId: targetId,
        type: "profile_like",
        title: `${STATE.user.name} menyukai profilmu`,
        body: "Profil dan Showcase-mu makin menarik perhatian komunitas!",
        refId: user.id,
      });
      toast(tr("Kamu menyukai profil ini.", "You liked this profile."));
    }
    await syncSupabaseData();
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

function setShowcaseTrack(track) {
  UI.showcaseTrack = track === "life" ? "life" : "pro";
  UI.showcaseTrackExplicit = true;
  UI.activeShowcaseCategory = null;
  UI.activeShowcaseSubCategory = null;
  pushAppHistory();
  renderApp();
}

function renderShowcaseFlow(userShowcases, isOther = false, profileUserId = null) {
  if (!userShowcases.length) {
    return `
      <div class="card">
        <p style="margin:0;font-weight:700;">${tr("Showcase masih kosong.", "Your Showcase is empty.")}</p>
        <p class="muted-sub">${isOther ? tr("Pengguna ini belum mengunggah karya.", "This user hasn't uploaded any works yet.") : tr('Klik tombol <strong>Upload karya</strong> untuk memajang portofolio pertamamu!', 'Click <strong>Upload work</strong> to showcase your first project!')}</p>
        ${!isOther ? `<div style="margin-top:12px;"><button class="btn-lime" onclick="openCreateModal('portfolio')">${tr("+ Upload Karya Pertama", "+ Upload First Work")}</button></div>` : ""}
      </div>
    `;
  }

  const sortedAll = sortUserShowcases(userShowcases, profileUserId);
  const prefs = getShowcasePrefs(profileUserId);
  const pinnedSet = new Set(prefs.pinned);

  const proItems = sortedAll.filter((s) => isProfessionalCategory(s.category));
  const nonProItems = sortedAll.filter((s) => !isProfessionalCategory(s.category));

  if (!UI.showcaseTrackExplicit) {
    UI.showcaseTrack = proItems.length > 0 || nonProItems.length === 0 ? "pro" : "life";
  }
  const activeTrack = UI.showcaseTrack === "life" ? "life" : "pro";
  const trackItems = activeTrack === "pro" ? proItems : nonProItems;

  const trackTabsBar = `
    <div class="showcase-track-tabs" role="tablist" aria-label="${tr("Jenis Showcase", "Showcase Track")}">
      <button type="button" id="showcaseTrackProBtn" class="showcase-track-btn ${activeTrack === "pro" ? "active" : ""}" role="tab" aria-selected="${activeTrack === "pro" ? "true" : "false"}" onclick="setShowcaseTrack('pro')">
        ${icon("briefcase")}
        <span>${tr("Profesional", "Professional")}</span>
        <span class="showcase-track-count">${proItems.length}</span>
      </button>
      <button type="button" id="showcaseTrackLifeBtn" class="showcase-track-btn ${activeTrack === "life" ? "active" : ""}" role="tab" aria-selected="${activeTrack === "life" ? "true" : "false"}" onclick="setShowcaseTrack('life')">
        ${icon("sparkles")}
        <span>${tr("Non-Profesional", "Personal / Non-Pro")}</span>
        <span class="showcase-track-count">${nonProItems.length}</span>
      </button>
    </div>
  `;

  const catCounts = new Map();
  trackItems.forEach((s) => {
    const cat = s.category || "Lainnya";
    catCounts.set(cat, (catCounts.get(cat) || 0) + 1);
  });

  if (UI.activeShowcaseCategory && !catCounts.has(UI.activeShowcaseCategory)) {
    UI.activeShowcaseCategory = null;
    UI.activeShowcaseSubCategory = null;
  }

  const catItems = UI.activeShowcaseCategory
    ? trackItems.filter((s) => (s.category || "Lainnya") === UI.activeShowcaseCategory)
    : trackItems;

  const subCounts = new Map();
  if (UI.activeShowcaseCategory) {
    catItems.forEach((s) => {
      parseSubCategories(s.sub_category).forEach((sub) => {
        subCounts.set(sub, (subCounts.get(sub) || 0) + 1);
      });
    });
  }
  if (UI.activeShowcaseSubCategory && !subCounts.has(UI.activeShowcaseSubCategory)) {
    UI.activeShowcaseSubCategory = null;
  }

  const visibleItems = UI.activeShowcaseSubCategory
    ? catItems.filter((s) => parseSubCategories(s.sub_category).includes(UI.activeShowcaseSubCategory))
    : catItems;
  const visibleIds = visibleItems.map((x) => x.id);

  const categoryFilterBar = `
    ${trackTabsBar}
    <div class="showcase-toolbar-row">
      <div class="showcase-dropdowns">
        <select id="showcaseCatSelect" class="showcase-filter-select" aria-label="${tr("Filter kategori Showcase", "Filter Showcase category")}" onchange="setShowcaseCategoryFilter(this.value)">
          <option value="" ${!UI.activeShowcaseCategory ? "selected" : ""}>${activeTrack === "pro" ? tr("Semua Kategori Profesional", "All Professional Categories") : tr("Semua Kategori Non-Profesional", "All Personal Categories")} (${trackItems.length})</option>
          ${Array.from(catCounts.entries())
            .map(
              ([cat, cnt]) =>
                `<option value="${esc(cat)}" ${UI.activeShowcaseCategory === cat ? "selected" : ""}>${esc(tCat(cat))} (${cnt})</option>`
            )
            .join("")}
        </select>
        ${
          UI.activeShowcaseCategory && subCounts.size >= 2
            ? `<select id="showcaseSubCatSelect" class="showcase-filter-select" aria-label="${tr("Filter sub-kategori Showcase", "Filter Showcase sub-category")}" onchange="setShowcaseSubCategoryFilter(this.value)">
                 <option value="" ${!UI.activeShowcaseSubCategory ? "selected" : ""}>${tr("Semua Sub-Kategori", "All Sub-Categories")}</option>
                 ${Array.from(subCounts.entries())
                   .map(
                     ([sub, cnt]) =>
                       `<option value="${esc(sub)}" ${UI.activeShowcaseSubCategory === sub ? "selected" : ""}>${esc(tSub(sub))} (${cnt})</option>`
                   )
                   .join("")}
               </select>`
            : ""
        }
      </div>
      ${
        !isOther
          ? `<div class="showcase-owner-actions">
               ${
                 trackItems.length
                   ? `<button type="button" id="manageShowcaseBtn" class="btn-ghost ${UI.manageShowcaseMode ? "active-state" : ""}" onclick="toggleManageShowcase()">
                        ${icon("sliders")}
                        <span>${UI.manageShowcaseMode ? tr("Selesai", "Done") : tr("Edit Tile", "Edit Tiles")}</span>
                      </button>`
                   : ""
               }
               <button type="button" class="btn-lime" style="padding:7px 12px;font-size:12.5px;" onclick="openCreateModal()">
                 ${icon("plus")}
                 <span>${tr("Upload Karya", "Upload Work")}</span>
               </button>
             </div>`
          : ""
      }
    </div>
    ${!isOther ? `<input id="bentoQuickCoverCamera" type="file" accept="image/*" capture="environment" style="display:none;" onchange="handleQuickBentoCoverChange(event)" /><input id="bentoQuickCoverInput" type="file" accept="image/png,image/jpeg,image/webp" style="display:none;" onchange="handleQuickBentoCoverChange(event)" />` : ""}
  `;

  const bentoCardsHtml = visibleItems.length
    ? visibleItems
        .map((item, idx) => {
          const dm = getDifficultyMeta(item.difficulty);
          const isCoAuthored = Boolean(profileUserId && item.user_id !== profileUserId);
          const isPinned = pinnedSet.has(item.id);
          const gal = getMediaGallery(item);
          const files = getAttachedFiles(item);
          const customCover = prefs.covers[item.id] || "";
          const coverImg = customCover || gal.find((m) => m.type === "image")?.url || "";
          const firstVid = gal.find((m) => m.type === "video")?.url || "";

          const savedSize = prefs.sizes[item.id];
          const defaultSize =
            visibleItems.length === 1
              ? "2x2"
              : isPinned || idx === 0
                ? "2x2"
                : idx === 1
                  ? "1x2"
                  : "1x1";
          const size = ["1x1", "2x1", "1x2", "2x2"].includes(savedSize) ? savedSize : defaultSize;
          const sizeLabel = size.replace("x", "×");

          const metaBits = [];
          if (item.sub_category) metaBits.push(formatSubs(item.sub_category));
          if (gal.length > 1) metaBits.push(`${gal.length} media`);
          else if (firstVid) metaBits.push("Video");
          if (files.length) metaBits.push(`${files.length} file`);
          const metaLine = metaBits.join(" · ") || dm.label;

          const expMeta = getExperienceMeta(item);
          const isDummyProject = getWorkTypeMeta(item) === "dummy";
          const bgMediaHtml = coverImg
            ? `<img src="${esc(coverImg)}" alt="${esc(item.title)}" />`
            : firstVid
              ? `<video class="bento-video-bg" src="${esc(firstVid)}" muted playsinline preload="metadata"></video>`
              : expMeta
                ? `<div class="bento-exp-bg">
                     <div class="bento-exp-accent-bar"></div>
                     <div class="bento-exp-monogram">${esc(makeCompanyMonogram(expMeta.company, expMeta.role || item.title))}</div>
                   </div>`
                : "";
          const isExpEditorial = Boolean(!coverImg && !firstVid && expMeta);
          const cardDisplayTitle = expMeta?.role ? expMeta.role : (item.title || "Karya");

          const topBadges = `
            <div class="bento-top-row">
              <div class="bento-top-left">
                ${isPinned ? `<span class="pin-badge" title="Disematkan">${icon("pin")}<span>Utama</span></span>` : ""}
                ${expMeta ? `<span class="bento-exp-badge">${icon("briefcase")}<span>${esc(expMeta.period || tr("EXPERIENCE", "EXPERIENCE"))}</span></span>` : ""}
                ${isDummyProject ? `<span class="bento-dummy-badge">${tr("Case Study", "Case Study")}</span>` : ""}
                ${isCoAuthored ? `<span class="coauthor-badge">Co-Author</span>` : ""}
              </div>
              <div class="bento-top-right">
                ${
                  gal.length > 1
                    ? `<span class="bento-media-pill">${gal.length} media</span>`
                    : firstVid
                      ? `<span class="bento-media-pill">${icon("video")}<span>Video</span></span>`
                      : ""
                }
                ${files.length ? `<span class="bento-media-pill">${icon("paperclip")}<span>${files.length}</span></span>` : ""}
              </div>
            </div>
          `;

          if (UI.manageShowcaseMode && !isOther) {
            const visibleJson = esc(JSON.stringify(visibleIds));
            return `
              <div class="bento-card bento-${size} ${coverImg || firstVid ? "" : (isExpEditorial ? "bento-exp-card" : "bento-no-img")} bento-manage-card" data-showcase-id="${esc(item.id)}">
                ${bgMediaHtml}
                <div class="bento-overlay bento-manage-overlay">
                  <div class="bento-manage-bar">
                    <button type="button" class="manage-act-btn ${isPinned ? "pinned" : ""}" title="${isPinned ? "Lepas sematan" : "Sematkan Utama"}" aria-label="Sematkan" onclick="togglePinShowcase('${esc(item.id)}')">${icon("pin")}</button>
                    <button type="button" class="manage-act-btn" title="${tr("Ganti Cover (Kamera / Galeri)", "Change Cover (Camera / Gallery)")}" aria-label="${tr("Ganti Cover", "Change Cover")}" onclick="triggerQuickBentoCover('${esc(item.id)}')">${icon("camera")}</button>
                    <button type="button" class="manage-act-btn manage-size-btn" title="Ubah ukuran Bento" aria-label="Ubah ukuran Bento" onclick="cycleShowcaseBentoSize('${esc(item.id)}', '${size}')">${sizeLabel}</button>
                    <button type="button" class="manage-act-btn" title="Geser mundur" aria-label="Geser mundur" ${idx === 0 ? "disabled" : ""} onclick='moveShowcaseItem("${esc(item.id)}", -1, ${visibleJson})'>${icon("chevronUp")}</button>
                    <button type="button" class="manage-act-btn" title="Geser maju" aria-label="Geser maju" ${idx === visibleItems.length - 1 ? "disabled" : ""} onclick='moveShowcaseItem("${esc(item.id)}", 1, ${visibleJson})'>${icon("chevronDown")}</button>
                    <button type="button" class="manage-act-btn" title="Edit karya" aria-label="Edit karya" onclick="openEditShowcaseModal('${esc(item.id)}')">${icon("edit")}</button>
                    <button type="button" class="manage-act-btn danger" title="Hapus dari Showcase" aria-label="Hapus karya" onclick="openDeletePostModal('${esc(item.id)}', '${esc(item.title || "")}', 'showcase')">${icon("trash")}</button>
                  </div>
                  <div class="bento-body-click" onclick="openSupabaseShowcaseDetail('${esc(item.id)}')" style="cursor:pointer;">
                    ${expMeta?.company ? `<div class="bento-exp-company">${esc(expMeta.company)}</div>` : `<span class="bento-cat">${esc(item.category || "Showcase")}</span>`}
                    <div class="bento-title"><span>${esc(cardDisplayTitle)}</span></div>
                    <span class="bento-count">${esc(expMeta?.company ? `${tCat(item.category)} · ${metaLine}` : metaLine)}</span>
                  </div>
                </div>
              </div>
            `;
          }

          return `
            <button type="button" class="bento-card bento-${size} ${coverImg || firstVid ? "" : (isExpEditorial ? "bento-exp-card" : "bento-no-img")}" data-showcase-id="${esc(item.id)}" onclick="openSupabaseShowcaseDetail('${esc(item.id)}')">
              ${bgMediaHtml}
              <div class="bento-overlay">
                ${topBadges}
                <div class="bento-bottom-meta">
                  ${expMeta?.company ? `<div class="bento-exp-company">${esc(expMeta.company)}</div>` : `<span class="bento-cat">${esc(item.category || "Showcase")}</span>`}
                  <div class="bento-title"><span>${esc(cardDisplayTitle)}</span></div>
                  <span class="bento-count">${esc(expMeta?.company ? `${tCat(item.category)} · ${metaLine}` : metaLine)}</span>
                </div>
              </div>
            </button>
          `;
        })
        .join("")
    : `<div class="card" style="grid-column:1 / -1;">
         <p style="margin:0;font-weight:700;">${
           activeTrack === "pro"
             ? tr("Belum ada karya Profesional di Showcase.", "No Professional works in Showcase yet.")
             : tr("Belum ada karya Non-Profesional di Showcase.", "No Personal / Non-Pro works in Showcase yet.")
         }</p>
         <p class="muted-sub" style="margin:4px 0 0;">${
           activeTrack === "pro"
             ? tr("Unggah karya di kategori Pemrograman, UI/UX, Data & AI, Visual, Bisnis, Riset, Keuangan, atau Penulisan untuk masuk ke sini & CV Profesional.", "Upload works in Programming, UI/UX, Data & AI, Visual, Business, Research, Finance, or Writing to appear here & in your ATS CV.")
             : tr("Karya kategori Fotografi, Hobi, Olahraga, Musik, Komunitas, Pengembangan Diri, atau Refleksi akan tersusun rapi di sini.", "Works in Photography, Hobbies, Fitness, Music, Community, Self-Development, or Reflection appear cleanly here.")
         }</p>
       </div>`;

  return `
    ${categoryFilterBar}
    <div class="bento-grid showcase-bento-grid">
      ${bentoCardsHtml}
    </div>
  `;
}

function getShowcasePrefs(userId) {
  const uid = String(userId || CURRENT_SESSION?.user?.id || "guest");
  try {
    const raw = JSON.parse(localStorage.getItem(`credo_showcase_prefs_${uid}`) || "{}");
    return {
      pinned: Array.isArray(raw.pinned) ? raw.pinned.map(String) : [],
      order: Array.isArray(raw.order) ? raw.order.map(String) : [],
      sizes: raw.sizes && typeof raw.sizes === "object" ? raw.sizes : {},
      covers: raw.covers && typeof raw.covers === "object" ? raw.covers : {},
    };
  } catch (_) {
    return { pinned: [], order: [], sizes: {}, covers: {} };
  }
}

function saveShowcasePrefs(userId, prefs) {
  const uid = String(userId || CURRENT_SESSION?.user?.id || "guest");
  try {
    localStorage.setItem(
      `credo_showcase_prefs_${uid}`,
      JSON.stringify({
        pinned: Array.isArray(prefs?.pinned) ? prefs.pinned : [],
        order: Array.isArray(prefs?.order) ? prefs.order : [],
        sizes: prefs?.sizes && typeof prefs.sizes === "object" ? prefs.sizes : {},
        covers: prefs?.covers && typeof prefs.covers === "object" ? prefs.covers : {},
      })
    );
  } catch (_) {}
}

function cycleShowcaseBentoSize(showcaseId, currentSize = "1x1") {
  const uid = CURRENT_SESSION?.user?.id || STATE?.user?.id || "guest";
  const seq = ["1x1", "2x1", "1x2", "2x2"];
  const next = seq[(seq.indexOf(currentSize) + 1) % seq.length];
  const prefs = getShowcasePrefs(uid);
  prefs.sizes[showcaseId] = next;
  saveShowcasePrefs(uid, prefs);
  renderApp();
}

function triggerQuickBentoCover(showcaseId) {
  UI.quickBentoCoverTargetId = showcaseId;
  openImagePicker("bentoQuickCoverCamera", "bentoQuickCoverInput");
}

async function persistShowcaseCustomCover(showcaseId, coverUrl) {
  const uid = CURRENT_SESSION?.user?.id || STATE?.user?.id || "guest";
  const prefs = getShowcasePrefs(uid);
  if (coverUrl) prefs.covers[showcaseId] = coverUrl;
  else delete prefs.covers[showcaseId];
  saveShowcasePrefs(uid, prefs);

  const item = SB_SHOWCASES.find((s) => s.id === showcaseId);
  if (!item) return;

  // Update urutan media visual lokal agar cover baru jadi item pertama tanpa menghapus foto/video lain
  const existingVisuals = getMediaGallery(item);
  const existingFiles = getAttachedFiles(item);
  const updatedVisuals = coverUrl
    ? [{ type: "image", url: coverUrl }, ...existingVisuals.filter((m) => m.url !== coverUrl)].slice(0, MAX_MEDIA_ITEMS)
    : existingVisuals;
  const packed = [...updatedVisuals, ...existingFiles, ...preserveMediaMetaItems(item)];

  if (SB && CURRENT_SESSION?.user?.id && item.user_id === CURRENT_SESSION.user.id) {
    try {
      const payload = {
        cover_url: coverUrl || updatedVisuals.find((m) => m.type === "image")?.url || "",
        media_items: packed,
      };
      let { error } = await SB.from("showcases").update(payload).eq("id", showcaseId).eq("user_id", CURRENT_SESSION.user.id);
      if (error && String(error.message || "").includes("media_items")) {
        delete payload.media_items;
        if (packed.length > 1 || existingFiles.length > 0) {
          payload.cover_url = JSON.stringify(packed);
        }
        await SB.from("showcases").update(payload).eq("id", showcaseId).eq("user_id", CURRENT_SESSION.user.id);
      }
      await syncSupabaseData();
    } catch (_) {}
  } else {
    item.media_items = packed;
    if (coverUrl) item.cover_url = coverUrl;
  }
}

async function handleQuickBentoCoverChange(e) {
  const file = e.target.files?.[0];
  const targetId = UI.quickBentoCoverTargetId;
  if (!file || !targetId) return;
  try {
    toast(tr("Memproses cover...", "Processing cover..."));
    const url = await processAndUploadImage(file, {
      maxW: 1280,
      maxH: 1280,
      fallbackW: 1080,
      fallbackH: 1080,
      quality: 0.78,
      folder: "covers",
    });
    await persistShowcaseCustomCover(targetId, url);
    toast(tr("Cover Bento diperbarui!", "Bento cover updated!"));
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err, "Gagal memperbarui cover.", "Failed to update cover."));
  } finally {
    UI.quickBentoCoverTargetId = "";
    e.target.value = "";
  }
}

function sortUserShowcases(items, userId) {
  const prefs = getShowcasePrefs(userId);
  const pinIdx = new Map(prefs.pinned.map((id, i) => [id, i]));
  const ordIdx = new Map(prefs.order.map((id, i) => [id, i]));
  return [...items].sort((a, b) => {
    const aPin = pinIdx.has(a.id);
    const bPin = pinIdx.has(b.id);
    if (aPin && !bPin) return -1;
    if (!aPin && bPin) return 1;
    if (aPin && bPin) return pinIdx.get(a.id) - pinIdx.get(b.id);

    const aOrd = ordIdx.has(a.id);
    const bOrd = ordIdx.has(b.id);
    if (aOrd && !bOrd) return -1;
    if (!aOrd && bOrd) return 1;
    if (aOrd && bOrd) return ordIdx.get(a.id) - ordIdx.get(b.id);

    const tA = a.created_at ? new Date(a.created_at).getTime() : 0;
    const tB = b.created_at ? new Date(b.created_at).getTime() : 0;
    return tB - tA;
  });
}

function toggleManageShowcase() {
  UI.manageShowcaseMode = !UI.manageShowcaseMode;
  renderApp();
}

function togglePinShowcase(showcaseId) {
  const uid = CURRENT_SESSION?.user?.id || STATE?.user?.id || "guest";
  const prefs = getShowcasePrefs(uid);
  const idx = prefs.pinned.indexOf(showcaseId);
  if (idx >= 0) {
    prefs.pinned.splice(idx, 1);
    saveShowcasePrefs(uid, prefs);
    toast(tr("Sematan dilepas.", "Work unpinned."));
  } else {
    prefs.pinned.unshift(showcaseId);
    saveShowcasePrefs(uid, prefs);
    toast(tr("Karya disematkan di atas Showcase!", "Work pinned to top of Showcase!"));
  }
  renderApp();
}

function moveShowcaseItem(showcaseId, delta, visibleIds = []) {
  const uid = CURRENT_SESSION?.user?.id || STATE?.user?.id || "guest";
  const curIdx = visibleIds.indexOf(showcaseId);
  const targetIdx = curIdx + delta;
  if (curIdx < 0 || targetIdx < 0 || targetIdx >= visibleIds.length) return;
  const neighborId = visibleIds[targetIdx];

  const prefs = getShowcasePrefs(uid);
  const myShowcases = SB_SHOWCASES.filter((s) => s.user_id === uid || s.id === showcaseId || s.id === neighborId);
  const fullSorted = sortUserShowcases(myShowcases, uid).map((s) => s.id);

  // Bila kedua item sama-sama disematkan, tukar juga posisinya di array pinned
  const pA = prefs.pinned.indexOf(showcaseId);
  const pB = prefs.pinned.indexOf(neighborId);
  if (pA >= 0 && pB >= 0) {
    [prefs.pinned[pA], prefs.pinned[pB]] = [prefs.pinned[pB], prefs.pinned[pA]];
  }

  const orderSet = new Set(prefs.order);
  fullSorted.forEach((id) => {
    if (!orderSet.has(id)) {
      prefs.order.push(id);
      orderSet.add(id);
    }
  });
  const oA = prefs.order.indexOf(showcaseId);
  const oB = prefs.order.indexOf(neighborId);
  if (oA >= 0 && oB >= 0) {
    [prefs.order[oA], prefs.order[oB]] = [prefs.order[oB], prefs.order[oA]];
  }

  saveShowcasePrefs(uid, prefs);
  renderApp();
}

function setShowcaseCategoryFilter(cat) {
  UI.activeShowcaseCategory = cat || null;
  UI.activeShowcaseSubCategory = null;
  renderApp();
}

function setShowcaseSubCategoryFilter(sub) {
  UI.activeShowcaseSubCategory = sub || null;
  renderApp();
}

function setCertCategoryFilter(cat) {
  UI.activeCertCategory = cat || null;
  renderApp();
}

function setProfileSubTab(tab) {
  UI.profileSubTab = tab;
  UI.manageShowcaseMode = false;
  UI.activeShowcaseCategory = null;
  UI.activeShowcaseSubCategory = null;
  UI.activeCertCategory = null;
  pushAppHistory();
  renderApp();
}

function openShowcaseCategory(cat) {
  UI.activeShowcaseCategory = cat;
  UI.activeShowcaseSubCategory = null;
  pushAppHistory();
  renderApp();
}

function closeShowcaseCategory() {
  UI.activeShowcaseCategory = null;
  UI.activeShowcaseSubCategory = null;
  pushAppHistory();
  renderApp();
}

function openEditShowcaseModal(showcaseId) {
  const item = SB_SHOWCASES.find((s) => s.id === showcaseId);
  if (!item) return;

  const uid = CURRENT_SESSION?.user?.id || STATE?.user?.id || "guest";
  const prefs = getShowcasePrefs(uid);

  document.getElementById("esId").value = item.id;
  document.getElementById("esTitle").value = item.title || "";
  document.getElementById("esStory").value = item.story || "";
  document.getElementById("esProjectUrl").value = item.project_url || "";

  const sizeSel = document.getElementById("esBentoSize");
  if (sizeSel) sizeSel.value = prefs.sizes[item.id] || "auto";

  UI.editingShowcaseCoverUrl = prefs.covers[item.id] || getRealCoverImage(item) || "";
  UI.editingShowcaseCoverReset = false;
  const coverInp = document.getElementById("esCoverFile");
  if (coverInp) coverInp.value = "";
  renderEditShowcaseCoverPreview();

  const catSel = document.getElementById("esCategory");
  const showcaseCats = getShowcaseCategoryList();
  const validIds = showcaseCats.map((c) => c.id);
  const curCat = String(item.category || showcaseCats[0]?.id || "Akademik & Riset").trim();
  const isCustomCat = curCat && !validIds.includes(curCat);

  if (catSel) {
    catSel.innerHTML =
      showcaseCats.map(
        (c) => `<option value="${esc(c.id)}" ${c.id === curCat ? "selected" : ""}>${esc(tCat(c.id))}</option>`
      ).join("") + `<option value="__other__" ${isCustomCat ? "selected" : ""}>${tr("Kategori lainnya...", "Other category...")}</option>`;
  }

  const customCatWrap = document.getElementById("esCustomCatWrap");
  const customCatInp = document.getElementById("esCustomCategory");
  if (customCatWrap) customCatWrap.style.display = isCustomCat ? "flex" : "none";
  if (customCatInp) {
    customCatInp.value = isCustomCat ? curCat : "";
    customCatInp.required = isCustomCat;
  }

  onEditShowcaseCategoryChange(parseSubCategories(item.sub_category));
  openModal("editShowcaseModal");
}

function renderEditShowcaseCoverPreview() {
  const box = document.getElementById("esCoverPreview");
  if (!box) return;
  if (!UI.editingShowcaseCoverUrl) {
    box.innerHTML = "";
    return;
  }
  box.innerHTML = `<div class="composer-media-preview" style="margin-top:4px;"><img src="${esc(UI.editingShowcaseCoverUrl)}" alt="Cover Showcase" /></div>`;
}

async function handleEditShowcaseCoverSelect(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    toast(tr("Memproses cover...", "Processing cover..."));
    UI.editingShowcaseCoverUrl = await processAndUploadImage(file, {
      maxW: 1280,
      maxH: 1280,
      fallbackW: 1080,
      fallbackH: 1080,
      quality: 0.78,
      folder: "covers",
    });
    UI.editingShowcaseCoverReset = false;
    renderEditShowcaseCoverPreview();
    toast(tr("Cover siap disimpan!", "Cover ready to save!"));
  } catch (err) {
    toast(friendlyErrorMessage(err, "Gagal memproses cover.", "Failed to process cover."));
  }
}

function clearEditShowcaseCover() {
  UI.editingShowcaseCoverUrl = "";
  UI.editingShowcaseCoverReset = true;
  const coverInp = document.getElementById("esCoverFile");
  if (coverInp) coverInp.value = "";
  renderEditShowcaseCoverPreview();
}

function onEditShowcaseCategoryChange(selectedSubs = []) {
  const catVal = document.getElementById("esCategory")?.value || "";
  const customCatWrap = document.getElementById("esCustomCatWrap");
  const customCatInp = document.getElementById("esCustomCategory");
  const isOtherCat = catVal === "__other__";
  if (customCatWrap) customCatWrap.style.display = isOtherCat ? "flex" : "none";
  if (customCatInp) {
    customCatInp.required = isOtherCat;
    if (isOtherCat && !customCatInp.value) customCatInp.focus();
  }

  const picked = Array.isArray(selectedSubs) ? selectedSubs : parseSubCategories(selectedSubs);
  resetSubPick("es", catVal, picked);
}

function toggleEditShowcaseCustomSubInput() {
  onSubPickSelectChange("es");
}

async function submitEditShowcase(e) {
  e.preventDefault();
  const id = document.getElementById("esId")?.value || "";
  const title = (document.getElementById("esTitle")?.value || "").trim();
  const story = (document.getElementById("esStory")?.value || "").trim();
  const projectUrl = normalizeProjectUrl(document.getElementById("esProjectUrl")?.value || "");

  const catSel = document.getElementById("esCategory")?.value || "Cerita Harian";
  const category =
    catSel === "__other__"
      ? (document.getElementById("esCustomCategory")?.value || "").trim() || "Lainnya"
      : catSel;
  const sub_category = joinSubCategories(collectSubPick("es"));

  if (!id || !title || !story) return;

  const btn = document.getElementById("esSubmitBtn");
  setButtonLoading(btn, true, tr("Menyimpan...", "Saving..."));
  startGlobalLoading();
  try {
    const uid = CURRENT_SESSION?.user?.id || STATE?.user?.id || "guest";
    const prefs = getShowcasePrefs(uid);
    const chosenSize = document.getElementById("esBentoSize")?.value || "auto";
    if (chosenSize === "auto") delete prefs.sizes[id];
    else prefs.sizes[id] = chosenSize;

    if (UI.editingShowcaseCoverReset) {
      delete prefs.covers[id];
    } else if (UI.editingShowcaseCoverUrl) {
      prefs.covers[id] = UI.editingShowcaseCoverUrl;
    }
    saveShowcasePrefs(uid, prefs);

    if (SB && CURRENT_SESSION?.user?.id) {
      const payload = { title, category, sub_category, story, project_url: projectUrl };
      if (!UI.editingShowcaseCoverReset && UI.editingShowcaseCoverUrl) {
        const curItem = SB_SHOWCASES.find((s) => s.id === id);
        const curExpMeta = curItem ? getExperienceMeta(curItem) : null;
        const visuals = curItem ? getMediaGallery(curItem) : [];
        const files = curItem ? getAttachedFiles(curItem) : [];
        const merged = [
          { type: "image", url: UI.editingShowcaseCoverUrl },
          ...visuals.filter((m) => m.url !== UI.editingShowcaseCoverUrl),
        ].slice(0, MAX_MEDIA_ITEMS);
        payload.cover_url = UI.editingShowcaseCoverUrl;
        const curVisMeta = curItem
          ? preserveMediaMetaItems(curItem).filter((m) => m.type !== "cv_experience")
          : [];
        payload.media_items = [
          ...merged,
          ...files,
          ...(curExpMeta ? [{ type: "cv_experience", ...curExpMeta }] : []),
          ...curVisMeta,
        ];
      }
      let { error } = await SB.from("showcases").update(payload).eq("id", id).eq("user_id", CURRENT_SESSION.user.id);
      if (error && String(error.message || "").includes("media_items")) {
        const packed = payload.media_items || [];
        delete payload.media_items;
        if (packed.length > 1) payload.cover_url = JSON.stringify(packed);
        ({ error } = await SB.from("showcases").update(payload).eq("id", id).eq("user_id", CURRENT_SESSION.user.id));
      }
      if (error && String(error.message || "").includes("sub_category")) {
        delete payload.sub_category;
        ({ error } = await SB.from("showcases").update(payload).eq("id", id).eq("user_id", CURRENT_SESSION.user.id));
      }
      if (error && String(error.message || "").includes("project_url")) {
        delete payload.project_url;
        ({ error } = await SB.from("showcases").update(payload).eq("id", id).eq("user_id", CURRENT_SESSION.user.id));
      }
      if (error) throw error;
      await syncSupabaseData();
    } else {
      const localItem = SB_SHOWCASES.find((s) => s.id === id);
      if (localItem) {
        localItem.title = title;
        localItem.category = category;
        localItem.sub_category = sub_category;
        localItem.story = story;
        localItem.project_url = projectUrl;
        if (!UI.editingShowcaseCoverReset && UI.editingShowcaseCoverUrl) {
          localItem.cover_url = UI.editingShowcaseCoverUrl;
        }
      }
    }
    closeModal("editShowcaseModal");
    toast(tr("Karya berhasil diperbarui!", "Work updated!"));
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err, "Gagal memperbarui karya.", "Failed to update work."));
  } finally {
    setButtonLoading(btn, false);
    stopGlobalLoading();
  }
}

function openSupabaseShowcaseDetail(showcaseId) {
  const item = SB_SHOWCASES.find((s) => s.id === showcaseId);
  if (!item) return;

  const dm = getDifficultyMeta(item.difficulty);
  const isOwner = Boolean(CURRENT_SESSION?.user?.id && CURRENT_SESSION.user.id === item.user_id);
  const coAuthors = Array.isArray(item.co_authors) ? item.co_authors.filter(Boolean) : [];
  const gallery = getMediaGallery(item);
  const attachedFiles = getAttachedFiles(item);
  const realImg = gallery.find((m) => m.type === "image")?.url || "";
  const realVid = gallery.find((m) => m.type === "video")?.url || "";
  const externalLink =
    item.project_url && !isDownloadableFileUrl(item.project_url) ? item.project_url : "";

  document.getElementById("pmCategoryTag").textContent = `${tCat(item.category)}${subsSuffix(item.sub_category)} · ${dm.label}`;
  document.getElementById("pmTitle").textContent =
    item.title ||
    (gallery.length > 1
      ? tr(`Galeri (${gallery.length} Media)`, `Gallery (${gallery.length} Media)`)
      : realVid
        ? "Video"
        : realImg
          ? tr("Foto", "Photo")
          : tr("Cerita Harian", "Daily Story"));

  const filesHtml = attachedFiles.length
    ? `<div class="detail-files-section">
         <div class="mono-tag" style="margin-bottom:6px;">${tr("FILE TAMBAHAN", "ATTACHED FILES")}</div>
         <div class="detail-files-list">
           ${attachedFiles
             .map(
               (f) => `
             <a class="detail-file-card" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer" download="${esc(f.name)}">
               <span class="file-ext-pill">${esc(f.ext || "FILE")}</span>
               <span class="detail-file-name">${esc(f.name)}</span>
               <span class="icon-wrap">${ICONS.download}</span>
             </a>
           `
             )
             .join("")}
         </div>
       </div>`
    : "";

  const expMeta = getExperienceMeta(item);
  const expBannerHtml = expMeta
    ? `<div class="exp-detail-banner">
         <div class="exp-detail-banner-top">
           <span class="bento-exp-badge">${icon("briefcase")}<span>${tr("RIWAYAT KERJA · CV", "WORK EXPERIENCE · CV")}</span></span>
           ${expMeta.period ? `<span class="info-chip">${esc(expMeta.period)}</span>` : ""}
         </div>
         ${expMeta.company ? `<div class="exp-detail-company">${esc(expMeta.company)}</div>` : ""}
         <div class="exp-detail-monogram">${esc(makeCompanyMonogram(expMeta.company, expMeta.role || item.title))}</div>
       </div>`
    : "";

  const authorName = item.profiles?.display_name || STATE.user.name;
  document.getElementById("portfolioModalBody").innerHTML = `
    ${gallery.length ? renderMediaGalleryViewer(gallery, `modal_gal_${item.id}`, item.title || "Media") : expBannerHtml}
    ${gallery.length && expMeta ? expBannerHtml : ""}
    <p style="font-size:14px;line-height:1.6;margin:0 0 12px;white-space:pre-line;">${renderTextWithMentions(item.story)}</p>
    ${
      coAuthors.length
        ? `<div class="coauthor-row" style="margin-bottom:12px;">
             <span class="coauthor-label">${icon("users")} Co-Author:</span>
             ${coAuthors
               .map((ca) => `<button type="button" class="coauthor-chip" onclick="closeModal('portfolioModal');visitUserByUsername('${esc(ca)}')">@${esc(ca)}</button>`)
               .join("")}
           </div>`
        : ""
    }
    ${
      externalLink
        ? `<div style="margin-bottom:12px;">
             <a class="btn-lime" href="${esc(externalLink)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
               ${icon("externalLink")}
               <span>${tr("Lihat Proyek / Repo", "Open Project / Repo")}</span>
             </a>
           </div>`
        : ""
    }
    ${filesHtml}
    <div class="chips-row">
      <button class="info-chip" onclick="closeModal('portfolioModal');visitUserProfile('${esc(item.user_id || "")}')">${tr("Oleh", "By")} ${esc(authorName)}</button>
      <span class="diff-badge ${esc(dm.cls)}">${esc(dm.label)} · +${Number(item.xp_earned || dm.xp)} XP</span>
      <span class="info-chip">${esc(formatTimeAgo(item.created_at))}</span>
      ${
        isOwner
          ? `<button class="info-chip" onclick="closeModal('portfolioModal');openEditShowcaseModal('${item.id}')">${icon("edit")}<span>Edit</span></button>
             <button class="info-chip" style="border-color:#EF4444;color:#EF4444;" onclick="closeModal('portfolioModal');openDeletePostModal('${item.id}', '${esc(item.title)}', 'showcase')">${icon("trash")}<span>${tr("Hapus", "Delete")}</span></button>`
          : isCurrentUserAdmin()
            ? `<button class="info-chip" style="border-color:#EF4444;color:#EF4444;" onclick="closeModal('portfolioModal');openAdminDeletePostModal('${esc(item.id)}')">${icon("trash")}<span>${tr("Hapus (Admin)", "Delete (Admin)")}</span></button>
               <button class="info-chip" style="border-color:#F59E0B;color:#F59E0B;" onclick="closeModal('portfolioModal');openAdminWarnModal('${esc(item.user_id || "")}', '${esc(item.id)}')">${icon("shield")}<span>${tr("Peringatkan Penulis", "Warn Author")}</span></button>`
            : `<button class="info-chip" onclick="closeModal('portfolioModal');openReportModal('showcase', '${item.id}', '${esc(item.title)}')">${icon("flag")}<span>${tr("Laporkan", "Report")}</span></button>`
      }
    </div>
  `;

  openModal("portfolioModal");
  hydrateIcons();
}

/* ==================== SHARE PROFILE (?u=username), 9:16 IG STORY CARD & PDF PORTFOLIO ==================== */
function resolveTargetProfileData(targetUserId) {
  let u = STATE.user;
  if (targetUserId && targetUserId !== CURRENT_SESSION?.user?.id) {
    const row = SB_PROFILES.find((p) => p.id === targetUserId);
    if (row) u = mapProfileRow(row);
  }
  const uid = u.id;
  const handleLower = String(u.raw_username || "").toLowerCase();
  const showcases = uid
    ? SB_SHOWCASES.filter(
        (s) =>
          isShowcaseWork(s) &&
          isVisibleInShowcase(s) &&
          (s.user_id === uid ||
            (handleLower && Array.isArray(s.co_authors) && s.co_authors.some((ca) => String(ca).toLowerCase() === handleLower)))
      )
    : [];
  const certs = uid ? SB_CERTIFICATES.filter((c) => c.user_id === uid) : [];
  const logs = uid ? SB_DAILY_LOGS.filter((l) => l.user_id === uid) : [];
  const following = uid ? SB_FOLLOWS.filter((f) => f.follower_id === uid).length : 0;
  const followers = uid ? SB_FOLLOWS.filter((f) => f.following_id === uid).length : 0;
  const likes = uid ? SB_PROFILE_LIKES.filter((l) => l.target_user_id === uid).length : 0;
  return { u, showcases, certs, logs, following, followers, likes };
}

/* ==================== PETA ARAH / ARCHETYPE & STATISTIK PRIBADI ==================== */
const ARCHETYPE_CLUSTERS = [
  {
    id: "builder",
    name: "Builder",
    tagline: "Merancang & membangun sistem nyata",
    desc: "Kamu paling hidup saat memecahkan masalah teknis dan mewujudkan produk yang bisa dipakai.",
    categories: ["Pemrograman & Web", "Product Design (UI/UX)", "Data & AI"],
  },
  {
    id: "creator",
    name: "Creator",
    tagline: "Visual, cerita & ekspresi karya",
    desc: "Kekuatanmu ada di rasa visual, bercerita, dan mengubah ide abstrak jadi karya yang berkesan.",
    categories: ["Visual & Branding", "Konten & Penulisan", "Fotografi & Video", "Hobi & Kreativitas", "Musik & Seni"],
  },
  {
    id: "strategist",
    name: "Strategist",
    tagline: "Pola, riset & arah keputusan",
    desc: "Kamu kuat membaca pola, merapikan sistem, dan mengarahkan keputusan berbasis analisis.",
    categories: ["Bisnis & Startup", "Keuangan & Produktivitas", "Akademik & Riset"],
  },
  {
    id: "explorer",
    name: "Explorer",
    tagline: "Konsistensi kebiasaan & komunitas",
    desc: "Energimu tumbuh dari refleksi harian, ketekunan fisik/mental, dan gerak bareng sekitar.",
    categories: ["Kesehatan & Olahraga", "Komunitas & Relawan", "Pengembangan Diri", "Refleksi & Ibadah", "Cerita Harian"],
  },
];

/* ==================== CAREER FIT / REKOMENDASI PEKERJAAN PROFESIONAL ==================== */
const CAREER_COMBO_PROFILES = [
  {
    cats: ["Pemrograman & Web", "Product Design (UI/UX)"],
    title: "Design Engineer / Frontend Product Engineer",
    reasonId: "Kuat menggabungkan kemampuan coding web dengan kepekaan antarmuka UI/UX.",
    reasonEn: "Bridges web engineering and UI/UX craft to ship polished digital products.",
  },
  {
    cats: ["Data & AI", "Pemrograman & Web"],
    title: "AI / Machine Learning Software Engineer",
    reasonId: "Menguasai fondasi data/AI sekaligus implementasi sistem perangkat lunak.",
    reasonEn: "Combines AI/data workflows with real production software engineering.",
  },
  {
    cats: ["Data & AI", "Bisnis & Startup"],
    title: "Product Data & Business Intelligence Analyst",
    reasonId: "Mampu menerjemahkan olahan data menjadi keputusan strategis bisnis.",
    reasonEn: "Translates data insights into high-impact business and product strategy.",
  },
  {
    cats: ["Bisnis & Startup", "Product Design (UI/UX)"],
    title: "Product Manager",
    reasonId: "Perpaduan kuat antara pemahaman kebutuhan pengguna (UX) dan validasi bisnis.",
    reasonEn: "Strong blend of user-centered UX thinking and business validation.",
  },
  {
    cats: ["Product Design (UI/UX)", "Visual & Branding"],
    title: "Brand & Digital Product Designer",
    reasonId: "Unggul dalam estetika identitas visual sekaligus pengalaman produk digital.",
    reasonEn: "Excels in both visual brand identity and digital product experience.",
  },
  {
    cats: ["Akademik & Riset", "Product Design (UI/UX)"],
    title: "UX Researcher",
    reasonId: "Metodologi riset yang kuat berpadu langsung dengan perancangan pengalaman pengguna.",
    reasonEn: "Pairs strong research rigor directly with user experience design.",
  },
  {
    cats: ["Akademik & Riset", "Data & AI"],
    title: "Applied AI / Research Data Scientist",
    reasonId: "Cocok untuk peran riset berbasis eksperimen, statistika, dan pemodelan data.",
    reasonEn: "Great fit for experimental research, statistics, and applied data science.",
  },
  {
    cats: ["Bisnis & Startup", "Konten & Penulisan"],
    title: "Product Marketing & Growth Strategist",
    reasonId: "Menggabungkan narasi komunikasi yang persuasif dengan strategi pertumbuhan bisnis.",
    reasonEn: "Combines persuasive storytelling with business growth and go-to-market strategy.",
  },
  {
    cats: ["Visual & Branding", "Konten & Penulisan"],
    title: "Brand Strategist & Creative Copywriter",
    reasonId: "Kuat membangun narasi merek yang konsisten secara visual maupun tulisan.",
    reasonEn: "Strong at crafting cohesive brand narratives across visuals and copy.",
  },
  {
    cats: ["Keuangan & Produktivitas", "Bisnis & Startup"],
    title: "Business Strategy & Operations Analyst",
    reasonId: "Cakap menyusun sistem kerja rapi, analisis keuangan, dan eksekusi operasional.",
    reasonEn: "Skilled at financial analysis, structured systems, and business operations.",
  },
  {
    cats: ["Keuangan & Produktivitas", "Data & AI"],
    title: "Financial & Operations Data Analyst",
    reasonId: "Menggabungkan analisis finansial dengan olahan data dan otomasi alur kerja.",
    reasonEn: "Blends financial rigor with data analytics and workflow automation.",
  },
  {
    cats: ["Visual & Branding", "Fotografi & Video"],
    title: "Creative Multimedia Producer",
    reasonId: "Kuat mengarahkan visual, fotografi, video, dan identitas kreatif lintas kanal.",
    reasonEn: "Strong across visual direction, photo/video production, and brand storytelling.",
  },
];

const CAREER_SUB_ROLE_MAP = {
  "Frontend Web": "Frontend Web Engineer",
  "Backend & API": "Backend & API Engineer",
  "Mobile App": "Mobile App Developer",
  "Fullstack Project": "Full-Stack Software Engineer",
  "DevOps & Cloud": "DevOps & Cloud Engineer",
  "Game & Interaktif": "Interactive / Game Developer",
  "Wireframing": "Product Designer (UI/UX)",
  "UI Visual Design": "UI Designer",
  "Design System": "Design Systems Designer",
  "Prototyping": "Interaction & Product Designer",
  "Usability Testing": "UX Researcher",
  "Case Study": "Product Designer",
  "SQL & Database": "Data Analyst",
  "Machine Learning": "Machine Learning Engineer",
  "Visualisasi Data": "BI & Data Visualization Analyst",
  "Prompt & AI App": "AI Application Engineer",
  "Data Cleaning": "Data Operations Analyst",
  "Python Notebook": "Data Scientist",
  "Logo & Identitas": "Brand Identity Designer",
  "Poster & Editorial": "Graphic & Editorial Designer",
  "Ilustrasi Digital": "Digital Illustrator",
  "3D & Motion": "3D & Motion Designer",
  "Kemasan Produk": "Packaging & Brand Designer",
  "Social Media Kit": "Visual Social Media Designer",
  "Business Plan": "Business Development Associate",
  "Pitch Deck": "Venture & Strategy Analyst",
  "Riset Pasar": "Market Research Analyst",
  "Strategi Marketing": "Digital Growth & Marketing Specialist",
  "Validasi Produk": "Associate Product Manager",
  "Operasional & UMKM": "Operations & Business Analyst",
  "Karya Ilmiah": "Research Associate",
  "Riset Pengguna": "UX Researcher",
  "Eksperimen Lab": "R&D Laboratory Analyst",
  "Analisis Literatur": "Policy & Research Analyst",
  "Presentasi & Seminar": "Research Communications Specialist",
  "Statistika": "Quantitative & Statistical Analyst",
  "Budgeting": "Financial Planning Analyst",
  "Analisis Investasi": "Investment & Equity Analyst",
  "Sistem Notion": "Business Operations Specialist",
  "Manajemen Waktu": "Project Coordinator",
  "Audit Keuangan": "Financial Audit Associate",
  "Otomasi Kerja": "Operations Automation Specialist",
  "Copywriting": "Brand Copywriter",
  "Artikel & Esai": "Editorial Content Writer",
  "Script Video": "Creative Scriptwriter & Producer",
  "UX Writing": "UX Writer / Content Designer",
  "Jurnalistik": "Digital Journalist & Editor",
  "Newsletter": "Content & Audience Strategist",
};

const CAREER_CAT_FALLBACKS = {
  "Pemrograman & Web": ["Full-Stack Software Engineer", "Frontend Web Engineer", "Product Engineer"],
  "Product Design (UI/UX)": ["UI/UX Product Designer", "Interaction Designer", "UX Researcher"],
  "Data & AI": ["Data Analyst", "AI Application Engineer", "Data Scientist"],
  "Visual & Branding": ["Brand & Visual Designer", "Graphic Designer", "Creative Designer"],
  "Bisnis & Startup": ["Associate Product Manager", "Business Development Associate", "Growth Strategist"],
  "Akademik & Riset": ["Research Analyst", "Market & Policy Researcher", "R&D Associate"],
  "Keuangan & Produktivitas": ["Business Operations Analyst", "Financial Analyst", "Project Coordinator"],
  "Konten & Penulisan": ["Content Strategist", "UX Writer", "Brand Copywriter"],
  "Fotografi & Video": ["Visual Content Producer", "Creative Videographer", "Brand Storyteller"],
  "Musik & Seni": ["Creative & Audio Producer", "Multimedia Designer", "Art Coordinator"],
  "Komunitas & Relawan": ["Community Manager", "Program & Event Coordinator", "Partnerships Associate"],
  "Kesehatan & Olahraga": ["Wellness Program Coordinator", "Sports & Lifestyle Content Specialist", "Community Coach"],
  "Pengembangan Diri": ["Learning & Development Specialist", "People Operations Associate", "Program Facilitator"],
  "Hobi & Kreativitas": ["Creative Product Maker", "Visual Content Creator", "Creative Producer"],
  "Cerita Harian": ["Editorial Writer", "Community Storyteller", "Content Associate"],
  "Refleksi & Ibadah": ["Community & Culture Facilitator", "Editorial Writer", "Program Coordinator"],
};

function computeRecommendedJobs(categoryBreakdown, totalActivities) {
  const list = Array.isArray(categoryBreakdown) ? categoryBreakdown : [];
  if (!totalActivities || !list.length) {
    return {
      ready: false,
      primaryRole: null,
      roles: [],
      note: tr(
        "Catat minimal 1–2 karya atau Daily Log agar credo* bisa memetakan pekerjaan profesional yang paling cocok untukmu.",
        "Log at least 1–2 works or Daily Logs so credo* can recommend the best-fitting professional roles for you."
      ),
    };
  }

  const proList = list.filter((c) => isProfessionalCategory(c.category));
  const basis = proList.length ? proList : list;
  const basisTotal = Math.max(1, basis.reduce((s, c) => s + c.count, 0));
  const catShare = new Map(list.map((c) => [c.category, c.count / Math.max(1, totalActivities)]));

  const candidates = [];
  const addedTitles = new Set();
  const pushCandidate = (title, score, reasonId, reasonEn, tags = []) => {
    const clean = String(title || "").trim();
    if (!clean || addedTitles.has(clean.toLowerCase())) return;
    addedTitles.add(clean.toLowerCase());
    candidates.push({
      title: clean,
      matchPct: Math.min(96, Math.max(64, Math.round(score))),
      reason: tr(reasonId, reasonEn),
      tags: tags.slice(0, 2),
    });
  };

  // 1. Check cross-disciplinary hybrid career combinations first (great for multi-skilled users!)
  CAREER_COMBO_PROFILES.forEach((combo) => {
    const s0 = catShare.get(combo.cats[0]) || 0;
    const s1 = catShare.get(combo.cats[1]) || 0;
    if (s0 > 0 && s1 > 0) {
      const combined = s0 + s1;
      const balance = Math.min(s0, s1) / Math.max(s0, s1);
      const score = 78 + combined * 14 + balance * 6;
      pushCandidate(combo.title, score, combo.reasonId, combo.reasonEn, combo.cats.map(tCat));
    }
  });

  // 2. Check specific sub-category depth in top categories
  basis.slice(0, 3).forEach((catEntry, cIdx) => {
    const share = catEntry.count / basisTotal;
    const topSub = (catEntry.topSubs || [])[0];
    if (topSub && CAREER_SUB_ROLE_MAP[topSub.name]) {
      const roleTitle = CAREER_SUB_ROLE_MAP[topSub.name];
      const score = 82 + share * 12 - cIdx * 4;
      pushCandidate(
        roleTitle,
        score,
        `Jejak paling menonjol di ${catEntry.category} (${topSub.name}).`,
        `Strongest track record in ${tCat(catEntry.category)} (${tSub(topSub.name)}).`,
        [tCat(catEntry.category), tSub(topSub.name)]
      );
    }
    const fallbacks = CAREER_CAT_FALLBACKS[catEntry.category] || ["Product & Creative Specialist"];
    fallbacks.forEach((fb, fIdx) => {
      const score = 77 + share * 13 - cIdx * 5 - fIdx * 4;
      pushCandidate(
        fb,
        score,
        `Selaras dengan konsistensimu di bidang ${catEntry.category}.`,
        `Aligned with your consistent work in ${tCat(catEntry.category)}.`,
        [tCat(catEntry.category)]
      );
    });
  });

  candidates.sort((a, b) => b.matchPct - a.matchPct);
  const topRoles = candidates.slice(0, 3);
  return {
    ready: topRoles.length > 0,
    isFromProData: proList.length > 0,
    primaryRole: topRoles[0] || null,
    roles: topRoles,
    note: proList.length
      ? tr(
          "Dipetakan otomatis dari kombinasi karya Showcase, sertifikat, dan Daily Logs profesionalmu.",
          "Mapped automatically from your professional Showcase works, certificates, and Daily Logs."
        )
      : tr(
          "Dipetakan dari minat & aktivitas utamamu saat ini. Tambah karya Profesional untuk akurasi karier lebih tajam.",
          "Mapped from your current top interests. Add Professional works for sharper career recommendations."
        ),
  };
}

function computeUserArchetype(categoryBreakdown, totalActivities) {
  const scores = ARCHETYPE_CLUSTERS.map((cl) => {
    const count = (categoryBreakdown || []).reduce(
      (sum, item) => sum + (cl.categories.includes(item.category) ? item.count : 0),
      0
    );
    return {
      ...cl,
      count,
      pct: totalActivities > 0 ? Math.round((count / totalActivities) * 100) : 0,
    };
  });
  const sorted = [...scores].sort((a, b) => b.count - a.count);
  const primary = sorted[0];
  const secondary = sorted[1];

  if (!totalActivities || !primary || primary.count === 0) {
    return {
      ready: false,
      label: tr("Belum Terpetakan", "Not Mapped Yet"),
      primary: null,
      secondary: null,
      summary: tr(
        "Catat minimal 2 aktivitas berkategori di AI Diary atau Showcase untuk memetakan arah dominanmu.",
        "Log at least 2 categorized activities in AI Diary or Showcase to uncover your dominant direction."
      ),
      pillars: scores,
    };
  }

  const isFocused = primary.pct >= 60 || !secondary || secondary.count === 0;
  const label = isFocused ? `Focused ${primary.name}` : `${primary.name} × ${secondary.name}`;
  const topCat = categoryBreakdown[0]?.category ? tCat(categoryBreakdown[0].category) : "";
  const secondCat = categoryBreakdown[1]?.category ? tCat(categoryBreakdown[1].category) : "";
  const primaryDescEn = {
    builder: "You thrive when solving technical problems and turning ideas into real, working products.",
    creator: "Your strength lies in visual taste, storytelling, and crafting memorable creative work.",
    strategist: "You excel at spotting patterns, structuring systems, and guiding decisions with clarity.",
    explorer: "Your energy grows through daily reflection, steady habits, and connecting with others.",
  }[primary.id] || primary.desc;
  const summary = isFocused
    ? `${tr(primary.desc, primaryDescEn)}${topCat ? tr(` Paling konsisten di ${topCat}.`, ` Most consistent in ${topCat}.`) : ""}`
    : tr(
        `Kombinasi ${primary.name} (${primary.pct}%) dan ${secondary.name} (${secondary.pct}%)${topCat && secondCat ? ` — kuat di ${topCat} & ${secondCat}.` : "."}`,
        `A blend of ${primary.name} (${primary.pct}%) and ${secondary.name} (${secondary.pct}%)${topCat && secondCat ? ` — strongest in ${topCat} & ${secondCat}.` : "."}`
      );

  return {
    ready: true,
    label,
    primary,
    secondary: isFocused ? null : secondary,
    summary,
    pillars: scores,
  };
}

function computePersonalAnalytics(userId) {
  const u = STATE?.user || defaultGuestUser();
  const showcases = userId ? SB_SHOWCASES.filter((s) => s.user_id === userId) : [];
  const logs = userId ? SB_DAILY_LOGS.filter((l) => l.user_id === userId) : [];
  const certs = userId ? SB_CERTIFICATES.filter((c) => c.user_id === userId) : [];

  const catMap = new Map();
  const addActivity = (catRaw, subRaw, xpVal) => {
    const cat = String(catRaw || "Cerita Harian").trim() || "Cerita Harian";
    if (!catMap.has(cat)) {
      catMap.set(cat, { category: cat, count: 0, xp: 0, isPro: isProfessionalCategory(cat), subs: {} });
    }
    const entry = catMap.get(cat);
    entry.count += 1;
    entry.xp += Number(xpVal || 0);
    parseSubCategories(subRaw).forEach((sub) => {
      entry.subs[sub] = (entry.subs[sub] || 0) + 1;
    });
  };

  showcases.forEach((s) => {
    const dm = getDifficultyMeta(s.difficulty);
    addActivity(s.category || "Cerita Harian", s.sub_category || "", Number(s.xp_earned || dm.xp));
  });

  logs.forEach((l) => {
    const { category, sub_category } = resolveLogCategory(l);
    addActivity(category || "Cerita Harian", sub_category || "", Number(l.xp_awarded || 15));
  });

  let categorizedCertsCount = 0;
  certs.forEach((c) => {
    const { category, sub_category } = resolveCertCategory(c);
    if (category) {
      categorizedCertsCount += 1;
      addActivity(category, sub_category || "", 0);
    }
  });

  const totalActivities = showcases.length + logs.length + categorizedCertsCount;
  const categoryBreakdown = Array.from(catMap.values())
    .map((item) => ({
      ...item,
      pct: totalActivities > 0 ? Math.round((item.count / totalActivities) * 100) : 0,
      topSubs: Object.entries(item.subs)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([name, count]) => ({ name, count })),
    }))
    .sort((a, b) => b.count - a.count || b.xp - a.xp);

  let proCount = 0;
  let lifeCount = 0;
  categoryBreakdown.forEach((c) => {
    if (c.isPro) proCount += c.count;
    else lifeCount += c.count;
  });

  // 14-day growth timeline
  const dayBuckets = new Map();
  const growth14Days = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = getLocalDayKey(d);
    const label = `${d.getDate()}/${d.getMonth() + 1}`;
    const bucket = { key, label, count: 0, xp: 0 };
    dayBuckets.set(key, bucket);
    growth14Days.push(bucket);
  }

  showcases.forEach((s) => {
    const k = s.created_at ? getLocalDayKey(s.created_at) : "";
    const b = dayBuckets.get(k);
    if (b) {
      b.count += 1;
      b.xp += Number(s.xp_earned || getDifficultyMeta(s.difficulty).xp);
    }
  });
  logs.forEach((l) => {
    const k = l.created_at ? getLocalDayKey(l.created_at) : "";
    const b = dayBuckets.get(k);
    if (b) {
      b.count += 1;
      b.xp += Number(l.xp_awarded || 15);
    }
  });

  const st = getUserProgressStats(userId);
  let unlockedTitles = 0;
  _SAFE_TITLE_CATALOG.forEach((t) => {
    if (evaluateTitle(t, userId, st).unlocked) unlockedTitles += 1;
  });

  const followers = userId ? SB_FOLLOWS.filter((f) => f.following_id === userId).length : 0;
  const profileLikes = userId ? SB_PROFILE_LIKES.filter((l) => l.target_user_id === userId).length : 0;
  const archetype = computeUserArchetype(categoryBreakdown, totalActivities);
  const careerFit = computeRecommendedJobs(categoryBreakdown, totalActivities);
  const lvState = computeLevelStateFromXp(u.xp);

  return {
    u,
    lvState,
    archetype,
    careerFit,
    totalActivities,
    showcasesCount: showcases.length,
    logsCount: logs.length,
    certsCount: certs.length,
    unlockedTitles,
    totalTitles: _SAFE_TITLE_CATALOG.length,
    uniqueCategories: categoryBreakdown.length,
    categoryBreakdown,
    proCount,
    lifeCount,
    growth14Days,
    xpLast14Days: growth14Days.reduce((s, d) => s + d.xp, 0),
    followers,
    profileLikes,
  };
}

function openPersonalStatsModal() {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk melihat statistik pribadimu.", "Sign in first to view your personal statistics."));
  if (!user) return;
  const data = computePersonalAnalytics(user.id);
  const maxCatCount = Math.max(1, ...(data.categoryBreakdown.map((c) => c.count)));
  const maxDayCount = Math.max(1, ...(data.growth14Days.map((d) => d.count)));

  // Build crisp 14-day SVG bar chart
  const svgW = 560;
  const svgH = 128;
  const padB = 24;
  const padT = 14;
  const chartH = svgH - padB - padT;
  const slotW = svgW / data.growth14Days.length;
  const barW = Math.max(12, slotW - 10);

  const svgBars = data.growth14Days
    .map((d, idx) => {
      const bh = d.count > 0 ? Math.max(8, Math.round((d.count / maxDayCount) * chartH)) : 3;
      const x = Math.round(idx * slotW + (slotW - barW) / 2);
      const y = svgH - padB - bh;
      const fill = d.count > 0 ? "#A74B31" : "rgba(161,161,170,0.28)";
      const showLabel = idx === 0 || idx === 4 || idx === 9 || idx === 13;
      return `
        <g>
          <title>${esc(d.label)}: ${d.count} aktivitas (+${d.xp} XP)</title>
          <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="5" fill="${fill}"></rect>
          ${d.count > 0 ? `<text x="${x + barW / 2}" y="${Math.max(11, y - 4)}" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">${d.count}</text>` : ""}
          ${showLabel ? `<text x="${x + barW / 2}" y="${svgH - 6}" text-anchor="middle" font-size="10" fill="#8A8A96">${esc(d.label)}</text>` : ""}
        </g>
      `;
    })
    .join("");

  const proPct = data.totalActivities > 0 ? Math.round((data.proCount / data.totalActivities) * 100) : 50;
  const lifePct = data.totalActivities > 0 ? 100 - proPct : 50;

  const catBarsHtml = data.categoryBreakdown.length
    ? data.categoryBreakdown
        .slice(0, 8)
        .map((c) => {
          const wPct = Math.max(8, Math.round((c.count / maxCatCount) * 100));
          return `
            <div class="stats-bar-row">
              <div class="stats-bar-top">
                <span style="font-weight:700;">${esc(tCat(c.category))}</span>
                <span class="mono-tag" style="color:var(--text-primary);">${c.count} ${tr("poin", "pts")} · ${c.pct}%</span>
              </div>
              <div class="stats-bar-track">
                <div class="stats-bar-fill" style="width:${wPct}%;"></div>
              </div>
              ${
                c.topSubs.length
                  ? `<div class="stats-sub-pills">
                       ${c.topSubs.map((sub) => `<span class="file-ext-pill" style="font-size:10.5px;">${esc(tSub(sub.name))} (${sub.count})</span>`).join("")}
                     </div>`
                  : ""
              }
            </div>
          `;
        })
        .join("")
    : `<div class="muted-sub" style="padding:8px 0;">${tr("Belum ada poin kategori tercatat. Mulai cerita kegiatan harianmu di <strong>AI Diary</strong> atau unggah karya di <strong>+ Upload karya</strong>!", "No category points recorded yet. Start logging your day in <strong>AI Diary</strong> or upload a project via <strong>+ Upload work</strong>!")}</div>`;

  const archetypePillarsHtml = (data.archetype?.pillars || [])
    .map((p) => {
      const isTop = data.archetype?.primary?.id === p.id && p.count > 0;
      return `
        <div class="archetype-pillar-row">
          <div class="archetype-pillar-top">
            <span class="${isTop ? "archetype-pillar-name active" : "archetype-pillar-name"}">${esc(p.name)}</span>
            <span class="mono-tag" style="color:${isTop ? "var(--accent-text)" : "var(--text-muted)"};">${p.pct}%</span>
          </div>
          <div class="stats-bar-track" style="height:6px;">
            <div class="stats-bar-fill" style="width:${p.count > 0 ? Math.max(6, p.pct) : 0}%;${isTop ? "" : "opacity:0.42;"}"></div>
          </div>
        </div>
      `;
    })
    .join("");

  document.getElementById("personalStatsBody").innerHTML = `
    <div class="stats-kpi-grid">
      <div class="stats-kpi-card">
        <span class="stats-kpi-label">${tr("Total Aktivitas", "Total Activity")}</span>
        <span class="stats-kpi-val">${data.totalActivities}</span>
        <span class="muted-sub" style="margin:0;font-size:11px;">${data.showcasesCount} ${tr("karya", "works")} · ${data.logsCount} log</span>
      </div>
      <div class="stats-kpi-card">
        <span class="stats-kpi-label">Level &amp; XP</span>
        <span class="stats-kpi-val">Lv ${data.lvState.level}</span>
        <span class="muted-sub" style="margin:0;font-size:11px;">${data.u.xp} XP · ${data.lvState.xpRemaining} ${tr("ke", "to")} Lv ${data.lvState.level + 1}</span>
      </div>
      <div class="stats-kpi-card">
        <span class="stats-kpi-label">${tr("Streak Aktif", "Active Streak")}</span>
        <span class="stats-kpi-val stats-kpi-streak">${icon("flame")}<span>${data.u.streak}</span></span>
        <span class="muted-sub" style="margin:0;font-size:11px;">${hasUsedStreakFreezeThisWeek(user.id) ? tr("Freeze minggu ini terpakai", "Weekly Freeze used") : tr("1× Freeze siap", "1× Freeze ready")}</span>
      </div>
      <div class="stats-kpi-card">
        <span class="stats-kpi-label">${tr("Title Terbuka", "Unlocked Titles")}</span>
        <span class="stats-kpi-val">${data.unlockedTitles}</span>
        <span class="muted-sub" style="margin:0;font-size:11px;">${data.uniqueCategories} ${tr("kategori aktif", "active categories")}</span>
      </div>
    </div>

    <div class="stats-section-box archetype-box">
      <div class="stats-section-head">
        <div>
          <span class="mono-tag">${tr("PETA ARAH · ARCHETYPE KAMU", "DIRECTION MAP · YOUR ARCHETYPE")}</span>
          <div class="archetype-title">${esc(data.archetype.label)}</div>
        </div>
        <span class="icon-wrap archetype-compass-icon" style="color:var(--accent-text);">${icon("compass")}</span>
      </div>
      <p class="archetype-summary">${esc(data.archetype.summary)}</p>
      <div class="archetype-pillars-grid">${archetypePillarsHtml}</div>

      <div class="archetype-career-box" id="archetypeCareerBox">
        <div class="archetype-career-head">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="color:var(--accent-text);">${icon("briefcase")}</span>
            <span class="mono-tag">${tr("REKOMENDASI PEKERJAAN PROFESIONAL", "RECOMMENDED PROFESSIONAL ROLES")}</span>
          </div>
          ${
            data.careerFit?.ready
              ? `<button type="button" class="career-cv-shortcut" onclick="closeModal('personalStatsModal');exportPortfolioPdf('${esc(user.id)}', 'pro')">${icon("fileText")}<span>${tr("Ekspor CV ATS", "Export ATS CV")}</span></button>`
              : ""
          }
        </div>
        ${
          data.careerFit?.ready
            ? `<div class="career-roles-list">
                 ${data.careerFit.roles
                   .map(
                     (r, idx) => `
                   <div class="career-role-item ${idx === 0 ? "top-match" : ""}">
                     <div class="career-role-top">
                       <div class="career-role-title">${esc(r.title)}</div>
                       <span class="${idx === 0 ? "lime-pill" : "file-ext-pill"}">${r.matchPct}% ${tr("cocok", "fit")}</span>
                     </div>
                     <div class="career-role-reason">${esc(r.reason)}</div>
                   </div>
                 `
                   )
                   .join("")}
               </div>
               <div class="muted-sub" style="margin:6px 0 0;font-size:11.5px;">${esc(data.careerFit.note)}</div>`
            : `<p class="muted-sub" style="margin:6px 0 0;font-size:12.5px;">${esc(data.careerFit?.note || "")}</p>`
        }
      </div>
    </div>

    <div class="stats-section-box">
      <div class="stats-section-head">
        <div>
          <span class="mono-tag">${tr("DISTRIBUSI KEGIATAN", "ACTIVITY BREAKDOWN")}</span>
          <div style="font-weight:800;font-size:15px;margin-top:2px;">${tr("Poin Berdasarkan Kategori &amp; Sub-Kategori", "Points by Category &amp; Sub-Category")}</div>
        </div>
        <span class="lime-pill">${data.uniqueCategories} ${tr("Kategori", "Categories")}</span>
      </div>
      <div class="stats-bar-list">${catBarsHtml}</div>
    </div>

    <div class="stats-section-box">
      <div class="stats-section-head">
        <div>
          <span class="mono-tag">${tr("PERKEMBANGAN AKUN", "ACCOUNT GROWTH")}</span>
          <div style="font-weight:800;font-size:15px;margin-top:2px;">${tr("Ritme 14 Hari Terakhir", "Last 14 Days Rhythm")}</div>
        </div>
        <span class="file-ext-pill">+${data.xpLast14Days} XP (${tr("14 hari", "14 days")})</span>
      </div>
      <svg class="stats-chart-svg" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="${tr("Grafik perkembangan 14 hari terakhir", "Last 14 days activity chart")}">
        ${svgBars}
      </svg>
    </div>

    <div class="stats-section-box">
      <div class="stats-section-head" style="margin-bottom:4px;">
        <div>
          <span class="mono-tag">${tr("KOMPOSISI BIDANG", "DOMAIN BALANCE")}</span>
          <div style="font-weight:800;font-size:14.5px;margin-top:2px;">${tr("Profesional vs Non-Profesional", "Professional vs Personal")}</div>
        </div>
        <span class="muted-sub" style="margin:0;font-size:12px;">${data.certsCount} ${tr("Sertifikat", "Certificates")} · ${data.followers} Followers</span>
      </div>
      <div class="stats-ratio-bar">
        <div class="stats-ratio-pro" style="width:${proPct}%;"></div>
        <div class="stats-ratio-life" style="width:${lifePct}%;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-secondary);">
        <span><strong>${tr("Profesional", "Professional")}:</strong> ${data.proCount} (${proPct}%)</span>
        <span><strong>${tr("Non-Profesional", "Personal")}:</strong> ${data.lifeCount} (${lifePct}%)</span>
      </div>
    </div>

    <div class="modal-actions" style="justify-content:space-between;flex-wrap:wrap;">
      <button type="button" class="btn-ghost" onclick="closeModal('personalStatsModal')">${tr("Tutup", "Close")}</button>
      <button type="button" id="btnShareStatsImg" class="btn-lime" onclick="downloadPersonalStatsImage()">
        ${icon("share")}
        <span>${tr("Bagikan / Unduh Gambar (PNG)", "Share / Download Image (PNG)")}</span>
      </button>
    </div>
  `;

  openModal("personalStatsModal");
  hydrateIcons();
}

async function downloadPersonalStatsImage() {
  const user = requireAuthOrPrompt();
  if (!user) return;
  const data = computePersonalAnalytics(user.id);
  const u = data.u;

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // 1. Background (Carbon + Subtle Acid Lime Glow)
  ctx.fillStyle = "#101012";
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.85, 140, 20, W * 0.85, 140, 520);
  glow.addColorStop(0, "rgba(167, 75, 49, 0.22)");
  glow.addColorStop(1, "rgba(167, 75, 49, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // 2. Header Brand & Identity
  ctx.textAlign = "left";
  ctx.font = "800 44px 'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "#F4F4F6";
  ctx.fillText("credo", 72, 102);
  const brandW = ctx.measureText("credo").width;
  ctx.fillStyle = "#A74B31";
  ctx.fillText("*", 72 + brandW, 102);

  ctx.textAlign = "right";
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#A1A1AA";
  ctx.fillText(tr("STATISTIK & PROGRES", "STATISTICS & PROGRESS"), W - 72, 96);

  ctx.textAlign = "left";
  ctx.font = "800 48px 'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "#F4F4F6";
  ctx.fillText(u.name.slice(0, 22), 72, 182);
  ctx.font = "600 26px 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "#A1A1AA";
  ctx.fillText(`${u.handle}  ·  Level ${data.lvState.level} (${u.xp} XP)  ·  Streak ${u.streak} ${tr("hari", "days")}`, 72, 224);

  if (data.archetype?.ready) {
    ctx.textAlign = "right";
    ctx.font = "700 17px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#A74B31";
    ctx.fillText(tr("PETA ARAH", "DIRECTION MAP"), W - 72, 166);
    ctx.font = "800 26px 'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = "#F4F4F6";
    ctx.fillText(data.archetype.label.slice(0, 24), W - 72, 200);
    if (data.careerFit?.primaryRole?.title) {
      ctx.font = "600 18px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#DF7B5E";
      ctx.fillText(`${tr("Cocok:", "Fit:")} ${data.careerFit.primaryRole.title.slice(0, 28)}`, W - 72, 232);
    }
  }

  // 3. 4 KPI Boxes
  const kpis = [
    { label: tr("AKTIVITAS", "ACTIVITY"), val: String(data.totalActivities) },
    { label: "TOTAL XP", val: String(u.xp) },
    { label: "STREAK", val: `${u.streak}d` },
    { label: tr("TITLE", "TITLES"), val: String(data.unlockedTitles) },
  ];
  const kw = 216;
  const kgap = 24;
  kpis.forEach((k, idx) => {
    const kx = 72 + idx * (kw + kgap);
    drawRoundedRect(ctx, kx, 268, kw, 126, 24);
    ctx.fillStyle = "#18181C";
    ctx.fill();
    ctx.strokeStyle = idx === 0 ? "#A74B31" : "#2D2D36";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.font = "700 18px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#8A8A96";
    ctx.fillText(k.label, kx + 22, 310);

    ctx.font = "800 40px 'Bricolage Grotesque', sans-serif";
    ctx.fillStyle = idx === 0 ? "#A74B31" : "#F4F4F6";
    ctx.fillText(k.val, kx + 22, 366);
  });

  // 4. Category Distribution Card
  drawRoundedRect(ctx, 72, 424, W - 144, 466, 32);
  ctx.fillStyle = "#18181C";
  ctx.fill();
  ctx.strokeStyle = "#2D2D36";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = "700 20px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#A74B31";
  ctx.fillText(tr("KEGIATAN BERDASARKAN KATEGORI", "ACTIVITY BY CATEGORY"), 112, 476);

  const topCats = data.categoryBreakdown.slice(0, 6);
  const maxC = Math.max(1, ...topCats.map((c) => c.count));
  if (topCats.length) {
    topCats.forEach((c, idx) => {
      const cy = 524 + idx * 58;
      ctx.textAlign = "left";
      ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#F4F4F6";
      ctx.fillText(tCat(c.category).slice(0, 30), 112, cy);

      ctx.textAlign = "right";
      ctx.font = "700 22px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#A74B31";
      ctx.fillText(`${c.count} ${tr("poin", "pts")} (${c.pct}%)`, W - 112, cy);

      const trackW = W - 224;
      drawRoundedRect(ctx, 112, cy + 12, trackW, 16, 8);
      ctx.fillStyle = "#26262E";
      ctx.fill();
      drawRoundedRect(ctx, 112, cy + 12, Math.max(24, Math.round((c.count / maxC) * trackW)), 16, 8);
      ctx.fillStyle = idx === 0 ? "#A74B31" : "#E4E4E7";
      ctx.fill();
    });
  } else {
    ctx.textAlign = "left";
    ctx.font = "600 26px 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = "#A1A1AA";
    ctx.fillText(tr("Mulai catat kegiatan di AI Diary & Showcase untuk melihat grafik!", "Log activities in AI Diary & Showcase to see your chart!"), 112, 650);
  }

  // 5. 14-Day Growth Chart Card
  drawRoundedRect(ctx, 72, 920, W - 144, 270, 32);
  ctx.fillStyle = "#18181C";
  ctx.fill();
  ctx.strokeStyle = "#2D2D36";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = "700 20px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#A74B31";
  ctx.fillText(tr("PERKEMBANGAN 14 HARI TERAKHIR", "LAST 14 DAYS GROWTH"), 112, 972);

  ctx.textAlign = "right";
  ctx.fillStyle = "#A1A1AA";
  ctx.fillText(`+${data.xpLast14Days} XP`, W - 112, 972);

  const maxDay = Math.max(1, ...data.growth14Days.map((d) => d.count));
  const chartX = 112;
  const chartW = W - 224;
  const chartBaseY = 1142;
  const chartMaxH = 128;
  const stepX = chartW / 14;
  const bw = stepX - 14;

  data.growth14Days.forEach((d, idx) => {
    const bh = d.count > 0 ? Math.max(14, Math.round((d.count / maxDay) * chartMaxH)) : 6;
    const bx = chartX + idx * stepX + 7;
    const by = chartBaseY - bh;
    drawRoundedRect(ctx, bx, by, bw, bh, 7);
    ctx.fillStyle = d.count > 0 ? "#A74B31" : "#2D2D36";
    ctx.fill();
    if (idx === 0 || idx === 6 || idx === 13) {
      ctx.textAlign = "center";
      ctx.font = "600 18px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#8A8A96";
      ctx.fillText(d.label, bx + bw / 2, 1172);
    }
  });

  // 6. Footer CTA
  const hostDisplay =
    window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost"
      ? "credo.web.id"
      : window.location.hostname;
  const dateStr = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  ctx.textAlign = "left";
  ctx.font = "700 24px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#A74B31";
  ctx.fillText(`${hostDisplay}/?u=${u.raw_username || "credo"}`, 72, 1272);

  ctx.textAlign = "right";
  ctx.font = "600 22px 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "#8A8A96";
  ctx.fillText(`Progres kecil, cerita besar · ${dateStr}`, W - 72, 1272);

  // Share via Web Share API if supported (mobile), else download PNG directly
  const fileName = `credo-statistik-${u.raw_username || "profil"}.png`;
  const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
  if (blob && navigator.canShare) {
    try {
      const shareFile = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare({ files: [shareFile] })) {
        await navigator.share({
          title: tr(`Statistik Progres ${u.name} di credo*`, `${u.name}'s Progress Stats on credo*`),
          text: tr(`Lihat perkembangan aktivitas dan kategori progresku di credo*!`, `Check out my activity growth and progress stats on credo*!`),
          files: [shareFile],
        });
        toast(tr("Gambar statistik berhasil dibagikan!", "Statistics image shared!"));
        return;
      }
    } catch (_) {
      // Fall through to clean direct download
    }
  }

  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  toast(tr("Gambar statistik (PNG) berhasil diunduh! Siap dibagikan.", "Statistics image (PNG) downloaded! Ready to share."));
}

function openExportProfileModal(targetUserId) {
  const safeId = esc(targetUserId || "");
  const { showcases, certs } = resolveTargetProfileData(targetUserId);
  const proWorksCount = showcases.filter((s) => isProfessionalCategory(s.category)).length;
  const nonProWorksCount = showcases.filter((s) => !isProfessionalCategory(s.category)).length;
  const proCertsCount = certs.filter((c) => {
    const m = resolveCertCategory(c);
    return !m.category || isProfessionalCategory(m.category);
  }).length;
  const nonProCertsCount = certs.filter((c) => {
    const m = resolveCertCategory(c);
    return Boolean(m.category) && !isProfessionalCategory(m.category);
  }).length;

  const isOwnExport = !targetUserId || targetUserId === CURRENT_SESSION?.user?.id || targetUserId === STATE?.user?.id;
  const proExportAction = isOwnExport
    ? `closeModal('exportProfileModal');openCvReviewModal('${safeId}')`
    : `closeModal('exportProfileModal');exportPortfolioPdf('${safeId}', 'pro')`;

  document.getElementById("exportProfileModalBody").innerHTML = `
    <div class="export-choice-grid">
      <button type="button" id="btnExportProPdf" class="export-choice-card export-choice-primary" onclick="${proExportAction}">
        <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;">
          <span style="color:var(--accent-text);flex-shrink:0;margin-top:2px;">${icon("briefcase")}</span>
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span style="font-weight:800;font-size:14.5px;">${tr("CV &amp; Portofolio Profesional (PDF)", "Professional CV &amp; Portfolio (PDF)")}</span>
              <span class="lime-pill" style="font-size:10px;">ATS + AI POLISH</span>
            </div>
            <div class="muted-sub" style="margin-top:3px;font-size:12.5px;">${tr(
              `Periksa dulu, gunakan nama asli privat, &amp; poles pengalaman dengan AI sebelum unduh PDF ATS (${proWorksCount} karya/pengalaman · ${proCertsCount} sertifikat).`,
              `Review first, use your private legal name, &amp; polish experiences with AI before downloading ATS PDF (${proWorksCount} pro works · ${proCertsCount} certs).`
            )}</div>
          </div>
        </div>
        ${icon("arrowRight")}
      </button>
      <button type="button" id="btnExportNonProPdf" class="export-choice-card" onclick="closeModal('exportProfileModal');exportPortfolioPdf('${safeId}', 'life')">
        <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;">
          <span style="color:var(--text-primary);flex-shrink:0;margin-top:2px;">${icon("fileText")}</span>
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:14.5px;">${tr("Portofolio Non-Profesional (PDF)", "Personal / Non-Pro Portfolio (PDF)")}</div>
            <div class="muted-sub" style="margin-top:3px;font-size:12.5px;">${tr(
              `Ringkasan karya hobi, kreativitas, olahraga, &amp; personal terpisah dari CV kerja (${nonProWorksCount} karya · ${nonProCertsCount} sertifikat).`,
              `Summary of hobbies, creative projects, fitness &amp; personal milestones separate from your work CV (${nonProWorksCount} works · ${nonProCertsCount} certs).`
            )}</div>
          </div>
        </div>
        ${icon("arrowRight")}
      </button>
      <button type="button" id="btnCopyRecruiterLink" class="export-choice-card" onclick="closeModal('exportProfileModal');shareRecruiterProfileLink('${esc(resolveTargetProfileData(targetUserId).u?.raw_username || "")}')">
        <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;">
          <span style="color:var(--accent-text);flex-shrink:0;margin-top:2px;">${icon("link")}</span>
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:14.5px;">${tr("Salin Link Mode Rekruter", "Copy Recruiter View Link")}</div>
            <div class="muted-sub" style="margin-top:3px;font-size:12.5px;">${tr("Membuka langsung tab Showcase Profesional tanpa gangguan sosial — cocok ditaruh di lamaran/WA HRD.", "Opens directly to your clean Professional Showcase — ideal for job applications & HRD chats.")}</div>
          </div>
        </div>
        ${icon("arrowRight")}
      </button>
      <button type="button" id="btnExportStoryCard" class="export-choice-card" onclick="closeModal('exportProfileModal');downloadStoryCard('${safeId}')">
        <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;">
          <span style="color:var(--accent-text);flex-shrink:0;margin-top:2px;">${icon("image")}</span>
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:14.5px;">${tr("Kartu Story 9:16 (PNG)", "9:16 Story Card (PNG)")}</div>
            <div class="muted-sub" style="margin-top:3px;font-size:12.5px;">${tr("Unduh kartu vertikal siap bagikan ke IG Story atau WA Status.", "Download a vertical card ready for IG Story or WhatsApp Status.")}</div>
          </div>
        </div>
        ${icon("arrowRight")}
      </button>
    </div>
  `;
  openModal("exportProfileModal");
  hydrateIcons();
}

function shareRecruiterProfileLink(username) {
  const clean = String(username || STATE.user?.raw_username || "").trim().replace(/^@/, "");
  if (!clean || clean === "tamu") {
    toast(tr("Masuk dulu untuk menyalin tautan rekruter pribadimu.", "Sign in first to copy your recruiter link."));
    return;
  }
  const url = `${window.location.origin}/?u=${encodeURIComponent(clean)}&view=pro`;
  navigator.clipboard?.writeText(url).catch(() => {});
  toast(tr(`Link Mode Rekruter disalin: ${url}`, `Recruiter View link copied: ${url}`));
}

function shareProfileLink(username) {
  const clean = String(username || STATE.user?.raw_username || "").trim().replace(/^@/, "");
  if (!clean || clean === "tamu") {
    toast(tr("Masuk dulu untuk membagikan tautan profil pribadimu.", "Sign in first to share your personal profile link."));
    return;
  }
  const shareUrl = `${window.location.origin}/?u=${encodeURIComponent(clean)}`;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(shareUrl).then(
      () => toast(tr(`Tautan profil disalin: ${shareUrl}`, `Profile link copied: ${shareUrl}`)),
      () => toast(tr(`Bagikan tautan: ${shareUrl}`, `Share link: ${shareUrl}`))
    );
  } else {
    const ta = document.createElement("textarea");
    ta.value = shareUrl;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    ta.remove();
    toast(tr(`Tautan profil disalin: ${shareUrl}`, `Profile link copied: ${shareUrl}`));
  }
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, maxWidth, maxLines = 3) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines = [];
  let line = words[0];
  for (let i = 1; i < words.length; i++) {
    const test = `${line} ${words[i]}`;
    if (ctx.measureText(test).width <= maxWidth) {
      line = test;
    } else {
      lines.push(line);
      line = words[i];
      if (lines.length === maxLines - 1) {
        const rest = [line, ...words.slice(i + 1)].join(" ");
        let trimmed = rest;
        while (trimmed.length > 3 && ctx.measureText(trimmed + "…").width > maxWidth) {
          trimmed = trimmed.slice(0, -1);
        }
        lines.push(trimmed === rest ? trimmed : `${trimmed}…`);
        return lines;
      }
    }
  }
  lines.push(line);
  return lines;
}

function loadCanvasImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    if (!src.startsWith("data:")) img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function downloadStoryCard(targetUserId) {
  const { u, showcases, following, followers, likes } = resolveTargetProfileData(targetUserId);
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");

  // 1. Carbon Background + Subtle Grid + Acid Lime Glow
  ctx.fillStyle = "#101012";
  ctx.fillRect(0, 0, 1080, 1920);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.035)";
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= 1080; gx += 72) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, 1920);
    ctx.stroke();
  }
  for (let gy = 0; gy <= 1920; gy += 72) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(1080, gy);
    ctx.stroke();
  }

  const glow = ctx.createRadialGradient(920, 220, 30, 920, 220, 560);
  glow.addColorStop(0, "rgba(167, 75, 49, 0.22)");
  glow.addColorStop(1, "rgba(167, 75, 49, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, 1920);

  // 2. Top Header Wordmark
  ctx.font = "800 54px 'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "#F4F4F6";
  ctx.fillText("credo", 84, 148);
  const credoW = ctx.measureText("credo").width;
  ctx.fillStyle = "#A74B31";
  ctx.fillText("*", 84 + credoW + 2, 148);

  drawRoundedRect(ctx, 680, 102, 316, 56, 28);
  ctx.fillStyle = "#1B1B20";
  ctx.fill();
  ctx.strokeStyle = "#32323B";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#A74B31";
  ctx.textAlign = "center";
  ctx.fillText("PORTOFOLIO KREATOR", 838, 138);
  ctx.textAlign = "left";

  // 3. Main Profile Hero Card
  drawRoundedRect(ctx, 72, 210, 936, 980, 44);
  ctx.fillStyle = "#18181C";
  ctx.fill();
  ctx.strokeStyle = "#2E2E36";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Avatar + Brand Ring (tanpa status streak)
  const cx = 540;
  const cy = 385;
  const r = 112;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
  ctx.strokeStyle = "#A74B31";
  ctx.lineWidth = 10;
  ctx.stroke();

  const avImg = await loadCanvasImage(u.avatar_url);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  if (avImg) {
    const side = Math.min(avImg.width, avImg.height);
    ctx.drawImage(avImg, (avImg.width - side) / 2, (avImg.height - side) / 2, side, side, cx - r, cy - r, r * 2, r * 2);
  } else {
    ctx.fillStyle = "#232329";
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.font = "800 78px 'Bricolage Grotesque', sans-serif";
    ctx.fillStyle = "#A74B31";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(u.avatar, cx, cy + 4);
    ctx.textBaseline = "alphabetic";
  }
  ctx.restore();

  // Name & Handle
  ctx.textAlign = "center";
  ctx.font = "800 58px 'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "#F4F4F6";
  ctx.fillText(u.name.slice(0, 26), cx, 580);

  ctx.font = "600 30px 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "#A1A1AA";
  ctx.fillText(u.handle, cx, 632);

  // Equipped Dual Titles
  const rarityHex = { bronze: "#CD7F32", silver: "#CBD5E1", gold: "#FACC15", epic: "#C084FC", legend: "#A74B31" };
  const equippedTitles = [u.pro_title, u.life_title].filter(Boolean);
  let nextY = 678;
  if (equippedTitles.length) {
    ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
    const gap = 16;
    const widths = equippedTitles.map((t) => Math.max(170, ctx.measureText(t.name).width + 54));
    const totalW = widths.reduce((a, b) => a + b, 0) + gap * (equippedTitles.length - 1);
    let sx = cx - totalW / 2;
    equippedTitles.forEach((t, idx) => {
      const col = rarityHex[(t.rarity || "silver").toLowerCase()] || "#A74B31";
      const bw = widths[idx];
      drawRoundedRect(ctx, sx, nextY, bw, 50, 25);
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.fillText(`● ${t.name}`, sx + bw / 2, nextY + 33);
      sx += bw + gap;
    });
    nextY += 86;
  } else {
    nextY += 16;
  }

  // Bio
  ctx.font = "500 28px 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "#D4D4D8";
  const bioLines = wrapCanvasText(ctx, u.bio || "Membangun portofolio lewat progres kecil yang konsisten di credo*.", 800, 3);
  bioLines.forEach((line, i) => {
    ctx.fillText(line, cx, nextY + 26 + i * 40);
  });

  // Level & XP Progress Bar
  const barY = 900;
  const barX = 136;
  const barW = 808;
  ctx.textAlign = "left";
  ctx.font = "700 25px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#F4F4F6";
  ctx.fillText(`LEVEL ${u.level}`, barX, barY);
  ctx.textAlign = "right";
  ctx.fillStyle = "#A74B31";
  ctx.fillText(`${u.xp} XP`, barX + barW, barY);

  const lvStateCard = computeLevelStateFromXp(u.xp);
  const pct = Math.min(1, Math.max(0.05, lvStateCard.pct / 100));
  drawRoundedRect(ctx, barX, barY + 18, barW, 22, 11);
  ctx.fillStyle = "#27272E";
  ctx.fill();
  drawRoundedRect(ctx, barX, barY + 18, Math.round(barW * pct), 22, 11);
  ctx.fillStyle = "#A74B31";
  ctx.fill();

  // Stats Row (Following / Followers / Suka)
  const statY = 995;
  const stats = [
    { label: "FOLLOWING", val: String(following) },
    { label: "FOLLOWERS", val: String(followers) },
    { label: tr("SUKA PROFIL", "PROFILE LIKES"), val: String(likes) },
  ];
  const boxW = 252;
  const startStatX = 136;
  stats.forEach((st, idx) => {
    const bx = startStatX + idx * (boxW + 26);
    drawRoundedRect(ctx, bx, statY, boxW, 134, 24);
    ctx.fillStyle = "#121215";
    ctx.fill();
    ctx.strokeStyle = "#2A2A33";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.font = "800 42px 'Bricolage Grotesque', sans-serif";
    ctx.fillStyle = "#F4F4F6";
    ctx.fillText(st.val, bx + boxW / 2, statY + 66);
    ctx.font = "700 18px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#8A8A96";
    ctx.fillText(st.label, bx + boxW / 2, statY + 104);
  });

  // 4. Latest Showcase Highlights
  drawRoundedRect(ctx, 72, 1230, 936, 400, 38);
  ctx.fillStyle = "#18181C";
  ctx.fill();
  ctx.strokeStyle = "#2E2E36";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#A74B31";
  ctx.fillText("SHOWCASE TERBARU", 122, 1292);

  const topTwo = showcases.slice(0, 2);
  if (topTwo.length) {
    topTwo.forEach((sc, idx) => {
      const sy = 1330 + idx * 136;
      drawRoundedRect(ctx, 118, sy, 844, 114, 22);
      ctx.fillStyle = "#121215";
      ctx.fill();
      ctx.strokeStyle = "#2A2A33";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.font = "800 30px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "#F4F4F6";
      const tShort = sc.title.length > 36 ? sc.title.slice(0, 35) + "…" : sc.title;
      ctx.fillText(tShort, 148, sy + 50);

      ctx.font = "600 22px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#A1A1AA";
      const dm = getDifficultyMeta(sc.difficulty);
      ctx.fillText(`${sc.category}  ·  ${dm.label} (+${sc.xp_earned || dm.xp} XP)`, 148, sy + 88);
    });
  } else {
    ctx.font = "600 28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = "#A1A1AA";
    ctx.fillText("Sedang mencatat progres dan membangun karya baru.", 122, 1420);
  }

  // 5. Footer CTA Pill
  const hostDisplay = window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost"
    ? "credo.web.id"
    : window.location.hostname;
  const profileLinkText = `${hostDisplay}/?u=${u.raw_username || "credo"}`;

  drawRoundedRect(ctx, 150, 1682, 780, 96, 48);
  ctx.fillStyle = "#A74B31";
  ctx.fill();
  ctx.textAlign = "center";
  ctx.font = "800 34px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(profileLinkText, 540, 1742);

  ctx.font = "600 24px 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "#71717A";
  ctx.fillText("Progres kecil, cerita besar.", 540, 1838);

  // Trigger Download
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = `credo-story-${u.raw_username || "profil"}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  toast(tr("Kartu Story 9:16 berhasil diunduh!", "9:16 Story Card downloaded!"));
}

function formatAtsMonthYear(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(isEn() ? "en-US" : "id-ID", { month: "short", year: "numeric" });
}

function splitStoryToAtsBullets(storyText) {
  const clean = stripEmojis(String(storyText || "").trim());
  if (!clean) return [];
  const lines = clean
    .split(/\r?\n+/)
    .map((l) => l.replace(/^[\-\*\u2022]\s*/, "").trim())
    .filter(Boolean);
  if (lines.length >= 2) return lines.slice(0, 5);
  // Split long single paragraph into crisp scannable ATS bullet points by sentence
  const sentences = clean
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 4);
  return sentences.length >= 2 ? sentences.slice(0, 4) : [clean];
}

function buildAtsPortfolioHtml(targetUserId, track = "pro", reviewDraft = null) {
  const isPro = track !== "life";
  const { u, showcases, certs, logs } = resolveTargetProfileData(targetUserId);
  const hostDisplay = window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost"
    ? "credo.web.id"
    : window.location.hostname;
  const profileUrl = isPro
    ? `https://${hostDisplay}/?u=${encodeURIComponent(u.raw_username || "")}&view=pro`
    : `https://${hostDisplay}/?u=${encodeURIComponent(u.raw_username || "")}`;
  const cvIsEn = isPro && reviewDraft && reviewDraft.outputLang ? reviewDraft.outputLang === "en" : isEn();
  const cvTr = (idTxt, enTxt) => (cvIsEn ? enTxt : idTxt);
  const locale = cvIsEn ? "en-US" : "id-ID";
  const todayStr = new Date().toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });

  // Strict separation: Professional vs Non-Professional works, certificates, and logs
  const filteredShowcases = showcases.filter((s) =>
    isPro ? isProfessionalCategory(s.category) : !isProfessionalCategory(s.category)
  );
  const filteredCerts = certs.filter((c) => {
    const m = resolveCertCategory(c);
    if (!m.category) return isPro; // Uncategorized legacy certs default to Professional CV
    return isPro ? isProfessionalCategory(m.category) : !isProfessionalCategory(m.category);
  });
  const filteredLogs = logs.filter((l) => {
    const m = resolveLogCategory(l);
    const cat = m.category || "Cerita Harian";
    return isPro ? isProfessionalCategory(cat) : !isProfessionalCategory(cat);
  });

  // Extract clean machine-readable skills / focus keywords from categories & sub-categories
  const skillSet = new Set();
  filteredShowcases.forEach((s) => {
    if (s.category) skillSet.add(tCat(s.category));
    parseSubCategories(s.sub_category).forEach((sub) => skillSet.add(tSub(sub)));
  });
  filteredCerts.forEach((c) => {
    const m = resolveCertCategory(c);
    if (m.category) skillSet.add(tCat(m.category));
    parseSubCategories(m.sub_category).forEach((sub) => skillSet.add(tSub(sub)));
  });
  filteredLogs.forEach((l) => {
    const m = resolveLogCategory(l);
    if (m.category && m.category !== "Cerita Harian") skillSet.add(tCat(m.category));
    parseSubCategories(m.sub_category).forEach((sub) => skillSet.add(tSub(sub)));
  });
  const defaultSkillsList = Array.from(skillSet).filter(Boolean).slice(0, 24);
  const skillsList =
    isPro && reviewDraft && Array.isArray(reviewDraft.skillsList)
      ? reviewDraft.skillsList.filter(Boolean)
      : defaultSkillsList;

  // Compute Career Fit role headline for Professional CV
  let roleHeadline = "";
  if (isPro) {
    if (reviewDraft && typeof reviewDraft.headline === "string") {
      roleHeadline = reviewDraft.headline.trim();
    } else {
      const analytics = u.id ? computePersonalAnalytics(u.id) : null;
      const topRole = analytics?.careerFit?.primaryRole?.title || "";
      const parts = [topRole, u.pro_title?.name].filter(Boolean);
      roleHeadline = parts.join(" | ");
    }
  } else {
    roleHeadline = [tr("Portofolio Personal & Non-Profesional", "Personal & Creative Portfolio"), u.life_title?.name]
      .filter(Boolean)
      .join(" | ");
  }

  const cvCandidateName =
    isPro && reviewDraft && reviewDraft.activeName
      ? String(reviewDraft.activeName).trim()
      : u.name;

  // Contact line (single-line pipe-separated plain text — gold standard for ATS parsers)
  const contactParts = [];
  if (u.email) contactParts.push(`<a href="mailto:${esc(u.email)}">${esc(u.email)}</a>`);
  if (u.website) {
    const safeWeb = safeExternalHref(u.website);
    contactParts.push(safeWeb ? `<a href="${esc(safeWeb)}">${esc(u.website)}</a>` : esc(u.website));
  }
  contactParts.push(`<a href="${esc(profileUrl)}">${esc(profileUrl)}</a>`);

  // Clean summary text (zero emojis, zero gamification XP/level/streak noise)
  const cleanBio = stripEmojis(u.bio || "");
  const autoSummary = isPro
    ? skillsList.length
      ? tr(
          `Kandidat dengan rekam jejak proyek terverifikasi di bidang ${skillsList.slice(0, 4).join(", ")}. Aktif mendokumentasikan proses pengerjaan proyek nyata dan pembelajaran berkelanjutan.`,
          `Candidate with documented project experience in ${skillsList.slice(0, 4).join(", ")}. Actively builds and documents real-world deliverables and continuous learning.`
        )
      : ""
    : tr(
        "Dokumentasi karya personal, minat kreatif, dan pengembangan diri di luar pekerjaan formal.",
        "Curated record of personal projects, creative pursuits, and non-professional milestones."
      );
  const summaryText =
    isPro && reviewDraft && typeof reviewDraft.summary === "string"
      ? stripEmojis(reviewDraft.summary.trim())
      : (cleanBio || autoSummary);

  const activeEntries =
    isPro && reviewDraft && Array.isArray(reviewDraft.entries)
      ? reviewDraft.entries.filter((ent) => ent.checked)
      : filteredShowcases.map((s) => {
          const em = getExperienceMeta(s);
          return {
            id: s.id,
            title: s.title,
            period: em?.period || formatAtsMonthYear(s.created_at),
            category: s.category,
            sub_category: s.sub_category,
            story: s.story,
            project_url: s.project_url,
            co_authors: s.co_authors,
            user_id: s.user_id,
          };
        });

  const projectRows = activeEntries.length
    ? activeEntries
        .map((s) => {
          const dateStr = String(s.period || "").trim();
          const subsStr = formatSubs(s.sub_category);
          const roleTag = u.id && s.user_id && s.user_id !== u.id ? ` (${tr("Kolaborator / Co-Author", "Co-Author")})` : "";
          const coList =
            Array.isArray(s.co_authors) && s.co_authors.length
              ? `${tr("Tim / Kolaborator", "Collaborators")}: ${s.co_authors.map((c) => "@" + c).join(", ")}`
              : "";
          const bullets = splitStoryToAtsBullets(s.story);
          const linkSafe = s.project_url ? safeExternalHref(s.project_url) : "";
          return `
            <article class="entry">
              <div class="entry-header">
                <h3>${esc(stripEmojis(s.title || tr("Proyek", "Project")))}${esc(roleTag)}</h3>
                ${dateStr ? `<span class="entry-date">${esc(stripEmojis(dateStr))}</span>` : ""}
              </div>
              <p class="entry-sub">${esc(tCat(s.category))}${subsStr ? ` — ${esc(subsStr)}` : ""}</p>
              ${
                bullets.length
                  ? `<ul class="entry-bullets">${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
                  : ""
              }
              ${linkSafe ? `<p class="entry-meta">${tr("Tautan Proyek", "Project URL")}: <a href="${esc(linkSafe)}">${esc(linkSafe)}</a></p>` : ""}
              ${coList ? `<p class="entry-meta">${esc(coList)}</p>` : ""}
            </article>
          `;
        })
        .join("")
    : `<p class="empty">${
        isPro
          ? tr("Belum ada pengalaman atau karya Profesional yang dipilih untuk CV.", "No Professional experiences or works selected for CV yet.")
          : tr("Belum ada karya Non-Profesional yang ditambahkan ke Showcase.", "No Personal / Non-Pro works added to Showcase yet.")
      }</p>`;

  const certRows = filteredCerts.length
    ? filteredCerts
        .map((c) => {
          const cMeta = resolveCertCategory(c);
          const subTxt = cMeta.sub_category ? ` (${formatSubs(cMeta.sub_category)})` : "";
          return `
            <article class="entry compact">
              <div class="entry-header">
                <h3>${esc(stripEmojis(c.title))}</h3>
                ${c.issue_date ? `<span class="entry-date">${esc(stripEmojis(c.issue_date))}</span>` : ""}
              </div>
              <p class="entry-sub">${esc(stripEmojis(c.issuer))}${cMeta.category ? ` — ${esc(tCat(cMeta.category))}${esc(subTxt)}` : ""}${c.credential_id ? ` | ${tr("ID Kredensial", "Credential ID")}: ${esc(c.credential_id)}` : ""}</p>
            </article>
          `;
        })
        .join("")
    : "";

  const logRows = filteredLogs.length
    ? `<ul class="log-list">
        ${filteredLogs
          .slice(0, 6)
          .map((l) => {
            const dStr = formatAtsMonthYear(l.created_at);
            return `<li><strong>${esc(stripEmojis(l.title))}</strong>${dStr ? ` (${esc(dStr)})` : ""}: ${esc(stripEmojis(l.summary))}</li>`;
          })
          .join("")}
       </ul>`
    : "";

  const docTitle = isPro
    ? `${tr("CV Profesional", "Professional CV")} - ${cvCandidateName}`
    : `${tr("Portofolio Personal", "Personal Portfolio")} - ${cvCandidateName}`;

  return `<!DOCTYPE html>
<html lang="${cvIsEn ? "en" : "id"}">
<head>
<meta charset="UTF-8" />
<title>${esc(docTitle)}</title>
<style>
  @page { size: A4; margin: 16mm 18mm; }
  * { box-sizing: border-box; }
  body {
    font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
    font-size: 10.5pt;
    line-height: 1.48;
    color: #111111;
    background: #FFFFFF;
    margin: 0;
    padding: 24px;
  }
  main {
    max-width: 740px;
    margin: 0 auto;
  }
  a {
    color: #111111;
    text-decoration: underline;
  }
  .print-toolbar {
    margin-bottom: 18px;
    padding: 10px 14px;
    border-radius: 8px;
    background: #F4F4F6;
    border: 1px solid #D4D4D8;
    font-size: 12.5px;
    color: #27272A;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .print-btn {
    background: #A74B31;
    color: #FFFFFF;
    border: 0;
    padding: 8px 14px;
    border-radius: 6px;
    font-weight: 700;
    font-size: 12.5px;
    cursor: pointer;
    flex-shrink: 0;
  }
  header.cv-header {
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1.5px solid #111111;
  }
  header.cv-header h1 {
    margin: 0 0 4px;
    font-size: 20pt;
    font-weight: 700;
    line-height: 1.15;
    color: #000000;
    letter-spacing: -0.01em;
  }
  .cv-headline {
    margin: 0 0 6px;
    font-size: 11pt;
    font-weight: 700;
    color: #333333;
  }
  .cv-contact {
    margin: 0;
    font-size: 9.5pt;
    color: #222222;
    word-break: break-word;
  }
  section.cv-section {
    margin-top: 15px;
  }
  section.cv-section h2 {
    margin: 0 0 8px;
    padding-bottom: 3px;
    border-bottom: 1px solid #333333;
    font-size: 10.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #000000;
  }
  .summary-text {
    margin: 0;
    font-size: 10pt;
    color: #1A1A1A;
  }
  .skills-text {
    margin: 0;
    font-size: 10pt;
    color: #1A1A1A;
  }
  .entry {
    margin-bottom: 11px;
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .entry.compact {
    margin-bottom: 8px;
  }
  .entry-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 2px;
  }
  .entry-header h3 {
    margin: 0;
    font-size: 10.8pt;
    font-weight: 700;
    color: #000000;
  }
  .entry-date {
    font-size: 9.5pt;
    font-weight: 400;
    color: #333333;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .entry-sub {
    margin: 1px 0 4px;
    font-size: 9.5pt;
    font-style: italic;
    color: #333333;
  }
  .entry-bullets {
    margin: 3px 0 4px;
    padding-left: 18px;
    font-size: 10pt;
    color: #1A1A1A;
  }
  .entry-bullets li {
    margin-bottom: 2px;
  }
  .entry-meta {
    margin: 2px 0 0;
    font-size: 9.2pt;
    color: #222222;
    word-break: break-all;
  }
  .log-list {
    margin: 0;
    padding-left: 18px;
    font-size: 9.8pt;
    color: #1A1A1A;
  }
  .log-list li {
    margin-bottom: 4px;
  }
  .empty {
    margin: 0;
    font-size: 9.8pt;
    color: #555555;
    font-style: italic;
  }
  footer.cv-footer {
    margin-top: 20px;
    padding-top: 8px;
    border-top: 1px solid #CCCCCC;
    font-size: 8.5pt;
    color: #555555;
  }
  @media print {
    body { padding: 0; }
    .print-toolbar { display: none !important; }
    a { text-decoration: none; color: #111111; }
  }
</style>
</head>
<body>
  <main data-cv-track="${isPro ? "pro" : "life"}" data-ats-friendly="true">
    <div class="print-toolbar">
      <span>${
        isPro
          ? tr("Format <strong>CV ATS-Friendly</strong> (1 kolom, teks terbaca mesin). Pilih <strong>Save as PDF / Simpan sebagai PDF</strong> saat mencetak.", "<strong>ATS-Friendly Resume Format</strong> (single-column, machine-readable text). Choose <strong>Save as PDF</strong> when printing.")
          : tr("Format <strong>Portofolio Non-Profesional</strong> (1 kolom rapi). Pilih <strong>Save as PDF / Simpan sebagai PDF</strong> saat mencetak.", "<strong>Personal Portfolio Format</strong> (clean single-column). Choose <strong>Save as PDF</strong> when printing.")
      }</span>
      <button type="button" class="print-btn" onclick="window.print()">${tr("Simpan / Cetak PDF", "Save / Print PDF")}</button>
    </div>

    <header class="cv-header">
      <h1>${esc(stripEmojis(cvCandidateName))}</h1>
      ${roleHeadline ? `<p class="cv-headline">${esc(stripEmojis(roleHeadline))}</p>` : ""}
      <p class="cv-contact">${contactParts.join(" | ")}</p>
    </header>

    ${
      summaryText
        ? `<section class="cv-section">
             <h2>${isPro ? cvTr("Ringkasan Profesional", "Professional Summary") : cvTr("Tentang Saya", "About")}</h2>
             <p class="summary-text">${esc(summaryText)}</p>
           </section>`
        : ""
    }

    ${
      skillsList.length
        ? `<section class="cv-section">
             <h2>${isPro ? cvTr("Keahlian & Kompetensi Utama", "Core Skills & Competencies") : cvTr("Minat & Bidang Kreatif", "Interests & Creative Areas")}</h2>
             <p class="skills-text">${esc(skillsList.join(", "))}</p>
           </section>`
        : ""
    }

    <section class="cv-section">
      <h2>${isPro ? cvTr("Pengalaman Kerja &amp; Proyek Profesional", "Work Experience &amp; Professional Projects") : cvTr("Karya &amp; Aktivitas Personal", "Personal Projects &amp; Activities")}</h2>
      ${projectRows}
    </section>

    ${
      certRows
        ? `<section class="cv-section">
             <h2>${isPro ? cvTr("Sertifikasi & Pencapaian", "Certifications & Achievements") : cvTr("Penghargaan & Sertifikat Personal", "Personal Recognition & Certificates")}</h2>
             ${certRows}
           </section>`
        : ""
    }

    ${
      logRows
        ? `<section class="cv-section">
             <h2>${isPro ? cvTr("Pembelajaran & Aktivitas Profesional Terbaru", "Recent Professional Learning & Activity") : cvTr("Catatan Progres Personal Terbaru", "Recent Personal Progress Logs")}</h2>
             ${logRows}
           </section>`
        : ""
    }

    <footer class="cv-footer">
      ${esc(cvTr("Diperbarui", "Updated"))}: ${esc(todayStr)} | ${esc(cvTr("Portofolio Online", "Online Portfolio"))}: ${esc(profileUrl)}
    </footer>
  </main>
  <script>window.addEventListener("load", () => { setTimeout(() => window.print(), 250); });</script>
</body>
</html>`;
}

function exportPortfolioPdf(targetUserId, track = "pro", reviewDraft = null) {
  const isPro = track !== "life";
  const html = buildAtsPortfolioHtml(targetUserId, isPro ? "pro" : "life", reviewDraft);

  const popup = window.open("", "_blank");
  if (popup) {
    popup.document.open();
    popup.document.write(html);
    popup.document.close();
    toast(
      isPro
        ? tr("CV Profesional ATS-Friendly siap disimpan sebagai PDF!", "ATS-Friendly Professional CV ready to save as PDF!")
        : tr("Portofolio Non-Profesional siap disimpan sebagai PDF!", "Personal Portfolio ready to save as PDF!")
    );
  } else {
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);
    iframe.contentDocument.open();
    iframe.contentDocument.write(html);
    iframe.contentDocument.close();
    setTimeout(() => {
      try { iframe.contentWindow.focus(); iframe.contentWindow.print(); } catch (_) {}
      setTimeout(() => iframe.remove(), 2000);
    }, 300);
    toast(tr("Membuka dialog simpan PDF...", "Opening PDF save dialog..."));
  }
}

/* ==================== v39: CV IMPORTER (PDF/IMAGE -> SHOWCASE EXPERIENCE) ==================== */
function openCvImportModal() {
  if (!requireAuthOrPrompt(tr("Masuk dulu untuk mengimpor CV ke Showcase.", "Please sign in first to import your CV."))) return;
  UI.cvImportState = {
    fileName: "",
    filePayload: null,
    scanning: false,
    importing: false,
    parsed: null,
    saveLegalName: true,
    legalName: "",
    experiences: [],
    certificates: [],
    note: "",
  };
  const tEl = document.getElementById("cvImportModalTitle");
  const sEl = document.getElementById("cvImportModalSub");
  if (tEl) tEl.textContent = tr("Impor CV ke Showcase", "Import CV to Showcase");
  if (sEl) sEl.textContent = tr(
    "Unggah CV (PDF/gambar), AI akan memindai riwayat kerjamu menjadi kartu Experience editorial di Showcase Profesional.",
    "Upload your CV (PDF/image), AI will scan your work history into editorial Experience cards in your Professional Showcase."
  );
  renderCvImportModal();
  openModal("cvImportModal");
}

function renderCvImportModal() {
  const body = document.getElementById("cvImportModalBody");
  if (!body) return;
  const st = UI.cvImportState || {};
  const proCats = SHOWCASE_CATEGORIES.filter((c) => isProfessionalCategory(c.id));

  const uploadBlock = `
    <div class="cv-dropzone">
      <span style="color:var(--accent-text);">${icon("fileText")}</span>
      <div style="font-weight:700;font-size:14px;">${
        st.fileName
          ? esc(st.fileName)
          : tr("Pilih file CV kamu (PDF, JPG, PNG, atau WebP)", "Select your CV file (PDF, JPG, PNG, or WebP)")
      }</div>
      <div class="muted-sub" style="margin:0;font-size:12px;">${tr(
        "Maksimal 5 MB. Pengalaman tanpa foto otomatis tampil dengan kartu cover editorial (0 KB storage).",
        "Max 5 MB. Experiences without photos automatically get clean editorial typographic covers (0 KB storage)."
      )}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
        <label class="btn-ghost" for="cvImportFileInput" style="cursor:pointer;">
          ${icon("upload")}
          <span>${st.fileName ? tr("Ganti File CV", "Change CV File") : tr("Pilih File CV", "Choose CV File")}</span>
        </label>
        <input id="cvImportFileInput" type="file" accept="application/pdf,image/png,image/jpeg,image/webp" style="display:none;" onchange="handleCvImportFileSelect(event)" />
        ${
          st.filePayload
            ? `<button type="button" id="cvScanRunBtn" class="btn-lime" ${st.scanning ? "disabled" : ""} onclick="scanCvImportWithAI()">
                 ${icon("sparkles")}
                 <span>${st.scanning ? tr("Memindai CV...", "Scanning CV...") : tr("Pindai CV dengan AI", "Scan CV with AI")}</span>
               </button>`
            : ""
        }
      </div>
    </div>
  `;

  if (!st.parsed) {
    body.innerHTML = `
      ${uploadBlock}
      <div class="modal-actions" style="margin-top:16px;">
        <button type="button" class="btn-ghost" onclick="closeModal('cvImportModal')">${tr("Tutup", "Close")}</button>
      </div>
    `;
    hydrateIcons();
    return;
  }

  const legalNameBlock = st.legalName
    ? `<div class="cv-item-card" style="border-color:rgba(167,75,49,0.35);">
         <label class="cv-item-head" style="cursor:pointer;">
           <input type="checkbox" class="cv-item-check" ${st.saveLegalName ? "checked" : ""} onchange="UI.cvImportState.saveLegalName=this.checked" />
           <div style="flex:1;min-width:0;">
             <div style="font-weight:700;font-size:13px;">${tr("Simpan Nama Lengkap Asli (Privat — Khusus Export CV)", "Save Legal Full Name (Private — CV Export Only)")}</div>
             <div class="muted-sub" style="margin:2px 0 6px;font-size:11.5px;">${tr("Tidak ditampilkan ke profil publik.", "Never displayed on your public profile.")}</div>
             <input type="text" id="cvImpLegalName" value="${esc(st.legalName)}" maxlength="80" oninput="UI.cvImportState.legalName=this.value" />
           </div>
         </label>
       </div>`
    : "";

  const expCards = st.experiences.length
    ? st.experiences
        .map((ex, i) => `
          <div class="cv-item-card ${ex.checked ? "" : "unchecked"}">
            <div class="cv-item-head">
              <input type="checkbox" class="cv-item-check" ${ex.checked ? "checked" : ""} onchange="toggleCvImportExp(${i}, this.checked)" />
              <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;">
                <div class="cv-item-grid">
                  <div class="field" style="margin:0;">
                    <label style="font-size:11.5px;">${tr("Jabatan / Role", "Role / Title")}</label>
                    <input type="text" value="${esc(ex.role)}" maxlength="120" oninput="UI.cvImportState.experiences[${i}].role=this.value" />
                  </div>
                  <div class="field" style="margin:0;">
                    <label style="font-size:11.5px;">${tr("Perusahaan / Organisasi", "Company / Organization")}</label>
                    <input type="text" value="${esc(ex.company)}" maxlength="100" oninput="UI.cvImportState.experiences[${i}].company=this.value" />
                  </div>
                </div>
                <div class="cv-item-grid">
                  <div class="field" style="margin:0;">
                    <label style="font-size:11.5px;">${tr("Periode", "Period")}</label>
                    <input type="text" value="${esc(ex.period)}" maxlength="50" oninput="UI.cvImportState.experiences[${i}].period=this.value" />
                  </div>
                  <div class="field" style="margin:0;">
                    <label style="font-size:11.5px;">${tr("Kategori Profesional", "Professional Category")}</label>
                    <select onchange="UI.cvImportState.experiences[${i}].category=this.value">
                      ${proCats.map((c) => `<option value="${esc(c.id)}" ${c.id === ex.category ? "selected" : ""}>${esc(tCat(c.id))}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <div class="field" style="margin:0;">
                  <label style="font-size:11.5px;">${tr("Poin Kontribusi / Deskripsi", "Key Highlights / Description")}</label>
                  <textarea rows="3" oninput="UI.cvImportState.experiences[${i}].story=this.value">${esc(ex.story)}</textarea>
                </div>
              </div>
            </div>
          </div>
        `)
        .join("")
    : `<div class="muted-sub">${tr("Tidak ada pengalaman kerja terdeteksi di dokumen ini.", "No work experiences detected in this document.")}</div>`;

  const certCards = st.certificates.length
    ? `<div class="cv-import-section">
         <span class="mono-tag">${tr("PELATIHAN & SERTIFIKASI TERDETEKSI", "DETECTED TRAININGS & CERTIFICATES")} (${st.certificates.length})</span>
         ${st.certificates
           .map(
             (ct, i) => `
           <div class="cv-item-card ${ct.checked ? "" : "unchecked"}">
             <div class="cv-item-head">
               <input type="checkbox" class="cv-item-check" ${ct.checked ? "checked" : ""} onchange="toggleCvImportCert(${i}, this.checked)" />
               <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;">
                 <div class="cv-item-grid">
                   <div class="field" style="margin:0;">
                     <label style="font-size:11.5px;">${tr("Judul Pelatihan / Sertifikat", "Certificate / Training Title")}</label>
                     <input type="text" value="${esc(ct.title)}" maxlength="120" oninput="UI.cvImportState.certificates[${i}].title=this.value" />
                   </div>
                   <div class="field" style="margin:0;">
                     <label style="font-size:11.5px;">${tr("Penyelenggara &amp; Tahun", "Issuer &amp; Date")}</label>
                     <input type="text" value="${esc(ct.issuer)}" maxlength="100" oninput="UI.cvImportState.certificates[${i}].issuer=this.value" />
                   </div>
                 </div>
               </div>
             </div>
           </div>
         `
           )
           .join("")}
       </div>`
    : "";

  const selectedCount =
    st.experiences.filter((e) => e.checked).length + st.certificates.filter((c) => c.checked).length;

  body.innerHTML = `
    ${uploadBlock}
    ${st.note ? `<div class="cv-ai-note" style="margin-top:10px;">${esc(stripEmojis(st.note))}</div>` : ""}
    ${legalNameBlock ? `<div class="cv-import-section">${legalNameBlock}</div>` : ""}
    <div class="cv-import-section">
      <span class="mono-tag">${tr("PENGALAMAN KERJA -> SHOWCASE PROFESIONAL", "WORK EXPERIENCES -> PROFESSIONAL SHOWCASE")} (${st.experiences.length})</span>
      ${expCards}
    </div>
    ${certCards}
    <div class="modal-actions" style="margin-top:16px;justify-content:space-between;flex-wrap:wrap;">
      <button type="button" class="btn-ghost" onclick="closeModal('cvImportModal')">${tr("Batal", "Cancel")}</button>
      <button type="button" id="cvImportSaveBtn" class="btn-lime" ${st.importing || selectedCount === 0 ? "disabled" : ""} onclick="confirmImportCvToShowcase()">
        ${icon("check")}
        <span>${st.importing ? tr("Mengimpor...", "Importing...") : tr(`Impor ${selectedCount} Item ke Showcase`, `Import ${selectedCount} Items to Showcase`)}</span>
      </button>
    </div>
  `;
  hydrateIcons();
}

function toggleCvImportExp(idx, checked) {
  if (UI.cvImportState?.experiences?.[idx]) {
    UI.cvImportState.experiences[idx].checked = Boolean(checked);
    renderCvImportModal();
  }
}

function toggleCvImportCert(idx, checked) {
  if (UI.cvImportState?.certificates?.[idx]) {
    UI.cvImportState.certificates[idx].checked = Boolean(checked);
    renderCvImportModal();
  }
}

async function handleCvImportFileSelect(e) {
  const file = e.target?.files?.[0];
  if (!file) return;
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  const isImg = file.type.startsWith("image/");
  if (!isPdf && !isImg) {
    toast(tr("Pilih file CV berformat PDF, JPG, PNG, atau WebP.", "Please select a PDF, JPG, PNG, or WebP CV file."));
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    toast(tr("Ukuran file CV maksimal 5 MB.", "Maximum CV file size is 5 MB."));
    return;
  }
  try {
    let payload = null;
    if (isPdf) {
      const dataUrl = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(String(r.result || ""));
        r.onerror = () => reject(new Error(tr("Gagal membaca file PDF.", "Failed to read PDF file.")));
        r.readAsDataURL(file);
      });
      const idx = dataUrl.indexOf(";base64,");
      if (idx < 0) throw new Error(tr("Format PDF tidak valid.", "Invalid PDF format."));
      payload = { data: dataUrl.slice(idx + 8), mime_type: "application/pdf" };
    } else {
      const canvas = await renderImageCanvas(file, 1600, 2200, false);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.84);
      const idx = dataUrl.indexOf(",");
      payload = { data: dataUrl.slice(idx + 1), mime_type: "image/jpeg" };
    }
    UI.cvImportState.fileName = file.name;
    UI.cvImportState.filePayload = payload;
    UI.cvImportState.parsed = null;
    renderCvImportModal();
  } catch (err) {
    toast(err?.message || tr("Gagal memproses file CV.", "Failed to process CV file."));
  }
}

async function scanCvImportWithAI() {
  const st = UI.cvImportState;
  if (!st?.filePayload || st.scanning) return;
  st.scanning = true;
  renderCvImportModal();
  startGlobalLoading();
  try {
    const res = await api(getAiEndpoint(), {
      method: "POST",
      headers: getAiAuthHeaders(),
      body: JSON.stringify({
        mode: "scan_cv",
        lang: getLang(),
        user_name: STATE.user?.name || tr("Kamu", "You"),
        images: [st.filePayload],
      }),
    });
    const parsed = res.cv_import;
    if (!parsed) throw new Error(tr("Hasil pemindaian CV tidak valid.", "Invalid CV scan response."));
    const proCats = SHOWCASE_CATEGORIES.filter((c) => isProfessionalCategory(c.id)).map((c) => c.id);
    st.parsed = parsed;
    st.legalName = stripEmojis(parsed.full_name || "");
    st.saveLegalName = Boolean(st.legalName && !getPrivateLegalFullName());
    st.note = parsed.note || "";
    st.experiences = (parsed.experiences || []).map((ex) => {
      const norm = normalizeAiCategory(ex.category, ex.sub_category);
      const safeCat = proCats.includes(norm.category) ? norm.category : "Bisnis & Startup";
      const highlights = Array.isArray(ex.highlights) ? ex.highlights.map((h) => stripEmojis(h)).filter(Boolean) : [];
      return {
        checked: true,
        role: stripEmojis(ex.role || ""),
        company: stripEmojis(ex.company || ""),
        period: stripEmojis(ex.period || ""),
        category: safeCat,
        sub_category: norm.sub_category || "",
        story: highlights.join("\n"),
      };
    });
    st.certificates = (parsed.certificates || []).map((ct) => {
      const norm = normalizeAiCategory(ct.category, ct.sub_category);
      return {
        checked: true,
        title: stripEmojis(ct.title || ""),
        issuer: stripEmojis(ct.issuer || ""),
        issue_date: stripEmojis(ct.issue_date || ""),
        category: norm.category || "Akademik & Riset",
        sub_category: norm.sub_category || "",
      };
    });
    toast(tr("CV berhasil dipindai! Periksa daftar lalu klik Impor.", "CV scanned! Review the items and click Import."));
  } catch (err) {
    toast(err?.message || tr("Gagal memindai CV dengan AI.", "Failed to scan CV with AI."));
  } finally {
    st.scanning = false;
    stopGlobalLoading();
    renderCvImportModal();
  }
}

async function confirmImportCvToShowcase() {
  const user = requireAuthOrPrompt();
  const st = UI.cvImportState;
  if (!user || !st || st.importing) return;

  const chosenExps = (st.experiences || []).filter((e) => e.checked && (e.role.trim() || e.company.trim()));
  const chosenCerts = (st.certificates || []).filter((c) => c.checked && c.title.trim());
  if (!chosenExps.length && !chosenCerts.length) {
    toast(tr("Centang minimal 1 pengalaman atau sertifikat untuk diimpor.", "Select at least 1 experience or certificate to import."));
    return;
  }

  st.importing = true;
  renderCvImportModal();
  startGlobalLoading();
  try {
    if (st.saveLegalName && st.legalName.trim()) {
      await savePrivateLegalFullName(st.legalName.trim());
    }

    let insertedExps = 0;
    for (const ex of chosenExps) {
      const role = ex.role.trim() || ex.company.trim();
      const company = ex.company.trim();
      const period = ex.period.trim();
      const title = company && !role.toLowerCase().includes(company.toLowerCase()) ? `${role} | ${company}` : role;
      const story = ex.story.trim() || `${role}${company ? ` di ${company}` : ""}${period ? ` (${period})` : ""}.`;
      const rowPayload = {
        user_id: user.id,
        title: title.slice(0, 120),
        category: ex.category || "Bisnis & Startup",
        sub_category: ex.sub_category || "",
        story,
        cover_url: "",
        video_url: "",
        media_items: [{ type: "cv_experience", role, company, period }],
        difficulty: "Normal",
        xp_earned: 15,
        project_url: "",
        co_authors: [],
      };
      if (SB) {
        let { error } = await SB.from("showcases").insert(rowPayload);
        if (error && String(error.message || "").includes("media_items")) {
          const fallbackPayload = { ...rowPayload };
          delete fallbackPayload.media_items;
          ({ error } = await SB.from("showcases").insert(fallbackPayload));
        }
        if (error) throw error;
      } else {
        SB_SHOWCASES.unshift({ id: `cv_exp_${Date.now()}_${insertedExps}`, ...rowPayload, created_at: new Date().toISOString() });
      }
      insertedExps++;
    }

    let insertedCerts = 0;
    for (const ct of chosenCerts) {
      const certPayload = {
        user_id: user.id,
        title: ct.title.trim().slice(0, 120),
        issuer: ct.issuer.trim().slice(0, 100) || "Institusi",
        category: ct.category || "Akademik & Riset",
        sub_category: ct.sub_category || "",
        issue_date: ct.issue_date.trim().slice(0, 30),
        credential_id: "",
        image_url: "",
      };
      if (SB) {
        let { error } = await SB.from("certificates").insert(certPayload);
        if (error && String(error.message || "").includes("category")) {
          const legacyCert = { ...certPayload };
          delete legacyCert.category;
          delete legacyCert.sub_category;
          ({ error } = await SB.from("certificates").insert(legacyCert));
        }
        if (error) throw error;
      } else {
        SB_CERTIFICATES.unshift({ id: `cv_cert_${Date.now()}_${insertedCerts}`, ...certPayload, created_at: new Date().toISOString() });
      }
      insertedCerts++;
    }

    if (insertedExps > 0) {
      await addXpToProfile(user.id, Math.min(insertedExps * 15, 60), { allowStreakBonus: true });
    }
    if (SB) await syncSupabaseData();
    UI.showcaseTrack = "pro";
    UI.profileSubTab = "showcase";
    closeModal("cvImportModal");
    toast(
      tr(
        `Berhasil mengimpor ${insertedExps} pengalaman ke Showcase Profesional${insertedCerts ? ` & ${insertedCerts} sertifikat` : ""}!`,
        `Imported ${insertedExps} experiences to Professional Showcase${insertedCerts ? ` & ${insertedCerts} certificates` : ""}!`
      )
    );
    renderApp();
  } catch (err) {
    toast(err?.message || tr("Gagal mengimpor item CV.", "Failed to import CV items."));
  } finally {
    if (UI.cvImportState) UI.cvImportState.importing = false;
    stopGlobalLoading();
  }
}

/* ==================== v39: PRE-EXPORT CV REVIEWER & AI POLISH ==================== */
function openCvReviewModal(targetUserId) {
  const { u, showcases, certs, logs } = resolveTargetProfileData(targetUserId);
  const proShowcases = showcases.filter((s) => isProfessionalCategory(s.category));
  const proCerts = certs.filter((c) => {
    const m = resolveCertCategory(c);
    return !m.category || isProfessionalCategory(m.category);
  });
  const proLogs = logs.filter((l) => {
    const m = resolveLogCategory(l);
    return isProfessionalCategory(m.category || "Cerita Harian");
  });

  const skillSet = new Set();
  proShowcases.forEach((s) => {
    if (s.category) skillSet.add(tCat(s.category));
    parseSubCategories(s.sub_category).forEach((sub) => skillSet.add(tSub(sub)));
  });
  proCerts.forEach((c) => {
    const m = resolveCertCategory(c);
    if (m.category) skillSet.add(tCat(m.category));
    parseSubCategories(m.sub_category).forEach((sub) => skillSet.add(tSub(sub)));
  });
  proLogs.forEach((l) => {
    const m = resolveLogCategory(l);
    if (m.category && m.category !== "Cerita Harian") skillSet.add(tCat(m.category));
    parseSubCategories(m.sub_category).forEach((sub) => skillSet.add(tSub(sub)));
  });
  const skillsArr = Array.from(skillSet).filter(Boolean).slice(0, 24);

  const analytics = u.id ? computePersonalAnalytics(u.id) : null;
  const topRole = analytics?.careerFit?.primaryRole?.title || "";
  const headline = [topRole, u.pro_title?.name].filter(Boolean).join(" | ");
  const cleanBio = stripEmojis(u.bio || "");
  const autoSummary = skillsArr.length
    ? tr(
        `Kandidat dengan rekam jejak proyek terverifikasi di bidang ${skillsArr.slice(0, 4).join(", ")}. Aktif mendokumentasikan proses pengerjaan proyek nyata dan pembelajaran berkelanjutan.`,
        `Candidate with documented project experience in ${skillsArr.slice(0, 4).join(", ")}. Actively builds and documents real-world deliverables and continuous learning.`
      )
    : "";

  const legalName = getPrivateLegalFullName();
  UI.cvReviewDraft = {
    targetUserId: targetUserId || u.id || "",
    outputLang: isEn() ? "en" : "id",
    useLegalName: Boolean(legalName),
    legalName,
    displayName: u.name,
    activeName: legalName || u.name,
    headline,
    summary: cleanBio || autoSummary,
    skillsText: skillsArr.join(", "),
    proCertsCount: proCerts.length,
    polishing: false,
    aiPolished: false,
    aiNote: "",
    originalSnapshot: null,
    entries: proShowcases.map((s) => {
      const em = getExperienceMeta(s);
      return {
        id: s.id,
        checked: true,
        title: stripEmojis(s.title || ""),
        period: em?.period || formatAtsMonthYear(s.created_at),
        category: s.category,
        sub_category: s.sub_category || "",
        story: stripEmojis(s.story || ""),
        project_url: s.project_url || "",
        co_authors: s.co_authors || [],
        user_id: s.user_id,
      };
    }),
  };

  const tEl = document.getElementById("cvReviewModalTitle");
  const sEl = document.getElementById("cvReviewModalSub");
  if (tEl) tEl.textContent = tr("Periksa & Poles CV Profesional", "Review & Polish Professional CV");
  if (sEl) sEl.textContent = tr(
    "Cek isi CV ATS-mu, pakai nama lengkap asli privat, atau poles bahasa pengalaman dengan AI sebelum unduh PDF.",
    "Review your ATS CV, switch to your private legal full name, or polish wording with AI before downloading PDF."
  );
  renderCvReviewModal();
  openModal("cvReviewModal");
}

function computeAtsCvScore(d) {
  if (!d) return { score: 0, label: tr("Draf Awal", "Draft"), checks: [], tip: "" };
  const checked = (d.entries || []).filter((e) => e.checked);
  const allBulletsText = checked.map((e) => String(e.story || "")).join("\n");
  const fullText = `${d.summary || ""}\n${allBulletsText}`.toLowerCase();

  // 1. Action verbs (ID & EN)
  const verbRe = /\b(mengembangkan|membangun|merancang|memimpin|mengelola|mengoptimalkan|menganalisis|menyusun|meningkatkan|mengurangi|meluncurkan|menjalankan|mengotomatisasi|mengkoordinasikan|membuat|menyelesaikan|mendokumentasikan|built|developed|designed|led|managed|optimized|analyzed|created|increased|reduced|launched|executed|automated|coordinated|improved|delivered|streamlined|researched)\b/i;
  const hasActionVerbs = verbRe.test(fullText);

  // 2. Measurable impact / numbers
  const hasNumbers = /\d+\s*(%|jam|menit|hari|bulan|tahun|orang|klien|user|pengguna|proyek|project|x|k|m|jt|juta|rb|ribu|rp|\$|usd|hours?|days?|months?|years?|clients?|users?|items?)/i.test(fullText) || /\b\d{2,}\b/.test(allBulletsText);

  // 3. Profile completeness & core skills
  const skillsCount = String(d.skillsText || "").split(",").map((s) => s.trim()).filter(Boolean).length;
  const hasCompleteHeader = Boolean((d.activeName || "").trim()) && Boolean((d.headline || "").trim()) && (d.summary || "").trim().length >= 50 && skillsCount >= 3;

  // 4. Structured ATS-readable experience
  const hasStructuredExp = checked.length >= 1 && checked.some((e) => String(e.story || "").trim().split(/\n+/).filter(Boolean).length >= 2);

  let score = 0;
  if (hasActionVerbs) score += 25;
  if (hasNumbers) score += 25;
  if (hasCompleteHeader) score += 25;
  if (hasStructuredExp) score += 25;

  const label = score >= 90 ? tr("Siap Lamar", "Job Ready") : score >= 70 ? tr("Cukup Kuat", "Solid") : score >= 45 ? tr("Perlu Diperkuat", "Needs Polish") : tr("Draf Awal", "Early Draft");
  const checks = [
    { ok: hasCompleteHeader, text: tr("Header, Ringkasan & Skill", "Header, Summary & Skills") },
    { ok: hasStructuredExp, text: tr("Poin Pengalaman Terstruktur", "Structured Experience Bullets") },
    { ok: hasActionVerbs, text: tr("Kata Kerja Aktif ATS", "ATS Action Verbs") },
    { ok: hasNumbers, text: tr("Angka / Dampak Terukur", "Measurable Numbers / Impact") },
  ];

  let tip = tr("Skor ATS sangat bagus! Siap diunduh dan dikirim ke rekruter.", "Great ATS score! Ready to export and send to recruiters.");
  if (!hasCompleteHeader) tip = tr("Lengkapi Nama, Headline, Ringkasan (>=50 huruf), dan minimal 3 skill.", "Fill in Name, Headline, Summary (50+ chars), and at least 3 skills.");
  else if (!hasStructuredExp) tip = tr("Centang min. 1 pengalaman & pecah ceritanya jadi min. 2 baris bullet.", "Check at least 1 experience and split it into 2+ bullet lines.");
  else if (!hasActionVerbs) tip = tr("Klik \"Poles dengan AI\" agar kalimat memakai kata kerja aktif ramah ATS.", "Click \"Polish with AI\" to rewrite bullets with strong ATS action verbs.");
  else if (!hasNumbers) tip = tr("Tambahkan angka nyata jika ada (mis. jumlah klien, durasi, % peningkatan).", "Add real numbers where applicable (clients, time saved, % growth).");

  return { score, label, checks, tip };
}

function setCvOutputLang(lang) {
  const d = UI.cvReviewDraft;
  if (!d) return;
  d.outputLang = lang === "en" ? "en" : "id";
  renderCvReviewModal();
}

function renderCvReviewModal() {
  const body = document.getElementById("cvReviewModalBody");
  const d = UI.cvReviewDraft;
  if (!body || !d) return;
  const ats = computeAtsCvScore(d);
  const outLang = d.outputLang === "en" ? "en" : "id";

  const entriesHtml = d.entries.length
    ? d.entries
        .map(
          (ent, i) => `
          <div class="cv-item-card ${ent.checked ? "" : "unchecked"}">
            <div class="cv-item-head">
              <input type="checkbox" class="cv-item-check" ${ent.checked ? "checked" : ""} onchange="toggleCvReviewEntry(${i}, this.checked)" />
              <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;">
                <div class="cv-item-grid">
                  <div class="field" style="margin:0;">
                    <label style="font-size:11.5px;">${tr("Judul / Role &amp; Perusahaan", "Title / Role &amp; Company")}</label>
                    <input type="text" id="cvRevTitle_${i}" value="${esc(ent.title)}" oninput="UI.cvReviewDraft.entries[${i}].title=this.value" />
                  </div>
                  <div class="field" style="margin:0;">
                    <label style="font-size:11.5px;">${tr("Periode", "Period")}</label>
                    <input type="text" id="cvRevPeriod_${i}" value="${esc(ent.period)}" oninput="UI.cvReviewDraft.entries[${i}].period=this.value" />
                  </div>
                </div>
                <div class="field" style="margin:0;">
                  <label style="font-size:11.5px;">${tr("Poin Pengalaman (1 baris = 1 bullet ATS)", "Experience Bullets (1 line = 1 ATS bullet)")}</label>
                  <textarea rows="3" id="cvRevStory_${i}" oninput="UI.cvReviewDraft.entries[${i}].story=this.value;refreshCvAtsScoreDom()">${esc(ent.story)}</textarea>
                </div>
              </div>
            </div>
          </div>
        `
        )
        .join("")
    : `<div class="cv-item-card">
         <div style="font-weight:700;font-size:13.5px;">${tr("Belum ada pengalaman atau karya Profesional.", "No Professional experiences or works yet.")}</div>
         <div class="muted-sub" style="margin:2px 0 8px;font-size:12.5px;">${tr("Kamu bisa mengimpor riwayat kerja langsung dari file CV lama (PDF) atau unggah karya dulu.", "Import work history directly from an existing CV PDF or upload a project first.")}</div>
         <div>
           <button type="button" class="btn-ghost" onclick="closeModal('cvReviewModal'); openCvImportModal()">${icon("upload")}<span>${tr("Impor CV (PDF)", "Import CV (PDF)")}</span></button>
         </div>
       </div>`;

  body.innerHTML = `
    <div class="cv-ats-score-card" id="cvAtsScoreCard">
      <div class="cv-ats-score-top">
        <div class="cv-ats-score-badge">
          <strong id="cvAtsScoreVal">${ats.score}</strong>
          <span>/ 100</span>
        </div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:13.5px;">${tr("Skor CV ATS (Gratis)", "ATS Resume Score (Free)")}</strong>
            <span class="mono-tag" id="cvAtsScoreLabel">${esc(ats.label)}</span>
          </div>
          <div class="cv-ats-bar-track"><div class="cv-ats-bar-fill" id="cvAtsBarFill" style="width:${ats.score}%;"></div></div>
        </div>
      </div>
      <div class="cv-ats-checks">
        ${ats.checks.map((c) => `<div class="cv-ats-check-item ${c.ok ? "ok" : ""}"><span class="cv-ats-dot"></span><span>${esc(c.text)}</span></div>`).join("")}
      </div>
      <div class="cv-ats-tip">${esc(ats.tip)}</div>
    </div>

    <div class="cv-ai-bar">
      <div style="min-width:0;flex:1;">
        <div style="font-weight:800;font-size:13.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span style="color:var(--accent-text);">${icon("sparkles")}</span>
          <span>${tr("Poles & Translate CV dengan AI", "Polish & Translate CV with AI")}</span>
        </div>
        <div class="muted-sub" style="margin:2px 0 6px;font-size:12px;">${tr(
          "Ubah catatan santai jadi kalimat CV profesional ramah ATS (Bahasa Indonesia / English) tanpa mengarang fakta.",
          "Rewrite casual notes into crisp ATS bullets in Indonesian or English without fabricating facts."
        )}</div>
        <div class="cv-lang-switch-row">
          <span style="font-size:11.5px;color:var(--text-secondary);font-weight:600;">${tr("Bahasa CV:", "CV Language:")}</span>
          <button type="button" class="cv-name-pill ${outLang === "id" ? "active" : ""}" onclick="setCvOutputLang('id')">Bahasa Indonesia</button>
          <button type="button" class="cv-name-pill ${outLang === "en" ? "active" : ""}" onclick="setCvOutputLang('en')">English ATS</button>
        </div>
        ${d.aiNote ? `<div class="cv-ai-note">${esc(stripEmojis(d.aiNote))}</div>` : ""}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${
          d.originalSnapshot
            ? `<button type="button" class="btn-ghost" id="cvRevRevertBtn" onclick="revertCvPolish()">${tr("Kembalikan Asli", "Revert Original")}</button>`
            : ""
        }
        <button type="button" class="btn-lime" id="cvRevPolishBtn" ${d.polishing ? "disabled" : ""} onclick="polishCvDraftWithAI()">
          ${icon("sparkles")}
          <span>${d.polishing ? tr("Memoles CV...", "Polishing CV...") : (outLang === "en" ? tr("Poles ke English", "Polish in English") : (d.aiPolished ? tr("Poles Ulang", "Polish Again") : tr("Poles dengan AI", "Polish with AI")))}</span>
        </button>
      </div>
    </div>

    <div class="field" style="margin-bottom:12px;">
      <label style="font-size:12px;margin-bottom:6px;display:block;">${tr("Nama di Header CV (Hanya muncul di PDF CV)", "Name on CV Header (Only appears on CV PDF)")}</label>
      <div class="cv-name-toggle-row">
        <button type="button" id="cvNameUseLegalBtn" class="cv-name-pill ${d.useLegalName ? "active" : ""}" onclick="setCvReviewNameMode(true)">
          ${tr("Nama Lengkap Asli (Privat)", "Private Legal Full Name")}
        </button>
        <button type="button" id="cvNameUseDisplayBtn" class="cv-name-pill ${!d.useLegalName ? "active" : ""}" onclick="setCvReviewNameMode(false)">
          ${tr("Nama Tampilan", "Display Name")} (${esc(d.displayName)})
        </button>
      </div>
      <input type="text" id="cvRevActiveName" value="${esc(d.activeName)}" maxlength="80" placeholder="${tr("Ketik nama lengkap untuk CV...", "Type full name for CV...")}" oninput="onCvReviewNameInput(this.value)" />
    </div>

    <div class="field" style="margin-bottom:12px;">
      <label for="cvRevHeadline">${tr("Headline / Target Posisi", "Headline / Target Role")}</label>
      <input type="text" id="cvRevHeadline" value="${esc(d.headline)}" maxlength="120" oninput="UI.cvReviewDraft.headline=this.value;refreshCvAtsScoreDom()" />
    </div>

    <div class="field" style="margin-bottom:12px;">
      <label for="cvRevSummary">${tr("Ringkasan Profesional", "Professional Summary")}</label>
      <textarea id="cvRevSummary" rows="3" oninput="UI.cvReviewDraft.summary=this.value;refreshCvAtsScoreDom()">${esc(d.summary)}</textarea>
    </div>

    <div class="field" style="margin-bottom:12px;">
      <label for="cvRevSkills">${tr("Keahlian Utama (pisahkan dengan koma)", "Core Skills (comma-separated)")}</label>
      <input type="text" id="cvRevSkills" value="${esc(d.skillsText)}" oninput="UI.cvReviewDraft.skillsText=this.value;refreshCvAtsScoreDom()" />
    </div>

    <div class="cv-import-section" style="margin-top:4px;">
      <span class="mono-tag">${tr("PENGALAMAN & KARYA DI CV", "EXPERIENCES & WORKS IN CV")} (${d.entries.filter((e) => e.checked).length}/${d.entries.length}) · ${d.proCertsCount} ${tr("Sertifikat", "Certs")}</span>
      ${entriesHtml}
    </div>

    <div class="modal-actions" style="margin-top:16px;justify-content:space-between;flex-wrap:wrap;">
      <button type="button" class="btn-ghost" onclick="closeModal('cvReviewModal')">${tr("Batal", "Cancel")}</button>
      <button type="button" id="cvRevExportBtn" class="btn-lime" onclick="exportReviewedCvPdf()">
        ${icon("download")}
        <span>${tr("Unduh / Cetak CV ATS (PDF)", "Download / Print ATS CV (PDF)")}</span>
      </button>
    </div>
  `;
  hydrateIcons();
}

function refreshCvAtsScoreDom() {
  const d = UI.cvReviewDraft;
  if (!d) return;
  const ats = computeAtsCvScore(d);
  const valEl = document.getElementById("cvAtsScoreVal");
  const lblEl = document.getElementById("cvAtsScoreLabel");
  const barEl = document.getElementById("cvAtsBarFill");
  const checksEl = document.querySelector("#cvAtsScoreCard .cv-ats-checks");
  const tipEl = document.querySelector("#cvAtsScoreCard .cv-ats-tip");
  if (valEl) valEl.textContent = String(ats.score);
  if (lblEl) lblEl.textContent = ats.label;
  if (barEl) barEl.style.width = `${ats.score}%`;
  if (checksEl) checksEl.innerHTML = ats.checks.map((c) => `<div class="cv-ats-check-item ${c.ok ? "ok" : ""}"><span class="cv-ats-dot"></span><span>${esc(c.text)}</span></div>`).join("");
  if (tipEl) tipEl.textContent = ats.tip;
}

function setCvReviewNameMode(useLegal) {
  const d = UI.cvReviewDraft;
  if (!d) return;
  d.useLegalName = Boolean(useLegal);
  if (useLegal) {
    d.activeName = d.legalName || d.activeName || d.displayName;
  } else {
    d.activeName = d.displayName;
  }
  renderCvReviewModal();
}

function onCvReviewNameInput(val) {
  const d = UI.cvReviewDraft;
  if (!d) return;
  d.activeName = val;
  if (d.useLegalName) d.legalName = val;
  refreshCvAtsScoreDom();
}

function toggleCvReviewEntry(idx, checked) {
  if (UI.cvReviewDraft?.entries?.[idx]) {
    UI.cvReviewDraft.entries[idx].checked = Boolean(checked);
    renderCvReviewModal();
  }
}

async function polishCvDraftWithAI() {
  const d = UI.cvReviewDraft;
  if (!d || d.polishing) return;
  const checkedEntries = d.entries.filter((e) => e.checked);
  if (!checkedEntries.length && !d.summary.trim()) {
    toast(tr("Pilih minimal 1 pengalaman atau isi ringkasan dulu.", "Select at least 1 experience or write a summary first."));
    return;
  }
  if (!d.originalSnapshot) {
    d.originalSnapshot = {
      summary: d.summary,
      entries: d.entries.map((e) => ({ id: e.id, title: e.title, story: e.story })),
    };
  }
  d.polishing = true;
  renderCvReviewModal();
  startGlobalLoading();
  try {
    const res = await api(getAiEndpoint(), {
      method: "POST",
      headers: getAiAuthHeaders(),
      body: JSON.stringify({
        mode: "polish_cv",
        lang: getLang(),
        cv_lang: d.outputLang === "en" ? "en" : "id",
        user_name: d.activeName || d.displayName,
        target_role: d.headline,
        summary: d.summary,
        entries: checkedEntries.map((e) => ({
          id: e.id,
          title: e.title,
          period: e.period,
          category: e.category,
          story: e.story,
        })),
      }),
    });
    const pol = res.cv_polished;
    if (!pol) throw new Error(tr("Respon AI tidak valid.", "Invalid AI response."));
    if (pol.summary) d.summary = stripEmojis(pol.summary);
    const mapById = new Map((pol.entries || []).map((e) => [String(e.id), e]));
    d.entries.forEach((ent) => {
      const m = mapById.get(String(ent.id));
      if (m) {
        if (m.title) ent.title = stripEmojis(m.title);
        if (Array.isArray(m.bullets) && m.bullets.length) {
          ent.story = m.bullets.map((b) => stripEmojis(b)).filter(Boolean).join("\n");
        }
      }
    });
    d.aiPolished = true;
    d.aiNote = pol.note || tr("Bahasa CV berhasil dipoles lebih profesional.", "CV wording polished into professional ATS style.");
    toast(tr("CV berhasil dipoles AI! Periksa kembali sebelum cetak PDF.", "CV polished by AI! Review before exporting PDF."));
  } catch (err) {
    toast(err?.message || tr("Gagal memoles CV dengan AI.", "Failed to polish CV with AI."));
  } finally {
    d.polishing = false;
    stopGlobalLoading();
    renderCvReviewModal();
  }
}

function revertCvPolish() {
  const d = UI.cvReviewDraft;
  if (!d?.originalSnapshot) return;
  d.summary = d.originalSnapshot.summary;
  const origMap = new Map(d.originalSnapshot.entries.map((e) => [String(e.id), e]));
  d.entries.forEach((ent) => {
    const o = origMap.get(String(ent.id));
    if (o) {
      ent.title = o.title;
      ent.story = o.story;
    }
  });
  d.originalSnapshot = null;
  d.aiPolished = false;
  d.aiNote = "";
  renderCvReviewModal();
  toast(tr("Teks CV dikembalikan ke versi asli.", "CV text reverted to original version."));
}

async function exportReviewedCvPdf() {
  const d = UI.cvReviewDraft;
  if (!d) return;
  if (d.useLegalName && d.legalName.trim() && d.legalName.trim() !== getPrivateLegalFullName()) {
    await savePrivateLegalFullName(d.legalName.trim());
  }
  const finalDraft = {
    outputLang: d.outputLang === "en" ? "en" : "id",
    activeName: (d.activeName || d.displayName || "").trim(),
    headline: (d.headline || "").trim(),
    summary: (d.summary || "").trim(),
    skillsList: String(d.skillsText || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    entries: d.entries,
  };
  closeModal("cvReviewModal");
  exportPortfolioPdf(d.targetUserId, "pro", finalDraft);
}

/* ==================== CERTIFICATES UPLOAD & PREVIEW (IMAGE + PDF) ==================== */
function openCertificateModal() {
  if (!requireAuthOrPrompt(tr("Masuk dulu untuk mengunggah sertifikat.", "Please sign in to upload a certificate."))) return;
  UI.pendingCertImg = "";
  UI.pendingCertFileName = "";
  UI.certAiLoading = false;
  UI.certAiNote = "";
  ["certTitle", "certIssuer", "certDate", "certCredId", "certImgFile", "certCustomCategory", "certCustomSubCategory"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  const catSel = document.getElementById("certCategory");
  if (catSel) {
    catSel.innerHTML =
      SHOWCASE_CATEGORIES.map((c) => `<option value="${esc(c.id)}">${esc(tCat(c.id))}</option>`).join("") +
      `<option value="__other__">${tr("Kategori lainnya...", "Other category...")}</option>`;
    onCertCategoryChange();
  }
  const prev = document.getElementById("certImgPreview");
  if (prev) prev.innerHTML = "";
  renderCertAiScanBar();
  openModal("certificateModal");
}

function onCertCategoryChange() {
  const catSel = document.getElementById("certCategory")?.value || "";
  const customCatWrap = document.getElementById("certCustomCatWrap");
  const customCatInp = document.getElementById("certCustomCategory");
  const isOther = catSel === "__other__";
  if (customCatWrap) customCatWrap.style.display = isOther ? "flex" : "none";
  if (customCatInp) {
    customCatInp.required = isOther;
    if (isOther) customCatInp.focus();
  }

  resetSubPick("cert", catSel, []);
}

function toggleCertCustomSubCategoryInput() {
  onSubPickSelectChange("cert");
}

function renderCertAiScanBar() {
  const wrap = document.getElementById("certAiScanWrap");
  if (!wrap) return;
  if (!UI.pendingCertImg) {
    wrap.innerHTML = `<div class="ai-vision-hint">${icon("sparkles")} <span>${tr("Upload foto, scan, atau PDF sertifikat lalu gunakan <strong>Scan AI</strong> untuk mengisi form otomatis.", "Upload a certificate photo, scan, or PDF then use <strong>AI Scan</strong> to auto-fill the form.")}</span></div>`;
    return;
  }
  const canAiScan = Boolean(getAiImagePayload(UI.pendingCertImg));
  if (!canAiScan) {
    wrap.innerHTML = `<div class="ai-vision-hint">${icon("fileText")} <span>${tr("File PDF siap disimpan. Lengkapi detail sertifikat di bawah.", "PDF file is ready to save. Complete the certificate details below.")}</span></div>`;
    return;
  }
  wrap.innerHTML = `
    <div class="ai-vision-bar">
      <button type="button" class="ai-vision-btn" id="btnScanCertAI" onclick="scanCertificateWithAI()" ${UI.certAiLoading ? "disabled" : ""}>
        ${icon("sparkles")}
        <span>${UI.certAiLoading ? tr("Memindai sertifikat...", "Scanning certificate...") : tr("Scan Sertifikat (AI)", "Scan Certificate (AI)")}</span>
      </button>
      <span class="muted-sub" style="font-size:12px;">${tr("Auto-isi form dengan Gemini", "Auto-fill with Gemini AI")}</span>
    </div>
    ${UI.certAiNote ? `<div class="ai-vision-note">${icon("sparkles")} <span><strong>Gemini Vision:</strong> ${esc(UI.certAiNote)}</span></div>` : ""}
  `;
}

async function scanCertificateWithAI() {
  if (UI.certAiLoading) return;
  if (!UI.pendingCertImg) {
    toast(tr("Upload foto, scan, atau PDF sertifikat dulu ya.", "Please upload a certificate photo, scan, or PDF first."));
    return;
  }
  const imgPayload = getAiImagePayload(UI.pendingCertImg);
  if (!imgPayload) {
    toast(tr("Pilih ulang file sertifikat agar bisa dipindai AI.", "Please re-select the certificate file to scan with AI."));
    return;
  }
  UI.certAiLoading = true;
  UI.certAiNote = "";
  renderCertAiScanBar();
  try {
    const res = await api(getAiEndpoint(), {
      method: "POST",
      headers: getAiAuthHeaders(),
      body: JSON.stringify({
        mode: "scan_certificate",
        lang: getLang(),
        user_name: STATE.user?.name || tr("Kamu", "You"),
        images: [imgPayload],
      }),
    });
    const cert = res.certificate;
    if (!cert) throw new Error(tr("Respon pemindaian sertifikat tidak valid.", "Invalid certificate scan response."));

    const titleEl = document.getElementById("certTitle");
    const issuerEl = document.getElementById("certIssuer");
    const dateEl = document.getElementById("certDate");
    const credEl = document.getElementById("certCredId");
    const catEl = document.getElementById("certCategory");

    if (titleEl && cert.title) titleEl.value = cert.title;
    if (issuerEl && cert.issuer) issuerEl.value = cert.issuer;
    if (dateEl && cert.issue_date) dateEl.value = cert.issue_date;
    if (credEl && cert.credential_id) credEl.value = cert.credential_id;

    if (catEl && cert.category) {
      const norm = normalizeAiCategory(cert.category, cert.sub_category);
      const validIds = SHOWCASE_CATEGORIES.map((c) => c.id);
      if (validIds.includes(norm.category)) {
        catEl.value = norm.category;
        onCertCategoryChange();
        if (norm.sub_category) addSubPick("cert", norm.sub_category);
      }
    }

    UI.certAiNote = cert.confidence_note || tr("Detail sertifikat berhasil dibaca — cek kembali sebelum simpan.", "Certificate details extracted — please review before saving.");
    toast(tr("Sertifikat berhasil dipindai oleh Gemini AI!", "Certificate scanned by Gemini AI!"));
  } catch (err) {
    toast(friendlyErrorMessage(err, "Gagal memindai sertifikat.", "Failed to scan certificate."));
  } finally {
    UI.certAiLoading = false;
    renderCertAiScanBar();
  }
}

async function handleCertImageSelect(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    UI.certAiNote = "";
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name || "");
    const prev = document.getElementById("certImgPreview");
    if (isPdf) {
      if (file.size > 8 * 1024 * 1024) {
        throw new Error(tr("Ukuran file PDF maksimal 8 MB.", "Maximum PDF file size is 8 MB."));
      }
      UI.pendingCertFileName = file.name || "sertifikat.pdf";
      let pdfUrl = await uploadMediaBlobToStorage(file, "certificates", "pdf", "application/pdf");
      let dataUrl = "";
      if (!pdfUrl || file.size <= 3.5 * 1024 * 1024) {
        try {
          dataUrl = await readFileAsDataUrl(file);
        } catch (_) {}
      }
      if (!pdfUrl) {
        if (file.size > 2.5 * 1024 * 1024 || !dataUrl) {
          throw new Error(tr("Gagal mengunggah PDF besar ke storage. Gunakan PDF ≤ 2.5 MB atau cek koneksi.", "Failed to upload large PDF to storage. Try a PDF ≤ 2.5 MB."));
        }
        pdfUrl = dataUrl;
      }
      if (dataUrl && dataUrl.includes(";base64,") && dataUrl.length <= 4800000) {
        const b64 = dataUrl.split(";base64,", 2)[1];
        if (b64) AI_IMAGE_CACHE.set(pdfUrl, { data: b64, mime_type: "application/pdf" });
      }
      UI.pendingCertImg = pdfUrl;
      if (prev) {
        const sizeKb = Math.max(1, Math.round(file.size / 1024));
        prev.innerHTML = `
          <div class="cert-pdf-preview-card">
            <div class="cert-pdf-preview-left">
              <span class="cert-pdf-badge">PDF</span>
              <div style="min-width:0;">
                <div class="cert-pdf-name">${esc(UI.pendingCertFileName)}</div>
                <div class="muted-sub" style="margin:0;font-size:11.5px;">${sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`}</div>
              </div>
            </div>
            <a class="btn-ghost" style="padding:6px 10px;font-size:12px;text-decoration:none;" href="${esc(pdfUrl)}" target="_blank" rel="noopener noreferrer">${icon("externalLink")}<span>${tr("Pratinjau", "Preview")}</span></a>
          </div>
        `;
      }
      renderCertAiScanBar();
      hydrateIcons();
      toast(tr("File PDF sertifikat siap disimpan!", "PDF certificate is ready to save!"));
      return;
    }

    UI.pendingCertFileName = file.name || "";
    UI.pendingCertImg = await processAndUploadImage(file, { maxW: 1280, maxH: 1280, fallbackW: 1080, fallbackH: 1080, quality: 0.76, folder: "certificates" });
    if (prev) prev.innerHTML = `<div class="cover-upload-preview"><img src="${UI.pendingCertImg}" alt="${tr("Sertifikat", "Certificate")}" /></div>`;
    renderCertAiScanBar();
    toast(tr("Foto sertifikat siap! Klik 'Scan Sertifikat (AI)' untuk isi otomatis.", "Certificate image ready! Click 'Scan Certificate (AI)' to auto-fill."));
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

async function submitCertificate(e) {
  e.preventDefault();
  const user = requireAuthOrPrompt();
  if (!user) return;
  const title = document.getElementById("certTitle").value.trim();
  const issuer = document.getElementById("certIssuer").value.trim();
  const issue_date = document.getElementById("certDate").value.trim();
  const credential_id = document.getElementById("certCredId").value.trim();

  const catSel = document.getElementById("certCategory")?.value || "Akademik & Riset";
  const category =
    catSel === "__other__"
      ? (document.getElementById("certCustomCategory")?.value || "").trim() || "Lainnya"
      : catSel;
  const sub_category = joinSubCategories(collectSubPick("cert"));

  const submitBtn = e.target?.querySelector?.('button[type="submit"]');
  setButtonLoading(submitBtn, true, tr("Menyimpan...", "Saving..."));
  startGlobalLoading();
  try {
    let insertedId = "";
    if (SB) {
      const row = {
        user_id: user.id,
        title,
        issuer,
        category,
        sub_category,
        issue_date,
        credential_id,
        image_url: UI.pendingCertImg || "",
      };
      let { data: insertedRows, error } = await SB.from("certificates").insert(row).select("id");
      if (error && (String(error.message || "").includes("category") || String(error.message || "").includes("sub_category"))) {
        delete row.category;
        delete row.sub_category;
        ({ data: insertedRows, error } = await SB.from("certificates").insert(row).select("id"));
      }
      if (error) throw error;
      insertedId = insertedRows?.[0]?.id || "";
      saveLocalCertCatMeta(insertedId, title, category, sub_category);
      await syncSupabaseData();
    } else {
      insertedId = `cert_${Date.now()}`;
      saveLocalCertCatMeta(insertedId, title, category, sub_category);
      SB_CERTIFICATES.unshift({
        id: insertedId,
        user_id: user.id,
        title,
        issuer,
        category,
        sub_category,
        issue_date,
        credential_id,
        image_url: UI.pendingCertImg || "",
        created_at: new Date().toISOString(),
      });
    }
    closeModal("certificateModal");
    toast(tr("Sertifikat berhasil disimpan!", "Certificate saved!"));
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err));
  } finally {
    setButtonLoading(submitBtn, false);
    stopGlobalLoading();
  }
}

function deleteCertificate(certId) {
  const user = requireAuthOrPrompt();
  if (!user || !certId) return;
  openConfirmActionModal({
    title: tr("Hapus Sertifikat?", "Delete Certificate?"),
    subtitle: tr("Sertifikat yang dihapus tidak dapat dipulihkan.", "Deleted certificates cannot be restored."),
    message: tr("Yakin ingin menghapus sertifikat ini dari profilmu?", "Are you sure you want to delete this certificate from your profile?"),
    confirmLabel: tr("Ya, Hapus", "Yes, Delete"),
    danger: true,
    onConfirm: () => executeDeleteCertificate(certId),
  });
}

async function executeDeleteCertificate(certId) {
  const user = requireAuthOrPrompt();
  if (!user || !certId) return;
  try {
    const { error } = await SB.from("certificates").delete().eq("id", certId).eq("user_id", user.id);
    if (error) throw error;
    await syncSupabaseData();
    toast(tr("Sertifikat dihapus.", "Certificate deleted."));
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

function getSafePdfHref(url) {
  if (!url || typeof url !== "string") return "";
  if (url.startsWith("data:application/pdf") && url.includes(";base64,")) {
    try {
      const b64 = url.split(";base64,", 2)[1];
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
      const blob = new Blob([bytes], { type: "application/pdf" });
      return URL.createObjectURL(blob);
    } catch (_) {
      return url;
    }
  }
  return url;
}

function openCertPreview(certId) {
  const c = SB_CERTIFICATES.find((x) => x.id === certId);
  if (!c) return;
  const cMeta = resolveCertCategory(c);
  const isPdf = isPdfCertificateUrl(c.image_url);
  document.getElementById("pmCategoryTag").textContent = cMeta.category
    ? `${tr("SERTIFIKAT", "CERTIFICATE")} · ${tCat(cMeta.category)}${subsSuffix(cMeta.sub_category)}`
    : tr("SERTIFIKAT", "CERTIFICATE");
  document.getElementById("pmTitle").textContent = c.title;
  const safePdfUrl = isPdf ? getSafePdfHref(c.image_url) : "";
  const safeFileName = (c.title || "sertifikat").replace(/[^a-z0-9-_]+/gi, "_") + ".pdf";
  const mediaHtml = c.image_url
    ? isPdf
      ? `<div class="cert-pdf-viewer-wrap">
           <div class="cert-pdf-doc-stage">
             <span class="cert-pdf-doc-icon">${icon("fileText")}</span>
             <div class="cert-pdf-doc-title">${esc(c.title)}.pdf</div>
             <div class="muted-sub" style="margin:0;font-size:12.5px;">${tr("Dokumen PDF sertifikat siap dibuka atau diunduh.", "PDF certificate document ready to open or download.")}</div>
             <div class="cert-pdf-viewer-actions" style="justify-content:center;margin-top:8px;">
               <a class="btn-lime" style="text-decoration:none;" href="${esc(safePdfUrl)}" target="_blank" rel="noopener noreferrer">
                 ${icon("externalLink")}<span>${tr("Buka PDF", "Open PDF")}</span>
               </a>
               <a class="btn-ghost" style="text-decoration:none;" href="${esc(safePdfUrl)}" download="${esc(safeFileName)}">
                 ${icon("download")}<span>${tr("Unduh PDF", "Download PDF")}</span>
               </a>
             </div>
           </div>
         </div>`
      : `<div class="media-preview-box"><img src="${esc(c.image_url)}" alt="${esc(c.title)}" /></div>`
    : "";
  document.getElementById("portfolioModalBody").innerHTML = `
    ${mediaHtml}
    <p style="font-size:14px;margin:0 0 8px;">${tr("Penerbit", "Issuer")}: <strong>${esc(c.issuer)}</strong></p>
    <div class="chips-row">
      ${cMeta.category ? `<span class="cat-pill">${esc(tCat(cMeta.category))}${esc(subsSuffix(cMeta.sub_category))}</span>` : ""}
      ${c.issue_date ? `<span class="info-chip">${esc(c.issue_date)}</span>` : ""}
      ${c.credential_id ? `<span class="info-chip">ID: ${esc(c.credential_id)}</span>` : ""}
    </div>
  `;
  openModal("portfolioModal");
  hydrateIcons();
}

/* ==================== UNIFIED EDIT PROFILE MODAL (TANPA LOKASI) ==================== */
function openEditProfileModal(focusFieldId = "") {
  if (!requireAuthOrPrompt(tr("Silakan masuk terlebih dahulu untuk mengubah profilmu.", "Please sign in first to edit your profile."))) return;
  const u = STATE.user;
  UI.pendingAvatarUrl = u.avatar_url || "";
  document.getElementById("epName").value = u.name;
  document.getElementById("epHandle").value = u.raw_username || u.handle.replace(/^@/, "");
  const epLegalEl = document.getElementById("epLegalName");
  if (epLegalEl) epLegalEl.value = getPrivateLegalFullName();
  document.getElementById("epEmail").value = u.email || "";
  document.getElementById("epWebsite").value = u.website || "";
  const epIg = document.getElementById("epInstagram");
  if (epIg) epIg.value = u.instagram_url || "";
  const epGh = document.getElementById("epGithub");
  if (epGh) epGh.value = u.github_url || "";
  const epLi = document.getElementById("epLinkedin");
  if (epLi) epLi.value = u.linkedin_url || "";
  document.getElementById("epBio").value = u.bio || "";
  const fileIn = document.getElementById("epAvatarFile");
  if (fileIn) fileIn.value = "";
  updateBioCounter();
  renderEditAvatarPreview();

  const st = getUserProgressStats(u.id);
  const proUnlocked = getEvolvedUnlockedTitles(u.id, "pro", st, u.pro_title_name);
  const lifeUnlocked = getEvolvedUnlockedTitles(u.id, "life", st, u.life_title_name);

  document.getElementById("epProTitle").innerHTML =
    `<option value="">${tr("— Belum dipasang —", "— Not equipped —")}</option>` +
    proUnlocked.map((t) => `<option value="${esc(t.name)}" ${t.name === u.pro_title_name ? "selected" : ""}>${esc(t.name)} [${t.rarity.toUpperCase()}]</option>`).join("");

  document.getElementById("epLifeTitle").innerHTML =
    `<option value="">${tr("— Belum dipasang —", "— Not equipped —")}</option>` +
    lifeUnlocked.map((t) => `<option value="${esc(t.name)}" ${t.name === u.life_title_name ? "selected" : ""}>${esc(t.name)} [${t.rarity.toUpperCase()}]</option>`).join("");

  showLogoutConfirm(false);
  openModal("editProfileModal");
  hydrateIcons();
  if (focusFieldId) {
    setTimeout(() => document.getElementById(focusFieldId)?.focus(), 60);
  }
}

function showLogoutConfirm(show) {
  const box = document.getElementById("epLogoutConfirmBox");
  const trigger = document.getElementById("epLogoutTrigger");
  if (box) box.style.display = show ? "block" : "none";
  if (trigger) trigger.style.display = show ? "none" : "inline-flex";
}

async function confirmLogoutFromProfile() {
  await logoutSession();
  showLogoutConfirm(false);
  closeModal("editProfileModal");
  openOwnProfile();
  switchTab("home");
}

function renderEditAvatarPreview() {
  const el = document.getElementById("epAvatarPreview");
  if (!el || !STATE) return;
  const u = STATE.user;
  el.innerHTML = renderAvatar(u.avatar, u.streak, "avatar-lg", UI.pendingAvatarUrl || "");
}

async function handleAvatarFileSelect(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    UI.pendingAvatarUrl = await processAndUploadImage(file, { maxW: 320, maxH: 320, fallbackW: 256, fallbackH: 256, squareCrop: true, quality: 0.78, folder: "avatars" });
    renderEditAvatarPreview();
    toast(tr("Foto profil siap disimpan! Klik Simpan Profil.", "Profile photo ready! Click Save Profile."));
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

function clearPendingAvatar() {
  UI.pendingAvatarUrl = "";
  const fileIn = document.getElementById("epAvatarFile");
  if (fileIn) fileIn.value = "";
  renderEditAvatarPreview();
}

function updateBioCounter() {
  const bio = document.getElementById("epBio")?.value || "";
  const counter = document.getElementById("epBioCounter");
  if (counter) counter.textContent = `${bio.length}/120`;
}

async function submitEditProfile(e) {
  e.preventDefault();
  const user = requireAuthOrPrompt();
  if (!user) return;

  const cleanUser =
    document
      .getElementById("epHandle")
      .value.trim()
      .toLowerCase()
      .replace(/^@/, "")
      .replace(/[^a-z0-9._]/g, "") || `credo_${user.id.slice(0, 6)}`;

  const publicEmailVal = document.getElementById("epEmail").value.trim();
  const instagramVal = (document.getElementById("epInstagram")?.value || "").trim().slice(0, 100);
  const githubVal = (document.getElementById("epGithub")?.value || "").trim().slice(0, 100);
  const linkedinVal = (document.getElementById("epLinkedin")?.value || "").trim().slice(0, 120);
  saveLocalSocialLinks(user.id, {
    instagram_url: instagramVal,
    github_url: githubVal,
    linkedin_url: linkedinVal,
  });

  const payload = {
    id: user.id,
    display_name: document.getElementById("epName").value.trim(),
    username: cleanUser,
    email: "",
    public_email: publicEmailVal,
    website: document.getElementById("epWebsite").value.trim(),
    instagram_url: instagramVal,
    github_url: githubVal,
    linkedin_url: linkedinVal,
    bio: document.getElementById("epBio").value.trim().slice(0, 120),
    avatar_url: UI.pendingAvatarUrl || "",
    pro_title: document.getElementById("epProTitle").value,
    life_title: document.getElementById("epLifeTitle").value,
    updated_at: new Date().toISOString(),
  };

  try {
    await moderateContentBeforePublish({
      text: `${payload.display_name}\n${payload.bio}`,
      context: "profile",
    });
  } catch (modErr) {
    toast(modErr.message || tr("Teks profil melanggar pedoman komunitas.", "Profile text violates community guidelines."));
    return;
  }

  const submitBtn = e.target?.querySelector?.('button[type="submit"]');
  setButtonLoading(submitBtn, true, tr("Menyimpan...", "Saving..."));
  startGlobalLoading();
  try {
    let { error } = await SB.from("profiles").upsert(payload, { onConflict: "id" });
    if (error && (error.code === "42703" || /instagram_url|github_url|linkedin_url|public_email|schema cache/i.test(String(error.message || "")))) {
      const legacyPayload = { ...payload };
      if (/instagram_url|github_url|linkedin_url|schema cache/i.test(String(error.message || ""))) {
        delete legacyPayload.instagram_url;
        delete legacyPayload.github_url;
        delete legacyPayload.linkedin_url;
      }
      if (/public_email/i.test(String(error.message || "")) || error.code === "42703") {
        delete legacyPayload.public_email;
      }
      ({ error } = await SB.from("profiles").upsert(legacyPayload, { onConflict: "id" }));
    }
    if (error) throw error;
    const legalInputVal = document.getElementById("epLegalName")?.value || "";
    await savePrivateLegalFullName(legalInputVal);
    await syncSupabaseData();
    closeModal("editProfileModal");
    toast(tr("Profil berhasil disimpan!", "Profile saved!"));
    renderApp();
  } catch (err) {
    if (err.code === "23505" || String(err.message || "").toLowerCase().includes("username")) {
      toast(tr("Username sudah dipakai pengguna lain, coba ganti yang unik.", "That username is already taken, please choose another."));
    } else {
      toast(friendlyErrorMessage(err));
    }
  } finally {
    setButtonLoading(submitBtn, false);
    stopGlobalLoading();
  }
}

/* ==================== 3. AI DIARY -> CHECK-IN HARIAN SEBELUM KE BERANDA ==================== */
function hasCompletedDailyCheckinToday() {
  try {
    return localStorage.getItem("credo_daily_checkin_date") === getLocalDayKey(new Date());
  } catch (_) {
    return false;
  }
}

function markDailyCheckinToday() {
  try {
    localStorage.setItem("credo_daily_checkin_date", getLocalDayKey(new Date()));
  } catch (_) {}
}

function enterHomeFromDiary() {
  markDailyCheckinToday();
  switchTab("home");
}

function useDiaryStarter(text) {
  const inp = document.getElementById("diaryInput");
  if (!inp) return;
  inp.value = text;
  inp.focus();
}

function renderDiary() {
  const firstName = (STATE.user?.name || tr("Kamu", "You")).split(" ")[0];
  const streakLit = Boolean(STATE.user?.streak_lit);
  const checkedIn = streakLit || hasCompletedDailyCheckinToday();

  const msgsHtml =
    UI.diaryMessages
      .map(
        (m, idx) => {
          const msgTime =
            m.time === "Baru saja"
              ? tr("Baru saja", "Just now")
              : m.time === "Check-in harian"
                ? tr("Check-in harian", "Daily check-in")
                : (m.time || "");
          const msgBody =
            idx === 0 && m.id === "dm_1"
              ? CURRENT_SESSION?.user
                ? tr(
                    `Halo ${firstName}, sebelum masuk ke Beranda, tulis singkat progres atau kegiatan yang kamu kerjakan hari ini.`,
                    `Hi ${firstName}, before heading to Home, write a quick note about what you worked on today.`
                  )
                : tr(
                    "Halo! Ceritakan singkat kegiatan atau progres yang kamu kerjakan hari ini.",
                    "Hi! Share a quick note about what you worked on or achieved today."
                  )
              : m.text;
          return `
      <div class="chat-bubble ${m.sender === "user" ? "chat-user" : "chat-ai"}">
        <div class="chat-meta">${m.sender === "user" ? esc(firstName) : "credo* AI"} · ${esc(msgTime)}</div>
        ${
          Array.isArray(m.images) && m.images.length
            ? `<div class="chat-bubble-media">
                 ${m.images.map((src, i) => `<img src="${esc(src)}" alt="${tr("Foto progres", "Progress photo")} ${i + 1}" />`).join("")}
               </div>`
            : ""
        }
        <div>${esc(msgBody)}</div>
      </div>
    `;
        }
      )
      .join("") +
    (UI.diaryLoading
      ? `<div class="chat-bubble chat-ai">
           <div class="chat-meta">credo* AI · ${tr("sedang mengetik", "typing...")}</div>
           <div class="typing-dots"><span></span><span></span><span></span></div>
         </div>`
      : "");

  const dl = UI.diaryLogDraft;
  const confirmQ = dl?.confirm_question || (dl ? tr(`Mau tambahkan "${dl.title}" ke Daily Logs kamu?`, `Add "${dl.title}" to your Daily Logs?`) : "");
  const draftHtml = dl
    ? `
      <div class="ai-draft-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="mono-tag">${tr("KONFIRMASI DAILY LOG", "DAILY LOG CONFIRMATION")}</span>
          <span class="lime-pill">+15 XP · ${tr("+1 Poin Kategori", "+1 Category Point")}</span>
        </div>
        <div style="font-weight:800;font-size:15px;">${esc(confirmQ)}</div>
        <div style="padding:10px 12px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle);">
          <div style="font-weight:700;font-size:14.5px;">${esc(dl.title)}</div>
          <p style="margin:4px 0 0;font-size:13px;color:var(--text-secondary);">${esc(dl.summary)}</p>
          <div class="chips-row" style="margin-top:8px;">
            ${
              dl.category
                ? `<span class="cat-pill">${esc(tCat(dl.category))}${esc(subsSuffix(dl.sub_category))}</span>`
                : ""
            }
            ${(dl.tags || []).map((t) => `<span class="file-ext-pill">#${esc(t)}</span>`).join("")}
          </div>
        </div>
        <div style="margin-top:4px;display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-lime" onclick="openDailyLogModal()">${tr("Ya, Tambahkan (+15 XP)", "Yes, Save (+15 XP)")}</button>
          <button type="button" class="btn-ghost" onclick="openShowcaseFromDiary()">${icon("upload")}<span>${tr("Upload ke Showcase", "Upload to Showcase")}${(UI.pendingDiaryMedia.length || UI.lastDiaryPhotos.length) ? ` (${UI.pendingDiaryMedia.length || UI.lastDiaryPhotos.length})` : ""}</span></button>
          <button type="button" class="btn-ghost" onclick="dismissDiaryDraft()">${tr("Tidak, Obrolan Saja", "No, Just Chatting")}</button>
        </div>
      </div>
    `
    : "";

  const rc = UI.weeklyRecap;
  const recapHtml = rc
    ? `
      <div class="recap-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="mono-tag">${tr("REKAP MINGGUAN AI · 7 HARI TERAKHIR", "AI WEEKLY RECAP · LAST 7 DAYS")}</span>
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="btn-ghost" style="padding:4px 10px;font-size:11.5px;" onclick="requestWeeklyRecap()" ${UI.recapLoading ? "disabled" : ""}>${tr("Buat Ulang", "Regenerate")}</button>
            <button type="button" class="icon-btn" style="width:28px;height:28px;" onclick="dismissWeeklyRecap()" aria-label="${tr("Tutup rekap", "Close recap")}">${icon("x")}</button>
          </div>
        </div>
        <h3>${esc(rc.headline)}</h3>
        ${
          Array.isArray(rc.highlights) && rc.highlights.length
            ? `<ul class="recap-highlights">
                 ${rc.highlights.map((h) => `<li><span class="recap-dot" aria-hidden="true">•</span><span>${esc(h)}</span></li>`).join("")}
               </ul>`
            : ""
        }
        ${rc.growth_insight ? `<div class="recap-insight-box"><strong>${tr("Insight Perkembangan:", "Growth Insight:")}</strong> ${esc(rc.growth_insight)}</div>` : ""}
        ${rc.next_week_nudge ? `<div class="recap-nudge-bar">${icon("sparkles")} <span>${esc(rc.next_week_nudge)}</span></div>` : ""}
      </div>
    `
    : "";

  return `
    <section class="section-hero" style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div>
        <div class="privacy-badge">
          ${icon("lock")}
          <span>${tr("Hanya kamu &amp; AI", "Only you &amp; AI")}</span>
        </div>
        <h1>${tr("Laporan harian dulu, yuk.", "Quick daily check-in.")}</h1>
        <p>${tr("Ceritakan kegiatanmu hari ini sebelum masuk ke Beranda—AI akan bantu merangkumnya ke <strong>Daily Logs</strong>.", "Share what you worked on today before heading to Home—AI will summarize it into your <strong>Daily Logs</strong>.")}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" id="weeklyRecapBtn" class="btn-ghost ${UI.recapLoading ? "is-loading" : ""}" onclick="requestWeeklyRecap()" ${UI.recapLoading ? "disabled" : ""}>
          ${UI.recapLoading ? `<span class="btn-spinner" aria-hidden="true"></span>` : icon("sparkles")}
          <span>${UI.recapLoading ? tr("Merangkum...", "Summarizing...") : tr("Rangkum Mingguku", "Weekly Recap")}</span>
        </button>
        <button type="button" id="diaryContinueHomeBtn" class="btn-lime" onclick="enterHomeFromDiary()">
          <span>${tr("Lanjut ke Beranda", "Continue to Home")}</span>
          ${icon("arrowRight")}
        </button>
      </div>
    </section>

    ${
      !streakLit
        ? `<div class="diary-checkin-banner">
             <div style="min-width:0;">
               <span class="mono-tag">${tr("STREAK PADAM HARI INI", "STREAK OFF TODAY")}</span>
               <div style="font-weight:800;font-size:14px;margin-top:2px;">${tr("Nyalakan streak harimu lewat laporan singkat!", "Light up today's streak with a quick check-in!")}</div>
               <div class="muted-sub" style="margin-top:2px;font-size:12.5px;">${tr(
                 "Tambah Daily Log di bawah atau Upload Karya untuk menyalakan streak hari ini, atau langsung lanjut ke Beranda.",
                 "Save a Daily Log below or Upload a Work to ignite today's streak, or continue to Home."
               )}</div>
             </div>
             <button type="button" class="btn-ghost" style="padding:7px 12px;font-size:12.5px;" onclick="enterHomeFromDiary()">${tr("Lewati ke Beranda →", "Skip to Home →")}</button>
           </div>`
        : ""
    }

    ${recapHtml}

    <div class="diary-surface">
      <div class="diary-stream" id="diaryStream">
        ${msgsHtml}
      </div>

      ${draftHtml}

      <div class="prompt-chips">
        <button type="button" class="prompt-chip" onclick="useDiaryStarter('${tr("Hari ini aku belajar dan latihan ", "Today I studied and practiced ")}')">${icon("book")}<span>${tr("Belajar / latihan", "Study / practice")}</span></button>
        <button type="button" class="prompt-chip" onclick="useDiaryStarter('${tr("Hari ini aku lanjut ngerjain proyek ", "Today I continued working on my project ")}')">${icon("briefcase")}<span>${tr("Lanjut proyek", "Project progress")}</span></button>
        <button type="button" class="prompt-chip" onclick="useDiaryStarter('${tr("Hari ini aku olahraga / jalan santai ", "Today I worked out / went for a walk ")}')">${icon("zap")}<span>${tr("Olahraga", "Workout")}</span></button>
      </div>

      <div id="diaryMediaPreview"></div>
      <div id="diaryVideoProgress"></div>

      <form class="diary-input-row" autocomplete="off" onsubmit="submitDiaryChat(event)">
        <input id="diaryCameraPhoto" type="file" accept="image/*" capture="environment" style="display:none;" onchange="handleCoverFileSelect(event, 'diary')" />
        <input id="diaryPhotoFile" type="file" accept="image/png,image/jpeg,image/webp" multiple style="display:none;" onchange="handleCoverFileSelect(event, 'diary')" />
        <input id="diaryCameraVideo" type="file" accept="video/*" capture="environment" style="display:none;" onchange="handleVideoFileSelect(event, 'diary')" />
        <input id="diaryVideoFile" type="file" accept="video/mp4,video/webm,video/quicktime" multiple style="display:none;" onchange="handleVideoFileSelect(event, 'diary')" />
        <button type="button" class="icon-btn diary-attach-btn" id="diaryPhotoBtn" title="${tr("Kamera / Galeri", "Camera / Gallery")}" aria-label="${tr("Kamera / Galeri", "Camera / Gallery")}" onclick="openImagePicker('diaryCameraPhoto', 'diaryPhotoFile')" ${UI.diaryLoading ? "disabled" : ""}>${icon("camera")}</button>
        <button type="button" class="icon-btn diary-attach-btn" id="diaryVideoBtn" title="${tr("Video (Kamera / Galeri)", "Video (Camera / Gallery)")}" aria-label="${tr("Video (Kamera / Galeri)", "Video (Camera / Gallery)")}" onclick="openVideoPicker('diaryCameraVideo', 'diaryVideoFile')" ${UI.diaryLoading ? "disabled" : ""}>${icon("video")}</button>
        <input type="text" id="diaryInput" name="credo_diary_prompt" autocomplete="off" autocorrect="off" placeholder="${UI.pendingDiaryMedia.some((m) => m.type === "image") ? tr("Tulis keterangan foto atau langsung kirim ke AI...", "Add a photo note or send straight to AI...") : tr("Laporan kegiatan atau progresmu hari ini...", "What did you work on or accomplish today...")}" ${UI.diaryLoading ? "disabled" : ""} ${UI.pendingDiaryMedia.some((m) => m.type === "image") ? "" : "required"} />
        <button type="submit" class="btn-lime" ${UI.diaryLoading ? "disabled" : ""}>${UI.diaryLoading ? tr("Mengetik...", "Typing...") : tr("Kirim", "Send")}</button>
      </form>
    </div>
  `;
}

function openShowcaseFromDiary() {
  const dl = UI.diaryLogDraft;
  const lastUserMsg = [...UI.diaryMessages].reverse().find((m) => m.sender === "user");
  const draftInputVal = (document.getElementById("diaryInput")?.value || "").trim();
  const storyText = dl?.summary || lastUserMsg?.text || draftInputVal || "";
  const mediaSource = UI.pendingDiaryMedia.length ? UI.pendingDiaryMedia : UI.lastDiaryPhotos;
  openCreateModal({
    title: dl?.title || "",
    category: dl?.category || "",
    sub_category: dl?.sub_category || "",
    story: storyText,
    media: mediaSource.slice(0, MAX_MEDIA_ITEMS),
    fromDiary: true,
  });
}

async function submitDiaryChat(e) {
  e.preventDefault();
  if (UI.diaryLoading) return;
  const input = document.getElementById("diaryInput");
  const text = (input?.value || "").trim();
  const attachedPhotos = UI.pendingDiaryMedia.filter((m) => m.type === "image").slice(0, 3);
  const imagePayloads = attachedPhotos.map((m) => getAiImagePayload(m.url)).filter(Boolean);

  if (!text && !imagePayloads.length) {
    toast(tr("Tulis ceritamu atau lampirkan foto kegiatan terlebih dahulu.", "Write a short note or attach a progress photo first."));
    return;
  }

  const now = new Date().toLocaleTimeString(isEn() ? "en-US" : "id-ID", { hour: "2-digit", minute: "2-digit" });
  UI.diaryMessages.push({
    id: `dm_u_${Date.now()}`,
    sender: "user",
    text: text || tr(`Melampirkan ${attachedPhotos.length} foto progres`, `Attached ${attachedPhotos.length} progress photo(s)`),
    images: attachedPhotos.map((m) => m.url),
    time: now,
  });
  if (attachedPhotos.length) {
    UI.lastDiaryPhotos = UI.pendingDiaryMedia.slice(0, MAX_MEDIA_ITEMS);
    UI.pendingDiaryMedia = UI.pendingDiaryMedia.filter((m) => m.type !== "image");
  }
  UI.diaryLoading = true;
  renderApp();

  const endpoint = getAiEndpoint();
  try {
    const reqBody = {
      text,
      lang: getLang(),
      user_name: STATE.user?.name || tr("Kamu", "You"),
      previous_interaction_id: UI.diaryInteractionId || "",
    };
    if (imagePayloads.length) {
      reqBody.images = imagePayloads;
    }
    const res = await api(endpoint, {
      method: "POST",
      headers: getAiAuthHeaders(),
      body: JSON.stringify(reqBody),
    });

    if (res.interaction_id) UI.diaryInteractionId = res.interaction_id;
    const replyText = res.reply || tr("Halo! Ceritakan kegiatan atau progres yang kamu lakukan hari ini ya.", "Hi! Tell me what you worked on or achieved today.");
    const logData = res.daily_log || null;
    const isActivity = Boolean(res.is_activity) && Boolean(logData && String(logData.title || "").trim());

    UI.diaryMessages.push({ id: `dm_a_${Date.now()}`, sender: "ai", text: stripEmojis(replyText), time: now });

    if (isActivity) {
      const norm = normalizeAiCategory(logData.category, logData.sub_category);
      UI.diaryLogDraft = {
        title: String(logData.title).trim(),
        summary: String(logData.summary || text).trim(),
        category: norm.category,
        sub_category: norm.sub_category,
        tags: Array.isArray(logData.tags) && logData.tags.length ? logData.tags : ["DailyLog", tr("Progres", "Progress")],
        confirm_question:
          String(res.confirm_question || "").trim() ||
          tr(
            `Mau tambahkan "${String(logData.title).trim()}" ke Daily Logs (${norm.category})?`,
            `Add "${String(logData.title).trim()}" to your Daily Logs (${tCat(norm.category)})?`
          ),
      };
    } else {
      UI.diaryLogDraft = null;
    }
  } catch (err) {
    UI.diaryMessages.push({ id: `dm_err_${Date.now()}`, sender: "ai", text: `${err.message || tr("Gagal menghubungi Gemini API.", "Failed to reach Gemini API.")}`, time: now });
    toast(friendlyErrorMessage(err, "Gagal menghubungi layanan AI. Coba beberapa saat lagi.", "Failed to reach AI service. Please try again shortly."));
  } finally {
    UI.diaryLoading = false;
    renderApp();
  }
}

function dismissDiaryDraft() {
  UI.diaryLogDraft = null;
  toast(tr("Oke, dicatat sebagai obrolan saja.", "Got it, kept as chat only."));
  renderApp();
}

function dismissWeeklyRecap() {
  UI.weeklyRecap = null;
  renderApp();
}

async function requestWeeklyRecap() {
  if (UI.recapLoading) return;
  const uid = CURRENT_SESSION?.user?.id || null;
  const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;

  let logsPayload = [];
  if (uid) {
    const recentLogs = SB_DAILY_LOGS.filter(
      (l) => l.user_id === uid && (!l.created_at || new Date(l.created_at).getTime() >= cutoff)
    );
    const recentWorks = SB_SHOWCASES.filter(
      (s) => s.user_id === uid && (!s.created_at || new Date(s.created_at).getTime() >= cutoff)
    );
    logsPayload = [
      ...recentLogs.map((l) => ({
        date: l.created_at ? new Date(l.created_at).toLocaleDateString("id-ID") : "Minggu ini",
        title: l.title || "Daily Log",
        summary: l.summary || "",
      })),
      ...recentWorks.map((s) => ({
        date: s.created_at ? new Date(s.created_at).toLocaleDateString("id-ID") : "Minggu ini",
        title: `[Showcase · ${s.category}] ${s.title}`,
        summary: s.story || "",
      })),
    ];
  }

  // Fallback to current Diary session user messages if logged-in logs are empty or guest testing
  if (!logsPayload.length) {
    const userChats = UI.diaryMessages.filter((m) => m.sender === "user");
    logsPayload = userChats.map((m) => ({
      date: "Hari ini",
      title: "Catatan AI Diary",
      summary: m.text,
    }));
  }

  if (!logsPayload.length) {
    toast(tr("Belum ada Daily Log atau karya dalam 7 hari terakhir. Ceritakan aktivitasmu dulu ya!", "No Daily Logs or works in the last 7 days yet. Share your activity first!"));
    return;
  }

  UI.recapLoading = true;
  renderApp();
  const endpoint = getAiEndpoint();
  try {
    const res = await api(endpoint, {
      method: "POST",
      headers: getAiAuthHeaders(),
      body: JSON.stringify({
        mode: "weekly_recap",
        lang: getLang(),
        user_name: STATE.user?.name || tr("Kamu", "You"),
        logs: logsPayload.slice(0, 20),
      }),
    });
    if (res.recap) {
      UI.weeklyRecap = res.recap;
      toast(tr("Rekap mingguan AI siap!", "AI weekly recap is ready!"));
    } else {
      throw new Error(tr("Respon rekap tidak valid.", "Invalid recap response."));
    }
  } catch (err) {
    toast(friendlyErrorMessage(err, "Gagal membuat rekap mingguan.", "Failed to generate weekly recap."));
  } finally {
    UI.recapLoading = false;
    renderApp();
  }
}

function onDailyLogCategoryChange(selectedSubs = []) {
  const catSel = document.getElementById("dlCategory")?.value || "Cerita Harian";
  const picked = Array.isArray(selectedSubs) ? selectedSubs : parseSubCategories(selectedSubs);
  resetSubPick("dl", catSel, picked);
}

function toggleDailyLogCustomSubInput() {
  onSubPickSelectChange("dl");
}

function openDailyLogModal() {
  const dl = UI.diaryLogDraft;
  if (!dl) return;
  document.getElementById("dlTitle").value = dl.title;
  document.getElementById("dlSummary").value = dl.summary;
  const catEl = document.getElementById("dlCategory");
  if (catEl) {
    const chosenCat = dl.category || "Cerita Harian";
    catEl.innerHTML = SHOWCASE_CATEGORIES.map(
      (c) => `<option value="${esc(c.id)}" ${c.id === chosenCat ? "selected" : ""}>${esc(tCat(c.id))}</option>`
    ).join("");
    onDailyLogCategoryChange(parseSubCategories(dl.sub_category));
  }
  openModal("dailyLogModal");
}

async function submitSaveDailyLog(e) {
  e.preventDefault();
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk menyimpan Daily Log.", "Sign in first to save a Daily Log."));
  if (!user) return;
  const title = document.getElementById("dlTitle").value.trim();
  const summary = document.getElementById("dlSummary").value.trim();
  const category = (document.getElementById("dlCategory")?.value || UI.diaryLogDraft?.category || "Cerita Harian").trim();
  const subCategory = joinSubCategories(collectSubPick("dl")) || (UI.diaryLogDraft?.sub_category || "").trim();
  const tags = UI.diaryLogDraft?.tags || ["DailyLog"];

  const beforeStats = getUserProgressStats(user.id);
  const unlockedBefore = new Set(
    _SAFE_TITLE_CATALOG.filter((t) => evaluateTitle(t, user.id, beforeStats).unlocked).map((t) => t.id)
  );

  const submitBtn = e.target?.querySelector?.('button[type="submit"]');
  setButtonLoading(submitBtn, true, tr("Menyimpan...", "Saving..."));
  startGlobalLoading();
  try {
    const row = {
      user_id: user.id,
      title,
      summary,
      category,
      sub_category: subCategory,
      tags,
      xp_awarded: 15,
    };
    let { data: insertedRows, error } = await SB.from("daily_logs").insert(row).select("id");
    if (error && (String(error.message || "").includes("category") || String(error.message || "").includes("sub_category"))) {
      delete row.category;
      delete row.sub_category;
      ({ data: insertedRows, error } = await SB.from("daily_logs").insert(row).select("id"));
    }
    if (error) throw error;

    saveLocalLogCatMeta(insertedRows?.[0]?.id || "", title, category, subCategory);
    const xpRes = await addXpToProfile(user.id, 15, { allowStreakBonus: true });
    markDailyCheckinToday();
    await syncSupabaseData();

    // Cek apakah poin kategori baru dari Daily Log membuka Title!
    const afterStats = getUserProgressStats(user.id);
    const newlyUnlocked = _SAFE_TITLE_CATALOG.filter(
      (t) => !unlockedBefore.has(t.id) && evaluateTitle(t, user.id, afterStats).unlocked
    );
    if (newlyUnlocked.length) {
      const first = newlyUnlocked[0];
      pushNotification({
        targetUserId: user.id,
        type: "title_unlock",
        title: `Title Baru Terbuka: ${first.name} [${first.rarity.toUpperCase()}]!`,
        body: `Laporan harianmu di ${category} berhasil membuka gelar ${first.name}!`,
        refId: first.id,
      });
      setTimeout(() => toast(tr(`Title baru terbuka: "${first.name}".`, `New Title unlocked: "${first.name}".`)), 900);
    }

    UI.diaryLogDraft = null;
    closeModal("dailyLogModal");
    toast(formatPostActionToast(tr(`Tersimpan ke Daily Logs! +${xpRes.xpAdded} XP · +1 poin ${category}`, `Saved to Daily Logs! +${xpRes.xpAdded} XP · +1 ${tCat(category)} point`), xpRes, user.id));
    UI.viewingUserId = null;
    switchTab("home", window.location.pathname);
    if (xpRes.leveledUp) showLevelUpModal(xpRes, "AI Diary");
  } catch (err) {
    toast(friendlyErrorMessage(err));
  } finally {
    setButtonLoading(submitBtn, false);
    stopGlobalLoading();
  }
}

function rebuildCommunityCollections() {
  if (!STATE) return;
  const myId = CURRENT_SESSION?.user?.id || null;
  let savedComps = [];
  let savedGuilds = [];
  let customLocalGuilds = [];
  let customLocalComps = [];
  try {
    savedComps = JSON.parse(localStorage.getItem("credo_joined_comps") || "[]");
    savedGuilds = JSON.parse(localStorage.getItem("credo_joined_guilds") || "[]");
    customLocalGuilds = JSON.parse(localStorage.getItem("credo_custom_guilds") || "[]");
    customLocalComps = JSON.parse(localStorage.getItem("credo_custom_comps") || "[]");
  } catch (_) {}

  const dbComps = SB_COMPETITIONS.map((c) => {
    const entries = SB_COMPETITION_ENTRIES.filter((e) => e.competition_id === c.id);
    return {
      id: c.id,
      featured: Boolean(c.featured),
      title: c.title,
      organizer: c.organizer,
      countdown: c.countdown || "14 hari lagi",
      participants: Number(c.participants_base || 1) + entries.length,
      reward_title: { name: c.reward_title_name || "Champion", rarity: c.reward_title_rarity || "legend" },
      xp_bonus: Number(c.xp_bonus || 150),
      desc: c.description || "",
      criteria: Array.isArray(c.criteria) && c.criteria.length ? c.criteria : ["Unggah minimal 1 karya relevan di Showcase."],
      joined: Boolean((myId && entries.some((e) => e.user_id === myId)) || savedComps.includes(c.id)),
      is_db: true,
    };
  });

  const starterComps = DEFAULT_COMPETITIONS.map((c) => ({
    ...c,
    joined: savedComps.includes(c.id),
  }));

  STATE.competitions = [...dbComps, ...customLocalComps, ...starterComps];

  const dbGuilds = SB_GUILDS.map((g) => {
    const members = SB_GUILD_MEMBERS.filter((m) => m.guild_id === g.id);
    return {
      id: g.id,
      name: g.name,
      category: g.category,
      members: Number(g.members_base || 1) + members.length,
      activity: g.activity || "",
      joined: Boolean((myId && members.some((m) => m.user_id === myId)) || savedGuilds.includes(g.id)),
      is_db: true,
    };
  });

  const starterGuilds = DEFAULT_GUILDS.map((g) => ({
    ...g,
    joined: savedGuilds.length ? savedGuilds.includes(g.id) : g.joined,
  }));

  STATE.guilds = [...dbGuilds, ...customLocalGuilds, ...starterGuilds];
}

/* ==================== 4. KOMUNITAS, GET HELP & LOMBA ==================== */
function renderCommunity() {
  const featured = STATE.competitions.find((c) => c.featured) || STATE.competitions[0];
  const others = STATE.competitions.filter((c) => c.id !== featured?.id);

  let bodyHtml = "";
  if (UI.communityTab === "lomba") {
    bodyHtml = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
        <div>
          <h2 style="margin:0;font-size:1.15rem;">Lomba &amp; Tantangan Berhadiah</h2>
          <p class="muted-sub">Ikuti tantangan untuk meraih gelar spesial &amp; bonus XP.</p>
        </div>
        <button class="btn-lime" id="btnCreateCompetition" onclick="attemptCreateCompetition()">+ Buat Lomba</button>
      </div>

      ${
        featured
          ? `<div class="card featured-comp">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="lime-pill">Lomba Unggulan</span>
          <span class="comp-countdown">${icon("clock")}<span>${esc(featured.countdown)}</span></span>
        </div>
        <h2 style="margin:4px 0 6px;font-size:1.45rem;">${esc(featured.title)}</h2>
        <div class="muted-sub" style="margin-bottom:10px;">${esc(featured.organizer)} · ${featured.participants} peserta</div>
        <p style="font-size:14px;line-height:1.55;margin:0 0 12px;">${esc(featured.desc)}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="mono-tag">Hadiah Gelar:</span>
            ${renderTitleBadge(featured.reward_title)}
          </div>
          <button class="btn-lime" onclick="openCompetitionModal('${esc(featured.id)}')">Lihat tantangan</button>
        </div>
      </div>`
          : ""
      }

      <div class="community-grid">
        ${others
          .map(
            (c) => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;">
              <div>
                <div style="font-weight:800;font-size:15.5px;">${esc(c.title)}</div>
                <div class="muted-sub">${esc(c.organizer)} · ${esc(c.countdown)} · ${c.participants} ${tr("peserta", "participants")}</div>
              </div>
              <button class="btn-ghost" onclick="openCompetitionModal('${esc(c.id)}')">Lihat tantangan</button>
            </div>
            <div style="margin-top:10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${renderTitleBadge(c.reward_title)}
              <span class="lime-pill">+${c.xp_bonus} XP</span>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  } else if (UI.communityTab === "get_help") {
    const missionsHtml = SB_MISSIONS.length
      ? SB_MISSIONS.map((m) => {
          const authorName = m.profiles?.display_name || "Kreator credo*";
          const authorHandle = m.profiles?.username ? `@${m.profiles.username.replace(/^@/, "")}` : "@credo";
          const streak = m.profiles?.streak_count || 1;
          return `
            <div class="card">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                <button class="author-link-btn" onclick="visitUserProfile('${esc(m.user_id || "")}')">
                  ${renderAvatar(initialsOf(authorName), streak, "avatar-sm", m.profiles?.avatar_url || "")}
                  <div>
                    <div class="author-name" style="font-size:14.5px;">${esc(m.project_title)}</div>
                    <div class="muted-sub">${esc(authorName)} (${esc(authorHandle)}) · ${esc(formatTimeAgo(m.created_at))}</div>
                  </div>
                </button>
                <span class="lime-pill">Misi Aktif</span>
              </div>
              <p style="font-size:13.5px;line-height:1.5;margin:11px 0;">${esc(m.context)}</p>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <span class="file-ext-pill">Dicari: ${esc(m.roles_needed)}</span>
                <div style="display:flex;gap:8px;">
                  <button class="icon-btn" title="Laporkan misi" onclick="openReportModal('mission', '${m.id}', '${esc(m.project_title)}')">${icon("flag")}</button>
                  <button class="btn-ghost" onclick="offerMissionHelp('${esc(m.id)}')">Bantu Misi</button>
                </div>
              </div>
            </div>
          `;
        }).join("")
      : `<div class="card"><p style="margin:0;font-weight:700;">Belum ada misi proyek di Supabase.</p><p class="muted-sub">Klik <strong>"+ Buat Misi"</strong> untuk mengajak teman satu misi!</p></div>`;

    bodyHtml = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
        <div>
          <h2 style="margin:0;font-size:1.15rem;">Cari teman satu misi</h2>
          <p class="muted-sub">Bantu proyek teman atau ajak kolaborator sesuai keahlianmu.</p>
        </div>
        <button class="btn-lime" onclick="openHelpCreateModal()">+ Buat Misi</button>
      </div>
      <div class="community-grid">${missionsHtml}</div>
    `;
  } else {
    bodyHtml = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
        <div>
          <h2 style="margin:0;font-size:1.15rem;">Komunitas &amp; Guild Minat</h2>
          <p class="muted-sub">Gabung guild sesuai bidangmu atau dirikan guild sendiri.</p>
        </div>
        <button class="btn-lime" id="btnCreateGuild" onclick="attemptCreateGuild()">+ Buat Guild</button>
      </div>
      <div class="community-grid">
        ${STATE.guilds
          .map(
            (g) => `
          <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
            <div>
              <span class="mono-tag">${esc(g.category)}</span>
              <div style="font-weight:800;font-size:16px;margin-top:2px;">${esc(g.name)}</div>
              <div class="muted-sub">${g.members} anggota · ${esc(g.activity)}</div>
            </div>
            <button class="btn-ghost ${g.joined ? "active-state" : ""}" onclick="toggleGuild('${esc(g.id)}')">
              ${g.joined ? `${icon("check")}<span>${tr("Sudah Gabung", "Joined")}</span>` : tr("Gabung Guild", "Join Guild")}
            </button>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  return `
    <section class="section-hero">
      <h1>Tumbuh lebih jauh, bareng.</h1>
      <p>Ikuti lomba berhadiah gelar spesial, temukan teman kolaborasi, dan bergabung ke Guild talenta muda.</p>
    </section>

    <div class="filter-row">
      <button class="filter-pill ${UI.communityTab === "get_help" ? "active" : ""}" onclick="setCommunityTab('get_help')">${tr("Kolaborasi", "Collaborate")}</button>
      <button class="filter-pill ${UI.communityTab === "lomba" ? "active" : ""}" onclick="setCommunityTab('lomba')">Lomba Berhadiah</button>
      <button class="filter-pill ${UI.communityTab === "guild" ? "active" : ""}" onclick="setCommunityTab('guild')">Guild</button>
    </div>

    ${bodyHtml}
  `;
}

function setCommunityTab(t) {
  UI.communityTab = t;
  renderApp();
}

function openHelpCreateModal() {
  if (!requireAuthOrPrompt(tr("Masuk dulu untuk mempublikasikan misi ke Komunitas.", "Sign in first to publish a mission."))) return;
  openModal("helpCreateModal");
}

async function submitHelpRequest(e) {
  e.preventDefault();
  const user = requireAuthOrPrompt();
  if (!user) return;
  try {
    const { error } = await SB.from("missions").insert({
      user_id: user.id,
      project_title: document.getElementById("hcTitle").value.trim(),
      roles_needed: document.getElementById("hcRole").value.trim(),
      context: document.getElementById("hcProblem").value.trim(),
    });
    if (error) throw error;

    await syncSupabaseData();
    document.getElementById("hcTitle").value = "";
    document.getElementById("hcRole").value = "";
    document.getElementById("hcProblem").value = "";
    closeModal("helpCreateModal");
    toast(tr("Misi berhasil dipublikasikan ke Komunitas!", "Mission published to Community!"));
    UI.tab = "community";
    UI.communityTab = "get_help";
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

function openCompetitionModal(compId) {
  const c = STATE.competitions.find((x) => x.id === compId);
  if (!c) return;
  document.getElementById("compModalTitle").textContent = c.title;
  document.getElementById("compModalBody").innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
      <span class="comp-countdown">${icon("clock")}<span>${esc(c.countdown)}</span></span>
      ${renderTitleBadge(c.reward_title)}
      <span class="lime-pill">+${c.xp_bonus} XP</span>
    </div>
    <p style="font-size:14px;line-height:1.55;margin:0 0 12px;">${esc(c.desc)}</p>
    <span class="mono-tag">${tr("SYARAT PENILAIAN", "EVALUATION CRITERIA")}</span>
    <ul style="margin:8px 0 16px;padding-left:18px;font-size:13.5px;color:var(--text-secondary);line-height:1.6;">
      ${(c.criteria || []).map((cr) => `<li>${esc(cr)}</li>`).join("")}
    </ul>
    <div class="modal-actions">
      <button class="btn-ghost" onclick="closeModal('competitionModal')">${tr("Tutup", "Close")}</button>
      <button class="btn-lime" onclick="joinCompetition('${c.id}')">
        ${c.joined ? `${icon("check")}<span>${tr("Sudah Terdaftar", "Registered")}</span>` : tr("Ikuti Tantangan", "Join Challenge")}
      </button>
    </div>
  `;
  openModal("competitionModal");
  hydrateIcons();
}

async function offerMissionHelp(missionId) {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk menawarkan bantuan kolaborasi.", "Sign in first to offer collaboration help."));
  if (!user) return;
  const m = SB_MISSIONS.find((x) => x.id === missionId);
  if (!m) return;
  const authorHandle = m.profiles?.username ? `@${m.profiles.username.replace(/^@/, "")}` : tr("pembuat misi", "mission owner");
  if (m.user_id && m.user_id !== user.id) {
    await pushNotification({
      targetUserId: m.user_id,
      type: "follow",
      title: `${STATE.user.name} ingin membantu misimu "${m.project_title}"`,
      body: `Klik untuk melihat profil ${STATE.user.handle} dan mulai kolaborasi!`,
      refId: user.id,
    });
  }
  toast(tr(`Tawaran bantuan terkirim ke ${authorHandle}!`, `Collaboration offer sent to ${authorHandle}!`));
}

function saveCommunityLocalState() {
  try {
    const joinedComps = STATE.competitions.filter((c) => c.joined).map((c) => c.id);
    const joinedGuilds = STATE.guilds.filter((g) => g.joined).map((g) => g.id);
    localStorage.setItem("credo_joined_comps", JSON.stringify(joinedComps));
    localStorage.setItem("credo_joined_guilds", JSON.stringify(joinedGuilds));
  } catch (_) {}
}

function showRequirementWarningModal({ tag, title, subtitle, requirements }) {
  document.getElementById("reqWarnTag").textContent = tag || "SYARAT FITUR";
  document.getElementById("reqWarnTitle").textContent = title || "Syarat Belum Terpenuhi";
  document.getElementById("reqWarnBody").innerHTML = `
    <p class="muted-sub" style="margin:0 0 10px;line-height:1.55;">${esc(subtitle || "Selesaikan syarat di bawah ini terlebih dahulu untuk membuka fitur ini.")}</p>
    <div class="req-list">
      ${requirements
        .map(
          (r) => `
        <div class="req-row ${r.met ? "met" : "unmet"}">
          <div>
            <div style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">${r.met ? icon("check") : icon("lock")}<span>${esc(r.label)}</span></div>
            ${r.hint ? `<div class="muted-sub" style="margin:2px 0 0;font-size:11.5px;">${esc(r.hint)}</div>` : ""}
          </div>
          <span class="req-status-pill">${esc(r.status)}</span>
        </div>
      `
        )
        .join("")}
    </div>
    <div class="modal-actions">
      <button type="button" class="btn-ghost" onclick="closeModal('requirementWarnModal');switchTab('guide')">Lihat Guide</button>
      <button type="button" class="btn-lime" onclick="closeModal('requirementWarnModal');openCreateModal('portfolio')">Upload Karya (+XP) →</button>
    </div>
  `;
  openModal("requirementWarnModal");
  hydrateIcons();
}

function attemptCreateGuild() {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk membuat Guild.", "Sign in first to create a Guild."));
  if (!user) return;
  const u = STATE.user;
  const levelOk = u.level >= 3;
  const streakOk = u.streak >= 7;
  if (!levelOk || !streakOk) {
    showRequirementWarningModal({
      tag: tr("SYARAT BUAT GUILD", "GUILD REQUIREMENTS"),
      title: tr("Belum Bisa Membuat Guild", "Cannot Create Guild Yet"),
      subtitle: tr("Untuk menjaga kualitas komunitas, kamu perlu mencapai syarat berikut sebelum mendirikan Guild baru:", "To maintain community quality, meet these requirements before creating a new Guild:"),
      requirements: [
        { label: tr("Minimal Level 3", "Minimum Level 3"), hint: tr("Kumpulkan XP dari postingan, karya, atau AI Diary", "Earn XP from posts, works, or AI Diary"), met: levelOk, status: `Lv ${u.level} / 3` },
        { label: tr("Streak Aktif 7 Hari", "7-Day Active Streak"), hint: tr("Aktif berkarya atau mencatat log berturut-turut", "Stay active logging progress consecutively"), met: streakOk, status: `${u.streak} / 7 ${tr("hari", "days")}` },
      ],
    });
    return;
  }
  openModal("createGuildModal");
}

function attemptCreateCompetition() {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk membuat Lomba / Tantangan.", "Sign in first to create a Challenge."));
  if (!user) return;
  const u = STATE.user;
  const myWorksCount = SB_SHOWCASES.filter((s) => s.user_id === user.id).length;
  const levelOk = u.level >= 5;
  const worksOk = myWorksCount >= 3;
  if (!levelOk || !worksOk) {
    showRequirementWarningModal({
      tag: tr("SYARAT BUAT LOMBA", "CHALLENGE REQUIREMENTS"),
      title: tr("Belum Bisa Membuat Lomba", "Cannot Create Challenge Yet"),
      subtitle: tr("Untuk menyelenggarakan Lomba / Tantangan berhadiah gelar, penuhi syarat kreator berikut dulu:", "To host a Title-reward Challenge, complete these creator milestones first:"),
      requirements: [
        { label: tr("Minimal Level 5", "Minimum Level 5"), hint: tr("Unggah karya dengan tingkat kesulitan lebih tinggi untuk XP besar", "Upload higher-difficulty works for more XP"), met: levelOk, status: `Lv ${u.level} / 5` },
        { label: tr("Minimal 3 Karya di Showcase", "At least 3 Showcase Works"), hint: tr("Tunjukkan rekam jejak karyamu di profil", "Build your portfolio track record on your profile"), met: worksOk, status: `${myWorksCount} / 3 ${tr("karya", "works")}` },
      ],
    });
    return;
  }
  openModal("createCompModal");
}

async function submitCreateGuild(e) {
  e.preventDefault();
  const user = requireAuthOrPrompt();
  if (!user) return;
  const name = document.getElementById("cgName").value.trim();
  const category = document.getElementById("cgCategory").value.trim();
  const activity = document.getElementById("cgActivity").value.trim();
  if (!name || !category) return;

  try {
    const { data, error } = await SB.from("guilds")
      .insert({ creator_id: user.id, name, category, activity, members_base: 1 })
      .select("id")
      .single();
    if (error) throw error;
    if (data?.id) {
      await SB.from("guild_members").insert({ guild_id: data.id, user_id: user.id }).catch(() => {});
    }
    await syncSupabaseData();
    toast(tr(`Guild "${name}" berhasil dibuat!`, `Guild "${name}" created!`));
  } catch (_) {
    // Graceful local fallback bila tabel guilds belum dimigrasi di Supabase
    const localGuild = {
      id: `g_local_${Date.now()}`,
      name,
      category,
      members: 1,
      activity,
      joined: true,
      is_db: false,
    };
    const existing = JSON.parse(localStorage.getItem("credo_custom_guilds") || "[]");
    existing.unshift(localGuild);
    localStorage.setItem("credo_custom_guilds", JSON.stringify(existing));
    rebuildCommunityCollections();
    toast(tr(`Guild "${name}" berhasil dibuat!`, `Guild "${name}" created!`));
  }
  document.getElementById("cgName").value = "";
  document.getElementById("cgCategory").value = "";
  document.getElementById("cgActivity").value = "";
  closeModal("createGuildModal");
  UI.communityTab = "guild";
  renderApp();
}

async function submitCreateCompetition(e) {
  e.preventDefault();
  const user = requireAuthOrPrompt();
  if (!user) return;
  const title = document.getElementById("ccTitle").value.trim();
  const organizer = document.getElementById("ccOrganizer").value.trim();
  const countdown = document.getElementById("ccCountdown").value.trim() || "14 hari lagi";
  const rewardName = document.getElementById("ccRewardTitle").value.trim() || "Champion";
  const xpBonus = Math.max(50, Math.min(500, Number(document.getElementById("ccXpBonus").value || 150)));
  const description = document.getElementById("ccDesc").value.trim();
  const criteria = String(document.getElementById("ccCriteria").value || "")
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);

  try {
    const { data, error } = await SB.from("competitions")
      .insert({
        creator_id: user.id,
        title,
        organizer,
        countdown,
        reward_title_name: rewardName,
        reward_title_rarity: "gold",
        xp_bonus: xpBonus,
        description,
        criteria: criteria.length ? criteria : ["Unggah minimal 1 karya baru sesuai tema tantangan."],
        featured: false,
        participants_base: 1,
      })
      .select("id")
      .single();
    if (error) throw error;
    if (data?.id) {
      await SB.from("competition_entries").insert({ competition_id: data.id, user_id: user.id }).catch(() => {});
    }
    await syncSupabaseData();
    toast(tr(`Lomba "${title}" berhasil dipublikasikan!`, `Challenge "${title}" published!`));
  } catch (_) {
    const localComp = {
      id: `comp_local_${Date.now()}`,
      featured: false,
      title,
      organizer,
      countdown,
      participants: 1,
      reward_title: { name: rewardName, rarity: "gold" },
      xp_bonus: xpBonus,
      desc: description,
      criteria: criteria.length ? criteria : ["Unggah minimal 1 karya baru sesuai tema tantangan."],
      joined: true,
      is_db: false,
    };
    const existing = JSON.parse(localStorage.getItem("credo_custom_comps") || "[]");
    existing.unshift(localComp);
    localStorage.setItem("credo_custom_comps", JSON.stringify(existing));
    rebuildCommunityCollections();
    toast(tr(`Lomba "${title}" berhasil dipublikasikan!`, `Challenge "${title}" published!`));
  }
  ["ccTitle", "ccOrganizer", "ccRewardTitle", "ccDesc", "ccCriteria"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  closeModal("createCompModal");
  UI.communityTab = "lomba";
  renderApp();
}

async function joinCompetition(compId) {
  const c = STATE.competitions.find((x) => x.id === compId);
  if (!c) return;
  const user = CURRENT_SESSION?.user;
  if (!c.joined) {
    c.joined = true;
    c.participants += 1;
    if (c.is_db && SB && user) {
      try {
        await SB.from("competition_entries").insert({ competition_id: compId, user_id: user.id });
      } catch (_) {}
    }
    saveCommunityLocalState();
    toast(tr(`Terdaftar di ${c.title}!`, `Registered for ${c.title}!`));
  }
  openCompetitionModal(compId);
  renderApp();
}

async function toggleGuild(guildId) {
  const g = STATE.guilds.find((x) => x.id === guildId);
  if (!g) return;
  const user = CURRENT_SESSION?.user;
  g.joined = !g.joined;
  g.members += g.joined ? 1 : -1;
  if (g.is_db && SB && user) {
    try {
      if (g.joined) {
        await SB.from("guild_members").insert({ guild_id: guildId, user_id: user.id });
      } else {
        await SB.from("guild_members").delete().eq("guild_id", guildId).eq("user_id", user.id);
      }
    } catch (_) {}
  }
  saveCommunityLocalState();
  toast(g.joined ? tr(`Bergabung ke ${g.name}!`, `Joined ${g.name}!`) : tr(`Keluar dari ${g.name}.`, `Left ${g.name}.`));
  renderApp();
}

/* ==================== 5. CENTER "+" ACTION MODAL ("Upload Karya" Langsung) ==================== */
function openCreateModal(prefill = null) {
  const data = prefill && typeof prefill === "object" ? prefill : null;
  const savedDraft = !data ? loadUploadModalDraft() : null;
  UI.createStep = "portfolio";
  UI.modalPrefill = data || (savedDraft ? { ...savedDraft, restoredDraft: true } : null);
  const incomingMedia = Array.isArray(data?.media)
    ? data.media.slice(0, MAX_MEDIA_ITEMS).map((m) => ({ type: m.type, url: m.url }))
    : [];
  const firstImgIdx = incomingMedia.findIndex((m) => m.type === "image");
  if (firstImgIdx >= 0) {
    UI.pendingModalCover = incomingMedia[firstImgIdx].url;
    UI.pendingModalMedia = incomingMedia.filter((_, i) => i !== firstImgIdx);
  } else {
    UI.pendingModalCover = "";
    UI.pendingModalMedia = incomingMedia;
  }
  syncLegacyPendingMedia("modal");
  UI.modalVideoMeta = null;
  UI.videoProcessing = false;
  if (typeof UI.videoCompressAbort === "function") UI.videoCompressAbort();
  UI.videoCompressAbort = null;
  UI.modalAttachedFileUrl = "";
  UI.modalAttachedFileName = "";
  UI.modalDifficulty = "Normal";
  UI.modalWorkType = "real";
  UI.showProjectIdeaPicker = false;
  UI.showcaseAiLoading = false;
  UI.showcaseAiNote = "";
  renderCreateModal();
  openModal("createModal");
}

async function analyzeShowcasePhotosWithAI() {
  if (UI.showcaseAiLoading) return;
  const combinedImgs = [
    ...(UI.pendingModalCover ? [{ type: "image", url: UI.pendingModalCover }] : []),
    ...UI.pendingModalMedia.filter((m) => m.type === "image"),
  ];
  const imgItems = combinedImgs.slice(0, 3);
  const imagePayloads = imgItems.map((m) => getAiImagePayload(m.url)).filter(Boolean);
  if (!imagePayloads.length) {
    toast(tr("Unggah minimal 1 foto karya dulu agar Gemini AI bisa menganalisisnya.", "Upload at least 1 work photo first so Gemini AI can analyze it."));
    return;
  }

  const titleEl = document.getElementById("upTitle");
  const storyEl = document.getElementById("upStory");
  UI.showcaseAiLoading = true;
  UI.showcaseAiNote = "";
  renderPendingMediaStrip("modal");

  try {
    const res = await api(getAiEndpoint(), {
      method: "POST",
      headers: getAiAuthHeaders(),
      body: JSON.stringify({
        mode: "analyze_showcase",
        lang: getLang(),
        user_name: STATE.user?.name || tr("Kamu", "You"),
        images: imagePayloads,
        title_hint: (titleEl?.value || "").trim(),
        story_hint: (storyEl?.value || "").trim(),
      }),
    });
    const draft = res.showcase_draft;
    if (!draft) throw new Error("Respon analisis foto tidak valid.");

    if (titleEl && draft.title) titleEl.value = draft.title;
    if (storyEl && draft.story) storyEl.value = draft.story;

    const catEl = document.getElementById("upCategory");
    if (catEl && draft.category) {
      const norm = normalizeAiCategory(draft.category, draft.sub_category);
      const validIds = getShowcaseCategoryList().map((c) => c.id);
      if (validIds.includes(norm.category)) {
        catEl.value = norm.category;
        onUploadCategoryChange();
        if (norm.sub_category) addSubPick("up", norm.sub_category);
      }
    }

    if (draft.difficulty) {
      selectDifficulty("modal", draft.difficulty);
    }

    UI.showcaseAiNote = stripEmojis(draft.visual_note || tr("Form diisi otomatis oleh Gemini Vision — kamu bebas sunting sebelum simpan.", "Auto-filled by Gemini Vision — feel free to edit before saving."));
    toast(tr("Form Upload Karya diisi otomatis oleh Gemini AI.", "Upload Work form auto-filled by Gemini AI."));
  } catch (err) {
    toast(friendlyErrorMessage(err, "Gagal menganalisis foto karya.", "Failed to analyze work photo."));
  } finally {
    UI.showcaseAiLoading = false;
    renderPendingMediaStrip("modal");
  }
}

const VIDEO_MAX_DURATION_SEC = 15;
const VIDEO_TARGET_SHORT_EDGE = 420;
const VIDEO_TARGET_VIDEO_BPS = 520000;
const VIDEO_TARGET_AUDIO_BPS = 64000;
const VIDEO_SKIP_MAX_BYTES = 4.5 * 1024 * 1024;
const VIDEO_MAX_FALLBACK_BYTES = 10 * 1024 * 1024;

function formatVideoDuration(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

function formatFileSizeMB(bytes) {
  const mb = (Number(bytes) || 0) / (1024 * 1024);
  return mb < 1 ? `${Math.max(1, Math.round((Number(bytes) || 0) / 1024))} KB` : `${mb.toFixed(1)} MB`;
}

function getVideoMetadata(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement("video");
    v.preload = "metadata";
    v.muted = true;
    v.playsInline = true;
    let settled = false;

    const finish = (err, data) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      v.onloadedmetadata = null;
      v.ondurationchange = null;
      v.onerror = null;
      v.src = "";
      URL.revokeObjectURL(url);
      if (err) reject(err);
      else resolve(data);
    };

    const timer = setTimeout(() => finish(new Error("Gagal membaca metadata video.")), 12000);

    v.onerror = () => finish(new Error("Format video tidak didukung browser ini."));
    v.onloadedmetadata = () => {
      const readResult = () => {
        const dur = Number.isFinite(v.duration) ? v.duration : 0;
        finish(null, {
          duration: dur,
          width: v.videoWidth || 0,
          height: v.videoHeight || 0,
        });
      };
      if (v.duration === Infinity) {
        v.ondurationchange = () => {
          if (Number.isFinite(v.duration)) readResult();
        };
        try {
          v.currentTime = 1e7;
        } catch (_) {
          readResult();
        }
      } else {
        readResult();
      }
    };
    v.src = url;
  });
}

function pickSupportedVideoMime() {
  if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") return "";
  const candidates = [
    "video/webm;codecs=vp8,opus",
    "video/webm;codecs=vp9,opus",
    "video/webm",
    "video/mp4",
  ];
  return candidates.find((m) => {
    try {
      return MediaRecorder.isTypeSupported(m);
    } catch (_) {
      return false;
    }
  }) || "";
}

function compute420pDimensions(width, height) {
  const w = Math.max(2, Number(width) || 746);
  const h = Math.max(2, Number(height) || 420);
  const even = (n) => Math.max(2, Math.round(n / 2) * 2);
  if (w >= h) {
    const scale = Math.min(1, VIDEO_TARGET_SHORT_EDGE / h);
    return { width: even(w * scale), height: even(h * scale) };
  }
  const scale = Math.min(1, VIDEO_TARGET_SHORT_EDGE / w);
  return { width: even(w * scale), height: even(h * scale) };
}

function compressVideoTo420p(file, meta, onProgress) {
  return new Promise((resolve, reject) => {
    const mimeType = pickSupportedVideoMime();
    if (!mimeType || typeof HTMLCanvasElement.prototype.captureStream !== "function") {
      resolve(null);
      return;
    }

    const target = compute420pDimensions(meta.width, meta.height);
    const url = URL.createObjectURL(file);
    const v = document.createElement("video");
    v.src = url;
    v.playsInline = true;
    v.crossOrigin = "anonymous";
    v.preload = "auto";
    v.muted = false;
    v.volume = 1;

    const canvas = document.createElement("canvas");
    canvas.width = target.width;
    canvas.height = target.height;
    const ctx = canvas.getContext("2d");

    let recorder = null;
    let audioCtx = null;
    let rafId = 0;
    let aborted = false;
    let finished = false;
    const chunks = [];

    const cleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      try {
        v.pause();
      } catch (_) {}
      v.src = "";
      URL.revokeObjectURL(url);
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
      }
      UI.videoCompressAbort = null;
    };

    UI.videoCompressAbort = () => {
      aborted = true;
      try {
        if (recorder && recorder.state !== "inactive") recorder.stop();
      } catch (_) {}
      cleanup();
      if (!finished) {
        finished = true;
        reject(new Error("ABORTED"));
      }
    };

    v.onerror = () => {
      cleanup();
      if (!finished) {
        finished = true;
        resolve(null);
      }
    };

    v.onloadeddata = async () => {
      if (aborted) return;
      try {
        const canvasStream = canvas.captureStream(24);
        const tracks = [...canvasStream.getVideoTracks()];

        // Tangkap audio tanpa mengeluarkan suara ke speaker pengguna
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            audioCtx = new AudioCtx();
            const srcNode = audioCtx.createMediaElementSource(v);
            const destNode = audioCtx.createMediaStreamDestination();
            srcNode.connect(destNode);
            destNode.stream.getAudioTracks().forEach((t) => tracks.push(t));
          } else {
            v.muted = true;
          }
        } catch (_) {
          v.muted = true;
        }

        const combined = new MediaStream(tracks);
        const recOpts = {
          mimeType,
          videoBitsPerSecond: VIDEO_TARGET_VIDEO_BPS,
          audioBitsPerSecond: VIDEO_TARGET_AUDIO_BPS,
        };
        try {
          recorder = new MediaRecorder(combined, recOpts);
        } catch (_) {
          recorder = new MediaRecorder(combined);
        }

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) chunks.push(ev.data);
        };

        recorder.onstop = () => {
          cleanup();
          if (finished || aborted) return;
          finished = true;
          const cleanMime = (recorder.mimeType || mimeType || "video/webm").split(";")[0];
          const blob = new Blob(chunks, { type: cleanMime });
          if (!blob.size) {
            resolve(null);
            return;
          }
          resolve({
            blob,
            ext: cleanMime.includes("mp4") ? "mp4" : "webm",
            contentType: cleanMime,
            width: target.width,
            height: target.height,
          });
        };

        const totalDur = Math.min(meta.duration || VIDEO_MAX_DURATION_SEC, VIDEO_MAX_DURATION_SEC);
        const drawLoop = () => {
          if (aborted || finished) return;
          if (v.ended || v.currentTime >= VIDEO_MAX_DURATION_SEC) {
            try {
              if (recorder && recorder.state !== "inactive") recorder.stop();
            } catch (_) {}
            return;
          }
          if (ctx && v.readyState >= 2) {
            ctx.drawImage(v, 0, 0, target.width, target.height);
          }
          if (totalDur > 0 && typeof onProgress === "function") {
            const pct = Math.min(99, Math.max(1, Math.round((v.currentTime / totalDur) * 100)));
            onProgress(pct);
          }
          rafId = requestAnimationFrame(drawLoop);
        };

        v.onended = () => {
          if (typeof onProgress === "function") onProgress(100);
          try {
            if (recorder && recorder.state !== "inactive") recorder.stop();
          } catch (_) {}
        };

        recorder.start(250);
        await v.play();
        drawLoop();
      } catch (_) {
        cleanup();
        if (!finished) {
          finished = true;
          resolve(null);
        }
      }
    };
  });
}

function setModalVideoSubmitDisabled(disabled) {
  const btn = document.getElementById("modalSubmitBtn");
  if (btn) btn.disabled = disabled;
}

function getVideoProgressBoxId(slot) {
  return slot === "diary" ? "diaryVideoProgress" : "modalVideoProgress";
}

function renderVideoProgressForSlot(slot, label, pct = 0) {
  const box = document.getElementById(getVideoProgressBoxId(slot));
  if (!box) return;
  box.innerHTML = `
    <div class="video-compress-box">
      <div class="video-compress-head">
        <span>${esc(label)}</span>
        <button type="button" class="btn-ghost" style="padding:3px 9px;font-size:11.5px;" onclick="cancelVideoCompression('${slot}')">Batal</button>
      </div>
      <div class="video-compress-track">
        <div class="video-compress-fill" style="width:${Math.max(4, Math.min(100, pct))}%"></div>
      </div>
    </div>
  `;
}

function clearVideoProgressForSlot(slot) {
  const box = document.getElementById(getVideoProgressBoxId(slot));
  if (box) box.innerHTML = "";
}

function cancelVideoCompression(slot = "modal") {
  if (typeof UI.videoCompressAbort === "function") {
    UI.videoCompressAbort();
  }
  UI.videoProcessing = false;
  setModalVideoSubmitDisabled(false);
  clearVideoProgressForSlot(slot);
  toast(tr("Proses video dibatalkan.", "Video processing cancelled."));
}

function cancelModalVideoCompression() {
  cancelVideoCompression("modal");
}

async function processSingleVideoForSlot(file, slot) {
  if (!file) return false;
  if (!file.type.startsWith("video/")) {
    toast(tr("Pilih file video berformat MP4 atau WebM.", "Please select an MP4 or WebM video file."));
    return false;
  }
  const list = getPendingMediaList(slot);
  if (list.length >= MAX_MEDIA_ITEMS) {
    toast(tr(`Maksimal ${MAX_MEDIA_ITEMS} foto/video per postingan.`, `Maximum ${MAX_MEDIA_ITEMS} photos/videos per post.`));
    return false;
  }

  if (typeof UI.videoCompressAbort === "function") {
    UI.videoCompressAbort();
  }
  UI.videoProcessing = true;
  if (slot === "modal") setModalVideoSubmitDisabled(true);
  renderVideoProgressForSlot(slot, tr("Memeriksa video...", "Checking video..."), 6);

  try {
    const meta = await getVideoMetadata(file);
    if (meta.duration > VIDEO_MAX_DURATION_SEC + 0.5) {
      UI.videoProcessing = false;
      if (slot === "modal") setModalVideoSubmitDisabled(false);
      clearVideoProgressForSlot(slot);
      toast(
        tr(
          `Durasi video maksimal ${VIDEO_MAX_DURATION_SEC} detik. Video kamu berdurasi ${formatVideoDuration(meta.duration)} — silakan potong terlebih dahulu.`,
          `Maximum video duration is ${VIDEO_MAX_DURATION_SEC} seconds. Your video is ${formatVideoDuration(meta.duration)} — please trim it first.`
        )
      );
      return false;
    }

    const shortEdge = Math.min(meta.width || 9999, meta.height || 9999);
    const needsCompress = shortEdge > VIDEO_TARGET_SHORT_EDGE + 6 || file.size > VIDEO_SKIP_MAX_BYTES;
    let finalBlob = file;
    let finalExt = (file.name.split(".").pop() || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "") || "mp4";
    let finalMime = file.type || "video/mp4";

    if (needsCompress) {
      renderVideoProgressForSlot(slot, tr("Memproses video... 5%", "Processing video... 5%"), 5);
      const compressed = await compressVideoTo420p(file, meta, (pct) => {
        renderVideoProgressForSlot(slot, tr(`Memproses video... ${pct}%`, `Processing video... ${pct}%`), pct);
      });
      if (compressed && compressed.blob && compressed.blob.size > 0) {
        if (compressed.blob.size < file.size || shortEdge > VIDEO_TARGET_SHORT_EDGE + 6) {
          finalBlob = compressed.blob;
          finalExt = compressed.ext;
          finalMime = compressed.contentType;
        }
      }
    }

    if (finalBlob.size > VIDEO_MAX_FALLBACK_BYTES) {
      UI.videoProcessing = false;
      if (slot === "modal") setModalVideoSubmitDisabled(false);
      clearVideoProgressForSlot(slot);
      toast(tr("Ukuran video terlalu besar. Coba pilih video yang lebih pendek atau tempel link proyek.", "Video file is too large. Choose a shorter clip or paste a project link."));
      return false;
    }

    renderVideoProgressForSlot(slot, tr("Mengunggah video...", "Uploading video..."), 96);
    let finalUrl = await uploadMediaBlobToStorage(finalBlob, "videos", finalExt, finalMime);
    if (!finalUrl) {
      if (finalBlob.size > 4 * 1024 * 1024) {
        UI.videoProcessing = false;
        if (slot === "modal") setModalVideoSubmitDisabled(false);
        clearVideoProgressForSlot(slot);
        toast(tr("Video terlalu besar untuk unggah langsung. Coba pilih video yang lebih pendek.", "Video is too large for direct upload. Please choose a shorter clip."));
        return false;
      }
      finalUrl = await new Promise((res, rej) => {
        const reader = new FileReader();
        reader.onerror = () => rej(new Error(tr("Gagal membaca file video.", "Failed to read video file.")));
        reader.onload = () => res(String(reader.result || ""));
        reader.readAsDataURL(finalBlob);
      });
    }

    if (list.length < MAX_MEDIA_ITEMS) {
      list.push({ type: "video", url: finalUrl });
      syncLegacyPendingMedia(slot);
      renderPendingMediaStrip(slot);
    }
    UI.videoProcessing = false;
    if (slot === "modal") setModalVideoSubmitDisabled(false);
    clearVideoProgressForSlot(slot);
    toast(slot === "diary" ? tr("Video dilampirkan untuk Showcase!", "Video attached for Showcase!") : tr("Video ditambahkan!", "Video added!"));
    return true;
  } catch (err) {
    UI.videoProcessing = false;
    if (slot === "modal") setModalVideoSubmitDisabled(false);
    clearVideoProgressForSlot(slot);
    if (String(err?.message || "") !== "ABORTED") {
      toast(err?.message || tr("Gagal memproses video.", "Failed to process video."));
    }
    return false;
  }
}

async function handleVideoFileSelect(e, slot = "modal") {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  const list = getPendingMediaList(slot);
  const remaining = MAX_MEDIA_ITEMS - list.length;
  if (remaining <= 0) {
    toast(tr(`Maksimal ${MAX_MEDIA_ITEMS} foto/video per postingan.`, `Maximum ${MAX_MEDIA_ITEMS} photos/videos per post.`));
    e.target.value = "";
    return;
  }
  const slice = files.slice(0, remaining);
  if (files.length > remaining) {
    toast(tr(`Hanya ${remaining} file pertama yang ditambahkan (maks. ${MAX_MEDIA_ITEMS}).`, `Only the first ${remaining} file(s) were added (max ${MAX_MEDIA_ITEMS}).`));
  }
  for (const f of slice) {
    await processSingleVideoForSlot(f, slot);
  }
  e.target.value = "";
}

async function handleModalVideoSelect(e) {
  return handleVideoFileSelect(e, "modal");
}

function clearModalVideo() {
  if (typeof UI.videoCompressAbort === "function") {
    UI.videoCompressAbort();
  }
  UI.videoProcessing = false;
  setModalVideoSubmitDisabled(false);
  UI.pendingModalMedia = UI.pendingModalMedia.filter((m) => m.type !== "video");
  syncLegacyPendingMedia("modal");
  renderPendingMediaStrip("modal");
  clearVideoProgressForSlot("modal");
  ["upVideoFile", "upCameraVideo"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
}

async function handleModalFileAttach(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const maxBytes = 20 * 1024 * 1024;
  if (file.size > maxBytes) {
    toast(tr("Ukuran file lampiran maksimal 20 MB.", "Maximum attachment size is 20 MB."));
    return;
  }
  toast(tr("Mengunggah file lampiran...", "Uploading attachment..."));
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  const storageUrl = await uploadMediaBlobToStorage(file, "files", ext, file.type || "application/octet-stream");
  if (!storageUrl) {
    toast(tr("Gagal mengunggah file. Pastikan koneksi stabil atau tempel link proyek di kolom Link.", "Upload failed. Check your connection or paste a link in the Project Link field."));
    return;
  }
  UI.modalAttachedFileUrl = storageUrl;
  UI.modalAttachedFileName = file.name;
  const box = document.getElementById("modalFilePreview");
  if (box) {
    box.innerHTML = `<div class="attached-file-chip"><span>${icon("paperclip")} ${esc(file.name)}</span><button type="button" class="icon-btn" style="width:26px;height:26px;" onclick="clearModalAttachedFile()" aria-label="${tr("Hapus file", "Remove file")}">${icon("x")}</button></div>`;
  }
  toast(tr("File lampiran siap disimpan!", "Attachment ready to save!"));
}

function clearModalAttachedFile() {
  const urlInp = document.getElementById("upProjectUrl");
  if (urlInp && urlInp.value.trim() === UI.modalAttachedFileUrl) urlInp.value = "";
  UI.modalAttachedFileUrl = "";
  UI.modalAttachedFileName = "";
  const box = document.getElementById("modalFilePreview");
  if (box) box.innerHTML = "";
  const inp = document.getElementById("upAttachFile");
  if (inp) inp.value = "";
}

function renderCreateModal() {
  const body = document.getElementById("createModalBody");
  const diffMeta = getDifficultyMeta(UI.modalDifficulty);
  const pf = UI.modalPrefill || {};
  const showcaseCats = getShowcaseCategoryList();
  const validCatIds = showcaseCats.map((c) => c.id);
  const initialCat =
    pf.category && validCatIds.includes(pf.category)
      ? pf.category
      : showcaseCats[0]?.id || "Akademik & Riset";
  const proCats = showcaseCats.filter((c) => isProfessionalCategory(c.id));
  const nonProCats = showcaseCats.filter((c) => !isProfessionalCategory(c.id));
  const catOpts =
    `<optgroup label="${tr("Profesional (Masuk CV & Showcase Profesional)", "Professional (Included in ATS CV & Pro Showcase)")}">` +
    proCats.map((c) => `<option value="${esc(c.id)}" ${c.id === initialCat ? "selected" : ""}>${esc(tCat(c.id))}</option>`).join("") +
    `</optgroup>` +
    `<optgroup label="${tr("Non-Profesional (Hobi, Gaya Hidup & Personal)", "Non-Professional (Hobbies, Lifestyle & Personal)")}">` +
    nonProCats.map((c) => `<option value="${esc(c.id)}" ${c.id === initialCat ? "selected" : ""}>${esc(tCat(c.id))}</option>`).join("") +
    `</optgroup>` +
    `<option value="__other__">${tr("Kategori lainnya...", "Other category...")}</option>`;

  const myHandleLower = String(STATE.user?.raw_username || "").toLowerCase();
  const suggestedUsers = SB_PROFILES.filter(
    (p) => p.username && String(p.username).toLowerCase() !== myHandleLower
  ).slice(0, 6);

  body.innerHTML = `
      ${
        pf.restoredDraft
          ? `<div class="draft-restored-banner" id="uploadDraftBanner">
               <span>${tr("Draf sebelumnya dipulihkan otomatis.", "Previous draft restored automatically.")}</span>
               <button type="button" class="btn-ghost" style="padding:4px 9px;font-size:11.5px;" onclick="clearUploadModalDraft(true)">${tr("Hapus draf", "Clear draft")}</button>
             </div>`
          : ""
      }
      <form onsubmit="submitModalShowcase(event, 'up')" class="modal-form" autocomplete="off">
        <div class="field">
          <div class="label-row">
            <label for="upTitle">${tr("Judul Karya", "Work Title")}</label>
            <button type="button" class="project-idea-chip" onclick="toggleProjectIdeaPicker()">${tr("Bingung isi apa? Ide Proyek", "Need an idea? Templates")}</button>
          </div>
          <input id="upTitle" type="text" value="${esc(pf.title || "")}" oninput="saveUploadModalDraft()" placeholder="${tr("Contoh: sela. - Mindful money UI/UX Case Study", "e.g. sela. - Mindful money UI/UX Case Study")}" required />
          <div id="projectIdeaPickerWrap" class="project-idea-box" style="display:${UI.showProjectIdeaPicker ? "block" : "none"};">
            <div style="font-size:11.5px;font-weight:700;color:var(--text-primary);">${tr("Pilih template proyek latihan sesuai bidangmu (1 klik):", "Pick a practice project template for your field (1 click):")}</div>
            <div class="project-idea-chips">
              ${MINI_PROJECT_IDEAS.map((idea) => `<button type="button" class="project-idea-chip" onclick="applyMiniProjectIdea('${idea.key}')">${esc(idea.label)}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="field">
          <label>${tr("Tipe Proyek", "Project Type")}</label>
          <div class="work-type-row">
            <button type="button" class="work-type-pill ${UI.modalWorkType !== "dummy" ? "active" : ""}" data-work-type="real" onclick="setModalWorkType('real')">${tr("Proyek Nyata / Kerja", "Real / Work Project")}</button>
            <button type="button" class="work-type-pill ${UI.modalWorkType === "dummy" ? "active" : ""}" data-work-type="dummy" onclick="setModalWorkType('dummy')">${tr("Dummy Project / Case Study", "Dummy Project / Case Study")}</button>
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="upCategory">${tr("Kategori", "Category")}</label>
            <select id="upCategory" onchange="onUploadCategoryChange()">${catOpts}</select>
          </div>
          <div class="field" id="upSubCatField">
            <label for="upSubCategory">${tr("Sub-Kategori", "Sub-Category")} <span class="label-hint">${tr("(bisa lebih dari 1)", "(multiple allowed)")}</span></label>
            <select id="upSubCategory" onchange="toggleCustomSubCategoryInput()"></select>
          </div>
        </div>
        <div class="field" id="upCustomCatWrap" style="display:none;">
          <label for="upCustomCategory">${tr("Ketik Nama Kategori Sendiri", "Enter Custom Category")}</label>
          <input id="upCustomCategory" type="text" maxlength="40" placeholder="${tr("Contoh: Robotika, Arsitektur, Game Dev...", "e.g. Robotics, Architecture, Game Dev...")}" />
        </div>
        <div class="field" id="upCustomSubCatWrap" style="display:none;">
          <label for="upCustomSubCategory">${tr("Ketik Sub-Kategori Sendiri", "Enter Custom Sub-Category")}</label>
          <input id="upCustomSubCategory" type="text" maxlength="40" placeholder="${tr("Contoh: Micro-Interaction, API Gateway, 10K Trail...", "e.g. Micro-Interaction, API Gateway, 10K Trail...")}" onkeydown="onSubCustomKeydown(event, 'up')" />
          <button type="button" class="btn-ghost subpick-add-btn" onclick="commitCustomSub('up')">${tr("Tambah", "Add")}</button>
        </div>
        <div class="field">
          <label>${tr("Tingkat Kesulitan", "Difficulty Level")}</label>
          <div id="modalDiffWrap">${renderDifficultySelector("modal", UI.modalDifficulty)}</div>
          <div id="modalDiffHint">${renderDifficultyHint(UI.modalDifficulty)}</div>
        </div>
        <div class="field">
          <label for="upStory">${tr("Cerita &amp; Proses Karya", "Story &amp; Process")}</label>
          <textarea id="upStory" rows="4" oninput="saveUploadModalDraft()" placeholder="${tr("Jelaskan masalah, solusi, dan apa yang kamu pelajari...", "Share the problem, solution, and what you learned...")}" required>${esc(pf.story || "")}</textarea>
        </div>
        <div class="field">
          <label for="upProjectUrl" id="upProjectUrlLabel">${tr("Link Proyek / Repo / Demo", "Project / Repo / Demo Link")}</label>
          <input id="upProjectUrl" type="text" value="${esc(pf.projectUrl || "")}" oninput="saveUploadModalDraft()" placeholder="https://github.com/username/project" />
        </div>
        <div class="field">
          <label for="upCoAuthors">${tr("Tag Teman / Co-Author", "Tag Teammates / Co-Authors")}</label>
          <input id="upCoAuthors" type="text" placeholder="${tr("Contoh: @teman1, @teman2", "e.g. @teammate1, @teammate2")}" />
          ${
            suggestedUsers.length
              ? `<div class="coauthor-suggestions">
                   ${suggestedUsers
                     .map(
                       (p) =>
                         `<button type="button" class="coauthor-pick-btn" onclick="appendCoAuthorChip('${esc(p.username)}')">+ @${esc(p.username)}</button>`
                     )
                     .join("")}
                 </div>`
              : ""
          }
        </div>
        <div class="upload-media-zone">
          <div class="upload-zone-head">
            <label style="margin:0;">${tr("Cover Karya", "Work Cover")}</label>
            <span class="mono-tag">${tr("UTAMA", "PRIMARY")}</span>
          </div>
          <input id="upCoverCamera" type="file" accept="image/*" capture="environment" style="display:none;" onchange="handleModalCoverSelect(event)" />
          <input id="upCoverGallery" type="file" accept="image/png,image/jpeg,image/webp" style="display:none;" onchange="handleModalCoverSelect(event)" />
          <div id="modalCoverPreview"></div>
        </div>

        <div class="upload-media-zone">
          <div class="upload-zone-head">
            <label style="margin:0;">${tr("Foto Tambahan &amp; Video Singkat", "Additional Photos &amp; Short Video")}</label>
            <span class="mono-tag">${tr("VIDEO MAKS. 15 DTK", "VIDEO MAX 15S")}</span>
          </div>
          <input id="upCameraPhoto" type="file" accept="image/*" capture="environment" style="display:none;" onchange="handleCoverFileSelect(event, 'modal')" />
          <input id="upCoverFile" type="file" accept="image/png,image/jpeg,image/webp" multiple style="display:none;" onchange="handleCoverFileSelect(event, 'modal')" />
          <input id="upCameraVideo" type="file" accept="video/*" capture="environment" style="display:none;" onchange="handleVideoFileSelect(event, 'modal')" />
          <input id="upVideoFile" type="file" accept="video/mp4,video/webm,video/quicktime" style="display:none;" onchange="handleVideoFileSelect(event, 'modal')" />
          <input id="upAttachFile" type="file" accept=".pdf,.zip,.ipynb,.sql,.pptx,.docx,.txt" style="display:none;" onchange="handleModalFileAttach(event)" />
          <div class="upload-media-actions">
            <button type="button" class="upload-media-pill" id="btnPickPhoto" title="${tr("Tambah Banyak Foto (Kamera / Galeri)", "Add Multiple Photos (Camera / Gallery)")}" onclick="openImagePicker('upCameraPhoto', 'upCoverFile')">
              ${icon("image")}
              <span>${tr("Tambah Foto", "Add Photos")}</span>
            </button>
            <button type="button" class="upload-media-pill" id="btnPickVideo" title="${tr("Video Singkat Maks. 15 Detik", "Short Video Max 15 Seconds")}" onclick="openVideoPicker('upCameraVideo', 'upVideoFile')">
              ${icon("video")}
              <span>${tr("Video ≤15 dtk", "Video ≤15s")}</span>
            </button>
            <button type="button" class="upload-media-pill" id="btnUploadOtherFile" title="${tr("Lampiran File Pendukung", "Attach Supporting File")}" onclick="document.getElementById('upAttachFile')?.click()">
              ${icon("paperclip")}
              <span>${tr("File", "File")}</span>
            </button>
          </div>
          <div id="modalVideoProgress"></div>
          <div id="modalMediaGalleryPreview"></div>
          <div id="modalFilePreview">${UI.modalAttachedFileName ? `<div class="attached-file-chip"><span>${icon("paperclip")} ${esc(UI.modalAttachedFileName)}</span><button type="button" class="icon-btn" style="width:26px;height:26px;" onclick="clearModalAttachedFile()" aria-label="${tr("Hapus file", "Remove file")}">${icon("x")}</button></div>` : ""}</div>
          <div class="ai-vision-hint" id="modalAiVisionHint">${icon("sparkles")} <span>${tr("Tips: Unggah cover atau foto karya dulu, lalu klik <strong>Bantu Isi dengan AI</strong> untuk mengisi judul, kategori, tingkat kesulitan, &amp; cerita otomatis.", "Tip: Upload a cover or photo first, then click <strong>Auto-fill with AI</strong> to generate the title, category, difficulty, and story.")}</span></div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-ghost" onclick="closeModal('createModal')">${tr("Batal", "Cancel")}</button>
          <button type="submit" id="modalSubmitBtn" class="btn-lime">${tr("Simpan ke Showcase", "Save to Showcase")} (+${diffMeta.xp} XP)</button>
        </div>
      </form>
    `;
  hydrateIcons();
  renderModalCoverPreview();
  renderPendingMediaStrip("modal");
  resetSubPick("up", initialCat, parseSubCategories(pf.sub_category));
}

function buildSubCategoryOptions(categoryId, selectedSub = "") {
  const subs = Array.isArray(_SAFE_SUB_CATS[categoryId]) ? _SAFE_SUB_CATS[categoryId] : [];
  let html = subs
    .map((s) => `<option value="${esc(s)}" ${s === selectedSub ? "selected" : ""}>${esc(tSub(s))}</option>`)
    .join("");
  if (selectedSub && !subs.includes(selectedSub)) {
    html = `<option value="${esc(selectedSub)}" selected>${esc(tSub(selectedSub))}</option>` + html;
  }
  return html + `<option value="__other_sub__">${tr("Sub-kategori lainnya...", "Other sub-category...")}</option>`;
}

function onUploadCategoryChange() {
  toggleCustomCategoryInput();
  resetSubPick("up", document.getElementById("upCategory")?.value || "", []);
}

function toggleCustomSubCategoryInput() {
  onSubPickSelectChange("up");
}

function appendCoAuthorChip(username) {
  const inp = document.getElementById("upCoAuthors");
  if (!inp || !username) return;
  const existing = parseCoAuthors(inp.value, STATE.user?.raw_username || "");
  const clean = String(username).toLowerCase().replace(/^@/, "");
  if (!existing.includes(clean)) existing.push(clean);
  inp.value = existing.map((u) => `@${u}`).join(", ");
}

function toggleCustomCategoryInput() {
  const sel = document.getElementById("upCategory")?.value;
  const wrap = document.getElementById("upCustomCatWrap");
  const inp = document.getElementById("upCustomCategory");
  if (!wrap || !inp) return;
  const isOther = sel === "__other__";
  wrap.style.display = isOther ? "flex" : "none";
  inp.required = isOther;
  if (isOther) inp.focus();
}

function setCreateStep(step) {
  UI.createStep = step;
  UI.pendingCovers.modal = "";
  UI.modalVideoUrl = "";
  UI.modalDifficulty = "Normal";
  renderCreateModal();
}

async function submitModalShowcase(e, prefix) {
  e.preventDefault();
  if (UI.videoProcessing) {
    toast(tr("Tunggu sebentar, video masih diproses...", "Please wait, video is still processing..."));
    return;
  }
  const title = document.getElementById(`${prefix}Title`).value;
  const story = document.getElementById(`${prefix}Story`).value;
  const projectUrl = document.getElementById(`${prefix}ProjectUrl`)?.value || "";
  const coAuthorsRaw = prefix === "up" ? document.getElementById("upCoAuthors")?.value || "" : "";
  let category = "Cerita Harian";
  let subCategory = "";

  if (prefix === "up") {
    const sel = document.getElementById("upCategory").value;
    if (sel === "__other__") {
      category = (document.getElementById("upCustomCategory").value || "").trim() || "Lainnya";
    } else {
      category = sel;
    }
    subCategory = joinSubCategories(collectSubPick("up"));
  }

  const submitBtn = document.getElementById("modalSubmitBtn");
  setButtonLoading(submitBtn, true, tr("Menyimpan...", "Saving..."));
  startGlobalLoading();
  try {
    const wasFromDiary = Boolean(UI.modalPrefill?.fromDiary);
    const attachedFiles = UI.modalAttachedFileUrl
      ? [
          {
            type: "file",
            url: UI.modalAttachedFileUrl,
            name: UI.modalAttachedFileName || extractFileNameFromUrl(UI.modalAttachedFileUrl),
            ext: (UI.modalAttachedFileName.split(".").pop() || "FILE").toUpperCase().slice(0, 6),
          },
        ]
      : [];
    const combinedMedia = [
      ...(UI.pendingModalCover ? [{ type: "image", url: UI.pendingModalCover }] : []),
      ...UI.pendingModalMedia,
      ...(UI.modalWorkType === "dummy" ? [{ type: "work_type", value: "dummy" }] : []),
    ].slice(0, MAX_MEDIA_ITEMS + 2);
    const xpRes = await saveShowcaseToSupabase({
      title,
      category,
      sub_category: subCategory,
      story,
      cover_url: UI.pendingModalCover || "",
      media_items: combinedMedia,
      attached_files: attachedFiles,
      difficulty: UI.modalDifficulty,
      project_url: projectUrl === UI.modalAttachedFileUrl ? "" : projectUrl,
      co_authors: parseCoAuthors(coAuthorsRaw, STATE.user?.raw_username || ""),
    });
    if (!xpRes) return;
    UI.pendingModalCover = "";
    UI.pendingModalMedia = [];
    syncLegacyPendingMedia("modal");
    UI.modalPrefill = null;
    if (wasFromDiary) {
      UI.pendingDiaryMedia = [];
      UI.diaryLogDraft = null;
      markDailyCheckinToday();
    }
    UI.modalAttachedFileUrl = "";
    UI.modalAttachedFileName = "";
    clearUploadModalDraft(false);
    _skipUploadDraftSave = true;
    closeModal("createModal");
    toast(formatPostActionToast(tr(`Tersimpan! +${xpRes.xpAdded} XP (${UI.modalDifficulty})`, `Saved! +${xpRes.xpAdded} XP (${UI.modalDifficulty})`), xpRes, CURRENT_SESSION?.user?.id));
    switchTab("home", window.location.pathname);
    if (xpRes.leveledUp) showLevelUpModal(xpRes, "Showcase");
  } catch (err) {
    toast(friendlyErrorMessage(err));
  } finally {
    setButtonLoading(submitBtn, false);
    stopGlobalLoading();
  }
}

/* ==================== GLOBAL SEARCH MODAL ==================== */
function setSearchFilter(filter, btn) {
  UI.searchFilter = filter;
  document.querySelectorAll("#searchFilterRow .filter-pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderSearchResults();
}

function renderSearchResults() {
  if (!STATE) return;
  const q = (document.getElementById("globalSearchInput")?.value || "").trim().toLowerCase();
  const rows = [];

  if (UI.searchFilter === "teman_serupa") {
    const myId = CURRENT_SESSION?.user?.id || null;
    const myCats = new Set(
      SB_SHOWCASES.filter((s) => s.user_id === myId && s.category && s.category !== "Cerita Harian").map((s) => s.category)
    );
    const mySubs = new Set(
      SB_SHOWCASES.filter((s) => s.user_id === myId && s.sub_category).flatMap((s) => parseSubCategories(s.sub_category).map((x) => x.toLowerCase()))
    );

    const peers = SB_PROFILES.filter((p) => p.id !== myId)
      .map((p) => {
        const works = SB_SHOWCASES.filter((s) => s.user_id === p.id && s.category && s.category !== "Cerita Harian");
        const pCats = Array.from(new Set(works.map((w) => w.category)));
        const sharedCats = pCats.filter((c) => myCats.has(c));
        const sharedSubsCount = works.filter((w) => parseSubCategories(w.sub_category).some((x) => mySubs.has(x.toLowerCase()))).length;
        const score = sharedCats.length * 3 + sharedSubsCount * 2 + (works.length > 0 ? 1 : 0);
        return { p, pCats, sharedCats, score };
      })
      .filter(({ p, pCats }) => {
        if (!q) return true;
        const hay = `${p.display_name || ""} ${p.username || ""} ${p.pro_title || ""} ${pCats.join(" ")}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => b.score - a.score || (b.p.xp || 0) - (a.p.xp || 0));

    peers.forEach(({ p, pCats, sharedCats }) => {
      const matchText = sharedCats.length
        ? `${tr("Sama-sama di", "Shared:")} ${sharedCats.slice(0, 2).map(tCat).join(", ")}`
        : pCats.length
        ? `${tr("Aktif di", "Active in")} ${pCats.slice(0, 2).map(tCat).join(", ")}`
        : `${p.pro_title || tr("Kreator credo*", "credo* Creator")} · Lv ${p.level || 1}`;
      rows.push(`
        <button class="search-result-row" onclick="closeModal('searchModal');visitUserProfile('${esc(p.id)}')">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            ${renderAvatar(initialsOf(p.display_name || p.username), p.streak_count || 1, "avatar-sm", p.avatar_url || "")}
            <div style="min-width:0;">
              <div style="font-weight:700;font-size:14px;">${esc(p.display_name)} <span class="post-time">@${esc(p.username)}</span></div>
              <div class="muted-sub">${esc(matchText)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            ${sharedCats.length ? `<span class="lime-pill">${tr("Cocok", "Match")}</span>` : `<span class="file-ext-pill">Lv ${p.level || 1}</span>`}
            ${icon("arrowRight")}
          </div>
        </button>
      `);
    });
  }

  if (UI.searchFilter === "all" || UI.searchFilter === "users") {
    SB_PROFILES.filter(
      (p) => !q || (p.display_name || "").toLowerCase().includes(q) || (p.username || "").toLowerCase().includes(q)
    ).forEach((p) => {
      rows.push(`
        <button class="search-result-row" onclick="closeModal('searchModal');visitUserProfile('${esc(p.id)}')">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            ${renderAvatar(initialsOf(p.display_name || p.username), p.streak_count || 1, "avatar-sm", p.avatar_url || "")}
            <div>
              <div style="font-weight:700;font-size:14px;">${esc(p.display_name)} <span class="post-time">@${esc(p.username)}</span></div>
              <div class="muted-sub">${esc(p.pro_title || tr("Kreator credo*", "credo* Creator"))} · Lv ${p.level || 1}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="lime-pill">${p.xp || 0} XP</span>
            ${icon("arrowRight")}
          </div>
        </button>
      `);
    });
  }

  if (UI.searchFilter === "all" && q) {
    SB_SHOWCASES.filter(
      (s) =>
        (s.title || "").toLowerCase().includes(q) ||
        (s.category || "").toLowerCase().includes(q) ||
        tCat(s.category).toLowerCase().includes(q) ||
        (s.sub_category || "").toLowerCase().includes(q) ||
        formatSubs(s.sub_category).toLowerCase().includes(q) ||
        (s.story || "").toLowerCase().includes(q)
    ).forEach((s) => {
      rows.push(`
        <button class="search-result-row" onclick="closeModal('searchModal');openSupabaseShowcaseDetail('${esc(s.id)}')">
          <div>
            <span class="mono-tag">${tr("KARYA", "WORK")} · ${esc(tCat(s.category))}${esc(subsSuffix(s.sub_category))}</span>
            <div style="font-weight:700;font-size:14px;">${esc(s.title)}</div>
            <div class="muted-sub">${tr("Oleh", "By")} ${esc(s.profiles?.display_name || tr("Kreator credo*", "credo* Creator"))}</div>
          </div>
          ${icon("arrowRight")}
        </button>
      `);
    });

    _SAFE_TITLE_CATALOG.filter(
      (t) =>
        (t.name || "").toLowerCase().includes(q) ||
        (t.missions || []).some((m) => (m.label || "").toLowerCase().includes(q) || tMissionLabel(m).toLowerCase().includes(q))
    )
      .slice(0, 5)
      .forEach((t) => {
        rows.push(`
          <button class="search-result-row" onclick="closeModal('searchModal');openTitleDetailModal('${esc(t.id)}')">
            <div>
              <span class="mono-tag">TITLE · ${esc(t.rarity.toUpperCase())}</span>
              <div style="font-weight:700;font-size:14px;">${esc(t.name)}</div>
              <div class="muted-sub">${t.type === "pro" ? tr("Profesional", "Professional") : tr("Non-Profesional", "Personal")} · ${tr("Klik untuk detail misi", "Click for mission details")}</div>
            </div>
            ${icon("arrowRight")}
          </button>
        `);
      });
  }

  document.getElementById("searchResultsBody").innerHTML = rows.length
    ? rows.join("")
    : `<div class="muted-sub" style="padding:16px 0;text-align:center;">${tr(`Tidak ada hasil yang cocok untuk "${esc(q)}".`, `No matching results for "${esc(q)}".`)}</div>`;
  hydrateIcons();
}

/* ==================== 6. HALAMAN TITLE (SEARCH-FIRST, TOP 3 ALMOST, CLICK FOR DETAIL) ==================== */
function renderTitles() {
  const userId = CURRENT_SESSION?.user?.id || null;
  const st = getUserProgressStats(userId);

  let unlockedCount = 0;
  _SAFE_TITLE_CATALOG.forEach((t) => {
    if (evaluateTitle(t, userId, st).unlocked) unlockedCount += 1;
  });

  const top3Almost = getTopAlmostUnlockedTitles(userId, 3);
  const almostHtml = top3Almost.length
    ? top3Almost
        .map(({ title: t, ev }) => {
          const pct = Math.min(100, Math.round(ev.progressRatio * 100));
          const remainLabel =
            ev.remaining === 1 ? tr("Tinggal 1 misi lagi!", "1 mission left!") : tr(`Tinggal ${ev.remaining} misi lagi`, `${ev.remaining} missions left`);
          const firstUnfinished = ev.steps.find((s) => !s.done)?.label || "";
          return `
            <button type="button" class="almost-card" onclick="openTitleDetailModal('${esc(t.id)}')">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                ${renderTitleBadge(t)}
                <span class="file-ext-pill" style="font-size:10.5px;">${t.type === "pro" ? tr("Profesional", "Professional") : tr("Non-Profesional", "Personal")}</span>
              </div>
              <div>
                <div style="font-weight:700;font-size:13px;color:var(--text-primary);margin-bottom:3px;">${esc(remainLabel)}</div>
                ${
                  firstUnfinished
                    ? `<div class="muted-sub" style="margin:0;font-size:12px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${esc(firstUnfinished)}</div>`
                    : ""
                }
              </div>
              <div style="width:100%;">
                <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-bottom:4px;">
                  <span>${ev.completed}/${ev.total} ${tr("misi", "missions")}</span>
                  <span>${pct}%</span>
                </div>
                <div class="title-progress-track">
                  <div class="title-progress-fill" style="width:${pct}%;"></div>
                </div>
              </div>
            </button>
          `;
        })
        .join("")
    : `<div class="muted-sub">${tr("Luar biasa! Semua Title sudah terbuka.", "Amazing! All Titles unlocked.")}</div>`;

  const resultsMarkup = buildTitleSearchResultsHtml(userId, st);

  return `
    <div class="card" style="margin-bottom:14px;">
      <span class="mono-tag">${tr("KATALOG TITLE & EVOLUSI", "TITLE CATALOG & EVOLUTION")}</span>
      <h2 style="margin:4px 0 6px;font-size:1.15rem;">${tr("Misi Pembuka Gelar Profesional &amp; Non-Profesional", "Professional &amp; Personal Title Missions")}</h2>
      <p class="muted-sub" style="margin:0 0 10px;line-height:1.55;">${tr(
        "Setiap gelar dibuka lewat kombinasi syarat nyata: jumlah unggahan, sub-kategori spesifik, tingkat kesulitan (<strong>Normal / Hard / Very Hard</strong>), <strong>Streak aktif</strong>, <strong>Level</strong>, dan Sertifikat/Daily Logs. Di Non-Profesional, aktivitas yang berbeda (seperti <em>Gym</em>, <em>Lari</em>, <em>Memasak</em>, atau <em>Gaming</em>) punya jalur evolusi masing-masing agar gelar selalu akurat. Begitu kamu naik ke tier lebih tinggi (<strong>Silver → Gold → Epic → Legend</strong>), tier Bronze lama di jalur yang sama otomatis <strong>ter-upgrade</strong> supaya daftar <strong>Edit Title</strong> tetap bersih.",
        "Every Title requires real milestones: upload count, specific sub-categories, difficulty (<strong>Normal / Hard / Very Hard</strong>), <strong>active Streak</strong>, <strong>Level</strong>, and Certificates/Daily Logs. Personal activities (such as <em>Gym</em>, <em>Running</em>, <em>Cooking</em>, or <em>Gaming</em>) have their own dedicated evolution paths so your Titles always stay accurate. Unlocking a higher tier (<strong>Silver → Gold → Epic → Legend</strong>) automatically <strong>upgrades</strong> older Bronze tiers in that path so your <strong>Edit Title</strong> list stays clean."
      )}</p>
      <div class="chips-row">
        <span class="lime-pill">${icon("check")}<span>${unlockedCount} ${tr("Terbuka", "Unlocked")}</span></span>
        <span class="file-ext-pill">${tr("Auto-Upgrade Aktif", "Auto-Upgrade Active")}</span>
      </div>
    </div>

    <div class="card" style="margin-bottom:14px;border-color:rgba(167, 75, 49,0.45);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div>
          <span class="mono-tag">${tr("REKOMENDASI TERDEKAT", "CLOSEST TO UNLOCK")}</span>
          <h2 style="margin:3px 0 0;font-size:1.1rem;">${tr("3 Title Hampir Kamu Dapatkan", "3 Titles You're Closest to Unlocking")}</h2>
        </div>
        <span class="muted-sub" style="margin:0;font-size:12px;">${tr("Klik kartu untuk detail misi", "Click card for mission details")}</span>
      </div>
      <div class="almost-grid">${almostHtml}</div>
    </div>

    <div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <div>
          <span class="mono-tag">${tr("CARI TITLE", "SEARCH TITLES")}</span>
          <h2 style="margin:3px 0 0;font-size:1.1rem;">${tr("Cari &amp; Jelajahi Title", "Search &amp; Explore Titles")}</h2>
        </div>
      </div>

      <div class="title-search-box">
        ${icon("search")}
        <input
          type="text"
          id="titleSearchInput"
          autocomplete="off"
          placeholder="${tr("Cari nama Title, kategori, atau sub-kategori (misal: Data, UI/UX, Lari, Legend)...", "Search Title name, category, or sub-category (e.g. Data, UI/UX, Running, Legend)...")}"
          value="${esc(UI.titleSearch)}"
          oninput="onTitleSearchInput(this.value)"
        />
        ${
          UI.titleSearch
            ? `<button type="button" class="icon-btn" style="width:28px;height:28px;" onclick="clearTitleSearch()" aria-label="${tr("Hapus pencarian", "Clear search")}">${icon("x")}</button>`
            : ""
        }
      </div>

      <div class="filter-row" style="margin-bottom:8px;">
        <button type="button" class="filter-pill ${UI.titleTypeFilter === "all" ? "active" : ""}" onclick="setTitleTypeFilter('all')">${tr("Semua", "All")}</button>
        <button type="button" class="filter-pill ${UI.titleTypeFilter === "pro" ? "active" : ""}" onclick="setTitleTypeFilter('pro')">${tr("Profesional", "Professional")}</button>
        <button type="button" class="filter-pill ${UI.titleTypeFilter === "life" ? "active" : ""}" onclick="setTitleTypeFilter('life')">${tr("Non-Profesional", "Personal")}</button>
      </div>

      <div class="filter-row" style="margin-bottom:14px;">
        <button type="button" class="filter-pill ${UI.titleRarityFilter === "all" ? "active" : ""}" onclick="setTitleRarityFilter('all')">${tr("Semua Tier", "All Tiers")}</button>
        <button type="button" class="filter-pill ${UI.titleRarityFilter === "bronze" ? "active" : ""}" onclick="setTitleRarityFilter('bronze')">Bronze</button>
        <button type="button" class="filter-pill ${UI.titleRarityFilter === "silver" ? "active" : ""}" onclick="setTitleRarityFilter('silver')">Silver</button>
        <button type="button" class="filter-pill ${UI.titleRarityFilter === "gold" ? "active" : ""}" onclick="setTitleRarityFilter('gold')">Gold</button>
        <button type="button" class="filter-pill ${UI.titleRarityFilter === "epic" ? "active" : ""}" onclick="setTitleRarityFilter('epic')">Epic</button>
        <button type="button" class="filter-pill ${UI.titleRarityFilter === "legend" ? "active" : ""}" onclick="setTitleRarityFilter('legend')">Legend</button>
        <button type="button" class="filter-pill ${UI.titleRarityFilter === "unlocked" ? "active" : ""}" onclick="setTitleRarityFilter('unlocked')">${tr("Terbuka", "Unlocked")}</button>
      </div>

      <div id="titleResultsContainer">${resultsMarkup}</div>
    </div>
  `;
}

function buildTitleSearchResultsHtml(userId, precomputedStats = null) {
  const st = precomputedStats || getUserProgressStats(userId);
  const q = String(UI.titleSearch || "").trim().toLowerCase();
  const hasQueryOrFilter = Boolean(q || UI.titleTypeFilter !== "all" || UI.titleRarityFilter !== "all");

  const matched = [];
  for (const t of _SAFE_TITLE_CATALOG) {
    if (UI.titleTypeFilter !== "all" && t.type !== UI.titleTypeFilter) continue;
    if (UI.titleRarityFilter !== "all" && UI.titleRarityFilter !== "unlocked" && t.rarity !== UI.titleRarityFilter) continue;

    if (q) {
      const hay = [
        t.name,
        t.rarity,
        t.type === "pro" ? "profesional professional" : "non-profesional personal hobi hobby life",
        ...(t.missions || []).flatMap((m) => [
          m.label || "",
          tMissionLabel(m),
          m.cat ? CATEGORY_LABELS_EN[m.cat] || "" : "",
          m.sub ? SUB_CATEGORY_LABELS_EN[m.sub] || "" : "",
          ...(m.cats || []).map((c) => CATEGORY_LABELS_EN[c] || ""),
          ...(m.subs || []).map((s) => SUB_CATEGORY_LABELS_EN[s] || ""),
          ...(m.reqs || []).flatMap((r) => (r.cats || []).map((c) => CATEGORY_LABELS_EN[c] || "")),
        ]),
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) continue;
    }

    const ev = evaluateTitle(t, userId, st);
    if (UI.titleRarityFilter === "unlocked" && !ev.unlocked) continue;
    matched.push({ title: t, ev });
  }

  // On "Unlocked" filter, collapse superseded lower-tier Bronze/Silver titles so evolved titles shine cleanly
  let finalMatched = matched;
  if (UI.titleRarityFilter === "unlocked" && userId) {
    const keepIds = new Set(getEvolvedUnlockedTitles(userId, null, st).map((x) => x.id));
    finalMatched = matched.filter((m) => keepIds.has(m.title.id));
  }

  // Sort: unlocked first, then highest progressRatio, then rarity order
  const rOrder = { bronze: 1, silver: 2, gold: 3, epic: 4, legend: 5 };
  finalMatched.sort((a, b) => {
    if (a.ev.unlocked !== b.ev.unlocked) return a.ev.unlocked ? -1 : 1;
    if (UI.titleRarityFilter === "unlocked") {
      return (rOrder[b.title.rarity] || 0) - (rOrder[a.title.rarity] || 0);
    }
    if (Math.abs(b.ev.progressRatio - a.ev.progressRatio) > 0.001) return b.ev.progressRatio - a.ev.progressRatio;
    return (rOrder[a.title.rarity] || 9) - (rOrder[b.title.rarity] || 9);
  });

  if (!finalMatched.length) {
    return `<div class="muted-sub" style="padding:18px 0;text-align:center;">${tr(`Tidak ada Title yang cocok dengan filter atau kata kunci "${esc(UI.titleSearch)}".`, `No Titles match your filter or search "${esc(UI.titleSearch)}".`)}</div>`;
  }

  const limit = hasQueryOrFilter ? UI.titleVisibleLimit : Math.min(UI.titleVisibleLimit, 12);
  const slice = finalMatched.slice(0, limit);
  const remaining = finalMatched.length - slice.length;

  const rowsHtml = slice
    .map(({ title: t, ev }) => {
      const isEquipped =
        (t.type === "pro" && STATE.user.pro_title_name === t.name) ||
        (t.type === "life" && STATE.user.life_title_name === t.name);
      const statusPill = isEquipped
        ? `<span class="lime-pill">${icon("check")}<span>${tr("Terpasang", "Equipped")}</span></span>`
        : ev.unlocked
        ? `<span class="lime-pill">${tr("Terbuka", "Unlocked")}</span>`
        : `<span class="file-ext-pill">${icon("lock")}<span>${ev.completed}/${ev.total} ${tr("misi", "missions")}</span></span>`;
      const firstMissionText = tMissionLabel((t.missions || [])[0]) || tr("Klik untuk melihat daftar misi lengkap.", "Click to see the full mission list.");
      return `
        <button type="button" class="title-compact-row" onclick="openTitleDetailModal('${esc(t.id)}')">
          <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
              ${renderTitleBadge(t)}
              <span class="file-ext-pill" style="font-size:10.5px;">${t.type === "pro" ? tr("Profesional", "Professional") : tr("Non-Profesional", "Personal")}</span>
              ${t.limitedTag ? `<span class="limited-banner" style="font-size:10px;padding:2px 7px;">${esc(tLimitedTag(t.limitedTag))}</span>` : ""}
            </div>
            <div class="muted-sub" style="margin:0;font-size:12px;">
              ${esc(firstMissionText)}${
        (t.missions || []).length > 1 ? ` · +${t.missions.length - 1} ${tr("misi lainnya", "more missions")}` : ""
      }
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            ${statusPill}
            ${icon("arrowRight")}
          </div>
        </button>
      `;
    })
    .join("");

  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:12px;color:var(--text-muted);flex-wrap:wrap;gap:6px;">
      <span>${q ? tr(`Hasil untuk "${esc(UI.titleSearch)}"`, `Results for "${esc(UI.titleSearch)}"`) : tr("Daftar Title", "Title List")}</span>
      <span>${tr("Klik baris untuk detail misi", "Click row for mission details")}</span>
    </div>
    <div class="title-compact-list">${rowsHtml}</div>
    ${
      remaining > 0
        ? `<div style="margin-top:12px;text-align:center;">
             <button type="button" class="btn-ghost" onclick="loadMoreTitles()">${tr("Lihat lebih banyak", "Show more")}</button>
           </div>`
        : ""
    }
  `;
}

function onTitleSearchInput(val) {
  UI.titleSearch = String(val || "");
  UI.titleVisibleLimit = 18;
  const container = document.getElementById("titleResultsContainer");
  if (container) {
    container.innerHTML = buildTitleSearchResultsHtml(CURRENT_SESSION?.user?.id || null);
    hydrateIcons();
  }
}

function clearTitleSearch() {
  UI.titleSearch = "";
  UI.titleVisibleLimit = 12;
  renderApp();
  setTimeout(() => document.getElementById("titleSearchInput")?.focus(), 20);
}

function setTitleTypeFilter(type) {
  UI.titleTypeFilter = type;
  UI.titleVisibleLimit = 18;
  renderApp();
}

function setTitleRarityFilter(rarity) {
  UI.titleRarityFilter = rarity;
  UI.titleVisibleLimit = 18;
  renderApp();
}

function loadMoreTitles() {
  UI.titleVisibleLimit += 24;
  const container = document.getElementById("titleResultsContainer");
  if (container) {
    container.innerHTML = buildTitleSearchResultsHtml(CURRENT_SESSION?.user?.id || null);
    hydrateIcons();
  }
}

function openTitleDetailModal(titleId) {
  const t = _SAFE_TITLE_CATALOG.find((x) => x.id === titleId);
  if (!t) return;
  const userId = CURRENT_SESSION?.user?.id || null;
  const ev = evaluateTitle(t, userId);
  const pct = Math.min(100, Math.round(ev.progressRatio * 100));
  const isEquipped =
    (t.type === "pro" && STATE.user.pro_title_name === t.name) ||
    (t.type === "life" && STATE.user.life_title_name === t.name);

  document.getElementById("tdMetaTag").textContent = `${t.type === "pro" ? tr("TITLE PROFESIONAL", "PROFESSIONAL TITLE") : tr("TITLE NON-PROFESIONAL", "PERSONAL TITLE")} · TIER ${t.rarity.toUpperCase()}`;
  document.getElementById("tdTitleName").textContent = t.name;

  const chainList = t.chain ? getTitleChainList(t.chain) : [];
  const chainSt = chainList.length ? getUserProgressStats(userId) : null;
  const chainHtml = chainList.length > 1
    ? `
      <div style="margin-bottom:14px;padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--surface-soft);">
        <span class="mono-tag" style="display:block;margin-bottom:8px;">${tr("JALUR EVOLUSI SPESIALIS", "SPECIALIST EVOLUTION PATH")} · ${esc(t.primarySub ? tSub(t.primarySub) : tCat(t.primaryCat || ""))}</span>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${chainList
            .map((ct, idx) => {
              const cev = evaluateTitle(ct, userId, chainSt);
              const active = ct.id === t.id;
              return `${idx > 0 ? `<span style="color:var(--text-muted);font-size:12px;">→</span>` : ""}<button type="button" onclick="openTitleDetailModal('${esc(ct.id)}')" style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;font-size:11.5px;font-weight:700;cursor:pointer;border:1px solid ${active ? "#A74B31" : "var(--border)"};background:${active ? "rgba(167,75,49,0.16)" : "var(--surface)"};color:${cev.unlocked || active ? "var(--text)" : "var(--text-muted)"};">${cev.unlocked ? icon("check") : ""}${esc(ct.rarity.toUpperCase())}</button>`;
            })
            .join("")}
        </div>
      </div>
    `
    : "";

  document.getElementById("titleDetailBody").innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
      ${renderTitleBadge(t)}
      <span class="file-ext-pill">${t.type === "pro" ? tr("Profesional", "Professional") : tr("Non-Profesional", "Personal")}</span>
      ${t.limitedTag ? `<span class="limited-banner">${icon("star")}<span>${esc(tLimitedTag(t.limitedTag))}</span></span>` : ""}
      ${ev.unlocked ? `<span class="lime-pill">${tr("Terbuka", "Unlocked")}</span>` : `<span class="file-ext-pill">${icon("lock")}<span>${ev.completed}/${ev.total} ${tr("misi", "missions")}</span></span>`}
    </div>

    ${chainHtml}

    <div style="margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-secondary);margin-bottom:5px;">
        <span>${tr("Progres Misi", "Mission Progress")}</span>
        <strong>${pct}%</strong>
      </div>
      <div class="title-progress-track">
        <div class="title-progress-fill" style="width:${pct}%;"></div>
      </div>
    </div>

    <span class="mono-tag">${tr("DAFTAR MISI PEMBUKA GELAR", "TITLE UNLOCK MISSIONS")}</span>
    <ul class="mission-checklist" style="margin:8px 0 16px;">
      ${ev.steps
        .map(
          (s) => `
        <li class="mission-step ${s.done ? "done" : ""}">
          <span class="mission-step-label">${s.done ? icon("check") : `<span class="mission-step-dot" aria-hidden="true"></span>`}<span>${esc(s.label)}</span></span>
          <span class="mission-check">${s.done ? tr("Selesai", "Done") : esc(s.text)}</span>
        </li>
      `
        )
        .join("")}
    </ul>

    <div class="modal-actions">
      <button type="button" class="btn-ghost" onclick="closeModal('titleDetailModal')">${tr("Tutup", "Close")}</button>
      ${
        ev.unlocked
          ? isEquipped
            ? `<span class="lime-pill" style="padding:8px 14px;">${icon("check")}<span>${tr("Sedang Terpasang", "Currently Equipped")}</span></span>`
            : `<button type="button" class="btn-lime" onclick="equipTitleDirect('${esc(t.type)}', '${esc(t.name)}')">${tr("Pasang Gelar Ini", "Equip This Title")}</button>`
          : `<button type="button" class="btn-lime" onclick="closeModal('titleDetailModal');openCreateModal('portfolio')">${tr("Upload Karya untuk Misi Ini →", "Upload Work for This Mission →")}</button>`
      }
    </div>
  `;

  openModal("titleDetailModal");
  hydrateIcons();
}

async function equipTitleDirect(type, titleName) {
  const user = requireAuthOrPrompt(tr("Masuk dulu untuk memasang gelar.", "Sign in first to equip a Title."));
  if (!user) return;
  const field = type === "pro" ? "pro_title" : "life_title";
  try {
    const { error } = await SB.from("profiles")
      .update({ [field]: titleName, updated_at: new Date().toISOString() })
      .eq("id", user.id);
    if (error) throw error;
    await syncSupabaseData();
    closeModal("titleDetailModal");
    toast(tr(`Gelar "${titleName}" berhasil dipasang!`, `Title "${titleName}" equipped!`));
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err));
  }
}

/* ==================== 7. HALAMAN GUIDE INTERAKTIF (TERMASUK 500 TITLE, UPLOAD KARYA, STREAK, DIARY, PRIVASI) ==================== */
function setGuideSection(sec) {
  UI.guideSection = sec;
  pushAppHistory();
  renderApp();
}

function renderGuide() {
  const u = STATE.user;
  const active = UI.guideSection || "titles";

  const topics = [
    { id: "titles", iconName: "award", title: tr("Title", "Titles"), sub: tr("Cari & misi gelar", "Browse & missions") },
    { id: "upload", iconName: "upload", title: tr("Upload Karya", "Upload Work"), sub: tr("Kamera, video & XP", "Camera, video & XP") },
    { id: "streak", iconName: "zap", title: tr("Soal Streak", "About Streak"), sub: tr("Ritme aktif harian", "Daily consistency") },
    { id: "diary", iconName: "sparkles", title: "AI Diary", sub: tr("Check-in & rekap", "Check-in & recap") },
    { id: "privacy", iconName: "lock", title: tr("Privasi & Tur", "Privacy & Tour"), sub: tr("Keamanan & panduan", "Safety & guide") },
  ];

  let sectionHtml = "";
  if (active === "titles") {
    sectionHtml = renderTitles();
  } else if (active === "upload") {
    sectionHtml = `
      <div class="guide-grid">
        <div class="card">
          <span class="mono-tag">${tr("CARA UPLOAD KARYA", "HOW TO UPLOAD WORK")}</span>
          <h2 style="margin:4px 0 10px;font-size:1.15rem;">${tr("Pajang Karya, Foto/Kamera, Video &amp; File di Showcase", "Showcase Works, Photos, Videos &amp; Files")}</h2>
          <p class="muted-sub" style="margin:0 0 12px;line-height:1.6;">
            ${tr("Tekan tombol <strong>+ Upload karya</strong> untuk menyimpan proyek atau pencapaianmu dengan foto/kamera, video, file pendukung, serta tag teman sebagai Co-Author.", "Click <strong>+ Upload work</strong> to save your project or achievement with photos/camera, video, supporting files, and tag teammates as Co-Authors.")}
          </p>
          <button type="button" class="btn-lime" onclick="openCreateModal()">${icon("upload")}<span>${tr("Buka Upload Karya", "Open Upload Work")}</span></button>
        </div>

        <div class="card">
          <span class="mono-tag">${tr("SISTEM XP &amp; LEVEL PROGRESIF", "PROGRESSIVE XP &amp; LEVEL SYSTEM")}</span>
          <h2 style="margin:4px 0 10px;font-size:1.15rem;">${tr("Cepat di Awal, Menantang Hingga Lv 150+", "Fast Early Progress, Rewarding Up to Lv 150+")}</h2>
          <p class="muted-sub" style="margin:0 0 12px;line-height:1.55;">
            ${tr(
              `Level awal (<strong>Lv 1–10</strong>) naik cepat mulai dari <strong>15 XP</strong> per level, lalu meningkat bertahap hingga <strong>150 XP</strong> per level di atas Lv 100. Saat ini kamu di <strong>Level ${u.level}</strong> (${u.xp} XP · ${u.xp_remaining ?? computeLevelStateFromXp(u.xp).xpRemaining} XP lagi ke Lv ${u.level + 1}).`,
              `Early levels (<strong>Lv 1–10</strong>) start fast at <strong>15 XP</strong> per level, scaling smoothly up to <strong>150 XP</strong> per level past Lv 100. You are currently <strong>Level ${u.level}</strong> (${u.xp} XP · ${u.xp_remaining ?? computeLevelStateFromXp(u.xp).xpRemaining} XP to Lv ${u.level + 1}).`
            )}
          </p>
          <div class="chips-row">
            <span class="info-chip">Daily Log AI: +15 XP</span>
            <span class="info-chip">${tr("Streak ≥ 7 Hari: +5 XP Bonus", "Streak ≥ 7 Days: +5 XP Bonus")}</span>
            <span class="info-chip">Easy: +20 XP</span>
            <span class="info-chip">Normal: +40 XP</span>
            <span class="diff-badge diff-hard">Hard: +75 XP</span>
            <span class="diff-badge diff-very-hard">Very Hard: +120 XP</span>
          </div>
          <div class="diff-hint-box" style="margin-top:12px;">
            ${tr("<strong>Hard</strong> butuh cerita ≥ 80 karakter + media/link. <strong>Very Hard</strong> butuh ≥ 120 karakter + media + link.", "<strong>Hard</strong> requires ≥ 80 chars + media/link. <strong>Very Hard</strong> requires ≥ 120 chars + media + link.")}
          </div>
        </div>
      </div>
    `;
  } else if (active === "streak") {
    const freezeUsed = hasUsedStreakFreezeThisWeek(u.id);
    sectionHtml = `
      <div class="guide-grid">
        <div class="card">
          <span class="mono-tag">${tr("SOAL STREAK HARIAN", "DAILY STREAK")}</span>
          <h2 style="margin:4px 0 10px;font-size:1.15rem;display:inline-flex;align-items:center;gap:6px;">${icon("flame")}<span>${tr(`Streak Kamu Saat Ini: ${u.streak} Hari`, `Your Current Streak: ${u.streak} Days`)}</span></h2>
          <p class="muted-sub" style="margin:0 0 12px;line-height:1.6;">
            ${tr("Streak mencatat konsistensi harianmu di credo*. Cukup lakukan salah satu kegiatan berikut setiap hari:", "Streaks track your daily consistency on credo*. Complete any one of these each day:")}
          </p>
          <ul style="margin:0 0 14px;padding-left:18px;font-size:13.5px;color:var(--text-secondary);line-height:1.7;">
            <li>${tr("Laporan kegiatan harian di <strong>AI Diary</strong> dan simpan ke Daily Logs (+5 XP bonus otomatis saat streak ≥ 7 hari).", "Check in via <strong>AI Diary</strong> and save to Daily Logs (+5 XP automatic bonus at ≥ 7-day streak).")}</li>
            <li>${tr("Menulis update singkat atau link di <strong>Beranda</strong>.", "Post a quick update or link on <strong>Home</strong>.")}</li>
            <li>${tr("Mengunggah karya baru lewat tombol <strong>+ Upload karya</strong>.", "Upload a new work via <strong>+ Upload work</strong>.")}</li>
          </ul>
          <div class="diff-hint-box" style="margin-bottom:10px;">
            ${tr(
              `<strong>Streak Freeze (1×/minggu):</strong> Jika kamu terlewat 1 hari penuh, streak otomatis terlindungi sekali setiap minggu. Status minggu ini: <strong>${freezeUsed ? "Sudah terpakai" : "Siap melindungi"}</strong>.`,
              `<strong>Streak Freeze (1×/week):</strong> Miss a full day and your streak is automatically protected once per week. This week: <strong>${freezeUsed ? "Used" : "Ready"}</strong>.`
            )}
          </div>
          <p class="muted-sub" style="margin:0;">${tr("Jika terlewat lebih dari 1 hari (atau Streak Freeze minggu ini sudah dipakai), hitungan streak kembali dimulai dari 1 hari.", "If you miss more than 1 day (or this week's Streak Freeze is already used), your streak resets to 1 day.")}</p>
        </div>
      </div>
    `;
  } else if (active === "diary") {
    sectionHtml = `
      <div class="guide-grid">
        <div class="card">
          <span class="mono-tag">AI DIARY &amp; DAILY LOGS</span>
          <h2 style="margin:4px 0 10px;font-size:1.15rem;">${tr("Laporan Kegiatan Harian Sebelum ke Beranda", "Daily Check-In Before Heading to Home")}</h2>
          <p class="muted-sub" style="margin:0 0 12px;line-height:1.6;">
            ${tr(
              "Setiap kali membuka credo*, kamu disambut <strong>AI Diary</strong> yang menanyakan kegiatan harianmu. Obrolan di sini bersifat pribadi (hanya kamu &amp; AI). Jika AI mendeteksi aktivitas nyata, kamu bisa mengonfirmasi untuk menyimpannya ke <strong>Daily Logs (+15 XP)</strong> dan membuat ringkasan otomatis lewat tombol <strong>Rangkum Mingguku</strong>.",
              "Whenever you open credo*, <strong>AI Diary</strong> greets you to log your day. Conversations stay private (only you &amp; AI). Save real progress to <strong>Daily Logs (+15 XP)</strong> and generate summaries anytime via <strong>Weekly Recap</strong>."
            )}
          </p>
          <button type="button" class="btn-lime" onclick="switchTab('diary')">${icon("sparkles")}<span>${tr("Buka AI Diary", "Open AI Diary")}</span></button>
        </div>
      </div>
    `;
  } else {
    sectionHtml = `
      <div class="guide-grid">
        <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="mono-tag">${tr("PRIVASI &amp; KEAMANAN DATA", "PRIVACY &amp; DATA SAFETY")}</span>
            <div style="font-weight:700;font-size:15px;margin-top:4px;">${tr("Kebijakan Privasi credo*", "credo* Privacy Policy")}</div>
            <div class="muted-sub">${tr("Pelajari bagaimana data akun, karya Showcase, dan catatan AI Diary kamu dijaga.", "Learn how your account, Showcase works, and private AI Diary notes are protected.")}</div>
          </div>
          <button class="btn-ghost" onclick="switchTab('privacy')">${icon("lock")}<span>${tr("Baca Kebijakan Privasi", "Read Privacy Policy")}</span></button>
        </div>
        <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="mono-tag">${tr("TUR SINGKAT APLIKASI", "INTERACTIVE TOUR")}</span>
            <div style="font-weight:700;font-size:15px;margin-top:4px;">${tr("Bingung mulai dari mana?", "Not sure where to start?")}</div>
            <div class="muted-sub">${tr("Jalankan ulang tur interaktif singkat untuk mengenal fitur utama credo*.", "Replay the short interactive tour to explore credo*'s core features.")}</div>
          </div>
          <button class="btn-lime" onclick="switchTab('diary'); setTimeout(() => startCredoTour(true), 160);">${icon("sparkles")}<span>${tr("Ulangi Tur", "Replay Tour")}</span></button>
        </div>
      </div>
    `;
  }

  return `
    <section class="section-hero">
      <h1>${tr("Guide credo", "credo Guide")}<span class="lime">*</span></h1>
      <p>${tr("Pilih topik di bawah untuk menjelajahi misi Title, panduan upload karya, soal streak, hingga AI Diary.", "Choose a topic below to explore Title missions, work uploads, daily streaks, and AI Diary.")}</p>
    </section>

    <div class="guide-topic-grid" role="tablist" aria-label="${tr("Pilihan Topik Guide", "Guide Topics")}">
      ${topics
        .map(
          (tp) => `
        <button type="button" class="guide-topic-card ${active === tp.id ? "active" : ""}" data-guide-topic="${tp.id}" onclick="setGuideSection('${tp.id}')">
          <span style="color:${active === tp.id ? "#A74B31" : "var(--text-secondary)"};">${icon(tp.iconName)}</span>
          <span class="guide-topic-title">${esc(tp.title)}</span>
          <span class="guide-topic-sub">${esc(tp.sub)}</span>
        </button>
      `
        )
        .join("")}
    </div>

    ${sectionHtml}
  `;
}

/* ==================== 8. HALAMAN KEBIJAKAN PRIVASI ==================== */
function renderPrivacy() {
  return `
    <section class="section-hero" style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div>
        <span class="mono-tag">${tr("KEBIJAKAN PRIVASI · DESEMBER 2026", "PRIVACY POLICY · DECEMBER 2026")}</span>
        <h1>${tr("Kebijakan Privasi credo", "credo Privacy Policy")}<span class="lime">*</span></h1>
        <p>${tr("Transparansi penuh tentang cara kami menjaga data akun, karya portofolio, dan catatan harianmu.", "Full transparency on how we protect your account, portfolio works, and daily logs.")}</p>
      </div>
      <a class="btn-ghost" href="./privacy.html" target="_blank" rel="noopener" style="text-decoration:none;">${icon("externalLink")}<span>${tr("Versi Halaman Publik", "Public Page Version")}</span></a>
    </section>

    <div class="guide-grid">
      <div class="card">
        <h2 style="margin:0 0 8px;font-size:1.05rem;">${tr("1. Data yang Kamu Berikan", "1. Data You Provide")}</h2>
        <p class="muted-sub" style="margin:0;line-height:1.6;">
          ${tr(
            "Kami hanya menyimpan data yang kamu masukkan sendiri: email login (privat, tidak ditampilkan ke publik), nama tampilan, username, bio, foto profil, email kontak publik opsional, tautan proyek/website, karya Showcase, sertifikat, komentar, dan interaksi sosial.",
            "We only store data you choose to provide: login email (kept private, never shown publicly), display name, username, bio, profile photo, optional public contact email, project/website links, Showcase works, certificates, comments, and social interactions."
          )}
        </p>
      </div>
      <div class="card">
        <h2 style="margin:0 0 8px;font-size:1.05rem;">${tr("2. Privasi AI Diary", "2. AI Diary Privacy")}</h2>
        <p class="muted-sub" style="margin:0;line-height:1.6;">
          ${tr(
            'Obrolan di menu <strong>Diary</strong> bersifat pribadi dan tidak pernah dipublikasikan otomatis ke Beranda. Sebuah kegiatan hanya masuk ke <strong>Daily Logs</strong> setelah kamu menekan konfirmasi <em>"Ya, Tambahkan"</em>.',
            'Conversations in <strong>Diary</strong> are private and never posted automatically to Home. Entries are only saved to <strong>Daily Logs</strong> after you click <em>"Yes, Save"</em>.'
          )}
        </p>
      </div>
      <div class="card">
        <h2 style="margin:0 0 8px;font-size:1.05rem;">${tr("3. Layanan Pihak Ketiga", "3. Third-Party Services")}</h2>
        <p class="muted-sub" style="margin:0;line-height:1.6;">
          ${tr(
            "<strong>Supabase</strong> digunakan untuk autentikasi (password terenkripsi) dan database dengan proteksi <em>Row Level Security (RLS)</em>. <strong>Google Gemini API</strong> digunakan khusus untuk memproses teks yang kamu kirim di AI Diary dan fitur <em>Rangkum Mingguku</em>.",
            "<strong>Supabase</strong> handles authentication (encrypted passwords) and database storage protected by <em>Row Level Security (RLS)</em>. <strong>Google Gemini API</strong> processes messages you send in AI Diary and <em>Weekly Recap</em>."
          )}
        </p>
      </div>
      <div class="card">
        <h2 style="margin:0 0 8px;font-size:1.05rem;">${tr("4. Analitik Anonim, Kontak &amp; Hapus Akun", "4. Anonymous Analytics, Contact &amp; Account Deletion")}</h2>
        <p class="muted-sub" style="margin:0;line-height:1.6;">
          ${tr(
            `Email loginmu disimpan privat dan tidak ditampilkan ke publik; kamu dapat memilih mengisi email kontak publik secara opsional di Edit Profil. Kami mencatat statistik kunjungan secara agregat tanpa pelacak iklan lintas situs. Kamu bebas menghapus karya, sertifikat, Daily Log, atau menghapus akunmu secara permanen lewat <strong>Profil → Pengaturan → Hapus Akun</strong>. Pertanyaan atau masukan dapat dikirim ke <a href="mailto:${CREDO_CONTACT_EMAIL}" style="color:var(--accent-text,#DF7B5E);">${CREDO_CONTACT_EMAIL}</a>. Lihat juga <a href="./terms.html" target="_blank" rel="noopener" style="color:var(--accent-text,#DF7B5E);">Syarat &amp; Ketentuan</a>.`,
            `Your login email stays private and is never shown publicly; you may optionally add a public contact email in Edit Profile. We collect aggregate, anonymous page views without cross-site ad trackers. You can delete your works, certificates, Daily Logs, or permanently delete your account via <strong>Profile → Settings → Delete Account</strong>. Contact us at <a href="mailto:${CREDO_CONTACT_EMAIL}" style="color:var(--accent-text,#DF7B5E);">${CREDO_CONTACT_EMAIL}</a>. See also our <a href="./terms.html" target="_blank" rel="noopener" style="color:var(--accent-text,#DF7B5E);">Terms of Service</a>.`
          )}
        </p>
      </div>
    </div>
  `;
}

/* ==================== STREAK RING MODAL ==================== */
function renderStreakModal() {
  const u = STATE.user;
  const meta = getStreakMeta(u.streak);
  const lv = computeLevelStateFromXp(u.xp);
  const freezeUsed = hasUsedStreakFreezeThisWeek(u.id);
  const bonusActive = u.streak >= 7;
  document.getElementById("streakModalBody").innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
      ${renderAvatar(u.avatar, u.streak, "avatar-lg", u.avatar_url)}
      <div>
        <div style="font-weight:800;font-size:18px;display:inline-flex;align-items:center;gap:6px;" class="${u.streak_lit ? "streak-lit" : "streak-off"}">${icon("flame")}<span>${u.streak} ${tr("Hari Streak", "Day Streak")}</span><span class="file-ext-pill" style="font-size:10.5px;">${u.streak_lit ? tr("Menyala", "Lit") : tr("Padam", "Off")}</span></div>
        <div class="muted-sub">${tr("Tier saat ini:", "Current tier:")} <strong style="color:${meta.color};">${esc(meta.name)}</strong></div>
        <div class="muted-sub">Level ${lv.level} · ${lv.xpInLevel}/${lv.xpForNextLevel} XP (${lv.xpRemaining} ${tr("lagi ke", "to")} Lv ${lv.level + 1})</div>
      </div>
    </div>
    <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;margin-bottom:12px;">
      <div style="height:100%;width:${lv.pct}%;background:#A74B31;border-radius:999px;"></div>
    </div>
    <div class="streak-perks-row" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px;">
      <div style="padding:9px 11px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-elevated);">
        <div class="mono-tag" style="font-size:10px;">STREAK FREEZE</div>
        <div style="font-size:12.5px;font-weight:600;margin-top:3px;color:${freezeUsed ? "var(--text-muted)" : "var(--text-primary)"};">
          ${freezeUsed ? tr("Terpakai minggu ini", "Used this week") : tr("1× Siap minggu ini", "1× Ready this week")}
        </div>
      </div>
      <div style="padding:9px 11px;border-radius:10px;border:1px solid var(--border-subtle);background:var(--bg-elevated);">
        <div class="mono-tag" style="font-size:10px;">${tr("BONUS AI DIARY", "AI DIARY BONUS")}</div>
        <div style="font-size:12.5px;font-weight:600;margin-top:3px;color:${bonusActive ? "var(--accent-text)" : "var(--text-secondary)"};">
          ${bonusActive ? tr("+5 XP Aktif", "+5 XP Active") : tr(`Aktif di 7 hari (${u.streak}/7)`, `Unlocks at 7 days (${u.streak}/7)`)}
        </div>
      </div>
    </div>
    ${renderStreakNotifBanner()}
    <span class="mono-tag">${tr("7 TINGKAT RING STREAK", "7 STREAK RING TIERS")}</span>
    <div style="display:flex;flex-direction:column;gap:7px;margin-top:8px;">
      ${[...STREAK_TIERS]
        .reverse()
        .map(
          (t) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 11px;border-radius:12px;background:var(--bg-elevated);border:1px solid ${u.streak >= t.min ? t.color : "var(--border-subtle)"};">
          <div style="display:flex;align-items:center;gap:9px;">
            <span style="width:12px;height:12px;border-radius:50%;background:${t.color};display:inline-block;"></span>
            <strong style="font-size:13px;">${esc(isEn() ? t.label.replace("hari", "days") : t.label)}</strong>
          </div>
          <span class="muted-sub" style="margin:0;">${esc(t.name)}</span>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

/* ==================== SUPABASE AUTH MODAL (DENGAN ICON MATA PASSWORD) ==================== */
function openAuthModal() {
  UI.showAuthPassword = false;
  renderAuthModal();
  openModal("authModal");
}

function setAuthMode(mode) {
  UI.authMode = mode;
  UI.showAuthPassword = false;
  renderAuthModal();
}

function toggleAuthPassword() {
  UI.showAuthPassword = !UI.showAuthPassword;
  const inp = document.getElementById("authPass") || document.getElementById("authNewPass");
  const btn = document.getElementById("authPassEye");
  if (inp) inp.type = UI.showAuthPassword ? "text" : "password";
  if (btn) btn.innerHTML = icon(UI.showAuthPassword ? "eyeOff" : "eye");
}

function openForgotPasswordMode() {
  const typedEmail = (document.getElementById("authEmail")?.value || "").trim();
  if (typedEmail) UI.lastAuthEmail = typedEmail;
  UI.authMode = "forgot";
  UI.showAuthPassword = false;
  renderAuthModal();
  setTimeout(() => document.getElementById("authResetEmail")?.focus(), 40);
}

function cancelPasswordRecovery() {
  UI.passwordRecoveryActive = false;
  UI.authMode = "login";
  if (window.location.hash && window.location.hash.includes("type=recovery")) {
    try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (_) {}
  }
  enforceAuthGate();
  if (!isAuthLocked()) closeModal("authModal");
}

function renderAuthModal() {
  const lang = getLang();
  const body = document.getElementById("authModalBody");
  if (!body) return;

  const langSwitchHtml = `
    <div class="auth-lang-switch" role="group" aria-label="${tr("Bahasa", "Language")}">
      <button type="button" class="auth-lang-btn ${lang === "id" ? "active" : ""}" onclick="setLang('id')">ID</button>
      <button type="button" class="auth-lang-btn ${lang === "en" ? "active" : ""}" onclick="setLang('en')">EN</button>
    </div>
  `;

  if (UI.authMode === "forgot") {
    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;">
        <button type="button" class="btn-ghost" style="padding:6px 10px;font-size:12.5px;" onclick="setAuthMode('login')">
          ${icon("arrowLeft")}<span>${tr("Kembali ke Masuk", "Back to Sign In")}</span>
        </button>
        ${langSwitchHtml}
      </div>
      <div style="margin-bottom:12px;">
        <div style="font-weight:700;font-size:15px;">${tr("Reset Kata Sandi", "Reset Password")}</div>
        <p class="muted-sub" style="margin:4px 0 0;font-size:12.5px;line-height:1.5;">
          ${tr("Masukkan email akunmu. Kami akan mengirimkan tautan untuk membuat kata sandi baru.", "Enter your account email and we'll send you a link to set a new password.")}
        </p>
      </div>
      <form onsubmit="submitForgotPassword(event)" class="modal-form">
        <div class="field">
          <label for="authResetEmail">Email</label>
          <input id="authResetEmail" type="email" value="${esc(UI.lastAuthEmail || "")}" placeholder="Email" required />
        </div>
        <div id="authNoticeMsg" class="muted-sub" style="min-height:16px;"></div>
        <button type="submit" id="authResetSubmitBtn" class="btn-lime" style="width:100%;">
          ${tr("Kirim Link Reset Kata Sandi", "Send Password Reset Link")}
        </button>
      </form>
    `;
    hydrateIcons();
    return;
  }

  if (UI.authMode === "recovery") {
    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;">
        <span class="mono-tag">${tr("PEMULIHAN AKUN", "ACCOUNT RECOVERY")}</span>
        ${langSwitchHtml}
      </div>
      <div style="margin-bottom:12px;">
        <div style="font-weight:700;font-size:15px;">${tr("Buat Kata Sandi Baru", "Set a New Password")}</div>
        <p class="muted-sub" style="margin:4px 0 0;font-size:12.5px;line-height:1.5;">
          ${tr("Masukkan kata sandi baru untuk akun credo*-mu (minimal 6 karakter).", "Enter a new password for your credo* account (at least 6 characters).")}
        </p>
      </div>
      <form onsubmit="submitNewPassword(event)" class="modal-form">
        <div class="field">
          <label for="authNewPass">${tr("Kata Sandi Baru", "New Password")}</label>
          <div class="pw-input-wrap">
            <input id="authNewPass" type="${UI.showAuthPassword ? "text" : "password"}" placeholder="${tr("Kata Sandi Baru (min. 6 karakter)", "New Password (min. 6 characters)")}" minlength="6" required />
            <button type="button" class="pw-eye-btn" id="authPassEye" onclick="toggleAuthPassword()" aria-label="${tr("Tampilkan atau sembunyikan kata sandi", "Toggle password visibility")}">
              ${icon(UI.showAuthPassword ? "eyeOff" : "eye")}
            </button>
          </div>
        </div>
        <div class="field">
          <label for="authConfirmPass">${tr("Konfirmasi Kata Sandi Baru", "Confirm New Password")}</label>
          <input id="authConfirmPass" type="${UI.showAuthPassword ? "text" : "password"}" placeholder="${tr("Ulangi Kata Sandi Baru", "Repeat New Password")}" minlength="6" required />
        </div>
        <div id="authNoticeMsg" class="muted-sub" style="min-height:16px;"></div>
        <button type="submit" id="authSavePassBtn" class="btn-lime" style="width:100%;">
          ${tr("Simpan Kata Sandi Baru", "Save New Password")}
        </button>
        <button type="button" class="btn-ghost" style="width:100%;justify-content:center;" onclick="cancelPasswordRecovery()">
          ${tr("Batal", "Cancel")}
        </button>
      </form>
    `;
    hydrateIcons();
    return;
  }

  const googleBrandSvg = `<svg class="oauth-btn-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v2.98h3.88c2.27-2.09 3.54-5.17 3.54-8.8z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.93l-3.88-2.98c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.07C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.28 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.64H1.29A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.29 5.36l3.99-3.07z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.64l3.99 3.07c.95-2.85 3.6-4.96 6.72-4.96z"/></svg>`;
  const githubBrandSvg = `<svg class="oauth-btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.08 11.08 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.42.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`;

  body.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
      <div class="filter-row" style="margin-bottom:0;">
        <button class="filter-pill ${UI.authMode === "login" ? "active" : ""}" onclick="setAuthMode('login')">${tr("Masuk", "Sign In")}</button>
        <button class="filter-pill ${UI.authMode === "signup" ? "active" : ""}" onclick="setAuthMode('signup')">${tr("Daftar Baru", "Sign Up")}</button>
      </div>
      ${langSwitchHtml}
    </div>

    <form onsubmit="submitEmailAuth(event)" class="modal-form">
      ${
        UI.authMode === "signup"
          ? `
        <div class="field">
          <label for="authName">${tr("Nama Tampilan", "Display Name")}</label>
          <input id="authName" type="text" placeholder="${tr("Nama Tampilan", "Display Name")}" required />
        </div>
        <div class="field">
          <label for="authHandle">Username</label>
          <input id="authHandle" type="text" placeholder="Username" required />
        </div>
      `
          : ""
      }
      <div class="field">
        <label for="authEmail">Email</label>
        <input id="authEmail" type="email" value="${esc(UI.lastAuthEmail || "")}" placeholder="Email" required />
      </div>
      <div class="field">
        <div class="label-row">
          <label for="authPass">${tr("Kata Sandi", "Password")}</label>
          ${
            UI.authMode === "login"
              ? `<button type="button" id="forgotPasswordBtn" class="auth-forgot-link" onclick="openForgotPasswordMode()">${tr("Lupa kata sandi?", "Forgot password?")}</button>`
              : ""
          }
        </div>
        <div class="pw-input-wrap">
          <input id="authPass" type="${UI.showAuthPassword ? "text" : "password"}" placeholder="${tr("Kata Sandi (min. 6 karakter)", "Password (min. 6 characters)")}" minlength="6" required />
          <button type="button" class="pw-eye-btn" id="authPassEye" onclick="toggleAuthPassword()" aria-label="${tr("Tampilkan atau sembunyikan kata sandi", "Toggle password visibility")}">
            ${icon(UI.showAuthPassword ? "eyeOff" : "eye")}
          </button>
        </div>
      </div>
      <div id="authNoticeMsg" class="muted-sub" style="min-height:16px;"></div>
      <button type="submit" id="authSubmitBtn" class="btn-lime" style="width:100%;">
        ${UI.authMode === "signup" ? tr("Daftar & Buat Profil", "Sign Up & Create Profile") : tr("Masuk dengan Email", "Sign In with Email")}
      </button>
    </form>

    <div class="auth-divider"><span>${tr("atau login dengan", "or log in with")}</span></div>

    <div class="oauth-logo-row" role="group" aria-label="${tr("Login dengan akun sosial", "Sign in with social account")}">
      <div class="oauth-google-icon-slot" id="googleGisSlot">
        <div id="googleGisButtonHost" class="oauth-gis-icon-host" aria-label="Google"></div>
        <button type="button" id="oauthGoogleBtn" class="oauth-logo-btn" onclick="signInWithOAuthProvider('google')" aria-label="Google" title="Google">
          ${googleBrandSvg}
        </button>
      </div>
      <button type="button" id="oauthGithubBtn" class="oauth-logo-btn" onclick="signInWithOAuthProvider('github')" aria-label="GitHub" title="GitHub">
        ${githubBrandSvg}
      </button>
    </div>
    <div class="auth-gate-footer">
      ${tr("Dengan melanjutkan, kamu menyetujui", "By continuing, you agree to the")} <a href="./terms.html" target="_blank" rel="noopener">${tr("Syarat &amp; Ketentuan", "Terms of Service")}</a> ${tr("dan", "and")} <a href="./privacy.html" target="_blank" rel="noopener">${tr("Kebijakan Privasi credo*", "credo* Privacy Policy")}</a>.
      <div style="margin-top:6px;">
        <a href="./about.html" target="_blank" rel="noopener">${tr("Tentang credo*", "About credo*")}</a> · <a href="mailto:admin@credo.web.id">${tr("Kontak", "Contact")}</a>
      </div>
    </div>
  `;
  hydrateIcons();
  requestAnimationFrame(() => mountGoogleGisButton());
}

function translateAuthError(err) {
  const raw = String(err?.message || err || "").toLowerCase();
  if (raw.includes("rate limit")) {
    return tr(
      "Batas pengiriman email sementara penuh. Tunggu beberapa menit lalu coba lagi.",
      "Email rate limit reached. Please wait a few minutes and try again."
    );
  }
  if (raw.includes("invalid login credentials")) {
    return tr(
      "Email atau kata sandi salah. Periksa kembali lalu coba lagi.",
      "Incorrect email or password. Please check and try again."
    );
  }
  if (raw.includes("already registered") || raw.includes("already exists")) {
    return tr(
      "Email ini sudah terdaftar. Silakan pindah ke tab Masuk.",
      "This email is already registered. Please switch to Sign In."
    );
  }
  if (raw.includes("email not confirmed")) {
    return tr(
      "Email belum dikonfirmasi. Cek inbox atau folder spam email kamu dulu ya.",
      "Email not confirmed yet. Please check your inbox or spam folder."
    );
  }
  if (raw.includes("password should be at least")) {
    return tr("Kata sandi minimal 6 karakter.", "Password must be at least 6 characters.");
  }
  if (raw.includes("same password") || raw.includes("different from the old password")) {
    return tr("Kata sandi baru harus berbeda dari kata sandi sebelumnya.", "New password must be different from your previous password.");
  }
  if (raw.includes("provider is not enabled") || raw.includes("unsupported provider")) {
    return tr(
      "Metode login ini belum diaktifkan di server. Silakan gunakan email atau coba lagi sebentar.",
      "This sign-in provider is not enabled on the server yet. Please use email or try again shortly."
    );
  }
  return err?.message || tr("Gagal autentikasi. Coba lagi sebentar.", "Authentication failed. Please try again.");
}

async function generateGoogleNoncePair() {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  const rawNonce = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(rawNonce));
  const hashedNonce = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  return { rawNonce, hashedNonce };
}

async function handleGoogleCredentialResponse(response) {
  if (!SB || !response?.credential) {
    toast(tr("Gagal menerima token dari Google. Coba lagi.", "Failed to receive Google sign-in token. Please try again."));
    return;
  }
  const notice = document.getElementById("authNoticeMsg");
  if (notice) notice.textContent = tr("Memverifikasi akun Google...", "Verifying Google account...");
  startGlobalLoading();
  try {
    const rawNonce = GOOGLE_GIS_RAW_NONCE;
    const { data, error } = await SB.auth.signInWithIdToken({
      provider: "google",
      token: response.credential,
      nonce: rawNonce || undefined,
    });
    if (error) throw error;
    if (data?.user) {
      await ensureProfileRow(data.user);
    }
    await syncSupabaseData();
    closeModal("authModal");
    toast(tr("Berhasil masuk dengan Google!", "Signed in with Google!"));
    renderApp();
  } catch (err) {
    const msg = translateAuthError(err);
    if (notice) notice.textContent = msg;
    toast(msg);
  } finally {
    stopGlobalLoading();
    GOOGLE_GIS_RAW_NONCE = "";
  }
}

function mountGoogleGisButton(attempt = 0) {
  const host = document.getElementById("googleGisButtonHost");
  const fallbackBtn = document.getElementById("oauthGoogleBtn");
  if (!host || !CREDO_GOOGLE_CLIENT_ID || !window.crypto?.subtle) return;

  if (!window.google?.accounts?.id) {
    if (attempt < 12) {
      setTimeout(() => mountGoogleGisButton(attempt + 1), 250);
    }
    return;
  }

  generateGoogleNoncePair()
    .then(({ rawNonce, hashedNonce }) => {
      const liveHost = document.getElementById("googleGisButtonHost");
      if (!liveHost) return;
      GOOGLE_GIS_RAW_NONCE = rawNonce;
      const isDark = (document.documentElement.getAttribute("data-theme") || "dark") === "dark";
      const measured = liveHost.parentElement?.clientWidth || 0;
      const fallbackWidth = window.innerWidth < 460 ? Math.max(240, window.innerWidth - 76) : 368;
      const slotWidth = Math.min(400, Math.max(240, Math.floor(measured || fallbackWidth)));

      window.google.accounts.id.initialize({
        client_id: CREDO_GOOGLE_CLIENT_ID,
        callback: handleGoogleCredentialResponse,
        nonce: hashedNonce,
        use_fedcm_for_prompt: true,
        ux_mode: "popup",
      });

      liveHost.innerHTML = "";
      window.google.accounts.id.renderButton(liveHost, {
        type: "icon",
        theme: isDark ? "filled_black" : "outline",
        size: "large",
        shape: "square",
        locale: isEn() ? "en" : "id",
      });

      if (fallbackBtn) {
        fallbackBtn.style.display = "none";
      }
      liveHost.classList.add("ready");
    })
    .catch(() => {
      // Keep fallback OAuth redirect button visible cleanly
    });
}

async function signInWithOAuthProvider(provider) {
  if (!SB) {
    toast(tr("Konfigurasi Supabase belum dimuat.", "Supabase configuration is not loaded."));
    return;
  }
  const cleanProvider =
    provider === "github"
      ? "github"
      : provider === "linkedin_oidc" || provider === "linkedin"
        ? "linkedin_oidc"
        : "google";
  const label = cleanProvider === "github" ? "GitHub" : cleanProvider === "linkedin_oidc" ? "LinkedIn" : "Google";
  const btnId =
    cleanProvider === "github"
      ? "oauthGithubBtn"
      : cleanProvider === "linkedin_oidc"
        ? "oauthLinkedinBtn"
        : "oauthGoogleBtn";
  const btn = document.getElementById(btnId);
  const notice = document.getElementById("authNoticeMsg");
  if (btn) btn.disabled = true;
  startGlobalLoading();
  if (notice) notice.textContent = tr(`Menghubungkan ke ${label}...`, `Connecting to ${label}...`);
  try {
    const redirectTo = `${window.location.origin}${window.location.pathname || "/"}`;
    const options = { redirectTo };
    if (cleanProvider === "google") {
      options.queryParams = { prompt: "select_account" };
    }
    const { error } = await SB.auth.signInWithOAuth({
      provider: cleanProvider,
      options,
    });
    if (error) throw error;
  } catch (err) {
    if (btn) btn.disabled = false;
    stopGlobalLoading();
    const msg = translateAuthError(err);
    if (notice) notice.textContent = msg;
    toast(msg);
  }
}

async function submitForgotPassword(e) {
  e.preventDefault();
  if (!SB) {
    toast(tr("Konfigurasi Supabase belum dimuat.", "Supabase configuration is not loaded."));
    return;
  }
  const email = (document.getElementById("authResetEmail")?.value || "").trim();
  const notice = document.getElementById("authNoticeMsg");
  const btn = document.getElementById("authResetSubmitBtn");
  if (!email) return;
  UI.lastAuthEmail = email;
  setButtonLoading(btn, true, tr("Mengirim...", "Sending..."));
  startGlobalLoading();
  if (notice) notice.textContent = tr("Mengirim tautan reset...", "Sending reset link...");
  try {
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const { error } = await SB.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw error;
    const okMsg = tr(
      "Tautan reset kata sandi telah dikirim ke emailmu. Cek inbox atau folder spam.",
      "Password reset link sent to your email. Please check your inbox or spam folder."
    );
    if (notice) notice.textContent = okMsg;
    toast(tr("Link reset password terkirim! Cek emailmu.", "Password reset link sent! Check your email."));
  } catch (err) {
    const msg = translateAuthError(err);
    if (notice) notice.textContent = msg;
    toast(msg);
  } finally {
    setButtonLoading(btn, false);
    stopGlobalLoading();
  }
}

async function submitNewPassword(e) {
  e.preventDefault();
  if (!SB) {
    toast(tr("Konfigurasi Supabase belum dimuat.", "Supabase configuration is not loaded."));
    return;
  }
  const newPass = document.getElementById("authNewPass")?.value || "";
  const confirmPass = document.getElementById("authConfirmPass")?.value || "";
  const notice = document.getElementById("authNoticeMsg");
  const btn = document.getElementById("authSavePassBtn");
  if (newPass.length < 6) {
    if (notice) notice.textContent = tr("Kata sandi minimal 6 karakter.", "Password must be at least 6 characters.");
    return;
  }
  if (newPass !== confirmPass) {
    if (notice) notice.textContent = tr("Konfirmasi kata sandi tidak cocok.", "Passwords do not match.");
    return;
  }
  setButtonLoading(btn, true, tr("Menyimpan...", "Saving..."));
  startGlobalLoading();
  if (notice) notice.textContent = tr("Menyimpan kata sandi baru...", "Saving new password...");
  try {
    const { error } = await SB.auth.updateUser({ password: newPass });
    if (error) throw error;
    UI.passwordRecoveryActive = false;
    UI.authMode = "login";
    if (window.location.hash && window.location.hash.includes("type=recovery")) {
      try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (_) {}
    }
    await syncSupabaseData();
    enforceAuthGate();
    toast(tr("Kata sandi berhasil diperbarui!", "Password updated successfully!"));
    renderApp();
  } catch (err) {
    const msg = translateAuthError(err);
    if (notice) notice.textContent = msg;
    toast(msg);
  } finally {
    setButtonLoading(btn, false);
    stopGlobalLoading();
  }
}

async function submitEmailAuth(e) {
  e.preventDefault();
  if (!SB) {
    toast(tr("Konfigurasi Supabase belum dimuat.", "Supabase configuration is not loaded."));
    return;
  }

  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPass").value;
  const notice = document.getElementById("authNoticeMsg");
  const btn = document.getElementById("authSubmitBtn");
  UI.lastAuthEmail = email;
  setButtonLoading(btn, true, tr("Memproses...", "Processing..."));
  startGlobalLoading();
  notice.textContent = tr("Memproses...", "Processing...");

  try {
    if (UI.authMode === "signup") {
      const displayName = document.getElementById("authName").value.trim();
      const username = document.getElementById("authHandle").value.trim().toLowerCase().replace(/^@/, "");
      const { data, error } = await SB.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName, username } },
      });
      if (error) throw error;

      if (data.session && data.user) {
        await ensureProfileRow(data.user, { display_name: displayName, username });
        await syncSupabaseData();
        UI.tab = resolveInitialLandingTab();
        enforceAuthGate();
        toast(tr("Pendaftaran berhasil! Selamat datang di credo*.", "Sign up successful! Welcome to credo*."));
        renderApp();
        setTimeout(() => startCredoTour(false), 400);
      } else {
        notice.textContent = tr(
          "Akun terdaftar! Silakan cek inbox email untuk konfirmasi sebelum masuk.",
          "Account created! Please check your email inbox to confirm before signing in."
        );
        toast(tr("Cek email untuk verifikasi akun.", "Check your email to verify your account."));
      }
    } else {
      const { data, error } = await SB.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data.user) await ensureProfileRow(data.user);
      await syncSupabaseData();
      UI.tab = resolveInitialLandingTab();
      enforceAuthGate();
      toast(tr("Berhasil masuk ke credo*!", "Signed in to credo*!"));
      renderApp();
      setTimeout(() => startCredoTour(false), 400);
    }
  } catch (err) {
    const msg = translateAuthError(err);
    notice.textContent = msg;
    toast(msg);
  } finally {
    setButtonLoading(btn, false);
    stopGlobalLoading();
  }
}

async function logoutSession() {
  if (!SB) return;
  startGlobalLoading();
  try {
    await SB.auth.signOut();
    UI.viewingUserId = null;
    UI.passwordRecoveryActive = false;
    await syncSupabaseData();
    toast(tr("Kamu keluar dari sesi.", "You have signed out."));
    renderApp();
    enforceAuthGate();
    dismissAppLaunchSplash();
  } finally {
    stopGlobalLoading();
  }
}

/* ==================== INTERACTIVE APP TOUR (DRIVER.JS) ==================== */
function startCredoTour(force = false) {
  if (!force && localStorage.getItem("credo_tour_done") === "true") return;
  const driverFn = window.driver?.js?.driver;
  if (!driverFn) return;

  const isDesktop = window.innerWidth >= 768;
  const tour = driverFn({
    showProgress: true,
    allowClose: true,
    popoverClass: "credo-tour-popover",
    nextBtnText: tr("Lanjut", "Next"),
    prevBtnText: tr("Kembali", "Back"),
    doneBtnText: tr("Selesai", "Done"),
    progressText: tr("{{current}} dari {{total}}", "{{current}} of {{total}}"),
    onDestroyed: () => {
      localStorage.setItem("credo_tour_done", "true");
    },
    steps: [
      {
        popover: {
          title: tr("Selamat datang di credo*!", "Welcome to credo*!"),
          description: tr(
            "Mulai harimu dari AI Diary untuk laporan kegiatan singkat, lalu jelajahi Beranda dan bangun Showcase-mu.",
            "Start your day with AI Diary for a quick check-in, then explore Home and grow your Showcase."
          ),
          side: "over",
          align: "center",
        },
      },
      {
        element: isDesktop ? "#desktopNavDiary" : "#mobileNavDiary",
        popover: {
          title: tr("AI Diary (Laporan Harian)", "AI Diary (Daily Check-In)"),
          description: tr(
            "Ceritakan aktivitasmu tiap hari agar AI merangkumnya ke Daily Logs & menjaga streak-mu.",
            "Log what you worked on each day so AI summarizes it into Daily Logs and keeps your streak alive."
          ),
          side: isDesktop ? "right" : "top",
          align: "center",
        },
      },
      {
        element: isDesktop ? "#desktopCreateBtn" : "#mobileCreateBtn",
        popover: {
          title: tr("Upload Karya", "Upload Work"),
          description: tr(
            "Unggah karya dengan kamera/galeri, video, file pendukung, kategori & sub-kategori untuk membuka berbagai Title!",
            "Upload projects with photos, videos, supporting files, categories & sub-categories to unlock Titles!"
          ),
          side: isDesktop ? "right" : "top",
          align: "center",
        },
      },
      {
        element: isDesktop ? "#desktopNavGuide" : "#mobileNavProfile",
        popover: {
          title: tr("Guide & Title", "Guide & Titles"),
          description: isDesktop
            ? tr(
                "Buka Guide untuk mencari misi Title, panduan upload karya, dan info streak.",
                "Open Guide to explore Title missions, upload tips, and daily streak perks."
              )
            : tr(
                "Buka menu Profil di kanan atas untuk mengakses Guide, Title, Statistik, dan mode Gelap/Terang.",
                "Open the Profile menu at the top right to access Guide, Titles, Statistics, and Dark/Light mode."
              ),
          side: isDesktop ? "right" : "top",
          align: "center",
        },
      },
    ],
  });

  tour.drive();
}

/* ==================== LAUNCH SPLASH DISMISSAL ==================== */
function dismissAppLaunchSplash(immediate = false) {
  const el = document.getElementById("appLaunchSplash");
  if (!el || el.classList.contains("is-hidden")) return;
  const elapsed = Date.now() - (window.__credoSplashAt || 0);
  const delay = immediate ? 0 : Math.max(0, 460 - elapsed);
  setTimeout(() => {
    el.classList.add("is-hidden");
    setTimeout(() => {
      if (el.parentNode) el.style.display = "none";
    }, 380);
  }, delay);
}

/* ==================== BOOTSTRAP ==================== */
async function bootstrap() {
  initTheme();
  initLang();
  hydrateIcons();
  startGlobalLoading();

  STATE = {
    user: defaultGuestUser(),
    auth: { logged_in: false, provider: "" },
    competitions: [],
    guilds: [],
    streak_tiers: STREAK_TIERS,
  };
  rebuildCommunityCollections();

  try {
    const cfg = await getSupabaseEnvConfig();
    initAnalytics(cfg);
    if (cfg.supabaseUrl && cfg.supabasePublishableKey && window.supabase?.createClient) {
      SB = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey);
      if (window.location.hash.includes("type=recovery") || window.location.search.includes("type=recovery")) {
        UI.passwordRecoveryActive = true;
        UI.authMode = "recovery";
      }
      await syncSupabaseData();
      SB.auth.onAuthStateChange(async (event, session) => {
        const wasSignedIn = Boolean(CURRENT_SESSION?.user);
        CURRENT_SESSION = session || null;
        if (event === "PASSWORD_RECOVERY") {
          UI.passwordRecoveryActive = true;
          UI.authMode = "recovery";
        }
        await syncSupabaseData();
        if (event === "SIGNED_IN" && !wasSignedIn && !UI.viewingPostId && !UI.viewingUserId) {
          UI.tab = resolveInitialLandingTab();
        }
        renderApp();
        enforceAuthGate();
      });
    }
  } catch (err) {
    console.warn("Gagal inisialisasi Supabase:", err);
  }

  let deepLinked = false;
  let deepLinkPostId = "";
  try {
    const params = new URLSearchParams(window.location.search);
    const urlPost = params.get("post");
    const urlUser = params.get("u");

    if (urlPost) {
      deepLinkPostId = urlPost.trim();
    } else if (window.location.hash && window.location.hash.startsWith("#karya-")) {
      deepLinkPostId = window.location.hash.replace(/^#karya-/, "").trim();
    }

    if (deepLinkPostId) {
      await ensureShowcaseLoaded(deepLinkPostId);
      UI.viewingPostId = deepLinkPostId;
      UI.expandedPosts.add(deepLinkPostId);
      UI.openComments.add(deepLinkPostId);
      UI.tab = "post";
      updateUrlQueryPost(deepLinkPostId);
      deepLinked = true;
    } else if (urlUser) {
      const cleanU = urlUser.trim().toLowerCase().replace(/^@+/, "");
      const viewMode = String(params.get("view") || "").trim().toLowerCase();
      const found = SB_PROFILES.find((p) => String(p.username || "").toLowerCase() === cleanU);
      if (found) {
        UI.viewingUserId = CURRENT_SESSION?.user?.id === found.id ? null : found.id;
        UI.tab = "profile";
        UI.profileSubTab = "showcase";
        if (viewMode === "pro" || viewMode === "recruiter") {
          UI.showcaseTrack = "pro";
          UI.showcaseTrackExplicit = true;
          UI.recruiterView = true;
        }
        deepLinked = true;
      } else if (cleanU) {
        toast(tr(`Profil @${cleanU} tidak ditemukan.`, `Profile @${cleanU} not found.`));
      }
    } else if (params.get("tab")) {
      const targetTab = String(params.get("tab") || "").trim().toLowerCase();
      if (["home", "diary", "guilds", "missions", "profile", "guide", "admin"].includes(targetTab)) {
        UI.tab = targetTab === "admin" && !isCurrentUserAdmin() ? "home" : targetTab;
        deepLinked = true;
      }
    }
  } catch (_) {}

  if (!deepLinked) {
    UI.tab = resolveInitialLandingTab();
  }

  stopGlobalLoading();
  initAppHistory();
  renderApp();
  enforceAuthGate();
  dismissAppLaunchSplash();
  registerCredoServiceWorker();
  setTimeout(() => checkAndSendStreakReminder(), 1800);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("message", (ev) => {
      if (ev.data && ev.data.type === "CREDO_NAV") {
        switchTab("diary");
      }
    });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkAndSendStreakReminder();
  });

  // Midnight day-rollover watcher: automatically turns streak OFF when local date changes
  let lastWatchedDayKey = getLocalDayKey(new Date());
  setInterval(() => {
    const nowKey = getLocalDayKey(new Date());
    if (nowKey && nowKey !== lastWatchedDayKey) {
      lastWatchedDayKey = nowKey;
      if (CURRENT_SESSION?.user?.id) {
        const myRow = SB_PROFILES.find((p) => p.id === CURRENT_SESSION.user.id);
        if (myRow) STATE.user = mapProfileRow(myRow);
      } else if (STATE?.user) {
        STATE.user.streak_lit = false;
      }
      renderChrome();
    }
    checkAndSendStreakReminder();
  }, 60000);

  if (!isAuthLocked() && !deepLinked) {
    setTimeout(() => startCredoTour(false), 350);
  }
}

/* ==================== ADMIN MODERATION SYSTEM (admin@credo.web.id) ==================== */
function renderBannedAccountBanner() {
  const reason = STATE?.user?.banned_reason || tr("Pelanggaran pedoman komunitas credo*.", "Violation of credo* community guidelines.");
  return `
    <div class="banned-account-banner" role="alert">
      <div class="banned-account-head">
        <span class="icon-wrap">${icon("ban")}</span>
        <strong>${tr("Akun Kamu Sedang Diblokir oleh Admin", "Your Account Is Currently Suspended")}</strong>
      </div>
      <p class="banned-account-reason">${tr("Alasan", "Reason")}: ${esc(reason)}</p>
      <div class="banned-account-actions">
        <a class="btn-ghost" href="mailto:${CREDO_ADMIN_EMAIL}?subject=${encodeURIComponent("Banding Blokir Akun credo*")}" style="text-decoration:none;font-size:12.5px;padding:6px 11px;">${icon("mail")}<span>${tr("Ajukan Banding ke Admin", "Appeal to Admin")}</span></a>
        <button type="button" class="btn-ghost" style="font-size:12.5px;padding:6px 11px;" onclick="handleSignOut()">${icon("logOut")}<span>${tr("Keluar", "Sign Out")}</span></button>
      </div>
    </div>
  `;
}

function openBannedInfoModal() {
  const reason = STATE?.user?.banned_reason || tr("Pelanggaran pedoman komunitas credo*.", "Violation of credo* community guidelines.");
  const titleEl = document.getElementById("userWarningModalTitle");
  const subEl = document.getElementById("userWarningModalSub");
  const bodyEl = document.getElementById("userWarningModalBody");
  if (!bodyEl) return;
  if (titleEl) titleEl.textContent = tr("Akun Sedang Diblokir", "Account Suspended");
  if (subEl) subEl.textContent = tr("Kamu tidak dapat membuat postingan, berkomentar, atau berinteraksi saat diblokir.", "You cannot post, comment, or interact while suspended.");
  bodyEl.innerHTML = `
    <div class="warning-modal-box is-final">
      <span class="warning-severity-pill sev-final">${tr("AKUN DIBLOKIR", "SUSPENDED")}</span>
      <p style="margin:10px 0 0;font-size:14px;line-height:1.55;">${esc(reason)}</p>
    </div>
    <p class="muted-sub" style="margin:10px 0 14px;font-size:12.5px;">
      ${tr("Jika menurutmu ini sebuah kekeliruan, hubungi", "If you believe this is a mistake, contact")} <strong>${CREDO_ADMIN_EMAIL}</strong>.
    </p>
    <div class="modal-actions">
      <button type="button" class="btn-ghost" onclick="closeModal('userWarningModal')">${tr("Tutup", "Close")}</button>
      <button type="button" class="btn-danger-solid" style="padding:9px 14px;" onclick="closeModal('userWarningModal');handleSignOut()">${tr("Keluar Akun", "Sign Out")}</button>
    </div>
  `;
  openModal("userWarningModal");
}

function maybeShowUnreadWarningModal() {
  if (!CURRENT_SESSION?.user || isCurrentUserAdmin()) return;
  if (!Array.isArray(SB_USER_WARNINGS) || !SB_USER_WARNINGS.length) return;
  const unread = SB_USER_WARNINGS.find((w) => !w.acknowledged_at && w.user_id === CURRENT_SESSION.user.id);
  if (!unread) return;
  if (UI.warningModalShownId === String(unread.id)) return;
  const modal = document.getElementById("userWarningModal");
  if (!modal || modal.classList.contains("open")) return;

  UI.warningModalShownId = String(unread.id);
  const sev = String(unread.severity || "warning").toLowerCase();
  const sevLabel =
    sev === "final"
      ? tr("PERINGATAN TERAKHIR", "FINAL WARNING")
      : sev === "info"
        ? tr("PENGINGAT KOMUNITAS", "COMMUNITY REMINDER")
        : tr("PERINGATAN RESMI", "OFFICIAL WARNING");

  const titleEl = document.getElementById("userWarningModalTitle");
  const subEl = document.getElementById("userWarningModalSub");
  const bodyEl = document.getElementById("userWarningModalBody");
  if (titleEl) titleEl.textContent = tr("Peringatan dari Admin credo*", "Warning from credo* Admin");
  if (subEl) subEl.textContent = tr("Dikirim pada", "Issued") + " " + formatTimeAgo(unread.created_at);
  if (bodyEl) {
    bodyEl.innerHTML = `
      <div class="warning-modal-box is-${esc(sev)}">
        <span class="warning-severity-pill sev-${esc(sev)}">${esc(sevLabel)}</span>
        <p style="margin:10px 0 0;font-size:14px;line-height:1.6;white-space:pre-line;">${esc(unread.reason || "")}</p>
      </div>
      <p class="muted-sub" style="margin:10px 0 14px;font-size:12.5px;">
        ${tr("Pelanggaran berulang dapat mengakibatkan pemblokiran akun secara permanen.", "Repeated violations may result in account suspension.")}
      </p>
      <div class="modal-actions">
        <button type="button" class="btn-lime" id="btnAckWarning" onclick="acknowledgeUserWarning('${esc(unread.id)}')">${tr("Saya Mengerti & Akan Mematuhi", "I Understand & Will Comply")}</button>
      </div>
    `;
  }
  openModal("userWarningModal");
}

async function acknowledgeUserWarning(warningId) {
  if (!SB || !CURRENT_SESSION?.user || !warningId) {
    closeModal("userWarningModal");
    return;
  }
  const btn = document.getElementById("btnAckWarning");
  setButtonLoading(btn, true, tr("Menyimpan...", "Saving..."));
  try {
    const nowIso = new Date().toISOString();
    const { error } = await SB.from("user_warnings")
      .update({ acknowledged_at: nowIso })
      .eq("id", warningId)
      .eq("user_id", CURRENT_SESSION.user.id);
    if (error) throw error;
    const row = SB_USER_WARNINGS.find((w) => String(w.id) === String(warningId));
    if (row) row.acknowledged_at = nowIso;
    closeModal("userWarningModal");
    toast(tr("Peringatan telah dikonfirmasi.", "Warning acknowledged."));
  } catch (err) {
    closeModal("userWarningModal");
    toast(friendlyErrorMessage(err, "Peringatan ditutup.", "Warning dismissed."));
  }
}

async function logAdminAudit({ action, targetUserId = null, targetType = "", targetId = "", reason = "", meta = {} }) {
  if (!SB || !isCurrentUserAdmin()) return;
  try {
    await SB.from("admin_audit_logs").insert({
      admin_id: CURRENT_SESSION.user.id,
      action,
      target_user_id: targetUserId || null,
      target_type: targetType,
      target_id: String(targetId || ""),
      reason: String(reason || "").trim(),
      meta: meta || {},
    });
  } catch (_) {}
}

function setAdminSubTab(subTab) {
  UI.adminTab = subTab;
  renderApp();
}

function setAdminStatsRange(range) {
  UI.adminStatsRange = range;
  renderApp();
}

function normalizeReferrerHost(rawRef) {
  const s = String(rawRef || "").trim();
  if (!s) return tr("Langsung / Direct", "Direct");
  try {
    const u = new URL(s);
    const host = u.hostname.replace(/^www\./i, "").toLowerCase();
    if (!host || host === "credo.web.id") return tr("Internal / Langsung", "Internal / Direct");
    if (host.includes("instagram")) return "Instagram";
    if (host.includes("tiktok")) return "TikTok";
    if (host.includes("threads")) return "Threads";
    if (host.includes("google")) return "Google Search";
    if (host.includes("github")) return "GitHub";
    if (host.includes("linkedin")) return "LinkedIn";
    if (host.includes("whatsapp") || host === "wa.me") return "WhatsApp";
    if (host === "t.co" || host.includes("twitter") || host === "x.com") return "X / Twitter";
    return host;
  } catch (_) {
    return s.slice(0, 32);
  }
}

function renderAdminAnalyticsTab(profMap) {
  const range = UI.adminStatsRange || "14d";
  const rangeDays = range === "7d" ? 7 : range === "30d" ? 30 : range === "all" ? 3650 : 14;
  const now = new Date();
  const todayKey = getLocalDayKey(now);
  const cutoffMs = range === "all" ? 0 : now.getTime() - rangeDays * 86400000;

  const viewsInRange = SB_ADMIN_PAGE_VIEWS.filter((v) => {
    const t = new Date(v.created_at || 0).getTime();
    return Number.isFinite(t) && t >= cutoffMs;
  });
  const viewsToday = SB_ADMIN_PAGE_VIEWS.filter((v) => getLocalDayKey(v.created_at) === todayKey);
  const uniqueSessionsInRange = new Set(viewsInRange.map((v) => v.session_id || v.id)).size;
  const uniqueSessionsToday = new Set(viewsToday.map((v) => v.session_id || v.id)).size;

  const activeStreakToday = SB_PROFILES.filter((p) => computeUserStreakState(p.id, p.streak_count).lit).length;
  const postsInRange = SB_SHOWCASES.filter((s) => new Date(s.created_at || 0).getTime() >= cutoffMs).length;
  const logsInRange = SB_DAILY_LOGS.filter((l) => new Date(l.created_at || 0).getTime() >= cutoffMs).length;
  const totalInteractions =
    SB_POST_LIKES.length + SB_POST_COMMENTS.length + SB_REPOSTS.length + SB_FOLLOWS.length;

  // Daily chart buckets (7 or 14 days for clean visual bars)
  const chartDays = range === "7d" ? 7 : 14;
  const buckets = [];
  for (let i = chartDays - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const key = getLocalDayKey(d);
    buckets.push({
      key,
      label: `${d.getDate()}/${d.getMonth() + 1}`,
      views: 0,
      sessions: new Set(),
    });
  }
  const bucketMap = new Map(buckets.map((b) => [b.key, b]));
  SB_ADMIN_PAGE_VIEWS.forEach((v) => {
    const k = getLocalDayKey(v.created_at);
    const b = bucketMap.get(k);
    if (b) {
      b.views += 1;
      b.sessions.add(v.session_id || v.id);
    }
  });
  const maxViews = Math.max(1, ...buckets.map((b) => b.views));

  // Top Pages
  const tabCounts = new Map();
  viewsInRange.forEach((v) => {
    const tab = String(v.page_tab || "home").toLowerCase();
    tabCounts.set(tab, (tabCounts.get(tab) || 0) + 1);
  });
  const topTabs = Array.from(tabCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const tabTotal = Math.max(1, viewsInRange.length);

  // Top Referrers
  const refCounts = new Map();
  viewsInRange.forEach((v) => {
    const host = normalizeReferrerHost(v.referrer);
    refCounts.set(host, (refCounts.get(host) || 0) + 1);
  });
  const topRefs = Array.from(refCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  // Top Categories
  const catCounts = new Map();
  SB_SHOWCASES.forEach((s) => {
    const c = String(s.category || "Lainnya");
    catCounts.set(c, (catCounts.get(c) || 0) + 1);
  });
  const topCats = Array.from(catCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const maxCat = Math.max(1, topCats[0]?.[1] || 1);

  // Top Engaged Posts
  const topPosts = SB_SHOWCASES.map((s) => {
    const likes = SB_POST_LIKES.filter((l) => l.showcase_id === s.id).length;
    const cmts = SB_POST_COMMENTS.filter((c) => c.showcase_id === s.id).length;
    const reps = SB_REPOSTS.filter((r) => r.showcase_id === s.id).length;
    return { item: s, likes, cmts, reps, score: likes + cmts * 2 + reps * 2 };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const svgW = 560;
  const svgH = 175;
  const padL = 12;
  const padR = 12;
  const padT = 18;
  const padB = 28;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const slotW = plotW / buckets.length;
  const barW = Math.max(12, Math.min(28, slotW * 0.56));

  const barsSvg = buckets
    .map((b, idx) => {
      const cx = padL + idx * slotW + slotW / 2;
      const vh = Math.max(b.views > 0 ? 4 : 2, (b.views / maxViews) * plotH);
      const uh = Math.max(b.sessions.size > 0 ? 3 : 0, (b.sessions.size / maxViews) * plotH);
      const vy = padT + plotH - vh;
      const uy = padT + plotH - uh;
      const showLabel = chartDays <= 7 || idx % 2 === 0 || idx === buckets.length - 1;
      return `
        <g>
          <title>${esc(b.key)}: ${b.views} views, ${b.sessions.size} sesi unik</title>
          <rect x="${(cx - barW / 2).toFixed(1)}" y="${vy.toFixed(1)}" width="${barW.toFixed(1)}" height="${vh.toFixed(1)}" rx="5" fill="#A74B31" opacity="0.88" />
          ${uh > 0 ? `<rect x="${(cx - barW / 2).toFixed(1)}" y="${uy.toFixed(1)}" width="${barW.toFixed(1)}" height="${uh.toFixed(1)}" rx="4" fill="#F59E0B" opacity="0.92" />` : ""}
          ${b.views > 0 ? `<text x="${cx.toFixed(1)}" y="${Math.max(11, vy - 4).toFixed(1)}" text-anchor="middle" fill="currentColor" opacity="0.72" font-size="9.5" font-family="JetBrains Mono, monospace">${b.views}</text>` : ""}
          ${showLabel ? `<text x="${cx.toFixed(1)}" y="${svgH - 8}" text-anchor="middle" fill="currentColor" opacity="0.58" font-size="10" font-family="JetBrains Mono, monospace">${esc(b.label)}</text>` : ""}
        </g>
      `;
    })
    .join("");

  const renderBarList = (entries, totalBase, emptyMsg) =>
    entries.length
      ? entries
          .map(([label, cnt]) => {
            const pct = Math.round((cnt / Math.max(1, totalBase)) * 100);
            return `
              <div class="admin-stat-bar-row">
                <div class="admin-stat-bar-meta">
                  <span class="admin-stat-bar-name">${esc(label)}</span>
                  <span class="admin-stat-bar-val">${cnt} <span class="post-time">(${pct}%)</span></span>
                </div>
                <div class="admin-stat-track"><div class="admin-stat-fill" style="width:${Math.max(4, pct)}%;"></div></div>
              </div>
            `;
          })
          .join("")
      : `<p class="muted-sub" style="font-size:12.5px;margin:6px 0 0;">${esc(emptyMsg)}</p>`;

  return `
    <div class="filter-row" style="margin-bottom:12px;">
      <button type="button" class="filter-pill ${range === "7d" ? "active" : ""}" onclick="setAdminStatsRange('7d')">${tr("7 Hari", "7 Days")}</button>
      <button type="button" class="filter-pill ${range === "14d" ? "active" : ""}" onclick="setAdminStatsRange('14d')">${tr("14 Hari", "14 Days")}</button>
      <button type="button" class="filter-pill ${range === "30d" ? "active" : ""}" onclick="setAdminStatsRange('30d')">${tr("30 Hari", "30 Days")}</button>
      <button type="button" class="filter-pill ${range === "all" ? "active" : ""}" onclick="setAdminStatsRange('all')">${tr("Semua", "All Time")}</button>
    </div>

    <div class="admin-stats-grid">
      <div class="card admin-stat-card">
        <span class="admin-kpi-lbl">${tr("Kunjungan (Page Views)", "Page Views")}</span>
        <span class="admin-stat-big">${viewsInRange.length}</span>
        <span class="post-time">${tr("Hari ini", "Today")}: <strong>${viewsToday.length}</strong></span>
      </div>
      <div class="card admin-stat-card">
        <span class="admin-kpi-lbl">${tr("Sesi Pengunjung Unik", "Unique Sessions")}</span>
        <span class="admin-stat-big">${uniqueSessionsInRange}</span>
        <span class="post-time">${tr("Hari ini", "Today")}: <strong>${uniqueSessionsToday}</strong></span>
      </div>
      <div class="card admin-stat-card">
        <span class="admin-kpi-lbl">${tr("User Aktif Hari Ini", "Active Streak Today")}</span>
        <span class="admin-stat-big" style="color:#4ADE80;">${activeStreakToday}</span>
        <span class="post-time">${tr("dari", "of")} ${SB_PROFILES.length} ${tr("user", "users")}</span>
      </div>
      <div class="card admin-stat-card">
        <span class="admin-kpi-lbl">${tr("AI Diary Logs", "AI Diary Logs")}</span>
        <span class="admin-stat-big">${SB_DAILY_LOGS.length}</span>
        <span class="post-time">+${logsInRange} ${tr("di periode ini", "in range")}</span>
      </div>
      <div class="card admin-stat-card">
        <span class="admin-kpi-lbl">${tr("Postingan / Karya", "Posts / Works")}</span>
        <span class="admin-stat-big">${SB_SHOWCASES.length}</span>
        <span class="post-time">+${postsInRange} ${tr("di periode ini", "in range")}</span>
      </div>
      <div class="card admin-stat-card">
        <span class="admin-kpi-lbl">${tr("Total Interaksi", "Total Engagement")}</span>
        <span class="admin-stat-big">${totalInteractions}</span>
        <span class="post-time">${SB_POST_LIKES.length} like · ${SB_POST_COMMENTS.length} komen · ${SB_FOLLOWS.length} follow</span>
      </div>
    </div>

    <article class="card admin-item-card" style="margin-top:10px;">
      <div class="admin-item-head" style="margin-bottom:8px;">
        <div>
          <div style="font-weight:800;font-size:14.5px;">${tr(`Tren Kunjungan ${chartDays} Hari Terakhir`, `Traffic Trend (Last ${chartDays} Days)`)}</div>
          <div class="post-time">${tr("Sumber langsung dari tabel page_views Supabase secara real-time", "Live data directly from Supabase page_views")}</div>
        </div>
        <div class="admin-chart-legend">
          <span><i style="background:#A74B31;"></i>${tr("Page Views", "Page Views")}</span>
          <span><i style="background:#F59E0B;"></i>${tr("Sesi Unik", "Unique Sessions")}</span>
        </div>
      </div>
      <svg class="admin-stats-svg" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Grafik kunjungan website">
        <line x1="${padL}" y1="${padT + plotH}" x2="${svgW - padR}" y2="${padT + plotH}" stroke="currentColor" stroke-opacity="0.16" stroke-width="1" />
        ${barsSvg}
      </svg>
    </article>

    <div class="admin-stats-2col" style="margin-top:10px;">
      <article class="card admin-item-card">
        <div style="font-weight:800;font-size:14px;margin-bottom:10px;">${tr("Halaman Terpopuler", "Top Pages / Tabs")}</div>
        ${renderBarList(topTabs, tabTotal, tr("Belum ada data kunjungan di periode ini.", "No traffic data in this range yet."))}
      </article>
      <article class="card admin-item-card">
        <div style="font-weight:800;font-size:14px;margin-bottom:10px;">${tr("Sumber Traffic (Referrer)", "Traffic Sources")}</div>
        ${renderBarList(topRefs, tabTotal, tr("Belum ada data referrer di periode ini.", "No referrer data in this range yet."))}
      </article>
    </div>

    <div class="admin-stats-2col" style="margin-top:10px;">
      <article class="card admin-item-card">
        <div style="font-weight:800;font-size:14px;margin-bottom:10px;">${tr("Kategori Konten Teratas", "Top Content Categories")}</div>
        ${renderBarList(topCats, maxCat, tr("Belum ada postingan.", "No posts yet."))}
      </article>
      <article class="card admin-item-card">
        <div style="font-weight:800;font-size:14px;margin-bottom:10px;">${tr("Postingan Paling Ramai", "Most Engaged Posts")}</div>
        ${
          topPosts.length
            ? `<div class="admin-top-posts">
                ${topPosts
                  .map(({ item, likes, cmts, reps }) => {
                    const author = profMap.get(item.user_id);
                    return `
                      <button type="button" class="admin-top-post-row" onclick="openSinglePostView('${esc(item.id)}')">
                        <div style="min-width:0;text-align:left;">
                          <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(item.title || tr("Update Harian", "Daily Update"))}</div>
                          <div class="post-time">@${esc((author?.username || "user").replace(/^@/, ""))} · ${likes} like · ${cmts} komen · ${reps} repost</div>
                        </div>
                        <span class="icon-wrap">${icon("arrowRight")}</span>
                      </button>
                    `;
                  })
                  .join("")}
              </div>`
            : `<p class="muted-sub" style="font-size:12.5px;">${tr("Belum ada postingan.", "No posts yet.")}</p>`
        }
      </article>
    </div>
  `;
}

function setAdminReportFilter(filter) {
  UI.adminReportFilter = filter;
  renderApp();
}

function setAdminUserFilter(filter) {
  UI.adminUserFilter = filter;
  renderApp();
}

function updateAdminSearchInput(field, el) {
  const pos = el?.selectionStart ?? (el?.value || "").length;
  const inputId = el?.id || "";
  UI[field] = el?.value || "";
  renderApp();
  if (inputId) {
    const next = document.getElementById(inputId);
    if (next) {
      next.focus();
      try {
        next.setSelectionRange(pos, pos);
      } catch (_) {}
    }
  }
}

async function refreshAdminPanelData() {
  if (!isCurrentUserAdmin()) return;
  toast(tr("Menyegarkan data moderasi...", "Refreshing moderation data..."));
  await syncSupabaseData();
  renderApp();
}

function renderAdminPanel() {
  if (!isCurrentUserAdmin()) {
    return `<section class="card" style="padding:24px;text-align:center;"><p>${tr("Akses khusus admin.", "Admin access only.")}</p></section>`;
  }

  const totalUsers = SB_PROFILES.length;
  const totalPosts = SB_SHOWCASES.length;
  const openReports = SB_ADMIN_REPORTS.filter((r) => (r.status || "open") === "open").length;
  const bannedUsers = SB_PROFILES.filter((p) => Boolean(p.is_banned)).length;
  const totalWarnings = SB_USER_WARNINGS.length;
  const profMap = new Map(SB_PROFILES.map((p) => [p.id, p]));
  const scMap = new Map(SB_SHOWCASES.map((s) => [s.id, s]));

  const migrationWarnHtml = !SB_ADMIN_MODERATION_READY
    ? `<div class="banned-account-banner" style="border-color:rgba(245,158,11,0.5);background:rgba(245,158,11,0.1);">
         <div class="banned-account-head" style="color:#F59E0B;">
           <span class="icon-wrap">${icon("alertCircle")}</span>
           <strong>${tr("Migrasi SQL Admin Belum Dijalankan di Supabase", "Admin SQL Migration Not Yet Run in Supabase")}</strong>
         </div>
         <p class="banned-account-reason">${tr("Jalankan file database/admin_moderation.sql di Supabase SQL Editor agar fitur Hapus Admin, Blokir User, Peringatan Resmi, dan Audit Log aktif penuh dengan RLS.", "Run database/admin_moderation.sql in Supabase SQL Editor to enable Admin Delete, User Ban, Official Warnings, and Audit Logs.")}</p>
       </div>`
    : "";

  let tabBodyHtml = "";

  if (UI.adminTab === "reports") {
    const filteredReports = SB_ADMIN_REPORTS.filter((r) => {
      const st = r.status || "open";
      if (UI.adminReportFilter === "open") return st === "open";
      if (UI.adminReportFilter === "closed") return st !== "open";
      return true;
    });

    tabBodyHtml = `
      <div class="filter-row" style="margin-bottom:12px;">
        <button type="button" class="filter-pill ${UI.adminReportFilter === "open" ? "active" : ""}" onclick="setAdminReportFilter('open')">${tr("Terbuka", "Open")} (${openReports})</button>
        <button type="button" class="filter-pill ${UI.adminReportFilter === "closed" ? "active" : ""}" onclick="setAdminReportFilter('closed')">${tr("Selesai / Diabaikan", "Closed")} (${SB_ADMIN_REPORTS.length - openReports})</button>
        <button type="button" class="filter-pill ${UI.adminReportFilter === "all" ? "active" : ""}" onclick="setAdminReportFilter('all')">${tr("Semua", "All")} (${SB_ADMIN_REPORTS.length})</button>
      </div>
      ${
        filteredReports.length
          ? `<div class="admin-list">
              ${filteredReports
                .map((r) => {
                  const st = r.status || "open";
                  const targetPost = scMap.get(r.target_id) || null;
                  const targetAuthor = targetPost ? profMap.get(targetPost.user_id) || null : null;
                  const reporterName = r.reporter?.display_name || r.reporter?.username || tr("Pengguna", "User");
                  return `
                    <article class="card admin-item-card">
                      <div class="admin-item-head">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                          <span class="admin-status-pill is-${esc(st)}">${esc(st.toUpperCase())}</span>
                          <span class="mono-tag">${esc(r.target_type || "showcase")}</span>
                          <span class="post-time">${esc(formatTimeAgo(r.created_at))}</span>
                        </div>
                        <span class="post-time">${tr("Pelapor", "Reporter")}: <strong>${esc(reporterName)}</strong></span>
                      </div>
                      <div class="admin-item-reason"><strong>${tr("Alasan", "Reason")}:</strong> ${esc(r.reason || "-")}</div>
                      ${
                        targetPost
                          ? `<div class="admin-post-preview">
                               <div style="font-weight:700;font-size:13.5px;">${esc(targetPost.title || tr("Tanpa judul", "Untitled"))}</div>
                               <div class="post-time" style="margin:2px 0 4px;">${tr("Penulis", "Author")}: ${esc(targetAuthor?.display_name || "-")} (@${esc((targetAuthor?.username || "").replace(/^@/, ""))})</div>
                               <div class="muted-sub" style="font-size:12.5px;">${esc(String(targetPost.story || "").slice(0, 180))}${String(targetPost.story || "").length > 180 ? "…" : ""}</div>
                             </div>`
                          : `<div class="muted-sub" style="font-size:12.5px;margin:6px 0;">${tr("Konten target sudah dihapus atau tidak ditemukan (ID:", "Target content already removed or not found (ID:")} ${esc(r.target_id)})</div>`
                      }
                      <div class="admin-item-actions">
                        ${targetPost ? `<button type="button" class="btn-ghost" onclick="openSinglePostView('${esc(targetPost.id)}')">${icon("eye")}<span>${tr("Lihat Post", "View Post")}</span></button>` : ""}
                        ${targetPost ? `<button type="button" class="btn-danger-solid" style="padding:6px 11px;font-size:12px;" onclick="openAdminDeletePostModal('${esc(targetPost.id)}', '${esc(r.id)}')">${icon("trash")}<span>${tr("Hapus Post", "Delete Post")}</span></button>` : ""}
                        ${targetAuthor ? `<button type="button" class="btn-ghost admin-btn-warn" onclick="openAdminWarnModal('${esc(targetAuthor.id)}', '${esc(targetPost?.id || "")}', '${esc(r.id)}')">${icon("alertCircle")}<span>${tr("Peringatkan", "Warn")}</span></button>` : ""}
                        ${targetAuthor && !targetAuthor.is_banned ? `<button type="button" class="btn-ghost admin-btn-danger" onclick="openAdminBanModal('${esc(targetAuthor.id)}', '${esc(r.id)}')">${icon("ban")}<span>${tr("Blokir User", "Ban User")}</span></button>` : ""}
                        ${
                          st === "open"
                            ? `<button type="button" class="btn-ghost admin-btn-safe" onclick="adminUpdateReportStatus('${esc(r.id)}', 'resolved')">${icon("check")}<span>${tr("Selesai", "Resolve")}</span></button>
                               <button type="button" class="btn-ghost" onclick="adminUpdateReportStatus('${esc(r.id)}', 'dismissed')">${icon("x")}<span>${tr("Abaikan", "Dismiss")}</span></button>`
                            : `<button type="button" class="btn-ghost" onclick="adminUpdateReportStatus('${esc(r.id)}', 'open')">${tr("Buka Lagi", "Reopen")}</button>`
                        }
                      </div>
                    </article>
                  `;
                })
                .join("")}
            </div>`
          : `<div class="card" style="padding:26px;text-align:center;"><p class="muted-sub">${tr("Tidak ada laporan pada filter ini. Ruang credo* aman!", "No reports in this filter. credo* is clean!")}</p></div>`
      }
    `;
  } else if (UI.adminTab === "analytics") {
    tabBodyHtml = renderAdminAnalyticsTab(profMap);
  } else if (UI.adminTab === "users") {
    const q = String(UI.adminUserQuery || "").trim().toLowerCase();
    const filteredUsers = SB_PROFILES.filter((p) => {
      if (UI.adminUserFilter === "banned" && !p.is_banned) return false;
      if (UI.adminUserFilter === "warned" && Number(p.warning_count || 0) <= 0) return false;
      if (!q) return true;
      return (
        String(p.display_name || "").toLowerCase().includes(q) ||
        String(p.username || "").toLowerCase().includes(q) ||
        String(p.id || "").toLowerCase().includes(q)
      );
    });

    tabBodyHtml = `
      <div class="admin-search-row">
        <input type="text" id="adminUserSearchInput" class="admin-search-input" value="${esc(UI.adminUserQuery)}" placeholder="${tr("Cari nama atau @username...", "Search name or @username...")}" oninput="updateAdminSearchInput('adminUserQuery', this)" />
        <div class="filter-row" style="margin:0;">
          <button type="button" class="filter-pill ${UI.adminUserFilter === "all" ? "active" : ""}" onclick="setAdminUserFilter('all')">${tr("Semua", "All")} (${totalUsers})</button>
          <button type="button" class="filter-pill ${UI.adminUserFilter === "banned" ? "active" : ""}" onclick="setAdminUserFilter('banned')">${tr("Diblokir", "Banned")} (${bannedUsers})</button>
          <button type="button" class="filter-pill ${UI.adminUserFilter === "warned" ? "active" : ""}" onclick="setAdminUserFilter('warned')">${tr("Diperingatkan", "Warned")}</button>
        </div>
      </div>
      <div class="admin-list">
        ${filteredUsers
          .map((p) => {
            const isMe = p.id === CURRENT_SESSION?.user?.id;
            const postCnt = SB_SHOWCASES.filter((s) => s.user_id === p.id).length;
            const warnCnt = Number(p.warning_count || 0);
            return `
              <article class="card admin-item-card">
                <div class="admin-user-row">
                  <div style="display:flex;align-items:center;gap:10px;min-width:0;cursor:pointer;" onclick="visitUserProfile('${esc(p.id)}')">
                    ${renderAvatar(initialsOf(p.display_name || p.username), p.streak_count || 1, "avatar-sm", p.avatar_url || "")}
                    <div style="min-width:0;">
                      <div style="font-weight:700;font-size:14px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span>${esc(p.display_name || p.username || "User")}</span>
                        ${isMe ? `<span class="admin-role-pill">ADMIN</span>` : ""}
                        ${p.is_banned ? `<span class="admin-status-pill is-banned">${tr("DIBLOKIR", "BANNED")}</span>` : `<span class="admin-status-pill is-active">${tr("AKTIF", "ACTIVE")}</span>`}
                        ${warnCnt > 0 ? `<span class="admin-status-pill is-warn">${warnCnt} ${tr("peringatan", "warnings")}</span>` : ""}
                      </div>
                      <div class="post-time">@${esc((p.username || "").replace(/^@/, ""))} · ${postCnt} ${tr("post", "posts")} · ${Number(p.xp || 0)} XP</div>
                      ${p.is_banned && p.banned_reason ? `<div class="muted-sub" style="font-size:12px;color:#F87171;margin-top:3px;">${tr("Alasan blokir", "Ban reason")}: ${esc(p.banned_reason)}</div>` : ""}
                    </div>
                  </div>
                  <div class="admin-item-actions" style="margin-top:0;">
                    <button type="button" class="btn-ghost" onclick="visitUserProfile('${esc(p.id)}')">${icon("user")}<span>${tr("Profil", "Profile")}</span></button>
                    ${
                      !isMe
                        ? `<button type="button" class="btn-ghost admin-btn-warn" onclick="openAdminWarnModal('${esc(p.id)}')">${icon("alertCircle")}<span>${tr("Peringatkan", "Warn")}</span></button>
                           ${
                             p.is_banned
                               ? `<button type="button" class="btn-ghost admin-btn-safe" onclick="adminQuickUnbanUser('${esc(p.id)}')">${icon("check")}<span>${tr("Buka Blokir", "Unban")}</span></button>`
                               : `<button type="button" class="btn-danger-solid" style="padding:6px 11px;font-size:12px;" onclick="openAdminBanModal('${esc(p.id)}')">${icon("ban")}<span>${tr("Blokir", "Ban")}</span></button>`
                           }`
                        : ""
                    }
                  </div>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  } else if (UI.adminTab === "posts") {
    const q = String(UI.adminPostQuery || "").trim().toLowerCase();
    const filteredPosts = SB_SHOWCASES.filter((s) => {
      if (!q) return true;
      const author = profMap.get(s.user_id);
      return (
        String(s.title || "").toLowerCase().includes(q) ||
        String(s.story || "").toLowerCase().includes(q) ||
        String(s.category || "").toLowerCase().includes(q) ||
        String(author?.display_name || "").toLowerCase().includes(q) ||
        String(author?.username || "").toLowerCase().includes(q)
      );
    }).slice(0, 60);

    tabBodyHtml = `
      <div class="admin-search-row">
        <input type="text" id="adminPostSearchInput" class="admin-search-input" value="${esc(UI.adminPostQuery)}" placeholder="${tr("Cari judul, isi postingan, kategori, atau penulis...", "Search title, post body, category, or author...")}" oninput="updateAdminSearchInput('adminPostQuery', this)" />
      </div>
      <div class="admin-list">
        ${filteredPosts
          .map((s) => {
            const author = profMap.get(s.user_id);
            return `
              <article class="card admin-item-card">
                <div class="admin-item-head">
                  <div style="font-weight:700;font-size:14px;">${esc(s.title || tr("Update Harian", "Daily Update"))}</div>
                  <span class="post-time">${esc(formatTimeAgo(s.created_at))}</span>
                </div>
                <div class="post-time" style="margin:2px 0 6px;">
                  ${esc(author?.display_name || "User")} (@${esc((author?.username || "").replace(/^@/, ""))}) · <span class="mono-tag">${esc(s.category || "-")}</span>
                </div>
                <div class="muted-sub" style="font-size:13px;line-height:1.5;">${esc(String(s.story || "").slice(0, 200))}${String(s.story || "").length > 200 ? "…" : ""}</div>
                <div class="admin-item-actions">
                  <button type="button" class="btn-ghost" onclick="openSinglePostView('${esc(s.id)}')">${icon("eye")}<span>${tr("Buka", "Open")}</span></button>
                  <button type="button" class="btn-danger-solid" style="padding:6px 11px;font-size:12px;" onclick="openAdminDeletePostModal('${esc(s.id)}')">${icon("trash")}<span>${tr("Hapus Permanen", "Delete")}</span></button>
                  ${author && author.id !== CURRENT_SESSION?.user?.id ? `<button type="button" class="btn-ghost admin-btn-warn" onclick="openAdminWarnModal('${esc(author.id)}', '${esc(s.id)}')">${icon("alertCircle")}<span>${tr("Peringatkan Penulis", "Warn Author")}</span></button>` : ""}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  } else {
    tabBodyHtml = SB_ADMIN_AUDIT_LOGS.length
      ? `<div class="admin-list">
          ${SB_ADMIN_AUDIT_LOGS.map((log) => {
            const targetName = log.target_profile?.display_name || log.target_profile?.username || log.target_id || "-";
            return `
              <article class="card admin-item-card">
                <div class="admin-item-head">
                  <span class="admin-status-pill is-audit">${esc(String(log.action || "").toUpperCase())}</span>
                  <span class="post-time">${esc(formatTimeAgo(log.created_at))}</span>
                </div>
                <div style="font-size:13px;margin-top:6px;">
                  <strong>${tr("Target", "Target")}:</strong> ${esc(targetName)} ${log.target_type ? `<span class="mono-tag">${esc(log.target_type)}</span>` : ""}
                </div>
                ${log.reason ? `<div class="muted-sub" style="font-size:12.5px;margin-top:4px;">${tr("Alasan", "Reason")}: ${esc(log.reason)}</div>` : ""}
              </article>
            `;
          }).join("")}
        </div>`
      : `<div class="card" style="padding:26px;text-align:center;"><p class="muted-sub">${tr("Belum ada catatan tindakan moderasi.", "No moderation actions recorded yet.")}</p></div>`;
  }

  return `
    <section class="admin-panel">
      ${migrationWarnHtml}
      <div class="card admin-hero">
        <div class="admin-hero-top">
          <div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
              <span class="admin-role-pill">ADMIN PANEL</span>
              <span class="post-time">${esc(CREDO_ADMIN_EMAIL)}</span>
            </div>
            <h2 style="margin:0;font-size:21px;">${tr("Pusat Moderasi credo*", "credo* Moderation Center")}</h2>
            <p class="muted-sub" style="margin:4px 0 0;">${tr("Kelola laporan, hapus konten melanggar, kirim peringatan resmi, dan blokir akun bermasalah.", "Manage reports, remove violating content, send official warnings, and suspend accounts.")}</p>
          </div>
          <button type="button" class="btn-ghost" onclick="refreshAdminPanelData()">${icon("repeat")}<span>${tr("Refresh", "Refresh")}</span></button>
        </div>

        <div class="admin-kpi-grid">
          <div class="admin-kpi-card">
            <span class="admin-kpi-val">${openReports}</span>
            <span class="admin-kpi-lbl">${tr("Laporan Terbuka", "Open Reports")}</span>
          </div>
          <div class="admin-kpi-card">
            <span class="admin-kpi-val">${totalUsers}</span>
            <span class="admin-kpi-lbl">${tr("Total User", "Total Users")}</span>
          </div>
          <div class="admin-kpi-card">
            <span class="admin-kpi-val">${totalPosts}</span>
            <span class="admin-kpi-lbl">${tr("Total Post", "Total Posts")}</span>
          </div>
          <div class="admin-kpi-card">
            <span class="admin-kpi-val" style="color:${bannedUsers > 0 ? "#F87171" : "inherit"};">${bannedUsers}</span>
            <span class="admin-kpi-lbl">${tr("Akun Diblokir", "Banned Users")}</span>
          </div>
          <div class="admin-kpi-card">
            <span class="admin-kpi-val" style="color:${totalWarnings > 0 ? "#F59E0B" : "inherit"};">${totalWarnings}</span>
            <span class="admin-kpi-lbl">${tr("Peringatan", "Warnings")}</span>
          </div>
        </div>
      </div>

      <div class="profile-tabs" role="tablist">
        <button type="button" class="profile-tab-btn ${UI.adminTab === "reports" ? "active" : ""}" onclick="setAdminSubTab('reports')">${tr("Laporan", "Reports")}${openReports ? ` (${openReports})` : ""}</button>
        <button type="button" class="profile-tab-btn ${UI.adminTab === "analytics" ? "active" : ""}" onclick="setAdminSubTab('analytics')">${tr("Statistik", "Analytics")}</button>
        <button type="button" class="profile-tab-btn ${UI.adminTab === "users" ? "active" : ""}" onclick="setAdminSubTab('users')">${tr("Pengguna", "Users")}</button>
        <button type="button" class="profile-tab-btn ${UI.adminTab === "posts" ? "active" : ""}" onclick="setAdminSubTab('posts')">${tr("Postingan", "Posts")}</button>
        <button type="button" class="profile-tab-btn ${UI.adminTab === "audit" ? "active" : ""}" onclick="setAdminSubTab('audit')">${tr("Audit Log", "Audit Log")}</button>
      </div>

      ${tabBodyHtml}
    </section>
  `;
}

function openAdminDeletePostModal(showcaseId, reportId = "") {
  if (!isCurrentUserAdmin()) return;
  const item = SB_SHOWCASES.find((s) => String(s.id) === String(showcaseId));
  if (!item) {
    toast(tr("Postingan tidak ditemukan.", "Post not found."));
    return;
  }
  const author = SB_PROFILES.find((p) => p.id === item.user_id);
  document.getElementById("adminActionModalTitle").textContent = tr("Hapus Postingan (Admin)", "Delete Post (Admin)");
  document.getElementById("adminActionModalSub").textContent = tr("Postingan akan dihapus permanen dan pemilik akan menerima pemberitahuan.", "Post will be permanently deleted and the author will be notified.");
  document.getElementById("adminActionModalBody").innerHTML = `
    <div class="admin-post-preview" style="margin-bottom:12px;">
      <div style="font-weight:700;font-size:13.5px;">${esc(item.title || tr("Update Harian", "Daily Update"))}</div>
      <div class="post-time">${tr("Penulis", "Author")}: ${esc(author?.display_name || "-")} (@${esc((author?.username || "").replace(/^@/, ""))})</div>
    </div>
    <form class="modal-form" onsubmit="submitAdminDeletePost(event, '${esc(showcaseId)}', '${esc(reportId)}')">
      <div class="field">
        <label for="adminDeleteReason">${tr("Alasan Penghapusan", "Removal Reason")}</label>
        <textarea id="adminDeleteReason" rows="3" required placeholder="${tr("Contoh: Konten spam / promosi tidak relevan / melanggar pedoman komunitas.", "Example: Spam / off-topic promotion / guideline violation.")}"></textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-ghost" onclick="closeModal('adminActionModal')">${tr("Batal", "Cancel")}</button>
        <button type="submit" class="btn-danger-solid" style="padding:9px 15px;">${tr("Hapus Permanen", "Delete Permanently")}</button>
      </div>
    </form>
  `;
  openModal("adminActionModal");
}

async function submitAdminDeletePost(e, showcaseId, reportId = "") {
  e.preventDefault();
  if (!isCurrentUserAdmin() || !SB) return;
  const reason = (document.getElementById("adminDeleteReason")?.value || "").trim();
  if (!reason) return;
  const item = SB_SHOWCASES.find((s) => String(s.id) === String(showcaseId)) || null;
  const btn = e.target?.querySelector?.('button[type="submit"]');
  setButtonLoading(btn, true, tr("Menghapus...", "Deleting..."));
  startGlobalLoading();
  try {
    const { error } = await SB.from("showcases").delete().eq("id", showcaseId);
    if (error) throw error;

    await logAdminAudit({
      action: "delete_post",
      targetUserId: item?.user_id || null,
      targetType: "showcase",
      targetId: showcaseId,
      reason,
      meta: { title: item?.title || "" },
    });

    if (item?.user_id && item.user_id !== CURRENT_SESSION.user.id) {
      await pushNotification({
        targetUserId: item.user_id,
        type: "admin_notice",
        title: tr(`Postingan "${item.title || "tanpa judul"}" dihapus oleh Admin`, `Post "${item.title || "untitled"}" was removed by Admin`),
        body: `${tr("Alasan", "Reason")}: ${reason}`,
        refId: "",
      });
    }

    if (reportId) {
      await SB.from("reports")
        .update({ status: "resolved", admin_note: `Post dihapus: ${reason}`, resolved_at: new Date().toISOString(), resolved_by: CURRENT_SESSION.user.id })
        .eq("id", reportId);
    }

    closeModal("adminActionModal");
    if (UI.tab === "post" && String(UI.viewingPostId) === String(showcaseId)) {
      UI.tab = "home";
      UI.viewingPostId = null;
    }
    await syncSupabaseData();
    toast(tr("Postingan berhasil dihapus oleh Admin.", "Post deleted by Admin."));
    renderApp();
  } catch (err) {
    setButtonLoading(btn, false);
    toast(friendlyErrorMessage(err, "Gagal menghapus postingan. Pastikan admin_moderation.sql sudah dijalankan di Supabase.", "Failed to delete post. Ensure admin_moderation.sql is applied in Supabase."));
  } finally {
    stopGlobalLoading();
  }
}

function openAdminWarnModal(targetUserId, relatedPostId = "", reportId = "") {
  if (!isCurrentUserAdmin()) return;
  const target = SB_PROFILES.find((p) => p.id === targetUserId);
  if (!target) {
    toast(tr("Pengguna tidak ditemukan.", "User not found."));
    return;
  }
  document.getElementById("adminActionModalTitle").textContent = tr("Kirim Peringatan Resmi", "Send Official Warning");
  document.getElementById("adminActionModalSub").textContent = `${target.display_name || target.username} (@${(target.username || "").replace(/^@/, "")}) · ${target.warning_count || 0} ${tr("peringatan sebelumnya", "prior warnings")}`;
  document.getElementById("adminActionModalBody").innerHTML = `
    <form class="modal-form" onsubmit="submitAdminWarning(event, '${esc(targetUserId)}', '${esc(relatedPostId)}', '${esc(reportId)}')">
      <div class="field">
        <label for="adminWarnSeverity">${tr("Tingkat Peringatan", "Warning Level")}</label>
        <select id="adminWarnSeverity">
          <option value="info">${tr("Pengingat Ringan (Info)", "Gentle Reminder (Info)")}</option>
          <option value="warning" selected>${tr("Peringatan Resmi (Warning)", "Official Warning")}</option>
          <option value="final">${tr("Peringatan Terakhir Sebelum Blokir (Final)", "Final Warning Before Ban")}</option>
        </select>
      </div>
      <div class="field">
        <label for="adminWarnReason">${tr("Pesan / Alasan Peringatan", "Warning Message / Reason")}</label>
        <textarea id="adminWarnReason" rows="3" required placeholder="${tr("Jelaskan pelanggaran yang dilakukan dan apa yang harus diperbaiki user...", "Explain the violation and what the user needs to fix...")}"></textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-ghost" onclick="closeModal('adminActionModal')">${tr("Batal", "Cancel")}</button>
        <button type="submit" class="btn-lime">${tr("Kirim Peringatan", "Send Warning")}</button>
      </div>
    </form>
  `;
  openModal("adminActionModal");
}

async function submitAdminWarning(e, targetUserId, relatedPostId = "", reportId = "") {
  e.preventDefault();
  if (!isCurrentUserAdmin() || !SB) return;
  const severity = document.getElementById("adminWarnSeverity")?.value || "warning";
  const reason = (document.getElementById("adminWarnReason")?.value || "").trim();
  if (!reason) return;
  const target = SB_PROFILES.find((p) => p.id === targetUserId);
  const btn = e.target?.querySelector?.('button[type="submit"]');
  setButtonLoading(btn, true, tr("Mengirim...", "Sending..."));
  startGlobalLoading();
  try {
    const { error } = await SB.from("user_warnings").insert({
      user_id: targetUserId,
      admin_id: CURRENT_SESSION.user.id,
      severity,
      reason,
      related_post_id: relatedPostId || "",
    });
    if (error) throw error;

    const nextWarnCount = Math.max(0, Number(target?.warning_count || 0)) + 1;
    await SB.from("profiles").update({ warning_count: nextWarnCount }).eq("id", targetUserId);

    const sevTitle =
      severity === "final"
        ? tr("Peringatan Terakhir dari Admin credo*", "Final Warning from credo* Admin")
        : severity === "info"
          ? tr("Pengingat dari Admin credo*", "Reminder from credo* Admin")
          : tr("Peringatan Resmi dari Admin credo*", "Official Warning from credo* Admin");

    await pushNotification({
      targetUserId,
      type: "admin_warning",
      title: sevTitle,
      body: reason.slice(0, 180),
      refId: relatedPostId || "",
    });

    await logAdminAudit({
      action: "warn_user",
      targetUserId,
      targetType: "profile",
      targetId: targetUserId,
      reason,
      meta: { severity, related_post_id: relatedPostId || "" },
    });

    if (reportId) {
      await SB.from("reports")
        .update({ status: "resolved", admin_note: `Peringatan (${severity}): ${reason}`, resolved_at: new Date().toISOString(), resolved_by: CURRENT_SESSION.user.id })
        .eq("id", reportId);
    }

    closeModal("adminActionModal");
    await syncSupabaseData();
    toast(tr("Peringatan resmi berhasil dikirim ke pengguna!", "Official warning sent to user!"));
    renderApp();
  } catch (err) {
    setButtonLoading(btn, false);
    toast(friendlyErrorMessage(err, "Gagal mengirim peringatan. Pastikan admin_moderation.sql sudah dijalankan di Supabase.", "Failed to send warning. Ensure admin_moderation.sql is applied."));
  } finally {
    stopGlobalLoading();
  }
}

function openAdminBanModal(targetUserId, reportId = "") {
  if (!isCurrentUserAdmin()) return;
  const target = SB_PROFILES.find((p) => p.id === targetUserId);
  if (!target) {
    toast(tr("Pengguna tidak ditemukan.", "User not found."));
    return;
  }
  document.getElementById("adminActionModalTitle").textContent = tr("Blokir Akun Pengguna", "Suspend User Account");
  document.getElementById("adminActionModalSub").textContent = `${target.display_name || target.username} (@${(target.username || "").replace(/^@/, "")}) tidak akan bisa posting, komentar, atau berinteraksi.`;
  document.getElementById("adminActionModalBody").innerHTML = `
    <form class="modal-form" onsubmit="submitAdminBanToggle(event, '${esc(targetUserId)}', true, '${esc(reportId)}')">
      <div class="field">
        <label for="adminBanReason">${tr("Alasan Pemblokiran", "Suspension Reason")}</label>
        <textarea id="adminBanReason" rows="3" required placeholder="${tr("Contoh: Spam berulang setelah peringatan terakhir / pelecehan / akun palsu.", "Example: Repeated spam after final warning / harassment / impersonation.")}"></textarea>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-ghost" onclick="closeModal('adminActionModal')">${tr("Batal", "Cancel")}</button>
        <button type="submit" class="btn-danger-solid" style="padding:9px 15px;">${tr("Konfirmasi Blokir", "Confirm Ban")}</button>
      </div>
    </form>
  `;
  openModal("adminActionModal");
}

async function submitAdminBanToggle(e, targetUserId, shouldBan, reportId = "") {
  if (e) e.preventDefault();
  if (!isCurrentUserAdmin() || !SB) return;
  const reason = shouldBan
    ? (document.getElementById("adminBanReason")?.value || "").trim()
    : tr("Pemblokiran dicabut oleh Admin.", "Suspension lifted by Admin.");
  if (shouldBan && !reason) return;
  const btn = e?.target?.querySelector?.('button[type="submit"]');
  if (btn) setButtonLoading(btn, true, tr("Memproses...", "Processing..."));
  startGlobalLoading();
  try {
    const payload = shouldBan
      ? { is_banned: true, banned_reason: reason, banned_at: new Date().toISOString() }
      : { is_banned: false, banned_reason: "", banned_at: null };
    const { error } = await SB.from("profiles").update(payload).eq("id", targetUserId);
    if (error) throw error;

    await pushNotification({
      targetUserId,
      type: shouldBan ? "admin_warning" : "admin_notice",
      title: shouldBan
        ? tr("Akun kamu telah diblokir oleh Admin credo*", "Your account has been suspended by credo* Admin")
        : tr("Pemblokiran akunmu telah dibuka oleh Admin credo*", "Your account suspension has been lifted by credo* Admin"),
      body: reason.slice(0, 180),
      refId: "",
    });

    await logAdminAudit({
      action: shouldBan ? "ban_user" : "unban_user",
      targetUserId,
      targetType: "profile",
      targetId: targetUserId,
      reason,
    });

    if (reportId && shouldBan) {
      await SB.from("reports")
        .update({ status: "resolved", admin_note: `User diblokir: ${reason}`, resolved_at: new Date().toISOString(), resolved_by: CURRENT_SESSION.user.id })
        .eq("id", reportId);
    }

    closeModal("adminActionModal");
    await syncSupabaseData();
    toast(shouldBan ? tr("Akun pengguna berhasil diblokir.", "User account suspended.") : tr("Pemblokiran akun berhasil dibuka.", "User account unbanned."));
    renderApp();
  } catch (err) {
    if (btn) setButtonLoading(btn, false);
    toast(friendlyErrorMessage(err, "Gagal memperbarui status blokir. Pastikan admin_moderation.sql sudah dijalankan di Supabase.", "Failed to update ban status. Ensure admin_moderation.sql is applied."));
  } finally {
    stopGlobalLoading();
  }
}

function adminQuickUnbanUser(targetUserId) {
  if (!isCurrentUserAdmin()) return;
  openConfirmActionModal({
    title: tr("Buka Blokir Akun?", "Unban Account?"),
    subtitle: tr("Pengguna akan dapat kembali memposting, berkomentar, dan berinteraksi.", "The user will be able to post, comment, and interact again."),
    message: tr("Yakin ingin membuka blokir akun pengguna ini?", "Are you sure you want to lift this user's suspension?"),
    confirmLabel: tr("Ya, Buka Blokir", "Yes, Unban"),
    danger: false,
    onConfirm: () => submitAdminBanToggle(null, targetUserId, false, ""),
  });
}

async function adminUpdateReportStatus(reportId, nextStatus) {
  if (!isCurrentUserAdmin() || !SB || !reportId) return;
  startGlobalLoading();
  try {
    const payload =
      nextStatus === "open"
        ? { status: "open", resolved_at: null, resolved_by: null }
        : { status: nextStatus, resolved_at: new Date().toISOString(), resolved_by: CURRENT_SESSION.user.id };
    const { error } = await SB.from("reports").update(payload).eq("id", reportId);
    if (error) throw error;
    await logAdminAudit({
      action: nextStatus === "dismissed" ? "dismiss_report" : "resolve_report",
      targetType: "report",
      targetId: reportId,
      reason: `Status laporan diubah ke ${nextStatus}`,
    });
    await syncSupabaseData();
    toast(tr("Status laporan diperbarui.", "Report status updated."));
    renderApp();
  } catch (err) {
    toast(friendlyErrorMessage(err, "Gagal memperbarui status laporan.", "Failed to update report status."));
  } finally {
    stopGlobalLoading();
  }
}

window.addEventListener("hashchange", () => {
  if (window.location.hash && window.location.hash.startsWith("#karya-")) {
    const pid = window.location.hash.replace(/^#karya-/, "").trim();
    if (pid) openSinglePostView(pid);
  }
});

bootstrap();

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
  arrowRight: `<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  lock: `<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  flag: `<svg viewBox="0 0 24 24"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
  check: `<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  download: `<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  external: `<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  book: `<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  edit: `<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
  zap: `<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  users: `<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  mail: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>`,
  globe: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a13 13 0 0 1 0 18 13 13 0 0 1 0-18z"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  award: `<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  upload: `<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
};

let STATE = null;

const UI = {
  tab: "home", // home | diary | community | profile
  homeFilter: "semua", // semua | get_help | teman_serupa
  quickOpen: false,
  expandedPosts: new Set(),
  openComments: new Set(),
  profileSubTab: "showcase", // showcase | sertifikat | logs
  activeShowcaseId: null, // Step 2 category id
  communityTab: "lomba", // lomba | get_help | guild
  searchFilter: "all", // all | users | competitions | guilds
  authMode: "login", // login | signup
  createStep: "choose", // choose | story | portfolio
  uploadedMedia: null,
  uploadedTechFiles: [],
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

function getStreakMeta(days) {
  const tiers = STATE?.streak_tiers || [];
  for (const t of tiers) {
    if (days >= t.min) return t;
  }
  return { min: 0, color: "#52525B", name: "Pemula", label: "< 3 hari" };
}

function renderAvatar(initials, streak, sizeClass = "avatar-sm") {
  const meta = getStreakMeta(streak);
  const electric = streak >= 150 ? "electric" : "";
  return `
    <div class="avatar-ring ${sizeClass} ${electric}" style="--ring-color:${meta.color}" title="Streak ${streak} hari (${meta.name})">
      <div class="avatar-core">${esc(initials)}</div>
    </div>
  `;
}

function renderTitleBadge(titleObj) {
  if (!titleObj) return "";
  const rarity = (titleObj.rarity || "bronze").toLowerCase();
  return `<span class="title-badge rarity-${esc(rarity)}"><span class="title-dot"></span>${esc(titleObj.name)}</span>`;
}

function toast(msg) {
  const box = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2600);
}

async function api(url, options = {}) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Terjadi kesalahan.");
  }
  return data;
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
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("open");
  if (id === "searchModal") {
    renderSearchResults();
    setTimeout(() => document.getElementById("globalSearchInput")?.focus(), 40);
  } else if (id === "streakModal") {
    renderStreakModal();
  }
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove("open");
}

function backdropClose(event, id) {
  if (event.target.id === id) closeModal(id);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
  } else if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
    e.preventDefault();
    openModal("searchModal");
  }
});

/* ==================== HEADER & SIDEBAR SYNC ==================== */
function renderChrome() {
  if (!STATE) return;
  const u = STATE.user;
  const meta = getStreakMeta(u.streak);
  const pill = document.getElementById("headerStreakText");
  pill.innerHTML = `🔥 ${u.streak} · Lv ${u.level}`;
  document.getElementById("headerStreakPill").style.borderColor = meta.color;

  const authLabel = document.getElementById("headerAuthLabel");
  authLabel.textContent = STATE.auth?.logged_in ? u.name.split(" ")[0] : "Masuk";

  // Update active nav indicators
  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === UI.tab);
  });

  // Sidebar Mini Card
  const mini = document.getElementById("sidebarMiniCard");
  if (mini) {
    const pct = Math.min(100, Math.round((u.xp / u.xp_next) * 100));
    mini.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
        ${renderAvatar(u.avatar, u.streak, "avatar-sm")}
        <div style="min-width:0;">
          <div style="font-weight:700;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(u.name)}</div>
          <div style="font-size:12px;color:var(--text-muted);">${esc(u.handle)}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-secondary);margin-bottom:5px;">
        <span>Level ${u.level}</span>
        <span>${u.xp} / ${u.xp_next} XP</span>
      </div>
      <div style="height:6px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;">
        <div style="height:100%;width:${pct}%;background:#D4FF33;border-radius:999px;"></div>
      </div>
    `;
  }
}

function switchTab(tab) {
  UI.tab = tab;
  if (tab !== "profile") {
    // Keep showcase state smooth when navigating away or reset as needed
  }
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderApp() {
  renderChrome();
  const root = document.getElementById("mainContent");
  if (!STATE) return;

  if (UI.tab === "home") root.innerHTML = renderHome();
  else if (UI.tab === "diary") root.innerHTML = renderDiary();
  else if (UI.tab === "community") root.innerHTML = renderCommunity();
  else if (UI.tab === "profile") root.innerHTML = renderProfile();

  hydrateIcons();
  if (UI.tab === "diary") {
    const stream = document.getElementById("diaryStream");
    if (stream) stream.scrollTop = stream.scrollHeight;
  }
}

/* ==================== 1. BERANDA (HOME) ==================== */
function renderHome() {
  const u = STATE.user;
  const pillsHtml = STATE.daily_pills
    .map(
      (p) => `
      <button class="daily-pill-btn" onclick="logDailyPill('${p.id}')">
        ${icon(p.icon || "zap")}
        <span>${esc(p.label)}</span>
        <span class="pill-xp">+${p.xp} XP</span>
      </button>
    `
    )
    .join("");

  const showcaseOpts = STATE.showcase
    .map((s) => `<option value="${s.id}">${esc(s.title)}</option>`)
    .join("");

  let posts = STATE.posts;
  if (UI.homeFilter === "get_help") {
    posts = posts.filter((p) => p.is_get_help);
  } else if (UI.homeFilter === "teman_serupa") {
    posts = posts.filter((p) => p.is_similar);
  }

  const feedHtml = posts.length
    ? posts.map((p) => renderStoryCard(p)).join("")
    : `<div class="card"><p class="muted-sub">Belum ada cerita di filter ini. Yuk bagikan progresmu duluan!</p></div>`;

  return `
    <section class="section-hero">
      <h1>Progres kecil, cerita besar.</h1>
      <p>Catat langkah harianmu tanpa tekanan CV kaku. Satu aksi kecil hari ini tetap berarti.</p>
    </section>

    <div class="daily-pills-scroll" aria-label="Log Harian Cepat">
      ${pillsHtml}
    </div>

    <div class="card quick-composer">
      <div class="quick-trigger-row">
        ${renderAvatar(u.avatar, u.streak, "avatar-sm")}
        <input
          type="text"
          class="quick-input"
          id="quickStatusInput"
          placeholder="Ada cerita hari ini?"
          onfocus="openQuickComposer()"
        />
      </div>
      ${
        UI.quickOpen
          ? `
        <form class="quick-expanded" onsubmit="submitQuickStory(event)">
          <textarea id="quickStoryText" rows="3" class="quick-input" placeholder="Ceritain progres kecil, kendala belajar, atau insight hari ini..." required></textarea>
          <div class="quick-expanded-bar">
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <label class="check-chip">
                <input type="checkbox" id="quickGetHelp" />
                <span>Tandai Get Help</span>
              </label>
              <select id="quickShowcaseLink" class="quick-input" style="padding:6px 10px;font-size:12.5px;width:auto;">
                <option value="">Tanpa kartu showcase</option>
                ${showcaseOpts}
              </select>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn-ghost" onclick="closeQuickComposer()">Batal</button>
              <button type="submit" class="btn-lime">Bagikan (+20 XP)</button>
            </div>
          </div>
        </form>
      `
          : ""
      }
    </div>

    <div class="filter-row">
      <button class="filter-pill ${UI.homeFilter === "semua" ? "active" : ""}" onclick="setHomeFilter('semua')">Semua Cerita</button>
      <button class="filter-pill ${UI.homeFilter === "get_help" ? "active" : ""}" onclick="setHomeFilter('get_help')">Get Help</button>
      <button class="filter-pill ${UI.homeFilter === "teman_serupa" ? "active" : ""}" onclick="setHomeFilter('teman_serupa')">Teman Serupa</button>
    </div>

    <div class="feed-list">
      ${feedHtml}
    </div>
  `;
}

function renderStoryCard(p) {
  const expanded = UI.expandedPosts.has(p.id);
  const needsTruncate = p.content.length > 220;
  const displayContent = needsTruncate && !expanded ? p.content.slice(0, 220).trimEnd() + "..." : p.content;
  const commentsOpen = UI.openComments.has(p.id);

  return `
    <article class="card story-card">
      <div class="story-header">
        <div class="story-author-wrap">
          ${renderAvatar(p.avatar || "CR", p.streak || 3, "avatar-sm")}
          <div class="author-meta">
            <div class="author-line">
              <span class="author-name">${esc(p.author)}</span>
              <span class="author-handle">${esc(p.handle)}</span>
              <span class="post-time">· ${esc(p.time)}</span>
              ${p.is_get_help ? `<span class="lime-pill">Get Help</span>` : ""}
            </div>
            <div class="badges-inline">
              ${renderTitleBadge(p.pro_title)}
              ${renderTitleBadge(p.life_title)}
            </div>
          </div>
        </div>
        <button class="icon-btn" title="Validasi Anonim" onclick="openFlagModal('post', '${p.id}', '${esc(p.author)}')" aria-label="Validasi Anonim">
          ${icon("flag")}
        </button>
      </div>

      <p class="story-body">
        ${esc(displayContent)}
        ${
          needsTruncate
            ? `<button class="read-more-btn" onclick="toggleReadMore('${p.id}')">${expanded ? "Ringkas" : "Selengkapnya"}</button>`
            : ""
        }
      </p>

      ${
        p.showcase_ref
          ? `
        <button class="showcase-preview-link" onclick="jumpToShowcaseItem('${p.showcase_ref.showcase_id}', '${p.showcase_ref.item_id}')">
          <img class="showcase-preview-thumb" src="${esc(p.showcase_ref.thumb)}" alt="${esc(p.showcase_ref.title)}" />
          <div class="showcase-preview-info">
            <div class="showcase-preview-title">${esc(p.showcase_ref.title)}</div>
            <div class="showcase-preview-sub">${esc(p.showcase_ref.subtitle)}</div>
          </div>
          ${icon("arrowRight")}
        </button>
      `
          : ""
      }

      <div class="story-actions">
        <div class="action-group">
          <button class="action-btn ${p.liked ? "liked" : ""}" onclick="toggleLike('${p.id}')">
            ${icon("heart")}
            <span>${p.likes}</span>
          </button>
          <button class="action-btn" onclick="toggleComments('${p.id}')">
            ${icon("message")}
            <span>${(p.comments || []).length}</span>
          </button>
          <button class="action-btn" onclick="shareStory('${p.id}')">
            ${icon("share")}
            <span>Bagikan</span>
          </button>
        </div>
        ${
          p.is_get_help
            ? `<button class="btn-ghost" style="padding:5px 10px;font-size:12px;" onclick="switchTab('community'); setCommunityTab('get_help');">Bantu Misi →</button>`
            : ""
        }
      </div>

      ${
        commentsOpen
          ? `
        <div class="comment-drawer">
          ${
            (p.comments || []).length
              ? p.comments
                  .map(
                    (c) => `
                  <div class="comment-item">
                    <strong>${esc(c.author)}</strong> <span class="post-time">${esc(c.handle)} · ${esc(c.time)}</span>
                    <div style="margin-top:2px;">${esc(c.text)}</div>
                  </div>
                `
                  )
                  .join("")
              : `<div class="muted-sub">Belum ada komentar. Jadilah yang pertama menyapa!</div>`
          }
          <form class="comment-form" onsubmit="submitComment(event, '${p.id}')">
            <input type="text" id="commentInput_${p.id}" placeholder="Tulis dukungan atau masukan..." required />
            <button type="submit" class="btn-lime" style="padding:8px 12px;">Kirim</button>
          </form>
        </div>
      `
          : ""
      }
    </article>
  `;
}

function openQuickComposer() {
  if (!UI.quickOpen) {
    UI.quickOpen = true;
    renderApp();
    setTimeout(() => document.getElementById("quickStoryText")?.focus(), 30);
  }
}

function closeQuickComposer() {
  UI.quickOpen = false;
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

async function logDailyPill(pillId) {
  try {
    const res = await api("/api/daily-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pill_id: pillId }),
    });
    STATE = res.state;
    toast(res.message);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

async function submitQuickStory(e) {
  e.preventDefault();
  const content = document.getElementById("quickStoryText").value.trim();
  const isGetHelp = document.getElementById("quickGetHelp").checked;
  const showcaseId = document.getElementById("quickShowcaseLink").value || null;
  try {
    const res = await api("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, is_get_help: isGetHelp, showcase_id: showcaseId }),
    });
    STATE = res.state;
    UI.quickOpen = false;
    toast(res.message);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

async function toggleLike(postId) {
  try {
    const res = await api(`/api/posts/${postId}/like`, { method: "POST" });
    STATE = res.state;
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

async function submitComment(e, postId) {
  e.preventDefault();
  const input = document.getElementById(`commentInput_${postId}`);
  const text = input.value.trim();
  if (!text) return;
  try {
    const res = await api(`/api/posts/${postId}/comment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    STATE = res.state;
    UI.openComments.add(postId);
    toast(res.message);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

function shareStory(postId) {
  const url = `${window.location.origin}/#cerita-${postId}`;
  navigator.clipboard?.writeText(url).catch(() => {});
  toast("Tautan cerita disalin ke papan klip!");
}

/* ==================== 2. PROFIL & 3-STEP SHOWCASE ==================== */
function renderProfile() {
  const u = STATE.user;
  const streakMeta = getStreakMeta(u.streak);

  let subContent = "";
  if (UI.profileSubTab === "showcase") {
    subContent = renderShowcaseFlow();
  } else if (UI.profileSubTab === "sertifikat") {
    subContent = `
      <div class="cert-list">
        ${STATE.certificates
          .map(
            (c) => `
          <div class="cert-item">
            <div>
              <div style="font-weight:700;font-size:14.5px;">${esc(c.title)}</div>
              <div class="muted-sub">${esc(c.issuer)} · ${esc(c.date)} · ID: <span style="font-family:'JetBrains Mono',monospace;">${esc(c.credential_id)}</span></div>
            </div>
            <span class="title-badge rarity-silver">${icon("award")} Terverifikasi</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  } else {
    subContent = `
      <div class="log-timeline">
        ${STATE.daily_logs
          .map(
            (l) => `
          <div class="log-item">
            <div>
              <div style="font-weight:600;font-size:14px;">${esc(l.activity)}</div>
              <div class="muted-sub">${esc(l.time)} · ${esc(l.tag || "Log")}</div>
            </div>
            <span class="lime-pill">+${l.xp} XP</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  return `
    <section class="card profile-hero">
      <div class="profile-top-row">
        <div class="profile-identity">
          ${renderAvatar(u.avatar, u.streak, "avatar-lg")}
          <div>
            <h1 class="profile-name">${esc(u.name)}</h1>
            <div class="profile-sub">${esc(u.handle)} · ${icon("mapPin")} ${esc(u.city)}</div>
            <div class="badges-inline" style="margin-top:8px;">
              ${renderTitleBadge(u.pro_title)}
              ${renderTitleBadge(u.life_title)}
            </div>
          </div>
        </div>
        <button class="btn-ghost" onclick="openEditProfileModal()">
          ${icon("edit")}
          <span>Edit Profile</span>
        </button>
      </div>

      <p class="profile-bio">${esc(u.bio)}</p>

      <div class="chips-row">
        <a class="info-chip" href="mailto:${esc(u.email)}">${icon("mail")}<span>${esc(u.email)}</span></a>
        <a class="info-chip" href="https://${esc(u.website.replace(/^https?:\/\//, ''))}" target="_blank" rel="noopener">${icon("globe")}<span>${esc(u.website)}</span></a>
        <button class="info-chip" onclick="openModal('streakModal')" style="border-color:${streakMeta.color};">
          <span>🔥 ${u.streak} hari · ${esc(streakMeta.name)}</span>
        </button>
      </div>

      <div class="profile-stats">
        <strong>${u.works_count}</strong> karya · <strong>${u.certificates_count}</strong> sertifikat · <strong>${u.friends_count}</strong> teman
      </div>
    </section>

    <div class="filter-row">
      <button class="filter-pill ${UI.profileSubTab === "showcase" ? "active" : ""}" onclick="setProfileSubTab('showcase')">Showcase</button>
      <button class="filter-pill ${UI.profileSubTab === "sertifikat" ? "active" : ""}" onclick="setProfileSubTab('sertifikat')">Sertifikat</button>
      <button class="filter-pill ${UI.profileSubTab === "logs" ? "active" : ""}" onclick="setProfileSubTab('logs')">Daily Logs</button>
    </div>

    ${subContent}
  `;
}

function renderShowcaseFlow() {
  const activeSc = STATE.showcase.find((s) => s.id === UI.activeShowcaseId);
  if (!activeSc) {
    // Step 1: Flexible Bento Grid of Category Covers
    return `
      <div class="bento-grid">
        ${STATE.showcase
          .map(
            (sc) => `
          <button class="bento-card bento-${esc(sc.size || "1x1")}" onclick="openShowcaseCategory('${sc.id}')">
            <img src="${esc(sc.cover)}" alt="${esc(sc.title)}" />
            <div class="bento-overlay">
              <span class="bento-cat">${esc(sc.category)}</span>
              <div class="bento-title">
                <span>${esc(sc.title)} →</span>
              </div>
              <span class="bento-count">${sc.items.length} karya terdokumentasi</span>
            </div>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  // Step 2: List of Portfolio Titles inside the clicked Category
  return `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
      <button class="btn-ghost" onclick="closeShowcaseCategory()">
        ${icon("arrowLeft")}
        <span>Semua Kategori</span>
      </button>
      <div style="font-weight:700;font-size:15px;">${esc(activeSc.title)} <span class="mono-tag">· ${activeSc.items.length} KARYA</span></div>
    </div>

    <div class="portfolio-list">
      ${activeSc.items
        .map(
          (item) => `
        <button class="portfolio-row-card" onclick="openPortfolioDetail('${activeSc.id}', '${item.id}')">
          <div style="min-width:0;">
            <div style="font-weight:700;font-size:15px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>${esc(item.title)}</span>
              ${item.verified ? `<span class="lime-pill">Terverifikasi</span>` : ""}
            </div>
            <div class="muted-sub" style="margin-top:4px;">${esc(item.caption)}</div>
            <div class="chips-row" style="margin-top:8px;">
              <span class="post-time">${esc(item.date)}</span>
              ${(item.files || []).map((f) => `<span class="file-ext-pill">.${esc(f.ext)}</span>`).join("")}
            </div>
          </div>
          ${icon("arrowRight")}
        </button>
      `
        )
        .join("")}
    </div>
  `;
}

function setProfileSubTab(tab) {
  UI.profileSubTab = tab;
  if (tab === "showcase") UI.activeShowcaseId = null;
  renderApp();
}

function openShowcaseCategory(scId) {
  UI.activeShowcaseId = scId;
  renderApp();
}

function closeShowcaseCategory() {
  UI.activeShowcaseId = null;
  renderApp();
}

function jumpToShowcaseItem(scId, itemId) {
  UI.tab = "profile";
  UI.profileSubTab = "showcase";
  UI.activeShowcaseId = scId;
  renderApp();
  openPortfolioDetail(scId, itemId);
}

// Step 3: Portfolio Detail Modal (Visual Photo/Video + Download Technical Files)
function openPortfolioDetail(scId, itemId) {
  const sc = STATE.showcase.find((s) => s.id === scId);
  const item = sc?.items.find((it) => it.id === itemId);
  if (!sc || !item) return;

  document.getElementById("pmCategoryTag").textContent = sc.title;
  document.getElementById("pmTitle").textContent = item.title;

  const media = item.media || { kind: "photo", url: sc.cover, label: item.title };
  let mediaHtml = "";
  if (media.kind === "video") {
    mediaHtml = `
      <div class="media-preview-box">
        <video src="${esc(media.url)}" controls playsinline></video>
      </div>
    `;
  } else {
    mediaHtml = `
      <div class="media-preview-box" style="position:relative;">
        <img src="${esc(media.url)}" alt="${esc(item.title)}" />
        ${
          media.kind === "video_sim"
            ? `<div style="position:absolute;bottom:10px;left:10px;" class="lime-pill">▶ Pratinjau Alur Interaktif</div>`
            : ""
        }
      </div>
    `;
  }

  const filesHtml = (item.files || []).length
    ? item.files
        .map((f) => {
          if (f.ext === "REPO" || (f.url && f.url.startsWith("http"))) {
            return `
              <div class="download-row">
                <div>
                  <span class="file-ext-pill">REPO</span>
                  <strong style="margin-left:8px;font-size:13.5px;">${esc(f.name)}</strong>
                </div>
                <a class="btn-ghost" href="${esc(f.url || "#")}" target="_blank" rel="noopener">
                  ${icon("external")}
                  <span>Buka Repo</span>
                </a>
              </div>
            `;
          }
          return `
            <div class="download-row">
              <div>
                <span class="file-ext-pill">.${esc(f.ext)}</span>
                <strong style="margin-left:8px;font-size:13.5px;">${esc(f.name)}</strong>
                <span class="post-time" style="margin-left:6px;">(${esc(f.size)})</span>
              </div>
              <a class="btn-lime" style="padding:7px 12px;font-size:12.5px;" href="#" onclick="return handleStaticDownload(event, '${f.id}', '${esc(f.name)}')" download="${esc(f.name)}">
                ${icon("download")}
                <span>Unduh</span>
              </a>
            </div>
          `;
        })
        .join("")
    : `<p class="muted-sub">Belum ada lampiran teknis tambahan.</p>`;

  document.getElementById("portfolioModalBody").innerHTML = `
    ${mediaHtml}
    <p style="font-size:14px;line-height:1.55;margin:0 0 8px;">${esc(item.caption)}</p>
    <div class="chips-row" style="margin-bottom:14px;">
      <span class="info-chip">${esc(item.date)}</span>
      <span class="info-chip">♥ ${item.likes} apresiasi</span>
      <button class="info-chip" onclick="openFlagModal('item', '${item.id}', '${esc(item.title)}')">
        ${icon("flag")} <span>Validasi Anonim</span>
      </button>
    </div>
    <span class="mono-tag">LAMPIRAN TEKNIS &amp; SUMBER</span>
    <div class="download-list">${filesHtml}</div>
  `;

  openModal("portfolioModal");
  hydrateIcons();
}

/* ==================== UNIFIED EDIT PROFILE MODAL ==================== */
function openEditProfileModal() {
  const u = STATE.user;
  document.getElementById("epName").value = u.name;
  document.getElementById("epHandle").value = u.handle;
  document.getElementById("epCity").value = u.city || "";
  document.getElementById("epEmail").value = u.email || "";
  document.getElementById("epWebsite").value = u.website || "";
  document.getElementById("epBio").value = u.bio || "";
  updateBioCounter();

  const proOpts = STATE.titles
    .filter((t) => t.type === "pro" || t.type === "special")
    .map((t) => `<option value="${t.id}" ${t.id === u.pro_title_id ? "selected" : ""}>${esc(t.name)} [${t.rarity.toUpperCase()}]</option>`)
    .join("");
  const lifeOpts = STATE.titles
    .filter((t) => t.type === "life")
    .map((t) => `<option value="${t.id}" ${t.id === u.life_title_id ? "selected" : ""}>${esc(t.name)} [${t.rarity.toUpperCase()}]</option>`)
    .join("");

  document.getElementById("epProTitle").innerHTML = proOpts;
  document.getElementById("epLifeTitle").innerHTML = lifeOpts;
  openModal("editProfileModal");
}

function updateBioCounter() {
  const bio = document.getElementById("epBio")?.value || "";
  const counter = document.getElementById("epBioCounter");
  if (counter) counter.textContent = `${bio.length}/120`;
}

async function submitEditProfile(e) {
  e.preventDefault();
  const payload = {
    name: document.getElementById("epName").value,
    handle: document.getElementById("epHandle").value,
    city: document.getElementById("epCity").value,
    email: document.getElementById("epEmail").value,
    website: document.getElementById("epWebsite").value,
    bio: document.getElementById("epBio").value,
    pro_title_id: document.getElementById("epProTitle").value,
    life_title_id: document.getElementById("epLifeTitle").value,
  };
  try {
    const res = await api("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    STATE = res.state;
    closeModal("editProfileModal");
    toast(res.message);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

/* ==================== 3. AI DIARY (PRIVATE) ==================== */
function renderDiary() {
  const d = STATE.diary;
  const msgsHtml = d.messages
    .map(
      (m) => `
      <div class="chat-bubble ${m.sender === "user" ? "chat-user" : "chat-ai"}">
        <div class="chat-meta">${m.sender === "user" ? esc(STATE.user.name.split(" ")[0]) : "credo* AI"} · ${esc(m.time || "")}</div>
        <div>${esc(m.text)}</div>
      </div>
    `
    )
    .join("");

  const draftHtml = d.draft
    ? `
      <div class="ai-draft-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="mono-tag">AUTO-DRAFT PORTOFOLIO · ${esc(d.draft.showcase_title)}</span>
          <span class="lime-pill">+40 XP</span>
        </div>
        <div style="font-weight:800;font-size:16px;">${esc(d.draft.title)}</div>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">${esc(d.draft.caption)}</p>
        <div class="chips-row">
          ${(d.draft.tags || []).map((t) => `<span class="file-ext-pill">#${esc(t)}</span>`).join("")}
        </div>
        <div style="margin-top:4px;">
          <button class="btn-lime" onclick="openDraftModal()">Tinjau &amp; simpan draf</button>
        </div>
      </div>
    `
    : "";

  return `
    <section class="section-hero">
      <div class="privacy-badge">
        ${icon("lock")}
        <span>Hanya kamu &amp; AI</span>
      </div>
      <h1>Cerita dulu. Karya kemudian.</h1>
      <p>Ruang privat buat ngobrolin progres belajarmu hari ini, lalu AI bantu sulap jadi draf Showcase.</p>
    </section>

    <div class="card">
      <div class="diary-stream" id="diaryStream">
        ${msgsHtml}
      </div>

      ${draftHtml}

      <div class="prompt-chips">
        <button class="prompt-chip" onclick="fillDiaryPrompt('Hari ini aku beres ngerjain wireframe aplikasi catatan keuangan dan ngetes ke 2 teman.')">Wireframe UI/UX</button>
        <button class="prompt-chip" onclick="fillDiaryPrompt('Baru selesai nulis query SQL buat agregasi sensor kualitas udara kampus.')">Query SQL Data</button>
        <button class="prompt-chip" onclick="fillDiaryPrompt('Pagi ini berhasil lari 5K santai tanpa berhenti sebelum kuliah.')">Lari Pagi 5K</button>
      </div>

      <form class="diary-input-row" onsubmit="submitDiaryChat(event)">
        <input type="text" id="diaryInput" placeholder="Ceritain progres atau hal baru yang kamu pelajari hari ini..." required />
        <button type="submit" class="btn-lime">Kirim</button>
      </form>
    </div>
  `;
}

function fillDiaryPrompt(text) {
  const input = document.getElementById("diaryInput");
  if (input) {
    input.value = text;
    input.focus();
  }
}

async function submitDiaryChat(e) {
  e.preventDefault();
  const input = document.getElementById("diaryInput");
  const text = input.value.trim();
  if (!text) return;
  try {
    const res = await api("/api/diary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    STATE = res.state;
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

function openDraftModal() {
  const draft = STATE.diary?.draft;
  if (!draft) return;
  document.getElementById("dfTitle").value = draft.title;
  document.getElementById("dfCaption").value = draft.caption;
  document.getElementById("dfShowcase").innerHTML = STATE.showcase
    .map((s) => `<option value="${s.id}" ${s.id === draft.showcase_id ? "selected" : ""}>${esc(s.title)}</option>`)
    .join("");
  openModal("draftModal");
}

async function submitSaveDraft(e) {
  e.preventDefault();
  try {
    const res = await api("/api/diary/save-draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: document.getElementById("dfTitle").value,
        showcase_id: document.getElementById("dfShowcase").value,
        caption: document.getElementById("dfCaption").value,
      }),
    });
    STATE = res.state;
    closeModal("draftModal");
    toast(res.message);
    UI.tab = "profile";
    UI.profileSubTab = "showcase";
    UI.activeShowcaseId = res.showcase_id;
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

/* ==================== 4. KOMUNITAS, GET HELP & LOMBA ==================== */
function renderCommunity() {
  const featured = STATE.competitions.find((c) => c.featured) || STATE.competitions[0];
  const others = STATE.competitions.filter((c) => c.id !== featured.id);

  let bodyHtml = "";
  if (UI.communityTab === "lomba") {
    bodyHtml = `
      <div class="card featured-comp">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="lime-pill">Lomba Unggulan</span>
          <span class="comp-countdown">⏳ ${esc(featured.countdown)}</span>
        </div>
        <h2 style="margin:4px 0 6px;font-size:1.45rem;">${esc(featured.title)}</h2>
        <div class="muted-sub" style="margin-bottom:10px;">${esc(featured.organizer)} · ${featured.participants} peserta</div>
        <p style="font-size:14px;line-height:1.55;margin:0 0 12px;">${esc(featured.desc)}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="mono-tag">Hadiah Gelar:</span>
            ${renderTitleBadge(featured.reward_title)}
          </div>
          <button class="btn-lime" onclick="openCompetitionModal('${featured.id}')">Lihat tantangan</button>
        </div>
      </div>

      <div class="community-grid">
        ${others
          .map(
            (c) => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;">
              <div>
                <div style="font-weight:800;font-size:15.5px;">${esc(c.title)}</div>
                <div class="muted-sub">${esc(c.organizer)} · ⏳ ${esc(c.countdown)} · ${c.participants} peserta</div>
              </div>
              <button class="btn-ghost" onclick="openCompetitionModal('${c.id}')">Lihat tantangan</button>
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
    bodyHtml = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
        <div>
          <h2 style="margin:0;font-size:1.15rem;">Cari teman satu misi</h2>
          <p class="muted-sub">Bantu proyek teman atau ajak kolaborator sesuai keahlianmu.</p>
        </div>
        <button class="btn-lime" onclick="openModal('helpCreateModal')">+ Buat Misi</button>
      </div>

      <div class="community-grid">
        ${STATE.help_requests
          .map(
            (h) => `
          <div class="card">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="display:flex;align-items:center;gap:10px;">
                ${renderAvatar(h.avatar, h.streak, "avatar-sm")}
                <div>
                  <div style="font-weight:700;font-size:14.5px;">${esc(h.title)}</div>
                  <div class="muted-sub">${esc(h.author)} · ${esc(h.guild)}</div>
                </div>
              </div>
              <span class="lime-pill">+${h.xp_reward} XP</span>
            </div>

            <p style="font-size:13.5px;line-height:1.5;margin:11px 0;">${esc(h.problem)}</p>

            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
              <div class="chips-row">
                <span class="file-ext-pill">Dicari: ${esc(h.need_role)}</span>
                <span class="info-chip">${h.helpers_count} relawan · ${h.verified_votes || 0} validasi</span>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="icon-btn" title="Validasi Anonim" onclick="openFlagModal('help', '${h.id}', '${esc(h.title)}')">
                  ${icon("flag")}
                </button>
                <button class="btn-ghost ${h.helped_by_me ? "active-state" : ""}" onclick="toggleHelp('${h.id}')">
                  ${h.helped_by_me ? "✓ Terlibat" : "Bantu Misi"}
                </button>
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  } else {
    bodyHtml = `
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
            <button class="btn-ghost ${g.joined ? "active-state" : ""}" onclick="toggleGuild('${g.id}')">
              ${g.joined ? "✓ Sudah Gabung" : "Gabung Guild (+15 XP)"}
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
      <p>Ikuti lomba berhadiah gelar spesial, temukan teman kolaborasi, dan bergabung ke Guild mahasiswa.</p>
    </section>

    <div class="filter-row">
      <button class="filter-pill ${UI.communityTab === "lomba" ? "active" : ""}" onclick="setCommunityTab('lomba')">Lomba Berhadiah</button>
      <button class="filter-pill ${UI.communityTab === "get_help" ? "active" : ""}" onclick="setCommunityTab('get_help')">Get Help</button>
      <button class="filter-pill ${UI.communityTab === "guild" ? "active" : ""}" onclick="setCommunityTab('guild')">Guild</button>
    </div>

    ${bodyHtml}
  `;
}

function setCommunityTab(t) {
  UI.communityTab = t;
  renderApp();
}

function openCompetitionModal(compId) {
  const c = STATE.competitions.find((x) => x.id === compId);
  if (!c) return;
  document.getElementById("compModalTitle").textContent = c.title;
  document.getElementById("compModalBody").innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
      <span class="comp-countdown">⏳ ${esc(c.countdown)}</span>
      ${renderTitleBadge(c.reward_title)}
      <span class="lime-pill">+${c.xp_bonus} XP</span>
    </div>
    <p style="font-size:14px;line-height:1.55;margin:0 0 12px;">${esc(c.desc)}</p>
    <span class="mono-tag">SYARAT PENILAIAN</span>
    <ul style="margin:8px 0 16px;padding-left:18px;font-size:13.5px;color:var(--text-secondary);line-height:1.6;">
      ${(c.criteria || []).map((cr) => `<li>${esc(cr)}</li>`).join("")}
    </ul>
    <div class="modal-actions">
      <button class="btn-ghost" onclick="openFlagModal('competition', '${c.id}', '${esc(c.title)}')">${icon("flag")} Validasi Anonim</button>
      <button class="btn-lime" onclick="joinCompetition('${c.id}')">
        ${c.joined ? "✓ Sudah Terdaftar" : `Ikuti Tantangan (+${c.xp_bonus} XP)`}
      </button>
    </div>
  `;
  openModal("competitionModal");
  hydrateIcons();
}

async function joinCompetition(compId) {
  try {
    const res = await api("/api/community/join-competition", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comp_id: compId }),
    });
    STATE = res.state;
    toast(res.message);
    openCompetitionModal(compId);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

async function toggleHelp(helpId) {
  try {
    const res = await api("/api/community/help", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ help_id: helpId }),
    });
    STATE = res.state;
    toast(res.message);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

async function submitHelpRequest(e) {
  e.preventDefault();
  try {
    const res = await api("/api/community/help-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: document.getElementById("hcTitle").value,
        need_role: document.getElementById("hcRole").value,
        problem: document.getElementById("hcProblem").value,
      }),
    });
    STATE = res.state;
    closeModal("helpCreateModal");
    toast(res.message);
    UI.tab = "community";
    UI.communityTab = "get_help";
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

async function toggleGuild(guildId) {
  try {
    const res = await api("/api/community/guild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guild_id: guildId }),
    });
    STATE = res.state;
    toast(res.message);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

/* ==================== ANONYMOUS FLAGGING / VALIDATION ==================== */
function openFlagModal(targetType, targetId, targetLabel) {
  document.getElementById("flagModalBody").innerHTML = `
    <p class="muted-sub" style="margin-bottom:12px;">Target: <strong>${esc(targetLabel)}</strong></p>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
      <button class="btn-lime" onclick="submitAnonymousFlag('${targetType}', '${targetId}', 'verify', 'Karya & sumber terverifikasi asli')">
        ${icon("check")}
        <span>Konfirmasi Karya Valid &amp; Asli (+5 XP)</span>
      </button>
    </div>
    <div class="divider-line">atau tandai untuk tinjauan</div>
    <form onsubmit="submitAnonymousFlagForm(event, '${targetType}', '${targetId}')" class="modal-form">
      <div class="field">
        <label for="flagReason">Alasan Validasi Anonim</label>
        <select id="flagReason">
          <option value="Klaim belum disertai bukti file/repo">Klaim belum disertai bukti file/repo</option>
          <option value="Sumber karya perlu atribusi ulang">Sumber karya perlu atribusi ulang</option>
          <option value="Konten duplikat atau spam">Konten duplikat atau spam</option>
        </select>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn-ghost" onclick="closeModal('flagModal')">Batal</button>
        <button type="submit" class="btn-ghost" style="border-color:#EF4444;">Kirim Flag Anonim</button>
      </div>
    </form>
  `;
  openModal("flagModal");
  hydrateIcons();
}

async function submitAnonymousFlag(targetType, targetId, action, reason) {
  try {
    const res = await api("/api/community/flag", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target_type: targetType, target_id: targetId, action, reason }),
    });
    STATE = res.state;
    closeModal("flagModal");
    toast(res.message);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

function submitAnonymousFlagForm(e, targetType, targetId) {
  e.preventDefault();
  const reason = document.getElementById("flagReason").value;
  submitAnonymousFlag(targetType, targetId, "flag", reason);
}

/* ==================== 5. CENTER "+" ACTION MODAL ("Buat sesuatu") ==================== */
function openCreateModal(initialStep = "choose") {
  UI.createStep = initialStep;
  UI.uploadedMedia = null;
  UI.uploadedTechFiles = [];
  renderCreateModal();
  openModal("createModal");
}

function renderCreateModal() {
  const body = document.getElementById("createModalBody");
  if (UI.createStep === "choose") {
    body.innerHTML = `
      <div class="create-choice-grid">
        <button class="choice-card" onclick="setCreateStep('story')">
          ${icon("edit")}
          <strong style="font-size:16px;">Tulis cerita</strong>
          <span class="muted-sub">Bagikan update singkat, refleksi belajar, atau minta saran di Beranda.</span>
        </button>
        <button class="choice-card" onclick="setCreateStep('portfolio')">
          ${icon("upload")}
          <strong style="font-size:16px;">Upload karya</strong>
          <span class="muted-sub">Unggah foto/video proyek dan file teknis (.ipynb, .zip, .sql, .pdf, repo).</span>
        </button>
      </div>
    `;
  } else if (UI.createStep === "story") {
    const scOpts = STATE.showcase.map((s) => `<option value="${s.id}">${esc(s.title)}</option>`).join("");
    body.innerHTML = `
      <form onsubmit="submitModalStory(event)" class="modal-form">
        <div class="field">
          <label for="msContent">Ceritamu hari ini</label>
          <textarea id="msContent" rows="4" placeholder="Apa yang lagi kamu kerjain atau pelajari?"></textarea>
        </div>
        <div class="field">
          <label for="msShowcase">Tautkan Kartu Showcase (opsional)</label>
          <select id="msShowcase">
            <option value="">Tanpa kartu showcase</option>
            ${scOpts}
          </select>
        </div>
        <label class="check-chip">
          <input type="checkbox" id="msHelp" />
          <span>Tandai sebagai Get Help (cari masukan/kolaborator)</span>
        </label>
        <div class="modal-actions">
          <button type="button" class="btn-ghost" onclick="setCreateStep('choose')">Kembali</button>
          <button type="submit" class="btn-lime">Terbitkan Cerita (+20 XP)</button>
        </div>
      </form>
    `;
  } else {
    const scOpts = STATE.showcase.map((s) => `<option value="${s.id}">${esc(s.title)}</option>`).join("");
    body.innerHTML = `
      <form onsubmit="submitPortfolioUpload(event)" class="modal-form">
        <div class="field">
          <label for="upTitle">Judul Karya</label>
          <input id="upTitle" type="text" placeholder="Contoh: Redesign Pembayaran Kantin Kampus" required />
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="upShowcase">Kategori Showcase</label>
            <select id="upShowcase" onchange="toggleNewCatField()">
              ${scOpts}
              <option value="__new__">+ Buat Kategori Baru</option>
            </select>
          </div>
          <div class="field" id="newCatWrap" style="display:none;">
            <label for="upNewCat">Nama Kategori Baru</label>
            <input id="upNewCat" type="text" placeholder="Contoh: Eksplorasi Motion" />
          </div>
        </div>
        <div class="field">
          <label for="upCaption">Cerita Singkat Proses</label>
          <textarea id="upCaption" rows="3" placeholder="Jelaskan apa yang kamu buat dan apa yang kamu pelajari..."></textarea>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="upMediaInput">Upload Media (JPG / PNG / MP4)</label>
            <input id="upMediaInput" type="file" accept=".jpg,.jpeg,.png,.mp4,.webm" onchange="handleMediaFileSelect(event)" />
            <div id="upMediaStatus" class="muted-sub"></div>
          </div>
          <div class="field">
            <label for="upTechInput">File Teknis (.ipynb, .zip, .sql, .pdf)</label>
            <input id="upTechInput" type="file" accept=".ipynb,.zip,.sql,.pdf" multiple onchange="handleTechFilesSelect(event)" />
            <div id="upTechStatus" class="muted-sub"></div>
          </div>
        </div>
        <div class="field">
          <label for="upRepoUrl">Link Repositori / Figma (opsional)</label>
          <input id="upRepoUrl" type="text" placeholder="github.com/username/project" />
        </div>
        <label class="check-chip">
          <input type="checkbox" id="upShareFeed" checked />
          <span>Sekaligus bagikan ke Beranda</span>
        </label>
        <div class="modal-actions">
          <button type="button" class="btn-ghost" onclick="setCreateStep('choose')">Kembali</button>
          <button type="submit" class="btn-lime">Simpan Karya (+50 XP)</button>
        </div>
      </form>
    `;
  }
  hydrateIcons();
}

function setCreateStep(step) {
  UI.createStep = step;
  renderCreateModal();
}

function toggleNewCatField() {
  const val = document.getElementById("upShowcase")?.value;
  const wrap = document.getElementById("newCatWrap");
  if (wrap) wrap.style.display = val === "__new__" ? "flex" : "none";
}

async function handleMediaFileSelect(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const fd = new FormData();
  fd.append("file", file);
  const status = document.getElementById("upMediaStatus");
  status.textContent = "Mengunggah media...";
  try {
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Upload gagal");
    UI.uploadedMedia = { kind: data.kind, url: data.url, label: data.name };
    status.textContent = `✓ ${data.name} (${data.size})`;
  } catch (err) {
    status.textContent = err.message;
  }
}

async function handleTechFilesSelect(e) {
  const files = Array.from(e.target.files || []);
  const status = document.getElementById("upTechStatus");
  status.textContent = `Mengunggah ${files.length} file...`;
  const uploaded = [];
  for (const f of files) {
    const fd = new FormData();
    fd.append("file", f);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) uploaded.push(data);
    } catch (_) {}
  }
  UI.uploadedTechFiles = uploaded;
  status.textContent = uploaded.length ? `✓ ${uploaded.map((x) => x.name).join(", ")}` : "Gagal mengunggah.";
}

async function submitModalStory(e) {
  e.preventDefault();
  try {
    const res = await api("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: document.getElementById("msContent").value,
        showcase_id: document.getElementById("msShowcase").value || null,
        is_get_help: document.getElementById("msHelp").checked,
      }),
    });
    STATE = res.state;
    closeModal("createModal");
    toast(res.message);
    UI.tab = "home";
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

async function submitPortfolioUpload(e) {
  e.preventDefault();
  try {
    const res = await api("/api/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: document.getElementById("upTitle").value,
        showcase_id: document.getElementById("upShowcase").value,
        new_category_title: document.getElementById("upNewCat")?.value || "",
        caption: document.getElementById("upCaption").value,
        media: UI.uploadedMedia,
        files: UI.uploadedTechFiles,
        repo_url: document.getElementById("upRepoUrl").value,
        share_to_feed: document.getElementById("upShareFeed").checked,
      }),
    });
    STATE = res.state;
    closeModal("createModal");
    toast(res.message);
    UI.tab = "profile";
    UI.profileSubTab = "showcase";
    UI.activeShowcaseId = res.showcase_id;
    renderApp();
  } catch (err) {
    toast(err.message);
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

  if (UI.searchFilter === "all" || UI.searchFilter === "users") {
    STATE.people
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.handle.toLowerCase().includes(q) || p.city.toLowerCase().includes(q))
      .forEach((p) => {
        rows.push(`
          <div class="search-result-row">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              ${renderAvatar(p.name.split(" ").map((x) => x[0]).join("").slice(0, 2), p.streak, "avatar-sm")}
              <div>
                <div style="font-weight:700;font-size:14px;">${esc(p.name)} <span class="post-time">${esc(p.handle)}</span></div>
                <div class="muted-sub">${esc(p.reason)} · ${esc(p.city)}</div>
              </div>
            </div>
            ${
              p.id === "u_nadia"
                ? `<button class="btn-ghost" onclick="closeModal('searchModal');switchTab('profile');">Profilmu</button>`
                : `<button class="btn-ghost ${p.followed ? "active-state" : ""}" onclick="toggleFriend('${p.id}')">${p.followed ? "✓ Teman" : "+ Ikuti"}</button>`
            }
          </div>
        `);
      });
  }

  if (UI.searchFilter === "all" || UI.searchFilter === "competitions") {
    STATE.competitions
      .filter((c) => !q || c.title.toLowerCase().includes(q) || c.organizer.toLowerCase().includes(q))
      .forEach((c) => {
        rows.push(`
          <button class="search-result-row" onclick="closeModal('searchModal');switchTab('community');setCommunityTab('lomba');openCompetitionModal('${c.id}')">
            <div>
              <span class="mono-tag">LOMBA</span>
              <div style="font-weight:700;font-size:14px;">${esc(c.title)}</div>
              <div class="muted-sub">${esc(c.organizer)} · ⏳ ${esc(c.countdown)}</div>
            </div>
            ${icon("arrowRight")}
          </button>
        `);
      });
  }

  if (UI.searchFilter === "all" || UI.searchFilter === "guilds") {
    STATE.guilds
      .filter((g) => !q || g.name.toLowerCase().includes(q) || g.category.toLowerCase().includes(q))
      .forEach((g) => {
        rows.push(`
          <button class="search-result-row" onclick="closeModal('searchModal');switchTab('community');setCommunityTab('guild');">
            <div>
              <span class="mono-tag">GUILD · ${esc(g.category)}</span>
              <div style="font-weight:700;font-size:14px;">${esc(g.name)}</div>
              <div class="muted-sub">${g.members} anggota · ${esc(g.activity)}</div>
            </div>
            ${icon("arrowRight")}
          </button>
        `);
      });
  }

  document.getElementById("searchResultsBody").innerHTML = rows.length
    ? rows.join("")
    : `<div class="muted-sub" style="padding:16px 0;text-align:center;">Tidak ada hasil yang cocok untuk "${esc(q)}".</div>`;
  hydrateIcons();
}

async function toggleFriend(personId) {
  try {
    const res = await api("/api/friends/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ person_id: personId }),
    });
    STATE = res.state;
    toast(res.message);
    renderSearchResults();
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

/* ==================== STREAK RING MODAL ==================== */
function renderStreakModal() {
  const u = STATE.user;
  const meta = getStreakMeta(u.streak);
  const pct = Math.min(100, Math.round((u.xp / u.xp_next) * 100));
  document.getElementById("streakModalBody").innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
      ${renderAvatar(u.avatar, u.streak, "avatar-lg")}
      <div>
        <div style="font-weight:800;font-size:18px;">🔥 ${u.streak} Hari Streak</div>
        <div class="muted-sub">Tier saat ini: <strong style="color:${meta.color};">${esc(meta.name)}</strong></div>
        <div class="muted-sub">Level ${u.level} · ${u.xp} / ${u.xp_next} XP</div>
      </div>
    </div>
    <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;margin-bottom:16px;">
      <div style="height:100%;width:${pct}%;background:#D4FF33;border-radius:999px;"></div>
    </div>
    <span class="mono-tag">7 TINGKAT RING STREAK</span>
    <div style="display:flex;flex-direction:column;gap:7px;margin-top:8px;">
      ${[...STATE.streak_tiers]
        .reverse()
        .map(
          (t) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 11px;border-radius:12px;background:var(--bg-elevated);border:1px solid ${u.streak >= t.min ? t.color : "var(--border-subtle)"};">
          <div style="display:flex;align-items:center;gap:9px;">
            <span style="width:12px;height:12px;border-radius:50%;background:${t.color};display:inline-block;"></span>
            <strong style="font-size:13px;">${esc(t.label)}</strong>
          </div>
          <span class="muted-sub" style="margin:0;">${esc(t.name)}</span>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

/* ==================== LOGIN / SIGN UP MODAL ==================== */
function openAuthModal() {
  renderAuthModal();
  openModal("authModal");
}

function setAuthMode(mode) {
  UI.authMode = mode;
  renderAuthModal();
}

function renderAuthModal() {
  const loggedIn = STATE?.auth?.logged_in;
  const provider = STATE?.auth?.provider || "Google";
  const sessionBanner = loggedIn
    ? `<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:13px;background:var(--bg-elevated);border:1px solid var(--border-subtle);margin-bottom:14px;">
         <div style="font-size:12.5px;">Aktif sebagai <strong>${esc(STATE.user.handle)}</strong> (${esc(provider)})</div>
         <button class="btn-ghost" style="padding:5px 10px;font-size:12px;" onclick="logoutSession()">Keluar</button>
       </div>`
    : "";

  document.getElementById("authModalBody").innerHTML = `
    ${sessionBanner}
    <div class="filter-row" style="margin-bottom:12px;">
      <button class="filter-pill ${UI.authMode === "login" ? "active" : ""}" onclick="setAuthMode('login')">Masuk</button>
      <button class="filter-pill ${UI.authMode === "signup" ? "active" : ""}" onclick="setAuthMode('signup')">Daftar Baru</button>
    </div>

    <div class="oauth-grid">
      <button class="oauth-btn" onclick="loginProvider('Google')">
        <span style="font-weight:800;">G</span>
        <span>Lanjutkan dengan Google</span>
      </button>
      <button class="oauth-btn" onclick="loginProvider('GitHub')">
        <span style="font-weight:800;">⌘</span>
        <span>Lanjutkan dengan GitHub</span>
      </button>
      <button class="oauth-btn" onclick="loginProvider('LinkedIn')">
        <span style="font-weight:800;">in</span>
        <span>Lanjutkan dengan LinkedIn</span>
      </button>
    </div>

    <div class="divider-line">atau pakai Email</div>

    <form onsubmit="submitEmailAuth(event)" class="modal-form">
      ${
        UI.authMode === "signup"
          ? `
        <div class="field">
          <label for="authName">Nama Lengkap</label>
          <input id="authName" type="text" placeholder="Nadia Kusuma" required />
        </div>
        <div class="field">
          <label for="authHandle">Username</label>
          <input id="authHandle" type="text" placeholder="nadiakusuma" required />
        </div>
      `
          : ""
      }
      <div class="field">
        <label for="authEmail">Email</label>
        <input id="authEmail" type="email" placeholder="nadia@credo.id" required />
      </div>
      <div class="field">
        <label for="authPass">Kata Sandi</label>
        <input id="authPass" type="password" placeholder="Minimal 4 karakter" required />
      </div>
      <button type="submit" class="btn-lime" style="width:100%;">
        ${UI.authMode === "signup" ? "Buat Akun credo*" : "Masuk dengan Email"}
      </button>
    </form>
  `;
}

async function loginProvider(provider) {
  try {
    const res = await api("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider, mode: "login" }),
    });
    STATE = res.state;
    closeModal("authModal");
    toast(res.message);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

async function submitEmailAuth(e) {
  e.preventDefault();
  const payload = {
    provider: "Email",
    mode: UI.authMode,
    email: document.getElementById("authEmail").value,
    password: document.getElementById("authPass").value,
  };
  if (UI.authMode === "signup") {
    payload.name = document.getElementById("authName").value;
    payload.handle = document.getElementById("authHandle").value;
  }
  try {
    const res = await api("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    STATE = res.state;
    closeModal("authModal");
    toast(res.message);
    renderApp();
  } catch (err) {
    toast(err.message);
  }
}

async function logoutSession() {
  try {
    const res = await api("/api/auth/logout", { method: "POST" });
    STATE = res.state;
    toast("Kamu keluar dari sesi.");
    renderAuthModal();
    renderChrome();
  } catch (err) {
    toast(err.message);
  }
}

/* ==================== BOOTSTRAP ==================== */
async function bootstrap() {
  initTheme();
  hydrateIcons();
  try {
    STATE = await api("/api/state");
    renderApp();
  } catch (err) {
    document.getElementById("mainContent").innerHTML = `<div class="card">Gagal memuat credo*: ${esc(err.message)}</div>`;
  }
}

bootstrap();

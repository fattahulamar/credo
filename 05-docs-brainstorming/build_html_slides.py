"""
Build standalone, self-contained 16:9 Interactive HTML Presentation Deck:
  d:\Credo\05-docs-brainstorming\Presentasi_Blueprint_Credo.html
Includes embedded base64 real credo* UI screenshots, crisp SVG flowcharts & diagrams,
keyboard navigation, fullscreen mode, Speaker Notes toggle (N), and clean 16:9 Print-to-PDF.
"""
import base64
from pathlib import Path

OUT_HTML = Path(r"d:\Credo\05-docs-brainstorming\Presentasi_Blueprint_Credo.html")
SCREENS_DIR = Path(r"d:\Credo\03-video-content\reels-studio\assets\screens")


def img_b64(filename: str) -> str:
    p = SCREENS_DIR / filename
    data = base64.b64encode(p.read_bytes()).decode("ascii")
    return f"data:image/png;base64,{data}"


IMG_MOBILE = img_b64("screen_mobile_profile.png")
IMG_PROFILE = img_b64("screen_desktop_profile.png")
IMG_SHOWCASE = img_b64("screen_showcase_bento.png")
IMG_CV = img_b64("screen_cv_polish.png")

HTML = f"""<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>credo* — Presentasi Blueprint, Design Thinking UI/UX & Algoritma Pemrograman</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root {{
    --cream: #FAF6EF;
    --surface: #F2ECE1;
    --white: #FFFFFF;
    --dark: #141315;
    --dark-card: #1F1D21;
    --dark-line: #343036;
    --ink: #23201E;
    --muted: #635B54;
    --muted-light: #B8B0A4;
    --terra: #A74B31;
    --terra-soft: #DF7B5E;
    --terra-bg: #F7E8E2;
    --ochre: #C98B5B;
    --sage: #3D6B59;
    --sage-bg: #E6F1EC;
    --line: #DFD7CB;
  }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: 100%; height: 100%;
    background: #0D0C0E;
    color: var(--ink);
    font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
    overflow: hidden;
  }}
  .stage {{
    width: 100vw; height: 100vh;
    display: flex; align-items: center; justify-content: center;
    position: relative;
  }}
  .deck {{
    width: min(100vw, calc(100vh * 16 / 9));
    height: min(100vh, calc(100vw * 9 / 16));
    position: relative;
    overflow: hidden;
    box-shadow: 0 28px 90px rgba(0,0,0,0.65);
    border-radius: 6px;
  }}
  .slide {{
    position: absolute; inset: 0;
    width: 1280px; height: 720px;
    transform-origin: top left;
    background: var(--cream);
    color: var(--ink);
    display: none;
    flex-direction: column;
    padding: 0 52px 34px 52px;
    overflow: hidden;
  }}
  .slide.active {{ display: flex; }}
  .slide.dark {{ background: var(--dark); color: var(--cream); }}

  /* Top Accent Strip */
  .top-bar {{
    position: absolute; top: 0; left: 0; right: 0; height: 8px;
    background: var(--terra);
  }}
  .slide.dark .top-bar {{ background: var(--terra-soft); }}

  /* Header */
  .hdr {{
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 22px; padding-bottom: 12px;
    border-bottom: 1.5px solid var(--line);
  }}
  .slide.dark .hdr {{ border-bottom-color: var(--dark-line); }}
  .brand {{
    font-family: 'Bricolage Grotesque', 'Segoe UI', sans-serif;
    font-size: 24px; font-weight: 800; letter-spacing: -0.03em;
  }}
  .brand span {{ color: var(--terra); }}
  .slide.dark .brand span {{ color: var(--terra-soft); }}
  .pill {{
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px; font-weight: 700; letter-spacing: 0.06em;
    padding: 6px 14px; border-radius: 999px;
    background: var(--terra-bg); color: var(--terra);
    border: 1px solid var(--terra);
  }}
  .slide.dark .pill {{
    background: var(--dark-card); color: var(--terra-soft);
    border-color: var(--terra-soft);
  }}
  .title-block {{ margin-top: 14px; margin-bottom: 16px; }}
  .title-block h1 {{
    font-family: 'Bricolage Grotesque', 'Segoe UI', sans-serif;
    font-size: 31px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.15;
  }}
  .title-block p {{
    margin-top: 5px; font-size: 14.5px; color: var(--muted);
  }}
  .slide.dark .title-block p {{ color: var(--muted-light); }}

  .content {{ flex: 1; display: flex; flex-direction: column; min-height: 0; }}

  /* Footer */
  .ftr {{
    margin-top: auto; padding-top: 10px;
    border-top: 1px solid var(--line);
    display: flex; justify-content: space-between; align-items: center;
    font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--muted);
  }}
  .slide.dark .ftr {{ border-top-color: var(--dark-line); color: var(--muted-light); }}
  .ftr .pg {{ color: var(--terra); font-weight: 700; }}
  .slide.dark .ftr .pg {{ color: var(--terra-soft); }}

  /* Reusable Grid & Cards */
  .grid-4 {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }}
  .grid-3 {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }}
  .grid-2 {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }}
  .grid-5 {{ display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; }}

  .card {{
    background: var(--white); border: 1px solid var(--line);
    border-radius: 14px; padding: 16px 18px;
    position: relative; overflow: hidden;
  }}
  .slide.dark .card {{
    background: var(--dark-card); border-color: var(--dark-line);
  }}
  .card::before {{
    content: ""; position: absolute; top: 0; left: 14px; right: 14px; height: 4px;
    background: var(--accent, var(--terra)); border-radius: 0 0 4px 4px;
  }}
  .card h3 {{
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 15.5px; font-weight: 700; margin-bottom: 10px;
    color: var(--accent, var(--terra));
  }}
  .card ul {{ list-style: none; display: flex; flex-direction: column; gap: 7px; }}
  .card li {{ font-size: 12.6px; line-height: 1.38; padding-left: 14px; position: relative; }}
  .card li::before {{
    content: "•"; position: absolute; left: 0; top: 0;
    color: var(--accent, var(--terra)); font-weight: 800;
  }}
  .card li strong {{ font-weight: 700; }}

  .mono {{ font-family: 'JetBrains Mono', monospace; }}
  .code-box {{
    background: var(--dark); color: var(--cream);
    border: 1px solid var(--dark-line); border-radius: 14px;
    padding: 16px 20px; font-family: 'JetBrains Mono', monospace;
    font-size: 12px; line-height: 1.5; white-space: pre; overflow: hidden;
  }}
  .code-box .kw {{ color: #DF7B5E; font-weight: 700; }}
  .code-box .cm {{ color: #9A9086; }}
  .code-box .fn {{ color: #E8C088; font-weight: 700; }}
  .code-box .num {{ color: #8AC4A8; }}

  /* HUD Controls */
  .hud {{
    position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%);
    background: rgba(20,19,21,0.88); backdrop-filter: blur(8px);
    border: 1px solid #343036; border-radius: 999px;
    padding: 6px 14px; display: flex; align-items: center; gap: 10px;
    z-index: 999; color: var(--cream); font-family: 'JetBrains Mono', monospace; font-size: 12px;
    opacity: 0.25; transition: opacity 0.2s;
  }}
  .hud:hover {{ opacity: 1; }}
  .hud button {{
    background: #2A272C; color: var(--cream); border: 1px solid #3F3A42;
    border-radius: 999px; padding: 5px 12px; cursor: pointer;
    font-family: inherit; font-size: 11.5px; font-weight: 700;
  }}
  .hud button:hover {{ background: var(--terra); border-color: var(--terra); }}

  /* Speaker Notes Drawer */
  .notes-panel {{
    position: fixed; top: 18px; right: 18px; width: 380px; max-height: 60vh;
    background: rgba(20,19,21,0.95); color: var(--cream);
    border: 1px solid var(--terra-soft); border-radius: 12px;
    padding: 14px 16px; z-index: 998; display: none; overflow-y: auto;
    font-size: 12.5px; line-height: 1.5; box-shadow: 0 18px 40px rgba(0,0,0,0.6);
  }}
  .notes-panel.open {{ display: block; }}
  .notes-panel h4 {{
    font-family: 'JetBrains Mono', monospace; color: var(--terra-soft);
    font-size: 11px; margin-bottom: 8px; letter-spacing: 0.06em;
  }}

  /* Print 16:9 PDF */
  @page {{ size: 1280px 720px; margin: 0; }}
  @media print {{
    html, body {{ overflow: visible; background: none; }}
    .stage, .deck {{ display: block; width: auto; height: auto; box-shadow: none; overflow: visible; }}
    .slide {{
      display: flex !important; position: relative !important;
      transform: none !important; page-break-after: always; break-after: page;
    }}
    .hud, .notes-panel {{ display: none !important; }}
  }}
</style>
</head>
<body>
<div class="stage">
  <div class="deck" id="deck">

    <!-- SLIDE 1: COVER -->
    <section class="slide dark active" data-notes="Salam pembuka dari Kelompok Credo* (Fattahul Amar, Muhammad Fakhri, Shakila Bunga, Arinda). Paparkan bahwa presentasi ini membahas blueprint produk credo.web.id secara menyeluruh dari sudut pandang Design Thinking & UI/UX (termasuk 10 Nielsen Heuristics) serta Algoritma Pemrograman Semester 1.">
      <div class="top-bar"></div>
      <div style="display:flex; height:100%; align-items:center; gap:36px; padding-top:26px;">
        <div style="flex:1.45; border-left:7px solid var(--terra-soft); padding-left:28px;">
          <div class="pill" style="display:inline-block; margin-bottom:22px;">PRESENTASI PROYEK  |  SEMESTER 1</div>
          <div style="font-family:'Bricolage Grotesque',sans-serif; font-size:84px; font-weight:800; letter-spacing:-0.04em; line-height:1;">
            credo<span style="color:var(--terra-soft)">*</span>
          </div>
          <h1 style="font-family:'Bricolage Grotesque',sans-serif; font-size:32px; font-weight:700; line-height:1.2; margin-top:16px;">
            Blueprint Produk, Design Thinking UI/UX,<br>dan Algoritma Pemrograman
          </h1>
          <p style="font-size:15.5px; color:var(--muted-light); line-height:1.5; margin-top:14px; max-width:660px;">
            Platform dokumentasi progres harian, pemetaan jati diri karier (<em>Archetype</em>), dan portofolio terpisah Profesional vs Non-Profesional bagi usia 21–27 tahun.
          </p>
          <div style="margin-top:34px; background:var(--dark-card); border:1px solid var(--dark-line); border-radius:14px; padding:16px 22px; max-width:680px;">
            <div class="mono" style="font-size:11px; color:var(--terra-soft); font-weight:700; letter-spacing:0.06em;">
              KELOMPOK CREDO*  ·  LIVE PRODUCT: HTTPS://CREDO.WEB.ID
            </div>
            <div style="margin-top:8px; font-size:15px; font-weight:700; color:var(--cream);">
              1. Fattahul Amar &nbsp;·&nbsp; 2. Muhammad Fakhri &nbsp;·&nbsp; 3. Shakila Bunga &nbsp;·&nbsp; 4. Arinda
            </div>
          </div>
        </div>
        <div style="flex:0.85; background:var(--dark-card); border:1.5px solid var(--dark-line); border-radius:18px; padding:16px; text-align:center;">
          <div class="mono" style="font-size:10.5px; color:var(--terra-soft); font-weight:700; margin-bottom:12px;">LIVE PREVIEW · CREDO.WEB.ID (V42)</div>
          <img src="{IMG_MOBILE}" alt="credo* Mobile Live Preview" style="height:460px; border-radius:14px; border:1px solid #3C373E; box-shadow:0 16px 36px rgba(0,0,0,0.45);">
        </div>
      </div>
    </section>

    <!-- SLIDE 2: BLUEPRINT CREDO SAAT INI -->
    <section class="slide" data-notes="Jelaskan 4 pilar utama credo* versi live (v42) dan arsitektur Hybrid: Frontend SPA, Hostinger PHP API & storage media hemat kuota, Supabase Postgres + Auth RLS, serta Gemini AI Engine.">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">BLUEPRINT PRODUK  |  V42 LIVE</div></div>
      <div class="title-block">
        <h1>Blueprint Produk & Arsitektur Sistem credo* Saat Ini</h1>
        <p>Sudah beroperasi penuh di credo.web.id dengan 4 pilar fitur inti dan arsitektur hybrid hemat biaya (bootstrapped).</p>
      </div>
      <div class="content" style="gap:16px;">
        <div class="grid-4" style="flex:1.25;">
          <div class="card" style="--accent:var(--terra)">
            <h3>01 AI Diary & Streak</h3>
            <ul>
              <li><strong>Daily Gatekeeper:</strong> Jika streak hari ini mati, user diarahkan ke AI Diary privat dulu.</li>
              <li><strong>Auto-Categorize:</strong> AI Gemini menebak kategori & sub-kategori dari laporan harian.</li>
              <li><strong>Lampiran Galeri:</strong> Paste screenshot (Ctrl+V), foto, & video singkat (maks 5 file).</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--ochre)">
            <h3>02 Dual Showcase</h3>
            <ul>
              <li><strong>Pro vs Non-Pro:</strong> Pemisahan tegas antara portofolio kerja dan ruang hobi personal.</li>
              <li><strong>Bento Grid:</strong> Tampilan kartu visual rapi dengan filter dropdown & kontrol cover.</li>
              <li><strong>Impor CV PDF:</strong> Upload CV lama -> AI ekstrak jadi kartu pengalaman otomatis.</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--sage)">
            <h3>03 Gamifikasi & Arah</h3>
            <ul>
              <li><strong>XP & Level Curve:</strong> Naik cepat di awal (dopamin) hingga Level 150+ dalam 1 tahun aktif.</li>
              <li><strong>653 Title Evolusi:</strong> Tier Bronze -> Legendary auto-upgrade agar tidak menumpuk.</li>
              <li><strong>Archetype & Career Fit:</strong> Statistik privat + rekomendasi profesi cocok & Story Card.</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--ink)">
            <h3>04 Export CV ATS</h3>
            <ul>
              <li><strong>Ramah Mesin ATS:</strong> Struktur teks rapi agar mudah dibaca sistem seleksi HRD.</li>
              <li><strong>AI Polish Review:</strong> AI memoles kalimat pengalaman sebelum ekspor PDF.</li>
              <li><strong>Privasi Nama Asli:</strong> Nama legal disimpan privat, hanya muncul di CV Profesional.</li>
            </ul>
          </div>
        </div>
        <div style="background:var(--dark); border-radius:14px; padding:16px 20px; color:var(--cream);">
          <div class="mono" style="font-size:11px; color:var(--terra-soft); font-weight:700; margin-bottom:10px;">
            ARSITEKTUR TEKNIS HYBRID (ZERO-BUDGET BOOTSTRAPPED — CREDO.WEB.ID)
          </div>
          <div style="display:flex; align-items:center; gap:12px;">
            <div style="flex:1; background:var(--dark-card); border:1.2px solid var(--terra-soft); border-radius:10px; padding:10px 14px;">
              <div class="mono" style="font-size:11px; color:var(--terra-soft); font-weight:700;">FRONTEND SPA</div>
              <div style="font-size:11.5px; margin-top:4px; line-height:1.35;">HTML5, CSS3, Vanilla JS<br>Bilingual ID/EN · Dark/Light · SEO JSON-LD</div>
            </div>
            <div style="color:var(--terra-soft); font-size:20px; font-weight:800;">→</div>
            <div style="flex:1; background:var(--dark-card); border:1.2px solid var(--ochre); border-radius:10px; padding:10px 14px;">
              <div class="mono" style="font-size:11px; color:var(--ochre); font-weight:700;">HOSTINGER PHP API</div>
              <div style="font-size:11.5px; margin-top:4px; line-height:1.35;">api/diary.php (Proxy AI)<br>api/upload.php · Storage Media Lokal</div>
            </div>
            <div style="color:var(--terra-soft); font-size:20px; font-weight:800;">→</div>
            <div style="flex:1; background:var(--dark-card); border:1.2px solid var(--sage); border-radius:10px; padding:10px 14px;">
              <div class="mono" style="font-size:11px; color:var(--sage); font-weight:700;">SUPABASE CLOUD</div>
              <div style="font-size:11.5px; margin-top:4px; line-height:1.35;">Auth Email + Reset PW<br>PostgreSQL + RLS · Realtime Feed</div>
            </div>
            <div style="color:var(--terra-soft); font-size:20px; font-weight:800;">→</div>
            <div style="flex:1; background:var(--dark-card); border:1.2px solid var(--cream); border-radius:10px; padding:10px 14px;">
              <div class="mono" style="font-size:11px; color:var(--cream); font-weight:700;">GEMINI AI ENGINE</div>
              <div style="font-size:11.5px; margin-top:4px; line-height:1.35;">AI Diary Conversational<br>Auto-Tagging & CV PDF Parser/Polish</div>
            </div>
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">02 / 14</span></div>
    </section>

    <!-- SLIDE 3: EMPATHIZE USER RESEARCH -->
    <section class="slide" data-notes="Paparkan temuan riset lapangan pada target 21-27 tahun dan pivot penyederhanaan produk hasil usability testing (menghapus fitur Komunitas yang terlalu kompleks di tahap awal).">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ASPEK 1  |  EMPATHIZE & DEFINE</div></div>
      <div class="title-block">
        <h1>Empathize: Riset Pengguna & Validasi Lapangan</h1>
        <p>Observasi perilaku usia 21–27 tahun dan pengujian awal prototipe menghasilkan 4 temuan masalah utama.</p>
      </div>
      <div class="content" style="flex-direction:row; gap:20px;">
        <div class="card" style="flex:0.95; --accent:var(--terra); display:flex; flex-direction:column;">
          <h3>Metodologi & Target Riset</h3>
          <ul>
            <li><strong>Target Utama:</strong> Usia 21–27 tahun (fresh graduate, job seeker, early-career creative & tech).</li>
            <li><strong>Segmentasi Tajam:</strong> Usia 17–20 cenderung belum merasakan urgensi portofolio; 21–27 adalah golden age kebutuhan karier.</li>
            <li><strong>Metode:</strong> Wawancara informal, observasi dokumen karier, dan Usability Testing langsung pada pengguna awal.</li>
          </ul>
          <div style="margin-top:auto; background:var(--terra-bg); border:1px solid var(--terra); border-radius:12px; padding:14px;">
            <div class="mono" style="font-size:10.5px; color:var(--terra); font-weight:700;">PIVOT PENTING HASIL TESTING</div>
            <p style="font-size:12.2px; line-height:1.45; margin-top:6px;">
              Pengguna awal menilai aplikasi terlalu rumit saat dijejali tab Komunitas dan banyak teks penjelasan. Kami menyederhanakan alur inti menjadi 4 navigasi bersih agar onboarding jauh lebih mulus.
            </p>
          </div>
        </div>
        <div class="grid-2" style="flex:1.75;">
          <div class="card" style="--accent:var(--terra)">
            <h3>01 Karya Hilang & Tersebar</h3>
            <p style="font-size:13px; line-height:1.5; color:var(--ink);">Banyak proyek, tugas akhir, dan freelance tercecer di chat lama, Google Drive, serta galeri HP bersama ribuan screenshot resi — hilang saat dibutuhkan.</p>
          </div>
          <div class="card" style="--accent:var(--ochre)">
            <h3>02 Sindrom Jack of All Trades</h3>
            <p style="font-size:13px; line-height:1.5; color:var(--ink);">Mampu mengerjakan banyak bidang (desain, nulis, bisnis, ngoding), tetapi kebingungan membaca pola kekuatan diri saat memilih peran di CV.</p>
          </div>
          <div class="card" style="--accent:var(--sage)">
            <h3>03 Fobia Halaman Kosong CV</h3>
            <p style="font-size:13px; line-height:1.5; color:var(--ink);">Menunda membuat portofolio karena malas mengetik ulang riwayat kerja dari nol, lalu panik begadang mendesain CV ketika ada loker mendadak.</p>
          </div>
          <div class="card" style="--accent:var(--ink)">
            <h3>04 Campur Aduk Kerja & Hobi</h3>
            <p style="font-size:13px; line-height:1.5; color:var(--ink);">LinkedIn terasa kaku dan mengintimidasi, sementara Instagram terlalu santai. Progres non-kerja (gym, lari, masak) belum punya rumah arsip yang terpisah.</p>
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">03 / 14</span></div>
    </section>

    <!-- SLIDE 4: PERSONA & EMPATHY MAP -->
    <section class="slide" data-notes="Kenalkan User Persona Raka (23 tahun) dan 4-Quadrant Empathy Map (Says, Thinks, Does, Feels) yang menunjukkan kontras antara aktivitas nyata dan kecemasan karier.">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ASPEK 1  |  PERSONA & EMPATHY MAP</div></div>
      <div class="title-block">
        <h1>User Persona & 4-Quadrant Empathy Map</h1>
        <p>Representasi pengguna inti credo* beserta pemetaan empati menyeluruh (Says, Thinks, Does, Feels).</p>
      </div>
      <div class="content" style="flex-direction:row; gap:20px;">
        <div style="flex:0.98; background:var(--dark); color:var(--cream); border-radius:14px; padding:20px; display:flex; flex-direction:column; gap:12px;">
          <div style="display:flex; align-items:center; gap:14px; padding-bottom:12px; border-bottom:1px solid var(--dark-line);">
            <div style="width:62px; height:62px; border-radius:50%; background:var(--terra-soft); display:flex; align-items:center; justify-content:center; font-family:'Bricolage Grotesque',sans-serif; font-size:24px; font-weight:800;">RA</div>
            <div>
              <div style="font-family:'Bricolage Grotesque',sans-serif; font-size:19px; font-weight:700;">Raka Pratama, 23 thn</div>
              <div style="font-size:12px; color:var(--muted-light);">Fresh Grad / Junior Generalist · Jakarta</div>
            </div>
          </div>
          <div style="font-size:12.5px; color:var(--terra-soft); font-style:italic; line-height:1.45;">
            "Aku ngerjain banyak hal — desain, bikin konten, bantu UMKM, nge-gym — tapi pas bikin CV malah bingung mau nulis apa."
          </div>
          <div>
            <div class="mono" style="font-size:10.5px; color:var(--ochre); font-weight:700; margin-bottom:6px;">GOALS (TUJUAN)</div>
            <ul style="list-style:none; font-size:12px; line-height:1.45; display:flex; flex-direction:column; gap:4px;">
              <li>• Punya portofolio rapi & CV ATS siap kirim kapan saja.</li>
              <li>• Tahu pola skill terkuat & rekomendasi peran karier.</li>
              <li>• Tetap bisa arsipkan progres hobi tanpa tekanan kerja.</li>
            </ul>
          </div>
          <div>
            <div class="mono" style="font-size:10.5px; color:var(--ochre); font-weight:700; margin-bottom:6px;">PAIN POINTS (HAMBATAN)</div>
            <ul style="list-style:none; font-size:12px; line-height:1.45; display:flex; flex-direction:column; gap:4px;">
              <li>• Lupa pencapaian 6 bulan lalu karena tidak dicatat.</li>
              <li>• Mager mengisi form portofolio panjang dari nol.</li>
              <li>• Minder melihat feed LinkedIn yang terasa kaku.</li>
            </ul>
          </div>
        </div>
        <div class="grid-2" style="flex:1.72;">
          <div class="card" style="--accent:var(--terra)">
            <h3>SAYS (Yang Diucapkan)</h3>
            <ul>
              <li>"CV-ku masih kosong, padahal dulu sibuk banget."</li>
              <li>"Aku bisa banyak hal, tapi gak ada yang jago banget."</li>
              <li>"Loker entry-level kok syaratnya 3 tahun pengalaman?"</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--ochre)">
            <h3>THINKS (Yang Dipikirkan)</h3>
            <ul>
              <li>Takut telat membangun karier dibanding teman seangkatan.</li>
              <li>Ragu apakah proyek kecil & hobi layak disimpan.</li>
              <li>Ingin sistem yang cepat, ringan, dan gratis.</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--sage)">
            <h3>DOES (Yang Dilakukan)</h3>
            <ul>
              <li>Menyimpan file karya acak di chat WA, Drive, & galeri HP.</li>
              <li>Begadang 3 jam mendesain CV hanya saat loker mendadak.</li>
              <li>Mencatat di Notes biasa tapi selalu berhenti di hari ke-3.</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--ink)">
            <h3>FEELS (Yang Dirasakan)</h3>
            <ul>
              <li>Cemas (<em>impostor syndrome</em>) & ragu saat melamar.</li>
              <li>Kewalahan oleh <em>hustle culture</em> yang serba menuntut cuan.</li>
              <li>Lega & termotivasi saat melihat bukti progres nyata.</li>
            </ul>
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">04 / 14</span></div>
    </section>

    <!-- SLIDE 5: DEFINE & PROBLEM STATEMENT -->
    <section class="slide" data-notes="Tunjukkan bagaimana 3 akar masalah mengerucut menjadi 1 Problem Statement yang jelas dan 1 pertanyaan How Might We (HMW) sebagai fondasi solusi.">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ASPEK 1  |  DEFINE & PROBLEM STATEMENT</div></div>
      <div class="title-block">
        <h1>Define: Akar Masalah & Rumusan Problem Statement</h1>
        <p>Mensintesis hasil riset menjadi tiga akar masalah utama dan satu pernyataan masalah yang terukur.</p>
      </div>
      <div class="content" style="gap:14px;">
        <div class="grid-3">
          <div class="card" style="--accent:var(--terra)">
            <div class="mono" style="font-size:10px; color:var(--terra); font-weight:700; margin-bottom:6px;">MASALAH #1</div>
            <h3>Amnesia Progres & Friksi</h3>
            <p style="font-size:12.8px; line-height:1.48; color:var(--muted);">Karya harian tidak dicatat rutin karena proses pembuatan portofolio konvensional terasa berat, formal, dan menuntut kesempurnaan.</p>
          </div>
          <div class="card" style="--accent:var(--ochre)">
            <div class="mono" style="font-size:10px; color:var(--ochre); font-weight:700; margin-bottom:6px;">MASALAH #2</div>
            <h3>Kebingungan Arah Karier</h3>
            <p style="font-size:12.8px; line-height:1.48; color:var(--muted);">Tanpa pemetaan data lintas bidang, pengguna <em>jack-of-all-trades</em> kesulitan melihat pola kekuatan diri dan menentukan target posisi kerja.</p>
          </div>
          <div class="card" style="--accent:var(--sage)">
            <div class="mono" style="font-size:10px; color:var(--sage); font-weight:700; margin-bottom:6px;">MASALAH #3</div>
            <h3>Bercampurnya Kerja & Hobi</h3>
            <p style="font-size:12.8px; line-height:1.48; color:var(--muted);">Belum ada ruang terpadu yang menjaga CV profesional tetap tajam sekaligus memberi rumah santai bagi progres hobi personal.</p>
          </div>
        </div>
        <div style="text-align:center; font-size:22px; color:var(--terra); font-weight:800; line-height:1;">↓</div>
        <div style="background:var(--dark); color:var(--cream); border:1.5px solid var(--terra-soft); border-radius:16px; padding:22px 26px; flex:1; display:flex; flex-direction:column; justify-content:center; gap:14px;">
          <div class="mono" style="font-size:11px; color:var(--terra-soft); font-weight:700; letter-spacing:0.06em;">PROBLEM STATEMENT (POINT OF VIEW)</div>
          <p style="font-size:16.5px; font-weight:600; line-height:1.48;">
            Dewasa muda usia 21–27 tahun yang aktif mengerjakan beragam proyek dan hobi membutuhkan cara yang ringan, konsisten, dan terstruktur untuk mendokumentasikan progres harian — karena tanpa rekam jejak terpisah antara profesional dan personal, mereka kehilangan bukti kerja, bingung arah karier, dan kesulitan menyusun CV ramah ATS saat peluang datang.
          </p>
          <div style="background:var(--dark-card); border:1px solid var(--dark-line); border-radius:10px; padding:12px 16px; font-size:13.5px; font-weight:700; color:var(--ochre);">
            HMW: Bagaimana merancang platform yang mengubah catatan harian 1 menit & CV lama menjadi portofolio rapi, peta karier (Archetype), dan CV ATS otomatis?
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">05 / 14</span></div>
    </section>

    <!-- SLIDE 6: IDEATE -->
    <section class="slide" data-notes="Jelaskan pemetaan 1-banding-1 dari Problem ke Ide Solusi lalu ke Fitur Nyata di credo*, serta posisi unik dibanding LinkedIn, Notion, dan Medsos.">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ASPEK 2  |  IDEATE</div></div>
      <div class="title-block">
        <h1>Ideate: Kreativitas Solusi & Kesesuaian Terhadap Masalah</h1>
        <p>Setiap fitur credo* terhubung langsung 1-banding-1 ke masalah nyata pengguna di tahap Define.</p>
      </div>
      <div class="content" style="gap:11px;">
        <div style="display:grid; grid-template-columns:1fr 32px 1.25fr 32px 1.4fr; gap:8px; align-items:center;">
          <div class="mono" style="background:var(--muted); color:#fff; padding:8px 14px; border-radius:8px; font-size:11px; font-weight:700;">PERMASALAHAN (DEFINE)</div>
          <div></div>
          <div class="mono" style="background:var(--ochre); color:#fff; padding:8px 14px; border-radius:8px; font-size:11px; font-weight:700;">IDE SOLUSI KREATIF (IDEATE)</div>
          <div></div>
          <div class="mono" style="background:var(--terra); color:#fff; padding:8px 14px; border-radius:8px; font-size:11px; font-weight:700;">FITUR TERIMPLEMENTASI DI CREDO*</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px; flex:1; justify-content:center;">
          <div style="display:grid; grid-template-columns:1fr 32px 1.25fr 32px 1.4fr; gap:8px; align-items:center;">
            <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:12px 14px; font-size:12.5px; font-weight:700;">Lupa progres harian & malas input dari nol</div>
            <div style="text-align:center; color:var(--ochre); font-weight:800;">→</div>
            <div style="background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:12px 14px; font-size:12.5px;">Jurnal cepat 1 menit + impor otomatis dari file CV lama</div>
            <div style="text-align:center; color:var(--terra); font-weight:800;">→</div>
            <div style="background:var(--terra-bg); border:1px solid var(--terra); border-radius:10px; padding:12px 14px; font-size:12.5px; font-weight:700; color:var(--terra);">AI Diary Privat (auto-kategori Gemini) + Impor CV PDF ke Bento</div>
          </div>
          <div style="display:grid; grid-template-columns:1fr 32px 1.25fr 32px 1.4fr; gap:8px; align-items:center;">
            <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:12px 14px; font-size:12.5px; font-weight:700;">Bingung arah karier (Jack of All Trades)</div>
            <div style="text-align:center; color:var(--ochre); font-weight:800;">→</div>
            <div style="background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:12px 14px; font-size:12.5px;">Agregasi data lintas kategori menjadi peta pola keahlian</div>
            <div style="text-align:center; color:var(--terra); font-weight:800;">→</div>
            <div style="background:var(--terra-bg); border:1px solid var(--terra); border-radius:10px; padding:12px 14px; font-size:12.5px; font-weight:700; color:var(--terra);">Statistik Privat, Archetype Persona & Rekomendasi Career Fit</div>
          </div>
          <div style="display:grid; grid-template-columns:1fr 32px 1.25fr 32px 1.4fr; gap:8px; align-items:center;">
            <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:12px 14px; font-size:12.5px; font-weight:700;">Karya kerja & hobi saling bercampur</div>
            <div style="text-align:center; color:var(--ochre); font-weight:800;">→</div>
            <div style="background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:12px 14px; font-size:12.5px;">Pemisahan kanal portofolio & apresiasi khusus sesuai minat</div>
            <div style="text-align:center; color:var(--terra); font-weight:800;">→</div>
            <div style="background:var(--terra-bg); border:1px solid var(--terra); border-radius:10px; padding:12px 14px; font-size:12.5px; font-weight:700; color:var(--terra);">Dual Showcase (Pro vs Non-Pro) + 653 Title Evolusi Spesifik</div>
          </div>
          <div style="display:grid; grid-template-columns:1fr 32px 1.25fr 32px 1.4fr; gap:8px; align-items:center;">
            <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:12px 14px; font-size:12.5px; font-weight:700;">Panik bikin CV ATS saat loker mendadak</div>
            <div style="text-align:center; color:var(--ochre); font-weight:800;">→</div>
            <div style="background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:12px 14px; font-size:12.5px;">Generator CV terstruktur yang dipoles bahasanya oleh AI</div>
            <div style="text-align:center; color:var(--terra); font-weight:800;">→</div>
            <div style="background:var(--terra-bg); border:1px solid var(--terra); border-radius:10px; padding:12px 14px; font-size:12.5px; font-weight:700; color:var(--terra);">1-Klik AI Polish Review + Export CV ATS + Privasi Nama Asli</div>
          </div>
        </div>
        <div style="background:var(--dark); color:var(--cream); border-radius:12px; padding:13px 20px;">
          <span class="mono" style="font-size:11px; color:var(--terra-soft); font-weight:700; margin-right:12px;">POSISI UNIK:</span>
          <span style="font-size:12.8px;">vs LinkedIn (terlalu formal) · vs Notion (kosong & manual) · vs Medsos (tidak bisa jadi CV ATS) → <strong>credo* menjembatani ketiganya dalam 1 alur ringan.</strong></span>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">06 / 14</span></div>
    </section>

    <!-- SLIDE 7: TOPOLOGI & NAVIGASI -->
    <section class="slide" data-notes="Jelaskan topologi navigasi dangkal (maksimal 2 klik), gerbang Daily Streak Gatekeeper, dan 5 node utama Mobile Bottom Bar (Home, Search, +, Diary, Profile).">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ASPEK 3  |  TOPOLOGI & NAVIGASI</div></div>
      <div class="title-block">
        <h1>Topologi Navigasi & Information Architecture (IA)</h1>
        <p>Hirarki dangkal (maks 2 klik ke fitur utama), responsif Desktop & Mobile Bottom Bar, serta dukungan tombol Back natif.</p>
      </div>
      <div class="content" style="gap:16px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; background:#fff; border:1px solid var(--line); border-radius:14px; padding:14px 18px;">
          <div style="background:var(--dark); color:var(--cream); padding:10px 16px; border-radius:10px; text-align:center; font-size:12px; font-weight:700;">Auth Gate<br><span style="font-weight:400; color:var(--muted-light);">Login / Sign Up / Reset</span></div>
          <div style="color:var(--terra); font-weight:800;">→</div>
          <div style="background:var(--terra-bg); border:1.5px solid var(--terra); color:var(--terra); padding:10px 18px; border-radius:10px; text-align:center; font-size:12px; font-weight:800;">Streak Hari Ini<br>Sudah Aktif?</div>
          <div style="color:var(--sage); font-weight:800; font-size:11px; font-family:'JetBrains Mono',monospace;">YA →</div>
          <div style="background:var(--sage-bg); border:1.5px solid var(--sage); color:var(--sage); padding:10px 18px; border-radius:10px; text-align:center; font-size:12px; font-weight:700;">Langsung Masuk<br>Beranda (Home Feed)</div>
          <div style="color:var(--ochre); font-weight:800; font-size:11px; font-family:'JetBrains Mono',monospace;">BELUM →</div>
          <div style="background:var(--terra-bg); border:1.5px solid var(--terra); color:var(--terra); padding:10px 18px; border-radius:10px; text-align:center; font-size:12px; font-weight:700;">Arahkan ke AI Diary Dulu<br><span style="font-weight:500;">Catat Progres → Streak Nyala</span></div>
        </div>
        <div class="mono" style="font-size:11px; color:var(--terra); font-weight:700;">PETA 5 NODE NAVIGASI UTAMA (MOBILE BOTTOM BAR: HOME · SEARCH · + · DIARY · PROFILE)</div>
        <div class="grid-5" style="flex:1;">
          <div class="card" style="--accent:var(--terra)">
            <h3>1. Home</h3>
            <ul>
              <li>Composer 1 kotak ringkas (teks, link, kamera, semat porto).</li>
              <li>Feed bersih; media muncul saat diklik.</li>
              <li>Like, komentar ber-like, mention @user, share 1 post.</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--ochre)">
            <h3>2. Search</h3>
            <ul>
              <li>Cari pengguna, karya, & kategori real-time.</li>
              <li>Rekomendasi teman serupa (Similar Peers).</li>
              <li>Filter lintas bidang Pro & Hobi.</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--sage)">
            <h3>3. + Upload</h3>
            <ul>
              <li>Cover + hingga 5 foto / video singkat (420p).</li>
              <li>Pilih Pro vs Non-Pro, multi sub-kategori, & XP.</li>
              <li>Support Ctrl+V screenshot & kamera langsung.</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--ink)">
            <h3>4. AI Diary</h3>
            <ul>
              <li>Chat privat harian bersama AI Gemini (ID/EN).</li>
              <li>Auto-tebak kategori & tambah poin progres.</li>
              <li>Bisa lampirkan bukti foto langsung ke Showcase.</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--terra)">
            <h3>5. Profile</h3>
            <ul>
              <li>Bento Showcase (Pro / Non-Pro) & Sertifikat PDF.</li>
              <li>Hamburger: Edit Profil, Impor CV PDF, Export ATS.</li>
              <li>Statistik Archetype, Title, Guide, Bahasa & Tema.</li>
            </ul>
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">07 / 14</span></div>
    </section>

    <!-- SLIDE 8: LIVE PROTOTYPE SCREENSHOTS -->
    <section class="slide" data-notes="Tampilkan tangkapan layar asli credo.web.id untuk membuktikan kualitas visual, prinsip Gestalt, hirarki warna Terracotta #A74B31, dan fungsionalitas penuh.">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ASPEK 3  |  PROTOTYPE LIVE</div></div>
      <div class="title-block">
        <h1>Tampilan Prototipe Fungsional (Live di credo.web.id)</h1>
        <p>Desain editorial anti-slop dengan hirarki visual tegas, identitas Terracotta (#A74B31), prinsip Gestalt, dan affordance jelas.</p>
      </div>
      <div class="content">
        <div class="grid-3" style="flex:1;">
          <div style="background:#fff; border:1px solid var(--line); border-radius:14px; overflow:hidden; display:flex; flex-direction:column;">
            <div class="mono" style="background:var(--dark); color:var(--terra-soft); padding:10px 14px; font-size:11px; font-weight:700;">1. PROFIL & ARCHETYPE</div>
            <div style="background:var(--dark); padding:10px; flex:1; display:flex; align-items:center; justify-content:center;">
              <img src="{IMG_PROFILE}" alt="Profile Desktop" style="max-width:100%; max-height:275px; border-radius:8px; border:1px solid #353137;">
            </div>
            <div style="padding:14px 16px; font-size:12.4px; line-height:1.45;">Hierarki profil bersih: Peta Arah Archetype, status streak aktif, lencana Title evolusi, dan navigasi ringkas.</div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:14px; overflow:hidden; display:flex; flex-direction:column;">
            <div class="mono" style="background:var(--dark); color:var(--terra-soft); padding:10px 14px; font-size:11px; font-weight:700;">2. DUAL BENTO SHOWCASE</div>
            <div style="background:var(--dark); padding:10px; flex:1; display:flex; align-items:center; justify-content:center;">
              <img src="{IMG_SHOWCASE}" alt="Dual Bento Showcase" style="max-width:100%; max-height:275px; border-radius:8px; border:1px solid #353137;">
            </div>
            <div style="padding:14px 16px; font-size:12.4px; line-height:1.45;">Grid bento terpisah tegas antara tab Profesional & Non-Profesional, filter kategori dropdown, dan cover kustom.</div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:14px; overflow:hidden; display:flex; flex-direction:column;">
            <div class="mono" style="background:var(--dark); color:var(--terra-soft); padding:10px 14px; font-size:11px; font-weight:700;">3. AI POLISH & EXPORT CV ATS</div>
            <div style="background:var(--dark); padding:10px; flex:1; display:flex; align-items:center; justify-content:center;">
              <img src="{IMG_CV}" alt="AI CV Polish Modal" style="max-width:100%; max-height:275px; border-radius:8px; border:1px solid #353137;">
            </div>
            <div style="padding:14px 16px; font-size:12.4px; line-height:1.45;">Modal review sebelum ekspor: pilihan nama lengkap privat, 1-klik poles bahasa AI, dan PDF siap dibaca mesin ATS.</div>
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">08 / 14</span></div>
    </section>

    <!-- SLIDE 9: 10 NIELSEN'S USABILITY HEURISTICS -->
    <section class="slide" data-notes="Soroti bahwa credo* diaudit penuh terhadap seluruh 10 Nielsen's Usability Heuristics, dengan contoh konkret seperti tombol Back mobile (H3), Impor CV PDF (H6), Ctrl+V & kamera langsung (H7), dan desain minimalis (H8).">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ASPEK 3  |  NIELSEN'S 10 HEURISTICS</div></div>
      <div class="title-block">
        <h1>Penerapan 10 Nielsen's Usability Heuristics pada credo*</h1>
        <p>Audit kegunaan antarmuka berdasarkan 10 prinsip standar Jakob Nielsen yang langsung diterapkan pada fitur produk.</p>
      </div>
      <div class="content">
        <div class="grid-2" style="gap:10px 18px; flex:1;">
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--terra); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H1</div>
            <div><div style="font-size:12.5px; font-weight:700;">Visibility of System Status</div><div style="font-size:11.2px; color:var(--muted);">Loading state eksplisit, bar XP/Level, status streak aktif/mati, & toast feedback.</div></div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--dark); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H6</div>
            <div><div style="font-size:12.5px; font-weight:700;">Recognition Rather Than Recall</div><div style="font-size:11.2px; color:var(--muted);">Dropdown kategori, autocomplete @mention, & auto-ekstrak CV PDF tanpa ketik ulang.</div></div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--terra); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H2</div>
            <div><div style="font-size:12.5px; font-weight:700;">Match System & Real World</div><div style="font-size:11.2px; color:var(--muted);">Bahasa akrab usia 21–27, dukungan Bilingual ID/EN penuh, & pemisahan Kerja vs Hobi.</div></div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--dark); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H7</div>
            <div><div style="font-size:12.5px; font-weight:700;">Flexibility & Efficiency of Use</div><div style="font-size:11.2px; color:var(--muted);">Paste screenshot (Ctrl+V), akses kamera langsung, filter cepat, & 1-klik export CV.</div></div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--terra); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H3</div>
            <div><div style="font-size:12.5px; font-weight:700;">User Control & Freedom</div><div style="font-size:11.2px; color:var(--muted);">Tombol Back HP kembali ke halaman sebelumnya (History API), batal/hapus, & revert AI Polish.</div></div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--dark); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H8</div>
            <div><div style="font-size:12.5px; font-weight:700;">Aesthetic & Minimalist Design</div><div style="font-size:11.2px; color:var(--muted);">Desain bersih menyatu (anti-slop), beranda ringkas tanpa teks instruksi berlebih, & Hamburger Menu.</div></div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--terra); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H4</div>
            <div><div style="font-size:12.5px; font-weight:700;">Consistency & Standards</div><div style="font-size:11.2px; color:var(--muted);">Satu palet identitas (#A74B31), ikon SVG seragam tanpa emoji liar, & pola modal konsisten.</div></div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--dark); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H9</div>
            <div><div style="font-size:12.5px; font-weight:700;">Help Users Recover from Errors</div><div style="font-size:11.2px; color:var(--muted);">Pesan error bahasa manusia, fitur Lupa Password, & fallback jaringan yang aman.</div></div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--terra); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H5</div>
            <div><div style="font-size:12.5px; font-weight:700;">Error Prevention</div><div style="font-size:11.2px; color:var(--muted);">Validasi batas video (420p/15–60 dtk), konfirmasi hapus, & kunci sub-kategori Title.</div></div>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; gap:12px; align-items:center;">
            <div class="mono" style="background:var(--dark); color:#fff; width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:700; flex-shrink:0;">H10</div>
            <div><div style="font-size:12.5px; font-weight:700;">Help & Documentation</div><div style="font-size:11.2px; color:var(--muted);">Laman Guide interaktif per topik (Title, Upload Karya, Streak, CV ATS) di dalam menu profil.</div></div>
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">09 / 14</span></div>
    </section>

    <!-- SLIDE 10: ALGORITMA #1 — COMPUTATIONAL THINKING -->
    <section class="slide dark" data-notes="Masuk ke penilaian Algoritma Pemrograman: paparkan 4 pilar berpikir komputasional (Decomposition, Pattern Recognition, Abstraction, Algorithm) dan alur Input-Proses-Output di credo*.">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ALGORITMA PEMROGRAMAN  |  ASPEK 1</div></div>
      <div class="title-block">
        <h1>Identifikasi Proses Komputasional pada Produk credo*</h1>
        <p>Pemetaan 4 pilar Computational Thinking & pipeline Input → Proses Komputasional → Output pada sistem.</p>
      </div>
      <div class="content" style="gap:16px;">
        <div class="grid-4" style="flex:1.2;">
          <div class="card" style="--accent:var(--terra-soft)">
            <h3>1. Decomposition</h3>
            <ul>
              <li>Modul Auth & Session</li>
              <li>Modul Daily Diary & Streak</li>
              <li>Modul Dual Showcase & Media</li>
              <li>Modul Gamifikasi (XP, Level, Title)</li>
              <li>Modul CV PDF Parser & ATS</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--ochre)">
            <h3>2. Pattern Recognition</h3>
            <ul>
              <li>Frekuensi kategori → Archetype</li>
              <li>2 skill dominan → Career Fit</li>
              <li>Pola tanggal aktif → Streak</li>
              <li>Akumulasi sub-kat → Evolusi Title</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--sage)">
            <h3>3. Abstraction</h3>
            <ul>
              <li><span class="mono" style="font-size:11px;">User&#123;id, xp, streak, lang&#125;</span></li>
              <li><span class="mono" style="font-size:11px;">Work&#123;track, cat, subCats[]&#125;</span></li>
              <li><span class="mono" style="font-size:11px;">TitleRule&#123;chain, tier, min&#125;</span></li>
              <li><span class="mono" style="font-size:11px;">CVEntry&#123;role, org, bullets&#125;</span></li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--cream)">
            <h3>4. Algorithm (IPO)</h3>
            <ul>
              <li><strong>Input:</strong> Log Diary / Karya / CV PDF.</li>
              <li><strong>Proses:</strong> Validasi, klasifikasi AI, hitung XP, evaluasi Title.</li>
              <li><strong>Output:</strong> Bento Card, Level baru, CV ATS.</li>
            </ul>
          </div>
        </div>
        <div style="background:var(--dark-card); border:1px solid var(--dark-line); border-radius:14px; padding:14px 18px;">
          <div class="mono" style="font-size:10.5px; color:var(--terra-soft); font-weight:700; margin-bottom:10px;">PIPELINE INPUT → PROSES → OUTPUT</div>
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="flex:1; background:var(--dark); border:1px solid var(--ochre); border-radius:10px; padding:10px 12px;">
              <div class="mono" style="font-size:10px; color:var(--ochre); font-weight:700;">1. INPUT PENGGUNA</div>
              <div style="font-size:11.5px; margin-top:4px;">Teks AI Diary, Upload Karya (Foto/Video), atau PDF CV</div>
            </div>
            <div style="color:var(--terra-soft); font-weight:800;">→</div>
            <div style="flex:1; background:var(--dark); border:1px solid var(--terra-soft); border-radius:10px; padding:10px 12px;">
              <div class="mono" style="font-size:10px; color:var(--terra-soft); font-weight:700;">2. KOMPUTASI & VALIDASI</div>
              <div style="font-size:11.5px; margin-top:4px;">Cek format & batas media, hitung XP/Streak, AI Tagging</div>
            </div>
            <div style="color:var(--terra-soft); font-weight:800;">→</div>
            <div style="flex:1; background:var(--dark); border:1px solid var(--sage); border-radius:10px; padding:10px 12px;">
              <div class="mono" style="font-size:10px; color:var(--sage); font-weight:700;">3. AGREGASI DATA</div>
              <div style="font-size:11.5px; margin-top:4px;">Pisahkan Pro vs Non-Pro, Ranking Kategori & Evolusi Title</div>
            </div>
            <div style="color:var(--terra-soft); font-weight:800;">→</div>
            <div style="flex:1; background:var(--dark); border:1px solid var(--cream); border-radius:10px; padding:10px 12px;">
              <div class="mono" style="font-size:10px; color:var(--cream); font-weight:700;">4. OUTPUT BERDAMPAK</div>
              <div style="font-size:11.5px; margin-top:4px;">Bento Showcase, Level/Title baru, Archetype & CV ATS</div>
            </div>
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">10 / 14</span></div>
    </section>

    <!-- SLIDE 11: ALGORITMA #2 — FLOWCHART -->
    <section class="slide" data-notes="Jelaskan Flowchart A (Daily Streak Gatekeeper dengan 2 percabangan keputusan) dan Flowchart B (alur sekuensial AI Diary & Impor CV PDF hingga penyimpanan hybrid).">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ALGORITMA PEMROGRAMAN  |  ASPEK 2</div></div>
      <div class="title-block">
        <h1>Perancangan Algoritma Fitur: Flowchart Alur Inti Produk</h1>
        <p>Diagram alir (flowchart) yang mengatur mekanisme retensi harian dan otomatisasi portofolio.</p>
      </div>
      <div class="content">
        <div class="grid-2" style="flex:1;">
          <!-- Flowchart A SVG -->
          <div style="background:#fff; border:1px solid var(--line); border-radius:14px; overflow:hidden; display:flex; flex-direction:column;">
            <div class="mono" style="background:var(--terra); color:#fff; padding:10px 16px; font-size:11px; font-weight:700;">FLOWCHART A · DAILY STREAK GATEKEEPER</div>
            <div style="flex:1; display:flex; align-items:center; justify-content:center; padding:8px;">
              <svg viewBox="0 0 540 420" width="100%" height="100%">
                <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="#A74B31"/></marker></defs>
                <!-- Start -->
                <rect x="175" y="10" width="190" height="36" rx="18" fill="#141315"/>
                <text x="270" y="33" fill="#FAF6EF" font-size="12" font-weight="700" text-anchor="middle" font-family="JetBrains Mono">START: Buka App</text>
                <line x1="270" y1="46" x2="270" y2="74" stroke="#A74B31" stroke-width="2" marker-end="url(#arr)"/>
                <!-- Decision 1 -->
                <polygon points="270,76 370,118 270,160 170,118" fill="#F2ECE1" stroke="#23201E" stroke-width="1.8"/>
                <text x="270" y="114" fill="#23201E" font-size="11.5" font-weight="700" text-anchor="middle">Sesi Login</text>
                <text x="270" y="130" fill="#23201E" font-size="11.5" font-weight="700" text-anchor="middle">Valid?</text>
                <!-- NO -> Login -->
                <line x1="370" y1="118" x2="416" y2="118" stroke="#A74B31" stroke-width="2" marker-end="url(#arr)"/>
                <text x="392" y="110" fill="#A74B31" font-size="10" font-weight="700" text-anchor="middle" font-family="JetBrains Mono">TIDAK</text>
                <rect x="420" y="92" width="110" height="52" rx="8" fill="#F7E8E2" stroke="#A74B31" stroke-width="1.5"/>
                <text x="475" y="114" fill="#A74B31" font-size="10.5" font-weight="700" text-anchor="middle">Paksa ke</text>
                <text x="475" y="130" fill="#A74B31" font-size="10.5" font-weight="700" text-anchor="middle">Login / SignUp</text>
                <!-- YES -> Decision 2 -->
                <line x1="270" y1="160" x2="270" y2="188" stroke="#3D6B59" stroke-width="2" marker-end="url(#arr)"/>
                <text x="286" y="178" fill="#3D6B59" font-size="10" font-weight="700" font-family="JetBrains Mono">YA</text>
                <polygon points="270,190 382,236 270,282 158,236" fill="#F7E8E2" stroke="#A74B31" stroke-width="1.8"/>
                <text x="270" y="232" fill="#A74B31" font-size="11.5" font-weight="700" text-anchor="middle">Ada Aktivitas</text>
                <text x="270" y="248" fill="#A74B31" font-size="11.5" font-weight="700" text-anchor="middle">Hari Ini?</text>
                <!-- BELUM -> AI Diary -->
                <line x1="158" y1="236" x2="126" y2="236" stroke="#C98B5B" stroke-width="2" marker-end="url(#arr)"/>
                <text x="140" y="226" fill="#C98B5B" font-size="9.5" font-weight="700" text-anchor="middle" font-family="JetBrains Mono">BELUM</text>
                <rect x="10" y="198" width="112" height="76" rx="8" fill="#F2ECE1" stroke="#C98B5B" stroke-width="1.5"/>
                <text x="66" y="222" fill="#23201E" font-size="10.5" font-weight="700" text-anchor="middle">Streak Mati</text>
                <text x="66" y="239" fill="#23201E" font-size="10.5" font-weight="700" text-anchor="middle">→ AI Diary</text>
                <text x="66" y="256" fill="#635B54" font-size="9.5" text-anchor="middle">Catat Log Harian</text>
                <!-- YA -> Home -->
                <line x1="382" y1="236" x2="416" y2="236" stroke="#3D6B59" stroke-width="2" marker-end="url(#arr)"/>
                <text x="398" y="226" fill="#3D6B59" font-size="9.5" font-weight="700" text-anchor="middle" font-family="JetBrains Mono">YA</text>
                <rect x="420" y="198" width="110" height="76" rx="8" fill="#E6F1EC" stroke="#3D6B59" stroke-width="1.5"/>
                <text x="475" y="224" fill="#3D6B59" font-size="10.5" font-weight="700" text-anchor="middle">Streak Nyala</text>
                <text x="475" y="242" fill="#3D6B59" font-size="10.5" font-weight="700" text-anchor="middle">→ Langsung</text>
                <text x="475" y="258" fill="#3D6B59" font-size="10.5" font-weight="700" text-anchor="middle">Masuk Home</text>
                <!-- Converge -->
                <line x1="270" y1="282" x2="270" y2="314" stroke="#A74B31" stroke-width="2" marker-end="url(#arr)"/>
                <rect x="92" y="318" width="356" height="40" rx="8" fill="#141315"/>
                <text x="270" y="343" fill="#FAF6EF" font-size="11.2" font-weight="700" text-anchor="middle">Update XP, Level, Streak Counter & Evaluasi Title</text>
                <line x1="270" y1="358" x2="270" y2="378" stroke="#3D6B59" stroke-width="2" marker-end="url(#arr)"/>
                <rect x="195" y="382" width="150" height="32" rx="16" fill="#3D6B59"/>
                <text x="270" y="402" fill="#FAF6EF" font-size="11" font-weight="700" text-anchor="middle" font-family="JetBrains Mono">END / READY</text>
              </svg>
            </div>
          </div>

          <!-- Flowchart B Pipeline -->
          <div style="background:#fff; border:1px solid var(--line); border-radius:14px; overflow:hidden; display:flex; flex-direction:column;">
            <div class="mono" style="background:var(--dark); color:var(--terra-soft); padding:10px 16px; font-size:11px; font-weight:700;">FLOWCHART B · AI DIARY & IMPOR CV PDF</div>
            <div style="flex:1; padding:16px 20px; display:flex; flex-direction:column; justify-content:space-between;">
              <div style="background:var(--dark); color:var(--cream); border-radius:10px; padding:10px 14px;">
                <div class="mono" style="font-size:10px; color:var(--terra-soft); font-weight:700;">1. INPUT DATA</div>
                <div style="font-size:12px; margin-top:2px;">User mengirim teks Diary (atau upload PDF CV) + opsional media.</div>
              </div>
              <div style="text-align:center; color:var(--terra); font-weight:800; line-height:0.8;">↓</div>
              <div style="background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:10px 14px;">
                <div class="mono" style="font-size:10px; color:var(--ink); font-weight:700;">2. VALIDASI & KOMPRESI</div>
                <div style="font-size:12px; margin-top:2px;">Cek batas media (&le;420p, &le;60 dtk), ekstrak teks PDF di sisi klien.</div>
              </div>
              <div style="text-align:center; color:var(--terra); font-weight:800; line-height:0.8;">↓</div>
              <div style="background:var(--terra-bg); border:1px solid var(--terra); border-radius:10px; padding:10px 14px;">
                <div class="mono" style="font-size:10px; color:var(--terra); font-weight:700;">3. PROSES AI (GEMINI PROXY)</div>
                <div style="font-size:12px; margin-top:2px;">api/diary.php memanggil Gemini API → JSON &#123;kategori, subKategori[], ringkasan&#125;.</div>
              </div>
              <div style="text-align:center; color:var(--terra); font-weight:800; line-height:0.8;">↓</div>
              <div style="background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:10px 14px;">
                <div class="mono" style="font-size:10px; color:var(--ink); font-weight:700;">4. PENYIMPANAN HYBRID</div>
                <div style="font-size:12px; margin-top:2px;">Media ke Hostinger Uploads; metadata, XP, & relasi ke Supabase Postgres.</div>
              </div>
              <div style="text-align:center; color:var(--terra); font-weight:800; line-height:0.8;">↓</div>
              <div style="background:var(--sage-bg); border:1px solid var(--sage); border-radius:10px; padding:10px 14px;">
                <div class="mono" style="font-size:10px; color:var(--sage); font-weight:700;">5. OUTPUT & PEMBARUAN UI</div>
                <div style="font-size:12px; margin-top:2px;">Render kartu Bento (Pro/Non-Pro), hitung ulang Level & Title evolusi.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">11 / 14</span></div>
    </section>

    <!-- SLIDE 12: ALGORITMA #3A — XP & LEVEL CURVE -->
    <section class="slide" data-notes="Tunjukkan penerapan nyata percabangan if/else if/else (piecewise curve) dan perulangan while akumulator pada file app.js di credo*, plus alasan psikologis desain kurva XP-nya.">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ALGORITMA PEMROGRAMAN  |  ASPEK 2 & 3</div></div>
      <div class="title-block">
        <h1>Penerapan Logika: Kurva XP & Perhitungan Level Dinamis</h1>
        <p>Implementasi nyata Percabangan Bertingkat (if / else if / else) dan Perulangan (while) dari static/js/app.js.</p>
      </div>
      <div class="content" style="flex-direction:row; gap:20px;">
        <div class="code-box" style="flex:1.18; font-size:12px;"><span class="cm">// 1. Percabangan Bertingkat (Piecewise Function)</span>
<span class="kw">FUNCTION</span> <span class="fn">getXpNeededForNextLevel</span>(lv):
    level = MAX(<span class="num">1</span>, FLOOR(lv))
    <span class="kw">IF</span> level &lt;= <span class="num">10</span>:
        <span class="kw">RETURN</span> <span class="num">15</span> + (level - <span class="num">1</span>) * <span class="num">5</span>     <span class="cm">// Cepat: 15 -> 60 XP</span>
    <span class="kw">ELSE IF</span> level &lt;= <span class="num">50</span>:
        <span class="kw">RETURN</span> <span class="num">60</span> + (level - <span class="num">10</span>)        <span class="cm">// Sedang: 61 -> 100 XP</span>
    <span class="kw">ELSE</span>:
        <span class="kw">RETURN</span> MIN(<span class="num">150</span>, <span class="num">100</span> + (level - <span class="num">50</span>)) <span class="cm">// Cap 150 XP/lv</span>

<span class="cm">// 2. Perulangan Akumulator (While Loop)</span>
<span class="kw">FUNCTION</span> <span class="fn">computeLevelStateFromXp</span>(totalXp):
    level = <span class="num">1</span>, levelStartXp = <span class="num">0</span>
    xpNeeded = <span class="fn">getXpNeededForNextLevel</span>(<span class="num">1</span>)

    <span class="kw">WHILE</span> totalXp &gt;= (levelStartXp + xpNeeded) <span class="kw">AND</span> level &lt; <span class="num">999</span>:
        levelStartXp = levelStartXp + xpNeeded
        level = level + <span class="num">1</span>
        xpNeeded = <span class="fn">getXpNeededForNextLevel</span>(level)

    xpInLevel = totalXp - levelStartXp
    progressPct = (xpInLevel / xpNeeded) * <span class="num">100</span>
    <span class="kw">RETURN</span> &#123; level, xpInLevel, xpNeeded, progressPct &#125;</div>

        <div style="flex:1; display:flex; flex-direction:column; gap:16px;">
          <div class="card" style="--accent:var(--terra);">
            <h3>Konsep Pemrograman yang Diterapkan</h3>
            <ul>
              <li><strong>Input Sanitization:</strong> <code>MAX(1, FLOOR(lv))</code> mencegah nilai negatif/desimal merusak perhitungan.</li>
              <li><strong>Piecewise Branching:</strong> 3 fase kurva — dopamin cepat di Lv 1–10, stabil di Lv 11–50, dan menantang hingga Lv 150+.</li>
              <li><strong>While Loop + Guard:</strong> Menghitung lompatan multi-level akurat dengan batas aman <code>level &lt; 999</code> anti infinite loop.</li>
            </ul>
          </div>
          <div style="background:#fff; border:1px solid var(--line); border-radius:14px; padding:14px 18px; flex:1; display:flex; flex-direction:column;">
            <div class="mono" style="font-size:10px; color:var(--terra); font-weight:700; margin-bottom:10px;">KURVA XP/LEVEL (EASY +20 · NORMAL +40 · HARD +75 · VERY HARD +120)</div>
            <div style="flex:1; display:flex; align-items:flex-end; justify-content:space-between; gap:10px; padding-top:16px;">
              <div style="flex:1; text-align:center;"><div class="mono" style="font-size:10.5px; font-weight:700; color:var(--sage);">15</div><div style="height:18px; background:var(--sage); border-radius:4px 4px 0 0; margin:4px 0;"></div><div class="mono" style="font-size:10px; color:var(--muted);">Lv 1</div></div>
              <div style="flex:1; text-align:center;"><div class="mono" style="font-size:10.5px; font-weight:700; color:var(--sage);">35</div><div style="height:38px; background:var(--sage); border-radius:4px 4px 0 0; margin:4px 0;"></div><div class="mono" style="font-size:10px; color:var(--muted);">Lv 5</div></div>
              <div style="flex:1; text-align:center;"><div class="mono" style="font-size:10.5px; font-weight:700; color:var(--ochre);">60</div><div style="height:64px; background:var(--ochre); border-radius:4px 4px 0 0; margin:4px 0;"></div><div class="mono" style="font-size:10px; color:var(--muted);">Lv 10</div></div>
              <div style="flex:1; text-align:center;"><div class="mono" style="font-size:10.5px; font-weight:700; color:var(--ochre);">80</div><div style="height:84px; background:var(--ochre); border-radius:4px 4px 0 0; margin:4px 0;"></div><div class="mono" style="font-size:10px; color:var(--muted);">Lv 30</div></div>
              <div style="flex:1; text-align:center;"><div class="mono" style="font-size:10.5px; font-weight:700; color:var(--terra-soft);">100</div><div style="height:105px; background:var(--terra-soft); border-radius:4px 4px 0 0; margin:4px 0;"></div><div class="mono" style="font-size:10px; color:var(--muted);">Lv 50</div></div>
              <div style="flex:1; text-align:center;"><div class="mono" style="font-size:10.5px; font-weight:700; color:var(--terra);">125</div><div style="height:130px; background:var(--terra); border-radius:4px 4px 0 0; margin:4px 0;"></div><div class="mono" style="font-size:10px; color:var(--muted);">Lv 75</div></div>
              <div style="flex:1; text-align:center;"><div class="mono" style="font-size:10.5px; font-weight:700; color:var(--dark);">150</div><div style="height:152px; background:var(--dark); border-radius:4px 4px 0 0; margin:4px 0;"></div><div class="mono" style="font-size:10px; color:var(--muted);">Lv 100+</div></div>
            </div>
          </div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">12 / 14</span></div>
    </section>

    <!-- SLIDE 13: ALGORITMA #3B — EVOLUSI TITLE & ANTI-OVERLAP -->
    <section class="slide" data-notes="Tunjukkan bagaimana logika Array Filter, syarat majemuk AND, Strict Sub-Category Guard, dan struktur data Map (highestByChain) memecahkan 2 bug UX nyata di credo*.">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ALGORITMA PEMROGRAMAN  |  ASPEK 3</div></div>
      <div class="title-block">
        <h1>Penerapan Logika: Evolusi Title & Proteksi Akurasi Kategori</h1>
        <p>Memecahkan dua masalah nyata pengguna memakai Array Filter, Hash Map Deduplication, dan Strict Sub-Category Guard.</p>
      </div>
      <div class="content" style="gap:16px;">
        <div class="grid-2">
          <div class="card" style="--accent:var(--terra)">
            <h3>Kasus 1: Mencegah Title Bronze Menumpuk</h3>
            <ul>
              <li><strong>Masalah:</strong> Saat naik ke Silver/Gold, Title Bronze lama ikut memenuhi daftar Edit Title.</li>
              <li><strong>Solusi:</strong> Grouping memakai Hash Map (<code>highestByChain</code>) → hanya tier tertinggi per rantai yang ditampilkan.</li>
            </ul>
          </div>
          <div class="card" style="--accent:var(--sage)">
            <h3>Kasus 2: User Gym Tidak Dapat Title Runner</h3>
            <ul>
              <li><strong>Masalah:</strong> Kategori umum "Olahraga" dulu terlalu longgar sehingga user Gym mendapat Title "Morning Walker".</li>
              <li><strong>Solusi:</strong> <em>Strict Sub-Category Guard</em> mengunci evaluasi pada pasangan <code>(category + subCategory)</code>.</li>
            </ul>
          </div>
        </div>
        <div class="grid-2" style="flex:1;">
          <div style="background:#fff; border:1px solid var(--line); border-radius:14px; padding:16px 18px; display:flex; flex-direction:column; justify-content:space-between;">
            <div class="mono" style="font-size:10.5px; color:var(--terra); font-weight:700;">RANTAI EVOLUSI OTOMATIS (CONTOH: GYM & CALISTHENICS)</div>
            <div style="display:flex; align-items:center; gap:12px;"><span class="mono" style="background:var(--ochre); color:#fff; padding:5px 12px; border-radius:99px; font-size:10px; font-weight:700; width:108px; text-align:center;">BRONZE</span><strong style="width:170px; font-size:13px;">Iron Starter</strong><span style="font-size:11.5px; color:var(--muted);">2 karya Gym · Lv 3</span></div>
            <div style="display:flex; align-items:center; gap:12px;"><span class="mono" style="background:var(--muted); color:#fff; padding:5px 12px; border-radius:99px; font-size:10px; font-weight:700; width:108px; text-align:center;">SILVER</span><strong style="width:170px; font-size:13px;">Strength Builder</strong><span style="font-size:11.5px; color:var(--muted);">5 karya Gym · Normal+ · Streak 3h</span></div>
            <div style="display:flex; align-items:center; gap:12px;"><span class="mono" style="background:var(--terra-soft); color:#fff; padding:5px 12px; border-radius:99px; font-size:10px; font-weight:700; width:108px; text-align:center;">GOLD</span><strong style="width:170px; font-size:13px;">Calisthenics Tactician</strong><span style="font-size:11.5px; color:var(--muted);">10 karya Gym · Hard+ · Streak 7h</span></div>
            <div style="display:flex; align-items:center; gap:12px;"><span class="mono" style="background:var(--terra); color:#fff; padding:5px 12px; border-radius:99px; font-size:10px; font-weight:700; width:108px; text-align:center;">PLATINUM</span><strong style="width:170px; font-size:13px;">Hybrid Athlete</strong><span style="font-size:11.5px; color:var(--muted);">18 karya Gym · Hard+ · Streak 14h</span></div>
            <div style="display:flex; align-items:center; gap:12px;"><span class="mono" style="background:var(--dark); color:#fff; padding:5px 12px; border-radius:99px; font-size:10px; font-weight:700; width:108px; text-align:center;">LEGENDARY</span><strong style="width:170px; font-size:13px;">Iron Sovereign</strong><span style="font-size:11.5px; color:var(--muted);">30 karya Gym · Very Hard · Streak 30h</span></div>
          </div>
          <div class="code-box" style="font-size:11.6px;"><span class="cm">// Input: catalog (653 Title), userStats (karya, streak, lv)</span>
unlocked = <span class="fn">FILTER</span>(catalog, t =&gt;
    <span class="fn">checkSubCatMatch</span>(t, userStats) <span class="kw">AND</span>
    userStats.count  &gt;= t.minCount  <span class="kw">AND</span>
    userStats.streak &gt;= t.minStreak <span class="kw">AND</span>
    userStats.level  &gt;= t.minLevel
)

highestByChain = <span class="fn">EMPTY_MAP</span>()
<span class="kw">FOR EACH</span> title <span class="kw">IN</span> unlocked:
    c = title.chainId
    <span class="kw">IF</span> (c <span class="kw">NOT IN</span> highestByChain) <span class="kw">OR</span>
       (<span class="fn">tierRank</span>(title) &gt; <span class="fn">tierRank</span>(highestByChain[c])):
        highestByChain[c] = title   <span class="cm">// Auto-upgrade!</span>

<span class="kw">RETURN</span> <span class="fn">VALUES</span>(highestByChain)       <span class="cm">// Bersih, anti-numpuk</span></div>
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">13 / 14</span></div>
    </section>

    <!-- SLIDE 14: PENUTUP & ARGUMENTASI Q&A -->
    <section class="slide dark" data-notes="Tutup presentasi dengan ringkasan capaian nyata dan gunakan 4 kotak Q&A ini sebagai pegangan cepat tim saat sesi diskusi & tanya jawab bersama dosen penguji.">
      <div class="top-bar"></div>
      <div class="hdr"><div class="brand">credo<span>*</span></div><div class="pill">ASPEK 4 & 5  |  PENUTUP & ARGUMENTASI Q&A</div></div>
      <div class="title-block">
        <h1>Kesimpulan Blueprint & Kesiapan Argumentasi Q&A</h1>
        <p>Ringkasan capaian produk saat ini beserta poin argumentasi kunci untuk sesi diskusi bersama penguji.</p>
      </div>
      <div class="content" style="gap:16px;">
        <div class="grid-4">
          <div style="background:var(--dark-card); border:1.2px solid var(--terra-soft); border-radius:12px; padding:14px 16px;">
            <div style="font-family:'Bricolage Grotesque',sans-serif; font-size:24px; font-weight:800; color:var(--terra-soft);">LIVE V42</div>
            <div style="font-size:12px; margin-top:4px; color:var(--cream);">Online di credo.web.id<br>Bilingual ID & English</div>
          </div>
          <div style="background:var(--dark-card); border:1.2px solid var(--terra-soft); border-radius:12px; padding:14px 16px;">
            <div style="font-family:'Bricolage Grotesque',sans-serif; font-size:24px; font-weight:800; color:var(--terra-soft);">653 TITLES</div>
            <div style="font-size:12px; margin-top:4px; color:var(--cream);">16 Rantai Pro & 16 Non-Pro<br>Auto-Upgrade Evolusi</div>
          </div>
          <div style="background:var(--dark-card); border:1.2px solid var(--terra-soft); border-radius:12px; padding:14px 16px;">
            <div style="font-family:'Bricolage Grotesque',sans-serif; font-size:24px; font-weight:800; color:var(--terra-soft);">ZERO BUDGET</div>
            <div style="font-size:12px; margin-top:4px; color:var(--cream);">Arsitektur Hybrid<br>Hostinger + Supabase + AI</div>
          </div>
          <div style="background:var(--dark-card); border:1.2px solid var(--terra-soft); border-radius:12px; padding:14px 16px;">
            <div style="font-family:'Bricolage Grotesque',sans-serif; font-size:24px; font-weight:800; color:var(--terra-soft);">10 HEURISTICS</div>
            <div style="font-size:12px; margin-top:4px; color:var(--cream);">Lulus Audit Usability<br>Desktop & Mobile-First</div>
          </div>
        </div>
        <div class="mono" style="font-size:11px; color:var(--ochre); font-weight:700;">POIN ARGUMENTASI KUNCI (ANTISIPASI PERTANYAAN DOSEN PENGUJI)</div>
        <div class="grid-2" style="flex:1;">
          <div style="background:var(--dark-card); border:1px solid var(--dark-line); border-radius:12px; padding:14px 18px;">
            <div style="font-size:13.5px; font-weight:700; color:var(--terra-soft); margin-bottom:6px;">Q1: Apa bedanya credo* dengan LinkedIn atau Notion?</div>
            <div style="font-size:12.2px; line-height:1.45;">LinkedIn menuntut hasil akhir formal yang bikin minder; Notion kosong dan butuh setup manual. credo* mengubah log harian 1 menit & CV lama jadi portofolio otomatis + CV ATS.</div>
          </div>
          <div style="background:var(--dark-card); border:1px solid var(--dark-line); border-radius:12px; padding:14px 18px;">
            <div style="font-size:13.5px; font-weight:700; color:var(--terra-soft); margin-bottom:6px;">Q2: Bagaimana mencegah user 'farming' XP/Title palsu?</div>
            <div style="font-size:12.2px; line-height:1.45;">Menerapkan mekanisme anti-farm, kurva XP dinamis, serta syarat majemuk pada Title (jumlah karya spesifik sub-kategori + tingkat kesulitan + konsistensi Streak + Level minimum).</div>
          </div>
          <div style="background:var(--dark-card); border:1px solid var(--dark-line); border-radius:12px; padding:14px 18px;">
            <div style="font-size:13.5px; font-weight:700; color:var(--terra-soft); margin-bottom:6px;">Q3: Mengapa pakai arsitektur Hybrid (Hostinger + Supabase)?</div>
            <div style="font-size:12.2px; line-height:1.45;">Untuk startup bootstrapped (Rp 0/bulan), menyimpan media berat di Hostinger mencegah kuota gratis Supabase cepat penuh, sementara database & auth tetap aman memakai RLS.</div>
          </div>
          <div style="background:var(--dark-card); border:1px solid var(--dark-line); border-radius:12px; padding:14px 18px;">
            <div style="font-size:13.5px; font-weight:700; color:var(--terra-soft); margin-bottom:6px;">Q4: Bagaimana rencana pengembangan selanjutnya?</div>
            <div style="font-size:12.2px; line-height:1.45;">Validasi organik menuju 500 pengguna aktif usia 21–27, penyempurnaan akurasi AI Career Fit, lalu pembukaan donasi sukarela (Trakteer) serta fitur kolaborasi setelah retensi inti terbukti kuat.</div>
          </div>
        </div>
        <div style="text-align:center; font-family:'Bricolage Grotesque',sans-serif; font-size:14.5px; font-weight:700; color:var(--cream);">
          Terima Kasih &nbsp;·&nbsp; Silakan Coba Langsung di <span style="color:var(--terra-soft)">https://credo.web.id</span> &nbsp;·&nbsp; Kelompok Credo*
        </div>
      </div>
      <div class="ftr"><span>Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman</span><span class="pg">14 / 14</span></div>
    </section>

  </div>
</div>

<div class="notes-panel" id="notesPanel">
  <h4>SPEAKER NOTES (TEKAN N UNTUK TUTUP)</h4>
  <div id="notesText"></div>
</div>

<div class="hud">
  <button onclick="prev()">← Prev</button>
  <span id="counter">01 / 14</span>
  <button onclick="next()">Next →</button>
  <button onclick="toggleNotes()">Notes (N)</button>
  <button onclick="toggleFS()">Fullscreen (F)</button>
  <button onclick="window.print()">Export PDF</button>
</div>

<script>
  const slides = Array.from(document.querySelectorAll('.slide'));
  const deck = document.getElementById('deck');
  const counter = document.getElementById('counter');
  const notesPanel = document.getElementById('notesPanel');
  const notesText = document.getElementById('notesText');
  let cur = 0;

  function fit() {{
    const sx = deck.clientWidth / 1280;
    const sy = deck.clientHeight / 720;
    const s = Math.min(sx, sy);
    slides.forEach(el => {{ el.style.transform = `scale(${{s}})`; }});
  }}
  function show(i) {{
    cur = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((el, idx) => el.classList.toggle('active', idx === cur));
    counter.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    notesText.textContent = slides[cur].dataset.notes || '';
  }}
  function next() {{ show(cur + 1); }}
  function prev() {{ show(cur - 1); }}
  function toggleNotes() {{ notesPanel.classList.toggle('open'); }}
  function toggleFS() {{
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  }}
  window.addEventListener('resize', fit);
  window.addEventListener('keydown', (e) => {{
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') next();
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') prev();
    else if (e.key.toLowerCase() === 'n') toggleNotes();
    else if (e.key.toLowerCase() === 'f') toggleFS();
  }});
  fit();
  show(0);
</script>
</body>
</html>
"""

OUT_HTML.write_text(HTML, encoding="utf-8")
print(f"SAVED HTML: {OUT_HTML} ({OUT_HTML.stat().st_size:,} bytes)")

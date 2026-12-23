"""
Build 14-slide Widescreen (16:9) PowerPoint Presentation for Kelompok Credo*:
Covers ALL rubric aspects:
  - Design Thinking & UI/UX: Empathize & Define (User Research, Persona, Empathy Map, Problem Statement),
    Ideate, Prototype & UI/UX (Blueprint, Topologi/Navigasi, Live Screens, 10 Nielsen's Usability Heuristics),
    Presentasi & Komunikasi (full Speaker Notes on every slide), Argumentasi & Diskusi (Q&A Defense).
  - Algoritma Pemrograman (Semester 1): Identifikasi Proses Komputasional, Perancangan Algoritma (Flowcharts),
    Penerapan Logika Pemrograman (Real live XP/Level curve, While-loop, Branching, Title Evolution Deduplication).
"""
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

OUT_DIR = Path(r"d:\Credo\05-docs-brainstorming")
OUT_PPTX = OUT_DIR / "Presentasi_Blueprint_Credo.pptx"
SCREENS_DIR = Path(r"d:\Credo\03-video-content\reels-studio\assets\screens")

# Brand Palette — credo* Editorial Identity
C_CREAM = RGBColor(0xFA, 0xF6, 0xEF)     # #FAF6EF
C_SURFACE = RGBColor(0xF2, 0xEC, 0xE1)   # #F2ECE1
C_WHITE = RGBColor(0xFF, 0xFF, 0xFF)
C_DARK = RGBColor(0x14, 0x13, 0x15)      # #141315 Obsidian Charcoal
C_DARK_CARD = RGBColor(0x1F, 0x1D, 0x21) # #1F1D21
C_INK = RGBColor(0x23, 0x20, 0x1E)       # #23201E
C_MUTED = RGBColor(0x63, 0x5B, 0x54)     # #635B54
C_MUTED_LIGHT = RGBColor(0xB8, 0xB0, 0xA4)
C_TERRA = RGBColor(0xA7, 0x4B, 0x31)     # #A74B31 Primary Brand
C_TERRA_SOFT = RGBColor(0xDF, 0x7B, 0x5E)# #DF7B5E Dark-mode Terracotta
C_TERRA_BG = RGBColor(0xF7, 0xE8, 0xE2)  # Soft tint
C_OCHRE = RGBColor(0xC9, 0x8B, 0x5B)     # #C98B5B
C_SAGE = RGBColor(0x3D, 0x6B, 0x59)      # #3D6B59 Positive/Verify
C_SAGE_BG = RGBColor(0xE6, 0xF1, 0xEC)
C_LINE = RGBColor(0xDF, 0xD7, 0xCB)
C_DARK_LINE = RGBColor(0x34, 0x30, 0x36)

FONT_HEAD = "Segoe UI Semibold"
FONT_BODY = "Segoe UI"
FONT_MONO = "Consolas"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]


def set_bg(slide, color):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_rect(slide, x, y, w, h, fill=None, line=None, line_pt=1.0, rounded=False):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if rounded else MSO_SHAPE.RECTANGLE
    sh = slide.shapes.add_shape(shape_type, Inches(x), Inches(y), Inches(w), Inches(h))
    if rounded and sh.adjustments:
        sh.adjustments[0] = 0.08
    if fill is not None:
        sh.fill.solid()
        sh.fill.fore_color.rgb = fill
    else:
        sh.fill.background()
    if line is not None:
        sh.line.color.rgb = line
        sh.line.width = Pt(line_pt)
    else:
        sh.line.fill.background()
    return sh


def add_oval(slide, x, y, w, h, fill, line=None):
    sh = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x), Inches(y), Inches(w), Inches(h))
    sh.fill.solid()
    sh.fill.fore_color.rgb = fill
    if line:
        sh.line.color.rgb = line
        sh.line.width = Pt(1.2)
    else:
        sh.line.fill.background()
    return sh


def add_diamond(slide, x, y, w, h, fill, line=None, text="", text_color=C_INK, font_size=10):
    sh = slide.shapes.add_shape(MSO_SHAPE.DIAMOND, Inches(x), Inches(y), Inches(w), Inches(h))
    sh.fill.solid()
    sh.fill.fore_color.rgb = fill
    if line:
        sh.line.color.rgb = line
        sh.line.width = Pt(1.4)
    else:
        sh.line.fill.background()
    if text:
        tf = sh.text_frame
        tf.word_wrap = True
        tf.vertical_anchor = MSO_ANCHOR.MIDDLE
        p = tf.paragraphs[0]
        p.alignment = PP_ALIGN.CENTER
        r = p.add_run()
        r.text = text
        r.font.name = FONT_HEAD
        r.font.size = Pt(font_size)
        r.font.bold = True
        r.font.color.rgb = text_color
    return sh


def add_arrow(slide, x, y, w, h, direction="right", fill=C_TERRA):
    m = {
        "right": MSO_SHAPE.RIGHT_ARROW,
        "down": MSO_SHAPE.DOWN_ARROW,
        "left": MSO_SHAPE.LEFT_ARROW,
    }
    sh = slide.shapes.add_shape(m[direction], Inches(x), Inches(y), Inches(w), Inches(h))
    sh.fill.solid()
    sh.fill.fore_color.rgb = fill
    sh.line.fill.background()
    return sh


def add_text(slide, x, y, w, h, text, size=14, bold=False, color=C_INK,
             font=FONT_BODY, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, line_spacing=1.18):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = valign
    tf.margin_left = Inches(0.04)
    tf.margin_right = Inches(0.04)
    tf.margin_top = Inches(0.02)
    tf.margin_bottom = Inches(0.02)
    lines = text.split("\n")
    for idx, ln in enumerate(lines):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        r = p.add_run()
        r.text = ln
        r.font.name = font
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.color.rgb = color
    return tb


def add_bullets(slide, x, y, w, h, items, size=12.5, color=C_INK, bullet_color=C_TERRA, spacing_after=5):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.04)
    tf.margin_right = Inches(0.04)
    tf.margin_top = Inches(0.02)
    tf.margin_bottom = Inches(0.02)
    for idx, item in enumerate(items):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.space_after = Pt(spacing_after)
        p.line_spacing = 1.15
        rb = p.add_run()
        rb.text = "•  "
        rb.font.name = FONT_HEAD
        rb.font.size = Pt(size)
        rb.font.bold = True
        rb.font.color.rgb = bullet_color
        if isinstance(item, tuple):
            lead, rest = item
            r1 = p.add_run()
            r1.text = lead + " "
            r1.font.name = FONT_HEAD
            r1.font.size = Pt(size)
            r1.font.bold = True
            r1.font.color.rgb = color
            r2 = p.add_run()
            r2.text = rest
            r2.font.name = FONT_BODY
            r2.font.size = Pt(size)
            r2.font.color.rgb = color
        else:
            r1 = p.add_run()
            r1.text = item
            r1.font.name = FONT_BODY
            r1.font.size = Pt(size)
            r1.font.color.rgb = color
    return tb


def add_pill(slide, x, y, w, h, label, fill=C_TERRA_BG, text_color=C_TERRA, border=None, size=9.5):
    sh = add_rect(slide, x, y, w, h, fill=fill, line=border, line_pt=0.9, rounded=True)
    if sh.adjustments:
        sh.adjustments[0] = 0.48
    tf = sh.text_frame
    tf.word_wrap = False
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    r = p.add_run()
    r.text = label
    r.font.name = FONT_MONO
    r.font.size = Pt(size)
    r.font.bold = True
    r.font.color.rgb = text_color
    return sh


def add_header(slide, section_tag, title, subtitle, slide_num, total=14, dark=False):
    set_bg(slide, C_DARK if dark else C_CREAM)
    # Top terracotta accent bar
    add_rect(slide, 0, 0, 13.333, 0.08, fill=C_TERRA_SOFT if dark else C_TERRA)
    # Masthead brand left + section pill right
    brand_tb = slide.shapes.add_textbox(Inches(0.55), Inches(0.24), Inches(2.2), Inches(0.4))
    p = brand_tb.text_frame.paragraphs[0]
    r1 = p.add_run()
    r1.text = "credo"
    r1.font.name = FONT_HEAD
    r1.font.size = Pt(18)
    r1.font.bold = True
    r1.font.color.rgb = C_CREAM if dark else C_INK
    r2 = p.add_run()
    r2.text = "*"
    r2.font.name = FONT_HEAD
    r2.font.size = Pt(18)
    r2.font.bold = True
    r2.font.color.rgb = C_TERRA_SOFT if dark else C_TERRA

    pill_fill = C_DARK_CARD if dark else C_TERRA_BG
    pill_fg = C_TERRA_SOFT if dark else C_TERRA
    pill_border = C_TERRA_SOFT if dark else C_TERRA
    add_pill(slide, 8.95, 0.26, 3.83, 0.32, section_tag, fill=pill_fill, text_color=pill_fg, border=pill_border, size=9)

    # Divider line
    add_rect(slide, 0.55, 0.70, 12.23, 0.015, fill=C_DARK_LINE if dark else C_LINE)

    # Main Title & Subtitle
    add_text(slide, 0.55, 0.80, 12.23, 0.52, title, size=24, bold=True,
             color=C_CREAM if dark else C_INK, font=FONT_HEAD)
    add_text(slide, 0.55, 1.32, 12.23, 0.36, subtitle, size=12.5,
             color=C_MUTED_LIGHT if dark else C_MUTED)

    # Footer
    add_rect(slide, 0.55, 7.06, 12.23, 0.012, fill=C_DARK_LINE if dark else C_LINE)
    add_text(slide, 0.55, 7.12, 7.0, 0.28,
             "Kelompok Credo*  |  Blueprint Produk, Design Thinking UI/UX & Algoritma Pemrograman  |  credo.web.id",
             size=9, color=C_MUTED_LIGHT if dark else C_MUTED, font=FONT_MONO)
    add_text(slide, 11.4, 7.12, 1.38, 0.28, f"{slide_num:02d} / {total:02d}",
             size=9.5, bold=True, color=C_TERRA_SOFT if dark else C_TERRA,
             font=FONT_MONO, align=PP_ALIGN.RIGHT)


def set_notes(slide, text):
    notes = slide.notes_slide.notes_text_frame
    notes.text = text.strip()


def add_card(slide, x, y, w, h, title=None, body_items=None, fill=C_WHITE,
             border=C_LINE, accent_top=None, title_color=C_INK, dark=False):
    add_rect(slide, x, y, w, h, fill=fill, line=border, line_pt=1.0, rounded=True)
    if accent_top:
        add_rect(slide, x + 0.12, y, w - 0.24, 0.06, fill=accent_top)
    cy = y + 0.16
    if title:
        add_text(slide, x + 0.18, cy, w - 0.36, 0.38, title, size=13.5, bold=True,
                 color=title_color, font=FONT_HEAD)
        cy += 0.38
    if body_items:
        add_bullets(slide, x + 0.18, cy, w - 0.36, h - (cy - y) - 0.12, body_items,
                    size=11.2, color=C_CREAM if dark else C_INK,
                    bullet_color=C_TERRA_SOFT if dark else C_TERRA, spacing_after=4)


# ==============================================================================
# SLIDE 1 — COVER (DARK OBSIDIAN EDITORIAL)
# ==============================================================================
s1 = prs.slides.add_slide(BLANK)
set_bg(s1, C_DARK)
add_rect(s1, 0, 0, 13.333, 0.12, fill=C_TERRA_SOFT)
add_rect(s1, 0, 7.38, 13.333, 0.12, fill=C_TERRA)

# Left decorative editorial bar
add_rect(s1, 0.72, 1.05, 0.09, 5.25, fill=C_TERRA_SOFT)

add_pill(s1, 1.05, 1.05, 4.95, 0.38, "PRESENTASI PROYEK  |  SEMESTER 1",
         fill=C_DARK_CARD, text_color=C_TERRA_SOFT, border=C_TERRA_SOFT, size=10.5)

# Big credo* wordmark
tb_logo = s1.shapes.add_textbox(Inches(1.02), Inches(1.65), Inches(6.5), Inches(1.3))
p = tb_logo.text_frame.paragraphs[0]
r1 = p.add_run()
r1.text = "credo"
r1.font.name = FONT_HEAD
r1.font.size = Pt(72)
r1.font.bold = True
r1.font.color.rgb = C_CREAM
r2 = p.add_run()
r2.text = "*"
r2.font.name = FONT_HEAD
r2.font.size = Pt(72)
r2.font.bold = True
r2.font.color.rgb = C_TERRA_SOFT

add_text(s1, 1.05, 3.00, 7.3, 0.95,
         "Blueprint Produk, Design Thinking UI/UX,\ndan Algoritma Pemrograman",
         size=26, bold=True, color=C_CREAM, font=FONT_HEAD, line_spacing=1.18)

add_text(s1, 1.05, 4.08, 7.1, 0.85,
         "Platform dokumentasi progres harian, pemetaan jati diri karier (Archetype),\ndan portofolio terpisah Profesional vs Non-Profesional bagi usia 21–27 tahun.",
         size=13.5, color=C_MUTED_LIGHT, line_spacing=1.3)

# Team card bottom-left
add_rect(s1, 1.05, 5.20, 7.05, 1.15, fill=C_DARK_CARD, line=C_DARK_LINE, line_pt=1.0, rounded=True)
add_text(s1, 1.28, 5.32, 6.6, 0.28, "KELOMPOK CREDO*  |  LIVE PRODUCT: HTTPS://CREDO.WEB.ID",
         size=9.5, bold=True, color=C_TERRA_SOFT, font=FONT_MONO)
add_text(s1, 1.28, 5.64, 6.6, 0.62,
         "1. Fattahul Amar    2. Muhammad Fakhri    3. Shakila Bunga    4. Arinda",
         size=13, bold=True, color=C_CREAM, font=FONT_BODY)

# Right side: Live Product Preview Card
add_rect(s1, 8.55, 1.05, 4.15, 5.30, fill=C_DARK_CARD, line=C_DARK_LINE, line_pt=1.2, rounded=True)
add_text(s1, 8.75, 1.22, 3.75, 0.30, "LIVE PREVIEW  ·  CREDO.WEB.ID (V42)",
         size=9, bold=True, color=C_TERRA_SOFT, font=FONT_MONO, align=PP_ALIGN.CENTER)
mob_img = SCREENS_DIR / "screen_mobile_profile.png"
if mob_img.exists():
    s1.shapes.add_picture(str(mob_img), Inches(9.40), Inches(1.62), height=Inches(4.52))

set_notes(s1, """
SPEAKER NOTES SLIDE 1 (Pembukaan — 30 detik):
- Salam pembuka dari Kelompok Credo* (Fattahul Amar, Muhammad Fakhri, Shakila Bunga, Arinda).
- Hari ini kami memaparkan blueprint produk credo* yang sudah live di credo.web.id, mencakup dua sisi penilaian sekaligus:
  1) Pendekatan Design Thinking & UI/UX (Empathize, Define, Ideate, Prototype, Nielsen's Usability Heuristics).
  2) Aspek Algoritma Pemrograman (proses komputasional, flowchart, pseudocode, dan penerapan logika di kode nyata).
""")

# ==============================================================================
# SLIDE 2 — BLUEPRINT CREDO* SAAT INI (PRODUCT & SYSTEM ARCHITECTURE)
# ==============================================================================
s2 = prs.slides.add_slide(BLANK)
add_header(s2, "BLUEPRINT PRODUK  |  V42 LIVE",
           "Blueprint Produk & Arsitektur Sistem credo* Saat Ini",
           "Bukan sekadar konsep statis — credo* sudah beroperasi penuh di credo.web.id dengan 4 pilar fitur dan arsitektur hybrid hemat biaya.",
           2)

# 4 Core Product Pillars (top row)
pillars = [
    ("01  AI DIARY & STREAK", C_TERRA, [
        ("Daily Gatekeeper:", "Jika streak hari ini belum aktif, user diarahkan ke AI Diary privat dulu."),
        ("Auto-Categorize:", "AI Gemini menebak kategori & sub-kategori dari laporan harian."),
        ("Lampiran Galeri:", "Bisa paste screenshot (Ctrl+V), foto, & video singkat (maks 5 file)."),
    ]),
    ("02  DUAL SHOWCASE", C_OCHRE, [
        ("Pro vs Non-Pro:", "Pemisahan tegas antara portofolio kerja dan ruang hobi personal."),
        ("Bento Grid:", "Tampilan kartu visual modern dengan filter kategori & kontrol cover."),
        ("Impor CV PDF:", "Upload CV lama (PDF) -> AI ekstrak jadi kartu pengalaman otomatis."),
    ]),
    ("03  GAMIFIKASI & ARAH", C_SAGE, [
        ("XP & Level Curve:", "Kurva cepat di awal (dopamin) hingga Level 150+ untuk pemakaian 1 tahun."),
        ("653 Title Evolusi:", "Tier Bronze -> Legendary otomatis upgrade agar tidak menumpuk."),
        ("Archetype & Career Fit:", "Statistik privat + rekomendasi profesi paling cocok & Story Card."),
    ]),
    ("04  EXPORT CV ATS", C_INK, [
        ("Ramah Mesin ATS:", "Format teks terstruktur yang mudah dibaca sistem seleksi HRD."),
        ("AI Polish Review:", "AI memoles bahasa pengalaman agar lebih profesional sebelum unduh."),
        ("Privasi Nama Asli:", "Nama legal asli tersimpan privat, hanya tampil saat ekspor CV Pro."),
    ]),
]
for idx, (ptitle, pcol, pitems) in enumerate(pillars):
    px = 0.55 + idx * 3.10
    add_card(s2, px, 1.80, 2.93, 3.02, title=ptitle, body_items=pitems,
             fill=C_WHITE, border=C_LINE, accent_top=pcol, title_color=pcol)

# Bottom Row: Hybrid System Architecture Blueprint
add_rect(s2, 0.55, 5.02, 12.23, 1.85, fill=C_DARK, line=C_DARK_LINE, rounded=True)
add_text(s2, 0.80, 5.14, 11.7, 0.30,
         "ARSITEKTUR TEKNIS HYBRID (ZERO-BUDGET BOOTSTRAPPED — CREDO.WEB.ID)",
         size=10.5, bold=True, color=C_TERRA_SOFT, font=FONT_MONO)

arch_nodes = [
    ("FRONTEND SPA", "HTML5, CSS3, Vanilla JS\nBilingual ID/EN, Dark/Light\nSEO + JSON-LD + llms.txt", C_TERRA_SOFT),
    ("HOSTINGER PHP API", "api/diary.php (Proxy AI)\napi/upload.php (Media)\nStorage Lokal Hemat Kuota", C_OCHRE),
    ("SUPABASE CLOUD", "Auth (Email + Reset PW)\nPostgreSQL + RLS Policies\nRealtime Feed, Like, Mention", C_SAGE),
    ("GEMINI AI ENGINE", "AI Diary Conversational\nAuto-Tagging Kategori\nCV PDF Parser & ATS Polish", C_CREAM),
]
for i, (atitle, adesc, acol) in enumerate(arch_nodes):
    ax = 0.80 + i * 2.98
    add_rect(s2, ax, 5.52, 2.65, 1.18, fill=C_DARK_CARD, line=acol, line_pt=1.2, rounded=True)
    add_text(s2, ax + 0.12, 5.60, 2.41, 0.28, atitle, size=10.5, bold=True, color=acol, font=FONT_MONO)
    add_text(s2, ax + 0.12, 5.88, 2.41, 0.78, adesc, size=9.8, color=C_CREAM, line_spacing=1.18)
    if i < 3:
        add_arrow(s2, ax + 2.71, 6.00, 0.21, 0.22, direction="right", fill=C_TERRA_SOFT)

set_notes(s2, """
SPEAKER NOTES SLIDE 2 (Blueprint Produk Saat Ini — 60 detik):
- Jelaskan 4 pilar utama credo* versi live (v42): AI Diary + Streak, Dual Bento Showcase (Pro vs Non-Pro) + Impor CV PDF, Gamifikasi 653 Title Evolusi + Archetype, serta 1-Klik AI Polish Export CV ATS.
- Tekankan arsitektur Hybrid: media foto/video disimpan di Hostinger storage agar hemat kuota, autentikasi & database relasional memakai Supabase PostgreSQL (RLS), dan kecerdasan buatan via Gemini API proxy PHP yang aman (API key tidak bocor ke browser).
""")

# ==============================================================================
# SLIDE 3 — EMPATHIZE: USER RESEARCH & TEMUAN LAPANGAN
# ==============================================================================
s3 = prs.slides.add_slide(BLANK)
add_header(s3, "ASPEK 1  |  EMPATHIZE & DEFINE",
           "Empathize: Riset Pengguna & Validasi Lapangan",
           "Riset kualitatif, observasi perilaku usia 21–27 tahun, dan uji coba langsung prototipe menghasilkan 4 temuan kritis.",
           3)

# Left panel: Research Setup + Metrics
add_rect(s3, 0.55, 1.82, 4.15, 5.02, fill=C_WHITE, line=C_LINE, rounded=True)
add_rect(s3, 0.55, 1.82, 4.15, 0.08, fill=C_TERRA)
add_text(s3, 0.78, 2.02, 3.7, 0.34, "Metodologi & Target Riset", size=14.5, bold=True, color=C_TERRA, font=FONT_HEAD)
add_bullets(s3, 0.78, 2.44, 3.7, 2.30, [
    ("Target Utama:", "Usia 21–27 tahun (fresh graduate, pencari kerja, early-career creative & tech)."),
    ("Mengapa bukan 17–20?", "Hasil uji awal menunjukkan mahasiswa awal belum merasakan urgensi portofolio karier."),
    ("Metode:", "Observasi langsung, wawancara informal, dan Usability Testing pada pengguna awal."),
    ("Fokus Observasi:", "Kebiasaan menyimpan karya, kendala membuat CV, serta friksi navigasi aplikasi."),
], size=11.5, spacing_after=7)

# Highlight stat box inside left panel
add_rect(s3, 0.78, 5.05, 3.69, 1.56, fill=C_TERRA_BG, line=C_TERRA, line_pt=1.0, rounded=True)
add_text(s3, 0.96, 5.18, 3.35, 0.30, "PIVOT PENTING HASIL TESTING", size=10, bold=True, color=C_TERRA, font=FONT_MONO)
add_text(s3, 0.96, 5.48, 3.35, 1.05,
         "Pengguna awal merasa aplikasi terlalu kompleks jika langsung dijejali fitur Komunitas & banyak menu. Kami menyederhanakan alur inti menjadi 4 tab bersih agar retensi naik drastis.",
         size=11, color=C_INK, line_spacing=1.22)

# Right panel: 4 Key Research Findings (2x2 grid)
findings = [
    ("01  Karya Hilang & Tersebar", C_TERRA,
     "Mayoritas responden mengerjakan banyak proyek, tugas, dan freelance, namun tercecer di chat WA, Google Drive lama, dan galeri HP bersama screenshot resi."),
    ("02  Sindrom Jack of All Trades", C_OCHRE,
     "Banyak anak muda 21–27 bisa berbagai hal (desain, nulis, bisnis, ngoding), tetapi bingung merumuskan jati diri dan posisi kerja saat harus melamar."),
    ("03  Fobia Halaman Kosong CV", C_SAGE,
     "Responden menunda membuat portofolio karena malas mengetik ulang pengalaman dari nol dan panik lupa detail capaian saat butuh melamar mendadak."),
    ("04  Tekanan Sosial & Campur Aduk", C_INK,
     "Di LinkedIn terasa terlalu kaku/pamer, sedangkan di Instagram terlalu santai. Progres hobi (gym, lari, masak) tidak punya ruang aman yang terpisah dari CV kerja."),
]
for idx, (ftitle, fcol, fdesc) in enumerate(findings):
    col = idx % 2
    row = idx // 2
    fx = 4.95 + col * 4.02
    fy = 1.82 + row * 2.58
    add_rect(s3, fx, fy, 3.82, 2.38, fill=C_WHITE, line=C_LINE, rounded=True)
    add_rect(s3, fx + 0.14, fy, 3.54, 0.06, fill=fcol)
    add_text(s3, fx + 0.22, fy + 0.22, 3.38, 0.36, ftitle, size=14, bold=True, color=fcol, font=FONT_HEAD)
    add_text(s3, fx + 0.22, fy + 0.66, 3.38, 1.56, fdesc, size=11.8, color=C_INK, line_spacing=1.25)

set_notes(s3, """
SPEAKER NOTES SLIDE 3 (User Research — 45 detik):
- Kami melakukan riset ke audiens 21–27 tahun sekaligus mengevaluasi feedback uji coba tahap awal (Design Thinking Worksheet).
- Empat pola masalah muncul berulang: karya tercecer, bingung arah karena jack-of-all-trades, malas input portofolio dari nol, dan tidak ada batas aman antara karya kerja vs hobi.
- Dari testing juga kami berani melakukan simplifikasi drastis: menghapus tab Komunitas di rilis awal agar produk tetap ringan, fokus, dan langsung terasa manfaatnya.
""")

# ==============================================================================
# SLIDE 4 — EMPATHIZE: USER PERSONA & EMPATHY MAP
# ==============================================================================
s4 = prs.slides.add_slide(BLANK)
add_header(s4, "ASPEK 1  |  USER PERSONA & EMPATHY MAP",
           "User Persona & 4-Quadrant Empathy Map",
           "Representasi pengguna inti credo* beserta pemetaan empati menyeluruh (Says, Thinks, Does, Feels).",
           4)

# Left: Persona Profile Card
add_rect(s4, 0.55, 1.82, 4.30, 5.02, fill=C_DARK, line=C_DARK_LINE, rounded=True)
add_oval(s4, 0.82, 2.04, 0.86, 0.86, fill=C_TERRA_SOFT)
add_text(s4, 0.82, 2.22, 0.86, 0.48, "RA", size=22, bold=True, color=C_CREAM, font=FONT_HEAD, align=PP_ALIGN.CENTER)

add_text(s4, 1.82, 2.05, 2.85, 0.36, "Raka Pratama, 23 thn", size=16, bold=True, color=C_CREAM, font=FONT_HEAD)
add_text(s4, 1.82, 2.40, 2.85, 0.52, "Fresh Graduate / Junior Generalist\nJakarta  ·  Aktif di HP & Laptop",
         size=10.5, color=C_MUTED_LIGHT, line_spacing=1.2)

add_rect(s4, 0.80, 3.06, 3.80, 0.015, fill=C_DARK_LINE)
add_text(s4, 0.80, 3.18, 3.80, 0.62,
         "\"Aku ngerjain banyak hal — desain, bikin konten, bantu UMKM, nge-gym — tapi pas bikin CV malah bingung mau nulis apa.\"",
         size=10.8, color=C_TERRA_SOFT, line_spacing=1.22)

add_text(s4, 0.80, 3.92, 3.80, 0.28, "GOALS (TUJUAN)", size=9.5, bold=True, color=C_OCHRE, font=FONT_MONO)
add_bullets(s4, 0.80, 4.20, 3.80, 1.15, [
    "Punya portofolio rapi & CV ATS siap kirim kapan saja.",
    "Tahu pola skill terkuat dan posisi kerja paling cocok.",
    "Tetap bisa mencatat progres hobi tanpa beban kerja.",
], size=10.5, color=C_CREAM, bullet_color=C_TERRA_SOFT, spacing_after=3)

add_text(s4, 0.80, 5.42, 3.80, 0.28, "PAIN POINTS (HAMBATAN)", size=9.5, bold=True, color=C_OCHRE, font=FONT_MONO)
add_bullets(s4, 0.80, 5.70, 3.80, 1.05, [
    "Lupa capaian 6 bulan lalu karena tidak pernah dicatat.",
    "Mager mengisi form portofolio panjang dari nol.",
    "Minder melihat feed LinkedIn yang terasa kaku.",
], size=10.5, color=C_CREAM, bullet_color=C_TERRA_SOFT, spacing_after=3)

# Right: 4-Quadrant Empathy Map
quads = [
    ("SAYS (YANG DIUCAPKAN)", C_TERRA, [
        "\"CV-ku masih kosong, padahal dulu sibuk banget.\"",
        "\"Aku bisa beberapa hal, tapi gak ada yang jago banget.\"",
        "\"Loker entry-level kok syaratnya 3 tahun pengalaman?\"",
    ]),
    ("THINKS (YANG DIPIKIRKAN)", C_OCHRE, [
        "Takut telat membangun karier dibanding teman seangkatan.",
        "Ragu apakah proyek kecil & hobi layak disimpan.",
        "Ingin sistem yang cepat, tidak ribet, dan gratis.",
    ]),
    ("DOES (YANG DILAKUKAN)", C_SAGE, [
        "Menyimpan file karya acak di chat, Drive, dan galeri HP.",
        "Begadang 3 jam mendesain CV hanya saat ada loker mendadak.",
        "Sesekali mencatat aktivitas di Notes tapi berhenti di hari ke-3.",
    ]),
    ("FEELS (YANG DIRASAKAN)", C_INK, [
        "Cemas (impostor syndrome) & kurang percaya diri saat melamar.",
        "Kewalahan oleh hustle culture yang menuntut semua serba cuan.",
        "Lega & termotivasi jika progres kecilnya terlihat nyata.",
    ]),
]
for idx, (qtitle, qcol, qitems) in enumerate(quads):
    c = idx % 2
    r = idx // 2
    qx = 5.10 + c * 3.92
    qy = 1.82 + r * 2.58
    add_card(s4, qx, qy, 3.76, 2.40, title=qtitle, body_items=qitems,
             fill=C_WHITE, border=C_LINE, accent_top=qcol, title_color=qcol)

set_notes(s4, """
SPEAKER NOTES SLIDE 4 (User Persona & Empathy Map — 45 detik):
- Perkenalkan Persona Raka (23 tahun), mewakili mayoritas target usia 21–27 yang multitalenta tapi tidak terdokumentasi.
- Empathy Map 4 kuadran memperlihatkan gap psikologis utama: secara aksi (Does) ia aktif berkarya, tetapi secara emosi (Feels) ia merasa kosong karena bukti prosesnya tidak pernah tersusun sistematis.
""")

# ==============================================================================
# SLIDE 5 — DEFINE: IDENTIFIKASI MASALAH & PROBLEM STATEMENT
# ==============================================================================
s5 = prs.slides.add_slide(BLANK)
add_header(s5, "ASPEK 1  |  DEFINE & PROBLEM STATEMENT",
           "Define: Akar Masalah & Rumusan Problem Statement",
           "Mensintesis temuan empati menjadi tiga akar masalah utama dan satu Problem Statement yang tajam.",
           5)

# 3 Root Causes Row
roots = [
    ("MASALAH #1", "Amnesia Progres & Friksi Dokumentasi", C_TERRA,
     "Karya dan pencapaian harian tidak dicatat rutin karena proses pembuatan portofolio konvensional terasa berat, formal, dan menuntut kesempurnaan."),
    ("MASALAH #2", "Kebingungan Arah (Jack of All Trades)", C_OCHRE,
     "Tanpa pemetaan data lintas kategori, pengguna tidak bisa membaca pola kekuatan dirinya sendiri dan kesulitan menentukan posisi karier yang tepat."),
    ("MASALAH #3", "Bercampurnya Identitas Kerja & Hobi", C_SAGE,
     "Platform yang ada memaksa pengguna memilih antara terlalu kaku (CV formal) atau terlalu santai (medsos), sehingga CV tidak fokus dan hobi tidak punya arsip."),
]
for idx, (tag, rtitle, rcol, rdesc) in enumerate(roots):
    rx = 0.55 + idx * 4.15
    add_rect(s5, rx, 1.85, 3.92, 2.38, fill=C_WHITE, line=C_LINE, rounded=True)
    add_pill(s5, rx + 0.18, 2.02, 1.35, 0.28, tag, fill=C_TERRA_BG if idx == 0 else C_SURFACE,
             text_color=rcol, size=9)
    add_text(s5, rx + 0.18, 2.38, 3.56, 0.42, rtitle, size=14, bold=True, color=C_INK, font=FONT_HEAD)
    add_text(s5, rx + 0.18, 2.86, 3.56, 1.25, rdesc, size=11.5, color=C_MUTED, line_spacing=1.24)

# Down arrow into Problem Statement
add_arrow(s5, 6.45, 4.34, 0.42, 0.34, direction="down", fill=C_TERRA)

# Big Problem Statement + HMW Box
add_rect(s5, 0.55, 4.78, 12.23, 2.08, fill=C_DARK, line=C_TERRA_SOFT, line_pt=1.5, rounded=True)
add_text(s5, 0.85, 4.94, 11.6, 0.28, "PROBLEM STATEMENT (POINT OF VIEW)  &  HOW MIGHT WE",
         size=10, bold=True, color=C_TERRA_SOFT, font=FONT_MONO)
add_text(s5, 0.85, 5.26, 11.6, 0.78,
         "Dewasa muda usia 21–27 tahun yang aktif mengerjakan beragam proyek dan hobi membutuhkan cara yang ringan, konsisten, dan terstruktur untuk mendokumentasikan progres harian — karena tanpa rekam jejak terpisah antara profesional dan personal, mereka kehilangan bukti kerja, bingung arah karier, dan kesulitan menyusun CV ramah ATS saat peluang datang.",
         size=12.5, bold=True, color=C_CREAM, line_spacing=1.25)
add_rect(s5, 0.85, 6.18, 11.6, 0.52, fill=C_DARK_CARD, line=C_DARK_LINE, rounded=True)
add_text(s5, 1.05, 6.26, 11.2, 0.36,
         "HMW: Bagaimana kita merancang platform yang mengubah catatan harian 1 menit & CV lama menjadi portofolio rapi, peta karier (Archetype), dan CV ATS otomatis?",
         size=11.5, bold=True, color=C_OCHRE)

set_notes(s5, """
SPEAKER NOTES SLIDE 5 (Define & Problem Statement — 45 detik):
- Dari empati tadi, kami mengerucutkan masalah menjadi 3 akar utama: Amnesia Progres, Kebingungan Arah Jack of All Trades, dan Campur Aduk Identitas Kerja vs Hobi.
- Rumusan Problem Statement & pertanyaan How Might We (HMW) inilah yang menjadi kompas tunggal dalam merancang setiap fitur credo*.
""")

# ==============================================================================
# SLIDE 6 — IDEATE: PEMETAAN IDE SOLUSI & DIFERENSIASI
# ==============================================================================
s6 = prs.slides.add_slide(BLANK)
add_header(s6, "ASPEK 2  |  IDEATE",
           "Ideate: Kreativitas Solusi & Kesesuaian Terhadap Masalah",
           "Setiap fitur di credo* lahir langsung dari masalah spesifik — bukan sekadar menumpuk fitur tanpa alasan.",
           6)

# 4 Mapping Rows (Problem -> Ideate Solution -> Fitur Nyata)
mappings = [
    ("Lupa progres harian &\nmalas input dari nol",
     "Jurnal cepat 1 menit + impor otomatis dari CV yang sudah ada",
     "AI Diary Privat (auto-kategori Gemini) + Impor CV PDF ke Bento Showcase"),
    ("Bingung arah karier\n(Jack of All Trades)",
     "Agregasi data lintas kategori menjadi profil pola keahlian visual",
     "Statistik Privat, Archetype Persona & Rekomendasi Profesi (Career Fit)"),
    ("Karya kerja & hobi\nsaling bercampur",
     "Pemisahan kanal portofolio dan sistem penghargaan sesuai minat",
     "Dual Showcase (Profesional vs Non-Pro) + 653 Title Evolusi Spesifik"),
    ("Panik buat CV ATS\nsaat ada loker mendadak",
     "Generator CV terstruktur yang dipoles bahasanya oleh AI",
     "1-Klik AI Polish Review + Export CV ATS + Privasi Nama Lengkap Asli"),
]

# Column Headers
headers = [
    (0.55, 3.10, "PERMASALAHAN (DEFINE)", C_MUTED),
    (4.05, 3.95, "IDE SOLUSI KREATIF (IDEATE)", C_OCHRE),
    (8.40, 4.38, "FITUR TERIMPLEMENTASI DI CREDO*", C_TERRA),
]
for hx, hw, htxt, hcol in headers:
    add_rect(s6, hx, 1.80, hw, 0.38, fill=hcol, rounded=True)
    add_text(s6, hx + 0.12, 1.85, hw - 0.24, 0.28, htxt, size=10, bold=True, color=C_CREAM, font=FONT_MONO)

for i, (prob, idea, feat) in enumerate(mappings):
    ry = 2.30 + i * 0.90
    add_rect(s6, 0.55, ry, 3.10, 0.78, fill=C_WHITE, line=C_LINE, rounded=True)
    add_text(s6, 0.70, ry + 0.12, 2.82, 0.56, prob, size=11, bold=True, color=C_INK, valign=MSO_ANCHOR.MIDDLE)

    add_arrow(s6, 3.72, ry + 0.28, 0.26, 0.22, direction="right", fill=C_OCHRE)

    add_rect(s6, 4.05, ry, 3.95, 0.78, fill=C_SURFACE, line=C_LINE, rounded=True)
    add_text(s6, 4.20, ry + 0.10, 3.65, 0.58, idea, size=11, color=C_INK, valign=MSO_ANCHOR.MIDDLE)

    add_arrow(s6, 8.07, ry + 0.28, 0.26, 0.22, direction="right", fill=C_TERRA)

    add_rect(s6, 8.40, ry, 4.38, 0.78, fill=C_TERRA_BG, line=C_TERRA, line_pt=1.0, rounded=True)
    add_text(s6, 8.55, ry + 0.10, 4.08, 0.58, feat, size=11, bold=True, color=C_TERRA, valign=MSO_ANCHOR.MIDDLE)

# Bottom Differentiation Bar
add_rect(s6, 0.55, 5.98, 12.23, 0.92, fill=C_DARK, rounded=True)
add_text(s6, 0.80, 6.08, 3.2, 0.28, "POSISI UNIK CREDO*", size=10, bold=True, color=C_TERRA_SOFT, font=FONT_MONO)
add_text(s6, 0.80, 6.34, 11.75, 0.46,
         "vs LinkedIn (terlalu formal & bikin minder)   ·   vs Notion (kosong & butuh setup manual)   ·   vs Medsos (tidak bisa jadi CV ATS)   ->   credo* menjembatani ketiganya dalam 1 alur ringan.",
         size=11.2, color=C_CREAM)

set_notes(s6, """
SPEAKER NOTES SLIDE 6 (Ideate — 45 detik):
- Pada tahap Ideate, kami memastikan setiap ide solusi memiliki traceability 1-banding-1 terhadap masalah di tahap Define.
- Nilai kebaruan utama credo*: menggabungkan kehangatan jurnal harian (AI Diary + Streak) dengan output karier konkret (Dual Bento Showcase + Archetype + 1-Klik CV ATS), sehingga mengisi celah antara LinkedIn, Notion, dan media sosial biasa.
""")

# ==============================================================================
# SLIDE 7 — PROTOTYPE & UI/UX: TOPOLOGI & NAVIGASI (IA)
# ==============================================================================
s7 = prs.slides.add_slide(BLANK)
add_header(s7, "ASPEK 3  |  PROTOTYPE & UI/UX (TOPOLOGI)",
           "Topologi Navigasi & Information Architecture (IA)",
           "Struktur navigasi dangkal (maksimal 2 klik ke fitur inti), konsisten antara Desktop dan Mobile, dengan dukungan tombol Back natif.",
           7)

# Top Level Entry Flow
add_rect(s7, 0.55, 1.85, 2.35, 0.78, fill=C_DARK, rounded=True)
add_text(s7, 0.65, 1.98, 2.15, 0.52, "Auth Gate\nLogin / Sign Up / Reset", size=11, bold=True, color=C_CREAM, align=PP_ALIGN.CENTER)

add_arrow(s7, 2.98, 2.13, 0.32, 0.22, direction="right", fill=C_TERRA)

add_diamond(s7, 3.38, 1.72, 2.25, 1.04, fill=C_TERRA_BG, line=C_TERRA, text="Streak Hari Ini\nSudah Aktif?", text_color=C_TERRA, font_size=10)

# YES -> Home, NO -> AI Diary
add_arrow(s7, 5.70, 2.13, 0.40, 0.22, direction="right", fill=C_SAGE)
add_text(s7, 5.66, 1.84, 0.52, 0.25, "YA", size=9, bold=True, color=C_SAGE, font=FONT_MONO, align=PP_ALIGN.CENTER)

add_rect(s7, 6.18, 1.85, 2.75, 0.78, fill=C_SAGE_BG, line=C_SAGE, line_pt=1.2, rounded=True)
add_text(s7, 6.28, 1.98, 2.55, 0.52, "Langsung Masuk\nBeranda (Home Feed)", size=11, bold=True, color=C_SAGE, align=PP_ALIGN.CENTER)

add_arrow(s7, 9.02, 2.13, 0.35, 0.22, direction="right", fill=C_OCHRE)
add_text(s7, 8.95, 1.84, 0.60, 0.25, "BELUM", size=8.5, bold=True, color=C_OCHRE, font=FONT_MONO, align=PP_ALIGN.CENTER)

add_rect(s7, 9.45, 1.85, 3.33, 0.78, fill=C_TERRA_BG, line=C_TERRA, line_pt=1.2, rounded=True)
add_text(s7, 9.55, 1.98, 3.13, 0.52, "Arahkan ke AI Diary Dulu\n(Laporan Harian -> Streak Nyala)", size=10.8, bold=True, color=C_TERRA, align=PP_ALIGN.CENTER)

# 5 Main Navigation Nodes
add_text(s7, 0.55, 2.98, 12.2, 0.30, "PETA HALAMAN UTAMA (MOBILE BOTTOM BAR: HOME · SEARCH · + · DIARY · PROFILE)",
         size=10, bold=True, color=C_TERRA, font=FONT_MONO)

nav_cols = [
    ("1. HOME (BERANDA)", C_TERRA, [
        "Composer 1 kotak ringkas (teks, link, kamera/galeri, semat portfolio).",
        "Card ringkas rapi (media dibuka saat diklik).",
        "Like, komentar ber-like, mention @user, & link share 1 post.",
    ]),
    ("2. SEARCH", C_OCHRE, [
        "Pencarian user, karya, dan kategori real-time.",
        "Rekomendasi teman serupa (Similar Peers).",
        "Filter cepat lintas bidang Pro & Hobi.",
    ]),
    ("3. + UPLOAD KARYA", C_SAGE, [
        "Upload Cover + hingga 5 foto/video singkat (420p, maks 15–60 dtk).",
        "Pilih Pro vs Non-Pro, multi sub-kategori, & tingkat kesulitan XP.",
        "Support Ctrl+V screenshot & kamera langsung.",
    ]),
    ("4. AI DIARY", C_INK, [
        "Chat privat harian dengan AI Gemini (ID/EN).",
        "Auto-tebak kategori & langsung tambah poin progres.",
        "Bisa melampirkan bukti gambar langsung ke Showcase.",
    ]),
    ("5. PROFILE & MENU", C_TERRA, [
        "Bento Grid Showcase (Pro / Non-Pro) + Sertifikat PDF.",
        "Hamburger Menu: Edit Profil, Impor CV PDF, Export CV ATS.",
        "Statistik & Archetype, Edit Title, Panduan, Bahasa & Tema.",
    ]),
]
for idx, (ntitle, ncol, nitems) in enumerate(nav_cols):
    nx = 0.55 + idx * 2.48
    add_card(s7, nx, 3.34, 2.34, 3.52, title=ntitle, body_items=nitems,
             fill=C_WHITE, border=C_LINE, accent_top=ncol, title_color=ncol)

set_notes(s7, """
SPEAKER NOTES SLIDE 7 (Topologi & Navigasi — 50 detik):
- Topologi navigasi credo* menggunakan pola Hub-and-Spoke dangkal: seluruh fitur inti dapat diakses maksimal dalam 1–2 tap.
- Keunikan alur awal kami adalah Daily Streak Gatekeeper: jika user belum mencatat progres hari ini, mereka diarahkan ke AI Diary agar kebiasaan konsisten terbentuk; jika sudah aktif, langsung masuk Beranda.
- Di Mobile, navigasi bawah (Home, Search, +, Diary, Profile) mengikuti prinsip thumb-zone dan history API agar tombol Back HP kembali ke halaman sebelumnya, bukan langsung keluar aplikasi.
""")

# ==============================================================================
# SLIDE 8 — PROTOTYPE & UI/UX: VISUAL PRODUK LIVE (REAL SCREENSHOTS)
# ==============================================================================
s8 = prs.slides.add_slide(BLANK)
add_header(s8, "ASPEK 3  |  KUALITAS PROTOTYPE LIVE",
           "Tampilan Prototipe Fungsional (Live di credo.web.id)",
           "Desain editorial anti-slop dengan hirarki visual tegas, warna identitas Terracotta (#A74B31), prinsip Gestalt, dan affordance jelas.",
           8)

# 3 Screenshot Showcase Cards
cards_ui = [
    ("1. PROFIL & ARCHETYPE", SCREENS_DIR / "screen_desktop_profile.png",
     "Hierarki profil bersih: Peta Arah Archetype, streak aktif, lencana Title evolusi, dan navigasi ringkas."),
    ("2. DUAL BENTO SHOWCASE", SCREENS_DIR / "screen_showcase_bento.png",
     "Grid bento terpisah antara tab Profesional & Non-Profesional, filter kategori dropdown, dan cover kustom."),
    ("3. AI POLISH & EXPORT CV ATS", SCREENS_DIR / "screen_cv_polish.png",
     "Modal review sebelum ekspor: pilihan nama lengkap privat, 1-klik poles bahasa AI, dan PDF ramah ATS."),
]
for idx, (ctitle, img_path, cdesc) in enumerate(cards_ui):
    cx = 0.55 + idx * 4.15
    add_rect(s8, cx, 1.82, 3.92, 4.98, fill=C_WHITE, line=C_LINE, rounded=True)
    add_rect(s8, cx, 1.82, 3.92, 0.42, fill=C_DARK)
    add_text(s8, cx + 0.14, 1.90, 3.64, 0.28, ctitle, size=10.5, bold=True, color=C_TERRA_SOFT, font=FONT_MONO)
    # Dark frame for screenshot
    add_rect(s8, cx + 0.14, 2.36, 3.64, 2.95, fill=C_DARK, line=C_DARK_LINE, rounded=True)
    if img_path.exists():
        # Fit nicely inside 3.52 x 2.83 box preserving aspect
        from PIL import Image as PILImage
        with PILImage.open(img_path) as im:
            iw, ih = im.size
        box_w, box_h = 3.50, 2.80
        scale = min(box_w / iw, box_h / ih)
        dw, dh = iw * scale, ih * scale
        px = cx + 0.14 + (3.64 - dw) / 2
        py = 2.36 + (2.95 - dh) / 2
        s8.shapes.add_picture(str(img_path), Inches(px), Inches(py), width=Inches(dw), height=Inches(dh))
    add_text(s8, cx + 0.18, 5.44, 3.56, 1.24, cdesc, size=11.3, color=C_INK, line_spacing=1.24)

set_notes(s8, """
SPEAKER NOTES SLIDE 8 (Visual Prototipe Live — 45 detik):
- Ini adalah tangkapan layar asli dari aplikasi credo.web.id yang bisa langsung dibuka dan dicoba sekarang juga.
- Perhatikan penerapan prinsip Gestalt (proximity & common region pada kartu Bento), visual hierarchy (kontras warna utama Terracotta #A74B31 hanya untuk aksi primer), serta affordance yang jelas pada setiap tombol interaktif.
""")

# ==============================================================================
# SLIDE 9 — PROTOTYPE & UI/UX: 10 NIELSEN'S USABILITY HEURISTICS
# ==============================================================================
s9 = prs.slides.add_slide(BLANK)
add_header(s9, "ASPEK 3  |  NIELSEN'S USABILITY HEURISTICS",
           "Penerapan 10 Nielsen's Usability Heuristics pada credo*",
           "Evaluasi sistematis seluruh 10 prinsip kegunaan Jakob Nielsen yang langsung diimplementasikan di antarmuka credo*.",
           9)

heuristics = [
    ("H1", "Visibility of System Status", "Loading state eksplisit, indikator progress bar XP/Level, status streak aktif/mati, & toast feedback."),
    ("H2", "Match System & Real World", "Bahasa santai akrab usia 21–27, dukungan Bilingual ID/EN penuh, dan pemisahan nyata Kerja vs Hobi."),
    ("H3", "User Control & Freedom", "Dukungan tombol Back mobile (History API), batal/hapus postingan, edit/ganti cover, & revert AI Polish."),
    ("H4", "Consistency & Standards", "Satu sistem warna (#A74B31), ikonografi seragam tanpa emoji liar, dan pola modal konsisten di semua halaman."),
    ("H5", "Error Prevention", "Validasi form & ukuran video (420p/15–60 dtk), konfirmasi sebelum hapus, & kunci kategori agar Title akurat."),
    ("H6", "Recognition Rather Than Recall", "Dropdown kategori/sub-kategori, autocomplete mention @user, dan auto-ekstrak CV PDF tanpa ketik ulang."),
    ("H7", "Flexibility & Efficiency of Use", "Shortcut paste screenshot (Ctrl+V), akses kamera langsung, filter dropdown cepat, & 1-klik export CV."),
    ("H8", "Aesthetic & Minimalist Design", "Desain bersih menyatu (anti-slop), beranda ringkas tanpa penjelasan panjang, dan pengelompokan Hamburger Menu."),
    ("H9", "Help Users Recover from Errors", "Pesan error ramah bahasa manusia (tanpa kode mentah), fitur Lupa Password, & fallback offline/jaringan."),
    ("H10", "Help & Documentation", "Halaman Guide interaktif terstruktur per topik (Title, Upload Karya, Streak, CV ATS) di dalam menu."),
]

for idx, (hcode, hname, himpl) in enumerate(heuristics):
    col = idx // 5   # 0 = left 5, 1 = right 5
    row = idx % 5
    hx = 0.55 + col * 6.22
    hy = 1.78 + row * 1.02
    add_rect(s9, hx, hy, 6.00, 0.90, fill=C_WHITE, line=C_LINE, rounded=True)
    add_rect(s9, hx + 0.12, hy + 0.16, 0.56, 0.56, fill=C_TERRA if col == 0 else C_DARK, rounded=True)
    add_text(s9, hx + 0.12, hy + 0.25, 0.56, 0.36, hcode, size=12, bold=True,
             color=C_CREAM, font=FONT_MONO, align=PP_ALIGN.CENTER)
    add_text(s9, hx + 0.80, hy + 0.10, 5.06, 0.28, hname, size=11.5, bold=True, color=C_INK, font=FONT_HEAD)
    add_text(s9, hx + 0.80, hy + 0.38, 5.06, 0.48, himpl, size=10.2, color=C_MUTED, line_spacing=1.15)

set_notes(s9, """
SPEAKER NOTES SLIDE 9 (Nielsen's 10 Usability Heuristics — 60 detik):
- Kami tidak hanya merancang tampilan estetis, tetapi mengaudit credo* menggunakan seluruh 10 Nielsen's Usability Heuristics.
- Contoh konkret yang paling terasa oleh pengguna: H3 (tombol Back HP kembali ke halaman sebelumnya), H6 (Impor CV PDF agar tidak recall manual), H7 (Ctrl+V screenshot & kamera langsung), serta H8 (menghapus teks instruksi bertele-tele dan memindahkan menu sekunder ke Hamburger).
""")

# ==============================================================================
# SLIDE 10 — ALGORITMA PEMROGRAMAN #1: PROSES KOMPUTASIONAL PADA PRODUK
# ==============================================================================
s10 = prs.slides.add_slide(BLANK)
add_header(s10, "ALGORITMA PEMROGRAMAN  |  ASPEK 1",
           "Identifikasi Proses Komputasional pada Produk credo*",
           "Penerapan 4 pilar Computational Thinking (Decomposition, Pattern Recognition, Abstraction, Algorithm) & model Input-Proses-Output.",
           10, dark=True)

ct_pillars = [
    ("1. DECOMPOSITION", C_TERRA_SOFT,
     "Memecah masalah kompleks 'membangun portofolio & karier' menjadi 5 sub-sistem modular independen:",
     [
         "Modul Auth & Session",
         "Modul Daily Diary & Streak",
         "Modul Dual Showcase & Media",
         "Modul Gamifikasi (XP, Level, Title)",
         "Modul CV PDF Parser & ATS Export",
     ]),
    ("2. PATTERN RECOGNITION", C_OCHRE,
     "Mengenali pola berulang dari aktivitas harian pengguna untuk menghasilkan insight otomatis:",
     [
         "Frekuensi kategori -> Peta Archetype",
         "Kombinasi 2 skill dominan -> Career Fit",
         "Pola tanggal aktivitas -> Status Streak",
         "Akumulasi sub-kategori -> Evolusi Title",
     ]),
    ("3. ABSTRACTION", C_SAGE,
     "Menyaring detail yang tidak relevan dan memodelkan data nyata menjadi struktur objek terdefinisi:",
     [
         "User {id, legalName, xp, streak, lang}",
         "Work {id, track: pro|nonpro, cat, subCats[], diff}",
         "TitleRule {id, chain, tier, reqCount, reqSubCat}",
         "CVEntry {role, org, period, bullets[]}",
     ]),
    ("4. ALGORITHM (IPO)", C_CREAM,
     "Menyusun urutan langkah deterministik Input -> Proses -> Output pada setiap aksi pengguna:",
     [
         "Input: Log harian / Upload karya / PDF CV",
         "Proses: Klasifikasi AI, hitung XP, cek Title",
         "Output: Bento Card, Level baru, CV ATS",
     ]),
]
for idx, (ctitle, ccol, cdesc, citems) in enumerate(ct_pillars):
    cx = 0.55 + idx * 3.10
    add_rect(s10, cx, 1.82, 2.94, 3.62, fill=C_DARK_CARD, line=ccol, line_pt=1.1, rounded=True)
    add_text(s10, cx + 0.16, 1.96, 2.62, 0.32, ctitle, size=11.5, bold=True, color=ccol, font=FONT_MONO)
    add_text(s10, cx + 0.16, 2.30, 2.62, 0.72, cdesc, size=10.2, color=C_MUTED_LIGHT, line_spacing=1.18)
    add_bullets(s10, cx + 0.16, 3.10, 2.62, 2.22, citems, size=10.2, color=C_CREAM, bullet_color=ccol, spacing_after=5)

# Bottom IPO Pipeline Strip
add_rect(s10, 0.55, 5.64, 12.23, 1.24, fill=C_DARK_CARD, line=C_DARK_LINE, rounded=True)
add_text(s10, 0.78, 5.74, 11.7, 0.26, "PIPELINE INPUT -> PROSES KOMPUTASIONAL -> OUTPUT DI CREDO*",
         size=9.5, bold=True, color=C_TERRA_SOFT, font=FONT_MONO)

ipo_steps = [
    ("INPUT PENGGUNA", "Teks AI Diary, Upload Karya\n(Foto/Video), atau PDF CV", C_OCHRE),
    ("KOMPUTASI & VALIDASI", "Validasi tipe & batas media,\nHitung XP/Streak, AI Tagging", C_TERRA_SOFT),
    ("AGREGASI DATA", "Pemisahan Pro vs Non-Pro,\nRanking Kategori & Title", C_SAGE),
    ("OUTPUT BERDAMPAK", "Bento Showcase, Level/Title,\nArchetype & CV PDF ATS", C_CREAM),
]
for i, (ititle, idesc, icol) in enumerate(ipo_steps):
    ix = 0.78 + i * 2.98
    add_rect(s10, ix, 6.06, 2.68, 0.70, fill=C_DARK, line=icol, line_pt=1.0, rounded=True)
    add_text(s10, ix + 0.10, 6.10, 2.48, 0.22, ititle, size=9, bold=True, color=icol, font=FONT_MONO)
    add_text(s10, ix + 0.10, 6.32, 2.48, 0.40, idesc, size=9.2, color=C_CREAM, line_spacing=1.12)
    if i < 3:
        add_arrow(s10, ix + 2.74, 6.32, 0.18, 0.18, direction="right", fill=C_TERRA_SOFT)

set_notes(s10, """
SPEAKER NOTES SLIDE 10 (Identifikasi Proses Komputasional — 50 detik):
- Masuk ke bagian penilaian Algoritma Pemrograman: kami membedah credo* dengan 4 pilar berpikir komputasional.
- Decomposition memecah sistem ke 5 modul; Pattern Recognition mengubah catatan acak menjadi Archetype & Career Fit; Abstraction memodelkan entitas User/Work/TitleRule; dan seluruhnya berjalan dalam pipeline Input-Process-Output yang deterministik.
""")

# ==============================================================================
# SLIDE 11 — ALGORITMA PEMROGRAMAN #2: PERANCANGAN FLOWCHART FITUR INTI
# ==============================================================================
s11 = prs.slides.add_slide(BLANK)
add_header(s11, "ALGORITMA PEMROGRAMAN  |  ASPEK 2 (FLOWCHART)",
           "Perancangan Algoritma Fitur: Flowchart Alur Inti Produk",
           "Dua diagram alir (flowchart) utama yang menggerakkan retensi harian dan otomatisasi portofolio di credo*.",
           11)

# LEFT FLOWCHART: Daily Streak Gatekeeper
add_rect(s11, 0.55, 1.80, 5.95, 5.08, fill=C_WHITE, line=C_LINE, rounded=True)
add_rect(s11, 0.55, 1.80, 5.95, 0.42, fill=C_TERRA)
add_text(s11, 0.72, 1.88, 5.60, 0.28, "FLOWCHART A  ·  DAILY STREAK GATEKEEPER", size=10.5, bold=True, color=C_CREAM, font=FONT_MONO)

# Nodes for Flowchart A
add_pill(s11, 2.45, 2.38, 2.15, 0.40, "START: Buka App", fill=C_DARK, text_color=C_CREAM, size=10)
add_arrow(s11, 3.43, 2.82, 0.20, 0.22, direction="down", fill=C_MUTED)

add_diamond(s11, 2.25, 3.08, 2.55, 0.86, fill=C_SURFACE, line=C_INK, text="Sesi Login\nValid?", text_color=C_INK, font_size=9.5)
# NO -> Login
add_arrow(s11, 4.86, 3.43, 0.30, 0.16, direction="right", fill=C_TERRA)
add_text(s11, 4.82, 3.22, 0.45, 0.22, "TIDAK", size=8, bold=True, color=C_TERRA, font=FONT_MONO)
add_rect(s11, 5.20, 3.22, 1.15, 0.56, fill=C_TERRA_BG, line=C_TERRA, rounded=True)
add_text(s11, 5.24, 3.28, 1.07, 0.44, "Paksa ke\nLogin/SignUp", size=8.8, bold=True, color=C_TERRA, align=PP_ALIGN.CENTER)

# YES -> Check Streak Today
add_arrow(s11, 3.43, 3.98, 0.20, 0.22, direction="down", fill=C_SAGE)
add_text(s11, 3.65, 3.96, 0.40, 0.22, "YA", size=8.5, bold=True, color=C_SAGE, font=FONT_MONO)

add_diamond(s11, 2.15, 4.24, 2.75, 0.92, fill=C_TERRA_BG, line=C_TERRA, text="Ada Aktivitas\nHari Ini?", text_color=C_TERRA, font_size=9.5)

# Left branch (NO -> Diary)
add_arrow(s11, 1.82, 4.62, 0.30, 0.16, direction="left", fill=C_OCHRE)
add_text(s11, 1.72, 4.40, 0.50, 0.22, "BELUM", size=8, bold=True, color=C_OCHRE, font=FONT_MONO)
add_rect(s11, 0.72, 4.44, 1.08, 1.12, fill=C_SURFACE, line=C_OCHRE, rounded=True)
add_text(s11, 0.76, 4.54, 1.00, 0.94, "Streak Mati\n-> Route ke\nAI Diary\n-> Catat Log", size=8.5, bold=True, color=C_INK, align=PP_ALIGN.CENTER)

# Right branch (YES -> Home)
add_arrow(s11, 4.94, 4.62, 0.28, 0.16, direction="right", fill=C_SAGE)
add_text(s11, 4.90, 4.40, 0.40, 0.22, "YA", size=8, bold=True, color=C_SAGE, font=FONT_MONO)
add_rect(s11, 5.24, 4.44, 1.12, 1.12, fill=C_SAGE_BG, line=C_SAGE, rounded=True)
add_text(s11, 5.28, 4.54, 1.04, 0.94, "Streak Nyala\n-> Langsung\nMasuk Home", size=8.8, bold=True, color=C_SAGE, align=PP_ALIGN.CENTER)

# Bottom converge
add_arrow(s11, 3.43, 5.22, 0.20, 0.26, direction="down", fill=C_MUTED)
add_rect(s11, 1.55, 5.56, 3.95, 0.56, fill=C_DARK, rounded=True)
add_text(s11, 1.65, 5.66, 3.75, 0.36, "Update XP, Level, Streak Counter & Evaluasi Title", size=9.8, bold=True, color=C_CREAM, align=PP_ALIGN.CENTER)
add_pill(s11, 2.72, 6.26, 1.60, 0.38, "END / READY", fill=C_SAGE, text_color=C_CREAM, size=9.5)

# RIGHT FLOWCHART: AI Diary & CV PDF Pipeline
add_rect(s11, 6.82, 1.80, 5.96, 5.08, fill=C_WHITE, line=C_LINE, rounded=True)
add_rect(s11, 6.82, 1.80, 5.96, 0.42, fill=C_DARK)
add_text(s11, 6.98, 1.88, 5.60, 0.28, "FLOWCHART B  ·  AI DIARY & IMPOR CV PDF", size=10.5, bold=True, color=C_TERRA_SOFT, font=FONT_MONO)

steps_b = [
    ("1. INPUT DATA", "User mengirim teks Diary (atau upload file PDF CV) + opsional media.", C_DARK, C_CREAM),
    ("2. VALIDASI & KOMPRESI", "Cek format/durasi video (<=420p, <=60 dtk), ekstrak teks PDF di browser.", C_SURFACE, C_INK),
    ("3. PROSES AI (GEMINI PROXY)", "api/diary.php memanggil Gemini API -> JSON {kategori, subKategori[], ringkasan}.", C_TERRA_BG, C_TERRA),
    ("4. PENYIMPANAN HYBRID", "Simpan file media ke Hostinger Uploads; simpan metadata & XP ke Supabase Postgres.", C_SURFACE, C_INK),
    ("5. OUTPUT & PEMBARUAN UI", "Render kartu Bento Showcase (Pro/Non-Pro), hitung ulang Level & Title evolusi.", C_SAGE_BG, C_SAGE),
]
for i, (stitle, sdesc, sbg, sfg) in enumerate(steps_b):
    sy = 2.38 + i * 0.88
    add_rect(s11, 7.12, sy, 5.36, 0.66, fill=sbg, line=sfg if sbg != C_DARK else C_DARK, line_pt=1.0, rounded=True)
    add_text(s11, 7.28, sy + 0.06, 5.04, 0.24, stitle, size=9.5, bold=True, color=sfg if sbg != C_DARK else C_TERRA_SOFT, font=FONT_MONO)
    add_text(s11, 7.28, sy + 0.29, 5.04, 0.34, sdesc, size=9.8, color=C_CREAM if sbg == C_DARK else C_INK)
    if i < len(steps_b) - 1:
        add_arrow(s11, 9.70, sy + 0.68, 0.20, 0.18, direction="down", fill=C_TERRA)

set_notes(s11, """
SPEAKER NOTES SLIDE 11 (Perancangan Flowchart — 60 detik):
- Di sebelah kiri (Flowchart A) adalah algoritma Daily Streak Gatekeeper: menggunakan dua percabangan beruntun (validasi login dan cek aktivitas tanggal hari ini) untuk menentukan routing otomatis ke AI Diary atau Beranda.
- Di sebelah kanan (Flowchart B) adalah alur sekuensial AI Diary & Impor CV PDF: mulai dari validasi input, ekstraksi/klasifikasi terstruktur ke JSON via Gemini Proxy, hingga penyimpanan hybrid dan pembaruan UI secara reaktif.
""")

# ==============================================================================
# SLIDE 12 — ALGORITMA PEMROGRAMAN #3A: LOGIKA XP & LEVEL CURVE (REAL CODE)
# ==============================================================================
s12 = prs.slides.add_slide(BLANK)
add_header(s12, "ALGORITMA PEMROGRAMAN  |  ASPEK 2 & 3",
           "Penerapan Logika: Kurva XP & Perhitungan Level Dinamis",
           "Implementasi nyata Percabangan Bertingkat (if / else) dan Perulangan (while) dari static/js/app.js pada credo*.",
           12)

# Left: Pseudocode / Real Algorithm Box
add_rect(s12, 0.55, 1.82, 6.45, 5.04, fill=C_DARK, line=C_DARK_LINE, rounded=True)
add_text(s12, 0.78, 1.96, 6.00, 0.28, "PSEUDOCODE / LOGIKA AKTUAL (app.js)", size=10, bold=True, color=C_TERRA_SOFT, font=FONT_MONO)

code_xp = """// 1. Percabangan Bertingkat (Piecewise Function)
FUNCTION getXpNeededForNextLevel(lv):
    level = MAX(1, FLOOR(lv))
    IF level <= 10:
        RETURN 15 + (level - 1) * 5   // Cepat: 15 -> 60 XP
    ELSE IF level <= 50:
        RETURN 60 + (level - 10)      // Sedang: 61 -> 100 XP
    ELSE:
        RETURN MIN(150, 100 + (level - 50)) // Cap 150 XP/lv

// 2. Perulangan Akumulator (While Loop)
FUNCTION computeLevelStateFromXp(totalXp):
    level = 1, levelStartXp = 0
    xpNeeded = getXpNeededForNextLevel(1)

    WHILE totalXp >= (levelStartXp + xpNeeded) AND level < 999:
        levelStartXp = levelStartXp + xpNeeded
        level = level + 1
        xpNeeded = getXpNeededForNextLevel(level)

    xpInLevel = totalXp - levelStartXp
    progressPct = (xpInLevel / xpNeeded) * 100
    RETURN { level, xpInLevel, xpNeeded, progressPct }"""

add_text(s12, 0.78, 2.30, 6.02, 4.44, code_xp, size=10.3, color=C_CREAM, font=FONT_MONO, line_spacing=1.18)

# Right Top: Logic Breakdown
add_card(s12, 7.22, 1.82, 5.56, 2.35,
         title="Konsep Pemrograman yang Diterapkan",
         body_items=[
             ("Input Sanitization:", "MAX(1, FLOOR(lv)) mencegah input negatif atau desimal merusak perhitungan."),
             ("Branching (If / Else If / Else):", "Membuat 3 fase kurva — dopamin cepat di Lv 1–10, stabil di Lv 11–50, dan menantang di Lv 51–150+."),
             ("Iterative Loop (While) + Guard:", "Menghitung kenaikan multi-level sekaligus dengan batas aman (level < 999) mencegah infinite loop."),
         ], fill=C_WHITE, border=C_LINE, accent_top=C_TERRA, title_color=C_TERRA)

# Right Bottom: Visual Bar Chart of XP Curve + Difficulty XP
add_rect(s12, 7.22, 4.35, 5.56, 2.51, fill=C_WHITE, line=C_LINE, rounded=True)
add_text(s12, 7.42, 4.48, 5.16, 0.28, "VISUALISASI KURVA XP PER LEVEL  (EASY +20 · NORMAL +40 · HARD +75 · VERY HARD +120)",
         size=8.6, bold=True, color=C_TERRA, font=FONT_MONO)

bars = [
    ("Lv 1", 15, C_SAGE),
    ("Lv 5", 35, C_SAGE),
    ("Lv 10", 60, C_OCHRE),
    ("Lv 30", 80, C_OCHRE),
    ("Lv 50", 100, C_TERRA_SOFT),
    ("Lv 75", 125, C_TERRA),
    ("Lv 100+", 150, C_DARK),
]
base_y = 6.38
max_h = 1.42
for i, (blbl, bval, bcol) in enumerate(bars):
    bx = 7.48 + i * 0.73
    bh = max_h * (bval / 150.0)
    add_rect(s12, bx, base_y - bh, 0.50, bh, fill=bcol, rounded=False)
    add_text(s12, bx - 0.05, base_y - bh - 0.24, 0.60, 0.22, f"{bval}", size=8.8, bold=True, color=bcol, font=FONT_MONO, align=PP_ALIGN.CENTER)
    add_text(s12, bx - 0.08, base_y + 0.04, 0.66, 0.26, blbl, size=8.2, bold=True, color=C_MUTED, font=FONT_MONO, align=PP_ALIGN.CENTER)

set_notes(s12, """
SPEAKER NOTES SLIDE 12 (Logika XP & Level — 55 detik):
- Di sini kami tunjukkan kode logika nyata dari file app.js di credo*.
- Mengapa kami pakai piecewise branching (3 cabang if-else)? Karena secara psikologi produk, user baru perlu naik level cepat di Lv 1–10 (15–60 XP) agar langsung mendapat dopamin, lalu melambat secara linear hingga cap 150 XP/level agar target Level 150+ tercapai dalam ~1 tahun penggunaan aktif.
- Perulangan while dipakai untuk mengakumulasi totalXp secara akurat sekaligus dilengkapi kondisi guard (level < 999) agar bebas infinite loop.
""")

# ==============================================================================
# SLIDE 13 — ALGORITMA PEMROGRAMAN #3B: LOGIKA EVOLUSI TITLE & ANTI-OVERLAP
# ==============================================================================
s13 = prs.slides.add_slide(BLANK)
add_header(s13, "ALGORITMA PEMROGRAMAN  |  ASPEK 3 (LOGIKA LANJUT)",
           "Penerapan Logika: Evolusi Title & Proteksi Akurasi Kategori",
           "Menyelesaikan dua bug dunia nyata (Title menumpuk & salah beri Title olahraga) dengan Struktur Data Map, Filter, dan Strict Guard.",
           13)

# Top Problem-Fix Banner (2 real bugs solved via algorithm)
add_card(s13, 0.55, 1.80, 5.95, 1.45,
         title="Kasus 1: Mencegah Title Bronze Menumpuk",
         body_items=[
             ("Masalah:", "Saat user naik ke Silver/Gold, Title Bronze lama ikut memenuhi daftar Edit Title."),
             ("Solusi Algoritma:", "Grouping per rantai evolusi (highestByChain Map) -> otomatis tampilkan tier tertinggi saja."),
         ], fill=C_WHITE, border=C_LINE, accent_top=C_TERRA, title_color=C_TERRA)

add_card(s13, 6.82, 1.80, 5.96, 1.45,
         title="Kasus 2: Mencegah User Gym Dapat Title Runner",
         body_items=[
             ("Masalah:", "Kategori umum 'Olahraga' dulu terlalu longgar sehingga user Gym mendapat Title 'Morning Walker'."),
             ("Solusi Algoritma:", "Strict Sub-Category Guard: evaluasi memakai pasangan (category + subCategory) yang dikunci ketat."),
         ], fill=C_WHITE, border=C_LINE, accent_top=C_SAGE, title_color=C_SAGE)

# Bottom Left: Evolution Chain Visual
add_rect(s13, 0.55, 3.44, 5.95, 3.42, fill=C_WHITE, line=C_LINE, rounded=True)
add_text(s13, 0.78, 3.58, 5.50, 0.28, "RANTAI EVOLUSI OTOMATIS (CONTOH: GYM & CALISTHENICS)", size=9.5, bold=True, color=C_TERRA, font=FONT_MONO)

tiers = [
    ("BRONZE", "Iron Starter", "2 karya Gym · Lv 3", C_OCHRE),
    ("SILVER", "Strength Builder", "5 karya Gym · Normal+ · Streak 3h", C_MUTED),
    ("GOLD", "Calisthenics Tactician", "10 karya Gym · Hard+ · Streak 7h", C_TERRA_SOFT),
    ("PLATINUM", "Hybrid Athlete", "18 karya Gym · Hard+ · Streak 14h", C_TERRA),
    ("LEGENDARY", "Iron Sovereign", "30 karya Gym · Very Hard · Streak 30h", C_DARK),
]
for i, (tbadge, tname, treq, tcol) in enumerate(tiers):
    ty = 3.96 + i * 0.55
    add_pill(s13, 0.78, ty, 1.25, 0.38, tbadge, fill=tcol, text_color=C_CREAM, size=8.5)
    add_text(s13, 2.15, ty + 0.04, 1.95, 0.30, tname, size=10.8, bold=True, color=C_INK, font=FONT_HEAD)
    add_text(s13, 4.12, ty + 0.05, 2.25, 0.30, treq, size=9.5, color=C_MUTED)

# Bottom Right: Pseudocode for getEvolvedUnlockedTitles()
add_rect(s13, 6.82, 3.44, 5.96, 3.42, fill=C_DARK, line=C_DARK_LINE, rounded=True)
add_text(s13, 7.04, 3.58, 5.50, 0.28, "PSEUDOCODE DEDUPLIKASI (getEvolvedUnlockedTitles)", size=9.5, bold=True, color=C_TERRA_SOFT, font=FONT_MONO)

code_title = """// Input: catalog (653 Title), userStats (karya, streak, lv)
unlocked = FILTER(catalog, t =>
    checkSubCatMatch(t, userStats) AND
    userStats.count >= t.minCount AND
    userStats.streak >= t.minStreak AND
    userStats.level >= t.minLevel
)

highestByChain = EMPTY_MAP()
FOR EACH title IN unlocked:
    c = title.chainId
    IF (c NOT IN highestByChain) OR
       (tierRank(title) > tierRank(highestByChain[c])):
        highestByChain[c] = title   // Auto-upgrade!

RETURN VALUES(highestByChain)       // Bersih, anti-numpuk"""

add_text(s13, 7.04, 3.92, 5.52, 2.84, code_title, size=9.9, color=C_CREAM, font=FONT_MONO, line_spacing=1.18)

set_notes(s13, """
SPEAKER NOTES SLIDE 13 (Logika Evolusi Title & Anti-Overlap — 55 detik):
- Slide ini menunjukkan bagaimana algoritma memecahkan bug UX nyata dari hasil pemakaian aplikasi.
- Dengan kombinasi Array Filtering, syarat majemuk AND (sub-kategori + jumlah karya + streak + level), serta struktur data Hash Map (highestByChain), aplikasi otomatis meng-upgrade Title Bronze menjadi Silver/Gold/Platinum/Legendary sehingga daftar Title pengguna selalu bersih dan akurat.
""")

# ==============================================================================
# SLIDE 14 — PENUTUP & CHEAT-SHEET ARGUMENTASI Q&A (ASPEK 4 & 5)
# ==============================================================================
s14 = prs.slides.add_slide(BLANK)
add_header(s14, "ASPEK 4 & 5  |  PENUTUP & ARGUMENTASI DISKUSI",
           "Kesimpulan Blueprint & Kesiapan Argumentasi Q&A",
           "Ringkasan capaian produk saat ini beserta poin argumentasi kunci untuk sesi diskusi bersama dosen penguji.",
           14, dark=True)

# Top Stats Strip (4 KPI tiles)
kpis = [
    ("LIVE V42", "Online di credo.web.id\nBilingual ID & English"),
    ("653 TITLES", "16 Rantai Pro & 16 Non-Pro\nAuto-Upgrade Evolusi"),
    ("ZERO BUDGET", "Arsitektur Hybrid\nHostinger + Supabase + AI"),
    ("10 HEURISTICS", "Lulus Audit Usability\nDesktop & Mobile-First"),
]
for idx, (knum, kdesc) in enumerate(kpis):
    kx = 0.55 + idx * 3.10
    add_rect(s14, kx, 1.82, 2.94, 1.25, fill=C_DARK_CARD, line=C_TERRA_SOFT, line_pt=1.1, rounded=True)
    add_text(s14, kx + 0.16, 1.94, 2.62, 0.42, knum, size=20, bold=True, color=C_TERRA_SOFT, font=FONT_HEAD)
    add_text(s14, kx + 0.16, 2.40, 2.62, 0.58, kdesc, size=10.5, color=C_CREAM, line_spacing=1.18)

# Q&A Defense Grid (2x2)
add_text(s14, 0.55, 3.24, 12.2, 0.28, "POIN ARGUMENTASI KUNCI (ANTISIPASI PERTANYAAN PENGUJI)",
         size=10, bold=True, color=C_OCHRE, font=FONT_MONO)

qas = [
    ("Q1: Apa bedanya credo* dengan LinkedIn atau Notion?",
     "LinkedIn menuntut hasil akhir formal sehingga bikin early-career minder; Notion kosong dan butuh setup manual. credo* mengubah log harian 1 menit & CV lama jadi portofolio otomatis + CV ATS."),
    ("Q2: Bagaimana mencegah user 'farming' XP/Title palsu?",
     "Kami menerapkan pembatasan anti-farm, kurva XP dinamis, serta syarat majemuk pada Title (jumlah karya spesifik sub-kategori + tingkat kesulitan + konsistensi Streak + Level minimum)."),
    ("Q3: Mengapa pakai arsitektur Hybrid (Hostinger + Supabase)?",
     "Untuk startup bootstrapped (budget Rp 0/bulan), menyimpan file media berat di storage Hostinger mencegah kuota gratis Supabase cepat penuh, sementara database & auth tetap aman dengan RLS."),
    ("Q4: Bagaimana rencana pengembangan credo* selanjutnya?",
     "Validasi organik menuju 500 pengguna aktif usia 21–27, penyempurnaan akurasi AI Career Fit, lalu pembukaan donasi sukarela (Trakteer) serta fitur kolaborasi setelah retensi inti terbukti kuat."),
]
for idx, (qtxt, atxt) in enumerate(qas):
    c = idx % 2
    r = idx // 2
    qx = 0.55 + c * 6.22
    qy = 3.60 + r * 1.56
    add_rect(s14, qx, qy, 6.00, 1.40, fill=C_DARK_CARD, line=C_DARK_LINE, rounded=True)
    add_text(s14, qx + 0.20, qy + 0.12, 5.60, 0.34, qtxt, size=11.5, bold=True, color=C_TERRA_SOFT, font=FONT_HEAD)
    add_text(s14, qx + 0.20, qy + 0.48, 5.60, 0.84, atxt, size=10.5, color=C_CREAM, line_spacing=1.20)

add_text(s14, 0.55, 6.72, 12.23, 0.30,
         "Terima Kasih  ·  Silakan Coba Langsung di https://credo.web.id  ·  Kelompok Credo*",
         size=11.5, bold=True, color=C_CREAM, font=FONT_HEAD, align=PP_ALIGN.CENTER)

set_notes(s14, """
SPEAKER NOTES SLIDE 14 (Penutup & Q&A — 40 detik):
- Rangkum capaian bahwa credo* sudah hidup, teruji dengan 10 Nielsen Heuristics, dan memiliki fondasi algoritma yang jelas dan relevan terhadap masalah nyata.
- Gunakan 4 kotak Q&A di slide ini sebagai pegangan cepat tim saat dosen bertanya di sesi diskusi (Rubrik #5).
- Tutup dengan mengajak dosen mencoba langsung di credo.web.id.
""")

OUT_DIR.mkdir(parents=True, exist_ok=True)
prs.save(str(OUT_PPTX))
print(f"SAVED PPTX: {OUT_PPTX} ({OUT_PPTX.stat().st_size:,} bytes, {len(prs.slides)} slides)")

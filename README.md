# credo* Workspace Directory (`d:\Credo`)

Struktur folder resmi proyek **credo\*** (`https://credo.web.id`) agar pengembangan aplikasi, rilis deploy, produksi video, marketing, dan dokumentasi terpisah rapi.

```
d:\Credo\
├── 01-app\                  # Pengembangan aplikasi credo*
│   ├── web-production\      # Source utama live di Hostinger (public_html)
│   ├── local-dev\           # Server lokal Python/Flask, .env, static, templates
│   └── database\            # schema.sql (Supabase / Postgres)
│
├── 02-releases\             # Paket ZIP siap upload ke Hostinger
│   ├── latest\              # Rilis paling baru (credo-update-v42.zip)
│   └── archive\             # Arsip rilis versi lama (v2 - v41)
│
├── 03-video-content\        # Produksi konten video Reels & TikTok (9:16)
│   ├── reels-studio\        # Pipeline render_episode.py, episodes/, assets/, output/ (Ep 01-10), CONTENT_FORMULA.md
│   └── prototypes-archive\  # Arsip eksperimen & prototipe video lama
│
├── 04-marketing-brand\      # Aset branding, distribusi sosmed, & donasi
│   ├── threads_storytelling_log.md
│   └── trakteer-header-900x225.png
│
└── 05-docs-brainstorming\   # Dokumen riset, design thinking, & brainstorming
    └── WORKSHEET_DESIGN_THINKING_TAHAP_TEST_Credo.docx
```

## Quick Commands
- **Render episode Reels baru:**
  ```powershell
  cd d:\Credo\03-video-content\reels-studio
  python render_episode.py episodes\nama_episode.json
  ```
- **Deploy web terbaru ke Hostinger:**
  Upload isi `02-releases\latest\credo-update-v42.zip` ke `public_html` (extract & replace).

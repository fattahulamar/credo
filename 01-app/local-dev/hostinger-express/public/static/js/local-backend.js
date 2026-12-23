(function () {
  const STORAGE_KEY = "credo_hostinger_state_v1";

  const STREAK_TIERS = [
    { min: 150, color: "#8B5CF6", name: "Ungu Elektrik", label: "150+ hari" },
    { min: 100, color: "#A855F7", name: "Ungu Kosmik", label: "100+ hari" },
    { min: 75, color: "#D946EF", name: "Fuchsia", label: "75+ hari" },
    { min: 30, color: "#EC4899", name: "Pink Magenta", label: "30+ hari" },
    { min: 14, color: "#F43F5E", name: "Krimson", label: "14+ hari" },
    { min: 7, color: "#F97316", name: "Oranye Bara", label: "7+ hari" },
    { min: 3, color: "#EF4444", name: "Merah Api", label: "3+ hari" },
  ];

  function buildDefaultState() {
    const titles = [
      { id: "tp_1", name: "UI Explorer", type: "pro", rarity: "bronze", unlocked: true, desc: "Unggah 1 eksplorasi UI/UX pertama" },
      { id: "tp_2", name: "Wireframe Crafter", type: "pro", rarity: "silver", unlocked: true, desc: "Dokumentasikan 3 alur desain produk" },
      { id: "tp_3", name: "Product Designer", type: "pro", rarity: "gold", unlocked: true, desc: "Rilis studi kasus UI/UX lengkap dengan prototipe" },
      { id: "tp_4", name: "System Architect", type: "pro", rarity: "epic", unlocked: true, desc: "Bangun design system & repo terverifikasi" },
      { id: "tp_5", name: "Data Alchemist", type: "pro", rarity: "legend", unlocked: true, desc: "Karya data & AI terkurasi 50+ validasi" },
      { id: "tl_1", name: "Morning Walker", type: "life", rarity: "bronze", unlocked: true, desc: "5x log jalan pagi atau peregangan" },
      { id: "tl_2", name: "Weekend Runner", type: "life", rarity: "silver", unlocked: true, desc: "Konsisten lari akhir pekan 4 minggu berturut-turut" },
      { id: "tl_3", name: "Iron Lifter", type: "life", rarity: "gold", unlocked: true, desc: "20x sesi latihan kekuatan terverifikasi" },
      { id: "tl_4", name: "Mindful Maker", type: "life", rarity: "epic", unlocked: true, desc: "Jaga diary refleksi selama 30 hari" },
      { id: "tl_5", name: "Hybrid Athlete", type: "life", rarity: "legend", unlocked: false, desc: "Selesaikan setengah maraton & tantangan komunitas" },
      { id: "ts_1", name: "Impact Maker", type: "special", rarity: "legend", unlocked: false, desc: "Hadiah spesial lomba Small Steps, Big Impact." },
    ];

    const showcase = [
      {
        id: "sc_sela",
        title: "sela. Product design",
        category: "Product Design",
        size: "2x2",
        cover: "./static/media/sela-cover.svg",
        accent_note: "4 karya",
        items: [
          {
            id: "it_sela_1",
            title: "sela. - Mindful money UI/UX Case Study",
            date: "2 hari lalu",
            verified: true,
            likes: 84,
            caption: "Studi kasus aplikasi pengatur keuangan mahasiswa tanpa rasa bersalah. Fokus pada pencatatan pengeluaran 2 ketukan, refleksi mingguan, dan mode gelap/terang ramah mata.",
            media: { kind: "photo", url: "./static/media/sela-cover.svg", label: "Mockup Layar Utama & Alur Catat Pengeluaran" },
            files: [
              { id: "f_sela_pdf", name: "sela-mindful-money-case-study.pdf", ext: "PDF", size: "2.4 MB" },
              { id: "f_sela_zip", name: "sela-ui-kit-figma-tokens.zip", ext: "ZIP", size: "4.1 MB" },
              { id: "f_sela_repo", name: "github.com/nadiakusuma/sela-design-tokens", ext: "REPO", size: "GitHub", url: "https://github.com/nadiakusuma/sela-design-tokens" },
            ],
          },
          {
            id: "it_sela_2",
            title: "sela. Design System & Adaptive Tokens",
            date: "1 minggu lalu",
            verified: true,
            likes: 52,
            caption: "Penyusunan token warna monokrom adaptif Carbon & Chalk dengan kontras WCAG AA serta komponen kartu modular untuk tim produk.",
            media: { kind: "photo", url: "./static/media/tokens-preview.svg", label: "Sistem Token Warna & Tipografi" },
            files: [
              { id: "f_tok_zip", name: "sela-tokens-v2.zip", ext: "ZIP", size: "1.2 MB" },
              { id: "f_tok_pdf", name: "dokumentasi-aksesibilitas-sela.pdf", ext: "PDF", size: "980 KB" },
            ],
          },
          {
            id: "it_sela_3",
            title: "Riset Pengguna: Kebiasaan Nabung Gen Z",
            date: "2 minggu lalu",
            verified: true,
            likes: 39,
            caption: "Wawancara singkat ke 14 mahasiswa Bandung & Jakarta tentang kenapa spreadsheet keuangan sering ditinggalkan di minggu kedua.",
            media: { kind: "photo", url: "./static/media/sela-cover.svg", label: "Peta Empati & Temuan Utama" },
            files: [
              { id: "f_riset_pdf", name: "laporan-riset-genz-keuangan.pdf", ext: "PDF", size: "1.6 MB" },
              { id: "f_riset_sql", name: "agregasi-survei-responden.sql", ext: "SQL", size: "18 KB" },
            ],
          },
          {
            id: "it_sela_4",
            title: "Prototipe Interaktif Onboarding 30 Detik",
            date: "3 minggu lalu",
            verified: true,
            likes: 47,
            caption: "Eksperimen micro-interaction onboarding tanpa formulir panjang agar pengguna baru langsung nyaman di layar pertama.",
            media: { kind: "video_sim", url: "./static/media/sela-cover.svg", label: "Pratinjau Alur Interaktif Onboarding" },
            files: [{ id: "f_proto_zip", name: "prototype-flow-assets.zip", ext: "ZIP", size: "3.2 MB" }],
          },
        ],
      },
      {
        id: "sc_data",
        title: "Eksplorasi Data & AI",
        category: "Data & SQL",
        size: "1x2",
        cover: "./static/media/data-cover.svg",
        accent_note: "3 karya",
        items: [
          {
            id: "it_data_1",
            title: "Dashboard kualitas udara Bandung",
            date: "4 hari lalu",
            verified: true,
            likes: 61,
            caption: "Visualisasi sensor PM2.5 di sekitar area kampus menggunakan query SQL agregasi per jam dan notebook prediksi tren harian.",
            media: { kind: "photo", url: "./static/media/data-cover.svg", label: "Grafik PM2.5 & Metrik Akurasi" },
            files: [
              { id: "f_air_ipynb", name: "analisis_pm25_bandung.ipynb", ext: "IPYNB", size: "340 KB" },
              { id: "f_air_sql", name: "kualitas_udara_agregasi.sql", ext: "SQL", size: "24 KB" },
              { id: "f_air_repo", name: "github.com/nadiakusuma/udara-kampus", ext: "REPO", size: "GitHub", url: "https://github.com/nadiakusuma/udara-kampus" },
            ],
          },
          {
            id: "it_data_2",
            title: "Klasterisasi Kebiasaan Belajar Mahasiswa",
            date: "3 minggu lalu",
            verified: true,
            likes: 33,
            caption: "Eksperimen K-Means sederhana untuk memetakan jam belajar efektif dan preferensi media catatan dari 120 responden.",
            media: { kind: "photo", url: "./static/media/data-cover.svg", label: "Notebook Eksplorasi & Scatter Plot" },
            files: [{ id: "f_km_ipynb", name: "kmeans_kebiasaan_belajar.ipynb", ext: "IPYNB", size: "290 KB" }],
          },
          {
            id: "it_data_3",
            title: "Query Retensi Komunitas Guild Mingguan",
            date: "1 bulan lalu",
            verified: false,
            likes: 28,
            caption: "Skrip SQL cohort retention untuk memahami kapan anggota baru komunitas mulai aktif berkolaborasi.",
            media: { kind: "photo", url: "./static/media/tokens-preview.svg", label: "Skema Tabel & Cohort Output" },
            files: [{ id: "f_coh_sql", name: "cohort_retensi_guild.sql", ext: "SQL", size: "15 KB" }],
          },
        ],
      },
      {
        id: "sc_visual",
        title: "Visual & Branding",
        category: "Graphic Design",
        size: "1x1",
        cover: "./static/media/visual-cover.svg",
        accent_note: "3 karya",
        items: [
          {
            id: "it_vis_1",
            title: "Kopi & Aksara — Identitas Kedai Kampus",
            date: "6 hari lalu",
            verified: true,
            likes: 45,
            caption: "Redesign kemasan cup, menu papan tulis, dan sistem tipografi hangat untuk kedai kopi independen dekat kampus.",
            media: { kind: "photo", url: "./static/media/visual-cover.svg", label: "Sistem Identitas & Palet" },
            files: [
              { id: "f_kopi_pdf", name: "brand-guideline-kopi-aksara.pdf", ext: "PDF", size: "3.1 MB" },
              { id: "f_kopi_zip", name: "aset-vektor-kemasan.zip", ext: "ZIP", size: "5.4 MB" },
            ],
          },
          {
            id: "it_vis_2",
            title: "Poster Pameran Tugas Akhir DKV",
            date: "3 minggu lalu",
            verified: true,
            likes: 37,
            caption: "Eksplorasi grid Swiss modern dipadukan warna aksen kontras tinggi untuk publikasi cetak dan Instagram Stories.",
            media: { kind: "photo", url: "./static/media/visual-cover.svg", label: "Poster & Adaptasi Media Sosial" },
            files: [{ id: "f_dkv_pdf", name: "poster-pameran-dkv-print.pdf", ext: "PDF", size: "2.8 MB" }],
          },
          {
            id: "it_vis_3",
            title: "Set Ikon Outline Minimalis 24px",
            date: "1 bulan lalu",
            verified: true,
            likes: 31,
            caption: "40 ikon SVG ringan dengan ketebalan stroke 1.8px khusus untuk dashboard mahasiswa.",
            media: { kind: "photo", url: "./static/media/tokens-preview.svg", label: "Lembar Pratinjau 40 Ikon SVG" },
            files: [{ id: "f_ico_zip", name: "outline-icons-24px.zip", ext: "ZIP", size: "480 KB" }],
          },
        ],
      },
      {
        id: "sc_run",
        title: "Catatan Lari 10K",
        category: "Life & Fitness",
        size: "1x1",
        cover: "./static/media/run-cover.svg",
        accent_note: "2 karya",
        items: [
          {
            id: "it_run_1",
            title: "Sunday Loop 10K Sub-53 PB",
            date: "3 hari lalu",
            verified: true,
            likes: 73,
            caption: "Rekor pribadi baru rute Dago – Cihampelas pagi hari dengan pace rata-rata 5:13/km setelah latihan interval 6 minggu.",
            media: { kind: "photo", url: "./static/media/run-cover.svg", label: "Rute & Split Pace 10K" },
            files: [{ id: "f_run_pdf", name: "ringkasan-latihan-6-minggu.pdf", ext: "PDF", size: "640 KB" }],
          },
          {
            id: "it_run_2",
            title: "Rencana Latihan 5K ke 10K Pemula",
            date: "2 minggu lalu",
            verified: true,
            likes: 56,
            caption: "Template jadwal lari santai 3x seminggu yang aman buat mahasiswa sibuk tugas kuliah.",
            media: { kind: "photo", url: "./static/media/run-cover.svg", label: "Jadwal Lari Mingguan" },
            files: [{ id: "f_run_zip", name: "template-jadwal-lari-10k.zip", ext: "ZIP", size: "320 KB" }],
          },
        ],
      },
    ];

    const certificates = [
      { id: "cert_1", title: "Google UX Design Professional Certificate", issuer: "Coursera & Google", date: "Okt 2026", credential_id: "GUX-88412-ID", verified: true },
      { id: "cert_2", title: "Finalis GEMASTIK Divisi Desain Pengalaman Pengguna", issuer: "Kemendikbudristek", date: "Sep 2026", credential_id: "GEM-UX-2026-19", verified: true },
      { id: "cert_3", title: "Figma Design Systems & Tokens Intensive", issuer: "Design Buddies Indonesia", date: "Agu 2026", credential_id: "DBI-DS-402", verified: true },
      { id: "cert_4", title: "Dasar Visualisasi Data & SQL Praktis", issuer: "Dicoding Indonesia", date: "Jul 2026", credential_id: "DCD-SQL-7731", verified: true },
      { id: "cert_5", title: "Product Discovery & User Interview Workshop", issuer: "Skilvul Kampus", date: "Mei 2026", credential_id: "SKV-PD-118", verified: true },
      { id: "cert_6", title: "Accessibility First Web & Mobile Interfaces", issuer: "IDF Indonesia", date: "Apr 2026", credential_id: "IDF-A11Y-905", verified: true },
      { id: "cert_7", title: "Juara 2 UI/UX Hackathon Kampus Merdeka", issuer: "ITB Career Center", date: "Feb 2026", credential_id: "KM-HACK-02", verified: true },
      { id: "cert_8", title: "Finisher Bandung 10K Heritage Run", issuer: "Bandung Runners", date: "Jan 2026", credential_id: "BHR-10K-3319", verified: true },
    ];

    const daily_pills = [
      { id: "pill_learn", label: "Belajar hal baru", xp: 20, icon: "book" },
      { id: "pill_ship", label: "Bereskan projek", xp: 40, icon: "check" },
      { id: "pill_notes", label: "Rapikan catatan", xp: 25, icon: "edit" },
      { id: "pill_move", label: "Lari / Olahraga", xp: 30, icon: "zap" },
      { id: "pill_help", label: "Bantu teman", xp: 35, icon: "users" },
    ];

    const daily_logs = [
      { id: "log_1", activity: "Bereskan studi kasus sela. bagian pencatatan cepat", xp: 40, time: "Hari ini · 09:15", tag: "Projek" },
      { id: "log_2", activity: "Belajar auto-layout & variabel Figma terbaru", xp: 20, time: "Kemarin · 20:40", tag: "Belajar" },
      { id: "log_3", activity: "Lari pagi 5K santai keliling Taman Sari", xp: 30, time: "2 hari lalu · 06:30", tag: "Hobi" },
      { id: "log_4", activity: "Review prototipe teman di Guild Design Buddies", xp: 35, time: "3 hari lalu · 19:10", tag: "Komunitas" },
    ];

    const posts = [
      {
        id: "post_1",
        author: "Nadia Kusuma",
        handle: "@nadiakusuma",
        avatar: "NK",
        streak: 14,
        pro_title: { name: "Product Designer", rarity: "gold" },
        life_title: { name: "Weekend Runner", rarity: "silver" },
        time: "28m lalu",
        filter_tags: ["semua"],
        is_get_help: false,
        is_similar: false,
        content: "Akhirnya berani ngerapihin studi kasus sela. setelah 2 minggu ketahan rasa perfeksionis! Awalnya minder karena ngerasa belum sebagus portofolio senior, tapi ternyata nunjukin proses coretan wireframe sama temuan riset kecil jauh lebih jujur dan gampang dibaca.",
        showcase_ref: {
          showcase_id: "sc_sela",
          item_id: "it_sela_1",
          title: "sela. - Mindful money UI/UX Case Study",
          subtitle: "Product Design · PDF, ZIP & Repo",
          thumb: "./static/media/sela-cover.svg",
        },
        likes: 42,
        liked: false,
        comments: [
          { id: "cm_1", author: "Sinta Bella", handle: "@sinta_ux", text: "Suka banget pendekatan 2 ketukan buat catat pengeluaran, gak bikin capek!", time: "15m lalu" },
          { id: "cm_2", author: "Raka Pratama", handle: "@rakapratama", text: "Inspiratif Nad, langsung kelihatan alur berpikirnya.", time: "9m lalu" },
        ],
      },
      {
        id: "post_2",
        author: "Dimas Wahyu",
        handle: "@dimas_ml",
        avatar: "DW",
        streak: 38,
        pro_title: { name: "System Architect", rarity: "epic" },
        life_title: { name: "Weekend Runner", rarity: "silver" },
        time: "1j lalu",
        filter_tags: ["semua", "get_help", "teman_serupa"],
        is_get_help: true,
        is_similar: true,
        content: "Lagi nyusun Dashboard kualitas udara buat tugas kolaborasi kampus. Backend SQL & notebook PM2.5-nya udah jalan, tapi tampilan grafiknya masih kaku banget di HP. Ada anak UI/UX atau frontend yang mau kolab bareng buat ngerapihin kartunya?",
        showcase_ref: {
          showcase_id: "sc_data",
          item_id: "it_data_1",
          title: "Dashboard kualitas udara Bandung",
          subtitle: "Data & SQL · IPYNB, SQL & Repo",
          thumb: "./static/media/data-cover.svg",
        },
        likes: 29,
        liked: false,
        comments: [
          { id: "cm_3", author: "Nadia Kusuma", handle: "@nadiakusuma", text: "Aku bisa bantu di layout kartu mobile-nya Dim!", time: "40m lalu" },
        ],
      },
      {
        id: "post_3",
        author: "Sinta Bella",
        handle: "@sinta_ux",
        avatar: "SB",
        streak: 79,
        pro_title: { name: "Wireframe Crafter", rarity: "silver" },
        life_title: { name: "Mindful Maker", rarity: "epic" },
        time: "3j lalu",
        filter_tags: ["semua", "teman_serupa"],
        is_get_help: false,
        is_similar: true,
        content: "Hari ini belajar cara bikin token warna yang tetep kebaca di Light Mode tanpa ngorbanin estetika. Ternyata badge Silver dan Gold kalau ditaruh di kartu putih butuh border dan teks yang kontrasnya pas biar gak pudar.",
        showcase_ref: {
          showcase_id: "sc_sela",
          item_id: "it_sela_2",
          title: "sela. Design System & Adaptive Tokens",
          subtitle: "Design System · ZIP & PDF",
          thumb: "./static/media/tokens-preview.svg",
        },
        likes: 51,
        liked: true,
        comments: [],
      },
      {
        id: "post_4",
        author: "Raka Pratama",
        handle: "@rakapratama",
        avatar: "RP",
        streak: 154,
        pro_title: { name: "Data Alchemist", rarity: "legend" },
        life_title: { name: "Iron Lifter", rarity: "gold" },
        time: "5j lalu",
        filter_tags: ["semua", "teman_serupa"],
        is_get_help: false,
        is_similar: true,
        content: "Pagi tadi lari 10K di Dago sebelum kelas jam 9, terus lanjut ngulik klasterisasi data belajar mahasiswa. Buat yang baru mulai bangun portofolio: dokumentasikan aja eksperimen kecilmu, gak harus nunggu proyek skala raksasa!",
        showcase_ref: {
          showcase_id: "sc_run",
          item_id: "it_run_1",
          title: "Sunday Loop 10K Sub-53 PB",
          subtitle: "Life & Fitness · PDF",
          thumb: "./static/media/run-cover.svg",
        },
        likes: 67,
        liked: false,
        comments: [],
      },
    ];

    const competitions = [
      {
        id: "comp_impact",
        featured: true,
        title: "Small Steps, Big Impact.",
        organizer: "credo* × Kolektif Mahasiswa Nusantara",
        countdown: "6 hari 14 jam lagi",
        participants: 342,
        reward_title: { name: "Impact Maker", rarity: "legend" },
        xp_bonus: 150,
        desc: "Dokumentasikan 1 proyek nyata atau eksperimen mini yang memecahkan masalah sehari-hari di kampus atau lingkunganmu. Sertakan proses, refleksi jujur, dan lampiran file pendukung.",
        criteria: [
          "Minimal 1 karya baru di Showcase dengan deskripsi masalah & solusi.",
          "Lampirkan minimal 1 bukti teknis (.pdf, .ipynb, .sql, .zip, atau link repo).",
          "Berikan validasi positif atau masukan ke 2 karya peserta lain.",
        ],
        joined: false,
      },
      {
        id: "comp_a11y",
        featured: false,
        title: "Tantangan Desain Inklusif 7 Hari",
        organizer: "Design Buddies Indonesia",
        countdown: "11 hari lagi",
        participants: 198,
        reward_title: { name: "UI Explorer", rarity: "gold" },
        xp_bonus: 100,
        desc: "Ubah 1 tampilan aplikasi harian yang membingungkan menjadi lebih ramah dibaca untuk semua pengguna.",
        criteria: ["Unggah sebelum & sesudah desain dalam format gambar atau PDF."],
        joined: false,
      },
      {
        id: "comp_sql",
        featured: false,
        title: "Sprint Analisis Data & SQL Terbuka",
        organizer: "Data & AI Kampus ID",
        countdown: "18 hari lagi",
        participants: 154,
        reward_title: { name: "Data Alchemist", rarity: "epic" },
        xp_bonus: 120,
        desc: "Olahan dataset publik Indonesia dengan query SQL yang rapi dan 3 temuan utama yang mudah dipahami.",
        criteria: ["Sertakan file .sql atau .ipynb di Showcase."],
        joined: false,
      },
    ];

    const help_requests = [
      {
        id: "hlp_air",
        author: "Dimas Wahyu",
        handle: "@dimas_ml",
        avatar: "DW",
        streak: 38,
        guild: "Data & AI Kampus ID",
        title: "Dashboard kualitas udara",
        problem: "Data sensor PM2.5 Bandung sudah rapi di SQL & notebook, tapi butuh partner untuk bikin tampilan grafik yang nyaman di layar HP.",
        need_role: "UI/UX & Frontend",
        xp_reward: 40,
        helpers_count: 4,
        helped_by_me: false,
        flags_count: 0,
        verified_votes: 6,
      },
      {
        id: "hlp_krl",
        author: "Nadia Kusuma",
        handle: "@nadiakusuma",
        avatar: "NK",
        streak: 14,
        guild: "Design Buddies Indonesia",
        title: "Uji Coba Alur Catat Cepat sela.",
        problem: "Butuh 5 mahasiswa untuk nyobain prototipe 2 ketukan dan kasih tahu bagian mana yang masih bikin ragu.",
        need_role: "UX Tester",
        xp_reward: 30,
        helpers_count: 3,
        helped_by_me: false,
        flags_count: 0,
        verified_votes: 8,
      },
      {
        id: "hlp_catatan",
        author: "Bima Pratama",
        handle: "@bima_notes",
        avatar: "BP",
        streak: 7,
        guild: "Indie Builders ID",
        title: "Template Ringkasan Kuliah Otomatis",
        problem: "Lagi nyoba bikin parser Markdown ke PDF buat catatan kuliah. Butuh saran struktur folder dan SQL index sederhana.",
        need_role: "Python / SQL",
        xp_reward: 35,
        helpers_count: 2,
        helped_by_me: false,
        flags_count: 0,
        verified_votes: 4,
      },
    ];

    const guilds = [
      { id: "g_design", name: "Design Buddies Indonesia", category: "Product & Visual Design", members: 640, activity: "Bedah studi kasus portofolio tiap Kamis malam", joined: true },
      { id: "g_data", name: "Data & AI Kampus ID", category: "Data Science & SQL", members: 485, activity: "Klinik notebook .ipynb & proyek kualitas udara", joined: false },
      { id: "g_run", name: "Weekend Runners Nusantara", category: "Lari & Kesehatan", members: 512, activity: "Tantangan lari santai 5K/10K akhir pekan", joined: true },
      { id: "g_indie", name: "Indie Builders ID", category: "Web & Side Project", members: 379, activity: "Demo hari Minggu: pamer progres kecil tanpa gengsi", joined: false },
    ];

    const people = [
      { id: "u_nadia", name: "Nadia Kusuma", handle: "@nadiakusuma", city: "Bandung, Indonesia", streak: 14, pro_title: { name: "Product Designer", rarity: "gold" }, life_title: { name: "Weekend Runner", rarity: "silver" }, reason: "Profil kamu", followed: false },
      { id: "u_dimas", name: "Dimas Wahyu", handle: "@dimas_ml", city: "Bandung, Indonesia", streak: 38, pro_title: { name: "System Architect", rarity: "epic" }, life_title: { name: "Weekend Runner", rarity: "silver" }, reason: "Sama-sama di Bandung & hobi lari", followed: false },
      { id: "u_sinta", name: "Sinta Bella", handle: "@sinta_ux", city: "Jakarta, Indonesia", streak: 79, pro_title: { name: "Wireframe Crafter", rarity: "silver" }, life_title: { name: "Mindful Maker", rarity: "epic" }, reason: "1 Guild di Design Buddies Indonesia", followed: true },
      { id: "u_raka", name: "Raka Pratama", handle: "@rakapratama", city: "Yogyakarta, Indonesia", streak: 154, pro_title: { name: "Data Alchemist", rarity: "legend" }, life_title: { name: "Iron Lifter", rarity: "gold" }, reason: "Aktif di tantangan Small Steps, Big Impact.", followed: false },
    ];

    return {
      auth: { logged_in: true, provider: "Google" },
      user: {
        name: "Nadia Kusuma",
        handle: "@nadiakusuma",
        city: "Bandung, Indonesia",
        avatar: "NK",
        bio: "Mahasiswa DKV & explorer UI/UX. Lagi bangun sela. sambil ngejar lari 10K tiap akhir pekan.",
        email: "nadia@credo.id",
        website: "nadiakusuma.design",
        streak: 14,
        level: 12,
        xp: 640,
        xp_next: 1000,
        friends_count: 246,
        pro_title_id: "tp_3",
        life_title_id: "tl_2",
        checked_in_today: false,
      },
      titles,
      showcase,
      certificates,
      daily_pills,
      daily_logs,
      posts,
      competitions,
      help_requests,
      guilds,
      people,
      diary: {
        messages: [
          {
            id: "dm_1",
            sender: "ai",
            text: "Apa satu hal yang kamu pelajari hari ini, Nadia? Tulis aja seadanya seperti cerita ke teman—nanti aku bantu rangkum jadi draf portofolio.",
            time: "Baru saja",
          },
        ],
        draft: null,
      },
      validation_flags: [],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.user && parsed.showcase) return parsed;
      }
    } catch (_) {}
    const fresh = buildDefaultState();
    saveState(fresh);
    return fresh;
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  function getEquippedTitles(st) {
    const pro = st.titles.find((t) => t.id === st.user.pro_title_id) || st.titles[2];
    const life = st.titles.find((t) => t.id === st.user.life_title_id) || st.titles[6];
    return { pro, life };
  }

  function addXp(st, amount, incStreak = false) {
    const u = st.user;
    u.xp += amount;
    while (u.xp >= u.xp_next) {
      u.xp -= u.xp_next;
      u.level = Math.min(100, u.level + 1);
    }
    if (incStreak && !u.checked_in_today) {
      u.streak += 1;
      u.checked_in_today = true;
    }
  }

  function enrichState(st) {
    const out = JSON.parse(JSON.stringify(st));
    const eq = getEquippedTitles(out);
    out.user.pro_title = eq.pro;
    out.user.life_title = eq.life;
    out.user.works_count = out.showcase.reduce((sum, s) => sum + (s.items || []).length, 0);
    out.user.certificates_count = (out.certificates || []).length;
    out.streak_tiers = STREAK_TIERS;
    return out;
  }

  function nowClock() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function generateDiaryReply(userName, text, showcase) {
    const first = (userName || "Kamu").split(" ")[0];
    const lower = text.toLowerCase();
    let target = showcase[0];
    let title = "Catatan Progres & Eksplorasi Harian";
    let tags = ["Refleksi", "Proses Belajar"];
    let reply = `Keren banget langkahmu hari ini, ${first}! Progres kecil yang dicatat jujur seperti ini jadi fondasi portofolio paling kuat. Aku sudah ubah ceritamu jadi draf rapi di bawah:`;

    if (/ui|ux|figma|desain|wireframe|prototipe|sela|warna|layout/.test(lower)) {
      target = showcase.find((s) => s.category.toLowerCase().includes("design") || s.id.includes("sela")) || target;
      title = "Eksplorasi Alur & Komponen UI/UX";
      tags = ["UI/UX", "Iterasi Desain", "Figma"];
      reply = `Mantap, ${first}! Mengulik detail antarmuka dan alasan di balik pilihan desainmu bikin karya terasa jauh lebih hidup. Ini draf studi kasus singkatnya:`;
    } else if (/data|sql|python|ipynb|kualitas udara|analisis|ai|model|grafik/.test(lower)) {
      target = showcase.find((s) => s.category.toLowerCase().includes("data") || s.id.includes("data")) || target;
      title = "Eksperimen Olah Data & Query Analisis";
      tags = ["Data", "SQL/Python", "Eksperimen"];
      reply = `Seru banget proses ngulik datanya, ${first}! Temuan teknis dan cara kamu memecahkan kendalanya layak dipajang di Showcase:`;
    } else if (/lari|5k|10k|olahraga|gym|pace|sehat|kopi/.test(lower)) {
      target = showcase.find((s) => s.category.toLowerCase().includes("life") || s.id.includes("run")) || target;
      title = "Catatan Konsistensi & Energi Akhir Pekan";
      tags = ["Konsistensi", "Life Balance", "Log Harian"];
      reply = `Bangga sama konsistensimu, ${first}! Menjaga ritme di luar layar itu bagian penting dari perjalananmu:`;
    }

    const clean = text.trim();
    const caption = clean.length <= 200 ? clean : clean.slice(0, 197).trimEnd() + "...";
    return {
      reply,
      draft: {
        id: `draft_${Date.now()}`,
        showcase_id: target.id,
        showcase_title: target.title,
        title,
        caption,
        tags,
        xp_reward: 40,
      },
    };
  }

  function jsonRes(obj, status = 200) {
    return Promise.resolve(
      new Response(JSON.stringify(obj), {
        status,
        headers: { "Content-Type": "application/json" },
      })
    );
  }

  const uploadedCache = new Map();

  window.CREDO_STATIC_MODE = true;

  window.handleStaticDownload = function (event, fileId, fileName) {
    if (event) event.preventDefault();
    const st = loadState();
    let foundFile = null;
    let foundItem = null;
    for (const sc of st.showcase) {
      for (const it of sc.items) {
        const hit = (it.files || []).find((f) => f.id === fileId);
        if (hit) {
          foundFile = hit;
          foundItem = it;
          break;
        }
      }
      if (foundFile) break;
    }
    if (!foundFile) return false;

    let blob;
    const ext = (foundFile.ext || "TXT").toUpperCase();
    const title = foundItem ? foundItem.title : "Karya credo*";
    const desc = foundItem ? foundItem.caption : "";

    if (uploadedCache.has(foundFile.id)) {
      blob = uploadedCache.get(foundFile.id);
    } else if (ext === "IPYNB") {
      const nb = {
        cells: [
          { cell_type: "markdown", metadata: {}, source: [`# ${title}\n`, "\n", `${desc}\n`] },
          { cell_type: "code", execution_count: 1, metadata: {}, outputs: [], source: ["import pandas as pd\n", "print('Notebook portofolio credo* siap!')\n"] },
        ],
        nbformat: 4,
        nbformat_minor: 5,
      };
      blob = new Blob([JSON.stringify(nb, null, 2)], { type: "application/json" });
    } else if (ext === "SQL") {
      const sql = `-- ${title}\n-- Diekspor dari credo*\n\nSELECT area, ROUND(AVG(pm25), 2) AS rata_pm25\nFROM sensor_kualitas_udara\nGROUP BY area;\n`;
      blob = new Blob([sql], { type: "text/sql" });
    } else {
      const text = `${title}\n====================\n\n${desc}\n\nBerkas: ${fileName}\nDiunduh dari credo* — Progres kecil, cerita besar.\n`;
      blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName || foundFile.name || "berkas-credo.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return false;
  };

  const nativeFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const urlStr = typeof input === "string" ? input : input.url;
    if (!urlStr.startsWith("/api/")) {
      return nativeFetch(input, init);
    }

    const method = (init.method || "GET").toUpperCase();
    const path = urlStr.split("?")[0];
    let body = {};
    if (init.body && typeof init.body === "string") {
      try { body = JSON.parse(init.body); } catch (_) {}
    }

    let st = loadState();

    if (path === "/api/state" && method === "GET") {
      return jsonRes(enrichState(st));
    }

    if (path === "/api/reset" && method === "POST") {
      st = buildDefaultState();
      saveState(st);
      return jsonRes(enrichState(st));
    }

    if (path === "/api/auth/login" && method === "POST") {
      const provider = (body.provider || "Email").trim();
      if (body.mode === "signup") {
        const name = (body.name || "").trim().slice(0, 40);
        const handle = (body.handle || "").toLowerCase().replace(/^@/, "").replace(/[^a-z0-9._]/g, "");
        if (name.length < 2) return jsonRes({ error: "Nama minimal 2 karakter." }, 400);
        if (handle.length < 3) return jsonRes({ error: "Username minimal 3 karakter." }, 400);
        st.user.name = name;
        st.user.handle = `@${handle}`;
        st.user.avatar = name.split(/\s+/).slice(0, 2).map((x) => x[0]?.toUpperCase() || "").join("") || "CK";
        if (body.email) st.user.email = body.email.trim();
        st.diary.messages = [
          { id: `dm_${Date.now()}`, sender: "ai", text: `Apa satu hal yang kamu pelajari hari ini, ${name.split(" ")[0]}? Ceritain aja santai!`, time: "Baru saja" },
        ];
      } else if (provider === "Email") {
        if (!String(body.email || "").includes("@") || String(body.password || "").length < 4) {
          return jsonRes({ error: "Masukkan email valid dan kata sandi minimal 4 karakter." }, 400);
        }
        st.user.email = body.email.trim();
      }
      st.auth = { logged_in: true, provider };
      saveState(st);
      return jsonRes({ state: enrichState(st), message: `Berhasil masuk dengan ${provider}.` });
    }

    if (path === "/api/auth/logout" && method === "POST") {
      st.auth = { logged_in: false, provider: "" };
      saveState(st);
      return jsonRes({ state: enrichState(st) });
    }

    if (path === "/api/daily-log" && method === "POST") {
      const pill = st.daily_pills.find((p) => p.id === body.pill_id);
      if (!pill) return jsonRes({ error: "Aktivitas tidak ditemukan." }, 404);
      const prev = st.user.streak;
      addXp(st, pill.xp, true);
      st.daily_logs.unshift({
        id: `log_${Date.now()}`,
        activity: pill.label,
        xp: pill.xp,
        time: `Baru saja · ${nowClock()}`,
        tag: "Daily Pill",
      });
      saveState(st);
      const msg = `+${pill.xp} XP dicatat!` + (st.user.streak > prev ? " Streak naik!" : "");
      return jsonRes({ state: enrichState(st), message: msg });
    }

    if (path === "/api/posts" && method === "POST") {
      const content = String(body.content || "").trim();
      if (content.length < 4) return jsonRes({ error: "Cerita minimal 4 karakter ya." }, 400);
      const eq = getEquippedTitles(st);
      let ref = null;
      if (body.showcase_id) {
        const sc = st.showcase.find((s) => s.id === body.showcase_id);
        if (sc && sc.items.length) {
          const it = sc.items[0];
          ref = {
            showcase_id: sc.id,
            item_id: it.id,
            title: it.title,
            subtitle: `${sc.category} · Karya Showcase`,
            thumb: (it.media && it.media.url) || sc.cover,
          };
        }
      }
      st.posts.unshift({
        id: `post_${Date.now()}`,
        author: st.user.name,
        handle: st.user.handle,
        avatar: st.user.avatar,
        streak: st.user.streak,
        pro_title: { name: eq.pro.name, rarity: eq.pro.rarity },
        life_title: { name: eq.life.name, rarity: eq.life.rarity },
        time: "Baru saja",
        filter_tags: body.is_get_help ? ["semua", "get_help"] : ["semua"],
        is_get_help: Boolean(body.is_get_help),
        is_similar: false,
        content,
        showcase_ref: ref,
        likes: 0,
        liked: false,
        comments: [],
      });
      addXp(st, 20, true);
      saveState(st);
      return jsonRes({ state: enrichState(st), message: "Cerita terbit! +20 XP" });
    }

    const likeMatch = path.match(/^\/api\/posts\/([^/]+)\/like$/);
    if (likeMatch && method === "POST") {
      const p = st.posts.find((x) => x.id === likeMatch[1]);
      if (!p) return jsonRes({ error: "Cerita tidak ditemukan." }, 404);
      p.liked = !p.liked;
      p.likes = Math.max(0, p.likes + (p.liked ? 1 : -1));
      saveState(st);
      return jsonRes({ state: enrichState(st) });
    }

    const commentMatch = path.match(/^\/api\/posts\/([^/]+)\/comment$/);
    if (commentMatch && method === "POST") {
      const p = st.posts.find((x) => x.id === commentMatch[1]);
      const text = String(body.text || "").trim();
      if (!p || !text) return jsonRes({ error: "Komentar tidak boleh kosong." }, 400);
      p.comments.push({
        id: `cm_${Date.now()}`,
        author: st.user.name,
        handle: st.user.handle,
        text,
        time: "Baru saja",
      });
      addXp(st, 5);
      saveState(st);
      return jsonRes({ state: enrichState(st), message: "Komentar terkirim (+5 XP)" });
    }

    if (path === "/api/profile" && method === "POST") {
      const u = st.user;
      const name = String(body.name || u.name).trim().slice(0, 40);
      if (name.length < 2) return jsonRes({ error: "Nama minimal 2 karakter." }, 400);
      const handleClean = String(body.handle || u.handle).trim().toLowerCase().replace(/^@/, "").replace(/[^a-z0-9._]/g, "") || "nadiakusuma";
      u.name = name;
      u.handle = `@${handleClean}`;
      u.avatar = name.split(/\s+/).slice(0, 2).map((x) => x[0]?.toUpperCase() || "").join("") || u.avatar;
      u.city = String(body.city || u.city).trim().slice(0, 45);
      u.bio = String(body.bio || "").trim().slice(0, 120);
      u.email = String(body.email || u.email).trim().slice(0, 80);
      u.website = String(body.website || u.website).trim().slice(0, 80);
      if (st.titles.some((t) => t.id === body.pro_title_id)) u.pro_title_id = body.pro_title_id;
      if (st.titles.some((t) => t.id === body.life_title_id)) u.life_title_id = body.life_title_id;
      const eq = getEquippedTitles(st);
      const nadia = st.people.find((p) => p.id === "u_nadia");
      if (nadia) {
        nadia.name = u.name;
        nadia.handle = u.handle;
        nadia.city = u.city;
        nadia.pro_title = { name: eq.pro.name, rarity: eq.pro.rarity };
        nadia.life_title = { name: eq.life.name, rarity: eq.life.rarity };
      }
      saveState(st);
      return jsonRes({ state: enrichState(st), message: "Profil berhasil diperbarui!" });
    }

    if (path === "/api/upload" && method === "POST") {
      const file = init.body instanceof FormData ? init.body.get("file") : null;
      if (!file) return jsonRes({ error: "Tidak ada file yang dipilih." }, 400);
      const ext = (file.name.split(".").pop() || "FILE").toUpperCase();
      const kind = ["MP4", "WEBM"].includes(ext) ? "video" : ["JPG", "JPEG", "PNG", "SVG"].includes(ext) ? "photo" : "file";
      const id = `up_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const sizeKb = Math.max(1, Math.round(file.size / 1024));
      const size = sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
      uploadedCache.set(id, file);
      let previewUrl = "";
      if (kind === "photo" && file.size < 1800000) {
        previewUrl = await new Promise((resolve) => {
          const r = new FileReader();
          r.onload = () => resolve(String(r.result || ""));
          r.onerror = () => resolve(URL.createObjectURL(file));
          r.readAsDataURL(file);
        });
      } else {
        previewUrl = URL.createObjectURL(file);
      }
      return jsonRes({ id, name: file.name, url: previewUrl, ext, kind, size });
    }

    if (path === "/api/portfolio" && method === "POST") {
      const title = String(body.title || "").trim();
      if (title.length < 3) return jsonRes({ error: "Judul karya minimal 3 karakter." }, 400);
      let targetSc;
      if (body.showcase_id === "__new__" && String(body.new_category_title || "").trim()) {
        targetSc = {
          id: `sc_${Date.now()}`,
          title: body.new_category_title.trim(),
          category: "Karya Baru",
          size: "1x1",
          cover: (body.media && body.media.url) || "./static/media/tokens-preview.svg",
          accent_note: "1 karya",
          items: [],
        };
        st.showcase.push(targetSc);
      } else {
        targetSc = st.showcase.find((s) => s.id === body.showcase_id) || st.showcase[0];
      }

      const techFiles = (body.files || []).map((f) => ({
        id: f.id || `tf_${Date.now()}`,
        name: f.name || "lampiran.zip",
        ext: f.ext || "ZIP",
        size: f.size || "120 KB",
        url: f.url,
      }));
      const repo = String(body.repo_url || "").trim();
      if (repo) {
        techFiles.push({
          id: `repo_${Date.now()}`,
          name: repo.replace(/^https?:\/\//, ""),
          ext: "REPO",
          size: "Repo Link",
          url: repo.startsWith("http") ? repo : `https://${repo}`,
        });
      }

      const caption = String(body.caption || "").trim() || "Dokumentasi karya terbaru yang diunggah langsung ke Showcase credo*.";
      const newItem = {
        id: `it_${Date.now()}`,
        title,
        date: "Baru saja",
        verified: true,
        likes: 1,
        caption,
        media: body.media || { kind: "photo", url: targetSc.cover, label: title },
        files: techFiles,
      };
      targetSc.items.unshift(newItem);
      targetSc.accent_note = `${targetSc.items.length} karya`;

      if (body.share_to_feed) {
        const eq = getEquippedTitles(st);
        st.posts.unshift({
          id: `post_${Date.now()}`,
          author: st.user.name,
          handle: st.user.handle,
          avatar: st.user.avatar,
          streak: st.user.streak,
          pro_title: { name: eq.pro.name, rarity: eq.pro.rarity },
          life_title: { name: eq.life.name, rarity: eq.life.rarity },
          time: "Baru saja",
          filter_tags: ["semua"],
          is_get_help: false,
          is_similar: false,
          content: `Baru aja unggah karya baru '${title}' ke ${targetSc.title}! ${caption}`,
          showcase_ref: {
            showcase_id: targetSc.id,
            item_id: newItem.id,
            title: newItem.title,
            subtitle: `${targetSc.category} · Baru diunggah`,
            thumb: newItem.media.url,
          },
          likes: 1,
          liked: true,
          comments: [],
        });
      }
      addXp(st, 50, true);
      st.daily_logs.unshift({
        id: `log_${Date.now()}`,
        activity: `Unggah karya '${title}'`,
        xp: 50,
        time: `Baru saja · ${nowClock()}`,
        tag: "Showcase",
      });
      saveState(st);
      return jsonRes({ state: enrichState(st), showcase_id: targetSc.id, item_id: newItem.id, message: "Karya tersimpan di Showcase! +50 XP" });
    }

    if (path === "/api/diary" && method === "POST") {
      const text = String(body.text || "").trim();
      if (text.length < 3) return jsonRes({ error: "Tulis ceritamu sedikit lebih panjang ya." }, 400);
      const clock = nowClock();
      st.diary.messages.push({ id: `dm_u_${Date.now()}`, sender: "user", text, time: clock });
      const res = generateDiaryReply(st.user.name, text, st.showcase);
      st.diary.messages.push({ id: `dm_a_${Date.now() + 1}`, sender: "ai", text: res.reply, time: clock });
      st.diary.draft = res.draft;
      saveState(st);
      return jsonRes({ state: enrichState(st) });
    }

    if (path === "/api/diary/save-draft" && method === "POST") {
      const draft = st.diary.draft;
      if (!draft) return jsonRes({ error: "Belum ada draf yang siap disimpan." }, 400);
      const title = String(body.title || draft.title).trim();
      const caption = String(body.caption || draft.caption).trim();
      const targetSc = st.showcase.find((s) => s.id === (body.showcase_id || draft.showcase_id)) || st.showcase[0];
      const newItem = {
        id: `it_${Date.now()}`,
        title,
        date: "Baru saja · via AI Diary",
        verified: true,
        likes: 1,
        caption,
        media: { kind: "photo", url: targetSc.cover, label: `Auto-Draft dari AI Diary · ${targetSc.title}` },
        files: [{ id: `f_diary_${Date.now()}`, name: "ringkasan-ai-diary.pdf", ext: "PDF", size: "140 KB" }],
      };
      targetSc.items.unshift(newItem);
      targetSc.accent_note = `${targetSc.items.length} karya`;
      st.diary.draft = null;
      addXp(st, 40, true);
      st.daily_logs.unshift({
        id: `log_${Date.now()}`,
        activity: `Simpan Auto-Draft AI Diary: ${title}`,
        xp: 40,
        time: `Baru saja · ${nowClock()}`,
        tag: "AI Diary",
      });
      saveState(st);
      return jsonRes({ state: enrichState(st), showcase_id: targetSc.id, item_id: newItem.id, message: "Draf tersimpan ke Showcase! +40 XP" });
    }

    if (path === "/api/community/join-competition" && method === "POST") {
      const comp = st.competitions.find((c) => c.id === body.comp_id);
      if (!comp) return jsonRes({ error: "Lomba tidak ditemukan." }, 404);
      if (!comp.joined) {
        comp.joined = true;
        comp.participants += 1;
        addXp(st, comp.xp_bonus, true);
        saveState(st);
        return jsonRes({ state: enrichState(st), message: `Berhasil daftar ${comp.title}! +${comp.xp_bonus} XP` });
      }
      return jsonRes({ state: enrichState(st), message: "Kamu sudah terdaftar di tantangan ini." });
    }

    if (path === "/api/community/help" && method === "POST") {
      const h = st.help_requests.find((x) => x.id === body.help_id);
      if (!h) return jsonRes({ error: "Permintaan Get Help tidak ditemukan." }, 404);
      h.helped_by_me = !h.helped_by_me;
      h.helpers_count += h.helped_by_me ? 1 : -1;
      if (h.helped_by_me) addXp(st, h.xp_reward, true);
      saveState(st);
      return jsonRes({
        state: enrichState(st),
        message: h.helped_by_me ? `Kamu bergabung di misi '${h.title}'! +${h.xp_reward} XP` : "Status bantuan dibatalkan.",
      });
    }

    if (path === "/api/community/help-request" && method === "POST") {
      const title = String(body.title || "").trim();
      const problem = String(body.problem || "").trim();
      const needRole = String(body.need_role || "Kolaborator").trim();
      if (title.length < 4 || problem.length < 8) {
        return jsonRes({ error: "Isi judul misi dan penjelasan singkat kebutuhanmu." }, 400);
      }
      st.help_requests.unshift({
        id: `hlp_${Date.now()}`,
        author: st.user.name,
        handle: st.user.handle,
        avatar: st.user.avatar,
        streak: st.user.streak,
        guild: "Komunitas Umum",
        title,
        problem,
        need_role: needRole,
        xp_reward: 35,
        helpers_count: 0,
        helped_by_me: false,
        flags_count: 0,
        verified_votes: 1,
      });
      addXp(st, 15);
      saveState(st);
      return jsonRes({ state: enrichState(st), message: "Misi Get Help dipublikasikan! +15 XP" });
    }

    if (path === "/api/community/guild" && method === "POST") {
      const g = st.guilds.find((x) => x.id === body.guild_id);
      if (!g) return jsonRes({ error: "Guild tidak ditemukan." }, 404);
      g.joined = !g.joined;
      g.members += g.joined ? 1 : -1;
      if (g.joined) addXp(st, 15);
      saveState(st);
      return jsonRes({ state: enrichState(st), message: g.joined ? `Bergabung ke ${g.name}! +15 XP` : `Keluar dari ${g.name}.` });
    }

    if (path === "/api/community/flag" && method === "POST") {
      if (body.target_type === "help") {
        const h = st.help_requests.find((x) => x.id === body.target_id);
        if (h) {
          if (body.action === "verify") h.verified_votes = (h.verified_votes || 0) + 1;
          else h.flags_count = (h.flags_count || 0) + 1;
        }
      }
      st.validation_flags.push({
        id: `flg_${Date.now()}`,
        target_type: body.target_type || "item",
        target_id: body.target_id || "",
        action: body.action || "flag",
        reason: body.reason || "Perlu verifikasi sumber",
        time: nowClock(),
      });
      addXp(st, 5);
      saveState(st);
      return jsonRes({
        state: enrichState(st),
        message: body.action === "verify" ? "Validasi positif anonim tercatat! +5 XP" : "Flag validasi anonim terkirim ke kurator komunitas. +5 XP",
      });
    }

    if (path === "/api/friends/toggle" && method === "POST") {
      const p = st.people.find((x) => x.id === body.person_id);
      if (!p) return jsonRes({ error: "Pengguna tidak ditemukan." }, 404);
      p.followed = !p.followed;
      st.user.friends_count += p.followed ? 1 : -1;
      saveState(st);
      return jsonRes({ state: enrichState(st), message: p.followed ? `Sekarang berteman dengan ${p.name}!` : `Berhenti mengikuti ${p.name}.` });
    }

    return jsonRes({ error: "Endpoint tidak ditemukan." }, 404);
  };
})();

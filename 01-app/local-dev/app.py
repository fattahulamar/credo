"""credo* — Platform Sosial Portofolio Visual & Pencapaian Hidup (Flask Backend)."""

from __future__ import annotations

import io
import json
import os
import re
import time
import uuid
import zipfile
from copy import deepcopy
from datetime import datetime
from typing import Any

from flask import Flask, jsonify, render_template, request, send_file, send_from_directory
from werkzeug.utils import secure_filename

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
STATE_FILE = os.path.join(BASE_DIR, "credo_state.json")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def _load_dotenv() -> None:
    """Load environment variables from .env without overriding host env."""
    env_path = os.path.join(BASE_DIR, ".env")
    if not os.path.exists(env_path):
        return
    with open(env_path, "r", encoding="utf-8") as fh:
        for raw in fh:
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, val = line.split("=", 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key:
                os.environ.setdefault(key, val)


_load_dotenv()

ALLOWED_MEDIA_EXTS = {".jpg", ".jpeg", ".png", ".mp4", ".webm", ".svg"}
ALLOWED_TECH_EXTS = {".ipynb", ".zip", ".sql", ".pdf"}

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024 * 1024

STREAK_TIERS = [
    {"min": 150, "color": "#8B5CF6", "name": "Ungu Elektrik", "label": "150+ hari"},
    {"min": 100, "color": "#A855F7", "name": "Ungu Kosmik", "label": "100+ hari"},
    {"min": 75, "color": "#D946EF", "name": "Fuchsia", "label": "75+ hari"},
    {"min": 30, "color": "#EC4899", "name": "Pink Magenta", "label": "30+ hari"},
    {"min": 14, "color": "#F43F5E", "name": "Krimson", "label": "14+ hari"},
    {"min": 7, "color": "#F97316", "name": "Oranye Bara", "label": "7+ hari"},
    {"min": 3, "color": "#EF4444", "name": "Merah Api", "label": "3+ hari"},
]


def build_default_state() -> dict[str, Any]:
    """Build initial Indonesian sample dataset for credo*."""
    titles = [
        {"id": "tp_1", "name": "UI Explorer", "type": "pro", "rarity": "bronze", "unlocked": True, "desc": "Unggah 1 eksplorasi UI/UX pertama"},
        {"id": "tp_2", "name": "Wireframe Crafter", "type": "pro", "rarity": "silver", "unlocked": True, "desc": "Dokumentasikan 3 alur desain produk"},
        {"id": "tp_3", "name": "Product Designer", "type": "pro", "rarity": "gold", "unlocked": True, "desc": "Rilis studi kasus UI/UX lengkap dengan prototipe"},
        {"id": "tp_4", "name": "System Architect", "type": "pro", "rarity": "epic", "unlocked": True, "desc": "Bangun design system & repo terverifikasi"},
        {"id": "tp_5", "name": "Data Alchemist", "type": "pro", "rarity": "legend", "unlocked": True, "desc": "Karya data & AI terkurasi 50+ validasi"},
        {"id": "tl_1", "name": "Morning Walker", "type": "life", "rarity": "bronze", "unlocked": True, "desc": "5x log jalan pagi atau peregangan"},
        {"id": "tl_2", "name": "Weekend Runner", "type": "life", "rarity": "silver", "unlocked": True, "desc": "Konsisten lari akhir pekan 4 minggu berturut-turut"},
        {"id": "tl_3", "name": "Iron Lifter", "type": "life", "rarity": "gold", "unlocked": True, "desc": "20x sesi latihan kekuatan terverifikasi"},
        {"id": "tl_4", "name": "Mindful Maker", "type": "life", "rarity": "epic", "unlocked": True, "desc": "Jaga diary refleksi selama 30 hari"},
        {"id": "tl_5", "name": "Hybrid Athlete", "type": "life", "rarity": "legend", "unlocked": False, "desc": "Selesaikan setengah maraton & tantangan komunitas"},
        {"id": "ts_1", "name": "Impact Maker", "type": "special", "rarity": "legend", "unlocked": False, "desc": "Hadiah spesial lomba Small Steps, Big Impact."},
    ]

    showcase = [
        {
            "id": "sc_sela",
            "title": "sela. Product design",
            "category": "Product Design",
            "size": "2x2",
            "cover": "/static/media/sela-cover.svg",
            "accent_note": "4 karya",
            "items": [
                {
                    "id": "it_sela_1",
                    "title": "sela. - Mindful money UI/UX Case Study",
                    "date": "2 hari lalu",
                    "verified": True,
                    "likes": 84,
                    "caption": "Studi kasus aplikasi pengatur keuangan mahasiswa tanpa rasa bersalah. Fokus pada pencatatan pengeluaran 2 ketukan, refleksi mingguan, dan mode gelap/terang ramah mata.",
                    "media": {"kind": "photo", "url": "/static/media/sela-cover.svg", "label": "Mockup Layar Utama & Alur Catat Pengeluaran"},
                    "files": [
                        {"id": "f_sela_pdf", "name": "sela-mindful-money-case-study.pdf", "ext": "PDF", "size": "2.4 MB"},
                        {"id": "f_sela_zip", "name": "sela-ui-kit-figma-tokens.zip", "ext": "ZIP", "size": "4.1 MB"},
                        {"id": "f_sela_repo", "name": "github.com/nadiakusuma/sela-design-tokens", "ext": "REPO", "size": "GitHub", "url": "https://github.com/nadiakusuma/sela-design-tokens"},
                    ],
                },
                {
                    "id": "it_sela_2",
                    "title": "sela. Design System & Adaptive Tokens",
                    "date": "1 minggu lalu",
                    "verified": True,
                    "likes": 52,
                    "caption": "Penyusunan token warna monokrom adaptif Carbon & Chalk dengan kontras WCAG AA serta komponen kartu modular untuk tim produk.",
                    "media": {"kind": "photo", "url": "/static/media/tokens-preview.svg", "label": "Sistem Token Warna & Tipografi"},
                    "files": [
                        {"id": "f_tok_zip", "name": "sela-tokens-v2.zip", "ext": "ZIP", "size": "1.2 MB"},
                        {"id": "f_tok_pdf", "name": "dokumentasi-aksesibilitas-sela.pdf", "ext": "PDF", "size": "980 KB"},
                    ],
                },
                {
                    "id": "it_sela_3",
                    "title": "Riset Pengguna: Kebiasaan Nabung Gen Z",
                    "date": "2 minggu lalu",
                    "verified": True,
                    "likes": 39,
                    "caption": "Wawancara singkat ke 14 mahasiswa Bandung & Jakarta tentang kenapa spreadsheet keuangan sering ditinggalkan di minggu kedua.",
                    "media": {"kind": "photo", "url": "/static/media/sela-cover.svg", "label": "Peta Empati & Temuan Utama"},
                    "files": [
                        {"id": "f_riset_pdf", "name": "laporan-riset-genz-keuangan.pdf", "ext": "PDF", "size": "1.6 MB"},
                        {"id": "f_riset_sql", "name": "agregasi-survei-responden.sql", "ext": "SQL", "size": "18 KB"},
                    ],
                },
                {
                    "id": "it_sela_4",
                    "title": "Prototipe Interaktif Onboarding 30 Detik",
                    "date": "3 minggu lalu",
                    "verified": True,
                    "likes": 47,
                    "caption": "Eksperimen micro-interaction onboarding tanpa formulir panjang agar pengguna baru langsung nyaman di layar pertama.",
                    "media": {"kind": "video_sim", "url": "/static/media/sela-cover.svg", "label": "Pratinjau Alur Interaktif Onboarding"},
                    "files": [
                        {"id": "f_proto_zip", "name": "prototype-flow-assets.zip", "ext": "ZIP", "size": "3.2 MB"},
                    ],
                },
            ],
        },
        {
            "id": "sc_data",
            "title": "Eksplorasi Data & AI",
            "category": "Data & SQL",
            "size": "1x2",
            "cover": "/static/media/data-cover.svg",
            "accent_note": "3 karya",
            "items": [
                {
                    "id": "it_data_1",
                    "title": "Dashboard kualitas udara Bandung",
                    "date": "4 hari lalu",
                    "verified": True,
                    "likes": 61,
                    "caption": "Visualisasi sensor PM2.5 di sekitar area kampus menggunakan query SQL agregasi per jam dan notebook prediksi tren harian.",
                    "media": {"kind": "photo", "url": "/static/media/data-cover.svg", "label": "Grafik PM2.5 & Metrik Akurasi"},
                    "files": [
                        {"id": "f_air_ipynb", "name": "analisis_pm25_bandung.ipynb", "ext": "IPYNB", "size": "340 KB"},
                        {"id": "f_air_sql", "name": "kualitas_udara_agregasi.sql", "ext": "SQL", "size": "24 KB"},
                        {"id": "f_air_repo", "name": "github.com/nadiakusuma/udara-kampus", "ext": "REPO", "size": "GitHub", "url": "https://github.com/nadiakusuma/udara-kampus"},
                    ],
                },
                {
                    "id": "it_data_2",
                    "title": "Klasterisasi Kebiasaan Belajar Mahasiswa",
                    "date": "3 minggu lalu",
                    "verified": True,
                    "likes": 33,
                    "caption": "Eksperimen K-Means sederhana untuk memetakan jam belajar efektif dan preferensi media catatan dari 120 responden.",
                    "media": {"kind": "photo", "url": "/static/media/data-cover.svg", "label": "Notebook Eksplorasi & Scatter Plot"},
                    "files": [
                        {"id": "f_km_ipynb", "name": "kmeans_kebiasaan_belajar.ipynb", "ext": "IPYNB", "size": "290 KB"},
                    ],
                },
                {
                    "id": "it_data_3",
                    "title": "Query Retensi Komunitas Guild Mingguan",
                    "date": "1 bulan lalu",
                    "verified": False,
                    "likes": 28,
                    "caption": "Skrip SQL cohort retention untuk memahami kapan anggota baru komunitas mulai aktif berkolaborasi.",
                    "media": {"kind": "photo", "url": "/static/media/tokens-preview.svg", "label": "Skema Tabel & Cohort Output"},
                    "files": [
                        {"id": "f_coh_sql", "name": "cohort_retensi_guild.sql", "ext": "SQL", "size": "15 KB"},
                    ],
                },
            ],
        },
        {
            "id": "sc_visual",
            "title": "Visual & Branding",
            "category": "Graphic Design",
            "size": "1x1",
            "cover": "/static/media/visual-cover.svg",
            "accent_note": "3 karya",
            "items": [
                {
                    "id": "it_vis_1",
                    "title": "Kopi & Aksara — Identitas Kedai Kampus",
                    "date": "6 hari lalu",
                    "verified": True,
                    "likes": 45,
                    "caption": "Redesign kemasan cup, menu papan tulis, dan sistem tipografi hangat untuk kedai kopi independen dekat kampus.",
                    "media": {"kind": "photo", "url": "/static/media/visual-cover.svg", "label": "Sistem Identitas & Palet"},
                    "files": [
                        {"id": "f_kopi_pdf", "name": "brand-guideline-kopi-aksara.pdf", "ext": "PDF", "size": "3.1 MB"},
                        {"id": "f_kopi_zip", "name": "aset-vektor-kemasan.zip", "ext": "ZIP", "size": "5.4 MB"},
                    ],
                },
                {
                    "id": "it_vis_2",
                    "title": "Poster Pameran Tugas Akhir DKV",
                    "date": "3 minggu lalu",
                    "verified": True,
                    "likes": 37,
                    "caption": "Eksplorasi grid Swiss modern dipadukan warna aksen kontras tinggi untuk publikasi cetak dan Instagram Stories.",
                    "media": {"kind": "photo", "url": "/static/media/visual-cover.svg", "label": "Poster & Adaptasi Media Sosial"},
                    "files": [
                        {"id": "f_dkv_pdf", "name": "poster-pameran-dkv-print.pdf", "ext": "PDF", "size": "2.8 MB"},
                    ],
                },
                {
                    "id": "it_vis_3",
                    "title": "Set Ikon Outline Minimalis 24px",
                    "date": "1 bulan lalu",
                    "verified": True,
                    "likes": 31,
                    "caption": "40 ikon SVG ringan dengan ketebalan stroke 1.8px khusus untuk dashboard mahasiswa.",
                    "media": {"kind": "photo", "url": "/static/media/tokens-preview.svg", "label": "Lembar Pratinjau 40 Ikon SVG"},
                    "files": [
                        {"id": "f_ico_zip", "name": "outline-icons-24px.zip", "ext": "ZIP", "size": "480 KB"},
                    ],
                },
            ],
        },
        {
            "id": "sc_run",
            "title": "Catatan Lari 10K",
            "category": "Life & Fitness",
            "size": "1x1",
            "cover": "/static/media/run-cover.svg",
            "accent_note": "2 karya",
            "items": [
                {
                    "id": "it_run_1",
                    "title": "Sunday Loop 10K Sub-53 PB",
                    "date": "3 hari lalu",
                    "verified": True,
                    "likes": 73,
                    "caption": "Rekor pribadi baru rute Dago – Cihampelas pagi hari dengan pace rata-rata 5:13/km setelah latihan interval 6 minggu.",
                    "media": {"kind": "photo", "url": "/static/media/run-cover.svg", "label": "Rute & Split Pace 10K"},
                    "files": [
                        {"id": "f_run_pdf", "name": "ringkasan-latihan-6-minggu.pdf", "ext": "PDF", "size": "640 KB"},
                    ],
                },
                {
                    "id": "it_run_2",
                    "title": "Rencana Latihan 5K ke 10K Pemula",
                    "date": "2 minggu lalu",
                    "verified": True,
                    "likes": 56,
                    "caption": "Template jadwal lari santai 3x seminggu yang aman buat mahasiswa sibuk tugas kuliah.",
                    "media": {"kind": "photo", "url": "/static/media/run-cover.svg", "label": "Jadwal Lari Mingguan"},
                    "files": [
                        {"id": "f_run_zip", "name": "template-jadwal-lari-10k.zip", "ext": "ZIP", "size": "320 KB"},
                    ],
                },
            ],
        },
    ]

    certificates = [
        {"id": "cert_1", "title": "Google UX Design Professional Certificate", "issuer": "Coursera & Google", "date": "Okt 2026", "credential_id": "GUX-88412-ID", "verified": True},
        {"id": "cert_2", "title": "Finalis GEMASTIK Divisi Desain Pengalaman Pengguna", "issuer": "Kemendikbudristek", "date": "Sep 2026", "credential_id": "GEM-UX-2026-19", "verified": True},
        {"id": "cert_3", "title": "Figma Design Systems & Tokens Intensive", "issuer": "Design Buddies Indonesia", "date": "Agu 2026", "credential_id": "DBI-DS-402", "verified": True},
        {"id": "cert_4", "title": "Dasar Visualisasi Data & SQL Praktis", "issuer": "Dicoding Indonesia", "date": "Jul 2026", "credential_id": "DCD-SQL-7731", "verified": True},
        {"id": "cert_5", "title": "Product Discovery & User Interview Workshop", "issuer": "Skilvul Kampus", "date": "Mei 2026", "credential_id": "SKV-PD-118", "verified": True},
        {"id": "cert_6", "title": "Accessibility First Web & Mobile Interfaces", "issuer": "IDF Indonesia", "date": "Apr 2026", "credential_id": "IDF-A11Y-905", "verified": True},
        {"id": "cert_7", "title": "Juara 2 UI/UX Hackathon Kampus Merdeka", "issuer": "ITB Career Center", "date": "Feb 2026", "credential_id": "KM-HACK-02", "verified": True},
        {"id": "cert_8", "title": "Finisher Bandung 10K Heritage Run", "issuer": "Bandung Runners", "date": "Jan 2026", "credential_id": "BHR-10K-3319", "verified": True},
    ]

    daily_pills = [
        {"id": "pill_learn", "label": "Belajar hal baru", "xp": 20, "icon": "book"},
        {"id": "pill_ship", "label": "Bereskan projek", "xp": 40, "icon": "check"},
        {"id": "pill_notes", "label": "Rapikan catatan", "xp": 25, "icon": "edit"},
        {"id": "pill_move", "label": "Lari / Olahraga", "xp": 30, "icon": "zap"},
        {"id": "pill_help", "label": "Bantu teman", "xp": 35, "icon": "users"},
    ]

    daily_logs = [
        {"id": "log_1", "activity": "Bereskan studi kasus sela. bagian pencatatan cepat", "xp": 40, "time": "Hari ini · 09:15", "tag": "Projek"},
        {"id": "log_2", "activity": "Belajar auto-layout & variabel Figma terbaru", "xp": 20, "time": "Kemarin · 20:40", "tag": "Belajar"},
        {"id": "log_3", "activity": "Lari pagi 5K santai keliling Taman Sari", "xp": 30, "time": "2 hari lalu · 06:30", "tag": "Hobi"},
        {"id": "log_4", "activity": "Review prototipe teman di Guild Design Buddies", "xp": 35, "time": "3 hari lalu · 19:10", "tag": "Komunitas"},
    ]

    posts = [
        {
            "id": "post_1",
            "author": "Nadia Kusuma",
            "handle": "@nadiakusuma",
            "avatar": "NK",
            "streak": 14,
            "pro_title": {"name": "Product Designer", "rarity": "gold"},
            "life_title": {"name": "Weekend Runner", "rarity": "silver"},
            "time": "28m lalu",
            "filter_tags": ["semua"],
            "is_get_help": False,
            "is_similar": False,
            "content": "Akhirnya berani ngerapihin studi kasus sela. setelah 2 minggu ketahan rasa perfeksionis! Awalnya minder karena ngerasa belum sebagus portofolio senior, tapi ternyata nunjukin proses coretan wireframe sama temuan riset kecil jauh lebih jujur dan gampang dibaca.",
            "showcase_ref": {
                "showcase_id": "sc_sela",
                "item_id": "it_sela_1",
                "title": "sela. - Mindful money UI/UX Case Study",
                "subtitle": "Product Design · PDF, ZIP & Repo",
                "thumb": "/static/media/sela-cover.svg",
            },
            "likes": 42,
            "liked": False,
            "comments": [
                {"id": "cm_1", "author": "Sinta Bella", "handle": "@sinta_ux", "text": "Suka banget pendekatan 2 ketukan buat catat pengeluaran, gak bikin capek!", "time": "15m lalu"},
                {"id": "cm_2", "author": "Raka Pratama", "handle": "@rakapratama", "text": "Inspiratif Nad, langsung kelihatan alur berpikirnya.", "time": "9m lalu"},
            ],
        },
        {
            "id": "post_2",
            "author": "Dimas Wahyu",
            "handle": "@dimas_ml",
            "avatar": "DW",
            "streak": 38,
            "pro_title": {"name": "System Architect", "rarity": "epic"},
            "life_title": {"name": "Weekend Runner", "rarity": "silver"},
            "time": "1j lalu",
            "filter_tags": ["semua", "get_help", "teman_serupa"],
            "is_get_help": True,
            "is_similar": True,
            "content": "Lagi nyusun Dashboard kualitas udara buat tugas kolaborasi kampus. Backend SQL & notebook PM2.5-nya udah jalan, tapi tampilan grafiknya masih kaku banget di HP. Ada anak UI/UX atau frontend yang mau kolab bareng buat ngerapihin kartunya?",
            "showcase_ref": {
                "showcase_id": "sc_data",
                "item_id": "it_data_1",
                "title": "Dashboard kualitas udara Bandung",
                "subtitle": "Data & SQL · IPYNB, SQL & Repo",
                "thumb": "/static/media/data-cover.svg",
            },
            "likes": 29,
            "liked": False,
            "comments": [
                {"id": "cm_3", "author": "Nadia Kusuma", "handle": "@nadiakusuma", "text": "Aku bisa bantu di layout kartu mobile-nya Dim!", "time": "40m lalu"},
            ],
        },
        {
            "id": "post_3",
            "author": "Sinta Bella",
            "handle": "@sinta_ux",
            "avatar": "SB",
            "streak": 79,
            "pro_title": {"name": "Wireframe Crafter", "rarity": "silver"},
            "life_title": {"name": "Mindful Maker", "rarity": "epic"},
            "time": "3j lalu",
            "filter_tags": ["semua", "teman_serupa"],
            "is_get_help": False,
            "is_similar": True,
            "content": "Hari ini belajar cara bikin token warna yang tetep kebaca di Light Mode tanpa ngorbanin estetika. Ternyata badge Silver dan Gold kalau ditaruh di kartu putih butuh border dan teks yang kontrasnya pas biar gak pudar.",
            "showcase_ref": {
                "showcase_id": "sc_sela",
                "item_id": "it_sela_2",
                "title": "sela. Design System & Adaptive Tokens",
                "subtitle": "Design System · ZIP & PDF",
                "thumb": "/static/media/tokens-preview.svg",
            },
            "likes": 51,
            "liked": True,
            "comments": [],
        },
        {
            "id": "post_4",
            "author": "Raka Pratama",
            "handle": "@rakapratama",
            "avatar": "RP",
            "streak": 154,
            "pro_title": {"name": "Data Alchemist", "rarity": "legend"},
            "life_title": {"name": "Iron Lifter", "rarity": "gold"},
            "time": "5j lalu",
            "filter_tags": ["semua", "teman_serupa"],
            "is_get_help": False,
            "is_similar": True,
            "content": "Pagi tadi lari 10K di Dago sebelum kelas jam 9, terus lanjut ngulik klasterisasi data belajar mahasiswa. Buat yang baru mulai bangun portofolio: dokumentasikan aja eksperimen kecilmu, gak harus nunggu proyek skala raksasa!",
            "showcase_ref": {
                "showcase_id": "sc_run",
                "item_id": "it_run_1",
                "title": "Sunday Loop 10K Sub-53 PB",
                "subtitle": "Life & Fitness · PDF",
                "thumb": "/static/media/run-cover.svg",
            },
            "likes": 67,
            "liked": False,
            "comments": [],
        },
    ]

    competitions = [
        {
            "id": "comp_impact",
            "featured": True,
            "title": "Small Steps, Big Impact.",
            "organizer": "credo* × Kolektif Mahasiswa Nusantara",
            "countdown": "6 hari 14 jam lagi",
            "participants": 342,
            "reward_title": {"name": "Impact Maker", "rarity": "legend"},
            "xp_bonus": 150,
            "desc": "Dokumentasikan 1 proyek nyata atau eksperimen mini yang memecahkan masalah sehari-hari di kampus atau lingkunganmu. Sertakan proses, refleksi jujur, dan lampiran file pendukung.",
            "criteria": [
                "Minimal 1 karya baru di Showcase dengan deskripsi masalah & solusi.",
                "Lampirkan minimal 1 bukti teknis (.pdf, .ipynb, .sql, .zip, atau link repo).",
                "Berikan validasi positif atau masukan ke 2 karya peserta lain.",
            ],
            "joined": False,
        },
        {
            "id": "comp_a11y",
            "featured": False,
            "title": "Tantangan Desain Inklusif 7 Hari",
            "organizer": "Design Buddies Indonesia",
            "countdown": "11 hari lagi",
            "participants": 198,
            "reward_title": {"name": "UI Explorer", "rarity": "gold"},
            "xp_bonus": 100,
            "desc": "Ubah 1 tampilan aplikasi harian yang membingungkan menjadi lebih ramah dibaca untuk semua pengguna.",
            "criteria": ["Unggah sebelum & sesudah desain dalam format gambar atau PDF."],
            "joined": False,
        },
        {
            "id": "comp_sql",
            "featured": False,
            "title": "Sprint Analisis Data & SQL Terbuka",
            "organizer": "Data & AI Kampus ID",
            "countdown": "18 hari lagi",
            "participants": 154,
            "reward_title": {"name": "Data Alchemist", "rarity": "epic"},
            "xp_bonus": 120,
            "desc": "Olahan dataset publik Indonesia dengan query SQL yang rapi dan 3 temuan utama yang mudah dipahami.",
            "criteria": ["Sertakan file .sql atau .ipynb di Showcase."],
            "joined": False,
        },
    ]

    help_requests = [
        {
            "id": "hlp_air",
            "author": "Dimas Wahyu",
            "handle": "@dimas_ml",
            "avatar": "DW",
            "streak": 38,
            "guild": "Data & AI Kampus ID",
            "title": "Dashboard kualitas udara",
            "problem": "Data sensor PM2.5 Bandung sudah rapi di SQL & notebook, tapi butuh partner untuk bikin tampilan grafik yang nyaman di layar HP.",
            "need_role": "UI/UX & Frontend",
            "xp_reward": 40,
            "helpers_count": 4,
            "helped_by_me": False,
            "flags_count": 0,
            "verified_votes": 6,
        },
        {
            "id": "hlp_krl",
            "author": "Nadia Kusuma",
            "handle": "@nadiakusuma",
            "avatar": "NK",
            "streak": 14,
            "guild": "Design Buddies Indonesia",
            "title": "Uji Coba Alur Catat Cepat sela.",
            "problem": "Butuh 5 mahasiswa untuk nyobain prototipe 2 ketukan dan kasih tahu bagian mana yang masih bikin ragu.",
            "need_role": "UX Tester",
            "xp_reward": 30,
            "helpers_count": 3,
            "helped_by_me": False,
            "flags_count": 0,
            "verified_votes": 8,
        },
        {
            "id": "hlp_catatan",
            "author": "Bima Pratama",
            "handle": "@bima_notes",
            "avatar": "BP",
            "streak": 7,
            "guild": "Indie Builders ID",
            "title": "Template Ringkasan Kuliah Otomatis",
            "problem": "Lagi nyoba bikin parser Markdown ke PDF buat catatan kuliah. Butuh saran struktur folder dan SQL index sederhana.",
            "need_role": "Python / SQL",
            "xp_reward": 35,
            "helpers_count": 2,
            "helped_by_me": False,
            "flags_count": 0,
            "verified_votes": 4,
        },
    ]

    guilds = [
        {"id": "g_design", "name": "Design Buddies Indonesia", "category": "Product & Visual Design", "members": 640, "activity": "Bedah studi kasus portofolio tiap Kamis malam", "joined": True},
        {"id": "g_data", "name": "Data & AI Kampus ID", "category": "Data Science & SQL", "members": 485, "activity": "Klinik notebook .ipynb & proyek kualitas udara", "joined": False},
        {"id": "g_run", "name": "Weekend Runners Nusantara", "category": "Lari & Kesehatan", "members": 512, "activity": "Tantangan lari santai 5K/10K akhir pekan", "joined": True},
        {"id": "g_indie", "name": "Indie Builders ID", "category": "Web & Side Project", "members": 379, "activity": "Demo hari Minggu: pamer progres kecil tanpa gengsi", "joined": False},
    ]

    people = [
        {"id": "u_nadia", "name": "Nadia Kusuma", "handle": "@nadiakusuma", "city": "Bandung, Indonesia", "streak": 14, "pro_title": {"name": "Product Designer", "rarity": "gold"}, "life_title": {"name": "Weekend Runner", "rarity": "silver"}, "reason": "Profil kamu", "followed": False},
        {"id": "u_dimas", "name": "Dimas Wahyu", "handle": "@dimas_ml", "city": "Bandung, Indonesia", "streak": 38, "pro_title": {"name": "System Architect", "rarity": "epic"}, "life_title": {"name": "Weekend Runner", "rarity": "silver"}, "reason": "Sama-sama di Bandung & hobi lari", "followed": False},
        {"id": "u_sinta", "name": "Sinta Bella", "handle": "@sinta_ux", "city": "Jakarta, Indonesia", "streak": 79, "pro_title": {"name": "Wireframe Crafter", "rarity": "silver"}, "life_title": {"name": "Mindful Maker", "rarity": "epic"}, "reason": "1 Guild di Design Buddies Indonesia", "followed": True},
        {"id": "u_raka", "name": "Raka Pratama", "handle": "@rakapratama", "city": "Yogyakarta, Indonesia", "streak": 154, "pro_title": {"name": "Data Alchemist", "rarity": "legend"}, "life_title": {"name": "Iron Lifter", "rarity": "gold"}, "reason": "Aktif di tantangan Small Steps, Big Impact.", "followed": False},
    ]

    return {
        "auth": {
            "logged_in": True,
            "provider": "Google",
        },
        "user": {
            "name": "Nadia Kusuma",
            "handle": "@nadiakusuma",
            "city": "Bandung, Indonesia",
            "avatar": "NK",
            "bio": "Mahasiswa DKV & explorer UI/UX. Lagi bangun sela. sambil ngejar lari 10K tiap akhir pekan.",
            "email": "nadia@credo.id",
            "website": "nadiakusuma.design",
            "streak": 14,
            "level": 12,
            "xp": 640,
            "xp_next": 1000,
            "friends_count": 246,
            "pro_title_id": "tp_3",
            "life_title_id": "tl_2",
            "checked_in_today": False,
        },
        "titles": titles,
        "showcase": showcase,
        "certificates": certificates,
        "daily_pills": daily_pills,
        "daily_logs": daily_logs,
        "posts": posts,
        "competitions": competitions,
        "help_requests": help_requests,
        "guilds": guilds,
        "people": people,
        "diary": {
            "messages": [
                {
                    "id": "dm_1",
                    "sender": "ai",
                    "text": "Apa satu hal yang kamu pelajari hari ini, Nadia? Tulis aja seadanya seperti cerita ke teman—nanti aku bantu rangkum jadi draf portofolio.",
                    "time": "Baru saja",
                }
            ],
            "draft": None,
        },
        "validation_flags": [],
    }


def load_state() -> dict[str, Any]:
    if os.path.exists(STATE_FILE):
        try:
            with open(STATE_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
                if isinstance(data, dict) and "user" in data and "showcase" in data:
                    return data
        except Exception:
            pass
    state = build_default_state()
    save_state(state)
    return state


def save_state(state: dict[str, Any]) -> None:
    with open(STATE_FILE, "w", encoding="utf-8") as f:
        json.dump(state, f, ensure_ascii=False, indent=2)


def get_equipped_titles(state: dict[str, Any]) -> dict[str, Any]:
    titles = state["titles"]
    pro = next((t for t in titles if t["id"] == state["user"]["pro_title_id"]), titles[2])
    life = next((t for t in titles if t["id"] == state["user"]["life_title_id"]), titles[6])
    return {"pro": pro, "life": life}


def add_xp(state: dict[str, Any], amount: int, increment_streak: bool = False) -> None:
    u = state["user"]
    u["xp"] += amount
    while u["xp"] >= u["xp_next"]:
        u["xp"] -= u["xp_next"]
        u["level"] = min(100, u["level"] + 1)
    if increment_streak and not u.get("checked_in_today"):
        u["streak"] += 1
        u["checked_in_today"] = True


def count_total_works(state: dict[str, Any]) -> int:
    return sum(len(sc.get("items", [])) for sc in state.get("showcase", []))


def enrich_state(state: dict[str, Any]) -> dict[str, Any]:
    out = deepcopy(state)
    equipped = get_equipped_titles(out)
    out["user"]["pro_title"] = equipped["pro"]
    out["user"]["life_title"] = equipped["life"]
    out["user"]["works_count"] = count_total_works(out)
    out["user"]["certificates_count"] = len(out.get("certificates", []))
    out["streak_tiers"] = STREAK_TIERS
    return out


def generate_diary_reply(user_name: str, text: str, showcase: list[dict[str, Any]]) -> dict[str, Any]:
    """Generate a supportive Indonesian AI Diary reply and structured portfolio draft."""
    first_name = user_name.split()[0] if user_name.strip() else "Kamu"
    lower = text.lower()

    target_sc = showcase[0] if showcase else {"id": "sc_sela", "title": "sela. Product design"}
    draft_title = "Catatan Progres & Eksplorasi Harian"
    suggested_tags = ["Refleksi", "Proses Belajar"]
    reply = (
        f"Keren banget langkahmu hari ini, {first_name}! Progres kecil yang dicatat jujur seperti ini "
        "justru jadi fondasi portofolio yang paling kuat. Aku sudah ubah ceritamu jadi draf rapi di bawah:"
    )

    if any(k in lower for k in ["ui", "ux", "figma", "desain", "wireframe", "prototipe", "sela", "warna", "layout"]):
        target_sc = next((s for s in showcase if "design" in s["category"].lower() or "sela" in s["id"]), target_sc)
        draft_title = "Eksplorasi Alur & Komponen UI/UX"
        suggested_tags = ["UI/UX", "Iterasi Desain", "Figma"]
        reply = (
            f"Mantap, {first_name}! Mengulik detail antarmuka dan alasan di balik pilihan desainmu bikin karya terasa jauh lebih hidup. "
            "Aku buatkan draf studi kasus singkatnya biar langsung siap disimpan:"
        )
    elif any(k in lower for k in ["data", "sql", "python", "ipynb", "kualitas udara", "analisis", "ai", "model", "grafik"]):
        target_sc = next((s for s in showcase if "data" in s["category"].lower() or "data" in s["id"]), target_sc)
        draft_title = "Eksperimen Olah Data & Query Analisis"
        suggested_tags = ["Data", "SQL/Python", "Eksperimen"]
        reply = (
            f"Seru banget proses ngulik datanya, {first_name}! Temuan teknis dan cara kamu memecahkan kendalanya layak banget dipajang di Showcase. "
            "Ini draf portofolio yang sudah aku susunkan:"
        )
    elif any(k in lower for k in ["lari", "5k", "10k", "olahraga", "gym", "pace", "sehat", "kopi"]):
        target_sc = next((s for s in showcase if "life" in s["category"].lower() or "run" in s["id"]), target_sc)
        draft_title = "Catatan Konsistensi & Energi Akhir Pekan"
        suggested_tags = ["Konsistensi", "Life Balance", "Log Harian"]
        reply = (
            f"Bangga sama konsistensimu, {first_name}! Menjaga ritme di luar layar itu bagian penting dari perjalananmu. "
            "Aku rangkum catatan ini jadi entri Showcase yang kasual dan autentik:"
        )

    cleaned = text.strip()
    summary = cleaned if len(cleaned) <= 200 else cleaned[:197].rstrip() + "..."

    return {
        "reply": reply,
        "draft": {
            "id": f"draft_{int(time.time() * 1000)}",
            "showcase_id": target_sc["id"],
            "showcase_title": target_sc["title"],
            "title": draft_title,
            "caption": summary,
            "tags": suggested_tags,
            "xp_reward": 40,
        },
    }


def make_minimal_pdf(title: str, body: str) -> bytes:
    """Create a valid minimal single-page PDF document in pure Python."""
    safe_title = title.encode("latin-1", "replace").decode("latin-1").replace("(", "\\(").replace(")", "\\)")
    safe_body = body[:180].encode("latin-1", "replace").decode("latin-1").replace("(", "\\(").replace(")", "\\)")
    stream = (
        f"BT /F1 18 Tf 54 740 Td ({safe_title}) Tj "
        f"/F1 11 Tf 0 -32 Td ({safe_body}) Tj "
        f"0 -24 Td (Dokumen portofolio dari credo* - Progres kecil, cerita besar.) Tj ET"
    )
    objs = [
        "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n",
        "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n",
        "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n",
        f"4 0 obj << /Length {len(stream)} >> stream\n{stream}\nendstream endobj\n",
        "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n",
    ]
    buf = io.BytesIO()
    buf.write(b"%PDF-1.4\n")
    offsets = []
    for obj in objs:
        offsets.append(buf.tell())
        buf.write(obj.encode("latin-1"))
    xref_pos = buf.tell()
    buf.write(f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n".encode("latin-1"))
    for off in offsets:
        buf.write(f"{off:010d} 00000 n \n".encode("latin-1"))
    buf.write(f"trailer << /Size {len(objs) + 1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF".encode("latin-1"))
    return buf.getvalue()


def _get_public_supabase_config() -> dict[str, str]:
    return {
        "supabaseUrl": os.environ.get("SUPABASE_URL", ""),
        "supabasePublishableKey": os.environ.get("SUPABASE_PUBLISHABLE_KEY", ""),
        "gaMeasurementId": os.environ.get("GA_MEASUREMENT_ID", ""),
    }


@app.route("/")
def index():
    return render_template("index.html", supabase_config=_get_public_supabase_config())


@app.route("/privacy.html")
def privacy_page():
    return render_template("privacy.html")


@app.route("/terms.html")
def terms_page():
    return render_template("terms.html")


@app.route("/robots.txt")
def robots_txt():
    return send_from_directory(os.path.join(BASE_DIR, "hostinger-public-html"), "robots.txt", mimetype="text/plain")


@app.route("/sitemap.xml")
def sitemap_xml():
    return send_from_directory(os.path.join(BASE_DIR, "hostinger-public-html"), "sitemap.xml", mimetype="application/xml")


@app.errorhandler(404)
def page_not_found(_err):
    return render_template("404.html"), 404


@app.route("/api/config", methods=["GET"])
def api_config():
    return jsonify(_get_public_supabase_config())


@app.route("/uploads/<path:filename>")
def serve_upload(filename: str):
    return send_from_directory(UPLOAD_FOLDER, filename)


@app.route("/api/upload", methods=["POST"])
def api_upload_media():
    """Local mirror of Hostinger api/upload.php returning site-relative /uploads/... paths."""
    f = request.files.get("file")
    if not f or not f.filename:
        return jsonify({"ok": False, "error": "File tidak ditemukan."}), 400
    folder = re.sub(r"[^a-z]", "", (request.form.get("folder") or "covers").lower())
    if folder not in {"avatars", "covers", "videos", "certificates", "files"}:
        folder = "covers"
    ext = (os.path.splitext(f.filename)[1].lstrip(".") or "").lower()
    if ext == "jpeg":
        ext = "jpg"
    allowed_exts = {
        "jpg", "png", "webp", "gif",
        "mp4", "webm", "mov",
        "pdf", "zip", "rar", "7z", "txt", "csv", "md",
        "doc", "docx", "ppt", "pptx", "xls", "xlsx", "fig", "sketch",
    }
    if ext not in allowed_exts:
        return jsonify({"ok": False, "error": "Format file tidak didukung."}), 400
    ym = datetime.now().strftime("%Y/%m")
    target_dir = os.path.join(UPLOAD_FOLDER, folder, *ym.split("/"))
    os.makedirs(target_dir, exist_ok=True)
    fname = f"local_{int(time.time())}_{uuid.uuid4().hex[:10]}.{ext}"
    dest = os.path.join(target_dir, fname)
    f.save(dest)
    size = os.path.getsize(dest)
    return jsonify({
        "ok": True,
        "url": f"/uploads/{folder}/{ym}/{fname}",
        "size": size,
        "mime": f.mimetype or "application/octet-stream",
    })


@app.route("/api/state", methods=["GET"])
def api_state():
    state = load_state()
    return jsonify(enrich_state(state))


@app.route("/api/reset", methods=["POST"])
def api_reset():
    state = build_default_state()
    save_state(state)
    return jsonify(enrich_state(state))


@app.route("/api/auth/login", methods=["POST"])
def api_login():
    data = request.get_json(silent=True) or {}
    state = load_state()
    provider = (data.get("provider") or "Email").strip()
    mode = data.get("mode") or "login"

    if mode == "signup":
        name = (data.get("name") or "").strip()[:40]
        handle = re.sub(r"[^a-z0-9._]", "", (data.get("handle") or "").lower().lstrip("@"))
        email = (data.get("email") or "").strip()
        if len(name) < 2:
            return jsonify({"error": "Nama minimal 2 karakter."}), 400
        if len(handle) < 3:
            return jsonify({"error": "Username minimal 3 karakter huruf/angka."}), 400
        state["user"]["name"] = name
        state["user"]["handle"] = f"@{handle}"
        state["user"]["avatar"] = "".join(part[0].upper() for part in name.split()[:2]) or "CK"
        if email:
            state["user"]["email"] = email
        state["diary"]["messages"] = [
            {
                "id": f"dm_{int(time.time() * 1000)}",
                "sender": "ai",
                "text": f"Apa satu hal yang kamu pelajari hari ini, {name.split()[0]}? Ceritain aja santai!",
                "time": "Baru saja",
            }
        ]
    elif provider == "Email":
        email = (data.get("email") or "").strip()
        password = data.get("password") or ""
        if "@" not in email or len(password) < 4:
            return jsonify({"error": "Masukkan email valid dan kata sandi minimal 4 karakter."}), 400
        state["user"]["email"] = email

    state["auth"] = {"logged_in": True, "provider": provider}
    save_state(state)
    return jsonify({"state": enrich_state(state), "message": f"Berhasil masuk dengan {provider}."})


@app.route("/api/auth/logout", methods=["POST"])
def api_logout():
    state = load_state()
    state["auth"] = {"logged_in": False, "provider": ""}
    save_state(state)
    return jsonify({"state": enrich_state(state)})


@app.route("/api/daily-log", methods=["POST"])
def api_daily_log():
    data = request.get_json(silent=True) or {}
    pill_id = data.get("pill_id")
    state = load_state()
    pill = next((p for p in state["daily_pills"] if p["id"] == pill_id), None)
    if not pill:
        return jsonify({"error": "Aktivitas tidak ditemukan."}), 404

    prev_streak = state["user"]["streak"]
    add_xp(state, int(pill["xp"]), increment_streak=True)
    streak_gained = state["user"]["streak"] > prev_streak
    new_log = {
        "id": f"log_{int(time.time() * 1000)}",
        "activity": pill["label"],
        "xp": pill["xp"],
        "time": "Baru saja · " + datetime.now().strftime("%H:%M"),
        "tag": "Daily Pill",
    }
    state["daily_logs"].insert(0, new_log)
    save_state(state)
    msg = f"+{pill['xp']} XP dicatat!" + (" Streak naik!" if streak_gained else "")
    return jsonify({"state": enrich_state(state), "message": msg})


@app.route("/api/posts", methods=["POST"])
def api_create_post():
    data = request.get_json(silent=True) or {}
    content = (data.get("content") or "").strip()
    if len(content) < 4:
        return jsonify({"error": "Cerita minimal 4 karakter ya."}), 400

    state = load_state()
    equipped = get_equipped_titles(state)
    is_help = bool(data.get("is_get_help"))
    sc_id = data.get("showcase_id")
    showcase_ref = None
    if sc_id:
        sc = next((s for s in state["showcase"] if s["id"] == sc_id), None)
        if sc and sc["items"]:
            it = sc["items"][0]
            showcase_ref = {
                "showcase_id": sc["id"],
                "item_id": it["id"],
                "title": it["title"],
                "subtitle": f"{sc['category']} · Karya Showcase",
                "thumb": it["media"]["url"] if it.get("media") else sc["cover"],
            }

    post = {
        "id": f"post_{int(time.time() * 1000)}",
        "author": state["user"]["name"],
        "handle": state["user"]["handle"],
        "avatar": state["user"]["avatar"],
        "streak": state["user"]["streak"],
        "pro_title": {"name": equipped["pro"]["name"], "rarity": equipped["pro"]["rarity"]},
        "life_title": {"name": equipped["life"]["name"], "rarity": equipped["life"]["rarity"]},
        "time": "Baru saja",
        "filter_tags": ["semua", "get_help"] if is_help else ["semua"],
        "is_get_help": is_help,
        "is_similar": False,
        "content": content,
        "showcase_ref": showcase_ref,
        "likes": 0,
        "liked": False,
        "comments": [],
    }
    state["posts"].insert(0, post)
    add_xp(state, 20, increment_streak=True)
    save_state(state)
    return jsonify({"state": enrich_state(state), "message": "Cerita terbit! +20 XP"})


@app.route("/api/posts/<post_id>/like", methods=["POST"])
def api_like_post(post_id: str):
    state = load_state()
    post = next((p for p in state["posts"] if p["id"] == post_id), None)
    if not post:
        return jsonify({"error": "Cerita tidak ditemukan."}), 404
    post["liked"] = not post.get("liked", False)
    post["likes"] = max(0, post["likes"] + (1 if post["liked"] else -1))
    save_state(state)
    return jsonify({"state": enrich_state(state)})


@app.route("/api/posts/<post_id>/comment", methods=["POST"])
def api_comment_post(post_id: str):
    data = request.get_json(silent=True) or {}
    text = (data.get("text") or "").strip()
    if not text:
        return jsonify({"error": "Komentar tidak boleh kosong."}), 400
    state = load_state()
    post = next((p for p in state["posts"] if p["id"] == post_id), None)
    if not post:
        return jsonify({"error": "Cerita tidak ditemukan."}), 404
    post["comments"].append({
        "id": f"cm_{int(time.time() * 1000)}",
        "author": state["user"]["name"],
        "handle": state["user"]["handle"],
        "text": text,
        "time": "Baru saja",
    })
    add_xp(state, 5)
    save_state(state)
    return jsonify({"state": enrich_state(state), "message": "Komentar terkirim (+5 XP)"})


@app.route("/api/profile", methods=["POST"])
def api_update_profile():
    data = request.get_json(silent=True) or {}
    state = load_state()
    u = state["user"]

    name = (data.get("name") or u["name"]).strip()[:40]
    handle_raw = (data.get("handle") or u["handle"]).strip().lower().lstrip("@")
    handle_clean = re.sub(r"[^a-z0-9._]", "", handle_raw) or "nadiakusuma"
    city = (data.get("city") or u["city"]).strip()[:45]
    bio = (data.get("bio") or "").strip()[:120]
    email = (data.get("email") or u["email"]).strip()[:80]
    website = (data.get("website") or u["website"]).strip()[:80]
    pro_id = data.get("pro_title_id") or u["pro_title_id"]
    life_id = data.get("life_title_id") or u["life_title_id"]

    if len(name) < 2:
        return jsonify({"error": "Nama minimal 2 karakter."}), 400

    u["name"] = name
    u["handle"] = f"@{handle_clean}"
    u["avatar"] = "".join(part[0].upper() for part in name.split()[:2]) or u["avatar"]
    u["city"] = city
    u["bio"] = bio
    u["email"] = email
    u["website"] = website
    if any(t["id"] == pro_id for t in state["titles"]):
        u["pro_title_id"] = pro_id
    if any(t["id"] == life_id for t in state["titles"]):
        u["life_title_id"] = life_id

    # Keep Nadia's card in people & posts synced
    equipped = get_equipped_titles(state)
    for person in state["people"]:
        if person["id"] == "u_nadia":
            person["name"] = u["name"]
            person["handle"] = u["handle"]
            person["city"] = u["city"]
            person["pro_title"] = {"name": equipped["pro"]["name"], "rarity": equipped["pro"]["rarity"]}
            person["life_title"] = {"name": equipped["life"]["name"], "rarity": equipped["life"]["rarity"]}

    save_state(state)
    return jsonify({"state": enrich_state(state), "message": "Profil berhasil diperbarui!"})


@app.route("/api/upload", methods=["POST"])
def api_upload_file():
    if "file" not in request.files:
        return jsonify({"error": "Tidak ada file yang dipilih."}), 400
    file = request.files["file"]
    if not file.filename:
        return jsonify({"error": "Nama file kosong."}), 400

    safe_name = secure_filename(file.filename)
    ext = os.path.splitext(safe_name)[1].lower()
    if ext not in ALLOWED_MEDIA_EXTS and ext not in ALLOWED_TECH_EXTS:
        return jsonify({"error": f"Format {ext or 'file'} belum didukung."}), 400

    stored_name = f"{uuid.uuid4().hex[:8]}_{safe_name}"
    dest = os.path.join(UPLOAD_FOLDER, stored_name)
    file.save(dest)
    size_kb = max(1, os.path.getsize(dest) // 1024)
    size_label = f"{size_kb / 1024:.1f} MB" if size_kb >= 1024 else f"{size_kb} KB"
    kind = "video" if ext in {".mp4", ".webm"} else "photo" if ext in {".jpg", ".jpeg", ".png", ".svg"} else "file"

    return jsonify({
        "id": f"up_{uuid.uuid4().hex[:8]}",
        "name": safe_name,
        "stored_name": stored_name,
        "url": f"/uploads/{stored_name}",
        "ext": ext.lstrip(".").upper(),
        "kind": kind,
        "size": size_label,
    })


@app.route("/api/portfolio", methods=["POST"])
def api_add_portfolio():
    data = request.get_json(silent=True) or {}
    title = (data.get("title") or "").strip()
    caption = (data.get("caption") or "").strip()
    showcase_id = data.get("showcase_id")
    new_category_title = (data.get("new_category_title") or "").strip()
    media = data.get("media")
    files = data.get("files") or []
    repo_url = (data.get("repo_url") or "").strip()

    if len(title) < 3:
        return jsonify({"error": "Judul karya minimal 3 karakter."}), 400

    state = load_state()
    if showcase_id == "__new__" and new_category_title:
        target_sc = {
            "id": f"sc_{int(time.time() * 1000)}",
            "title": new_category_title,
            "category": data.get("new_category_tag") or "Karya Baru",
            "size": "1x1",
            "cover": (media or {}).get("url") or "/static/media/tokens-preview.svg",
            "accent_note": "1 karya",
            "items": [],
        }
        state["showcase"].append(target_sc)
    else:
        target_sc = next((s for s in state["showcase"] if s["id"] == showcase_id), state["showcase"][0])

    tech_files = []
    for f in files:
        tech_files.append({
            "id": f.get("id") or f"tf_{uuid.uuid4().hex[:6]}",
            "name": f.get("name", "lampiran.zip"),
            "ext": f.get("ext", "ZIP"),
            "size": f.get("size", "120 KB"),
            "url": f.get("url"),
        })
    if repo_url:
        tech_files.append({
            "id": f"repo_{uuid.uuid4().hex[:6]}",
            "name": repo_url.replace("https://", "").replace("http://", ""),
            "ext": "REPO",
            "size": "Repo Link",
            "url": repo_url if repo_url.startswith("http") else f"https://{repo_url}",
        })

    new_item = {
        "id": f"it_{int(time.time() * 1000)}",
        "title": title,
        "date": "Baru saja",
        "verified": True,
        "likes": 1,
        "caption": caption or "Dokumentasi karya terbaru yang diunggah langsung ke Showcase credo*.",
        "media": media or {"kind": "photo", "url": target_sc["cover"], "label": title},
        "files": tech_files,
    }
    target_sc["items"].insert(0, new_item)
    target_sc["accent_note"] = f"{len(target_sc['items'])} karya"

    if data.get("share_to_feed"):
        equipped = get_equipped_titles(state)
        state["posts"].insert(0, {
            "id": f"post_{int(time.time() * 1000)}",
            "author": state["user"]["name"],
            "handle": state["user"]["handle"],
            "avatar": state["user"]["avatar"],
            "streak": state["user"]["streak"],
            "pro_title": {"name": equipped["pro"]["name"], "rarity": equipped["pro"]["rarity"]},
            "life_title": {"name": equipped["life"]["name"], "rarity": equipped["life"]["rarity"]},
            "time": "Baru saja",
            "filter_tags": ["semua"],
            "is_get_help": False,
            "is_similar": False,
            "content": f"Baru aja unggah karya baru '{title}' ke {target_sc['title']}! {caption}",
            "showcase_ref": {
                "showcase_id": target_sc["id"],
                "item_id": new_item["id"],
                "title": new_item["title"],
                "subtitle": f"{target_sc['category']} · Baru diunggah",
                "thumb": new_item["media"]["url"],
            },
            "likes": 1,
            "liked": True,
            "comments": [],
        })

    add_xp(state, 50, increment_streak=True)
    state["daily_logs"].insert(0, {
        "id": f"log_{int(time.time() * 1000)}",
        "activity": f"Unggah karya '{title}'",
        "xp": 50,
        "time": "Baru saja · " + datetime.now().strftime("%H:%M"),
        "tag": "Showcase",
    })
    save_state(state)
    return jsonify({
        "state": enrich_state(state),
        "showcase_id": target_sc["id"],
        "item_id": new_item["id"],
        "message": "Karya tersimpan di Showcase! +50 XP",
    })


@app.route("/api/download/<file_id>", methods=["GET"])
def api_download_file(file_id: str):
    state = load_state()
    found_item = None
    found_file = None
    for sc in state["showcase"]:
        for it in sc["items"]:
            for f in it.get("files", []):
                if f["id"] == file_id:
                    found_item = it
                    found_file = f
                    break

    if not found_file:
        return jsonify({"error": "File tidak ditemukan."}), 404

    url = found_file.get("url")
    if url and url.startswith("/uploads/"):
        fname = url.split("/uploads/", 1)[1]
        return send_from_directory(UPLOAD_FOLDER, fname, as_attachment=True, download_name=found_file["name"])

    ext = found_file.get("ext", "TXT").upper()
    name = found_file["name"]
    title = found_item["title"] if found_item else "Karya credo*"
    desc = found_item["caption"] if found_item else ""

    if ext == "IPYNB":
        nb = {
            "cells": [
                {"cell_type": "markdown", "metadata": {}, "source": [f"# {title}\n", "\n", f"{desc}\n"]},
                {"cell_type": "code", "execution_count": 1, "metadata": {}, "outputs": [], "source": ["import pandas as pd\n", "print('Notebook portofolio credo* siap dijalankan!')\n"]},
            ],
            "metadata": {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"}},
            "nbformat": 4,
            "nbformat_minor": 5,
        }
        return send_file(io.BytesIO(json.dumps(nb, indent=2).encode("utf-8")), as_attachment=True, download_name=name, mimetype="application/json")

    if ext == "SQL":
        sql = f"-- {title}\n-- Diekspor dari credo*\n\nSELECT area, ROUND(AVG(pm25), 2) AS rata_pm25, COUNT(*) AS sampel\nFROM sensor_kualitas_udara\nGROUP BY area\nORDER BY rata_pm25 DESC;\n"
        return send_file(io.BytesIO(sql.encode("utf-8")), as_attachment=True, download_name=name, mimetype="text/sql")

    if ext == "PDF":
        pdf_bytes = make_minimal_pdf(title, desc)
        return send_file(io.BytesIO(pdf_bytes), as_attachment=True, download_name=name, mimetype="application/pdf")

    if ext == "ZIP":
        zbuf = io.BytesIO()
        with zipfile.ZipFile(zbuf, "w", zipfile.ZIP_DEFLATED) as zf:
            zf.writestr("README.md", f"# {title}\n\n{desc}\n\nDiarsipkan dari credo*.\n")
            zf.writestr("tokens.json", json.dumps({"accent": "#D4FF33", "carbon": "#101012", "chalk": "#F4F4F6"}, indent=2))
        zbuf.seek(0)
        return send_file(zbuf, as_attachment=True, download_name=name, mimetype="application/zip")

    return send_file(io.BytesIO(f"{title}\n\n{desc}\n".encode("utf-8")), as_attachment=True, download_name=name, mimetype="text/plain")


CREDO_TAXONOMY_LIST = (
    "DAFTAR KATEGORI & SUB-KATEGORI RESMI CREDO* (WAJIB pilih persis dari daftar ini):\n"
    "- Akademik & Riset: Karya Ilmiah, Riset Pengguna, Eksperimen Lab, Analisis Literatur, Presentasi & Seminar, Statistika\n"
    "- Bisnis & Startup: Business Plan, Pitch Deck, Riset Pasar, Strategi Marketing, Validasi Produk, Operasional & UMKM\n"
    "- Data & AI: SQL & Database, Machine Learning, Visualisasi Data, Prompt & AI App, Data Cleaning, Python Notebook\n"
    "- Keuangan & Produktivitas: Budgeting, Analisis Investasi, Sistem Notion, Manajemen Waktu, Audit Keuangan, Otomasi Kerja\n"
    "- Konten & Penulisan: Copywriting, Artikel & Esai, Script Video, UX Writing, Jurnalistik, Newsletter\n"
    "- Pemrograman & Web: Frontend Web, Backend & API, Mobile App, Fullstack Project, DevOps & Cloud, Game & Interaktif\n"
    "- Product Design (UI/UX): Wireframing, UI Visual Design, Design System, Prototyping, Usability Testing, Case Study\n"
    "- Visual & Branding: Logo & Identitas, Poster & Editorial, Ilustrasi Digital, 3D & Motion, Kemasan Produk, Social Media Kit\n"
    "- Cerita Harian: Catatan Kampus, Refleksi Malam, Momen Kecil, Curhat Progres, Pengalaman Baru, Cerita Akhir Pekan\n"
    "- Fotografi & Video: Street Photography, Portrait, Sinematografi, Vlog Harian, Color Grading, Dokumentasi Event\n"
    "- Hobi & Kreativitas: Sketsa & Gambar, Kerajinan DIY, Memasak & Kuliner, Membaca Buku, Gaming & Esports, Koleksi & Review\n"
    "- Kesehatan & Olahraga: Lari & Jogging, Gym & Calisthenics, Bersepeda, Renang & Kardio, Pola Tidur & Nutrisi, Olahraga Tim\n"
    "- Komunitas & Relawan: Kepanitiaan, Aksi Sosial, Mentoring, Diskusi Guild, Organisasi Kampus, Pengabdian Masyarakat\n"
    "- Musik & Seni: Instrumen & Cover, Produksi Musik, Vokal & Paduan Suara, Teater & Pertunjukan, Puisi & Sastra, Kurasi Playlist\n"
    "- Pengembangan Diri: Public Speaking, Belajar Bahasa, Habit Building, Manajemen Emosi, Membaca Non-Fiksi, Kepemimpinan\n"
    "- Refleksi & Ibadah: Tilawah & Kajian, Jurnal Syukur, Mindfulness, Konsistensi Ibadah, Berbagi Kebaikan, Evaluasi Diri"
)

ALLOWED_VISION_MIMES = {"image/jpeg", "image/png", "image/webp", "application/pdf"}
MAX_VISION_IMAGES = 3
MAX_VISION_B64_CHARS = 8_000_000


def _extract_inline_images(raw_images: Any) -> list[dict[str, str]]:
    """Sanitize up to 3 base64 images for Gemini Interactions API inline image parts."""
    if not isinstance(raw_images, list):
        return []
    parts: list[dict[str, str]] = []
    for item in raw_images[:MAX_VISION_IMAGES]:
        mime = "image/jpeg"
        b64 = ""
        if isinstance(item, str):
            raw_str = item.strip()
            if raw_str.startswith("data:") and ";base64," in raw_str:
                header, b64 = raw_str.split(";base64,", 1)
                mime = header[5:].strip().lower()
        elif isinstance(item, dict):
            raw_data = str(item.get("data") or "").strip()
            mime = str(item.get("mime_type") or "image/jpeg").strip().lower()
            if raw_data.startswith("data:") and ";base64," in raw_data:
                header, b64 = raw_data.split(";base64,", 1)
                mime = header[5:].strip().lower()
            else:
                b64 = raw_data
        if mime == "image/jpg":
            mime = "image/jpeg"
        b64 = re.sub(r"\s+", "", b64)
        if not b64 or len(b64) > MAX_VISION_B64_CHARS or mime not in ALLOWED_VISION_MIMES:
            continue
        part_type = "document" if mime == "application/pdf" else "image"
        parts.append({"type": part_type, "data": b64, "mime_type": mime})
    return parts


@app.route("/api/diary", methods=["POST"])
def api_diary_chat():
    data = request.get_json(silent=True) or {}
    mode = (data.get("mode") or "chat").strip()
    lang = "en" if str(data.get("lang") or "id").strip().lower() == "en" else "id"
    is_en = lang == "en"
    user_name = (data.get("user_name") or ("You" if is_en else "Kamu")).strip()
    prev_id = (data.get("previous_interaction_id") or "").strip()
    image_parts = _extract_inline_images(data.get("images"))

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    primary_model = os.environ.get("GEMINI_MODEL", "gemini-3.5-flash-lite").strip()
    vision_model = os.environ.get("GEMINI_VISION_MODEL", "gemini-3.8-flash").strip() or "gemini-3.8-flash"

    if not api_key or api_key.startswith("ISI_"):
        return jsonify({
            "error": "GEMINI_API_KEY belum diisi di file .env. Dapatkan API key dari Google AI Studio lalu tempel di .env."
        }), 503

    import requests

    first_name = user_name.split()[0] if user_name else "Kamu"
    store_interaction = True

    if mode == "weekly_recap":
        logs = data.get("logs") or []
        if not logs:
            return jsonify({"error": "No activities this week to summarize yet." if is_en else "Belum ada aktivitas minggu ini untuk dirangkum."}), 400
        lines = [f"{i+1}. {lg.get('title', 'Activity' if is_en else 'Aktivitas')}: {lg.get('summary', '')}" for i, lg in enumerate(logs[:25])]
        if is_en:
            prompt_input: Any = f"Here are {first_name}'s logged activities over the last 7 days:\n" + "\n".join(lines)
            system_instruction = (
                f"You are credo* AI, a warm, supportive mentor for young builders and creators. "
                f"Write a concise Weekly Recap strictly in natural English for {first_name} with headline, highlights (2-4 points), growth_insight, and next_week_nudge. Never use emojis or emoticons."
            )
        else:
            prompt_input = f"Berikut catatan aktivitas {first_name} selama 7 hari terakhir:\n" + "\n".join(lines)
            system_instruction = (
                f"Kamu adalah credo* AI, mentor santai dan suportif untuk fresh graduate, early-career, & talenta muda Indonesia (usia 21–27 tahun). "
                f"Buat Weekly Recap berbahasa Indonesia untuk {first_name} berisi headline, highlights (2-4 poin), growth_insight, dan next_week_nudge. Jangan pernah menggunakan emoji atau emotikon."
            )
        schema = {
            "type": "object",
            "properties": {
                "headline": {"type": "string"},
                "highlights": {"type": "array", "items": {"type": "string"}},
                "growth_insight": {"type": "string"},
                "next_week_nudge": {"type": "string"},
            },
            "required": ["headline", "highlights", "growth_insight", "next_week_nudge"],
        }
        prev_id = ""
        store_interaction = False
    elif mode == "analyze_showcase":
        if not image_parts:
            return jsonify({"error": "Upload at least 1 photo first so AI can analyze it." if is_en else "Unggah minimal 1 foto karya dulu agar AI bisa menganalisisnya."}), 400
        hint_title = (data.get("title_hint") or "").strip()[:100]
        hint_story = (data.get("story_hint") or "").strip()[:400]
        hint_parts = []
        if hint_title:
            hint_parts.append(("User draft title: " if is_en else "Judul sementara dari pengguna: ") + hint_title)
        if hint_story:
            hint_parts.append(("User draft notes: " if is_en else "Catatan sementara dari pengguna: ") + hint_story)
        if is_en:
            user_prompt = (
                f"Analyze {len(image_parts)} portfolio photo(s) from {first_name} to draft a credo* Showcase entry."
                + ("\n" + "\n".join(hint_parts) if hint_parts else "")
            )
            system_instruction = (
                f"You are credo* AI, a visual portfolio curator for young builders and creators. "
                f"Inspect {first_name}'s uploaded work image(s) carefully. "
                "Draft the Upload Work fields strictly in natural English, using first-person ('I') in story (2-4 sentences). Never use emojis or emoticons. "
                "Do not invent fake metrics. Choose difficulty from 'Easy', 'Normal', 'Hard', or 'Very Hard'. "
                "Keep category and sub_category mapped EXACTLY to one canonical key from the official list below:\n\n"
                + CREDO_TAXONOMY_LIST
            )
        else:
            user_prompt = (
                f"Analisis {len(image_parts)} foto karya milik {first_name} ini untuk dibuatkan draf Showcase portofolio credo*."
                + ("\n" + "\n".join(hint_parts) if hint_parts else "")
            )
            system_instruction = (
                f"Kamu adalah credo* AI, kurator portofolio visual untuk fresh graduate, early-career, & talenta muda Indonesia (usia 21–27 tahun). "
                f"Amati foto karya yang diunggah {first_name} secara teliti (misal layar UI/UX, kode, notebook data, poster/ilustrasi, dokumentasi olahraga, catatan riset, dll.). "
                "Buat draf pengisian form Upload Karya dalam bahasa Indonesia yang natural, spesifik sesuai isi gambar, dan menggunakan sudut pandang orang pertama ('aku') pada kolom story (2-4 kalimat: jelaskan apa yang dibuat, proses/fokus utamanya, dan hal yang dipelajari). "
                "Jangan mengarang metrik angka fiktif yang tidak ada di gambar. "
                "Pilih difficulty PALING WAJAR dari tepat 4 pilihan: 'Easy', 'Normal', 'Hard', atau 'Very Hard'. "
                "Isi visual_note dengan 1 kalimat singkat tentang hal utama yang terlihat di foto. Jangan pernah menggunakan emoji atau emotikon. "
                "WAJIB pilih category dan sub_category PERSIS dari daftar resmi berikut:\n\n"
                + CREDO_TAXONOMY_LIST
            )
        prompt_input = [{"type": "text", "text": user_prompt}, *image_parts]
        schema = {
            "type": "object",
            "properties": {
                "title": {"type": "string"},
                "category": {"type": "string"},
                "sub_category": {"type": "string"},
                "difficulty": {"type": "string", "enum": ["Easy", "Normal", "Hard", "Very Hard"]},
                "story": {"type": "string"},
                "visual_note": {"type": "string"},
            },
            "required": ["title", "category", "sub_category", "difficulty", "story", "visual_note"],
        }
        prev_id = ""
        store_interaction = False
    elif mode == "scan_certificate":
        if not image_parts:
            return jsonify({"error": "Please select a certificate image or PDF first." if is_en else "Pilih foto atau scan sertifikat dulu agar AI bisa membacanya."}), 400
        prompt_input = [
            {
                "type": "text",
                "text": "Extract the key details from this certificate image/PDF to fill the credo* Upload Certificate form."
                if is_en
                else "Ekstrak informasi utama dari foto/scan sertifikat ini untuk mengisi form Upload Sertifikat credo*.",
            },
            image_parts[0],
        ]
        if is_en:
            system_instruction = (
                "You are credo* AI, a certificate OCR & classification assistant. "
                "Read the certificate text accurately without fabricating details. "
                "Fill JSON: title, issuer, category & sub_category (EXACT canonical key from list below), issue_date (short English month & year e.g. 'Dec 2026', or ''), credential_id (or ''), and confidence_note (1 short English sentence).\n\n"
                + CREDO_TAXONOMY_LIST
            )
        else:
            system_instruction = (
                "Kamu adalah credo* AI, asisten pemindai sertifikat (OCR & klasifikasi) untuk fresh graduate, early-career, & talenta muda Indonesia. "
                "Baca teks pada gambar sertifikat secara akurat tanpa mengarang informasi yang tidak tertulis. "
                "Isi field JSON:\n"
                "- title: judul sertifikat, penghargaan, lomba, atau kursus (ringkas & jelas, tanpa nama penerima kecuali bagian dari gelar).\n"
                "- issuer: nama penyelenggara, institusi, atau platform penerbit.\n"
                "- category & sub_category: pilih PERSIS dari daftar resmi credo* yang paling sesuai bidang sertifikat.\n"
                "- issue_date: bulan singkat bahasa Indonesia & tahun seperti 'Des 2026' atau 'Okt 2025' (kosongkan '' jika tanggal tidak terlihat).\n"
                "- credential_id: nomor sertifikat / credential ID persis seperti tercetak (kosongkan '' jika tidak ada atau tidak terbaca).\n"
                "- confidence_note: 1 kalimat singkat bahasa Indonesia yang merangkum hasil baca atau memberi tahu jika ada bagian yang buram/terpotong.\n\n"
                + CREDO_TAXONOMY_LIST
            )
        schema = {
            "type": "object",
            "properties": {
                "title": {"type": "string"},
                "issuer": {"type": "string"},
                "category": {"type": "string"},
                "sub_category": {"type": "string"},
                "issue_date": {"type": "string"},
                "credential_id": {"type": "string"},
                "confidence_note": {"type": "string"},
            },
            "required": ["title", "issuer", "category", "sub_category", "issue_date", "credential_id", "confidence_note"],
        }
        prev_id = ""
        store_interaction = False
    elif mode == "scan_cv":
        if not image_parts:
            return jsonify({"error": "Please select a CV PDF or image file first." if is_en else "Pilih file CV (PDF atau gambar) dulu agar AI bisa memindainya."}), 400
        prompt_input = [
            {
                "type": "text",
                "text": (
                    "Extract work experiences, trainings/certifications, skills, and profile summary from this CV/resume document to import into credo* Showcase."
                    if is_en
                    else "Ekstrak seluruh pengalaman kerja, pelatihan/sertifikasi, keterampilan, dan ringkasan profil dari dokumen CV ini untuk diimpor ke Showcase credo*."
                ),
            },
            *image_parts,
        ]
        if is_en:
            system_instruction = (
                "You are credo* AI, a structured CV/resume parser for early-career professionals. "
                "Read every page of the uploaded CV accurately WITHOUT fabricating any role, company, date, or achievement not written in the document. Never use emojis or emoticons. "
                "Return JSON with full_name, summary, experiences (max 12 items with role, company, period, category, sub_category, highlights), certificates (max 10 items with title, issuer, issue_date, category, sub_category), skills (max 16), and note. "
                "Map category & sub_category EXACTLY to canonical keys from the official list below:\n\n"
                + CREDO_TAXONOMY_LIST
            )
        else:
            system_instruction = (
                "Kamu adalah credo* AI, pemindai CV/resume terstruktur untuk fresh graduate dan profesional early-career Indonesia. "
                "Baca setiap halaman CV yang diunggah secara teliti TANPA mengarang jabatan, perusahaan, tanggal, atau angka yang tidak tertulis di dokumen. Jangan pernah menggunakan emoji atau emotikon. "
                "Isi JSON: full_name, summary (1-3 kalimat), experiences (maks 12 item: role, company, period, category, sub_category, highlights 1-4 poin), certificates (maks 10 item: title, issuer, issue_date, category, sub_category), skills (maks 16), dan note. "
                "WAJIB pilih category & sub_category PERSIS dari daftar resmi credo* di bawah (prioritaskan kategori Profesional):\n\n"
                + CREDO_TAXONOMY_LIST
            )
        schema = {
            "type": "object",
            "properties": {
                "full_name": {"type": "string"},
                "summary": {"type": "string"},
                "experiences": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "role": {"type": "string"},
                            "company": {"type": "string"},
                            "period": {"type": "string"},
                            "category": {"type": "string"},
                            "sub_category": {"type": "string"},
                            "highlights": {"type": "array", "items": {"type": "string"}},
                        },
                        "required": ["role", "company", "period", "category", "sub_category", "highlights"],
                    },
                },
                "certificates": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "title": {"type": "string"},
                            "issuer": {"type": "string"},
                            "issue_date": {"type": "string"},
                            "category": {"type": "string"},
                            "sub_category": {"type": "string"},
                        },
                        "required": ["title", "issuer", "issue_date", "category", "sub_category"],
                    },
                },
                "skills": {"type": "array", "items": {"type": "string"}},
                "note": {"type": "string"},
            },
            "required": ["full_name", "summary", "experiences", "certificates", "skills", "note"],
        }
        prev_id = ""
        store_interaction = False
    elif mode == "polish_cv":
        raw_entries = data.get("entries") or []
        raw_summary = str(data.get("summary") or "").strip()[:1200]
        target_role = str(data.get("target_role") or "").strip()[:120]
        if not isinstance(raw_entries, list) or (not raw_entries and not raw_summary):
            return jsonify({"error": "Select at least one experience or write a summary to polish." if is_en else "Pilih minimal satu pengalaman atau isi ringkasan profil untuk dipoles AI."}), 400
        clean_entries = []
        for ent in raw_entries[:14]:
            if not isinstance(ent, dict):
                continue
            clean_entries.append({
                "id": str(ent.get("id") or "").strip()[:64],
                "title": str(ent.get("title") or "").strip()[:140],
                "period": str(ent.get("period") or "").strip()[:60],
                "category": str(ent.get("category") or "").strip()[:60],
                "story": str(ent.get("story") or "").strip()[:1200],
            })
        payload_text = json.dumps({"target_role": target_role, "summary": raw_summary, "entries": clean_entries}, ensure_ascii=False)
        if is_en:
            prompt_input = f"Polish this draft CV for {first_name} into crisp, ATS-friendly professional English:\n{payload_text}"
            system_instruction = (
                "You are credo* AI, an ATS-friendly executive resume editor. "
                "Rewrite the professional summary and each entry into crisp, action-verb-led CV prose in natural professional English. "
                "NEVER invent metrics, numbers, companies, or achievements not present in the original text. Keep each entry's exact 'id'. "
                "Turn casual text into 2-4 concise bullet strings per entry (without leading '-' or '*'). Never use emojis or emoticons."
            )
        else:
            prompt_input = f"Poles draf CV berikut milik {first_name} menjadi bahasa CV profesional ramah ATS dalam bahasa Indonesia:\n{payload_text}"
            system_instruction = (
                "Kamu adalah credo* AI, editor CV profesional ramah ATS untuk kandidat Indonesia. "
                "Tulis ulang ringkasan profil dan setiap pengalaman menjadi kalimat CV profesional dengan kata kerja aktif yang tajam dan rapi. "
                "JANGAN PERNAH mengarang angka, persentase, nominal, perusahaan, atau pencapaian yang tidak ada di teks asli. Pertahankan 'id' setiap entry persis sama. "
                "Ubah cerita santai menjadi 2-4 poin kontribusi ringkas per pengalaman (tanpa tanda '-' atau '*'). Jangan pernah menggunakan emoji atau emotikon."
            )
        schema = {
            "type": "object",
            "properties": {
                "summary": {"type": "string"},
                "entries": {
                    "type": "array",
                    "items": {
                        "type": "object",
                        "properties": {
                            "id": {"type": "string"},
                            "title": {"type": "string"},
                            "bullets": {"type": "array", "items": {"type": "string"}},
                        },
                        "required": ["id", "title", "bullets"],
                    },
                },
                "note": {"type": "string"},
            },
            "required": ["summary", "entries", "note"],
        }
        prev_id = ""
        store_interaction = False
    else:
        text = (data.get("text") or "").strip()
        if len(text) < 3 and not image_parts:
            return jsonify({"error": "Write a little more or attach a photo of your activity." if is_en else "Tulis ceritamu sedikit lebih panjang atau lampirkan foto kegiatanmu ya."}), 400
        if image_parts:
            user_text = (
                text
                if text
                else (
                    f"{first_name} attached {len(image_parts)} progress photo(s) today without extra text. Observe the photo(s) and summarize the activity."
                    if is_en
                    else f"{first_name} melampirkan {len(image_parts)} foto progres/kegiatan hari ini tanpa teks tambahan. Amati fotonya dan bantu rangkum kegiatannya."
                )
            )
            prompt_input = [{"type": "text", "text": user_text}, *image_parts]
        else:
            prompt_input = text

        if is_en:
            system_instruction = (
                f"You are credo* AI, a warm, casual, supportive daily reflection companion for fresh graduates, early-career professionals, and multi-skilled young builders. "
                f"The current user is {first_name}. "
                "CRITICAL LANGUAGE RULE: Always write 'reply', 'confirm_question', 'daily_log.title', 'daily_log.summary', and 'daily_log.tags' strictly in natural, friendly English! Never use emojis or emoticons in any field. "
                "CORE TASK: Distinguish real activity/progress from casual greetings or small talk. "
                "If casual chat only: set is_activity = false, confirm_question = '', daily_log = {title: '', summary: '', category: '', sub_category: '', tags: []}. Reply warmly in English and invite them to share what they worked on today. "
                "If real activity/progress: set is_activity = true, give a warm 2-3 sentence English reply, short English confirm_question, and fill daily_log (short English title, 1-2 sentence English summary, 2-3 English tags without #, and exact canonical category & sub_category from the official list below).\n\n"
                + CREDO_TAXONOMY_LIST
            )
        else:
            system_instruction = (
                f"Kamu adalah credo* AI, teman refleksi harian yang hangat, santai, suportif, dan anti-kaku untuk fresh graduate, early-career, & talenta muda Indonesia (usia 21–27 tahun). "
                f"Pengguna saat ini bernama {first_name}. Jangan pernah menggunakan emoji atau emotikon di balasan atau kolom mana pun. "
                "TUGAS PENTING — BEDAKAN KEGIATAN NYATA vs OBROLAN BIASA & TEBAK KATEGORI: "
                "1. Evaluasi apakah pesan (dan foto lampiran jika ada) benar-benar menceritakan atau memperlihatkan KEGIATAN, PROGRES, BELAJAR, PROYEK, OLAHRAGA, IBADAH, atau AKSI NYATA yang sudah/sedang dilakukan. "
                "   Jika ada foto lampiran, sebutkan detail spesifik yang kamu lihat dari foto tersebut di balasanmu agar terasa personal dan relevan! "
                "2. Jika pesan tanpa foto HANYA sapaan ('halo', 'pagi', 'tes', 'p'), basa-basi ('apa kabar', 'kamu siapa'), pertanyaan umum, candaan singkat, atau curhat tanpa kegiatan nyata: "
                "set is_activity = false, confirm_question = '', dan daily_log = {title: '', summary: '', category: '', sub_category: '', tags: []}. JANGAN mengarang aktivitas dan JANGAN menawarkan Daily Log/XP! Cukup balas ramah dan ajak bercerita tentang kegiatan hari ini. "
                "3. Jika pesan/foto BENAR-BENAR menceritakan atau menunjukkan kegiatan/progres nyata: set is_activity = true, beri balasan empatik 2-3 kalimat di reply, buat pertanyaan konfirmasi singkat di confirm_question seperti 'Mau tambahkan \"...\" ke Daily Logs (Kategori ...)?', dan isi daily_log (title singkat, summary 1-2 kalimat, category & sub_category PALING COCOK persis dari daftar resmi di bawah, serta 2-3 tag tanpa #). "
                "Ingat: Daily Log membantu menambah poin kategori pengguna! Jika kegiatannya berupa proyek/karya besar, ingatkan singkat untuk mengunggahnya juga lewat fitur Upload Karya.\n\n"
                + CREDO_TAXONOMY_LIST
            )
        schema = {
            "type": "object",
            "properties": {
                "reply": {"type": "string"},
                "is_activity": {"type": "boolean"},
                "confirm_question": {"type": "string"},
                "daily_log": {
                    "type": "object",
                    "properties": {
                        "title": {"type": "string"},
                        "summary": {"type": "string"},
                        "category": {"type": "string"},
                        "sub_category": {"type": "string"},
                        "tags": {"type": "array", "items": {"type": "string"}},
                    },
                    "required": ["title", "summary", "category", "sub_category", "tags"],
                },
            },
            "required": ["reply", "is_activity", "confirm_question", "daily_log"],
        }

    use_vision_queue = mode in ("analyze_showcase", "scan_certificate", "scan_cv") or bool(image_parts)
    if use_vision_queue:
        models = list(dict.fromkeys([vision_model, "gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"]))
    else:
        models = list(dict.fromkeys([primary_model, "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.8-flash"]))

    res_json = None
    used_model = models[0]
    last_err = "Gemini API sedang sibuk."
    req_timeout = 48 if mode == "scan_cv" else (38 if use_vision_queue else 28)

    for idx, model in enumerate(models):
        payload: dict[str, Any] = {
            "model": model,
            "system_instruction": system_instruction,
            "input": prompt_input,
            "response_format": {
                "type": "text",
                "mime_type": "application/json",
                "schema": schema,
            },
        }
        if not store_interaction:
            payload["store"] = False
        if idx == 0 and prev_id and store_interaction and not image_parts:
            payload["previous_interaction_id"] = prev_id

        try:
            resp = requests.post(
                "https://generativelanguage.googleapis.com/v1beta/interactions",
                headers={
                    "Content-Type": "application/json",
                    "x-goog-api-key": api_key,
                    "Api-Revision": "2026-05-20",
                },
                json=payload,
                timeout=req_timeout,
            )
            body_json = resp.json()
        except Exception as exc:
            last_err = f"Gagal menghubungi Gemini API: {exc}"
            continue

        # Retry once without previous_interaction_id if interaction expired or mismatched
        if not resp.ok and resp.status_code == 400 and "previous_interaction_id" in payload:
            payload.pop("previous_interaction_id", None)
            try:
                resp = requests.post(
                    "https://generativelanguage.googleapis.com/v1beta/interactions",
                    headers={
                        "Content-Type": "application/json",
                        "x-goog-api-key": api_key,
                        "Api-Revision": "2026-05-20",
                    },
                    json=payload,
                    timeout=req_timeout,
                )
                body_json = resp.json()
            except Exception as exc:
                last_err = f"Gagal menghubungi Gemini API: {exc}"
                continue

        if resp.ok:
            res_json = body_json
            used_model = model
            break
        last_err = (body_json.get("error") or {}).get("message") or f"Gemini API error (HTTP {resp.status_code})"
        if resp.status_code not in (429, 500, 502, 503, 504, 404):
            break

    if not res_json:
        return jsonify({"error": last_err}), 502

    output_text = ""
    for step in res_json.get("steps") or []:
        if step.get("type") == "model_output":
            for part in step.get("content") or []:
                if part.get("type") == "text" and part.get("text"):
                    output_text += part["text"]
    if not output_text and res_json.get("outputs"):
        output_text = (res_json["outputs"][-1] or {}).get("text") or ""

    try:
        parsed = json.loads(output_text.strip())
    except Exception:
        parsed = {}

    if mode == "weekly_recap":
        if not parsed.get("headline"):
            parsed = (
                {
                    "headline": f"Solid week, {first_name}!",
                    "highlights": ["You stayed consistent logging your daily progress this week."],
                    "growth_insight": "Small steps recorded consistently build lasting momentum.",
                    "next_week_nudge": "Pick one favorite project next week and share it to your Showcase!",
                }
                if is_en
                else {
                    "headline": f"Minggu yang solid, {first_name}!",
                    "highlights": ["Kamu konsisten mencatat progres harianmu minggu ini."],
                    "growth_insight": "Langkah kecil yang dicatat rutin membangun momentum besar.",
                    "next_week_nudge": "Pilih 1 proyek favoritmu minggu depan dan bagikan di Showcase!",
                }
            )
        return jsonify({"recap": parsed, "model": used_model})

    if mode == "analyze_showcase":
        if not isinstance(parsed, dict) or not str(parsed.get("title") or "").strip():
            return jsonify({"error": "AI belum bisa membaca detail foto ini. Coba gunakan foto yang lebih jelas ya."}), 502
        diff = str(parsed.get("difficulty") or "Normal").strip()
        if diff not in ("Easy", "Normal", "Hard", "Very Hard"):
            diff = "Normal"
        return jsonify({
            "showcase_draft": {
                "title": str(parsed.get("title") or "").strip()[:100],
                "category": str(parsed.get("category") or "Cerita Harian").strip(),
                "sub_category": str(parsed.get("sub_category") or "").strip(),
                "difficulty": diff,
                "story": str(parsed.get("story") or "").strip(),
                "visual_note": str(parsed.get("visual_note") or "").strip(),
            },
            "model": used_model,
        })

    if mode == "scan_certificate":
        if not isinstance(parsed, dict) or (not str(parsed.get("title") or "").strip() and not str(parsed.get("issuer") or "").strip()):
            return jsonify({"error": "Teks pada foto sertifikat belum terbaca jelas. Coba foto ulang dengan pencahayaan lebih terang ya."}), 502
        return jsonify({
            "certificate": {
                "title": str(parsed.get("title") or "").strip()[:120],
                "issuer": str(parsed.get("issuer") or "").strip()[:100],
                "category": str(parsed.get("category") or "Akademik & Riset").strip(),
                "sub_category": str(parsed.get("sub_category") or "").strip(),
                "issue_date": str(parsed.get("issue_date") or "").strip()[:30],
                "credential_id": str(parsed.get("credential_id") or "").strip()[:80],
                "confidence_note": str(parsed.get("confidence_note") or "").strip(),
            },
            "model": used_model,
        })

    if mode == "scan_cv":
        if not isinstance(parsed, dict):
            return jsonify({"error": "Dokumen CV belum terbaca jelas oleh AI."}), 502
        exps = []
        for ex in (parsed.get("experiences") or [])[:12]:
            if not isinstance(ex, dict):
                continue
            role = str(ex.get("role") or "").strip()[:120]
            comp = str(ex.get("company") or "").strip()[:100]
            if not role and not comp:
                continue
            hl = [str(h).strip() for h in (ex.get("highlights") or [])[:6] if str(h).strip()]
            exps.append({
                "role": role or comp,
                "company": comp,
                "period": str(ex.get("period") or "").strip()[:50],
                "category": str(ex.get("category") or "Bisnis & Startup").strip(),
                "sub_category": str(ex.get("sub_category") or "").strip(),
                "highlights": hl,
            })
        certs = []
        for ct in (parsed.get("certificates") or [])[:10]:
            if not isinstance(ct, dict):
                continue
            ct_t = str(ct.get("title") or "").strip()[:120]
            ct_i = str(ct.get("issuer") or "").strip()[:100]
            if not ct_t and not ct_i:
                continue
            certs.append({
                "title": ct_t or ct_i,
                "issuer": ct_i or "Institusi",
                "issue_date": str(ct.get("issue_date") or "").strip()[:30],
                "category": str(ct.get("category") or "Akademik & Riset").strip(),
                "sub_category": str(ct.get("sub_category") or "").strip(),
            })
        skills = [str(s).strip()[:60] for s in (parsed.get("skills") or [])[:16] if str(s).strip()]
        return jsonify({
            "cv_import": {
                "full_name": str(parsed.get("full_name") or "").strip()[:80],
                "summary": str(parsed.get("summary") or "").strip()[:600],
                "experiences": exps,
                "certificates": certs,
                "skills": skills,
                "note": str(parsed.get("note") or "").strip(),
            },
            "model": used_model,
        })

    if mode == "polish_cv":
        if not isinstance(parsed, dict):
            return jsonify({"error": "Gagal memoles teks CV. Coba lagi sebentar ya."}), 502
        out_entries = []
        for ent in (parsed.get("entries") or [])[:14]:
            if not isinstance(ent, dict):
                continue
            out_entries.append({
                "id": str(ent.get("id") or "").strip()[:64],
                "title": str(ent.get("title") or "").strip()[:140],
                "bullets": [str(b).strip() for b in (ent.get("bullets") or [])[:5] if str(b).strip()],
            })
        return jsonify({
            "cv_polished": {
                "summary": str(parsed.get("summary") or "").strip()[:800],
                "entries": out_entries,
                "note": str(parsed.get("note") or "").strip(),
            },
            "model": used_model,
        })

    if not parsed.get("reply"):
        parsed = {
            "reply": output_text or ("Hi! What progress or activity would you like to share today?" if is_en else "Halo! Ada kegiatan atau progres seru apa hari ini yang mau kamu ceritakan?"),
            "is_activity": False,
            "confirm_question": "",
            "daily_log": None,
        }

    dl = parsed.get("daily_log") if isinstance(parsed.get("daily_log"), dict) else None
    is_activity = bool(parsed.get("is_activity")) and bool(dl and str(dl.get("title") or "").strip())

    return jsonify({
        "reply": parsed.get("reply"),
        "is_activity": is_activity,
        "confirm_question": str(parsed.get("confirm_question") or "").strip() if is_activity else "",
        "daily_log": dl if is_activity else None,
        "interaction_id": res_json.get("id"),
        "model": used_model,
    })


@app.route("/api/diary/save-draft", methods=["POST"])
def api_save_diary_draft():
    data = request.get_json(silent=True) or {}
    state = load_state()
    draft = state["diary"].get("draft")
    if not draft:
        return jsonify({"error": "Belum ada draf yang siap disimpan."}), 400

    title = (data.get("title") or draft["title"]).strip()
    caption = (data.get("caption") or draft["caption"]).strip()
    sc_id = data.get("showcase_id") or draft["showcase_id"]
    target_sc = next((s for s in state["showcase"] if s["id"] == sc_id), state["showcase"][0])

    new_item = {
        "id": f"it_{int(time.time() * 1000)}",
        "title": title,
        "date": "Baru saja · via AI Diary",
        "verified": True,
        "likes": 1,
        "caption": caption,
        "media": {"kind": "photo", "url": target_sc["cover"], "label": f"Auto-Draft dari AI Diary · {target_sc['title']}"},
        "files": [
            {"id": f"f_diary_{int(time.time())}", "name": "ringkasan-ai-diary.pdf", "ext": "PDF", "size": "140 KB"},
        ],
    }
    target_sc["items"].insert(0, new_item)
    target_sc["accent_note"] = f"{len(target_sc['items'])} karya"
    state["diary"]["draft"] = None
    add_xp(state, 40, increment_streak=True)
    state["daily_logs"].insert(0, {
        "id": f"log_{int(time.time() * 1000)}",
        "activity": f"Simpan Auto-Draft AI Diary: {title}",
        "xp": 40,
        "time": "Baru saja · " + datetime.now().strftime("%H:%M"),
        "tag": "AI Diary",
    })
    save_state(state)
    return jsonify({"state": enrich_state(state), "showcase_id": target_sc["id"], "item_id": new_item["id"], "message": "Draf tersimpan ke Showcase! +40 XP"})


@app.route("/api/community/join-competition", methods=["POST"])
def api_join_competition():
    data = request.get_json(silent=True) or {}
    comp_id = data.get("comp_id")
    state = load_state()
    comp = next((c for c in state["competitions"] if c["id"] == comp_id), None)
    if not comp:
        return jsonify({"error": "Lomba tidak ditemukan."}), 404
    if not comp["joined"]:
        comp["joined"] = True
        comp["participants"] += 1
        add_xp(state, int(comp["xp_bonus"]), increment_streak=True)
        save_state(state)
        return jsonify({"state": enrich_state(state), "message": f"Berhasil daftar {comp['title']}! +{comp['xp_bonus']} XP"})
    return jsonify({"state": enrich_state(state), "message": "Kamu sudah terdaftar di tantangan ini."})


@app.route("/api/community/help", methods=["POST"])
def api_toggle_help():
    data = request.get_json(silent=True) or {}
    help_id = data.get("help_id")
    state = load_state()
    item = next((h for h in state["help_requests"] if h["id"] == help_id), None)
    if not item:
        return jsonify({"error": "Permintaan Get Help tidak ditemukan."}), 404
    item["helped_by_me"] = not item["helped_by_me"]
    item["helpers_count"] += 1 if item["helped_by_me"] else -1
    if item["helped_by_me"]:
        add_xp(state, int(item["xp_reward"]), increment_streak=True)
    save_state(state)
    msg = f"Kamu bergabung di misi '{item['title']}'! +{item['xp_reward']} XP" if item["helped_by_me"] else "Status bantuan dibatalkan."
    return jsonify({"state": enrich_state(state), "message": msg})


@app.route("/api/community/help-request", methods=["POST"])
def api_create_help_request():
    data = request.get_json(silent=True) or {}
    title = (data.get("title") or "").strip()
    problem = (data.get("problem") or "").strip()
    need_role = (data.get("need_role") or "Kolaborator").strip()
    if len(title) < 4 or len(problem) < 8:
        return jsonify({"error": "Isi judul misi dan penjelasan singkat kebutuhanmu."}), 400
    state = load_state()
    state["help_requests"].insert(0, {
        "id": f"hlp_{int(time.time() * 1000)}",
        "author": state["user"]["name"],
        "handle": state["user"]["handle"],
        "avatar": state["user"]["avatar"],
        "streak": state["user"]["streak"],
        "guild": "Komunitas Umum",
        "title": title,
        "problem": problem,
        "need_role": need_role,
        "xp_reward": 35,
        "helpers_count": 0,
        "helped_by_me": False,
        "flags_count": 0,
        "verified_votes": 1,
    })
    add_xp(state, 15)
    save_state(state)
    return jsonify({"state": enrich_state(state), "message": "Misi Get Help dipublikasikan! +15 XP"})


@app.route("/api/community/guild", methods=["POST"])
def api_toggle_guild():
    data = request.get_json(silent=True) or {}
    guild_id = data.get("guild_id")
    state = load_state()
    guild = next((g for g in state["guilds"] if g["id"] == guild_id), None)
    if not guild:
        return jsonify({"error": "Guild tidak ditemukan."}), 404
    guild["joined"] = not guild["joined"]
    guild["members"] += 1 if guild["joined"] else -1
    if guild["joined"]:
        add_xp(state, 15)
    save_state(state)
    msg = f"Bergabung ke {guild['name']}! +15 XP" if guild["joined"] else f"Keluar dari {guild['name']}."
    return jsonify({"state": enrich_state(state), "message": msg})


@app.route("/api/community/flag", methods=["POST"])
def api_anonymous_flag():
    data = request.get_json(silent=True) or {}
    target_type = data.get("target_type") or "item"
    target_id = data.get("target_id") or ""
    action = data.get("action") or "flag"
    reason = (data.get("reason") or "Perlu verifikasi sumber").strip()

    state = load_state()
    if target_type == "help":
        h = next((x for x in state["help_requests"] if x["id"] == target_id), None)
        if h:
            if action == "verify":
                h["verified_votes"] = h.get("verified_votes", 0) + 1
            else:
                h["flags_count"] = h.get("flags_count", 0) + 1

    state["validation_flags"].append({
        "id": f"flg_{int(time.time() * 1000)}",
        "target_type": target_type,
        "target_id": target_id,
        "action": action,
        "reason": reason,
        "time": datetime.now().strftime("%H:%M"),
    })
    add_xp(state, 5)
    save_state(state)
    msg = (
        "Validasi positif anonim tercatat! +5 XP"
        if action == "verify"
        else "Flag validasi anonim terkirim ke kurator komunitas. +5 XP"
    )
    return jsonify({"state": enrich_state(state), "message": msg})


@app.route("/api/friends/toggle", methods=["POST"])
def api_toggle_friend():
    data = request.get_json(silent=True) or {}
    person_id = data.get("person_id")
    state = load_state()
    person = next((p for p in state["people"] if p["id"] == person_id), None)
    if not person:
        return jsonify({"error": "Pengguna tidak ditemukan."}), 404
    person["followed"] = not person.get("followed", False)
    state["user"]["friends_count"] += 1 if person["followed"] else -1
    save_state(state)
    msg = f"Sekarang berteman dengan {person['name']}!" if person["followed"] else f"Berhenti mengikuti {person['name']}."
    return jsonify({"state": enrich_state(state), "message": msg})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5050"))
    app.run(host="127.0.0.1", port=port, debug=False)

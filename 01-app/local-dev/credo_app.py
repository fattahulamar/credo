"""
CREDO (credo*) — Platform Sosial Portofolio Visual & Pencapaian Hidup
=====================================================================
Fitur Utama:
1. Dual-Engine: Streamlit (Auto-reload / Live Preview) & Standalone Python HTTP Server.
2. Dark / Light Mode adaptif dengan identitas visual Carbon (#101012), Chalk (#F4F4F6), Acid Lime (#D4FF33).
3. Streak Check-in (3, 7, 14, 30, 75, 100, 150+ hari) dengan gradasi merah -> ungu & border ring foto profil.
4. Edit Profile terpadu: Foto profil, Nama, Username, Bio (max 120 kar), Email, Link Website, dan Gelar.
5. Search Bar Global (Pengguna, Lomba, Guild, Project).
6. Fitur Get Help, Teman Serupa (Similar People), List Sertifikat, dan Lomba Berhadiah Gelar Spesial.
7. Alur Showcase 3 Tahap:
   - Tahap 1: Klik Cover Showcase
   - Tahap 2: Klik Judul Portofolio
   - Tahap 3: Visual Foto/Video & Unduh File (.ipynb, .zip, repo, .sql, .pdf)
"""

import base64
import json
import os
import sys
import time
import webbrowser
from dataclasses import dataclass, field, asdict
from http.server import HTTPServer, BaseHTTPRequestHandler
from typing import List, Dict, Optional, Any
from urllib.parse import urlparse


# =====================================================================
# 1. KONFIGURASI BRAND IDENTITY, STREAK & RARITY BADGES
# =====================================================================

BRAND_IDENTITY = {
    "wordmark": "credo*",
    "colors": {
        "carbon": "#101012",
        "chalk": "#F4F4F6",
        "acid_lime": "#D4FF33",
    },
    "fonts": {
        "heading": "Bricolage Grotesque",
        "body": "DM Sans",
    },
}

RARITY_STYLES: Dict[str, Dict[str, Dict[str, str]]] = {
    "dark": {
        "bronze": {"label": "Bronze", "bg": "rgba(205, 127, 50, 0.22)", "border": "#CD7F32", "text": "#F2A65A", "dot": "#CD7F32"},
        "silver": {"label": "Silver", "bg": "rgba(192, 192, 192, 0.18)", "border": "#C0C0C0", "text": "#E2E8F0", "dot": "#CBD5E1"},
        "gold":   {"label": "Gold",   "bg": "rgba(255, 215, 0, 0.18)",  "border": "#EAB308", "text": "#FDE047", "dot": "#FACC15"},
        "epic":   {"label": "Epic",   "bg": "rgba(168, 85, 247, 0.22)", "border": "#A855F7", "text": "#E9D5FF", "dot": "#C084FC"},
        "legend": {"label": "Legend", "bg": "#FFFFFF", "border": "#FFFFFF", "text": "#09090B", "dot": "#09090B", "glow": "0 0 12px rgba(255,255,255,0.85)"},
    },
    "light": {
        "bronze": {"label": "Bronze", "bg": "#FDF3E7", "border": "#B86B23", "text": "#7C3A0B", "dot": "#B86B23"},
        "silver": {"label": "Silver", "bg": "#E2E8F0", "border": "#64748B", "text": "#1E293B", "dot": "#475569"},
        "gold":   {"label": "Gold",   "bg": "#FEF3C7", "border": "#D97706", "text": "#78350F", "dot": "#D97706"},
        "epic":   {"label": "Epic",   "bg": "#F3E8FF", "border": "#9333EA", "text": "#581C87", "dot": "#9333EA"},
        "legend": {"label": "Legend", "bg": "#FFFFFF", "border": "#101012", "text": "#09090B", "dot": "#09090B", "glow": "0 2px 8px rgba(16,16,18,0.18)"},
    }
}

STREAK_TIERS = [
    {"min": 150, "color": "#7C3AED", "label": "150+ Hari (Deep Violet)"},
    {"min": 100, "color": "#A855F7", "label": "100 Hari (Purple)"},
    {"min": 75,  "color": "#D946EF", "label": "75 Hari (Fuchsia)"},
    {"min": 30,  "color": "#EC4899", "label": "30 Hari (Pink-Magenta)"},
    {"min": 14,  "color": "#F43F5E", "label": "14 Hari (Crimson)"},
    {"min": 7,   "color": "#F97316", "label": "7 Hari (Orange-Red)"},
    {"min": 3,   "color": "#EF4444", "label": "3 Hari (Red)"},
]

def get_streak_color(days: int) -> str:
    for tier in STREAK_TIERS:
        if days >= tier["min"]:
            return tier["color"]
    return "#52525B"

SAMPLE_VIDEO_URL = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"


# =====================================================================
# 2. DATA MODELS (DATACLASSES)
# =====================================================================

@dataclass
class PortfolioFile:
    id: str
    name: str
    kind: str  # 'photo' | 'video' | 'file'
    ext: str   # 'JPG', 'MP4', 'IPYNB', 'ZIP', 'REPO', 'SQL', 'PDF'
    size: str
    url: Optional[str] = None
    content: Optional[str] = None

@dataclass
class PortfolioItem:
    id: str
    title: str
    date: str
    verified: bool
    likes: int
    caption: str
    files: List[PortfolioFile] = field(default_factory=list)

@dataclass
class ShowcaseCover:
    id: str
    title: str
    category: str
    size: str  # '1x1' | '2x1' | '1x2' | '2x2'
    cover_type: str
    image: str
    items: List[PortfolioItem] = field(default_factory=list)

@dataclass
class TitleBadge:
    id: str
    name: str
    type: str    # 'pro' | 'life' | 'special'
    rarity: str  # 'bronze' | 'silver' | 'gold' | 'epic' | 'legend'
    unlocked: bool
    desc: str

@dataclass
class CertificateItem:
    id: str
    title: str
    issuer: str
    date: str
    credential_id: str
    verified: bool = True

@dataclass
class HelpRequest:
    id: str
    author: str
    handle: str
    avatar: str
    streak: int
    guild: str
    title: str
    problem: str
    need_role: str
    xp_reward: int
    helpers_count: int
    showcase_id: str
    helped_by_me: bool = False

@dataclass
class Competition:
    id: str
    title: str
    organizer: str
    deadline: str
    participants: int
    reward_title: Dict[str, str]
    xp_bonus: int
    desc: str
    joined: bool = False


# =====================================================================
# 3. CORE APPLICATION ENGINE (CredoEngine)
# =====================================================================

class CredoEngine:
    def __init__(self) -> None:
        self.user_name: str = "Raka Pratama"
        self.username: str = "@rakapratama"
        self.avatar: str = "RP"
        self.photo_url: str = ""
        self.user_bio: str = "Mahasiswa Ilkom & Powerlifter. Suka ngulik AI, eksperimen NLP Bahasa Indonesia, dan latihan angkat besi tiap pekan."
        self.user_email: str = "raka.pratama@mahasiswa.ac.id"
        self.user_website: str = "rakapratama.dev"
        self.user_streak: int = 104
        self.user_level: int = 42
        self.user_xp: int = 740

        self.titles: List[TitleBadge] = self._init_titles()
        self.pro_title_id: str = "t_pro_5"   # Data Alchemist (Legend)
        self.life_title_id: str = "t_life_3"  # Iron Lifter (Gold)

        self.showcase: List[ShowcaseCover] = self._init_showcase()
        self.certificates: List[CertificateItem] = self._init_certificates()
        self.help_requests: List[HelpRequest] = self._init_help_requests()
        self.competitions: List[Competition] = self._init_competitions()
        self.logs: List[Dict[str, Any]] = self._init_logs()
        self.posts: List[Dict[str, Any]] = self._init_posts()
        self.guilds: List[Dict[str, Any]] = self._init_guilds()
        self.similar_people: List[Dict[str, Any]] = self._init_similar_people()
        self.diary_messages: List[Dict[str, str]] = [
            {"id": "m1", "sender": "ai", "text": "Halo Raka! Hari ini lagi sibuk ngapain? Kuliah, olahraga, atau hobi?"}
        ]
        self.ai_draft: Optional[Dict[str, str]] = None

    def _init_titles(self) -> List[TitleBadge]:
        return [
            TitleBadge("t_pro_1", "Bug Hunter", "pro", "bronze", True, "2 project coding di Showcase"),
            TitleBadge("t_pro_2", "Script Builder", "pro", "silver", True, "4 repositori / notebook aktif"),
            TitleBadge("t_pro_3", "UI Crafter", "pro", "gold", True, "5 eksplorasi desain UI/UX"),
            TitleBadge("t_pro_4", "Code Architect", "pro", "epic", True, "10 project aplikasi terverifikasi"),
            TitleBadge("t_pro_5", "Data Alchemist", "pro", "legend", True, "Project AI & Notebook lolos 50 validasi"),
            TitleBadge("t_life_1", "Morning Runner", "life", "bronze", True, "5x log lari pagi"),
            TitleBadge("t_life_2", "Court Regular", "life", "silver", True, "10x sesi sparring olahraga"),
            TitleBadge("t_life_3", "Iron Lifter", "life", "gold", True, "20x log gym & 3 video angkatan"),
            TitleBadge("t_life_4", "Pace Setter", "life", "epic", True, "Rekor 10K sub-50 menit"),
            TitleBadge("t_life_5", "Hybrid Athlete", "life", "legend", True, "Kombinasi marathon & powerlifting"),
            TitleBadge("t_spec_1", "Totally Verified", "special", "epic", True, "80%+ karya terverifikasi"),
            TitleBadge("t_spec_2", "The Flagger", "special", "legend", False, "200x kurasi akurat di Review"),
        ]

    def _init_certificates(self) -> List[CertificateItem]:
        return [
            CertificateItem("c1", "TensorFlow Developer Certificate", "Google / DeepLearning.AI", "Agu 2026", "TF-99281-ID"),
            CertificateItem("c2", "AWS Certified Cloud Practitioner", "Amazon Web Services", "Mei 2026", "AWS-CCP-4410"),
            CertificateItem("c3", "Juara 1 Kampus AI Hackathon", "Kemendikbud & Telkom", "Feb 2026", "HACK-2026-01"),
        ]

    def _init_help_requests(self) -> List[HelpRequest]:
        return [
            HelpRequest("hlp_1", "Raka Pratama", "@rakapratama", "RP", 104, "Nocturnal Coders ID",
                        "Optimasi Latency RAG Chatbot Bahasa Indonesia",
                        "Response time masih 4.5 detik pas query dokumen PDF panjang. Butuh saran vector index yang ringan.",
                        "Python / LLM", 40, 3, "sc_1", True),
            HelpRequest("hlp_2", "Nadia Putri", "@nadia_ui", "NP", 34, "Pixel Alchemists",
                        "Usability Testing Redesign Aplikasi KRL",
                        "Butuh 3 teman buat nyobain prototipe aksesibilitas navigasi satu tangan.",
                        "UI/UX Tester", 30, 5, "sc_3", False),
        ]

    def _init_competitions(self) -> List[Competition]:
        return [
            Competition("comp_1", "Gen-Z AI Open Source Challenge", "credo* × Nocturnal Coders", "5 Hari lagi", 184,
                        {"name": "AI Vanguard", "rarity": "legend", "type": "pro"}, 150,
                        "Bangun project AI terapan dengan menyertakan kode .ipynb atau repo asli di Showcase.", False),
            Competition("comp_2", "November 50K Consistency Run", "Jakarta Pace Setters", "12 Hari lagi", 310,
                        {"name": "Relentless Strider", "rarity": "epic", "type": "life"}, 100,
                        "Catat akumulasi lari 50KM selama bulan ini melalui Daily Logs dan bukti GPX/foto.", True),
        ]

    def _init_showcase(self) -> List[ShowcaseCover]:
        notebook_demo = json.dumps({
            "cells": [
                {"cell_type": "markdown", "source": ["# K-Means Customer Segmentation & NLP Engine\n", "Author: @rakapratama"]},
                {"cell_type": "code", "execution_count": 1, "outputs": [], "source": ["import pandas as pd\n", "print('Model Pipeline Ready!')\n"]}
            ],
            "nbformat": 4, "nbformat_minor": 5
        }, indent=2)

        return [
            ShowcaseCover("sc_1", "Fullstack & AI Apps", "Tech & Engineering", "2x2", "video",
                          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
                          items=[
                              PortfolioItem("item_101", "K-Means Customer Segmentation & NLP Engine", "2 hari lalu", True, 34,
                                            "Eksperimen clustering pelanggan dan ekstraksi jurnal harian menjadi portofolio otomatis.",
                                            files=[
                                                PortfolioFile("f_1", "demo_pipeline_nlp.mp4", "video", "MP4", "4.2 MB", url=SAMPLE_VIDEO_URL),
                                                PortfolioFile("f_2", "architecture_diagram.png", "photo", "PNG", "840 KB", url="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80"),
                                                PortfolioFile("f_3", "kmeans_customer_segmentation.ipynb", "file", "IPYNB", "128 KB", content=notebook_demo),
                                                PortfolioFile("f_4", "credo-nlp-engine-repo.zip", "file", "REPO", "2.1 MB", content="Repo source code archive.")
                                            ]),
                              PortfolioItem("item_102", "SafarCo E-Commerce Store & POS Theme", "2 minggu lalu", True, 29,
                                            "Custom storefront dengan fitur keranjang cepat dan integrasi offline-first.",
                                            files=[
                                                PortfolioFile("f_5", "storefront_preview.jpg", "photo", "JPG", "1.1 MB", url="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"),
                                                PortfolioFile("f_6", "safarco_store_theme.zip", "file", "ZIP", "3.4 MB", content="ZIP Archive")
                                            ])
                          ]),
            ShowcaseCover("sc_2", "Powerlifting PR", "Gym & Fitness", "1x2", "video",
                          "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
                          items=[
                              PortfolioItem("item_201", "Deadlift 160kg Conventional PR", "5 hari lalu", True, 48,
                                            "Progres 4 bulan latihan rutin bersama program strength block.",
                                            files=[
                                                PortfolioFile("f_7", "deadlift_160kg_attempt.mp4", "video", "MP4", "5.8 MB", url=SAMPLE_VIDEO_URL),
                                                PortfolioFile("f_8", "form_check.jpg", "photo", "JPG", "780 KB", url="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80"),
                                                PortfolioFile("f_9", "12_weeks_strength_log.pdf", "file", "PDF", "410 KB", content="Strength peaking plan")
                                            ])
                          ]),
            ShowcaseCover("sc_3", "UI/UX Explorations", "Product Design", "1x1", "photo",
                          "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80",
                          items=[
                              PortfolioItem("item_301", "Redesign Aplikasi Commuter", "1 minggu lalu", True, 27,
                                            "Fokus navigasi satu tangan di dalam kereta.",
                                            files=[
                                                PortfolioFile("f_10", "commuter_preview.png", "photo", "PNG", "1.9 MB", url="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80"),
                                                PortfolioFile("f_11", "tokens.zip", "file", "ZIP", "620 KB", content='{"color":"#D4FF33"}')
                                            ])
                          ]),
            ShowcaseCover("sc_4", "10K Morning Run", "Running", "1x1", "photo",
                          "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=600&q=80",
                          items=[
                              PortfolioItem("item_401", "Sunday Loop 10K Sub-50 PB", "Kemarin", True, 41,
                                            "Pace rata-rata 4:52/km tembus sub-50.",
                                            files=[
                                                PortfolioFile("f_12", "split_run.jpg", "photo", "JPG", "950 KB", url="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=80"),
                                                PortfolioFile("f_13", "track.gpx", "file", "GPX", "185 KB", content="<gpx>10K</gpx>")
                                            ])
                          ])
        ]

    def _init_logs(self) -> List[Dict[str, Any]]:
        return [
            {"id": "l1", "user": "Raka", "streak": 104, "activity": "Belajar Python 45m", "xp": 25, "time": "30m lalu"},
            {"id": "l2", "user": "Nadia", "streak": 34, "activity": "Badminton 2 jam", "xp": 30, "time": "1j lalu"},
            {"id": "l3", "user": "Bima", "streak": 3, "activity": "Ngopi & baca buku", "xp": 15, "time": "2j lalu"}
        ]

    def _init_posts(self) -> List[Dict[str, Any]]:
        return [
            {
                "id": "p1", "author": "Raka Pratama", "handle": "@rakapratama", "streak": 104,
                "pro_title": {"name": "Data Alchemist", "rarity": "legend"},
                "life_title": {"name": "Iron Lifter", "rarity": "gold"},
                "time": "25m", "showcase_id": "sc_1", "likes": 48,
                "content": "Lega banget akhirnya eksperimen K-Means & pipeline NLP yang dikerjain 4 malam jalan mulus! Notebook .ipynb dan repo udah aku taruh di Showcase."
            },
            {
                "id": "p2", "author": "Nadia Putri", "handle": "@nadia_ui", "streak": 34,
                "pro_title": {"name": "Script Builder", "rarity": "silver"},
                "life_title": {"name": "Morning Runner", "rarity": "bronze"},
                "time": "2j", "showcase_id": "sc_3", "likes": 63,
                "content": "Beres iterasi desain aplikasi tiket KRL buat studi kasus minggu ini. Butuh masukan buat aksesibilitas satu tangan!"
            }
        ]

    def _init_guilds(self) -> List[Dict[str, Any]]:
        return [
            {"id": "g1", "name": "Nocturnal Coders ID", "category": "Tech & Dev", "members": 342, "joined": True, "activity": "Hackathon malam ini"},
            {"id": "g2", "name": "Jakarta Pace Setters", "category": "Running", "members": 518, "joined": True, "activity": "Sunday Run 15K GBK"},
            {"id": "g3", "name": "Pixel Alchemists", "category": "Design", "members": 215, "joined": False, "activity": "Review portofolio UI/UX"}
        ]

    def _init_similar_people(self) -> List[Dict[str, Any]]:
        return [
            {"id": "sp1", "name": "Dimas Wahyu", "handle": "@dimas_ml", "streak": 156, "reason": "Sama-sama fokus AI & Gym",
             "pro": {"name": "Code Architect", "rarity": "epic"}, "life": {"name": "Iron Lifter", "rarity": "gold"}, "followed": False},
            {"id": "sp2", "name": "Sinta Bella", "handle": "@sinta_ux", "streak": 16, "reason": "1 Guild di Nocturnal Coders",
             "pro": {"name": "UI Crafter", "rarity": "gold"}, "life": {"name": "Morning Runner", "rarity": "bronze"}, "followed": False}
        ]

    def add_xp(self, amount: int) -> None:
        self.user_xp += amount
        while self.user_xp >= 1000:
            self.user_xp -= 1000
            self.user_level = min(100, self.user_level + 1)

    def get_equipped_titles(self) -> Dict[str, TitleBadge]:
        pro = next((t for t in self.titles if t.id == self.pro_title_id), self.titles[4])
        life = next((t for t in self.titles if t.id == self.life_title_id), self.titles[7])
        return {"pro": pro, "life": life}

    def process_diary(self, text: str) -> Dict[str, str]:
        clean = text.strip()
        self.diary_messages.append({"id": f"u_{int(time.time()*1000)}", "sender": "user", "text": clean})
        lower = clean.lower()
        target_id = "sc_1"
        draft_title = "Progres Coding & Eksplorasi Sistem"
        if any(k in lower for k in ["gym", "angkat", "deadlift", "squat"]):
            target_id = "sc_2"
            draft_title = "Sesi Latihan Beban & Form Check"
        elif any(k in lower for k in ["desain", "ui", "ux", "figma"]):
            target_id = "sc_3"
            draft_title = "Eksplorasi Komponen UI/UX"
        elif any(k in lower for k in ["lari", "10k", "badminton"]):
            target_id = "sc_4"
            draft_title = "Catatan Latihan Fisik"

        reply = "Mantap! Ceritamu udah aku rangkum jadi draf portofolio. Mau langsung disimpan ke Showcase?"
        self.diary_messages.append({"id": f"ai_{int(time.time()*1000)+1}", "sender": "ai", "text": reply})
        self.ai_draft = {"showcase_id": target_id, "title": draft_title, "caption": clean}
        self.add_xp(20)
        return self.ai_draft

    def to_dict(self) -> Dict[str, Any]:
        equipped = self.get_equipped_titles()
        return {
            "brand": BRAND_IDENTITY,
            "rarity_styles": RARITY_STYLES,
            "user": {
                "name": self.user_name, "handle": self.username, "avatar": self.avatar,
                "photo_url": self.photo_url, "bio": self.user_bio, "email": self.user_email,
                "website": self.user_website, "streak": self.user_streak, "level": self.user_level,
                "xp": self.user_xp, "pro_title": asdict(equipped["pro"]), "life_title": asdict(equipped["life"])
            },
            "titles": [asdict(t) for t in self.titles],
            "showcase": [asdict(sc) for sc in self.showcase],
            "certificates": [asdict(c) for c in self.certificates],
            "help_requests": [asdict(h) for h in self.help_requests],
            "competitions": [asdict(c) for c in self.competitions],
            "logs": self.logs,
            "posts": self.posts,
            "guilds": self.guilds,
            "similar_people": self.similar_people,
            "diary_messages": self.diary_messages,
            "ai_draft": self.ai_draft
        }


# =====================================================================
# 4. STREAMLIT RUNNER (MODE DENGAN LIVE PREVIEW / HOT-RELOAD)
# =====================================================================

def run_streamlit_app() -> None:
    import streamlit as st

    st.set_page_config(page_title="credo* — Social Portfolio", page_icon="✳️", layout="wide")

    if "engine" not in st.session_state:
        st.session_state.engine = CredoEngine()
    if "active_sc_id" not in st.session_state:
        st.session_state.active_sc_id = None
    if "active_item_id" not in st.session_state:
        st.session_state.active_item_id = None
    if "theme" not in st.session_state:
        st.session_state.theme = "dark"
    if "expanded_keys" not in st.session_state:
        st.session_state.expanded_keys = {}

    engine: CredoEngine = st.session_state.engine
    is_light = st.session_state.theme == "light"
    equipped = engine.get_equipped_titles()

    # CSS Styling
    streak_col = get_streak_color(engine.user_streak)
    st.markdown(f"""
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');
      html, body, [class*="css"] {{ font-family: 'DM Sans', sans-serif; }}
      .credo-logo {{ font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 26px; }}
      .avatar-ring {{ border: 2.5px solid {streak_col}; border-radius: 9999px; padding: 2px; display: inline-block; }}
    </style>
    """, unsafe_allow_html=True)

    # Top Bar Header
    c_logo, c_srch, c_theme, c_streak, c_auth = st.columns([2.5, 3.5, 1.2, 1.5, 1.3])
    with c_logo:
        st.markdown('<div class="credo-logo">credo<span style="color:#D4FF33;">*</span></div>', unsafe_allow_html=True)
    with c_srch:
        srch_query = st.text_input("Cari...", placeholder="Cari pengguna, lomba, guild...", label_visibility="collapsed")
    with c_theme:
        if st.button("☀️/🌙 " + ("Light" if is_light else "Dark"), use_container_width=True):
            st.session_state.theme = "dark" if is_light else "light"
            st.rerun()
    with c_streak:
        st.markdown(f"<span style='color:{streak_col};font-weight:800;font-size:12px;'>🔥 {engine.user_streak}d • Lv.{engine.user_level}</span>", unsafe_allow_html=True)
    with c_auth:
        st.button("Masuk", use_container_width=True)

    # Search Dropdown View jika ada query
    if srch_query.strip():
        st.info(f"Hasil pencarian untuk: '{srch_query}'")
        found_p = [p for p in engine.similar_people if srch_query.lower() in p["name"].lower() or srch_query.lower() in p["handle"].lower()]
        found_c = [c for c in engine.competitions if srch_query.lower() in c.title.lower()]
        for p in found_p:
            st.write(f"👤 **{p['name']}** ({p['handle']}) • {p['reason']}")
        for c in found_c:
            st.write(f"🏆 **{c.title}** ({c.organizer})")
        st.divider()

    # Main Tabs & Sidebar
    col_main, col_side = st.columns([7, 3], gap="medium")

    with col_side:
        # Profile Mini Card with Streak Border
        st.markdown(f"""
        <div style="background:{'#FFFFFF' if is_light else '#16161A'};border:1px solid {'#DFDFE6' if is_light else '#27272A'};border-radius:20px;padding:16px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="avatar-ring">
              <div style="width:46px;height:46px;border-radius:50%;background:#27272A;color:white;display:flex;align-items:center;justify-content:center;font-weight:800;">
                {engine.avatar}
              </div>
            </div>
            <div>
              <strong style="font-size:15px;">{engine.user_name}</strong>
              <div style="font-size:11px;color:#71717A;">{engine.username} • <span style="color:#D4FF33;font-weight:700;">Lv.{engine.user_level}</span></div>
            </div>
          </div>
          <p style="font-size:12px;margin-top:10px;line-height:1.4;color:{'#52525B' if is_light else '#A1A1AA'};">{engine.user_bio[:75]}...</p>
        </div>
        """, unsafe_allow_html=True)

        st.markdown("##### 👥 Teman Serupa")
        for sp in engine.similar_people:
            c1, c2 = st.columns([3, 1])
            with c1:
                st.caption(f"**{sp['name']}** ({sp['handle']})\n{sp['reason']}")
            with c2:
                btn_txt = "Batal" if sp["followed"] else "+ Ikuti"
                if st.button(btn_txt, key=f"sp_{sp['id']}", use_container_width=True):
                    sp["followed"] = not sp["followed"]
                    st.rerun()

        st.markdown("##### ⚡ Daily Logs")
        for lg in engine.logs:
            st.markdown(f"<div style='font-size:11px;padding:4px 0;'><b>{lg['user']}</b>: {lg['activity']} <span style='color:#D4FF33;'>+{lg['xp']}XP</span></div>", unsafe_allow_html=True)

    with col_main:
        tabs = st.tabs(["🏠 Beranda", "✨ Diary", "➕ Tambah Porto", "🏆 Komunitas & Lomba", "👤 Profil"])

        # ----------------- TAB 1: BERANDA -----------------
        with tabs[0]:
            sub_filter = st.radio("Filter Beranda:", ["Semua Cerita", "Get Help", "Teman Serupa"], horizontal=True)

            if sub_filter == "Get Help":
                for h in engine.help_requests:
                    st.markdown(f"**{h.title}** (Dicari: `{h.need_role}`) — dari **{h.author}** ({h.guild})")
                    st.caption(h.problem)
                    if st.button(f"🤝 Bantu Project (+{h.xp_reward} XP)", key=f"btn_h_{h.id}"):
                        engine.add_xp(h.xp_reward)
                        st.success(f"Kamu bergabung membantu {h.title}!")
                    st.divider()
            elif sub_filter == "Teman Serupa":
                for sp in engine.similar_people:
                    st.write(f"**{sp['name']}** ({sp['handle']}) — Streak {sp['streak']}d")
                    st.caption(sp['reason'])
            else:
                for post in engine.posts:
                    st.markdown(f"**{post['author']}** `{post['handle']}` • {post['time']}")
                    st.write(post["content"])
                    sc = next((s for s in engine.showcase if s.id == post["showcase_id"]), engine.showcase[0])
                    if st.button(f"📂 Buka Showcase: {sc.title} ({sc.category})", key=f"p_btn_{post['id']}"):
                        st.session_state.active_sc_id = sc.id
                        st.session_state.active_item_id = None
                        st.info("Pindah ke tab 👤 Profil untuk melihat karya.")
                    st.divider()

        # ----------------- TAB 2: AI DIARY -----------------
        with tabs[1]:
            st.markdown("### diary* `(Privat)`")
            for m in engine.diary_messages:
                with st.chat_message("user" if m["sender"] == "user" else "assistant"):
                    st.write(m["text"])

            user_chat = st.chat_input("Tulis ceritamu hari ini...")
            if user_chat:
                engine.process_diary(user_chat)
                st.rerun()

            if engine.ai_draft:
                st.info(f"**Draf Siap**: {engine.ai_draft['title']}\n\n_{engine.ai_draft['caption']}_")
                if st.button("Simpan ke Showcase (+40 XP)"):
                    engine.add_xp(40)
                    engine.ai_draft = None
                    st.success("Tersimpan!")
                    st.rerun()

        # ----------------- TAB 3: TAMBAH PORTO MANUAL -----------------
        with tabs[2]:
            st.markdown("### ➕ Tambah Portofolio Baru")
            sc_choices = {s.id: f"{s.title} ({s.category})" for s in engine.showcase}
            chosen_sc = st.selectbox("Pilih Cover Showcase:", options=list(sc_choices.keys()), format_func=lambda x: sc_choices[x])
            porto_title = st.text_input("Judul Portofolio:", placeholder="Eksperimen K-Means / Deadlift 160kg")
            porto_caption = st.text_area("Cerita / Catatan (maks 220 karakter):", max_chars=220)
            up_files = st.file_uploader("Upload File (Foto, Video, .ipynb, .zip, .sql, .pdf):", accept_multiple_files=True)

            if st.button("Simpan ke Showcase (+50 XP)", type="primary"):
                if porto_title.strip():
                    target_sc = next(s for s in engine.showcase if s.id == chosen_sc)
                    parsed: List[PortfolioFile] = []
                    for idx, f in enumerate(up_files or []):
                        ext = f.name.rsplit(".", 1)[-1].upper() if "." in f.name else "FILE"
                        kind = "photo" if ext in ["JPG", "PNG"] else "video" if ext in ["MP4"] else "file"
                        parsed.append(PortfolioFile(f"up_{idx}", f.name, kind, ext, f"{max(1, len(f.getvalue())//1024)} KB", content=f.getvalue().decode('utf-8', errors='replace')))

                    target_sc.items.insert(0, PortfolioItem(f"it_{int(time.time())}", porto_title, "Baru saja", True, 1, porto_caption, parsed))
                    engine.add_xp(50)
                    st.session_state.active_sc_id = chosen_sc
                    st.session_state.active_item_id = None
                    st.success("Karya berhasil ditambahkan!")
                else:
                    st.warning("Mohon isi judul karya.")

        # ----------------- TAB 4: KOMUNITAS & LOMBA -----------------
        with tabs[3]:
            g_tab = st.radio("Pilih:", ["Lomba Berhadiah", "Guild Komunitas"], horizontal=True)
            if g_tab == "Lomba Berhadiah":
                for comp in engine.competitions:
                    st.markdown(f"#### {comp.title}")
                    st.caption(f"{comp.organizer} • Sisa {comp.deadline} • {comp.participants} Peserta")
                    st.write(comp.desc)
                    st.write(f"Gelar Hadiah: **{comp.reward_title['name']}** [{comp.reward_title['rarity'].upper()}]")
                    if st.button(f"{'✓ Terdaftar' if comp.joined else 'Ikuti Lomba (+'+str(comp.xp_bonus)+' XP)'}", key=f"c_{comp.id}"):
                        comp.joined = True
                        engine.add_xp(comp.xp_bonus)
                        st.success(f"Terdaftar di {comp.title}!")
                    st.divider()
            else:
                for g in engine.guilds:
                    st.write(f"**{g['name']}** ({g['category']} • {g['members']} anggota)")
                    st.caption(g["activity"])

        # ----------------- TAB 5: PROFIL & SHOWCASE 3 TAHAP -----------------
        with tabs[4]:
            # Edit Profile Form Expander
            with st.expander("✏️ Edit Profile (Foto, Bio, Kontak, Website, & Gelar)"):
                new_name = st.text_input("Nama:", value=engine.user_name)
                new_bio = st.text_area("Bio (maks 120 karakter):", value=engine.user_bio, max_chars=120)
                c_mail, c_web = st.columns(2)
                with c_mail:
                    new_mail = st.text_input("Email:", value=engine.user_email)
                with c_web:
                    new_web = st.text_input("Link Website:", value=engine.user_website)

                pro_opts = [t for t in engine.titles if t.type == "pro"]
                life_opts = [t for t in engine.titles if t.type == "life"]
                sel_pro = st.selectbox("Gelar Profesional:", options=[t.id for t in pro_opts], format_func=lambda x: next(t.name for t in pro_opts if t.id == x))
                sel_life = st.selectbox("Gelar Life/Hobi:", options=[t.id for t in life_opts], format_func=lambda x: next(t.name for t in life_opts if t.id == x))

                if st.button("Simpan Perubahan Profil"):
                    engine.user_name = new_name
                    engine.user_bio = new_bio
                    engine.user_email = new_mail
                    engine.user_website = new_web
                    engine.pro_title_id = sel_pro
                    engine.life_title_id = sel_life
                    st.success("Profil berhasil diperbarui!")
                    st.rerun()

            # Sub-tab: Showcase, Sertifikat, Daily Logs
            p_sub = st.radio("Tampilan:", ["Showcase", "🏅 Sertifikat", "Daily Logs"], horizontal=True)

            if p_sub == "🏅 Sertifikat":
                for cert in engine.certificates:
                    st.markdown(f"**{cert.title}** — {cert.issuer}")
                    st.caption(f"{cert.date} • ID: `{cert.credential_id}` (Terverifikasi)")
            elif p_sub == "Daily Logs":
                for lg in engine.logs:
                    st.write(f"**{lg['activity']}** — {lg['time']} (+{lg['xp']} XP)")
            else:
                # Alur Showcase 3 Tahap
                active_sc = next((s for s in engine.showcase if s.id == st.session_state.active_sc_id), None)
                if not active_sc:
                    st.markdown("##### Tahap 1 — Klik Cover Showcase")
                    cols = st.columns(2)
                    for i, sc in enumerate(engine.showcase):
                        with cols[i % 2]:
                            st.image(sc.image, use_container_width=True)
                            st.markdown(f"**{sc.title}** ({sc.category})")
                            if st.button(f"Pilih Cover: {sc.title}", key=f"sc_btn_{sc.id}", use_container_width=True):
                                st.session_state.active_sc_id = sc.id
                                st.session_state.active_item_id = None
                                st.rerun()
                else:
                    active_item = next((it for it in active_sc.items if it.id == st.session_state.active_item_id), None)
                    if not active_item:
                        if st.button("← Kembali ke Semua Cover"):
                            st.session_state.active_sc_id = None
                            st.rerun()
                        st.markdown(f"##### Tahap 2 — Pilih Judul Portofolio di {active_sc.title}")
                        for item in active_sc.items:
                            st.markdown(f"**{item.title}**")
                            st.caption(item.caption)
                            if st.button(f"Buka Karya: {item.title}", key=f"it_btn_{item.id}", use_container_width=True):
                                st.session_state.active_item_id = item.id
                                st.rerun()
                    else:
                        if st.button(f"← Kembali ke Daftar Judul ({active_sc.title})"):
                            st.session_state.active_item_id = None
                            st.rerun()
                        st.markdown(f"##### Tahap 3 — File Karya: {active_item.title}")
                        st.write(active_item.caption)
                        for f in active_item.files:
                            if f.kind == "video" and f.url:
                                st.video(f.url)
                            elif f.kind == "photo" and f.url:
                                st.image(f.url, use_container_width=True)
                            else:
                                st.write(f"📄 **{f.name}** (`{f.ext}` • {f.size})")
                                st.download_button(f"Unduh {f.name}", data=f.content or f.name, file_name=f.name, key=f"dl_{f.id}")


# =====================================================================
# 5. STANDALONE HTTP SERVER FALLBACK (`python credo_app.py`)
# =====================================================================

GLOBAL_ENGINE = CredoEngine()

class StandaloneHandler(BaseHTTPRequestHandler):
    def do_GET(self) -> None:
        if self.path == "/api/state":
            payload = json.dumps(GLOBAL_ENGINE.to_dict()).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(payload)
        else:
            # Mengembalikan HTML respon responsif
            html = f"""<!DOCTYPE html><html><head><meta charset='utf-8'><title>credo* Python</title><script src='https://cdn.tailwindcss.com'></script></head>
            <body class='bg-zinc-950 text-white p-6 font-sans'>
              <h1 class='text-2xl font-bold'>credo<span class='text-[#D4FF33]'>*</span> Python Server Aktif</h1>
              <p class='text-sm text-zinc-400 mt-2'>Untuk preview interaktif dengan auto-reload langsung di browser saat ngoding, jalankan perintah:</p>
              <pre class='bg-zinc-900 border border-zinc-800 p-3 rounded-xl text-[#D4FF33] mt-3 font-mono'>streamlit run credo_app.py</pre>
            </body></html>"""
            self.send_response(200)
            self.send_header("Content-Type", "text/html")
            self.end_headers()
            self.wfile.write(html.encode("utf-8"))

    def log_message(self, format: str, *args: Any) -> None:
        return


def is_running_in_streamlit() -> bool:
    try:
        from streamlit.runtime.scriptrunner import get_script_run_ctx
        return get_script_run_ctx() is not None
    except Exception:
        return False


if __name__ == "__main__":
    if is_running_in_streamlit():
        run_streamlit_app()
    else:
        port = int(os.environ.get("PORT", "8000"))
        server = HTTPServer(("127.0.0.1", port), StandaloneHandler)
        url = f"http://127.0.0.1:{port}"
        print("=" * 65)
        print("credo* Python App")
        print("Rekomendasi untuk live-reload sambil ngoding:")
        print("  -> Jalankan: streamlit run credo_app.py")
        print(f"Atau server dasar lokal berjalan di: {url}")
        print("=" * 65)
        try:
            webbrowser.open(url)
        except Exception:
            pass
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            server.server_close()
"""auth.py — Login, Signup, Logout untuk CREDO.
Pasang di file utama (lihat PATCH_CREDO.md). Password di-hash (werkzeug), sesi memakai cookie bertanda tangan."""
import os, re, sqlite3, time, secrets
from functools import wraps
from flask import Blueprint, request, session, jsonify, redirect, render_template_string, g
from werkzeug.security import generate_password_hash, check_password_hash

bp = Blueprint("auth", __name__)
DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "credo.db")
HANDLE_RE = re.compile(r"^[a-z0-9._]{3,20}$")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
_USERS = None          # referensi ke USERS_DB
_attempts = {}         # pembatas percobaan login sederhana: ip -> [timestamps]


def _db():
    if "db" not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row
    return g.db


@bp.teardown_app_request
def _close(_):
    d = g.pop("db", None)
    if d:
        d.close()


def init_auth(app, users_db, demo_password="credo123"):
    """Dipanggil sekali di file utama. Akun demo lama otomatis bisa login dengan demo_password."""
    global _USERS
    _USERS = users_db
    app.secret_key = os.environ.get("SECRET_KEY") or secrets.token_hex(32)
    app.config.update(SESSION_COOKIE_HTTPONLY=True, SESSION_COOKIE_SAMESITE="Lax",
                      PERMANENT_SESSION_LIFETIME=60 * 60 * 24 * 14)
    c = sqlite3.connect(DB_PATH)
    c.execute("CREATE TABLE IF NOT EXISTS accounts(handle TEXT PRIMARY KEY, email TEXT UNIQUE, pw TEXT NOT NULL)")
    for u in users_db:
        h = u["unique_username"].lstrip("@")
        c.execute("INSERT OR IGNORE INTO accounts VALUES(?,?,?)",
                  (h, f"{h}@demo.credo", generate_password_hash(demo_password)))
    c.commit(); c.close()
    app.register_blueprint(bp)


def _avatar(name):
    ch = (name.strip()[:1] or "C").upper()
    svg = (f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#635BFF'/>"
           f"<text x='50' y='67' font-size='52' text-anchor='middle' fill='#fff' font-family='sans-serif' font-weight='700'>{ch}</text></svg>")
    return "data:image/svg+xml;utf8," + svg.replace("<", "%3C").replace(">", "%3E").replace("#", "%23")


def _new_member(name, handle):
    return {
        "username": name, "unique_username": "@" + handle, "avatar": _avatar(name),
        "Bio": "Baru bergabung di CREDO. Ceritakan aktivitas pertamamu di AI Help!",
        "title_pro": "Newcomer", "rarity_pro": "Common", "title_non_pro": "Wanderer", "rarity_non_pro": "Common",
        "level": 1, "xp": 0, "xp_next": 300, "streak_days": 1, "followers": 0, "following": 0,
        "target_quest": "Web Builder", "reminder_time": "19:30", "reminder_enabled": True,
        "micro_milestones": [
            {"id": "mm-a", "text": "Ceritakan aktivitas pertamamu di AI Diary", "xp": 50, "done": False},
            {"id": "mm-b", "text": "Upload portofolio pertama untuk membuka Title", "xp": 100, "done": False},
        ],
        "koleksi_title_unlocked": [
            {"title": "Newcomer", "type": "Pro", "rarity": "Common", "req": "Title awal akun baru"},
            {"title": "Wanderer", "type": "Non-Pro", "rarity": "Common", "req": "Title awal petualang baru"},
        ],
        "bento_categories": [], "portfolios": [], "diary_logs": [],
    }


def current_user():
    """User yang sedang login (dict dari USERS_DB) atau None."""
    h = session.get("handle")
    return next((u for u in _USERS if u["unique_username"] == "@" + h), None) if h else None


def login_required(fn):
    @wraps(fn)
    def wrap(*a, **kw):
        if not current_user():
            if request.path.startswith("/api/"):
                return jsonify({"error": "Silakan masuk terlebih dahulu."}), 401
            return redirect("/auth")
        return fn(*a, **kw)
    return wrap


def _err(msg, field=None, code=400):
    return jsonify({"error": msg, "field": field}), code


@bp.post("/api/auth/signup")
def signup():
    d = request.get_json(silent=True) or {}
    name = (d.get("name") or "").strip()[:40]
    handle = (d.get("handle") or "").strip().lower().lstrip("@")
    email = (d.get("email") or "").strip().lower()
    pw = d.get("password") or ""
    if len(name) < 2:
        return _err("Nama minimal 2 karakter.", "name")
    if not HANDLE_RE.match(handle):
        return _err("Username 3–20 karakter: huruf kecil, angka, titik, atau garis bawah.", "handle")
    if not EMAIL_RE.match(email):
        return _err("Format email belum benar.", "email")
    if len(pw) < 8:
        return _err("Kata sandi minimal 8 karakter.", "password")
    db = _db()
    if db.execute("SELECT 1 FROM accounts WHERE handle=?", (handle,)).fetchone():
        return _err("Username sudah dipakai. Coba yang lain.", "handle", 409)
    if db.execute("SELECT 1 FROM accounts WHERE email=?", (email,)).fetchone():
        return _err("Email sudah terdaftar. Silakan masuk.", "email", 409)
    db.execute("INSERT INTO accounts VALUES(?,?,?)", (handle, email, generate_password_hash(pw)))
    db.commit()
    _USERS.append(_new_member(name, handle))
    session.clear(); session.permanent = True; session["handle"] = handle
    return jsonify({"status": "ok", "next": "/"})


@bp.post("/api/auth/login")
def login():
    d = request.get_json(silent=True) or {}
    ident = (d.get("identifier") or "").strip().lower().lstrip("@")
    pw = d.get("password") or ""
    ip, now = request.remote_addr, time.time()
    recent = [t for t in _attempts.get(ip, []) if now - t < 300]
    if len(recent) >= 8:
        return _err("Terlalu banyak percobaan. Coba lagi dalam beberapa menit.", None, 429)
    row = _db().execute("SELECT * FROM accounts WHERE handle=? OR email=?", (ident, ident)).fetchone()
    if not row or not check_password_hash(row["pw"], pw):
        _attempts[ip] = recent + [now]
        return _err("Username/email atau kata sandi salah.", "password", 401)
    _attempts.pop(ip, None)
    session.clear(); session.permanent = True; session["handle"] = row["handle"]
    return jsonify({"status": "ok", "next": "/"})


@bp.post("/api/auth/logout")
def logout():
    session.clear()
    return jsonify({"status": "ok", "next": "/auth"})


@bp.get("/api/auth/me")
def me():
    u = current_user()
    return jsonify({"handle": u["unique_username"] if u else None})


@bp.get("/auth")
def auth_page():
    if current_user():
        return redirect("/")
    return render_template_string(AUTH_HTML, mode="signup" if request.args.get("mode") == "signup" else "login")


AUTH_HTML = r"""<!DOCTYPE html>
<html lang="id"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#F5F4EF"><title>Masuk — CREDO</title>
<style>
:root{--bg:#F5F4EF;--card:#fff;--ink:#1E242B;--mute:#68707A;--line:#DFDDD4;--lip:#D0CEC2;--acc:#635BFF;--accd:#483FE0;--soft:#EEEDFF;--bad:#C2410C}
@media(prefers-color-scheme:dark){:root{--bg:#0F141C;--card:#18202C;--ink:#F1F5F9;--mute:#94A3B8;--line:#2A3649;--lip:#090D12;--acc:#818CF8;--accd:#4F46E5;--soft:#242B45;--bad:#FDBA74}}
*{box-sizing:border-box}html,body{height:100%}
body{margin:0;font:500 15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--ink);display:grid;place-items:center;padding:20px}
main{width:100%;max-width:400px}
.logo{font:800 34px/1 ui-rounded,"Arial Rounded MT Bold",system-ui,sans-serif;letter-spacing:.06em;text-align:center;margin:0 0 6px}
.tag{text-align:center;color:var(--mute);margin:0 0 22px}
.card{background:var(--card);border:1.5px solid var(--line);border-bottom:4px solid var(--lip);border-radius:22px;padding:22px}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:14px;background:var(--bg);margin-bottom:18px}
.tabs button{border:0;border-radius:10px;padding:9px;font:700 14px inherit;font-family:inherit;color:var(--mute);background:none;cursor:pointer}
.tabs button[aria-selected=true]{background:var(--card);color:var(--ink);box-shadow:0 1px 4px rgba(0,0,0,.08)}
label{display:block;font-weight:700;font-size:13px;margin:0 0 5px}
.f{margin-bottom:14px}.f[hidden]{display:none}
input{width:100%;padding:11px 13px;border:1.5px solid var(--line);border-radius:13px;background:transparent;color:var(--ink);font:inherit}
input:focus-visible,button:focus-visible{outline:3px solid var(--acc);outline-offset:1px}
input[aria-invalid=true]{border-color:var(--bad)}
.pw{position:relative}.pw button{position:absolute;right:6px;top:50%;transform:translateY(-50%);border:0;background:none;color:var(--mute);font:700 12px inherit;font-family:inherit;cursor:pointer;padding:6px 8px}
.err{color:var(--bad);font-size:13px;min-height:19px;margin:-4px 0 8px}
.go{width:100%;border:0;border-bottom:4px solid var(--accd);border-radius:14px;padding:12px;background:var(--acc);color:#fff;font:800 15px inherit;font-family:inherit;cursor:pointer}
.go:active{transform:translateY(2px);border-bottom-width:2px}.go:disabled{opacity:.6;cursor:wait}
.hint{margin:16px 0 0;font-size:12.5px;color:var(--mute);text-align:center}
@media(prefers-reduced-motion:no-preference){.go{transition:transform .1s}}
</style></head><body>
<main>
<h1 class="logo">CREDO</h1>
<p class="tag">Pamerkan prosesmu, kumpulkan Title-mu.</p>
<section class="card">
 <div class="tabs" role="tablist">
  <button role="tab" id="t-login" aria-selected="{{ 'true' if mode=='login' else 'false' }}">Masuk</button>
  <button role="tab" id="t-signup" aria-selected="{{ 'true' if mode=='signup' else 'false' }}">Daftar</button>
 </div>
 <form id="form" novalidate>
  <div class="f" data-m="signup"><label for="name">Nama</label><input id="name" autocomplete="name"></div>
  <div class="f" data-m="signup"><label for="handle">Username</label><input id="handle" autocomplete="username" autocapitalize="none" placeholder="mis. yoga.santoso"></div>
  <div class="f" data-m="signup"><label for="email">Email</label><input id="email" type="email" autocomplete="email"></div>
  <div class="f" data-m="login"><label for="identifier">Username atau email</label><input id="identifier" autocomplete="username" autocapitalize="none"></div>
  <div class="f"><label for="password">Kata sandi</label>
   <div class="pw"><input id="password" type="password" autocomplete="current-password"><button type="button" id="eye">Lihat</button></div></div>
  <div class="err" id="err" role="alert"></div>
  <button class="go" id="go" type="submit"></button>
 </form>
 <p class="hint" id="hint"></p>
</section>
</main>
<script>
const $=id=>document.getElementById(id);let mode="{{ mode }}";
function setMode(m){mode=m;
 $("t-login").setAttribute("aria-selected",m==="login");$("t-signup").setAttribute("aria-selected",m==="signup");
 document.querySelectorAll("[data-m]").forEach(e=>e.hidden=e.dataset.m!==m);
 $("password").autocomplete=m==="login"?"current-password":"new-password";
 $("go").textContent=m==="login"?"Masuk":"Buat akun";
 $("hint").textContent=m==="login"?"Akun demo: yoga_santoso_130 / credo123":"Kata sandi minimal 8 karakter.";
 $("err").textContent="";document.querySelectorAll("input").forEach(i=>i.removeAttribute("aria-invalid"));
 history.replaceState(null,"",m==="signup"?"/auth?mode=signup":"/auth")}
$("t-login").onclick=()=>setMode("login");$("t-signup").onclick=()=>setMode("signup");
$("eye").onclick=()=>{const p=$("password"),s=p.type==="password";p.type=s?"text":"password";$("eye").textContent=s?"Sembunyikan":"Lihat"};
$("form").onsubmit=async e=>{e.preventDefault();
 const b={password:$("password").value};
 (mode==="login"?["identifier"]:["name","handle","email"]).forEach(k=>b[k]=$(k).value);
 $("go").disabled=true;$("err").textContent="";
 try{const r=await fetch("/api/auth/"+mode,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});
  const d=await r.json();
  if(r.ok){location.href=d.next;return}
  $("err").textContent=d.error||"Terjadi kesalahan.";
  if(d.field&&$(d.field)){$(d.field).setAttribute("aria-invalid","true");$(d.field).focus()}
 }catch{$("err").textContent="Tidak bisa terhubung ke server. Periksa koneksimu."}
 $("go").disabled=false};
setMode(mode);
</script></body></html>
"""

#!/usr/bin/env python3
"""
credo* Reels Studio — Reusable Multi-Episode 9:16 Editorial Video + Gemini Voice Over Pipeline.

Usage:
  python render_episode.py episodes/ep01_telat_10_tahun.json
  python render_episode.py episodes/ep02_jack_of_all_trades.json --voice Charon
  python render_episode.py episodes/ep01_telat_10_tahun.json --refresh-vo
  python render_episode.py episodes/ep01_telat_10_tahun.json --no-vo

Features:
  - 100% Meta Reels Safe Zone compliance (Top >=270px, Bottom <=1250px, Left/Right >=65px)
  - credo* Brand Identity locked in (Bricolage Grotesque, Plus Jakarta Sans, JetBrains Mono, #A74B31, #FAF6EF)
  - Studio Indonesian Voice Over via Gemini 3.8 Flash TTS (cached per beat by text hash)
  - Exact millisecond beat-to-VO timing sync + warm lo-fi Rhodes bed with smooth auto-ducking
  - Auto-fitting headline/body typography so text never overflows safe zones
  - Automatic safe-zone proof PNG + ready-to-copy caption TXT output
"""

import argparse
import base64
import hashlib
import json
import math
import os
import subprocess
import time
import wave
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

STUDIO_DIR = Path(__file__).resolve().parent
ASSETS_DIR = STUDIO_DIR / "assets"
OUTPUT_DIR = STUDIO_DIR / "output"

BASE_ART = ASSETS_DIR / "risograph_desk_base.jpg"
FONT_BRIC = ASSETS_DIR / "BricolageGrotesque-ExtraBold.ttf"
FONT_PJS = ASSETS_DIR / "PlusJakartaSans.ttf"
FONT_MONO = ASSETS_DIR / "JetBrainsMono.ttf"

FPS = 30
SR = 48000
OUT_W, OUT_H = 1080, 1920
MAX_SAFE_TEXT_W = 860  # strictly inside x: 110..970 (Meta safe zone is 65..1015)

# credo* Editorial Risograph Palettes (Light Cream + Obsidian Night Mode)
C_INK = (35, 31, 32)         # #231F20 soft charcoal ink
C_MUTED = (92, 82, 76)       # warm muted charcoal
C_TERRA = (167, 75, 49)      # #A74B31 credo* terracotta
C_LINE = (220, 206, 196)     # subtle editorial hairline
C_WHITE = (255, 255, 255)

THEMES = {
    "light": {
        "dark": False,
        "bg": (250, 246, 239),
        "ink": C_INK,
        "muted": C_MUTED,
        "accent": C_TERRA,
        "cta_bg": C_TERRA,
        "line": C_LINE,
        "pill_bg": (244, 235, 229),
        "pill_border": (215, 180, 165),
        "pill_fg": C_TERRA,
    },
    "dark": {
        "dark": True,
        "bg": (20, 19, 21),          # #141315 warm obsidian charcoal paper
        "ink": (245, 239, 230),      # #F5EFE6 warm editorial ivory
        "muted": (176, 166, 158),    # #B0A69E soft warm stone
        "accent": (223, 123, 94),    # #DF7B5E luminous warm terracotta
        "cta_bg": C_TERRA,           # #A74B31 brand terracotta button
        "line": (48, 44, 46),        # subtle obsidian hairline
        "pill_bg": (32, 26, 25),
        "pill_border": (122, 62, 46),
        "pill_fg": (223, 123, 94),
    },
}

DEFAULT_VOICE = "Charon"
DEFAULT_VO_SPEED = 1.18
DEFAULT_VOICE_STYLE = (
    "warm, clear, slightly brisk conversational young Indonesian male founder storytelling for Instagram Reels, "
    "natural engaging tempo without long pauses, natural Indonesian pronunciation, "
    "clean studio podcast mic tone, sincere and grounded"
)

CREDO_RISOGRAPH_STYLE_PREFIX = (
    "Minimalist flat 2D hand-drawn risograph editorial illustration (The New Yorker / Monocle indie magazine style), "
    "4:3 landscape vignette centered on a pure warm cream textured paper background (#FAF6EF) with generous empty cream margins on all sides. "
    "Limited palette: warm cream paper (#FAF6EF), earthy terracotta (#A74B31), soft charcoal ink outlines (#231F20), muted warm tan. "
    "Consistent character: young Indonesian man (age 21-27), messy dark hair, wearing a loose casual terracotta (#A74B31) overshirt over an off-white crew-neck tee and dark charcoal pants. "
    "Very simple, airy, uncluttered, organic flat shading, fine ink lines. "
    "STRICT: Absolutely NO text, NO words, NO letters, NO numbers, NO watermarks, NO 3D, NO border frame. Scene: "
)


def load_gemini_api_key() -> str:
    env_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if env_key and not env_key.startswith("ISI_"):
        return env_key
    candidates = [
        STUDIO_DIR / ".env",
        STUDIO_DIR.parent / ".env",
        STUDIO_DIR.parent.parent / ".env",
        STUDIO_DIR.parent.parent / "01-app" / "local-dev" / ".env",
        STUDIO_DIR.parent.parent / "01-app" / "web-production" / "api" / ".env",
        STUDIO_DIR.parent / "hostinger-public-html" / "api" / ".env",
    ]
    for p in candidates:
        if p.exists():
            for line in p.read_text(encoding="utf-8", errors="ignore").splitlines():
                s = line.strip()
                if s.startswith("GEMINI_API_KEY="):
                    val = s.split("=", 1)[1].strip().strip('"').strip("'")
                    if val and not val.startswith("ISI_"):
                        return val
    return ""


def load_font(path: Path, size: int, weight: int | None = None) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(path), size)
    if weight is not None:
        try:
            f.set_variation_by_axes([weight])
        except Exception:
            pass
    return f


def fit_font(dr: ImageDraw.ImageDraw, text: str, path: Path, max_size: int, min_size: int, weight: int | None = None) -> ImageFont.FreeTypeFont:
    """Auto-fit font size so text never exceeds MAX_SAFE_TEXT_W inside Reels Safe Zone."""
    for sz in range(max_size, min_size - 1, -2):
        f = load_font(path, sz, weight)
        bb = dr.textbbox((0, 0), text, font=f)
        if (bb[2] - bb[0]) <= MAX_SAFE_TEXT_W:
            return f
    return load_font(path, min_size, weight)


def read_wav_as_48k_mono(path: Path, speed: float = 1.0) -> np.ndarray:
    """Decode any WAV/MP3 via FFmpeg into float64 mono 48kHz array with clean podcast EQ & optional pitch-safe speed."""
    speed = max(0.75, min(1.50, float(speed or 1.0)))
    af = "highpass=f=75,lowpass=f=13500,acompressor=threshold=-18dB:ratio=2.5:attack=8:release=120"
    if abs(speed - 1.0) > 0.01:
        af = f"{af},atempo={speed:.3f}"
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-i", str(path),
        "-af", af,
        "-ac", "1", "-ar", str(SR),
        "-f", "s16le", "-",
    ]
    out = subprocess.check_output(cmd)
    samples = np.frombuffer(out, dtype=np.int16).astype(np.float64) / 32768.0
    return samples


def box_smooth(arr: np.ndarray, win: int) -> np.ndarray:
    """Fast O(N) moving-average filter using cumulative sum (avoids slow O(N*M) direct convolve)."""
    win = max(1, int(win))
    if win <= 1 or len(arr) == 0:
        return arr.copy()
    pad_l = win // 2
    pad_r = win - 1 - pad_l
    padded = np.pad(arr, (pad_l, pad_r), mode="edge")
    cs = np.empty(len(padded) + 1, dtype=np.float64)
    cs[0] = 0.0
    np.cumsum(padded, out=cs[1:])
    return (cs[win:] - cs[:-win]) / float(win)


def trim_silence(samples: np.ndarray, thresh: float = 0.010, lead_sec: float = 0.06, tail_sec: float = 0.14) -> np.ndarray:
    if len(samples) == 0:
        return samples
    win = max(1, int(0.010 * SR))
    energy = box_smooth(samples * samples, win)
    rms = np.sqrt(np.maximum(energy, 0.0))
    active = np.where(rms > thresh)[0]
    if len(active) == 0:
        return samples
    i0 = max(0, int(active[0]) - int(lead_sec * SR))
    i1 = min(len(samples), int(active[-1]) + int(tail_sec * SR))
    trimmed = samples[i0:i1].copy()
    # Micro 12ms fade edges to prevent clicks
    fade = min(int(0.012 * SR), len(trimmed) // 4)
    if fade > 0:
        ramp = np.linspace(0.0, 1.0, fade)
        trimmed[:fade] *= ramp
        trimmed[-fade:] *= ramp[::-1]
    return trimmed


_TTS_EXHAUSTED_MODELS: set[str] = set()


def generate_beat_vo_gemini(
    vo_text: str,
    voice: str,
    voice_style: str,
    cache_dir: Path,
    beat_idx: int,
    api_key: str,
    refresh: bool = False,
) -> Path:
    """Generate (or reuse cached) Indonesian studio VO WAV via Gemini 3.8 Flash TTS (with fail-fast Lite fallback)."""
    cache_dir.mkdir(parents=True, exist_ok=True)
    digest = hashlib.sha256(f"{voice}|{voice_style}|{vo_text}".encode("utf-8")).hexdigest()[:12]
    wav_path = cache_dir / f"beat_{beat_idx + 1:02d}_{digest}.wav"
    if wav_path.exists() and wav_path.stat().st_size > 1024 and not refresh:
        print(f"  [VO beat {beat_idx + 1}] using cache: {wav_path.name}", flush=True)
        return wav_path

    from google import genai
    client = genai.Client(
        api_key=api_key,
        http_options={"api_version": "v1beta", "timeout": 45000, "retry_options": {"attempts": 1}},
    )
    last_err = None
    for model_name in ("gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"):
        if model_name in _TTS_EXHAUSTED_MODELS:
            continue
        for attempt in range(2):
            try:
                print(f"  [VO beat {beat_idx + 1}] generating via {model_name} (voice={voice})...", flush=True)
                inter = client.interactions.create(
                    model=model_name,
                    input=[{
                        "type": "user_input",
                        "content": [{
                            "type": "text",
                            "text": vo_text,
                            "annotations": [{
                                "type": "speech_metadata",
                                "style": voice_style,
                            }],
                        }],
                    }],
                    response_format={"type": "audio"},
                    generation_config={"speech_config": [{"voice": voice}]},
                    timeout=45.0,
                )
                raw = base64.b64decode(inter.output_audio.data)
                wav_path.write_bytes(raw)
                return wav_path
            except Exception as exc:
                last_err = exc
                err_str = str(exc)
                print(f"  [VO beat {beat_idx + 1}] {model_name} error: {type(exc).__name__}: {err_str[:140]}", flush=True)
                if "429" in err_str or "RateLimitError" in type(exc).__name__ or "too_many_requests" in err_str:
                    _TTS_EXHAUSTED_MODELS.add(model_name)
                    break  # Fail fast immediately to fallback model!
                time.sleep(1.5)

    # Tier 3/4 fallback: Gemini 2.5 Preview TTS via generate_content (same Charon voice, separate Free Tier quota)
    from google.genai import types as gtypes
    for model_name in ("gemini-2.5-flash-preview-tts", "gemini-2.5-pro-preview-tts"):
        if model_name in _TTS_EXHAUSTED_MODELS:
            continue
        for attempt in range(2):
            try:
                print(f"  [VO beat {beat_idx + 1}] generating via {model_name} (voice={voice})...", flush=True)
                prompt = f"Speak with this style ({voice_style}): {vo_text}"
                resp = client.models.generate_content(
                    model=model_name,
                    contents=prompt,
                    config=gtypes.GenerateContentConfig(
                        response_modalities=["AUDIO"],
                        speech_config=gtypes.SpeechConfig(
                            voice_config=gtypes.VoiceConfig(
                                prebuilt_voice_config=gtypes.PrebuiltVoiceConfig(voice_name=voice)
                            )
                        ),
                    ),
                )
                part = resp.candidates[0].content.parts[0]
                pcm = part.inline_data.data
                with wave.open(str(wav_path), "wb") as wf:
                    wf.setnchannels(1)
                    wf.setsampwidth(2)
                    wf.setframerate(24000)
                    wf.writeframes(pcm)
                return wav_path
            except Exception as exc:
                last_err = exc
                err_str = str(exc)
                print(f"  [VO beat {beat_idx + 1}] {model_name} error: {type(exc).__name__}: {err_str[:140]}", flush=True)
                if "429" in err_str or "RESOURCE_EXHAUSTED" in err_str or "too_many_requests" in err_str:
                    _TTS_EXHAUSTED_MODELS.add(model_name)
                    break
                time.sleep(1.5)
    raise RuntimeError(f"Failed generating VO for beat {beat_idx + 1}: {last_err}")


def build_lofi_bed(duration: float, sr: int = SR) -> tuple[np.ndarray, np.ndarray]:
    """Generate warm indie 4-chord Rhodes lo-fi stereo bed for any episode duration."""
    n = int(round(duration * sr))
    t = np.linspace(0, duration, n, endpoint=False)
    chord_cycle = [
        [174.61, 220.00, 261.63, 329.63, 392.00],  # Fmaj9
        [164.81, 196.00, 246.94, 293.66, 392.00],  # Em7(add11)
        [146.83, 220.00, 261.63, 329.63, 349.23],  # Dm9
        [130.81, 196.00, 246.94, 293.66, 329.63],  # Cmaj9
    ]
    bar_len = 5.0
    left = np.zeros(n, dtype=np.float64)
    right = np.zeros(n, dtype=np.float64)
    flutter = 1.0 + 0.0010 * np.sin(2.0 * np.pi * 0.30 * t) + 0.0004 * np.sin(2.0 * np.pi * 1.8 * t)

    bar_idx = 0
    pos_sec = 0.0
    while pos_sec < duration:
        end_sec = min(duration, pos_sec + bar_len)
        freqs = chord_cycle[bar_idx % len(chord_cycle)]
        mask = (t >= pos_sec) & (t < end_sec)
        lt = t[mask] - pos_sec
        cdur = max(0.25, end_sec - pos_sec)
        env = (1.0 - np.exp(-lt / 0.16)) * np.exp(-lt / 4.4) * (1.0 - np.exp(-(cdur - lt) / 0.22))
        for idx, f in enumerate(freqs):
            phase = 2.0 * np.pi * f * np.cumsum(flutter[mask]) / sr
            tone = (
                0.78 * np.sin(phase)
                + 0.15 * np.sin(2.0 * phase) * np.exp(-lt / 1.4)
                + 0.04 * np.sin(3.0 * phase) * np.exp(-lt / 0.7)
            )
            pan = 0.5 + 0.20 * math.sin(idx * 1.4 - 0.8)
            left[mask] += tone * env * (1.0 - pan) * 0.14
            right[mask] += tone * env * pan * 0.14
        pos_sec += bar_len
        bar_idx += 1

    # Soft sparse melodic drops every ~2.2s
    melody_pool = [523.25, 659.25, 587.33, 493.88, 440.00, 587.33, 523.25]
    m_pos = 0.8
    m_i = 0
    while m_pos < duration - 0.6:
        freq = melody_pool[m_i % len(melody_pool)]
        mask = (t >= m_pos) & (t < min(duration, m_pos + 2.2))
        nt = t[mask] - m_pos
        nenv = (1.0 - np.exp(-nt / 0.03)) * np.exp(-nt / 0.90)
        sig = (0.85 * np.sin(2.0 * np.pi * freq * nt) + 0.14 * np.sin(4.0 * np.pi * freq * nt) * np.exp(-nt / 0.3)) * nenv * 0.06
        left[mask] += sig * 0.58
        right[mask] += sig * 0.42
        m_pos += 2.25
        m_i += 1

    rng = np.random.default_rng(108)
    hush = rng.normal(0.0, 0.0016, n)
    hush_lp = box_smooth(hush, 18)
    left += hush_lp
    right += np.roll(hush_lp, 40)

    # Smooth start/end fade
    fade_in = min(int(0.25 * sr), n // 6)
    fade_out = min(int(0.60 * sr), n // 5)
    left[:fade_in] *= np.linspace(0.0, 1.0, fade_in)
    right[:fade_in] *= np.linspace(0.0, 1.0, fade_in)
    left[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)
    right[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)

    peak = max(np.max(np.abs(left)), np.max(np.abs(right)), 1e-6)
    return left / peak, right / peak


def mix_audio_with_ducking(
    beat_wavs: list[np.ndarray | None],
    timeline: list[dict],
    total_dur: float,
    out_wav: Path,
    has_vo: bool,
):
    """Mix studio VO + warm lo-fi bed with smooth automatic music ducking under speech."""
    n = int(round(total_dur * SR))
    vo_track = np.zeros(n, dtype=np.float64)
    speech_gate = np.zeros(n, dtype=np.float64)

    for seg, wav_arr in zip(timeline, beat_wavs):
        if wav_arr is None or len(wav_arr) == 0:
            continue
        # Normalize each beat VO to consistent warm broadcast RMS (~0.18)
        rms = math.sqrt(float(np.mean(wav_arr * wav_arr)) + 1e-12)
        norm_vo = wav_arr * (0.18 / max(rms, 0.02))
        norm_vo = np.clip(norm_vo, -0.88, 0.88)

        start_idx = int(round(seg["vo_start"] * SR))
        end_idx = min(n, start_idx + len(norm_vo))
        usable = max(0, end_idx - start_idx)
        if usable > 0:
            vo_track[start_idx:end_idx] += norm_vo[:usable]
            speech_gate[start_idx:end_idx] = 1.0

    bg_l, bg_r = build_lofi_bed(total_dur, SR)

    if has_vo:
        # Smooth ducking envelope (350ms soft transition via O(N) box_smooth): 0.17 under speech, 0.33 during pauses/CTA
        win = int(0.35 * SR)
        smooth_gate = box_smooth(speech_gate, win)
        duck = 0.33 - 0.16 * np.clip(smooth_gate, 0.0, 1.0)
        mix_l = vo_track * 0.96 + bg_l * duck
        mix_r = vo_track * 0.96 + bg_r * duck
    else:
        mix_l = bg_l * 0.44
        mix_r = bg_r * 0.44

    # Soft limiter to prevent any peak clipping
    peak = max(float(np.max(np.abs(mix_l))), float(np.max(np.abs(mix_r))), 1e-6)
    if peak > 0.92:
        gain = 0.92 / peak
        mix_l *= gain
        mix_r *= gain

    stereo = np.stack([mix_l, mix_r], axis=1)
    pcm = np.clip(stereo * 32767.0, -32767, 32767).astype(np.int16)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def extract_icon_sprite(base_arr: np.ndarray, bg_rgb: np.ndarray, box: tuple[int, int, int, int], pad: int = 3):
    x0, y0, x1, y1 = box
    h, w, _ = base_arr.shape
    cx0, cy0 = max(0, x0 - pad), max(0, y0 - pad)
    cx1, cy1 = min(w, x1 + pad), min(h, y1 + pad)
    crop = base_arr[cy0:cy1, cx0:cx1].copy()

    dist = np.linalg.norm(crop.astype(np.float32) - bg_rgb.astype(np.float32), axis=2)
    ch, cw = dist.shape
    is_paper = dist < 16.0
    exterior = np.zeros((ch, cw), dtype=bool)
    stack = []
    for x in range(cw):
        if is_paper[0, x]:
            exterior[0, x] = True
            stack.append((0, x))
        if is_paper[ch - 1, x]:
            exterior[ch - 1, x] = True
            stack.append((ch - 1, x))
    for y in range(ch):
        if is_paper[y, 0] and not exterior[y, 0]:
            exterior[y, 0] = True
            stack.append((y, 0))
        if is_paper[y, cw - 1] and not exterior[y, cw - 1]:
            exterior[y, cw - 1] = True
            stack.append((y, cw - 1))

    while stack:
        yy, xx = stack.pop()
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            ny, nx = yy + dy, xx + dx
            if 0 <= ny < ch and 0 <= nx < cw and not exterior[ny, nx] and is_paper[ny, nx]:
                exterior[ny, nx] = True
                stack.append((ny, nx))

    alpha = np.where(exterior, 0, 255).astype(np.uint8)
    alpha_img = Image.fromarray(alpha, mode="L").filter(ImageFilter.GaussianBlur(radius=0.55))
    a_np = np.array(alpha_img)
    a_np[~exterior] = np.maximum(a_np[~exterior], 245)
    return Image.fromarray(np.dstack([crop, a_np]), mode="RGBA"), (cx0, cy0, cx1, cy1), ~exterior


def patch_canvas_with_paper(base_arr: np.ndarray, paper_tile: np.ndarray, box: tuple[int, int, int, int], mask: np.ndarray):
    x0, y0, x1, y1 = box
    bh, bw = y1 - y0, x1 - x0
    ph, pw, _ = paper_tile.shape
    py = (y0 * 7) % max(1, ph - bh)
    px = (x0 * 11) % max(1, pw - bw)
    patch = paper_tile[py:py + bh, px:px + bw].copy()

    m_img = Image.fromarray((mask.astype(np.uint8) * 255), mode="L").filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
    blend = (np.array(m_img).astype(np.float32) / 255.0)[:, :, None]
    region = base_arr[y0:y1, x0:x1].astype(np.float32)
    base_arr[y0:y1, x0:x1] = np.clip(region * (1.0 - blend) + patch.astype(np.float32) * blend, 0, 255).astype(np.uint8)


def draw_blink_overlay(frame_img: Image.Image, blink_amt: float, skin_rgb: tuple[int, int, int]):
    if blink_amt <= 0.05:
        return
    overlay = Image.new("RGBA", frame_img.size, (0, 0, 0, 0))
    dr = ImageDraw.Draw(overlay)
    a_skin = int(min(255, 255 * blink_amt))
    a_ink = int(min(255, 235 * max(0.0, (blink_amt - 0.35) / 0.65)))
    ink = (46, 37, 33, a_ink)
    skin = (skin_rgb[0], skin_rgb[1], skin_rgb[2], a_skin)
    for ex, ey, rx, ry in ((404.0, 860.5, 6.2, 8.2), (439.5, 866.5, 6.0, 8.2)):
        dr.ellipse([ex - rx, ey - ry, ex + rx, ey + ry], fill=skin)
        if a_ink > 15:
            dr.arc([ex - rx - 0.5, ey - 3.5, ex + rx + 0.5, ey + 4.5], start=15, end=165, fill=ink, width=2)
    frame_img.alpha_composite(overlay)


def draw_coffee_steam(frame_img: Image.Image, cup_cx: float, cup_top_y: float, phase: float):
    overlay = Image.new("RGBA", frame_img.size, (0, 0, 0, 0))
    dr = ImageDraw.Draw(overlay)
    for idx, x_off in enumerate((-7.0, 4.0)):
        p = (phase + idx * 0.5) % 1.0
        alpha = int(105 * math.sin(math.pi * p))
        if alpha < 8:
            continue
        pts = []
        base_y = cup_top_y - 3.0 - p * 18.0
        for step in range(9):
            u = step / 8.0
            yy = base_y - u * 16.0
            xx = cup_cx + x_off + math.sin(u * 4.2 + phase * 2.0 * math.pi + idx * 1.6) * 2.6
            pts.append((xx, yy))
        dr.line(pts, fill=(82, 70, 62, alpha), width=2, joint="curve")
    frame_img.alpha_composite(overlay)


def build_paper_canvas(paper_tile: np.ndarray, out_w: int, out_h: int) -> np.ndarray:
    tile_h = np.concatenate([paper_tile, paper_tile[:, ::-1, :]], axis=1)
    tile_full = np.concatenate([tile_h, tile_h[::-1, :, :]], axis=0)
    th, tw, _ = tile_full.shape
    return np.tile(tile_full, (math.ceil(out_h / th), math.ceil(out_w / tw), 1))[:out_h, :out_w, :].copy()


def draw_brand_header_static(canvas: Image.Image, episode_code: str, pill_label: str, theme: dict | None = None):
    """Draw refined credo* editorial masthead STRICTLY inside Green Safe Zone (y: 282..344) with generous breathing room."""
    th = theme or THEMES["light"]
    overlay = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    dr = ImageDraw.Draw(overlay)

    dr.rectangle([0, 0, OUT_W, 6], fill=th["cta_bg"] + (255,))

    f_logo = load_font(FONT_BRIC, 46)
    lx, ly = 96, 282
    dr.text((lx, ly), "credo", font=f_logo, fill=th["ink"] + (255,))
    bb = dr.textbbox((lx, ly), "credo", font=f_logo)
    dr.text((bb[2] + 1, ly - 1), "*", font=f_logo, fill=th["accent"] + (255,))

    # Subtle minimal right pill (strictly inside x <= 984)
    f_pill = load_font(FONT_MONO, 15, 700)
    full_pill = f"{episode_code} · {pill_label}" if episode_code else pill_label
    pb = dr.textbbox((0, 0), full_pill, font=f_pill)
    pw = (pb[2] - pb[0]) + 30
    ph = 34
    px1 = 984
    px0 = px1 - pw
    py0 = 294
    dr.rounded_rectangle([px0, py0, px1, py0 + ph], radius=17, fill=th["pill_bg"] + (255,), outline=th["pill_border"] + (255,), width=2)
    tx = px0 + (pw - (pb[2] - pb[0])) / 2.0 - pb[0]
    ty = py0 + (ph - (pb[3] - pb[1])) / 2.0 - pb[1]
    dr.text((tx, ty), full_pill, font=f_pill, fill=th["pill_fg"] + (255,))

    dr.line([(96, 348), (984, 348)], fill=th["line"] + (200,), width=2)
    canvas.alpha_composite(overlay)


def draw_centered_text(dr: ImageDraw.ImageDraw, y: float, text: str, font: ImageFont.FreeTypeFont, color: tuple, x_center: float = 540.0):
    bb = dr.textbbox((0, 0), text, font=font)
    tw = bb[2] - bb[0]
    dr.text((x_center - tw / 2.0 - bb[0], y), text, font=font, fill=color)


def ease_out_cubic(x: float) -> float:
    x = max(0.0, min(1.0, x))
    return 1.0 - (1.0 - x) ** 3


def beat_alpha_and_dy(t: float, t0: float, t1: float, is_last: bool):
    fade_in = 0.34
    fade_out = 0.25 if is_last else 0.30
    if t < t0 or t > t1:
        return 0.0, 0.0
    if t < t0 + fade_in:
        p = ease_out_cubic((t - t0) / fade_in)
        return p, (1.0 - p) * 14.0
    if not is_last and t > t1 - fade_out:
        p = max(0.0, (t1 - t) / fade_out)
        return p, -(1.0 - p) * 8.0
    return 1.0, 0.0


def split_vo_caption_chunks(vo_text: str, max_words: int = 5, max_chars: int = 34) -> list[str]:
    """Split Indonesian VO sentence into punchy 3-5 word kinetic subtitle chunks for IG Reels retention."""
    words = str(vo_text or "").replace("—", " ").replace("...", " ").split()
    if not words:
        return []
    chunks: list[str] = []
    cur: list[str] = []
    for w in words:
        cand = " ".join(cur + [w])
        should_break = False
        if cur and (len(cur) >= max_words or len(cand) > max_chars):
            should_break = True
        if should_break:
            chunks.append(" ".join(cur))
            cur = [w]
        else:
            cur.append(w)
        # Natural punctuation break if chunk already has >= 3 words
        if len(cur) >= 3 and w[-1:] in ".,?!:;":
            chunks.append(" ".join(cur))
            cur = []
    if cur:
        if len(cur) == 1 and chunks and len(chunks[-1]) + len(cur[0]) + 1 <= max_chars + 6:
            chunks[-1] = chunks[-1] + " " + cur[0]
        else:
            chunks.append(" ".join(cur))
    return chunks


def prefit_beat_fonts(beats: list[dict], fast_cut: bool = False) -> list[dict]:
    """Pre-compute auto-fitted fonts once per beat for crisp speed & zero safe-zone overflow."""
    dummy = Image.new("RGBA", (OUT_W, OUT_H))
    dr = ImageDraw.Draw(dummy)
    fitted = []
    for idx, b in enumerate(beats):
        total = len(beats)
        eyebrow = b.get("eyebrow", "")
        eb_text = eyebrow if eyebrow else f"{idx + 1:02d} / {total:02d}"
        h1 = b.get("headline_line1", "")
        h2 = b.get("headline_line2", "")
        body1 = b.get("body_line1", "")
        body2 = b.get("body_line2", "")
        cta = b.get("cta", "")

        # Airy editorial headline sizing — generous negative space, never wordy
        h_max = 55 if (fast_cut and idx == 0) else (50 if fast_cut else 49)
        h_min = 36 if fast_cut else 36
        f_h1 = fit_font(dr, h1, FONT_BRIC, h_max, h_min) if h1 else load_font(FONT_BRIC, h_max)
        f_h2 = fit_font(dr, h2, FONT_BRIC, h_max, h_min) if h2 else f_h1
        h_sz = min(f_h1.size, f_h2.size)
        f_h = load_font(FONT_BRIC, h_sz)

        f_b1 = fit_font(dr, body1, FONT_PJS, 22, 17, 500) if body1 else load_font(FONT_PJS, 22, 500)
        f_b2 = fit_font(dr, body2, FONT_PJS, 22, 17, 500) if body2 else f_b1
        b_sz = min(f_b1.size, f_b2.size)
        f_b = load_font(FONT_PJS, b_sz, 500)

        vo_txt = str(b.get("vo_text") or "").strip()
        cap_chunks = split_vo_caption_chunks(vo_txt) if fast_cut else []
        f_cap = load_font(FONT_PJS, 28, 700) if fast_cut else None

        fitted.append({
            "eb_text": eb_text,
            "f_eb": fit_font(dr, eb_text, FONT_MONO, 16, 13, 700) if eb_text else load_font(FONT_MONO, 15, 700),
            "h1": h1,
            "h2": h2,
            "f_h": f_h,
            "body1": body1,
            "body2": body2,
            "f_b": f_b,
            "cta": cta,
            "f_cta": fit_font(dr, cta, FONT_PJS, 26, 20, 700) if cta else None,
            "cap_chunks": cap_chunks,
            "f_cap": f_cap,
        })
    return fitted


def draw_beats_overlay_fastcut(
    canvas: Image.Image,
    t: float,
    u: float,
    timeline: list[dict],
    fitted_beats: list[dict],
    ep_code: str,
    pill_label: str,
    theme: dict | None = None,
):
    """IG Reels Fast-Cut overlay: ZERO logo in first beats, staggered kinetic hook, timed caption pills, subtle brand reveal on final beat."""
    th = theme or THEMES["light"]
    is_dark = bool(th.get("dark"))
    overlay = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    dr = ImageDraw.Draw(overlay)

    # Top thin edge bar + clean minimal progress rail at y=280 (strictly inside y>=270)
    dr.rectangle([0, 0, OUT_W, 6], fill=th["cta_bg"] + (255,))
    dr.line([(96, 282), (984, 282)], fill=th["line"] + (180,), width=3)
    prog_x = 96 + int((984 - 96) * u)
    dr.line([(96, 282), (max(106, prog_x), 282)], fill=th["accent"] + (255,), width=4)

    n = len(timeline)
    for i, (seg, fb) in enumerate(zip(timeline, fitted_beats)):
        t0, t1 = seg["start"], seg["end"]
        if t < t0 or t > t1:
            continue
        is_first = (i == 0)
        is_last = (i == n - 1)
        lt = t - t0
        rem = t1 - t
        fade_out = 1.0 if is_last else min(1.0, max(0.0, rem / 0.16))

        # Stealth brand reveal ONLY on final beat (zero ad-vibe on hook!)
        top_offset = 0
        if is_last:
            ba = ease_out_cubic(min(1.0, lt / 0.28))
            BA = int(255 * ba)
            f_logo = load_font(FONT_BRIC, 44)
            lx, ly = 96, 298
            dr.text((lx, ly), "credo", font=f_logo, fill=th["ink"] + (BA,))
            bb = dr.textbbox((lx, ly), "credo", font=f_logo)
            dr.text((bb[2] + 1, ly - 1), "*", font=f_logo, fill=th["accent"] + (BA,))

            f_pill = load_font(FONT_MONO, 16, 700)
            b_txt = "CREDO.WEB.ID"
            pb = dr.textbbox((0, 0), b_txt, font=f_pill)
            pw = (pb[2] - pb[0]) + 30
            ph = 34
            px1, py0 = 984, 306
            px0 = px1 - pw
            dr.rounded_rectangle([px0, py0, px1, py0 + ph], radius=17, fill=th["pill_bg"] + (BA,), outline=th["pill_border"] + (BA,), width=2)
            dr.text((px0 + (pw - (pb[2] - pb[0])) / 2.0 - pb[0], py0 + (ph - (pb[3] - pb[1])) / 2.0 - pb[1]), b_txt, font=f_pill, fill=th["pill_fg"] + (BA,))
            top_offset = 52

        # Staggered kinetic typography pop-in (snappy 0.16s!)
        y_eb = 304 + top_offset
        y_h1 = 340 + top_offset
        y_h2 = (406 if is_first else 398) + top_offset
        y_b1 = (482 if is_first else 468) + top_offset
        y_b2 = y_b1 + 34

        if fb["eb_text"]:
            p_eb = ease_out_cubic(min(1.0, lt / 0.16)) * fade_out
            draw_centered_text(dr, y_eb + (1.0 - p_eb) * 8.0, fb["eb_text"], fb["f_eb"], th["accent"] + (int(255 * p_eb),))

        if fb["h1"]:
            p_h1 = ease_out_cubic(min(1.0, lt / 0.16)) * fade_out
            draw_centered_text(dr, y_h1 + (1.0 - p_h1) * 14.0, fb["h1"], fb["f_h"], th["ink"] + (int(255 * p_h1),))

        if fb["h2"]:
            h2_delay = 0.38 if is_first else 0.22
            if lt >= h2_delay:
                p_h2 = ease_out_cubic(min(1.0, (lt - h2_delay) / 0.16)) * fade_out
                dy2 = (1.0 - p_h2) * 14.0
                draw_centered_text(dr, y_h2 + dy2, fb["h2"], fb["f_h"], th["accent"] + (int(255 * p_h2),))
                # Kinetic accent underline sweep under hook line 2 on Beat 1
                if is_first and p_h2 > 0.25:
                    bb2 = dr.textbbox((0, 0), fb["h2"], font=fb["f_h"])
                    w2 = min(760, (bb2[2] - bb2[0]) * 0.72)
                    sweep = ease_out_cubic(min(1.0, (lt - h2_delay) / 0.35))
                    uw = w2 * sweep
                    uy = y_h2 + (bb2[3] - bb2[1]) + 10 + dy2
                    dr.rounded_rectangle([540 - uw / 2.0, uy, 540 + uw / 2.0, uy + 5], radius=3, fill=th["accent"] + (int(210 * p_h2),))

        body_delay = 0.85 if is_first else 0.45
        if lt >= body_delay:
            p_b = ease_out_cubic(min(1.0, (lt - body_delay) / 0.20)) * fade_out
            AB = int(255 * p_b)
            dyb = (1.0 - p_b) * 10.0
            if fb["cta"]:
                cb = dr.textbbox((0, 0), fb["cta"], font=fb["f_cta"])
                cw = (cb[2] - cb[0]) + 68
                ch = 60
                cx0 = (OUT_W - cw) / 2.0
                cy0 = y_b1 + 4 + dyb
                dr.rounded_rectangle([cx0, cy0, cx0 + cw, cy0 + ch], radius=30, fill=th["cta_bg"] + (AB,))
                dr.text((cx0 + (cw - (cb[2] - cb[0])) / 2.0 - cb[0], cy0 + (ch - (cb[3] - cb[1])) / 2.0 - cb[1]), fb["cta"], font=fb["f_cta"], fill=C_WHITE + (AB,))
            else:
                if fb["body1"]:
                    draw_centered_text(dr, y_b1 + dyb, fb["body1"], fb["f_b"], th["muted"] + (AB,))
                if fb["body2"]:
                    draw_centered_text(dr, y_b2 + dyb, fb["body2"], fb["f_b"], th["muted"] + (AB,))

        # Kinetic Timed Caption Pill synced to VO (strictly inside y=1146..1220 <= 1250 Green Safe Zone!)
        chunks = fb.get("cap_chunks") or []
        if chunks and seg.get("vo_dur", 0.0) > 0.2:
            vo_t0 = seg["vo_start"]
            vo_dur = seg["vo_dur"]
            if t >= vo_t0 - 0.04 and t <= vo_t0 + vo_dur + 0.15:
                weights = [max(4, len(c)) for c in chunks]
                tot_w = float(sum(weights))
                rel = max(0.0, min(vo_dur - 0.001, t - vo_t0))
                acc = 0.0
                active_chunk = chunks[-1]
                chunk_lt = 0.2
                for ch_txt, cw_val in zip(chunks, weights):
                    dur_c = vo_dur * (cw_val / tot_w)
                    if rel < acc + dur_c:
                        active_chunk = ch_txt
                        chunk_lt = rel - acc
                        break
                    acc += dur_c

                p_cap = ease_out_cubic(min(1.0, chunk_lt / 0.12)) * fade_out
                AC = int(255 * p_cap)
                f_cap = fit_font(dr, active_chunk, FONT_PJS, 29, 21, 700)
                cb = dr.textbbox((0, 0), active_chunk, font=f_cap)
                tw = cb[2] - cb[0]
                th_txt = cb[3] - cb[1]
                pw = min(880, tw + 56)
                ph = 64
                px0 = (OUT_W - pw) / 2.0
                py0 = 1154 + (1.0 - p_cap) * 10.0

                pill_fill = (34, 31, 35, int(238 * p_cap)) if is_dark else (35, 32, 30, int(235 * p_cap))
                pill_outline = th["accent"] + (int(220 * p_cap),)
                dr.rounded_rectangle([px0, py0, px0 + pw, py0 + ph], radius=32, fill=pill_fill, outline=pill_outline, width=2)
                tx = px0 + (pw - tw) / 2.0 - cb[0]
                ty = py0 + (ph - th_txt) / 2.0 - cb[1]
                dr.text((tx, ty), active_chunk, font=f_cap, fill=(250, 246, 239, AC))

    canvas.alpha_composite(overlay)


def draw_beats_overlay(canvas: Image.Image, t: float, u: float, timeline: list[dict], fitted_beats: list[dict], theme: dict | None = None):
    """Airy editorial overlay: crisp eyebrow + 2-line punchy headline ONLY (zero wordy body clutter; VO carries the story)."""
    th = theme or THEMES["light"]
    overlay = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    dr = ImageDraw.Draw(overlay)

    prog_x = 96 + int((984 - 96) * u)
    dr.line([(96, 348), (max(106, prog_x), 348)], fill=th["accent"] + (255,), width=3)

    n = len(timeline)
    for i, (seg, fb) in enumerate(zip(timeline, fitted_beats)):
        is_last = (i == n - 1)
        a, dy = beat_alpha_and_dy(t, seg["start"], seg["end"], is_last=is_last)
        if a <= 0.01:
            continue
        A = int(255 * a)
        # Generous editorial whitespace: eyebrow -> headline1 -> headline2 -> huge calm gap above illustration!
        draw_centered_text(dr, 392 + dy, fb["eb_text"], fb["f_eb"], th["accent"] + (A,))
        if fb["h1"]:
            draw_centered_text(dr, 434 + dy, fb["h1"], fb["f_h"], th["ink"] + (A,))
        if fb["h2"]:
            draw_centered_text(dr, 498 + dy, fb["h2"], fb["f_h"], th["accent"] + (A,))

        # Only show CTA pill (if set) or 1 minimal subtle footer line on the final beat — never wordy 2-line body!
        if fb["cta"]:
            cb = dr.textbbox((0, 0), fb["cta"], font=fb["f_cta"])
            cw = (cb[2] - cb[0]) + 68
            ch = 58
            cx0 = (OUT_W - cw) / 2.0
            cy0 = 576 + dy
            dr.rounded_rectangle([cx0, cy0, cx0 + cw, cy0 + ch], radius=29, fill=th["cta_bg"] + (A,))
            tx = cx0 + (cw - (cb[2] - cb[0])) / 2.0 - cb[0]
            ty = cy0 + (ch - (cb[3] - cb[1])) / 2.0 - cb[1]
            dr.text((tx, ty), fb["cta"], font=fb["f_cta"], fill=C_WHITE + (A,))
        elif is_last and fb["body2"]:
            draw_centered_text(dr, 578 + dy, fb["body2"], fb["f_b"], th["muted"] + (int(A * 0.85),))

    canvas.alpha_composite(overlay)


def build_screenshot_showcase_card(
    main_path: Path,
    secondary_path: Path | None = None,
    caption: str = "TAMPILAN ASLI  ·  CREDO.WEB.ID",
    badge_text: str = "",
) -> Image.Image:
    """
    Build a sleek framed credo* editorial app mockup strictly sized for the lower Meta Reels Green Safe Zone
    (box 892 x 564 placed at x=94, y=676 -> bottom y=1240, 100% INSIDE green safe zone y<=1250!).
    """
    BOX_W, BOX_H = 892, 564
    card = Image.new("RGBA", (BOX_W, BOX_H), (0, 0, 0, 0))
    dr = ImageDraw.Draw(card)

    def make_rounded_window(img_path: Path, target_w: int, target_h: int, header_bar: bool, radius: int, border_rgb: tuple):
        src = Image.open(img_path).convert("RGB")
        top_bar_h = 34 if header_bar else 0
        inner_h = target_h - top_bar_h

        # Aspect-preserving cover/contain hybrid (fit width cleanly, anchor top so UI headers stay crisp)
        scale = max(target_w / src.width, inner_h / src.height)
        if src.height > src.width * 1.25:
            # Portrait mobile screen: fit height cleanly
            scale = inner_h / src.height
            nw = int(round(src.width * scale))
            nh = inner_h
            resized = src.resize((nw, nh), Image.Resampling.LANCZOS)
            content = Image.new("RGB", (target_w, inner_h), (16, 16, 19))
            content.paste(resized, ((target_w - nw) // 2, 0))
        else:
            # Landscape / modal screen: fit width or height with cover anchored at top
            scale_w = target_w / src.width
            scale_h = inner_h / src.height
            use_scale = min(scale_w, scale_h) if (src.width / src.height) < 1.15 else max(scale_w, scale_h)
            nw = int(round(src.width * use_scale))
            nh = int(round(src.height * use_scale))
            resized = src.resize((nw, nh), Image.Resampling.LANCZOS)
            content = Image.new("RGB", (target_w, inner_h), (16, 16, 19))
            ox = (target_w - nw) // 2
            oy = 0 if nh >= inner_h else (inner_h - nh) // 2
            content.paste(resized, (ox, oy))

        win = Image.new("RGBA", (target_w, target_h), (18, 18, 22, 255))
        if header_bar:
            wdr = ImageDraw.Draw(win)
            wdr.rectangle([0, 0, target_w, top_bar_h], fill=(24, 23, 27, 255))
            for idx, col in enumerate(((167, 75, 49, 230), (110, 102, 98, 210), (84, 78, 76, 210))):
                cx = 18 + idx * 16
                wdr.ellipse([cx - 4, 13, cx + 4, 21], fill=col)
            f_url = load_font(FONT_MONO, 13, 700)
            url_txt = badge_text or "credo.web.id"
            ub = wdr.textbbox((0, 0), url_txt, font=f_url)
            uw = ub[2] - ub[0]
            wdr.text(((target_w - uw) / 2.0 - ub[0], 9), url_txt, font=f_url, fill=(196, 188, 184, 235))
            wdr.line([(0, top_bar_h - 1), (target_w, top_bar_h - 1)], fill=(45, 42, 46, 255), width=1)
        win.paste(content, (0, top_bar_h))

        # Apply crisp rounded corners mask
        mask = Image.new("L", (target_w, target_h), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, target_w - 1, target_h - 1], radius=radius, fill=255)
        win.putalpha(mask)

        # Subtle crisp hairline border
        bdr = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
        ImageDraw.Draw(bdr).rounded_rectangle([1, 1, target_w - 2, target_h - 2], radius=radius, outline=border_rgb, width=2)
        win.alpha_composite(bdr)
        return win

    def paste_with_shadow(dst: Image.Image, src_rgba: Image.Image, x: int, y: int, blur: int = 16, dy: int = 10, opacity: int = 85):
        sw, sh = src_rgba.size
        pad = blur * 2
        sh_layer = Image.new("RGBA", (sw + pad * 2, sh + pad * 2), (0, 0, 0, 0))
        alpha_ch = src_rgba.split()[3]
        shadow_alpha = alpha_ch.point(lambda p: int(p * (opacity / 255.0)))
        sh_fill = Image.new("RGBA", (sw, sh), (28, 20, 16, 255))
        sh_fill.putalpha(shadow_alpha)
        sh_layer.paste(sh_fill, (pad, pad + dy))
        sh_layer = sh_layer.filter(ImageFilter.GaussianBlur(blur))
        dst.alpha_composite(sh_layer, (x - pad, y - pad))
        dst.alpha_composite(src_rgba, (x, y))

    cap_h = 34 if caption else 0
    avail_h = BOX_H - cap_h - 16

    if secondary_path and secondary_path.exists():
        # Dual editorial layout: main desktop/bento window on left + sleek mobile phone overlay on right!
        main_w, main_h = 656, avail_h - 16
        main_win = make_rounded_window(main_path, main_w, main_h, header_bar=True, radius=22, border_rgb=(167, 75, 49, 130))
        paste_with_shadow(card, main_win, 22, 12, blur=16, dy=10, opacity=75)

        mob_h = avail_h - 4
        mob_w = int(round(mob_h * (374.0 / 844.0)))
        mob_win = make_rounded_window(secondary_path, mob_w, mob_h, header_bar=False, radius=24, border_rgb=(167, 75, 49, 195))
        paste_with_shadow(card, mob_win, BOX_W - mob_w - 22, 6, blur=18, dy=12, opacity=95)
    else:
        # Single centered hero app frame
        src_probe = Image.open(main_path)
        aspect = src_probe.width / max(1, src_probe.height)
        if aspect < 1.12:
            main_h = avail_h - 4
            main_w = min(720, int(round((main_h - 34) * aspect)) + 16)
        else:
            main_w = 790
            main_h = min(avail_h - 4, int(round(main_w / aspect)) + 34)
        main_win = make_rounded_window(main_path, main_w, main_h, header_bar=True, radius=24, border_rgb=(167, 75, 49, 150))
        paste_with_shadow(card, main_win, (BOX_W - main_w) // 2, (avail_h - main_h) // 2 + 6, blur=18, dy=12, opacity=82)

    if caption:
        f_cap = load_font(FONT_MONO, 16, 700)
        cb = dr.textbbox((0, 0), caption, font=f_cap)
        cw = cb[2] - cb[0]
        dr.text(((BOX_W - cw) / 2.0 - cb[0], BOX_H - 26), caption, font=f_cap, fill=C_MUTED + (235,))

    return card


def resolve_asset_path(rel_or_abs: str | None) -> Path | None:
    if not rel_or_abs:
        return None
    p = Path(rel_or_abs)
    if p.is_absolute() and p.exists():
        return p
    cand = STUDIO_DIR / rel_or_abs
    return cand if cand.exists() else None


def generate_beat_illustration_banana(
    scene_prompt: str,
    target_path: Path,
    api_key: str,
    refresh: bool = False,
) -> Path | None:
    """Generate (or reuse cached) per-beat risograph illustration via Gemini Nano Banana."""
    target_path.parent.mkdir(parents=True, exist_ok=True)
    if target_path.exists() and target_path.stat().st_size > 4096 and not refresh:
        return target_path
    if not api_key or not scene_prompt.strip():
        return target_path if target_path.exists() else None

    from google import genai
    client = genai.Client(
        api_key=api_key,
        http_options={"api_version": "v1beta", "timeout": 60000, "retry_options": {"attempts": 1}},
    )
    full_prompt = CREDO_RISOGRAPH_STYLE_PREFIX + scene_prompt.strip()
    for model_name in ("gemini-nano-banana-2.1", "gemini-3.1-flash-image", "gemini-3.1-flash-lite-image"):
        try:
            print(f"  [Art] generating via {model_name} -> {target_path.name}...", flush=True)
            inter = client.interactions.create(
                model=model_name,
                input=full_prompt,
                response_format={"type": "image", "aspect_ratio": "4:3"},
                timeout=60.0,
            )
            if getattr(inter, "output_image", None) and inter.output_image.data:
                target_path.write_bytes(base64.b64decode(inter.output_image.data))
                return target_path
        except Exception as exc:
            print(f"  [Art] {model_name} fallback: {type(exc).__name__}: {str(exc)[:140]}", flush=True)
    return target_path if target_path.exists() else None


def prepare_dark_illustration_source(img_path: Path) -> Image.Image:
    """
    Prepare a Night Mode Nano Banana risograph illustration (luminous ivory/terracotta on dark charcoal):
    auto-crop tightly around the vignette and key the dark charcoal background to smooth transparent alpha
    so it floats seamlessly over the grained obsidian #141315 backdrop with ZERO box seam!
    """
    im = Image.open(img_path).convert("RGB")
    arr = np.array(im, dtype=np.float32)
    h, w, _ = arr.shape

    border_px = np.concatenate([
        arr[:24, :, :].reshape(-1, 3),
        arr[-24:, :, :].reshape(-1, 3),
        arr[:, :24, :].reshape(-1, 3),
        arr[:, -24:, :].reshape(-1, 3),
    ], axis=0)
    src_bg = np.median(border_px, axis=0)

    dist = np.linalg.norm(arr - src_bg[None, None, :], axis=2)
    ys, xs = np.where(dist > 22.0)
    if len(xs) > 100:
        x0, x1 = int(xs.min()), int(xs.max())
        y0, y1 = int(ys.min()), int(ys.max())
        art_w = max(1, x1 - x0)
        art_h = max(1, y1 - y0)
        pad_x = int(art_w * 0.06)
        pad_y = int(art_h * 0.05)
        cx0, cy0 = max(0, x0 - pad_x), max(0, y0 - pad_y)
        cx1, cy1 = min(w, x1 + pad_x), min(h, y1 + pad_y)
        cropped = Image.fromarray(arr[cy0:cy1, cx0:cx1].astype(np.uint8), mode="RGB")
    else:
        cropped = Image.fromarray(arr.astype(np.uint8), mode="RGB")

    CANVAS_W, CANVAS_H = 920, 624
    scale = min((CANVAS_W - 24) / cropped.width, (CANVAS_H - 18) / cropped.height)
    nw = max(1, int(round(cropped.width * scale)))
    nh = max(1, int(round(cropped.height * scale)))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    bg_col = tuple(int(round(c)) for c in src_bg)
    canvas = Image.new("RGB", (CANVAS_W, CANVAS_H), bg_col)
    canvas.paste(resized, ((CANVAS_W - nw) // 2, (CANVAS_H - nh) // 2))

    c_arr = np.array(canvas, dtype=np.float32)
    c_dist = np.linalg.norm(c_arr - src_bg[None, None, :], axis=2)
    # Flood-fill exterior dark background so dark charcoal areas INSIDE the character stay solid!
    ch, cw = c_dist.shape
    is_bg = c_dist < 18.0
    exterior = np.zeros((ch, cw), dtype=bool)
    stack = []
    for x in range(cw):
        if is_bg[0, x]:
            exterior[0, x] = True
            stack.append((0, x))
        if is_bg[ch - 1, x]:
            exterior[ch - 1, x] = True
            stack.append((ch - 1, x))
    for y in range(ch):
        if is_bg[y, 0] and not exterior[y, 0]:
            exterior[y, 0] = True
            stack.append((y, 0))
        if is_bg[y, cw - 1] and not exterior[y, cw - 1]:
            exterior[y, cw - 1] = True
            stack.append((y, cw - 1))
    while stack:
        yy, xx = stack.pop()
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            ny, nx = yy + dy, xx + dx
            if 0 <= ny < ch and 0 <= nx < cw and not exterior[ny, nx] and is_bg[ny, nx]:
                exterior[ny, nx] = True
                stack.append((ny, nx))

    # Smooth feather on exterior boundary + gently key faint exterior halos
    alpha = np.where(exterior, np.clip((c_dist - 8.0) / 14.0, 0.0, 1.0) * 255.0, 255.0).astype(np.uint8)
    alpha_img = Image.fromarray(alpha, mode="L").filter(ImageFilter.GaussianBlur(radius=0.8))
    return Image.fromarray(np.dstack([c_arr.astype(np.uint8), np.array(alpha_img)]), mode="RGBA")


def prepare_custom_illustration_source(img_path: Path, target_bg_rgb: np.ndarray) -> np.ndarray:
    """
    Normalize a custom Nano Banana risograph scene into a pure ink-transmittance array [0..1]
    (paper background = 1.000 so multiply-blending onto the grained #FAF6EF canvas leaves
    ZERO rectangle edge or paper seam), tightly auto-cropped for bold mobile visibility.
    """
    im = Image.open(img_path).convert("RGB")
    arr = np.array(im, dtype=np.float32)
    h, w, _ = arr.shape

    # Measure border paper color accurately (90th percentile avoids accidental stray dots)
    border_px = np.concatenate([
        arr[:24, :, :].reshape(-1, 3),
        arr[-24:, :, :].reshape(-1, 3),
        arr[:, :24, :].reshape(-1, 3),
        arr[:, -24:, :].reshape(-1, 3),
    ], axis=0)
    src_bg = np.percentile(border_px, 65, axis=0)

    # Auto-detect ink/art bounding box tightly so illustrations match Beat 1's strong visual scale
    dist = np.linalg.norm(arr - src_bg[None, None, :], axis=2)
    ys, xs = np.where(dist > 22.0)
    if len(xs) > 100:
        x0, x1 = int(xs.min()), int(xs.max())
        y0, y1 = int(ys.min()), int(ys.max())
        art_w = max(1, x1 - x0)
        art_h = max(1, y1 - y0)
        pad_x = int(art_w * 0.05)
        pad_y = int(art_h * 0.04)
        cx0 = max(0, x0 - pad_x)
        cy0 = max(0, y0 - pad_y)
        cx1 = min(w, x1 + pad_x)
        cy1 = min(h, y1 + pad_y)
        cropped = Image.fromarray(arr[cy0:cy1, cx0:cx1].astype(np.uint8), mode="RGB")
    else:
        cropped = Image.fromarray(arr.astype(np.uint8), mode="RGB")

    # Fit cleanly into oversized 920 x 624 canvas for smooth Ken Burns pan/zoom without clipping
    CANVAS_W, CANVAS_H = 920, 624
    scale = min((CANVAS_W - 24) / cropped.width, (CANVAS_H - 18) / cropped.height)
    nw = max(1, int(round(cropped.width * scale)))
    nh = max(1, int(round(cropped.height * scale)))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    bg_col = tuple(int(round(c)) for c in src_bg)
    canvas = Image.new("RGB", (CANVAS_W, CANVAS_H), bg_col)
    canvas.paste(resized, ((CANVAS_W - nw) // 2, (CANVAS_H - nh) // 2))

    # Convert to ink transmittance [0..1]: anything close to paper becomes pure 1.0 (100% invisible!)
    c_arr = np.array(canvas, dtype=np.float32)
    paper_dist = np.linalg.norm(c_arr - src_bg[None, None, :], axis=2)
    norm = np.clip(c_arr / np.maximum(src_bg[None, None, :], 1.0), 0.0, 1.0)
    # Smoothly fade near-paper noise (dist < 14) directly to 1.0 so paper grain stays 100% native
    ink_weight = np.clip((paper_dist - 6.0) / 10.0, 0.0, 1.0)[:, :, None]
    norm = 1.0 - ink_weight * (1.0 - norm)
    return norm


def multiply_risograph_onto_frame(
    frame_rgba: Image.Image,
    ink_norm_crop: np.ndarray,
    edge_mask: np.ndarray,
    x: int,
    y: int,
    alpha: float,
):
    """Multiply risograph ink transmittance directly onto the grained studio paper frame (zero seam)."""
    ch, cw, _ = ink_norm_crop.shape
    x0 = max(0, x)
    y0 = max(0, y)
    x1 = min(frame_rgba.width, x + cw)
    y1 = min(frame_rgba.height, y + ch)
    if x1 <= x0 or y1 <= y0:
        return
    sx0, sy0 = x0 - x, y0 - y
    sx1, sy1 = sx0 + (x1 - x0), sy0 + (y1 - y0)

    patch = np.array(frame_rgba.crop((x0, y0, x1, y1)), dtype=np.float32)
    ink = ink_norm_crop[sy0:sy1, sx0:sx1, :]
    eff_a = (edge_mask[sy0:sy1, sx0:sx1] * float(alpha))[:, :, None]
    # Multiply RGB channels by ink transmittance weighted by eff_a; keep alpha 255
    patch[:, :, :3] = patch[:, :, :3] * (1.0 - eff_a * (1.0 - ink))
    frame_rgba.paste(Image.fromarray(np.clip(patch, 0, 255).astype(np.uint8), mode="RGBA"), (x0, y0))


def make_soft_edge_mask(width: int, height: int, pad: int = 34) -> np.ndarray:
    iy, ix = np.mgrid[0:height, 0:width].astype(np.float32)
    return (
        np.clip(iy / float(pad), 0.0, 1.0)
        * np.clip((height - 1 - iy) / float(pad), 0.0, 1.0)
        * np.clip(ix / float(pad), 0.0, 1.0)
        * np.clip((width - 1 - ix) / float(pad), 0.0, 1.0)
    )


def save_safezone_proof(frame_rgb: Image.Image, out_path: Path):
    proof = frame_rgb.convert("RGBA")
    ov = Image.new("RGBA", proof.size, (0, 0, 0, 0))
    dr = ImageDraw.Draw(ov)
    RED = (239, 68, 68, 82)
    GREEN_LINE = (22, 163, 74, 220)
    dr.rectangle([0, 0, OUT_W, 270], fill=RED)
    dr.rectangle([0, 1250, OUT_W, OUT_H], fill=RED)
    dr.rectangle([0, 270, 65, 1250], fill=RED)
    dr.rectangle([OUT_W - 65, 270, OUT_W, 1250], fill=RED)
    dr.rectangle([65, 270, OUT_W - 65, 1250], outline=GREEN_LINE, width=4)
    f_lbl = load_font(FONT_MONO, 22, 700)
    dr.text((90, 120), "TOP DANGER ZONE (0-270px / 14%)", font=f_lbl, fill=(140, 20, 20, 230))
    dr.text((90, 1272), "BOTTOM DANGER ZONE (1250-1920px / 35% - Reels Caption & Audio UI)", font=f_lbl, fill=(140, 20, 20, 230))
    proof.alpha_composite(ov)
    proof.convert("RGB").save(out_path)


def render_episode(
    episode_json: Path,
    voice_override: str | None = None,
    speed_override: float | None = None,
    refresh_vo: bool = False,
    refresh_art: bool = False,
    no_vo: bool = False,
    fast_cut_override: bool = False,
):
    ep = json.loads(episode_json.read_text(encoding="utf-8"))
    base_slug = ep.get("slug") or episode_json.stem
    fast_cut = bool(fast_cut_override or ep.get("fast_cut", False))
    slug = f"{base_slug}_fastcut" if (fast_cut and not base_slug.endswith("_fastcut")) else base_slug
    ep_code = ep.get("episode_code", "EP 01")
    pill_label = ep.get("pill_label", "CREDO.WEB.ID")
    theme_name = str(ep.get("theme", "light")).strip().lower()
    theme = THEMES.get(theme_name, THEMES["light"])
    is_dark_theme = bool(theme["dark"])
    voice = voice_override or ep.get("voice") or DEFAULT_VOICE
    default_spd = 1.24 if fast_cut else float(ep.get("vo_speed", DEFAULT_VO_SPEED))
    vo_speed = float(speed_override if speed_override is not None else default_spd)
    voice_style = ep.get("voice_style") or DEFAULT_VOICE_STYLE
    beats = ep.get("beats") or []
    if not beats:
        raise SystemExit("Episode JSON must contain non-empty 'beats' list.")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    # Reuse base_slug VO cache so --fast-cut renders cost ZERO extra Gemini TTS quota!
    vo_cache_dir = OUTPUT_DIR / f"{base_slug}_vo_cache"
    out_mp4 = OUTPUT_DIR / f"{slug}.mp4"
    out_proof = OUTPUT_DIR / f"{slug}_safezone.png"
    out_caption = OUTPUT_DIR / f"{slug}_caption.txt"
    mix_wav = vo_cache_dir / f"{slug}_final_mix.wav"
    vo_cache_dir.mkdir(parents=True, exist_ok=True)

    # 1. Generate or load per-beat Voice Over WAVs & build exact audio-synced timeline
    api_key = load_gemini_api_key()
    use_vo = (not no_vo) and bool(api_key or any(b.get("custom_vo_file") for b in beats))
    if not no_vo and not use_vo:
        print("WARNING: GEMINI_API_KEY not found; rendering with music only.", flush=True)

    beat_wavs: list[np.ndarray | None] = []
    timeline: list[dict] = []
    cursor = 0.0

    for i, b in enumerate(beats):
        is_first = (i == 0)
        is_last = (i == len(beats) - 1)
        if fast_cut:
            lead_pad = 0.06 if is_first else 0.05
            tail_gap = 0.65 if is_last else 0.12
        else:
            lead_pad = 0.22 if is_first else 0.10
            tail_gap = 1.10 if is_last else 0.24

        wav_arr = None
        if use_vo:
            custom_path = b.get("custom_vo_file")
            if custom_path and Path(custom_path).exists():
                wav_path = Path(custom_path)
            else:
                vo_text = str(b.get("vo_text") or "").strip()
                if not vo_text:
                    vo_text = " ".join(filter(None, [b.get("headline_line1"), b.get("headline_line2"), b.get("body_line1"), b.get("body_line2")]))
                wav_path = generate_beat_vo_gemini(
                    vo_text=vo_text,
                    voice=voice,
                    voice_style=voice_style,
                    cache_dir=vo_cache_dir,
                    beat_idx=i,
                    api_key=api_key,
                    refresh=refresh_vo,
                )
            wav_arr = trim_silence(read_wav_as_48k_mono(wav_path, speed=vo_speed))
            vo_dur = len(wav_arr) / SR
        else:
            vo_dur = float(b.get("duration_sec", 4.0))

        seg_start = cursor
        vo_start = cursor + lead_pad
        seg_dur = max(2.4, lead_pad + vo_dur + tail_gap)
        seg_end = seg_start + seg_dur
        timeline.append({
            "index": i,
            "start": seg_start,
            "end": seg_end,
            "vo_start": vo_start,
            "vo_dur": vo_dur,
            "visual": b.get("visual", "risograph"),
        })
        beat_wavs.append(wav_arr)
        cursor = seg_end
        print(f"  Beat {i + 1:02d}/{len(beats):02d} [{b.get('visual', 'risograph')}]: {seg_start:5.2f}s -> {seg_end:5.2f}s (VO {vo_dur:.2f}s @ {vo_speed:.2f}x)", flush=True)

    total_dur = cursor
    total_frames = int(round(total_dur * FPS))
    print(f"Total episode duration: {total_dur:.2f}s ({total_frames} frames @ {FPS} fps)", flush=True)

    # 2. Mix VO + warm lo-fi Rhodes bed with automatic speech ducking
    print("Mixing broadcast VO + ducked warm lo-fi ambient audio...", flush=True)
    mix_audio_with_ducking(beat_wavs, timeline, total_dur, mix_wav, has_vo=use_vo)

    # 3. Prepare risograph base & floating sprites
    base_im = Image.open(BASE_ART).convert("RGB")
    w, h = base_im.size
    base_arr = np.array(base_im)
    paper_tile = base_arr[80:520, 80:w - 80].copy()
    bg_rgb = np.median(paper_tile.reshape(-1, 3), axis=0)
    skin_rgb = (237, 195, 160)

    icon_specs = [
        ("coffee", (152, 835, 209, 876), 5.0, 3.0, 0.11, 0.2),
        ("camera", (221, 778, 289, 832), 6.0, 2.8, 0.09, 1.8),
        ("star_top", (546, 804, 573, 834), 4.2, 8.0, 0.14, 0.9),
        ("card", (555, 908, 621, 964), 5.5, 3.2, 0.10, 3.4),
        ("star_bot", (541, 991, 566, 1019), 3.8, -7.0, 0.15, 4.7),
    ]
    sprites = []
    for name, box, amp_y, rot_deg, freq_hz, ph in icon_specs:
        sprite, padded_box, mask = extract_icon_sprite(base_arr, bg_rgb, box, pad=3)
        patch_canvas_with_paper(base_arr, paper_tile, padded_box, mask)
        sprites.append((name, sprite, padded_box, amp_y, rot_deg, freq_hz, ph))

    if is_dark_theme:
        # Warm obsidian charcoal paper with subtle vertical vignette glow
        paper_backdrop = np.full((OUT_H, OUT_W, 3), theme["bg"], dtype=np.uint8)
        vy, vx = np.mgrid[0:OUT_H, 0:OUT_W].astype(np.float32)
        radial = np.exp(-0.5 * (((vx - OUT_W * 0.5) / 560.0) ** 2 + ((vy - 820.0) / 620.0) ** 2))
        glow_rgb = np.array([18.0, 11.0, 9.0], dtype=np.float32)[None, None, :]
        paper_backdrop = np.clip(paper_backdrop.astype(np.float32) + radial[:, :, None] * glow_rgb, 0, 255).astype(np.uint8)
    else:
        paper_backdrop = build_paper_canvas(paper_tile, OUT_W, OUT_H)

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    gx = (xx - 215.0) / 195.0
    gy = (yy - 1015.0) / 165.0
    glow_field = np.exp(-0.5 * (gx * gx + gy * gy))
    bx = (xx - 174.0) / 52.0
    by = (yy - 958.0) / 52.0
    bulb_field = np.exp(-0.5 * (bx * bx + by * by))
    lamp_mask = np.clip(glow_field * 0.75 + bulb_field * 0.55, 0.0, 1.0)[:, :, None]
    lamp_color = np.array([255.0, 202.0, 128.0], dtype=np.float32)[None, None, :]

    CROP_Y0, CROP_Y1 = 745, 1310
    ILLUS_W, ILLUS_H = 860, 642
    ILLUS_X = (OUT_W - ILLUS_W) // 2
    ILLUS_Y = 678

    iy, ix = np.mgrid[0:ILLUS_H, 0:ILLUS_W].astype(np.float32)
    illus_alpha = (
        np.clip(iy / 28.0, 0.0, 1.0)
        * np.clip((ILLUS_H - 1 - iy) / 42.0, 0.0, 1.0)
        * np.clip(ix / 28.0, 0.0, 1.0)
        * np.clip((ILLUS_W - 1 - ix) / 28.0, 0.0, 1.0)
        * 255.0
    ).astype(np.uint8)
    illus_alpha_img = Image.fromarray(illus_alpha, mode="L")

    header_base = Image.fromarray(paper_backdrop, mode="RGB").convert("RGBA")
    if not fast_cut:
        draw_brand_header_static(header_base, ep_code, pill_label, theme=theme)
    header_base_arr = np.array(header_base.convert("RGB"), dtype=np.float32)

    # Pre-bake 8 grained 1080x1920 backdrop PIL images ONCE (5x faster frame loop!)
    rng = np.random.default_rng(2026)
    grained_backdrops = []
    for _ in range(8):
        g = rng.normal(0.0, 2.0, (OUT_H, OUT_W, 1)).astype(np.float32)
        bg_img = Image.fromarray(np.clip(header_base_arr + g, 0, 255).astype(np.uint8), mode="RGB").convert("RGBA")
        grained_backdrops.append(bg_img)

    # Pre-build framed credo* app screenshot mockup cards AND per-beat custom Nano Banana illustrations
    screenshot_cards: dict[int, Image.Image] = {}
    custom_illus_sources: dict[int, Image.Image] = {}
    scenes_dir = ASSETS_DIR / "scenes"
    scenes_dir.mkdir(parents=True, exist_ok=True)

    for i, b in enumerate(beats):
        vis = b.get("visual", "risograph")
        if vis == "screenshot":
            main_p = resolve_asset_path(b.get("screenshot"))
            sec_p = resolve_asset_path(b.get("secondary_screenshot"))
            if main_p:
                screenshot_cards[i] = build_screenshot_showcase_card(
                    main_path=main_p,
                    secondary_path=sec_p,
                    caption=b.get("screenshot_caption", "TAMPILAN ASLI  ·  CREDO.WEB.ID"),
                    badge_text=b.get("screenshot_url_label", "credo.web.id"),
                )
                print(f"  [Screen beat {i + 1}] built mockup from {main_p.name}" + (f" + {sec_p.name}" if sec_p else ""), flush=True)
        elif vis == "illustration" or b.get("illustration") or b.get("image_prompt"):
            illus_rel = b.get("illustration")
            target_p = (STUDIO_DIR / illus_rel) if illus_rel else (scenes_dir / f"{slug}_b{i + 1}.jpg")
            if not target_p.exists() or refresh_art:
                if b.get("image_prompt"):
                    generated = generate_beat_illustration_banana(b["image_prompt"], target_p, api_key, refresh=refresh_art)
                    if generated:
                        target_p = generated
            resolved = resolve_asset_path(str(target_p))
            if resolved:
                if is_dark_theme:
                    custom_illus_sources[i] = prepare_dark_illustration_source(resolved)
                else:
                    norm_arr = prepare_custom_illustration_source(resolved, bg_rgb)
                    custom_illus_sources[i] = Image.fromarray(np.clip(norm_arr * 255.0, 0, 255).astype(np.uint8), mode="RGB")
                print(f"  [Illus beat {i + 1}] loaded custom Nano Banana scene ({theme_name}): {resolved.name}", flush=True)

    SCREEN_X = (OUT_W - 892) // 2  # 94px (strictly inside 65..1015!)
    SCREEN_Y = 610 if fast_cut else 656
    CUSTOM_W, CUSTOM_H = (860, 536) if fast_cut else (860, 580)
    CUSTOM_X = (OUT_W - CUSTOM_W) // 2  # 110px (strictly inside 65..1015!)
    CUSTOM_Y = 602 if fast_cut else 638  # Classic airy gap: headline ends ~550, illus starts 638..1218 (strictly inside y<=1250!)
    custom_edge_mask = make_soft_edge_mask(CUSTOM_W, CUSTOM_H, pad=14 if fast_cut else 18)

    # Natural blink schedule every ~3.8s across any episode length
    blink_times = []
    bt = 2.2
    while bt < total_dur - 0.8:
        blink_times.append(bt)
        bt += 3.85

    err_log = vo_cache_dir / "ffmpeg.log"
    fp_err = open(err_log, "wb")
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-pix_fmt", "rgb24", "-s", f"{OUT_W}x{OUT_H}", "-r", str(FPS),
        "-i", "-",
        "-i", str(mix_wav),
        "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart", "-shortest",
        str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=fp_err)

    # Pre-fit typography once per beat so text never overflows Meta Reels Safe Zones
    fitted_beats = prefit_beat_fonts(beats, fast_cut=fast_cut)

    # Save 1 inspection frame per beat so every scene can be audited visually!
    beat_check_frames: dict[int, int] = {}
    for seg in timeline:
        mid_f = min(total_frames - 1, int(round((seg["start"] + min(1.2, (seg["end"] - seg["start"]) * 0.45)) * FPS)))
        beat_check_frames[mid_f] = seg["index"]

    proof_frame_idx = min(total_frames - 1, int(round((timeline[0]["start"] + 1.0) * FPS)))
    screen_check_idx = None
    for seg in timeline:
        if seg["index"] in screenshot_cards:
            screen_check_idx = min(total_frames - 1, int(round((seg["start"] + 1.0) * FPS)))
            break

    def blend_alpha(img_rgba: Image.Image, factor: float) -> Image.Image:
        if factor >= 0.995:
            return img_rgba
        out = img_rgba.copy()
        a = out.split()[3].point(lambda p: int(p * factor))
        out.putalpha(a)
        return out

    for fidx in range(total_frames):
        t = fidx / FPS
        u = fidx / max(1, total_frames - 1)

        # Compute visual blend weights across beats (smooth crossfade with ZERO 1-frame flash)
        riso_weight = 0.0
        active_screens: list[tuple[int, float, float]] = []
        active_customs: list[tuple[int, float, float, float]] = []
        n_seg = len(timeline)

        cur_idx = n_seg - 1
        for idx_s, seg in enumerate(timeline):
            if seg["start"] <= t < seg["end"]:
                cur_idx = idx_s
                break

        def is_default_riso(idx: int) -> bool:
            return (idx not in screenshot_cards) and (idx not in custom_illus_sources)

        for idx_s, seg in enumerate(timeline):
            is_last = (idx_s == n_seg - 1)
            a_seg, dy_seg = beat_alpha_and_dy(t, seg["start"], seg["end"], is_last=is_last)
            if a_seg <= 0.01:
                continue
            seg_u = max(0.0, min(1.0, (t - seg["start"]) / max(0.1, seg["end"] - seg["start"])))
            if idx_s in screenshot_cards:
                active_screens.append((idx_s, a_seg, dy_seg))
            elif idx_s in custom_illus_sources:
                active_customs.append((idx_s, a_seg, dy_seg, seg_u))
            else:
                riso_weight = max(riso_weight, a_seg)

        # Keep default desk riso steady (no fade-out gap) ONLY across consecutive default-riso beats
        if is_default_riso(cur_idx):
            prev_is_riso = (cur_idx == 0) or is_default_riso(cur_idx - 1)
            next_is_riso = (cur_idx == n_seg - 1) or is_default_riso(cur_idx + 1)
            seg_cur = timeline[cur_idx]
            near_start = (t - seg_cur["start"]) < 0.36
            near_end = (seg_cur["end"] - t) < 0.32
            if (near_start and prev_is_riso) or (near_end and next_is_riso) or (not near_start and not near_end):
                riso_weight = 1.0

        frame = grained_backdrops[(fidx // 4) % len(grained_backdrops)].copy()

        # 1) Default desk risograph illustration (with floating icons, steam, lamp glow & blink)
        if riso_weight > 0.01:
            lamp_pulse = 0.04 + 0.055 * (0.5 + 0.5 * math.sin(2.0 * math.pi * 0.16 * t - 0.5))
            arr = base_arr.astype(np.float32)
            arr = arr + (255.0 - arr) * (lamp_mask * lamp_pulse) * (lamp_color / 255.0)
            scene = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode="RGB").convert("RGBA")

            blink_amt = 0.0
            for b_t in blink_times:
                dt = abs(t - b_t)
                if dt < 0.14:
                    blink_amt = max(blink_amt, math.cos((dt / 0.14) * (math.pi / 2.0)))
            if blink_amt > 0.05:
                draw_blink_overlay(scene, blink_amt, skin_rgb)

            for name, sprite, (bx0, by0, bx1, by1), amp_y, rot_deg, freq_hz, ph in sprites:
                ang_arg = 2.0 * math.pi * freq_hz * t + ph
                dy = math.sin(ang_arg) * amp_y
                dx = math.cos(ang_arg) * (amp_y * 0.22)
                rot = math.sin(ang_arg + 0.6) * rot_deg
                rot_sp = sprite.rotate(rot, resample=Image.Resampling.BICUBIC, expand=True)
                cx = (bx0 + bx1) / 2.0 + dx
                cy = (by0 + by1) / 2.0 + dy
                scene.alpha_composite(rot_sp, (int(round(cx - rot_sp.width / 2.0)), int(round(cy - rot_sp.height / 2.0))))
                if name == "coffee":
                    draw_coffee_steam(scene, cx - 2.0, by0 + dy + 4.0, (t * 0.22) % 1.0)

            breath = 1.0 + 0.018 * (0.5 - 0.5 * math.cos(2.0 * math.pi * 0.10 * t))
            illus_crop = scene.convert("RGB").crop((0, CROP_Y0, w, CROP_Y1))
            scaled_w = int(round(ILLUS_W * breath))
            scaled_h = int(round(ILLUS_H * breath))
            illus_scaled = illus_crop.resize((scaled_w, scaled_h), Image.Resampling.LANCZOS)
            ox = (scaled_w - ILLUS_W) // 2
            oy = (scaled_h - ILLUS_H) // 2
            illus_final = illus_scaled.crop((ox, oy, ox + ILLUS_W, oy + ILLUS_H)).convert("RGBA")
            illus_final.putalpha(illus_alpha_img)
            frame.alpha_composite(blend_alpha(illus_final, riso_weight), (ILLUS_X, ILLUS_Y))

        # 2) Per-beat custom Nano Banana risograph illustrations (multiply on light, transparent alpha on dark)
        for c_idx, c_alpha, c_dy, c_u in active_customs:
            src_im = custom_illus_sources[c_idx]
            sw, sh = src_im.size
            pan_dir = 1.0 if (c_idx % 2 == 0) else -1.0
            if fast_cut:
                # Pattern interrupts every ~3s: 3 crisp framing sub-cuts per beat!
                if c_u < 0.34:
                    su = c_u / 0.34
                    kb_zoom = 1.00 + 0.055 * su
                    pan_shift = -0.20 * pan_dir * su
                elif c_u < 0.68:
                    su = (c_u - 0.34) / 0.34
                    kb_zoom = 1.13 + 0.045 * su  # Crisp punch-in cut!
                    pan_shift = 0.45 * pan_dir * (0.4 + 0.6 * su)
                else:
                    su = (c_u - 0.68) / 0.32
                    kb_zoom = 1.04 + 0.05 * su   # Crisp punch-out hero cut!
                    pan_shift = -0.15 * pan_dir * (1.0 - su)
                crop_w = CUSTOM_W / kb_zoom
                crop_h = CUSTOM_H / kb_zoom
                max_pan_x = max(0.0, (sw - crop_w) * 0.45)
                cx0 = (sw - crop_w) / 2.0 + pan_shift * max_pan_x
                cy0 = (sh - crop_h) / 2.0 + math.sin(math.pi * c_u * 2.0) * 6.0
            else:
                kb_zoom = 1.0 + 0.042 * c_u
                crop_w = CUSTOM_W / kb_zoom
                crop_h = CUSTOM_H / kb_zoom
                max_pan_x = max(0.0, (sw - crop_w) * 0.35)
                cx0 = (sw - crop_w) / 2.0 + pan_dir * (c_u - 0.5) * 2.0 * max_pan_x
                cy0 = (sh - crop_h) / 2.0 + math.sin(math.pi * c_u) * 4.0
            cx0 = max(0.0, min(sw - crop_w, cx0))
            cy0 = max(0.0, min(sh - crop_h, cy0))
            c_resized = src_im.crop((cx0, cy0, cx0 + crop_w, cy0 + crop_h)).resize((CUSTOM_W, CUSTOM_H), Image.Resampling.LANCZOS)
            cy_pos = int(round(CUSTOM_Y + c_dy * 0.4))
            if is_dark_theme:
                # Apply soft edge fade * beat fade onto RGBA dark illustration
                rgba_np = np.array(c_resized.convert("RGBA"), dtype=np.float32)
                rgba_np[:, :, 3] = np.clip(rgba_np[:, :, 3] * custom_edge_mask * float(c_alpha), 0, 255)
                frame.alpha_composite(Image.fromarray(rgba_np.astype(np.uint8), mode="RGBA"), (CUSTOM_X, cy_pos))
            else:
                ink_crop = np.array(c_resized, dtype=np.float32) / 255.0
                multiply_risograph_onto_frame(frame, ink_crop, custom_edge_mask, CUSTOM_X, cy_pos, c_alpha)

        # 3) Framed real credo* app screenshots with gentle editorial float
        for s_idx, s_alpha, s_dy in active_screens:
            card_img = screenshot_cards[s_idx]
            float_dy = math.sin(2.0 * math.pi * 0.22 * t) * 4.0
            sy = int(round(SCREEN_Y + s_dy * 0.7 + float_dy))
            frame.alpha_composite(blend_alpha(card_img, s_alpha), (SCREEN_X, sy))

        if fast_cut:
            draw_beats_overlay_fastcut(frame, t, u, timeline, fitted_beats, ep_code=ep_code, pill_label=pill_label, theme=theme)
        else:
            draw_beats_overlay(frame, t, u, timeline, fitted_beats, theme=theme)

        rgb = frame.convert("RGB")
        if fidx == proof_frame_idx:
            save_safezone_proof(rgb, out_proof)
        if screen_check_idx is not None and fidx == screen_check_idx:
            save_safezone_proof(rgb, OUTPUT_DIR / f"{slug}_screen_safezone.png")
        if fidx in beat_check_frames:
            b_num = beat_check_frames[fidx] + 1
            rgb.save(vo_cache_dir / f"{slug}_beat_{b_num:02d}.png")

        proc.stdin.write(rgb.tobytes())
        if (fidx + 1) % 150 == 0 or fidx == total_frames - 1:
            print(f"Rendered {fidx + 1}/{total_frames} frames...", flush=True)

    proc.stdin.close()
    ret = proc.wait()
    fp_err.close()
    if ret != 0:
        err = err_log.read_text(encoding="utf-8", errors="replace")
        raise SystemExit(f"FFmpeg failed ({ret}): {err[-600:]}")

    # 4. Write ready-to-copy caption file
    cap_lines = [
        f"=== {ep_code}: {ep.get('title', slug)} ===",
        f"Durasi: {total_dur:.1f} detik | Voice: {voice if use_vo else 'None'} | File: {out_mp4.name}",
        "",
        "--- CAPTION INSTAGRAM REELS ---",
        ep.get("caption_ig", "").strip(),
        "",
        "--- CAPTION TIKTOK ---",
        ep.get("caption_tiktok", "").strip(),
        "",
    ]
    out_caption.write_text("\n".join(cap_lines), encoding="utf-8")

    print(f"DONE MP4    : {out_mp4} ({out_mp4.stat().st_size:,} bytes)")
    print(f"DONE PROOF  : {out_proof}")
    print(f"DONE CAPTION: {out_caption}")


def main():
    parser = argparse.ArgumentParser(description="credo* Reels Studio multi-episode video + VO renderer")
    parser.add_argument("episode", help="Path to episode JSON file (e.g. episodes/ep01_telat_10_tahun.json)")
    parser.add_argument("--voice", default=None, help="Override Gemini TTS voice name (e.g. Charon, Puck, Orus, Kore)")
    parser.add_argument("--speed", type=float, default=None, help="Override VO playback speed (e.g. 1.15 or 1.25)")
    parser.add_argument("--refresh-vo", action="store_true", help="Force regenerate cached Voice Over WAVs")
    parser.add_argument("--refresh-art", action="store_true", help="Force regenerate per-beat Nano Banana illustrations")
    parser.add_argument("--no-vo", action="store_true", help="Render without Voice Over (lo-fi music only)")
    parser.add_argument("--fast-cut", action="store_true", help="IG Reels Fast-Cut retention mode: zero logo in hook, 3s zoom cuts, kinetic timed captions, brisk 1.24x pacing")
    args = parser.parse_args()

    ep_path = Path(args.episode)
    if not ep_path.is_absolute():
        ep_path = (STUDIO_DIR / ep_path) if (STUDIO_DIR / ep_path).exists() else ep_path.resolve()
    if not ep_path.exists():
        raise SystemExit(f"Episode file not found: {ep_path}")

    render_episode(
        ep_path,
        voice_override=args.voice,
        speed_override=args.speed,
        refresh_vo=args.refresh_vo,
        refresh_art=args.refresh_art,
        no_vo=args.no_vo,
        fast_cut_override=args.fast_cut,
    )


if __name__ == "__main__":
    main()

# credo* Reels Studio (Multi-Episode Template)

Template produksi video Reels / TikTok **9:16 Full HD (1080×1920, 30 fps)** yang sudah matang dan konsisten untuk banyak episode:
- **100% Meta Reels Safe Zone** (`atas ≥270px`, `bawah ≤1250px`, `kiri/kanan ≥65px`) dengan *auto-fit typography* supaya teks tidak pernah terpotong.
- **Brand Identity `credo*` terkunci rapi:** *Bricolage Grotesque*, *Plus Jakarta Sans*, *JetBrains Mono*, aksen `#A74B31`, kertas risograph `#FAF6EF`, 0 emoji, plus badge episode (`EP 01 · CREDO.WEB.ID`) dan *reading progress bar*.
- **Voice Over Indonesia Otomatis (`gemini-3.8-flash-tts`):** Durasi tiap beat otomatis mengikuti panjang suara VO (tidak pernah terburu-buru atau terpotong!), plus musik lo-fi hangat yang otomatis mengecil (*auto-ducking*) saat narator berbicara.
- **VO Cache Hemat Kuota:** Audio tiap beat disimpan di `output/<slug>_vo_cache/`. Kalau kamu cuma memperbaiki typo teks di layar tanpa mengubah `vo_text`, render ulang **tidak memanggil API TTS lagi**.

## Cara Bikin Episode Baru (30 Detik)
1. Duplikat salah satu file JSON di `episodes/` (misal `episodes/ep01_telat_10_tahun.json`) lalu ubah `slug`, `episode_code`, `beats`, dan caption-nya.
2. Jalankan perintah ini di PowerShell:
```powershell
python d:\Credo\reels-studio\render_episode.py episodes\ep02_jack_of_all_trades.json
```
3. Hasil otomatis muncul di `d:\Credo\reels-studio\output\`:
   - `<slug>.mp4` — video 9:16 Full HD siap upload + VO + musik lo-fi
   - `<slug>_caption.txt` — caption Instagram Reels & TikTok siap salin
   - `<slug>_safezone.png` — bukti visual kepatuhan Meta Reels Safe Zone

## Opsi Tambahan
- **Atur kecepatan bicara VO:** tambah `--speed 1.20` (atau ubah `"vo_speed": 1.18` di JSON — otomatis pakai *pitch-preserving `atempo`*, suara tetap natural tanpa melengking).
- **Ganti Ilustrasi Nano Banana Tiap Beat (Anti-Monoton!):** di setiap beat JSON, cukup set `"visual": "illustration"` + `"illustration": "assets/scenes/nama_scene.jpg"` + `"image_prompt": "deskripsi adegan singkat..."`. Kalau file belum ada, `render_episode.py` otomatis men-generate-nya dengan Nano Banana memakai karakter & gaya risograph `#FAF6EF`/`#A74B31` yang konsisten, lalu menyelaraskan warna kertas dan memberi gerak *Ken Burns* halus di dalam Reels Safe Zone! (Tambah `--refresh-art` jika ingin generate ulang gambar.)
- **Tampilkan Screenshot Asli `credo*` di Beat Mana Saja:** cukup isi `"visual": "screenshot"` + `"screenshot": "assets/screens/screen_showcase_bento.png"` (dan opsional `"secondary_screenshot"` untuk komposisi dual-screen desktop + HP!). Semua screenshot sudah tersedia di `assets/screens/`.
- **Ganti karakter suara:** tambah `--voice Puck` / `--voice Orus` / `--voice Kore` (default: `Charon`).
- **Pakai rekaman suaramu sendiri:** tambah `"custom_vo_file": "D:/rekaman/beat1.wav"` di dalam beat JSON mana saja.
- **Regenerasi VO:** tambah `--refresh-vo`.
- **Tanpa VO (musik saja):** tambah `--no-vo`.

<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

function is_allowed_request_origin(): bool {
    $host = strtolower(trim((string)($_SERVER['HTTP_HOST'] ?? '')));
    $origin = trim((string)($_SERVER['HTTP_ORIGIN'] ?? ''));
    $referer = trim((string)($_SERVER['HTTP_REFERER'] ?? ''));
    $checkUrl = $origin !== '' ? $origin : $referer;
    if ($checkUrl === '') {
        return true;
    }
    $parsedHost = strtolower((string)parse_url($checkUrl, PHP_URL_HOST));
    if ($parsedHost === '') {
        return false;
    }
    $allowedHosts = array_filter([
        preg_replace('/:\d+$/', '', $host),
        'credo.web.id',
        'www.credo.web.id',
        'localhost',
        '127.0.0.1',
    ]);
    return in_array($parsedHost, $allowedHosts, true);
}

function get_client_ip(): string {
    $candidates = [
        $_SERVER['HTTP_CF_CONNECTING_IP'] ?? '',
        $_SERVER['HTTP_X_REAL_IP'] ?? '',
        $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0',
    ];
    foreach ($candidates as $raw) {
        $ip = trim((string)$raw);
        if ($ip !== '' && filter_var($ip, FILTER_VALIDATE_IP)) {
            return $ip;
        }
    }
    return '0.0.0.0';
}

function check_ip_burst_limit(string $scope, int $maxPerMinute = 30): bool {
    $dir = __DIR__ . '/.ratelimit';
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
    $ht = $dir . '/.htaccess';
    if (!file_exists($ht)) {
        @file_put_contents($ht, "Options -Indexes\n<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Order allow,deny\n  Deny from all\n</IfModule>\n");
    }
    $window = gmdate('YmdHi');
    $safeScope = preg_replace('/[^a-z0-9_]/', '', $scope) ?: 'api';
    $path = $dir . '/ip_' . $safeScope . '_' . hash('sha256', get_client_ip()) . '_' . $window . '.json';
    $fp = @fopen($path, 'c+');
    if ($fp === false) {
        return true;
    }
    $allowed = true;
    if (@flock($fp, LOCK_EX)) {
        $raw = stream_get_contents($fp);
        $data = is_string($raw) && $raw !== '' ? json_decode($raw, true) : null;
        $count = (is_array($data) && isset($data['count'])) ? (int)$data['count'] : 0;
        if ($count >= $maxPerMinute) {
            $allowed = false;
        } else {
            $count++;
            rewind($fp);
            ftruncate($fp, 0);
            fwrite($fp, json_encode(['count' => $count, 'ts' => time()]));
            fflush($fp);
        }
        @flock($fp, LOCK_UN);
    }
    @fclose($fp);
    if (mt_rand(1, 60) === 1) {
        $cutoff = time() - 3600;
        foreach (@glob($dir . '/ip_*.json') ?: [] as $old) {
            if (@filemtime($old) !== false && @filemtime($old) < $cutoff) {
                @unlink($old);
            }
        }
    }
    return $allowed;
}

if (!is_allowed_request_origin()) {
    http_response_code(403);
    echo json_encode(['error' => 'Forbidden origin']);
    exit;
}

if (!check_ip_burst_limit('diary', 30)) {
    http_response_code(429);
    echo json_encode(['error' => 'Terlalu banyak permintaan dalam waktu singkat. Coba lagi 1 menit lagi.']);
    exit;
}

$contentLength = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 18 * 1024 * 1024) {
    http_response_code(413);
    echo json_encode(['error' => 'Ukuran permintaan terlalu besar.']);
    exit;
}

function load_env_vars(): array {
    $candidates = [__DIR__ . '/.env', dirname(__DIR__) . '/.env'];
    $vars = [];
    foreach ($candidates as $envPath) {
        if (is_readable($envPath)) {
            $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            foreach ($lines as $line) {
                $trimmed = trim($line);
                if ($trimmed === '' || str_starts_with($trimmed, '#') || !str_contains($trimmed, '=')) {
                    continue;
                }
                [$k, $v] = explode('=', $trimmed, 2);
                $vars[trim($k)] = trim($v, " \t\n\r\0\x0B\"'");
            }
            break;
        }
    }
    return $vars;
}

function extract_inline_images($rawImages): array {
    if (!is_array($rawImages)) {
        return [];
    }
    $allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    $maxImages = 3;
    $maxChars = 8000000;
    $parts = [];

    foreach (array_slice($rawImages, 0, $maxImages) as $item) {
        $mime = 'image/jpeg';
        $b64 = '';
        if (is_string($item)) {
            $rawStr = trim($item);
            if (str_starts_with($rawStr, 'data:') && str_contains($rawStr, ';base64,')) {
                [$header, $b64] = explode(';base64,', $rawStr, 2);
                $mime = strtolower(trim(substr($header, 5)));
            }
        } elseif (is_array($item)) {
            $rawData = trim((string)($item['data'] ?? ''));
            $mime = strtolower(trim((string)($item['mime_type'] ?? 'image/jpeg')));
            if (str_starts_with($rawData, 'data:') && str_contains($rawData, ';base64,')) {
                [$header, $b64] = explode(';base64,', $rawData, 2);
                $mime = strtolower(trim(substr($header, 5)));
            } else {
                $b64 = $rawData;
            }
        }
        if ($mime === 'image/jpg') {
            $mime = 'image/jpeg';
        }
        $b64 = preg_replace('/\s+/', '', $b64);
        if ($b64 === '' || strlen($b64) > $maxChars || !in_array($mime, $allowed, true)) {
            continue;
        }
        $parts[] = [
            'type' => ($mime === 'application/pdf' ? 'document' : 'image'),
            'data' => $b64,
            'mime_type' => $mime,
        ];
    }
    return $parts;
}

function post_gemini_interaction(string $apiKey, array $payload, int $timeoutSec): array {
    $ch = curl_init('https://generativelanguage.googleapis.com/v1beta/interactions');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => $timeoutSec,
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'x-goog-api-key: ' . $apiKey,
            'Api-Revision: 2026-05-20',
        ],
        CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    ]);

    $responseBody = curl_exec($ch);
    $curlErr = curl_error($ch);
    $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return [$httpCode, $responseBody, $curlErr];
}

function extract_bearer_token(): string {
    $token = '';
    if (!empty($_SERVER['HTTP_X_CREDO_TOKEN'])) {
        $token = trim((string)$_SERVER['HTTP_X_CREDO_TOKEN']);
    }
    if ($token === '') {
        $auth = $_SERVER['HTTP_AUTHORIZATION']
            ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
            ?? '';
        if ($auth === '' && function_exists('apache_request_headers')) {
            $headers = apache_request_headers();
            if (is_array($headers)) {
                foreach ($headers as $k => $v) {
                    $lk = strtolower((string)$k);
                    if ($lk === 'x-credo-token' && trim((string)$v) !== '') {
                        return trim((string)$v);
                    }
                    if ($lk === 'authorization' && trim((string)$v) !== '') {
                        $auth = trim((string)$v);
                    }
                }
            }
        }
        if (preg_match('/^Bearer\s+(.+)$/i', $auth, $m)) {
            $token = trim($m[1]);
        }
    }
    return $token;
}

function verify_supabase_user(string $supabaseUrl, string $supabaseKey, string $jwt): ?string {
    if ($supabaseUrl === '' || $supabaseKey === '' || $jwt === '') {
        return null;
    }
    // Reject malformed JWTs immediately before making an outbound cURL call
    if (strlen($jwt) > 4096 || !preg_match('/^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+$/', $jwt)) {
        return null;
    }
    $endpoint = rtrim($supabaseUrl, '/') . '/auth/v1/user';
    $ch = curl_init($endpoint);
    if ($ch === false) {
        return null;
    }
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => [
            'apikey: ' . $supabaseKey,
            'Authorization: Bearer ' . $jwt,
            'Accept: application/json',
        ],
    ]);
    $raw = curl_exec($ch);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($status !== 200 || !is_string($raw) || $raw === '') {
        return null;
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded) || empty($decoded['id'])) {
        return null;
    }
    return preg_replace('/[^a-zA-Z0-9_-]/', '', (string)$decoded['id']);
}

function check_ai_rate_limit(string $bucket, string $userId, int $limit): array {
    $dir = __DIR__ . '/.ratelimit';
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
    $ht = $dir . '/.htaccess';
    if (!file_exists($ht)) {
        @file_put_contents($ht, "Options -Indexes\n<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Order allow,deny\n  Deny from all\n</IfModule>\n");
    }
    $day = gmdate('Y-m-d');
    $safeBucket = preg_replace('/[^a-z0-9_]/', '', $bucket) ?: 'ai';
    $path = $dir . '/' . $safeBucket . '_' . hash('sha256', $userId) . '_' . $day . '.json';
    $fp = @fopen($path, 'c+');
    if ($fp === false) {
        return [true, 0, $limit];
    }
    $allowed = true;
    $count = 0;
    if (@flock($fp, LOCK_EX)) {
        $raw = stream_get_contents($fp);
        $data = is_string($raw) && $raw !== '' ? json_decode($raw, true) : null;
        $count = (is_array($data) && isset($data['count'])) ? (int)$data['count'] : 0;
        if ($count >= $limit) {
            $allowed = false;
        } else {
            $count++;
            rewind($fp);
            ftruncate($fp, 0);
            fwrite($fp, json_encode(['count' => $count, 'day' => $day, 'updated' => time()]));
            fflush($fp);
        }
        @flock($fp, LOCK_UN);
    }
    @fclose($fp);
    if (mt_rand(1, 50) === 1) {
        $cutoff = time() - (3 * 86400);
        foreach (@glob($dir . '/*.json') ?: [] as $old) {
            if (@filemtime($old) !== false && @filemtime($old) < $cutoff) {
                @unlink($old);
            }
        }
    }
    return [$allowed, $count, $limit];
}

$env = load_env_vars();
$apiKey = trim($env['GEMINI_API_KEY'] ?? '');
$supabaseUrl = trim($env['SUPABASE_URL'] ?? '');
$supabaseKey = trim(($env['SUPABASE_PUBLISHABLE_KEY'] ?? '') ?: ($env['SUPABASE_ANON_KEY'] ?? ''));
$primaryModel = trim($env['GEMINI_MODEL'] ?? 'gemini-3.5-flash-lite');
$visionModel = trim($env['GEMINI_VISION_MODEL'] ?? 'gemini-3.8-flash') ?: 'gemini-3.8-flash';

$rawBody = file_get_contents('php://input');
$inputData = json_decode($rawBody ?: '{}', true);
if (!is_array($inputData)) {
    $inputData = [];
}
$mode = trim((string)($inputData['mode'] ?? 'chat'));
$lang = strtolower(trim((string)($inputData['lang'] ?? 'id'))) === 'en' ? 'en' : 'id';
$isEn = ($lang === 'en');

$jwt = extract_bearer_token();
$userId = verify_supabase_user($supabaseUrl, $supabaseKey, $jwt);
if ($userId === null || $userId === '') {
    http_response_code(401);
    echo json_encode([
        'error' => $isEn
            ? 'Please sign in first to use credo* AI.'
            : 'Silakan masuk terlebih dahulu untuk menggunakan fitur credo* AI.'
    ]);
    exit;
}

$isVisionMode = in_array($mode, ['analyze_showcase', 'scan_certificate', 'scan_cv'], true);
$rateBucket = $isVisionMode ? 'ai_vision' : 'ai_chat';
$rateLimit = $isVisionMode ? 6 : 12;
[$rlOk, $rlUsed, $rlMax] = check_ai_rate_limit($rateBucket, $userId, $rateLimit);
if (!$rlOk) {
    http_response_code(429);
    echo json_encode([
        'error' => $isVisionMode
            ? ($isEn
                ? "Daily AI scan limit ({$rlMax}/day) reached. You can still fill the form manually or try again tomorrow."
                : "Kuota harian scan AI foto/sertifikat/CV ({$rlMax}/hari) sudah habis. Kamu tetap bisa mengisi form secara manual atau coba lagi besok.")
            : ($isEn
                ? "Daily AI limit ({$rlMax}/day) reached. You can still edit manually or try again tomorrow."
                : "Kuota harian AI ({$rlMax}/hari) sudah habis. Kamu tetap bisa mengedit manual atau lanjut lagi besok.")
    ]);
    exit;
}

if ($apiKey === '' || str_starts_with($apiKey, 'ISI_')) {
    http_response_code(503);
    echo json_encode([
        'error' => $isEn
            ? 'AI service is not configured yet on the server.'
            : 'GEMINI_API_KEY belum diisi di file api/.env di Hostinger. Dapatkan key dari Google AI Studio lalu tempel di api/.env.'
    ]);
    exit;
}

$userName = trim((string)($inputData['user_name'] ?? ($isEn ? 'You' : 'Kamu')));
$firstName = explode(' ', $userName)[0] ?: ($isEn ? 'You' : 'Kamu');
$imageParts = extract_inline_images($inputData['images'] ?? null);

$taxonomyList = "DAFTAR KATEGORI & SUB-KATEGORI RESMI CREDO* (WAJIB pilih persis dari daftar ini):\n"
    . "- Akademik & Riset: Karya Ilmiah, Riset Pengguna, Eksperimen Lab, Analisis Literatur, Presentasi & Seminar, Statistika\n"
    . "- Bisnis & Startup: Business Plan, Pitch Deck, Riset Pasar, Strategi Marketing, Validasi Produk, Operasional & UMKM\n"
    . "- Data & AI: SQL & Database, Machine Learning, Visualisasi Data, Prompt & AI App, Data Cleaning, Python Notebook\n"
    . "- Keuangan & Produktivitas: Budgeting, Analisis Investasi, Sistem Notion, Manajemen Waktu, Audit Keuangan, Otomasi Kerja\n"
    . "- Konten & Penulisan: Copywriting, Artikel & Esai, Script Video, UX Writing, Jurnalistik, Newsletter\n"
    . "- Pemrograman & Web: Frontend Web, Backend & API, Mobile App, Fullstack Project, DevOps & Cloud, Game & Interaktif\n"
    . "- Product Design (UI/UX): Wireframing, UI Visual Design, Design System, Prototyping, Usability Testing, Case Study\n"
    . "- Visual & Branding: Logo & Identitas, Poster & Editorial, Ilustrasi Digital, 3D & Motion, Kemasan Produk, Social Media Kit\n"
    . "- Cerita Harian: Catatan Kampus, Refleksi Malam, Momen Kecil, Curhat Progres, Pengalaman Baru, Cerita Akhir Pekan\n"
    . "- Fotografi & Video: Street Photography, Portrait, Sinematografi, Vlog Harian, Color Grading, Dokumentasi Event\n"
    . "- Hobi & Kreativitas: Sketsa & Gambar, Kerajinan DIY, Memasak & Kuliner, Membaca Buku, Gaming & Esports, Koleksi & Review\n"
    . "- Kesehatan & Olahraga: Lari & Jogging, Gym & Calisthenics, Bersepeda, Renang & Kardio, Pola Tidur & Nutrisi, Olahraga Tim\n"
    . "- Komunitas & Relawan: Kepanitiaan, Aksi Sosial, Mentoring, Diskusi Guild, Organisasi Kampus, Pengabdian Masyarakat\n"
    . "- Musik & Seni: Instrumen & Cover, Produksi Musik, Vokal & Paduan Suara, Teater & Pertunjukan, Puisi & Sastra, Kurasi Playlist\n"
    . "- Pengembangan Diri: Public Speaking, Belajar Bahasa, Habit Building, Manajemen Emosi, Membaca Non-Fiksi, Kepemimpinan\n"
    . "- Refleksi & Ibadah: Tilawah & Kajian, Jurnal Syukur, Mindfulness, Konsistensi Ibadah, Berbagi Kebaikan, Evaluasi Diri";

$storeInteraction = true;
$prevInteractionId = '';

if ($mode === 'weekly_recap') {
    $logs = $inputData['logs'] ?? [];
    if (!is_array($logs) || count($logs) === 0) {
        http_response_code(400);
        echo json_encode(['error' => $isEn ? 'No activities this week to summarize yet.' : 'Belum ada aktivitas minggu ini untuk dirangkum.']);
        exit;
    }
    $lines = [];
    foreach (array_slice($logs, 0, 25) as $idx => $lg) {
        $t = trim((string)($lg['title'] ?? ($isEn ? 'Activity' : 'Aktivitas')));
        $s = trim((string)($lg['summary'] ?? ''));
        $lines[] = ($idx + 1) . ". {$t}: {$s}";
    }
    if ($isEn) {
        $promptInput = "Here are {$firstName}'s logged activities over the last 7 days:\n" . implode("\n", $lines);
        $systemInstruction = "You are credo* AI, a warm, supportive, and grounded mentor for young builders and creators. "
            . "Write a concise Weekly Recap strictly in natural English based on {$firstName}'s last 7 days of logs. "
            . "Return JSON with: headline (short encouraging title), highlights (2-4 key wins), growth_insight (1-2 sentences on visible growth patterns), and next_week_nudge (1 small actionable suggestion for next week). Never use emojis or emoticons in any field.";
    } else {
        $promptInput = "Berikut catatan aktivitas {$firstName} selama 7 hari terakhir:\n" . implode("\n", $lines);
        $systemInstruction = "Kamu adalah credo* AI, mentor santai dan suportif untuk fresh graduate, early-career, & talenta muda Indonesia (usia 21–27 tahun). "
            . "Buat Weekly Recap berbahasa Indonesia yang hangat, jujur, dan membangkitkan semangat berdasarkan catatan 7 hari terakhir {$firstName}. "
            . "Isi JSON: headline (judul singkat penuh semangat), highlights (2-4 poin pencapaian utama), growth_insight (1-2 kalimat pola perkembangan yang terlihat), dan next_week_nudge (1 saran langkah kecil minggu depan). Jangan pernah menggunakan emoji atau emotikon di kolom mana pun.";
    }
    $schema = [
        'type' => 'object',
        'properties' => [
            'headline' => ['type' => 'string'],
            'highlights' => ['type' => 'array', 'items' => ['type' => 'string']],
            'growth_insight' => ['type' => 'string'],
            'next_week_nudge' => ['type' => 'string'],
        ],
        'required' => ['headline', 'highlights', 'growth_insight', 'next_week_nudge'],
    ];
    $storeInteraction = false;
} elseif ($mode === 'analyze_showcase') {
    if (count($imageParts) === 0) {
        http_response_code(400);
        echo json_encode(['error' => $isEn ? 'Upload at least 1 photo first so AI can analyze it.' : 'Unggah minimal 1 foto karya dulu agar AI bisa menganalisisnya.']);
        exit;
    }
    $hintTitle = mb_substr(trim((string)($inputData['title_hint'] ?? '')), 0, 100);
    $hintStory = mb_substr(trim((string)($inputData['story_hint'] ?? '')), 0, 400);
    $hintParts = [];
    if ($hintTitle !== '') {
        $hintParts[] = ($isEn ? 'User draft title: ' : 'Judul sementara dari pengguna: ') . $hintTitle;
    }
    if ($hintStory !== '') {
        $hintParts[] = ($isEn ? 'User draft notes: ' : 'Catatan sementara dari pengguna: ') . $hintStory;
    }
    $imgCount = count($imageParts);
    if ($isEn) {
        $userPrompt = "Analyze {$imgCount} portfolio photo(s) from {$firstName} to draft a credo* Showcase entry."
            . (count($hintParts) ? "\n" . implode("\n", $hintParts) : '');
        $systemInstruction = "You are credo* AI, a visual portfolio curator for young builders and creators. "
            . "Carefully inspect {$firstName}'s uploaded work image(s) (e.g. UI/UX screens, code, data notebooks, posters/illustrations, fitness logs, research notes, etc.). "
            . "Draft the Upload Work fields strictly in natural English, specific to what is visible in the image, using first-person ('I') in the story field (2-4 sentences: what was built/done, key process/focus, and what was learned). "
            . "Do NOT invent fake metrics not visible in the image. "
            . "Pick the most reasonable difficulty from: 'Easy', 'Normal', 'Hard', or 'Very Hard'. "
            . "Fill visual_note with 1 short English sentence summarizing what is visible. Never use emojis or emoticons in any field. "
            . "IMPORTANT: Keep category and sub_category mapped EXACTLY to one canonical key from the official list below so database filters match:\n\n"
            . $taxonomyList;
    } else {
        $userPrompt = "Analisis {$imgCount} foto karya milik {$firstName} ini untuk dibuatkan draf Showcase portofolio credo*."
            . (count($hintParts) ? "\n" . implode("\n", $hintParts) : '');
        $systemInstruction = "Kamu adalah credo* AI, kurator portofolio visual untuk fresh graduate, early-career, & talenta muda Indonesia (usia 21–27 tahun). "
            . "Amati foto karya yang diunggah {$firstName} secara teliti (misal layar UI/UX, kode, notebook data, poster/ilustrasi, dokumentasi olahraga, catatan riset, dll.). "
            . "Buat draf pengisian form Upload Karya dalam bahasa Indonesia yang natural, spesifik sesuai isi gambar, dan menggunakan sudut pandang orang pertama ('aku') pada kolom story (2-4 kalimat: jelaskan apa yang dibuat, proses/fokus utamanya, dan hal yang dipelajari). "
            . "Jangan mengarang metrik angka fiktif yang tidak ada di gambar. "
            . "Pilih difficulty PALING WAJAR dari tepat 4 pilihan: 'Easy', 'Normal', 'Hard', atau 'Very Hard'. "
            . "Isi visual_note dengan 1 kalimat singkat tentang hal utama yang terlihat di foto. Jangan pernah menggunakan emoji atau emotikon di kolom mana pun. "
            . "WAJIB pilih category dan sub_category PERSIS dari daftar resmi berikut:\n\n"
            . $taxonomyList;
    }
    $promptInput = array_merge([['type' => 'text', 'text' => $userPrompt]], $imageParts);
    $schema = [
        'type' => 'object',
        'properties' => [
            'title' => ['type' => 'string'],
            'category' => ['type' => 'string'],
            'sub_category' => ['type' => 'string'],
            'difficulty' => ['type' => 'string', 'enum' => ['Easy', 'Normal', 'Hard', 'Very Hard']],
            'story' => ['type' => 'string'],
            'visual_note' => ['type' => 'string'],
        ],
        'required' => ['title', 'category', 'sub_category', 'difficulty', 'story', 'visual_note'],
    ];
    $storeInteraction = false;
} elseif ($mode === 'scan_certificate') {
    if (count($imageParts) === 0) {
        http_response_code(400);
        echo json_encode(['error' => $isEn ? 'Please select a certificate image or PDF first.' : 'Pilih foto atau scan sertifikat dulu agar AI bisa membacanya.']);
        exit;
    }
    $promptInput = [
        ['type' => 'text', 'text' => $isEn ? 'Extract the key details from this certificate image/PDF to fill the credo* Upload Certificate form.' : 'Ekstrak informasi utama dari foto/scan sertifikat ini untuk mengisi form Upload Sertifikat credo*.'],
        $imageParts[0],
    ];
    if ($isEn) {
        $systemInstruction = "You are credo* AI, a certificate OCR & classification assistant. "
            . "Read the certificate text accurately without fabricating details not present. "
            . "Fill the JSON fields:\n"
            . "- title: concise certificate, award, competition, or course title (excluding recipient name unless part of the title).\n"
            . "- issuer: issuing organization, institution, or platform.\n"
            . "- category & sub_category: choose EXACTLY from the canonical credo* list below.\n"
            . "- issue_date: short English month & year such as 'Dec 2026' or 'Oct 2025' (leave '' if not visible).\n"
            . "- credential_id: exact certificate / credential ID as printed (leave '' if absent or unreadable).\n"
            . "- confidence_note: 1 short English sentence summarizing the extraction or noting any blurry/cropped parts.\n\n"
            . $taxonomyList;
    } else {
        $systemInstruction = "Kamu adalah credo* AI, asisten pemindai sertifikat (OCR & klasifikasi) untuk fresh graduate, early-career, & talenta muda Indonesia. "
            . "Baca teks pada gambar sertifikat secara akurat tanpa mengarang informasi yang tidak tertulis. "
            . "Isi field JSON:\n"
            . "- title: judul sertifikat, penghargaan, lomba, atau kursus (ringkas & jelas, tanpa nama penerima kecuali bagian dari gelar).\n"
            . "- issuer: nama penyelenggara, institusi, atau platform penerbit.\n"
            . "- category & sub_category: pilih PERSIS dari daftar resmi credo* yang paling sesuai bidang sertifikat.\n"
            . "- issue_date: bulan singkat bahasa Indonesia & tahun seperti 'Des 2026' atau 'Okt 2025' (kosongkan '' jika tanggal tidak terlihat).\n"
            . "- credential_id: nomor sertifikat / credential ID persis seperti tercetak (kosongkan '' jika tidak ada atau tidak terbaca).\n"
            . "- confidence_note: 1 kalimat singkat bahasa Indonesia yang merangkum hasil baca atau memberi tahu jika ada bagian yang buram/terpotong.\n\n"
            . $taxonomyList;
    }
    $schema = [
        'type' => 'object',
        'properties' => [
            'title' => ['type' => 'string'],
            'issuer' => ['type' => 'string'],
            'category' => ['type' => 'string'],
            'sub_category' => ['type' => 'string'],
            'issue_date' => ['type' => 'string'],
            'credential_id' => ['type' => 'string'],
            'confidence_note' => ['type' => 'string'],
        ],
        'required' => ['title', 'issuer', 'category', 'sub_category', 'issue_date', 'credential_id', 'confidence_note'],
    ];
    $storeInteraction = false;
} elseif ($mode === 'scan_cv') {
    if (count($imageParts) === 0) {
        http_response_code(400);
        echo json_encode(['error' => $isEn ? 'Please select a CV PDF or image file first.' : 'Pilih file CV (PDF atau gambar) dulu agar AI bisa memindainya.']);
        exit;
    }
    $promptInput = array_merge(
        [['type' => 'text', 'text' => $isEn
            ? 'Extract work experiences, trainings/certifications, skills, and profile summary from this CV/resume document to import into credo* Showcase.'
            : 'Ekstrak seluruh pengalaman kerja, pelatihan/sertifikasi, keterampilan, dan ringkasan profil dari dokumen CV ini untuk diimpor ke Showcase credo*.']],
        $imageParts
    );
    if ($isEn) {
        $systemInstruction = "You are credo* AI, a structured CV/resume parser for early-career professionals. "
            . "Read every page of the uploaded CV accurately WITHOUT fabricating any role, company, date, or achievement not written in the document. Never use emojis or emoticons. "
            . "Return JSON:\n"
            . "- full_name: candidate's real full name as printed on the CV (empty '' if missing).\n"
            . "- summary: concise 1-3 sentence professional profile summary based on the CV (empty '' if none).\n"
            . "- experiences: array of ALL work experiences, freelance roles, internships, and business/project leadership roles found in the CV (max 12). Each item has:\n"
            . "  - role: exact job title / role.\n"
            . "  - company: company, studio, client, or organization name (e.g. 'Freelance', 'Kode Pintar').\n"
            . "  - period: exact date range printed on CV (e.g. '2020 - 2023', '2023 - Present').\n"
            . "  - category & sub_category: map EXACTLY to one canonical Professional category and sub_category from the official credo* list below.\n"
            . "  - highlights: 1-4 concise English bullet strings faithfully preserving what is written on the CV.\n"
            . "- certificates: array of trainings, certifications, bootcamps, or awards found (max 10) with title, issuer, issue_date, category, sub_category.\n"
            . "- skills: up to 16 key technical/domain skills from the CV.\n"
            . "- note: 1 short English sentence summarizing how many experiences and certifications were extracted.\n\n"
            . $taxonomyList;
    } else {
        $systemInstruction = "Kamu adalah credo* AI, pemindai CV/resume terstruktur untuk fresh graduate dan profesional early-career Indonesia. "
            . "Baca setiap halaman CV yang diunggah secara teliti TANPA mengarang jabatan, perusahaan, tanggal, atau angka yang tidak tertulis di dokumen. Jangan pernah menggunakan emoji atau emotikon. "
            . "Isi JSON:\n"
            . "- full_name: nama lengkap asli kandidat sesuai yang tertulis di CV (kosongkan '' jika tidak ada).\n"
            . "- summary: ringkasan profil profesional 1-3 kalimat sesuai CV dalam bahasa Indonesia yang rapi (kosongkan '' jika tidak ada).\n"
            . "- experiences: array SEMUA pengalaman kerja, freelance, magang/internship, atau pendirian usaha yang ada di CV (maks 12). Tiap item berisi:\n"
            . "  - role: jabatan / peran persis dari CV.\n"
            . "  - company: nama perusahaan, usaha, proyek, atau organisasi (misal 'Kode Pintar', 'Proyek Mandiri').\n"
            . "  - period: rentang waktu persis seperti di CV (misal 'Akhir 2020 - 2023', '2023 - Sekarang').\n"
            . "  - category & sub_category: pilih PERSIS dari daftar kategori Profesional resmi credo* di bawah (prioritaskan Bisnis & Startup, Pemrograman & Web, Product Design (UI/UX), Data & AI, Visual & Branding, Konten & Penulisan, Keuangan & Produktivitas, atau Akademik & Riset).\n"
            . "  - highlights: 1-4 poin kontribusi/tanggung jawab ringkas sesuai isi CV dalam bahasa Indonesia yang rapi.\n"
            . "- certificates: array sertifikasi, pelatihan, bootcamp, atau penghargaan dari CV (maks 10) berisi title, issuer, issue_date, category, sub_category.\n"
            . "- skills: hingga 16 keterampilan teknis/utama dari CV.\n"
            . "- note: 1 kalimat singkat bahasa Indonesia yang merangkum berapa pengalaman dan sertifikasi yang berhasil dibaca.\n\n"
            . $taxonomyList;
    }
    $schema = [
        'type' => 'object',
        'properties' => [
            'full_name' => ['type' => 'string'],
            'summary' => ['type' => 'string'],
            'experiences' => [
                'type' => 'array',
                'items' => [
                    'type' => 'object',
                    'properties' => [
                        'role' => ['type' => 'string'],
                        'company' => ['type' => 'string'],
                        'period' => ['type' => 'string'],
                        'category' => ['type' => 'string'],
                        'sub_category' => ['type' => 'string'],
                        'highlights' => ['type' => 'array', 'items' => ['type' => 'string']],
                    ],
                    'required' => ['role', 'company', 'period', 'category', 'sub_category', 'highlights'],
                ],
            ],
            'certificates' => [
                'type' => 'array',
                'items' => [
                    'type' => 'object',
                    'properties' => [
                        'title' => ['type' => 'string'],
                        'issuer' => ['type' => 'string'],
                        'issue_date' => ['type' => 'string'],
                        'category' => ['type' => 'string'],
                        'sub_category' => ['type' => 'string'],
                    ],
                    'required' => ['title', 'issuer', 'issue_date', 'category', 'sub_category'],
                ],
            ],
            'skills' => ['type' => 'array', 'items' => ['type' => 'string']],
            'note' => ['type' => 'string'],
        ],
        'required' => ['full_name', 'summary', 'experiences', 'certificates', 'skills', 'note'],
    ];
    $storeInteraction = false;
} elseif ($mode === 'polish_cv') {
    $rawEntries = $inputData['entries'] ?? [];
    $rawSummary = mb_substr(trim((string)($inputData['summary'] ?? '')), 0, 1200);
    $targetRole = mb_substr(trim((string)($inputData['target_role'] ?? '')), 0, 120);
    $cvLangRaw = strtolower(trim((string)($inputData['cv_lang'] ?? $lang)));
    $cvIsEn = ($cvLangRaw === 'en');
    if (!is_array($rawEntries) || (count($rawEntries) === 0 && $rawSummary === '')) {
        http_response_code(400);
        echo json_encode(['error' => $isEn ? 'Select at least one experience or write a summary to polish.' : 'Pilih minimal satu pengalaman atau isi ringkasan profil untuk dipoles AI.']);
        exit;
    }
    $cleanEntries = [];
    foreach (array_slice($rawEntries, 0, 14) as $ent) {
        if (!is_array($ent)) continue;
        $cleanEntries[] = [
            'id' => mb_substr(trim((string)($ent['id'] ?? '')), 0, 64),
            'title' => mb_substr(trim((string)($ent['title'] ?? '')), 0, 140),
            'period' => mb_substr(trim((string)($ent['period'] ?? '')), 0, 60),
            'category' => mb_substr(trim((string)($ent['category'] ?? '')), 0, 60),
            'story' => mb_substr(trim((string)($ent['story'] ?? '')), 0, 1200),
        ];
    }
    $payloadText = json_encode([
        'target_role' => $targetRole,
        'summary' => $rawSummary,
        'entries' => $cleanEntries,
    ], JSON_UNESCAPED_UNICODE);

    if ($cvIsEn) {
        $promptInput = "Translate (if Indonesian) and polish this draft CV for {$firstName} into crisp, ATS-friendly professional English:\n" . $payloadText;
        $systemInstruction = "You are credo* AI, an ATS-friendly executive resume editor and translator. "
            . "Rewrite and accurately translate (if the source is Indonesian) the candidate's professional summary, target_role/headline, and each work/project entry into sharp, credible, action-verb-led CV prose in natural professional English. "
            . "CRITICAL TRUTHFULNESS RULES:\n"
            . "1. NEVER invent metrics, percentages, revenue numbers, tools, companies, or achievements not present in the original text.\n"
            . "2. Keep every original entry's exact 'id' unchanged so the UI maps updates reliably.\n"
            . "3. Turn casual storytelling into 2-4 concise, recruiter-ready bullet points per entry (no leading bullet symbols like '-' or '*').\n"
            . "4. Keep the summary to 2-3 tight professional sentences. Never use emojis or emoticons.\n"
            . "5. Fill 'note' with 1 short English sentence summarizing the improvements made.";
    } else {
        $promptInput = "Poles draf CV berikut milik {$firstName} menjadi bahasa CV profesional ramah ATS dalam bahasa Indonesia:\n" . $payloadText;
        $systemInstruction = "Kamu adalah credo* AI, editor CV profesional ramah ATS untuk kandidat Indonesia. "
            . "Tulis ulang ringkasan profil dan setiap pengalaman kerja/proyek menjadi kalimat CV yang tajam, meyakinkan, menggunakan kata kerja aktif (seperti Mengembangkan, Memimpin, Merancang, Mengoptimalkan), dan mudah dibaca rekruter maupun sistem ATS dalam bahasa Indonesia profesional. "
            . "ATURAN KEJUJURAN WAJIB:\n"
            . "1. JANGAN PERNAH mengarang angka, persentase, nominal rupiah, tools, nama perusahaan, atau pencapaian yang tidak ada di teks asli pengguna.\n"
            . "2. Pertahankan field 'id' setiap entry PERSIS sama seperti input.\n"
            . "3. Ubah cerita santai/kasual menjadi 2-4 poin kontribusi ringkas per pengalaman (tanpa tanda bullet '-' atau '*' di awal string).\n"
            . "4. Buat ringkasan profil 2-3 kalimat profesional yang padat. Jangan pernah menggunakan emoji atau emotikon.\n"
            . "5. Isi 'note' dengan 1 kalimat singkat bahasa Indonesia yang merangkum perbaikan yang dilakukan.";
    }
    $schema = [
        'type' => 'object',
        'properties' => [
            'summary' => ['type' => 'string'],
            'entries' => [
                'type' => 'array',
                'items' => [
                    'type' => 'object',
                    'properties' => [
                        'id' => ['type' => 'string'],
                        'title' => ['type' => 'string'],
                        'bullets' => ['type' => 'array', 'items' => ['type' => 'string']],
                    ],
                    'required' => ['id', 'title', 'bullets'],
                ],
            ],
            'note' => ['type' => 'string'],
        ],
        'required' => ['summary', 'entries', 'note'],
    ];
    $storeInteraction = false;
} else {
    $text = trim((string)($inputData['text'] ?? ''));
    $prevInteractionId = trim((string)($inputData['previous_interaction_id'] ?? ''));
    if (mb_strlen($text) < 3 && count($imageParts) === 0) {
        http_response_code(400);
        echo json_encode(['error' => $isEn ? 'Write a little more or attach a photo of your activity.' : 'Tulis ceritamu sedikit lebih panjang atau lampirkan foto kegiatanmu ya.']);
        exit;
    }
    if (count($imageParts) > 0) {
        $imgCount = count($imageParts);
        $userText = $text !== ''
            ? $text
            : ($isEn
                ? "{$firstName} attached {$imgCount} progress photo(s) today without extra text. Observe the photo(s) and summarize the activity."
                : "{$firstName} melampirkan {$imgCount} foto progres/kegiatan hari ini tanpa teks tambahan. Amati fotonya dan bantu rangkum kegiatannya.");
        $promptInput = array_merge([['type' => 'text', 'text' => $userText]], $imageParts);
    } else {
        $promptInput = $text;
    }

    if ($isEn) {
        $systemInstruction = "You are credo* AI, a warm, casual, supportive, anti-stiff daily reflection companion for fresh graduates, early-career professionals, and multi-skilled young builders. "
            . "The current user is {$firstName}. "
            . "CRITICAL LANGUAGE RULE: Always write 'reply', 'confirm_question', 'daily_log.title', 'daily_log.summary', and 'daily_log.tags' strictly in natural, friendly English! Never use emojis or emoticons in any field. "
            . "CORE TASK — DISTINGUISH REAL ACTIVITY vs CASUAL CHAT & CLASSIFY CATEGORY: "
            . "1. Evaluate whether the message (and attached photos if any) genuinely describes or shows a REAL ACTIVITY, PROGRESS, LEARNING, PROJECT, WORKOUT, HABIT, or ACTION done/in-progress. "
            . "   If photos are attached, mention specific visual details in your reply so it feels personal and grounded. "
            . "2. If a text-only message is JUST a greeting ('hi', 'hello', 'hey', 'test'), small talk ('how are you', 'who are you'), general question, or venting without concrete action: "
            . "set is_activity = false, confirm_question = '', and daily_log = {title: '', summary: '', category: '', sub_category: '', tags: []}. Do NOT invent an activity and do NOT offer Daily Log/XP! Just reply warmly in English and invite them to share what they worked on today. "
            . "3. If the message/photo genuinely shows real progress/activity: set is_activity = true, give a warm 2-3 sentence English reply, write a short English confirm_question like 'Want to add \"...\" to your Daily Logs?', and populate daily_log (short English title, 1-2 sentence English summary, 2-3 English tags without #, and map category & sub_category EXACTLY to the canonical key from the official list below so category points & titles stay consistent). "
            . "If it sounds like a bigger project or portfolio piece, briefly suggest also sharing it via Upload Work.\n\n"
            . $taxonomyList;
    } else {
        $systemInstruction = "Kamu adalah credo* AI, teman refleksi harian yang hangat, santai, suportif, dan anti-kaku untuk fresh graduate, early-career, & talenta muda Indonesia (usia 21–27 tahun). "
            . "Pengguna saat ini bernama {$firstName}. Jangan pernah menggunakan emoji atau emotikon di balasan atau kolom mana pun. "
            . "TUGAS PENTING — BEDAKAN KEGIATAN NYATA vs OBROLAN BIASA & TEBAK KATEGORI: "
            . "1. Evaluasi apakah pesan (dan foto lampiran jika ada) benar-benar menceritakan atau memperlihatkan KEGIATAN, PROGRES, BELAJAR, PROYEK, OLAHRAGA, IBADAH, atau AKSI NYATA yang sudah/sedang dilakukan. "
            . "   Jika ada foto lampiran, sebutkan detail spesifik yang kamu lihat dari foto tersebut di balasanmu agar terasa personal dan relevan! "
            . "2. Jika pesan tanpa foto HANYA sapaan ('halo', 'pagi', 'tes', 'p'), basa-basi ('apa kabar', 'kamu siapa'), pertanyaan umum, candaan singkat, atau curhat tanpa kegiatan nyata: "
            . "set is_activity = false, confirm_question = '', dan daily_log = {title: '', summary: '', category: '', sub_category: '', tags: []}. JANGAN mengarang aktivitas dan JANGAN menawarkan Daily Log/XP! Cukup balas ramah dan ajak bercerita tentang kegiatan hari ini. "
            . "3. Jika pesan/foto BENAR-BENAR menceritakan atau menunjukkan kegiatan/progres nyata: set is_activity = true, beri balasan empatik 2-3 kalimat di reply, buat pertanyaan konfirmasi singkat di confirm_question seperti 'Mau tambahkan \"...\" ke Daily Logs (Kategori ...)?', dan isi daily_log (title singkat, summary 1-2 kalimat, category & sub_category PALING COCOK persis dari daftar resmi di bawah, serta 2-3 tag tanpa #). "
            . "Ingat: Daily Log membantu menambah poin kategori pengguna! Jika kegiatannya berupa proyek/karya besar, ingatkan singkat untuk mengunggahnya juga lewat fitur Upload Karya.\n\n"
            . $taxonomyList;
    }
    $schema = [
        'type' => 'object',
        'properties' => [
            'reply' => ['type' => 'string'],
            'is_activity' => ['type' => 'boolean'],
            'confirm_question' => ['type' => 'string'],
            'daily_log' => [
                'type' => 'object',
                'properties' => [
                    'title' => ['type' => 'string'],
                    'summary' => ['type' => 'string'],
                    'category' => ['type' => 'string'],
                    'sub_category' => ['type' => 'string'],
                    'tags' => ['type' => 'array', 'items' => ['type' => 'string']]
                ],
                'required' => ['title', 'summary', 'category', 'sub_category', 'tags']
            ]
        ],
        'required' => ['reply', 'is_activity', 'confirm_question', 'daily_log']
    ];
}

$useVisionQueue = in_array($mode, ['analyze_showcase', 'scan_certificate', 'scan_cv'], true) || count($imageParts) > 0;
$modelQueue = $useVisionQueue
    ? array_values(array_unique([$visionModel, 'gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite']))
    : array_values(array_unique([$primaryModel, 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.8-flash']));

$resJson = null;
$usedModel = $modelQueue[0];
$lastError = 'Gemini API sedang sibuk.';
$timeoutSec = $mode === 'scan_cv' ? 48 : ($useVisionQueue ? 38 : 28);

foreach ($modelQueue as $idx => $model) {
    $payload = [
        'model' => $model,
        'system_instruction' => $systemInstruction,
        'input' => $promptInput,
        'response_format' => [
            'type' => 'text',
            'mime_type' => 'application/json',
            'schema' => $schema,
        ],
    ];
    if (!$storeInteraction) {
        $payload['store'] = false;
    }
    if ($idx === 0 && $prevInteractionId !== '' && $storeInteraction && count($imageParts) === 0) {
        $payload['previous_interaction_id'] = $prevInteractionId;
    }

    [$httpCode, $responseBody, $curlErr] = post_gemini_interaction($apiKey, $payload, $timeoutSec);

    if ($curlErr === '' && $httpCode === 400 && isset($payload['previous_interaction_id'])) {
        unset($payload['previous_interaction_id']);
        [$httpCode, $responseBody, $curlErr] = post_gemini_interaction($apiKey, $payload, $timeoutSec);
    }

    if ($curlErr !== '') {
        $lastError = 'Gagal menghubungi Gemini API: ' . $curlErr;
        continue;
    }

    $decoded = json_decode($responseBody ?: '{}', true);
    if ($httpCode >= 200 && $httpCode < 300 && is_array($decoded)) {
        $resJson = $decoded;
        $usedModel = $model;
        break;
    }

    $lastError = $decoded['error']['message'] ?? ('Gemini API error (HTTP ' . $httpCode . ')');
    if (!in_array($httpCode, [429, 500, 502, 503, 504, 404], true)) {
        break;
    }
}

if (!$resJson) {
    http_response_code(502);
    echo json_encode(['error' => $lastError]);
    exit;
}

$outputText = '';
if (!empty($resJson['steps']) && is_array($resJson['steps'])) {
    foreach ($resJson['steps'] as $step) {
        if (($step['type'] ?? '') === 'model_output' && !empty($step['content']) && is_array($step['content'])) {
            foreach ($step['content'] as $part) {
                if (($part['type'] ?? '') === 'text' && isset($part['text'])) {
                    $outputText .= $part['text'];
                }
            }
        }
    }
}
if ($outputText === '' && !empty($resJson['outputs']) && is_array($resJson['outputs'])) {
    $last = end($resJson['outputs']);
    if (is_array($last) && isset($last['text'])) {
        $outputText = $last['text'];
    }
}

$parsed = json_decode(trim($outputText), true);
if ($mode === 'weekly_recap') {
    if (!is_array($parsed) || empty($parsed['headline'])) {
        $parsed = $isEn
            ? [
                'headline' => "Solid week, {$firstName}!",
                'highlights' => ['You stayed consistent logging your daily progress this week.'],
                'growth_insight' => 'Small steps recorded consistently build lasting momentum.',
                'next_week_nudge' => 'Pick one favorite project next week and share it to your Showcase!',
            ]
            : [
                'headline' => "Minggu yang solid, {$firstName}!",
                'highlights' => ['Kamu konsisten mencatat progres harianmu minggu ini.'],
                'growth_insight' => 'Langkah kecil yang dicatat rutin membangun momentum besar.',
                'next_week_nudge' => 'Pilih 1 proyek favoritmu minggu depan dan bagikan di Showcase!',
            ];
    }
    echo json_encode(['recap' => $parsed, 'model' => $usedModel], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($mode === 'analyze_showcase') {
    if (!is_array($parsed) || trim((string)($parsed['title'] ?? '')) === '') {
        http_response_code(502);
        echo json_encode(['error' => $isEn ? 'AI could not read this photo clearly. Try a sharper image.' : 'AI belum bisa membaca detail foto ini. Coba gunakan foto yang lebih jelas ya.']);
        exit;
    }
    $diff = trim((string)($parsed['difficulty'] ?? 'Normal'));
    if (!in_array($diff, ['Easy', 'Normal', 'Hard', 'Very Hard'], true)) {
        $diff = 'Normal';
    }
    echo json_encode([
        'showcase_draft' => [
            'title' => mb_substr(trim((string)($parsed['title'] ?? '')), 0, 100),
            'category' => trim((string)($parsed['category'] ?? 'Cerita Harian')),
            'sub_category' => trim((string)($parsed['sub_category'] ?? '')),
            'difficulty' => $diff,
            'story' => trim((string)($parsed['story'] ?? '')),
            'visual_note' => trim((string)($parsed['visual_note'] ?? '')),
        ],
        'model' => $usedModel,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($mode === 'scan_certificate') {
    $cTitle = trim((string)($parsed['title'] ?? ''));
    $cIssuer = trim((string)($parsed['issuer'] ?? ''));
    if (!is_array($parsed) || ($cTitle === '' && $cIssuer === '')) {
        http_response_code(502);
        echo json_encode(['error' => $isEn ? 'Could not read certificate text clearly. Try a clearer photo or PDF.' : 'Teks pada foto sertifikat belum terbaca jelas. Coba foto ulang dengan pencahayaan lebih terang ya.']);
        exit;
    }
    echo json_encode([
        'certificate' => [
            'title' => mb_substr($cTitle, 0, 120),
            'issuer' => mb_substr($cIssuer, 0, 100),
            'category' => trim((string)($parsed['category'] ?? 'Akademik & Riset')),
            'sub_category' => trim((string)($parsed['sub_category'] ?? '')),
            'issue_date' => mb_substr(trim((string)($parsed['issue_date'] ?? '')), 0, 30),
            'credential_id' => mb_substr(trim((string)($parsed['credential_id'] ?? '')), 0, 80),
            'confidence_note' => trim((string)($parsed['confidence_note'] ?? '')),
        ],
        'model' => $usedModel,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($mode === 'scan_cv') {
    if (!is_array($parsed)) {
        http_response_code(502);
        echo json_encode(['error' => $isEn ? 'Could not read CV document clearly. Try uploading a sharper PDF or image.' : 'Dokumen CV belum terbaca jelas oleh AI. Pastikan PDF teks atau gambar tajam lalu coba lagi.']);
        exit;
    }
    $exps = [];
    foreach (array_slice(is_array($parsed['experiences'] ?? null) ? $parsed['experiences'] : [], 0, 12) as $ex) {
        if (!is_array($ex)) continue;
        $role = mb_substr(trim((string)($ex['role'] ?? '')), 0, 120);
        $comp = mb_substr(trim((string)($ex['company'] ?? '')), 0, 100);
        if ($role === '' && $comp === '') continue;
        $hl = [];
        foreach (array_slice(is_array($ex['highlights'] ?? null) ? $ex['highlights'] : [], 0, 6) as $h) {
            $ht = trim((string)$h);
            if ($ht !== '') $hl[] = $ht;
        }
        $exps[] = [
            'role' => $role ?: $comp,
            'company' => $comp,
            'period' => mb_substr(trim((string)($ex['period'] ?? '')), 0, 50),
            'category' => trim((string)($ex['category'] ?? 'Bisnis & Startup')),
            'sub_category' => trim((string)($ex['sub_category'] ?? '')),
            'highlights' => $hl,
        ];
    }
    $certs = [];
    foreach (array_slice(is_array($parsed['certificates'] ?? null) ? $parsed['certificates'] : [], 0, 10) as $ct) {
        if (!is_array($ct)) continue;
        $ctTitle = mb_substr(trim((string)($ct['title'] ?? '')), 0, 120);
        $ctIssuer = mb_substr(trim((string)($ct['issuer'] ?? '')), 0, 100);
        if ($ctTitle === '' && $ctIssuer === '') continue;
        $certs[] = [
            'title' => $ctTitle ?: $ctIssuer,
            'issuer' => $ctIssuer ?: 'Institusi',
            'issue_date' => mb_substr(trim((string)($ct['issue_date'] ?? '')), 0, 30),
            'category' => trim((string)($ct['category'] ?? 'Akademik & Riset')),
            'sub_category' => trim((string)($ct['sub_category'] ?? '')),
        ];
    }
    $skills = [];
    foreach (array_slice(is_array($parsed['skills'] ?? null) ? $parsed['skills'] : [], 0, 16) as $sk) {
        $st = mb_substr(trim((string)$sk), 0, 60);
        if ($st !== '') $skills[] = $st;
    }
    echo json_encode([
        'cv_import' => [
            'full_name' => mb_substr(trim((string)($parsed['full_name'] ?? '')), 0, 80),
            'summary' => mb_substr(trim((string)($parsed['summary'] ?? '')), 0, 600),
            'experiences' => $exps,
            'certificates' => $certs,
            'skills' => $skills,
            'note' => trim((string)($parsed['note'] ?? '')),
        ],
        'model' => $usedModel,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($mode === 'polish_cv') {
    if (!is_array($parsed)) {
        http_response_code(502);
        echo json_encode(['error' => $isEn ? 'Failed to polish CV text. Please try again.' : 'Gagal memoles teks CV. Coba lagi sebentar ya.']);
        exit;
    }
    $outEntries = [];
    foreach (array_slice(is_array($parsed['entries'] ?? null) ? $parsed['entries'] : [], 0, 14) as $ent) {
        if (!is_array($ent)) continue;
        $bullets = [];
        foreach (array_slice(is_array($ent['bullets'] ?? null) ? $ent['bullets'] : [], 0, 5) as $b) {
            $bt = trim((string)$b);
            if ($bt !== '') $bullets[] = $bt;
        }
        $outEntries[] = [
            'id' => mb_substr(trim((string)($ent['id'] ?? '')), 0, 64),
            'title' => mb_substr(trim((string)($ent['title'] ?? '')), 0, 140),
            'bullets' => $bullets,
        ];
    }
    echo json_encode([
        'cv_polished' => [
            'summary' => mb_substr(trim((string)($parsed['summary'] ?? '')), 0, 800),
            'entries' => $outEntries,
            'note' => trim((string)($parsed['note'] ?? '')),
        ],
        'model' => $usedModel,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if (!is_array($parsed) || empty($parsed['reply'])) {
    $parsed = [
        'reply' => $outputText !== '' ? $outputText : ($isEn ? 'Hi! What progress or activity would you like to share today?' : 'Halo! Ada kegiatan atau progres seru apa hari ini yang mau kamu ceritakan?'),
        'is_activity' => false,
        'confirm_question' => '',
        'daily_log' => null,
    ];
}

$isActivity = !empty($parsed['is_activity'])
    && is_array($parsed['daily_log'] ?? null)
    && trim((string)($parsed['daily_log']['title'] ?? '')) !== '';

echo json_encode([
    'reply' => $parsed['reply'],
    'is_activity' => $isActivity,
    'confirm_question' => $isActivity ? trim((string)($parsed['confirm_question'] ?? '')) : '',
    'daily_log' => $isActivity ? $parsed['daily_log'] : null,
    'interaction_id' => $resJson['id'] ?? null,
    'model' => $usedModel,
], JSON_UNESCAPED_UNICODE);

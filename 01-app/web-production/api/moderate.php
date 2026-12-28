<?php
declare(strict_types=1);

/**
 * credo* Content & NSFW Moderation Engine (Gemini Flash Vision + Deterministic Text Filter)
 * - Direct POST /api/moderate.php: scans text + up to 3 image/video-frame thumbnails
 * - Included as library (define('CREDO_MODERATE_LIB_ONLY', true)): exposes credo_moderate_content()
 */

function credo_fast_text_filter(string $text): ?array {
    $clean = strtolower(trim($text));
    if ($clean === '') {
        return null;
    }

    // 1. Indonesian judi online / spam patterns
    $judolPatterns = [
        '/\b(slot\s*gacor|gacor\s*hari\s*ini|maxwin|zeus\s*gacor|pragmatic\s*play|sbobet|togel\s*online|bandar\s*togel|depo\s*10k|depo\s*pulsa|link\s*gacor|situs\s*slot|judi\s*online|judol|rtp\s*live\s*slot|scatter\s*hitam)\b/iu',
    ];
    foreach ($judolPatterns as $pat) {
        if (preg_match($pat, $clean)) {
            return [
                'action' => 'block',
                'category' => 'spam_judol',
                'confidence' => 0.99,
                'reason' => 'Konten terdeteksi sebagai promosi judi online / spam terlarang.',
            ];
        }
    }

    // 2. Explicit NSFW / pornography solicitation patterns
    $nsfwPatterns = [
        '/\b(bokep|porno|pornografi|open\s*bo|vcs\s*murah|jual\s*konten\s*18\+|link\s*bokep|ngentot|memek|kontol|pepek|colmek|colok\s*memek|bugil\s*bugil|nude\s*leaks|onlyfans\s*leak)\b/iu',
    ];
    foreach ($nsfwPatterns as $pat) {
        if (preg_match($pat, $clean)) {
            return [
                'action' => 'block',
                'category' => 'nsfw_text',
                'confidence' => 0.98,
                'reason' => 'Teks terdeteksi mengandung konten dewasa / eksplisit (NSFW).',
            ];
        }
    }

    return null;
}

function credo_call_gemini_moderation(array $env, string $text, array $imageParts, string $context = 'post'): array {
    $apiKey = trim((string)($env['GEMINI_API_KEY'] ?? ''));
    if ($apiKey === '') {
        return ['action' => 'allow', 'category' => 'safe', 'confidence' => 0.0, 'reason' => '', 'degraded' => true];
    }

    $model = trim((string)($env['GEMINI_MODEL'] ?? 'gemini-2.5-flash'));
    if ($model === '') {
        $model = 'gemini-2.5-flash';
    }

    $systemPrompt = <<<PROMPT
Kamu adalah sistem moderasi keamanan konten (Trust & Safety) untuk aplikasi credo* (platform diary progres harian dan portofolio karya mahasiswa/kreator Indonesia).
Evaluasi teks dan/atau gambar berikut untuk mendeteksi:
1. nudity_sexual: ketelanjangan eksplisit, pornografi, aktivitas seksual, konten dewasa 18+.
2. gore_violence: darah berlebihan, mutilasi, penyiksaan, kekerasan ekstrem, self-harm.
3. hate_harassment: ujaran kebencian berat, ancaman kekerasan, pelecehan ekstrem.
4. spam_scam: promosi judi online, penipuan, phishing.
5. safe: aman untuk komunitas umum.

ATURAN PENTING (HINDARI FALSE POSITIVE):
- Foto olahraga/gym/lari/renang wajar, foto seni/ilustrasi anatomi wajar, foto medis/edukasi, meme santai, atau curhatan harian yang jujur adalah SAFE.
- Hanya tandai tidak aman jika benar-benar eksplisit, vulgar, berbahaya, atau jelas melanggar.

Balas HANYA JSON valid dengan format persis:
{"safe": true/false, "category": "safe|nudity_sexual|gore_violence|hate_harassment|spam_scam", "confidence": 0.0, "reason_id": "alasan singkat bahasa Indonesia jika tidak aman, kosong jika aman"}
PROMPT;

    $parts = [
        ['text' => $systemPrompt . "\n\nKonteks: " . $context . ($text !== '' ? "\nTeks pengguna:\n" . mb_substr($text, 0, 1500) : "\n(Hanya media gambar)")],
    ];
    foreach (array_slice($imageParts, 0, 3) as $img) {
        if (!empty($img['mime_type']) && !empty($img['data'])) {
            $parts[] = [
                'inline_data' => [
                    'mime_type' => $img['mime_type'],
                    'data' => $img['data'],
                ],
            ];
        }
    }

    $payload = [
        'contents' => [['role' => 'user', 'parts' => $parts]],
        'generationConfig' => [
            'temperature' => 0.0,
            'maxOutputTokens' => 220,
            'responseMimeType' => 'application/json',
        ],
    ];

    $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':generateContent?key=' . rawurlencode($apiKey);
    $ch = curl_init($url);
    if ($ch === false) {
        return ['action' => 'allow', 'category' => 'safe', 'confidence' => 0.0, 'reason' => '', 'degraded' => true];
    }
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_TIMEOUT => 14,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    ]);
    $raw = curl_exec($ch);
    $status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($status !== 200 || !is_string($raw) || $raw === '') {
        return ['action' => 'allow', 'category' => 'safe', 'confidence' => 0.0, 'reason' => '', 'degraded' => true];
    }

    $resp = json_decode($raw, true);
    if (!is_array($resp)) {
        return ['action' => 'allow', 'category' => 'safe', 'confidence' => 0.0, 'reason' => '', 'degraded' => true];
    }

    // If Gemini's own built-in safety filter blocked the prompt/media outright -> hard block!
    $blockReason = strtoupper((string)($resp['promptFeedback']['blockReason'] ?? ''));
    $finishReason = strtoupper((string)($resp['candidates'][0]['finishReason'] ?? ''));
    if (in_array($blockReason, ['SAFETY', 'PROHIBITED_CONTENT', 'SEXUALLY_EXPLICIT'], true) || $finishReason === 'SAFETY') {
        return [
            'action' => 'block',
            'category' => 'nsfw_visual',
            'confidence' => 0.98,
            'reason' => 'Media terdeteksi melanggar pedoman keamanan (NSFW/kekerasan eksplisit).',
        ];
    }

    $txt = '';
    foreach (($resp['candidates'][0]['content']['parts'] ?? []) as $p) {
        if (isset($p['text'])) {
            $txt .= (string)$p['text'];
        }
    }
    $txt = trim($txt);
    $txt = preg_replace('/^```(?:json)?\s*|\s*```$/i', '', $txt) ?? $txt;
    $parsed = json_decode($txt, true);
    if (!is_array($parsed)) {
        if (preg_match('/\{.*\}/s', $txt, $m)) {
            $parsed = json_decode($m[0], true);
        }
    }
    if (!is_array($parsed)) {
        return ['action' => 'allow', 'category' => 'safe', 'confidence' => 0.0, 'reason' => '', 'degraded' => true];
    }

    $isSafe = (bool)($parsed['safe'] ?? true);
    $category = (string)($parsed['category'] ?? 'safe');
    $confidence = max(0.0, min(1.0, (float)($parsed['confidence'] ?? 0.0)));
    $reason = trim((string)($parsed['reason_id'] ?? ''));

    if (!$isSafe && $category !== 'safe') {
        if ($confidence >= 0.85) {
            return [
                'action' => 'block',
                'category' => $category,
                'confidence' => $confidence,
                'reason' => $reason !== '' ? $reason : 'Konten terdeteksi melanggar pedoman komunitas credo* (NSFW/berbahaya).',
            ];
        }
        if ($confidence >= 0.55) {
            return [
                'action' => 'flag',
                'category' => $category,
                'confidence' => $confidence,
                'reason' => $reason !== '' ? $reason : 'Konten ditandai otomatis untuk ditinjau Admin.',
            ];
        }
    }

    return ['action' => 'allow', 'category' => 'safe', 'confidence' => $confidence, 'reason' => ''];
}

function credo_moderate_content(array $env, string $text, array $imageParts = [], string $context = 'post'): array {
    $fast = credo_fast_text_filter($text);
    if ($fast !== null) {
        return $fast;
    }
    if (empty($imageParts) && mb_strlen(trim($text)) < 12) {
        return ['action' => 'allow', 'category' => 'safe', 'confidence' => 0.0, 'reason' => ''];
    }
    return credo_call_gemini_moderation($env, $text, $imageParts, $context);
}

// ==================== DIRECT HTTP ENDPOINT HANDLER ====================
if (!defined('CREDO_MODERATE_LIB_ONLY')) {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');

    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        http_response_code(405);
        echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
        exit;
    }

    // Origin check
    $host = strtolower(trim((string)($_SERVER['HTTP_HOST'] ?? '')));
    $origin = trim((string)($_SERVER['HTTP_ORIGIN'] ?? ''));
    $referer = trim((string)($_SERVER['HTTP_REFERER'] ?? ''));
    $checkUrl = $origin !== '' ? $origin : $referer;
    if ($checkUrl !== '') {
        $parsedHost = strtolower((string)parse_url($checkUrl, PHP_URL_HOST));
        $allowedHosts = array_filter([
            preg_replace('/:\d+$/', '', $host),
            'credo.web.id',
            'www.credo.web.id',
            'localhost',
            '127.0.0.1',
        ]);
        if ($parsedHost === '' || !in_array($parsedHost, $allowedHosts, true)) {
            http_response_code(403);
            echo json_encode(['ok' => false, 'error' => 'Forbidden origin']);
            exit;
        }
    }

    // Load .env
    $env = [];
    foreach ([__DIR__ . '/.env', dirname(__DIR__) . '/.env'] as $envPath) {
        if (is_readable($envPath)) {
            foreach (file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
                $t = trim($line);
                if ($t === '' || str_starts_with($t, '#') || !str_contains($t, '=')) continue;
                [$k, $v] = explode('=', $t, 2);
                $env[trim($k)] = trim($v, " \t\n\r\0\x0B\"'");
            }
            break;
        }
    }

    // Basic size guard (max 6 MB JSON for 3 compressed thumbnails)
    if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 6 * 1024 * 1024) {
        http_response_code(413);
        echo json_encode(['ok' => false, 'error' => 'Payload moderasi terlalu besar.']);
        exit;
    }

    $body = json_decode((string)file_get_contents('php://input'), true);
    if (!is_array($body)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Body JSON tidak valid.']);
        exit;
    }

    $text = trim((string)($body['text'] ?? ''));
    $context = preg_replace('/[^a-z0-9_-]/i', '', (string)($body['context'] ?? 'post')) ?: 'post';
    $rawImages = is_array($body['images'] ?? null) ? $body['images'] : [];
    $imageParts = [];
    $allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];

    foreach (array_slice($rawImages, 0, 3) as $item) {
        $mime = 'image/jpeg';
        $b64 = '';
        if (is_string($item) && str_starts_with($item, 'data:') && str_contains($item, ';base64,')) {
            [$hdr, $b64] = explode(';base64,', $item, 2);
            $mime = strtolower(trim(substr($hdr, 5)));
        } elseif (is_array($item) && !empty($item['data'])) {
            $mime = strtolower(trim((string)($item['mime_type'] ?? 'image/jpeg')));
            $b64 = (string)$item['data'];
            if (str_starts_with($b64, 'data:') && str_contains($b64, ';base64,')) {
                [, $b64] = explode(';base64,', $b64, 2);
            }
        }
        $b64 = preg_replace('/\s+/', '', $b64) ?? '';
        if ($b64 !== '' && strlen($b64) <= 2200000 && in_array($mime, $allowedMimes, true)) {
            $imageParts[] = ['mime_type' => $mime, 'data' => $b64];
        }
    }

    $result = credo_moderate_content($env, $text, $imageParts, $context);
    echo json_encode(array_merge(['ok' => true], $result), JSON_UNESCAPED_UNICODE);
}

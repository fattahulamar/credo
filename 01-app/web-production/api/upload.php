<?php
declare(strict_types=1);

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
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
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
    echo json_encode(['ok' => false, 'error' => 'Forbidden origin']);
    exit;
}

if (!check_ip_burst_limit('upload', 30)) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'Terlalu banyak permintaan unggah dalam waktu singkat. Coba lagi 1 menit lagi.']);
    exit;
}

function load_env_vars(): array {
    $candidates = [__DIR__ . '/.env', dirname(__DIR__) . '/.env'];
    $vars = [];
    foreach ($candidates as $envPath) {
        if (is_readable($envPath)) {
            $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            if (is_array($lines)) {
                foreach ($lines as $line) {
                    $trimmed = trim($line);
                    if ($trimmed === '' || str_starts_with($trimmed, '#') || !str_contains($trimmed, '=')) {
                        continue;
                    }
                    [$k, $v] = explode('=', $trimmed, 2);
                    $vars[trim($k)] = trim($v, " \t\n\r\0\x0B\"'");
                }
            }
            break;
        }
    }
    return $vars;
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

function ensure_uploads_htaccess(string $uploadsRoot): void {
    $htPath = $uploadsRoot . '/.htaccess';
    if (file_exists($htPath)) {
        $existing = (string)@file_get_contents($htPath);
        if (str_contains($existing, 'Content-Disposition')) {
            return;
        }
    }
    $rules = <<<HTACCESS
Options -Indexes -ExecCGI
<FilesMatch "\.(php|phtml|php3|php4|php5|php7|php8|phar|cgi|pl|py|jsp|asp|aspx|sh|shtml|html|htm|svg)$">
  <IfModule mod_authz_core.c>
    Require all denied
  </IfModule>
  <IfModule !mod_authz_core.c>
    Order allow,deny
    Deny from all
  </IfModule>
</FilesMatch>
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Cache-Control "public, max-age=31536000, immutable"
  <FilesMatch "\.(zip|rar|7z|txt|csv|md|doc|docx|ppt|pptx|xls|xlsx|fig|sketch)$">
    Header set Content-Disposition "attachment"
  </FilesMatch>
</IfModule>
HTACCESS;
    @file_put_contents($htPath, $rules . "\n");
}

$env = load_env_vars();
$supabaseUrl = $env['SUPABASE_URL'] ?? '';
$supabaseKey = ($env['SUPABASE_PUBLISHABLE_KEY'] ?? '') ?: ($env['SUPABASE_ANON_KEY'] ?? '');

$jwt = extract_bearer_token();
$userId = verify_supabase_user($supabaseUrl, $supabaseKey, $jwt);
if ($userId === null || $userId === '') {
    http_response_code(401);
    echo json_encode(['ok' => false, 'error' => 'Silakan masuk terlebih dahulu untuk mengunggah file.']);
    exit;
}

function check_upload_rate_limit(string $userId, int $limit = 20): bool {
    $dir = __DIR__ . '/.ratelimit';
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
    $ht = $dir . '/.htaccess';
    if (!file_exists($ht)) {
        @file_put_contents($ht, "Options -Indexes\n<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Order allow,deny\n  Deny from all\n</IfModule>\n");
    }
    $day = gmdate('Y-m-d');
    $path = $dir . '/up_' . hash('sha256', $userId) . '_' . $day . '.json';
    $fp = @fopen($path, 'c+');
    if ($fp === false) {
        return true; // Do not block legitimate upload on rare filesystem lock error
    }
    $allowed = true;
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
    // Occasional lightweight cleanup of stale rate-limit files (>3 days old)
    if (mt_rand(1, 50) === 1) {
        $cutoff = time() - (3 * 86400);
        foreach (@glob($dir . '/*.json') ?: [] as $old) {
            if (@filemtime($old) !== false && @filemtime($old) < $cutoff) {
                @unlink($old);
            }
        }
    }
    return $allowed;
}

if (!check_upload_rate_limit($userId, 20)) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'Batas unggah harian (20 file/hari) tercapai. Coba lagi besok ya.']);
    exit;
}

if (empty($_FILES['file']) || !is_array($_FILES['file'])) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'File tidak ditemukan dalam permintaan.']);
    exit;
}

$file = $_FILES['file'];
if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    $code = (int)($file['error'] ?? 0);
    $msg = ($code === UPLOAD_ERR_INI_SIZE || $code === UPLOAD_ERR_FORM_SIZE)
        ? 'Ukuran file melebihi batas server hosting.'
        : 'Gagal menerima file unggahan (kode ' . $code . ').';
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => $msg]);
    exit;
}

$allowedFolders = ['avatars', 'covers', 'videos', 'certificates', 'files'];
$folder = strtolower(trim((string)($_POST['folder'] ?? 'covers')));
if (!in_array($folder, $allowedFolders, true)) {
    $folder = 'covers';
}

$origName = (string)($file['name'] ?? 'upload.bin');
$ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
if ($ext === 'jpeg') {
    $ext = 'jpg';
}

$imageExts = ['jpg', 'png', 'webp', 'gif'];
$videoExts = ['mp4', 'webm', 'mov'];
$docExts = ['pdf', 'zip', 'rar', '7z', 'txt', 'csv', 'md', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'fig', 'sketch'];
$allAllowedExts = array_merge($imageExts, $videoExts, $docExts);

if ($ext === '' || !in_array($ext, $allAllowedExts, true)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Format file tidak didukung.']);
    exit;
}

$size = (int)($file['size'] ?? 0);
$maxBytes = in_array($ext, $videoExts, true)
    ? 35 * 1024 * 1024
    : (in_array($ext, $imageExts, true) ? 8 * 1024 * 1024 : 20 * 1024 * 1024);

if ($size <= 0 || $size > $maxBytes) {
    $mb = (int)round($maxBytes / (1024 * 1024));
    http_response_code(413);
    echo json_encode(['ok' => false, 'error' => "Ukuran file maksimal {$mb} MB."]);
    exit;
}

$tmpPath = (string)($file['tmp_name'] ?? '');
if ($tmpPath === '' || !is_uploaded_file($tmpPath)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Upload tidak valid.']);
    exit;
}

$detectedMime = 'application/octet-stream';
if (class_exists('finfo')) {
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $m = $finfo->file($tmpPath);
    if (is_string($m) && $m !== '') {
        $detectedMime = strtolower($m);
    }
}

// Strict content verification for images, videos, and PDFs
if (in_array($ext, $imageExts, true)) {
    $allowedImageMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!in_array($detectedMime, $allowedImageMimes, true)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'File gambar tidak valid.']);
        exit;
    }
    // Server-side NSFW Vision Guard before writing image to disk
    if (in_array($detectedMime, ['image/jpeg', 'image/png', 'image/webp'], true) && is_readable(__DIR__ . '/moderate.php')) {
        if (!defined('CREDO_MODERATE_LIB_ONLY')) {
            define('CREDO_MODERATE_LIB_ONLY', true);
        }
        require_once __DIR__ . '/moderate.php';
        $imgBytes = @file_get_contents($tmpPath);
        if (is_string($imgBytes) && $imgBytes !== '' && strlen($imgBytes) <= 5 * 1024 * 1024) {
            $modRes = credo_moderate_content(
                $env,
                '',
                [['mime_type' => $detectedMime, 'data' => base64_encode($imgBytes)]],
                'upload_' . $folder
            );
            if (($modRes['action'] ?? 'allow') === 'block') {
                http_response_code(422);
                echo json_encode([
                    'ok' => false,
                    'blocked' => true,
                    'category' => $modRes['category'] ?? 'nsfw_visual',
                    'error' => $modRes['reason'] ?: 'Gambar terdeteksi melanggar pedoman komunitas (NSFW/kekerasan) dan tidak dapat diunggah.',
                ], JSON_UNESCAPED_UNICODE);
                exit;
            }
        }
    }
} elseif ($ext === 'pdf') {
    if ($detectedMime !== 'application/pdf') {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'File PDF tidak valid.']);
        exit;
    }
} elseif (in_array($ext, $videoExts, true)) {
    $allowedVideoMimes = ['video/mp4', 'video/webm', 'video/quicktime', 'application/octet-stream'];
    if (!in_array($detectedMime, $allowedVideoMimes, true)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'File video tidak valid.']);
        exit;
    }
} else {
    // Reject executable/script MIME types even for generic attachments
    if (str_contains($detectedMime, 'php') || str_contains($detectedMime, 'html') || str_contains($detectedMime, 'javascript') || str_contains($detectedMime, 'executable')) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Tipe file tidak diizinkan demi keamanan.']);
        exit;
    }
}

$publicRoot = dirname(__DIR__);
$uploadsRoot = $publicRoot . '/uploads';
$yearMonth = date('Y/m');
$targetDir = $uploadsRoot . '/' . $folder . '/' . $yearMonth;

if (!is_dir($targetDir) && !@mkdir($targetDir, 0755, true)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Gagal menyiapkan folder penyimpanan di server.']);
    exit;
}

ensure_uploads_htaccess($uploadsRoot);

$uidPrefix = substr($userId, 0, 8);
$randHex = bin2hex(random_bytes(5));
$filename = $uidPrefix . '_' . time() . '_' . $randHex . '.' . $ext;
$destPath = $targetDir . '/' . $filename;

if (!@move_uploaded_file($tmpPath, $destPath)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Gagal menyimpan file ke storage hosting.']);
    exit;
}

@chmod($destPath, 0644);

// Return site-relative URL so migrating hosting or changing domain keeps all files working
$relativeUrl = '/uploads/' . $folder . '/' . $yearMonth . '/' . $filename;

echo json_encode([
    'ok' => true,
    'url' => $relativeUrl,
    'size' => $size,
    'mime' => $detectedMime,
]);

<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET' && ($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'HEAD') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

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

echo json_encode([
    'supabaseUrl' => $vars['SUPABASE_URL'] ?? '',
    'supabasePublishableKey' => $vars['SUPABASE_PUBLISHABLE_KEY'] ?? '',
    'gaMeasurementId' => $vars['GA_MEASUREMENT_ID'] ?? '',
]);

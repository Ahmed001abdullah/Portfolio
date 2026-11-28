<?php
declare(strict_types=1);

// One-time setup endpoint. Delete this file after Hostinger bootstrap succeeds.
$setupTokenHash = '2a6b00d838d6062b975ae69081a27d5e77670afb16621cffd3517dbcb732145f';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Setup endpoint requires POST']);
    exit;
}

header('Content-Type: application/json');
$body = json_decode(file_get_contents('php://input'), true);
$token = (string)($body['setup_token'] ?? '');
if (!hash_equals($setupTokenHash, hash('sha256', $token))) {
    http_response_code(403);
    echo json_encode(['error' => 'Invalid setup token']);
    exit;
}

$required = ['db_name', 'db_user', 'db_pass', 'admin_email'];
foreach ($required as $key) {
    if (!isset($body[$key]) || trim((string)$body[$key]) === '') {
        http_response_code(400);
        echo json_encode(['error' => 'Missing setup value']);
        exit;
    }
}

$root = dirname(__DIR__);
$configPath = $root . '/config/config.local.php';
$configTemplate = "<?php\nreturn " . var_export([
    'db_host' => 'localhost',
    'db_port' => '3306',
    'db_name' => (string)$body['db_name'],
    'db_user' => (string)$body['db_user'],
    'db_pass' => (string)$body['db_pass'],
    'app_env' => 'production',
    'session_name' => 'portfolio_admin',
    'allowed_origins' => [],
], true) . ";\n";

if (!is_dir($root . '/config') || !is_writable($root . '/config')) {
    http_response_code(500);
    echo json_encode(['error' => 'Configuration directory is not writable']);
    exit;
}
if (!file_put_contents($configPath, $configTemplate, LOCK_EX)) {
    http_response_code(500);
    echo json_encode(['error' => 'Could not create configuration']);
    exit;
}

try {
    $config = require $configPath;
    $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
        $config['db_host'], $config['db_port'], $config['db_name']);
    $pdo = new PDO($dsn, $config['db_user'], $config['db_pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    foreach (['schema.sql', 'seed.sql'] as $file) {
        $sql = file_get_contents($root . '/database/' . $file);
        if (!is_string($sql) || $sql === '') throw new RuntimeException('Missing SQL file');
        $pdo->exec($sql);
    }

    $adminEmail = strtolower(trim((string)$body['admin_email']));
    if (!filter_var($adminEmail, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid administrator email']);
        exit;
    }
    $adminPassword = bin2hex(random_bytes(12)) . '!A2';
    $stmt = $pdo->prepare(
        'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), name = VALUES(name), role = VALUES(role)'
    );
    $stmt->execute([$adminEmail, password_hash($adminPassword, PASSWORD_ARGON2ID), 'Ahmed Abdullah', 'admin']);
} catch (Throwable $e) {
    @unlink($configPath);
    http_response_code(500);
    echo json_encode(['error' => 'Bootstrap failed']);
    exit;
}

@unlink(__FILE__);
echo json_encode([
    'completed' => true,
    'admin_email' => $adminEmail,
    'admin_password' => $adminPassword,
], JSON_UNESCAPED_SLASHES);

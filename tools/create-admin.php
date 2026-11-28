<?php
// Run once from SSH: php tools/create-admin.php admin@example.com "Strong password" "Admin Name"
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
if ($argc < 3) {
    fwrite(STDERR, "Usage: php tools/create-admin.php <email> <password> [name]\n");
    exit(1);
}
$email = trim((string)$argv[1]);
$password = (string)$argv[2];
$name = trim((string)($argv[3] ?? 'Portfolio Admin'));
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 12) {
    fwrite(STDERR, "A valid email and password of at least 12 characters are required.\n");
    exit(1);
}
$config = require dirname(__DIR__) . '/config/config.php';
$dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', $config['db_host'], $config['db_port'], $config['db_name']);
$pdo = new PDO($dsn, $config['db_user'], $config['db_pass'], [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
$stmt = $pdo->prepare('INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), name = VALUES(name), role = VALUES(role)');
$stmt->execute([$email, password_hash($password, PASSWORD_ARGON2ID), $name, 'admin']);
echo "Admin account created or updated for {$email}\n";

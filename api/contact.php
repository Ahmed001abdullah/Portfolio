<?php
require __DIR__ . '/bootstrap.php';

$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'POST') {
    require_csrf();
    $body = json_decode(file_get_contents('php://input'), true);
    $name = trim((string)($body['name'] ?? ''));
    $email = trim((string)($body['email'] ?? ''));
    $subject = trim((string)($body['subject'] ?? ''));
    $message = trim((string)($body['message'] ?? ''));
    if (!empty($body['website'])) respond(400, ['error' => 'Unable to submit the message']);
    if (strlen($name) < 2 || strlen($name) > 190 || !filter_var($email, FILTER_VALIDATE_EMAIL) ||
        strlen($subject) > 190 || strlen($message) < 10 || strlen($message) > 5000) {
        respond(400, ['error' => 'Please provide valid contact details and a message']);
    }
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    $stmt = $pdo->prepare('INSERT INTO enquiries (name, email, subject, message, ip_hash) VALUES (?, ?, ?, ?, ?)');
    $stmt->execute([$name, $email, $subject, $message, $ip ? hash('sha256', $ip) : null]);
    respond(201, ['received' => true]);
}

require_admin();
require_csrf();
if ($method === 'GET') {
    $stmt = $pdo->query('SELECT id, name, email, subject, message, status, created_at FROM enquiries ORDER BY created_at DESC');
    respond(200, ['items' => $stmt->fetchAll()]);
}
if ($method === 'PUT' && isset($_GET['id'])) {
    $body = json_decode(file_get_contents('php://input'), true);
    $status = (string)($body['status'] ?? '');
    if (!in_array($status, ['new','read','responded','closed'], true)) respond(400, ['error' => 'Invalid status']);
    $stmt = $pdo->prepare('UPDATE enquiries SET status = ? WHERE id = ?');
    $stmt->execute([$status, (int)$_GET['id']]);
    respond(200, ['saved' => true]);
}
respond(405, ['error' => 'Method not allowed']);

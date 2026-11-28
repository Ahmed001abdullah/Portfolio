<?php
require __DIR__ . '/bootstrap.php';

$method = $_SERVER['REQUEST_METHOD'];
$key = preg_replace('/[^a-z_]/', '', (string)($_GET['key'] ?? ''));
if ($method === 'GET') {
    $stmt = $key
        ? $pdo->prepare('SELECT section_key, content_json, updated_at FROM content_sections WHERE section_key = ?')
        : $pdo->query('SELECT section_key, content_json, updated_at FROM content_sections');
    $key ? $stmt->execute([$key]) : null;
    $rows = $key ? [$stmt->fetch()] : $stmt->fetchAll();
    $data = [];
    foreach ($rows as $row) {
        if ($row) $data[$row['section_key']] = json_decode($row['content_json'], true);
    }
    respond(200, $key ? ($data[$key] ?? null) : $data);
}

require_admin();
require_csrf();
if ($method === 'PUT') {
    $body = json_decode(file_get_contents('php://input'), true);
    if (!$key || !is_array($body)) respond(400, ['error' => 'Invalid section']);
    $json = json_encode($body, JSON_UNESCAPED_UNICODE);
    $stmt = $pdo->prepare('INSERT INTO content_sections (section_key, content_json) VALUES (?, ?) ON DUPLICATE KEY UPDATE content_json = VALUES(content_json)');
    $stmt->execute([$key, $json]);
    respond(200, ['saved' => true, 'section' => $key]);
}
respond(405, ['error' => 'Method not allowed']);

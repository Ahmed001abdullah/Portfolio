<?php
require __DIR__ . '/bootstrap.php';

$allowed = ['experiences', 'projects', 'education', 'skills', 'certifications'];
$table = (string)($_GET['table'] ?? '');
if (!in_array($table, $allowed, true)) respond(404, ['error' => 'Unknown collection']);
$method = $_SERVER['REQUEST_METHOD'];
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if ($method === 'GET') {
    $stmt = $pdo->prepare("SELECT * FROM `$table` WHERE is_published = 1 ORDER BY sort_order ASC, id ASC");
    $stmt->execute();
    $rows = $stmt->fetchAll();
    foreach ($rows as &$row) {
        foreach (['details_json', 'tags_json'] as $jsonKey) {
            if (isset($row[$jsonKey])) $row[$jsonKey] = json_decode($row[$jsonKey], true) ?: [];
        }
    }
    respond(200, ['items' => $rows]);
}

require_admin();
require_csrf();
$body = json_decode(file_get_contents('php://input'), true);
if (!is_array($body)) respond(400, ['error' => 'Invalid JSON']);

if ($method === 'POST') {
    $columns = [
        'experiences' => ['title','organization','date_range','summary','details_json','tags_json','sort_order','is_published'],
        'projects' => ['title','summary','project_focus','category','image','image_alt','url','tags_json','sort_order','is_published'],
        'education' => ['qualification','institution','year','sort_order','is_published'],
        'skills' => ['title','description','sort_order','is_published'],
        'certifications' => ['title','issuer','year','credential_url','sort_order','is_published'],
    ];
    $accepted = $columns[$table];
    $data = [];
    foreach ($accepted as $column) {
        $value = $body[$column] ?? null;
        if (in_array($column, ['details_json','tags_json'], true) && is_array($value)) $value = json_encode($value);
        if ($value === null) $value = in_array($column, ['is_published','sort_order'], true) ? 1 : '';
        $data[$column] = $value;
    }
    $cols = implode('`,`', array_keys($data));
    $placeholders = implode(',', array_fill(0, count($data), '?'));
    $stmt = $pdo->prepare("INSERT INTO `$table` (`$cols`) VALUES ($placeholders)");
    $stmt->execute(array_values($data));
    respond(201, ['id' => (int)$pdo->lastInsertId()]);
}

if ($method === 'PUT' && $id) {
    $columns = array_keys($body);
    $allowedColumns = [
        'experiences' => ['title','organization','date_range','summary','details_json','tags_json','sort_order','is_published'],
        'projects' => ['title','summary','project_focus','category','image','image_alt','url','tags_json','sort_order','is_published'],
        'education' => ['qualification','institution','year','sort_order','is_published'],
        'skills' => ['title','description','sort_order','is_published'],
        'certifications' => ['title','issuer','year','credential_url','sort_order','is_published'],
    ];
    $sets = []; $params = [];
    foreach ($columns as $column) {
        if (!in_array($column, $allowedColumns[$table], true)) continue;
        $value = $body[$column];
        if (in_array($column, ['details_json','tags_json'], true) && is_array($value)) $value = json_encode($value);
        $sets[] = "`$column` = ?";
        $params[] = $value;
    }
    if (!$sets) respond(400, ['error' => 'No editable fields supplied']);
    $params[] = $id;
    $stmt = $pdo->prepare("UPDATE `$table` SET " . implode(', ', $sets) . ' WHERE id = ?');
    $stmt->execute($params);
    respond(200, ['saved' => true]);
}

if ($method === 'DELETE' && $id) {
    $stmt = $pdo->prepare("DELETE FROM `$table` WHERE id = ?");
    $stmt->execute([$id]);
    respond(200, ['deleted' => true]);
}
respond(405, ['error' => 'Method not allowed']);

<?php
require __DIR__ . '/bootstrap.php';
require_admin();
require_csrf();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, ['error' => 'Method not allowed']);
$file = $_FILES['file'] ?? null;
if (!$file || ($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) respond(400, ['error' => 'No valid upload received']);
if ($file['size'] > 8 * 1024 * 1024) respond(413, ['error' => 'File exceeds 8 MB']);

$extensionMap = [
    'image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp',
    'application/pdf' => 'pdf',
];
$detected = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
if (!isset($extensionMap[$detected])) respond(415, ['error' => 'Unsupported file type']);
$isImage = str_starts_with($detected, 'image/');
if (!$isImage && $detected !== 'application/pdf') respond(415, ['error' => 'Unsupported file type']);

$folder = $isImage ? 'uploads/images' : 'uploads/documents';
$root = dirname(__DIR__);
$targetFolder = $root . '/' . $folder;
if (!is_dir($targetFolder) && !mkdir($targetFolder, 0755, true)) respond(500, ['error' => 'Could not create upload folder']);
$storedName = bin2hex(random_bytes(16)) . '.' . $extensionMap[$detected];
$target = $targetFolder . '/' . $storedName;
if (!move_uploaded_file($file['tmp_name'], $target)) respond(500, ['error' => 'Upload failed']);

$relative = $folder . '/' . $storedName;
$stmt = $pdo->prepare('INSERT INTO media (original_name, stored_name, mime_type, file_size, relative_path) VALUES (?, ?, ?, ?, ?)');
$stmt->execute([basename($file['name']), $storedName, $detected, (int)$file['size'], $relative]);
respond(201, ['path' => $relative, 'name' => basename($file['name']), 'mime' => $detected]);

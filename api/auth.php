<?php
require __DIR__ . '/bootstrap.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';

if ($method === 'GET' && $action === 'me') {
    if (empty($_SESSION['admin_id'])) respond(200, ['authenticated' => false, 'csrf_token' => $_SESSION['csrf_token']]);
    respond(200, [
        'authenticated' => true,
        'csrf_token' => $_SESSION['csrf_token'],
        'user' => ['name' => $_SESSION['admin_name'] ?? '', 'email' => $_SESSION['admin_email'] ?? ''],
    ]);
}

require_csrf();
if ($method === 'POST' && $action === 'login') {
    $body = json_decode(file_get_contents('php://input'), true);
    $email = trim((string)($body['email'] ?? ''));
    $password = (string)($body['password'] ?? '');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 8) {
        respond(400, ['error' => 'Enter a valid email and password']);
    }
    $stmt = $pdo->prepare('SELECT id, name, email, password_hash FROM users WHERE email = ?');
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    if (!$user || !password_verify($password, $user['password_hash'])) {
        respond(401, ['error' => 'Invalid credentials']);
    }
    session_regenerate_id(true);
    $_SESSION['admin_id'] = (int)$user['id'];
    $_SESSION['admin_name'] = $user['name'];
    $_SESSION['admin_email'] = $user['email'];
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    respond(200, ['authenticated' => true, 'csrf_token' => $_SESSION['csrf_token'], 'user' => ['name' => $user['name'], 'email' => $user['email']]]);
}

if ($method === 'POST' && $action === 'logout') {
    require_admin();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
    }
    session_destroy();
    respond(200, ['authenticated' => false]);
}

respond(404, ['error' => 'Unknown auth action']);

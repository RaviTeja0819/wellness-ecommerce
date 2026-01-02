<?php
/* ----------------------------------------
   ADMIN LOGIN PAGE
----------------------------------------- */
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/db_connect.php';

session_start();

/* Prevent session fixation */
session_regenerate_id(true);

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    $username = trim($_POST['username'] ?? '');
    $password = trim($_POST['password'] ?? '');

    if ($username !== '' && $password !== '') {

        $pdo = getPDO();
        $stmt = $pdo->prepare("SELECT * FROM admin_users WHERE username = ? LIMIT 1");
        $stmt->execute([$username]);
        $admin = $stmt->fetch();

        if ($admin && password_verify($password, $admin['password_hash'])) {

            $_SESSION['admin_id']   = (int)$admin['id'];
            $_SESSION['admin_name'] = $admin['full_name'] ?: $admin['username'];

            header("Location: " . BASE_URL . "admin/dashboard.php");
            exit;

        } else {
            $error = "Invalid username or password.";
        }

    } else {
        $error = "Please enter username and password.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Admin Login | GetWellness</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Admin Login CSS -->
    <link rel="stylesheet" href="<?= BASE_URL ?>admin/assets/css/login.css">
</head>
<body>

<div class="login-container">

    <div class="login-logo">
        <h1>GetWellness</h1>
    </div>

    <div class="login-subtitle">
        Admin Panel Login
    </div>

    <?php if (!empty($error)): ?>
        <div class="login-error">
            <?= h($error) ?>
        </div>
    <?php endif; ?>

    <form method="post" class="login-form" autocomplete="off">

        <label for="username">Username</label>
        <input id="username" name="username" type="text" required autofocus>

        <label for="password">Password</label>
        <input id="password" name="password" type="password" required>

        <button type="submit" class="login-btn">
            Login
        </button>

    </form>

    <div class="login-footer">
        © <?= date('Y') ?> GetWellness
    </div>

</div>

</body>
</html>

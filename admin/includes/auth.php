<?php
require_once __DIR__ . '/../../config/db_connect.php';

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}

/**
 * HARD AUTH GUARD
 */
function admin_required(): void
{
    if (
        !isset($_SESSION['admin_id']) ||
        !is_int($_SESSION['admin_id']) ||
        $_SESSION['admin_id'] <= 0
    ) {
        // Force full logout just in case
        $_SESSION = [];
        session_destroy();

        header("Location: " . BASE_URL . "admin/login.php");
        exit;
    }
}

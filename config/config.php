<?php
/* =========================
   GLOBAL CONFIG
========================= */

define('DB_HOST', 'localhost');
define('DB_NAME', 'getwellness_store');
define('DB_USER', 'root');
define('DB_PASS', '');

/* -------------------------
   BASE URL (LOCALHOST SAFE)
-------------------------- */
$host = $_SERVER['HTTP_HOST'];

if ($host === 'localhost') {
    define('BASE_URL', 'http://localhost/public_html/');
} else {
    define('BASE_URL', 'https://' . $host . '/');
}

/* -------------------------
   HELPER
-------------------------- */
function h($v) {
    return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
}

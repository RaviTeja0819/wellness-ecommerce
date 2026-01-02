<?php
require_once __DIR__ . '/auth.php';
admin_required();

/* ---------------------------------------
   ACTIVE SIDEBAR DETECTION (FINAL)
--------------------------------------- */
$currentPage = basename($_SERVER['PHP_SELF']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>GetWellness Admin</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Material Icons -->
  <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined" rel="stylesheet">

  <!-- Admin Styles -->
  <link rel="stylesheet" href="<?= BASE_URL ?>admin/assets/css/admin-base.css">
  <link rel="stylesheet" href="<?= BASE_URL ?>admin/assets/css/admin-layout.css">
</head>
<body>

<div class="admin-wrapper">

  <!-- ===============================
       SIDEBAR
  ================================ -->
  <aside class="sidebar">
    <h2 class="logo">GetWellness</h2>

    <a href="<?= BASE_URL ?>admin/dashboard.php"
       class="<?= $currentPage === 'dashboard.php' ? 'active' : '' ?>">
      <span class="material-icons-outlined">dashboard</span>
      Dashboard
    </a>

    <a href="<?= BASE_URL ?>admin/products.php"
       class="<?= in_array($currentPage, ['products.php','product-add.php','product-edit.php']) ? 'active' : '' ?>">
      <span class="material-icons-outlined">inventory_2</span>
      Products
    </a>

    <a href="<?= BASE_URL ?>admin/blogs.php"
       class="<?= in_array($currentPage, ['blogs.php','blog-add.php','blog-edit.php']) ? 'active' : '' ?>">
      <span class="material-icons-outlined">article</span>
      Blogs
    </a>

    <a href="<?= BASE_URL ?>admin/orders.php"
       class="<?= in_array($currentPage, ['orders.php','order-view.php']) ? 'active' : '' ?>">
      <span class="material-icons-outlined">shopping_cart</span>
      Orders
    </a>

    <a href="<?= BASE_URL ?>admin/users.php"
       class="<?= in_array($currentPage, ['users.php','user-view.php']) ? 'active' : '' ?>">
      <span class="material-icons-outlined">group</span>
      Users
    </a>

    <a href="<?= BASE_URL ?>admin/logout.php">
      <span class="material-icons-outlined">logout</span>
      Logout
    </a>
  </aside>

  <!-- ===============================
       MAIN CONTENT
  ================================ -->
  <main class="main">

    <!-- TOPBAR -->
    <div class="topbar">
      <strong>
        <?= ucfirst(str_replace('.php','',$currentPage)) ?>
      </strong>

      <div class="topbar-actions">
        <button id="themeToggle" title="Toggle theme" class="icon-btn">
          <span class="material-icons-outlined">dark_mode</span>
        </button>

        <span class="admin-user">
          <span class="material-icons-outlined">person</span>
          <?= h($_SESSION['admin_name'] ?? 'Admin') ?>
        </span>
      </div>
    </div>

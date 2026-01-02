<?php
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/../config/db_connect.php';

$pdo = getPDO();

$id = (int)($_POST['id'] ?? 0);

if (!$id) {
  header("Location: " . BASE_URL . "admin/products.php");
  exit;
}

/* Fetch product image */
$stmt = $pdo->prepare("SELECT image FROM products WHERE id = ?");
$stmt->execute([$id]);
$product = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$product) {
  header("Location: " . BASE_URL . "admin/products.php");
  exit;
}

/* Delete image safely */
if (!empty($product['image'])) {
  $imagePath = realpath(__DIR__ . '/../' . $product['image']);
  $uploadsDir = realpath(__DIR__ . '/../uploads/products');

  /* Ensure file is inside uploads/products */
  if ($imagePath && str_starts_with($imagePath, $uploadsDir)) {
    if (file_exists($imagePath)) {
      unlink($imagePath);
    }
  }
}

/* Delete product */
$stmt = $pdo->prepare("DELETE FROM products WHERE id = ?");
$stmt->execute([$id]);

header("Location: " . BASE_URL . "admin/products.php?deleted=1");
exit;

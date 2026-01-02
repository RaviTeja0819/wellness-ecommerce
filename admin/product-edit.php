<?php
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/../config/db_connect.php';

$pdo = getPDO();
$error = '';

$id = (int)($_GET['id'] ?? 0);
if (!$id) {
  header("Location: " . BASE_URL . "admin/products.php");
  exit;
}

/* ---------------- FETCH PRODUCT ---------------- */
$stmt = $pdo->prepare("SELECT * FROM products WHERE id = ?");
$stmt->execute([$id]);
$product = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$product) {
  header("Location: " . BASE_URL . "admin/products.php");
  exit;
}

/* ---------------- UPDATE PRODUCT ---------------- */
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

  $name  = trim($_POST['name'] ?? '');
  $slug  = trim($_POST['slug'] ?? '');
  $sku   = trim($_POST['sku'] ?? '');
  $mrp   = $_POST['mrp'] ?? null;
  $price = $_POST['price'] ?? null;
  $stock = (int)($_POST['stock'] ?? 0);
  $status = $_POST['status'] ?? 'inactive';
  $rating = $_POST['rating'] ?? 0;
  $reviews = $_POST['reviews_count'] ?? 0;
  $description = $_POST['description'] ?? '';
  $uses = $_POST['uses'] ?? '';
  $instructions = $_POST['instructions'] ?? '';

  if ($name === '' || $slug === '') {
    $error = "Product name and slug are required.";
  } else {

    /* -------- IMAGE HANDLING (FIXED) -------- */
    $imagePath = $product['image'];

    if (!empty($_FILES['image']['name'])) {
      $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));

      if (in_array($ext, ['jpg','jpeg','png','webp'])) {
        $filename  = uniqid('product_', true) . '.' . $ext;
        $uploadDir = __DIR__ . '/../uploads/products/';

        if (!is_dir($uploadDir)) {
          mkdir($uploadDir, 0777, true);
        }

        move_uploaded_file(
          $_FILES['image']['tmp_name'],
          $uploadDir . $filename
        );

        $imagePath = 'uploads/products/' . $filename;
      }
    }

    try {
      $stmt = $pdo->prepare("
        UPDATE products SET
          name = :name,
          slug = :slug,
          sku = :sku,
          mrp = :mrp,
          price = :price,
          stock = :stock,
          status = :status,
          rating = :rating,
          reviews_count = :reviews,
          description = :description,
          uses = :uses,
          instructions = :instructions,
          image = :image
        WHERE id = :id
      ");

      $stmt->execute([
        ':name' => $name,
        ':slug' => $slug,
        ':sku' => $sku,
        ':mrp' => $mrp,
        ':price' => $price,
        ':stock' => $stock,
        ':status' => $status,
        ':rating' => $rating,
        ':reviews' => $reviews,
        ':description' => $description,
        ':uses' => $uses,
        ':instructions' => $instructions,
        ':image' => $imagePath,
        ':id' => $id
      ]);

      header("Location: " . BASE_URL . "admin/products.php?updated=1");
      exit;

    } catch (PDOException $e) {
      $error = "Slug already exists or database error.";
    }
  }
}
?>

<link rel="stylesheet" href="<?= BASE_URL ?>admin/assets/css/product-form.css">

<h1 class="page-title">Edit Product</h1>

<div class="card form-card">

<?php if ($error): ?>
  <div class="login-error"><?= h($error) ?></div>
<?php endif; ?>

<form method="post" enctype="multipart/form-data">

  <!-- BASIC INFO -->
  <h3 class="form-section-title">Basic Information</h3>

  <div class="form-group">
    <label>Product Name</label>
    <input type="text" name="name" value="<?= h($product['name']) ?>" required>
  </div>

  <div class="form-row">
    <div class="form-group">
      <label>Product Slug</label>
      <input type="text" name="slug" value="<?= h($product['slug']) ?>" required>
    </div>

    <div class="form-group">
      <label>SKU</label>
      <input type="text" name="sku" value="<?= h($product['sku']) ?>">
    </div>
  </div>

  <!-- PRICING -->
  <h3 class="form-section-title">Pricing</h3>

  <div class="form-row">
    <div class="form-group">
      <label>MRP (₹)</label>
      <input type="number" name="mrp" step="0.01" value="<?= h($product['mrp']) ?>">
    </div>

    <div class="form-group">
      <label>Offer Price (₹)</label>
      <input type="number" name="price" step="0.01" value="<?= h($product['price']) ?>">
    </div>
  </div>

  <!-- INVENTORY -->
  <h3 class="form-section-title">Inventory</h3>

  <div class="form-row">
    <div class="form-group">
      <label>Stock</label>
      <input type="number" name="stock" value="<?= (int)$product['stock'] ?>">
    </div>

    <div class="form-group">
      <label>Status</label>
      <select name="status">
        <option value="active" <?= $product['status']==='active'?'selected':'' ?>>Active</option>
        <option value="inactive" <?= $product['status']==='inactive'?'selected':'' ?>>Inactive</option>
      </select>
    </div>
  </div>

  <!-- IMAGE (FIXED & EDITABLE) -->
  <h3 class="form-section-title">Product Image</h3>

  <div class="image-upload-box" id="imageBox">
    <input type="file" name="image" id="imageInput" accept="image/*">

    <img
      src="<?= $product['image'] ? BASE_URL . h($product['image']) : '' ?>"
      id="imagePreview"
      class="image-preview <?= $product['image'] ? '' : 'hidden' ?>"
    >

    <div id="imagePlaceholder" class="image-placeholder <?= $product['image'] ? 'hidden' : '' ?>">
      <span class="material-icons-outlined">cloud_upload</span>
      <p>Click to upload product image</p>
      <small>PNG / JPG / WEBP</small>
    </div>
  </div>

  <!-- RATINGS -->
  <h3 class="form-section-title">Ratings</h3>

  <div class="form-row">
    <div class="form-group">
      <label>Rating (0–5)</label>
      <input type="number" name="rating" step="0.1" min="0" max="5"
             value="<?= h($product['rating']) ?>">
    </div>

    <div class="form-group">
      <label>Reviews Count</label>
      <input type="number" name="reviews_count"
             value="<?= h($product['reviews_count']) ?>">
    </div>
  </div>

  <!-- CONTENT -->
  <h3 class="form-section-title">Content</h3>

  <div class="form-group">
    <label>Description</label>
    <textarea name="description"><?= h($product['description']) ?></textarea>
  </div>

  <div class="form-group">
    <label>Product Uses</label>
    <textarea name="uses"><?= h($product['uses']) ?></textarea>
  </div>

  <div class="form-group">
    <label>Usage Instructions</label>
    <textarea name="instructions"><?= h($product['instructions']) ?></textarea>
  </div>

  <!-- ACTIONS -->
  <div class="form-actions">
    <a href="<?= BASE_URL ?>admin/products.php" class="btn-secondary">Cancel</a>
    <button type="submit" class="btn-primary">
      <span class="material-icons-outlined">save</span>
      Update Product
    </button>
  </div>

</form>
</div>

<script>
/* ---------- IMAGE PREVIEW & REPLACE (FIX) ---------- */
const imageBox = document.getElementById('imageBox');
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const imagePlaceholder = document.getElementById('imagePlaceholder');

imageBox.addEventListener('click', () => imageInput.click());

imageInput.addEventListener('change', () => {
  const file = imageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    imagePreview.src = e.target.result;
    imagePreview.classList.remove('hidden');
    imagePlaceholder.classList.add('hidden');
  };
  reader.readAsDataURL(file);
});
</script>

<?php require_once __DIR__ . '/includes/footer.php'; ?>

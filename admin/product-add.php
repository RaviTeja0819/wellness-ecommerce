<?php
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/../config/db_connect.php';

$error = '';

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

    /* ---------------- IMAGE UPLOAD ---------------- */
    $imagePath = null;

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
      $pdo = getPDO();

      $stmt = $pdo->prepare("
        INSERT INTO products
        (name, slug, sku, mrp, price, stock, status, rating, reviews_count,
         description, uses, instructions, image)
        VALUES
        (:name, :slug, :sku, :mrp, :price, :stock, :status, :rating, :reviews,
         :description, :uses, :instructions, :image)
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
        ':image' => $imagePath
      ]);

      header("Location: " . BASE_URL . "admin/products.php?success=1");
      exit;

    } catch (PDOException $e) {
      $error = "Slug already exists or database error.";
    }
  }
}
?>

<link rel="stylesheet" href="<?= BASE_URL ?>admin/assets/css/product-form.css">

<h1 class="page-title">Add Product</h1>

<div class="card form-card">

<?php if ($error): ?>
  <div class="login-error"><?= h($error) ?></div>
<?php endif; ?>

<form method="post" enctype="multipart/form-data">

  <!-- BASIC INFO -->
  <h3 class="form-section-title">Basic Information</h3>

  <div class="form-group">
    <label>Product Name</label>
    <input type="text" name="name" required>
  </div>

  <div class="form-row">
    <div class="form-group">
      <label>
        Product Slug
        <small style="color:var(--muted)">auto-generated (editable)</small>
      </label>
      <input type="text" name="slug" required>
    </div>

    <div class="form-group">
      <label>SKU</label>
      <input type="text" name="sku">
    </div>
  </div>

  <!-- PRICING -->
  <h3 class="form-section-title">Pricing</h3>

  <div class="form-row">
    <div class="form-group">
      <label>MRP (₹)</label>
      <input type="number" name="mrp" step="0.01">
    </div>

    <div class="form-group">
      <label>Offer Price (₹)</label>
      <input type="number" name="price" step="0.01">
      <small id="discountHint" style="color:var(--primary)"></small>
    </div>
  </div>

  <!-- INVENTORY -->
  <h3 class="form-section-title">Inventory</h3>

  <div class="form-row">
    <div class="form-group">
      <label>Stock</label>
      <input type="number" name="stock">
    </div>

    <div class="form-group">
      <label>Status</label>
      <select name="status">
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  </div>

  <!-- IMAGE -->
  <h3 class="form-section-title">Product Image</h3>

  <div class="image-upload-box" id="imageBox">
    <input type="file" name="image" id="imageInput" accept="image/*" hidden>

    <div class="image-placeholder" id="imagePlaceholder">
      <span class="material-icons-outlined">cloud_upload</span>
      <p>Click or drag image here</p>
      <small>800×800 JPG / PNG / WEBP</small>
    </div>

    <img id="imagePreview" class="image-preview" hidden>
  </div>

  <!-- RATINGS -->
  <h3 class="form-section-title">Ratings</h3>

  <div class="form-row">
    <div class="form-group">
      <label>Rating (0–5) <small style="color:var(--muted)">frontend display only</small></label>
      <input type="number" name="rating" step="0.1" min="0" max="5">
    </div>

    <div class="form-group">
      <label>Reviews Count</label>
      <input type="number" name="reviews_count">
    </div>
  </div>

  <!-- CONTENT -->
  <h3 class="form-section-title">Content</h3>

  <div class="form-group">
    <label>Description</label>
    <textarea name="description"></textarea>
  </div>

  <div class="form-group">
    <label>Product Uses</label>
    <textarea name="uses"></textarea>
  </div>

  <div class="form-group">
    <label>Usage Instructions</label>
    <textarea name="instructions"></textarea>
  </div>

  <!-- ACTIONS -->
  <div class="form-actions">
    <a href="<?= BASE_URL ?>admin/products.php" class="btn-secondary">Cancel</a>
    <button type="submit" class="btn-primary">
      <span class="material-icons-outlined">save</span>
      Save Product
    </button>
  </div>

</form>
</div>

<script>
/* ---------- SLUG AUTO ---------- */
const name = document.querySelector('[name="name"]');
const slug = document.querySelector('[name="slug"]');

const makeSlug = t =>
  t.toLowerCase().trim()
   .replace(/[^a-z0-9\s-]/g,'')
   .replace(/\s+/g,'-')
   .replace(/-+/g,'-');

name.addEventListener("input", () => {
  if (!slug.dataset.locked) {
    slug.value = makeSlug(name.value);
  }
});

slug.addEventListener("input", () => slug.dataset.locked = "1");

/* ---------- IMAGE PREVIEW ---------- */
const imageBox = document.getElementById('imageBox');
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const placeholder = document.getElementById('imagePlaceholder');

imageBox.addEventListener('click', () => imageInput.click());

imageInput.addEventListener('change', () => {
  const file = imageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    imagePreview.src = e.target.result;
    imagePreview.hidden = false;
    placeholder.hidden = true;
  };
  reader.readAsDataURL(file);
});

/* ---------- DISCOUNT HINT ---------- */
const mrp = document.querySelector('[name="mrp"]');
const price = document.querySelector('[name="price"]');
const hint = document.getElementById('discountHint');

[mrp, price].forEach(el => el.addEventListener('input', () => {
  if (mrp.value && price.value && price.value < mrp.value) {
    const off = Math.round(((mrp.value - price.value) / mrp.value) * 100);
    hint.textContent = `Discount: ${off}% OFF`;
  } else {
    hint.textContent = '';
  }
}));
</script>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
 
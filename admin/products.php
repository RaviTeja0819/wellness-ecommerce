<?php
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/../config/db_connect.php';

$pdo = getPDO();

$products = $pdo->query("
  SELECT id, name, sku, price, stock, status, image
  FROM products
  ORDER BY id DESC
")->fetchAll(PDO::FETCH_ASSOC);
?>

<link rel="stylesheet" href="<?= BASE_URL ?>admin/assets/css/products.css">

<h1 class="page-title">Products</h1>

<div class="page-actions">
  <a href="<?= BASE_URL ?>admin/product-add.php" class="btn-primary">
    <span class="material-icons-outlined">add</span>
    Add Product
  </a>
</div>

<!-- SUCCESS ALERTS -->
<?php if (isset($_GET['success'])): ?>
  <div class="alert alert-success">
    <span class="material-icons-outlined alert-icon">check_circle</span>
    <div class="alert-content">
      <strong>Success</strong>
      <p>Product saved successfully.</p>
    </div>
  </div>
<?php endif; ?>

<?php if (isset($_GET['updated'])): ?>
  <div class="alert alert-success">
    <span class="material-icons-outlined alert-icon">check_circle</span>
    <div class="alert-content">
      <strong>Updated</strong>
      <p>Product updated successfully.</p>
    </div>
  </div>
<?php endif; ?>

<?php if (isset($_GET['deleted'])): ?>
  <div class="alert alert-danger">
    <span class="material-icons-outlined alert-icon">delete</span>
    <div class="alert-content">
      <strong>Deleted</strong>
      <p>Product deleted successfully.</p>
    </div>
  </div>
<?php endif; ?>


<div class="card table-card">
  <table class="data-table">
    <thead>
      <tr>
        <th>#</th>
        <th>Product</th>
        <th>SKU</th>
        <th>Price</th>
        <th>Stock</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
    <?php if ($products): ?>
      <?php $i = 1; foreach ($products as $p): ?>

        <?php
          /* Stock level color */
          if ($p['stock'] <= 20) {
            $stockClass = 'stock-low';
          } elseif ($p['stock'] <= 60) {
            $stockClass = 'stock-medium';
          } else {
            $stockClass = 'stock-good';
          }

          /* Image fallback */
          $image = !empty($p['image'])
            ? BASE_URL . $p['image']
            : BASE_URL . 'admin/assets/images/default.png';
        ?>

        <tr>
          <td><?= $i++ ?></td>

          <td class="product-cell">
            <img src="<?= $image ?>" class="product-thumb" alt="">
            <strong><?= h($p['name']) ?></strong>
          </td>

          <td><?= h($p['sku']) ?></td>

          <td class="price">₹<?= number_format($p['price'], 2) ?></td>

          <td>
            <span class="stock-badge <?= $stockClass ?>">
              <?= (int)$p['stock'] ?>
            </span>
          </td>

          <td>
            <span class="status <?= $p['status'] === 'active' ? 'active' : 'inactive' ?>">
              <?= ucfirst($p['status']) ?>
            </span>
          </td>

          <td>
            <div class="actions">

              <!-- Edit -->
              <a href="<?= BASE_URL ?>admin/product-edit.php?id=<?= $p['id'] ?>"
                 class="icon-btn"
                 title="Edit">
                <span class="material-icons-outlined">edit</span>
              </a>

              <!-- Delete (Custom Modal) -->
              <form method="post"
                    action="<?= BASE_URL ?>admin/product-delete.php">
                <input type="hidden" name="id" value="<?= $p['id'] ?>">
                <button type="button"
                        class="icon-btn delete delete-btn"
                        title="Delete">
                  <span class="material-icons-outlined">delete</span>
                </button>
              </form>

            </div>
          </td>
        </tr>

      <?php endforeach; ?>
    <?php else: ?>
      <tr>
        <td colspan="7" style="text-align:center;color:var(--muted)">
          No products found.
        </td>
      </tr>
    <?php endif; ?>
    </tbody>
  </table>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>

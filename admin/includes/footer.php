  </main>
</div>

<!-- ===============================
     THEME TOGGLE SCRIPT
================================ -->
<script src="<?= BASE_URL ?>admin/assets/js/theme.js"></script>

<!-- ===============================
     DELETE CONFIRMATION MODAL
================================ -->
<div id="confirmModal" class="confirm-modal hidden">
  <div class="confirm-backdrop"></div>

  <div class="confirm-box">
    <span class="material-icons-outlined confirm-icon">warning</span>

    <h3>Delete Product?</h3>
    <p>This action cannot be undone.</p>

    <div class="confirm-actions">
      <button type="button" class="btn-secondary" id="cancelDelete">
        Cancel
      </button>

      <button type="button" class="btn-danger" id="confirmDelete">
        Delete
      </button>
    </div>
  </div>
</div>

<!-- ===============================
     AUTO DISMISS ALERTS
================================ -->
<script>
setTimeout(() => {
  document.querySelectorAll('.alert').forEach(alert => {
    alert.style.opacity = '0';
    setTimeout(() => alert.remove(), 300);
  });
}, 3000);
</script>

<!-- ===============================
     DELETE MODAL LOGIC (FINAL)
================================ -->
<script>
let activeDeleteForm = null;

document.addEventListener("DOMContentLoaded", () => {

  /* Open delete modal */
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      activeDeleteForm = btn.closest("form");
      document.getElementById("confirmModal").classList.remove("hidden");
    });
  });

  /* Cancel delete */
  document.getElementById("cancelDelete")?.addEventListener("click", () => {
    activeDeleteForm = null;
    document.getElementById("confirmModal").classList.add("hidden");
  });

  /* Confirm delete */
  document.getElementById("confirmDelete")?.addEventListener("click", () => {
    if (activeDeleteForm) {
      activeDeleteForm.submit();
    }
  });

});
</script>

</body>
</html>

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("themeToggle");
  const icon = toggleBtn?.querySelector("span");

  if (!toggleBtn) return;

  // Load saved theme
  const savedTheme = localStorage.getItem("gw-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    icon.textContent = "light_mode";
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("gw-theme", isDark ? "dark" : "light");

    icon.textContent = isDark ? "light_mode" : "dark_mode";
  });
});

// Category Filter Tabs on "Top Picks"
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".product-card[data-category]").forEach((card) => {
      if (filter === "all" || card.dataset.category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Friendly Email Lead Magnet Form Feedback
const leadForm = document.getElementById("lead-form");
if (leadForm) {
  leadForm.addEventListener("submit", (e) => {
    const action = leadForm.getAttribute("action") || "";
    if (!action || action.includes("REPLACE_WITH_")) {
      e.preventDefault();
      const msg = document.getElementById("lead-msg");
      if (msg) {
        msg.textContent = "Checklist ready! Opening your printable 10-minute sheet...";
      }
      setTimeout(() => {
        window.open("free_checklist.html", "_blank", "noopener");
      }, 450);
    }
  });
}

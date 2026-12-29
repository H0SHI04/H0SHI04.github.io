// 1. Automatically keep the footer year up to date
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Filter project cards by category
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Update the highlighted button
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedFilter = button.getAttribute("data-filter");

    // Show or hide cards based on their data-category attribute
    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      if (selectedFilter === "all" || category === selectedFilter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

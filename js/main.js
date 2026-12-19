// Theme Toggle with localStorage
const toggleBtn = document.getElementById("theme-toggle");
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem("theme") || "dark";
htmlEl.setAttribute("data-theme", savedTheme);
toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

toggleBtn.addEventListener("click", () => {
    const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    toggleBtn.textContent = nextTheme === "dark" ? "☀️" : "🌙";
});

// Project Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-grid .card");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const selectedFilter = btn.dataset.filter;

        projectCards.forEach((card) => {
            const category = card.dataset.category;
            const shouldShow = selectedFilter === "all" || category === selectedFilter;
            card.classList.toggle("hidden", !shouldShow);
        });
    });
});
export function renderProjectFilters(container, projects, onFilterChange){
    const categories = ["Semua", ...new Set(projects.map((item) => item.category))];
    container.innerHTML = "";

    categories.forEach((category, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `filter-btn ${index === 0 ? "active" : ""}`;
        button.textContent = category;
        button.setAttribute("role","tab");
        button.setAttribute("aria-selected", index === 0 ? "true" : "false");

        button.addEventListener("click", () => {
            container.querySelectorAll(".filter-btn").forEach((btn) => {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected","false");
            });

            button.classList.add("active");
            button.setAttribute("aria-selected","true");
            onFilterChange(category);
        });

        container.appendChild(button);
    });
}
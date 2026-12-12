export function createProjectCard(project, onOpenDetail) {
  const article = document.createElement("article");
  article.className = "project-card";

  const techBadges = project.tech
    .map((item) => `<span>${item}</span>`)
    .join("");

  article.innerHTML = `
    <div>
      <div class="project-top">
        <span class="project-category">${project.category}</span>
        <span class="project-year">${project.year}</span>
      </div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-summary">${project.summary}</p>
      <div class="project-tech">${techBadges}</div>
    </div>

    <div class="project-footer">
      <button type="button" class="project-detail-btn" data-id="${project.id}">Lihat Detail →</button>
      <div class="project-links">
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">Demo</a>
      </div>
    </div>
  `;

  const detailBtn = article.querySelector(".project-detail-btn");
  detailBtn.addEventListener("click", () => onOpenDetail(project));

  return article;
}
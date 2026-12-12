import { skillsData, timelineData } from "./data/portofolioData.js";

const myLocationConfig = {
  label: "Palembang, Sumatera Selatan, Indonesia",
  mapsUrl: "https://www.google.com/maps/place/Palembang,+Kota+Palembang,+Sumatera+Selatan",
  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127504.44544099864!2d104.6805617!3d-2.9547949!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3b75e8fc27a3e3%3A0x3039d80b220d0c0!2sPalembang%2C%20Kota%20Palembang%2C%20Sumatera%20Selatan!5e0!3m2!1sid!2sid!4v1700000000000"
};

function renderSkills() {
  const skillsGrid = document.getElementById("skills-grid");
  if (!skillsGrid) return;

  skillsGrid.innerHTML = skillsData
    .map(
      (group) => `
      <article class="skill-card reveal">
        <h3>${group.category}</h3>
        <div class="skill-tags">
          ${group.items.map((skill) => `<span class="skill-tag">${skill}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

function renderTimeline() {
  const timelineList = document.getElementById("timeline-list");
  if (!timelineList) return;

  timelineList.innerHTML = timelineData
    .map(
      (item) => `
      <article class="timeline-item reveal">
        <span class="timeline-period">${item.period}</span>
        <h3>${item.title}</h3>
        <p class="timeline-org">${item.organization}</p>
        <p class="timeline-desc">${item.description}</p>
      </article>
    `
    )
    .join("");
}

function setupNavigation() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });
}

function setupThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");

  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  root.setAttribute("data-theme", savedTheme);
  if (icon) icon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

  toggleBtn?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    if (icon) icon.textContent = next === "dark" ? "☀️" : "🌙";
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      if (feedback) {
        feedback.textContent = "Harap lengkapi semua kolom sebelum mengirim pesan.";
      }
      return;
    }

    if (feedback) {
      feedback.textContent = `Terima kasih, ${name}! Pesan Anda sudah terbaca di tampilan form.`;
    }
    form.reset();
  });
}

function setupLocationMap() {
  const locationText = document.getElementById("location-text");
  const gmapsLink = document.getElementById("open-gmaps-link");
  const gmapsIframe = document.getElementById("gmaps-iframe");
  const copyBtn = document.getElementById("copy-location-btn");
  const mapFeedback = document.getElementById("map-feedback");

  if (locationText) locationText.textContent = myLocationConfig.label;
  if (gmapsLink) gmapsLink.href = myLocationConfig.mapsUrl;
  if (gmapsIframe) gmapsIframe.src = myLocationConfig.embedUrl;

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(`${myLocationConfig.label} (${myLocationConfig.mapsUrl})`);
      if (mapFeedback) mapFeedback.textContent = "Informasi wilayah berhasil disalin.";
    } catch {
      if (mapFeedback) mapFeedback.textContent = "Gagal menyalin otomatis. Silakan buka tautan Maps.";
    }
  });
}

function setupScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderSkills();
  renderTimeline();
  setupNavigation();
  setupThemeToggle();
  setupContactForm();
  setupLocationMap();
  setupScrollReveal();
});
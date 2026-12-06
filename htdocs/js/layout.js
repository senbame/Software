(function () {
  "use strict";

  const pageLinks = [
    ["index.html", "nav.home"],
    ["education.html", "nav.education"],
    ["subjects.html", "nav.subjects"],
    ["activities.html", "nav.activities"],
    ["projects.html", "nav.projects"],
    ["plans.html", "nav.plans"],
    ["contact.html", "nav.contact"]
  ];

  function withLanguage(fileName) {
    const language = window.I18n ? window.I18n.getLanguage() : null;
    const url = new URL(fileName, window.location.href);
    if (language) url.searchParams.set("lang", language);
    return url.pathname.split("/").pop() + url.search;
  }

  function renderHeader() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;

    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const navItems = pageLinks.map(([file, key]) => {
      const active = file === currentFile;
      return `<li><a href="${withLanguage(file)}" data-i18n="${key}"${active ? ' aria-current="page"' : ""}></a></li>`;
    }).join("");

    header.innerHTML = `
      <div class="header-inner">
        <a class="brand" href="${withLanguage("index.html")}" data-i18n="brand"></a>
        <nav class="primary-nav" aria-label="Primary" data-primary-nav>
          <ul>${navItems}</ul>
        </nav>
        <div class="language-switcher" data-language-label data-i18n-aria-label="language.label">
          ${["kk", "ru", "en"].map((code) => `<button type="button" data-lang="${code}" data-language-code="${code}" aria-label="${code.toUpperCase()}">${code.toUpperCase()}</button>`).join("")}
        </div>
      </div>`;

    header.querySelectorAll("[data-lang]").forEach((button) => {
      button.addEventListener("click", () => {
        window.I18n.setLanguage(button.dataset.lang);
        updateNavigationLanguage();
      });
    });
  }

  function updateNavigationLanguage() {
    document.querySelectorAll("[data-site-header] a[href]").forEach((link) => {
      const target = link.getAttribute("href") || "";
      const fileName = target.split("?")[0];
      if (pageLinks.some(([file]) => file === fileName)) {
        link.setAttribute("href", withLanguage(fileName));
      }
    });
  }

  function renderFooter() {
    const footer = document.querySelector("[data-site-footer]");
    if (!footer) return;

    footer.innerHTML = `
      <div class="footer-inner">
        <p data-i18n="footer.owner"></p>
        <a href="${withLanguage("contact.html")}" data-i18n="footer.privacy"></a>
      </div>`;
  }

  function initializeLayout() {
    renderHeader();
    renderFooter();
  }

  document.addEventListener("DOMContentLoaded", initializeLayout);
  window.addEventListener("i18n:applied", () => {
    updateNavigationLanguage();
  });
}());

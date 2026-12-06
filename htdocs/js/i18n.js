(function () {
  "use strict";

  const SUPPORTED = ["kk", "ru", "en"];
  let translations = {};
  let currentLanguage = "en";

  function getQueryLanguage() {
    const value = new URLSearchParams(window.location.search).get("lang");
    return SUPPORTED.includes(value) ? value : null;
  }

  function getStoredLanguage() {
    try {
      const value = localStorage.getItem("preferredLanguage");
      return SUPPORTED.includes(value) ? value : null;
    } catch (error) {
      return null;
    }
  }

  function detectBrowserLanguage() {
    const language = (navigator.language || "en").toLowerCase();
    if (language.startsWith("kk")) return "kk";
    if (language.startsWith("ru")) return "ru";
    if (language.startsWith("en")) return "en";
    return "en";
  }

  function resolveLanguage() {
    return getQueryLanguage() || getStoredLanguage() || detectBrowserLanguage();
  }

  function applyTranslations() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[key]) element.textContent = translations[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (translations[key]) element.setAttribute("placeholder", translations[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const key = element.dataset.i18nAlt;
      if (translations[key]) element.setAttribute("alt", translations[key]);
    });

    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
      const key = element.dataset.i18nContent;
      if (translations[key]) element.setAttribute("content", translations[key]);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      const key = element.dataset.i18nTitle;
      if (translations[key]) element.setAttribute("title", translations[key]);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const key = element.dataset.i18nAriaLabel;
      if (translations[key]) element.setAttribute("aria-label", translations[key]);
    });

    const titleKey = document.body?.dataset.titleKey;
    if (titleKey && translations[titleKey]) document.title = translations[titleKey];

    const languageLabel = document.querySelector("[data-language-label]");
    if (languageLabel && translations["language.label"]) {
      languageLabel.setAttribute("aria-label", translations["language.label"]);
    }

    document.querySelectorAll("[data-lang]").forEach((button) => {
      const selected = button.dataset.lang === currentLanguage;
      if (selected) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });

    window.dispatchEvent(new CustomEvent("i18n:applied", { detail: { language: currentLanguage } }));
  }

  async function loadLanguage(language) {
    currentLanguage = language;

    try {
      const response = await fetch(`i18n/${language}.json`, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      translations = await response.json();

      const fallback = document.querySelector("[data-i18n-fallback]");
      if (fallback) fallback.hidden = true;
      applyTranslations();
    } catch (error) {
      const fallback = document.querySelector("[data-i18n-fallback]");
      if (fallback) fallback.hidden = false;

      document.documentElement.lang = language;
      translations = {
        "fallback.notice": "[TODO: A language file could not be loaded. Basic English placeholder text is shown.]",
        "brand": "[TODO: Student portfolio]",
        "skipLink": "[TODO: Skip to main content]"
      };
      applyTranslations();
      console.error("Unable to load translations:", error);
    }

    try {
      localStorage.setItem("preferredLanguage", currentLanguage);
    } catch (error) {
      // Storage is optional; private browsing and file:// URLs may reject it.
    }

    const url = new URL(window.location.href);
    url.searchParams.set("lang", currentLanguage);
    window.history.replaceState({}, "", url);
  }

  window.I18n = {
    supported: SUPPORTED,
    getLanguage: () => currentLanguage,
    setLanguage: (language) => {
      if (!SUPPORTED.includes(language)) return;
      loadLanguage(language);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    loadLanguage(resolveLanguage());
  });
}());

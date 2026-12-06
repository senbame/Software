(() => {
  const supported = ['kk', 'ru', 'en'];
  const params = new URLSearchParams(window.location.search);
  const paramLanguage = params.get('lang');
  const savedLanguage = (() => {
    try { return localStorage.getItem('language'); } catch (_) { return null; }
  })();
  const browserLanguage = (navigator.language || 'en').slice(0, 2).toLowerCase();

  function chooseLanguage() {
    const candidate = supported.includes(paramLanguage) ? paramLanguage
      : supported.includes(savedLanguage) ? savedLanguage
      : supported.includes(browserLanguage) ? browserLanguage
      : 'en';
    return candidate;
  }

  let language = chooseLanguage();

  function updateLinks() {
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('#')) return;
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      url.searchParams.set('lang', language);
      link.setAttribute('href', `${url.pathname.split('/').pop() || 'index.html'}${url.search}${url.hash}`);
    });
  }

  function setLanguage(code, persist = true) {
    if (!supported.includes(code)) return;
    language = code;
    if (persist) {
      try { localStorage.setItem('language', code); } catch (_) {}
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', code);
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    loadLanguage(code);
  }

  async function loadLanguage(code) {
    const fallback = document.querySelector('[data-i18n-fallback]');
    try {
      const response = await fetch(`i18n/${code}.json`, { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const dictionary = await response.json();

      window.siteDictionary = dictionary;

      document.documentElement.lang = code;
      document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
          element.textContent = dictionary[key];
        }
      });

      document.querySelectorAll('[data-i18n-aria]').forEach(element => {
        const key = element.dataset.i18nAria;
        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
          element.setAttribute('aria-label', dictionary[key]);
        }
      });

      const titleKey = document.body.dataset.titleKey;
      const descriptionKey = document.body.dataset.descriptionKey;
      if (titleKey && dictionary[titleKey]) document.title = dictionary[titleKey];
      const meta = document.querySelector('meta[name="description"]');
      if (descriptionKey && meta && dictionary[descriptionKey]) meta.setAttribute('content', dictionary[descriptionKey]);

      document.querySelectorAll('.language-button').forEach(button => {
        const active = button.dataset.language === code;
        if (active) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      });
      const languageNav = document.querySelector('.language-selector');
      if (languageNav) languageNav.setAttribute('aria-label', dictionary['nav.language'] || code);
      const menuButton = document.querySelector('.menu-button');
      if (menuButton) menuButton.setAttribute('aria-label', dictionary['nav.menu'] || 'Menu');
      const primaryNav = document.querySelector('.primary-navigation');
      if (primaryNav) primaryNav.setAttribute('aria-label', dictionary['nav.primary'] || 'Primary navigation');
      if (fallback) fallback.hidden = true;
      attachLanguageHandlers();
      updateLinks();
      document.dispatchEvent(new CustomEvent('i18n:loaded', { detail: { language: code, dictionary } }));
    } catch (error) {
      if (fallback) {
        fallback.hidden = false;
        fallback.textContent = 'Translations could not be loaded. Navigation is still available.';
      }
      document.documentElement.lang = 'en';
    }
  }

  function attachLanguageHandlers() {
    document.querySelectorAll('.language-button').forEach(button => {
      if (button.dataset.i18nBound === 'true') return;
      button.dataset.i18nBound = 'true';
      button.addEventListener('click', () => setLanguage(button.dataset.language));
    });
  }

  document.addEventListener('layout:ready', () => {
    attachLanguageHandlers();
  });

  loadLanguage(language);
})();

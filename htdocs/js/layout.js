(() => {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const selectedLanguage = new URLSearchParams(window.location.search).get('lang') || localStorage.getItem('language') || 'en';
  const language = ['kk', 'ru', 'en'].includes(selectedLanguage) ? selectedLanguage : 'en';
  const pages = [
    ['index.html', 'nav.home'],
    ['education.html', 'nav.education'],
    ['subjects.html', 'nav.subjects'],
    ['activities.html', 'nav.activities'],
    ['projects.html', 'nav.projects'],
    ['plans.html', 'nav.plans'],
    ['contact.html', 'nav.contact']
  ];

  function withLanguage(url) {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}lang=${language}`;
  }

  const header = document.querySelector('[data-site-header]');
  if (header) {
    header.classList.add('header-inner');

    const brand = document.createElement('a');
    brand.className = 'brand';
    brand.href = withLanguage('index.html');
    brand.dataset.i18n = 'brand';

    const menuButton = document.createElement('button');
    menuButton.className = 'menu-button';
    menuButton.type = 'button';
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-controls', 'primary-navigation');
    menuButton.dataset.i18n = 'nav.menu';

    const nav = document.createElement('nav');
    nav.id = 'primary-navigation';
    nav.className = 'primary-navigation';
    nav.setAttribute('aria-label', 'Primary');

    const list = document.createElement('ul');
    pages.forEach(([file, key]) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = withLanguage(file);
      link.dataset.i18n = key;
      if (file === currentFile) {
        link.setAttribute('aria-current', 'page');
      }
      item.appendChild(link);
      list.appendChild(item);
    });
    nav.appendChild(list);

    const languageNav = document.createElement('nav');
    languageNav.className = 'language-selector';
    languageNav.setAttribute('aria-label', 'Language');

    ['kk', 'ru', 'en'].forEach(code => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'language-button';
      button.dataset.language = code;
      button.textContent = code === 'kk' ? 'KZ' : code.toUpperCase();
      button.setAttribute('aria-label', code === 'kk' ? 'KZ' : code.toUpperCase());
      if (code === language) button.setAttribute('aria-current', 'true');
      languageNav.appendChild(button);
    });

    header.append(brand, menuButton, nav, languageNav);

    const primaryNavigation = document.querySelector('.primary-navigation');
    if (menuButton && primaryNavigation) {
      const closeMenu = () => {
        menuButton.setAttribute('aria-expanded', 'false');
        primaryNavigation.classList.remove('is-open');
      };

      menuButton.addEventListener('click', () => {
        const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        primaryNavigation.classList.toggle('is-open', !isOpen);
      });

      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
          closeMenu();
          menuButton.focus();
        }
      });

      primaryNavigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
      });
    }
  }

  const footer = document.querySelector('[data-site-footer]');
  if (footer) {
    const footerInner = document.createElement('div');
    footerInner.className = 'footer-inner';

    const note = document.createElement('p');
    note.dataset.i18n = 'footer.note';

    const links = document.createElement('div');
    links.className = 'footer-links';
    const github = document.createElement('a');
    github.href = 'https://github.com/senbame';
    github.target = '_blank';
    github.rel = 'noopener noreferrer';
    github.dataset.i18n = 'footer.github';
    const telegram = document.createElement('a');
    telegram.href = 'https://t.me/senbame';
    telegram.target = '_blank';
    telegram.rel = 'noopener noreferrer';
    telegram.dataset.i18n = 'footer.telegram';
    const privacy = document.createElement('a');
    privacy.href = 'contact.html#privacy';
    privacy.dataset.i18n = 'privacy.heading';
    links.append(github, telegram, privacy);

    footerInner.append(note, links);
    footer.appendChild(footerInner);
  }

  document.dispatchEvent(new CustomEvent('layout:ready'));
})();

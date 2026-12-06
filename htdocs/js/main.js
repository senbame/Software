document.documentElement.classList.add('js');

(() => {
  const menuButton = document.querySelector('.menu-button');
  const navigation = document.querySelector('.primary-navigation');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      navigation.classList.toggle('is-open', !open);
    });

    navigation.addEventListener('click', event => {
      if (event.target.closest('a')) {
        menuButton.setAttribute('aria-expanded', 'false');
        navigation.classList.remove('is-open');
      }
    });
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (canHover && !reduceMotion) {
    document.querySelectorAll('.card, .player-card, .hud-tile, .timeline-item').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
        card.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
      });
    });
  }

  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);

  let scrollFrame = 0;
  const updateProgress = () => {
    window.cancelAnimationFrame(scrollFrame);
    scrollFrame = window.requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      progress.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
    });
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || entry.target.dataset.counted === 'true') return;
        entry.target.dataset.counted = 'true';
        const strong = entry.target.querySelector('[data-i18n]');
        if (!strong) return;
        const finalText = strong.textContent;
        const digitMatch = finalText.match(/\d+/);
        if (!digitMatch || reduceMotion) {
          strong.textContent = finalText;
          return;
        }
        const value = Number(entry.target.dataset.counter || digitMatch[0]);
        let frame = 0;
        const frames = 18;
        const timer = window.setInterval(() => {
          frame += 1;
          const current = Math.round(value * frame / frames);
          strong.textContent = finalText.replace(digitMatch[0], String(current));
          if (frame >= frames) {
            window.clearInterval(timer);
            strong.textContent = finalText;
          }
        }, 45);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-counter]').forEach(tile => counterObserver.observe(tile));
  }

  let typewriterTimer = 0;
  let typewriterRun = 0;
  let typewriterCycle = 0;
  let typewriterValues = [];

  const startTypewriter = dictionary => {
    window.clearTimeout(typewriterTimer);
    const role = document.getElementById('role-typewriter');
    if (!role) return;

    typewriterValues = [dictionary['home.role'], dictionary['home.goal']].filter(Boolean);
    typewriterRun = 0;
    typewriterCycle = 0;

    if (reduceMotion || typewriterValues.length < 2) {
      role.textContent = typewriterValues[0] || role.textContent;
      return;
    }

    const cycle = () => {
      const text = typewriterValues[typewriterCycle % typewriterValues.length];
      const characters = Array.from(text);
      role.textContent = '';
      typewriterRun = 0;

      const type = () => {
        if (typewriterRun < characters.length) {
          role.textContent += characters[typewriterRun];
          typewriterRun += 1;
          typewriterTimer = window.setTimeout(type, 55);
        } else {
          typewriterTimer = window.setTimeout(() => {
            role.textContent = '';
            typewriterCycle += 1;
            typewriterTimer = window.setTimeout(cycle, 180);
          }, 2200);
        }
      };
      type();
    };
    cycle();
  };

  document.addEventListener('i18n:loaded', event => {
    document.querySelectorAll('.flip-card-toggle').forEach(setFlipText);
    startTypewriter(event.detail.dictionary);
  });

  document.querySelectorAll('[data-glitch]').forEach(element => {
    element.dataset.text = element.textContent.trim();
  });
  const brand = document.querySelector('.brand');
  if (brand) brand.dataset.text = brand.textContent.trim();

  const setFlipText = button => {
    const card = button.closest('.flip-card');
    const flipped = card ? card.classList.contains('is-flipped') : button.getAttribute('aria-pressed') === 'true';
    const key = flipped ? 'projects.flip.front' : 'projects.flip.details';
    const dictionary = window.siteDictionary;
    button.textContent = dictionary && dictionary[key] ? dictionary[key] : (flipped ? 'Back to front' : 'Show details');
  };

  const setCardFlipped = (card, flipped) => {
    const front = card.querySelector('.flip-card-front');
    const back = card.querySelector('.flip-card-back');
    const button = card.querySelector('.flip-card-toggle');
    card.classList.toggle('is-flipped', flipped);
    if (button) button.setAttribute('aria-pressed', String(flipped));
    if (front) {
      front.setAttribute('aria-hidden', String(flipped));
      if (flipped) front.setAttribute('inert', ''); else front.removeAttribute('inert');
    }
    if (back) {
      back.setAttribute('aria-hidden', String(!flipped));
      if (flipped) back.removeAttribute('inert'); else back.setAttribute('inert', '');
    }
    if (button) setFlipText(button);
  };

  document.querySelectorAll('.flip-card').forEach(card => {
    const button = card.querySelector('.flip-card-toggle');
    setCardFlipped(card, false);

    if (button) {
      button.addEventListener('click', () => {
        setCardFlipped(card, !card.classList.contains('is-flipped'));
      });
    }

    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') setCardFlipped(card, true);
    });
    card.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') setCardFlipped(card, false);
    });
    card.addEventListener('focusin', () => setCardFlipped(card, true));
    card.addEventListener('focusout', event => {
      if (!card.contains(event.relatedTarget)) setCardFlipped(card, false);
    });
  });

  if ('IntersectionObserver' in window) {
    const lineObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          lineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.draw-line').forEach(line => lineObserver.observe(line));
  }

  const playerCard = document.querySelector('.player-card');
  if (playerCard && 'IntersectionObserver' in window) {
    const playerObserver = new IntersectionObserver(entries => {
      playerCard.classList.toggle('radiant-paused', !entries[0].isIntersecting);
    }, { threshold: 0.01 });
    playerObserver.observe(playerCard);

    document.addEventListener('visibilitychange', () => {
      playerCard.classList.toggle('radiant-paused', document.hidden);
    });
  }
})();

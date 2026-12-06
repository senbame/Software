const httpBase = 'http://127.0.0.1:9222';
const siteBase = 'http://127.0.0.1:8000';

async function json(url, options) {
  const response = await fetch(url, options);
  return response.json();
}

async function createTarget(url) {
  return json(`${httpBase}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' });
}

async function run() {
  const target = await createTarget('about:blank');
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();

  socket.onmessage = event => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    }
  };

  await new Promise(resolve => { socket.onopen = resolve; });

  function command(method, params = {}) {
    return new Promise((resolve, reject) => {
      const commandId = ++id;
      pending.set(commandId, { resolve, reject });
      socket.send(JSON.stringify({ id: commandId, method, params }));
    });
  }

  await command('Page.enable');
  await command('Runtime.enable');

  const pages = ['index.html', 'education.html', 'subjects.html', 'activities.html', 'projects.html', 'plans.html', 'contact.html', '404.html'];
  const widths = [360, 768, 1024, 1280];
  const languages = ['kk', 'ru', 'en'];
  const failures = [];

  for (const width of widths) {
    await command('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 720 });

    for (const language of languages) {
      for (const page of pages) {
        await command('Page.navigate', { url: `${siteBase}/${page}?lang=${language}` });
        await new Promise(resolve => {
          const started = Date.now();
          const check = async () => {
            const result = await command('Runtime.evaluate', {
              expression: 'document.readyState',
              returnByValue: true
            });
            if (result.result && result.result.value === 'complete' || Date.now() - started > 5000) resolve();
            else setTimeout(check, 80);
          };
          check();
        });

        await new Promise(resolve => setTimeout(resolve, 350));
        const result = await command('Runtime.evaluate', {
          expression: `JSON.stringify({
            page: location.pathname,
            lang: document.documentElement.lang,
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
            overflow: [...document.querySelectorAll('body *')].filter(el => {
              if (el.closest('[aria-hidden="true"]')) return false;
              if (el.classList.contains('marquee') || el.classList.contains('marquee-track') || el.classList.contains('game-hero')) return false;
              const style = getComputedStyle(el);
              if (style.position === 'fixed' || style.position === 'absolute') return false;
              const rect = el.getBoundingClientRect();
              return rect.width > 0 && rect.height > 0 && (el.scrollWidth > el.clientWidth + 1 || (el.scrollHeight > el.clientHeight + 1 && ['auto','hidden','clip'].includes(style.overflowY)));
            }).slice(0, 12).map(el => ({
              tag: el.tagName.toLowerCase(),
              cls: typeof el.className === 'string' ? el.className : '',
              text: (el.textContent || '').trim().slice(0, 60),
              scrollWidth: el.scrollWidth,
              clientWidth: el.clientWidth
            })),
            projectCards: [...document.querySelectorAll('.flip-card')].map(card => {
              const front = card.querySelector('.flip-card-front');
              const back = card.querySelector('.flip-card-back');
              const button = card.querySelector('.flip-card-toggle');
              const frontRect = front ? front.getBoundingClientRect() : null;
              const backRect = back ? back.getBoundingClientRect() : null;
              const buttonRect = button ? button.getBoundingClientRect() : null;
              return {
                frontHeight: frontRect ? Math.round(frontRect.height) : 0,
                backHeight: backRect ? Math.round(backRect.height) : 0,
                cardHeight: Math.round(card.getBoundingClientRect().height),
                buttonOverlapsText: !!(buttonRect && backRect && buttonRect.top < backRect.bottom)
              };
            })
          })`,
          returnByValue: true
        });

        const measurement = JSON.parse(result.result.value);
        if (measurement.scrollWidth > measurement.clientWidth || measurement.overflow.length || measurement.projectCards.some(card => card.buttonOverlapsText)) {
          failures.push({ width, language, ...measurement });
        }
      }
    }
  }

  console.log(JSON.stringify(failures, null, 2));
  console.log(`FAILURES=${failures.length}`);
  socket.close();
}

run().catch(error => {
  console.error(error.stack || error.message);
  process.exit(1);
});

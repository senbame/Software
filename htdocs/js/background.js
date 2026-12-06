(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas');
  canvas.className = 'network-background';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.pointerEvents = 'none';
  document.body.prepend(canvas);

  const context = canvas.getContext('2d');
  if (!context) return;

  const particles = [];
  let width = 0;
  let height = 0;
  let frameId = 0;
  let mouseX = -1000;
  let mouseY = -1000;
  let visible = true;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const targetCount = width < 720 ? 25 : 60;
    while (particles.length < targetCount) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        radius: Math.random() * 1.2 + 0.6
      });
    }
    if (particles.length > targetCount) particles.length = targetCount;
  }

  function drawStatic() {
    context.clearRect(0, 0, width, height);
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff4655';

    for (let i = 0; i < particles.length; i += 1) {
      const particle = particles[i];
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = accent + '55';
      context.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const other = particles[j];
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 110) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = accent + '1a';
          context.lineWidth = 0.5;
          context.stroke();
        }
      }
    }
  }

  function animate() {
    if (!visible || document.hidden || reducedMotion) return;
    context.clearRect(0, 0, width, height);
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ff4655';

    for (const particle of particles) {
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > 1 && distance < 180) {
          particle.vx += (dx / distance) * 0.002;
          particle.vy += (dy / distance) * 0.002;
        }
      }

      particle.vx *= 0.992;
      particle.vy *= 0.992;
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;
    }

    drawStatic();
    frameId = window.requestAnimationFrame(animate);
  }

  resize();
  drawStatic();

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', event => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      window.cancelAnimationFrame(frameId);
    } else if (!reducedMotion && visible) {
      frameId = window.requestAnimationFrame(animate);
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (!visible) window.cancelAnimationFrame(frameId);
      if (visible && !reducedMotion && !document.hidden) {
        window.cancelAnimationFrame(frameId);
        frameId = window.requestAnimationFrame(animate);
      }
    }, { threshold: 0.01 });
    observer.observe(canvas);
  }

  if (!reducedMotion) frameId = window.requestAnimationFrame(animate);
})();

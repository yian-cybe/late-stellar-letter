function createSky(canvas) {
  const ctx = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const stars = Array.from({ length: 170 }, () => ({
    x: Math.random(), y: Math.random(), size: .3 + Math.random() ** 3 * 1.6,
    phase: Math.random() * 7, depth: .2 + Math.random()
  }));
  let particles = [];
  let width, height, lastFrame = 0, finaleAt = 0, volleys = 0;

  function resize() {
    width = innerWidth;
    height = innerHeight;
    const scale = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if (motion.matches) paint(0, 0);
  }

  function meteor(x = width * .8, y = height * .17) {
    if (!motion.matches) particles.push({ x, y, vx: -.59, vy: .27, life: 820, max: 820, meteor: true });
  }

  function fireworks(x, y, color) {
    if (motion.matches) return;
    for (let i = 0; i < 39; i++) {
      const angle = i * Math.PI * 2 / 39;
      const speed = .035 + Math.random() * .19;
      const life = 470 + Math.random() * 600;
      particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life, max: life, color });
    }
  }

  function paint(time, step) {
    ctx.clearRect(0, 0, width, height);
    const count = width < 560 ? 104 : stars.length;
    for (let i = 0; i < count; i++) {
      const star = stars[i];
      const x = (star.x * width + time * .004 * star.depth) % width;
      const y = (star.y * height + time * .001 * star.depth) % height;
      ctx.fillStyle = star.depth < .57 ? "#eac8a4" : "#e1defa";
      ctx.globalAlpha = .19 + (1 + Math.sin(time * .0016 + star.phase)) * .25;
      ctx.fillRect(x, y, star.size, star.size);
    }
    if (finaleAt && time >= finaleAt) {
      if (volleys < 3) meteor(width * (.66 + volleys * .12), height * (.18 + volleys * .10));
      else fireworks(width * (.22 + (volleys - 3) * .29), height * (.23 + (volleys % 2) * .17), ["#f6ce91", "#dca2d0", "#b9c5ff"][volleys - 3]);
      volleys++;
      finaleAt = volleys < 6 ? time + (volleys < 3 ? 240 : 410) : 0;
    }
    for (const p of particles) {
      p.life -= step;
      if (p.life <= 0) continue;
      p.x += p.vx * step;
      p.y += p.vy * step;
      ctx.globalAlpha = p.life / p.max;
      if (p.meteor) {
        const trail = ctx.createLinearGradient(p.x, p.y, p.x - p.vx * 235, p.y - p.vy * 235);
        trail.addColorStop(0, "#fff1ca");
        trail.addColorStop(1, "#dde1ff00");
        ctx.strokeStyle = trail;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 235, p.y - p.vy * 235);
        ctx.stroke();
      } else {
        p.vy += step * .00008;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 2, 2);
      }
    }
    particles = particles.filter(p => p.life > 0);
    ctx.globalAlpha = 1;
  }

  let frameId;
  function frame(time) {
    paint(time, Math.min(time - lastFrame, 36));
    lastFrame = time;
    frameId = requestAnimationFrame(frame);
  }

  function stopCelebration() {
    finaleAt = 0;
    particles = [];
  }

  function syncMotion() {
    cancelAnimationFrame(frameId);
    if (motion.matches) {
      stopCelebration();
      paint(0, 0);
    } else {
      frameId = requestAnimationFrame(frame);
    }
  }

  addEventListener("resize", resize);
  motion.addEventListener("change", syncMotion);
  resize();
  syncMotion();
  return {
    celebrate() {
      if (motion.matches) return;
      volleys = 0;
      finaleAt = performance.now() + 380;
    },
    stopCelebration
  };
}

function followFlight(intro) {
  const frame = intro.querySelector(".intro-frame");
  const counter = intro.querySelector(".intro-index");
  const messages = [...intro.querySelectorAll("[data-flight-message]")];
  const guide = intro.querySelector("[data-track-flight]");
  const label = guide.lastElementChild;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let range = 0;
  let progress = 0;
  let target = 0;
  let message = -1;
  let animation = 0;
  let lastTime = 0;

  function paint() {
    frame.style.setProperty("--flight", progress.toFixed(4));
    const step = progress < .29 ? 0 : progress < .72 ? 1 : 2;
    if (message === step) return;
    message = step;
    counter.textContent = `0${step + 1} / 03`;
    messages.forEach((line, index) => { line.hidden = index !== step; });
    label.textContent = ["下滑跟随航线", "继续跟随航线", "回看航线"][step];
  }

  function advance(now) {
    const elapsed = lastTime ? Math.min(now - lastTime, 48) : 16;
    lastTime = now;
    progress += (target - progress) * (1 - Math.exp(-elapsed / 105));
    if (Math.abs(target - progress) > .001) {
      animation = requestAnimationFrame(advance);
    } else {
      progress = target;
      animation = 0;
      lastTime = 0;
    }
    paint();
  }

  function update() {
    if (motion.matches || !range) return;
    target = Math.max(0, Math.min(1, scrollY / range));
    if (!animation && Math.abs(target - progress) > .001) animation = requestAnimationFrame(advance);
  }

  function measure() {
    range = Math.max(0, intro.offsetHeight - frame.offsetHeight);
    if (motion.matches || !range) {
      cancelAnimationFrame(animation);
      animation = 0;
      lastTime = 0;
      progress = 1;
      paint();
    } else {
      update();
    }
  }

  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", measure);
  motion.addEventListener("change", measure);
  measure();
  paint();

  return {
    jump() {
      window.scrollTo({ top: range * [.5, 1, 0][message], behavior: "smooth" });
    },
    stop() {
      cancelAnimationFrame(animation);
      removeEventListener("scroll", update);
      removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    }
  };
}

/* ============================================================
   animations.js — Canvas particles, petals, reveals, typewriter,
   parallax and the envelope opening sequence.
   ============================================================ */

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------
   Golden glowing particle field (Canvas)
   ------------------------------------------------------------ */
export function initParticles(canvas) {
  const ctx = canvas.getContext("2d");
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0;
  let particles = [];
  let rafId = null;
  let running = false;

  const reduce = prefersReducedMotion();

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
  }

  function build() {
    const count = reduce ? 30 : Math.min(120, Math.floor((w * h) / 16000));
    particles = Array.from({ length: count }, () => spawn(true));
  }

  function spawn(initial) {
    return {
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 10,
      r: Math.random() * 1.8 + 0.6,
      vy: -(Math.random() * 0.35 + 0.12),
      vx: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.5 + 0.25,
      tw: Math.random() * Math.PI * 2,
      twSpeed: Math.random() * 0.02 + 0.005,
    };
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx;
      p.tw += p.twSpeed;
      if (p.y < -10 || p.x < -10 || p.x > w + 10) {
        Object.assign(p, spawn(false));
      }
      const twinkle = 0.6 + Math.sin(p.tw) * 0.4;
      const alpha = p.a * twinkle;
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      grad.addColorStop(0, `rgba(216,181,109,${alpha})`);
      grad.addColorStop(1, "rgba(216,181,109,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (!running) return;
    draw();
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (running) return;
    running = true;
    loop();
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  resize();
  if (reduce) {
    draw(); // single static frame
  } else {
    start();
  }

  return { start, stop };
}

/* ------------------------------------------------------------
   Floating rose petals (DOM)
   ------------------------------------------------------------ */
export function initPetals(layer, count = 16) {
  if (prefersReducedMotion() || !layer) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    const size = 10 + Math.random() * 14;
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.width = size + "px";
    petal.style.height = size * 0.9 + "px";
    petal.style.setProperty("--drift", (Math.random() * 160 - 80) + "px");
    petal.style.animationDuration = 9 + Math.random() * 10 + "s";
    petal.style.animationDelay = -Math.random() * 12 + "s";
    petal.style.opacity = (0.5 + Math.random() * 0.4).toFixed(2);
    frag.appendChild(petal);
  }
  layer.appendChild(frag);
}

/* ------------------------------------------------------------
   Scroll-triggered reveals (IntersectionObserver)
   ------------------------------------------------------------ */
export function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------
   Typewriter effect
   ------------------------------------------------------------ */
export function typewriter(el, paragraphs, { speed = 26, startDelay = 300 } = {}) {
  return new Promise((resolve) => {
    const reduce = prefersReducedMotion();
    const full = paragraphs.join("\n\n");

    if (reduce) {
      el.textContent = full;
      resolve();
      return;
    }

    el.textContent = "";
    const cursor = document.createElement("span");
    cursor.className = "cursor";
    el.appendChild(cursor);

    let pi = 0;
    let ci = 0;

    function tick() {
      if (pi >= paragraphs.length) {
        cursor.remove();
        resolve();
        return;
      }
      const para = paragraphs[pi];
      if (ci < para.length) {
        cursor.insertAdjacentText("beforebegin", para[ci]);
        ci++;
        // small pause on punctuation for a human rhythm
        const ch = para[ci - 1];
        const extra = /[.!?]/.test(ch) ? 220 : /[,;:]/.test(ch) ? 90 : 0;
        setTimeout(tick, speed + extra);
      } else {
        pi++;
        ci = 0;
        if (pi < paragraphs.length) {
          cursor.insertAdjacentText("beforebegin", "\n\n");
          setTimeout(tick, 340);
        } else {
          tick();
        }
      }
    }

    setTimeout(tick, startDelay);
  });
}

/* ------------------------------------------------------------
   Word-by-word reveal — sequential loading at reading pace
   ------------------------------------------------------------ */
export function wordReveal(el, text, { startDelay = 250, base = 150, perChar = 22 } = {}) {
  if (!el) return Promise.resolve();

  if (prefersReducedMotion()) {
    el.textContent = text;
    return Promise.resolve();
  }

  const words = text.trim().split(/\s+/);
  el.textContent = "";

  const spans = words.map((word, i) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = word;
    el.appendChild(span);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    return span;
  });

  return new Promise((resolve) => {
    let i = 0;

    function next() {
      if (i >= spans.length) {
        resolve();
        return;
      }
      const word = words[i];
      spans[i].classList.add("is-visible");
      // Pause longer on sentence endings, a little on commas.
      const pause = /[.!?]["')\]]?$/.test(word) ? 280
        : /[,;:]["')\]]?$/.test(word) ? 120
        : 0;
      i++;
      setTimeout(next, base + word.length * perChar + pause);
    }

    setTimeout(next, startDelay);
  });
}

/* ------------------------------------------------------------
   Finale sequence — reveal each line word by word, in order,
   once the finale scrolls into view.
   ------------------------------------------------------------ */
export function initFinaleSequence(root = document.querySelector("#finale")) {
  if (!root) return;

  const lines = Array.from(root.querySelectorAll(".finale__line"));
  if (!lines.length) return;

  let played = false;
  const play = () => {
    if (played) return;
    played = true;
    (async () => {
      for (const line of lines) {
        await wordReveal(line, line.textContent);
      }
    })();
  };

  if (!("IntersectionObserver" in window)) {
    play();
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          io.disconnect();
          play();
        }
      });
    },
    { threshold: 0.35 }
  );
  io.observe(root);
}

/* ------------------------------------------------------------
   Lightweight parallax on scroll
   ------------------------------------------------------------ */
export function setupParallax() {
  if (prefersReducedMotion()) return;
  const layers = document.querySelectorAll("[data-parallax]");
  if (!layers.length) return;

  let ticking = false;
  function update() {
    const y = window.scrollY;
    layers.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.2;
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

/* ------------------------------------------------------------
   Envelope opening sequence
   ------------------------------------------------------------ */
export function openEnvelope({ envelope, seal, button, screen, onReveal }) {
  let opened = false;

  function play() {
    if (opened) return;
    opened = true;

    seal.classList.add("is-broken");
    envelope.classList.add("is-open");
    document.querySelector(".envelope-stage")?.classList.add("is-celebrating");

    const reduce = prefersReducedMotion();
    const delay = reduce ? 60 : 1500;

    setTimeout(() => {
      if (screen) {
        screen.classList.add("is-open");
        document.body.classList.remove("is-locked");
      }
      if (typeof onReveal === "function") onReveal();
    }, delay);
  }

  seal.addEventListener("click", play);
  button.addEventListener("click", play);
  envelope.addEventListener("click", play);
}

/* ------------------------------------------------------------
   Animate the hero name letter-by-letter (subtle)
   ------------------------------------------------------------ */
export function animateHeroName(el, text) {
  if (!el || prefersReducedMotion()) {
    if (el) el.textContent = text;
    return;
  }
  el.textContent = "";
  [...text].forEach((ch, i) => {
    const span = document.createElement("span");
    span.textContent = ch === " " ? "\u00A0" : ch;
    span.style.display = "inline-block";
    span.style.opacity = "0";
    span.style.transform = "translateY(20px)";
    span.style.transition = "opacity .5s ease, transform .5s ease";
    span.style.transitionDelay = i * 0.06 + "s";
    el.appendChild(span);
    requestAnimationFrame(() => {
      span.style.opacity = "1";
      span.style.transform = "translateY(0)";
    });
  });
}
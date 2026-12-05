/* ============================================================
   birthday.js — Countdown, 14-reason cards, the birthday cake,
   candles, confetti and Canvas fireworks.
   ============================================================ */

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------
   COUNTDOWN — counts down to the target, then switches to
   celebration mode. Never shows a negative countdown.
   ------------------------------------------------------------ */
export function initCountdown(targetISO) {
  const section = document.getElementById("countdown");
  const els = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    mins: document.getElementById("cd-mins"),
    secs: document.getElementById("cd-secs"),
  };
  const target = new Date(targetISO).getTime();
  let timer = null;

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      celebrate();
      return;
    }
    const s = Math.floor(diff / 1000);
    els.days.textContent = pad(Math.floor(s / 86400));
    els.hours.textContent = pad(Math.floor((s % 86400) / 3600));
    els.mins.textContent = pad(Math.floor((s % 3600) / 60));
    els.secs.textContent = pad(s % 60);
  }

  function celebrate() {
    if (timer) clearInterval(timer);
    section.classList.add("is-hidden");
    document.body.classList.add("is-birthday-mode");
  }

  tick();
  timer = setInterval(tick, 1000);
  return { stop: () => timer && clearInterval(timer) };
}

/* ------------------------------------------------------------
   14 REASON CARDS — tap to flip and reveal a message.
   ------------------------------------------------------------ */
export function initReasons(reasons, grid) {
  grid.innerHTML = "";
  const frag = document.createDocumentFragment();

  reasons.forEach((item, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "reason-card";
    card.setAttribute("aria-pressed", "false");

    const front = document.createElement("span");
    front.className = "reason-card__front";

    const num = document.createElement("span");
    num.className = "reason-card__num";
    num.textContent = String(i + 1).padStart(2, "0");

    front.appendChild(num);
    front.appendChild(document.createTextNode(item.label));

    const back = document.createElement("span");
    back.className = "reason-card__back";
    back.textContent = item.message;

    card.appendChild(front);
    card.appendChild(back);

    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    });

    frag.appendChild(card);
  });

  grid.appendChild(frag);
}

/* ------------------------------------------------------------
   BIRTHDAY CAKE — light candles, then blow them out.
   ------------------------------------------------------------ */
export function initCake({ candleCount = 5, hint, button, message }) {
  const cake = document.getElementById("cake");
  const candlesWrap = document.getElementById("cake-candles");
  const blowBtn = document.getElementById("blow-candles");
  const hintEl = document.getElementById("wish-hint");
  const msgEl = document.getElementById("wish-message");

  blowBtn.textContent = button;
  hintEl.textContent = hint;
  candlesWrap.innerHTML = "";

  const candles = [];

  for (let i = 0; i < candleCount; i++) {
    const candle = document.createElement("div");
    candle.className = "candle";
    candle.setAttribute("role", "button");
    candle.setAttribute("tabindex", "0");
    candle.setAttribute("aria-label", "Light candle " + (i + 1));
    candle.innerHTML =
      '<span class="candle__wick"></span>' +
      '<span class="candle__flame"></span>' +
      '<span class="candle__smoke"></span>';

    const light = () => {
      if (candle.classList.contains("is-out")) return;
      const lit = candle.classList.toggle("is-lit");
      candle.setAttribute("aria-label", (lit ? "Blow out" : "Light") + " candle " + (i + 1));
      checkAllLit();
    };

    candle.addEventListener("click", light);
    candle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        light();
      }
    });

    candles.push(candle);
    candlesWrap.appendChild(candle);
  }

  function checkAllLit() {
    const allLit = candles.every((c) => c.classList.contains("is-lit"));
    blowBtn.disabled = !allLit;
    if (allLit) hintEl.textContent = "Now close your eyes, make a wish, and blow them out.";
  }

  blowBtn.addEventListener("click", () => {
    if (blowBtn.disabled) return;
    candles.forEach((c, i) => {
      setTimeout(() => {
        c.classList.add("is-out");
        c.classList.remove("is-lit");
      }, i * 120);
    });
    blowBtn.disabled = true;
    hintEl.textContent = "Your wish is on its way to the stars...";

    setTimeout(() => {
      launchConfetti();
      launchFireworks();
      msgEl.textContent = message;
      msgEl.classList.add("is-visible");
    }, prefersReducedMotion() ? 100 : 700);
  });

  return { cake };
}

/* ------------------------------------------------------------
   CONFETTI — DOM pieces in the palette colours.
   ------------------------------------------------------------ */
export function launchConfetti(count = 140) {
  if (prefersReducedMotion()) return;
  const colors = ["#D8B56D", "#F4C6D3", "#711D37", "#FFF8F0", "#E7CE97"];
  const frag = document.createDocumentFragment();
  const pieces = [];

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "confetti-piece";
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = colors[i % colors.length];
    p.style.setProperty("--drift", (Math.random() * 200 - 100) + "px");
    p.style.animationDuration = 2.4 + Math.random() * 2.4 + "s";
    p.style.animationDelay = Math.random() * 0.6 + "s";
    p.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    frag.appendChild(p);
    pieces.push(p);
  }
  document.body.appendChild(frag);

  setTimeout(() => pieces.forEach((p) => p.remove()), 6000);
}

/* ------------------------------------------------------------
   FIREWORKS — Canvas particle bursts.
   ------------------------------------------------------------ */
export function launchFireworks(duration = 3600) {
  const canvas = document.createElement("canvas");
  canvas.className = "fireworks-canvas";
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;z-index:65;pointer-events:none;";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = (canvas.width = window.innerWidth * dpr);
  let h = (canvas.height = window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  const colors = ["#D8B56D", "#F4C6D3", "#FFF8F0", "#E7CE97", "#ff8fb0"];
  let particles = [];
  const start = performance.now();
  let raf;

  function burst(x, y) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const n = 46;
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n;
      const speed = 2 + Math.random() * 5;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.012 + Math.random() * 0.02,
        color,
      });
    }
  }

  function frame(now) {
    ctx.clearRect(0, 0, w, h);
    if (now - start < duration && Math.random() < 0.05) {
      burst(Math.random() * w, Math.random() * h * 0.6);
    }
    particles = particles.filter((p) => p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.vx *= 0.99;
      p.life -= p.decay;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.4 * dpr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (now - start < duration || particles.length > 0) {
      raf = requestAnimationFrame(frame);
    } else {
      canvas.remove();
    }
  }

  if (prefersReducedMotion()) {
    canvas.remove();
    return;
  }
  raf = requestAnimationFrame(frame);

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth * dpr;
    h = canvas.height = window.innerHeight * dpr;
  }, { once: true });
}
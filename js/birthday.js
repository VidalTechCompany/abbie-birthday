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
   BIRTHDAY CAKE — Realistic microphone-based candle blowing.
   Click/tap candles to light them, then BLOW into microphone
   to extinguish them. Includes visual wind/flame physics.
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
  let audioContext = null;
  let analyser = null;
  let microphone = null;
  let isListening = false;
  let animationFrame = null;
  let blowThreshold = 0.15;
  let candlesLit = 0;
  let candlesBlown = 0;

  // Create candle elements with enhanced physics
  for (let i = 0; i < candleCount; i++) {
    const candle = document.createElement("div");
    candle.className = "candle";
    candle.setAttribute("role", "button");
    candle.setAttribute("tabindex", "0");
    candle.setAttribute("aria-label", "Light candle " + (i + 1));
    candle.dataset.index = i;
    candle.innerHTML =
      '<span class="candle__wick"></span>' +
      '<span class="candle__flame"></span>' +
      '<span class="candle__smoke"></span>';

    const flame = candle.querySelector(".candle__flame");
    const smoke = candle.querySelector(".candle__smoke");

    // Flame physics properties
    candle.flamePhysics = {
      tilt: 0,
      targetTilt: 0,
      scale: 1,
      targetScale: 1,
      flickerPhase: Math.random() * Math.PI * 2,
      flickerSpeed: 0.08 + Math.random() * 0.04,
    };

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
    candlesLit = candles.filter((c) => c.classList.contains("is-lit")).length;
    blowBtn.disabled = candlesLit === 0;
    if (candlesLit === candleCount) {
      hintEl.textContent = "All lit! Click \"Blow\" then blow into your microphone 🎤";
      blowBtn.textContent = "🎤 Start Blowing";
    } else if (candlesLit > 0) {
      hintEl.textContent = candlesLit + " of " + candleCount + " lit. Light the rest, then blow!";
      blowBtn.textContent = button;
    } else {
      hintEl.textContent = hint;
      blowBtn.textContent = button;
    }
  }

  // Initialize microphone
  async function initMicrophone() {
    if (isListening) return true;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });

      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.3;
      microphone = audioContext.createMediaStreamSource(stream);
      microphone.connect(analyser);

      isListening = true;
      return true;
    } catch (err) {
      console.warn("Microphone access denied:", err);
      hintEl.textContent = "Microphone blocked. Click candles to blow them out manually.";
      return false;
    }
  }

  // Stop microphone
  function stopMicrophone() {
    if (microphone) {
      microphone.disconnect();
      microphone = null;
    }
    if (audioContext) {
      audioContext.close();
      audioContext = null;
    }
    analyser = null;
    isListening = false;
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
  }

  // Detect blow intensity from microphone
  function getBlowIntensity() {
    if (!analyser) return 0;
    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);

    // Focus on low-mid frequencies where breath noise lives (100-1000Hz)
    let sum = 0;
    const start = Math.floor(100 * analyser.fftSize / audioContext.sampleRate);
    const end = Math.floor(1000 * analyser.fftSize / audioContext.sampleRate);
    for (let i = start; i < end && i < data.length; i++) {
      sum += data[i];
    }
    const avg = sum / (end - start);
    return Math.min(1, avg / 128); // Normalize to 0-1
  }

  // Physics-based flame animation loop
  function animateFlames(blowIntensity) {
    const windForce = blowIntensity * 2.5; // Scale blow to wind force

    candles.forEach((candle, i) => {
      if (candle.classList.contains("is-out")) return;

      const physics = candle.flamePhysics;
      const flame = candle.querySelector(".candle__flame");
      const smoke = candle.querySelector(".candle__smoke");

      // Natural flicker
      physics.flickerPhase += physics.flickerSpeed;
      const naturalFlicker = Math.sin(physics.flickerPhase) * 0.15;

      // Wind effect - candles respond to blow with slight delay based on position
      const positionFactor = (i - candleCount / 2) * 0.1;
      const delayedWind = windForce * Math.max(0, 1 - Math.abs(positionFactor));
      physics.targetTilt = delayedWind * 0.8 + naturalFlicker;
      physics.targetScale = 1 - delayedWind * 0.3 + Math.abs(naturalFlicker) * 0.2;

      // Smooth interpolation
      physics.tilt += (physics.targetTilt - physics.tilt) * 0.15;
      physics.scale += (physics.targetScale - physics.scale) * 0.15;

      // Apply transform
      const rotate = physics.tilt * 30; // degrees
      const scale = Math.max(0.3, physics.scale);
      flame.style.transform = `translateX(-50%) rotate(${rotate}deg) scale(${scale})`;

      // Blow out detection - if wind is strong and sustained
      if (windForce > 1.2 && physics.scale < 0.5 && !candle.classList.contains("is-blowing-out")) {
        blowOutCandle(candle, i);
      }

      // Smoke follows wind
      if (windForce > 0.5) {
        smoke.style.transform = `translateX(-50%) translateX(${rotate * 1.5}px)`;
        smoke.style.opacity = Math.min(1, windForce * 0.8);
      } else {
        smoke.style.opacity = 0;
      }
    });

    animationFrame = requestAnimationFrame(() => animateFlames(getBlowIntensity()));
  }

  // Blow out a single candle with animation
  function blowOutCandle(candle, index) {
    if (candle.classList.contains("is-out") || candle.classList.contains("is-blowing-out")) return;

    candle.classList.add("is-blowing-out");
    candlesBlown++;

    const flame = candle.querySelector(".candle__flame");
    const smoke = candle.querySelector(".candle__smoke");

    // Dramatic final flicker then extinguish
    let flickerCount = 0;
    const finalFlicker = setInterval(() => {
      flickerCount++;
      const intensity = 1 - flickerCount / 8;
      flame.style.opacity = intensity;
      flame.style.transform = `translateX(-50%) rotate(${Math.random() * 40 - 20}deg) scale(${intensity})`;
      smoke.style.opacity = 1 - intensity;
      if (flickerCount >= 8) {
        clearInterval(finalFlicker);
        candle.classList.add("is-out");
        candle.classList.remove("is-lit", "is-blowing-out");
        flame.style.opacity = 0;
        flame.style.transform = "translateX(-50%) scale(0)";
        smoke.style.opacity = 1;
        checkAllBlown();
      }
    }, 60);
  }

  function checkAllBlown() {
    if (candlesBlown >= candlesLit) {
      stopMicrophone();
      blowBtn.disabled = true;
      blowBtn.textContent = "✨ Wish Made!";
      hintEl.textContent = "Your wish is on its way to the stars...";

      setTimeout(() => {
        launchConfetti();
        launchFireworks();
        msgEl.textContent = message;
        msgEl.classList.add("is-visible");
      }, prefersReducedMotion() ? 100 : 700);
    }
  }

  // Blow button - starts/stops microphone listening
  blowBtn.addEventListener("click", async () => {
    if (candlesLit === 0) return;

    if (!isListening) {
      const success = await initMicrophone();
      if (success) {
        blowBtn.textContent = "🛑 Stop Blowing";
        blowBtn.classList.add("blowing");
        hintEl.textContent = "🌬️ Blow into your microphone... candles will react to your breath!";
        animateFlames(getBlowIntensity());
      }
    } else {
      stopMicrophone();
      blowBtn.textContent = "🎤 Resume Blowing";
      blowBtn.classList.remove("blowing");
      hintEl.textContent = "Blowing paused. Click to resume.";
      // Reset flame physics
      candles.forEach((c) => {
        if (!c.classList.contains("is-out")) {
          c.flamePhysics.tilt = 0;
          c.flamePhysics.targetTilt = 0;
          c.flamePhysics.scale = 1;
          c.flamePhysics.targetScale = 1;
          const flame = c.querySelector(".candle__flame");
          flame.style.transform = "translateX(-50%) rotate(0deg) scale(1)";
          c.querySelector(".candle__smoke").style.opacity = 0;
        }
      });
    }
  });

  // Fallback: click individual candles to blow them out manually
  candles.forEach((candle) => {
    candle.addEventListener("dblclick", () => {
      if (candle.classList.contains("is-lit") && !candle.classList.contains("is-out")) {
        blowOutCandle(candle, parseInt(candle.dataset.index, 10));
      }
    });
  });

  // Cleanup on page unload
  window.addEventListener("beforeunload", stopMicrophone);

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
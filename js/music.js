/* ============================================================
   music.js — Floating music player.
   Audio only starts after an explicit user interaction.
   Fails gracefully (and stays retryable) if the file is missing
   or the browser blocks playback.
   ============================================================ */

export function initMusic(config, { onFirstPlay } = {}) {
  const player = document.getElementById("music-player");
  const toggle = document.getElementById("music-toggle");
  const muteBtn = document.getElementById("music-mute");
  const titleEl = document.getElementById("music-title");
  const artistEl = document.getElementById("music-artist");

  titleEl.textContent = config.title;
  artistEl.textContent = config.artist;

  const audio = new Audio();
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.55;
  audio.setAttribute("playsinline", "");
  // Keep it in the DOM (Safari needs this) but invisible.
  audio.style.cssText =
    "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;";
  document.body.appendChild(audio);
  audio.src = config.src;

  let playing = false;
  let starting = false;
  let retried = false;

  audio.addEventListener("error", () => {
    const code = audio.error && audio.error.code;
    console.warn("[music] Load error, code =", code, "url =", audio.src);
    setPlaying(false);
    player.classList.add("is-unavailable");
  });

  audio.addEventListener("canplay", () => {
    player.classList.remove("is-unavailable");
  });

  function setPlaying(state) {
    playing = state;
    player.classList.toggle("is-playing", state);
    toggle.setAttribute("aria-label", state ? "Pause music" : "Play music");
  }

  function play() {
    if (playing || starting) return;

    // If the first load failed (e.g. a cached 404), retry once with a fresh URL.
    if (audio.error && !retried) {
      retried = true;
      audio.src = config.src + "?retry=" + Date.now();
      audio.load();
    }

    starting = true;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        starting = false;
        player.classList.remove("is-unavailable");
        setPlaying(true);
        if (typeof onFirstPlay === "function") onFirstPlay();
      }).catch((err) => {
        starting = false;
        // NotAllowedError (autoplay blocked) or AbortError — stay ready to retry.
        setPlaying(false);
        console.warn("[music] Playback blocked:", err && err.name);
      });
    } else {
      starting = false;
      setPlaying(true);
    }
  }

  function pause() {
    audio.pause();
    setPlaying(false);
  }

  function togglePlay() {
    if (playing) pause();
    else play();
  }

  toggle.addEventListener("click", togglePlay);

  muteBtn.addEventListener("click", () => {
    const muted = !audio.muted;
    audio.muted = muted;
    muteBtn.textContent = muted ? "🔇" : "🔊";
    muteBtn.setAttribute("aria-label", muted ? "Unmute music" : "Mute music");
  });

  // Reveal the player only once the experience begins.
  function show() {
    player.classList.add("is-visible");
  }

  return {
    play,
    pause,
    togglePlay,
    show,
    toggle,
    get playing() { return playing; },
  };
}
/* ============================================================
   interactions.js — Event delegation helpers shared across chapters.
   ------------------------------------------------------------ */

export function attachGlobalListeners() {
  // Envelope opens -> start music
  document.getElementById("envelope").addEventListener("click", () => {
    initMusic().play();
  });
  document.getElementById("envelope-open").addEventListener("click", () => {
    initMusic().play();
  });
  document.getElementById("wax-seal").addEventListener("click", () => {
    initMusic().play();
  });

  // Lightbox close
  document.getElementById("lightbox-close").addEventListener("click", () => {
    document.getElementById("lightbox").classList.add("hidden");
  });

  // Secret modal close
  document.getElementById("secret-close").addEventListener("click", () => {
    document.getElementById("secret-modal").classList.add("hidden");
  });

  // Canvas visibility change -> pause particles
  window.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      initParticles(null);
    } else {
      initParticles(document.getElementById("particle-canvas"));
    }
  });
}

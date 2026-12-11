/* ============================================================
   main.js — Application entry point.
   Wires content, animations, music, gallery and birthday
   interactions together and boots the experience.
   ============================================================ */

import { CONTENT } from "./content.js";
import {
  initParticles,
  initPetals,
  setupReveal,
  setupParallax,
  openEnvelope,
  initFinaleSequence,
} from "./animations.js";
import { initMusic } from "./music.js";
import { initGallery } from "./gallery.js";
import { initCards } from "./cards.js";
import {
  initCountdown,
  initReasons,
  initCake,
} from "./birthday.js";

// ✅ FIX 1: Define $ as a shortcut for document.querySelector
const $ = (selector) => document.querySelector(selector);

/* ---------- Populate editable text from CONTENT ---------- */
function applyContent() {
  // Envelope
  $(".envelope-whisper").textContent = CONTENT.envelope.whisper;
  $(".envelope__letter-script").textContent = CONTENT.envelope.cardTitle;
  $(".envelope__letter-sub").textContent = CONTENT.envelope.cardDate;
  $("#envelope-open").innerHTML =
    CONTENT.envelope.button + ' <span class="heart">❤️</span>';

  // Envelope Story
  $("#envelope-story").innerHTML = CONTENT.envelope.story
    .split("\n\n")
    .map(p => p.trim() ? `<p>${p.trim()}</p>` : '<hr class="story-break">')
    .join("");

  // Sharon's Toast Envelope
  $(".sharon-toast .envelope-whisper").textContent = CONTENT.sharonToast.envelope.whisper;
  $(".sharon-toast .envelope__letter-script").textContent = CONTENT.sharonToast.envelope.cardTitle;
  $(".sharon-toast .envelope__letter-sub").textContent = CONTENT.sharonToast.envelope.cardDate;
  $("#sharon-open").innerHTML =
    CONTENT.sharonToast.envelope.button + ' <span class="heart">🥂</span>';

  // Sharon's Toast Reveal
  $("#sharon-reveal-body").innerHTML = CONTENT.sharonToast.paragraphs.map(p => `<p>${p}</p>`).join("");
  $("#sharon-reveal-signature").textContent = CONTENT.sharonToast.signature;

  // Hero
  $(".hero__eyebrow").textContent = CONTENT.hero.eyebrow;
  $(".hero__title-line:nth-child(1) > span").textContent = CONTENT.hero.line1;
  $(".hero__title-line:nth-child(2) > span").textContent = CONTENT.hero.line2;
  $(".hero__title-name > span").textContent = CONTENT.hero.name;
  $(".hero__sub").textContent = CONTENT.hero.subtitle;
  $(".scroll-cue__text").textContent = CONTENT.hero.scrollText;

  // Letter signature
  $("#letter-signature").innerHTML =
    CONTENT.letter.signature + "<br /><span>" + CONTENT.letter.signatureName + "</span>";

  // Finale
  const finaleLines = document.querySelectorAll(".finale__line");
  if (finaleLines[0]) finaleLines[0].textContent = CONTENT.finale.line1;
  if (finaleLines[1]) finaleLines[1].textContent = CONTENT.finale.line2;
  $(".finale__title").innerHTML =
    CONTENT.finale.title + ' <span class="heart">❤️</span>';
  $(".finale__signature").innerHTML =
    CONTENT.finale.signature + "<br /><span>" + CONTENT.finale.signatureName + "</span>";
  $(".finale__secret-note").textContent = CONTENT.finale.secretHint;
  $("#secret-text").textContent = CONTENT.finale.secretMessage;

  // Footer
  $(".site-footer p").textContent = CONTENT.footer;

  document.title = "Happy Birthday, " + CONTENT.name + " ❤️";
}

/* ---------- Secret hidden message ---------- */
function initSecret() {
  const modal = $("#secret-modal");
  const openBtn = $("#secret-heart");
  const closeBtn = $("#secret-close");

  const open = () => {
    modal.hidden = false;
    document.body.classList.add("is-locked");
    closeBtn.focus();
  };
  const close = () => {
    modal.hidden = true;
    document.body.classList.remove("is-locked");
  };

  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) close();
  });
}

/* ---------- Boot ---------- */
function boot() {
  applyContent();

  // Mark reason cards as data-card so they are recognized by cards.js
  // ✅ FIX 2: Changed .addAttribute() to .setAttribute()
  document.getElementById("reasons-grid").setAttribute('data-card', 'true');
  document.querySelectorAll('#reasons-grid button').forEach((btn) => btn.setAttribute('data-card', 'true'));

  // Lock scrolling behind the envelope until it is opened.
  document.body.classList.add("is-locked");

  // Ambient visuals
  initParticles($("#particle-canvas"));
  initPetals($("#petal-layer"), 16);
  setupReveal();
  setupParallax();
  initFinaleSequence($("#finale"));

  // Chapters
  initGallery(CONTENT.memories, $("#gallery"));
  initReasons(CONTENT.reasons, $("#reasons-grid"));
  initCountdown(CONTENT.birthdayISO);
  initCake({
    candleCount: CONTENT.wish.candles,
    hint: CONTENT.wish.hint,
    button: CONTENT.wish.button,
    message: CONTENT.wish.message,
  });
  initSecret();

  // Reusable card entrance + expand animations (no-op until [data-card] exists)
  initCards(document.getElementById("reasons-grid"), { accordion: false });

  // Music (starts only after explicit interaction with the envelope)
  const music = initMusic(CONTENT.music);
  const startMusic = () => music.play();
  $("#envelope-open").addEventListener("click", startMusic);
  $("#wax-seal").addEventListener("click", startMusic);

  // Envelope opening sequence
  openEnvelope({
    envelope: $("#envelope"),
    seal: $("#wax-seal"),
    button: $("#envelope-open"),
    screen: $("#envelope-screen"),
    onReveal: () => {
      music.show();
      // Re-trigger hero entrance animations now that it is visible.
      const hero = $("#hero");
      hero.querySelectorAll(".hero__title-line > span, .hero__title-name > span")
        .forEach((s) => { s.style.animation = "none"; void s.offsetWidth; s.style.animation = ""; });
      
      // Enable Sharon's toast button after main envelope opens
      setTimeout(() => {
        const sharonBtn = $("#sharon-open");
        if (sharonBtn) sharonBtn.disabled = false;
      }, 800);
    },
  });

  // Sharon's Toast Envelope
  openEnvelope({
    envelope: $("#sharon-envelope"),
    seal: $("#sharon-wax-seal"),
    button: $("#sharon-open"),
    screen: null, // No full-screen overlay, just the envelope itself
    onReveal: () => {
      // Show Sharon's reveal section
      const reveal = $("#sharon-reveal");
      if (reveal) {
        reveal.hidden = false;
        // Initialize Sharon's gallery
        initGallery(CONTENT.sharonToast.memories, $("#sharon-gallery"));
        // Trigger reveal animations
        reveal.querySelectorAll(".reveal").forEach((el) => {
          el.style.animation = "none";
          void el.offsetWidth;
          el.style.animation = "";
        });
      }
    },
  });
}

document.addEventListener("DOMContentLoaded", function () {
  boot();
});
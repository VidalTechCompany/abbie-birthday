/* ============================================================
   cards.js — Entrance (fade/slide-up on scroll) + accessible
   expand/collapse for [data-card] elements.
   No dependencies. Uses IntersectionObserver + event delegation.
   ============================================================ */

const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * @param {HTMLElement} root  Container holding the cards.
 * @param {object} [options]
 * @param {boolean} [options.accordion=false]  Only one card open at a time.
 */
export function initCards(root, { accordion = false } = {}) {
  if (!root) return;

  const cards = Array.from(root.querySelectorAll("[data-card]"));
  if (!cards.length) return;

  /* ---------- Entrance: staggered reveal on first view ---------- */
  if ("IntersectionObserver" in window && !reduceMotion()) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    cards.forEach((card, i) => {
      card.style.setProperty("--i", String(i % 8)); // stagger in groups of 8
      io.observe(card);
    });
  } else {
    cards.forEach((card) => card.classList.add("is-visible"));
  }

  /* ---------- Expand / collapse (event delegation) ---------- */
  root.addEventListener("click", (event) => {
    const toggle = event.target.closest(".info-card__toggle");
    if (!toggle) return;

    const card = toggle.closest("[data-card]");
    if (!card) return;

    const isOpen = card.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));

    if (accordion && isOpen) {
      cards.forEach((other) => {
        if (other === card) return;
        other.classList.remove("is-open");
        const t = other.querySelector(".info-card__toggle");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    }
  });
}
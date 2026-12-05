/* ============================================================
   gallery.js — Polaroid memory gallery + cinematic lightbox.
   Falls back to elegant romantic placeholders when no photos
   have been supplied.
   ============================================================ */

export function initGallery(memories, container) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");

  const tilts = [-3, 2.4, -1.8, 3.2, -2.6, 1.6];

  function buildCard(item, index) {
    const card = document.createElement("figure");
    card.className = "polaroid";
    card.style.setProperty("--tilt", tilts[index % tilts.length] + "deg");
    card.tabIndex = 0;

    const frame = document.createElement("div");
    frame.className = "polaroid__frame";

    if (item && item.src) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption || "A cherished memory";
      img.loading = "lazy";
      img.decoding = "async";
      frame.appendChild(img);

      const open = () => openLightbox(item.src, item.caption || "");
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    } else {
      const ph = document.createElement("div");
      ph.className = "polaroid__placeholder";
      ph.innerHTML = `<span>❦</span>A memory<br />to be added`;
      frame.appendChild(ph);
    }

    const caption = document.createElement("figcaption");
    caption.className = "polaroid__caption";
    caption.textContent = (item && item.caption) || "Our story";

    card.appendChild(frame);
    card.appendChild(caption);
    return card;
  }

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Memory";
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.classList.add("is-locked");
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.classList.remove("is-locked");
  }

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // Render: real memories if present, otherwise 4 graceful placeholders.
  container.innerHTML = "";
  const frag = document.createDocumentFragment();
  if (Array.isArray(memories) && memories.length > 0) {
    memories.forEach((m, i) => frag.appendChild(buildCard(m, i)));
  } else {
    for (let i = 0; i < 4; i++) frag.appendChild(buildCard(null, i));
  }
  container.appendChild(frag);
}
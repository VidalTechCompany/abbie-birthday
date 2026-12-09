# Abbie's Birthday Experience — 2026 ❤️

A cinematic, romantic, single-page birthday experience for **Abbie** — 13 December 2026.
Built with **HTML5 + CSS3 + Vanilla JavaScript (ES6+)** only. No frameworks, no build step, no backend.

---

## ✨ What's inside (7 chapters)

1. **The Secret Envelope** — a wax-sealed 3D envelope that opens on click.
2. **The Hero Celebration** — animated typography, petals, golden particles, scroll cue.
3. **A Letter From The Heart** — ivory stationery with a typewriter reveal.
4. **Our Beautiful Memories** — polaroid gallery + cinematic lightbox (graceful placeholders if no photos).
5. **13 Reasons To Celebrate Abbie** — 13 flip cards (for 13 December).
6. **Make A Wish** — interactive cake, light the candles, blow them out → confetti + Canvas fireworks.
7. **The Final Surprise** — cinematic ending, editable signature, and a hidden message behind a little heart.

Plus: floating music player, live countdown to 14 Dec 2026 00:00 (UTC+3), floating rose petals, golden particle field, scroll reveals, parallax, and full `prefers-reduced-motion` support.

---

## 📁 Project structure

```
ABBIE-BIRTHDAY/
├── index.html
├── css/
│   ├── style.css        # design system, layout, components
│   ├── animations.css   # keyframes, petals, reduced-motion
│   └── responsive.css   # breakpoints & touch tuning
├── js/
│   ├── main.js          # entry point — wires everything together
│   ├── content.js       # ★ ALL EDITABLE PERSONAL CONTENT
│   ├── animations.js    # particles, petals, reveals, typewriter, envelope
│   ├── music.js         # floating music player
│   ├── gallery.js       # polaroid gallery + lightbox
│   └── birthday.js      # countdown, reasons, cake, confetti, fireworks
├── assets/
│   ├── images/          # ← put your photos here
│   ├── audio/           # ← put birthday-song.mp3 here
│   ├── fonts/           # optional local fonts
│   └── icons/           # optional icons
└── README.md
```

---

## 🎨 Make it yours (the 3 things that matter most)

### 1. Add your photographs
Put image files into `assets/images/`, then list them in `js/content.js` under `memories`:

```js
memories: [
  { src: "assets/images/us-1.jpg", caption: "That golden afternoon" },
  { src: "assets/images/us-2.jpg", caption: "You, laughing" },
],
```

Leave `memories: []` and the gallery shows elegant romantic placeholders instead — no broken images, ever.

### 2. Choose the song
Drop your audio file at `assets/audio/birthday-song.mp3` (or change `music.src` in `js/content.js`).
> Use audio you have the right to use. The site never downloads or bundles copyrighted music for you, and it works perfectly even if the file is missing.

### 3. Personalise the letter & messages
Edit `js/content.js` — the letter paragraphs, the 14 reasons, the finale, and the signature (`Vidal`) all live there.
**No personal memories are invented** — the placeholders are prompts for you to replace with your own words.

---

## ▶️ Run it locally

Because the project uses native **ES modules**, browsers block them on `file://`.
Serve the folder over HTTP (any one of these):

- **VS Code:** install the *Live Server* extension → right-click `index.html` → *Open with Live Server*.
- **Python:** `python -m http.server 8000` → open `http://localhost:8000`.
- **Node (optional):** `npx serve .`

Then open the page, click the wax seal / **OPEN YOUR SURPRISE**, and enjoy.

---

## 🚀 Deploy for free (public HTTPS link for WhatsApp)

### Option A — GitHub Pages
1. Create a GitHub repository and push this folder's contents.
2. Repo **Settings → Pages → Source: Deploy from a branch → `main` / `root`**.
3. Your link: `https://<username>.github.io/<repo>/`.

### Option B — Netlify
1. Go to [netlify.com](https://netlify.com) → *Add new site → Deploy manually*.
2. Drag & drop the project folder.
3. You get an HTTPS link instantly (custom domain optional).

> No build command, no environment variables — it's a static site.

---

## ♿ Accessibility & performance
- Respects `prefers-reduced-motion` (petals & heavy motion disabled).
- Pauses Canvas animation when the tab is hidden.
- Semantic HTML, keyboard-operable cards/buttons, descriptive `alt` text.
- Lazy-loaded gallery images, capped device-pixel-ratio, `requestAnimationFrame` loops.
- Mobile-first, no horizontal overflow, touch-friendly targets.

---

## 🗓️ Countdown target
`13 December 2026, 00:00 East Africa Time (UTC+3)` — set in `content.js` → `birthdayISO`.
Before the day it shows a live countdown; on/after the day it switches to celebration mode automatically (never a negative timer).

---

Made with love, just for Abbie. ❤️
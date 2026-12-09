/* ============================================================
   content.js — THE SINGLE SOURCE OF TRUTH FOR PERSONAL CONTENT
   ------------------------------------------------------------
   Edit ONLY this file to personalise the whole experience.
   No personal memories or facts are invented here — replace the
   placeholders with your own words, names and photographs.
   ============================================================ */

export const CONTENT = {
  /* ---------- Names & key dates ---------- */
  name: "Abbie",
  sender: "Vidal",
  birthdayISO: "2026-12-14T00:00:00+03:00", // 14 Dec 2026, 00:00 East Africa Time (UTC+3)

  /* ---------- Chapter 1 — Envelope ---------- */
  envelope: {
    whisper: "A little something special has been made for you...",
    cardTitle: "For Abbie",
    cardDate: "14 · 12 · 2026",
    button: "OPEN YOUR SURPRISE",
  },

  /* ---------- Chapter 2 — Hero ---------- */
  hero: {
    eyebrow: "14 December 2026",
    line1: "Happy",
    line2: "Birthday,",
    name: "Abbie",
    subtitle: "Today is all about celebrating someone truly special.",
    scrollText: "Scroll to discover",
  },

  /* ---------- Chapter 3 — Letter ----------
     Write your own heartfelt message. Each array item is a paragraph.
     Keep it sincere and personal. Do NOT invent shared memories. */
  letter: {
    paragraphs: [
      "Dear Abbie,",
      "Some people make ordinary moments feel a little more beautiful simply by being themselves. Today, I want to take a moment to celebrate you — not for anything you do, but for simply being you.",
      "I hope this year brings you the kind of happiness that stays: quiet mornings, loud laughter, and the steady feeling of being exactly where you are meant to be.",
      "You deserve every beautiful thing this world has to offer, and so much more than a single day can hold. So today, this little corner of the internet is yours.",
      "Happy birthday, Abbie. Keep being wonderfully, unmistakably you.",
    ],
    signature: "With love,",
    signatureName: "Vidal",
  },

  /* ---------- Chapter 4 — Memories ----------
     Add your own photographs to assets/images/ and list them here.
     Example entry: { src: "assets/images/our-photo.jpg", caption: "That day" }
     Leave the array empty to show elegant romantic placeholders. */
memories: [
      { src: "assets/images/us-1.jpeg", caption: "That golden afternoon" },
      { src: "assets/images/us-2.jpg", caption: "You, laughing" },
      { src: "assets/images/us-3.jpeg", caption: "Sunset smile" },
      { src: "assets/images/us-4.jpeg", caption: "Joyful hug" },
      { src: "assets/images/us-5.jpeg", caption: "Peaceful moment" },
      { src: "assets/images/us-6.jpeg", caption: "Another memory" },
      { src: "assets/images/us-7.jpeg", caption: "More moments" },
    ],

  /* ---------- Chapter 5 — 14 Reasons ----------
     Each item: { label: short front text, message: revealed appreciation }.
     Edit freely — these are prompts, not facts about her. */
  reasons: [
    { label: "Your smile",        message: "Your smile has a way of making everything feel lighter." },
    { label: "Your heart",        message: "You care so deeply, and it shows in everything you do." },
    { label: "Your laughter",     message: "The world is better with the sound of your laughter in it." },
    { label: "Your kindness",     message: "Your kindness is quiet but it never goes unnoticed." },
    { label: "Your spirit",       message: "There is a light in you that is impossible to dim." },
    { label: "Your warmth",       message: "Being near you feels like coming home." },
    { label: "Your strength",     message: "You carry so much with so much grace." },
    { label: "Your humour",       message: "You find the funny in the ordinary, and that is a gift." },
    { label: "Your eyes",         message: "There is a whole universe behind your eyes." },
    { label: "Your courage",      message: "You keep going, even on the hard days. That is everything." },
    { label: "Your presence",     message: "A room is simply better when you are in it." },
    { label: "Your dreams",       message: "Your dreams are worth chasing, and I hope you never stop." },
    { label: "Your uniqueness",   message: "There has never been, and will never be, another you." },
    { label: "Simply you",        message: "The best reason of all: you are you, and that is more than enough." },
  ],

  /* ---------- Chapter 6 — Wish ---------- */
  wish: {
    hint: "Light the candles, close your eyes, and make a wish.",
    button: "Make A Wish & Blow Out The Candles",
    message:
      "May this new chapter bring you beautiful opportunities, unforgettable memories, happiness and everything your heart wishes for.",
    candles: 5,
  },

  /* ---------- Chapter 7 — Finale ---------- */
  finale: {
    line1: "Abbie, the world is a little more beautiful because you're in it.",
    line2: "May your birthday be as beautiful and special as you are.",
    title: "Happy Birthday, Abbie",
    signature: "With love,",
    signatureName: "Vidal",
    secretHint: "Psst... tap the little heart.",
    secretMessage:
      "You are so deeply loved, Abbie. More than these pages could ever say. Happy birthday, my dear. ❤",
  },

  /* ---------- Music ---------- */
  music: {
    // A valid placeholder track is included so the player works immediately.
    // Replace with your own song: set src to "assets/audio/birthday-song.mp3"
    // (or any filename) and update title/artist below.
    src: "assets/audio/birthday-song.mp3",
    title: "Until I Found You",
    artist: "Stephen Sanchez",
  },

  /* ---------- Footer ---------- */
  footer: "Made with love, just for Abbie · 2026",
};
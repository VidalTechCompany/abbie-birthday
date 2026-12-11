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
  birthdayISO: "2026-12-13T00:00:00+03:00", // 13 Dec 2026, 00:00 East Africa Time (UTC+3)

  /* ---------- Chapter 1 — Envelope ---------- */
  envelope: {
    whisper: "A little something special has been made for you...",
    cardTitle: "For Abbie",
    cardDate: "13 · 12 · 2026",
    button: "OPEN YOUR SURPRISE",
    story: `The candle remembered every hand that had lit it.

Not the match. Not the lighter. The *hand* — the tremor in the fingers, the held breath before the strike, the way a wrist turns inward when someone is trying not to be seen making a wish.

This one had been burning for forty-seven minutes.

Its wax had pooled into a shallow crater, golden and glowing, mapping the geometry of the room in flickering light: the spine of a paperback left face-down on the nightstand, the dent in the pillow where a head had been, the single earring caught in the sheets like a dropped secret.

The flame did not know it was the last one.

It only knew the rhythm of the air — the slow inhale, the longer exhale, the pause where a name almost formed on lips that had forgotten how to pray.

Then the window exhaled.

A gust, uninvited, slipping through the cracked sash. The flame did not sputter. It *leaned* — a dancer bowing to an unseen partner — and in that bow, the wax caught the draft just so, and the wick curled into itself, and the light did not go out so much as *fold inward*, collapsing into a thread of smoke that climbed the dark like a question no one had thought to ask.

In the sudden dark, the room kept its secrets.

But the smoke remembered.

It rose, deliberate as a signature, curling around the bedpost, threading through the slats of the headboard, settling into the collar of a shirt draped over the chair — a shirt that still held the shape of shoulders, the ghost of cologne, the faintest trace of salt where a thumb had pressed too hard against fabric the night before.

The shirt had been worn once since the funeral.

The smoke knew this.

The smoke knew everything.

It had been there when the match struck. It had been there when the wish was made — *not for return, not for reversal, but for the courage to stay in the room long enough to let the dark have its say.*

And now, as the first pale finger of dawn touched the windowsill, the smoke did something smoke is not supposed to do.

It wrote.

Not words. Not letters. A single line, drawn in grey ash on the sleeve of the shirt: a curve, ascending.

A heartbeat line.

Still beating.

*Still.*

---

The shirt's owner would wake in forty-three minutes. She would find the line. She would press her thumb to it — the same thumb, the same pressure — and for the first time in three hundred and twelve days, she would not cry.

She would strike a match.

And the candle, waiting in the drawer, would remember her hand.`,
  },

  /* ---------- Chapter 2 — Hero ---------- */
  hero: {
    eyebrow: "13 December 2026",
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

  /* ---------- Chapter 3.5 — Sharon's Toast ---------- */
  sharonToast: {
    envelope: {
      whisper: "One more letter made its way here...",
      cardTitle: "For Abbie",
      cardDate: "From your person",
      button: "READ SHARON'S TOAST",
    },
    paragraphs: [
      "Hey birthday girl,",
      "Vidal asked me to add something. Said the site needed more 'chaos energy.' He's not wrong.",
      "We've been through a lot — the good, the messy, the 3am conversations, the silent drives, the inside jokes that make zero sense to anyone else. You're my witness. My constant. The person who knows my order before I say it.",
      "So here's my toast: May this year bring you adventures that scare you a little, love that feels like home, and at least one night where we laugh until we can't breathe.",
      "Happy birthday, sister. You're stuck with me. — Sharon",
    ],
    signature: "— Sharon",
    // Sharon's photos - add your high-quality images here
    memories: [
      { src: "assets/images/468A1606.jpg.jpeg", caption: "The laugh that starts it all" },
      { src: "assets/images/468A1607.jpg.jpeg", caption: "Caught in the act" },
      { src: "assets/images/468A1611.jpg.jpeg", caption: "Partner in crime" },
      { src: "assets/images/468A1613.jpg.jpeg", caption: "The look only we understand" },
      { src: "assets/images/468A1618.jpg.jpeg", caption: "Us. Always." },
      { src: "assets/images/468A1620.jpg.jpeg", caption: "Forever your person" },
    ],
  },

  /* ---------- Chapter 4 — Memories ----------
     Add your own photographs to assets/images/ and list them here.
     Example entry: { src: "assets/images/our-photo.jpg", caption: "That day" }
     Leave the array empty to show elegant romantic placeholders. */
  memories: [
      { src: "assets/images/468A1606.jpg.jpeg", caption: "That golden afternoon" },
      { src: "assets/images/468A1607.jpg.jpeg", caption: "You, laughing" },
      { src: "assets/images/468A1611.jpg.jpeg", caption: "Sunset smile" },
      { src: "assets/images/468A1613.jpg.jpeg", caption: "Joyful hug" },
      { src: "assets/images/468A1618.jpg.jpeg", caption: "Peaceful moment" },
      { src: "assets/images/468A1620.jpg.jpeg", caption: "Another beautiful memory" },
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
    { label: "Your Sharon",       message: "The friend who's seen every version of you and stayed. The laughter that needs no translation. The proof that you're loved in stereo." },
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
    src: "assets/audio/birthday-song.wav",
    title: "Birthday Song",
    artist: "Custom",
  },

  /* ---------- Footer ---------- */
  footer: "Made with love, just for Abbie · 2026",
};
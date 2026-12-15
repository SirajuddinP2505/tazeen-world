/* ==========================================================================
   TAZEEN MOMIN — A WORLD OF HER OWN
   Created by Sirajuddin
   ==========================================================================
   HOW TO EDIT CONTENT:
   Everything you may want to customize (photos, captions, messages, letter,
   surprises, and closing words) lives inside SITE_CONFIG right below.
   ========================================================================== */

const SITE_CONFIG = {
  /* ------------------------------------------------------------------------
     1. OPENING & SECTION TITLES
  ------------------------------------------------------------------------ */
  opening: {
    prelude: "Some people are simply impossible to put into ordinary words.",
    name: "TAZEEN MOMIN",
    subtitle: "A little world. A lot of thoughts. And quite a few things left unsaid.",
    enterLabel: "Step Inside"
  },

  sectionTitles: {
    gallery: "Her Little World",
    anthology: "Little Things About You",
    generator: "A Thought, On Demand",
    letter: "A Letter For You",
    surprises: "A Few Things Kept Up My Sleeve"
  },

  /* ------------------------------------------------------------------------
     2. PHOTOGRAPHS & CAPTIONS (15 REPLACEABLE SLOTS)
     Add photo-01.jpg through photo-15.jpg inside the /images/ folder.
     If a file isn't added yet, an elegant placeholder appears automatically.
  ------------------------------------------------------------------------ */
  photos: [
    {
      id: 1,
      src: "./images/1.jpg",
      mood: "Lead Frame",
      caption: "Some entrances do not ask for attention. They simply own the room."
    },
    {
      id: 2,
      src: "./images/16.jpg",
      mood: "Admiring",
      caption: "Effortless grace, zero rehearsal required."
    },
    {
      id: 3,
      src: "./images/4.jpg",
      mood: "Teasing",
      caption: "If looking this good was unintentional, I refuse to believe you."
    },
    {
      id: 4,
      src: "./images/2.jpg",
      mood: "Romantic",
      caption: "The kind of warmth that makes every ordinary hour feel slower."
    },
    {
      id: 5,
      src: "./images/12.jpg",
      mood: "Witty",
      caption: "A reminder that calm confidence is still the loudest thing in any room."
    },
    {
      id: 6,
      src: "./images/21.jpg",
      mood: "Heartfelt",
      caption: "Every detail here feels quietly, unmistakably you."
    },
    {
      id: 7,
      src: "./images/18.jpg",
      mood: "Cute",
      caption: "Officially my favorite distraction."
    },
    {
      id: 8,
      src: "./images/6.jpg",
      mood: "Playful",
      caption: "At least warn people before smiling like that."
    },
    {
      id: 9,
      src: "./images/17.jpg",
      mood: "Thoughtful",
      caption: "There is a rare softness in the way you carry your strength."
    },
    {
      id: 10,
      src: "./images/20.jpg",
      mood: "Teasing",
      caption: "Fairly sure cameras secretly cooperate more when it is you."
    },
    {
      id: 11,
      src: "./images/15.jpg",
      mood: "Admiring",
      caption: "Poise that needs no explanation and certainly no filter."
    },
    {
      id: 12,
      src: "./images/10.jpg",
      mood: "Romantic",
      caption: "Proof that beauty is as much about energy as it is about expression."
    },
    {
      id: 13,
      src: "./images/19.jpg",
      mood: "Witty",
      caption: "I tried finding a flaw for balance. Investigation still ongoing."
    },
    {
      id: 14,
      src: "./images/8.jpg",
      mood: "Heartfelt",
      caption: "Simply being yourself has always been more than enough."
    },
    {
      id: 15,
      src: "./images/17.jpg",
      mood: "The Final Frame",
      caption: "One last frame, because a world built for you deserved a proper ending."
    }
  ],

  /* ------------------------------------------------------------------------
     3. LITTLE THINGS ABOUT YOU & SPECIAL MESSAGE GENERATOR
     14 Categories · 113 Original Messages
  ------------------------------------------------------------------------ */
  categories: [
    {
      name: "The Cute Side",
      messages: [
        "You have a way of making even the smallest moment feel worth remembering.",
        "I am convinced your smile has its own unfair gravitational pull.",
        "Even when you are just being yourself without trying, it is quietly adorable.",
        "If charm had an effortless mode, you somehow found the shortcut.",
        "There is something ridiculously endearing about the way you light up a mood.",
        "You do not even have to say much to make someone's entire day noticeably better.",
        "Somehow, you make ordinary days look suspiciously good.",
        "I hope you know how easy it is to smile just thinking of you."
      ]
    },
    {
      name: "A Little Romance",
      messages: [
        "Some people feel like noise; you feel like the quiet peace people look for all their lives.",
        "If I had to explain what warmth looks like without using the sun, I would probably start with you.",
        "You are the kind of thought that arrives gently and refuses to leave in a hurry.",
        "Being around your energy feels like exhaling after a very long week.",
        "Every time I think I have already noticed how special you are, you prove there is more.",
        "There is a rare kind of beauty in the way your presence softens everything around it.",
        "You do not just catch attention — you keep respect and affection right beside it.",
        "Out of all the places a mind could wander, mine seems remarkably loyal to yours."
      ]
    },
    {
      name: "Unnecessary Teasing",
      messages: [
        "You are making it unnecessarily difficult to act normal.",
        "I had a perfectly productive thought until you crossed my mind.",
        "Do you practice being this distracting, or is it purely natural talent?",
        "I would make a clever observation about you, but honestly, where would I even begin?",
        "At this point, I am blaming you for at least half of my lost focus.",
        "You are far too composed for someone causing this much quiet chaos.",
        "If rolling your eyes at me burned calories, I would happily volunteer more material.",
        "I was going to keep this website subtle, and then I remembered who it is for."
      ]
    },
    {
      name: "Flirting Without Warning",
      messages: [
        "Your smile is becoming a serious threat to my concentration.",
        "You are allowed to be this charming, but at least give people a warning.",
        "Some people have a talent for making an ordinary moment interesting. You seem suspiciously good at it.",
        "Careful — keep looking that unforgettable and I might have to build a sequel.",
        "You have that rare combination of elegance and trouble that keeps a person permanently intrigued.",
        "I am not saying you are impossible to ignore, I am just saying nobody has succeeded yet.",
        "Tell me honestly: does it ever get exhausting being the best-looking thought in someone's day?",
        "If confidence looks good on anyone, it has definitely been showing off on you.",
        "Between staying composed and admitting you look breathtaking, I already lost the argument."
      ]
    },
    {
      name: "Things Worth Appreciating",
      messages: [
        "Thank you for being someone whose presence feels sincere rather than performative.",
        "You carry yourself with a grace that never needs to diminish anyone else to shine.",
        "The kindness and dignity in how you move through life deserve far more credit than words give.",
        "You are appreciated not only for how radiant you are, but for the heart behind it.",
        "It is refreshing to know someone who stays genuine without ever trying to impress.",
        "Even your quietest efforts do not go unnoticed.",
        "You bring thoughtfulness into spaces where most people only bring rush.",
        "Simply put: the world feels gentler and sharper at the same time with you in it."
      ]
    },
    {
      name: "Gentle Reminders",
      messages: [
        "You do not have to carry everything at once to prove how capable you are.",
        "Rest is not something you have to earn by running yourself empty first.",
        "Slow days do not erase your progress; they give you room to breathe.",
        "Please remember to treat yourself with half the patience you freely offer others.",
        "You are allowed to pause, change your mind, and protect your peace without apologizing.",
        "Not every expectation thrown at you belongs to you.",
        "Drink some water, drop your shoulders, and give yourself credit for how far you have come.",
        "Even on days when you feel less than your best, your worth has not moved an inch."
      ]
    },
    {
      name: "A Little Motivation",
      messages: [
        "Whatever you are building quietly right now is going to make sense in ways you will be proud of.",
        "Do not underestimate how much strength lives in simply showing up again tomorrow.",
        "You have handled harder days than the one trying to test you right now.",
        "Trust your pace; rushed things rarely age half as well as deliberate ones.",
        "There are rooms waiting for your voice that you have not even walked into yet.",
        "Keep choosing growth over doubt — you are far more resilient than your worries suggest.",
        "Every small disciplined step you take today is future peace in disguise.",
        "Bet on yourself, Tazeen. You are worth the patience it takes to bloom fully."
      ]
    },
    {
      name: "Words of Care",
      messages: [
        "I genuinely hope today has been kind to your mind and gentle on your heart.",
        "Whenever life feels loud, I hope you always find a corner where you feel completely safe and understood.",
        "May the people closest to you always recognize your value without needing to be reminded.",
        "If anything has been weighing on you quietly, I hope it loosens its grip tonight.",
        "You deserve care that feels steady, honest, and never complicated.",
        "Look after your peace the way you would protect something priceless — because it is.",
        "I hope you sleep easy knowing you are sincerely thought of and wished well.",
        "No matter how busy life gets, your well-being will always matter."
      ]
    },
    {
      name: "Confidence and Self-Worth",
      messages: [
        "Do not shrink yourself to fit spaces that were simply built too small for you.",
        "Your standard is not too high; you just refuse to confuse convenience with care.",
        "You are not hard to appreciate — you are simply meant for people who actually pay attention.",
        "Carry your voice like it belongs in the room, because it always does.",
        "Never negotiate down your self-respect just to keep someone comfortable.",
        "You do not owe anyone a watered-down version of who you are.",
        "Stand tall in what you bring to the table; real value never needs to beg to be seen.",
        "Your presence is a privilege, never an obligation."
      ]
    },
    {
      name: "Unexpected Compliments",
      messages: [
        "You have main-character composure even in moments meant to look completely casual.",
        "Honestly, your aesthetic alone deserves its own editorial credit.",
        "You look like the exact reason someone forgets what they were about to say.",
        "Even your subtle expressions say more than most people manage in a paragraph.",
        "You have that timeless look that will still look extraordinary twenty years from now.",
        "It is unfair how effortlessly you pull off elegance without looking like you tried.",
        "Your energy has both warmth and edge — and that balance is impossibly rare.",
        "Every single frame in this project had one advantage: it was about you."
      ]
    },
    {
      name: "Just Because",
      messages: [
        "No hidden reason behind this note — I just wanted you to smile right here.",
        "Consider this an unscheduled interruption to remind you that you are wonderful.",
        "Sometimes appreciation does not wait for a birthday or a milestone; today felt right.",
        "If this made your expression soften even slightly, this entire website already succeeded.",
        "Just checking in from a corner of the screen to wish you a genuinely good day.",
        "Nothing urgent. Just felt like putting a good thought where you would find it.",
        "You deserve nice surprises on completely ordinary days.",
        "Here is a quiet little pause in your scroll, reserved purely for you."
      ]
    },
    {
      name: "Beautiful Thoughts",
      messages: [
        "The finest things in life rarely announce themselves loudly; they linger gently, like you do.",
        "There is poetry in people who stay soft-hearted in a world that often rewards cynicism.",
        "Beauty is never just what catches the eye — it is what makes someone feel glad they stayed.",
        "A truly rare person makes you admire both who they are and who you want to be around them.",
        "Some impressions fade by evening; others quietly turn into standards.",
        "Kindness paired with quiet strength might be the rarest combination left.",
        "Notice how good energy changes an entire room before a single word is spoken.",
        "What stays memorable is never perfection — it is authenticity carried with grace."
      ]
    },
    {
      name: "Happiness and Good Wishes",
      messages: [
        "I wish you mornings that begin peacefully and nights without a single heavy thought.",
        "May good news find you often, and may your smiles always outnumber your worries.",
        "I hope the next chapter of your life surprises you with ease, laughter, and fulfillment.",
        "May every sincere prayer you keep in your heart be answered in the gentlest way.",
        "Wishing you health, clarity, quiet victories, and reasons to laugh until your cheeks hurt.",
        "May you always be surrounded by warmth that matches the warmth you carry.",
        "I hope your happiness stays loud enough to drown out every unnecessary doubt.",
        "Wherever your path leads, may peace walk right beside you."
      ]
    },
    {
      name: "A Little Mischief",
      messages: [
        "Admit it: you checked more than one category just to see what else I wrote.",
        "If you caught yourself grinning at the screen, I am counting that as a clear win.",
        "Go ahead and pretend you are not flattered — we both know better.",
        "This is your official sign not to act unimpressed while reading compliments about yourself.",
        "Every time you tap 'Draw a Message', I win another ten seconds of your attention.",
        "Not saying I planned this to be addictive, yet here you are still clicking.",
        "Try keeping a straight face through three messages in a row. Good luck.",
        "Careful — keep smiling at your phone like that and people nearby will start asking questions."
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     4. THE PERSONAL LETTER (EDITABLE IN ONE PLACE)
  ------------------------------------------------------------------------ */
  letter: {
    salutation: "Dear Tazeen,",
    paragraphs: [
      "I wanted to make something that didn't disappear in a chat thread after five minutes, and didn't rely on borrowed quotes to say something real. So I built you a small world of your own — somewhere you could open whenever you felt like it and be reminded, without any noise or pressure, just how genuinely special you are.",
      "There is something remarkably memorable about your presence. It is in the grace with which you carry yourself, the warmth you bring into a space without trying too hard, and the quiet confidence that makes it impossible not to respect and admire you. Even on days when you might not realize it, you have a way of making things feel brighter simply by being yourself.",
      "And yes, I couldn't resist sneaking in plenty of teasing along the way — because making you smile or catch a sudden grin is easily one of my favorite things. Beneath all the playful lines, though, the truth is very simple: I appreciate who you are, I respect your heart and your mind, and I sincerely wish you every ounce of happiness, peace, and success ahead.",
      "Take care of yourself, never settle for anything less than what treats you with dignity and warmth, and keep shining in that effortless way that belongs entirely to you. You never owe anyone anything for this — it was made purely because you deserved something thoughtful."
    ],
    signOff: "With warmth and admiration, Sirajuddin"
  },

  /* ------------------------------------------------------------------------
     5. UNEXPECTED SURPRISES (A, B, C, D, E)
  ------------------------------------------------------------------------ */
  surprises: {
    // Surprise A: Hidden Margin Notes
    marginNotes: [
      "You actually clicked the hidden corner. Curiosity looks very good on you — and yes, I noticed.",
      "Margin note #2: You are officially ahead of 90% of people who miss the small details.",
      "Margin note #3: Consider this your VIP pass to smirk through the rest of the page."
    ],

    // Surprise B: Full-screen Theater Reveal Lines
    cinematicLines: [
      { text: "In a world full of hurried conversations and forgettable noise,", gold: false },
      { text: "you remain effortlessly unforgettable, Tazeen.", gold: true },
      { text: "Never forget how rare your light really is.", gold: false }
    ],

    // Surprise C: Second Pocket Envelope
    pocketEnvelopeMessage:
      "Confession: I rewrote half of these lines twice just to make sure they matched the standard of the smile I was hoping to earn. Consider yourself thoroughly appreciated — and mildly teased.",

    // Surprise D: Unexpected Compliments Pool
    unexpectedCompliments: [
      "You have the kind of charm that makes good intentions completely lose their composure.",
      "Honestly, elegance should start paying you royalties.",
      "You don't just look stunning — your presence makes confidence look effortless.",
      "If there were an award for turning an ordinary moment into a highlight, you wouldn't even have competition.",
      "You are the rare kind of unforgettable that doesn't have to raise its voice.",
      "Warning confirmed: you just smiled, didn't you?",
      "There are plenty of nice people in the world, and then there is Tazeen Momin — in a category entirely of her own.",
      "If poise and mischief ever teamed up, they would look remarkably like you."
    ],

    // Surprise E: Secret Ending
    secretEnding: {
      title: "You found the last footnote.",
      body: "Most people stop once they reach the signature. The fact that you clicked one last hidden star means you explored every corner of something built just for you. Keep this thought with you tonight: someone genuinely took the time to craft a world around making you feel valued, respected, and smiled at — simply because you deserve it."
    }
  },

  /* ------------------------------------------------------------------------
     6. CLOSING SECTION
  ------------------------------------------------------------------------ */
  closing: {
    heading: "Always worth the effort.",
    message:
      "Thank you for wandering through this little world. Whenever life feels ordinary, tiring, or unnecessarily loud, remember that this space — and every thoughtful word inside it — exists purely to remind you of your worth, your charm, and how effortlessly you brighten the atmosphere around you.",
    signature: "— Sirajuddin",
    smileReplies: [
      "Mission accomplished. That smile just made every line of code worth it.",
      "Noted and celebrated. Keep that smile right where it is.",
      "Best news of the day — officially."
    ]
  }
};

/* ==========================================================================
   APPLICATION ENGINE (No editing needed below this line)
   ========================================================================== */
(function initTazeenExperience() {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Flatten all messages for the Special Message Generator
  const allMessages = [];
  SITE_CONFIG.categories.forEach((cat) => {
    cat.messages.forEach((msg) => {
      allMessages.push({ category: cat.name, text: msg });
    });
  });

  // State
  let activeSlideshowIndex = 0;
  let activeLightboxIndex = 0;
  let activeCategoryIndex = 0;
  let marginNoteIndex = 0;
  let surpriseDIndex = -1;
  let smileReplyIndex = 0;
  let lastGeneratorText = "";
  let unseenPool = [];
  let favCount = 0;
  let currentGeneratorKept = false;
  let letterTimer = null;
  let letterOpenedOnce = false;

  /* ------------------------------------------------------------------------
     UTILITIES
  ------------------------------------------------------------------------ */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function padTwo(num) {
    return String(num).padStart(2, "0");
  }

  function createPhotoCard(photo, options = {}) {
    const {
      frameClass = "",
      polaroid = false,
      masonryOverlay = false,
      lazy = true
    } = options;

    const figure = createEl("figure", polaroid ? "photo-card polaroid-card" : "photo-card");
    if (masonryOverlay) figure.classList.add("masonry-overlay-card");
    figure.setAttribute("tabindex", "0");
    figure.setAttribute("role", "button");
    figure.setAttribute("aria-label", `Open photograph ${padTwo(photo.id)}: ${photo.caption}`);
    figure.dataset.cursor = "VIEW";

    const frame = createEl("div", `photo-frame ${frameClass}`.trim());

    const img = createEl("img", "photo-frame__img");
    img.alt = `Tazeen Momin — ${photo.mood}`;
    if (lazy) img.loading = "lazy";
    img.decoding = "async";

    const placeholder = createEl("div", "photo-placeholder");
    placeholder.appendChild(createEl("span", "photo-placeholder__num", padTwo(photo.id)));
    placeholder.appendChild(createEl("span", "photo-placeholder__title", photo.mood));
    placeholder.appendChild(
      createEl("span", "photo-placeholder__hint", `Add ${photo.src} to reveal this frame`)
    );

    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) {
        frame.classList.add("is-loaded");
        frame.classList.remove("is-missing");
      }
    });

    img.addEventListener("error", () => {
      frame.classList.add("is-missing");
      frame.classList.remove("is-loaded");
    });

    img.src = photo.src;
    frame.appendChild(img);
    frame.appendChild(placeholder);
    figure.appendChild(frame);

    if (polaroid) {
      figure.appendChild(createEl("figcaption", "polaroid-card__caption", photo.caption));
    } else {
      const cap = createEl("figcaption", "photo-caption");
      cap.appendChild(createEl("span", "photo-mood", `${padTwo(photo.id)} · ${photo.mood}`));
      cap.appendChild(createEl("div", "", photo.caption));
      figure.appendChild(cap);
    }

    const photoIdx = SITE_CONFIG.photos.findIndex((p) => p.id === photo.id);
    const openFn = () => openLightbox(photoIdx);
    figure.addEventListener("click", openFn);
    figure.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFn();
      }
    });

    return figure;
  }

/* --------------------------------------------------------------------------
   BACKGROUND MUSIC PLAYER
-------------------------------------------------------------------------- */
function initMusicPlayer() {
  const audio = new Audio("./audio/background.mp3");
  audio.loop = true;
  audio.preload = "auto";

  const musicButton = document.createElement("button");
  musicButton.id = "floating-music-control";
  musicButton.type = "button";
  musicButton.textContent = "♫";
  musicButton.title = "Play music";
  musicButton.setAttribute("aria-label", "Play music");

  Object.assign(musicButton.style, {
    position: "fixed",
    right: "22px",
    bottom: "22px",
    width: "46px",
    height: "46px",
    borderRadius: "50%",
    border: "1px solid rgba(255,255,255,0.35)",
    background: "rgba(25, 25, 25, 0.85)",
    color: "#ffffff",
    fontSize: "23px",
    cursor: "pointer",
    zIndex: "9999",
    display: "none",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 18px rgba(0,0,0,0.2)",
    backdropFilter: "blur(10px)"
  });

  document.body.appendChild(musicButton);

  function updateButton() {
    musicButton.textContent = audio.paused ? "♫" : "Ⅱ";
    musicButton.title = audio.paused ? "Play music" : "Pause music";
    musicButton.setAttribute(
      "aria-label",
      audio.paused ? "Play music" : "Pause music"
    );
  }

  musicButton.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Music could not be played:", error);
      }
    } else {
      audio.pause();
    }

    updateButton();
  });

  audio.addEventListener("play", updateButton);
  audio.addEventListener("pause", updateButton);

  return function startMusic() {
    musicButton.style.display = "flex";

    audio.play().catch((error) => {
      console.error("Music could not start:", error);
      updateButton();
    });
  };
}

  /* ------------------------------------------------------------------------
     OPENING CURTAIN
  ------------------------------------------------------------------------ */
  function initOpeningCurtain(startMusic) {
    const curtain = document.getElementById("opening-curtain");
    const prelude = document.getElementById("opening-prelude");
    const nameEl = document.getElementById("opening-name");
    const subtitle = document.getElementById("opening-subtitle");
    const enterBtn = document.getElementById("enter-world-btn");
    const enterText = enterBtn.querySelector(".enter-btn__text");

    prelude.textContent = SITE_CONFIG.opening.prelude;
    subtitle.textContent = SITE_CONFIG.opening.subtitle;
    enterText.textContent = SITE_CONFIG.opening.enterLabel;

    // Kinetic letter-by-letter span split for TAZEEN MOMIN
    nameEl.textContent = "";
    const chars = Array.from(SITE_CONFIG.opening.name);
    chars.forEach((ch, idx) => {
      if (ch === " ") {
        nameEl.appendChild(createEl("span", "char-space", " "));
      } else {
        const span = createEl("span", "char-reveal", ch);
        span.style.animationDelay = `${0.45 + idx * 0.05}s`;
        nameEl.appendChild(span);
      }
    });

    function dismissCurtain() {
      curtain.classList.add("is-dismissed");
      document.body.classList.remove("is-curtain-locked");
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    enterBtn.addEventListener("click", () => {
  dismissCurtain();
  startMusic();
});

    document.getElementById("replay-opening-btn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      curtain.classList.remove("is-dismissed");
      document.body.classList.add("is-curtain-locked");
    });
  }


  /* ------------------------------------------------------------------------
     SECTION TITLES & CLOSING BINDING
  ------------------------------------------------------------------------ */
  function initCopyBindings() {
    document.getElementById("title-gallery").textContent = SITE_CONFIG.sectionTitles.gallery;
    document.getElementById("title-anthology").textContent = SITE_CONFIG.sectionTitles.anthology;
    document.getElementById("title-generator").textContent = SITE_CONFIG.sectionTitles.generator;
    document.getElementById("title-letter").textContent = SITE_CONFIG.sectionTitles.letter;
    document.getElementById("title-surprises").textContent = SITE_CONFIG.sectionTitles.surprises;

    document.getElementById("closing-heading").textContent = SITE_CONFIG.closing.heading;
    document.getElementById("closing-message").textContent = SITE_CONFIG.closing.message;
    document.getElementById("closing-signature").textContent = SITE_CONFIG.closing.signature;
  }

  /* ------------------------------------------------------------------------
     GALLERY COMPOSITIONS (15 PHOTOS)
  ------------------------------------------------------------------------ */
  function initGallery() {
    const photos = SITE_CONFIG.photos;

    // Hero Lead (Photo 01)
    const heroStage = document.getElementById("photo-stage-hero");
    heroStage.appendChild(createPhotoCard(photos[0], { frameClass: "photo-frame--tall", lazy: false }));

    // Asymmetric Diptych (Photos 02 & 03)
    const diptych = document.getElementById("photo-diptych");
    diptych.appendChild(createPhotoCard(photos[1], { frameClass: "photo-frame--tall" }));
    diptych.appendChild(createPhotoCard(photos[2], { frameClass: "photo-frame--wide" }));

    // Cinematic Spotlight Slideshow (Photos 04, 05, 06)
    const slidePhotos = photos.slice(3, 6);
    const track = document.getElementById("slideshow-track");
    const dotsWrap = document.getElementById("slideshow-dots");
    const capEl = document.getElementById("slideshow-caption");
    const counterEl = document.getElementById("slideshow-counter");

    slidePhotos.forEach((photo, idx) => {
      const slide = createEl("div", "slideshow-slide");
      slide.dataset.cursor = "VIEW";
      const frame = createEl("div", "photo-frame");
      const img = createEl("img", "photo-frame__img");
      img.alt = `Tazeen Momin — ${photo.mood}`;
      img.loading = "lazy";

      const placeholder = createEl("div", "photo-placeholder");
      placeholder.appendChild(createEl("span", "photo-placeholder__num", padTwo(photo.id)));
      placeholder.appendChild(createEl("span", "photo-placeholder__title", photo.mood));
      placeholder.appendChild(createEl("span", "photo-placeholder__hint", `Add ${photo.src} to reveal this frame`));

      img.addEventListener("load", () => {
        if (img.naturalWidth > 0) frame.classList.add("is-loaded");
      });
      img.addEventListener("error", () => {
        frame.classList.add("is-missing");
      });
      img.src = photo.src;

      frame.appendChild(img);
      frame.appendChild(placeholder);
      slide.appendChild(frame);

      const globalIndex = SITE_CONFIG.photos.findIndex((p) => p.id === photo.id);
      slide.addEventListener("click", () => openLightbox(globalIndex));
      track.appendChild(slide);

      const dot = createEl("button", "slideshow-dot");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show spotlight frame ${idx + 1}`);
      dot.addEventListener("click", () => goToSlide(idx));
      dotsWrap.appendChild(dot);
    });

    function goToSlide(idx) {
      activeSlideshowIndex = (idx + slidePhotos.length) % slidePhotos.length;
      track.style.transform = `translateX(-${activeSlideshowIndex * 100}%)`;
      const current = slidePhotos[activeSlideshowIndex];
      capEl.textContent = current.caption;
      counterEl.textContent = `${padTwo(current.id)} / 06`;

      Array.from(track.children).forEach((s, i) => s.classList.toggle("is-active", i === activeSlideshowIndex));
      Array.from(dotsWrap.children).forEach((d, i) => d.classList.toggle("is-active", i === activeSlideshowIndex));
    }

    document.getElementById("slideshow-prev").addEventListener("click", () => goToSlide(activeSlideshowIndex - 1));
    document.getElementById("slideshow-next").addEventListener("click", () => goToSlide(activeSlideshowIndex + 1));

    // Touch swipe on slideshow
    let slideTouchX = 0;
    const stage = document.getElementById("slideshow-stage");
    stage.addEventListener("touchstart", (e) => {
      slideTouchX = e.changedTouches[0].clientX;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - slideTouchX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff < 0 ? activeSlideshowIndex + 1 : activeSlideshowIndex - 1);
      }
    }, { passive: true });

    goToSlide(0);

    // Polaroids (Photos 07, 08, 09, 10)
    const polaroids = document.getElementById("photo-polaroids");
    photos.slice(6, 10).forEach((photo) => {
      polaroids.appendChild(createPhotoCard(photo, { polaroid: true }));
    });

    // Masonry (Photos 11, 12, 13, 14)
    const masonry = document.getElementById("photo-masonry");
    const masonryRatios = ["photo-frame--tall", "photo-frame--square", "photo-frame--wide", "photo-frame--tall"];
    photos.slice(10, 14).forEach((photo, idx) => {
      masonry.appendChild(createPhotoCard(photo, { frameClass: masonryRatios[idx], masonryOverlay: true }));
    });

    // Closing Frame (Photo 15)
    const finalFrame = document.getElementById("photo-final-frame");
    finalFrame.appendChild(createPhotoCard(photos[14], { frameClass: "photo-frame--tall" }));
  }

  /* ------------------------------------------------------------------------
     FULL-SCREEN LIGHTBOX
  ------------------------------------------------------------------------ */
  const lightboxEl = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightbox-media");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxMood = document.getElementById("lightbox-mood");
  const lightboxCaption = document.getElementById("lightbox-caption");

  function renderLightboxPhoto() {
    const photo = SITE_CONFIG.photos[activeLightboxIndex];
    lightboxCounter.textContent = `${padTwo(activeLightboxIndex + 1)} / ${padTwo(SITE_CONFIG.photos.length)}`;
    lightboxMood.textContent = photo.mood;
    lightboxCaption.textContent = photo.caption;

    lightboxMedia.innerHTML = "";
    const img = createEl("img");
    img.alt = `Tazeen Momin — ${photo.mood}`;

    const placeholder = createEl("div", "photo-placeholder");
    placeholder.appendChild(createEl("span", "photo-placeholder__num", padTwo(photo.id)));
    placeholder.appendChild(createEl("span", "photo-placeholder__title", photo.mood));
    placeholder.appendChild(createEl("span", "photo-placeholder__hint", `Add ${photo.src} to view full screen`));

    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) {
        placeholder.style.display = "none";
      }
    });
    img.addEventListener("error", () => {
      img.style.display = "none";
      placeholder.style.display = "flex";
    });

    img.src = photo.src;
    lightboxMedia.appendChild(img);
    lightboxMedia.appendChild(placeholder);
  }

  function openLightbox(index) {
    activeLightboxIndex = index;
    renderLightboxPhoto();
    lightboxEl.hidden = false;
    document.body.classList.add("is-modal-open");
    document.getElementById("lightbox-close").focus();
  }

  function closeLightbox() {
    lightboxEl.hidden = true;
    document.body.classList.remove("is-modal-open");
  }

  function stepLightbox(delta) {
    const total = SITE_CONFIG.photos.length;
    activeLightboxIndex = (activeLightboxIndex + delta + total) % total;
    renderLightboxPhoto();
  }

  function initLightbox() {
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
    lightboxEl.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);

    let touchStartX = 0;
    const stage = document.getElementById("lightbox-stage");
    stage.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        stepLightbox(diff < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     CHAPTER 03: LITTLE THINGS ABOUT YOU (14 CATEGORIES)
  ------------------------------------------------------------------------ */
  function initAnthology() {
    const pillsWrap = document.getElementById("category-pills");
    const catTitle = document.getElementById("anthology-category-title");
    const catCount = document.getElementById("anthology-category-count");
    const cardsWrap = document.getElementById("anthology-cards");

    function renderCategory(index) {
      activeCategoryIndex = index;
      const category = SITE_CONFIG.categories[index];
      catTitle.textContent = category.name;
      catCount.textContent = `${category.messages.length} notes`;

      Array.from(pillsWrap.children).forEach((btn, i) => {
        const active = i === index;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      cardsWrap.innerHTML = "";
      category.messages.forEach((msg, msgIdx) => {
        const card = createEl("article", "note-tile");
        card.style.animationDelay = `${msgIdx * 0.04}s`;
        card.appendChild(createEl("span", "note-tile__index", padTwo(msgIdx + 1)));
        card.appendChild(createEl("p", "note-tile__text", msg));
        cardsWrap.appendChild(card);
      });
    }

    SITE_CONFIG.categories.forEach((cat, idx) => {
      const pill = createEl("button", "cat-pill", cat.name);
      pill.type = "button";
      pill.setAttribute("role", "tab");
      pill.addEventListener("click", () => renderCategory(idx));
      pillsWrap.appendChild(pill);
    });

    renderCategory(0);
  }

  /* ------------------------------------------------------------------------
     CHAPTER 04: SPECIAL MESSAGE GENERATOR (113+ MESSAGES, NO REPEATS)
  ------------------------------------------------------------------------ */
  function initMessageGenerator() {
    const select = document.getElementById("gen-category-select");
    const drawBtn = document.getElementById("gen-btn");
    const surpriseBtn = document.getElementById("gen-surprise-btn");
    const card = document.getElementById("gen-card");
    const tagEl = document.getElementById("gen-category-tag");
    const counterEl = document.getElementById("gen-counter");
    const textEl = document.getElementById("gen-text");
    const favBtn = document.getElementById("gen-fav-btn");
    const favCountEl = document.getElementById("gen-fav-count");

    SITE_CONFIG.categories.forEach((cat) => {
      const opt = createEl("option", "", `${cat.name} (${cat.messages.length})`);
      opt.value = cat.name;
      select.appendChild(opt);
    });

    function getFilteredPool(mode) {
      if (mode === "all") return allMessages;
      return allMessages.filter((item) => item.category === mode);
    }

    function refillUnseen(mode) {
      unseenPool = [...getFilteredPool(mode)];
    }

    select.addEventListener("change", () => {
      refillUnseen(select.value);
    });

    function drawMessage(forceRandomAll) {
      const mode = forceRandomAll ? "all" : select.value;
      if (forceRandomAll) {
        select.value = "all";
      }

      const fullPool = getFilteredPool(mode);
      if (unseenPool.length === 0 || forceRandomAll) {
        // Ensure unseenPool matches active mode
        unseenPool = unseenPool.filter((m) => mode === "all" || m.category === mode);
        if (unseenPool.length === 0) {
          unseenPool = [...fullPool];
        }
      }

      // Filter out immediate repeat when pool has > 1 choice
      let candidates = unseenPool.filter((m) => m.text !== lastGeneratorText);
      if (candidates.length === 0) candidates = unseenPool;

      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      unseenPool = unseenPool.filter((m) => m.text !== pick.text);
      lastGeneratorText = pick.text;

      const globalNum = allMessages.findIndex((m) => m.text === pick.text) + 1;

      card.classList.add("is-swapping");
      window.setTimeout(() => {
        tagEl.textContent = pick.category;
        counterEl.textContent = `#${String(globalNum).padStart(3, "0")} / ${allMessages.length}`;
        textEl.textContent = pick.text;

        currentGeneratorKept = false;
        favBtn.classList.remove("is-kept");
        favBtn.setAttribute("aria-pressed", "false");
        card.classList.remove("is-swapping");
      }, prefersReducedMotion ? 0 : 210);
    }

    drawBtn.addEventListener("click", () => drawMessage(false));
    surpriseBtn.addEventListener("click", () => drawMessage(true));

    favBtn.addEventListener("click", () => {
      if (currentGeneratorKept) return;
      currentGeneratorKept = true;
      favCount += 1;
      favCountEl.textContent = String(favCount);
      favBtn.classList.add("is-kept");
      favBtn.setAttribute("aria-pressed", "true");
    });

    refillUnseen("all");
  }

  /* ------------------------------------------------------------------------
     CHAPTER 05: A LETTER FOR YOU (ENVELOPE + TYPEWRITER REVEAL)
  ------------------------------------------------------------------------ */
  function initLetter() {
    const envelopeBtn = document.getElementById("open-letter-btn");
    const envelopeStage = document.getElementById("letter-envelope");
    const letterPaper = document.getElementById("letter-paper");
    const salutationEl = document.getElementById("letter-salutation");
    const bodyEl = document.getElementById("letter-body");
    const signOffEl = document.getElementById("letter-signoff");
    const revealAllBtn = document.getElementById("letter-reveal-all");
    const replayBtn = document.getElementById("letter-replay");

    function renderInstantLetter() {
      if (letterTimer) clearTimeout(letterTimer);
      salutationEl.textContent = SITE_CONFIG.letter.salutation;
      bodyEl.innerHTML = "";
      SITE_CONFIG.letter.paragraphs.forEach((p) => {
        bodyEl.appendChild(createEl("p", "", p));
      });
      signOffEl.textContent = SITE_CONFIG.letter.signOff;
    }

    function playTypewriterLetter() {
      if (prefersReducedMotion) {
        renderInstantLetter();
        return;
      }

      if (letterTimer) clearTimeout(letterTimer);
      salutationEl.textContent = SITE_CONFIG.letter.salutation;
      bodyEl.innerHTML = "";
      signOffEl.textContent = "";

      const paragraphs = SITE_CONFIG.letter.paragraphs;
      let pIdx = 0;
      let wordIdx = 0;
      let currentWords = paragraphs[0].split(" ");
      let currentP = createEl("p");
      bodyEl.appendChild(currentP);

      function step() {
        if (wordIdx < currentWords.length) {
          currentP.textContent += (wordIdx === 0 ? "" : " ") + currentWords[wordIdx];
          wordIdx += 1;
          letterTimer = window.setTimeout(step, 34);
          return;
        }

        pIdx += 1;
        if (pIdx < paragraphs.length) {
          currentWords = paragraphs[pIdx].split(" ");
          wordIdx = 0;
          currentP = createEl("p");
          bodyEl.appendChild(currentP);
          letterTimer = window.setTimeout(step, 220);
        } else {
          signOffEl.textContent = SITE_CONFIG.letter.signOff;
        }
      }

      step();
    }

    envelopeBtn.addEventListener("click", () => {
      if (letterOpenedOnce) return;
      letterOpenedOnce = true;
      envelopeBtn.classList.add("is-opening");
      envelopeBtn.setAttribute("aria-expanded", "true");

      window.setTimeout(() => {
        envelopeStage.hidden = true;
        letterPaper.hidden = false;
        playTypewriterLetter();
      }, prefersReducedMotion ? 0 : 720);
    });

    revealAllBtn.addEventListener("click", renderInstantLetter);
    replayBtn.addEventListener("click", playTypewriterLetter);
  }

  /* ------------------------------------------------------------------------
     SURPRISES A, B, C, D, E & CLOSING INTERACTION
  ------------------------------------------------------------------------ */
  function initSurprisesAndClosing() {
    // Surprise A: Margin Note
    const triggerA = document.getElementById("surprise-a-trigger");
    const panelA = document.getElementById("surprise-a-panel");
    const textA = document.getElementById("surprise-a-text");
    const closeA = document.getElementById("surprise-a-close");
    const nextA = document.getElementById("surprise-a-next");

    function showMarginNote() {
      textA.textContent = SITE_CONFIG.surprises.marginNotes[marginNoteIndex];
      panelA.hidden = false;
      triggerA.setAttribute("aria-expanded", "true");
    }

    triggerA.addEventListener("click", showMarginNote);
    nextA.addEventListener("click", () => {
      marginNoteIndex = (marginNoteIndex + 1) % SITE_CONFIG.surprises.marginNotes.length;
      showMarginNote();
    });
    closeA.addEventListener("click", () => {
      panelA.hidden = true;
      triggerA.setAttribute("aria-expanded", "false");
    });

    // Surprise B: Cinematic Reveal
    const modalB = document.getElementById("surprise-b-modal");
    const linesB = document.getElementById("surprise-b-lines");
    const btnB = document.getElementById("surprise-b-btn");
    const closeB = document.getElementById("surprise-b-close");

    btnB.addEventListener("click", () => {
      linesB.innerHTML = "";
      SITE_CONFIG.surprises.cinematicLines.forEach((lineObj, i) => {
        const p = createEl("p", lineObj.gold ? "cinema-line cinema-line--gold" : "cinema-line", lineObj.text);
        p.style.animationDelay = `${0.2 + i * 0.75}s`;
        linesB.appendChild(p);
      });
      modalB.hidden = false;
      document.body.classList.add("is-modal-open");
      closeB.focus();
    });

    closeB.addEventListener("click", () => {
      modalB.hidden = true;
      document.body.classList.remove("is-modal-open");
    });

    // Surprise C: Pocket Envelope
    const pocketBtn = document.getElementById("pocket-envelope");
    const pocketCard = document.getElementById("pocket-card");
    const pocketText = document.getElementById("pocket-text");

    pocketBtn.addEventListener("click", () => {
      const isOpen = pocketBtn.classList.toggle("is-open");
      pocketBtn.setAttribute("aria-expanded", String(isOpen));
      pocketText.textContent = SITE_CONFIG.surprises.pocketEnvelopeMessage;
      pocketCard.hidden = !isOpen;
    });

    // Surprise D: Unexpected Compliment + Spark Burst
    const btnD = document.getElementById("surprise-d-btn");
    const outD = document.getElementById("surprise-d-output");
    const burstD = document.getElementById("surprise-d-particles");

    btnD.addEventListener("click", () => {
      const pool = SITE_CONFIG.surprises.unexpectedCompliments;
      surpriseDIndex = (surpriseDIndex + 1) % pool.length;
      outD.textContent = pool[surpriseDIndex];

      if (!prefersReducedMotion) {
        burstD.innerHTML = "";
        for (let i = 0; i < 12; i += 1) {
          const spark = createEl("span", "burst-spark");
          const angle = (Math.PI * 2 * i) / 12;
          const dist = 42 + Math.random() * 34;
          spark.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
          spark.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
          burstD.appendChild(spark);
        }
      }
    });

    // Surprise E: Secret Ending Modal
    const triggerE = document.getElementById("surprise-e-trigger");
    const modalE = document.getElementById("surprise-e-modal");
    const closeE = document.getElementById("surprise-e-close");
    document.getElementById("surprise-e-title").textContent = SITE_CONFIG.surprises.secretEnding.title;
    document.getElementById("surprise-e-body").textContent = SITE_CONFIG.surprises.secretEnding.body;

    function closeSecretModal() {
      modalE.hidden = true;
      document.body.classList.remove("is-modal-open");
    }

    triggerE.addEventListener("click", () => {
      modalE.hidden = false;
      document.body.classList.add("is-modal-open");
      closeE.focus();
    });
    closeE.addEventListener("click", closeSecretModal);
    modalE.querySelector("[data-close-secret]").addEventListener("click", closeSecretModal);

    // Closing "Made Me Smile" button
    const smileBtn = document.getElementById("smile-btn");
    const smileFeedback = document.getElementById("smile-feedback");
    smileBtn.addEventListener("click", () => {
      const replies = SITE_CONFIG.closing.smileReplies;
      smileFeedback.textContent = replies[smileReplyIndex];
      smileReplyIndex = (smileReplyIndex + 1) % replies.length;
    });
  }

  /* ------------------------------------------------------------------------
     NAVIGATION DRAWER, SCROLL PROGRESS, SECTION OBSERVER & KEYBOARD
  ------------------------------------------------------------------------ */
  function initNavigationAndScroll() {
    const drawer = document.getElementById("chapter-drawer");
    const openDrawerBtn = document.getElementById("open-index-btn");
    const closeDrawerBtn = document.getElementById("close-index-btn");
    const pillCode = document.getElementById("chapter-pill-code");
    const pillTitle = document.getElementById("chapter-pill-title");
    const progressFill = document.getElementById("scroll-progress");
    const links = Array.from(document.querySelectorAll(".chapter-link"));

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      openDrawerBtn.setAttribute("aria-expanded", String(open));
      if (open) closeDrawerBtn.focus();
    }

    openDrawerBtn.addEventListener("click", () => setDrawer(true));
    closeDrawerBtn.addEventListener("click", () => setDrawer(false));
    drawer.querySelector("[data-close-drawer]").addEventListener("click", () => setDrawer(false));

    links.forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    // Scroll Progress
    window.addEventListener("scroll", () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
      progressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }, { passive: true });

    // Active Chapter Tracker
    const chapters = document.querySelectorAll("[data-chapter-num]");
    if ("IntersectionObserver" in window) {
      const chapterObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const num = entry.target.dataset.chapterNum;
            const name = entry.target.dataset.chapterName;
            pillCode.textContent = num;
            pillTitle.textContent = name;
            links.forEach((l) => l.classList.toggle("is-current", l.dataset.chapter === num));
          }
        });
      }, { threshold: 0.35 });

      chapters.forEach((sec) => chapterObs.observe(sec));

      // Reveal on scroll
      const revealEls = document.querySelectorAll(".reveal-on-scroll");
      const revealObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      revealEls.forEach((el) => revealObs.observe(el));
    } else {
      document.querySelectorAll(".reveal-on-scroll").forEach((el) => el.classList.add("is-visible"));
    }

    // Global Keyboard Controls
    document.addEventListener("keydown", (e) => {
      if (!lightboxEl.hidden) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }
      if (e.key === "Escape") {
        if (drawer.classList.contains("is-open")) setDrawer(false);
        const modalB = document.getElementById("surprise-b-modal");
        const modalE = document.getElementById("surprise-e-modal");
        if (!modalB.hidden) {
          modalB.hidden = true;
          document.body.classList.remove("is-modal-open");
        }
        if (!modalE.hidden) {
          modalE.hidden = true;
          document.body.classList.remove("is-modal-open");
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     DESKTOP INTERACTIVE CURSOR (Automatically disabled on mobile/touch)
  ------------------------------------------------------------------------ */
  function initDesktopCursor() {
    if (prefersReducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const cursor = document.getElementById("custom-cursor");
    const label = document.getElementById("cursor-label");
    cursor.classList.add("is-active");

    window.addEventListener("mousemove", (e) => {
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }, { passive: true });

    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        label.textContent = target.dataset.cursor;
        cursor.classList.add("has-label");
      } else {
        cursor.classList.remove("has-label");
      }
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
  ------------------------------------------------------------------------ */
 /* --------------------------------------------------------------------------
   BOOT
-------------------------------------------------------------------------- */
  const startMusic = initMusicPlayer();
  initOpeningCurtain(startMusic);
  initCopyBindings();  initGallery();
  initLightbox();
  initAnthology();
  initMessageGenerator();
  initLetter();
  initSurprisesAndClosing();
  initNavigationAndScroll();
  initDesktopCursor();
})();

// PATootie's Birthday Universe
// 8 JPEG Photos + 2 Videos

const memories = [
  {
    title: "One of My Favourite Moments",
    tag: "THE MOMENT",
    image: "assets/memory-1.jpeg",
    note: "Some moments stay with you without even trying. Aapko shayad ye moment yaad ho, but it stayed with me. ♡"
  },
  {
    title: "A Little Happiness",
    tag: "THE LITTLE THING",
    image: "assets/memory-2.jpeg",
    note: "Aapke saath simple moments bhi special ban jaate hain. I wish I could pause time here and live this moment a little longer."
  },
  {
    title: "My Kind of Crazy",
    tag: "THE FEELING",
    image: "assets/memory-3.jpeg",
    note: "Just two people being their completely silly selves. No perfect setup, no grand occasion, bas hum dono aur apni little madness. 😂"
  },
  {
    title: "A Moment to Remember",
    tag: "THE DAY",
    image: "assets/memory-4.jpeg",
    note: "I wish I could pause some moments and live them again. Ye bhi unhi moments mein se ek hai."
  },
  {
    title: "The Smile I Love",
    tag: "THE SMILE",
    image: "assets/memory-5.jpeg",
    note: "Aapki smile ka effect thoda zyada hi dangerous hai! Some pictures hold more than a thousand words. ❤️"
  },
  {
    title: "Our Little World",
    tag: "THE US",
    image: "assets/memory-6.jpeg",
    note: "Not perfect, not ordinary, just beautifully ours. I love that we get to make memories in our own little way."
  },
  {
    title: "A Favourite Chapter",
    tag: "THE MAGIC",
    image: "assets/memory-7.jpeg",
    note: "Every picture has a story, and every story has a little piece of my heart. This one will always be special."
  },
  {
    title: "More to Come",
    tag: "THE NEXT CHAPTER",
    image: "assets/memory-8.jpeg",
    note: "This is just a beginning. Abhi toh so many more memories, random dates and silly moments are waiting for us. ♡"
  }
];

const letters = {
  miss: {
    title: "When you miss me",
    text: "Close your eyes for a second and imagine the biggest hug. Kaash abhi aapke paas hoti aur ek tight sa cuddle de paati. Until our next hug, keep this little one with you. I miss you, Patootie. ♡"
  },
  low: {
    title: "When the day feels heavy",
    text: "You don't have to have everything figured out today. Kabhi-kabhi bas thoda rest karna bhi zaroori hota hai. Take a breath, be kind to yourself and remember, I believe in you. Aap kar sakte hain. ❤️"
  },
  smile: {
    title: "A reason to smile",
    text: "This is your reminder that you are someone's favourite notification, someone's happy thought and someone's very special person. Ab please ek cute si smile kar dijiye. It looks good on you. ♡"
  }
};

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalKicker = document.getElementById("modalKicker");

// Memory notes show the same photo inside the popup when that photo exists.
const modalMemoryImage = document.getElementById("modalMemoryImage");

function openModal(title, body, kicker = "A LITTLE NOTE", imageSrc = null) {
  if (!modal) return;

  modalTitle.textContent = title;
  modalBody.textContent = body;
  modalKicker.textContent = kicker;
  if (modalMemoryImage) {
    if (imageSrc) {
      modalMemoryImage.src = imageSrc;
      modalMemoryImage.alt = title;
      modalMemoryImage.hidden = false;
    } else {
      modalMemoryImage.removeAttribute("src");
      modalMemoryImage.alt = "";
      modalMemoryImage.hidden = true;
    }
  }


  if (modalActionBtn) {
    modalActionBtn.textContent = "Keep this close ♡";
    modalActionBtn.removeAttribute("data-close");
    modalActionBtn.onclick = closeModal;
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// Close only while the element is explicitly marked as a close control.
// The star reveal button temporarily removes data-close; this guard prevents
// the old listener from closing the modal immediately after revealing text.
document.querySelectorAll("[data-close]").forEach(el =>
  el.addEventListener("click", event => {
    if (el.hasAttribute("data-close")) closeModal();
  })
);

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});



// MEMORY JOURNAL — automatically creates all 8 cards
const memoryGrid = document.getElementById("memoryGrid");

if (memoryGrid) {
  memoryGrid.innerHTML = "";

  memories.forEach(item => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";

    card.innerHTML = `
      <div class="memory-image placeholder-image">
        <span>✧</span>
        <small>LOADING MEMORY</small>
      </div>
      <div class="memory-caption">
        <span></span>
        <strong></strong>
      </div>
    `;

    const imageBox = card.querySelector(".memory-image");
    const img = new Image();

    img.onload = () => {
      imageBox.innerHTML = "";
      imageBox.appendChild(img);
      imageBox.classList.remove("placeholder-image");
    };

    img.onerror = () => {
      imageBox.innerHTML = "<span>♡</span><small>PHOTO PLACEHOLDER</small>";
      imageBox.classList.add("placeholder-image");
    };

    img.src = item.image;
    img.alt = item.title;

    card.querySelector(".memory-caption span").textContent = item.tag;
    card.querySelector(".memory-caption strong").textContent = item.title;

    card.addEventListener("click", () => {
      const photoIsReady = img.complete && img.naturalWidth > 0;
      const note = photoIsReady
        ? item.note
        : `${item.note} (Your photo is not added yet, so this is a photo-free preview.)`;
      openModal(
        item.title,
        note,
        "A MEMORY FROM OUR JOURNAL",
        photoIsReady ? item.image : null
      );
    });

    memoryGrid.appendChild(card);
  });
}

// STAR MESSAGES — clicking a blinking star reveals its message directly.
const messageReveal = document.getElementById("messageReveal");
document.querySelectorAll(".star-choice").forEach((star, index) => {
  star.setAttribute("aria-label", `Reveal star message ${index + 1}`);
  star.addEventListener("click", () => {
    if (!messageReveal) return;
    messageReveal.textContent = star.dataset.message || "Aap meri favourite person hain. I love you! ♡";
    messageReveal.classList.add("is-revealed");
    document.querySelectorAll(".star-choice").forEach(item => item.classList.remove("selected"));
    star.classList.add("selected");
  });
});

// OPEN WHEN LETTERS
document.querySelectorAll(".envelope").forEach(btn => {
  btn.addEventListener("click", () => {
    const letter = letters[btn.dataset.letter];
    if (letter) openModal(letter.title, letter.text, "OPEN WHEN…");
  });
});

// FIRST VIDEO

// --- Story page navigation ---
const storyPages = [...document.querySelectorAll("[data-story-page]")];
let currentStoryPage = 1;

function showStoryPage(pageNumber) {
  if (!storyPages.length) return;
  if (pageNumber > storyPages.length) pageNumber = 1;
  if (pageNumber < 1) pageNumber = 1;
  currentStoryPage = pageNumber;

  storyPages.forEach((page, index) => {
    const isActive = index === pageNumber - 1;
    page.classList.toggle("active", isActive);
    page.setAttribute("aria-hidden", String(!isActive));
  });

  const fill = document.getElementById("storyProgressFill");
  if (fill) fill.style.width = `${(pageNumber / storyPages.length) * 100}%`;

  document.querySelectorAll(".page-counter").forEach(counter => {
    counter.innerHTML = `PAGE ${String(pageNumber).padStart(2, "0")} <i>/</i> ${String(storyPages.length).padStart(2, "0")}`;
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", `#page-${pageNumber}`);
}

document.getElementById("enterBtn")?.addEventListener("click", () => {
  document.getElementById("note")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll("[data-page-next]").forEach(button => {
  button.addEventListener("click", () => showStoryPage(currentStoryPage + 1));
});
document.querySelectorAll("[data-page-back]").forEach(button => {
  button.addEventListener("click", () => showStoryPage(currentStoryPage - 1));
});

// --- Real sung Happy Birthday recording (female voice) ---
(() => {
  const button = document.getElementById("birthdayMusicToggle");
  const audio = document.getElementById("birthdaySong");
  if (!button || !audio) return;

  let playing = false;
  const updateButton = () => {
    button.setAttribute("aria-pressed", String(playing));
    button.innerHTML = playing
      ? 'Ⅱ <span>Pause birthday song</span>'
      : '🎂 <span>Play birthday song</span>';
  };

  const startMusic = async () => {
    try {
      await audio.play();
      playing = true;
    } catch (_) {
      // Browsers may block sound until the visitor interacts with the page.
      playing = false;
    }
    updateButton();
  };

  button.addEventListener("click", async () => {
    if (playing || !audio.paused) {
      audio.pause();
      playing = false;
      updateButton();
      return;
    }
    await startMusic();
  });

  // Try immediately; if autoplay is blocked, the first welcome-button tap starts it.
  startMusic();
  document.getElementById("enterBtn")?.addEventListener("click", () => {
    if (audio.paused) startMusic();
  });

  audio.addEventListener("play", () => { playing = true; updateButton(); });
  audio.addEventListener("pause", () => { playing = false; updateButton(); });
  audio.addEventListener("ended", () => { playing = false; updateButton(); });
  audio.addEventListener("error", () => { playing = false; updateButton(); });
  updateButton();
})();

document.getElementById("surpriseBtn")?.addEventListener("click", () => {
  openModal(
    "One last thing, my Patootie…",
    "Agar mujhe aapse judi ek wish maangne ka chance mile, toh I would ask for more memories with you. More random dates, more late-night conversations, more silly fights, more making up, more hugs and obviously more kisses. 🤭 I don't need every moment to be perfect. Bas usmein aapka saath ho, toh everything feels a little more beautiful. Thank you for being a part of my little world, for all the smiles, the madness and the memories. I hope it has plenty of beautiful chapters waiting for us. Happy Birthday once again, my favourite troublemaker! Stay happy, stay healthy, keep smiling and never stop being YOU. Aap mere liye hamesha my cute little Patootie rahenge. I LOVE YOU, Patootie. ♡",
    "THE LAST LITTLE SECRET"
  );
});

// REVEAL ANIMATIONS
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => {
    el.classList.add("visible");
  });
}


const giftButton = document.getElementById("openGift");
const giftSection = document.getElementById("giftSection");
const surprisesSection = document.getElementById("surprisesSection");

const revealPanel = document.getElementById("revealPanel");
const revealDecoration = document.getElementById("revealDecoration");
const revealEyebrow = document.getElementById("revealEyebrow");
const revealTitle = document.getElementById("revealTitle");
const revealText = document.getElementById("revealText");
const closeReveal = document.getElementById("closeReveal");
const finalNote = document.getElementById("finalNote");

const surprises = [
  {
    decoration: "💌",
    eyebrow: "A BIRTHDAY WISH",
    title: "Your Special Day",
    text: "Happy birthday!🫂❤️ I hope this new chapter brings you endless happines and beautiful memories and everything your heart everrrr wished for."
  },
  {
    decoration: "🌹",
    eyebrow: "A LITTLE MESSAGE",
    title: "Something I Want You to Know",
    text: "Out of all the people in this world im so glad I get to share my world with you. You mean more to me than words can explain."
  },
  {
    decoration: "🎁",
    eyebrow: "A VIRTUAL GIFT",
    title: "A Gift From Me to You",
    text: "Imagine this little gift box filled with hugs, kisses, flowers, foot massagessss, giving me back scratches:) and all the little things that make you smile. All yours."
  },
  {
    decoration: "❤️",
    eyebrow: "ONE LAST THING",
    title: "My Favourite Person",
    text: "If I could choose all over again I wouldd still choose you today or tomorrow and in all the little moments in between."
  }
];

const surpriseCards = document.querySelectorAll(".surprise-card");
const revealedSurprises = new Set();

giftButton.addEventListener("click", () => {
  giftSection.classList.add("hidden");
  surprisesSection.classList.remove("hidden");

  surprisesSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

surpriseCards.forEach((card) => {
  card.addEventListener("click", () => {
    const index = Number(card.dataset.surprise);
    const surprise = surprises[index];

    if (!surprise) return;

    revealDecoration.textContent = surprise.decoration;
    revealEyebrow.textContent = surprise.eyebrow;
    revealTitle.textContent = surprise.title;
    revealText.textContent = surprise.text;

    revealPanel.classList.remove("hidden");

    card.classList.add("revealed");
    card.querySelector(".surprise-status").textContent = "Opened ✓";

    revealedSurprises.add(index);

    revealPanel.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    if (revealedSurprises.size === surprises.length) {
      finalNote.classList.remove("hidden");
    }
  });
});

closeReveal.addEventListener("click", () => {
  revealPanel.classList.add("hidden");
});


// Falling rose petals
const petalLayer = document.getElementById("petalLayer");
const petalSymbols = ["✿", "❀", "✽"];

function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = petalSymbols[
    Math.floor(Math.random() * petalSymbols.length)
  ];

  petal.style.left = Math.random() * 100 + "%";
  petal.style.fontSize = (10 + Math.random() * 12) + "px";
  petal.style.animationDuration = (9 + Math.random() * 7) + "s";

  petalLayer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 17000);
}

createPetal();
setInterval(createPetal, 3300);


// Shared music
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

const MUSIC_POSITION = "birthdayMusicPosition";
const MUSIC_PLAYING = "birthdayMusicPlaying";

function updateMusicLabel() {
  musicLabel.textContent = music.paused ? "Play music" : "Pause music";
  musicButton.setAttribute("aria-pressed", String(!music.paused));
}

music.addEventListener("loadedmetadata", async () => {
  const savedPosition = Number(sessionStorage.getItem(MUSIC_POSITION));

  if (Number.isFinite(savedPosition) && savedPosition > 0) {
    music.currentTime = savedPosition % music.duration;
  }

  if (sessionStorage.getItem(MUSIC_PLAYING) === "true") {
    try {
      await music.play();
    } catch {
      // The browser may require a tap to resume.
    }
  }

  updateMusicLabel();
}, { once: true });

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      sessionStorage.setItem(MUSIC_PLAYING, "true");
    } catch {
      musicLabel.textContent = "Tap to play";
    }
  } else {
    music.pause();
    sessionStorage.setItem(MUSIC_PLAYING, "false");
  }

  updateMusicLabel();
});

window.addEventListener("pagehide", () => {
  sessionStorage.setItem(MUSIC_POSITION, String(music.currentTime));
  sessionStorage.setItem(MUSIC_PLAYING, String(!music.paused));
});

updateMusicLabel();

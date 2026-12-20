
/* REASON CARDS */

const reasonCards = document.querySelectorAll(".reason-card");
const revealCounter = document.getElementById("revealCounter");

let revealedCount = 0;

reasonCards.forEach(card => {
  card.addEventListener("click", () => {
    const alreadyRevealed = card.classList.contains("revealed");

    card.classList.toggle("revealed");
    card.setAttribute("aria-expanded", String(!alreadyRevealed));

    revealedCount += alreadyRevealed ? -1 : 1;

    revealCounter.textContent =
      `${revealedCount} of ${reasonCards.length} little reasons discovered`;
  });
});


/* SHARED MUSIC PLAYER */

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


/* FALLING PETALS */

const petalLayer = document.querySelector(".petal-layer");

function makePetal() {
  const petal = document.createElement("span");

  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "❀";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.fontSize = `${10 + Math.random() * 8}px`;
  petal.style.setProperty("--drift", `${-70 + Math.random() * 140}px`);
  petal.style.animationDuration = `${12 + Math.random() * 9}s`;

  petalLayer.appendChild(petal);

  petal.addEventListener("animationend", () => petal.remove());
}

for (let i = 0; i < 5; i++) {
  setTimeout(makePetal, i * 1700);
}

setInterval(makePetal, 3300);

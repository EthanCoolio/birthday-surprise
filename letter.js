
const preview = document.getElementById("letterPreview");
const letterPaper = document.getElementById("letterPaper");
const openButton = document.getElementById("openLetter");
const closeButton = document.getElementById("closeLetter");

openButton.addEventListener("click", () => {
  preview.style.opacity = "0";
  preview.style.transform = "translateY(-15px)";

  setTimeout(() => {
    preview.style.display = "none";
    letterPaper.classList.add("visible");
    letterPaper.setAttribute("aria-hidden", "false");

    letterPaper.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 450);
});

closeButton.addEventListener("click", () => {
  letterPaper.classList.remove("visible");
  letterPaper.setAttribute("aria-hidden", "true");

  setTimeout(() => {
    letterPaper.style.display = "none";
    preview.style.display = "block";
    preview.style.opacity = "0";
    preview.style.transform = "translateY(15px)";

    requestAnimationFrame(() => {
      preview.style.opacity = "1";
      preview.style.transform = "translateY(0)";
    });

    preview.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 500);
});

// Falling petals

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


/* SHARED MUSIC PLAYER */

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

const MUSIC_POSITION = "birthdayMusicPosition";
const MUSIC_PLAYING = "birthdayMusicPlaying";

function updateMusicLabel() {
  if (!music || !musicLabel) return;

  musicLabel.textContent = music.paused ? "Play music" : "Pause music";
  musicButton?.setAttribute("aria-pressed", String(!music.paused));
}

// Restore the previous music position
music.addEventListener("loadedmetadata", async () => {
  const savedPosition = Number(sessionStorage.getItem(MUSIC_POSITION));

  if (Number.isFinite(savedPosition) && savedPosition > 0) {
    music.currentTime = savedPosition % music.duration;
  }

  if (sessionStorage.getItem(MUSIC_PLAYING) === "true") {
    try {
      await music.play();
    } catch {
      // The browser may require another tap to resume audio.
    }
  }

  updateMusicLabel();
}, { once: true });

// Play or pause when the button is tapped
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

// Save position when moving to another page
window.addEventListener("pagehide", () => {
  sessionStorage.setItem(MUSIC_POSITION, String(music.currentTime));
  sessionStorage.setItem(
    MUSIC_PLAYING,
    String(!music.paused)
  );
});

updateMusicLabel();

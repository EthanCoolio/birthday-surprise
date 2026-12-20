const memories = [
  { src: "assets/01-panda.jpg", caption: "The cutest kind of chaos." },
  { src: "assets/02-flowers.jpg", caption: "A girl who makes flowers look even prettier.You sommer the flower" },
  { src: "assets/04-love-mural.jpg", caption: "Artsy youve always been." },
  { src: "assets/05-teddy-bears.jpg", caption: "Cuteness overload." },
  { src: "assets/06-thumbs-up.jpg", caption: "That face and that attitude. 😂" },
  { src: "assets/07-together-selfie.jpg", caption: "Just us being us." },
  { src: "assets/08-kiss.jpg", caption: "Imagine im completeting that heart with my hand." },
  { src: "assets/09-silly-selfie.jpg", caption: "Kisses." },
  { src: "assets/10-outdoor-selfie.jpg", caption: "CUUUUUUUTTTTEEEEE." },
  { src: "assets/11-sky-selfie-one.jpg", caption: "Striking a poseee." },
  { src: "assets/12-sky-selfie-two.jpg", caption: "i dont know but i like this photo" },
  { src: "assets/13-sky-selfie-three.jpg", caption: "More memories still to come." }
];

const grid = document.getElementById("photoGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
let activePhoto = 0;

memories.forEach((memory, index) => {
  const button = document.createElement("button");
  button.className = "memory-card";
  button.type = "button";
  button.setAttribute("aria-label", `Open photo: ${memory.caption}`);

  const image = document.createElement("img");
  image.src = memory.src;
  image.alt = memory.caption;
  image.loading = "lazy";

  const caption = document.createElement("span");
  caption.textContent = memory.caption;

  button.append(image, caption);
  button.addEventListener("click", () => openPhoto(index));
  grid.appendChild(button);
});

function openPhoto(index) {
  activePhoto = index;
  showPhoto();
  lightbox.showModal();
}
function showPhoto() {
  const memory = memories[activePhoto];
  lightboxImage.src = memory.src;
  lightboxImage.alt = memory.caption;
  lightboxCaption.textContent = memory.caption;
}
function changePhoto(direction) {
  activePhoto = (activePhoto + direction + memories.length) % memories.length;
  showPhoto();
}

document.getElementById("lightboxClose").addEventListener("click", () => lightbox.close());
document.getElementById("previousPhoto").addEventListener("click", () => changePhoto(-1));
document.getElementById("nextPhoto").addEventListener("click", () => changePhoto(1));
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});
document.addEventListener("keydown", event => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") changePhoto(-1);
  if (event.key === "ArrowRight") changePhoto(1);
});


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


// A small number of petals at a time, keeping the page calm rather than crowded.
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


const petalsContainer = document.getElementById("petalsContainer");
const surpriseButton = document.getElementById("surpriseButton");
const musicButton = document.getElementById("musicButton");
const backgroundMusic = document.getElementById("backgroundMusic");

const welcomeContainer = document.getElementById("welcomeContainer");
const revealContainer = document.getElementById("revealContainer");

const revealHeading = document.getElementById("revealHeading");
const revealMessage = document.getElementById("revealMessage");
const revealFooter = document.getElementById("revealFooter");

// PERSONAL DETAILS
// We'll personalise these later.

const herName = "Midgetjie";

// Falling rose petals
function createPetals() {
    for (let i = 0; i < 12; i++) {
        const petal = document.createElement("div");

        petal.classList.add("petal");
        petal.textContent = "✿";

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.animationDuration = (8 + Math.random() * 10) + "s";
        petal.style.animationDelay = Math.random() * 10 + "s";
        petal.style.fontSize = (10 + Math.random() * 10) + "px";

        petalsContainer.appendChild(petal);
    }
}

createPetals();

// Background music
let musicPlaying = false;

musicButton.addEventListener("click", async () => {
    if (!musicPlaying) {
        try {
            await backgroundMusic.play();
            musicPlaying = true;
            musicButton.textContent = "♫ Music: On";
        } catch (error) {
            musicButton.textContent = "♫ Try again";
        }
    } else {
        backgroundMusic.pause();
        musicPlaying = false;
        musicButton.textContent = "♫ Music: Off";
    }
});

// Mysterious reveal
surpriseButton.addEventListener("click", () => {

    // Prevent repeated clicks
    surpriseButton.disabled = true;

    // Fade out the welcome screen
    welcomeContainer.classList.add("screen-exit");

    setTimeout(() => {

        welcomeContainer.classList.add("hidden");

        // Display the reveal screen
        revealContainer.classList.remove("hidden");

        // Reveal her name
        revealHeading.textContent = `For you, ${herName} ❤️`;

        // Reveal the birthday message
        setTimeout(() => {
            revealMessage.textContent =
                "Today is all about celebrating you, the person who makes my world a little more beautiful.";

        }, 1200);

        // Final message
        setTimeout(() => {
            revealFooter.textContent = "Happy 22nd Birthday, my love. ♡";

        }, 3000);

    }, 700);

});

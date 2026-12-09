const images = [
  "assets/resources/image1.png",
  "assets/resources/image2.png",
  "assets/resources/image3.png"
];

const totalSquares = 6;
let currentIndex = 0;

const clueImage = document.getElementById("clue-image");
const gridOverlay = document.getElementById("grid-overlay");
const nextBtn = document.getElementById("next-btn");
const statusText = document.getElementById("status-text");

const idleMusic = document.getElementById("idle-music");

function loadRound(index) {
  nextBtn.style.display = "none";
  clueImage.src = images[index];
  statusText.textContent = `Catchphrase ${index + 1} of ${images.length} — Click squares to reveal`;

  gridOverlay.innerHTML = "";
  for (let i = 1; i <= totalSquares; i++) {
    const square = document.createElement("div");
    square.className = "square";
    square.textContent = i;

    square.addEventListener("click", () => {
      if (square.classList.contains("hidden")) return;
      square.classList.add("hidden");

      if (idleMusic.paused) {
        idleMusic.volume = 1.3;
        idleMusic.play();
      }

      document.addEventListener("click", () => {
        if (idleMusic.paused) {
            idleMusic.volume = 0.7;
            idleMusic.play();
        }
      }, { once: true });

      const remaining = document.querySelectorAll(".square:not(.hidden)").length;
      if (remaining === 0) {
        statusText.textContent = `Catchphrase ${index + 1} of ${images.length} — Revealed!`;
        showNextButton();
      }
    });

    gridOverlay.appendChild(square);
  }
}

function showNextButton() {
  if (currentIndex < images.length - 1) {
    nextBtn.innerHTML = "Next &rarr;";
  } else {
    nextBtn.innerHTML = "Play Again &#8635;";
  }
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  loadRound(currentIndex);
});

loadRound(currentIndex);

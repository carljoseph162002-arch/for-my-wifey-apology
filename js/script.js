// GET ALL SCREENS

const screens = document.querySelectorAll(".screen");


// BACKGROUND MUSIC

const backgroundMusic = document.getElementById("backgroundMusic");

backgroundMusic.volume = 0.25;


// SCREEN NAVIGATION

function showScreen(screenId) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  const selectedScreen = document.getElementById(screenId);

  if (selectedScreen) {
    selectedScreen.classList.add("active");
  }
}


// WELCOME SCREEN → QUESTION SCREEN

document.getElementById("continueBtn").addEventListener("click", () => {
  showScreen("question");

  // START APHRODITE
  backgroundMusic.play().catch(error => {
    console.log("Music playback needs user interaction:", error);
  });
});


// QUESTION → LOADING → OPENING → LETTER

const yesButton = document.getElementById("yesBtn");

yesButton.addEventListener("click", () => {
  yesButton.disabled = true;

  showScreen("loading");

  setTimeout(() => {
    showScreen("opening");

    setTimeout(() => {
      showScreen("letter");
      yesButton.disabled = false;
    }, 1800);

  }, 3200);
});


// LETTER → MEMORIES

document.getElementById("memoriesBtn").addEventListener("click", () => {
  showScreen("memories");
});


// MEMORIES → LETTER

document.getElementById("backToLetterBtn").addEventListener("click", () => {
  showScreen("letter");

  // PAUSE MUSIC WHEN RETURNING TO LETTER
  backgroundMusic.pause();
});


// SLIDESHOW ELEMENTS

const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("slideDots");
const memoryCount = document.getElementById("memoryCount");

let currentSlide = 0;


// CREATE SLIDE DOTS AUTOMATICALLY

slides.forEach((slide, index) => {
  const dot = document.createElement("button");

  dot.classList.add("dot");
  dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

  dot.addEventListener("click", () => {
    showSlide(index);
  });

  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll(".dot");


// SHOW SELECTED SLIDE

function showSlide(index) {
  if (slides.length === 0) return;

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
    dots[i].classList.toggle("active", i === currentSlide);
  });

  memoryCount.textContent =
    `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

  // PAUSE MUSIC ON SLIDE 16 (DANCING VIDEO)
  if (currentSlide === 15) {
    backgroundMusic.pause();
  }

  // KEEP MUSIC PAUSED ON SLIDE 17 (CAT MEME)
  else if (currentSlide === 16) {
    backgroundMusic.pause();
  }

  // RESUME MUSIC ON SLIDE 18 (PROMISE RING)
  else if (currentSlide === 17) {
    backgroundMusic.play().catch(error => {
      console.log("Music playback needs user interaction:", error);
    });
  }
}


// PREVIOUS PHOTO

document.getElementById("prevSlide").addEventListener("click", () => {
  showSlide(currentSlide - 1);
});


// NEXT PHOTO

document.getElementById("nextSlide").addEventListener("click", () => {
  showSlide(currentSlide + 1);
});


// INITIALIZE SLIDESHOW

showSlide(0);
// DOM Elements
const timerDisplay = document.getElementById("timer");
const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const plantImage = document.getElementById("plant");
const breakModal = document.getElementById("break-modal");
const closeModalButton = document.getElementById("close-modal");
const plantStages = ["vaso1.png", "vaso2.png", "vaso3.png", "vaso4.png"];

// create Audio objects for the start and finish sounds
const startSound = new Audio("ding.mp3");
const finishSound = new Audio("ding.mp3");

let timeLeft = 1500; // 25 minutes in seconds
let timerInterval;
const workDuration = 1500; // 25 minutes

// fx
function updateTimerDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

// update plant growth
function updatePlantGrowth() {
  const timePassed = workDuration - timeLeft;
  const percentage = (timePassed / workDuration) * 100;

  if (percentage >= 75) {
    plantImage.src = plantStages[3];
  } else if (percentage >= 50) {
    plantImage.src = plantStages[2];
  } else if (percentage >= 25) {
    plantImage.src = plantStages[1];
  } else {
    plantImage.src = plantStages[0];
  }
}

// show break modal
function showBreakModal() {
  breakModal.classList.remove("hidden");
}

// hide break modal and reset timer
function hideBreakModal() {
  breakModal.classList.add("hidden");
  // Automatically reset the timer for the next session
  resetTimer();
}

// start timer
function startTimer() {
  if (timerInterval) return;

  // Play the start sound
  startSound.play();
  [1, 3];

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    updatePlantGrowth();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      // Play the finish sound
      finishSound.play();
      [1, 3];
      showBreakModal();
    }
  }, 1000);
}

// pause timer
function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

// reset timer
function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timeLeft = workDuration;
  updateTimerDisplay();
  updatePlantGrowth();
}

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);
closeModalButton.addEventListener("click", hideBreakModal);

// Close modal when clicking outside of it
breakModal.addEventListener("click", (e) => {
  if (e.target === breakModal) {
    hideBreakModal();
  }
});

updateTimerDisplay();

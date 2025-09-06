// Select elements
const buttons = document.querySelectorAll(".btn");
const timeDisplay = document.getElementById("time-display");
const endTimeDisplay = document.getElementById("end-time");

let countdown; // to store the timer

// Function to start timer
function startTimer(seconds) {
  // Clear any existing timer
  clearInterval(countdown);

  const now = Date.now();
  const then = now + seconds * 1000;

  displayTimeLeft(seconds);
  displayEndTime(then);

  // Update every second
  countdown = setInterval(() => {
    const secondsLeft = Math.round((then - Date.now()) / 1000);

    if (secondsLeft < 0) {
      clearInterval(countdown);
      timeDisplay.textContent = "DONE! 🥚";
      return;
    }

    displayTimeLeft(secondsLeft);
  }, 1000);
}

// Function to display remaining time
function displayTimeLeft(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainderSeconds = seconds % 60;
  timeDisplay.textContent = `${minutes}:${remainderSeconds
    .toString()
    .padStart(2, "0")}`;
}

// Function to display end time
function displayEndTime(timestamp) {
  const end = new Date(timestamp);
  const hours = end.getHours();
  const minutes = end.getMinutes().toString().padStart(2, "0");
  endTimeDisplay.textContent = `Your eggs will be ready at ${hours}:${minutes}`;
}

// Add click events to all buttons
buttons.forEach((button) =>
  button.addEventListener("click", () => {
    const seconds = parseInt(button.dataset.time);
    startTimer(seconds);
  })
);

const buttons = document.querySelectorAll(".btn");
const timeDisplay = document.getElementById("time-display");
const endTimeDisplay = document.getElementById("end-time");
const alarmSound = document.getElementById("alarm-sound");

let countdown;
let activeOption = null; // track highlighted egg

function startTimer(seconds, optionDiv) {
  clearInterval(countdown);

  const now = Date.now();
  const then = now + seconds * 1000;

  displayTimeLeft(seconds);
  displayEndTime(then);

  // Remove previous highlight
  if (activeOption) activeOption.classList.remove("active");
  // Add highlight to current
  optionDiv.classList.add("active");
  activeOption = optionDiv;

  countdown = setInterval(() => {
    const secondsLeft = Math.round((then - Date.now()) / 1000);

    if (secondsLeft < 0) {
      clearInterval(countdown);
      timeDisplay.textContent = "DONE! 🥚";
      alarmSound.play();

      // remove highlight when done
      optionDiv.classList.remove("active");
      activeOption = null;
      return;
    }

    displayTimeLeft(secondsLeft);
  }, 1000);
}

function displayTimeLeft(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainderSeconds = seconds % 60;
  timeDisplay.textContent = `${minutes}:${remainderSeconds
    .toString()
    .padStart(2, "0")}`;
}

function displayEndTime(timestamp) {
  const end = new Date(timestamp);
  const hours = end.getHours();
  const minutes = end.getMinutes().toString().padStart(2, "0");
  endTimeDisplay.textContent = `Your eggs will be ready at ${hours}:${minutes}`;
}

buttons.forEach((button) =>
  button.addEventListener("click", (e) => {
    const seconds = parseInt(button.dataset.time);
    const optionDiv = e.target.closest(".egg-option"); // parent div of button
    startTimer(seconds, optionDiv);
  })
);

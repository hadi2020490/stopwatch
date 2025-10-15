let timer = document.getElementById("timer");
let startBtn = document.getElementById("startBtn");
let stopBtn = document.getElementById("stopBtn");
let resetBtn = document.getElementById("resetBtn");

let seconds = 0;
let minutes = 0;
let hours = 0;
let timerInterval;

function formatTime(time) {
  return time < 10 ? "0" + time : time;
}

function updateDisplay() {
  timer.textContent = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
}


startBtn.addEventListener("click", function() {
  if (timerInterval) return;

  timerInterval = setInterval(function() {
    seconds++;

    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }

    updateDisplay();
  }, 1000);
});

stopBtn.addEventListener("click", function() {
  clearInterval(timerInterval);
  timerInterval = null;
});

resetBtn.addEventListener("click", function() {
  clearInterval(timerInterval);
  timerInterval = null;
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
});

updateDisplay();

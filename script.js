const textDisplay = document.getElementById("text");
const input = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const progress = document.getElementById("progress");
const bestEl = document.getElementById("best");

let time = 60;
let timer;
let started = false;
let sampleText = "";

const texts = {
  easy: "This is a simple typing sentence.",
  medium: "Typing regularly improves your speed and accuracy.",
  hard: "Advanced algorithms and optimization techniques require deep understanding."
};

bestEl.innerText = localStorage.getItem("best") || 0;

/* Load text */
function loadText() {
  textDisplay.innerHTML = sampleText
    .split("")
    .map((char, i) => `<span class="${i === 0 ? 'current' : ''}">${char}</span>`)
    .join("");
}

/* Difficulty */
function setDifficulty() {
  const level = document.getElementById("difficulty").value;
  sampleText = texts[level];
  resetTest();
}

/* Typing logic */
input.addEventListener("input", () => {
  if (!started) {
    startTimer();
    started = true;
  }

  const chars = textDisplay.querySelectorAll("span");
  const typed = input.value.split("");

  let correct = 0;

  chars.forEach((span, index) => {
    const char = typed[index];

    span.classList.remove("current");

    if (char == null) {
      span.classList.remove("correct", "wrong");
    } 
    else if (char === span.innerText) {
      span.classList.add("correct");
      span.classList.remove("wrong");
      correct++;
    } 
    else {
      span.classList.add("wrong");
      span.classList.remove("correct");
    }

    if (index === typed.length) {
      span.classList.add("current");
    }
  });

  /* Accuracy */
  const accuracy = (correct / typed.length) * 100 || 0;
  accuracyEl.innerText = accuracy.toFixed(0);

  /* WPM */
  const words = input.value.trim().split(" ").length;
  const wpm = words * (60 / (60 - time || 1));
  wpmEl.innerText = wpm.toFixed(0);

  /* Progress */
  progress.style.width = (typed.length / sampleText.length) * 100 + "%";

  /* Complete */
  if (typed.length === sampleText.length) {
    clearInterval(timer);
    saveScore(parseInt(wpmEl.innerText));
    alert("Completed! 🎉");
  }
});

/* Timer */
function startTimer() {
  timer = setInterval(() => {
    time--;
    timeEl.innerText = time;

    if (time === 0) {
      clearInterval(timer);
      input.disabled = true;
      saveScore(parseInt(wpmEl.innerText));
    }
  }, 1000);
}

/* Reset */
function resetTest() {
  clearInterval(timer);
  time = 60;
  input.value = "";
  input.disabled = false;
  started = false;

  timeEl.innerText = time;
  wpmEl.innerText = 0;
  accuracyEl.innerText = 100;
  progress.style.width = "0%";

  loadText();
}

/* Save Score */
function saveScore(score) {
  let best = localStorage.getItem("best") || 0;
  if (score > best) {
    localStorage.setItem("best", score);
    bestEl.innerText = score;
  }
}

/* Theme */
function toggleTheme() {
  document.body.classList.toggle("light");
}

/* Init */
setDifficulty();
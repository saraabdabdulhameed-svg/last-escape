// ================== The Last Escape ==================

// 1) DATA: the 3 rooms. To change a puzzle, just edit this list.
const rooms = [
  {
    icon: "🕯️",
    title: "The Dungeon Cell",
    story: "Cold stone walls drip with water. A single candle flickers beside a rusted iron door. Scratched into the wall, a sequence of numbers glows faintly.",
    question: "What number comes next?  2, 4, 8, 16, ?",
    answer: "32",
    hint: "Each number is multiplied by 2."
  },
  {
    icon: "📚",
    title: "The Forgotten Library",
    story: "Dusty shelves tower above you. Somewhere in the silence, something is ticking. A faded note is pinned to the door of the next room.",
    question: "I have hands but cannot clap. What am I?",
    answer: "clock",
    hint: "You can use me to know the time."
  },
  {
    icon: "🎭",
    title: "The Velvet Theater",
    story: "Crimson curtains hang in the dark. On the stage, an old instrument waits under a single spotlight. The final exit is just behind it.",
    question: "What has keys but cannot open locks?",
    answer: "piano",
    hint: "You can play music using it."
  }
];

// 2) VARIABLES: the game state
let currentRoom = 0;      // 0, 1 or 2
let solved = false;       // did the player solve the current room?
let seconds = 0;          // time passed
let timerId = null;       // the id of the timer, so we can stop it later

// 3) ELEMENTS from the page
const scene = document.getElementById("scene");
const welcomeScreen = document.getElementById("welcome-screen");
const gameScreen = document.getElementById("game-screen");
const winScreen = document.getElementById("win-screen");

const roomNumber = document.getElementById("room-number");
const timerText = document.getElementById("timer");
const progressFill = document.getElementById("progress-fill");
const roomIcon = document.getElementById("room-icon");
const roomTitle = document.getElementById("room-title");
const roomStory = document.getElementById("room-story");
const roomQuestion = document.getElementById("room-question");

const answerForm = document.getElementById("answer-form");
const answerInput = document.getElementById("answer-input");
const submitBtn = document.getElementById("submit-btn");
const hintBtn = document.getElementById("hint-btn");
const hintBox = document.getElementById("hint-box");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const finalTime = document.getElementById("final-time");

// 4) FUNCTIONS

// Turn seconds into mm:ss
function formatTime(total) {
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return m + ":" + s;
}

// Show one screen and hide the other two
function showScreen(screen) {
  welcomeScreen.classList.add("hidden");
  gameScreen.classList.add("hidden");
  winScreen.classList.add("hidden");
  screen.classList.remove("hidden");
}

// Load the current room into the page
function loadRoom() {
  const room = rooms[currentRoom];
  solved = false;

  scene.className = "scene room-" + currentRoom;   // changes the background and colors
  roomNumber.textContent = "ROOM " + (currentRoom + 1) + " OF " + rooms.length;
  progressFill.style.width = (currentRoom / rooms.length) * 100 + "%";
  roomIcon.textContent = room.icon;
  roomTitle.textContent = room.title;
  roomStory.textContent = room.story;
  roomQuestion.textContent = room.question;

  answerInput.value = "";
  answerInput.disabled = false;
  submitBtn.disabled = false;
  hintBtn.disabled = false;
  hintBox.classList.add("hidden");
  feedback.classList.add("hidden");
  nextBtn.classList.add("hidden");
  nextBtn.textContent = currentRoom === rooms.length - 1 ? "Open the Final Door" : "Next Room →";
  answerInput.focus();
}

// Start (or restart) the game
function startGame() {
  currentRoom = 0;
  seconds = 0;
  timerText.textContent = formatTime(seconds);

  clearInterval(timerId);                 // make sure only one timer runs
  timerId = setInterval(function () {
    seconds++;
    timerText.textContent = formatTime(seconds);
  }, 1000);

  showScreen(gameScreen);
  loadRoom();
}

// Show a message under the form ("good" or "bad")
function showFeedback(type, text) {
  feedback.textContent = text;
  feedback.className = "msg " + type;
  void feedback.offsetWidth;              // lets the shake animation play again
}

// Check the answer
function checkAnswer(event) {
  event.preventDefault();                 // stop the form from reloading the page
  if (solved) return;

  // lowercase + remove extra spaces + remove a leading "a " / "the "
  const typed = answerInput.value
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/^(a|an|the) /, "");

  if (typed === rooms[currentRoom].answer) {
    solved = true;
    showFeedback("good", currentRoom === rooms.length - 1
      ? "Correct! The final lock clicks open…"
      : "Correct! You hear a lock click open. The way forward is clear.");
    progressFill.style.width = ((currentRoom + 1) / rooms.length) * 100 + "%";
    answerInput.disabled = true;
    submitBtn.disabled = true;
    hintBtn.disabled = true;
    nextBtn.classList.remove("hidden");   // the next room unlocks only now
  } else {
    showFeedback("bad", "Not quite. Read the clue again and think about it differently. Try the hint if you’re stuck.");
  }
}

// Show the hint
function showHint() {
  hintBox.textContent = "💡 " + rooms[currentRoom].hint;
  hintBox.classList.remove("hidden");
}

// Go to the next room, or win
function nextRoom() {
  if (currentRoom < rooms.length - 1) {
    currentRoom++;
    loadRoom();
  } else {
    clearInterval(timerId);               // stop the timer
    finalTime.textContent = formatTime(seconds);
    scene.className = "scene win";
    showScreen(winScreen);
  }
}

// 5) EVENTS: connect the buttons to the functions
document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("play-again-btn").addEventListener("click", startGame);
answerForm.addEventListener("submit", checkAnswer);
hintBtn.addEventListener("click", showHint);
nextBtn.addEventListener("click", nextRoom);

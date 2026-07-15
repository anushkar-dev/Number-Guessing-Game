// ===============================
// Number Guessing Game
// ===============================

// Random Number
let randomNumber = 0;

// Score
let score = 10;

// ===============================
// HTML Elements
// ===============================

const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessBtn");
const message = document.getElementById("message");
const scoreText = document.getElementById("score");
const restartButton = document.getElementById("restartBtn");

// ===============================
// Generate Random Number
// ===============================

randomNumber = Math.floor(Math.random() * 100) + 1;
console.log(randomNumber);

// ===============================
// Check Guess Function
// ===============================

function checkGuess() {
  let userGuess = Number(guessInput.value);

  // Empty Input
  if (guessInput.value === "") {
    message.textContent = "⚠ Please enter a number.";
    return;
  }

  // Invalid Number
  if (userGuess < 1 || userGuess > 100) {
    message.textContent = "⚠ Enter a number between 1 and 100.";
    return;
  }

  // Correct Guess
  if (userGuess === randomNumber) {
    message.textContent = "🎉 Congratulations! You guessed it!";

    guessButton.disabled = true;
    guessInput.disabled = true;

    return;
  }

  // Too High
  if (userGuess > randomNumber) {
    score--;

    scoreText.textContent = score;

    message.textContent = "📈 Too High! Try a smaller number.";
  }

  // Too Low
  else {
    score--;

    scoreText.textContent = score;

    message.textContent = "📉 Too Low! Try a bigger number.";
  }

  // Game Over
  if (score === 0) {
    message.textContent =
      "💀 Game Over! The correct number was " + randomNumber;

    guessButton.disabled = true;
    guessInput.disabled = true;
  }
}

// ===============================
// Guess Button Event
// ===============================

guessButton.addEventListener("click", checkGuess);

// ===============================
// Restart Game Function
// ===============================

function restartGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;

  score = 10;

  scoreText.textContent = score;

  guessInput.value = "";

  message.textContent = "🤔 Start Guessing...";

  guessInput.disabled = false;
  guessButton.disabled = false;

  console.log(randomNumber);
}

// ===============================
// Restart Button Event
// ===============================

restartButton.addEventListener("click", restartGame);

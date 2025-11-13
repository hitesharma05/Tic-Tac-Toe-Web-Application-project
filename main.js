const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const playerScoreText = document.getElementById("playerScore");
const aiScoreText = document.getElementById("aiScore");

const moveSound = document.getElementById("moveSound");
const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let activeIndex = 0;
let running = true;
let playerScore = 0;
let aiScore = 0;

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

document.addEventListener("keydown", handleKey);
cells.forEach(c => c.addEventListener("click", () => cellClicked(c.dataset.index)));
resetBtn.addEventListener("click", resetGame);

updateActiveCell();

function handleKey(e) {
  if (!running) return;

  if (e.key === "ArrowRight" && activeIndex % 3 < 2) activeIndex++;
  else if (e.key === "ArrowLeft" && activeIndex % 3 > 0) activeIndex--;
  else if (e.key === "ArrowUp" && activeIndex >= 3) activeIndex -= 3;
  else if (e.key === "ArrowDown" && activeIndex <= 5) activeIndex += 3;
  else if (e.key === "Enter" || e.key === " ") {
    cellClicked(activeIndex);
    return;
  }
  updateActiveCell();
}

function updateActiveCell() {
  cells.forEach(c => c.classList.remove("active"));
  cells[activeIndex].classList.add("active");
}

function cellClicked(index) {
  index = Number(index);
  if (board[index] !== "" || !running || currentPlayer !== "X") return;

  makeMove(index, "X");
  moveSound.play();
  checkWinner();

  if (running) {
    statusText.textContent = "AI Thinking...";
    setTimeout(aiMove, 600);
  }
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
  cells[index].classList.add(player);
}

function aiMove() {
  const empty = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
  if (empty.length === 0) return;
  const move = empty[Math.floor(Math.random() * empty.length)];
  makeMove(move, "O");
  moveSound.play();
  checkWinner();
}

function checkWinner() {
  let winner = null;
  for (let [a,b,c] of winPatterns) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) winner = board[a];
  }

  if (winner) {
    if (winner === "X") {
      playerScore++;
      winSound.play();
      statusText.textContent = "🎉 You Win!";
    } else {
      aiScore++;
      loseSound.play();
      statusText.textContent = "🤖 AI Wins!";
    }
    updateScores();
    running = false;
  } else if (!board.includes("")) {
    statusText.textContent = "😃 Draw!";
    running = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    if (currentPlayer === "X") statusText.textContent = "Your Turn (X)";
  }
}

function updateScores() {
  playerScoreText.textContent = `You: ${playerScore}`;
  aiScoreText.textContent = `AI: ${aiScore}`;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(c => {
    c.textContent = "";
    c.classList.remove("X", "O");
  });
  currentPlayer = "X";
  running = true;
  statusText.textContent = "Your Turn (X)";
  activeIndex = 0;
  updateActiveCell();
}

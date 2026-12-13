import { getResult, bestMove } from "./logic.js";

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const modeEl = document.getElementById("mode");
const restartEl = document.getElementById("restart");
const scoreEls = {
  X: document.getElementById("score-x"),
  O: document.getElementById("score-o"),
  draw: document.getElementById("score-d"),
};

const scores = { X: 0, O: 0, draw: 0 };
let board;
let turn;
let over;

const cells = Array.from({ length: 9 }, (_, i) => {
  const cell = document.createElement("button");
  cell.type = "button";
  cell.className = "cell";
  cell.setAttribute("aria-label", `Square ${i + 1}, empty`);
  cell.addEventListener("click", () => play(i));
  boardEl.appendChild(cell);
  return cell;
});

function newGame() {
  try {
    const savedScores = localStorage.getItem("scores")

    if (savedScores !== null) {
      const savedScoresParsed = JSON.parse(savedScores)

      if (typeof savedScoresParsed !== "object" || 
          typeof savedScoresParsed.O !== "number" || 
          typeof savedScoresParsed.X !== "number" || 
          typeof savedScoresParsed.draw !== "number" ||
          !isFinite(savedScoresParsed.O) ||
          !isFinite(savedScoresParsed.X) ||
          !isFinite(savedScoresParsed.draw)) return;

      scores.O = savedScoresParsed.O
      scores.X = savedScoresParsed.X
      scores.draw = savedScoresParsed.draw
    }

  } catch (err) {}
  
  board = Array(9).fill(null);
  turn = "X";
  over = false;
  render();
}

function play(i) {
  if (over || board[i]) return;
  if (modeEl.value === "ai" && turn === "O") return;
  place(i);
  if (!over && modeEl.value === "ai") {
    setTimeout(() => place(bestMove(board, "O")), 250);
  }
}

function place(i) {
  board[i] = turn;
  const result = getResult(board);
  if (result) {
    over = true;
    scores[result === "draw" ? "draw" : result.winner]++;
    
    try {
      localStorage.setItem("scores", JSON.stringify(scores))
    } catch (err) {}

  } else {
    turn = turn === "X" ? "O" : "X";
  }
  render(result);
}

function render(result = null) {
  cells.forEach((cell, i) => {
    const mark = board[i] ?? "";
    cell.textContent = mark;
    cell.className = "cell" + (mark ? ` ${mark.toLowerCase()}` : "");
    cell.disabled = over || Boolean(mark);
    cell.setAttribute("aria-label", `Square ${i + 1}, ${mark || "empty"}`);
  });

  if (result && result !== "draw") {
    result.line.forEach((i) => cells[i].classList.add("win"));
    statusEl.textContent = `${result.winner} wins!`;
  } else if (result === "draw") {
    statusEl.textContent = "It's a draw.";
  } else {
    statusEl.textContent = `${turn}'s turn`;
  }

  scoreEls.X.textContent = scores.X;
  scoreEls.O.textContent = scores.O;
  scoreEls.draw.textContent = scores.draw;
}

restartEl.addEventListener("click", newGame);
modeEl.addEventListener("change", newGame);

newGame();

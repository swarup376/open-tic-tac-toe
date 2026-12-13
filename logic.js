// Pure game logic: no DOM, so it can be unit-tested with Node.

export const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

/** Returns { winner: "X" | "O", line: number[] }, "draw", or null if the game is still on. */
export function getResult(board) {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return board.every(Boolean) ? "draw" : null;
}

/** Sets every counter in a score object (e.g. { X, O, draw }) back to 0, in place. */
export function resetScores(scores) {
  for (const key of Object.keys(scores)) scores[key] = 0;
  return scores;
}

/** Best move for `player` using minimax; the computer never loses. */
export function bestMove(board, player) {
  const opponent = player === "X" ? "O" : "X";

  function score(b, turn, depth) {
    const result = getResult(b);
    if (result === "draw") return 0;
    if (result) return result.winner === player ? 10 - depth : depth - 10;

    let best = turn === player ? -Infinity : Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i]) continue;
      b[i] = turn;
      const s = score(b, turn === "X" ? "O" : "X", depth + 1);
      b[i] = null;
      best = turn === player ? Math.max(best, s) : Math.min(best, s);
    }
    return best;
  }

  let move = -1;
  let bestScore = -Infinity;
  const copy = [...board];
  for (let i = 0; i < 9; i++) {
    if (copy[i]) continue;
    copy[i] = player;
    const s = score(copy, opponent, 1);
    copy[i] = null;
    if (s > bestScore) {
      bestScore = s;
      move = i;
    }
  }
  return move;
}

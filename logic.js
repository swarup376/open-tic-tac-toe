// Pure game logic: no DOM, so it can be unit-tested with Node.

/**
 * Every winning line on a `size`×`size` board with `winLength` in a row:
 * rows first, then columns, then the two long diagonals. For a 3×3 board the
 * order and the contents are the ones the 3×3 game always used.
 */
export function buildLines(size, winLength = size) {
  const lines = [];

  for (let row = 0; row < size; row++) {
    for (let start = 0; start + winLength <= size; start++) {
      lines.push(Array.from({ length: winLength }, (_, k) => row * size + start + k));
    }
  }
  for (let col = 0; col < size; col++) {
    for (let start = 0; start + winLength <= size; start++) {
      lines.push(Array.from({ length: winLength }, (_, k) => (start + k) * size + col));
    }
  }
  if (winLength <= size) {
    lines.push(Array.from({ length: winLength }, (_, k) => k * size + k));
    lines.push(Array.from({ length: winLength }, (_, k) => k * size + (size - 1 - k)));
  }

  return lines;
}

export const LINES = buildLines(3, 3);
export const LINES_4 = buildLines(4, 4);

/** Returns { winner: "X" | "O", line: number[] }, "draw", or null if the game is still on. */
export function getResult(board, lines = LINES) {
  for (const line of lines) {
    const first = board[line[0]];
    if (!first) continue;
    if (line.every((cell) => board[cell] === first)) {
      return { winner: first, line };
    }
  }
  return board.every(Boolean) ? "draw" : null;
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

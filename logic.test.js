// Run with: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { getResult, bestMove, resetScores } from "./logic.js";

const _ = null;

test("detects a row win", () => {
  const r = getResult(["X", "X", "X", _, "O", _, "O", _, _]);
  assert.deepEqual(r, { winner: "X", line: [0, 1, 2] });
});

test("detects a diagonal win", () => {
  const r = getResult(["O", "X", "X", _, "O", _, "X", _, "O"]);
  assert.equal(r.winner, "O");
});

test("detects a draw", () => {
  assert.equal(getResult(["X", "O", "X", "X", "O", "O", "O", "X", "X"]), "draw");
});

test("game in progress returns null", () => {
  assert.equal(getResult(Array(9).fill(null)), null);
});

test("computer takes a winning move", () => {
  assert.equal(bestMove(["O", "O", _, "X", "X", _, _, _, _], "O"), 2);
});

test("computer blocks the opponent", () => {
  assert.equal(bestMove(["X", "X", _, _, "O", _, _, _, _], "O"), 2);
});

test("computer never loses against every possible opponent line", () => {
  function explore(board) {
    const r = getResult(board);
    if (r) {
      assert.notEqual(r.winner, "X", `X beat the computer: ${board}`);
      return;
    }
    for (let i = 0; i < 9; i++) {
      if (board[i]) continue;
      const next = [...board];
      next[i] = "X";
      if (!getResult(next)) next[bestMove(next, "O")] = "O";
      explore(next);
    }
  }
  explore(Array(9).fill(null));
});

test("resetScores sets every counter back to 0 in place", () => {
  const scores = { X: 3, O: 1, draw: 2 };
  const returned = resetScores(scores);
  assert.deepEqual(scores, { X: 0, O: 0, draw: 0 });
  assert.equal(returned, scores);
});

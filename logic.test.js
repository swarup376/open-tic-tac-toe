// Run with: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { getResult, bestMove } from "./logic.js";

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

test("computer wins immediately instead of blocking a threat first", () => {
  // Blocking X at 2 sets up a later win at 5 or 6, but 5 wins this turn.
  const board = ["X", "X", _, "O", "O", _, _, "X", _];
  assert.equal(bestMove(board, "O"), 5);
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

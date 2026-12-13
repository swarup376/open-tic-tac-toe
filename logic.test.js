// Run with: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { getResult, bestMove, buildLines, LINES_4 } from "./logic.js";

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

test("3x3 lines keep their order and contents", () => {
  assert.deepEqual(buildLines(3, 3), [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ]);
});

test("a 4x4 board has ten lines of four", () => {
  const lines = buildLines(4, 4);
  assert.equal(lines.length, 10);
  for (const line of lines) assert.equal(line.length, 4);
  assert.deepEqual(lines.at(-2), [0, 5, 10, 15]);
  assert.deepEqual(lines.at(-1), [3, 6, 9, 12]);
});

test("detects a 4 in a row win", () => {
  const board = [
    "X", "X", "X", "X",
    "O", "O", _, _,
    _, _, _, _,
    _, _, _, _,
  ];
  assert.deepEqual(getResult(board, LINES_4), { winner: "X", line: [0, 1, 2, 3] });
});

test("detects a 4 in a column and a diagonal win", () => {
  const column = [_ , _, "O", _, _, _, "O", _, _, _, "O", _, _, _, "O", _];
  assert.deepEqual(getResult(column, LINES_4), { winner: "O", line: [2, 6, 10, 14] });

  const diagonal = ["X", _, _, _, _, "X", _, _, _, _, "X", _, _, _, _, "X"];
  assert.deepEqual(getResult(diagonal, LINES_4), { winner: "X", line: [0, 5, 10, 15] });
});

test("a 4x4 board does not count a run across a row boundary", () => {
  const board = [
    _, "X", _, "X",
    "X", _, "X", _,
    _, _, _, _,
    _, _, _, _,
  ];
  assert.equal(getResult(board, LINES_4), null);
});

test("a full 4x4 board with no line is a draw", () => {
  const board = [
    "X", "X", "O", "O",
    "O", "O", "X", "X",
    "X", "X", "O", "O",
    "O", "O", "X", "X",
  ];
  assert.equal(getResult(board, LINES_4), "draw");
});

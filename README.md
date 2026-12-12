# Open Tic-Tac-Toe

[![Tests](https://github.com/swarup376/open-tic-tac-toe/actions/workflows/test.yml/badge.svg)](https://github.com/swarup376/open-tic-tac-toe/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Good first issues](https://img.shields.io/github/issues/swarup376/open-tic-tac-toe/good%20first%20issue?label=good%20first%20issues&color=7057ff)](https://github.com/swarup376/open-tic-tac-toe/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)

A small, dependency-free tic-tac-toe game for the browser, written in plain HTML, CSS and JavaScript.

**Play it:** https://swarup376.github.io/open-tic-tac-toe/

## Features

- Play against a friend on the same screen, or against the computer
- An unbeatable computer opponent (minimax search)
- Running score of wins and draws
- Keyboard and screen-reader friendly; follows your light/dark theme
- No build step, no dependencies

## Run it locally

Clone the repo and serve the folder with any static file server, for example:

```sh
git clone https://github.com/swarup376/open-tic-tac-toe.git
cd open-tic-tac-toe
npx serve .
```

Then open the address it prints. (Opening `index.html` straight from disk won't work in most browsers, because it uses JavaScript modules.)

## Tests

The game rules and the computer player live in `logic.js`, apart from the page code, and are tested with Node's built-in test runner (Node 18 or newer):

```sh
npm test
```

The tests include an exhaustive check that the computer never loses, whatever the other player does.

## Project layout

| File | What it does |
| --- | --- |
| `index.html` | Page markup |
| `style.css` | Styles, including dark mode |
| `logic.js` | Win/draw detection and the minimax computer player |
| `game.js` | Connects the logic to the page |
| `logic.test.js` | Unit tests |

## Contributing

Contributions are welcome, especially from first-timers! Pick an issue labelled [`good first issue`](https://github.com/swarup376/open-tic-tac-toe/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22), comment to claim it, and read [CONTRIBUTING.md](CONTRIBUTING.md) for how to get started.

## License

[MIT](LICENSE) © 2026 Swarupananda Jena

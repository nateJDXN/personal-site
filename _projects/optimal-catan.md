---
title: optimal catan
subtitle: Find the best next move for Catan!
description: My girlfriend is really good at Catan. And I do not like to lose. So I built this.
image: /assets/images/project-optimal-catan.png
image_alt: Placeholder image for optimal-catan
category: tools
year: 2026
repo: nateJDXN/optimal-catan
---

# optimal-catan

Simulate Catan games (or play locally) in your browser. Pause anytime and run the analyzer to determine the next best move based on thousands of game scenarios. Built for probability and strategy experiments: a deterministic headless engine, a complete typed event log, bots, and batch simulation. 

## Quick start

```
npm install
npm run dev          # play in the browser (local hot-seat, up to 4 humans and/or bots)
npm test             # engine, bots, stats and UI tests
npm run bench:analyze   # Analyze search: plan counts + rollouts/sec
npm run sim -- --games 500 --players 4 --bots heuristic,heuristic,random,random --seed 1 --out sim-output/run.json
```

## In the browser

- Setup: 2–4 seats, each Human or Bot (heuristic / random), optional seed.
- **Rules** button: full rules summary + dice probability table.
- **Stats** panel: dice histogram vs expected, chi-square, resources produced per player.
- **Game editor** (setup screen, or **Edit position** in a game): set terrain, numbers, ports,
  pieces, robber, hands, dev cards, phase and whose turn it is; then **Play from here** with any
  mix of humans and bots. Positions import/export as JSON and autosave in the browser.
- **From picture…** (in the editor): read terrain, numbers, harbors, robber and pieces from a photo
  or screenshot, review the uncertain spots, then fix anything in the editor. Optional: paste an
  Anthropic API key in **Settings** to have Claude read the picture too (stored only in this
  browser; never saved to files).
- **Analyze** (editor and live games): ranks the deciding player's whole-turn plans by simulated
  win rate. Set a time limit and/or game limit; "Fair" re-samples what that player can't see.
  Hover a result to see it on the board; **Apply** plays it on a human's turn.
- **Save game (JSON)** / **Load game (JSON)**: a save is config + actions + log; loading replays it
  and checks it against the saved state. **Export dice CSV** for offline analysis.
- Console: `window.hexland.getState()`, `window.hexland.applyAction(action)`, `window.hexland.getActions()` (action history).

## For experiments

- Same seed + same actions = the same game (see `src/bots/runner.ts` `runBotGame`).
- `state.log` holds every event (rolls, per-hex production, robber blocks, steals, trades, builds).
- `src/stats` `computeStats(state)` / `aggregateStats(games)` derive metrics from it.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the module layout and engine API.

## Keeping secrets out of the repo

- `npm install` enables a pre-commit hook (`.githooks/`). It blocks commits that add API keys or
  tokens, `.env` files, key files, anything in `samples/`, or files over 5 MB. See
  [.githooks/README.md](.githooks/README.md).
- An API key entered in Settings stays in this browser's localStorage. It is never written to
  source, saves or exports.
- Put private board photos for vision testing in `samples/`. Git ignores that folder.

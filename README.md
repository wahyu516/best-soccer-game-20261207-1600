# Garuda Kickoff — Rooftop Soccer

[![make.fun](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/wahyu516/best-soccer-game-20261207-1600/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/wahyu516/best-soccer-game-20261207-1600/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)

A complete, original 6v6 soccer game that plays offline in a desktop
browser from its own static files. You are the highlighted Garuda forward
(blue/gold) against the Komodo (red): dribble, pass, tackle, shoot, beat
the goalkeeper, and win the two-minute match before full time.

## How to play

Open `game/index.html` in a desktop browser. No network, no build step.

- **Move:** WASD or arrow keys
- **Sprint:** Shift
- **Shoot / Tackle:** Space
- **Pass:** X (to the best-placed teammate)
- **Pause:** P · **New match:** the ↻ button

Teammates and opponents run their own AI: goalkeepers track the ball and
make saves, the nearest player presses, the ball carrier dribbles toward
goal and shoots in range. Scoreboard, match clock, goal banners, crowd,
and WebAudio whistles/cheers included. The match ends at full time with a
win/draw/loss screen.

## Layout

- `game/index.html` — the whole game (canvas, no dependencies)
- `screenshots/` — 4 real renders of the game (`?shot=attack|goal|midfield|fulltime`)
- `main.ts` — Node 22 entrypoint: copies `game/` + `screenshots/` to
  `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json`
- `vendor/makefun-game.ts` — make.fun kit library, unchanged

## License

MIT — see `LICENSE`.

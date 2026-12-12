# best-maze-game-20261212-1200
[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/jewellrydev/best-maze-game-20261212-1200/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/jewellrydev/best-maze-game-20261212-1200/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

# EMBERFALL — The Maze That Burns Behind You

**12 seeded labyrinths across 4 realms · 3 difficulties · bronze keys and locked gates · star shards · oil flasks · hooded sentinels that hunt bright light · an ember trail that marks where you have been · a map that fills as you explore · timed, step-counted runs with S/A/B/C medals · 8 achievements · synthesized WebAudio ambience — one self-contained HTML file, no assets, no network.**

Your lantern is your life. It burns oil and leaves a trail of glowing embers behind you; darkness literally closes in as the flame starves. Press **F** to dim the lantern and slip past the sentinels — but see less of the maze. The way out is a pillar of light you can glimpse over the extruded stone walls.

## The four realms

1. **The Sunken Temple** — teal stone, drowned gold, firefly motes (labyrinths 1–3)
2. **The Ember Deep** — black basalt, living fire, drifting sparks (labyrinths 4–6)
3. **The Frost Vault** — ice blue, silent bells, falling snow (labyrinths 7–9)
4. **The Thorn Garden** — green dark, rose thorns, petal motes (labyrinths 10–12)

Mazes grow from 15×15 to 29×29, are braided with loops, and are grown fresh from a seed each run — the exit is always the farthest cell, the bronze gate always guards the main path, and the key is always reachable without passing the gate (verified by a built-in `?selftest=1` BFS check over all 12 levels).

## How to play

- **WASD / arrow keys** — walk (smooth movement, wall collision)
- **Click a floor tile** — BFS pathfind there
- **Shift** — sprint (burns oil faster)
- **F** — dim / brighten the lantern (dim = sentinels lose you, darkness closes in)
- **P** pause · **R** restart · **M** mute · **Esc** menu

Gather star shards (✦), drink oil flasks to feed the flame, take the bronze key, open the gate, and reach the pillar of light. Every run is timed and step-counted; time, steps, shards and remaining oil feed your score and medal. Best times, unlocks and achievements persist in `localStorage`. If the flame dies — or a sentinel catches you — you wake at the entrance with your ember trail still warm.

## Run it

Open `game/index.html` in any browser, or `node serve.ts` and visit `http://localhost:8080`. `node main.ts` performs the static make.fun handoff (copies `game/` + `screenshots/`, writes `dossier.json`, exits).

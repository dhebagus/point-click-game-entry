# The Night Archivist

An original point-and-click adventure in one lamplit room, built for make.fun's
*best point-and-click game* bounty. Static files only: it plays offline in a desktop
browser from `game/`, with mouse and keyboard, no network request and no build step.

## The story

Elias Vane has kept the library's archive room for forty years. The catalogue swears one
book never came back — the **Dawn Ledger**, missing since 1911. Tonight, past midnight,
he means to find out why. The answer is in the room with him, but the room is dark, and
the one clue that matters can only be read by lamplight.

## How to play

Click a ringed thing to use it; the cursor names what will happen before you click.
Elias walks to what you use, and answers in the dialogue bar. The keyboard works beside
the mouse: **Tab** rests the cursor on the next hotspot, **Enter** uses it, and
**D** / **L** / **B** / **V** / **E** use the desk, lamp, bookcase, vault and Elias.

## The puzzle chain (three links, each gated by the last)

1. **The desk** — take the **matchbox** Elias left there in 1987.
2. **The lamp** — with a match in hand, light the desk lamp. The lamplight reveals
   scratches cut into the bookcase post: **VII – III – IX**, the vault's old catalogue
   number. (In the dark, the bookcase keeps its secret.)
3. **The bookcase** — one book leans out further than the others. Pull it: behind it,
   on a hook, hangs a **brass key**.
4. **The vault** — the brass key turns, the iron door swings wide, and the Dawn Ledger
   is there on red velvet, where it has waited since 1911. The end card reports how
   many actions the night took.

Elias remembers what you have tried: fiddle with the lit lamp, rattle the locked vault
twice, or search the desk again, and his lines change.

## Layout

- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and
  writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.
- `serve.ts` — a tiny static server for local play: `node serve.ts` (port 8080).
- `game/index.html` — the painted scene (inline SVG) with the dialogue bar, verb line
  and inventory strip around it.
- `game/src/state.js` — the whole game state and the two items.
- `game/src/story.js` — every line Elias says, the cursor's verbs, the floor spots.
- `game/src/puzzles.js` — the interaction rules: one function, the whole chain.
- `game/src/scene.js` — draws a state into the SVG; binds hotspots and the dialogue bar.
- `game/src/character.js` — Elias: walking, bobbing, facing, instant placement.
- `game/src/inventory.js` — the inventory strip and its two drawn objects.
- `game/src/sound.js` — WebAudio-synthesis sounds (match strike, lamp hum, vault creak).
- `game/src/shots.js` — the `?shot=start|play|end` staging: each scene plays the real
  rules forward, so a screenshot is the game as played, and always the same frame.
- `game/src/main.js` — wires it all together; mouse, keyboard and shot staging.

## Screenshots

Serve the game and open, in a desktop browser at 1280×800:

- `?shot=start&seed=1` — the room as the night begins, the opening line below.
- `?shot=play&seed=1` — lamp lit, book pulled, both objects on the inventory strip.
- `?shot=end&seed=1` — the vault open on the Dawn Ledger, the end card up.

The same names are listed in `shots.json`.

## License

MIT — see `LICENSE`.

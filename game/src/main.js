// The Night Archivist, wired together: the page's entry point. It makes the state, binds
// the scene's hotspots, walks Elias to whatever is used, speaks the line the use earns,
// plays its sound and redraws. The keyboard works beside the mouse — Tab rests the
// cursor on the next hotspot, Enter uses it, and D, L, B, V and E use the desk, lamp,
// bookcase, vault and Elias himself. A ?shot= address stages a screenshot scene instead
// of a game, by playing the rules forward (see shots.js).

import { createState } from './state.js';
import { END_TEXT, LINES, SPEAKER, SPOT_FLOOR_X } from './story.js';
import { interact } from './puzzles.js';
import { bindHotspots, renderScene, showLine } from './scene.js';
import { createArchivist } from './character.js';
import { renderInventory } from './inventory.js';
import { playSound, silenceSounds } from './sound.js';
import { stageShot } from './shots.js';

const state = createState();
const archivist = createArchivist(
  document.getElementById('archivist'),
  document.getElementById('archivistBob'),
);
const inventoryElement = document.getElementById('inventory');
const endcard = document.getElementById('endcard');

function redraw() {
  renderScene(state);
  renderInventory(inventoryElement, state);
}

/** The end card, once the vault is open: the finding, and what the night cost in clicks. */
function showEndCard() {
  document.getElementById('endText').textContent = END_TEXT;
  document.getElementById('endStats').textContent =
    `Solved in ${state.clicks} actions · the lamp lit once · one ledger, found.`;
  endcard.hidden = false;
}

/** Use a hotspot: walk there, let the rules answer, speak and draw the result. */
function use(spot) {
  const target = spot === 'self' ? archivist.x() : SPOT_FLOOR_X[spot];
  void archivist.walkTo(target);
  const result = interact(state, spot);
  playSound(result.sound);
  showLine(SPEAKER, result.line);
  redraw();
  if (state.finished) showEndCard();
}

const query = new URLSearchParams(window.location.search);
const shot = query.get('shot');
if (shot !== null) {
  // A staged screenshot: silent, instant, and played forward from the real rules.
  silenceSounds();
  const staged = stageShot(shot, state);
  archivist.placeAt(staged.eliasX);
  showLine(SPEAKER, staged.line);
  redraw();
  if (state.finished) showEndCard();
} else {
  archivist.placeAt(330);
  showLine(SPEAKER, LINES.opening);
  redraw();
}

const hotspots = bindHotspots(state, use);
const SPOT_ORDER = ['desk', 'lamp', 'shelf', 'vault', 'self'];
const KEY_SPOTS = { d: 'desk', l: 'lamp', b: 'shelf', v: 'vault', e: 'self' };
document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    event.preventDefault();
    const next =
      (SPOT_ORDER.indexOf(hotspots.focusedSpot()) + (event.shiftKey ? -1 + SPOT_ORDER.length : 1)) %
      SPOT_ORDER.length;
    hotspots.focusSpot(SPOT_ORDER[next]);
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    use(hotspots.focusedSpot());
  } else if (KEY_SPOTS[event.key.toLowerCase()] !== undefined) {
    use(KEY_SPOTS[event.key.toLowerCase()]);
  }
});

document.getElementById('again').addEventListener('click', () => {
  window.location.search = '';
});

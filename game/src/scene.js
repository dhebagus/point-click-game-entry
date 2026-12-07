// The painted archive room: binds the SVG scene in index.html to the game. renderScene
// draws a state — the dark of the room lifting as the lamp lights, the matchbox gone from
// the desk once taken, the scratches and the leaning book revealed by lamplight, the key
// hook emptied, the vault door swung wide on its hinge. bindHotspots makes the five
// usable things answer the mouse: the cursor's verb line names the next honest action
// over each, and a click hands the use to the caller. The dialogue bar lives here too.

import { verbFor } from './story.js';

function byId(id) {
  return document.getElementById(id);
}

/** Draw `state` into the scene: every visible change the puzzle chain can make. */
export function renderScene(state) {
  byId('veil').setAttribute('opacity', state.lampLit ? '0.14' : '0.52');
  byId('lampGlow').style.display = state.lampLit ? '' : 'none';
  byId('lampShade').setAttribute('fill', state.lampLit ? '#ffd98a' : '#7a6a4f');
  byId('matchbox').style.display = state.hasMatches ? 'none' : '';
  byId('scratches').style.display = state.lampLit ? '' : 'none';
  byId('bookShape').setAttribute(
    'transform',
    state.bookPulled ? 'translate(6 2) rotate(-17 812 372)' : 'rotate(-7 812 372)',
  );
  byId('keyHook').style.display = state.bookPulled ? '' : 'none';
  byId('vaultDoor').setAttribute(
    'transform',
    state.vaultOpen ? 'rotate(-64 1026 410)' : '',
  );
  byId('vaultGlow').style.display = state.vaultOpen ? '' : 'none';
}

/** Show a line in the dialogue bar, with its speaker. */
export function showLine(speaker, line) {
  byId('speaker').textContent = speaker;
  byId('line').textContent = line;
}

/**
 * Make the hotspots answer: hovering one writes its verb (from story.js, so the cursor
 * says what will happen) into the verb line and marks it focused for the keyboard;
 * clicking calls onUse(spot). Returns { focusSpot, focusedSpot } for main.js's keys.
 */
export function bindHotspots(state, onUse) {
  let focused = 'desk';
  const spots = [...document.querySelectorAll('[data-spot]')];
  const verb = byId('verb');
  for (const element of spots) {
    const spot = element.getAttribute('data-spot');
    element.addEventListener('pointerenter', () => {
      focused = spot;
      verb.textContent = verbFor(state, spot);
      for (const other of spots) other.classList.toggle('focused', other === element);
    });
    element.addEventListener('pointerleave', () => {
      verb.textContent = '';
    });
    element.addEventListener('click', () => onUse(spot));
  }
  return {
    /** The hotspot the cursor or the keyboard last rested on. */
    focusedSpot() {
      return focused;
    },
    /** Move the keyboard's rest to a hotspot and speak its verb. */
    focusSpot(spot) {
      focused = spot;
      verb.textContent = verbFor(state, spot);
      for (const other of spots) {
        other.classList.toggle('focused', other.getAttribute('data-spot') === spot);
      }
    },
  };
}

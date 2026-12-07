// The screenshot scenes behind ?shot=start|play|end. Each one plays the real puzzle
// chain forward through puzzles.js — the same function a player's clicks call — so a
// staged frame is what the game honestly looks like at that point of the night, and the
// same shot name always gives the same frame: no randomness anywhere in the chain.
//   start — the room as the night begins, Elias at his post, the opening line below.
//   play  — matches taken, lamp lit, the leaning book pulled and the brass key in hand:
//           the inventory strip holds both objects and the scratches are readable.
//   end   — the vault unlocked and open on the Dawn Ledger, the end card up.

import { interact } from './puzzles.js';
import { LINES } from './story.js';

/**
 * Set `state` to the named scene by playing the rules forward, and return the line the
 * dialogue bar should show and the floor x Elias should stand at.
 */
export function stageShot(name, state) {
  if (name !== 'play' && name !== 'end') {
    return { line: LINES.opening, eliasX: 330 };
  }
  interact(state, 'desk'); // take the matchbox
  interact(state, 'lamp'); // strike a match and light the lamp
  const pull = interact(state, 'shelf'); // pull the leaning book, find the brass key
  if (name === 'play') return { line: pull.line, eliasX: 800 };
  const open = interact(state, 'vault'); // unlock the vault with the brass key
  return { line: open.line, eliasX: 1010 };
}

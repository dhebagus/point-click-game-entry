// The puzzle chain of The Night Archivist, as one function: use a hotspot, get the new
// state, the line Elias says about it, and the sound it makes. The chain is three links
// and every link is gated by the one before — the lamp will not light without the
// matches from the desk, the bookcase keeps its secret in the dark, and the vault opens
// only to the brass key the lamplight reveals. Nothing here touches the page; scene.js
// draws what this decides, so the staged screenshots play these very rules forward.

import { LINES } from './story.js';
import { giveItem, ITEM_KEY, ITEM_MATCHES } from './state.js';

/**
 * Use hotspot `spot` ('desk', 'lamp', 'shelf', 'vault' or 'self') in `state`.
 * Mutates the state and returns { line, sound } for the caller to show and play.
 */
export function interact(state, spot) {
  state.clicks += 1;
  switch (spot) {
    case 'desk': {
      if (!state.hasMatches) {
        state.hasMatches = true;
        giveItem(state, ITEM_MATCHES);
        return { line: LINES.deskTake, sound: 'take' };
      }
      state.deskLooks += 1;
      return { line: LINES.deskAgain, sound: 'paper' };
    }
    case 'lamp': {
      state.lampUses += 1;
      if (state.lampLit) return { line: LINES.lampAgain, sound: 'click' };
      if (!state.hasMatches) return { line: LINES.lampNoMatches, sound: 'click' };
      state.lampLit = true;
      return { line: LINES.lampLight, sound: 'lamp' };
    }
    case 'shelf': {
      if (!state.lampLit) return { line: LINES.shelfDark, sound: 'click' };
      if (!state.bookPulled) {
        state.bookPulled = true;
        state.hasKey = true;
        giveItem(state, ITEM_KEY);
        return { line: LINES.shelfPull, sound: 'book' };
      }
      return { line: LINES.shelfAgain, sound: 'paper' };
    }
    case 'vault': {
      if (state.vaultOpen) return { line: LINES.vaultAfter, sound: 'click' };
      if (state.hasKey) {
        state.vaultOpen = true;
        state.finished = true;
        return { line: LINES.vaultOpen, sound: 'vault' };
      }
      state.vaultTries += 1;
      return {
        line: state.vaultTries > 1 ? LINES.vaultLockedAgain : LINES.vaultLocked,
        sound: 'locked',
      };
    }
    case 'self': {
      if (state.finished) return { line: LINES.selfEnd, sound: 'click' };
      if (state.lampLit) return { line: LINES.selfMid, sound: 'click' };
      return { line: LINES.selfStart, sound: 'click' };
    }
    default:
      return { line: LINES.opening, sound: 'click' };
  }
}

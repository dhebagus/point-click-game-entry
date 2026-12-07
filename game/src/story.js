// Every line of The Night Archivist, in one place: Elias Vane's monologue as the night
// unfolds, and the words the cursor speaks for each hotspot. The puzzle chain is written
// into the lines themselves — the lamp is wanted before it is lit, the scratches are
// mentioned only once there is light to read them by, and the vault stays smug until
// the brass key is in hand.

export const SPEAKER = 'ELIAS VANE — NIGHT ARCHIVIST';

export const LINES = {
  opening:
    'Past midnight again. The catalogue swears one book never came back — the Dawn Ledger, gone since 1911. Tonight I find out why.',
  deskTake:
    'The matchbox, right where I left it in 1987. One strike is all this lamp ever asks for.',
  deskAgain:
    'Cold tea, colder paperwork, and a ring where the matchbox sat. Nothing else the night needs.',
  lampNoMatches:
    'The lamp is dark and dry-eyed. It wants a match before it gives me any light — and the matches are on my desk.',
  lampLight:
    'There. Lamplight — and look at that: something scratched into the bookcase post, catching the light. It was there all along.',
  lampAgain:
    'Still burning. The flame leans toward the bookcase, like it already knows what is hidden there.',
  shelfDark:
    'Rows of sleeping books. Far too dark to read a spine, let alone a secret. The lamp first, Elias.',
  shelfPull:
    'One book leans out further than the others — and behind it, on a hook: a brass key. Below it the scratches read VII – III – IX.',
  shelfAgain:
    'VII – III – IX. The vault\u2019s old catalogue number, scratched by a hand that wanted it found by lamplight, not daylight.',
  vaultLocked:
    'Locked, and smug about it. A small brass keyhole, patient as a cat. I need the key that fits it.',
  vaultLockedAgain:
    'Still locked. The keyhole is not going to grow a key on its own — the bookcase, Elias. Think.',
  vaultOpen:
    'It turns. It TURNS. And there, on red velvet in the lamplight — the Dawn Ledger, missing since 1911.',
  vaultAfter:
    'Every page a reader who never brought a book back. The last page is blank, waiting. Not for me. Not tonight.',
  selfStart:
    'Elias Vane, night archivist. Forty years of other people\u2019s stories, filed by lamplight.',
  selfMid: 'One match, one lamp, one secret scratched in wood. The night is going well.',
  selfEnd: 'Case closed. Time to shelve the moon, lock up, and go home to bed.',
};

/** The line the end card prints under its heading, once the vault is open. */
export const END_TEXT =
  'The Dawn Ledger was behind the vault door all along, and the way to it was written in scratches that only lamplight could read.';

/**
 * What the cursor says over a hotspot, given the state: the verb line above the scene.
 * It changes as the chain advances, so the cursor always names the next honest action.
 */
export function verbFor(state, spot) {
  switch (spot) {
    case 'desk':
      return state.hasMatches ? 'Look over the desk' : 'Take the matchbox from the desk';
    case 'lamp':
      if (state.lampLit) return 'The lamp, burning';
      return state.hasMatches ? 'Light the lamp with a match' : 'The desk lamp, dark';
    case 'shelf':
      if (!state.lampLit) return 'The bookcase, in the dark';
      return state.bookPulled ? 'Read the scratches: VII – III – IX' : 'Pull the book that leans out';
    case 'vault':
      if (state.vaultOpen) return 'The open vault';
      return state.hasKey ? 'Unlock the vault with the brass key' : 'The vault door, locked';
    case 'self':
      return 'Elias Vane, the night archivist';
    default:
      return '';
  }
}

/** Where Elias stands to use each hotspot: a floor x in scene coordinates. */
export const SPOT_FLOOR_X = {
  desk: 415,
  lamp: 520,
  shelf: 800,
  vault: 1095,
  self: 330,
};

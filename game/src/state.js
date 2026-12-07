// The whole state of The Night Archivist: what has been done, what Elias carries, and the
// counters the end screen reports. One plain object, made fresh by createState and changed
// only through puzzles.js, so a staged screenshot and a played game can never drift apart.

/** Item ids, as the inventory strip knows them. */
export const ITEM_MATCHES = 'matches';
export const ITEM_KEY = 'brass-key';

/** A fresh night: nothing taken, nothing lit, the vault shut and the ledger still lost. */
export function createState() {
  return {
    hasMatches: false, // the matchbox has been picked up from the desk
    lampLit: false, // the desk lamp is burning
    bookPulled: false, // the leaning book has been pulled and the key behind it taken
    hasKey: false, // the brass key is in a pocket (and on the inventory strip)
    vaultOpen: false, // the vault door has swung open
    finished: false, // the ledger is found; the end card may be shown
    inventory: [], // item ids, in the order they were taken
    clicks: 0, // hotspot uses, reported on the end screen
    lampUses: 0, // how often the lamp was tried or lit: Elias comments on it
    vaultTries: 0, // how often the vault was tried without its key: he comments on that too
    deskLooks: 0, // how often the desk was searched after the matches were gone
  };
}

/** Put an item on the inventory strip, once, in taking order. */
export function giveItem(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}

/** Whether an item is on the inventory strip. */
export function hasItem(state, item) {
  return state.inventory.includes(item);
}

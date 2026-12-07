// The inventory strip: the bar along the bottom of the page that shows what Elias is
// carrying, each object drawn as a small inline SVG with its name under it. The strip is
// always on the page — empty slots and all — so a screenshot shows where the night's
// findings live; renderInventory fills the slots from the state, in taking order.

import { ITEM_KEY, ITEM_MATCHES } from './state.js';

/** The two objects of the night, drawn small: a red matchbox and a brass key. */
const ITEM_ART = {
  [ITEM_MATCHES]: {
    name: 'Matchbox',
    svg:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="18" width="36" height="18" rx="2" fill="#a33327"/><rect x="6" y="18" width="36" height="6" fill="#c8503f"/><rect x="10" y="27" width="28" height="4" fill="#e8d9b0"/><rect x="30" y="8" width="3" height="14" rx="1.5" transform="rotate(24 31 15)" fill="#d9b380"/><circle cx="36" cy="9" r="3" fill="#e2572b"/></svg>',
  },
  [ITEM_KEY]: {
    name: 'Brass key',
    svg:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="15" cy="15" r="8" fill="none" stroke="#d9a83f" stroke-width="4"/><rect x="20" y="20" width="20" height="5" rx="2" transform="rotate(45 20 20)" fill="#d9a83f"/><rect x="33" y="31" width="4" height="9" transform="rotate(45 33 31)" fill="#d9a83f"/><rect x="27" y="36" width="4" height="7" transform="rotate(45 27 36)" fill="#b8892e"/></svg>',
  },
};

/** How many slots the strip shows, taken or not. */
const SLOT_COUNT = 4;

/**
 * Draw the strip into `element` from the state's inventory: taken items as art with
 * names, the remaining slots as faint empty squares.
 */
export function renderInventory(element, state) {
  const parts = ['<span class="inv-label">Inventory</span>'];
  for (let i = 0; i < SLOT_COUNT; i += 1) {
    const item = state.inventory[i];
    if (item !== undefined && ITEM_ART[item] !== undefined) {
      parts.push(
        `<span class="slot filled"><span class="slot-art">${ITEM_ART[item].svg}</span><span class="slot-name">${ITEM_ART[item].name}</span></span>`,
      );
    } else {
      parts.push('<span class="slot empty"></span>');
    }
  }
  element.innerHTML = parts.join('');
}

// Elias Vane, the night archivist: the SVG figure in the scene, and how he moves. He
// walks along the floor line to wherever he is needed, bobbing a little as he goes and
// turning to face his direction of travel; a staged screenshot places him at once, with
// no animation, so the frame is always the same. His silhouette — long coat, grey hair,
// red scarf — is drawn in index.html; this file only moves the group it lives in.

/** The floor line Elias stands on, in scene coordinates, and how fast he walks it. */
export const FLOOR_Y = 706;
const WALK_SPEED = 460; // scene units a second: brisk, never a wait

/**
 * Take charge of the #archivist group in the scene. Returns { placeAt, walkTo, x }:
 * placeAt(x) puts him somewhere at once; walkTo(x) walks him there and resolves when he
 * arrives; x() says where he stands now.
 */
export function createArchivist(group, bobGroup) {
  let currentX = 330;
  let facing = 1;
  let walk = null; // { from, to, started } while a walk is running

  function draw(now) {
    let bob = 0;
    if (walk !== null) {
      const t = Math.min(1, (now - walk.started) / ((Math.abs(walk.to - walk.from) / WALK_SPEED) * 1000));
      currentX = walk.from + (walk.to - walk.from) * t;
      bob = Math.abs(Math.sin(t * Math.PI * 6)) * -4;
      if (t >= 1) {
        const done = walk;
        walk = null;
        done.resolve();
      }
    }
    group.setAttribute('transform', `translate(${currentX.toFixed(1)} ${FLOOR_Y})`);
    bobGroup.setAttribute('transform', `translate(0 ${bob.toFixed(1)}) scale(${facing} 1)`);
    if (walk !== null) requestAnimationFrame(draw);
  }

  return {
    /** Put Elias at floor x at once (staged screenshots and the opening frame). */
    placeAt(x) {
      currentX = x;
      draw(performance.now());
    },
    /** Walk Elias to floor x; resolves on arrival, at once if he is already there. */
    walkTo(x) {
      if (Math.abs(x - currentX) < 4) return Promise.resolve();
      facing = x >= currentX ? 1 : -1;
      return new Promise((resolve) => {
        walk = { from: currentX, to: x, started: performance.now(), resolve };
        requestAnimationFrame(draw);
      });
    },
    /** Where Elias stands now. */
    x() {
      return currentX;
    },
  };
}

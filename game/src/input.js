// The Lantern Keeper's Last Night — input: mouse and touch. Click the
// floor and Mara walks there at once; click a hotspot and she walks to it
// and uses it the moment she arrives. Hovering a hotspot shows what it
// answers back, and the cursor changes with it.

import { HOTSPOTS, SCENE } from './config.js';
import { hotspotVerb, doHotspot } from './dialogue.js';
import { walkToward } from './world.js';

export function installInput(canvas, world, say, sfx) {
  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = SCENE.width / rect.width;
    const scaleY = SCENE.height / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  }

  function hotspotAt(x, y) {
    let best = null;
    let bestD = Infinity;
    for (const [id, spot] of Object.entries(HOTSPOTS)) {
      // The key, once revealed, is its own tiny hotspot on the chart.
      if (id === 'chart' && world.keyRevealed && !world.keyTaken) {
        const dx = x - 324, dy = y - 266;
        if (dx * dx + dy * dy < 30 * 30) return 'chart';
      }
      const dx = x - spot.x, dy = y - spot.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < spot.radius && d < bestD) { best = id; bestD = d; }
    }
    return best;
  }

  function inventoryAt(x, y) {
    if (y < 732 || y > 782) return null;
    for (let i = 0; i < world.inventory.length; i++) {
      const sx = 560 + i * 150;
      if (x >= sx && x <= sx + 138) return world.inventory[i];
    }
    return null;
  }

  function updateHover(event) {
    const p = toLogical(event);
    world.mouseX = p.x;
    world.mouseY = p.y;
    const id = hotspotAt(p.x, p.y);
    world.hover = id;
    world.hoverLabel = id ? hotspotVerb(world, id) : '';
    const item = !id ? inventoryAt(p.x, p.y) : null;
    canvas.style.cursor = id ? 'pointer' : item ? 'pointer' : 'default';
    if (item) {
      world.hover = 'inventory';
      world.hoverLabel = item.name + ' — click to hold it up';
    }
  }

  canvas.addEventListener('mousemove', updateHover);

  canvas.addEventListener('click', (event) => {
    const p = toLogical(event);
    if (world.won) {
      resetToStart(world, say);
      return;
    }
    const item = inventoryAt(p.x, p.y);
    if (item) {
      world.selected = world.selected === item.id ? null : item.id;
      say('Mara', item.id === 'oil'
        ? 'The oil can, still heavy. The lamp drinks it gladly.'
        : item.id === 'matches'
          ? 'Dry matches, in a waxed tin. One spark is all the lamp needs.'
          : 'The brass key — Tomas hid it behind the tide chart, of all places.');
      sfx('click');
      return;
    }
    const id = hotspotAt(p.x, p.y);
    if (id) {
      const spot = HOTSPOTS[id];
      world.maraTargetX = clamp(spot.x, 120, SCENE.width - 120);
      world.pendingAction = id;
      sfx('click');
      return;
    }
    // Clicked the floor: walk there right away, no waiting.
    world.maraTargetX = clamp(p.x, 90, SCENE.width - 90);
    world.pendingAction = null;
    sfx('walk');
  });

  // The game loop calls this every frame: finish the walk, then use the
  // hotspot the moment Mara arrives.
  world.tickInput = (dt) => {
    if (world.maraX !== world.maraTargetX) {
      const arrived = walkToward(world, dt);
      if (arrived && world.pendingAction) {
        const action = world.pendingAction;
        world.pendingAction = null;
        doHotspot(world, action, say, sfx);
      }
    } else if (world.pendingAction) {
      const action = world.pendingAction;
      world.pendingAction = null;
      doHotspot(world, action, say, sfx);
    }
  };
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function resetToStart(world, say) {
  const keep = world.inventory;
  Object.assign(world, {
    maraX: 380, maraTargetX: 380, maraFacing: 1, walking: false,
    chartRead: false, keyRevealed: false, keyTaken: false,
    chestOpen: false, logRead: false, lanternUnlocked: false,
    lanternOiled: false, lanternLit: false, won: false, winAt: 0,
    inventory: [
      { id: 'oil', name: 'Oil can', kind: 'oil' },
      { id: 'matches', name: 'Matches', kind: 'matches' },
    ],
    selected: null, pendingAction: null, memory: [],
  });
  void keep;
  say('Mara', 'Another night, another lamp. The tide chart first — the ship passes at eleven.');
}

// The Lantern Keeper's Last Night — the world: what is true, what Mara
// carries, and what each hotspot does when she reaches it. One job only:
// state and story logic. Rendering lives in render.js, lines in dialogue.js.

export function freshWorld() {
  return {
    // Mara's position on the floor line, in logical pixels.
    maraX: 380,
    maraTargetX: 380,
    maraFacing: 1,
    walking: false,
    // Story flags, in the order the night unfolds.
    chartRead: false,
    keyRevealed: false,
    keyTaken: false,
    chestOpen: false,
    logRead: false,
    lanternUnlocked: false,
    lanternOiled: false,
    lanternLit: false,
    won: false,
    winAt: 0,
    // What Mara carries. Oil can and matches from the start; the brass key
    // joins them once it is found behind the tide chart.
    inventory: [
      { id: 'oil', name: 'Oil can', kind: 'oil' },
      { id: 'matches', name: 'Matches', kind: 'matches' },
    ],
    selected: null,
    // The line currently shown in the dialogue bar, with its speaker.
    dialogue: { speaker: 'Mara', text: '' },
    dialogueUntil: 0,
    // A short memory of what has happened, for the gull and the log.
    memory: [],
    pendingAction: null,
    hover: null,
    hoverLabel: '',
    mouseX: 0,
    mouseY: 0,
    time: 0,
  };
}

export function hasItem(world, id) {
  return world.inventory.some((item) => item.id === id);
}

export function giveItem(world, item) {
  if (!hasItem(world, item.id)) world.inventory.push(item);
}

export function remember(world, note) {
  if (!world.memory.includes(note)) world.memory.push(note);
}

export function stageOf(world) {
  if (world.won || world.lanternLit) return 'lit';
  if (world.chestOpen) return 'chest';
  if (world.keyTaken) return 'key';
  if (world.chartRead) return 'chart';
  return 'start';
}

// Walk Mara toward a floor position; returns true once she is there.
export function walkToward(world, dt) {
  const dx = world.maraTargetX - world.maraX;
  if (Math.abs(dx) <= 14) {
    world.maraX = world.maraTargetX;
    world.walking = false;
    return true;
  }
  world.walking = true;
  world.maraFacing = dx > 0 ? 1 : -1;
  const step = 620 * dt;
  world.maraX += Math.sign(dx) * Math.min(step, Math.abs(dx));
  return false;
}

// The Lantern Keeper's Last Night — boot and game loop. One canvas, one
// requestAnimationFrame loop, no waiting anywhere: dialogue appears the
// moment Mara arrives, and the lamp answers the moment it is lit.
// ?shot=start|play|end stages the game for screenshots; ?seed=1 keeps
// the flicker deterministic between runs.

import { SCENE, DIALOGUE_HOLD_MS } from './config.js';
import { freshWorld } from './world.js';
import { drawScene } from './render.js';
import { installInput } from './input.js';
import { ensureAudio, playSound } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const params = new URLSearchParams(location.search);
const shot = params.get('shot') || '';
const seed = Number(params.get('seed') || '1') || 1;

const world = freshWorld();
world.time = seed * 0.7;
// Exposed for automated play-testing only; the game never reads it.
window.__world = world;

function say(speaker, text) {
  world.dialogue = { speaker, text };
  world.dialogueUntil = performance.now() + DIALOGUE_HOLD_MS;
  if (status) status.textContent = speaker + ': ' + text;
}

function sfx(name) {
  playSound(name);
}

installInput(canvas, world, say, sfx);

// Opening line, so the first screenshot already carries dialogue.
say('Mara', 'Dusk, and the lamp still dark. The ship passes the point at eleven — I have until the tide turns.');

stageShot(world, shot, say);

function stageShot(world, shot, say) {
  if (shot === 'play') {
    // Mid-puzzle: key found, chest open, log read, lantern unlocked and
    // oiled — Mara stands at the lantern, one match from the ending.
    world.chartRead = true;
    world.keyRevealed = true;
    world.keyTaken = true;
    world.inventory.push({ id: 'key', name: 'Brass key', kind: 'key' });
    world.chestOpen = true;
    world.logRead = true;
    world.lanternUnlocked = true;
    world.lanternOiled = true;
    world.memory.push('chart', 'key', 'chest', 'log', 'lantern', 'oiled');
    world.maraX = 640;
    world.maraTargetX = 640;
    say('Mara', 'Oil glugs into the reservoir. The wick drinks it up — one match, and the lamp wakes.');
  } else if (shot === 'end') {
    // The ending: lamp lit, beam on the sea, ship answering.
    stageShot(world, 'play', say);
    world.lanternLit = true;
    world.won = true;
    world.winAt = world.time;
    world.memory.push('lit');
    say('Mara', 'The match catches — and the lamp wakes! Gold spills across the sea. The ship will see us. She will see us!');
  }
}

function resize() {
  const scale = Math.min(window.innerWidth / SCENE.width, window.innerHeight / SCENE.height);
  canvas.width = SCENE.width;
  canvas.height = SCENE.height;
  canvas.style.width = Math.floor(SCENE.width * scale) + 'px';
  canvas.style.height = Math.floor(SCENE.height * scale) + 'px';
}

window.addEventListener('resize', resize);
resize();

document.addEventListener('pointerdown', ensureAudio, { once: true });
document.addEventListener('keydown', (event) => {
  if (event.key === 'm' || event.key === 'M') {
    import('./audio.js').then((m) => {
      const muted = m.toggleMute();
      say('Mara', muted ? 'The cottage falls quiet.' : 'The sea comes back — gulls, wind, and the lamp\u2019s soft hum.');
    });
  }
  if (event.key === 'Escape') world.selected = null;
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  world.time += dt;
  if (world.tickInput) world.tickInput(dt);
  drawScene(ctx, world);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

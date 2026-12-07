
// What happens when Mara arrives at a hotspot. Each branch is one story
// beat: the puzzle chain is chart -> key -> chest -> lantern -> light, and
// every step answers at once, in words, with no waiting.

import { giveItem, hasItem, remember } from './world.js';

export function hotspotVerb(world, id) {
  if (id === 'lantern') {
    if (world.lanternLit) return 'Admire the lit lantern';
    if (!world.lanternUnlocked) return 'Unlock the lantern';
    if (!world.lanternOiled) return 'Oil the lantern';
    return 'Light the lantern';
  }
  if (id === 'chart') {
    if (world.keyRevealed && !world.keyTaken) return 'Take the brass key';
    return 'Read the tide chart';
  }
  if (id === 'chest') {
    if (world.chestOpen) return world.logRead ? 'Look in the sea chest' : 'Read the sailor\u2019s log';
    return hasItem(world, 'key') ? 'Unlock the sea chest' : 'Try the sea chest';
  }
  if (id === 'gull') return 'Talk to the gull';
  if (id === 'window') return 'Look out to sea';
  return 'Look';
}

export function doHotspot(world, id, say, sfx) {
  if (id === 'chart') {
    if (world.keyRevealed && !world.keyTaken) {
      world.keyTaken = true;
      giveItem(world, { id: 'key', name: 'Brass key', kind: 'key' });
      remember(world, 'key');
      say('Mara', 'A brass key, tucked behind the chart — old Tomas hid it here. It fits the chest, and the lantern hatch.');
      sfx('take');
      return;
    }
    if (!world.chartRead) {
      world.chartRead = true;
      say('Mara', 'High tide at midnight. The supply ship passes the point at eleven — if the lamp is dark, she will not see the rocks.');
      sfx('paper');
    } else {
      say('Mara', 'The tide turns at midnight. Eleven o\u2019clock, or the ship is lost to the rocks.');
      sfx('paper');
    }
    if (world.chartRead && !world.keyRevealed) {
      world.keyRevealed = true;
      remember(world, 'chart');
      say('Mara', 'Wait — something glints behind the chart. A brass key, hidden there for years.');
    }
    return;
  }

  if (id === 'chest') {
    if (!world.chestOpen) {
      if (!hasItem(world, 'key')) {
        say('Mara', 'Locked tight. The brass key must be somewhere in this room — Tomas never trusted a lock he could not hide the key for.');
        sfx('locked');
        return;
      }
      world.chestOpen = true;
      remember(world, 'chest');
      say('Mara', 'The key turns. Inside: Tomas\u2019s logbook, and his spare lamp glass, wrapped in sailcloth.');
      sfx('unlock');
      return;
    }
    if (!world.logRead) {
      world.logRead = true;
      remember(world, 'log');
      say('Tomas (logbook)', '\u201cOil before flame, girl. A dry wick drinks the dark. Light her at eleven, and the ship will answer with three flashes.\u201d');
      sfx('paper');
      return;
    }
    say('Mara', 'The logbook, the spare glass, a coil of rope. Tomas kept everything a keeper could need.');
    return;
  }

  if (id === 'lantern') {
    if (world.lanternLit) {
      say('Mara', 'The lamp burns steady and gold. Out on the water, the ship answers — three flashes.');
      return;
    }
    if (!world.lanternUnlocked) {
      if (!hasItem(world, 'key')) {
        say('Mara', 'The lantern\u2019s brass hatch is locked shut. The key is hidden somewhere in this cottage.');
        sfx('locked');
        return;
      }
      world.lanternUnlocked = true;
      remember(world, 'lantern');
      say('Mara', 'The key fits the lantern hatch. Now she needs oil — the can is heavy in my hand.');
      sfx('unlock');
      return;
    }
    if (!world.lanternOiled) {
      world.lanternOiled = true;
      remember(world, 'oiled');
      say('Mara', 'Oil glugs into the reservoir. The wick drinks it up, dark and ready.');
      sfx('pour');
      return;
    }
    world.lanternLit = true;
    world.won = true;
    world.winAt = world.time;
    remember(world, 'lit');
    say('Mara', 'The match catches — and the lamp wakes! Gold spills across the sea. The ship will see us. She will see us!');
    sfx('light');
    return;
  }

  if (id === 'gull') {
    say('Gull', gullLine(world));
    sfx('gull');
    return;
  }

  if (id === 'window') {
    say('Mara', windowLine(world));
    sfx('sea');
  }
}

function gullLine(world) {
  if (world.won) return '\u201cKree! Kree!\u201d The gull wheels out over the lit water, crying the good news to the ship.';
  if (world.lanternOiled) return '\u201cKree.\u201d The gull watches the oiled wick and nods, as if it has kept a hundred lamps itself.';
  if (world.chestOpen) return '\u201cKree-kree.\u201d The gull pecks at the logbook, then at the lantern — oil, then flame, it seems to say.';
  if (world.keyTaken) return '\u201cKree!\u201d The gull eyes the brass key and hops closer. It remembers Tomas hiding it, all those years ago.';
  if (world.chartRead) return '\u201cKree-kree.\u201d The gull taps the chart with its beak: midnight tide, eleven o\u2019clock ship. It knows the hour too.';
  return '\u201cKree.\u201d The gull has kept this windowsill for twenty years, through every keeper and every storm.';
}

function windowLine(world) {
  if (world.won) return 'Three flashes from the ship — she has seen the lamp. Mara laughs, and the whole cottage glows.';
  if (world.lanternLit) return 'The beam sweeps the water, gold on black.';
  return 'Dusk thickens over the bay. Somewhere out there, the supply ship is making for the point — and the lamp is still dark.';
}

// The Lantern Keeper's Last Night — every tuning number and colour in one place.
// The scene is a fixed 1280x800 logical canvas; the renderer scales it to the
// window, so no rule below depends on the screen size.

export const SCENE = { width: 1280, height: 800, floorY: 620, horizonY: 300 };

export const WALK = { speed: 620, arriveDistance: 14 };

export const HOTSPOTS = {
  lantern: { x: 640, y: 250, radius: 78, label: 'Brass lantern' },
  chart: { x: 250, y: 250, radius: 82, label: 'Tide chart' },
  chest: { x: 1050, y: 560, radius: 96, label: 'Locked sea chest' },
  gull: { x: 985, y: 205, radius: 62, label: 'Gull on the sill' },
  window: { x: 985, y: 300, radius: 120, label: 'Window to the sea' },
};

export const PALETTE = {
  duskSkyTop: '#2b3a6b',
  duskSkyMid: '#7a5a8c',
  duskSkyLow: '#e8907a',
  seaDeep: '#274b63',
  seaLight: '#4d7d99',
  wall: '#6b4a35',
  wallDark: '#4e3423',
  floor: '#7a5233',
  floorDark: '#5d3d24',
  wood: '#8a5a30',
  woodDark: '#5f3c1e',
  brass: '#d9a441',
  brassBright: '#f6c95e',
  brassDark: '#8a6420',
  paper: '#f2e3c0',
  ink: '#3a2a1a',
  lanternGlow: '#ffbf47',
  flame: '#ffd97a',
  maraCloak: '#31435e',
  maraCloakDark: '#1d2a40',
  maraSkin: '#e8b98d',
  dialogueBg: '#1c130c',
  dialogueBorder: '#d9a441',
  text: '#f6ead2',
  muted: '#c9b18a',
  inventoryBg: '#241a10',
  inventorySlot: '#3a2b18',
  winGold: '#ffd97a',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const UI_FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

export const DIALOGUE_HOLD_MS = 6500;

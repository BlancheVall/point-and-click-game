// The Lantern Keeper's Last Night — rendering: the whole painted cottage
// interior is drawn on one canvas, gradients and shapes only, no images.
// The warm lantern light is the focal point; everything else falls off
// into dusk. HUD (dialogue bar, inventory strip, title) is drawn here too,
// so every screenshot shows the complete game.

import { PALETTE, SCENE, HOTSPOTS, FONT, UI_FONT } from './config.js';
import { hotspotVerb } from './dialogue.js';

export function drawScene(ctx, world) {
  const W = SCENE.width;
  const H = SCENE.height;
  drawWall(ctx, world);
  drawWindow(ctx, world);
  drawChart(ctx, world);
  drawLantern(ctx, world);
  drawChest(ctx, world);
  drawFloorAndRug(ctx, world);
  drawMara(ctx, world);
  drawGull(ctx, world);
  drawLight(ctx, world);
  drawHud(ctx, world);
  if (world.won) drawWinBanner(ctx, world);
}

function drawWall(ctx, world) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE.floorY);
  g.addColorStop(0, PALETTE.wallDark);
  g.addColorStop(1, PALETTE.wall);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE.width, SCENE.floorY);
  // Plank seams and a dado rail, for a hand-painted timber wall.
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 2;
  for (let x = 80; x < SCENE.width; x += 160) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, SCENE.floorY); ctx.stroke();
  }
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, 470, SCENE.width, 14);
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(0, 470, SCENE.width, 3);
  // Framed portrait of old Tomas, the sailor who kept the lamp before Mara.
  ctx.fillStyle = '#2a1c10';
  ctx.fillRect(468, 96, 110, 138);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(474, 102, 98, 126);
  const pg = ctx.createLinearGradient(0, 102, 0, 228);
  pg.addColorStop(0, '#3d5a74');
  pg.addColorStop(1, '#1c2c3d');
  ctx.fillStyle = pg;
  ctx.fillRect(480, 108, 86, 114);
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(523, 148, 20, 0, Math.PI * 2); ctx.fill();
  // White beard of an old sailor, and a thatch of grey hair.
  ctx.fillStyle = '#f0f0e8';
  ctx.beginPath(); ctx.arc(523, 156, 17, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#cfc4ae';
  ctx.beginPath(); ctx.arc(523, 140, 19, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#22303e';
  ctx.fillRect(498, 176, 50, 46);
  ctx.fillStyle = '#c9b18a';
  ctx.font = 'italic 13px ' + FONT;
  ctx.textAlign = 'center';
  ctx.fillText('Tomas, keeper 1952–1988', 523, 248);
}

function drawWindow(ctx, world) {
  const x = 880, y = 120, w = 220, h = 260;
  // Sky at dusk: violet melting into ember orange above a dark sea.
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, PALETTE.duskSkyTop);
  sky.addColorStop(0.55, PALETTE.duskSkyMid);
  sky.addColorStop(1, PALETTE.duskSkyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // Sun sinking, half gone behind the water.
  const sun = ctx.createRadialGradient(x + 150, y + 168, 4, x + 150, y + 168, 60);
  sun.addColorStop(0, '#ffe9b0');
  sun.addColorStop(0.5, '#f6a05e');
  sun.addColorStop(1, 'rgba(246,160,94,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(x + 80, y + 100, 140, 140);
  ctx.fillStyle = '#ffdf9e';
  ctx.beginPath(); ctx.arc(x + 150, y + 168, 26, 0, Math.PI * 2); ctx.fill();
  // Sea with a glittering path under the sun.
  ctx.fillStyle = PALETTE.seaDeep;
  ctx.fillRect(x, y + 200, w, h - 200);
  ctx.fillStyle = PALETTE.seaLight;
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(x + 128 + i * 3, y + 206 + i * 10, 46 - i * 6, 3);
  }
  // The supply ship, small and far, waiting for the light.
  ctx.fillStyle = '#141c28';
  ctx.fillRect(x + 34, y + 212, 52, 10);
  ctx.fillRect(x + 56, y + 192, 5, 22);
  ctx.fillStyle = world.lanternLit ? '#ffd97a' : '#5a6a7a';
  ctx.beginPath(); ctx.arc(x + 58, y + 190, 4, 0, Math.PI * 2); ctx.fill();
  // Window frame and crossbars, and the sill the gull stands on.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 10, y - 10, w + 20, 12);
  ctx.fillRect(x - 10, y + h - 2, w + 20, 12);
  ctx.fillRect(x - 10, y - 10, 12, h + 20);
  ctx.fillRect(x + w - 2, y - 10, 12, h + 20);
  ctx.fillRect(x + w / 2 - 4, y, 8, h);
  ctx.fillRect(x, y + h / 2 - 4, w, 8);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x - 26, y + h, w + 52, 16);
}

function drawChart(ctx, world) {
  const x = 180, y = 170, w = 150, h = 170;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(-0.02);
  ctx.translate(-(x + w / 2), -(y + h / 2));
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 10, y + 10, w - 20, h - 20);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 15px ' + FONT;
  ctx.textAlign = 'center';
  ctx.fillText('TIDE CHART', x + w / 2, y + 32);
  ctx.font = '12px ' + FONT;
  ctx.fillText('High tide — midnight', x + w / 2, y + 56);
  ctx.fillText('Ship passes — 11 pm', x + w / 2, y + 74);
  // A little hand-drawn tide curve.
  ctx.beginPath();
  ctx.moveTo(x + 16, y + 130);
  ctx.bezierCurveTo(x + 50, y + 92, x + 80, y + 148, x + 134, y + 108);
  ctx.stroke();
  ctx.fillStyle = '#7a1f1f';
  ctx.font = 'bold 13px ' + FONT;
  ctx.fillText('LIGHT THE LAMP!', x + w / 2, y + 152);
  ctx.restore();
  // The brass key glints from behind the chart once Mara has read it.
  if (world.keyRevealed && !world.keyTaken) {
    const kx = x + w - 6, ky = y + 96;
    const glint = (Math.sin(world.time * 3) + 1) / 2;
    ctx.fillStyle = 'rgba(246,201,94,' + (0.35 + glint * 0.5) + ')';
    ctx.beginPath(); ctx.arc(kx, ky, 16 + glint * 4, 0, Math.PI * 2); ctx.fill();
    drawKeyShape(ctx, kx, ky, 1);
  }
  drawHotspotRing(ctx, world, 'chart');
}

function drawKeyShape(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.5);
  ctx.scale(s, s);
  ctx.fillStyle = PALETTE.brassBright;
  ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(5, -2.5, 18, 5);
  ctx.fillRect(17, 2, 4, 8);
  ctx.fillRect(11, 2, 4, 6);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawLantern(ctx, world) {
  const x = 640, y = 210;
  // Hanging chain and hook.
  ctx.strokeStyle = '#2a1c10';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x, y - 52); ctx.stroke();
  // Brass body.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath(); ctx.moveTo(x - 34, y - 52); ctx.lineTo(x + 34, y - 52); ctx.lineTo(x + 26, y - 38); ctx.lineTo(x - 26, y - 38); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x - 40, y - 38, 80, 96);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(x - 40, y - 38, 6, 96);
  ctx.fillRect(x + 34, y - 38, 6, 96);
  ctx.fillRect(x - 40, y + 52, 80, 8);
  // Glass: dark and empty, oiled sheen, or burning gold.
  if (world.lanternLit) {
    const fl = ctx.createRadialGradient(x, y + 8, 2, x, y + 8, 34);
    fl.addColorStop(0, '#fff3c4');
    fl.addColorStop(0.6, PALETTE.flame);
    fl.addColorStop(1, '#e8903a');
    ctx.fillStyle = fl;
  } else if (world.lanternOiled) {
    ctx.fillStyle = '#8a6a3a';
  } else {
    ctx.fillStyle = '#2c3440';
  }
  ctx.fillRect(x - 32, y - 32, 64, 84);
  // Flame flicker when lit.
  if (world.lanternLit) {
    const f = Math.sin(world.time * 9) * 3;
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.moveTo(x, y - 26 + f);
    ctx.quadraticCurveTo(x + 12, y + 4, x, y + 22);
    ctx.quadraticCurveTo(x - 12, y + 4, x, y - 26 + f);
    ctx.fill();
  }
  // Brass base, handle, and the little locked hatch.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath(); ctx.moveTo(x - 40, y + 60); ctx.lineTo(x + 40, y + 60); ctx.lineTo(x + 30, y + 74); ctx.lineTo(x - 30, y + 74); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PALETTE.brassBright;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y - 52, 16, Math.PI, 0); ctx.stroke();
  if (!world.lanternUnlocked) {
    ctx.fillStyle = '#3a2a12';
    ctx.fillRect(x - 9, y + 20, 18, 16);
    ctx.fillStyle = PALETTE.brassBright;
    ctx.beginPath(); ctx.arc(x, y + 26, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#c9b18a';
  ctx.font = 'italic 14px ' + FONT;
  ctx.textAlign = 'center';
  ctx.fillText(world.lanternLit ? 'The lamp burns!' : 'The great brass lantern', x, y + 100);
  drawHotspotRing(ctx, world, 'lantern');
}

function drawChest(ctx, world) {
  const x = 980, y = 520, w = 150, h = 90;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + h + 8, w / 2 + 8, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x + 6, y + 6, w - 12, h - 12);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(x - 4, y + 8, 12, h - 16);
  ctx.fillRect(x + w - 8, y + 8, 12, h - 16);
  // Lid: closed, or open with the logbook glowing inside.
  if (world.chestOpen) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.9);
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(0, -26, w, 26);
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(0, -26, w, 6);
    ctx.restore();
    ctx.fillStyle = PALETTE.paper;
    ctx.fillRect(x + 28, y + 18, 94, 52);
    ctx.strokeStyle = PALETTE.ink;
    ctx.strokeRect(x + 28, y + 18, 94, 52);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '11px ' + FONT;
    ctx.textAlign = 'center';
    ctx.fillText('TOMAS\u2019 LOG', x + 75, y + 38);
    ctx.fillText('oil before flame', x + 75, y + 56);
  } else {
    ctx.fillStyle = PALETTE.woodDark;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 22); ctx.quadraticCurveTo(x + w / 2, y - 40, x + w, y - 22); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(x + w / 2 - 14, y - 6, 28, 26);
    ctx.fillStyle = '#3a2a12';
    ctx.beginPath(); ctx.arc(x + w / 2, y + 8, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#c9b18a';
  ctx.font = 'italic 14px ' + FONT;
  ctx.textAlign = 'center';
  ctx.fillText(world.chestOpen ? 'The sea chest stands open' : 'A locked sea chest', x + w / 2, y + h + 30);
  drawHotspotRing(ctx, world, 'chest');
}

function drawFloorAndRug(ctx, world) {
  const g = ctx.createLinearGradient(0, SCENE.floorY, 0, SCENE.height);
  g.addColorStop(0, PALETTE.floor);
  g.addColorStop(1, PALETTE.floorDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, SCENE.floorY, SCENE.width, SCENE.height - SCENE.floorY);
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  for (let y = SCENE.floorY + 34; y < SCENE.height; y += 34) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(SCENE.width, y); ctx.stroke();
  }
  // A braided rug under the lantern's light, on the visible floor strip.
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath(); ctx.ellipse(640, 636, 260, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#9a4a3a';
  ctx.beginPath(); ctx.ellipse(640, 636, 210, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a06a';
  ctx.beginPath(); ctx.ellipse(640, 636, 150, 8, 0, 0, Math.PI * 2); ctx.fill();
  // A small table with a candle and a mug, for cottage life.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(120, 560, 130, 12);
  ctx.fillRect(130, 572, 10, 48);
  ctx.fillRect(230, 572, 10, 48);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(150, 528, 12, 32);
  ctx.fillStyle = '#ffdf9e';
  ctx.beginPath(); ctx.arc(156, 522, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a7a9a';
  ctx.fillRect(196, 536, 22, 24);
}

function drawMara(ctx, world) {
  const x = world.maraX;
  const bob = world.walking ? Math.sin(world.time * 14) * 3 : Math.sin(world.time * 2) * 1.5;
  const baseY = 636;
  const f = world.maraFacing;
  ctx.save();
  ctx.translate(x, baseY + bob);
  ctx.scale(f, 1);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 4 - bob, 42, 8, 0, 0, Math.PI * 2); ctx.fill();
  // Cloak: a readable bell silhouette in deep blue, gold hem and clasp.
  ctx.fillStyle = PALETTE.maraCloak;
  ctx.beginPath();
  ctx.moveTo(0, -108);
  ctx.quadraticCurveTo(24, -104, 28, -58);
  ctx.quadraticCurveTo(34, -20, 38, 0);
  ctx.lineTo(-38, 0);
  ctx.quadraticCurveTo(-34, -20, -28, -58);
  ctx.quadraticCurveTo(-24, -104, 0, -108);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.maraCloakDark;
  ctx.beginPath();
  ctx.moveTo(-38, -6); ctx.lineTo(38, -6); ctx.lineTo(38, 0); ctx.lineTo(-38, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.brassBright;
  ctx.beginPath(); ctx.arc(0, -78, 5, 0, Math.PI * 2); ctx.fill();
  // Hood up, face in warm shadow with a hint of cheek and hair.
  ctx.fillStyle = PALETTE.maraCloakDark;
  ctx.beginPath(); ctx.arc(0, -118, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.maraSkin;
  ctx.beginPath(); ctx.arc(4, -116, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath(); ctx.arc(2, -128, 16, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#1c130c';
  ctx.beginPath(); ctx.arc(9, -118, 2, 0, Math.PI * 2); ctx.fill();
  // One arm reaching toward the room, the other holding her shawl.
  ctx.strokeStyle = PALETTE.maraCloak;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(14, -72); ctx.lineTo(34, -52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, -72); ctx.lineTo(-26, -46); ctx.stroke();
  ctx.restore();
  // Name tag above Mara's hood, clear of the dialogue bar below.
  ctx.fillStyle = 'rgba(20,14,8,0.75)';
  ctx.fillRect(x - 34, baseY - 172, 68, 20);
  ctx.fillStyle = PALETTE.text;
  ctx.font = '13px ' + UI_FONT;
  ctx.textAlign = 'center';
  ctx.fillText('Mara', x, baseY - 158);
}

function drawGull(ctx, world) {
  const x = 985, y = 378;
  const hop = Math.sin(world.time * 2.2) * 2;
  ctx.save();
  ctx.translate(x, y + hop);
  ctx.fillStyle = '#f2f2ee';
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 16, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(20, -14, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8a33d';
  ctx.beginPath(); ctx.moveTo(28, -16); ctx.lineTo(40, -12); ctx.lineTo(28, -9); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c130c';
  ctx.beginPath(); ctx.arc(23, -16, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9c9c2';
  ctx.beginPath(); ctx.ellipse(-8, -4, 18, 7, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8a33d';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-6, 14); ctx.lineTo(-6, 24); ctx.moveTo(6, 14); ctx.lineTo(6, 24); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#c9b18a';
  ctx.font = 'italic 13px ' + FONT;
  ctx.textAlign = 'center';
  ctx.fillText('A gull, keeping watch', x, y + 44);
  drawHotspotRing(ctx, world, 'gull');
}

function drawLight(ctx, world) {
  // The lantern's warm pool of light is the focal point: it grows as the
  // lamp is oiled, and blazes once lit, washing the cottage gold.
  const x = 640, y = 220;
  const r = world.lanternLit ? 460 : world.lanternOiled ? 300 : 220;
  const a = world.lanternLit ? 0.5 : world.lanternOiled ? 0.32 : 0.22;
  const g = ctx.createRadialGradient(x, y, 10, x, y, r);
  g.addColorStop(0, 'rgba(255,191,71,' + a + ')');
  g.addColorStop(1, 'rgba(255,191,71,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE.width, SCENE.height);
  if (world.lanternLit) {
    // A beam out of the window, across the sea to the ship.
    ctx.save();
    ctx.globalAlpha = 0.22 + Math.sin(world.time * 3) * 0.03;
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath();
    ctx.moveTo(1100, 240);
    ctx.lineTo(1280, 258);
    ctx.lineTo(1280, 332);
    ctx.lineTo(1100, 302);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Dusk vignette lifts: the room is bright now.
    ctx.fillStyle = 'rgba(255,220,140,0.08)';
    ctx.fillRect(0, 0, SCENE.width, SCENE.height);
  } else {
    // Dusk vignette while the lamp is dark.
    const v = ctx.createRadialGradient(640, 380, 200, 640, 380, 760);
    v.addColorStop(0, 'rgba(10,8,20,0)');
    v.addColorStop(1, 'rgba(10,8,20,0.42)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, SCENE.width, SCENE.height);
  }
}

function drawHotspotRing(ctx, world, id) {
  if (world.hover !== id) return;
  const spot = HOTSPOTS[id];
  if (!spot) return;
  const pulse = 1 + Math.sin(world.time * 4) * 0.06;
  ctx.save();
  ctx.strokeStyle = 'rgba(246,201,94,0.95)';
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.arc(spot.x, spot.y, spot.radius * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawHud(ctx, world) {
  // Title ribbon.
  ctx.fillStyle = 'rgba(20,14,8,0.82)';
  ctx.fillRect(0, 0, SCENE.width, 46);
  ctx.fillStyle = PALETTE.winGold;
  ctx.font = 'bold 22px ' + FONT;
  ctx.textAlign = 'left';
  ctx.fillText('The Lantern Keeper\u2019s Last Night', 20, 31);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '14px ' + UI_FONT;
  ctx.textAlign = 'right';
  ctx.fillText(world.won ? 'The ship is saved!' : 'Light the lamp before eleven', SCENE.width - 20, 30);
  ctx.textAlign = 'center';
  // Hover label: the cursor's answer, right under the pointer.
  if (world.hover && world.hoverLabel) {
    const label = world.hoverLabel;
    ctx.font = 'bold 15px ' + UI_FONT;
    const w = ctx.measureText(label).width + 24;
    const lx = Math.max(12, Math.min(world.mouseX - w / 2, SCENE.width - w - 12));
    const ly = Math.max(56, world.mouseY - 42);
    ctx.fillStyle = 'rgba(20,14,8,0.9)';
    ctx.fillRect(lx, ly, w, 28);
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(lx, ly, w, 28);
    ctx.fillStyle = PALETTE.winGold;
    ctx.fillText(label, lx + w / 2, ly + 19);
  }
  // Dialogue bar.
  const dy = 648;
  ctx.fillStyle = PALETTE.dialogueBg;
  ctx.fillRect(40, dy, SCENE.width - 80, 66);
  ctx.strokeStyle = PALETTE.dialogueBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(40, dy, SCENE.width - 80, 66);
  ctx.fillStyle = PALETTE.winGold;
  ctx.font = 'bold 15px ' + UI_FONT;
  ctx.textAlign = 'left';
  ctx.fillText(world.dialogue.speaker + ':', 60, dy + 24);
  ctx.fillStyle = PALETTE.text;
  ctx.font = '16px ' + FONT;
  wrapText(ctx, world.dialogue.text, 60, dy + 46, SCENE.width - 160, 20);
  // Inventory strip: two objects from the start, more as Mara finds them.
  const iy = 726;
  ctx.fillStyle = PALETTE.inventoryBg;
  ctx.fillRect(40, iy, SCENE.width - 80, 62);
  ctx.strokeStyle = '#5a4526';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, iy, SCENE.width - 80, 62);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = 'bold 12px ' + UI_FONT;
  ctx.fillText('INVENTORY', 56, iy + 20);
  ctx.fillText('Click a hotspot to use it — click the floor to walk', 56, iy + 44);
  world.inventory.forEach((item, i) => {
    const sx = 560 + i * 150;
    const sy = iy + 6;
    ctx.fillStyle = world.selected === item.id ? '#5a4526' : PALETTE.inventorySlot;
    ctx.fillRect(sx, sy, 138, 50);
    ctx.strokeStyle = world.selected === item.id ? PALETTE.winGold : '#7a6238';
    ctx.strokeRect(sx, sy, 138, 50);
    drawItemIcon(ctx, item.kind, sx + 24, sy + 25);
    ctx.fillStyle = PALETTE.text;
    ctx.font = '14px ' + UI_FONT;
    ctx.textAlign = 'left';
    ctx.fillText(item.name, sx + 48, sy + 30);
  });
  ctx.textAlign = 'center';
  // Objective line, top right under the ribbon, so the goal is never lost.
  ctx.fillStyle = 'rgba(20,14,8,0.7)';
  ctx.fillRect(SCENE.width - 330, 54, 310, 26);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '13px ' + UI_FONT;
  ctx.fillText(objectiveLine(world), SCENE.width - 175, 72);
}

function objectiveLine(world) {
  if (world.won) return 'Done — the lamp is lit!';
  if (world.lanternOiled) return 'Goal: light the lantern';
  if (world.lanternUnlocked) return 'Goal: oil the lantern';
  if (world.keyTaken) return 'Goal: open the sea chest';
  if (world.chartRead) return 'Goal: take the brass key';
  return 'Goal: read the tide chart';
}

function drawItemIcon(ctx, kind, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (kind === 'oil') {
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath(); ctx.ellipse(0, 4, 12, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-4, -14, 8, 12);
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(6, -8); ctx.lineTo(14, -14); ctx.stroke();
    ctx.fillStyle = PALETTE.brassBright;
    ctx.beginPath(); ctx.arc(-2, 2, 3, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 'matches') {
    ctx.fillStyle = '#8a5a30';
    ctx.fillRect(-12, -6, 24, 12);
    ctx.fillStyle = '#e8e0c8';
    ctx.fillRect(-9, -3, 4, 6);
    ctx.fillRect(-1, -3, 4, 6);
    ctx.fillRect(7, -3, 4, 6);
    ctx.fillStyle = '#c23b2e';
    ctx.fillRect(-9, -5, 4, 3);
    ctx.fillRect(-1, -5, 4, 3);
    ctx.fillRect(7, -5, 4, 3);
  } else if (kind === 'key') {
    drawKeyShape(ctx, 0, 0, 1.2);
  }
  ctx.restore();
}

function drawWinBanner(ctx, world) {
  const t = Math.min(1, (world.time - world.winAt) / 1.2);
  ctx.save();
  ctx.globalAlpha = t;
  ctx.fillStyle = 'rgba(20,14,8,0.78)';
  ctx.fillRect(240, 250, 800, 170);
  ctx.strokeStyle = PALETTE.winGold;
  ctx.lineWidth = 3;
  ctx.strokeRect(240, 250, 800, 170);
  ctx.fillStyle = PALETTE.winGold;
  ctx.font = 'bold 40px ' + FONT;
  ctx.textAlign = 'center';
  ctx.fillText('The Lamp Is Lit!', 640, 312);
  ctx.fillStyle = PALETTE.text;
  ctx.font = '19px ' + FONT;
  ctx.fillText('Three flashes answer from the ship. Mara kept the light —', 640, 352);
  ctx.fillText('and the last night of the old lighthouse ends in gold.', 640, 380);
  ctx.font = '15px ' + UI_FONT;
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText('Click anywhere to play again', 640, 406);
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text || '').split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}

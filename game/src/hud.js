// The fishing HUD's fight pieces: the coach card that names what the fish is doing and what to do
// back, with a small pull diagram, and the spot x time matrix the planner draws. Layout only; the
// fight's numbers come from fishing.js and the matrix from tides.js.

import { FONT, PALETTE, SPOTS } from './config.js';
import { behaviourById, speciesById } from './fish.js';
import { fishPull } from './fishing.js';
import { WATCHES, bestSpots, spotRun } from './tides.js';
import { chip, panel, text } from './render.js';

/**
 * The fight coaching: the species' behaviour as a named tell, its counter, and the reel call for
 * this moment (RUN while the fish is running, REEL while the water is quiet, EASE out of the red).
 * The wave under it is the diagram: the fish's pull drawn over the last seconds of the fight.
 */
export function drawCoach(ctx, fight, cast) {
  const species = speciesById(cast.speciesId);
  const behaviour = behaviourById(species.behaviour);
  const running = !!fight.run;
  const call = fight.tension > 95 ? 'EASE' : running ? 'RUN' : 'REEL';
  const callColor = call === 'EASE' ? PALETTE.bad : call === 'RUN' ? PALETTE.warn : PALETTE.good;
  const box = { x: 14, y: 300, w: 250, h: 150 };
  panel(ctx, box.x, box.y, box.w, box.h, { fill: 'rgba(23,37,43,0.82)', border: PALETTE.paper, lw: 1.5, shadow: false });
  text(ctx, 'FIGHT COACH', box.x + 12, box.y + 20, { size: 9, weight: 800, tracking: 2, color: '#b9c8c6' });
  text(ctx, behaviour.name, box.x + 12, box.y + 44, { size: 18, weight: 900, color: PALETTE.paper, font: FONT.serif });
  text(ctx, behaviour.tell, box.x + 12, box.y + 62, { size: 9, weight: 700, color: '#d8e2df' });
  text(ctx, behaviour.counter, box.x + 12, box.y + 78, { size: 9, weight: 700, color: PALETTE.accent2 });

  // The diagram: the pull wave, the band it wants, and the now marker.
  const dx = box.x + 12;
  const dy = box.y + 92;
  const dw = box.w - 24;
  const dh = 34;
  ctx.save();
  ctx.fillStyle = 'rgba(214,239,220,0.18)';
  ctx.fillRect(dx, dy, dw, dh);
  ctx.strokeStyle = 'rgba(240,248,244,0.9)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let step = 0; step <= 48; step += 1) {
    const u = step / 48;
    const probe = { ...fight, phase: fight.phase - (1 - u) * 5, run: u > 0.78 && running };
    const pull = Math.min(1, fishPull(probe, species) / 40);
    const px = dx + u * dw;
    const py = dy + dh - pull * dh;
    if (step === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  const nowY = dy + dh - Math.min(1, fishPull(fight, species) / 40) * dh;
  ctx.fillStyle = callColor;
  ctx.beginPath();
  ctx.arc(dx + dw - 2, nowY, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  text(ctx, 'PULL', dx, dy + dh + 12, { size: 8, weight: 800, color: '#b9c8c6', tracking: 1.5 });
  text(ctx, `${Math.round(fight.progress ?? 0)}% LANDED`, box.x + box.w - 12, dy + dh + 12, { size: 8, weight: 800, align: 'right', color: '#b9c8c6' });
  chip(ctx, call, box.x + box.w - 78, box.y + 12, { fill: callColor, color: PALETTE.paper, size: 12 });
  text(ctx, `${fight.runCount ?? 0} RUNS`, box.x + box.w - 12, box.y + 44, { size: 8, weight: 800, align: 'right', color: '#b9c8c6', tracking: 1 });
}

/**
 * The spots x time matrix: eight spot rows, four watch columns, each cell the spot's run that
 * watch (1..5, shaded). The best spot for a watch is ringed, and the current spot and watch are
 * marked, so a plan can put the right water against the right hour.
 */
export function drawMatrix(ctx, game, frame, x, y, { spot = null, watch = 0, onPick = null, cellW = 60, cellH = 16 } = {}) {
  WATCHES.forEach((label, index) => {
    text(ctx, label, x + 88 + index * cellW + cellW / 2, y - 8, {
      size: 8, weight: 800, align: 'center', color: index === watch ? PALETTE.accent : PALETTE.muted, tracking: 1,
    });
  });
  SPOTS.forEach((spotRow, rowIndex) => {
    const cy = y + rowIndex * (cellH + 2);
    const current = spotRow.id === (spot ?? game.spot);
    text(ctx, spotRow.short, x + 82, cy + 13, { size: 9, weight: 800, align: 'right', color: current ? PALETTE.ink : PALETTE.muted });
    for (let col = 0; col < WATCHES.length; col += 1) {
      const run = spotRun(spotRow.id, col);
      const best = bestSpots(col)[0]?.spot.id === spotRow.id;
      const cx = x + 88 + col * cellW;
      ctx.fillStyle = run >= 4 ? PALETTE.accent : run === 3 ? PALETTE.accent2 : run === 2 ? '#e8dcc4' : '#efe6d2';
      ctx.fillRect(cx, cy, cellW - 4, cellH);
      if (best) {
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx - 1, cy - 1, cellW - 2, cellH + 2);
      }
      text(ctx, `${run}`, cx + (cellW - 4) / 2, cy + 13, {
        size: 9, weight: 900, align: 'center', color: run >= 3 ? PALETTE.ink : PALETTE.muted, font: FONT.num,
      });
      if (onPick) {
        frame.region(`matrix:${spotRow.id}:${col}`, cx, cy, cellW - 4, cellH);
        if (frame.pressed(`matrix:${spotRow.id}:${col}`)) onPick(spotRow.id, col);
      }
    }
  });
  text(ctx, 'RUN 1-5 · RINGED: BEST SPOT THAT WATCH', x + 88, y + SPOTS.length * (cellH + 2) + 10, {
    size: 8, weight: 600, color: PALETTE.muted,
  });
}

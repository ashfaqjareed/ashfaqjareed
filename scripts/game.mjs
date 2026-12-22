// Animated snakes and ladders. The route is fixed so every ladder and snake gets used.
import { C, canvas, wrap, width, star } from './draw.mjs';

const COLS = 10, ROWS = 5;
const LADDERS = [[3, 24], [15, 36], [21, 42]];
const SNAKES = [[28, 9], [38, 20], [48, 30]];
const SPINS = [2, 4, 6, 2, 1, 6, 6, 6, 4, 4];
const STEP = 0.24, SPIN = 1, SLIDE = 1, REST = 1.5, END = 3.5;
const f = (v) => Number(v.toFixed(2));

export function board(g, m) {
  const w = m ? 400 : 840;
  const cell = m ? 34.4 : 51;
  const bx = m ? 28 : 34;
  const by = m ? 30 : 34;
  const bw = cell * COLS, bh = cell * ROWS;
  const h = Math.ceil(m ? by + bh + 158 : by * 2 + bh);
  const s = canvas(w, h, `Snakes and ladders. Ladders: ${g.ladders.join(', ')}. Snakes: ${g.snakes.join(', ')}. Finish: ${g.win}.`);
  s.tile(C.cobalt);

  const at = (n) => {
    const row = Math.floor((n - 1) / COLS);
    const c = (n - 1) % COLS;
    return [bx + ((row % 2 ? COLS - 1 - c : c) + 0.5) * cell, by + (ROWS - row - 0.5) * cell];
  };

  // Squares
  s.add(`<rect x="${bx - 6}" y="${by - 6}" width="${bw + 12}" height="${bh + 12}" rx="14" fill="${C.ink}"/>`);
  for (let n = 1; n <= COLS * ROWS; n++) {
    const [x, y] = at(n);
    const last = n === COLS * ROWS;
    const fill = last ? C.lime : (Math.round((x - bx) / cell - 0.5) + Math.round((y - by) / cell - 0.5)) % 2 ? '#FFFFFF' : '#F0E6D0';
    s.add(`<rect x="${f(x - cell / 2 + 1)}" y="${f(y - cell / 2 + 1)}" width="${f(cell - 2)}" height="${f(cell - 2)}" rx="${m ? 5 : 8}" fill="${fill}"/>`);
    if (last) s.add(star(x, y, cell * 0.34, C.ink));
    else if (!m) s.add(s.text(String(n), x - cell / 2 + 6, y - cell / 2 + 16, { size: 12, fill: '#8B806A' }));
  }

  const k = cell / 51;
  g.ladders.slice(0, 3).forEach((_, i) => s.add(ladder(at(LADDERS[i][0]), at(LADDERS[i][1]), k)));
  g.snakes.slice(0, 3).forEach((_, i) => s.add(snake(at(SNAKES[i][0]), at(SNAKES[i][1]), k, [C.lime, '#8FA5FF', C.lime][i], i)));

  // Work out the whole game as timed positions
  const jumps = new Map([
    ...g.ladders.slice(0, 3).map((label, i) => [LADDERS[i][0], { to: LADDERS[i][1], label, up: true }]),
    ...g.snakes.slice(0, 3).map((label, i) => [SNAKES[i][0], { to: SNAKES[i][1], label, up: false }]),
  ]);
  const move = [[0, ...at(1)]];
  const spins = [[0, 0]];
  const notes = [];
  let t = 0.6, pos = 1, angle = 0;
  for (let turn = 0; pos < 50 && turn < 60; turn++) {
    const roll = Math.min(SPINS[turn] ?? 3, 50 - pos);
    spins.push([t, angle]);
    angle = Math.ceil(angle / 360) * 360 + 360 + (roll - 1) * 60 + 30;
    t += SPIN;
    spins.push([t, angle]);
    t += 0.15;
    for (let i = 0; i < roll; i++) {
      const [x0, y0] = at(pos), [x1, y1] = at(++pos);
      move.push([t, x0, y0], [t + STEP / 2, (x0 + x1) / 2, Math.min(y0, y1) - cell * 0.3], [t + STEP, x1, y1]);
      t += STEP;
    }
    const jump = jumps.get(pos);
    if (jump) {
      t += 0.2;
      move.push([t, ...at(pos)]);
      notes.push({ from: t, label: jump.label, up: jump.up });
      pos = jump.to;
      t += SLIDE;
      move.push([t, ...at(pos)]);
      t += REST;
    } else t += 0.3;
  }
  notes.push({ from: t, label: g.win, up: true, win: true });
  t += END;
  const total = t;
  const loop = (attrs, keys) => `dur="${f(total)}s" repeatCount="indefinite" keyTimes="${keys.map(([q]) => Math.min(1, q / total).toFixed(5)).join(';')};1" ${attrs}`;
  const vals = (keys, pick) => [...keys, keys.at(-1)].map(pick).join(';');

  // Player
  const r = cell * 0.27;
  const pawn = `<ellipse cx="0" cy="${f(r * 1.05)}" rx="${f(r)}" ry="${f(r * 0.32)}" fill="${C.ink}" opacity=".3"/>
    <path d="M${f(-r)} ${f(r)}c0-${f(r * 0.9)} ${f(r * 0.5)}-${f(r)} ${f(r * 0.55)}-${f(r * 1.5)}h${f(r * 0.9)}c0 ${f(r * 0.5)} ${f(r * 0.55)} ${f(r * 0.6)} ${f(r * 0.55)} ${f(r * 1.5)}z" fill="${C.orange}" stroke="${C.ink}" stroke-width="${f(3 * k + 0.5)}" stroke-linejoin="round"/>
    <circle cy="${f(-r * 0.95)}" r="${f(r * 0.72)}" fill="${C.orange}" stroke="${C.ink}" stroke-width="${f(3 * k + 0.5)}"/>`;
  const [fx, fy] = at(1);
  s.add(`<g class="move" transform="translate(${f(fx)} ${f(fy)})">${pawn}<animateTransform attributeName="transform" type="translate" ${loop('', move)} values="${vals(move, ([, x, y]) => `${f(x)} ${f(y)}`)}"/></g>`,
    `<g class="still" style="display:none" transform="translate(${at(50).map(f).join(' ')})">${pawn}</g>`);

  // Spinner
  const [cx, cy, sr] = m ? [82, by + bh + 80, 48] : [bx + bw + 131, by + 82, 78];
  const tint = [C.orange, C.cream, C.lime, C.cream, C.orange, C.cream];
  s.add(`<circle cx="${cx}" cy="${cy}" r="${sr + 5}" fill="${C.ink}"/>`);
  for (let i = 0; i < 6; i++) {
    const p = (a, rad) => [cx + rad * Math.sin((a * Math.PI) / 180), cy - rad * Math.cos((a * Math.PI) / 180)];
    const [ax, ay] = p(i * 60, sr), [zx, zy] = p(i * 60 + 60, sr), [lx, ly] = p(i * 60 + 30, sr * 0.72);
    const size = sr * 0.31;
    s.add(`<path d="M${cx} ${cy}L${f(ax)} ${f(ay)}A${sr} ${sr} 0 0 1 ${f(zx)} ${f(zy)}z" fill="${tint[i]}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`,
      s.text(String(i + 1), lx - width(String(i + 1), size, 'display') / 2, ly + size * 0.35, { size, face: 'display' }));
  }
  s.add(`<g transform="translate(${cx} ${cy})"><g><path d="M0 ${f(-sr * 0.56)}L${f(sr * 0.13)} ${f(sr * 0.1)}H${f(-sr * 0.13)}z" fill="${C.ink}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
    <animateTransform attributeName="transform" type="rotate" ${loop(`calcMode="spline" keySplines="${Array(spins.length).fill('.2 .7 .2 1').join(';')}"`, spins)} values="${vals(spins, ([, a]) => a)}"/></g><circle r="${f(sr * 0.17)}" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/></g>`);

  // What just happened
  const nx = m ? 150 : bx + bw + 32;
  const nw = m ? w - 150 - 28 : w - nx - 32;
  const ny = m ? cy : by + 212;
  notes.unshift({ from: 0, label: 'Spin, climb, slip, repeat', start: true });
  notes.forEach((n, i) => {
    const to = notes[i + 1]?.from ?? total;
    const size = m ? 20 : 22;
    const lines = wrap(n.label, size, nw, 'display');
    const y = ny - ((lines.length - 1) * size * 1.15) / 2 + (m ? 12 : 14);
    const head = n.start ? '' : n.win ? 'Finish' : n.up ? 'Ladder' : 'Snake';
    const inner = (head ? s.text(head, m ? nx : nx + (nw - width(head, 16, 'bold')) / 2, y - size * 1.15, { size: 16, face: 'bold', fill: n.up ? C.lime : '#FFB08A' }) : '')
      + lines.map((l, j) => s.text(l, m ? nx : nx + (nw - width(l, size, 'display')) / 2, y + j * size * 1.15, { size, face: 'display', fill: C.white })).join('');
    const on = i === 0 ? [[0, 1], [to, 0]] : [[0, 0], [n.from, 1], ...(to < total ? [[to, 0]] : [])];
    s.add(`<g class="move" opacity="${i ? 0 : 1}">${inner}<animate attributeName="opacity" ${loop('calcMode="discrete"', on)} values="${vals(on, ([, v]) => v)}"/></g>`);
    if (n.win) s.add(`<g class="still" style="display:none">${inner}</g>`);
  });
  return s.render();
}

function ladder([x0, y0], [x1, y1], k) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const [ux, uy] = [(x1 - x0) / len, (y1 - y0) / len];
  const [px, py] = [-uy * 9 * k, ux * 9 * k];
  let d = `M${f(x0 + px)} ${f(y0 + py)}L${f(x1 + px)} ${f(y1 + py)}M${f(x0 - px)} ${f(y0 - py)}L${f(x1 - px)} ${f(y1 - py)}`;
  const n = Math.round(len / (16 * k));
  for (let i = 1; i < n; i++) {
    const [x, y] = [x0 + (ux * len * i) / n, y0 + (uy * len * i) / n];
    d += `M${f(x + px)} ${f(y + py)}L${f(x - px)} ${f(y - py)}`;
  }
  return `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${C.ink}" stroke-width="${f(9 * k)}"/><path d="${d}" stroke="${C.orange}" stroke-width="${f(4.5 * k)}"/></g>`;
}

function snake([x0, y0], [x1, y1], k, color, i) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const [ux, uy] = [(x1 - x0) / len, (y1 - y0) / len];
  const pts = Array.from({ length: 41 }, (_, j) => {
    const q = j / 40;
    const off = Math.sin(q * Math.PI * 3) * 11 * k * (i % 2 ? -1 : 1);
    return [x0 + (x1 - x0) * q - uy * off, y0 + (y1 - y0) * q + ux * off];
  });
  const d = `M${pts.map((p) => p.map(f).join(' ')).join('L')}`;
  const a = f((Math.atan2(pts[0][1] - pts[3][1], pts[0][0] - pts[3][0]) * 180) / Math.PI);
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${C.ink}" stroke-width="${f(17 * k)}"/><path d="${d}" stroke="${color}" stroke-width="${f(11 * k)}"/><path d="${d}" stroke="${C.ink}" stroke-width="${f(3 * k)}" stroke-dasharray="${f(k)} ${f(11 * k)}"/></g>
    <g transform="translate(${f(x0)} ${f(y0)}) rotate(${a}) scale(${f(k)})"><path d="M13 0h9m0 0l5-4m-5 4l5 4" stroke="${C.orange}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse rx="15" ry="12" fill="${color}" stroke="${C.ink}" stroke-width="3.500"/><circle cx="4" cy="-5" r="2.600" fill="${C.ink}"/><circle cx="4" cy="5" r="2.600" fill="${C.ink}"/></g>`;
}

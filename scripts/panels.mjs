// One function per picture. `m` is true for the phone version.
import { C, ICONS, THEMES, canvas, wrap, width, stops, fit, uiIcon, toolIcon, star } from './draw.mjs';
import { ART, ART_CSS, heroArt, heroPhoto } from './art.mjs';

const FULL = (m) => (m ? 400 : 840);

export function hero(p, photo, m) {
  const w = FULL(m);
  const h = m ? (photo ? 592 : 516) : 306;
  const x = m ? 32 : 44;
  const s = canvas(w, h, `${p.name}. ${p.typing.join(', ')}. ${p.location}. ${p.availability}.`);
  s.tile(C.orange);

  // Background: faint grid and a slow north star
  const grid = [];
  for (let gx = 42; gx < w; gx += 42) grid.push(`M${gx} 0V${h}`);
  for (let gy = 42; gy < h; gy += 42) grid.push(`M0 ${gy}H${w}`);
  const [sx, sy, sr] = m ? [215, 420, 200] : [680, 153, 230];
  s.css.push('.turn{transform-box:fill-box;transform-origin:center;animation:turn 60s linear infinite}@keyframes turn{to{transform:rotate(360deg)}}',
    '.ch{opacity:0;animation:ch .01s linear forwards}@keyframes ch{to{opacity:1}}',
    '.blink{animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}',
    '.live{animation:live 2s ease-in-out infinite}@keyframes live{50%{opacity:.25}}');
  s.add(s.clip(`<path d="${grid.join('')}" stroke="#fff" stroke-opacity=".09"/><g class="turn">${star(sx, sy, sr, C.ember)}</g>`));

  const art = photo ? heroPhoto(C, photo) : heroArt(C);
  s.css.push(...art.css);
  s.add(m ? s.clip(`<g transform="translate(${photo ? 74 : 92} 368) scale(${photo ? 0.98 : 0.9})">${art.svg}</g>`) : `<g transform="translate(545 ${photo ? 34 : 42})">${art.svg}</g>`);

  // Availability
  const pw = width(p.availability, 15, 'bold') + 46;
  s.add(`<rect x="${x}" y="34" width="${pw}" height="32" rx="16" fill="${C.lime}"/><circle class="live" cx="${x + 18}" cy="50" r="5" fill="${C.ink}"/>`,
    s.text(p.availability, x + 32, 55.5, { size: 15, face: 'bold' }));

  // Name, typed letter by letter
  const parts = p.name.split(/\s+/);
  const lines = m || parts.length < 3 ? parts : [parts.slice(0, -1).join(' '), parts.at(-1)];
  const max = m ? w - x * 2 : 470;
  const size = Math.min(...lines.map((l) => fit(l, m ? 66 : 70, max, 'display')));
  const lead = size * 0.98;
  const top = (m ? 90 : 88) + size * 0.76;
  const START = 0.3, KEY = 0.085;
  const caret = [];
  let k = 0;
  lines.forEach((line, row) => {
    const at = stops(line, size, 'display');
    const first = k;
    s.add(s.text(line, x, top + row * lead, {
      size, face: 'display', fill: C.white,
      each: (i) => ` class="ch" style="animation-delay:${(START + (first + i) * KEY).toFixed(2)}s"`,
    }));
    [...line].forEach((_, i) => caret.push([START + (first + i) * KEY, x + at[i + 1] + 4, top + row * lead - size * 0.72]));
    k += line.length;
  });
  const end = START + k * KEY + 0.2;
  const key = (i) => caret.map((c) => c[i].toFixed(1)).join(';');
  const times = caret.map((c, i) => (i ? c[0] / end : 0).toFixed(4)).join(';');
  const run = `dur="${end.toFixed(2)}s" calcMode="discrete" fill="freeze" keyTimes="${times}"`;
  s.add(`<rect class="move" width="5" height="${(size * 0.78).toFixed(1)}" fill="${C.ink}" x="${x}" y="${top - size * 0.72}"><animate attributeName="x" ${run} values="${key(1)}"/><animate attributeName="y" ${run} values="${key(2)}"/><set attributeName="opacity" to="0" begin="${end.toFixed(2)}s"/></rect>`);

  const roleY = top + (lines.length - 1) * lead + (m ? 44 : 48);
  roles(s, p.typing, x, roleY, max, m ? 24 : 27, end);

  const ly = roleY + (m ? 34 : 38);
  s.add(uiIcon('map-pin', x - 3, ly - 17, 22, C.ink), s.text(p.location, x + 23, ly, { size: 17 }));
  return s.render();
}

/** Types each role, waits, deletes it, then moves on. Loops forever. */
function roles(s, list, x, y, max, base, begin) {
  const size = Math.min(...list.map((r) => fit(r, base, max - 10, 'bold')));
  const TYPE = 0.06, HOLD = 1.7, ERASE = 0.028, GAP = 0.25;
  const total = list.reduce((t, r) => t + r.length * (TYPE + ERASE) + HOLD + GAP, 0);
  const caret = [[0, x + 3]];
  let t = 0;
  list.forEach((role, i) => {
    const at = stops(role, size, 'bold');
    const keys = [[0, 0]];
    const push = (c) => { keys.push([t, c ? at[c] + 1 : 0]); caret.push([t, x + at[c] + 3]); };
    for (let c = 1; c < at.length; c++) { t += TYPE; push(c); }
    t += HOLD;
    for (let c = at.length - 2; c >= 0; c--) { t += ERASE; push(c); }
    t += GAP;
    s.add(`<clipPath id="r${i}"><rect x="${x}" y="${y - size}" height="${size * 1.5}" width="0">${steps('width', keys, total, begin)}</rect></clipPath>`,
      `<g class="move" clip-path="url(#r${i})">${s.text(role, x, y, { size, face: 'bold' })}</g>`);
  });
  s.add(`<g class="still" style="display:none">${s.text(list[0], x, y, { size, face: 'bold' })}</g>`,
    `<g class="move" opacity="0"><set attributeName="opacity" to="1" begin="${begin.toFixed(2)}s"/><rect class="blink" x="${x + 3}" y="${y - size * 0.82}" width="3.500" height="${size * 1.04}" fill="${C.white}">${steps('x', caret, total, begin)}</rect></g>`);
}

const steps = (attr, keys, total, begin) =>
  `<animate attributeName="${attr}" begin="${begin.toFixed(2)}s" dur="${total.toFixed(2)}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${keys.map(([t]) => Math.min(1, t / total).toFixed(5)).join(';')}" values="${keys.map(([, v]) => v.toFixed(1)).join(';')}"/>`;

/** Social button. On phones it shows the logo and label only. */
export function social(item, perRow, m) {
  const w = Math.floor((m ? 640 : 840) / perRow);
  const h = m ? 150 : 88;
  const s = canvas(w, h, `${item.label}: ${item.handle}`);
  s.tile(C.cream);
  const logo = (cx, cy, size) => s.add(ICONS.ui[item.icon] ? uiIcon(item.icon, cx - size * 0.58, cy - size * 0.58, size * 1.16, C.orange) : toolIcon(s, item.icon, cx, cy, size));
  if (m) {
    const size = fit(item.label, 26, w - 36, 'bold');
    logo(w / 2, 58, 52);
    s.add(s.text(item.label, (w - width(item.label, size, 'bold')) / 2, 118, { size, face: 'bold' }));
    return s.render();
  }
  logo(42, h / 2, item.icon === 'medium' ? 26 : 34);
  s.add(s.text(item.label, 72, 41, { size: fit(item.label, 19, w - 92, 'display'), face: 'display' }),
    s.text(item.handle, 72, 62, { size: fit(item.handle, 15, w - 98), fill: THEMES.cream.sub }));
  return s.render();
}

export function about(p, m) {
  const w = FULL(m);
  const x = m ? 32 : 44;
  const size = m ? 23 : 27;
  const lines = wrap(p.about, size, w - x * 2, 'display');
  const cols = m ? 1 : Math.min(4, p.strengths.length);
  const gap = 24;
  const cw = (w - x * 2 - gap * (cols - 1)) / cols;
  const tw = m ? cw - 58 : cw;
  const items = p.strengths.map((i) => ({ ...i, lines: wrap(i.text, 16, tw) }));
  const rowH = (m ? 32 : 84) + Math.max(...items.map((i) => i.lines.length)) * 21 + (m ? 12 : 4);
  // Facts flow into rows of pills
  const factY = 46 + lines.length * size * 1.22;
  let fx = x;
  let fy = factY;
  const pills = (p.facts ?? []).map((f) => {
    const fw = width(f.text, 16) + 54;
    if (fx > x && fx + fw > w - x) { fx = x; fy += 44; }
    const pill = { ...f, x: fx, y: fy, w: fw };
    fx += fw + 10;
    return pill;
  });
  const gridY = (pills.length ? fy + 36 : factY - 10) + (m ? 26 : 26);
  const h = Math.ceil(gridY + Math.ceil(items.length / cols) * rowH + 14);
  const tint = [C.orange, C.lime, '#8FA5FF', C.cream];

  const s = canvas(w, h, `${p.about} ${(p.facts ?? []).map((f) => f.text).join(', ')}. Strengths: ${p.strengths.map((i) => `${i.title}, ${i.text}`).join(' ')}`);
  s.tile(C.ink);
  lines.forEach((l, i) => s.add(s.text(l, x, 56 + i * size * 1.22, { size, face: 'display', fill: C.cream })));
  pills.forEach((f) => s.add(`<rect x="${f.x}" y="${f.y}" width="${f.w}" height="36" rx="18" fill="#2B261D"/>`,
    uiIcon(f.icon, f.x + 13, f.y + 7, 22, C.lime), s.text(f.text, f.x + 41, f.y + 23.5, { size: 16, fill: C.cream })));
  items.forEach((it, i) => {
    const ix = x + (i % cols) * (cw + gap);
    const iy = gridY + Math.floor(i / cols) * rowH;
    const tx = m ? ix + 58 : ix;
    const ty = m ? iy + 18 : iy + 66;
    s.add(uiIcon(it.icon, ix - 3, iy - (m ? 1 : 0), m ? 44 : 46, tint[i % tint.length]),
      s.text(it.title, tx, ty, { size: fit(it.title, 19, tw, 'display'), face: 'display', fill: C.white }));
    it.lines.forEach((l, n) => s.add(s.text(l, tx, ty + 23 + n * 21, { size: 16, fill: THEMES.ink.sub })));
  });
  return s.render();
}

const clamp = (lines, max) => (lines.length > max ? [...lines.slice(0, max - 1), `${lines[max - 1]}…`] : lines);

/** Project tile. perRow is how many tiles share its row (1, 2 or 3). */
export function project(item, perRow, m) {
  const t = THEMES[item.color];
  const w = Math.floor((m ? 600 : 840) / perRow);
  const h = m ? 252 : 250;
  const s = canvas(w, h, `${item.name}. ${item.status}. ${item.text}`);
  s.tile(t.bg);
  s.css.push(...ART_CSS, '.live{animation:live 2.4s ease-in-out infinite}@keyframes live{50%{opacity:.3}}');
  const dot = t.bg === t.a ? t.c : t.a;
  if (m) {
    const x = 22;
    const names = clamp(wrap(item.name, 27, w - x * 2 + 4, 'display'), 2);
    s.add(`<g transform="translate(${x} 24) scale(${names.length > 1 ? 0.8 : 0.95})">${ART[item.art](t)}</g>`);
    names.forEach((l, i) => s.add(s.text(l, x, 200 - (names.length - 1 - i) * 28, { size: fit(l, 27, w - x * 2 + 4, 'display'), face: 'display', fill: t.text })));
    s.add(s.text(item.status, x, 226, { size: fit(item.status, 20, w - x * 2 + 4), fill: t.sub }));
    return s.render();
  }
  const x = 28;
  const max = w - x * 2;
  const sw = width(item.status, 14.5, 'bold');
  s.add(`<g transform="translate(${x} 34) scale(.84)">${ART[item.art](t)}</g>`,
    `<circle class="live" cx="${w - x - sw - 11}" cy="37" r="4.500" fill="${dot}"/>`, s.text(item.status, w - x - sw, 42, { size: 14.5, face: 'bold', fill: t.text }),
    s.text(item.name, x, 178, { size: fit(item.name, 27, max, 'display'), face: 'display', fill: t.text }));
  clamp(wrap(item.text, 16, max), 2).forEach((l, i) => s.add(s.text(l, x, 202 + i * 21, { size: 16, fill: t.sub })));
  return s.render();
}

/** Open source tile: the project on the left, your list of tasks on the right. */
export function openSource(item, m) {
  const t = THEMES[item.color];
  const w = FULL(m);
  const x = m ? 28 : 32;
  const tx = m ? x : 420;
  const tw = w - tx - (m ? 28 : 34);
  const tasks = item.tasks.map((k) => {
    const pill = width(k.status, 14, 'bold') + 24;
    return { ...k, pill, lines: wrap(k.text, 16, tw - 34 - (m ? 0 : pill + 12), 'bold') };
  });
  const rowH = (k) => k.lines.length * 21 + (m ? 34 : 0) + 25;
  const listH = tasks.reduce((n, k) => n + rowH(k) + 10, -10);
  const top = m ? 146 : 0;
  const h = Math.ceil(m ? top + listH + 28 : Math.max(168, listH + 60));
  const s = canvas(w, h, `${item.name}. ${item.text} ${item.tasks.map((k) => `${k.text}, ${k.status}`).join('. ')}`);
  s.tile(t.bg);
  s.css.push(...ART_CSS);
  const cy = m ? 80 : h / 2;
  const ax = x + (m ? 92 : 128);
  const aw = (m ? w - 28 : 396) - ax;
  const text = clamp(wrap(item.text, 16, aw), 3);
  s.add(`<g transform="translate(${x} ${cy - (m ? 42 : 54)}) scale(${m ? 0.7 : 0.9})">${ART[item.art](t)}</g>`,
    s.text(item.name, ax, cy - text.length * 10.5 + 8, { size: fit(item.name, 27, aw, 'display'), face: 'display', fill: t.text }));
  text.forEach((l, i) => s.add(s.text(l, ax, cy - text.length * 10.5 + 32 + i * 21, { size: 16, fill: t.sub })));
  let y = m ? top : (h - listH) / 2;
  for (const k of tasks) {
    const rh = rowH(k);
    s.add(`<rect x="${tx}" y="${y}" width="${tw}" height="${rh}" rx="14" fill="${C.ink}"/>`);
    k.lines.forEach((l, i) => s.add(s.text(l, tx + 17, y + 28 + i * 21, { size: 16, face: 'bold', fill: C.cream })));
    const px = m ? tx + 15 : tx + tw - k.pill - 12;
    const py = m ? y + rh - 38 : y + rh / 2 - 13;
    s.add(`<rect x="${px}" y="${py}" width="${k.pill}" height="26" rx="13" fill="${C.lime}"/>`, s.text(k.status, px + 12, py + 18, { size: 14, face: 'bold' }));
    y += rh + 10;
  }
  return s.render();
}

export function tools(p, m) {
  const w = FULL(m);
  const cols = m ? 5 : 9;
  const x = m ? 16 : 28;
  const cw = (w - x * 2) / cols;
  const rh = m ? 80 : 84;
  const top = m ? 28 : 30;
  const h = top + Math.ceil(p.tools.length / cols) * rh + 14;
  const s = canvas(w, h, `Tools I use: ${p.tools.join(', ')}`);
  s.tile(C.cream);
  p.tools.forEach((name, i) => {
    const row = Math.floor(i / cols);
    const inRow = Math.min(cols, p.tools.length - row * cols);
    const cx = w / 2 + ((i % cols) - (inRow - 1) / 2) * cw;
    const cy = top + row * rh + 24;
    const size = fit(name, m ? 14 : 15, cw - 6);
    s.add(toolIcon(s, name, cx, cy, 36), s.text(name, cx - width(name, size) / 2, cy + 40, { size, fill: '#4A4337' }));
  });
  return s.render();
}

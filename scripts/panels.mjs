// One function per picture on the profile. `m` means the narrow (phone) version.
import { C, ICONS, canvas, wrap, width, icon, star } from './draw.mjs';

const fit = (str, size, max, face) => Math.min(size, (size * max) / width(str, size, face));

function heading(s, title, x = 36, y = 48) {
  s.add(star(x + 7, y - 7, 9, C.orange), s.text(title, x + 26, y, { size: 22, face: 'display' }));
}

export function hero(p, m) {
  const w = m ? 440 : 900;
  const h = m ? 380 : 340;
  const x = m ? 28 : 56;
  const s = canvas(w, h, `${p.name}. ${p.typing.join(', ')}. ${p.location}.`);
  s.frame();

  // Sky: constellation that draws itself, plus twinkling points
  const pts = m
    ? [[250, 62], [300, 34], [352, 70], [398, 40]]
    : [[590, 92], [668, 52], [742, 120], [826, 76], [792, 220], [700, 252]];
  s.css.push('.draw{stroke-dasharray:1;stroke-dashoffset:1;animation:draw 3s .4s ease-out forwards}@keyframes draw{to{stroke-dashoffset:0}}',
    '.tw{animation:tw 3.2s ease-in-out infinite}@keyframes tw{50%{opacity:.2}}',
    '.spin{transform-box:fill-box;transform-origin:center;animation:spin 24s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}',
    '.ch{opacity:0;animation:on .01s linear forwards}@keyframes on{to{opacity:1}}',
    '.blink{animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}');
  s.add(`<polyline class="draw" pathLength="1" fill="none" stroke="${C.line}" stroke-width="1.5" points="${pts.join(' ')}"/>`);
  pts.forEach(([px, py], i) => s.add(`<circle class="tw" style="animation-delay:${i * 0.4}s" cx="${px}" cy="${py}" r="3" fill="${C.text}"/>`));
  const [sx, sy] = pts[m ? 2 : 2];
  s.add(`<g class="spin">${star(sx, sy, m ? 18 : 30, C.orange)}</g>`);

  s.add(s.text(p.location, x, m ? 112 : 82, { size: m ? 15 : 17, face: 'mono', fill: C.muted }));

  // Name, typed once
  const parts = p.name.split(' ');
  const lines = m ? parts : [parts.slice(0, -1).join(' '), parts.at(-1)].filter(Boolean);
  const max = m ? w - 70 : 520;
  const size = Math.min(...lines.map((l) => fit(l, m ? 50 : 64, max, 'display')));
  const top = m ? 170 : 158;
  let typed = 0;
  lines.forEach((line, row) => {
    const start = typed;
    s.add(s.text(line, x, top + row * size * 1.08, {
      size, face: 'display',
      fill: row === lines.length - 1 && lines.length > 1 ? C.orange : C.text,
      each: (i) => ` class="ch" style="animation-delay:${(0.3 + (start + i) * 0.09).toFixed(2)}s"`,
    }));
    typed += line.length;
  });

  roles(s, p.typing, x, top + lines.length * size * 1.08 + (m ? 6 : 14), w - x * 2, m ? 17 : 22);
  return s.render();
}

/** The looping line that types each role, waits, then deletes it. */
function roles(s, list, x, y, max, base) {
  const size = Math.min(...list.map((r) => fit(r, base, max - 16, 'mono')));
  const TYPE = 0.07, HOLD = 1.6, ERASE = 0.03, GAP = 0.3;
  const total = list.reduce((t, r) => t + r.length * (TYPE + ERASE) + HOLD + GAP, 0);
  const step = width('m', size, 'mono');
  let t = 0;
  const caret = [[0, x]];
  list.forEach((role, n) => {
    const keys = [[0, 0]];
    const push = (chars) => {
      keys.push([t, chars * step]);
      caret.push([t, x + chars * step]);
    };
    for (let i = 1; i <= role.length; i++) { t += TYPE; push(i); }
    t += HOLD;
    for (let i = role.length - 1; i >= 0; i--) { t += ERASE; push(i); }
    t += GAP;
    s.add(`<clipPath id="r${n}"><rect x="${x}" y="${y - size}" height="${size * 1.5}" width="0">${discrete('width', keys, total)}</rect></clipPath>`,
      `<g class="move" clip-path="url(#r${n})">${s.text(role, x, y, { size, face: 'mono', fill: C.green })}</g>`);
  });
  s.add(`<g class="still" style="display:none">${s.text(list[0], x, y, { size, face: 'mono', fill: C.green })}</g>`,
    `<rect class="move blink" x="${x}" y="${y - size * 0.85}" width="${Math.max(2, size / 9)}" height="${size * 1.1}" fill="${C.orange}">${discrete('x', caret, total)}</rect>`);
}

function discrete(attr, keys, total) {
  return `<animate attributeName="${attr}" dur="${total.toFixed(2)}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${keys.map(([t]) => Math.min(1, t / total).toFixed(5)).join(';')}" values="${keys.map(([, v]) => v.toFixed(1)).join(';')}"/>`;
}

export function about(p, m) {
  const w = m ? 440 : 900;
  const x = m ? 28 : 36;
  const size = m ? 16 : 18;
  const paras = p.about.map((t) => wrap(t, size, w - x * 2));
  const cols = m ? 1 : 2;
  const boxW = (w - x * 2 - (cols - 1) * 16) / cols;
  const cards = p.strengths.map((c) => ({ ...c, lines: wrap(c.text, 14, boxW - 40) }));
  const boxH = 58 + Math.max(...cards.map((c) => c.lines.length)) * 21;
  const textH = paras.reduce((n, l) => n + l.length * size * 1.6 + 8, 0);
  const gridTop = 84 + textH + 8;
  const h = Math.ceil(gridTop + Math.ceil(cards.length / cols) * (boxH + 16) + 12);

  const s = canvas(w, h, `Who I am. ${p.about.join(' ')} Strengths: ${p.strengths.map((c) => c.title).join(', ')}.`);
  s.frame();
  heading(s, 'Who I am');
  let y = 92;
  for (const lines of paras) {
    for (const line of lines) { s.add(s.text(line, x, y, { size })); y += size * 1.6; }
    y += 8;
  }
  cards.forEach((c, i) => {
    const bx = x + (i % cols) * (boxW + 16);
    const by = gridTop + Math.floor(i / cols) * (boxH + 16);
    s.add(`<rect x="${bx}" y="${by}" width="${boxW}" height="${boxH}" rx="14" fill="${C.panel}"/>`,
      s.text(c.title, bx + 20, by + 32, { size: 17, face: 'display', fill: i % 2 ? C.green : C.orange }));
    c.lines.forEach((l, n) => s.add(s.text(l, bx + 20, by + 58 + n * 21, { size: 14, fill: C.muted })));
  });
  return s.render();
}

export function project(item, index, m) {
  const w = m ? 440 : 900;
  const x = m ? 28 : 36;
  const size = m ? 15 : 17;
  const lines = wrap(item.text, size, m ? w - x * 2 : 640);
  const tags = wrap(item.tags, 13, w - x * 2, 'mono');
  const top = m ? 112 : 86;
  const h = Math.ceil(top + lines.length * size * 1.55 + tags.length * 20 + 26);
  const accent = index % 2 ? C.green : C.orange;

  const s = canvas(w, h, `${item.name}. ${item.status}. ${item.text}`);
  s.frame();
  s.css.push('.p{animation:p 2s ease-in-out infinite}@keyframes p{50%{opacity:.25}}',
    '.go{animation:go 2.4s ease-in-out infinite}@keyframes go{50%{transform:translate(5px,-5px)}}');
  s.add(`<rect x="1" y="24" width="4" height="${h - 48}" rx="2" fill="${accent}"/>`,
    s.text(item.name, x, 50, { size: fit(item.name, 26, w - x - 80, 'display'), face: 'display' }));

  const sw = width(item.status, 13, 'mono') + 42;
  const px = m ? x : w - sw - 88;
  const py = m ? 66 : 28;
  s.add(`<rect x="${px}" y="${py}" width="${sw}" height="28" rx="14" fill="${C.panel}" stroke="${C.line}"/>`,
    `<circle class="p" cx="${px + 16}" cy="${py + 14}" r="4" fill="${accent}"/>`,
    s.text(item.status, px + 28, py + 19, { size: 13, face: 'mono', fill: C.muted }),
    `<path class="go" d="M${w - 58} 52l18-18m-14 0h14v14" fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`);

  let y = top;
  for (const l of lines) { s.add(s.text(l, x, y, { size, fill: C.muted })); y += size * 1.55; }
  y += 8;
  for (const l of tags) { s.add(s.text(l, x, y, { size: 13, face: 'mono', fill: accent })); y += 20; }
  return s.render();
}

const ALIAS = { html: 'html5', 'next.js': 'nextdotjs', 'node.js': 'nodedotjs', '.net': 'dotnet', java: 'openjdk', gemini: 'googlegemini', 'three.js': 'threedotjs', tailwind: 'tailwindcss', 'github pages': 'githubpages' };
const slugOf = (name) => ALIAS[name.toLowerCase()] ?? name.toLowerCase().replace(/[^a-z0-9]/g, '');

export function stack(p, m) {
  const w = m ? 440 : 900;
  const x = m ? 28 : 36;
  const left = m ? x : 170;
  const chips = [];
  const labels = [];
  let y = 80;
  for (const [group, items] of Object.entries(p.stack)) {
    labels.push([group, x, y + (m ? 16 : 24)]);
    if (m) y += 30;
    let cx = left;
    for (const name of items) {
      const slug = slugOf(name);
      const has = Boolean(ICONS[slug]);
      const cw = width(name, 14) + (has ? 50 : 40);
      if (cx + cw > w - x) { cx = left; y += 46; }
      chips.push({ name, slug, has, x: cx, y, w: cw });
      cx += cw + 10;
    }
    y += 58;
  }
  const s = canvas(w, y + 8, `Tools and tech stack: ${Object.values(p.stack).flat().join(', ')}.`);
  s.frame();
  heading(s, 'Tools and tech stack');
  s.css.push('.in{animation:in .6s ease-out backwards}@keyframes in{from{opacity:.4;transform:translateY(8px)}}');
  labels.forEach(([g, lx, ly]) => s.add(s.text(g, lx, ly, { size: 15, face: 'mono', fill: C.orange })));
  chips.forEach((c, i) => {
    s.add(`<g class="in" style="animation-delay:${(i * 0.05).toFixed(2)}s"><rect x="${c.x}" y="${c.y}" width="${c.w}" height="36" rx="10" fill="${C.panel}" stroke="${C.line}"/>`,
      c.has ? icon(c.slug, c.x + 13, c.y + 10, 16, C.text) : `<circle cx="${c.x + 17}" cy="${c.y + 18}" r="3.5" fill="${C.green}"/>`,
      s.text(c.name, c.x + (c.has ? 37 : 28), c.y + 23, { size: 14 }), '</g>');
  });
  return s.render();
}

export function openSource(o, m) {
  const w = m ? 440 : 900;
  const x = m ? 28 : 36;
  const lines = wrap(o.text, 16, w - x * 2);
  const h = 84 + lines.length * 26 + 10;
  const s = canvas(w, h, `${o.title}. ${o.text}`);
  s.frame();
  heading(s, o.title);
  lines.forEach((l, i) => s.add(s.text(l, x, 88 + i * 26, { size: 16, fill: C.muted })));
  return s.render();
}

export function button(label, first) {
  const w = Math.ceil(width(label, 15) + 40);
  const s = canvas(w, 44, label);
  s.add(`<rect x="1" y="1" width="${w - 2}" height="42" rx="12" fill="${first ? C.orange : C.bg}" stroke="${first ? C.orange : C.line}" stroke-width="1.5"/>`,
    s.text(label, 20, 27, { size: 15, fill: first ? C.bg : C.text }));
  return s.render();
}

export function status(text, m) {
  const w = m ? 440 : 900;
  const s = canvas(w, 56, text);
  s.frame();
  s.css.push('.p{animation:p 1.8s ease-in-out infinite}@keyframes p{50%{opacity:.2}}');
  const size = fit(text, 16, w - 80, 'text');
  const x = (w - width(text, size) - 22) / 2;
  s.add(`<circle class="p" cx="${x + 5}" cy="28" r="5" fill="${C.green}"/>`, s.text(text, x + 22, 34, { size }));
  return s.render();
}

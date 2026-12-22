// SVG helpers. Text is drawn as shapes, so it looks the same on every device.
import { readFileSync } from 'node:fs';

const load = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const FONTS = load('./glyphs.json');
export const ICONS = load('./icons.json');

export const C = { orange: '#FF4B00', ember: '#EA4300', ink: '#1A1610', cream: '#F6F1E5', white: '#FFFFFF', lime: '#ADFF2F', cobalt: '#1F3FB5' };

// bg: tile, text: title, sub: small text, line: outline inside the art, free: loose lines, a/b/c: art fills
export const THEMES = {
  lime: { bg: C.lime, text: C.ink, sub: '#34420F', line: C.ink, free: C.ink, a: C.orange, b: C.white, c: C.cobalt },
  cream: { bg: C.cream, text: C.ink, sub: '#5B5344', line: C.ink, free: C.ink, a: C.orange, b: C.white, c: C.lime },
  ink: { bg: C.ink, text: C.cream, sub: '#C2B9A6', line: C.ink, free: C.cream, a: C.orange, b: C.cream, c: C.lime },
  cobalt: { bg: C.cobalt, text: C.white, sub: '#D9E0FF', line: '#0C1A52', free: C.white, a: C.orange, b: C.cream, c: C.lime },
  orange: { bg: C.orange, text: C.ink, sub: C.ink, line: C.ink, free: C.ink, a: C.cobalt, b: C.white, c: C.lime },
};

const MARGIN = 6; // empty edge around each picture, this makes the gaps in the grid
const RADIUS = 22;

function glyph(face, ch) {
  const g = FONTS[face].glyphs[ch];
  if (!g) throw new Error(`profile.json: the character "${ch}" is not supported. Use plain English letters, numbers and punctuation.`);
  return g;
}

/** x position of every letter, plus the end of the text, in font units */
function layout(str, face) {
  const chars = [...str];
  const xs = [0];
  chars.forEach((ch, i) => xs.push(xs[i] + glyph(face, ch)[0] + (FONTS[face].kern[ch + chars[i + 1]] ?? 0)));
  return xs;
}

export const stops = (str, size, face = 'text') => layout(str, face).map((x) => (x * size) / FONTS[face].upm);
export const width = (str, size, face = 'text') => stops(str, size, face).at(-1);
export const fit = (str, size, max, face = 'text') => Math.min(size, (size * max) / width(str, size, face));

export function wrap(str, size, max, face = 'text') {
  const lines = [''];
  for (const word of str.split(/\s+/).filter(Boolean)) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (width(next, size, face) <= max || !lines.at(-1)) lines[lines.length - 1] = next;
    else lines.push(word);
  }
  return lines;
}

export const escapeXml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function canvas(w, h, label) {
  const defs = new Map();
  const body = [];
  const css = [];

  function text(str, x, y, { size = 16, face = 'text', fill = C.ink, each } = {}) {
    const scale = size / FONTS[face].upm;
    const xs = layout(str, face);
    const uses = [...str].map((ch, i) => {
      const [, d] = glyph(face, ch);
      if (!d) return '';
      const id = `${face[0]}${ch.codePointAt(0)}`;
      defs.set(id, `<path id="${id}" d="${d}"/>`);
      return `<use href="#${id}" x="${xs[i]}"${each ? each(i) : ''}/>`;
    }).join('');
    return `<g fill="${fill}" transform="translate(${n(x)} ${n(y)}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})">${uses}</g>`;
  }

  return {
    w, h, text, css, defs,
    add: (...parts) => body.push(...parts),
    /** the coloured tile; anything drawn later is clipped to it when put inside clip() */
    tile(fill) {
      const box = `x="${MARGIN}" y="${MARGIN}" width="${w - MARGIN * 2}" height="${h - MARGIN * 2}" rx="${RADIUS}"`;
      defs.set('tile', `<clipPath id="tile"><rect ${box}/></clipPath>`);
      body.push(`<rect ${box} fill="${fill}"/>`);
      if (fill === C.ink) body.push(`<rect ${box} fill="none" stroke="#3B342A" stroke-width="1"/>`);
    },
    clip: (inner) => `<g clip-path="url(#tile)">${inner}</g>`,
    render: () => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeXml(label)}">
<style>${css.join('')}@media (prefers-reduced-motion:reduce){*{animation:none!important}.ch{opacity:1!important}.move{display:none}.still{display:inline!important}}</style>
<defs>${[...defs.values()].join('')}</defs>
${body.join('\n')}
</svg>
`,
  };
}

const n = (v) => Number(v.toFixed(2));

export const uiIcon = (name, x, y, size, color) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${n(size / 256)})" color="${color}" stroke="${color}" stroke-width="7" stroke-linejoin="round">${ICONS.ui[name]}</g>`;

/** Full colour logo, centred on cx/cy. Unknown tools get their first letter. */
export function toolIcon(s, name, cx, cy, size) {
  const t = ICONS.tools[name.toLowerCase()];
  if (!t) {
    const ch = name[0].toUpperCase();
    return `<circle cx="${cx}" cy="${cy}" r="${size / 2}" fill="${C.ink}"/>${s.text(ch, cx - width(ch, 18, 'display') / 2, cy + 6.5, { size: 18, face: 'display', fill: C.cream })}`;
  }
  const k = Math.min(size / t.h, (size * 1.25) / t.w);
  return `<g transform="translate(${n(cx - (t.w * k) / 2)} ${n(cy - (t.h * k) / 2)}) scale(${k.toFixed(4)})" color="${C.ink}">${t.b}</g>`;
}

export function star(cx, cy, r, fill) {
  const q = r * 0.2;
  return `<path fill="${fill}" d="M${cx} ${cy - r}Q${cx + q * 0.4} ${cy - q * 0.4} ${cx + r} ${cy}Q${cx + q * 0.4} ${cy + q * 0.4} ${cx} ${cy + r}Q${cx - q * 0.4} ${cy + q * 0.4} ${cx - r} ${cy}Q${cx - q * 0.4} ${cy - q * 0.4} ${cx} ${cy - r}Z"/>`;
}

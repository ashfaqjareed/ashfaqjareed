// Small SVG helpers. Text is drawn as vector paths, so it looks the same on every device.
import { readFileSync } from 'node:fs';

const load = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const FONTS = load('./glyphs.json');
export const ICONS = load('./icons.json');

export const C = {
  bg: '#0C111C', panel: '#131A29', line: '#243049',
  text: '#F3EFE6', muted: '#9AA7BF', orange: '#FF8A3D', green: '#3DDC97',
};

function glyph(face, ch) {
  const g = FONTS[face].glyphs[ch];
  if (!g) throw new Error(`profile.json: the character "${ch}" is not supported. Use plain English letters, numbers and punctuation.`);
  return g;
}

export const width = (str, size, face = 'text') =>
  [...str].reduce((sum, ch) => sum + glyph(face, ch)[0], 0) * (size / FONTS[face].upm);

export function wrap(str, size, max, face = 'text') {
  const lines = [''];
  for (const word of str.split(/\s+/).filter(Boolean)) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (width(next, size, face) <= max || !lines.at(-1)) lines[lines.length - 1] = next;
    else lines.push(word);
  }
  return lines;
}

/** One SVG document. Glyph shapes are stored once in <defs> and reused. */
export function canvas(w, h, label) {
  const defs = new Map();
  const body = [];
  const css = [];

  function text(str, x, y, { size = 16, face = 'text', fill = C.text, each } = {}) {
    const scale = size / FONTS[face].upm;
    let cursor = 0;
    const uses = [...str].map((ch, i) => {
      const [advance, d] = glyph(face, ch);
      const id = `${face[0]}${ch.codePointAt(0)}`;
      if (d) defs.set(id, `<path id="${id}" d="${d}"/>`);
      const use = d ? `<use href="#${id}" x="${cursor}"${each ? each(i) : ''}/>` : '';
      cursor += advance;
      return use;
    }).join('');
    return `<g fill="${fill}" transform="translate(${x} ${y}) scale(${scale} ${-scale})">${uses}</g>`;
  }

  return {
    w, h, text, css,
    add: (...parts) => body.push(...parts),
    frame: () => body.push(`<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="20" fill="${C.bg}" stroke="${C.line}" stroke-width="1.5"/>`),
    render: () => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escapeXml(label)}">
<style>${css.join('')}@media (prefers-reduced-motion:reduce){*{animation:none!important;opacity:1}.move{display:none}.still{display:inline!important}}</style>
<defs>${[...defs.values()].join('')}</defs>
${body.join('\n')}
</svg>
`,
  };
}

export const escapeXml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function icon(slug, x, y, size, fill) {
  return `<path transform="translate(${x} ${y}) scale(${size / 24})" fill="${fill}" d="${ICONS[slug]}"/>`;
}

/** Four point "north star" */
export function star(cx, cy, r, fill) {
  const q = r * 0.16;
  return `<path fill="${fill}" d="M${cx} ${cy - r}L${cx + q} ${cy - q}L${cx + r} ${cy}L${cx + q} ${cy + q}L${cx} ${cy + r}L${cx - q} ${cy + q}L${cx - r} ${cy}L${cx - q} ${cy - q}Z"/>`;
}

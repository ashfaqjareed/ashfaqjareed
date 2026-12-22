// Turns profile.json (and photo.jpg) into README.md + assets/*.svg.  Run: node scripts/build.mjs
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { escapeXml as esc } from './draw.mjs';
import { readProfile, readPhoto } from './read.mjs';
import * as P from './panels.mjs';
import { board } from './game.mjs';

const root = new URL('../', import.meta.url);

/** How many tiles share the row of tile i, so the last row always fills the width. */
const perRow = (i, total, cols) => (i < total - (total % cols) ? cols : total % cols);

async function main() {
  const p = readProfile(root);
  const photo = await readPhoto(root);
  const files = new Map();
  const src = (name, svg) => {
    files.set(name, svg);
    // the ?v= part makes GitHub show the new picture instead of a cached one
    return `./assets/${name}?v=${createHash('sha1').update(svg).digest('hex').slice(0, 8)}`;
  };
  // No spaces between tags: a space would break the grid. Line breaks go inside the tags instead.
  const picture = (name, draw, alt, share = 1) =>
    `<picture\n><source media="(max-width: 600px)" srcset="${src(`${name}-m.svg`, draw(true))}"><img align="top" width="${Math.floor(10000 / share) / 100}%" alt="${esc(alt)}" src="${src(`${name}.svg`, draw(false))}"></picture>`;
  const link = (url, inner) => (url ? `<a href="${esc(url)}">${inner}</a>` : inner);
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';
  const block = (...parts) => `<p align="center">${parts.join('')}</p>`;
  const title = (t) => `<h3>${esc(t)}</h3>`;

  const out = [
    block(link(p.website, picture('hero', (m) => P.hero(p, photo, m), `${p.name}. ${p.typing.join(', ')}. ${p.location}. ${p.availability}.`)),
      picture('about', (m) => P.about(p, m), p.about)),
  ];
  if (p.projects.length) {
    out.push(title(p.projectsTitle), block(...p.projects.map((item, i) => {
      const share = perRow(i, p.projects.length, 3);
      return link(item.url, picture(`project-${i + 1}-${slug(item.name)}`, (m) => P.project(item, share, m), `${item.name}: ${item.text}`, share));
    })));
  }
  if (p.openSource.length) {
    out.push(title(p.openSourceTitle), block(...p.openSource.map((item, i) =>
      link(item.url, picture(`open-${i + 1}-${slug(item.name)}`, (m) => P.openSource(item, m), `${item.name}: ${item.tasks.map((t) => `${t.text} (${t.status})`).join(', ')}`)))));
  }
  if (p.game) out.push(title(p.gameTitle), block(picture('game', (m) => board(p.game, m), `Animated snakes and ladders. Ladders: ${p.game.ladders.join(', ')}. Snakes: ${p.game.snakes.join(', ')}.`)));
  out.push(title(p.toolsTitle), block(picture('tools', (m) => P.tools(p, m), `Tools I use: ${p.tools.join(', ')}`)));
  if (p.socials.length) {
    out.push(title(p.socialsTitle), block(...p.socials.map((item, i) => {
      const share = perRow(i, p.socials.length, 4);
      return link(item.url, picture(`social-${i + 1}-${slug(item.label)}`, (m) => P.social(item, share, m), `${item.label}: ${item.handle}`, share));
    })));
  }

  // Write only after everything was drawn, so an error never leaves a half built profile
  rmSync(new URL('assets/', root), { recursive: true, force: true });
  mkdirSync(new URL('assets/', root));
  for (const [name, svg] of files) writeFileSync(new URL(`assets/${name}`, root), svg);
  writeFileSync(new URL('README.md', root), `<!-- Generated. Edit profile.json, not this file. Help is in EDIT-GUIDE.md -->\n\n${out.join('\n\n')}\n`);
  console.log(`Built README.md and ${files.size} pictures${photo ? ', with your photo' : ', no photo file found'}.`);
}

main().catch((e) => { console.error(e.message); process.exit(1); });

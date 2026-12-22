// Loads profile.json, checks it, and explains any mistake in plain words.
import { readFileSync, existsSync } from 'node:fs';
import { ICONS, THEMES } from './draw.mjs';
import { ART } from './art.mjs';

const COLORS = ['cream', 'lime', 'cobalt', 'ink', 'orange'];
const MAX_RAW_PHOTO = 1_000_000;

function fail(msg) { throw new Error(`profile.json: ${msg}`); }

export function readProfile(root) {
  let p;
  try { p = JSON.parse(readFileSync(new URL('profile.json', root), 'utf8')); }
  catch (e) { fail(`could not read it. Check for a missing or extra comma or quote. (${e.message})`); }

  const isText = (v) => typeof v === 'string' && v.trim() !== '';
  const list = (key) => (Array.isArray(p[key]) && p[key].length ? p[key] : fail(`"${key}" must be a list with at least one item`));
  const need = (obj, keys, where) => keys.forEach((k) => isText(obj?.[k]) || fail(`${where} is missing "${k}"`));
  const oneOf = (value, options, where) => Object.hasOwn(options, value) || fail(`${where} "${value}" does not exist. Use one of: ${Object.keys(options).join(', ')}`);
  const url = (u, where) => /^(https:\/\/|mailto:)[^\s"<>]+$/.test(u) || fail(`${where} needs a url starting with https:// or mailto:`);
  const visible = (items) => items.filter((i) => i?.show !== false);

  need(p, ['name', 'username', 'location', 'availability', 'about', 'website'], 'the file');
  url(p.website, 'website');
  ['projectsTitle', 'openSourceTitle', 'gameTitle', 'toolsTitle', 'socialsTitle'].forEach((k) => need(p, [k], 'the file'));
  ['typing', 'tools'].forEach((k) => list(k).every(isText) || fail(`"${k}" must contain only text`));
  (p.facts ??= []).forEach((c, i) => { need(c, ['icon', 'text'], `fact ${i + 1}`); oneOf(c.icon, ICONS.ui, 'icon'); });
  list('strengths').forEach((c, i) => { need(c, ['title', 'icon', 'text'], `strength ${i + 1}`); oneOf(c.icon, ICONS.ui, 'icon'); });
  list('socials').forEach((c, i) => {
    need(c, ['label', 'handle', 'icon', 'url'], `social ${i + 1}`);
    oneOf(c.icon, { ...ICONS.ui, ...ICONS.tools }, 'icon'); url(c.url, c.label);
  });
  p.socials = visible(p.socials);

  const tile = (c, i, kind) => {
    need(c, ['name', 'text'], `${kind} ${i + 1}`);
    c.color ||= COLORS[i % COLORS.length];
    c.art ||= 'window';
    oneOf(c.color, THEMES, 'color'); oneOf(c.art, ART, 'art');
    if (c.url) url(c.url, c.name);
  };
  p.projects = visible(list('projects'));
  p.projects.forEach((c, i) => { tile(c, i, 'project'); need(c, ['status'], c.name); });
  p.openSource = visible(p.openSource ?? []);
  p.openSource.forEach((c, i) => {
    tile(c, i, 'openSource');
    if (!Array.isArray(c.tasks) || !c.tasks.length) fail(`${c.name} needs at least one task`);
    c.tasks.forEach((k, n) => need(k, ['text', 'status'], `${c.name} task ${n + 1}`));
  });
  if (p.game && p.game.show !== false) {
    ['ladders', 'snakes'].forEach((k) => (Array.isArray(p.game[k]) && p.game[k].length === 3 && p.game[k].every(isText)) || fail(`game "${k}" needs exactly 3 texts`));
    need(p.game, ['win'], 'game');
  } else p.game = null;
  return p;
}

/** Your photo as inline data, or null when there is no photo file. */
export async function readPhoto(root) {
  const file = ['photo.jpg', 'photo.jpeg', 'photo.png', 'photo.webp'].map((n) => new URL(n, root)).find((u) => existsSync(u));
  if (!file) return null;
  const raw = readFileSync(file);
  try {
    const { default: sharp } = await import('sharp');
    const small = await sharp(raw).rotate().resize({ width: 640, withoutEnlargement: true }).jpeg({ quality: 82 }).toBuffer();
    return `data:image/jpeg;base64,${small.toString('base64')}`;
  } catch (e) {
    if (e.code !== 'ERR_MODULE_NOT_FOUND') throw new Error(`The photo could not be read. Save it again as photo.jpg. (${e.message})`);
    if (raw.length > MAX_RAW_PHOTO) throw new Error('The photo is over 1 MB. Run "npm install --no-save sharp" first, or use a smaller photo.');
    const type = file.pathname.endsWith('.png') ? 'png' : file.pathname.endsWith('.webp') ? 'webp' : 'jpeg';
    return `data:image/${type};base64,${raw.toString('base64')}`;
  }
}

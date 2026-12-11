/**
 * game-missing.ts (npm run i18n:game [path to the game's folder])
 *
 * The player's DATA.OVL strings the engine prints (through data.t, game.say and data.table, or an address in a table of the engine's) that French
 * (src/i18n/game/dataOvl.fr.ts) has not got, by source file; then the count translated of the total. The words the
 * engine matches what is typed against (virtues, mantras, words of power, the conversation's words, spell syllables)
 * stay the player's own, and are not counted.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DataOvl } from '../../src/data/dataOvl.ts';
import { DATA_OVL_FR } from '../../src/i18n/game/dataOvl.fr.ts';
import { DAT_FR } from '../../src/i18n/game/dat.fr.ts';
import { SIGNS_FR } from '../../src/i18n/game/signs.fr.ts';
import { TLK_FR } from '../../src/i18n/game/tlk.fr.ts';

const dir = process.argv[2] ?? join(import.meta.dirname, '../../../gamedata/ultima5');
const ovl = new DataOvl(new Uint8Array(readFileSync(join(dir, 'DATA.OVL'))));
/** Tables of words matched, or of names: kept as the player's. */
const KEPT = new Set([
  0x24ea, 0x1f4e, 0x1f5e, 0x4502, 0x444a, 0x4c74, 0x4aa8, 0x1bfc, 0x1c30, 0x41ac, 0x4b3e, 0x2e10, 0x3810, 0x25ea, 0x515c, 0x1916, 0x1e3a,
  0x27dc, 0x19e2, 0x3e0c, 0x3e32, 0x3e42, 0x4ca8, 0x4cf6,
]);
const src = join(import.meta.dirname, '../../src/game');
const bySource = new Map<string, Set<number>>();
const seen = new Set<number>();
for (const file of readdirSync(src).filter((f) => f.endsWith('.ts'))) {
  const text = readFileSync(join(src, file), 'utf8');
  const found = new Set<number>();
  for (const m of text.matchAll(/\b(?:say|t)\((0x[0-9a-fA-F]+)\)/g)) found.add(Number(m[1]));
  // Addresses held in a table or a choice (`g.say(n === 1 ? 0x8c92 : 0x8c96)`): a string's start, its text words.
  const code = text.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of code.matchAll(/\b0x([0-9a-fA-F]{4})\b/g)) {
    const a = parseInt(m[1], 16);
    if (a >= 0x2000 && a < 0xa500 && ovl.bytes(a - 1, 1)[0] === 0 && /^[\n -~]+$/.test(ovl.string(a))) found.add(a);
  }
  for (const m of text.matchAll(/table\((0x[0-9a-f]+), *(0x[0-9a-f]+|\d+)\)/g)) {
    if (KEPT.has(Number(m[1]))) continue;
    for (const p of ovl.words(Number(m[1]), Number(m[2]))) if (p) found.add(p);
  }
  for (const a of found) {
    if (seen.has(a) || !/[A-Za-z]{2}/.test(ovl.string(a))) continue;
    seen.add(a);
    if (!bySource.has(file)) bySource.set(file, new Set());
    bySource.get(file)!.add(a);
  }
}
let total = 0;
let done = 0;
for (const [file, addrs] of [...bySource].sort()) {
  const missing = [...addrs].filter((a) => !(a in DATA_OVL_FR));
  total += addrs.size;
  done += addrs.size - missing.length;
  console.log(`${file}: ${addrs.size - missing.length}/${addrs.size}`);
  for (const a of missing) console.log(`  missing 0x${a.toString(16)}  ${JSON.stringify(ovl.string(a))}`);
}
console.log(`DATA.OVL: ${done} of ${total} strings in French`);

// The .DAT files' text: LOOK2.DAT's strings by its table of offsets, the others' NUL-ended strings one after another.
const VERBATIM = /^[^a-z]*$|@|\[E/; // runes, the Codex's pages and the like: shown as the game's
for (const name of ['LOOK2.DAT', 'KARMA.DAT', 'MISCMSG.DAT', 'STORY.DAT', 'QUESTION.DAT', 'END.DAT', 'ENDMSG.DAT', 'SHOPPE.DAT']) {
  const f = new Uint8Array(readFileSync(join(dir, name)));
  const read = (at: number): string => String.fromCharCode(...f.subarray(at, f.indexOf(0, at) < 0 ? f.length : f.indexOf(0, at)));
  const starts = new Set<number>();
  if (name === 'LOOK2.DAT') for (let i = 0; i < 0x200; i++) starts.add(f[i * 2] | (f[i * 2 + 1] << 8));
  else for (let at = 0; at < f.length; at = (f.indexOf(0, at) < 0 ? f.length : f.indexOf(0, at)) + 1) if (f[at] !== 0) starts.add(at);
  // (SHOPPE.DAT's words are mostly the dictionary's, bytes past 0x7f: any string of it counts.)
  const text = [...starts].filter(
    (at) => at < f.length && (name === 'SHOPPE.DAT' || (/[A-Za-z]{2}/.test(read(at)) && !VERBATIM.test(read(at)))),
  );
  const missing = text.filter((at) => DAT_FR[name]?.[at] === undefined);
  console.log(`${name}: ${text.length - missing.length} of ${text.length} strings in French`);
  for (const at of missing) console.log(`  missing ${at}  ${JSON.stringify(read(at).slice(0, 60))}`);
}

// SIGNS.DAT: each place's signs, a record (map, level, x, y) then its text; a text of a new line alone is half a sign.
{
  const f = new Uint8Array(readFileSync(join(dir, 'SIGNS.DAT')));
  let signs = 0;
  const missing: number[] = [];
  for (let at = 0x42; at + 4 < f.length; ) {
    let end = f.indexOf(0, at + 4);
    if (end < 0) end = f.length;
    if (end - at - 4 > 1) {
      signs++;
      if (SIGNS_FR[at] === undefined && at !== 220) missing.push(at); // 220: Serpent's Pass, a place's name
    }
    at = end + 1;
  }
  console.log(`SIGNS.DAT: ${signs - missing.length} of ${signs} signs in French`);
  for (const at of missing) console.log(`  missing ${at}`);
}

// The conversations (.TLK): each file's townsmen, those with French, and their strings in French.
for (const [n, name] of ['TOWNE.TLK', 'DWELLING.TLK', 'CASTLE.TLK', 'KEEP.TLK'].entries()) {
  const f = new Uint8Array(readFileSync(join(dir, name)));
  const count = f[0] | (f[1] << 8);
  let done = 0;
  let strings = 0;
  for (let i = 0; i < count; i++) {
    const c = TLK_FR[`${n}:${f[2 + i * 4] | (f[3 + i * 4] << 8)}`];
    if (!c) continue;
    done++;
    strings += Object.keys(c.s).length;
  }
  console.log(`${name}: ${done} of ${count} conversations in French (${strings} strings)`);
}

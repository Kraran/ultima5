/**
 * journal.ts
 *
 * The journal, which the 1988 game left to the player's own notebook: how
 * the quest stands, read from the saved game, a line for each part with a
 * hint written for this port behind it; and the clues heard in conversation (what
 * was said of mantras, words of power, shards, the Shadowlords, Lord
 * British's regalia and the like), kept as the townsfolk said them, with
 * the place and the day.
 */

import { t as tx, lazy } from '../i18n/index.ts';
import { itemName } from './itemNames.ts';
import * as modern from './modernKarma.ts';
import { Game, type Note } from './game.ts';
import { Save } from './save.ts';
import { T } from './tiles.ts';
import { eased } from './settings.ts';
import { DUNGEON_HINTS, EQUIPMENT, PASSWORDS, SHADOWLORD_HINTS, SHARD_HINT, SHRINE_HINTS, TREASURES } from './journalHints.ts';
import { scriptAnswers } from './words.ts';
import { knowsPlace } from './placeNames.ts';
import { clueHeard, isClue, lordNames, namesWord, placeClues, secretsIn, speakerGone } from './placeClues.ts';

const MAX_NOTES = 200;

/** The day as the stats show it. */
const today = (g: Game): string => `${g.s.month}-${g.s.day}-${g.s.year}`;

/** Place `mapId` (1-40) as its files name it ("YEW" as "Yew"); nothing for the open country. */
export function placeTitle(g: Game, mapId: number): string {
  const name = g.data.locations[mapId - 1]?.name ?? '';
  return name.toLowerCase().replace(/(^|[\s-])([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase());
}

/** The place the party is in, as its files name it; nothing, out in the open. */
const placeName = (g: Game): string => placeTitle(g, g.s.mapId);

/**
 * The prompts and what the party typed after them, to the end of the line or the reply's opening quote - every word of
 * it, not only the first: the party's own words are no clue, and name no mystery ("the shadowlords", "crown").
 */
const OWN_WORDS = /\s*(?:Your interest\?|You respond-)\s*:[^\n"]*/;

/**
 * Keep what a conversation said that bears on the quest: each answer - all that was said to one question, over the
 * paragraphs it runs to - kept whole where any of it is a clue, so the way to a thing is kept with the thing (the
 * twins' vision of the Shard of Falsehood: the turns of the road between "below Deceit" and "a small isle"). Who
 * said it is their name, once they have said it (`name`, their script's), else what the party saw of them.
 */
export function noteConversation(g: Game, transcript: string, name = ''): void {
  const where = placeName(g);
  // The answers: what was said between one prompt and the next (the prompt and its echo themselves go).
  const answers = transcript.split(new RegExp(OWN_WORDS, 'g')).map((a) =>
    a
      .split(/\n\s*\n/)
      .map((p) => p.replace(/\s+/g, ' ').trim())
      .filter((p) => p.length > 0),
  );
  let who = where;
  let noted = false;
  const paras = answers.flat();
  const seen = paras.find((p) => p.startsWith('You see '));
  if (seen) who = seen.slice(8).replace(/[.!]$/, '');
  if (name && new RegExp(`\\b${name.replace(/[^\w' ]/g, '')}\\b`).test(transcript)) who = name;
  for (const answer of answers) {
    const told = answer.filter((p) => !p.startsWith('You see '));
    if (!told.some((p) => isClue(g, p))) continue;
    for (const p of told) {
      if (g.notes.some((n) => n.text === p)) continue;
      g.notes.push({ who, where, text: p, date: today(g) });
      noted = true;
    }
  }
  // The player is told when something real has been taken down, so they know to go and look.
  if (noted) modern.journalUpdated(g);
  if (g.notes.length > MAX_NOTES) g.notes.splice(0, g.notes.length - MAX_NOTES);
}

/** A line of the journal: what it says, the hint Y gives for it, and the lines A opens under it, if any. */
export interface JournalLine {
  label: string;
  hint: string;
  /** What A prints on it, where that is not its hint (a piece of equipment's use). */
  about?: string;
  /** Its card's title on the panel's border, where its name is too long for it (menu.ts cardTitle). */
  card?: string;
  /** The lines under it (a shrine's each, a dungeon's each, the clues' topics). */
  open?: { title: string; lines: JournalLine[] };
  /** What A opens to read, a page of its own (a topic's clues): each line's text, and whether it is greyed. */
  read?: { text: string; dim: boolean }[];
  /** Nothing to open or hint (a list with nothing in it yet). */
  enabled?: boolean;
  /** The place it names, as the map knows it ("place:<id>", "shrine:<n>"): X opens the map on it (menu.ts). */
  view?: string;
}

/** The menu's width, in letters: a count or a state is set against its right edge. */
const WIDTH = 21;
const row = (name: string, right: string): string => {
  const room = right ? WIDTH - right.length - 1 : WIDTH;
  const shown = name.length > room ? name.slice(0, room) : name;
  return `${shown}${right.padStart(WIDTH - shown.length)}`;
};

/** A name from the files, as a name ("DECEIT" as "Deceit"). */
const named = (name: string): string => name.toLowerCase().replace(/(^|[\s-])([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase());

/** How a shrine's quest stands: not begun, ordained, answered by the Codex, or done. */
function questState(g: Game, v: number): '' | 'ordained' | 'answered' | 'done' {
  const bit = 1 << v;
  const active = (g.s.questActive & bit) !== 0;
  const done = (g.s.questDone & bit) !== 0;
  return active ? (done ? 'answered' : 'ordained') : done ? 'done' : '';
}

/** Where an ordained quest goes next: the Codex (a shrine's hint while its quest is ordained). */
const CODEX_HINT = (): string => tx('journal.theCodexAnswersAn');

/** What A says of a shrine or dungeon nothing is known of. */
export const MYSTERY = 'A mystery...';
/** MYSTERY in the language in use (i18n). */
const mystery = (): string => tx('journal.aMystery');

/**
 * What the party knows of a shrine (A on its line): found - its square seen on the map, or its quest begun - its
 * mantra, once heard, and how its quest stands. Nothing the party has not learnt.
 */
function shrineStatus(g: Game, v: number): string {
  const state = questState(g, v);
  const [x, y] = [g.data.bytes(0x1f6e, 8)[v], g.data.bytes(0x1f76, 8)[v]];
  // Spirituality's shrine has no square on the map - (0, 0) in the game's table, reached by moongate: found by kneeling.
  const found = state !== '' || ((x | y) !== 0 && g.fog.seen(false, x, y));
  const mantra = g.data.table(0x1f5e, 8)[v].trim();
  const out: string[] = [];
  if (found) out.push(tx('journal.found'));
  if (g.words.knows(mantra)) out.push(tx('journal.mantra', { a: mantra.toUpperCase() }));
  if (state === 'ordained') out.push(tx('journal.questOrdainedSeekThe'));
  else if (state === 'answered') out.push(tx('journal.theCodexHasAnswered'));
  else if (state === 'done') out.push(tx('journal.questComplete'));
  return out.length ? out.join(' ') : mystery();
}

/**
 * What the party knows of a dungeon (A on its line): found - its entrance seen on the map (Doom's, the Underworld's) -
 * its Word of Power, once heard, and whether it has been unsealed.
 */
function dungeonStatus(g: Game, d: number): string {
  const at = g.data.locations[0x20 + d];
  const unsealed = g.s.d58d0[d] !== 0;
  const found = unsealed || (!!at && g.fog.seen(d === 7, at.x, at.y));
  const word = g.data.table(0x4502, 8)[d].trim();
  const out: string[] = [];
  if (found) out.push(tx('journal.found'));
  if (g.words.knows(word)) out.push(tx('journal.wordOfPower', { a: word.toUpperCase() }));
  if (unsealed) out.push(tx('journal.unsealed'));
  return out.length ? out.join(' ') : mystery();
}

/** A name's first three letters, as the game matches a townsman to the roster on joining (talk.ts join). */
const stem = (letters: number[]): string => String.fromCharCode(...letters.slice(0, 3).map((b) => b & 0x7f)).toUpperCase();

/**
 * Where each companion waits to be asked, found in the player's files: of every settlement's townsfolk (its .NPC
 * file's talk numbers), those whose conversation (the TLK file's) holds the join (0x84), by the first three letters
 * of their name - the script's first string - with the settlement's map id. Read once and kept.
 */
function companionPlaces(g: Game): Map<string, number> {
  let found = places.get(g.data);
  if (found) return found;
  found = new Map();
  const npcFiles = ['TOWNE.NPC', 'DWELLING.NPC', 'CASTLE.NPC', 'KEEP.NPC'];
  const talkFiles = ['TOWNE.TLK', 'DWELLING.TLK', 'CASTLE.TLK', 'KEEP.TLK'];
  for (let id = 0; id < 32; id++) {
    const npc = g.data.files.get(npcFiles[id >> 3]);
    const tlk = g.data.files.get(talkFiles[id >> 3]);
    if (!npc?.length || !tlk?.length) continue;
    const count = tlk[0] | (tlk[1] << 8);
    for (let i = 0; i < 32; i++) {
      const talk = npc[(id & 7) * 0x240 + 0x220 + i];
      if (talk === 0) continue;
      for (let e = 0; e < count; e++) {
        const at = 2 + e * 4;
        if ((tlk[at] | (tlk[at + 1] << 8)) !== talk) continue;
        const from = tlk[at + 2] | (tlk[at + 3] << 8);
        const to = e + 1 < count ? tlk[at + 6] | (tlk[at + 7] << 8) : tlk.length;
        const script = tlk.subarray(from, to);
        if (script.includes(0x84) && !found.has(stem([...script]))) found.set(stem([...script]), id + 1);
        break;
      }
    }
  }
  places.set(g.data, found);
  return found;
}
const places = new WeakMap<Game['data'], Map<string, number>>();

/**
 * The things the journal keeps a mystery until the party has heard of them or held them (EQUIPMENT's `gate`), by the
 * words that name them in conversation. Heard, each is kept in Fog.named as "item:<gate>".
 */
const GATED: Record<string, RegExp> = {
  crown: /\bcrown\b/i,
  sceptre: /\bscept(re|er)\b/i,
  amulet: /\bamulet\b/i,
  carpet: /\bcarpets?\b/i,
  skullkeys: /\bskull ?keys?\b/i,
  badge: /\bbadge\b/i,
  moongates: /\bmoongates?\b/i,
};

/** The moongates the party has stepped through (Fog.gates, the map's), of the eight. */
const gatesThrough = (g: Game): number => Math.min(8, g.fog.gates.size);

/**
 * The magic carpets the party has: those in the pack, and the one it rides, which boarding took from the pack (cmds.ts
 * board; #85) - so riding one, the journal still counts it.
 */
const carpetsHeld = (g: Game): number => g.s.carpets + ((g.s.partyTile & 0xfe) === 0x14 ? 1 : 0);

/** Whether the party holds a gated thing (EQUIPMENT's `gate`). */
function holds(g: Game, gate: string): boolean {
  const s = g.s;
  const held: Record<string, number> = {
    crown: s.crown,
    sceptre: s.sceptre,
    amulet: s.amulet,
    carpet: carpetsHeld(g),
    skullkeys: s.skullKeys,
    badge: s.blackBadge,
    moongates: gatesThrough(g),
  };
  return (held[gate] ?? 0) !== 0;
}

/**
 * Whether the party knows of a gated thing: heard of in conversation, held, or - for a game saved before these were
 * kept - named in a clue the journal keeps.
 */
function knowsOf(g: Game, gate: string): boolean {
  if (g.fog.named.has(`item:${gate}`) || holds(g, gate)) return true;
  const words = GATED[gate];
  return !!words && g.notes.some((n) => words.test(n.text));
}

/**
 * The passwords (PASSWORDS), each as its asker listens for it - the word that is not yes or no in their conversation,
 * read from the player's files - and whether it has been heard (words.ts). Read once and kept.
 */
function passwords(g: Game): { label: string; word: string; known: boolean; hint: string }[] {
  let words = passwordWords.get(g.data);
  if (!words) {
    const scripts = new Map<string, Uint8Array>();
    for (const name of ['TOWNE.TLK', 'DWELLING.TLK', 'CASTLE.TLK', 'KEEP.TLK']) {
      const file = g.data.files.get(name);
      if (!file?.length) continue;
      const count = file[0] | (file[1] << 8);
      for (let i = 0; i < count; i++) {
        const at = 2 + i * 4;
        const script = file.subarray(file[at + 2] | (file[at + 3] << 8), i + 1 < count ? file[at + 6] | (file[at + 7] << 8) : file.length);
        const end = script.indexOf(0);
        const who = String.fromCharCode(...script.subarray(0, end < 0 ? 0 : end).map((b) => b & 0x7f))
          .trim()
          .toUpperCase();
        if (!scripts.has(who)) scripts.set(who, script);
      }
    }
    words = PASSWORDS.map((p) => {
      const script = scripts.get(p.asker.toUpperCase());
      return (script ? scriptAnswers(script) : []).find((w) => !/^(y|ye|yes|n|no)$/i.test(w))?.toUpperCase() ?? '';
    });
    passwordWords.set(g.data, words);
  }
  return PASSWORDS.map((p, i) => ({ label: p.label, word: words[i], known: !!words[i] && g.words.knows(words[i]), hint: p.hint }));
}
const passwordWords = new WeakMap<Game['data'], string[]>();

/** The companions the roster holds, but for the Avatar and those the party sets out with (INIT.GAM's party). */
function companionMembers(g: Game): { i: number; name: string }[] {
  const s = g.s;
  const start = g.data.files.get('INIT.GAM');
  const init = start?.length ? new Save(start) : null;
  const setOut = new Set(init ? init.members.slice(0, init.partySize).map((m) => m.name) : [s.members[0].name]);
  const out: { i: number; name: string }[] = [];
  for (let i = 1; i < s.members.length; i++) {
    const name = s.members[i].name;
    if (name && !setOut.has(name)) out.push({ i, name });
  }
  return out;
}

const wordOf = (name: string): RegExp => new RegExp(`\\b${name.replace(/[^A-Za-z' ]/g, '')}\\b`, 'i');

/**
 * Keep what a conversation told of the journal's mysteries (the port's): the gated things named in it (GATED), and the
 * companions - named in it, or the one talked to (`who`, the name their script gives).
 */
export function heardOfThings(g: Game, transcript: string, who: string): void {
  const text = transcript.replace(new RegExp(OWN_WORDS, 'g'), '\n\n');
  for (const [gate, words] of Object.entries(GATED)) if (words.test(text)) g.fog.named.add(`item:${gate}`);
  const spoke = who.split(' ')[0].toUpperCase();
  for (const { name } of companionMembers(g)) {
    if (wordOf(name).test(text) || (spoke !== '' && spoke === name.toUpperCase())) {
      g.fog.named.add(`companion:${name.toUpperCase()}`);
    }
  }
}

/**
 * How much of each piece of equipment (EQUIPMENT, by name) the party holds: a count for what is spent or many, else
 * held or not (a quest's thing is kept as 0xff, items.ts).
 */
function equipmentHeld(g: Game): Record<string, { n: number; counted?: boolean; of?: number }> {
  const s = g.s;
  return {
    Grapple: { n: s.grapple },
    Sextant: { n: s.sextants },
    Gems: { n: s.gems, counted: true },
    Torches: { n: s.torches, counted: true },
    Keys: { n: s.keys, counted: true },
    'Skull keys': { n: s.skullKeys, counted: true },
    'Magic carpet': { n: carpetsHeld(g), counted: true },
    Spyglass: { n: s.spyglasses },
    'Pocket watch': { n: s.pocketWatch },
    'Black Badge': { n: s.blackBadge },
    'Sandalwood box': { n: s.sandalwoodBox },
    Moongates: { n: gatesThrough(g), of: 8 },
    Moonstones: { n: [...s.moonstoneHeld].filter((m) => m === 0xff).length, of: 8 },
    Crown: { n: s.crown },
    Amulet: { n: s.amulet },
    Sceptre: { n: s.sceptre },
  };
}

/**
 * The equipment worth knowing of, held or not, each with what of it is held at its right - a count, the moonstones of
 * eight, or "held": A says what it is for - of the quest's own things, only that there are rumours of them - and Y
 * where it is to be had (journalHints.ts). A gated thing not yet heard of or held is a mystery, but for Y.
 */
function equipment(g: Game): JournalLine[] {
  const held = equipmentHeld(g);
  return EQUIPMENT.map((e) => {
    if (e.gate && !knowsOf(g, e.gate)) return { label: tx('journal.mystery'), about: mystery(), hint: e.where };
    const h = held[e.name];
    const right = !h ? '' : h.of ? `${h.n}/${h.of}` : h.counted ? `${h.n}` : h.n !== 0 ? tx('journal.heldTag') : '';
    return {
      label: row(itemName(e.name), right),
      about: e.use ?? tx('journal.rumorsOfTheAbound', { a: e.rumored ?? e.name.toLowerCase() }),
      hint: e.where,
    };
  });
}

/** How many pieces of equipment the party holds any of, and how many there are (EQUIPMENT). */
function equipmentCount(g: Game): { held: number; of: number } {
  const held = equipmentHeld(g);
  return { held: EQUIPMENT.filter((e) => (held[e.name]?.n ?? 0) !== 0).length, of: EQUIPMENT.length };
}

/** The settlements by kind, as Places opens them: each kind's map ids, and what the map calls one not yet named. */
const PLACE_GROUPS: { name: string; ids: number[]; about: string }[] = lazy(() => [
  { name: tx('journal.townes'), ids: [1, 2, 3, 4, 5, 6, 7, 8], about: tx('journal.theEightTownes') },
  { name: tx('journal.castles'), ids: [17, 18, 19, 20, 21, 22, 23, 24], about: tx('journal.lordBritishSCastle') },
  { name: tx('journal.keeps'), ids: [25, 26, 27, 28, 29, 30, 31, 32], about: tx('journal.theKeepsTheLycaeum') },
  { name: tx('journal.dwellings'), ids: [9, 10, 11, 12, 13, 14, 15, 16], about: tx('journal.theLighthousesAndThe') },
]);

/** What a place is, by its map id: as the map calls one it has not named ("Towne?"), and as its hint says it. */
const placeKind = (id: number): string =>
  id <= 8
    ? tx('journal.towne')
    : id <= 12
      ? tx('journal.lighthouse')
      : id <= 16
        ? tx('journal.hut')
        : id === 17
          ? tx('journal.castle')
          : id === 18
            ? tx('journal.palace')
            : id <= 24
              ? tx('journal.village')
              : tx('journal.keep');

/** A place's name on its line, where the files' is too long for it beside a count. */
const PLACE_SHORT: Record<number, string> = lazy(() => ({ 17: tx('journal.castleBritish'), 18: tx('journal.blackthornS') }));

/** A place's card title, where its name shortened by words (menu.ts cardTitle) would say too little. */
const PLACE_CARD: Record<number, string> = lazy(() => ({
  17: tx('journal.castle'),
  19: 'W. Britanny',
  20: 'N. Britanny',
  21: 'E. Britanny',
}));

/** The landmarks a place's hint says it lies by: the townes and Lord British's castle. */
const LANDMARKS = [1, 2, 3, 4, 5, 6, 7, 8, 17];

/** Where a place lies, said by the nearest landmark ("A hut, north-west of Yew."), and what more there is to know. */
function placeHint(g: Game, id: number): string {
  const here = g.data.locations[id - 1];
  if (!here) return '';
  // Below, no towne stands to say it by.
  if (underground(g, id)) return tx('journal.aOnAnIsle', { a: placeKind(id).toLowerCase() });
  const wrapped = (d: number): number => ((((d + 128) % 256) + 256) % 256) - 128;
  let best = -1;
  let far = Infinity;
  for (const l of LANDMARKS) {
    const there = g.data.locations[l - 1];
    if (l === id || !there) continue;
    const d = Math.hypot(wrapped(here.x - there.x), wrapped(here.y - there.y));
    if (d < far) [best, far] = [l, d];
  }
  const there = g.data.locations[best - 1];
  const dx = wrapped(here.x - there.x);
  const dy = wrapped(here.y - there.y);
  const ns = dy < -Math.abs(dx) / 2 ? 'north' : dy > Math.abs(dx) / 2 ? 'south' : '';
  const ew = dx < -Math.abs(dy) / 2 ? 'west' : dx > Math.abs(dy) / 2 ? 'east' : '';
  const way = far < 4 ? 'beside' : `${[ns, ew].filter(Boolean).join('-')} of`;
  const kind = placeKind(id).toLowerCase();
  const more = PLACE_MORE[id] ? ` ${PLACE_MORE[id]}` : '';
  const by = best === 17 ? tx('journal.lordBritishSCastle2') : placeTitle(g, best);
  return `A${/^[aeiou]/.test(kind) ? 'n' : ''} ${kind}, ${way} ${by}.${more}`;
}

/** What a place's hint adds to where it lies. */
const PLACE_MORE: Record<number, string> = lazy(() => ({
  18: tx('journal.onAnIsleIn'),
  28: tx('journal.inTheFarNorth'),
  29: tx('journal.amongMountainsNoHorse'),
}));

/** Whether the party has set foot in a place (any of its levels, Fog.places). */
const beenIn = (g: Game, id: number): boolean => [...g.fog.places.keys()].some((k) => k.startsWith(`${id}.`));

/** The squares a settlement's door stands on (mapMarks.ts's places, the shrines and dungeons left out). */
const SETTLEMENT_TILES = new Set<number>([
  T.Towne,
  T.Castle,
  T.Keep,
  T.Village,
  T.Hut,
  T.Lighthouse,
  T.Ruins,
  T.CastleLB,
  T.PalaceBlackthorn,
]);

/**
 * Whether a place's door is in the Underworld (Ararat, alone): its square there a settlement's, as the map marks it.
 * Above it on Britannia is only whatever the land is there.
 */
function underground(g: Game, id: number): boolean {
  const l = g.data.locations[id - 1];
  return !!l && SETTLEMENT_TILES.has(g.data.underworld()[(l.y & 0xff) * 256 + (l.x & 0xff)]);
}

/** Whether a place's door has been seen, in the world it is in. */
function placeSeen(g: Game, id: number): boolean {
  const l = g.data.locations[id - 1];
  return !!l && g.fog.seen(underground(g, id), l.x, l.y);
}

/**
 * A place's clues: how many heard, of all (placeClues.ts) - all those still to be had: one never heard from someone gone
 * from it, joined the party or slain, is not, so the place can still be done with.
 */
function placeCount(g: Game, id: number): { heard: number; all: number; left: string[] } {
  const here = placeTitle(g, id);
  const notes = g.notes.filter((n) => n.where === here);
  const heard = (placeClues(g).get(id) ?? []).map((c) => ({ c, heard: clueHeard(g, c, notes) }));
  const all = heard.filter((h) => h.heard || !speakerGone(g, id, h.c));
  // Who still has one to tell, each once, in the order the place's talk has them: Y names them (discussions #82, #86).
  const left = [...new Set(all.filter((h) => !h.heard).map((h) => h.c.who))];
  return { heard: all.filter((h) => h.heard).length, all: all.length, left };
}

/** Whether a place is done with: been in, and all its clues heard. */
function placeDone(g: Game, id: number): boolean {
  const { heard, all } = placeCount(g, id);
  return beenIn(g, id) && heard === all;
}

/**
 * A place's line (the port's, after the ultima3 port's Towns): a mystery till it is seen, named in someone's hearing or
 * been in (the map's own reckoning, placeNames.ts); seen and not named, what the map calls it ("Towne?"); been in, its
 * clues heard of all, A on it the clues heard there.
 */
function placeLine(g: Game, id: number): JournalLine {
  const hint = placeHint(g, id);
  const entered = beenIn(g, id);
  const known = g.fog.named.has(`place:${id}`) || entered;
  const seen = placeSeen(g, id);
  if (!known && !seen) return { label: row(tx('journal.mystery2'), ''), about: mystery(), hint };
  const name = known ? (PLACE_SHORT[id] ?? placeTitle(g, id)) : `${placeKind(id)}?`;
  const card = { ...(known && PLACE_CARD[id] ? { card: PLACE_CARD[id] } : {}), view: `place:${id}` };
  if (!entered)
    return {
      label: row(name, seen ? tx('journal.seen') : ''),
      ...card,
      about: seen ? tx('journal.foundNotYetEntered') : tx('journal.heardOfNotYet'),
      hint,
    };
  const { heard, all, left } = placeCount(g, id);
  const here = placeTitle(g, id);
  const read: { text: string; dim: boolean }[] = [];
  for (const n of [...g.notes].reverse().filter((n) => n.where === here)) {
    read.push({ text: `${n.who !== here ? n.who : here}, ${n.date}:`, dim: false });
    read.push({ text: n.text, dim: false });
    read.push({ text: '', dim: false });
  }
  if (all > heard) read.push({ text: tx('journal.moreToHear', { a: all - heard }), dim: true });
  if (!read.length) read.push({ text: all ? tx('journal.nothingNotedHereYet') : tx('journal.nothingHereBearsOn'), dim: true });
  return {
    label: row(name, all ? `${heard}/${all}` : 'visited'),
    ...card,
    about: !all
      ? tx('journal.enteredNothingHereBears')
      : heard === all
        ? tx('journal.enteredAllItsClues')
        : tx('journal.enteredOfItsClues', { a: heard, b: all }),
    hint: left.length ? tx('journal.stillToHearFrom', { a: hint, b: left.join(', ') }) : hint,
    read,
  };
}

/** The places, by kind: each kind's places done of all, opening to their lines. */
function placeGroups(g: Game): JournalLine[] {
  return PLACE_GROUPS.map((k) => ({
    label: row(k.name, `${k.ids.filter((id) => placeDone(g, id)).length}/${k.ids.length}`),
    about: k.about,
    hint: '',
    open: { title: k.name, lines: k.ids.map((id) => placeLine(g, id)) },
  }));
}

/** The Path's tier for a karma (modernKarma.ts PATH_TIERS), here for the journal's readers. */
export const pathTier = modern.pathTier;

/** Each pool of the Modern karma as The Path names it, and how it is walked (its Y). */
const POOL_LINES: Record<modern.Pool, { name: string; hint: string }> = lazy(() => ({
  words: { name: tx('journal.inWord'), hint: tx('journal.whatThouSayestWhen') },
  deeds: {
    name: tx('journal.inDeed'),
    hint: tx('journal.almsToBeggarsPrisoners'),
  },
  battle: {
    name: tx('journal.inBattle'),
    hint: tx('journal.fightsWonRaiseIt'),
  },
  quest: {
    name: tx('journal.inTheQuest'),
    hint: tx('journal.theShrinesQuestsThe'),
  },
}));

/**
 * The Path's line (the port's): the party's karma - the one the rules read (modernKarma.ts karmaInUse) - as a word,
 * never the number. Under the Modern rules A opens it on the four pools of the Modern karma, each by its own word, its
 * card naming the virtue shown most there.
 */
function pathLine(g: Game): JournalLine {
  const tier = modern.pathTier(modern.karmaInUse(g));
  const isModern = g.options.rules !== 'classic'; // the rules that read the Modern karma (modernKarma.ts karmaInUse)
  const line: JournalLine = {
    label: row(tx('journal.thePath'), tier.word),
    about: tier.about,
    hint: isModern ? tx('journal.inWordInDeed') : tx('journal.almsToBeggarsPrisoners2'),
  };
  if (isModern)
    line.open = {
      title: tx('journal.thePath'),
      lines: modern.POOLS.map((pool) => {
        const t = modern.poolTier(pool, g.path.pools[pool]);
        const shown = modern.strongest(g.path, pool);
        return {
          label: row(POOL_LINES[pool].name, t.word),
          // The journey's tier says where the road has led; the others, the tier's word.
          about: `${pool === 'quest' ? t.about : `${t.word}.`}${shown ? tx('journal.thyIsKnown', { a: shown }) : ''}`,
          hint: POOL_LINES[pool].hint,
        };
      }),
    };
  return line;
}

/** A member's calling, by the class letter the roster keeps. */
const CALLINGS: Record<string, string> = lazy(() => ({ F: tx('journal.fighter'), B: tx('journal.bard'), M: tx('journal.mage') }));

/**
 * The companions who may join the party: the roster's, but for the Avatar and those the party sets out with (the new
 * game's own party, INIT.GAM). Each is in the party, waiting where they left it, or where they are to be found; the
 * hint says their calling and where. One the party has not met - talked to, or heard named - goes by their calling.
 */
function companions(g: Game): JournalLine[] {
  const s = g.s;
  const at = companionPlaces(g);
  const place = (mapId: number): string => named(g.data.locations[mapId - 1]?.name ?? '').replace(/^The /, 'the ');
  return companionMembers(g).map(({ i, name }) => {
    const m = s.members[i];
    const joined = i < s.partySize;
    const calling = CALLINGS[String.fromCharCode(m.cls)] ?? tx('journal.companion');
    const waits = m.mapId >= 1 && m.mapId <= 32 ? m.mapId : 0;
    const home = at.get(stem([...name].map((c) => c.charCodeAt(0)))) ?? 0;
    const where = joined
      ? tx('journal.inTheParty')
      : waits
        ? tx('journal.waitingIn', { a: place(waits) })
        : home
          ? tx('journal.foundIn', { a: place(home) })
          : tx('journal.whereaboutsUnknown');
    const met =
      joined ||
      waits !== 0 ||
      g.fog.named.has(`companion:${name.toUpperCase()}`) ||
      g.notes.some((n) => n.who.toUpperCase() === name.toUpperCase() || wordOf(name).test(n.text));
    const hint = `${calling}, ${where}.`;
    return met
      ? { label: row(name, joined ? tx('journal.inParty') : ''), about: hint, hint }
      : { label: `${calling}...?`, about: tx('journal.notYetMet', { a: calling }), hint };
  });
}

/**
 * The journal's lines (the port's, the 1988 game leaving it to the player's notebook): how the quest stands, each
 * part a line with its count, the parts that are many - the shrines, the dungeons, the Shadowlords - opening onto a
 * line for each; the equipment, Lord British's regalia among it; the companions; and the clues heard. Each line has its hint, for Y.
 */
export function journalTop(g: Game): JournalLine[] {
  const s = g.s;
  const virtues = g.data.table(0x1f4e, 8).map((v) => named(v.trim()));
  // Each shrine's hint what its quest wants next (#64): the Codex once ordained, the shrine again once answered, else
  // where it is.
  const shrine = (v: number): JournalLine => {
    const state = questState(g, v);
    return {
      label: row(virtues[v], state),
      about: shrineStatus(g, v),
      hint:
        state === 'ordained'
          ? CODEX_HINT()
          : state === 'answered'
            ? tx('journal.theCodexHasAnswered2', { a: SHRINE_HINTS[v] })
            : SHRINE_HINTS[v],
      view: `shrine:${v}`,
    };
  };
  const done = [0, 1, 2, 3, 4, 5, 6, 7].filter((v) => questState(g, v) === 'done');
  // A dungeon a mystery till its mouth is seen, its Word or its name is heard, it is been in or unsealed (the ultima3
  // port's): most are named with their Word.
  const dungeons = [0, 1, 2, 3, 4, 5, 6, 7].map((d) => {
    const id = 0x21 + d;
    // As the map names it (placeNames.ts knowsPlace, #59): its mouth seen where it is - Doom's in the Underworld - its
    // Word or name heard, the party been in, or it unsealed.
    const known = knowsPlace(g, `place:${id}`);
    if (!known) return { label: row(tx('journal.mystery2'), ''), about: mystery(), hint: DUNGEON_HINTS[d] };
    return {
      label: row(named(g.data.locations[0x20 + d]?.name ?? ''), s.d58d0[d] !== 0 ? 'unsealed' : ''),
      about: dungeonStatus(g, d),
      hint: DUNGEON_HINTS[d],
      view: `place:${id}`,
    };
  });
  const groups = placeGroups(g);
  const placesDone = PLACE_GROUPS.reduce((n, k) => n + k.ids.filter((id) => placeDone(g, id)).length, 0);
  // The Shadowlords by what each is - Falsehood, Hatred, Cowardice, as the game names their shards (items.ts) - and by
  // name only once it has been heard (words.ts): the names are for the player to find, since to be called up at a
  // flame they must be known. The name stands at the right of its line until the Shadowlord is slain, and on its card.
  const aspects = [0x8d18, 0x8d24, 0x8d2e].map((a) => g.t(a).replace(/[!\s]+$/, ''));
  const heardNames = g.data.table(0x444a, 3).map((n) => (n.trim() && g.words.forStub(n.trim(), true) ? named(n.trim()) : ''));
  const shadowlords = [0, 1, 2].map((i) => {
    const slain = s.shadowlords[i] === 0xff;
    const state = slain ? tx('journal.slain') : s.shards[i] !== 0 ? tx('journal.atLargeItsShard') : tx('journal.atLarge');
    return {
      label: row(aspects[i], slain ? 'slain' : heardNames[i]),
      about: heardNames[i] ? `${heardNames[i]}. ${state}` : tx('journal.itsNameIsNot', { a: state }),
      hint: SHADOWLORD_HINTS[i],
    };
  });
  // The shards by the principle each is of (#65): held, used on its Shadowlord (spent: items.ts), or still lost.
  const shardLines = [0, 1, 2].map((i): JournalLine => {
    const used = s.shadowlords[i] === 0xff;
    const held = s.shards[i] !== 0;
    if (!used && !held) return { label: row(tx('journal.mystery2'), ''), about: tx('journal.notYetFound'), hint: SHARD_HINT() };
    return {
      label: row(aspects[i], used ? tx('journal.used') : tx('journal.heldTag')),
      about: tx('journal.theShardOf', { a: aspects[i], b: used ? tx('journal.usedOnItsShadowlord') : tx('journal.held') }),
      hint: SHARD_HINT(),
    };
  });
  const shards = shardLines.filter((l) => l.about !== 'Not yet found.').length;
  // The passwords, each on its line once heard (as a mantra or a Word is on its card), and never before: until then
  // a mystery, whose password it is not said either (its hint, asked for, tells).
  const known = passwords(g);
  const passwordLines = known.map((p) => ({
    label: p.known ? row(p.label, p.word) : row(tx('journal.mystery2'), ''),
    about: p.known ? tx('journal.thePassword', { a: p.word }) : tx('journal.notYetHeard'),
    hint: p.hint,
  }));
  // The treasures (the port's page): the one-of-a-kind hidden finds, each a mystery till found (the saved game's bit for
  // each hidden thing taken, items.ts findHidden). Optional: none is needed to win.
  const taken = (i: number): boolean => (s.d585c[i >> 3] & (1 << (i & 7))) !== 0;
  const treasureLines = TREASURES.map((t): JournalLine => {
    const n = t.finds.filter(taken).length;
    if (n === 0) return { label: row(tx('journal.mystery2'), ''), about: tx('journal.notYetFound'), hint: t.where };
    const line: JournalLine = {
      label: row(itemName(t.name), t.finds.length > 1 ? `${n}/${t.finds.length}` : tx('journal.foundTag')),
      about: (eased(g.options) && t.easedUse) || t.use,
      hint: t.where,
    };
    if (t.card) line.card = t.card;
    return line;
  });
  const treasuresFound = TREASURES.reduce((n, t) => n + t.finds.filter(taken).length, 0);
  const treasuresAll = TREASURES.reduce((n, t) => n + t.finds.length, 0);
  const kit = equipmentCount(g);
  return [
    {
      label: row(tx('journal.shrines'), `${done.length}/8`),
      about: tx('journal.theAvatarIsDrawn'),
      hint: tx('journal.kneelAtAShrine'),
      open: { title: tx('journal.shrines'), lines: [0, 1, 2, 3, 4, 5, 6, 7].map(shrine) },
    },
    {
      label: row(tx('journal.dungeonsUnsealed'), `${dungeons.filter((_, d) => s.d58d0[d] !== 0).length}/8`),
      hint: tx('journal.aSealedDungeonOpens'),
      open: { title: tx('journal.dungeons'), lines: dungeons },
    },
    {
      label: row(tx('journal.places'), `${placesDone}/32`),
      about: tx('journal.eachBeenInAnd'),
      hint: tx('journal.everyTowneCastleKeep'),
      open: { title: tx('journal.places'), lines: groups },
    },
    {
      label: row(tx('journal.shards'), `${shards}/3`),
      hint: SHARD_HINT(),
      open: { title: tx('journal.shards'), lines: shardLines },
    },
    {
      label: row(tx('journal.shadowlordsSlain'), `${shadowlords.filter((_, i) => s.shadowlords[i] === 0xff).length}/3`),
      hint: tx('journal.eachShadowlordIsUndone'),
      open: { title: tx('journal.shadowlords'), lines: shadowlords },
    },
    {
      label: row(tx('journal.passwords'), `${known.filter((p) => p.known).length}/${known.length}`),
      hint: tx('journal.someDoorsOpenOnly'),
      open: { title: tx('journal.passwords'), lines: passwordLines },
    },
    {
      label: row(tx('journal.equipment'), `${kit.held}/${kit.of}`),
      hint: tx('journal.guildsSellKeysGems'),
      open: { title: tx('journal.equipment'), lines: equipment(g) },
    },
    {
      label: row(tx('journal.treasures'), `${treasuresFound}/${treasuresAll}`),
      about: tx('journal.optionalRareThingsHidden'),
      hint: tx('journal.searchEverywhereInStumps'),
      open: { title: tx('journal.treasures'), lines: treasureLines },
    },
    pathLine(g),
    {
      label: tx('journal.companions'),
      hint: tx('journal.thoseWhoMayJoin'),
      open: { title: tx('journal.companions'), lines: companions(g) },
    },
    // No hint: talking to everyone is the Tips' (tips.ts).
    { label: row(tx('journal.cluesHeard'), `${g.notes.length}`), hint: '', open: { title: tx('journal.cluesHeard'), lines: clueLines(g) } },
  ];
}

/**
 * The clues' topics, in the journal's order, by the words that put a clue under one (CLUES, each in at least one). A
 * clue goes under every topic it names.
 */
const TOPICS: { name: string; words: string[] }[] = lazy(() => [
  { name: tx('journal.mantras'), words: ['MANTRA', 'SHRINE'] },
  { name: tx('journal.wordsOfPower'), words: ['WORD OF POWER', 'WORDS OF POWER'] },
  { name: tx('journal.shadowlords'), words: ['SHADOWLORD', 'FLAME'] },
  { name: tx('journal.shards'), words: ['SHARD'] },
  { name: tx('journal.lordBritish'), words: ['LORD BRITISH', 'CROWN', 'SCEPTRE', 'AMULET', 'SANDALWOOD'] },
  { name: tx('journal.theCodex'), words: ['CODEX'] },
  { name: tx('journal.resistance'), words: ['RESISTANCE', 'PASSWORD'] },
  { name: tx('journal.underworldDoom'), words: ['UNDERWORLD', 'DOOM'] }, // 15 letters: room beside a count such as 10/12
  { name: tx('journal.other'), words: ['MOONSTONE', 'GLASS SWORD', 'GRAPPLE', 'HARPSICHORD', 'PHRASE'] },
]);

/**
 * The topics of each clue (by TOPICS). A paragraph of an answer that names none - kept whole with
 * the paragraph that did (noteConversation) - takes the topics of its neighbour from the same answer.
 */
function topicsOf(g: Game, notes: Note[]): string[][] {
  const lords = lordNames(g);
  const own = notes.map((n) => {
    const u = n.text.toUpperCase();
    // A secret told outright (placeClues.ts secretsIn), under its own topic though it names none (#67).
    const told = secretsIn(g, n.text);
    return TOPICS.filter(
      (t) =>
        [...t.words, ...(t.name === tx('journal.shadowlords') ? lords : [])].some((w) => namesWord(u, w)) ||
        (t.name === tx('journal.mantras') && told.mantras.length > 0) ||
        (t.name === tx('journal.wordsOfPower') && told.words.length > 0),
    ).map((t) => t.name);
  });
  const same = (a: Note, b: Note | undefined): boolean => !!b && a.who === b.who && a.where === b.where && a.date === b.date;
  return own.map((topics, i) => {
    if (topics.length) return topics;
    for (let k = 1; k < notes.length; k++) {
      for (const j of [i - k, i + k]) if (same(notes[i], notes[j]) && own[j]?.length) return own[j];
      if (!same(notes[i], notes[i - k]) && !same(notes[i], notes[i + k])) break;
    }
    return [tx('journal.other')];
  });
}

/**
 * Whether a clue is about things all done, and so greyed: it names something the quest has finished with - a virtue or
 * its mantra, its shrine's quest complete; a dungeon (spoken of with its Word) or its Word, unsealed; a Shadowlord or
 * its shard's principle, the Shadowlord slain; a shard, held; the Crown, Sceptre or Amulet, held - and nothing that is
 * not. A clue that names none of these (the Shadowlords at large, a password) is never greyed. `known`: under the
 * Mantras and Words of Power topics, a mantra or Word the party knows is done with too, its quest or seal aside - what
 * those clues tell is the word, and it is had, however many more townsfolk would have told it (#86).
 */
function clueDone(g: Game, text: string, known = false): boolean {
  const s = g.s;
  const word = (w: string, caseSensitive = false): boolean =>
    new RegExp(`\\b${w.trim().replace(/[^\w' ]/g, '')}\\b`, caseSensitive ? '' : 'i').test(text);
  const targets: boolean[] = [];
  const virtues = g.data.table(0x1f4e, 8);
  const mantras = g.data.table(0x1f5e, 8);
  const mantraDone = (v: number): boolean => questState(g, v) === 'done' || (known && g.words.knows(mantras[v].trim()));
  for (let v = 0; v < 8; v++) if (word(virtues[v]) || word(mantras[v].toUpperCase(), true)) targets.push(mantraDone(v));
  const dungeonTalk = /dungeon|word/i.test(text);
  const words = g.data.table(0x4502, 8);
  const wordDone = (d: number): boolean => s.d58d0[d] !== 0 || (known && g.words.knows(words[d].trim()));
  for (let d = 0; d < 8; d++) {
    const name = named(g.data.locations[0x20 + d]?.name ?? '');
    if (word(words[d].toUpperCase(), true) || (dungeonTalk && name && word(name, true))) targets.push(wordDone(d));
  }
  // A secret told backwards (Goeth's), as its own.
  const told = secretsIn(g, text);
  for (const v of told.mantras) targets.push(mantraDone(v));
  for (const d of told.words) targets.push(wordDone(d));
  const lords = g.data.table(0x444a, 3);
  const principles = ['Falsehood', 'Hatred', 'Cowardice'];
  for (let i = 0; i < 3; i++) {
    if (word(lords[i])) targets.push(s.shadowlords[i] === 0xff);
    if (word(`Shard of ${principles[i]}`)) targets.push(s.shards[i] !== 0 || s.shadowlords[i] === 0xff);
  }
  const regalia: [string, number][] = [
    ['Crown', s.crown],
    ['Sceptre', s.sceptre],
    ['Amulet', s.amulet],
  ];
  for (const [name, held] of regalia) if (word(name)) targets.push(held !== 0);
  return targets.length > 0 && targets.every(Boolean);
}

/**
 * The clues heard by topic (A on Clues heard): each topic with its count, A on it a page of its clues - those still to
 * be acted on first, newest first, then those about things done, greyed. Topics with nothing heard are left out.
 */
function clueLines(g: Game): JournalLine[] {
  const notes = g.notes;
  if (notes.length === 0) return [{ label: tx('journal.nothingYet'), hint: '', enabled: false, about: tx('journal.talkToEveryone') }];
  const topics = topicsOf(g, notes);
  const out: JournalLine[] = [];
  for (const name of TOPICS.map((t) => t.name)) {
    const mine = notes
      .map((n, i) => ({ n, i, done: clueDone(g, n.text, name === tx('journal.mantras') || name === tx('journal.wordsOfPower')) }))
      .filter(({ i }) => topics[i].includes(name))
      .reverse();
    if (!mine.length) continue;
    const read: { text: string; dim: boolean }[] = [];
    for (const { n, done } of [...mine.filter((m) => !m.done), ...mine.filter((m) => m.done)]) {
      read.push({ text: `${[n.who, n.where !== n.who ? n.where : ''].filter(Boolean).join(', ')}, ${n.date}:`, dim: done });
      read.push({ text: n.text, dim: done });
      read.push({ text: '', dim: done });
    }
    const live = mine.filter((m) => !m.done).length;
    out.push({ label: row(name, live === mine.length ? `${mine.length}` : `${live}/${mine.length}`), hint: '', read });
  }
  return out;
}

/** The clues heard, newest first, each with who said it, where and when. */
export function journalLines(g: Game): string[] {
  const out: string[] = [];
  if (g.notes.length === 0) out.push(tx('journal.nothingYetTalkTo'));
  for (const n of [...g.notes].reverse()) {
    out.push(`${[n.who, n.where !== n.who ? n.where : ''].filter(Boolean).join(', ')}, ${n.date}:`);
    out.push(n.text);
    out.push('');
  }
  return out;
}

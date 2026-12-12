/**
 * i18n/game/talk
 *
 * The townsfolk's conversations (the .TLK files) in French, where French is the language chosen. Each conversation is
 * keyed as talk.ts keys it ("0:1": the file - 0 TOWNE, 1 DWELLING, 2 CASTLE, 3 KEEP - and the townsman's number), and
 * holds its strings in French by their place in the script (the zero-ended strings counted from the name, 0): the
 * keywords and the answers a question listens for are the script's own, matched as typed. A French string keeps the
 * script's codes, written {xx}. The keywords' French words (`k`) label them in the Say list and are said for them.
 */

import { asciiFold, plain } from '../chars.ts';
import { gameText, language } from '../index.ts';
import { ANSWERS_FR } from './answers.fr.ts';
import { TLK_FR, type TalkFr } from './tlk.fr.ts';

export type { TalkFr };

/** French words every townsman answers as the game's own (its stubs): name, job, farewell, yes and no. */
export const STANDARD_STUBS: Readonly<Record<string, string>> = {
  NOM: 'NAME',
  TRAVAIL: 'JOB',
  METIER: 'JOB',
  OCCUPATION: 'JOB',
  ADIEU: 'BYE',
  'AU REVOIR': 'BYE',
  REVOIR: 'BYE',
  MERCI: 'THAN',
  REJOINDRE: 'JOIN',
  REJOINS: 'JOIN',
  OUI: 'YES',
  NON: 'NO',
};

const fold = (s: string): string => asciiFold(plain(s)).toUpperCase().trim();

/** The conversation's French, by talk.ts's key for it ("0:1:" or "0:1"); none where French is not chosen. */
export function talkFr(labels: string): TalkFr | undefined {
  if (language() !== 'fr') return undefined;
  return TLK_FR[labels.replace(/:$/, '')];
}

/** The French of a question's written answers (openAnswers.ts), in their order, where its conversation is in French. */
export function answerLabels(labels: string, key: string): readonly string[] | undefined {
  return talkFr(labels) ? ANSWERS_FR[key] : undefined;
}

/** The French word labelling a keyword of this conversation, its stub as the script writes it; none without one. */
export function frenchLabel(labels: string, stub: string): string | undefined {
  return talkFr(labels)?.k[stub.toUpperCase()];
}

/**
 * What the player typed, in French, as the script hears it: a keyword's French word (its first four letters will do,
 * as the stubs are matched) said as its stub, the standard words as the game's; anything else as typed.
 */
export function typedToStub(typed: string, labels: string, fr: TalkFr | undefined = talkFr(labels)): string {
  if (language() !== 'fr') return typed;
  const said = fold(typed);
  if (!said) return typed;
  for (const [word, stub] of Object.entries(STANDARD_STUBS)) if (said === word || (word.length > 3 && said.startsWith(word))) return stub;
  for (const [stub, word] of Object.entries(fr?.k ?? {})) {
    const w = fold(word);
    if (!w) continue;
    const n = Math.min(4, w.length);
    if (said.length >= n && w.startsWith(said.slice(0, n)) && said.startsWith(w.slice(0, n))) return stub;
  }
  return typed;
}

/** Every keyword's French word of every conversation, folded, with its stub: what hearing it teaches. */
let heardIndex: [string, string][] | null = null;
const indexOf = (table: Readonly<Record<string, TalkFr>>): [string, string][] =>
  Object.values(table).flatMap((c) => Object.entries(c.k).map(([stub, w]): [string, string] => [fold(w), stub]));

/**
 * A line heard in French, with the stubs its French keywords stand for put after it: the vocabulary learns the
 * keywords as heard (words.ts learn), and the Say list offers them by their French words.
 */
export function withStubs(text: string, table: Readonly<Record<string, TalkFr>> = TLK_FR): string {
  if (language() !== 'fr') return text;
  const index = table === TLK_FR ? (heardIndex ??= indexOf(table)) : indexOf(table);
  const words = new Set((fold(text).match(/[A-Z']+/g) ?? []).filter((w) => w.length >= 2));
  const stubs = new Set<string>();
  for (const w of words)
    for (const [word, stub] of index) if (word && (w === word || (word.length >= 4 && w.startsWith(word)))) stubs.add(stub);
  return stubs.size ? `${text} ${[...stubs].join(' ')}` : text;
}

/**
 * The script in French: each string with a French one replaced, the others (the name, keywords, answers listened for)
 * as they were. A French letter beyond ASCII is written as a code under 0x20, which `letters` turns into the letter
 * the grid draws (Enhanced; Retro's French is plain ASCII, folded here). Null where there is no French.
 */
export function frenchScript(
  labels: string,
  script: Uint8Array,
  words: readonly string[],
  fr: TalkFr | undefined = talkFr(labels),
): { script: Uint8Array<ArrayBuffer>; letters: number[] } | null {
  if (!fr) return null;
  const strings: number[][] = [[]];
  for (const b of script) {
    if (b === 0) strings.push([]);
    else strings[strings.length - 1].push(b);
  }
  while (strings.length > 1 && strings[strings.length - 1].length === 0) strings.pop();
  const letters: number[] = [0];
  const encode = (s: string): number[] => {
    const out: number[] = [];
    const text = gameText(s);
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      const code = /^\{([0-9a-f]{2})\}/.exec(text.slice(i));
      if (code) {
        out.push(parseInt(code[1], 16));
        i += 3;
      } else if (c === 0x0a) out.push(0x8d);
      else if (c >= 0x20 && c < 0x7e) out.push(c | 0x80);
      else {
        let n = letters.indexOf(c);
        if (n < 0 && letters.length < 0x20) n = letters.push(c) - 1;
        out.push(n < 0 ? 0xbf : n);
      }
    }
    return out;
  };
  // A string kept has its dictionary's words (bytes under 0x81) spelt out, as processChar says them - a space before
  // each, and before a letter after one - so that every byte under 0x20 is a French letter.
  const spelt = (orig: number[]): number[] => {
    const out: number[] = [];
    let after = false;
    for (let i = 0; i < orig.length; i++) {
      const b = orig[i];
      const args = b === 0x85 ? 3 : b === 0x86 || b === 0x8c ? 1 : b === 0xfe ? 2 : 0;
      if (args) {
        out.push(...orig.slice(i, i + args + 1));
        i += args;
        after = false;
      } else if (b < 0x81 && (orig[0] !== 0x90 || i > 1)) {
        out.push(0xa0, ...[...(words[b - 1] ?? '')].map((c) => c.charCodeAt(0) | 0x80));
        after = true;
      } else {
        if (after && b >= 0xa0 && b < 0xfe) out.push(0xa0);
        out.push(b);
        after = false;
      }
    }
    return out;
  };
  const bytes: number[] = [];
  strings.forEach((orig, i) => {
    const s = fr.s[i];
    if (s === undefined) bytes.push(...(orig.some((b) => b < 0x20) ? spelt(orig) : orig));
    else bytes.push(...(orig[0] === 0x90 ? orig.slice(0, 2) : []), ...encode(s));
    bytes.push(0);
  });
  const out = new Uint8Array(Math.max(0x400, bytes.length + 0x10));
  out.set(bytes);
  return { script: out, letters };
}

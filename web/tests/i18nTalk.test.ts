import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setAsciiOnly, setLanguage } from '../src/i18n/index.ts';
import { gridSafe } from '../src/i18n/chars.ts';
import { frenchLabel, frenchScript, typedToStub, withStubs, type TalkFr } from '../src/i18n/game/talk.ts';
import { ANSWERS_FR } from '../src/i18n/game/answers.fr.ts';
import { OPEN_ANSWERS, EITHER_ANSWERS } from '../src/game/openAnswers.ts';
import { TLK_FR } from '../src/i18n/game/tlk.fr.ts';
import { newGame } from './helpers.ts';

/** A conversation of the test's own: a busboy whose keyword CLEA is "nettoie" in French. */
const BUSBOY: TalkFr = { s: { 1: 'un garçon.', 3: 'Je nettoie les tables.', 6: 'Les tables où mange{81}.' }, k: { CLEA: 'nettoie' } };
const hi = (s: string): number[] => [...s].map((c) => c.charCodeAt(0) | 0x80);
/** The dictionary's words, for the script's bytes under 0x81 (DATA.OVL 0x24ea). */
const WORDS = ['the', 'and'];
/** Name, description, greeting, job, farewell, a keyword and its answer, a question listening for "y". */
const SCRIPT = new Uint8Array([
  ...hi('Eb'),
  0x01,
  ...hi('Bard'),
  0,
  ...hi('x'),
  0,
  0x91,
  0,
  ...hi('j'),
  0,
  ...hi('b'),
  0,
  ...hi('clea'),
  0,
  ...hi('t'),
  0,
  0x90,
  0x91,
  ...hi('q?'),
  0,
  ...hi('o'),
  0,
  ...hi('y'),
  0,
  ...hi('r'),
  0,
  0x90,
  0x9f,
  0x40,
  0,
]);

describe('the conversations in French (i18n/game/talk.ts)', () => {
  beforeEach(() => setLanguage('fr'));
  afterEach(() => {
    setLanguage('en');
    setAsciiOnly(false);
  });

  it('hears the standard words in French as the game stubs them', () => {
    expect(typedToStub('nom', '0:1:', BUSBOY)).toBe('NAME');
    expect(typedToStub('Travail', '0:1:', BUSBOY)).toBe('JOB');
    expect(typedToStub('métier', '0:1:', BUSBOY)).toBe('JOB');
    expect(typedToStub('au revoir', '0:1:', BUSBOY)).toBe('BYE');
    expect(typedToStub('Adieu', '0:1:', BUSBOY)).toBe('BYE');
    expect(typedToStub('oui', '0:1:', BUSBOY)).toBe('YES');
    expect(typedToStub('non', '0:1:', BUSBOY)).toBe('NO');
  });

  it("hears a keyword's French word, or its first four letters, as its stub; anything else as typed", () => {
    expect(typedToStub('nettoie', '0:1:', BUSBOY)).toBe('CLEA');
    expect(typedToStub('NETT', '0:1:', BUSBOY)).toBe('CLEA');
    expect(typedToStub('nettoyer', '0:1:', BUSBOY)).toBe('CLEA');
    expect(typedToStub('clea', '0:1:', BUSBOY)).toBe('clea');
    expect(typedToStub('dragon', '0:1:', BUSBOY)).toBe('dragon');
  });

  it('teaches the stub where its French word is heard', () => {
    const table = { '0:1': BUSBOY };
    expect(withStubs('Je nettoie les tables.', table)).toBe('Je nettoie les tables. CLEA');
    expect(withStubs('Rien à dire.', table)).toBe('Rien à dire.');
    setLanguage('en');
    expect(withStubs('Je nettoie les tables.', table)).toBe('Je nettoie les tables.');
  });

  it("writes the French over the script's own strings, its keywords, answers and codes kept", () => {
    const fr = frenchScript('0:1:', SCRIPT, WORDS, BUSBOY)!;
    const strings = (b: Uint8Array): number[][] => {
      const out: number[][] = [[]];
      for (const c of b)
        if (c === 0) out.push([]);
        else out[out.length - 1].push(c);
      return out;
    };
    const [orig, now] = [strings(SCRIPT), strings(fr.script)];
    for (const i of [2, 4, 5, 7, 8, 9, 10, 11]) expect(now[i]).toEqual(orig[i]);
    // The dictionary's word in a string kept is spelt out: no byte under 0x20 but French letters.
    expect(now[0]).toEqual(hi('Eb the Bard'));
    const read = (b: number[]): string =>
      b
        .map((c) => (c < 0x20 ? String.fromCharCode(fr.letters[c]) : c >= 0xa0 ? String.fromCharCode(c & 0x7f) : `{${c.toString(16)}}`))
        .join('');
    expect(read(now[1])).toBe(gridSafe('un garçon.'));
    expect(read(now[6])).toBe(gridSafe('Les tables où mange') + '{81}.');
    for (const c of now[3]) expect(c === 0 || c >= 0xa0 || c < 0x20).toBe(true);
  });

  it('folds the letters to ASCII in the DOS font (Retro)', () => {
    setAsciiOnly(true);
    const fr = frenchScript('0:1:', SCRIPT, WORDS, BUSBOY)!;
    expect(fr.letters).toEqual([0]);
    expect(fr.script.every((c) => c === 0 || c >= 0x20)).toBe(true);
  });

  it('has nothing to say in English', () => {
    setLanguage('en');
    expect(frenchScript('0:1:', SCRIPT, WORDS)).toBeNull();
    expect(typedToStub('nom', '0:1:')).toBe('nom');
    expect(frenchLabel('0:1:', 'CLEA')).toBeUndefined();
  });

  it("puts each keyword's French word in its conversation's French, so it is heard and highlighted", () => {
    // (Two have a label whose word the townsman never says: Sindar's words of power are only chanted, and Bandaii's IOLO and HUT
    // answer a question about where he was seen - the words are heard from others.)
    const heardElsewhere: Record<string, string[]> = { '0:32': ['WORD', 'POWE'], '2:30': ['IOLO', 'HUT'] };
    for (const [who, c] of Object.entries(TLK_FR)) {
      const said = Object.values(c.s).join(' ').toLowerCase();
      for (const [stub, word] of Object.entries(c.k))
        if (word && !heardElsewhere[who]?.includes(stub)) expect(said, `${who} ${stub}`).toContain(word.toLowerCase());
    }
  });

  it('learns a keyword from an accented word heard in French, as the log prints it', () => {
    const { g } = newGame();
    // (The log holds grid letters: the accents moved up to U+E0xx.)
    g.words.learn(g, gridSafe("J'étudie les étoiles, au télescope. Un homme honnête, le Shadowlords."));
    expect(g.words.forStub('tele')).toBeTruthy();
    expect(g.words.forStub('star')).toBeTruthy();
    expect(g.words.forStub('shad')).toBeTruthy();
    expect(g.words.forStub('scep')).toBeNull();
  });

  it("gives each written answer's French, as many as the answers there are", () => {
    for (const [key, labels] of Object.entries(ANSWERS_FR)) {
      expect(labels.length, key).toBe((OPEN_ANSWERS[key] ?? EITHER_ANSWERS[key]).length);
    }
  });
});

/**
 * chars.ts
 *
 * Text beyond ASCII on the game's 40 by 25 grid (the fork's French). The grid's printing (text.ts) reads a code from
 * 0x80 to 0xff as the game's own - a control code (0xfb-0xff) or a letter with its high bit set (talk.ts) - so a
 * Latin-1 letter (é is 0xe9) is carried there as a private-use code, U+E000 above it; letters past Latin-1 (œ, ’, «)
 * go as they are. A screen drawing in a font (the Enhanced lettering) sets the letter itself; the game's own 8 by 8
 * letters (the DOS font) have no accents, and set its plain ASCII instead.
 */

/** Where Latin-1's upper half is carried on the grid. */
const SHIFT = 0xe000;

/** A string made safe for the grid: Latin-1's upper half moved to the private-use area. */
export function gridSafe(s: string): string {
  return s.replace(/[\u0080-\u00ff]/g, (ch) => String.fromCharCode(SHIFT + ch.charCodeAt(0)));
}

/** Whether a code on the grid is one of the fork's wide letters (gridSafe), not the game's own. */
export const isWide = (code: number): boolean => code > 0xff;

/** The letter a grid code stands for (gridSafe undone). */
export function letterOf(code: number): string {
  return String.fromCharCode(code >= SHIFT + 0x80 && code <= SHIFT + 0xff ? code - SHIFT : code);
}

/** A grid string back to plain Unicode, for the page (a DOM element, a canvas's own text). */
export function plain(s: string): string {
  return s.replace(/[\ue080-\ue0ff]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - SHIFT));
}

const SPECIAL: Record<string, string> = {
  œ: 'oe',
  Œ: 'OE',
  æ: 'ae',
  Æ: 'AE',
  ß: 'ss',
  '«': '"',
  '»': '"',
  '“': '"',
  '”': '"',
  '‘': "'",
  '’': "'",
  '…': '...',
  '–': '-',
  '—': '-',
  '\u00a0': ' ',
  '\u202f': ' ',
};

/** Plain ASCII for the DOS font, which has no accents: é to e, œ to oe, « to ". */
export function asciiFold(s: string): string {
  return plain(s)
    .replace(/[^\u0000-\u007f]/g, (ch) => SPECIAL[ch] ?? ch.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
    .replace(/[^\u0000-\u007f]/g, '?');
}

/** The one ASCII character the DOS font draws for a wide code (a letter printed before a change of font). */
export function asciiGlyph(code: number): number {
  return (asciiFold(letterOf(code)) || '?').charCodeAt(0);
}

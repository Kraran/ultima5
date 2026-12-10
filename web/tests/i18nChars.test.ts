import { afterEach, describe, expect, it } from 'vitest';
import { Text } from '../src/ui/text.ts';
import { asciiFold, asciiGlyph, gridSafe, letterOf, plain } from '../src/i18n/chars.ts';
import { language, setAsciiOnly, setLanguage, t, tp } from '../src/i18n/index.ts';

const FRENCH = 'é è ê ë à â î ï ô ù û ü ç œ æ É È À Ç « » ’ …';

/** What a Text draws for `s`: the codes it hands its target, in order. */
function drawn(s: string): number[] {
  const codes: number[] = [];
  const text = new Text({ glyph: (_f, code) => void codes.push(code), clearCells: () => {}, scrollCells: () => {} });
  text.print(s);
  return codes;
}

describe('French on the grid', () => {
  afterEach(() => {
    setLanguage('en');
    setAsciiOnly(false);
  });

  it('carries every French letter through the text layer to a font (Enhanced)', () => {
    const letters = FRENCH.replaceAll(' ', ''); // one line: no wrapping
    const codes = drawn(gridSafe(letters));
    expect(codes.map(letterOf).join('')).toBe(letters);
    // Nothing among them the game's own codes would take: a control code, or a letter with its high bit set.
    for (const c of codes) expect(c < 0x80 || c > 0xff).toBe(true);
  });

  it('draws each as plain ASCII in the DOS font (Retro)', () => {
    expect(asciiFold(FRENCH)).toBe('e e e e a a i i o u u u c oe ae E E A C " " \' ...');
    const codes = drawn(asciiFold(FRENCH));
    for (const c of codes) expect(c).toBeLessThan(0x80);
    // A letter printed in a font, drawn again in the DOS font: its first ASCII letter.
    for (const ch of 'éçœÉ') expect(String.fromCharCode(asciiGlyph(gridSafe(ch).charCodeAt(0)))).toBe(asciiFold(ch)[0]);
  });

  it('leaves the game\u2019s control codes and high-bit letters as they were', () => {
    expect(drawn('\xc1b')).toEqual([0x41, 0x62]);
  });

  it('says the words in French, typeset, and in ASCII for the DOS font', () => {
    expect(language()).toBe('en');
    expect(t('yes')).toBe('Yes');
    setLanguage('fr');
    expect(tp('yes')).toBe('Oui');
    expect(plain(gridSafe('Sûr ?'))).toBe('Sûr ?');
    setAsciiOnly(true);
    expect(t('no')).toBe('Non');
  });
});

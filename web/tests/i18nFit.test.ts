import { afterEach, describe, expect, it } from 'vitest';
import { en, type Key } from '../src/i18n/en.ts';
import { fr } from '../src/i18n/fr.ts';
import { setLanguage, t } from '../src/i18n/index.ts';
import { wrap } from '../src/game/menu.ts';

/** French is longer: every menu line and note fits as the English does (21 columns; a note four rows). */
describe('French in the menus', () => {
  afterEach(() => setLanguage('en'));
  it('fits each line and note as the English does', () => {
    const too: string[] = [];
    for (const key of Object.keys(fr) as Key[]) {
      setLanguage('en');
      const english = t(key, { v: 'Non' });
      setLanguage('fr');
      const french = t(key, { v: 'Non' });
      if (/^(install|crash|updates|char\.askName)/.test(key) || english.includes('\n') || /\{(?!v\})/.test(en[key])) continue;
      const rows = (s: string) => wrap(s).length;
      if (/Note(\.\w+)?$/.test(key) && rows(french) > 4) too.push(`${key}: ${rows(french)} rows`);
      if (english.length <= 21 && !/Note/.test(key) && french.length > 21 && !key.startsWith('tips.')) too.push(`${key}: ${french}`);
    }
    expect(too.join('\n')).toBe('');
    expect(Object.keys(en).length).toBeGreaterThan(0);
  });
});

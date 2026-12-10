/**
 * i18n/game
 *
 * The game's own text (the player's DATA.OVL, and later its .DAT and .TLK files) in French, where French is the
 * language chosen: each table is keyed by where the text lives in the player's files (a DATA.OVL string by its
 * data-segment address), and holds no English. A string French has not got stays the player's own.
 */

import { gameText, language } from '../index.ts';
import { DATA_OVL_FR } from './dataOvl.fr.ts';
import { DAT_FR } from './dat.fr.ts';

/** The DATA.OVL string at `address`, in French where there is one; `english` (the player's own) otherwise. */
export function ovlString(address: number, english: string): string {
  if (language() !== 'fr') return english;
  const fr = DATA_OVL_FR[address];
  return fr === undefined ? english : gameText(fr);
}

/** The string a .DAT file (`name`, as LOOK2.DAT) holds at `offset`, in French where there is one; `english` otherwise. */
export function datString(name: string, offset: number, english: string): string {
  if (language() !== 'fr') return english;
  const fr = DAT_FR[name]?.[offset];
  return fr === undefined ? english : gameText(fr);
}

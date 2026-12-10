/**
 * useCard.ts
 *
 * A thing's card on the party panel while the controller's Use list is open (the port's, the Standard look), as
 * Ready shows an armament's (readyCard.ts): its name, what it does, how many are held - and below the divider, where
 * its line is grey, why it would do nothing here and now (targets.ts whyNotHere). What each does is the port's word
 * for what the code does with it (magic.ts useCommand), never more than the game itself tells.
 */

import { itemName } from './itemNames.ts';
import { t as tx, lazy } from '../i18n/index.ts';
import type { Game } from './game.ts';
import { drawVitals, Win } from './frame.ts';
import { Colour } from '../ui/colours.ts';
import { POTION_LONG, scrollEffect } from './magic.ts';
import { whyNotHere } from './targets.ts';
import { itemCounts } from './zstats.ts';

/** The panel's width in letters. */
const W = 15;

/** The rows of the panel at its full height the card is written on: above the divider, and the two below it. */
const TOP = [0, 1, 2, 3, 4, 5];
const FOOT = [7, 8];

/** What each scroll does, by its spell's effect (magic.ts scrollEffect). */
const SCROLLS: Record<string, string> = lazy(() => ({
  [tx('magic.greatLight')]: tx('usecard.lightsTheWayFor'),
  [tx('magic.windChange')]: tx('usecard.turnsTheWindThe'),
  [tx('magic.protection')]: tx('usecard.wardsThePartyIn'),
  [tx('magic.negateMagic')]: tx('usecard.stillsAllMagicFor'),
  [tx('magic.view')]: tx('usecard.aMapOfThe'),
  [tx('magic.summonDaemon')]: tx('usecard.callsADaemonTo'),
  [tx('magic.resurrect')]: tx('usecard.raisesOneOfThe'),
  [tx('magic.timeStop')]: tx('usecard.foesStandStillA'),
}));

/** Each potion's colour, by its number, and what it does (magic.ts usePotion). */
const COLOURS = lazy(() => [
  tx('usecard.blue'),
  tx('usecard.yellow'),
  tx('usecard.red'),
  tx('usecard.green'),
  tx('usecard.orange'),
  tx('usecard.purple'),
  tx('usecard.black'),
  tx('usecard.white'),
]);
const POTIONS = lazy(() => [
  tx('usecard.wakesOneAsleep'),
  tx('usecard.healsAMemberS'),
  tx('usecard.curesOneOfPoison'),
  tx('usecard.poisonsWhoeverDrinksIt'),
  tx('usecard.sendsTheDrinkerTo'),
  tx('usecard.turnsTheDrinkerTo'),
  tx('usecard.hidesTheDrinkerFrom'),
  tx('usecard.showsTheLandAll'),
]);

/** The rest, by the Use list's number. */
const THINGS: Record<number, [string, string]> = lazy(() => ({
  0x10: ['Magic carpet', tx('usecard.fliesOverWaterAnd')],
  0x11: ['Skull keys', tx('usecard.opensAMagicallyLocked')],
  0x12: ['Amulet', tx('usecard.lordBritishSUse')],
  0x13: ['Crown', tx('usecard.lordBritishSUse2')],
  0x14: ['Sceptre', tx('usecard.lordBritishSDispels')],
  0x1d: [tx('usecard.shard'), tx('usecard.castIntoTheFlame')],
  0x1e: [tx('usecard.shard'), tx('usecard.castIntoTheFlame')],
  0x1f: [tx('usecard.shard'), tx('usecard.castIntoTheFlame')],
  0x20: ['Spyglass', tx('usecard.outdoorsAtNightShows')],
  0x21: ['HMS Cape plans', tx('usecard.rigsEveryShipFor')], // rigged, the other way back (useCardLines)
  0x22: ['Sextant', tx('usecard.outdoorsAtNightTells')],
  0x23: ['Pocket watch', tx('usecard.tellsTheTimeWorn')],
  0x24: ['Black Badge', tx('usecard.wornAsBlackthornS')],
  0x25: ['Sandalwood box', tx('usecard.preciousToLordBritish')],
  0x26: ['Torches', tx('usecard.useToReadyThem')],
}));

/** A text in lines of the panel's width, broken between words. */
function wrap(text: string, rows: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && line.length + 1 + word.length > W) {
      out.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) out.push(line);
  return out.slice(0, rows);
}

/** The card's lines for a thing (the Use list's number): its name and what it does above, why not below. */
export function useCardLines(g: Game, item: number): { top: string[]; foot: string[] } {
  let name: string;
  let does: string;
  if (item < 8) {
    const effect = scrollEffect(g, item);
    name = effect.length <= W ? effect : tx('usecard.scroll');
    does = tx('usecard.scroll2', { a: SCROLLS[effect] ?? '' });
  } else if (item < 0x10) {
    name = POTION_LONG[item - 8];
    does = tx('usecard.potion', { a: COLOURS[item - 8], b: POTIONS[item - 8] });
  } else if (item > 0x14 && item < 0x1d) {
    name = `Moonstone ${item - 0x15}`;
    does = tx('usecard.buriedInOpenGround');
  } else [name, does] = THINGS[item] ?? [g.data.table(0x1916, 0x26)[item]?.trim() ?? '', ''];
  name = itemName(name);
  // The plans a toggle (the port's, magic.ts): rigged, Use takes every ship back to regular speed.
  if (item === 0x21 && g.s.hmsCapePlans & 0x80) does = tx('usecard.shipsRiggedUseFor');
  const count = itemCounts(g)[item] ?? 0;
  const held = count > 1 && count !== 0xff ? tx('usecard.held', { a: count }) : '';
  const lines = wrap(does, TOP.length - 2);
  const top = [name.padStart((W + name.length) >> 1), ...lines];
  if (held) top.push(...Array<string>(TOP.length - 1 - top.length).fill(''), held);
  const why = whyNotHere(g, item);
  const foot = why ? wrap(why, FOOT.length) : item >= 8 && item < 0x10 ? [tx('usecard.notAlwaysAs'), tx('usecard.itSeems')] : [];
  return { top, foot };
}

/** The card drawn over the party (the panel at its full height): the party's lines first, then the card over them. */
export function drawUseCard(g: Game, item: number): void {
  const t = g.text;
  const was = t.current;
  const fg = t.win.fg;
  drawVitals(g, false); // the border's title and the divider, where the card leaves them
  t.select(Win.stats);
  t.win.fg = Colour.brightWhite;
  const { top, foot } = useCardLines(g, item);
  const put = (rows: number[], lines: string[], colour: number): void =>
    rows.forEach((r, i) => {
      t.win.fg = colour;
      t.moveTo(0, r);
      g.print((lines[i] ?? '').padEnd(W).slice(0, W));
    });
  put(TOP, top, Colour.brightWhite);
  // Why not here, in grey, as the line is; a potion's warning in grey too.
  put(FOOT, foot, Colour.lightGray);
  t.win.fg = fg;
  t.select(was);
}

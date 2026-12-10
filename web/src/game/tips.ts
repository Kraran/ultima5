/**
 * tips.ts
 *
 * Pointers for a new player (the port's own): in the pause menu, the topics listed by their headings, each opened
 * to its text.
 * Places and shops as the game files and the code have them.
 */

import { lazy, t } from '../i18n/index.ts';
import type { GameCore } from './gameCore.ts';
import type { Game } from './game.ts';
import { choose, showText, wrap } from './menu.ts';

/** A topic: its heading, and its paragraphs. */
export interface Tip {
  topic: string;
  text: string[];
}

export const TIPS: Tip[] = lazy(() => [
  {
    topic: t('tips.0.topic'),
    text: [t('tips.0.0'), t('tips.0.1'), t('tips.0.2')],
  },
  {
    topic: t('tips.1.topic'),
    text: [t('tips.1.0'), t('tips.1.1'), t('tips.1.2')],
  },
  {
    topic: t('tips.2.topic'),
    text: [t('tips.2.0'), t('tips.2.1'), t('tips.2.2')],
  },
  {
    topic: t('tips.3.topic'),
    text: [t('tips.3.0'), t('tips.3.1'), t('tips.3.2')],
  },
  {
    topic: t('tips.4.topic'),
    text: [t('tips.4.0'), t('tips.4.1')],
  },
  {
    topic: t('tips.5.topic'),
    text: [t('tips.5.0'), t('tips.5.1')],
  },
  {
    topic: t('tips.6.topic'),
    text: [t('tips.6.0'), t('tips.6.1'), t('tips.6.2')],
  },
  {
    topic: t('tips.7.topic'),
    text: [t('tips.7.0'), t('tips.7.1')],
  },
  {
    topic: t('tips.8.topic'),
    text: [t('tips.8.0'), t('tips.8.1'), t('tips.8.2')],
  },
  {
    topic: t('tips.9.topic'),
    text: [t('tips.9.0'), t('tips.9.1'), t('tips.9.2')],
  },
  {
    topic: t('tips.10.topic'),
    text: [t('tips.10.0'), t('tips.10.1'), t('tips.10.2')],
  },
  {
    topic: t('tips.11.topic'),
    text: [t('tips.11.0'), t('tips.11.1')],
  },
  {
    topic: t('tips.12.topic'),
    text: [t('tips.12.0')],
  },
  {
    topic: t('tips.13.topic'),
    text: [t('tips.13.0'), t('tips.13.1'), t('tips.13.2')],
  },
  {
    topic: t('tips.14.topic'),
    text: [t('tips.14.0'), t('tips.14.1'), t('tips.14.2'), t('tips.14.3'), t('tips.14.4'), t('tips.14.5'), t('tips.14.6')],
  },
  {
    topic: t('tips.15.topic'),
    text: [t('tips.15.0'), t('tips.15.1')],
  },
]);

/** A topic as the panel shows it: its paragraphs wrapped to the panel, a blank line between. */
export function topicLines(tip: Tip): string[] {
  return tip.text.flatMap((para, i) => [...(i ? [''] : []), ...wrap(para)]);
}

/** The Tips: the topics listed by their headings; A opens one, B goes back to the list, and B again leaves. */
export async function tipsMenu(g: Game): Promise<void> {
  let at = 0;
  for (;;) {
    at = await choose(
      g,
      t('menu.tips'),
      TIPS.map((tip) => ({ label: tip.topic })),
      at,
    );
    if (at < 0) return;
    await showText(g, TIPS[at].topic, topicLines(TIPS[at]));
  }
}

/**
 * A fight's tips, one a fight in this order, each once (Game.tipsShown): for a controller, or the keyboard read as one
 * (`keys`). Held - the chain waiting, from the first not yet given - with the keyboard read as letters, Snap attacks
 * off or Snap targets off; and the shoulders' with only the touch pad, which has none.
 */
export const COMBAT_TIPS: { id: string; pad: string; keys: string; shoulders?: boolean }[] = [
  {
    id: 'snap-attack',
    get pad() {
      return t('tips.combat.snapPad');
    },
    get keys() {
      return t('tips.combat.snapKeys');
    },
  },
  {
    id: 'cast',
    get pad() {
      return t('tips.combat.cast');
    },
    get keys() {
      return t('tips.combat.cast');
    },
  },
  {
    id: 'snap-cycle',
    get pad() {
      return t('tips.combat.cyclePad');
    },
    get keys() {
      return t('tips.combat.cycleKeys');
    },
    shoulders: true,
  },
];

/** The fight's tip, given now (combat.ts playerTurn), worded for what the player last pressed; null, none. */
export function combatTip(g: GameCore): string | null {
  const o = g.options;
  if (o.input !== 'controller' || !o.autoAim || !o.snapTargets) return null;
  const tip = COMBAT_TIPS.find((c) => !g.tipsShown.has(c.id));
  if (!tip || (tip.shoulders && g.lastSource === 'touch')) return null;
  g.tipsShown.add(tip.id);
  return g.lastSource === 'keyboard' ? tip.keys : tip.pad;
}

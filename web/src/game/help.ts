/**
 * help.ts
 *
 * The Help pages (the ultima3 port's): short pages over the map, turned with A, for the input the player has set -
 * a controller's buttons, or the letters of 1988 - then a fight and a dungeon, and last how the look in use shows
 * the party. What the settings do is said in Settings itself, at the foot of the list.
 */

import { lazy, t, tl } from '../i18n/index.ts';
import type { GameCore } from './gameCore.ts';
import type { Page } from './menu.ts';
import { Colour } from '../ui/colours.ts';
import { keyLabel } from './keyPlaces.ts';

/** A closed outline's inside filled, a row at a time, in the pen's colour (the controller's body). */
function fillShape(g: GameCore, points: [number, number][]): void {
  const ys = points.map(([, y]) => y);
  for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
    const xs: number[] = [];
    points.forEach(([x1, y1], i) => {
      const [x2, y2] = points[(i + 1) % points.length];
      if (y1 === y2 || y < Math.min(y1, y2) || y >= Math.max(y1, y2)) return;
      xs.push(Math.round(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1)));
    });
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) g.draw.fill(xs[i], y, xs[i + 1], y);
  }
}

/** The outline itself, in the pen's colour. */
function outline(g: GameCore, points: [number, number][]): void {
  points.forEach(([x1, y1], i) => {
    const [x2, y2] = points[(i + 1) % points.length];
    g.draw.line(x1, y1, x2, y2);
  });
}

/** The face buttons, by the letter each is, in the colours a controller prints them, and where each sits (column, row). */
const FACE: [string, number, number, number][] = [
  ['Y', Colour.brightYellow, 14, 8],
  ['X', Colour.brightBlue, 13, 9],
  ['B', Colour.brightRed, 15, 9],
  ['A', Colour.brightGreen, 14, 10],
];

/**
 * The controller, drawn as the game draws: a squared pad in the EGA's greys, on the letters' grid, no bigger than its
 * buttons need - each face button a letter of the game's own font, black, in its colour; the d-pad, Select and Start
 * black in the body (no shoulder buttons: the game has no use for them). Over it what the d-pad and Start and Select
 * do; under it the face buttons, as the eye reads them - Y, X, B, A - each its letter in the button's colour.
 */
const PICTURE: Page = {
  get title() {
    return t('help.pic.title');
  },
  lines: [],
  picture: (g, { x0, y0, put }) => {
    const d = g.draw;
    const top = y0 + 32; // under the d-pad's and Start's lines
    const at = (points: [number, number][]): [number, number][] => points.map(([x, y]) => [x0 + x, top + y]);
    // The body: one piece across, as wide as its buttons and a margin, its two grips below, its corners cut.
    const body = at([
      [42, 24],
      [131, 24],
      [135, 28],
      [135, 64],
      [131, 68],
      [109, 68],
      [105, 64],
      [102, 60],
      [71, 60],
      [68, 64],
      [64, 68],
      [42, 68],
      [38, 64],
      [38, 28],
    ]);
    d.pen = Colour.darkGray;
    fillShape(g, body);
    d.pen = Colour.lightGray;
    outline(g, body);
    // The d-pad, then Select and Start close together, between it and the face buttons - no wider than they need.
    d.pen = Colour.black;
    d.fill(x0 + 46, top + 41, x0 + 63, top + 46);
    d.fill(x0 + 52, top + 35, x0 + 57, top + 52);
    d.fill(x0 + 74, top + 36, x0 + 81, top + 38);
    d.fill(x0 + 88, top + 36, x0 + 95, top + 38);
    // Each face button a black key, its letter in its colour, its corners rounded off - after the letter, which paints
    // its whole cell. Not in the Standard look: its lettering is held to the cell's pixels as drawn (framebuffer.ts
    // lettersShown), and a corner changed after lets the letter go - the keys were left blank.
    for (const [letter, colour, x, y] of FACE) {
      const [bx, by] = [x0 + x * 8, y0 + y * 8];
      d.pen = Colour.black;
      d.fill(bx, by, bx + 7, by + 7);
      put(x, y, letter, colour);
      if (g.options.tileSet === 'standard') continue;
      d.pen = Colour.darkGray;
      for (const [cx, cy] of [
        [bx, by],
        [bx + 7, by],
        [bx, by + 7],
        [bx + 7, by + 7],
      ])
        d.plot(cx, cy);
    }
    // What each does: the d-pad and Start and Select over the picture, the face buttons under it.
    // The whole in the middle of the page, top to bottom: three rows clear above and below.
    put(0, 4, t('help.pic.dpad'));
    put(0, 5, t('help.pic.start'));
    const colourOf = (letter: string): number => FACE.find(([l]) => l === letter)![1];
    for (const [y, letter, does] of [
      [14, 'Y', t('help.pic.y')],
      [16, 'X', t('help.pic.x')],
      [17, 'B', t('help.pic.b')],
      [19, 'A', t('help.pic.a')],
    ] as const) {
      put(0, y, letter, colourOf(letter));
      put(1, y, does);
    }
    put(3, 15, t('help.pic.center'));
    // B twice, while auto combat plays a turn, turns it off (autocombat.ts): a column in from Center Map, to fit.
    put(2, 18, t('help.pic.cancel'));
  },
};

/**
 * The keyboard as a pad (input.ts asPad), its keys named as the player's keyboard prints them (the Keyboard setting,
 * keyPlaces.ts): the keys are read by their place, so an AZERTY keyboard's ways are Z Q S D (issue #98).
 */
function keyboardPage(g: GameCore): Page {
  const at = (...codes: string[]): string[] => codes.map((c) => keyLabel(g.options.keyboard, c));
  return {
    title: t('help.kb.title'),
    lines: [
      t('help.kb.dpad', { k: at('KeyW', 'KeyA', 'KeyS', 'KeyD').join('') }),
      t('help.kb.a', { k: at('KeyZ').join('') }),
      t('help.kb.b', { k: at('KeyX', 'KeyB').join(', ') }),
      `${at('KeyQ', 'Slash', 'KeyC').join(', ')}: X`,
      `${at('KeyE', 'Period', 'KeyV', 'KeyY').join(', ')}: Y`,
      `${at('BracketLeft', 'BracketRight').join(', ')}: LB, RB`,
      ...tl('help.kb.esc'),
    ],
  };
}

const CONTROLLER: Page[] = lazy(() => [
  PICTURE,
  {
    title: t('help.controller.title'),
    lines: tl('help.controller.lines'),
  },
  {
    title: t('help.yMore.title'),
    lines: tl('help.yMore.lines'),
  },
  {
    title: t('help.fight.title'),
    lines: tl('help.fight.lines'),
  },
]);

const LETTERS: Page[] = lazy(() => [
  {
    title: t('help.keys1.title'),
    lines: tl('help.keys1.lines'),
  },
  {
    title: t('help.keys2.title'),
    lines: tl('help.keys2.lines'),
  },
  {
    title: t('help.keys3.title'),
    lines: tl('help.keys3.lines'),
  },
]);

/**
 * A dungeon, for the input set and the look in use: a controller's player is told of the Enhanced dungeon's Change View (the
 * walking is the d-pad's, as anywhere) and the right stick's turns; the keyboard's, the keys that walk it. The EGA look's map is a setting.
 */
function dungeonPage(g: GameCore): Page {
  const pad = g.options.input === 'controller';
  const standard = g.options.tileSet === 'standard';
  const map = standard ? tl('help.dng.view') : tl('help.dng.map');
  const walk = tl('help.dng.walk');
  // The right stick turns where the party stands, in either view (ui/gamepad.ts).
  return { title: t('help.dng.title'), lines: pad ? [...map, '', t('help.dng.stick')] : standard ? walk : [...walk, '', ...map] };
}

/** How the look in use shows the party (and, for the keyboard's player, the active player and saving). */
function partyPage(g: GameCore): Page {
  const letters = g.options.statusLetters ? [t('help.party.letters')] : [];
  if (g.options.tileSet !== 'standard')
    return {
      title: t('help.party.title'),
      lines: [...tl('help.party.retro')],
    };
  const names = [...tl('help.party.names')];
  if (g.options.input === 'controller') return { title: t('help.party.title'), lines: [...names, ...tl('help.party.hpPad'), ...letters] };
  return {
    title: t('help.party.title'),
    lines: [...names, ...tl('help.party.hpKeys'), ...letters, '', ...tl('help.party.saves')],
  };
}

/** The Help pages for the input set and the look in use. */
export function helpPages(g: GameCore): Page[] {
  if (g.options.input !== 'controller') return [...LETTERS, dungeonPage(g), partyPage(g)];
  // The keyboard's page after the buttons', where it always stood.
  const keys = CONTROLLER.findIndex((p) => p.title === t('help.fight.title'));
  return [...CONTROLLER.slice(0, keys), keyboardPage(g), ...CONTROLLER.slice(keys), dungeonPage(g), partyPage(g)];
}

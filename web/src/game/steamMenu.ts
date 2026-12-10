/**
 * steamMenu.ts
 *
 * The title's Steam (beta) menu, in the desktop app: the same seven lines whatever stands, so that it reads the same
 * each time - Back, Play from Steam, Cloud Saves, macOS Sync, Copy report, Report an issue and Paths (and Fix Cloud for
 * Mac under macOS Sync while Cloud saves made here don't reach a Mac, macSync.ts) - each saying at the foot, as the
 * bar is on it, what it does and how it stands; one that can't be changed here is grey and says why. Every option is
 * off until turned on and undone when turned off. Play from Steam is the option itself on a Mac (Steam's own settings
 * changed); on Windows and Linux it opens its own menu: on Windows the launch line to paste and its Copy, on Linux the
 * compatibility tool (a launch line put the engine outside Steam's launch of the game, where a Steam Deck's Game Mode
 * never showed its window, so on Linux one is offered only to be turned off). Cloud Saves (cloudSwitch.ts) is switched only in a Steam launch. Paths shows where Steam, the game and its
 * Steam saves were found, only when chosen. Turning an option on or off is the app's to do
 * (desktop/steamOptions.cjs switchOption), and the menu is drawn again from what then stands.
 */

import { lazy, t } from '../i18n/index.ts';
import { GAME_ID, GAME_NAME, REPO } from '../brand.ts';
import { switchCloud } from './cloudSwitch.ts';
import type { GameCore, LineCheck, PlayOption, SteamChoices, SteamHook, SteamStatus } from './gameCore.ts';
import { fixNote, syncFixable, syncNote, syncProblem } from './macSync.ts';
import { choose, confirm, restoreView, showText, wrap, type Item } from './menu.ts';

/** The game's issues on GitHub, for Report an issue. */
export const ISSUES = `https://github.com/${REPO}/issues`;
/** The latest release's page, where the AppImage is downloaded (the Flatpak's Get the AppImage). */
export const APPIMAGE_PAGE = `https://github.com/${REPO}/releases/latest`;

const TITLE = 'Steam (beta)';
const NO_STEAM = (): string => t('steam.noSteam');
const PASTE = (): string => t('steam.paste', { game: GAME_NAME });
const MAC_WARNING = (): string => t('steam.macWarning', { game: GAME_NAME });
// Turning a Mac's Play off quits Steam, which in a Steam launch would end this game and cut short its Cloud sync.
const MAC_QUIT_FIRST = (): string => t('steam.macQuitFirst');
// macOS Sync: Steam's cloud rules for the game given MacOS, so that saves uploaded from here reach a Mac (steamSetup.cjs).
const LINUX_CLOUD_WARNING = (): string => t('steam.linuxCloudWarning', { game: GAME_NAME });
/** A Linux launch line, kept from an earlier version: what to do instead. */
const LINUX_LINE = (): string => t('steam.linuxLine');
const CLOUD_STAYS = (): string => t('steam.cloudStays');
// Play from Steam's note on a Mac while it is on: Steam refreshing Ultima V's settings undoes it, until the app puts it back.
const MAC_NOTE = (): string => t('steam.macNote');

/** What Steam's saved launch line was found to be, and what to do about it: the launch line's note while it is on. */
const LINE_SAYS: Record<LineCheck['state'], string> = lazy(() => ({
  correct: t('steam.line.correct'),
  missing: t('steam.line.missing'),
  'not-seen': t('steam.line.notSeen'),
  stale: t('steam.line.stale'),
  twice: t('steam.line.twice'),
}));

/** A line of the menu, and what choosing it does. */
type Line = Item & { act?: () => Promise<void> };

const grey = (label: string): Line => ({ label, enabled: false });
const said = (text: string): Line[] => wrap(text).map(grey);
const onOff = (on: boolean): string => t(on ? 'menu.on' : 'menu.off');

/**
 * An option's line: its short name and On or Off, its full name and what it does as its note. Where it can't be
 * turned on here (`why`), it is grey, the bar resting on it to say why; one that is on may always be turned off.
 */
function option(label: string, on: boolean, note: string, why: string | null, act: () => Promise<void>): Line {
  const blocked = !on && why !== null;
  return { label: t('steam.opt', { label, v: onOff(on) }), note: blocked ? why : note, enabled: !blocked, rest: blocked, act };
}

/** A menu's lines for what stands now, drawn again from fresh state after each choice. */
type Build = (s: SteamStatus | null, o: SteamChoices, check: LineCheck | null) => Line[];

/** The Steam (beta) menu, until Back. */
export async function steamMenu(g: GameCore): Promise<void> {
  const steam = g.hooks.steam;
  if (!steam) return;
  await run(g, steam, TITLE, (s, o, check) => menuLines(g, steam, s, o, check));
  await restoreView(g);
}

/** A menu of `title` over what Steam has now, read again after each choice, until Back (its first line). */
async function run(g: GameCore, steam: SteamHook, title: string, build: Build): Promise<void> {
  let at = 0;
  for (;;) {
    let s: SteamStatus | null = null;
    try {
      s = await steam.status();
    } catch {
      // Said in the notes: the menu still opens, with the tester's buttons.
    }
    const o = steam.options();
    // The launch line is read back only where it is on, and not in a Steam launch, which shows it works.
    const reads = s !== null && s.system !== 'mac' && o.playLine && !s.launch;
    const check = reads ? await steam.lineState().catch(() => null) : null;
    const lines = build(s, o, check);
    at = await choose(g, title, lines, Math.min(at, lines.length - 1));
    if (at <= 0) return;
    await lines[at].act?.();
  }
}

/**
 * The menu's lines, the same six whatever stands, so that it reads the same each time: Back, Play from Steam, Cloud
 * Saves, the tester's two, and Paths. What a line does, and how it stands, is its note at the foot.
 */
function menuLines(g: GameCore, steam: SteamHook, s: SteamStatus | null, o: SteamChoices, check: LineCheck | null): Line[] {
  const say = async (text: string): Promise<void> => void (await showText(g, TITLE, wrap(text)));
  return [
    { label: t('steam.l.back'), note: '' },
    playLine(g, steam, s, o, check, say),
    cloudLine(g, steam, s, o, say),
    syncLine(steam, s, o, say),
    ...(s?.sync && s.system !== 'mac' && o.macSync && syncProblem(s.sync) && s.sync.rules !== 'unreadable'
      ? [fixCloudLine(g, steam, s, say)]
      : []),
    {
      label: t('steam.l.copyReport'),
      note: t('steam.reportNote'),
      act: async () => {
        try {
          await say((await steam.copyReport()) ? t('steam.reportCopied') : t('steam.noReport'));
        } catch {
          await say(t('steam.noClipboard'));
        }
      },
    },
    {
      label: t('steam.l.report'),
      note: t('steam.issuesNote'),
      act: async () => {
        steam.open(ISSUES);
        await say(t('steam.opened', { url: ISSUES }));
      },
    },
    {
      label: t('steam.l.paths'),
      note: t('steam.pathsNote', { game: GAME_NAME }),
      act: async () => void (await showText(g, t('steam.l.paths'), paths(s))),
    },
  ];
}

/** Letters the game's font can't draw (it is 7-bit), as '?'. */
const drawable = (text: string): string => text.replace(/[^\x20-\x7e]/g, '?');

/** What Paths shows: Steam's folder, the game's, where its Steam saves go, and this copy's launch line. */
function paths(s: SteamStatus | null): string[] {
  if (s === null) return wrap(t('steam.unread'));
  const part = (head: string, text: string): string[] => [head, ...wrap(drawable(text)), ''];
  const out: string[] = [];
  if (s.steam === null) out.push(...part('Steam:', t('steam.notFound')));
  else out.push(...part('Steam:', s.steam));
  if (s.game === 'ok') out.push(...part(`${GAME_NAME}:`, s.where), ...part(t('steam.savesHead'), `${s.where}/${GAME_ID}-sp/<account>`));
  else if (s.game === 'missing') out.push(...part(`${GAME_NAME}:`, t('steam.listedNoFolder', { where: s.where })));
  else out.push(...part(`${GAME_NAME}:`, t('steam.notInstalled')));
  out.push(
    t('steam.account', { v: t(s.account ? 'steam.known' : 'steam.unknown') }),
    t('steam.startedBy', { v: t(s.launch ? 'steam.yes' : 'steam.no') }),
  );
  if (s.line !== null) out.push('', ...part(t('steam.launchLineHead'), s.line));
  return out;
}

/** What Steam has could not be read: the line grey, and its note says so. */
const UNREAD = (): string => t('steam.unread');

/**
 * Play from Steam's line. On a Mac it is the option itself; on Windows and Linux it opens Play from Steam's own menu
 * (the launch line, its Copy, the compatibility tool), and its note says how what is on stands.
 */
function playLine(
  g: GameCore,
  steam: SteamHook,
  s: SteamStatus | null,
  o: SteamChoices,
  check: LineCheck | null,
  say: (text: string) => Promise<void>,
): Line {
  if (s === null)
    return {
      label: t('steam.opt', { label: t('steam.l.play'), v: onOff(o.playLine || o.compatTool || o.macPlay) }),
      enabled: false,
      rest: true,
      note: UNREAD(),
    };
  const noSteam = s.steam === null ? NO_STEAM() : null;
  if (s.system === 'mac') {
    const play = option(
      t('steam.l.play'),
      o.macPlay,
      o.macPlay ? MAC_NOTE() : t('steam.macPlayNote'),
      noSteam,
      toggler(g, steam, s, o, 'macPlay', say),
    );
    const held = o.macPlay && s.launch ? { enabled: false, rest: true, note: MAC_QUIT_FIRST() } : {};
    return { ...play, ...held };
  }
  const on = o.playLine || o.compatTool;
  const note = !on
    ? s.system === 'windows'
      ? t('steam.winNote')
      : t('steam.linuxNote')
    : o.playLine
      ? s.system === 'linux'
        ? LINUX_LINE()
        : lineSays(s, check)
      : t('steam.compatOn', { game: GAME_NAME });
  // Without Steam there is nothing to set up, but what is on may be turned off, and the Flatpak's AppImage is offered.
  const blocked = !on && noSteam !== null && !s.flatpak;
  return {
    label: t('steam.opt', { label: t('steam.l.play'), v: onOff(on) }),
    note: blocked ? noSteam : note,
    enabled: !blocked,
    rest: blocked,
    act: () =>
      run(g, steam, t('steam.l.play'), (s2, o2, c2) =>
        s2 === null ? [{ label: t('steam.l.back'), note: UNREAD() }] : playMenu(g, steam, s2, o2, c2, say),
      ),
  };
}

/** How the launch line stands while it is on: known to work in a Steam launch, else what Steam has saved of it. */
const lineSays = (s: SteamStatus, check: LineCheck | null): string =>
  s.launch ? t('steam.launched') : check === null ? t('steam.lineUnread') : LINE_SAYS[check.state];

/**
 * Play from Steam's own menu: on Windows the launch line and its Copy; on Linux the compatibility tool, and the launch
 * line only while one is on from an earlier version, to be turned off.
 */
function playMenu(
  g: GameCore,
  steam: SteamHook,
  s: SteamStatus,
  o: SteamChoices,
  check: LineCheck | null,
  say: (text: string) => Promise<void>,
): Line[] {
  const noSteam = s.steam === null ? NO_STEAM() : null;
  const cannot =
    s.line !== null ? null : s.system === 'windows' ? t('steam.portable', { game: GAME_NAME }) : t('steam.cantStart', { game: GAME_NAME });
  const out: Line[] = [{ label: t('steam.l.back'), note: '' }];
  if (s.flatpak) {
    out.push({
      label: t('steam.l.appImage'),
      note: t('steam.appImageNote'),
      act: async () => {
        steam.open(APPIMAGE_PAGE);
        await say(t('steam.opened', { url: APPIMAGE_PAGE }));
      },
    });
  }
  if (s.system !== 'linux') {
    out.push(
      option(
        t('steam.l.launchLine'),
        o.playLine,
        o.playLine ? lineSays(s, check) : t('steam.launchLineNote'),
        noSteam ?? cannot,
        toggler(g, steam, s, o, 'playLine', say),
      ),
      o.playLine
        ? {
            label: t('steam.l.copyLine'),
            note: t('steam.copyLineNote', { game: GAME_NAME }),
            act: () => copyLine(steam, say),
          }
        : { label: t('steam.l.copyLine'), enabled: false, rest: true, note: t('steam.lineFirst') },
    );
  } else if (o.playLine) {
    out.push(option(t('steam.l.launchLine'), true, LINUX_LINE(), null, toggler(g, steam, s, o, 'playLine', say)));
  }
  if (s.system === 'linux') {
    out.push(
      option(
        t('steam.l.compat'),
        o.compatTool,
        o.compatTool && check?.bothLinux ? t('steam.compatUnused') : t('steam.compatNote', { game: GAME_NAME }),
        noSteam ?? cannot,
        toggler(g, steam, s, o, 'compatTool', say),
      ),
    );
  }
  return out;
}

/**
 * macOS Sync's line: on a Mac On and grey (a Mac's Play from Steam gives its own rules MacOS), saying of any saves made
 * elsewhere that can't reach it; elsewhere the option, its note how Cloud saves made here stand (macSync.ts).
 */
function syncLine(steam: SteamHook, s: SteamStatus | null, o: SteamChoices, say: (text: string) => Promise<void>): Line {
  if (s?.system === 'mac')
    return {
      label: t('steam.opt', { label: t('steam.l.macSync'), v: t('menu.on') }),
      enabled: false,
      rest: true,
      note: syncNote(s.sync, true),
    };
  return option(t('steam.l.macSync'), o.macSync, syncNote(s?.sync, o.macSync), null, async () => {
    const r = await steam.setOption('macSync', !o.macSync).catch(() => null);
    await say(r?.message ?? t('steam.cantChange'));
  });
}

/**
 * macOS Sync on and Cloud saves made here not reaching a Mac: the line that fixes it (Steam's cloud rules given MacOS,
 * closing Steam, asked first while it runs; the saves sent to Windows alone re-marked). Grey where it can't be done from
 * here, saying where it can.
 */
function fixCloudLine(g: GameCore, steam: SteamHook, s: SteamStatus, say: (text: string) => Promise<void>): Line {
  const sync = s.sync!;
  if (!syncFixable(sync)) return { label: t('steam.l.fixCloud'), enabled: false, rest: true, note: fixNote(sync) };
  const restarts = sync.rules === 'needed' && sync.steamRunning;
  return {
    label: t('steam.l.fixCloud'),
    note: fixNote(sync),
    act: async () => {
      if (restarts && !(await confirm(g, LINUX_CLOUD_WARNING()))) return;
      await say((await steam.fixCloud()) ?? t('steam.cantChange'));
    },
  };
}

/**
 * A Play option turned the other way, with what the app says of it: a Mac warned first, and asked to quit Steam.
 * Turned off with Cloud saves on for an account here, the player is asked first: the saves made from Steam come back
 * only by turning Cloud saves off from a game Steam started.
 */
function toggler(
  g: GameCore,
  steam: SteamHook,
  s: SteamStatus,
  o: SteamChoices,
  name: PlayOption,
  say: (text: string) => Promise<void>,
): () => Promise<void> {
  return async () => {
    const on = !o[name];
    if (!on && o.cloudAny && !(await confirm(g, CLOUD_STAYS()))) return;
    if (name === 'macPlay' && on && !(await confirm(g, MAC_WARNING()))) return;
    if (name === 'macPlay' && !on && s.steamRunning && !(await confirm(g, t('steam.quitSteam')))) return;
    // Linux: the tool also gives Steam's cloud rules MacOS where it may, with macOS Sync on, which closes Steam.
    const sync = s.sync;
    const closesSteam = name === 'compatTool' && on && o.macSync && !!sync?.canFix && sync.rules === 'needed' && sync.steamRunning;
    if (closesSteam && !(await confirm(g, LINUX_CLOUD_WARNING()))) return;
    let r;
    try {
      r = await steam.setOption(name, on);
    } catch (e) {
      await say(t('steam.failed', { err: e instanceof Error ? e.message : String(e) }));
      return;
    }
    if (r === null) await say(t('steam.cantChange'));
    else if (r.line) await showLine(g, steam, r.message, r.line);
    else await say(r.message);
  };
}

/**
 * Cloud Saves' line, always shown: switched only in a Steam launch that knows its account and has the game's folder
 * (where the saves go), on or off. On a Mac it is turned on only with Play on, but one that is on may always be turned
 * off there. Outside a Steam launch it is On where it is on for any account here. A launch that knows no account while
 * it is on for one here can't use it, and says so rather than Off.
 */
function cloudLine(g: GameCore, steam: SteamHook, s: SteamStatus | null, o: SteamChoices, say: (text: string) => Promise<void>): Line {
  if (s === null)
    return { label: t('steam.opt', { label: t('steam.l.cloud'), v: onOff(o.cloudAny) }), enabled: false, rest: true, note: UNREAD() };
  // Unlike Play, never switched outside a Steam launch, on or off: Steam's folder is only known in one.
  const cannot = !s.launch
    ? t('steam.startFromSteam', { game: GAME_NAME })
    : s.game !== 'ok'
      ? t('steam.noFolder', { game: GAME_NAME })
      : !s.account
        ? t('steam.noAccount')
        : null;
  const notYet = s.system === 'mac' && !o.macPlay ? t('steam.macFirst') : null;
  const on = s.launch ? o.cloud : o.cloudAny;
  const line = option(t('steam.l.cloud'), on, t('steam.cloudNote'), cannot ?? notYet, async () =>
    say(await switchCloud(g, steam.cloud, !o.cloud)),
  );
  const unknown = s.launch && !s.account && o.cloudAny;
  return {
    ...line,
    ...(unknown ? { label: t('steam.opt', { label: t('steam.l.cloud'), v: t('steam.unknownState') }) } : {}),
    ...(cannot !== null
      ? {
          enabled: false,
          rest: true,
          note: unknown ? t('steam.noAccountCloud') : cannot,
        }
      : {}),
  };
}

/** The launch line put on the clipboard, and where it goes said. */
async function copyLine(steam: SteamHook, say: (text: string) => Promise<void>): Promise<void> {
  try {
    await say((await steam.copyLine()) ? t('steam.copied', { paste: PASTE() }) : t('steam.noLine', { game: GAME_NAME }));
  } catch {
    await say(t('steam.noClipboard'));
  }
}

/** A launch line just turned on: what to do with it, the line itself, and Copy. */
async function showLine(g: GameCore, steam: SteamHook, message: string, line: string): Promise<void> {
  const items: Item[] = [...said(message), grey(''), ...said(line), grey(''), { label: t('steam.l.copyLine') }, { label: t('steam.l.ok') }];
  const copy = items.length - 2;
  if ((await choose(g, t('steam.l.play'), items, copy)) !== copy) return;
  await copyLine(steam, async (text) => void (await showText(g, t('steam.l.play'), wrap(text))));
}

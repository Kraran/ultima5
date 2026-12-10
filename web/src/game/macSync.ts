/**
 * macSync.ts
 *
 * macOS Sync, in the desktop app: whether Cloud saves made on this machine reach a Mac, as the app found it
 * (desktop/main.cjs syncState), said in the game's own words - by the title each launch while something is wrong
 * (boot.ts), and in the Steam (beta) menu (steamMenu.ts). Steam marks each Cloud save it uploads with the systems the
 * game's cloud rules name, and EA's name Windows alone: a Mac never downloads what Linux or Windows sends unless the
 * rules there are given MacOS (Fix Cloud for Mac), and a save already sent that way is re-marked to go up again.
 */

import { t } from '../i18n/index.ts';
import { GAME_NAME } from '../brand.ts';
import type { SyncState } from '../install/sources.ts';

/** Whether there is anything to say: macOS Sync on, and Cloud saves made here (on a Mac, elsewhere) not reaching a Mac. */
export function syncProblem(s: SyncState | null | undefined): boolean {
  if (!s || !s.on) return false;
  const stuck = (s.stuck ?? 0) > 0;
  return s.system === 'mac' ? stuck : s.rules === 'needed' || s.rules === 'unreadable' || stuck;
}

/**
 * Whether the fix can be made from here: the rules given MacOS only where Steam may be closed from here (outside
 * Steam, not the Flatpak, not Game Mode); saves only re-marked, where the rules have MacOS already, anywhere. Never on
 * a Mac, nor where the rules can't be read.
 */
export function syncFixable(s: SyncState): boolean {
  if (s.system === 'mac' || s.rules === 'unreadable') return false;
  if (s.rules === 'needed') return s.canFix;
  return (s.stuck ?? 0) > 0;
}

/** Where to go to fix the rules, when not from here. */
function whereToFix(s: SyncState): string {
  if (s.flatpak) return t('macsync.useTheAppimageTo');
  return s.deck ? t('macsync.toFixItOpen') : t('macsync.toFixItOpen2');
}

/** What is wrong, in a sentence or two, and what to do where it can't be fixed from here. */
export function syncText(s: SyncState): string {
  const n = s.stuck ?? 0;
  if (s.system === 'mac') return n === 1 ? t('macsync.cloudSaveCanT', { a: n }) : t('macsync.cloudSavesCanT', { a: n });
  if (s.rules === 'unreadable') return t('macsync.cloudSavesMadeHere', { a: GAME_NAME });
  const what =
    s.rules === 'needed'
      ? t('macsync.cloudSavesMadeHere2', { a: GAME_NAME })
      : n === 1
        ? t('macsync.cloudSaveMadeHere', { a: n })
        : t('macsync.cloudSavesMadeHere3', { a: n });
  return syncFixable(s) ? what : `${what} ${whereToFix(s)}`;
}

/** The fix's label: said to restart Steam where it closes it. */
export function fixLabel(s: SyncState): string {
  return s.rules === 'needed' && s.steamRunning ? t('macsync.fixNowRestartsSteam') : t('macsync.fixNow');
}

/** macOS Sync's line in the menu: how it stands, as its note - short, for the menu's foot (four narrow rows). */
export function syncNote(s: SyncState | null | undefined, optionOn: boolean): string {
  const n = s?.stuck ?? 0;
  if (s?.system === 'mac')
    return syncProblem(s)
      ? n === 1
        ? t('macsync.saveCanTReach', { a: n })
        : t('macsync.savesCanTReach', { a: n })
      : t('macsync.aMacSendsIts');
  if (!optionOn) return t('macsync.offCloudSavesMade');
  if (!s) return t('macsync.couldnTCheckThat');
  if (!s.on) return t('macsync.checksCloudSavesReach');
  if (s.rules === 'unreadable') return t('macsync.steamSSettingsCan');
  if (s.rules === 'needed') return t('macsync.steamSendsCloudSaves');
  if (n > 0) return n === 1 ? t('macsync.saveMadeHereWent', { a: n }) : t('macsync.savesMadeHereWent', { a: n });
  return s.rules === 'ready' ? t('macsync.checkedCloudSavesMade') : t('macsync.checkedSteamHasNo', { a: GAME_NAME });
}

/** Fix Cloud for Mac's note in the menu: what it does, or where it can be done instead - short, as syncNote. */
export function fixNote(s: SyncState): string {
  if (!syncFixable(s)) {
    if (s.flatpak) return t('macsync.useTheAppimageThe');
    return s.deck ? t('macsync.fixItInDesktop') : t('macsync.fixItOutsideSteam');
  }
  if (s.rules === 'needed') return s.steamRunning ? t('macsync.sendsCloudSavesMade') : t('macsync.sendsCloudSavesMade2');
  const n = s.stuck ?? 0;
  return n === 1 ? t('macsync.sendsTheSaveTo', { a: n }) : t('macsync.sendsTheSavesTo', { a: n });
}

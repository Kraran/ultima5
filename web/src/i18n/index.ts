/**
 * i18n
 *
 * The engine's own words in the player's language (the fork's): t('area.key', { name: value }) gives the string in the
 * language chosen (Settings > Gameplay > Language), English where the language has none. English is the default, and
 * the tests' (vitest.setup.ts). What t gives is made for the game's grid (chars.ts gridSafe): text for the page goes
 * through tp, plain Unicode. With the DOS font chosen the accents are dropped (asciiOnly): it has none to draw.
 */

import { en, type Key } from './en.ts';
import { fr } from './fr.ts';
import { asciiFold, gridSafe, plain } from './chars.ts';

export type { Key };
export type Language = 'en' | 'fr';
export const LANGUAGES: Language[] = ['en', 'fr'];
export const LANGUAGE_NAMES: Record<Language, string> = { en: 'English', fr: 'Français' };

const TABLES: Record<Language, Partial<Record<Key, string>>> = { en, fr };

let current: Language = 'en';
let ascii = false;
/** Bumped at every change, for what is built from the words once (lazy). */
let generation = 0;

/** The language in use. */
export const language = (): Language => current;

/** Set the language: its words from now on, and the page's lang. */
export function setLanguage(lang: Language): void {
  if (!LANGUAGES.includes(lang)) lang = 'en';
  if (lang !== current) generation++;
  current = lang;
  if (typeof document !== 'undefined') document.documentElement.lang = lang;
}

/** Whether the letters are the DOS font's (no accents): t gives plain ASCII. */
export function setAsciiOnly(on: boolean): void {
  if (on !== ascii) generation++;
  ascii = on;
}

/** French typography: a no-break space before ? ! : ; » and after «. */
function typeset(s: string): string {
  return s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
}

/** The string for `key` in the language in use, typeset, then made by `form`; its {params} filled in as given. */
function say(key: Key, form: (s: string) => string, params?: Record<string, string | number>): string {
  let s = TABLES[current][key] ?? en[key] ?? key;
  if (current === 'fr') s = typeset(s);
  s = form(s);
  return params ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? String(params[k]) : m)) : s;
}

/** A string of the game's own, given in French (i18n/game), for the game's grid: typeset, then as `t` gives it. */
export function gameText(s: string): string {
  return (ascii ? asciiFold : gridSafe)(current === 'fr' ? typeset(s) : s);
}

/** The words for `key`, for the game's grid (a param is put in as it is: a name, a number, a control code). */
export function t(key: Key, params?: Record<string, string | number>): string {
  return say(key, ascii ? asciiFold : gridSafe, params);
}

/** The words for `key`, for the page (plain Unicode). */
export function tp(key: Key, params?: Record<string, string | number>): string {
  return plain(say(key, (s) => s, params));
}

/** Lines: a key's string split at its newlines (a hand-wrapped page). */
export const tl = (key: Key, params?: Record<string, string | number>): string[] => t(key, params).split('\n');

/**
 * A table built of words, built again when the language or the font changes: `make` run at first use and after each
 * change, the same object (a Proxy) standing for it throughout, so a module's constant keeps its name.
 */
export function lazy<T extends object>(make: () => T): T {
  let made: T | null = null;
  let at = -1;
  const now = (): T => {
    if (made === null || at !== generation) {
      made = make();
      at = generation;
    }
    return made;
  };
  const target = (Array.isArray(make()) ? [] : {}) as T;
  return new Proxy(target, {
    get: (_, p) => {
      const o = now() as Record<string | symbol, unknown>;
      const v = o[p];
      return typeof v === 'function' ? (v as (...a: unknown[]) => unknown).bind(o) : v;
    },
    has: (_, p) => p in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (_, p) => {
      const d = Reflect.getOwnPropertyDescriptor(now(), p);
      if (d) d.configurable = true;
      if (p === 'length' && Array.isArray(target))
        return { value: (now() as unknown[]).length, writable: true, enumerable: false, configurable: false };
      return d;
    },
  });
}

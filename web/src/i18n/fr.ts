/**
 * fr.ts
 *
 * The engine's own words in French. A key missing here is said in English (npm run i18n:missing lists them). Menus
 * and settings in plain modern French; what is said in the world, a slightly old-fashioned "vous". Names of people,
 * places and spells stay as the game has them.
 */

import type { Key } from './en.ts';

export const fr: Partial<Record<Key, string>> = {
  yes: 'Oui',
  no: 'Non',
};

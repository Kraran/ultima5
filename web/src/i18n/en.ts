/**
 * en.ts
 *
 * The engine's own words in English: the source of every key (index.ts t). {name} is filled in by the caller.
 */

export const en = {
  yes: 'Yes',
  no: 'No',
} as const;

export type Key = keyof typeof en;

/**
 * itemNames.ts
 *
 * The special things' names as shown (i18n): the code keeps their English names as ids (journalHints.ts EQUIPMENT,
 * zstats.ts LONG_ITEM_NAMES, useCard.ts THINGS), and only what is drawn goes through here.
 */

import { lazy, t } from '../i18n/index.ts';

const NAMES: Record<string, string> = lazy(() => ({
  'Magic carpet': t('item.magicCarpet'),
  'Skull keys': t('item.skullKeys'),
  Amulet: t('item.amulet'),
  Crown: t('item.crown'),
  Sceptre: t('item.sceptre'),
  'Shard of Falsehood': t('item.shardFalsehood'),
  'Shard of Hatred': t('item.shardHatred'),
  'Shard of Cowardice': t('item.shardCowardice'),
  Spyglass: t('item.spyglass'),
  'HMS Cape plans': t('item.capePlans'),
  Sextant: t('item.sextant'),
  'Pocket watch': t('item.pocketWatch'),
  'Black Badge': t('item.blackBadge'),
  'Sandalwood box': t('item.sandalwoodBox'),
  Torches: t('item.torches'),
  Grapple: t('item.grapple'),
  Gems: t('item.gems'),
  Keys: t('item.keys'),
  'Mystic Armour': t('item.mysticArmour'),
  'Mystic Swords': t('item.mysticSwords'),
  'Sword of Chaos': t('item.swordOfChaos'),
  'Jeweled Sword': t('item.jeweledSword'),
  Ankh: t('item.ankh'),
  Moongates: t('item.moongates'),
  Moonstones: t('item.moonstones'),
  'Pocket Watch': t('item.pocketWatchCap'),
}));

/** A thing's name as shown: its English name (an id) in the language in use, or as it is where none is kept. */
export const itemName = (english: string): string => NAMES[english] ?? english;

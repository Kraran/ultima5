/**
 * journalHints.ts
 *
 * The journal's hints (the port's own words, journal.ts): where each shrine, dungeon and Flame is, and who knows what
 * opens it - never the mantra or the Word itself. Y on a line of the journal prints its hint in the log. The places
 * and the people were found in the game's own files: the map's coordinates and the townsfolk's conversations.
 */

import { t, lazy } from '../i18n/index.ts';

/** By virtue, in the game's order: Honesty, Compassion, Valour, Justice, Sacrifice, Honor, Spirituality, Humility. */
export const SHRINE_HINTS: string[] = lazy(() => [
  t('jhint.onAnIsleNorth'),
  t('jhint.justWestOfCove'),
  t('jhint.onAnIsletJust'),
  t('jhint.northAndALittle'),
  t('jhint.inTheEasternDesert'),
  t('jhint.southwestOfTrinsicGruman'),
  t('jhint.beyondTheMoongatesEnter'),
  t('jhint.onTheIsleOf'),
]);

/** By dungeon, in the game's order: Deceit, Despise, Destard, Wrong, Covetous, Shame, Hythloth, Doom. */
export const DUNGEON_HINTS: string[] = lazy(() => [
  t('jhint.northOfMoonglowBy'),
  t('jhint.northOfBritainAnnon'),
  t('jhint.westOfTrinsicGoeth'),
  t('jhint.westOfMinocFelespar'),
  t('jhint.justSouthOfMinoc'),
  t('jhint.westOfBritainSindar'),
  t('jhint.atTheSoutheastCorner'),
  t('jhint.onAnIsleAt'),
]);

/**
 * By Shadowlord, in the saved game's order (DATA.OVL 0x444a): Falsehood, Hatred, Cowardice. Who knows each one's name,
 * not the name: it must be found to call the Shadowlord up at its flame.
 */
export const SHADOWLORD_HINTS: string[] = lazy(() => [
  t('jhint.undoneByTheShard'),
  t('jhint.undoneByTheShard2'),
  t('jhint.undoneByTheShard3'),
]);

/**
 * The passwords: what the journal calls each, who asks for it (whose conversation listens for it, journal.ts
 * passwords), and who gives it - not the word itself, which shows on its line only once heard.
 */
export const PASSWORDS: { label: string; asker: string; hint: string }[] = lazy(() => [
  {
    label: t('jhint.resistance'),
    asker: 'Zachariah',
    hint: t('jhint.chamfortYewSBlacksmith'),
  },
  {
    label: t('jhint.blackthornS'),
    asker: 'Elistaria',
    hint: t('jhint.flainInSkaraBrae'),
  },
]);

/** The shards, together. */
export const SHARD_HINT = (): string => t('jhint.theThreeShardsLie');

/**
 * The equipment the journal lists, in its order: its name, what it is for (A) - for the quest's own things only a
 * rumour (`rumored`, how the rumour names it), or a dream - and where it is to be had (Y). The Sandalwood box's
 * harpsichord is the one in Lord British's chamber, two floors up: the castle's other, below, opens nothing. A thing
 * with a `gate` is a mystery until heard of or held (journal.ts heardOfThings).
 */
export const EQUIPMENT: { name: string; use?: string; rumored?: string; where: string; gate?: string }[] = lazy(() => [
  {
    name: 'Grapple',
    use: t('jhint.climbsMountainsOnFoot'),
    where: t('jhint.lordMichaelAtEmpath'),
  },
  {
    name: 'Sextant',
    use: t('jhint.outdoorsAtNightTells'),
    where: t('jhint.davidGreyhavenSLighthouse'),
  },
  {
    name: 'Gems',
    use: t('jhint.viewAMapOf'),
    where: t('jhint.soldByTheGuilds'),
  },
  {
    name: 'Torches',
    use: t('jhint.igniteLightInA'),
    where: t('jhint.soldByTheGuilds'),
  },
  {
    name: 'Keys',
    use: t('jhint.jimmyALockedDoor'),
    where: t('jhint.soldByTheGuilds2'),
  },
  {
    name: 'Skull keys',
    gate: 'skullkeys',
    use: t('jhint.openAMagicallyLocked'),
    where: t('jhint.kristiTheCookAt'),
  },
  {
    name: 'Magic carpet',
    gate: 'carpet',
    use: t('jhint.fliesOverWaterAnd'),
    where: t('jhint.lordBritishKeptIt'),
  },
  {
    name: 'Spyglass',
    use: t('jhint.outdoorsAtNightShows'),
    where: t('jhint.lordSeggallionAtFarthing'),
  },
  { name: 'Pocket watch', use: t('jhint.tellsTheTime'), where: t('jhint.thePartySetOut') },
  {
    name: 'Black Badge',
    gate: 'badge',
    rumored: 'Black Badge',
    where: t('jhint.elistariaAtWindemereThe'),
  },
  {
    name: 'Sandalwood box',
    use: t('jhint.inADreamA'),
    where: t('jhint.playTheHarpsichordIn'),
  },
  {
    name: 'Moongates',
    gate: 'moongates',
    use: t('jhint.riseByNightOver'),
    where: t('jhint.byNightOnOpen'),
  },
  {
    name: 'Moonstones',
    where: t('jhint.eachLiesBuriedUnder'),
  },
  // Lord British's regalia.
  {
    name: 'Crown',
    gate: 'crown',
    use: t('jhint.wornItWardsOff'),
    where: t('jhint.inBlackthornSPalace'),
  },
  {
    name: 'Amulet',
    gate: 'amulet',
    use: t('jhint.wornItKeepsA'),
    where: t('jhint.inTheUnderworldAmong'),
  },
  {
    name: 'Sceptre',
    gate: 'sceptre',
    use: t('jhint.usedItDissolvesForce'),
    where: t('jhint.inStonegateTheShadowlords'),
  },
]);

/**
 * The treasures (the port's page): the hidden finds that are one of a kind (ultima5Objects.ts UNIQUE_FINDS), by the
 * hidden things' numbers (DATA.OVL 0x3e78..), what each is (A, once found) and where it lies (Y). None is needed to
 * win. `easedUse`, what one is under the Story and Modern rules where that differs (items.ts, shops.ts). The Mystic arms are twelve finds at one square, six suits and six swords, each Search turning up the next.
 */
export const TREASURES: { name: string; card?: string; finds: number[]; use: string; easedUse?: string; where: string }[] = lazy(() => [
  {
    name: 'Mystic Armour',
    finds: [0, 2, 4, 6, 8, 0xa],
    use: t('jhint.theFinestArmourIn'),
    where: t('jhint.inTheUnderworldA'),
  },
  {
    name: 'Mystic Swords',
    finds: [1, 3, 5, 7, 9, 0xb],
    use: t('jhint.theFinestBladeIt'),
    where: t('jhint.inTheUnderworldA'),
  },
  {
    name: 'HMS Cape plans',
    finds: [0xc],
    use: t('jhint.usedTheyRigEvery'),
    where: t('jhint.inEastBritannyAt'),
  },
  {
    name: 'Sword of Chaos',
    card: 'Chaos Sword',
    finds: [0x10],
    use: t('jhint.itAlwaysHitsBut'),
    where: t('jhint.onAnUpperFloor'),
  },
  {
    name: 'Jeweled Sword',
    finds: [0x11],
    use: t('jhint.itAlwaysHitsAnd'),
    easedUse: t('jhint.itAlwaysHitsAnd2'),
    where: t('jhint.onAnUpperFloor2'),
  },
  {
    name: 'Ankh',
    finds: [0x5d],
    use: t('jhint.wornAsAnAmulet'),
    easedUse: t('jhint.wornAsAnAmulet2'),
    where: t('jhint.inCoveAtThe'),
  },
]);

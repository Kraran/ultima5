/** A conversation in French: its strings by their place in the script (`s`), its keywords' French words by stub (`k`). */
export interface TalkFr {
  s: Readonly<Record<number, string>>;
  k: Readonly<Record<string, string>>;
}

/** The conversations in French, by file and townsman ("0:8": TOWNE.TLK's 8th). */
export const TLK_FR: Readonly<Record<string, TalkFr>> = {
  '2:1': {
    s: {
      1: 'un musicien mélancolique.',
      2: 'Belle journée à vous{81} !',
      3: "J'essaie de remonter le moral des gens par ma musique !",
      4: 'Bonne journée à vous, ami !',
      8: 'Jadis, ce lieu était heureux : chacun pouvait y venir oublier un temps les soucis du monde."\n\n{8f}"Mais les temps ont changé, et il ne reste que des souvenirs !',
      10: 'Les souvenirs du bon temps.',
      14: "Quand Lord British gouvernait ce pays d'une main ferme mais juste.",
      18: 'Il est malaisé pour un monarque de tenir la ligne entre pouvoir et équité.',
      26: 'Le vrai souverain nous manque, et pourtant nous espérons son retour !',
    },
    k: {
      SPIR: 'moral',
      MUSI: 'musique',
      MEMO: 'souvenirs',
      GOOD: 'bon',
      TIME: 'temps',
      JUST: 'juste',
      HAND: 'main',
      LINE: 'ligne',
      MONA: 'monarque',
      POWE: 'pouvoir',
      FAIR: 'équité',
    },
  },
};

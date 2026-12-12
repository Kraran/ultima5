/** A conversation in French: its strings by their place in the script (`s`), its keywords' French words by stub (`k`). */
export interface TalkFr {
  s: Readonly<Record<number, string>>;
  k: Readonly<Record<string, string>>;
}

/** The conversations in French, by file and townsman ("0:8": TOWNE.TLK's 8th). */
export const TLK_FR: Readonly<Record<string, TalkFr>> = {
  '0:6': {
    s: {
      1: 'un noble barde guerrier.',
      2: 'Belle journée à vous,{81} !',
      3: 'Je suis un aventurier !',
      4: 'À demain.',
      6: "J'ai été en maints lieux, et vu maintes choses !",
      10: "J'ai même vu les Gardiens !",
      12: 'Ce sont comme deux géants de pierre ailés, et pourtant ils ont la vie !',
      16: "Seuls ceux qui suivent une quête sacrée ordonnée par les Shrines mystiques peuvent passer jusqu'au Codex of Ultimate Wisdom, qui se trouve au-delà !",
      18: "Je n'en sais pas plus, car je n'étais point en quête sacrée et n'ai pu passer.",
      24: 'Il faut d\'abord connaître le Mantra d\'un Shrine."\n\n{8f}"Méditez-y, recevez une quête sacrée, et alors vous pourrez entrer au Shrine du Codex !',
      27: 'Qui pensez-vous être le souverain légitime de Britannia ?',
      28: 'Point de vue intéressant.',
      31: 'Quel Mantra cherchez-vous ?',
      32: 'Je ne connais point ce Mantra !',
      34: 'Le Mantra de Compassion est{8e} MU{8e} !',
    },
    k: {
      ADVE: 'aventurier',
      THIN: 'choses',
      PLAC: 'lieux',
      GUAR: 'gardiens',
      GIAN: 'géants',
      LIFE: 'vie',
      CODE: 'codex',
      SACR: 'sacrée',
      QUES: 'quête',
      SHRI: 'shrines',
      MANT: 'mantra',
      BRIT: '',
      COMP: 'compassion',
    },
  },
};

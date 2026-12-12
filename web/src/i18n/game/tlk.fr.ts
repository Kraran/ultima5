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
  '0:7': {
    s: {
      1: 'un vieux chef haut en couleur.',
      2: 'Belle journée à vous{81}',
      3: 'Eh bien, je suis le cuisinier, pardi !',
      4: 'À la prochaine.',
      8: "Ma spécialité, c'est le gigot de mouton rôti à la Britanny !",
      14: 'Ah, c\'est le meilleur du pays, sans vouloir me vanter !"\n\n{91}',
      18: "J'ai appris la recette d'Andre', de West Britanny.",
      20: "Ça, mon ami, c'est un secret de famille !",
      22: 'Je ne dirai rien !',
      23: 'Voulez-vous y goûter ?',
      24: "Tant pis, c'est fort bon !",
      26: '{86}{41} Tenez..."\n\n{83}"Miam..."\n\n{83}"Slurp..."\n\n{83}"Crac..."\n\n{83}{92}',
      27: 'Vous a-t-il plu ?',
      28: "Croyez que j'en suis navré !",
      31: "Alors sûrement, vous me paierez 3 pièces d'or pour pareil délice culinaire ?",
      32: 'Disparaissez, et ne remettez jamais les pieds dans ma cuisine !"\n{82}',
      34: '{85}003Je vous remercie bien !"\n\n{8f}{94}',
      35: 'Admirez-vous le beau verre et le cristal ?',
      36: "Eb, notre garçon de salle, s'y connaît fort en belle verrerie !",
    },
    k: {
      CHEF: 'chef',
      COOK: 'cuisinier',
      ROAS: 'rôti',
      LEG: 'gigot',
      MUTT: 'mouton',
      SPEC: 'spécialité',
      BRIT: 'britanny',
      RECI: 'recette',
      SECR: 'secret',
    },
  },
};

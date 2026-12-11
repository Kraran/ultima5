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
  '2:2': {
    s: {
      1: 'un grand homme jovial au tablier fort sale.',
      3: 'Je suis le chef des cuisines du bas.',
      4: 'Puissiez-vous rester aussi bien nourri que moi !',
      6: 'Eh bien, à quoi vous attendiez-vous ! Je travaille en cuisine !',
      10: "J'adore cuisiner, surtout pour les banquets !",
      12: 'Elle est petite mais bien garnie.',
      14: "Hélas, nous n'en avons plus eu depuis que le maître nous a quittés.",
      18: "Oui, c'est bien triste, mais j'espère son retour, pour lui servir encore du faisan rôti !",
      22: "C'était son plat favori.",
      24: 'Nous avons des mets délicats de toutes les régions du royaume !',
      26: 'Nous avons même du faisan !',
      30: 'De partout !',
    },
    k: {
      APR: 'tablier',
      COOK: 'cuisiner',
      CHEF: 'chef',
      KITC: 'cuisines',
      BANQ: 'banquets',
      HIS: '',
      MAST: 'maître',
      ROAS: 'rôti',
      PHEA: 'faisan',
      STOC: 'garnie',
      DELI: 'délicats',
      KING: 'royaume',
      REGI: 'régions',
    },
  },
  '2:3': {
    s: {
      1: 'une jeune fille.',
      3: "Je m'occupe des écuries.",
      4: 'Au revoir.',
      6: 'Les écuries de Lord British abritent bien des races parmi les meilleures du pays.',
      12: "Hélas, il n'est plus parmi nous.",
      14: 'Nous avons de beaux spécimens de la plupart des grandes races."\n\n{92}',
      17: 'Salutations, {81}, content de vous revoir."\n\n{ff}',
      18: 'Quelle est votre race favorite ?',
      19: 'Jamais entendu parler de celle-là, sans doute une nouvelle création de Blackthorn !',
      21: 'Hé, la mienne aussi !"\n\n{93}',
      27: "Ma foi, ils valent bien ce qu'ils valent, mais ils n'ont point de vrai caractère !",
      28: "Avez-vous jamais ouï parler d'un cheval qui parle ?",
      31: "Un mage de Paws nommé Bandaii prétend qu'il en existe un ! Si seulement je me rappelais le nom du cheval...",
      34: 'Quel était son nom ?',
      35: "Non, ce n'est pas ça.",
      37: 'Pas celui-là !',
      40: "C'est ça !\"\n\n{83}\"On m'a dit qu'il vit dans la grange d'Iolo, près de sa cabane au fond de la forêt !\"\n\n{ff}",
    },
    k: {
      STAB: 'écuries',
      LORD: 'lord',
      BRIT: 'british',
      BREE: 'races',
    },
  },
};

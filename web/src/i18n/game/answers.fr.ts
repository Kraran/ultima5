/**
 * The Answer list's lines in French, where a townsman's question gives written answers (openAnswers.ts): each key
 * (file:townsman:question's label, in hex) holds the French of its answers in their order, each still said as the
 * English answer it stands for.
 */
export const ANSWERS_FR: Readonly<Record<string, readonly string[]>> = {
  '2:18:91': ['Bien', 'Mal'],
  '2:18:92': ['Assez bien', 'Rude chemin'],
  '2:21:91': ['Je suis aventurier', 'Je cherche une quête'],
  '2:27:91': ['Temps sombres', 'Rien de neuf'],
  '2:7:92': ['En visite', 'Je cherche British'],
  '0:18:94': ['Des nouvelles', 'La Résistance'],
  '2:17:92': ['Un ami', 'Le Conseil'],
  '2:14:92': ['Un chemin', "Quelqu'un"],
  '1:13:94': ['Quoi ?', 'Non'],
  '1:8:92': ['Né ainsi', 'La poêle'],
  '2:8:93': ['Partir de moi-même', 'Me jeter'],
};

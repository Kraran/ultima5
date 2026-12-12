# Le rendu de la musique

`npm run music` génère les seize airs de l'Ultima V Upgrade (`web/public/music/*.XMI`) dans chaque arrangement que joue une
bande-son (`web/src/audio/soundtracks.ts`) vers `web/public/music/<arrangement>/`, et écrit
`web/src/audio/musicManifest.json` (où se trouve la boucle de chaque fichier). Lancez-le quand le son d'un arrangement change, ou
que les choix des bandes-son changent, et validez ce qu'il écrit.

```bash
npm run music                                  # chaque air, chaque arrangement
npm run music -- remastered                    # un arrangement
npm run music -- strings piano BRITLAND.XMI STONES.XMI
```

**Les airs propres à un jeu.** Ce qui est généré est l'ensemble d'airs d'un jeu (`TuneSet` dans `web/src/audio/tuneSet.ts`) : les noms
de ses airs, où sont les notes de chacun (un fichier dans son dossier, et laquelle des séquences du fichier : un XMI peut en contenir
plusieurs), ceux entendus une seule fois, ses choix, son dossier sous `web/public/` et le chemin de son manifeste. Un air qu'il liste
comme `copied` (`U4TOWNS` d'Ultima V, Towns d'Ultima IV à la création du personnage) est le rendu d'un autre jeu dont les fichiers sont
copiés : le rendu le laisse tranquille, et le nommer est une erreur. `npm run music` génère ceux d'Ultima V (`ULTIMA5_TUNES` dans
`game/music.ts`) ; le rendu d'un autre jeu est un script de quelques lignes qui passe son propre ensemble à `renderTunes`
(`render.ts`), avec les mêmes arguments.

Les styles (`styles/` : `orchestrate.ts` pour les échantillonnés, `engine.ts` pour les synthétisés, `arrange.ts` pour la façon dont
chaque air est traité) sont ceux d'Électronique et de Classique ; `node --import ./tools/node-ts.mjs tools/music/styles/render.ts`
en génère n'importe lequel vers `screenshots/styles-v2/` pour l'écouter, et `fatigue.ts` mesure chaque rendu pour ce qui fatigue
l'oreille.

**Original** a besoin de MuseScore General (MIT ; 40 Mo) dans `tools/music/.cache/` (ignoré par git, jamais livré) :

```bash
mkdir -p tools/music/.cache && curl -L -o tools/music/.cache/MuseScore_General.sf3 https://ftp.osuosl.org/pub/musescore/soundfont/MuseScore_General/MuseScore_General.sf3
```

Il joue les événements de chaque air via SpessaSynth (`spessasynth_core`, une dépendance de développement) - `original.ts`.

**Remastered** est `web/src/audio/remaster.ts` (ses voix, la salle, la table d'arrangement : ce qu'il faut changer pour changer
son son), généré sur un contexte Web Audio hors ligne dans Node (`node-web-audio-api`) - `remastered.ts`.

Chaque arrangement passe ensuite par `pcm.ts` : la queue des dernières notes repliée sur le début de la boucle (un air entendu une fois -
`HEARD_ONCE` - reçoit d'abord cinq secondes de repos après lui), la boucle réglée à un seul volume (-20 dBFS RMS, crêtes sous -1 dBFS),
et disposée en fichier : les quatre premières secondes telles qu'elles sonnent la première fois (la fin du dernier tour ne résonnant pas
encore dessous), puis la boucle qui repart, sa portée marquée à une demi-seconde de la tête du fichier et une demi-seconde avant sa fin
(pour que l'amorce ou le remplissage d'un décodeur ne fasse jamais de raccord). Il est encodé par ffmpeg (Homebrew) en Opus à 48 kbit/s et
nommé d'après un hachage de ses octets (`BRITLAND.3fa9c01d.ogg`), si bien qu'un air généré de nouveau est une nouvelle URL pour chaque
joueur et que le service worker ne sert jamais l'ancien ; l'ancien fichier de l'air est supprimé, et le manifeste dit où se trouve chaque
fichier.

## Les suites d'effets

`npm run sfx` génère les effets des suites Classique, Électronique et Ambiance (`tools/sfx/scores.ts`, une partition par effet, jouée
par le moteur propre à chaque suite) vers `web/public/sfx/<suite>.<hash>.ogg`, avec `web/src/audio/sfxManifest.json` disant où se trouve
chaque son, et vérifie chaque effet pour le volume et la dureté contre la musique de sa bande-son (`tools/sfx/check.ts`), le rapport dans
`screenshots/sfx-check.md`. `npm run sfx -- ambient` génère une seule suite. Classique a besoin de MuseScore General, comme ci-dessus.

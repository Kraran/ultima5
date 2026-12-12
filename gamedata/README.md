# gamedata/

L'exemplaire d'Ultima V du développeur, pour les tests et le serveur de
développement. Le dépôt ne contient rien du jeu : rien dans ce dossier, hormis
ce README, n'est versionné (le `.gitignore` de la racine y veille).

- **`ultima5/`** : les fichiers du jeu MS-DOS, en vrac - `DATA.OVL`,
  `BRIT.DAT`, `TOWNE.TLK`, `TILES.16` et le reste, tels que les fournissent GOG
  ou l'Internet Archive. Les tests des règles les lisent, et le serveur de
  développement les propose à Chercher les fichiers du jeu... de l'installeur.
- **`ultima5/upgrade/`** : les fichiers de l'Ultima V Upgrade, si vous l'avez.
  Le serveur de développement propose sa musique (`*.XMI`) à la recherche avec le
  jeu ; les tests qui lisent l'Upgrade regardent ici.
- **`Ultima_V_-_Warriors_of_Destiny_1988.zip`** : le jeu compressé, tel que
  l'Internet Archive l'a (les fichiers sous `ultima5/`, ceux de l'Upgrade sous
  `ultima5/upgrade/`). `web/tests/install.test.ts` le lit pour tester
  l'installeur sur un zip.

Le dossier ressemble donc à ceci :

    gamedata/
      README.md
      Ultima_V_-_Warriors_of_Destiny_1988.zip
      ultima5/
        DATA.OVL
        BRIT.DAT
        ...
        upgrade/
          U5THEME.XMI
          ...

Sans `ultima5/`, `npm test` s'arrête et le dit ; `npm run test:nodata` lance les
tests qui n'ont besoin d'aucun fichier du jeu. `npm run known` reconstruit, à
partir de ce qui est ici, les empreintes des exemplaires connus pour
l'installeur.

Dans ce fork français, les textes du jeu traduits (`web/src/i18n/game/`) sont
appliqués à ces mêmes fichiers : aucun texte original n'est copié dans le dépôt.

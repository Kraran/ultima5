# Notes pour les développeurs

Compiler, tester et s'y retrouver dans le code. Pour jouer, voir le
[README](../README.md).

- [Démarrage rapide](#démarrage-rapide)
- [Où est quoi](#où-est-quoi)
- [Tests](#tests)
- [Points de départ de développement](#points-de-départ-de-développement)
- [Pages de développement](#pages-de-développement)
- [Outils](#outils)
- [Triches de dev](#triches-de-dev)
- [Trouver les fichiers du jeu](#trouver-les-fichiers-du-jeu)
- [Versions et publications](#versions-et-publications)
- [Pour aller plus loin](#pour-aller-plus-loin)

## Démarrage rapide

```sh
cd web
npm install
npm run dev          # http://localhost:5173/ - install the game once with Scan for game files...
npm run dev:https    # the same over HTTPS, for a phone on the network
npm test             # every test, with your copy of the game in gamedata/ultima5/
npm run test:nodata  # only the tests that need no game files
npm run lint && npm run format:check
npm run build
```

- **Votre exemplaire du jeu** va dans `gamedata/ultima5/` (voir
  [gamedata/README.md](../gamedata/README.md)). Il n'est jamais versionné.
- **`npm run dev:https`** sert le jeu en HTTPS avec un certificat auto-signé (le
  navigateur prévient une fois), pour un autre appareil du réseau. Le navigateur
  d'un téléphone ne laisse utiliser le presse-papiers qu'à une page sécurisée.
- **Node 26.** Les outils tournent dessus ; `web/tools/node-ts.mjs` compile le
  TypeScript que la suppression de types de Node lui-même ne sait pas traiter.
- **Fork français.** Les textes traduits sont dans `web/src/i18n/` ; `npm run
  i18n:missing` liste les clés du moteur sans traduction et `npm run i18n:game`
  donne la couverture des textes du jeu (voir [le README](../README.md#cette-version-française)).
  Les tests tournent toujours en anglais (`web/tests/vitest.setup.ts`).

## Où est quoi

| Chemin | Ce qu'il contient |
|---|---|
| `web/src/data/` | Lit les fichiers du jeu : cartes, tuiles, images, DATA.OVL. |
| `web/src/game/` | Les règles, portées routine par routine depuis [u5d](https://github.com/wonst719/u5d). Les commentaires nomment la routine d'origine (par exemple `ULTIMA_5910_UpdateFrame`). |
| `web/src/ui/` | Le dessin : le framebuffer, l'art de l'interface Améliorée (`standardArt.ts`), les tuiles Remastered (`originals.ts`) et le donjon (`standardPictures.ts`), le donjon et le cadre de chaque aspect (`skins.ts`), les rivages, la couche de texte. |
| `web/src/install/` | L'installeur et les empreintes des exemplaires connus. |
| `web/src/dev/` | Les pages de développement. |
| `web/tests/` | Les tests (vitest, sous Node). |
| `web/tools/` | Outils d'art, de musique, d'installation et de simulation (voir [Outils](#outils)). |
| `desktop/` | L'appli Electron ([son README](../desktop/README.md)). |
| `mobile/` | L'appli Android Capacitor ([son README](../mobile/README.md)). |
| `gamedata/` | Votre propre exemplaire du jeu, pour les tests et le serveur de développement (ignoré par git). |

## Tests

```sh
npm test             # everything; needs gamedata/ultima5/
npm run test:nodata  # only the tests that need no game files
```

- Les tests des règles lisent le jeu lui-même, ils ont donc besoin de votre
  exemplaire dans `gamedata/ultima5/`. Sans lui, `npm test` s'arrête et le dit.
- En CI, le déploiement du site lance tous les tests quand le secret du dépôt
  `GAMEDATA_TOKEN` peut récupérer les fichiers du jeu dans un dépôt privé ; sans
  lui, seulement ceux qui n'ont besoin d'aucun.

## Points de départ de développement

Sur le serveur de développement, des paramètres d'adresse lancent le jeu là où
il vous le faut. Chaque origine de navigateur installe le jeu une fois, soit
avec Chercher les fichiers du jeu... (le serveur de développement lui sert
`gamedata/ultima5/`), soit avec `&autoscan=true` dans l'adresse, qui lance la
recherche à l'ouverture de l'installeur.

| Paramètre | Effet |
|---|---|
| `&play` | Saute le titre, vers la partie sauvegardée ou une nouvelle. |
| `&new` | Avec `&play`, démarre une nouvelle partie quelle que soit celle qui est sauvegardée. |
| `&peek` | Ne sauvegarde rien. |
| `&at=...` | Démarre quelque part (voir plus bas). |
| `&ux=standard` / `&ux=original` | L'interface Améliorée ou Rétro, pour cette seule page. |
| `&tiles=...` | L'aspect, pour cette seule page : `modern-pc` (Remastered, Améliorée seulement), `pc-ega`, `pc-cga`, `apple2` (Apple Color), `apple2e`, `apple2c`, `x68k` ou `c64`. |
| `&autoscan=true` | Cherche les fichiers du jeu à l'ouverture de l'installeur. |

**Où démarre `&at=` :**

| Valeur | Où |
|---|---|
| `world:X,Y` | Britannia, en X, Y. |
| `under:X,Y` / `under:N` | L'Underworld, en X, Y, ou sous le donjon N. |
| `town:N` / `town:N:X,Y:L` | La ville N, éventuellement en X, Y au niveau L. |
| `dungeon:N` / `dungeon:N:under` | Le donjon N, ou son dernier niveau, comme depuis l'Underworld. |
| `arena:N` | Un combat dans l'arène N de BRIT.CBT. |
| `room:D:R` / `room:D:R:L` | La salle R du donjon D (au niveau L), entrée par sa porte. |
| `ending` | La fin. |

Par exemple `?play&peek&at=dungeon:1&ux=original&tiles=apple2`, ou Hythloth dans
l'aspect Remastered, `?play&peek&ux=standard&tiles=modern-pc&at=dungeon:7`.

**Pour comparer des styles :**

| Paramètre | Effet |
|---|---|
| `&carve=` | Comment les lettres d'une pancarte de donjon sont taillées : `paint`, `groove`, `vcut` ou `fresh`. |
| `&signscale=` | De combien une pancarte est taillée plus grande que celle de 1988 (1,5 si non donné). |
| `&signplate=off` | La pancarte taillée dans le mur, et non sur une plaque. |
| `&scale=smooth` | L'image agrandie lissée et accentuée, plutôt qu'au pixel le plus proche. |

Le serveur de développement met aussi le jeu dans `window.u5`, pour la console.

## Pages de développement

`debug.html` renvoie vers tous les points de départ ci-dessus et vers ces pages :

| Page | Ce qu'elle montre |
|---|---|
| `tiles.html` | Chaque tuile de chaque jeu, et le jeu en n'importe quel lieu, arène ou salle. |
| `appearance.html` | Les régions et les couleurs de l'Avatar. |
| `grass.html` | Les couleurs d'herbe de Remastered, réglées par teinte, saturation et valeur, tout ce qui est herbe étant redessiné quand elles changent. |
| `deltas.html` | Chaque tuile que Remastered tire encore de l'art Standard, à côté de l'original et de l'original tel que Remastered le dessinerait, avec un choix pour chacune. |
| `sounds.html` | Chaque son que fait le jeu, par son nom : ce que c'est, quand et à quelle fréquence il joue, et où dans le code. |
| `pictures.html` | Chaque image des fichiers d'images du jeu, Original et Standard côte à côte ; `?show=skins`, les éléments de donjon de chaque aspect, ceux recolorés cernés. |
| `dungeon.html` | Le couloir en vue subjective pour chaque sorte de cellule que peut affronter un groupe, les murs de chaque donjon, dans les interfaces Rétro et Améliorée (celle-ci avec toute la case que la vue remplit), Remastered et PC EGA ou tous les aspects côte à côte. |
| `frames.html` | Le cadre de chaque aspect en un lieu, dans les interfaces Rétro et Améliorée, côte à côte : le jeu lui-même, dans un cadre de la page. |
| `mapcells.html` | Chaque cellule de donjon telle que la dessine chaque carte de donjon, et ce que Regarder en dit. |
| `runes.html` | Chaque pancarte de donjon taillée et lue, et imprimée dans le journal, avec le style de taille et la police à comparer ; et tous les autres endroits où des runes sont imprimées (les pancartes que lit Regarder, les mots dits en runes, le Codex, une position, ALAKAZAM, la fin), dans l'un ou l'autre aspect. |

## Outils

À lancer dans `web/` sauf si le chemin dit autrement.

| Commande | Ce qu'elle fait |
|---|---|
| `npm run known` | Reconstruit les empreintes des exemplaires connus à partir de `gamedata/ultima5/`. |
| `npm run tiles` | Redessine la planche de tuiles Standard depuis le code (`web/tools/art/`). |
| `npm run pictures` | Fabrique la planche des images du jeu. |
| `npm run runes` | Fabrique la planche des runes. |
| `npm run apple2 -- <disk>` | Lit les tuiles Apple sur la disquette Program de la version Apple II (disquette 1 sur 8 : un `.dsk`, `.po` ou son `.zip`) : la planche en couleur (Apple Color) et la monochrome (Apple //e, //c). |
| `npm run cga -- <TILES.4>` | Dessine les tuiles PC CGA à partir du `TILES.4` du jeu MS-DOS dans `cga-u5-tiles.png`. |
| `npm run c64 -- <disk>` | Lit les tuiles C64 sur la disquette 1 de la version Commodore 64 (un `.d64`, ou le `.zip` des six). |
| `npm run x68k -- <world> <npc>` | Fabrique la planche Sharp X68k à partir des deux images de tuiles X68000 de l'Ultima Codex (`Ultima_V_Sharp_X68000_World_Tiles.png`, `..._NPC_Tiles.png`). |
| `npm run cga-dungeon -- <game folder>` | Dessine le donjon de l'aspect PC CGA (`pc-cga-u5-dungeon.png`) à partir des `DNG1-3.4`, `ITEMS.4` et `MON0-7.4` du jeu MS-DOS. |
| `npm run apple2-dungeon -- <disk> <game folder>` | Lit le donjon des aspects Apple (`apple2-u5-dungeon.png`, `apple2-u5-dungeon-mono.png`) sur la disquette Dungeon de la version Apple II (disquette 7 sur 8 : un `.dsk`, `.po` ou son `.zip`) ; le dossier du jeu PC pour les éléments dont l'Apple n'a aucun. |
| `npm run c64-dungeon -- <disk 2> <game folder>` | Lit le donjon de l'aspect C64 (`c64-u5-dungeon.png`) sur la disquette 2 de la version Commodore 64 (un `.d64`) ; le dossier du jeu PC pour ses couleurs et les éléments dont elle n'a aucun. |
| `npm run x68k-dungeon -- <disk 1> <game folder>` | Lit le donjon de l'aspect Sharp X68k (`x68k-u5-dungeon.png`) sur la disquette 1 de la version Sharp X68000 (une image `.dim`, un disque Human68k) : ses murs, objets et créatures (`MON0-7.DAT`, empaquetés avec le LZW du PC), au double de la taille du PC ; le dossier du jeu PC pour les deux passages dont elle n'a aucun. |
| `npm run music` | Génère les bandes-son (`web/tools/music/`). |
| `npm run sfx` | Génère les suites d'effets et les vérifie (`web/tools/sfx/`). |
| `npm run saves` | Écrit les parties d'exemple dans [`showcase/`](../showcase/README.md) : une douzaine de parties exportées aux endroits intéressants du jeu (Britain, le clavecin, un sanctuaire, le tapis, une frégate, Deceit, l'Underworld, le palais de Blackthorn, Doom...), chacune avec un groupe du niveau et l'équipement qui va avec. Importez-les depuis Réglages ; elles partagent toutes un même Avatar, Showcase, si bien que chacune remplace la précédente. Les lieux et les groupes sont listés dans `web/tools/saves/showcase.ts`. |
| `node tools/icons.mjs` | Redessine les icônes. |
| `node tools/key-art.mjs` | Dessine l'illustration principale à partir de la peinture de la boîte : le visuel de la bibliothèque Steam, l'écran de démarrage, la bannière du README, chacun à sa taille native dans `art/`. |
| `node tools/promo.mjs` | Assemble les planches de captures d'écran du README (`promo/`) à partir des captures du serveur de développement dans `screenshots/` (le script liste les scènes). |
| `sips -s format jpeg -s formatOptions 82 -Z 1280` | Fabrique `docs/screens/`, les images de [Les nouveautés, en détail](features.md), à partir des mêmes captures : des JPEG de 1280 de large, un par section. |

**Le pilote** (`web/tools/pilot/`) est un robot qui joue la version de
développement en n'utilisant que les touches de la manette. Il a joué le jeu en
suivant la solution de GameFAQs, du début à la proclamation, pour trouver ce
qu'une manette ne pouvait pas faire.

**Le simulateur de combats** (`web/tools/sim/`) joue des combats sans interface :

- `armour.ts` pèse les règles : des groupes à quatre stades d'une partie contre
  des créatures allant des rats aux dragons, beaucoup de combats chacun, en
  mesurant à quelle fréquence ils sont gagnés et à quel prix.
- `fuzz.ts` joue des milliers de combats insouciants (règles, groupe, arène ou
  salle aléatoires, butin éparpillé, clés), en vérifiant après chaque touche ce
  qui doit tenir dans un combat :

  ```sh
  node --import ./tools/node-ts.mjs tools/sim/fuzz.ts fights=1000
  ```

## Triches de dev

Les triches qui sautent la montée en niveau et l'histoire, affichées en rouge
sous Triches. **Elles peuvent abîmer une partie.**

- Monter chaque niveau
- Sortir du donjon
- Tuer auto
- Tuer tout ennemi
- 10 de chaque sort
- Desceller les donjons
- Objets de la quête
- Aller à...
- Aller à l'Underworld...

Le serveur de développement les a toujours. N'importe quelle autre version les
active pour la session de l'une de trois façons :

| Où | Comment |
|---|---|
| Le jeu web | `?dev` (ou `?dev=true`) dans son adresse. |
| L'appli bureau | Lancer avec `--dev` (aussi une option de lancement Steam). |
| N'importe où, Android compris | Le code Konami dans le menu Triches : haut, haut, bas, bas, gauche, droite, gauche, droite, B, A. Au clavier, utilisez les flèches ou WASD, puis les lettres B et A. |

Le journal dit alors « Triches de dev activées - PEUT CASSER VOTRE PARTIE ! » et la
liste les montre.

## Trouver les fichiers du jeu

Chercher les fichiers du jeu... de l'installeur regarde à des endroits différents
selon la plateforme :

- **Appli bureau** (`desktop/scan.cjs`) : à côté de l'appli, dans le dossier
  personnel, et là où GOG et les lanceurs Linux installent les jeux, pour des
  dossiers nommés comme `u5`, `Ultima 5` ou `Ultima V™.app`, quelques niveaux plus
  bas.
- **Web** : il lit `gamedata/index.json` du site, une liste JSON des noms de
  fichiers de `gamedata/` à côté de la page, et récupère chacun (`webCopy` dans
  `web/src/install/sources.ts`).
  - Le serveur de développement fabrique lui-même cet index à partir de
    `gamedata/ultima5/` (`devGameData` dans `web/vite.config.ts`).
  - Un site hébergé ailleurs n'en a un que si son hébergeur y met les fichiers
    et l'index ([Héberger soi-même](advanced.md#héberger-soi-même)).
- **Android** : Choisir le dossier..., le sélecteur propre au système, à la place.

Une copie dont chaque fichier est connu est installée aussitôt ; tout le reste
est nommé, pour que le joueur décide. Retirer les fichiers (Sauvegardes, dans le
menu du titre) oublie la copie installée.

## Versions et publications

`desktop/` (Electron) et `mobile/` (Capacitor, Android) enveloppent la version
web ; voir leurs README.

Les workflows de `.github/workflows/` :

| Déclencheur | Ce qui se passe |
|---|---|
| Un push sur `main`, ou une pull request | Vérifications seulement (`ci.yml`) : format, lint (`desktop/*.cjs` compris), les tests et le build web. Rien n'est construit pour les joueurs et le site n'est pas déployé. |
| Un push sur `release` (`git push origin main:release`) | Une version pour toutes les plateformes, en une exécution : les vérifications, puis chaque appli et le jeu web construits, puis la version GitHub publiée et le site déployé. Un échec n'importe où l'arrête avant que rien ne soit publié, et le jeu web ne change qu'avec une version. |
| Redeploy the latest release, lancé à la main depuis l'onglet Actions | Remet la dernière version complète sur GitHub Pages (`pages.yml`), pour quand le déploiement d'une version a échoué. Il construit l'étiquette de cette version et rien d'autre. |
| Desktop and Android builds, lancé à la main depuis l'onglet Actions | Lance les vérifications, puis construit selon le « kind » : `dev-builds` (par défaut) garde les builds comme artefacts, sans rien publier et l'appli Mac non notarisée ; `prerelease` publie une préversion pour les testeurs, sans le site ; `release` est une version, site compris. « Android only » ne construit que l'APK. |

## Pour aller plus loin

- [features.md](features.md) : tout ce qui est nouveau, en détail, y compris la
  façon dont l'interface Améliorée est dessinée.
- [fixing-1988.md](fixing-1988.md) : comment les bugs du jeu de 1988 ont été
  trouvés et corrigés.
- [text-overlays.md](text-overlays.md) : les surcouches de la couche de texte.
- [flatpak-updates.md](flatpak-updates.md) : comment le Flatpak se met à jour par
  le portail de mise à jour de Flatpak (mode Jeu compris), comme modèle pour
  d'autres applis Electron livrées en Flatpak.
- [standard-originals.md](standard-originals.md) : les tuiles Remastered, tuile par
  tuile.
- [art-brief.md](art-brief.md) et [key-art-brief.md](key-art-brief.md) : cahiers des
  charges pour l'art.

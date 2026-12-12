# Ultima V: Warriors of Destiny — version française

![Ultima V: Warriors of Destiny, 1988 à 2026 - l'Avatar debout au-dessus de son ami tombé, trois Shadowlords dressés au-dessus d'eux, d'après la peinture de la boîte](docs/banner.png)

_Un nouveau moteur pour le jeu MS-DOS de 1988, en TypeScript, pour le
navigateur, le bureau, la Steam Deck et Android. Comme OpenMW pour
Morrowind, il ne contient rien du jeu PC : il fait tourner votre propre
exemplaire._

**Jouer (version originale, en anglais) :** <https://synthwave-pixel.github.io/ultima5/>

> **Ce dépôt est un fork français.** Il s'agit de
> [Kraran/ultima5](https://github.com/Kraran/ultima5), la traduction française
> du moteur [synthwave-pixel/ultima5](https://github.com/synthwave-pixel/ultima5)
> (licence MIT). Tout le mérite du moteur, de l'art et du travail de
> reconstitution revient à son auteur, synthwave-pixel : voir
> [Crédits](#crédits). La branche `fr` de ce fork porte la traduction ;
> la branche `main` reste identique à l'amont. Voir
> [Cette version française](#cette-version-française).

La page elle-même embarque trois choses du jeu : la musique de l'Ultima V
Upgrade dans `web/public/music/` ; les aspects des autres machines - les
tuiles CGA et les images de donjon de la version PC, ainsi que les tuiles et
images de donjon de l'Apple II, du C64 et du Sharp X68k, les images de donjon
du PC étant recolorées là où une machine n'a pas les siennes à offrir - ; et
la peinture de la boîte, pour l'illustration principale.

![L'interface Améliorée : une ville, une conversation avec la réplique en haut et les mots appris en bas, un combat à bord d'un navire, un donjon en vue subjective et cartographié en entier, le journal, la carte en tissu, l'Avatar au miroir et les questions de la gitane](promo/features.jpg)

![Huit aspects, du plus récent au plus ancien - Remastered, Sharp X68k, C64, PC EGA et PC CGA, chacun dans l'interface Améliorée : le monde, une ville, un combat, un donjon en vue subjective et la carte complète du donjon](promo/looks.jpg)

![Les aspects de l'Apple II - Apple Color, Apple //e et Apple //c dans l'interface Améliorée - et l'interface Rétro, l'écran de 1988, avec PC EGA et Apple Color, chacun dans le monde, une ville, un combat et un donjon](promo/looks-2.jpg)

- [Cette version française](#cette-version-française) Ce que traduit le
  fork, et comment passer le jeu en français.
- [Installation](#installation) Le web, iPhone et iPad, Windows, macOS, la
  Steam Deck, Linux et Android.
- [Premiers pas avec Ultima V](#premiers-pas-avec-ultima-v) Lancer le jeu et
  trouver ses repères.
- [Vous y jouiez en 1988](#vous-y-jouiez-en-1988) Ce qui est identique et ce
  qui est nouveau.
- [Notes de conception](#notes-de-conception) La réflexion derrière les
  changements, pour les curieux et les concepteurs de jeux.
- [Avancé](docs/advanced.md) Options en ligne de commande et fonctionnement
  des mises à jour, pour les joueurs qui veulent garder la main.
- [Notes pour les développeurs](docs/developer-notes.md) Compiler, tester et
  s'y retrouver dans le code.
- [Crédits](#crédits) Sur le travail de qui le portage repose.

## Cette version française

Ce fork ajoute au moteur une traduction française complète, sans toucher
aux règles du jeu :

- **L'interface du moteur** : menus, réglages, Pause, Aide, Astuces, Triches,
  Journal, carte, installeur, écran-titre, création du personnage, mises à
  jour, Steam. Les commandes gardent leurs lettres anglaises (K pour
  grimper, par exemple : « K : grimper (Klimb) »).
- **Tous les textes du jeu**, lus dans vos fichiers du jeu et remplacés à
  la volée par la traduction (aucun texte original n'est copié dans le dépôt) :
  - les **135 dialogues** des fichiers `.TLK` (`TOWNE.TLK` 48/48,
    `DWELLING.TLK` 15/15, `CASTLE.TLK` 40/40, `KEEP.TLK` 32/32) ;
  - les fichiers `.DAT` : `LOOK2`, `KARMA`, `MISCMSG`, `STORY`, `QUESTION`,
    `END`, `ENDMSG`, `SHOPPE` ;
  - les panneaux runiques de `SIGNS.DAT` ;
  - `DATA.OVL` (1246 chaînes sur 1319 ; le reste est surtout des noms propres,
    des runes, des codes internes et l'image de titre, qui reste en anglais).
- **Les accents** : l'interface _Améliorée_ les dessine tous (é, è, ê, à, ç,
  œ...). L'interface _Rétro_ utilise la police DOS de 1988, qui n'a pas
  d'accents : le texte y est ramené à l'ASCII (« é » devient « e »).
- **Ce qui reste en anglais**, parce que le jeu l'attend tel quel : les noms
  propres, les vertus, les mantras, les Mots de pouvoir, les mots de passe et
  les syllabes des sorts.
- **Les mots-clés des conversations** : en français, vous pouvez taper
  « nom », « travail » (ou « métier »), « adieu », « oui » ou « non » ; le
  menu des mots appris s'affiche lui aussi en français, et les mots de la
  réplique restent surlignés.

**Passer en français.** La langue par défaut est l'anglais. Dans le jeu, ouvrez
le menu Pause (Échap, Start, ou le bouton de pause de l'écran tactile),
puis Réglages, Jeu, Langue, et choisissez _Français_. Sur l'écran-titre,
les réglages Jeu sont aussi accessibles : on peut donc changer de langue avant
même de commencer. Le choix est gardé avec les réglages de chaque personnage.

**Télécharger cette version.** Les applications de la version française
(Windows, macOS, Linux et Android) sont sur la page
[Releases du fork](https://github.com/Kraran/ultima5/releases) : sous Windows,
l'installeur `Ultima V Setup <version>.exe` ou la version portable
`Ultima V <version>.exe`. Elles ne contiennent pas le jeu : au premier
lancement, indiquez vos propres fichiers d'Ultima V (installation GOG, dossier
du jeu ou `.zip`). Les mises à jour automatiques de ces applications suivent
les Releases du fork. Les autres liens de ce README (la page de jeu, le
Flatpak) renvoient aux versions de l'amont, en anglais.

**Compiler et jouer cette version.** Pour lancer ce fork depuis les sources :

    git clone -b fr https://github.com/Kraran/ultima5
    cd ultima5/web
    npm install
    npm run dev

puis ouvrez <http://localhost:5173/> et installez votre exemplaire du jeu
(Chercher les fichiers du jeu...). Les détails sont dans les
[notes pour les développeurs](docs/developer-notes.md).

**Suivre l'amont.** Les changements apportés aux fichiers de l'amont sont
réduits au minimum, pour que les fusions restent faciles :
`git fetch upstream && git merge upstream/main`. Les tables françaises sont
dans `web/src/i18n/` (`fr.ts` pour le moteur, `game/` pour les textes du jeu) ;
`cd web && npm run i18n:missing` liste les clés du moteur sans traduction,
`cd web && npm run i18n:game` donne la couverture des textes du jeu.

> **À propos des droits.** Le code du moteur est sous licence MIT. Le jeu,
> ses textes et son art restent la propriété de leurs ayants droit ; ce fork
> ne distribue ni le jeu ni son texte anglais d'origine, seulement des tables
> de traduction à appliquer à votre propre exemplaire. Traduire le texte
> d'un jeu protégé relève d'une zone grise du droit d'auteur.

## Installation

Chaque version a besoin de votre propre exemplaire du jeu de 1988, tiré de
[Ultima 4+5+6](https://www.gog.com/en/game/ultima_456) de GOG, de
[Ultima V sur Steam](https://store.steampowered.com/app/3067520/), ou de
l'Internet Archive. La première fois, le jeu demande le dossier du jeu, ses
fichiers ou un `.zip`, et les fichiers restent sur votre appareil. Sur le
bureau, Chercher les fichiers du jeu... les trouve pour vous, et l'exemplaire
de Steam est trouvé tout seul.

### Web

[**Jouer maintenant**](https://synthwave-pixel.github.io/ultima5/) dans n'importe quel navigateur récent. Rien à
installer, et cela fonctionne hors ligne après la première visite.

### iPhone et iPad

1. Ouvrez [le jeu](https://synthwave-pixel.github.io/ultima5/) dans Safari.
2. Touchez Partager, puis Sur l'écran d'accueil.
3. Jouez depuis la nouvelle icône. Elle conserve votre sauvegarde ; un onglet
   Safari la perd après sept jours sans visite.

### Windows

1. Téléchargez l'installeur (`...-win-x64-setup.exe`) depuis
   [Releases](https://github.com/synthwave-pixel/ultima5/releases/latest).
2. Lancez-le. SmartScreen demande une fois : choisissez Informations
   complémentaires, puis Exécuter quand même.
3. Il se met à jour tout seul. Pour mettre à jour à la main, utilisez plutôt
   le `.exe` portable.

### macOS

Apple Silicon, macOS 13 ou plus récent. Sur un Mac Intel, jouez sur le web.

1. Téléchargez le `.dmg` depuis [Releases](https://github.com/synthwave-pixel/ultima5/releases/latest).
2. Glissez Ultima V dans Applications.
3. Lancez-le. S'il est lancé depuis Applications, les mises à jour
   s'installent automatiquement. S'il est lancé depuis un autre dossier, vous
   recevrez des notifications de mise à jour, mais il faudra les installer à
   la main.
4. Si macOS demande d'autoriser Ultima V à utiliser le microphone (cela peut
   arriver quand le son passe par un casque ou un micro USB), choisissez Ne pas
   autoriser. Le jeu ne s'en sert jamais, et le son continue.

### SteamOS (Steam Deck)

**Si vous possédez Ultima V sur Steam**, utilisez l'AppImage :

1. Passez en mode Bureau : bouton Steam → Alimentation → Passer au bureau.
2. Téléchargez [`ultima5-sp-x86_64.AppImage`](https://github.com/synthwave-pixel/ultima5/releases/latest/download/ultima5-sp-x86_64.AppImage) et placez-le dans votre
   dossier personnel ou dans `~/Applications`, où il est facile à retrouver et
   ne sera pas supprimé par accident.
3. Clic droit → Propriétés → Permissions → Est exécutable.
4. Lancez-le. Sur l'écran-titre, choisissez Steam (beta) → Jouer via
   Steam → Outil compat., et laissez-le redémarrer Steam.
5. Dans Steam : Ultima V → ⚙ → Propriétés → Compatibilité → Ultima V Enhanced Edition.
6. Revenez en mode Jeu et appuyez sur Jouer. Si les commandes ne répondent pas,
   choisissez un modèle Manette dans les réglages de contrôleur du jeu. Il se
   met à jour tout seul.

**Si votre exemplaire vient de GOG ou d'ailleurs**, utilisez le Flatpak :

1. Passez en mode Bureau.
2. Si la Deck n'a pas encore de mot de passe, ouvrez Konsole et lancez `passwd`.
3. Ouvrez [installer Ultima V](https://synthwave-pixel.github.io/ultima5/flatpak/ultima5.flatpakref), ouvrez le fichier téléchargé, et choisissez
   Installer dans Discover.
4. Lancez Ultima V une première fois et choisissez Mettre à jour quand Flatpak
   le demande. Il pourra ainsi se mettre à jour tout seul en mode Jeu.
5. Dans Steam : Ajouter un jeu → Ajouter un jeu non-Steam → Ultima V.
6. Revenez en mode Jeu. Si les commandes ne répondent pas, choisissez un
   modèle Manette dans les réglages de contrôleur du raccourci.

### Linux

1. Téléchargez [`ultima5-sp-x86_64.AppImage`](https://github.com/synthwave-pixel/ultima5/releases/latest/download/ultima5-sp-x86_64.AppImage) et gardez-le dans votre
   dossier personnel ou dans `~/Applications`.
2. Rendez-le exécutable (`chmod +x ultima5-sp-x86_64.AppImage`) et lancez-le.
   Il se met à jour tout seul.
3. Sur Ubuntu 22.04 ou plus récent (Mint, Pop!\_OS...), s'il ne démarre pas :
   `sudo apt install libfuse2t64` (`libfuse2` avant la 24.04).

Vous préférez Flatpak ? Une ligne l'installe, et il se met à jour avec vos
autres Flatpaks :

    flatpak install --user https://synthwave-pixel.github.io/ultima5/flatpak/ultima5.flatpakref

Pour le supprimer avec ses données sauvegardées :
`flatpak uninstall --user --delete-data com.synthwavepixel.ultima5`.

### Android

1. Téléchargez le `.apk` depuis [Releases](https://github.com/synthwave-pixel/ultima5/releases/latest) et ouvrez-le sur l'appareil.
2. Autorisez les installations depuis cette source quand Android le demande.

Ou laissez [Obtainium](https://github.com/ImranR98/Obtainium) l'installer et
le tenir à jour :
[ajouter Ultima V à Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22com.synthwavepixel.ultima5%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fsynthwave-pixel%2Fultima5%22%2C%22author%22%3A%22synthwave-pixel%22%2C%22name%22%3A%22Ultima%20V%22%7D).

### Votre partie sauvegardée

Le jeu se sauvegarde tout seul dans le stockage du navigateur (les applis
bureau et Android gardent chacune le leur), et reprend à la visite suivante.
Exporter la partie et Importer une partie (Sauvegardes dans le menu du titre,
ou Réglages en jeu) font passer une partie d'un navigateur, d'un appareil ou
d'une appli à l'autre, sous forme de texte dans le presse-papiers ou de fichier.

**Sauvegardez votre partie.** Les navigateurs peuvent vider d'eux-mêmes le
stockage d'un site : Safari et tous les autres navigateurs d'iOS le
suppriment après sept jours sans visite, et n'importe quel navigateur peut le
perdre quand on efface les données de sites ou à la fermeture d'une fenêtre
privée. Exportez la partie de temps en temps. Sur iOS, ajoutez le jeu à
l'écran d'accueil, ce qui garde son stockage ; dans un onglet de navigateur,
le jeu vous en avertit une fois par jour.

### Pour aller plus loin

- [Steam](docs/steam.md) : jouer depuis Steam, les sauvegardes Steam Cloud et
  l'ajout du jeu à Steam, pour chaque système.
- [Avancé](docs/advanced.md) : options en ligne de commande, mise à jour de
  chaque version, parties d'exemple, et hébergement du jeu web chez vous.
- Chaque version est sur la
  [page Releases](https://github.com/synthwave-pixel/ultima5/releases).

## Premiers pas avec Ultima V

Ultima V est un jeu de rôle de 1988. Vous êtes l'Avatar, rappelé en Britannia
pour retrouver son roi disparu, Lord British, et briser le joug de Blackthorn
et des Shadowlords. C'est un jeu vaste et ouvert : des villes où
il faut gagner les gens par la parole, un monde et l'Underworld à
traverser, des donjons, une magie composée à partir de réactifs, et une
histoire racontée surtout par ce que les gens vous disent.

**Ce qu'il vous faut**, c'est un exemplaire du jeu - GOG le vend dans
[Ultima 4+5+6](https://www.gog.com/en/game/ultima_456), avec Ultima IV et VI,
et l'Internet Archive l'a aussi. Ce moteur lit tout (chaque mot, image, carte
et conversation) dans ces fichiers, donc rien du jeu n'est inclus.

**Pour jouer**, ouvrez <https://synthwave-pixel.github.io/ultima5/> dans un
navigateur (ou votre version française compilée : voir
[Cette version française](#cette-version-française)). La première fois, il
demande le dossier du jeu, ses fichiers ou un `.zip` (l'appli bureau peut les
trouver elle-même : Chercher les fichiers du jeu...) ; ils sont vérifiés et
gardés dans votre navigateur, et ne quittent jamais votre appareil.

**Vous l'avez sur Steam ?** [Ultima V sur Steam](https://store.steampowered.com/app/3067520/)
fonctionne aussi : l'appli bureau peut désormais être ce que lance le bouton
Jouer de Steam, en utilisant l'exemplaire du jeu de Steam, avec vos
sauvegardes dans Steam Cloud. Voir [Steam](docs/steam.md).

**Commandes.** Une manette, le pavé tactile ou le clavier fonctionnent tous, et
la croix directionnelle, A et B suffisent pour jouer : A ouvre un menu de ce
que vous pouvez faire là où vous êtes, B fait reculer, et chaque question est
une boîte où choisir. Un clavier fait office de manette, ses touches
disposées comme le fait un émulateur (Z est A, X est B) :

![La manette, telle que l'Aide du jeu la montre](docs/controller.png)

| Manette             | Clavier                           | Ce que cela fait                                                                                         |
| ------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Croix, stick gauche | Flèches, W A S D                  | Marcher ; se déplacer dans un menu (gauche et droite tournent une page dans une longue liste)            |
| Stick droit         |                                   | Dans un donjon, tourner à gauche ou à droite sur place                                                   |
| A                   | Entrée, Z (Tab à l'invite)        | Ouvrir le menu de ce que vous pouvez faire ici ; choisir                                                 |
| B                   | Espace, X, B (Échap dans un menu) | Reculer ; à l'invite, passer un tour ; quitter un combat gagné                                           |
| X                   | Q, C, /                           | Attaquer : en combat, une attaque éclair sur l'ennemi marqué (Feu à bord d'un navire ou près d'un canon) |
| LB, RB              | [ et ]                            | En combat, l'ennemi suivant à frapper ; à la visée, la cible suivante                                    |
| Y                   | E, V, Y, . (point)                | Lancer un sort ; dans le Journal, un indice ; sur une carte du monde, retour au groupe                   |
| Start, Select       | Échap à l'invite                  | Menu Pause                                                                                               |

**Y pour un indice, et retour au groupe sur la carte.** Dans le Journal, Y donne
un indice pour la ligne où se trouve la barre : où se trouve un sanctuaire, un
donjon ou une Flamme et qui sait ce qu'il veut, mais jamais le mantra ni le
Mot lui-même. Sur une carte du monde, Y fait glisser la carte jusqu'au groupe,
où que la croix l'ait emmenée.

À une question oui ou non, Y et N répondent aussi (en français, O pour Oui), un
nombre peut être tapé autant que composé, et un nom se tape. La saisie
Classique (Jeu) refait de chaque commande une lettre, comme en 1988.

![Le clavier en guise de manette](docs/controls.svg)

**Pour débuter.** Choisissez Créer un personnage. Vous choisissez un nom (ou en
tirez un au hasard), la façon dont on s'adresse à vous (Dame ou Messire), et
l'aspect de votre Avatar, dans une chambre devant un miroir. Puis Thine
Adventure demande quel degré de difficulté vous voulez - Moderne est celui
qui est recommandé - et les questions d'une gitane sur la vertu façonnent
votre personnage. La partie commence à la hutte d'Iolo, avec Shamino et Iolo à
vos côtés.

**Quand vous êtes bloqué**, regardez dans le menu des commandes (A, ou Entrée
ou Tab) :

- **Journal** : où en est la quête, chaque lieu avec le nombre d'indices que
  vous en avez entendus, et les indices donnés par les habitants. Y sur une
  ligne donne un indice.
- **Carte** : la carte en tissu, avec ce que vous avez vu peint dessus.

ou ouvrez le menu Pause (Échap, Start, ou le bouton de pause du pavé tactile) :

- **Astuces** pour le nouveau joueur : premiers pas, nourriture, soins,
  magie, dialogue, donjons, vertu, voyage et quête.
- **Aide** : de courtes pages sur les commandes, les combats et les donjons.
- **Triches**, si vous préférez éviter les corvées.

Le jeu se sauvegarde tout seul quand vous entrez dans une ville, un château,
une hutte ou un donjon, ou en sortez, et affiche « (sauvegardé) » ; vous pouvez
aussi sauvegarder depuis le menu Pause. Il garde les sept sauvegardes qui
précèdent la dernière, et quand tout est perdu, vous pouvez revenir à
n'importe laquelle.

**Plus d'un personnage.** Créer un personnage en ajoute un à côté de ceux que
vous avez ; il n'en remplace jamais un. Avec deux ou plus, Poursuivre le voyage
demande à qui est le voyage, le dernier joué en premier, et cette liste peut
aussi supprimer un personnage ; Supprimer un perso, sous Sauvegardes dans le
menu du titre, le peut aussi, même pour le seul personnage. Huit personnages
au plus sont conservés. Chaque personnage a ses propres sauvegardes et ses
propres réglages : des personnes qui partagent un appareil jouent chacune
leur partie à leur façon.

## Vous y jouiez en 1988

Tout le jeu de 1988 est là, et les règles suivent le code source
rétro-ingénieré du jeu DOS, [u5d](https://github.com/wonst719/u5d), avec les
corrections de bugs de sa version moderne. Tout ce qui est nouveau est
facultatif. [Les nouveautés, en détail](docs/features.md) en donne la liste
complète ; voici l'essentiel :

- **Deux interfaces et neuf aspects.** L'interface _Améliorée_ (celle par
  défaut) redessine l'écran à quatre fois la taille de l'EGA, avec les
  commodités du portage ; _Rétro_ est l'écran de 1988 et son jeu case par
  case. L'une comme l'autre accepte neuf aspects, chacun avec ses tuiles, ses
  images de donjon et son cadre d'écran : _Remastered_ (l'art de 1988,
  tiré de vos fichiers, nettoyé et retravaillé ; Améliorée seulement), _PC EGA_
  (exactement celui de 1988), _PC CGA_ (les quatre couleurs de 1988 pour une
  carte CGA), et Ultima V tel que les autres ordinateurs pour lesquels il fut
  fait le dessinaient - _Apple Color_, _Apple //e_ et _Apple //c_ (ceux de
  l'Apple II, en couleur et sur moniteur vert ou blanc), _Sharp Shukumei_ et
  _Sharp Senshi_ (ceux du Sharp X68000, aux couleurs adoucies ou aux siennes)
  et _C64_. La musique de l'Ultima V Upgrade joue là où l'Upgrade la jouait,
  et un seul réglage Son la choisit avec ses effets : Classique, Électronique
  ou Ambiance, chacun avec des effets dans les mêmes instruments et sa magie
  faite de sons, pas de mélodies - ou Upgrade (2001), son MIDI avec le
  haut-parleur PC de 1988. Le Son et les volumes Musique et Effets se règlent
  dans le menu Pause, sous Audio. Les pages d'histoire - l'introduction, la
  gitane, la fin - se lisent un paragraphe à la fois, en plus grand et dans
  les lettres propres au jeu.
- **Fini de deviner les commandes.** Les menus proposent ce qui a du sens là
  où vous êtes, et « Blocked! » est gardé pour les murs et l'eau. Marcher
  contre un coffre le fouille et l'ouvre, contre un ennemi l'attaque, contre
  des rochers les escalade, contre une porte l'ouvre (la crochète, avec une
  clé), contre le mur qui cache le passage secret d'une salle de donjon le
  pousse. Un clavecin ouvre un clavier pour jouer. La saisie Classique refait
  de chaque commande une lettre, comme en 1988.
- **Une conversation fondée sur ce que vous avez entendu.** À la manette, au
  lieu de taper des mots-clés, vous choisissez parmi les mots que vous avez
  réellement appris, et seulement ceux auxquels le jeu répond. Les mots d'un
  guide peuvent être ajoutés dans Triches ; la saisie Classique permet encore
  de taper n'importe quoi. Ce que dit un habitant apparaît dans une boîte en
  haut de la vue, page par page, avec les mots à dire encadrés en bas, pour
  que l'on voie à qui l'on parle - un marchand aussi, marchandage compris ;
  Apparence, Dialogue : Messages garde tout dans le journal des messages,
  comme en 1988.
- **Un journal, des cartes et une carte de donjon** qui se remplissent au fil
  de la partie, gardés avec la sauvegarde. **La Voie** du journal dit jusqu'où
  vous suivez la voie de l'Avatar, dans les mots mêmes de 1988, jamais en
  chiffre ; sous les règles Moderne et Récit, elle se lit en quatre parties -
  en parole, en acte, au combat et en quête - et un acte qui l'a fait bouger est
  teinté dans le journal des messages.
- **Votre propre Avatar** (Remastered) : cinq silhouettes et votre choix de
  peau, de cheveux et de vêtements, changés à n'importe quel miroir. L'ancien
  « Male or Female? » est devenu « How art thou addressed? » (Dame ou
  Messire), puisque c'est tout ce qu'il décidait.
- **Un seul réglage pour les règles** : Récit, Moderne ou Classique. Moderne
  (par défaut) fait que le poison et la faim blessent au lieu de tuer, partage
  l'expérience, garde votre dernière dague, lance ou hache de jet, ajoute un
  peu à l'armure, laisse le groupe enjamber les coffres et le butin qu'un
  combat laisse, et adoucit le sommeil, le charme et ce qu'un combat peut
  engendrer - un démon qui possède un membre du groupe est de nouveau chassé.
  Récit adoucit encore tout cela ; Classique est le jeu de 1988 tel que
  l'Apple II le joue. [Les règles côte à côte](docs/features.md#difficulté-et-options).
- **Un combat qui en dit plus** : des attaques éclair, X frappant l'ennemi
  marqué sans viser (LB et RB en choisissent un autre, et chaque membre garde
  l'ennemi qu'il a choisi), ce qu'il reste à chaque arc ou arme de jet (« Bow
  x23: »), un avertissement avant un tir qui pourrait toucher un allié,
  Changer d'arme pour passer de l'arme de mêlée à l'arme à distance d'un
  membre, et le Combat auto qui distingue un ami charmé d'un ennemi - pour
  tout le groupe, ou pour tous sauf l'Avatar quand vous jouez l'Avatar
  vous-même.
- **Quelques vieux bugs corrigés** : l'armure protège (dans le jeu DOS de 1988,
  elle ne servait à rien), le coup d'une créature est tiré comme sur l'Apple II
  au lieu d'être toujours toute son attaque, les insignes royaux ne perdent plus
  leur pouvoir sur un sort ou après une nuit de repos, l'Épée de verre se brise
  comme elle le doit, et une créature invoquée sur un terrain encombré ne le
  hante plus comme un fantôme.
  [Corriger le jeu de 1988](docs/fixing-1988.md) raconte comment on les a
  trouvés, jusqu'aux disquettes Apple II d'origine.

## Notes de conception

Le but du portage est le jeu de 1988, joué comme un joueur moderne l'attend,
sans renoncer à ce qui faisait son identité. Quelques principes décident de
la plupart des choses :

- **Ne livrer rien du jeu PC.** Comme OpenMW, le moteur lit tout dans les
  fichiers du joueur - même l'art Remastered est dérivé des tuiles d'origine
  à l'exécution : détachées de leur fond, retravaillées, et repeintes par de
  petites règles propres à chaque silhouette, si bien que la peau, les cheveux
  et les vêtements de l'Avatar peuvent être recolorés sans redessiner un
  pixel. Le relevé tuile par tuile est dans
  [standard-originals.md](docs/standard-originals.md). Les aspects des autres
  ordinateurs font exception : les tuiles et images de donjon de leurs propres
  versions, qu'un joueur du jeu PC n'aurait pas autrement, et celles du PC
  recolorées dans leurs couleurs là où celles d'une machine n'ont pu être
  obtenues.
- **Une manette suffit.** Tout choix peut se faire avec la croix, A et B. Une
  invite est toujours un menu, jamais l'attente d'une touche qu'il faudrait
  connaître ; cette seule règle a remodelé les commandes, les boutiques, le
  grimoire et surtout la conversation.
- **Ne jamais faire deviner le joueur, ne jamais divulgâcher.** Les menus de
  mots ne proposent que des mots que le joueur a entendus, et seulement ceux
  auxquels le jeu répond ; les indices du journal disent où et qui, jamais le
  mantra ni le Mot.
- **Garder 1988 à un réglage de distance.** Les changements de règles sont des
  options, l'original restant un choix (la saisie Classique, les règles
  Classiques, l'interface Rétro). Les bugs qui lésaient le joueur sont
  corrigés ; les bizarreries qui ne sont que de la couleur locale sont gardées.
- **Dire ce que fait un choix.** « Male or Female? » ne choisissait que les
  mots avec lesquels on s'adresse à l'Avatar, donc la question demande
  désormais exactement cela. Chaque réglage s'explique au bas de la liste.
- **Mesurer avant de changer.** Le rythme d'animation des personnages a été
  établi d'après la boucle d'attente du jeu DOS lui-même : l'interface
  Améliorée les fait bouger au rythme d'un XT de 1988, Rétro à celui d'un AT.

[art-brief.md](docs/art-brief.md) est le cahier des charges pour un artiste qui
voudrait pousser plus loin l'art de l'aspect Remastered. Le jeu moderne et les
builds suivent le portage [ultima3](https://github.com/synthwave-pixel/ultima3).

## Crédits

Le code du moteur est sous licence MIT : voir [LICENSE](LICENSE). Le jeu PC
lui-même n'est pas inclus et reste à ses ayants droit ; le moteur fait tourner
l'exemplaire du joueur.

- **Le moteur d'origine** : [synthwave-pixel/ultima5](https://github.com/synthwave-pixel/ultima5),
  dont ce dépôt est un fork. Tout ce qui n'est pas la traduction française lui
  revient.
- **Le portage ultima3**
  ([synthwave-pixel/ultima3](https://github.com/synthwave-pixel/ultima3)),
  la version modernisée d'Ultima III de LairWare, dont ce portage suit le jeu
  moderne et les builds, et dont il emprunte l'art et les sons de puce
  d'Ultima III (MIT, Copyright (c) 2025 Leon McNeill ; voir [LICENSE](LICENSE)) :
  ses bords Standard (`web/public/graphics/standard-caps.png`), ses silhouettes
  et ses fonds peints Standard (`web/art/standard/u3/`, à partir desquels
  `npm run tiles` dessine bien des tuiles de l'aspect Remastered dans
  `standard-tiles.png` ; voir [sa note](web/art/standard/u3/README.md)), et ses
  effets sonores Standard, pour les effets que les deux jeux partagent
  (`web/src/audio/chip3.ts`).
- **La peinture de la boîte**, de Denis Loubet pour Origin Systems (1988) :
  l'illustration principale - le visuel de la bibliothèque Steam, l'écran de
  démarrage, la bannière ci-dessus (`art/`, `web/art/cover/`). Elle reste à
  ses ayants droit.
- **Les tuiles et images de donjon PC CGA** de l'aspect PC CGA
  (`web/public/graphics/cga-u5-tiles.png`, `pc-cga-u5-dungeon.png`) :
  celles d'Ultima V, dessinées par Origin Systems pour le mode CGA de la
  version MS-DOS (1988), lues dans son `TILES.4` par `npm run cga`
  (`web/tools/art/cga.ts`) et dans ses `DNG1-3.4`, `ITEMS.4` et `MON0-7.4` par
  `npm run cga-dungeon` (`web/tools/art/cgaDungeon.ts`). Elles restent à leurs
  ayants droit.
- **Les tuiles et images de donjon de l'Apple II** des aspects Apple Color,
  Apple //e et Apple //c (`web/public/graphics/apple2-u5-tiles.png`,
  `apple2-u5-mono.png`, `apple2-u5-dungeon.png`,
  `apple2-u5-dungeon-mono.png`) : celles d'Ultima V, dessinées par Origin
  Systems pour la version Apple II (1988), les tuiles lues sur sa disquette
  Program par `npm run apple2` (`web/tools/art/apple2.ts`), les murs et objets
  du donjon sur sa disquette Dungeon par `npm run apple2-dungeon`
  (`web/tools/art/apple2Dungeon.ts`). Ses disquettes ne contiennent aucune image
  des créatures errantes du donjon : celles-ci, ses deux passages étroits et
  un petit objet sont donc celles du PC, recolorées aux couleurs de l'Apple.
  Elles restent à leurs ayants droit.
- **Les tuiles et images de donjon du Commodore 64** de l'aspect C64
  (`web/public/graphics/c64-u5-tiles.png`, `c64-u5-dungeon.png`) : celles
  d'Ultima V, dessinées par Origin Systems pour la version Commodore 64 (1988),
  les tuiles lues sur sa première disquette par `npm run c64`
  (`web/tools/art/c64.ts`), les murs et objets du donjon sur la seconde par
  `npm run c64-dungeon` (`web/tools/art/c64Dungeon.ts`). Ses créatures errantes
  sont des sprites matériels pas encore décodés : celles-ci et ses deux
  passages étroits sont donc celles du PC, recolorées. Elles restent à leurs
  ayants droit.
- **Les tuiles et images de donjon du Sharp X68000** des deux aspects Sharp
  (`web/public/graphics/x68k-u5-tiles.png`, `x68k-u5-dungeon.png`) : celles
  d'Ultima V, dessinées par Infinity Co., Ltd. pour la sortie japonaise
  Sharp X68000 de Pony Canyon (1990). Les tuiles viennent des images qu'en
  donne l'[Ultima Codex](https://wiki.ultimacodex.com/wiki/Ultima_V_internal_formats),
  par `npm run x68k` (`web/tools/art/x68k.ts`) ; merci à devonsoft, qui les a
  mises le premier dans le jeu. Les murs, objets et créatures du donjon sont lus
  sur sa première disquette par `npm run x68k-dungeon`
  (`web/tools/art/x68kDungeon.ts`) ; elle n'a pas d'images de deux passages
  étroits, qui sont donc celles du PC, recolorées. Elles restent à leurs ayants
  droit.
- **LairWare**, et Leon McNeill, dont le portage Macintosh d'Ultima III et son
  code source ([beastie/ultima3](https://github.com/beastie/ultima3)), publié en
  2025, ont donné naissance au portage ultima3 - et donc, par lui, à celui-ci.
  Merci.
- **Les polices** de `web/public/fonts/` : IM Fell English (Igino Marini),
  Sixtyfour (les auteurs du Sixtyfour Project), UnifrakturMaguntia
  (j. 'mach' wust, d'après Peter Wiegel) et
  [Atkinson Hyperlegible Mono](https://fonts.google.com/specimen/Atkinson+Hyperlegible+Mono)
  (le Braille Institute of America, via Google Fonts), chacune sous licence SIL
  Open Font 1.1, dont le texte est à côté ;
  [OpenDyslexic](https://opendyslexic.org/) Mono (Abbie Gonzalez), sous licence
  Bitstream Vera et Creative Commons Attribution 3.0
  (`LICENSE-opendyslexicmono.txt`) ; et Britannian Runes II, dont l'auteur est
  inconnu et qui n'a pas de licence propre, trouvée grâce à
  [The Almighty Guru's Game Font Database](https://www.thealmightyguru.com/GameFonts/Series-Ultima.html)
  (`SOURCE-britannianrunes.txt`).
- **La musique** : celle de l'
  [Ultima 5 Upgrade](https://exodus.voyd.net/projects/ultima5/), du
  [Projet Exodus](https://exodus.voyd.net/), par Michael C. Maggio (Voyager
  Dragon) - ses arrangements de la partition Apple II et Commodore 128, composée
  pour Origin Systems ([sa source](https://bitbucket.org/mcmagi/ultima-exodus/)) ;
  voir [web/public/music/README.txt](web/public/music/README.txt). Les bandes-son
  du portage réorchestrent et réarrangent ces airs. Sa version Original est
  rendue avec **MuseScore General** (MIT) : FluidR3 de Frank Wen, FluidR3Mono
  de Michael Cowgill, adapté par S. Christian Collins, avec des instruments
  d'Ethan Winer et Michael Schorsch - ses mentions dans
  [MuseScore_General_License.md](web/public/music/MuseScore_General_License.md) ;
  rendue par [SpessaSynth](https://github.com/spessasus/spessasynth_core)
  (Apache-2.0), qui n'est pas livré.
- **u5d** ([wonst719/u5d](https://github.com/wonst719/u5d)), le code source
  rétro-ingénieré du jeu DOS, dont les routines inspirent les règles.

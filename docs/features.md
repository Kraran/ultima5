# Les nouveautés, en détail

Tout le jeu de 1988 est là : le titre et la création du personnage, les villes,
Britannia et l'Underworld, les conversations et les boutiques, le combat et
les 48 sorts, les donjons en vue subjective et leurs salles, les sanctuaires et
le Codex, Blackthorn, les Shadowlords, la mort et la fin.

Tout ce qui suit est nouveau, et tout est facultatif. Le [README](../README.md)
en donne la version courte ; ceci est la liste complète. La dernière section,
[Sous le capot](#sous-le-capot--comment-est-dessinée-linterface-améliorée), décrit comment l'interface Améliorée et l'aspect
Remastered sont dessinés.

- [Vos fichiers du jeu](#vos-fichiers-du-jeu)
- [Aspects et son](#aspects-et-son)
- [Création du personnage](#création-du-personnage)
- [Commandes et menus](#commandes-et-menus)
- [Conversation, ce que vous avez entendu](#conversation-ce-que-vous-avez-entendu)
- [Le panneau du groupe](#le-panneau-du-groupe)
- [Magie](#magie)
- [Donjons](#donjons)
- [Difficulté et options](#difficulté-et-options)
- [Journal, carte, aide, astuces et triches](#journal-carte-aide-astuces-et-triches)
- [Corrections du jeu de 1988](#corrections-du-jeu-de-1988)
- [Sauvegarde](#sauvegarde)
- [Sous le capot : comment est dessinée l'interface Améliorée](#sous-le-capot--comment-est-dessinée-linterface-améliorée)

## Vos fichiers du jeu

<img src="screens/game-files.jpg" alt="Le premier démarrage : Chercher les fichiers du jeu…, une zone de dépôt pour le dossier, ses fichiers ou un .zip, et les boutons Choisir un dossier… et Choisir des fichiers ou un .zip…" width="640">

- **Chercher les fichiers du jeu** : la première fois que le jeu démarre, il demande
  l'exemplaire d'Ultima V MS-DOS du joueur, et Chercher les fichiers du jeu… le
  cherche. L'appli bureau regarde à côté d'elle, dans le dossier personnel, et là où
  GOG et les lanceurs Linux installent les jeux (GOG Games, GOG Galaxy,
  `/Applications`, Heroic, Lutris et Wine), un dossier nommé comme `u5`, `Ultima 5` ou
  `Ultima V™.app` quelques niveaux plus bas ; sur macOS elle évite Bureau, Documents et
  Téléchargements, pour que le système ne pose aucune question. Le jeu web lit
  `gamedata/index.json` du site, une liste des noms de fichiers de `gamedata/` à côté de
  la page, et récupère chacun : une copie mise là par son hébergeur
  ([Héberger soi-même](advanced.md#héberger-soi-même)), ou, sur le serveur de
  développement, qui fabrique lui-même l'index, celle du développeur. Une copie dont
  chaque fichier fait partie des versions connues est installée aussitôt et le jeu
  démarre ; une copie modifiée ou incomplète est seulement nommée, pour que le joueur
  la dépose ou la choisisse s'il y tient. `?autoscan=true` dans l'adresse lance la
  recherche à l'ouverture de l'installeur.
- **La déposer ou la choisir** : le dossier, ses fichiers ou un `.zip` de ceux-ci
  peuvent être déposés sur la page ou choisis à la place, une copie modifiée comprise
  (le jeu dit ce qui diffère, et l'installe si on le lui dit). Sur Android, Choisir un
  dossier… ouvre le sélecteur de dossier propre au système, qui ne demande aucune
  permission de stockage.
- **Pas encore d'exemplaire ?** L'installeur renvoie vers l'Ultima 4+5+6 de GOG, qui le
  contient avec Ultima IV et VI (dans les applis bureau et Android, ouvert dans le
  navigateur du système).
- **À la manette** : l'installeur est un menu comme le reste du jeu. Une sélection
  commence sur Chercher les fichiers du jeu… (Choisir un dossier… sur Android) ; la
  croix, le stick gauche, les flèches ou W A S D la déplacent, A, Entrée ou Espace
  valident, et B ou Échap sortent de la question « Installer quand même / Choisir à
  nouveau ». La manette n'est lue que tant que l'installeur est affiché, si bien qu'une
  Steam Deck en mode Jeu ou une console Android arrive au jeu sans souris. (Un navigateur
  ne laisse ouvrir un sélecteur de fichiers que depuis une touche, un clic ou un toucher,
  si bien que là Choisir des fichiers ou un .zip… veut Entrée ou un toucher ; la recherche n'a
  besoin ni de l'un ni de l'autre.)
- **Gardés dans le stockage du jeu** : les fichiers sont copiés une fois et vérifiés à
  chaque démarrage ; Retirer les fichiers (Sauvegardes, dans le menu du titre) les oublie,
  et l'installeur revient au démarrage suivant.
- **Son propre écran de démarrage et son visuel Steam** : pendant le chargement, le jeu
  montre son illustration principale (l'ankh devant trois Shadowlords) à son propre 320
  sur 200. Ajoutée à Steam comme jeu hors Steam, l'appli bureau donne au premier
  lancement depuis ce raccourci à l'entrée de bibliothèque sa jaquette, sa bannière, son
  visuel héros et son logo : copiés dans le dossier de visuels de Steam pour ce raccourci,
  dans le compte qui l'a, jamais par-dessus un visuel déjà présent, une seule fois (un
  lancement ultérieur ne fait rien, jusqu'à ce qu'une mise à jour apporte un nouveau
  visuel : les images encore telles que le jeu les a mises sont alors remplacées, celles
  du joueur et celles qu'il a vidées laissées tranquilles). Le visuel héros garde ses
  figures à l'écart de la barre d'état de la Steam Deck, en haut. L'écran de démarrage et
  les images de la bibliothèque sont dessinés au grain du jeu, pixel pour pixel comme son
  écran : l'écran de démarrage et le visuel héros sur les 320 pixels de large propres au
  jeu, les capsules aussi grossières que leur lettrage le permet, avec les lignes de
  balayage du jeu, une par rangée de pixels (le logo, posé sur le visuel héros, sans ;
  l'icône lisse). Steam les montre à son prochain démarrage. Tout ce qui gêne - pas de
  Steam, un dossier où il n'a pas le droit d'écrire - est passé sans un mot.

## Aspects et son

- **Deux interfaces**, choisies dans Jeu (Interface). _Améliorée_ (celle par défaut) est
  l'écran propre au portage, à l'échelle du portage ultima3, avec ses commodités : le
  mouvement fluide, les aides au combat, le donjon plein écran et sa carte, les pancartes
  gravées, le panneau compact. _Rétro_ est l'écran de la version PC de 1988 et son jeu case
  par case. Les réglages d'avant sont repris : l'ancien aspect Moderne est Améliorée, PC
  (1988) est Rétro.
- **Un seul Son**, choisi dans Audio : la musique et ses effets ensemble. _Classique_ (par
  défaut), _Électronique_ et _Ambiance_ sont chacun une bande-son (plus bas) et une suite
  d'effets dans son son : un effet qui porte une note est écrit une fois et joué par les
  instruments propres à chaque bande-son, si bien qu'un combat gagné est celui de
  l'orchestre en Classique et celui des synthés en Électronique. _Upgrade (2001)_ est le
  MIDI de l'Upgrade avec le haut-parleur PC tel que le pilotait le jeu DOS - ce
  qu'entendaient les joueurs de l'Upgrade.
  - Les suites ont été réglées à l'oreille pour être faciles à écouter des heures : rien
    de strident (le clavecin, le luth et les chants de sanctuaire jouent leurs airs deux
    octaves sous la hauteur perçante du jeu DOS), et chaque effet vérifié contre la
    musique de sa bande-son, ni plus fort ni plus brillant que les règles ne le permettent
    (`web/tools/sfx/check.ts`). Les effets qu'un tour répète sont discrets et un peu
    différents à chaque fois, et la musique est baissée sous les longs.
  - La magie est du design sonore plutôt que de la musique, la même dans les trois :
    ni bonne ni mauvaise, comme un sort peut guérir ou blesser. Un sort est de l'air qui
    s'engouffre dans un _sub bloom_, une houle profonde de pression ; à partir du troisième
    cercle une _chambre_ y résonne, les résonances d'une salle de pierre, plus forte à
    chaque cercle ; à partir du sixième, des _murmures_, un souffle à travers les voyelles
    d'une voix ; et le huitième est tout cela à la fois. Le sort raté, la magie défaite,
    une invocation, le Sceptre, un artefact, la moongate, la lumière du guérisseur et le
    sommeil sont faits des mêmes.
  - Là où le jeu DOS était muet, ou qu'un même son servait à deux choses, les suites ont
    les leurs : une torche allumée, une échelle montée ou descendue, un cheval monté et
    ses sabots, la mort d'un membre (une voix d'homme et une de femme) et celle du groupe,
    un combat commencé, la piqûre d'un cactus, un champ de feu, une porte ouverte, les
    gardes appelés, un champ électrique, la voix du Codex, le coup et le sort propres d'un
    monstre, et un léger toucher quand on sort d'un menu. Quand l'apparition du vieil homme
    vient à un camp, c'est sur l'ouverture de l'air de son château, Rule Britannia en fa
    mineur, finissant en fa majeur.
  - Une cascade s'entend comme l'eau, sans cesse : un doux grondement avec le babil de ses
    bulles dessous, qui enfle et s'apaise de lui-même et jamais sur un temps, montant à
    mesure que le groupe approche et plus fort plus il est près, mourant à mesure qu'il
    s'éloigne ; elle ne baisse jamais la musique, pas plus qu'une fontaine.
- **Une table de mixage** : **Audio** (dans le menu Pause, et dans Réglages au titre)
  contient le Son, le Volume musique et le Volume effets, chaque volume Coupé ou de 10 % à
  100 %, réglé et entendu à mesure qu'on tourne. Les réglages d'avant sont repris : la
  bande-son choisie devient le Son, musique coupée vaut aucun, effets coupés vaut aucun. Le
  menu Pause, Audio et Réglages mettent la musique en pause là où elle est - elle reprend de
  là ensuite - sauf aux lignes Son et Volume musique, où elle joue tant que la barre y est,
  chaque Son entendu à mesure qu'on le choisit ; les clics propres des menus s'entendent à
  mesure qu'ils sont faits.
- **Neuf aspects** (Apparence, Look), un seul choix pour l'une ou l'autre interface, comme le
  portage ultima3 a ses jeux. Un aspect est l'Ultima V d'une machine tel qu'on y jouait : ses
  tuiles, ses images de donjon en vue subjective et le cadre de son écran ensemble.
  - _Remastered_ (par défaut ; Améliorée seulement) : les terres, silhouettes et mobilier
    propres au jeu de 1988, tirés des tuiles du joueur à l'exécution, détachés de leur fond,
    retravaillés dans la palette Standard, et redessinés là où l'original était une tache
    (gravats, ossements, bastingage de navire), chaque personne et créature avec un fin trait
    sombre autour pour se voir sur un terrain chargé. Les chemins et bords de terre gardent
    les mouchetures de l'original ; les rivages sont dessinés d'après la carte sur la grille
    de l'EGA, avec une frange de sable le long de toute côte d'herbe, de tout lac et de toute
    berge de rivière. Les villes et bâtiments sont ceux de l'écran Amélioré. Son donjon est
    fait des propres images du PC aux couleurs du couloir (plus bas), et son cadre est le
    cuivré, teinté selon l'endroit où se trouve le groupe.
  - _PC EGA_ : exactement le jeu PC de 1988, tiré des fichiers du joueur : ses tuiles, chacune
    entière sur noir comme l'EGA les dessinait, avec le groupe dans le monde sous la forme de
    l'icône unique de 1988 ; son donjon ; son cadre bleu.
  - _PC CGA_ : le jeu PC de 1988 pour une carte CGA, en cyan, magenta et blanc sur noir de la
    CGA : les dessins de l'EGA recolorés à la main, tuile par tuile et image par image. Les
    tuiles viennent du `TILES.4` du jeu (`npm run cga`), le donjon de ses `DNG1-3.4`,
    `ITEMS.4` et `MON0-7.4` (`npm run cga-dungeon`), chaque pièce la sienne ; les deux sont
    livrés avec la page, si bien qu'aucune copie n'a besoin de ces fichiers.
  - _Apple Color_ : les propres tuiles Apple II d'Ultima V, les 512, dans les six couleurs de
    l'Apple II, chaque tuile entière sur noir comme l'Apple la dessinait. Le jeu a d'abord été
    dessiné pour l'Apple II, ses tuiles PC ensuite ; les tuiles viennent de la disquette
    Program de la version Apple (`npm run apple2`), les murs et objets du donjon de sa
    disquette Dungeon (`npm run apple2-dungeon`), chacun à la taille propre à l'Apple, et tout
    est livré avec la page, si bien que le jeu PC est tout ce qu'il faut à un joueur. Ses
    disquettes n'ont pas d'images des créatures errantes du donjon : celles-ci, ses deux
    passages étroits et un petit objet sont ceux du PC, recolorés aux couleurs de l'Apple.
  - _Apple //e_ et _Apple //c_ : la même chose sur un moniteur monochrome, chaque point
    allumé net et seul, vert (celui du //e) ou blanc (celui du //c).
  - _Sharp Shukumei_ et _Sharp Senshi_ : les tuiles de la version japonaise Sharp X68000
    (1990), nommées d'après les moitiés de son titre, _Ultima V: Shukumei no Senshi_
    (« Warriors of Destiny ») - Shukumei dans des couleurs plus douces, Senshi dans les huit
    du X68000 lui-même, telles que ses disquettes les ont. Au double du détail du PC, ses
    gens et créatures se dressant sur la terre comme le X68000 les dessinait
    (`npm run x68k`, d'après les images qu'en donne l'Ultima Codex), et son propre donjon,
    redessiné pour elle : cavernes de roche, une mine boisée et de la brique grise, ses
    objets et créatures en couleur, au double de la taille du PC (`npm run x68k-dungeon`, de
    sa première disquette). Elle n'a pas d'images de deux passages étroits : ce sont ceux du
    PC, recolorés dans ses couleurs.
  - _C64_ : les tuiles de la version Commodore 64, dans ses couleurs, chacune entière sur noir
    (`npm run c64`, de sa première disquette), et les murs et objets de son donjon, des lignes
    bleu clair sur noir, à sa propre taille (`npm run c64-dungeon`, de sa seconde). Ses
    créatures errantes sont des sprites matériels pas encore décodés : celles-ci et ses deux
    passages étroits sont ceux du PC, recolorés.

  Chaque jeu est les 512 tuiles du PC dans l'ordre du PC ; _Tous les jeux, côte à côte_ de la
  page des tuiles montre chaque tuile dans les huit, et la page des donjons le couloir de
  chaque jeu. L'eau coule, les flammes vacillent et (dans les jeux Apple et PC CGA) les
  drapeaux flottent comme sur le PC. Chaque aspect sauf Remastered a le cadre plat propre à sa
  machine, dans l'une ou l'autre interface ; Rétro a tous les aspects sauf Remastered, qui est
  dessiné pour l'écran Amélioré seul - passer à Rétro sur Remastered demande d'abord, puis
  prend PC EGA, l'aspect dont il est tiré. Les réglages d'avant sont repris : un joueur sur
  l'aspect PC (1988) garde les tuiles qu'il avait, et l'ancien réglage Contours a disparu, les
  silhouettes de Remastered étant toujours cernées.

- **Les effets n'arrêtent pas le jeu.** Un effet joue et le jeu continue, comme ceux du portage
  ultima3. Le jeu DOS restait figé tant que son haut-parleur sonnait (un sort du premier cercle
  tenait la vue clignotante près de deux secondes) ; désormais un sort clignote un dixième de
  seconde, et un coup est l'éclat de ce portage qui grandit sur la cible, rouge pour un coup ou
  un projectile et bleu pour la magie. Seul un son qui est lui-même le rythme (un air joué note
  par note, le tourbillon, le tremblement de terre) est attendu jusqu'au bout.
- **Le groupe à pied** est dessiné comme ses membres, teintés selon leur état : dans Britannia
  et l'Underworld, le premier membre vivant seul, qui marche (avec tout aspect sauf Remastered,
  l'icône unique du groupe de 1988) ; dans une ville, une file d'au plus quatre sur les cases
  que le chef a parcourues : l'Avatar en tête (ou, là où l'Avatar est mort ou endormi, le
  premier éveillé), puis jusqu'à trois autres éveillés, les empoisonnés choisis d'abord,
  marchant dans l'ordre du groupe. Dans l'interface Améliorée les silhouettes se déplacent au
  rythme d'un XT de 1988, la moitié de celui de Rétro, qui garde celui d'un AT.
- **Les runes se lisent pour vous.** Une pancarte, la parole runique, la lecture du sextant et
  le reste sont imprimés en runes, et au bout d'une seconde chaque rune cède la place à son
  anglais, en une vague sur ce qui était imprimé ; une touche l'achève aussitôt. Relues, les
  runes redeviennent des runes. Un mot dit en runes se lit bleu s'il est bon (un mantra),
  rouge s'il est mauvais (le Mot ou le nom d'un donjon) et gris sinon. Une pancarte sur le mur
  d'un donjon est gravée en rouge sombre dans une plaque boulonnée sur la pierre, plutôt
  qu'imprimée sur la plaque blanche de 1988, et son anglais est taillé dans le lettrage propre
  à l'interface Améliorée, assez gras pour se lire contre la plaque, une fois et demie plus
  grand que ne l'imprimait 1988, ses lignes coupées entre les mots là où elles sortiraient du
  mur. Elle reste en runes jusqu'à ce que le groupe la lise - en marchant dessus, ou Lire la
  pancarte - puis cède la place à son anglais dans la même vague, une touche tenue contre elle
  la laissant courir, et redevient des runes dès que le groupe s'est écarté. Sans la lumière
  du groupe, une pancarte ne se voit pas. Dans l'interface Rétro, les runes d'une pancarte sont
  claires sur une boîte noire de quelques pixels plus grande qu'elles tout autour (celles de
  1988 étaient sombres sur une plaque blanche, bord à bord), dans la propre lumière de
  l'aspect - le vert du //e.
- **Les pages d'histoire** (l'introduction, la gitane, la fin) se lisent un paragraphe à la
  fois, dans le lettrage propre au jeu à une taille faite pour la lecture, leurs mots toujours
  lus dans les fichiers du joueur. Chaque paragraphe est posé un peu plus bas sur la page que le
  précédent, pour que l'œil descende la page au lieu de remonter en haut ; un paragraphe trop
  long pour la place est coupé en parts égales à ses phrases, et quelques longs sont coupés là où
  le récit tourne. La première lettre d'une page est une lettrine de deux lignes, en cuivre. Le
  portrait d'Iolo reste immobile en haut à droite pendant son récit, là où 1988 le faisait aller
  de coin en coin, et le trait du Shadowlord frappe Shamino à l'instant où cette phrase est lue.
  Là où les mots d'une page ne vont pas un paragraphe à la fois, ils sont composés d'un seul bloc
  dans une police de livre. L'interface Rétro garde les pages de 1988 telles qu'elles étaient.
- **Musique.** Le jeu DOS n'en avait pas ; l'Ultima V Upgrade (The Exodus Project, 2001) lui a
  donné les airs des versions Apple II et Commodore 128 en MIDI, et ils jouent là où l'Upgrade les
  joue, lus d'après son pilote et ses patches (`web/src/game/music.ts`). Ses seize airs, et Towns
  d'Ultima IV pendant qu'on crée le personnage (comme le portage Ultima IV le joue chez la gitane,
  d'après l'Ultima IV Upgrade), viennent en quatre bandes-son, choisies dans Audio (Son) :
  - **Classique** (par défaut) : les airs arrangés à neuf pour un orchestre à cordes, un orchestre
    complet, un consort de la Renaissance, un groupe celtique et un piano à pédale ;
  - **Électronique** : synthés analogiques, boîte à rythmes et piano synthétique - dans l'esprit de
    la partition de Stranger Things, de New Order et The Cure des années 80, et de Tron: Legacy ;
  - **Ambiance** : les mêmes notes en voix synthétisées douces - nappes, cloches vitreuses,
    maillets, basse ronde, vents soufflés (`web/src/audio/remaster.ts` ; appelée Remastered dans le
    code) ;
  - **Upgrade (2001)** : les arrangements General MIDI de l'Upgrade sur instruments échantillonnés,
    comme les jouait une carte à table d'ondes (MuseScore General ; appelée Original dans le code).

  Électronique et Classique ont été choisies air par air et lieu par lieu
  (`web/src/audio/soundtracks.ts`) : un air entendu sans cesse - le monde, un combat, une ville - a
  plusieurs arrangements, l'un tiré au hasard à chaque démarrage, jamais celui qu'il a joué la
  dernière fois, et d'autres plus doux, adoucis là où l'oreille est la plus sensible ; le titre, un
  sanctuaire et les deux récits ont les leurs ; celui de Britannia change au crépuscule et à l'aube,
  plus sombre la nuit ; le château de Blackthorn est inquiétant. Les deux airs entendus une fois -
  les retrouvailles et la proclamation - se reposent cinq secondes avant de revenir, et Joyous
  Reunion est réécrit à partir de l'air propre de Lord British (celui de l'Upgrade faisait écho à la
  Marche nuptiale). Tous sont générés en fichiers avant la construction du jeu (`npm run music` :
  tools/music/), chacun une boucle sans raccord, réglée à un seul volume, en Opus à 48 kbit/s ; un
  air est récupéré la première fois qu'il joue et gardé, et un changement d'air se fond
  progressivement. Là où un fichier est introuvable, un autre de l'air joue, puis celui d'Ambiance,
  puis celui de l'Upgrade. Un air pas encore entendu en ligne est silencieux hors ligne sur le web
  (les applis les portent tous) ; un air généré de nouveau est un nouveau fichier, si bien qu'un
  joueur ne garde jamais l'ancien.

## Création du personnage

<img src="screens/mirror.jpg" alt="Le miroir de la chambre : Apparence - allure, peau, cheveux, habits et liseré, chacun choisi à gauche et à droite - avec l'Avatar montré en grand à côté et dans la pièce en dessous" width="640">

- **Le nom** commence par l'un des noms propres au portage, la barre sur « Suggérer un nom » ;
  A en tire un autre. Tapez le vôtre, ou Continuez avec celui affiché. Recommencer quand une
  partie est sauvegardée prévient que son Avatar, nommément, est perdu. La musique du titre
  continue pendant qu'on crée le personnage, et ses flammes vacillent derrière les questions.
- **« Comment doit-on vous appeler ? »** Dame ou Messire, là où l'original demandait « Art thou
  Male or Female? ». Elle ne faisait que choisir les mots dont on s'adresse à l'Avatar (plus une
  réplique de mort et le symbole de l'écran des stats), si bien que la question dit désormais ce
  qu'elle fait. C'est une boîte à part : rien n'est choisi tant qu'on n'a pas appuyé à gauche ou à
  droite, et B revient au nom.
- **Créer son propre Avatar** (interface Améliorée, aspect Remastered) : onze allures (paladin -
  l'Avatar tel que 1988 le dessinait, et celle par défaut - mage, barde, bouffon, berger, druide,
  rétameur, chevalier, rôdeur, robes, guerrier - le même jeu que le portage d'Ultima IV, chacune
  faite d'après les silhouettes de votre propre copie), huit teintes de peau, huit couleurs de
  cheveux et douze nuances, blanc, gris et noir pour les habits et leur liseré, choisis dans la
  chambre de la première scène du titre devant son miroir, qui vous reflète, et montrés en grand
  au-dessus, dehors dans le monde : un coin de Britannia poussé derrière le menu, l'Avatar sur
  son herbe. Chaque couleur peut rester à sa valeur par défaut. Avec une couleur de cheveux, le
  heaume du paladin et le chapeau du barde deviennent des cheveux et la capuche du bouffon des
  tresses (les clochettes gardées) ; sans elle, la capuche prend la teinte des habits. Le mage
  d'une Dame n'a pas de barbe, et le bâton du mage prend la couleur du liseré avec la ceinture.
  Sur Copier l'apparence, la silhouette reste immobile, gauche et droite choisissent quelle étape
  de sa marche, et A la met dans le presse-papiers en PNG, fond transparent (là où le navigateur
  le permet ; sinon la ligne dit qu'elle ne peut pas copier). B revient à l'adresse. Changez-la
  plus tard à n'importe quel miroir d'une ville ou d'un château : regardez-le ou marchez dedans
  (avec plus que l'Avatar dans le groupe, il demande d'abord quel reflet). Les autres aspects et
  l'interface Rétro dessinent l'Avatar d'origine et gardent votre choix pour quand vous
  reviendrez. Les gens de Sosaria partagent une seule peau brun clair en Remastered. Avec
  l'aspect Remastered les scènes du titre montrent l'Avatar de la partie sauvegardée tel que
  créé, s'éveillant dans la chambre de la première scène là où 1988 avait un berger, le miroir
  le lui rendant.
- **L'apparence des compagnons** (interface Améliorée, aspect Remastered) : chacun des quatorze qui
  peuvent se joindre au groupe a ses propres couleurs, là où 1988 dessinait tous les bardes
  pareils - les huit d'Ultima IV dans la couleur de la vertu que chacun incarnait (l'Honnêteté de
  Mariah bleue, la Compassion d'Iolo jaune, la Vaillance de Geoffrey rouge, la Justice de Jaana
  verte, le Sacrifice de Julia orange, l'Honneur de Dupre pourpre, la Spiritualité de Shamino
  blanche, l'Humilité de Katrina noire), les six venus depuis selon l'endroit où on les trouve ou
  ce qu'ils sont ; et chacun une teinte de peau. Les huit d'Ultima IV commencent sous l'allure de
  leur classe là-bas, comme dans le portage d'Ultima IV : Mariah le mage, Iolo le barde, Geoffrey
  le guerrier, Jaana le druide, Julia le rétameur, Dupre le paladin, Shamino le rôdeur, Katrina le
  berger ; les six venus depuis sous l'allure de leur métier. Les cheveux se voient là où la tête
  de l'allure est nue (celle du mage, celle du berger) ; heaumes, capuches et chapeaux sont
  gardés. Ils sont ainsi dessinés dans le groupe, en combat, et là où chacun attend dans sa ville
  de se joindre à vous, et une femme qui marche en mage (Mariah) n'a pas de barbe. À un miroir,
  choisissez l'un du groupe pour changer son allure, sa peau, ses cheveux et ses couleurs,
  gardés avec la partie sauvegardée : l'allure peut être l'une des onze de l'Avatar, ou celle de
  son métier (« Du métier ») - un guerrier à l'arc en rôdeur, par exemple. Leur métier et leur
  sexe restent les leurs ; seule leur apparence change. L'armure de plates grise du guerrier
  prend sa couleur comme le ferait un émail, le bouclier celle du liseré.
- **Votre aventure** : Moderne, Classique (comme en 1988) ou Récit, les règles (voir Difficulté et
  options), changées ensuite dans Jeu.
- **Les questions de la gitane** se répondent à l'écran, dans le lettrage propre au jeu : la question
  entre les deux braseros, sur un panneau sombre au-dessus de l'Avatar, s'interrompant (« ...dost
  thou... ») là où elle se prolonge dans ses réponses ; chaque réponse centrée sous le brasero de sa
  vertu, sur autant de lignes qu'il lui en faut ; la croix mène l'Avatar d'entre les vasques à l'une
  d'elles, son feu s'agitant et sa réponse devenant blanche, et A (ou Entrée, ou Z) la prend.
  L'interface Rétro garde les pages de 1988 et leurs A et B.

## Commandes et menus

<img src="screens/command-menu.jpg" alt="Le menu des commandes encadré en bas de la vue à côté d'un garde, le groupe en vue au-dessus : Parler d'abord, puis Lancer (Soin), Regarder, Lancer, Utiliser objet, Équiper, Stats et Mélanger réactifs, une flèche disant qu'il défile vers le reste" width="640">

- **Saisie** : Manette, la façon dont le jeu démarre, lit le clavier comme une manette - W A S D ou
  les flèches marchent ; Entrée ou Z est A ; Espace, Échap, X ou B est B ; Q, / ou C est X ; E, le
  point, V ou Y est Y - et tout s'atteint par les menus, qui prennent les mêmes touches. Ces
  touches sont lues selon leur place sur le clavier, non selon ce qui est imprimé dessus, si bien
  que chaque disposition a le même groupe sous la main gauche : sur un clavier AZERTY français Z Q
  S D marchent et W est A (ticket #98), et changer de disposition en cours de partie ne change
  rien. Le réglage **Clavier** (Jeu, à côté de Saisie : Auto, QWERTY ou AZERTY) nomme les touches
  comme le clavier les imprime - dans la page clavier de l'Aide et les notes des réglages - Auto
  interrogeant le navigateur là où il sait répondre (Chrome, Edge, l'appli bureau ; de nouveau à
  chaque retour de la fenêtre) et prenant les noms américains là où il ne le sait pas (Firefox,
  Safari, téléphones). Classique redonne à chaque commande une lettre, comme en 1988, lue telle que
  les touches l'impriment. Les mots et les noms se tapent en lettres dans les deux cas, et Y et N
  répondent à une question oui-non dans les deux cas, quelle que soit la disposition. Sans lettres
  affichées, les commandes que 1988 épelait à sa façon se lisent clairement : Grimper (Klimb), Stats
  (Ztats), Crocheter (Jimmy), et Descendre, ou Débarquer d'un navire (X-it) ; Classique garde les
  noms de 1988. Les lignes qui dépensent torches, gemmes et clés disent combien le groupe en a -
  Allumer torche (x3), Voir une gemme (x5), Crocheter (x8) - dans les deux ; sans aucune, la ligne
  est grisée et n'indique pas de compte.

  ![Le clavier comme manette](controls.svg)

- **La croix, A et B suffisent pour jouer**, comme dans le portage ultima3 : A là où se tient le
  groupe ouvre les commandes, B en sort, et une question n'est jamais l'attente d'un bouton que le
  joueur doit connaître mais une boîte où choisir : Oui et Non ; les marchandises d'un marchand
  (« A...Ginseng ») ou les choix qu'une question nomme en toutes lettres (« Mutton, Ale or
  Rations? »), relus de ce qui vient d'être dit - les soins d'un guérisseur avec leurs prix
  (« Soin (55 po) », gratuits avec la Lumière à Minoc), les réactifs d'un apothicaire et les clés,
  gemmes et torches d'une guilde, chacun avec sa fiche au-dessus du groupe tant que la barre est
  dessus (combien en main, la taille et le prix d'un lot en dessous, puis à quoi cela sert) ; un
  nombre réglé dans une boîte, de un en un en haut et en bas et de dix en dix à gauche et à droite ;
  monter ou descendre une échelle ; les sorts qu'on mélange ; une ligne Mélanger sous les réactifs.
  Parler, Ouvrir et Crocheter depuis le menu ne demandent pas la direction quand un seul côté du
  groupe a quelqu'un ou quelque chose sur quoi agir. « Quelle direction ? » et « Viser » se tiennent
  sur la bordure tant qu'une direction ou le viseur est attendu. Sur la carte du monde et à pied
  dans une ville, deux directions voisines tenues sur la croix (haut et droite, par exemple) se
  jouent tour à tour au rythme du réglage Répétition, comme deux flèches tenues sur un clavier : une
  quasi-diagonale, sans avoir à balancer la croix. Sur un navire, dont le virement dépense le
  mouvement, elles vont deux par deux - virer, puis naviguer - à la croix comme au clavier, les
  flèches ou (en saisie Manette) W, A, S et D. Une manette perdue - disparue de la liste du
  navigateur, comme une manette qui lâche le Bluetooth - lâche ce qu'elle tenait, et une bannière en
  haut le dit (« Manette perdue : reconnectez-la, ou éteignez-la et rallumez-la »), le jeu
  continuant ; dès qu'on en rejoue une, elle dit qu'elle est connectée, et l'appui qui l'a ramenée
  compte. Une manette qui se fige avec une direction tenue alors que le navigateur la liste encore ne
  se distingue pas d'une direction vraiment tenue, si bien que n'importe quelle touche du clavier, ou
  un toucher ou un clic, arrête la répétition de ce que la manette tient jusqu'à ce qu'on la lâche et
  la presse de nouveau (une touche au même instant qu'un appui sur la manette, comme les dispositions
  de manette de Steam peuvent en envoyer, est prise pour cet appui).
- **Un clavecin a un clavier.** Jouer (à côté de lui, de n'importe quel côté) ou marcher dedans ouvre
  neuf touches dans une boîte au-dessus de la carte : gauche et droite se déplacent le long, A joue la
  touche, B se lève, et les chiffres 1 à 9 jouent aussi leurs touches. Le numéro de chaque note monte
  de sa touche et s'efface ; la musique est en pause tant que le clavier est ouvert. Joué en entier
  dans la chambre de Lord British, l'air ferme le clavier et le mur s'efface. En 1988 l'air était
  imprimé dans le Book of Lore ; ici, une fois la leçon de Lord Kenneth de Greyhaven dans le journal,
  un point doré marque la touche suivante de l'air au clavecin de Lord British, jusqu'à ce que la
  voie soit ouverte ou la Boîte en santal obtenue. Assis à un clavecin, les chiffres jouent toujours
  des notes, comme en 1988.

  <img src="screens/harpsichord.jpg" alt="Le clavier du clavecin dans une boîte au-dessus de la chambre de Lord British : neuf touches, celle qu'on vient de jouer allumée, son numéro qui monte, et un point doré sur la touche suivante de l'air" width="640">

- **Chaque bouton ne signifie qu'une chose partout.** A (ou Tab) ouvre un menu de commandes avec ce qui
  est à portée en premier, et choisit ; B passe ou sort - la réponse « aucun » à toute question - et
  une commande abandonnée ne dépense aucun tour. Tenu à l'invite de commande (hors combat), B passe
  encore et encore au rythme du réglage Répétition, comme Espace tenu - et de même les touches qui
  sont B en saisie Manette (Espace, X, B) ; nulle part ailleurs il ne se répète. X (Q ou C au clavier ;
  le X du clavier est B) attaque : en combat, avec Attaque éclair, l'ennemi marqué à portée (LB et RB,
  ou [ et ], en choisissent un autre) ; à bord d'une frégate il tire la bordée, et à côté du canon
  d'un château, le canon. Y lance un sort, la liste des sorts s'ouvrant en combat sur le dernier sort
  du lanceur, et là où l'on tape des mots c'est le sélecteur de lettres - où X efface une lettre et Y
  change la casse d'un nom, sa rangée abc sous Espace, un appui vers le bas plus loin. À un viseur, le
  bouton qui l'a commencé le lâche, comme A. Dans un donjon, le stick droit tourne le groupe à gauche
  ou à droite sur place. Start ou Select (ou le bouton pause du pavé tactile, ou Échap à l'invite de
  commande) ouvre le menu Pause partout où le jeu attend, et le jeu reprend où il en était. Un appui
  sur une manette ou le pavé tactile met le jeu en mode manette, et un bouton tenu ne se répète pas en
  un second tour. Chaque manette connectée est surveillée - les commandes propres d'une Steam Deck et
  une manette externe, ou une manette sur un boîtier TV à côté de sa télécommande - et celle avec
  laquelle on a joué en dernier est lue, si bien que peu importe laquelle le système liste en
  premier, et une manette que le système continue de lister après qu'elle a cessé de répondre, un
  bouton coincé, ne retient rien. Seule la fenêtre qui a le focus lit la manette : avec le jeu ouvert
  dans un navigateur et l'appli bureau à la fois, un appui ne déplace que celui qui est devant.
- **Le menu des commandes** liste d'abord ce que les alentours appellent, nomme l'arme en main
  (« Attaquer (Arc) », ou « Attaquer (sans flèches) » pour un arc sans rien à tirer) et la met en tête
  quand elle porte, grise ce dont le groupe n'a pas les moyens - pas de mélange à lancer, pas de
  torche, pas de gemme, pas de clé - et omet ce qui n'a pas de sens là où il se tient. Les sorts que
  le moment appelle sont chacun une ligne du menu, lancés sans autre question quand quelqu'un le peut :
  un soin tant que quelqu'un est blessé, un antidote tant que quelqu'un est empoisonné, une lumière
  dans le noir. Fouiller n'est proposé, en tête du menu, que s'il reste quelque chose à trouver à côté
  du groupe ou sous ses pieds ; il demande la direction - la croix pour à côté, A la case du groupe, B
  aucune - et là où quelque chose est caché sous les pieds (l'Épée de verre dans son cercle de pics), et
  rien à côté, il y fouille aussitôt, sans demander. Allumer torche vient en tête quand un donjon est
  sombre. Ce qui appartient à autrui, et coûte du karma à prendre, le menu le nomme Voler : les
  récoltes et une bouchée dans une assiette (Prendre), et Voler dans coffre pour un coffre d'une ville,
  d'un château, d'un donjon-forteresse ou d'une demeure (Ouvrir) - les mêmes commandes, le mot seul
  renseignant le joueur. À bord d'une frégate il met en tête les voiles - Hisser voiles, ou Ferler
  voiles tant qu'elles sont hissées (Crier) - puis les façons de quitter le bord : Débarquer avec la
  terre à côté du navire ; en mer Mettre esquif, compté (« (x2) ») et grisé à zéro, et Prendre le
  tapis quand le groupe en possède un, même s'il y a des esquifs. Sous voiles toute sortie est grisée,
  car X-it ne dirait que « Sous voiles ! ». Il est encadré en bas de la vue, comme les choix d'une
  conversation, pour que le groupe reste en vue au-dessus, et défile de huit lignes en huit ; en combat
  il passe en haut quand celui dont c'est le tour se tient bas sur le terrain. Les sorts à lancer, les
  objets à utiliser et la liste d'Équiper se placent de même. Toute autre liste trop longue pour se
  montrer entière (une liste du menu Pause, les réponses d'une boîte) a une flèche grise à sa droite
  sur la ligne au-dessus de ses lignes quand il y en a plus au-dessus, et sur la ligne en dessous quand
  il y en a plus en dessous, si bien qu'aucune ligne n'est coupée pour elles. Prendre est proposé pour
  une chose qui gît là où se tient le groupe - un éclat où l'on s'est Téléporté, le tapis laissé là - et
  A à son « Quelle direction, ou ici ? » la ramasse depuis la case marquée. Les commandes tapées sont
  inchangées.
- **Marcher dans une chose fait ce qu'il y a à en faire**, et « Bloqué ! » est réservé aux murs et à
  l'eau : l'or et les autres choses qui traînent sont pris, un cadavre est fouillé, un coffre est
  fouillé puis, au heurt suivant, ouvert - ou, si la fouille a trouvé un piège, d'abord déverrouillé
  avec An Sanct si quelqu'un peut le lancer, sinon crocheté avec une clé, sinon ouvert tel quel ; un
  badge dans le coin du coffre montre ce qu'a dit la fouille (un « ! » rouge pour un piège, une coche
  verte pour aucun, une coche bleue une fois désamorcé). Dans une ville, où en ouvrir un coûte du karma,
  on ne fait que le regarder, comme une table dressée de mets. Un tonneau ou un coffre de pied est
  fouillé puis poussé, une bibliothèque fouillée, une plante en pot ou un canon poussé, rochers et
  clôtures escaladés (en combat les rochers que laisse une gargouille tombée, à cheval ou non), un mur
  avec une entaille regardé puis fouillé, les murs étranges d'un combat dissous avec le Sceptre, une
  porte dans la salle d'un combat ouverte (une verrouillée crochetée, s'il y a une clé), un mur avec
  une entaille dans la salle d'un combat fouillé (celui qu'un déclencheur fait surgir - le piège de
  Wrong), le mur qui porte le déclencheur d'une salle poussé (il ouvre une voie secrète), et un puits,
  une fontaine, une horloge, une pancarte (de l'une ou l'autre des deux cases d'une boutique) ou un
  miroir regardés. Une montagne que le grappin escalade, abordée à pied, demande « Confirmer
  l'escalade ? » et s'escalade au heurt suivant - dans la même montagne, depuis la même case, ce tour
  ou le suivant - puisqu'une chute fait mal (depuis des montagnes où le groupe se tient déjà, il
  continue de grimper sans demander) ; à cheval, en vol ou en navire, « Bloqué » dit pourquoi
  (« Bloqué - descendez ! », « Bloqué - hors du tapis ! », « Bloqué - allez à terre ! »). Ceux qui
  tombent en grimpant, et les empoisonnés en fin de tour, sont blessés ensemble sous un seul éclair et
  un seul coup, là où 1988 faisait clignoter chacun à son tour - et le jeu continue pendant ce temps,
  si bien que le pas suivant se fait aussitôt. Une commande déclenchée par un heurt est faite par
  celui à qui elle convient : un coffre fouillé par le plus malin, crocheté par le plus adroit et ouvert
  par le plus robuste. Tant que des ennemis sont près (un monstre à moins de cinq cases, ou en combat un
  encore debout), rien de ce qui traîne n'est pris, fouillé, ouvert ni poussé à un heurt, et le heurt le
  dit - « Impossible de fouiller avec des ennemis près ! », ou pousser, prendre, ouvrir - plutôt que
  « Bloqué ! », que dit un mur ; les commandes elles-mêmes le font toujours. En combat un corps, et
  avec les règles Récit et Moderne le butin, est alors enjambé. Pousser vient en tête du menu des
  commandes à côté d'un meuble qui bouge, ou d'un mur déclencheur de salle. Sur le terrain d'un combat,
  le corps d'un membre tombé est dessiné par-dessus le butin, le butin par-dessus le cadavre d'un ennemi
  abattu, et celui qui s'y tient par-dessus tout.
- **Le journal replie un mouvement refait.** Un pas qui imprime ce que le précédent a imprimé est
  compté sur la ligne déjà là - « Nord (x6) », et dessous « Bloqué ! (x6) » - au lieu de défiler dans le
  journal ; un tour passé de nouveau se replie de même, « Passer (x3) ». Une marche en diagonale, deux
  directions tour à tour, se replie en une ligne pour chacune : « Nord (x3) » au-dessus de « Est (x3) ».
  Une ligne trop longue pour porter son compte est coupée à son dernier mot entier qui tient (« Lent
  (x2) » pour « Progression lente ! »). Tout le reste redit est redit en entier.
- **Quelqu'un sur le passage s'écarte.** Dans une localité, l'un de ses habitants qui flâne (pas un
  poste fixe, endormi, en chemin vers quelque part, qui s'écarte ou hostile, ni une créature, un cheval
  ou un démon), à côté du groupe à deux Passer de suite, fait un pas au second vers une case qui n'est
  pas à côté du groupe - dans sa flânerie habituelle quand il le peut, sinon juste au-delà, et revient
  de son plein gré - ou reste là où il n'a nulle part où aller. Sous tous les réglages de règles : cela
  ne change rien au jeu que l'attente.
- **En combat**, marcher dans un ennemi le frappe de tout ce qui frappe - un heaume à pointes et l'arme
  de chaque main - sans demander où : cet ennemi tant qu'il est debout, puis l'ennemi le plus proche
  que le coup atteint. Marcher dans un ami frappe au-delà, le premier ennemi le long de cette ligne
  qu'une arme atteint. Attaquer depuis le menu demande toujours chaque main ; X est Attaquer en combat.
  Le dernier sort d'un lanceur tient la tête de son menu, et Ztats ne dépense aucun tour. Un combat
  gagné se quitte par Quitter combat, en tête du menu, et B ne s'éloigne pas d'un terrain où il reste
  du trésor.
- **Piller et partir**, en tête du menu, au-dessus de Quitter combat, une fois un combat gagné : chaque
  coffre est fouillé par le plus malin, un piégé déverrouillé avec An Sanct ou sinon crocheté une fois
  par le plus adroit, et ouvert par quelqu'un qu'un piège ne peut tuer ; tout ce qui traîne est
  ramassé, et le groupe part. Un coffre que personne ne peut ouvrir sans risque est laissé, et le
  groupe reste et le dit. Aucun tour n'est dépensé. Quel que soit le nombre de coffres, c'est dit une
  fois, d'un bloc - qui a fouillé et ouvert, un piège déclenché, et une ligne de tout ce qui a été pris
  (« Pris : 312 or, 2 potions : Soin, Armure de cuir ») - plutôt que les lignes de chaque coffre qui
  défilent. Il ne fait aucun bruit propre - ni fouille, ni sort, ni clé brisée, ni ouverture, qui
  ensemble sonnaient comme un brouhaha - mais l'éclat d'un piège, une fois, là où l'un s'est
  déclenché, après le résumé ; puis le Retrait du groupe, entendu jusqu'au bout avant que la musique
  du lieu revienne. An Sanct ne fait pas non plus clignoter la vue pour chaque coffre qu'il ouvre :
  lancé sur coffre après coffre, les éclairs venaient à une dizaine par seconde.
- **Mode solo**, dans le menu d'un combat avec une manette : le membre dont c'est le tour devient le seul
  qui bouge - le joueur actif de 1988, que le clavier fixe avec 1-6 - pour explorer une salle de donjon
  ou en ramasser le butin sans attendre les tours des autres. Le journal dit « Solo : » et le nom, et
  aucun tour n'est dépensé. **Fin du solo** prend sa place dans le menu tant qu'il est actif. Il se
  termine de lui-même dès que quelque chose atteint quelqu'un dans le combat, membre ou ennemi - un coup
  qui blesse, le sommeil, le poison ou un charme, les sorts du groupe autant que ceux d'un ennemi
  (« Fin du solo : Iolo est touché ! », « ...dort ! ») - si bien qu'un ennemi derrière une porte secrète
  ou un fantôme revenu ne surprend pas le groupe à l'arrêt. Tout changement du Combat auto y met fin
  aussi, comme la fin du combat. Quand plus aucun ennemi ne tient debout, le membre solo qui quitte le
  terrain - ou monte ou descend l'échelle d'une salle - emmène tout le groupe avec lui par le même
  chemin, endormi ou non, dans une salle de donjon aussi. C'est un départ simple : ce qui traîne encore
  reste (Piller et partir le prend). Tant que des ennemis tiennent debout, le membre solo quitte le
  terrain seul, le Mode solo prend fin, et les autres doivent suivre par la même sortie, comme en 1988.
- **Un combat gagné avec un ennemi revenu sur le terrain** - une créature charmée libérée, le porteur de
  l'Épée du Chaos retourné - n'est pas quitté comme gagné : Quitter combat, Piller et partir, B et la
  sortie du Mode solo attendent que plus aucun ennemi ne soit debout (1988 gardait la victoire, et
  laissait le groupe s'éloigner au nez de l'ennemi).
- **Rations et réactifs**, avec une manette, se règlent à la molette : combien, la molette disant ce
  qu'en vaut un (25 de nourriture ; un lot de tant d'un réactif), ce que le nombre coûte sur l'or
  disponible, et pour un réactif combien le groupe en tiendra - sans monter plus haut que le groupe ne
  peut payer et porter. La saisie Classique demande comme 1988, un réactif un lot à la fois.
- **Vendre plusieurs d'un coup** chez un armurier, sous tous les jeux de règles : avec trois exemplaires
  ou plus d'un objet le marchand les achète en lot, l'offre nommée est pour chacun, et il demande
  combien au lieu de Marché ? - réglé à la manette (la molette disant ce que le nombre rapporte et
  combien en resteront), tapé au clavier. Pas plus que le groupe n'en tient, ni que l'or ne peut en
  recevoir avant 9999. Deux ou moins se vendent un à un, comme en 1988 ; les munitions et ce qui n'a pas
  de prix sont toujours refusés.
- **Chez un armurier**, avec une manette, le groupe dit d'abord qui achète - chacun montré avec ce qu'il a
  en main et sur le dos - et les marchandises sont un menu pour lui, chacune avec son prix : ce qu'il
  peut porter et que le groupe peut payer en blanc, ce que le groupe ne peut pas payer en gris clair, ce
  qu'il ne pourrait pas porter en gris sombre, dans cet ordre. À côté du menu, ce qu'il a là où irait la
  marchandise sous la barre, « vs » la marchandise, et les chiffres qui comptent - attaque, défense,
  portée, poids - chacun avec la différence, verte là où la marchandise est meilleure, rouge là où elle
  est pire, blanche là où c'est pareil ; et dessous Trop lourd, Sans munitions, 2 mains là où irait un
  bouclier, et ce qu'une arme apporte ou fait perdre au-delà de ses chiffres - lancée, revient, magique,
  coup sûr, les pouvoirs des anneaux et de l'amulette, l'armure qui compte dans Doom, et les coûts que
  certaines portent (une épée qui se brise, une qui charme son porteur, une qui ne fait aucun mal) -
  vert là où le changement est un gain, rouge là où c'est un coût, les coûts dits d'abord. Une Épée de
  verre n'a pas de chiffres à peser : sa fiche dit 1 coup, 1 mort, 1 usage, et celle en main est écartée
  de l'attaque à laquelle une marchandise est comparée. Un achat peut être équipé sur-le-champ, la barre
  sur celui pour qui il a été acheté.
- **Le plus malin du groupe fait les affaires** chez chaque marchand : les prix sont marchandés par
  l'intelligence la plus haute parmi ceux qui sont éveillés, comme le joueur de 1988 s'arrangeait en
  faisant du plus malin le membre actif pour acheter et en équipant les marchandises aux autres après.
  Le marchand s'adresse toujours à l'Avatar, en messire ou en milady, tant que l'Avatar vit.
- **Thrud de Windemere donne l'Épée sertie** avec le Bouclier serti, comme il dit qu'il le fera, pour le
  mot de passe de la Résistance : le fichier DOS lui fait remettre une arbalète à la place, le numéro de
  l'épée écrit en décimal. Tapée, la liste lettrée de 1988 est telle qu'elle était, avec ce que chacun du
  groupe a à côté.
- **L'Épée sertie, l'Ankh et les plans du HMS Cape** (ceux du portage) : sous les **règles Récit et
  Moderne** un armurier achète l'Épée sertie - qui touche à chaque fois et ne blesse personne, et que les
  marchands de 1988 refusaient - comme une épée au double du prix d'une Épée longue, et trouver l'Ankh à
  Cove est une bonne action (3 aux actes de la Voie, une fois). Sous **tous les jeux de règles** les plans
  du HMS Cape sont une bascule, comme la montre de poche : pris, ils sont tenus non gréés ; Utiliser, où que
  ce soit, gréé tous les navires pour une vitesse double - chaque mouvement sous voiles prend la moitié du
  temps, les créatures alentour se déplaçant un tour sur deux - et Utiliser de nouveau les reprend à la
  vitesse normale. 1988 les prenait déjà gréés, son Utiliser (à bord seulement) ne changeant rien, et
  jamais défait ; une partie sauvegardée où ils sont gréés le reste.
- **Camper, Dormir et Réparer la coque** : Se terrer est nommé d'après ce qu'il fait là où se trouve le
  groupe - Camper à pied en extérieur et dans un donjon, Dormir dans un lit dans une ville, Réparer la
  coque sur un navire - et Camper vient en tête du menu quand un camp serait un repos et que quelqu'un
  manque de points de vie ou de mana. Une manette règle les heures, la boîte disant ce qu'elles seront -
  Repos, Attente, ou Attente (juste reposé) - et l'heure où elles se terminent (« Jusqu'à 17 h », « Jusqu'à
  minuit »). Un lit repose comme un camp, là où en 1988 il ne faisait que passer les heures. Un repos est
  pris à l'heure où il est gagné - six heures dormies, quatorze depuis le dernier - et le sommeil se poursuit
  ensuite comme une attente, si bien qu'un long sommeil interrompu plus tard garde son repos (1988 ne le
  donnait qu'à la fin, et aucun à un sommeil interrompu). Le vieil homme vient à un camp en extérieur qui
  s'est reposé comme le disent les Règles (plus bas) : avec les règles Récit et Moderne chaque fois qu'un
  membre a un niveau à gagner, que lui seul accorde, et sinon une fois sur quatre mais pas dans les deux
  semaines suivant sa dernière visite ; avec les règles Classique, une fois sur quatre, comme en 1988. Il
  soigne le groupe quand il vient, comme en 1988 : points de vie et magie au maximum, poison et sommeil
  disparus. À qui que soit le lit, venir à lui pendant que le groupe dort jette le groupe dehors.
- **Raccourcis de camp** (Récit et Moderne) : en extérieur, où l'horloge compte, un camp propose d'abord une
  courte liste, Camper, d'attentes à la minute, chacune avec ses heures et si ce sera un repos, puis
  Heures... pour la question habituelle. Jusqu'à la tombée de la nuit (20 h 00) s'affiche sur ou à côté de
  l'emplacement d'une moongate tant que sa porte est fermée. Jusqu'à minuit s'y affiche aussi, et Après
  minuit (00 h 10, quand une porte passe de la destination de Felucca à celle de Trammel), une fois que le
  groupe sait qu'une porte mène au Sanctuaire de la Spiritualité à minuit : Dame Janell au Lycaeum l'a dit,
  ou le groupe y est allé. Jusqu'à minuit s'affiche aussi, toujours, sur ou à côté des trois endroits où
  l'on cueille la racine de mandragore et la belladone. Une ligne est omise quand son heure est déjà là, et
  un groupe campé sur l'emplacement d'une porte se réveille avec elle levée et la franchit. Partout
  ailleurs, et toujours avec les règles Classique, le camp demande les heures comme en 1988.
- **Attendre**, avec une manette, dans une ville hors d'un lit : les heures réglées comme pour Dormir,
  passées debout et éveillé - sans repos - les citadins allant où les heures les mènent. Quelqu'un qui
  arrive sur la case du groupe, ou un garde ou un ennemi qui vient à côté, met fin à l'attente.
- **Pause** : Échap, l'un ou l'autre bouton système d'une manette, ou le bouton pause du pavé tactile
  fige le jeu - la musique et tout ce qui sonne s'arrêtent où ils sont, sauf un volume qu'on règle, qui
  s'entend - et propose Combat auto, Ordre du groupe (le New order de 1988 : échanger deux compagnons,
  l'Avatar toujours en tête), Audio (la musique et les effets sonores), Jeu, Réglages, l'aide, les
  triches, les astuces, la sauvegarde, et sauvegarder et quitter. Le journal et la carte sont dans le menu
  des commandes. Avec Pause auto, une fenêtre qui perd le focus pendant que le jeu attend l'ouvre aussi,
  comme le fait d'envoyer l'appli Android en arrière-plan.
- **L'écran titre** a aussi Réglages - les mêmes lignes d'apparence qu'en jeu, avec Audio et Jeu dedans,
  puisqu'il n'y a pas de menu Pause là - et ses questions (un nouveau personnage par-dessus une partie
  sauvegardée, le genre d'aventure, Poursuivre le voyage sans partie sauvegardée) sont des boîtes à part
  au-dessus de son menu.

## Conversation, ce que vous avez entendu

Ultima V demande au joueur de taper : un mot-clé à un citadin, un mantra à un sanctuaire, un mot de
pouvoir à l'entrée d'un donjon. Choisir les lettres une à une est une piètre façon de tenir une
conversation, si bien qu'un joueur à la manette se voit proposer à la place les mots qu'il a appris -
gardés tels qu'ils ont été entendus, en conversation, sur une pancarte ou dans un livre, et seulement
les mots auxquels le jeu répond. Quelques-uns sont connus dès le départ, comme tout Avatar les connaît :
Lord British, la réponse à qui règne de droit sur Britannia et qui le groupe sert (Greyson, Thorne - dont
le Mantra de Vaillance en dépend - Landon et Wartow) ; Britannia, Blackthorn, les Shadowlords, le Grand
Conseil, le Codex, l'Abyss, Iolo et Shamino de l'histoire d'ouverture ; et les huit vertus que la gitane
pèse quand on crée l'Avatar. Le menu d'un citadin montre ceux auxquels ce citadin répond, ce qui n'a pas
encore été demandé et le nom et le métier en tête : en blanc si leur réponse n'a jamais été entendue, en
gris une fois qu'elle l'a été - et de nouveau en blanc là où l'on peut en entendre plus qu'avant : une
question que le karma du groupe a depuis ouverte (le mantra d'Honneur de Gruman), une qu'un citadin ne pose
qu'à un Avatar qu'il connaît, ou une question posée avant que le mot qu'elle attend soit connu (un mot de
passe appris depuis). Un choix fait - Non à une offre, un nom gardé pour soi - reste gris. Un mot-clé pour
lequel le citadin a son propre mot (le LAND de Chamfort est Landon, le PLEA du juge Dryden est pleading) est
proposé sous ce mot, et pas du tout tant qu'il n'a pas été entendu - jamais sous un autre qui commence
seulement pareil (« land », « please »), qui demanderait ce que le joueur n'a pas encore appris. Les mots
qu'une question attend sont proposés de la même façon (le mantra de Greyson est Compassion, pas
« complex »), et une lettre seule, une façon de dire oui, est laissée à Oui. Chaque mot-clé qui compte peut
être atteint à partir de ce qu'on entend et lit, et chaque conversation menée à terme - testé
(tests/dialogs.test.ts, tools/talk/reach.ts).

La même liste est proposée pour la vertu et le mantra à un sanctuaire, pour un mot de pouvoir crié à
l'entrée d'un donjon, pour le savoir que vend un tavernier, pour un vœu jeté dans un puits, et pour la
réponse à Blackthorn, qui exige le mantra d'un sanctuaire. À un sanctuaire la vertu et les mantras se
demandent dans une petite boîte à deux colonnes en bas de la vue, l'autel et l'Avatar qui s'y agenouille en
vue au-dessus, et la boîte est rangée une seconde avant chaque chant ; les deuxième et troisième chants sont
proposés à partir du mot qu'on vient de chanter. La question d'un citadin se répond par Oui, Non, ou ce
qu'elle attend de ce qu'on a entendu. Une question qui n'attend rien en particulier et n'est pas un oui-non

- le « how art thou doing on this fine day? » de Camile - propose quelques réponses écrites pour elle
  (« Bien », « Mal »), le citadin continuant comme il le faisait avec tout ce qu'on tapait. Une question
  « l'un ou l'autre » - le « leave on thy own or must I throw thee off the battlements? » de Stillwelt -
  propose ses deux réponses à la place de Oui, Non et chaque mot qu'elle attend. Une seule question est une énigme -
  Lord Kenneth, qui enseigne le clavecin, demande les notes suivantes d'un air que 1988 imprimait dans le Book
  of Lore - et se répond à partir des lettres mêmes de sa réponse, en quatre ordres, un mauvais se grisant une
  fois essayé. C'est plus facile qu'avant, et voulu ainsi.

Les menus Dire et Répondre se tiennent au pied de la vue, encadrés comme la boîte Oui et Non, aussi larges
que leur ligne la plus longue et centrés, sans titre : une rangée à l'écart du groupe, et de celui à qui il
parle quand il se tient au sud (la liste défile là où elle est plus longue que la place, une flèche grise à
sa droite là où il y a plus de lignes au-dessus ou en dessous, comme dans le menu du titre). Une fois tout ce
à quoi un citadin répond entendu (chaque ligne grise), Prendre congé vient en premier, la barre dessus.

<img src="screens/talk.jpg" alt="Conversation avec le garçon de salle de Britain : sa réponse, &quot;I am the busboy.&quot;, dans une boîte encadrée en haut de la vue ; les mots à dire encadrés en bas, Dishes choisi, une flèche grise à son coin là où d'autres se trouvent plus bas ; les paroles du groupe et les invites dans le journal" width="640">

Ce que dit le citadin s'affiche en haut de la vue (Apparence, Dialogue : Jeu, par défaut) : dans le même
cadre, aussi grand que ses lignes, centré, et une rangée à l'écart d'elles là où ils se tiennent au nord
(sinon de la rangée du groupe), si bien que le groupe et eux restent en vue entre les deux boîtes. Le journal
garde les paroles du groupe et les invites - le « Your interest? » de 1988 une fois, puis ses deux-points
seuls avant chaque mot demandé - tel que le menu l'a libellé, « :Job », « :Busboy » - un mot par ligne, le
journal étant une liste de ce qui a été demandé (le journal du jeu relit toujours la conversation entière).
Un discours trop long pour la place s'affiche une boîte à la fois, et les pauses propres aux scripts
attendent aussi, la flèche clignotante de la page d'histoire à son coin jusqu'à une touche. Dialogue : Messages écrit tout dans le journal des messages, comme 1988, le menu comme dans Jeu.

Les paroles d'un marchand s'affichent de la même façon - celles de l'armurier, du tavernier, du guérisseur et
des autres : ce qu'ils disent entre leurs guillemets est à la boîte, mis en phrases pour sa largeur (1988
coupait ses lignes pour celles du journal ; une fin de paragraphe est une fin de ligne, si bien qu'une courte
question après un long discours n'en est jamais séparée par une page), et le journal garde les réponses du
groupe, répétées comme les menus les nomment (« Mutton », « Chain Mail ») - non les lignes de 1988 qui disent
seulement qui parle (« Gwenneth says, », « says Gwenneth. ») : un marchand qui chasse le groupe en criant
(« OUT, SLIME! ») s'entend à la place, un cri propre dans le jeu de sons Standard. Les listes lettrées de
marchandises sont celles des menus avec une manette (chacune avec son prix) et celles du journal pour un
clavier qui choisit par lettre. La boîte s'affiche quand on demande quelque chose au groupe et reste
affichée pendant qu'il répond - une phrase laissée ouverte sur deux-points (« We stock: ») attendant sa
question - les longs menus d'une boutique (le Lore du tavernier) se tiennent bas dans la vue dessous, et la
parole d'adieu attend une touche. Chaque guillemet se lit d'après ce qu'il y a de part et d'autre, si bien
que là où 1988 omettait le guillemet ouvrant d'un marchand (la frégate et l'esquif du constructeur naval, et
la question qu'un armurier repose quand un choix est abandonné) leurs mots sont tout de même à la boîte, non
au journal ; et les deux lignes que 1988 imprimait sans leurs guillemets, le « Sold! » de l'armurier et le
« Thy friends will not leave thee! » d'un aubergiste, sont aussi à la boîte.

Ainsi les paroles de ceux qui s'adressent au groupe hors d'une conversation, chaque boîte placée selon
celui qui parle : l'arrestation d'un garde (« Wilt thou come quietly? », la réponse dans le journal),
« Begone, vermin! », la demande d'aumône et le mot de passe demandé au porteur d'un Insigne, les
remerciements d'un prisonnier libéré, le « Don't hurt me! » d'un citadin effrayé, le « Nay! » de Smith
quand on le chevauche, un gardien de sanctuaire qui renvoie le groupe, et le vieil homme au camp, sa
bénédiction sur chaque membre et son mot sur leur karma. Ce qui ne fait que dire - « An apparition! »,
« Dost thou pay? », un garde qui abat le groupe - reste dans le journal, comme les voix des sanctuaires et les
propres scènes de l'histoire.

Rien ne se tape au menu Dire, si bien que le joueur à la manette n'en est jamais réduit à deviner des mots :
un mot connu par un guide s'ajoute dans Triches (Ajouter un mot) et se propose dès lors partout où il peut
se dire. Pour jurer devant un citadin, réglez Saisie sur Classique et tapez-le.

## Le panneau du groupe

- **Dans l'interface Améliorée** la boîte du groupe contient le groupe et, juste dessous, vivres et or, et le
  journal en dessous est plus long de deux lignes. La date est sur la bordure basse de la carte - en mer avec
  le vent, dans un donjon avec la direction où fait face le groupe. Le sort durable en vigueur est nommé sous
  le groupe avec ses tours restants (« Protection 17 »), et sans aucun, les regalia portés (« Black Badge »),
  comme l'unique emplacement de 1988 montrait l'un ou l'autre ; les regalia sont aussi sur la bordure haute de
  la boîte (« Crown »). La date est redessinée en plein combat comme partout. L'interface Rétro garde l'écran de 1988.
- **Les noms prennent la couleur de leur état** : vert empoisonné, lavande endormi, rose charmé en combat, gris
  mort, bleu quand l'apparition du camp accorderait un niveau. Les points de vie s'affichent en actuels sur
  maximum (« 5/240 », l'actuel en jaune quand il est bas et en rouge quand il est presque épuisé). La lettre de
  l'état (P, S, D, C) apparaît sur le cadre là où Apparence, Lettres d'état, le demande ; coupé par défaut, la
  couleur renseignant.
- **Le marqueur du tour** en combat, le contour autour du membre dont c'est le tour, prend la même couleur que
  sa barre dans le panneau : celle de son état d'abord, puis celle de ses points de vie (jaune ou rouge), sinon
  blanc. Il clignote d'un blanc pâle un instant quand son coup ou son tir manque, l'attaque se voyant faite là
  où seul le journal le disait.
- **L'expérience** s'affiche sur le panneau tant que la barre du menu des commandes repose sur Ztats :
  l'expérience de chaque membre sur celle du niveau suivant, les milliers en k (« 1.7k/3.2k »), en bleu là où un
  niveau est dû, ce que seul le camp apporte.

## Magie

<img src="screens/magic.jpg" alt="Lancer un sort au Lycaeum : les sorts mélangés, chacun avec son compte (Lumière x4 ... Protection x0, grisé), et la fiche de Lumière - ses mots, In Lor, les mélanges, son coût en mana, son cercle et son réactif avec le stock du groupe" width="640">

- **La magie en un coup d'œil.** Quand la barre du menu est sur un sort à lancer ou sur Mélanger, et tant que le
  lanceur est choisi, le panneau du groupe montre le mana de chaque membre là où sont les points de vie (la
  ligne d'un guerrier grise). Les listes de sorts comptent les mélanges faits (« Soin x3 »), et tant que l'une
  est ouverte le panneau montre le sort sur lequel est la barre : ses mots (« Mani »), les mélanges faits, son
  coût en mana, son cercle (gris là où le lanceur - ou, en mélangeant, quiconque du groupe lance - ne l'a pas
  atteint), et ses réactifs avec le stock du groupe de chacun - le tout lu dans les fichiers du joueur. Les six
  réactifs de Résurrection ne laissent pas de place à la ligne des mélanges, que son libellé compte déjà. La
  liste à lancer met d'abord ce qui peut l'être maintenant, puis le reste grisé, chacun par cercle ; la liste à
  mélanger garde l'ordre du jeu.
- **Mélanger à la manette** se fait par le sort puis par combien, la molette ne montant pas plus haut que ne le
  permettent les réactifs ; la recette est celle du jeu, si bien qu'un mélange n'est jamais faux. Le clavier
  mélange comme en 1988, les réactifs cochés à la main. Un sort abandonné à sa propre question garde son mélange
  et ses points de magie, comme un sort refusé faute de mana (1988 dépensait tout de même le mélange).

## Donjons

- **Le couloir** de l'aspect Remastered est fait des propres images du jeu PC, pixel pour pixel, leurs
  pointillés et tramages tels que 1988 les dessinait, recolorés et chaque pixel un bloc carré net - la vue
  affichée dans son carré à exactement quatre fois, dans une bordure noire, pour qu'aucun point de tramage ne
  sorte inégal. Chaque donjon se distingue par la lumière qui y règne - Deceit et Wrong froids et violets,
  Despise, Covetous et Shame verts d'humidité, Destard et Doom rouges de ce qui brûle en dessous - et Hythloth
  est sa propre roche rouge, sans lumière posée dessus. Une porte, un coffre ou un squelette garde ses propres
  couleurs ; le mur autour d'un squelette ou d'un éboulement est celui du mur simple, si bien que seul lui change
  quand il disparaît. Tout autre aspect dessine le couloir propre à sa machine (voir Neuf aspects), dans ses
  couleurs et à sa propre taille. Une créature dans un couloir est l'image propre de 1988, redessinée pour chaque
  distance et tressautant et battant des ailes comme celles de 1988, aux couleurs de Remastered ; sur les cartes
  c'est sa silhouette. Dans le noir, sans lumière portée, ce qui donne sa propre lumière - les yeux d'un squelette
  qui clignotent en rouge, le crépitement d'un champ - est tout ce qu'il y a à voir. Un piège à fosse fait tomber
  le groupe hors de la vue : elle glisse vers le haut et s'en va en une demi-seconde, plus vite à mesure qu'elle
  tombe, du noir derrière, avant que le niveau du dessous soit dessiné - la petite vue à côté de la carte du niveau
  entier, dans son cadre, quand celle-ci est affichée.
- **La carte du donjon** : le papier quadrillé d'autrefois, montrant la grille de huit sur huit cases du niveau
  aussi loin que le groupe a marché avec une lumière (dans le noir elle ne montre que les cases autour du groupe,
  tâtées, et n'en garde aucune), avec la marque de ce qu'est chaque case et la direction où fait face le groupe, et
  la créature du niveau là où le groupe peut la voir (le long d'un passage éclairé ou au coin à côté d'elle - jamais
  à travers la roche ou une porte fermée - ou à côté d'elle dans le noir, tâtée). Dans l'interface Améliorée elle
  est dessinée dans les propres tuiles de l'aspect, bord à bord un pixel pour un pixel : passages pavés, la roche
  pour le mur (dans la lumière du donjon, avec les tuiles de Remastered), échelles, coffres, fontaines (qui
  tournent), portes et trésors dessus, une fosse la boîte noire de l'original, et des gravats propres au donjon -
  ossements, ou un passage éboulé. Elle se place sous le panneau du groupe, cinq cases de côté autour du groupe, par-dessus
  les neuf rangées du haut du journal (six continuent dessous) ; la commande Changer de vue (sous Regarder) bascule
  sur le niveau entier, où la croix marche selon la boussole (un appui dans la direction de quelque chose sur quoi
  agir - une échelle, un coffre, une fontaine, la créature, de la roche à fouiller - ne fait que se tourner vers
  cela, et le suivant agit) : le groupe au milieu et le niveau autour, qui bougent avec lui. Les niveaux sont
  rangés dans une grille bouclée de huit sur huit, mais seuls deux bouclent vraiment (le septième de Shame, le
  cinquième de Doom) : sur les autres la carte déroule les passages depuis l'endroit où se tient le groupe, chaque
  case dessinée une fois là où elle se trouve vraiment, et sur ces deux-là le niveau se répète autour du groupe
  tandis qu'il continue à l'infini. Tant que la vue subjective est la grande, Carte montre de la même façon le
  niveau entier, juste à regarder, jusqu'à ce que A ou B ramène la vue ; avec le niveau entier déjà pour grande
  vue, Carte ouvre la page des cartes, chaque niveau visible à parcourir. L'interface Rétro garde sa carte par-dessus
  la vue subjective - Coupée, dans le Coin, ou la vue Entière, choisie dans Apparence.

  <img src="screens/dungeon-map.jpg" alt="Le premier niveau d'un donjon dans les propres tuiles de l'aspect Remastered : le groupe dans un passage éclairé de pierre pourpre, une échelle en dessous, avec la vue subjective du couloir à côté de la carte sous le panneau du groupe" width="640">

- **Le menu nomme ce qui est ici ou devant**, sa direction déjà choisie : Grimper une échelle ou une fosse, Ouvrir
  ou Crocheter un coffre, Prendre son trésor, Boire à une fontaine, Lire la pancarte du mur devant, Attaquer la
  créature devant le groupe, et Fouiller là où il y a quelque chose à trouver. Marcher dans un mur, des gravats ou un
  squelette le fouille (une porte cachée se trouve ainsi), et dans la créature l'attaque.

## Difficulté et options

- **Les règles**, un seul réglage dans Jeu, et la question de Votre aventure quand on crée un personnage :
  **Récit**, **Moderne** (comment le jeu démarre) ou **Classique**. Classique est le jeu de 1988 tel que
  l'Apple II l'a - là où le jeu DOS et l'Apple II diffèrent, la conception de l'Apple II, comme le dit
  [Corrections du jeu de 1988](fixing-1988.md). Moderne l'adoucit, et Récit davantage. En détail :

|                                                                                                      | Récit                                                                                                                                                                                          | Moderne                                                                                                                                                                                                                                     | Classique (1988, l'Apple II)                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Poison**                                                                                           | S'arrête à 1 point de vie                                                                                                                                                                      | S'arrête à 1 point de vie                                                                                                                                                                                                                   | Peut tuer                                                                                                                                                           |
| **Faim**                                                                                             | Ne blesse jamais, rien n'est dit ; la nourriture se mange tout de même                                                                                                                         | S'arrête à la moitié des points de vie du groupe                                                                                                                                                                                            | Peut tuer                                                                                                                                                           |
| **L'expérience d'une mise à mort**                                                                   | Tout à chacun des vivants                                                                                                                                                                      | La moitié, arrondie au supérieur, à chacun des vivants                                                                                                                                                                                      | Tout à celui qui frappe                                                                                                                                             |
| **La dernière dague, lance ou hache de jet**                                                         | Gardée                                                                                                                                                                                         | Gardée                                                                                                                                                                                                                                      | Peut être jetée                                                                                                                                                     |
| **Flèches et carreaux portés**                                                                       | 999, un achat en ajoutant 99                                                                                                                                                                   | 999, un achat en ajoutant 99                                                                                                                                                                                                                | 99, un achat remplissant le carquois ; ce qu'on apporte des autres règles est gardé, sans rien y ajouter, jusqu'à être tiré à 99                                    |
| **Un arc ou une arbalète sans flèches ni carreaux**                                                  | Équipé tout de même, et gardé en main                                                                                                                                                          | Équipé tout de même, et gardé en main                                                                                                                                                                                                       | Ne peut s'équiper ; le dernier tir le range                                                                                                                         |
| **Ajouté à l'armure avant le jet d'un coup**                                                         | +10 tant que le groupe a de la nourriture, +3 sans                                                                                                                                             | +3                                                                                                                                                                                                                                          | +0, l'armure seule                                                                                                                                                  |
| **Le coup d'une gargouille, d'un démon ou d'un dragon**                                              | La moitié de son attaque pour tout                                                                                                                                                             | La moitié de son attaque pour tout                                                                                                                                                                                                          | 1 à son attaque                                                                                                                                                     |
| **Le coup de toute autre créature**                                                                  | 1 à son attaque                                                                                                                                                                                | 1 à son attaque                                                                                                                                                                                                                             | 1 à son attaque                                                                                                                                                     |
| **Un dormeur touché, et debout**                                                                     | Une chance sur deux de se réveiller                                                                                                                                                            | Une chance sur deux de se réveiller                                                                                                                                                                                                         | Dort toujours                                                                                                                                                       |
| **Un dormeur, chaque tour**                                                                          | Se réveille 1 fois sur 10                                                                                                                                                                      | Se réveille 1 fois sur 10                                                                                                                                                                                                                   | Membres 1 sur 16, créatures 1 sur 17                                                                                                                                |
| **Le charmé ou le possédé**                                                                          | Peut s'en défaire à chaque tour, sur le jet qui y a résisté                                                                                                                                    | Peut s'en défaire à chaque tour                                                                                                                                                                                                             | Retenu pendant tout le combat                                                                                                                                       |
| **Un démon qui a possédé l'un du groupe**                                                            | Chassé à ses côtés quand cela finit : un invoqué pendant le combat avec 1 point de vie, un coup de la disparition ; un avec lequel le combat a commencé affaibli comme avec les règles Moderne | Chassé à ses côtés, affaibli de combien le jet du membre pour s'en défaire est resté sous sa cible (2,5 % de ses points de vie le point - plus le membre est malin, plus c'est dur), ou d'un cinquième quand la possession a fini autrement | Disparu avec la possession                                                                                                                                          |
| **Un évanouissement** (plus personne de non possédé debout, un Shadowlord tué ou en fuite)           | Libère le premier membre possédé                                                                                                                                                               | Libère le premier                                                                                                                                                                                                                           | Les libère tous                                                                                                                                                     |
| **Un invocateur fait entrer un démon**                                                               | 1 tour sur 8                                                                                                                                                                                   | 1 tour sur 8                                                                                                                                                                                                                                | 1 tour sur 32                                                                                                                                                       |
| **Copies et invocations qu'un combat permet** (les deux camps ensemble)                              | 6                                                                                                                                                                                              | 12                                                                                                                                                                                                                                          | Aucune borne                                                                                                                                                        |
| **Fois qu'une créature avec laquelle le combat a commencé peut se diviser** (une copie une de moins) | 2                                                                                                                                                                                              | 3                                                                                                                                                                                                                                           | Aucune borne                                                                                                                                                        |
| **Une égratignure divise un gargouille ou une vase**                                                 | Non                                                                                                                                                                                            | Non                                                                                                                                                                                                                                         | Oui                                                                                                                                                                 |
| **L'armure du mimique**                                                                              | 3                                                                                                                                                                                              | 3                                                                                                                                                                                                                                           | 8                                                                                                                                                                   |
| **Un corpser blessé qui fuit**                                                                       | S'échappe aussitôt sous terre, sauf si le groupe l'encercle sans chemin vers le bord du terrain ; encerclé, il reste et se bat                                                                 | Comme Récit                                                                                                                                                                                                                                 | Ne creuse que dans l'herbe, et enterré à la dernière, hors d'atteinte, se soigne jusqu'à se battre de nouveau                                                       |
| **Un coffre, ou du butin qui traîne, en combat**                                                     | Enjambé, comme un corps - par l'un ou l'autre camp ; on marche dedans pour l'ouvrir ou le prendre une fois qu'aucun ennemi ne tient debout                                                     | Enjambé, comme Récit                                                                                                                                                                                                                        | Sur le chemin, tant qu'on ne s'en est pas occupé                                                                                                                    |
| **Combat auto et l'un du groupe charmé contre lui**                                                  | Le laisse tranquille                                                                                                                                                                           | Le laisse tranquille                                                                                                                                                                                                                        | Le frappe                                                                                                                                                           |
| **Peur et An Corp Xen sur les créatures du groupe lui-même** (invoquées, ou charmées de son côté)    | Passées                                                                                                                                                                                        | Passées                                                                                                                                                                                                                                     | Mises en fuite avec les ennemis, comme en 1988                                                                                                                      |
| **Dormeurs quand on quitte le combat d'un camp pris en embuscade**                                   | Se réveillent                                                                                                                                                                                  | Se réveillent                                                                                                                                                                                                                               | Dorment toujours (dehors dans Britannia, jusqu'à une ville, un sort ou le prochain camp)                                                                            |
| **Le vieil homme à un camp en extérieur qui s'est reposé**                                           | Chaque fois qu'un niveau est dû ; sinon 1 sur 4, pas dans les deux semaines suivant sa dernière visite                                                                                         | Comme Récit                                                                                                                                                                                                                                 | 1 sur 4, à chaque camp                                                                                                                                              |
| **In Lor, ou un parchemin de Lumière, avec une lumière plus longue allumée**                         | La plus longue gardée                                                                                                                                                                          | La plus longue gardée                                                                                                                                                                                                                       | Ramenée à la sienne (les 100 minutes d'In Lor, les 240 du parchemin), comme en 1988                                                                                 |
| **Une potion**                                                                                       | Ce que dit sa couleur                                                                                                                                                                          | Ce que dit sa couleur                                                                                                                                                                                                                       | 1 sur 16 la potion de sommeil, quelle que soit sa couleur, et 1 sur 16 l'une des huit, comme en 1988 - dit dans le journal (« The potion was not what it seemed! ») |

La même chose sous les trois : l'armure portée compte (celle du jeu DOS ne faisait rien) ; le coup d'une
créature est tiré au sort, jamais toute son attaque à chaque fois ; résister à un charme est de
l'intelligence contre de l'intelligence ; Annul. magie et la Couronne arrêtent la magie d'une
créature ; la potion de sommeil, l'Épée de verre et les regalia fonctionnent comme ils le doivent ; et les
nombres aléatoires sont aléatoires. Tout autre mal du jeu tue comme il l'a toujours fait.

- **Des objets dans un ordre utile.** Avec les règles Récit et Moderne, la liste d'Utiliser et la page Objets de
  Ztats mettent en tête les choses portées pour servir - tapis volant, longue-vue, sextant, montre de poche,
  torches (liste d'Utiliser seulement), Clés-crânes - puis celles de la quête (les regalia, l'Insigne noir, les
  plans, la boîte, les éclats et les pierres de lune), puis les potions et parchemins, qui peuvent faire long.
  À la manette, ce qui ne servirait à rien là où se tient le groupe est grisé sous le reste, en combat comme
  ailleurs. En combat Utiliser omet ce qui ne peut jamais y marcher (le tapis, la longue-vue, le sextant, la
  montre de poche, les torches, les pierres de lune, les éclats, la boîte, l'Amulette et l'Insigne noir ; les
  parchemins de Changement de vent, de Vue et de Résurrection ; les potions d'Éveil et de Vision totale) et garde
  ce qui pourrait servir selon l'état du groupe. Ztats, et Utiliser hors combat, listent tout. Classique garde
  l'ordre de 1988, les parchemins d'abord, les grisés là où ils tombent, et liste tout en combat.
- **La montre de poche portée.** Utiliser la montre de poche donne l'heure et la met, ou l'enlève. Portée,
  l'heure s'affiche là où est la date (la ligne du bas, ou le panneau du groupe dans l'interface de 1988),
  tenue à jour à mesure que les minutes passent. Avec la montre en main, la barre du menu des commandes sur
  Utiliser objet montre l'autre : l'heure là où est la date, ou la date à qui la porte. Les sauvegardes la
  gardent portée. Les trois jeux de règles.
- **Torches équipées.** La liste d'Utiliser contient les torches du groupe, après la montre de poche, et
  Utiliser dessus les équipe ou les range (« Torches x4 (équipées) »). Équipée, une torche est allumée au tour
  du groupe chaque fois qu'il est dans le noir sans rien d'allumé - « Ignite torch! » dit comme la commande le
  dit : dans un donjon chaque fois qu'aucune torche ni aucun sort de lumière ne brûle ; en extérieur, dans
  l'Underworld ou dans une ville une fois que la nuit a réduit la lumière aux seules cases autour du groupe (à
  19 h 50, jusqu'à l'aube), jamais tant que le crépuscule s'installe encore, si bien qu'il reste le temps de
  camper d'abord. Quand il n'en reste plus, le groupe est prévenu (« None owned! ») une fois et les torches ne
  sont plus équipées. Allumer torche en allume une à la main comme toujours. Les sauvegardes les gardent
  équipées. Les trois jeux de règles.
- **Équiper fait de la place.** Équiper un armement remet ce qui le gêne, et - là où le membre ne pourrait
  toujours pas le porter - l'arme ou le bouclier de l'autre main aussi, jamais l'armure ni le heaume. Le journal
  dit ce qui a bougé : « Glass Sword equipped. Large Shield unequipped. »
- **Changer d'arme** (la commande du menu d'un combat ; W au clavier) : un membre reprend l'autre de la mêlée et
  du tir qu'il a tenus en dernier - la hache magique, une fronde, un arc, une arbalète, un arc magique ou une
  fiole d'huile est du tir, toute autre arme de la mêlée, une à lancer parmi elles - et sans aucune arme (mains
  nues, un bouclier seul, un arc sans flèches) ses armes de mêlée. Tant que la barre est dessus, le panneau
  montre les armes qu'il reprendrait, comme Équiper montre un armement. Là où ce qui était tenu a disparu, ce qui
  reste est repris et le reste choisi, et il dit pourquoi : « No arrows - Crossbow! ». Le choix suit le style du
  membre - deux armes, arme et bouclier, ou les deux mains sur une - tel que le montrent ses armes de départ (les
  deux lames d'Iolo, l'épée et le bouclier de Shamino), ou sa classe là où elles laissent une main vide (les deux
  armes d'un barde, arme et bouclier pour tout autre ; l'Avatar arme et bouclier), ou les armes de mêlée que le
  joueur a équipées en dernier à la main : le plus de dégâts, puis la meilleure défense, puis la plus légère. Pour
  le tir, dans l'ordre : la hache magique (avec le bouclier, pour un membre qui se bat avec), l'arc magique,
  l'arbalète, l'arc, la fronde, puis l'huile, selon les munitions : une Épée mystique s'échange avec la hache
  magique, non une fronde ramassée en chemin (discussion #95). Avec un ennemi à côté, le combat auto garde la
  hache magique en main, puisque rien ne l'interrompt comme un ennemi interrompt un arc. Jamais l'épée de verre,
  l'Épée du Chaos, ni l'épée et le bouclier sertis, qui ne font rien en combat. Quand il n'y a rien à reprendre,
  il le dit, et aucun tour n'est dépensé.
- **Armes de jet** : les règles Classique laissent une dague, une lance ou une hache de jet lancée là où elle
  tombe, comme l'original ; Récit et Moderne gardent la dernière du groupe. Flèches, carreaux et huile sont
  dépensés dans les deux cas, et la dernière fiole d'huile le dit en laissant la main vide. Sur un voisin, en
  travers d'un coin aussi, une dague, une lance ou une hache de jet frappe depuis la main : le même jet et le même
  coup, mais rien ne vole, et un coup manqué ne frappe personne à côté de l'ennemi (1988 la lançait là aussi). L'huile
  enflammée est lancée, pour brûler. Un arc, une arbalète ou une arme de jet est nommé au combat avec ce qu'il
  reste - « Arc x23 : », « Lance x2 : » (celle en main et les rechanges) - et la dernière flèche ou le dernier
  carreau le dit. Avec les règles Moderne et Récit un arc ou une arbalète s'équipe sans flèches ni carreaux, et
  reste en main quand le dernier est tiré : Attaquer dit alors « No arrows! » et le tour n'est pas dépensé, et il
  tire de nouveau une fois qu'on en a racheté. Avec les règles Classique, comme en 1988, il ne peut être équipé
  sans eux, et le dernier range tout arc ou arbalète.

  <img src="screens/combat.jpg" alt="Un combat en plein air contre des orcs : Iolo tire, le journal affichant &quot;Crossbow x60:&quot; puis &quot;Orc barely wounded!&quot;, et le tour de Mariah, marqué sur le terrain et dans le panneau du groupe" width="640">

- **Clone** (In Quas Xen) place son viseur sur l'ami le plus proche - une copie doit se battre pour le groupe, et
  celle d'un ennemi se battrait contre lui.
- **Attaque éclair** (appelée une fois Visée auto), activée au départ : X en combat (Q ou C au clavier), et marcher
  dans un ennemi, frappent sans le viseur - chaque arme sur l'ennemi dans lequel on marche, ou pour X la cible
  éclair, sinon l'ennemi le plus proche qu'elle atteint. La cible éclair est l'ennemi que frapperait la première
  main qui en atteint un : celui que le membre a frappé ou choisi en dernier tant qu'il est à portée, sinon le plus
  proche, le plus faible de deux aussi proches. Un ennemi caché dans le noir d'une salle (muré jusqu'à ce qu'un
  déclencheur l'ouvre) n'est jamais choisi pour le joueur, mais celui qu'on y a visé à la main - avec Attaquer, ou
  un sort sur un seul ennemi (Flam Por, Corp Por, un champ, An Ex Xen, Bet Rel Xen) - reste la cible éclair, et là
  où le prochain viseur commence, jusqu'à ce que LB/RB la quittent. Avec **Cible éclair** (Jeu ; activée au départ)
  elle est marquée au tour du membre - les quatre flèches du viseur, petites, autour de l'ennemi - seulement quand
  un X le frapperait. LB et RB (ou [ et ]) la font passer à l'ennemi suivant à portée ou au précédent, le plus
  proche d'abord et en boucle du dernier au premier, sans dépenser de tour ; à un viseur, à la main ou d'un sort,
  ils sautent le viseur de la même façon de cible en cible à portée - un ennemi, ou pour un sort sur un ami (Clone)
  le camp du groupe - sans rien retenir. Un tir ou un jet qui manque vole jusqu'à une case à côté de son ennemi et
  frappe qui s'y trouve, ami ou ennemi (comme en 1988), si bien que X passe sur un ennemi qui a un du camp du
  groupe à côté (une dague, une lance ou une hache sur un voisin, frappée depuis la main, ne s'égare nulle part,
  et atteint un ennemi par-dessus un mur ou un arbre comme le fait viser à la main) ; là où chaque ennemi à portée
  en a un, X tire d'un seul appui, les amis qu'un tir manqué pourrait frapper marqués d'avance d'un badge rouge
  (Cible éclair activée). Désactivée, chaque coup se vise à la main. Une créature invoquée ou charmée du côté du
  groupe vise en éclair comme un membre, sa cible éclair marquée et parcourue de la même façon : un voisin pour sa
  morsure ou ses griffes, et pour ce qu'elle lance, crache ou souffle (le feu d'un démon, le crachat d'un python)
  un ennemi à sa propre portée sur une ligne dégagée, un ennemi avec un ami à côté étant passé comme pour un tir.
  Visé à la main, son viseur va aussi loin que cette portée et pas plus.
- **Combat auto** (menu Pause) : Non, Alliés ou Tous, un appui le faisant passer de l'un à l'autre. _Tous_ joue le
  groupe, et les créatures invoquées ou charmées de son côté, jusqu'à ce qu'on le coupe (plus bas) ou qu'il rende
  le combat. _Alliés_ les joue tous sauf l'Avatar, que le joueur joue : les touches sont alors celles du joueur,
  et celle pressée pendant le tour d'un allié est lâchée ; une fois le terrain gagné les alliés passent, et
  l'Avatar le quitte (Quitter combat, Piller et partir, la sortie d'une salle) - ou, l'Avatar tombé, endormi ou
  charmé, les alliés le quittent comme Tous le fait. Tous pille un terrain gagné comme Piller et partir - chaque
  coffre sécurisé et ouvert par celui qui le fait le mieux, tout ce qui traîne ramassé - et le quitte ; un coffre
  qu'on ne peut ouvrir sans risquer une vie est laissé au joueur, « (treasure lies here) ». Pendant qu'il joue un
  tour, dans l'un ou l'autre, « Auto » se tient au milieu de la bordure haute de la carte, par-dessus le soleil et
  les lunes qu'un combat en extérieur y montre ; Start, Select ou Échap ouvre le menu Pause, où le Combat auto peut
  être coupé ou changé ; B deux fois en succession rapide le coupe (« Auto combat off ») ; et tout autre bouton
  pressé est lâché, si bien qu'aucun ne reste pour agir à un tour du joueur. Un tour qu'il joue est discret dans
  le journal : pas d'armes nommées, rien pour un pas ou un Passer, et pour le reste seulement de qui c'est le tour
  (« Iolo : ») avant ce qu'il fait. Une torche et un sort de lumière gardent leur temps pendant tout combat, sur le
  terrain ou dans une salle de donjon ; et une torche est tenue tant qu'un sort de lumière dure, ne brûlant qu'une
  fois le sort épuisé (en 1988 les deux se consumaient ensemble). L'un du groupe charmé contre lui est un ennemi à
  frapper avec les règles Classique, comme en 1988 ; avec Récit ou Moderne il est laissé tranquille, le combat auto
  combattant les créatures et attendant que le charme se dissipe - jamais un coup à l'Avatar charmé ; mais là où
  celui qui l'a charmé se tient hors de vue (un Shadow Lord qui disparaît garde son charme, et les charmés frappent
  toujours), le combat est rendu au joueur. Un membre escalade les rochers qu'une gargouille tombée laisse là où ils
  se trouvent sur le chemin d'un ennemi. Un membre Change d'arme vers ses armes de tir quand aucun ennemi n'est à
  portée ou à trois cases - jamais de lui-même vers les fioles d'huile du groupe - et revient à la mêlée avec un
  ennemi à côté ou la dernière flèche décochée (sans arme de mêlée à reprendre, le combat est rendu) ; il ne frappe
  que là où Attaquer atteindrait un ennemi, un tir ou un jet sur une ligne dégagée - et avec la main que Attaquer
  demande en premier, là où aucune n'atteint une créature (un heaume à pointes balancé avant la hache sur un ami
  charmé), sinon il se rapproche. Les combats où il ne va nulle part pendant quinze rounds - aucun ennemi blessé ou
  à terre pendant tout ce temps, compté round par round pour qu'un groupe entier ait autant de temps qu'un seul, et
  un coup compté même si d'autres ennemis sont venus depuis (un démon invoqué, une copie divisée, un ennemi revenu
  d'une disparition) - sont rendus, et de même une salle de donjon une fois ses ennemis battus (sa sortie au joueur
  de la choisir) ; une salle dont tous les ennemis ont disparu n'est pas prise pour gagnée, le tour passé jusqu'à
  leur retour. Chaque restitution dit pourquoi, entre parenthèses dans le volet des messages : « (Auto: no
  progress) », « (Auto: room won) », « (Auto: nothing to shoot) », « (Auto: can't aim) » ou « (Auto: foe unseen) »
  (discussion #97). Tous ou Alliés est tenu pour le reste de ce seul combat, de retour au suivant - ou aussitôt,
  changé dans le menu Pause. Il ne fait jamais sortir un du groupe du terrain tant que des ennemis tiennent debout :
  un membre coincé à son bord passe plutôt que de sortir du combat. Un membre qui partage une case avec un ennemi - un
  fantôme invisible ou un corpser enterré sur lequel on a marché et qui est revenu là, comme en 1988, ou un essaim
  posé ensemble - s'en écarte et frappe depuis à côté, sans jamais viser sa propre case.
- **Combats rapides** (Jeu, désactivés par défaut) : un combat ordinaire avec des monstres errants - où l'on est
  entré, ou qui sont venus au groupe - dans Britannia ou l'Underworld, ou dans le couloir d'un donjon, est mené pour
  le joueur aussitôt. Le jeu est copié, sans qu'on le voie, et le combat y est joué par le combat auto comme Tous le
  joue, Piller et partir à la fin ; là où le groupe a gagné - aucun ennemi sur le terrain (un qui a fui compte),
  personne à terre, personne ramené sous le quart de ses points de vie, le combat auto ne l'ayant jamais rendu - ce
  résultat est gardé. Le coup d'un membre vivant s'entend, choisi au hasard - le mouvement, ou le tir d'un arc,
  d'une fronde ou d'une arme de jet - et son atterrissage, et la créature clignote en blanc, rouge et blanc là où
  elle était et a disparu - dans le couloir d'un donjon son image dans la vue devant ; le volet des messages le
  dit : « Quick fight: 4 orcs. », l'XP gagnée, ce que Piller et partir a pris, et les flèches, carreaux ou armes de
  jet utilisés. Son temps, ses flèches et ses blessures sont ceux du combat : rien n'est sauté. Le poison n'est pas un
  obstacle, et un coffre que le combat auto n'ouvrirait pas est laissé. Sinon la copie est jetée et le combat commence
  à l'écran de combat comme toujours. Jamais pour un combat que le joueur a choisi avec Attaquer, une scène imposée
  (le péage des trolls, un Shadowlord), une ville, un château ou une demeure, une salle de donjon, ou un combat en
  mer, à bord d'un navire ou avec des pirates. Chaque fois que l'Avatar monte d'un niveau avec lui désactivé, une
  astuce dit où il est : « Tip: Turn on Quick fights in Gameplay to defeat weak monsters at once! »
- **Jeu** (menu Pause, et Réglages au titre) : l'Interface (Améliorée ou Rétro), la saisie, le Clavier (comment sont
  nommées les touches de la saisie Manette : Auto, QWERTY ou AZERTY, #98), Pause auto, les règles, Attaque éclair,
  Cible éclair (petites flèches autour de l'ennemi que X frapperait), Répétition (la vitesse à laquelle une touche, un
  bouton ou une direction tenus se répètent - T. lent, Lent, Moyen ou Rapide, la même au clavier, à la manette et
  sur le pavé tactile, et seulement tant que le jeu attend, si bien qu'aucun pas ne s'empile à parcourir après que la
  touche est lâchée ; un combat qui commence ou finit, un lieu ou un niveau où l'on entre ou que l'on quitte, ou une
  moongate arrête une touche tenue jusqu'à ce qu'elle soit pressée de nouveau) et Combats rapides (monstres errants
  faibles combattus pour le joueur aussitôt : voir Combat auto).

  <img src="screens/gameplay.jpg" alt="Le menu Jeu, la barre sur Règles : Moderne et sa note en bas - Poison, faim ne tuent jamais ; XP partagée ; combats adoucis ; une Voie enrichie." width="640">

- **Apparence** (menu Pause sous Jeu, et Réglages au titre) : le **Look** (ses tuiles, son donjon et son cadre), les
  lettres d'état, la **Police**, le dialogue (les paroles d'un citadin dans la vue ou dans le journal), le balayage
  (chaque interface le sien : activé dans Rétro jusqu'à ce qu'on le coupe), la Fluidité (celle de l'interface
  Améliorée, activée au départ : la carte glisse sous le groupe et celui qui marche glisse jusqu'à la case suivante -
  dans les villes, en extérieur, en combat et sur la carte du niveau entier du donjon - le jeu lui-même avançant
  toujours d'une case à la fois) et la carte du donjon (celle de Rétro). La Police est l'une de quatre, dans l'une ou
  l'autre interface : **SixtyFour**, celle propre à l'interface Améliorée ; **Lisible**, Atkinson Hyperlegible Mono,
  faite pour être facile à lire, en ExtraBold ; **Dyslexie**, OpenDyslexic Mono, pour les lecteurs dyslexiques ; et
  **DOS**, les lettres 8 sur 8 du jeu de 1988 (sans accents). Lisible et Dyslexie composent aussi les pages
  d'histoire, dans l'une ou l'autre interface ; SixtyFour et DOS les laissent dans leurs polices d'époque. Un joueur
  déjà dans l'interface Rétro commence sur DOS.
- **Réglages** (menu Pause) : Éco. batterie (désactivée au départ : activée, la carte cesse de bouger une
  minute après le dernier appui, jusqu'au suivant, et l'écran n'est dessiné et une manette lue que lorsqu'il y a
  quelque chose à montrer ou une manette à lire - pour un téléphone laissé avec le jeu ouvert), l'export et
  l'import de la partie sauvegardée, et l'oubli des fichiers installés. Dans chacun, chaque réglage dit ce qu'il
  fait au pied de la liste tant que la barre est dessus.

## Journal, carte, aide, astuces et triches

- **Le journal**, qui dit « Journal mis à jour » quand il prend une note : où en est la quête, une ligne pour chaque
  partie avec son compte - les quêtes de sanctuaire accomplies (la ligne de chaque sanctuaire disant où en est sa
  quête - ordonnée, répondue ou accomplie - et son indice ce qu'elle veut ensuite : le Codex, ou de nouveau le
  sanctuaire), les donjons descellés, les Lieux accomplis (plus bas), les éclats trouvés (chacun par son principe :
  tenu, utilisé sur son Shadowlord, ou encore perdu), les Shadowlords tués, les Mots de passe (celui de la Résistance
  et celui de Blackthorn, chacun sur sa ligne une fois entendu ; jusque-là « Mystère... », sans dire à qui il est),
  l'Équipement (la Couronne, l'Amulette et le Sceptre de Lord British parmi eux, chacun rapporté à ce qu'on en tient :
  un compte, les pierres de lune et les moongates franchies sur huit, ou tenu), les **Trésors** (facultatifs, et dit
  comme tel : les seize trouvailles cachées uniques en leur genre - les six Armures mystiques et les six Épées
  mystiques, les plans du HMS Cape, l'Épée du Chaos, l'Épée sertie et l'Ankh - chacune « Mystère... » jusqu'à ce
  qu'on l'ait découverte, puis ce qu'elle fait, les armes mystiques comptées sur six ; Y où elle gît), et les
  Compagnons qui peuvent se joindre au groupe - chacun s'ouvrant sur une ligne pour chaque. **La Voie** dit
  jusqu'où le groupe marche sur la voie de l'Avatar - le karma de la partie sauvegardée, que le jeu ne nomme jamais -
  par un mot, jamais par le nombre, dans les propres mots de 1988 : Dévoyé, Égaré, Chercheur, Sage (où commence un
  nouvel Avatar) et Éclairé. Chaque palier finit là où le jeu change : Gruman de Trinsic dit le mantra d'Honneur à
  partir de Chercheur, Annon de Britain le Mot de Despise à partir de Sage, et un guérisseur ne relève les morts sans
  qu'ils perdent de l'expérience que pour les Éclairés. Sa fiche dit ce que signifie le palier ; Y, comment on marche
  sur la Voie et on s'en écarte. Sous les **règles Moderne et Récit**, La Voie lit un karma propre au portage, tenu à
  côté de celui de 1988 (qui continue comme il était, et est celui que lisent les règles Classique) : quatre
  réserves - en paroles, en actes, au combat, dans la quête - chacune de 0 à 99, A sur La Voie montrant chacune par
  son mot et sa fiche la vertu la plus montrée là. Les choix en conversation comptent une fois chacun (les dilemmes
  faisant croître la vertu choisie - « Art thou afraid? » oui pour l'Honnêteté, non pour la Vaillance), les actes
  encore et encore (aumônes, prisonniers libérés, vol, mal), le combat par les combats gagnés et fuis ; l'ensemble
  pèse surtout les paroles et les actes, le combat le moins, et le plus faible des trois le retient. La quête est le
  voyage : de rien à une nouvelle partie à environ 99 à sa fin, par ses jalons - Novice, Voyageur, Éprouvé, Champion,
  Légende - ajoutant jusqu'à 10 à l'ensemble. Rien n'en est dit : là où un acte l'a fait bouger, les propres mots du
  jeu pour l'acte sont teintés dans le journal, d'un bleu léger pour une hausse et d'un rouge léger pour une baisse
  (interface Améliorée seulement). La conception est dans docs/superpowers/specs/2026-10-17-modern-karma-design.md.

  <img src="screens/journal-path.jpg" alt="La Voie du journal : en paroles, en actes et au combat Sage, dans la quête Novice, avec la fiche de En paroles au-dessus du groupe" width="640">

  **Lieux** (d'après les Villes du portage d'Ultima III) s'ouvre sur les villes, les châteaux et villages, les forts,
  et les phares et huttes, chaque sorte avec combien de ses lieux sont faits : un lieu est « Mystère... » jusqu'à ce
  qu'on le voie sur la carte ou que quelqu'un le nomme, puis ce que la carte l'appelle (« Ville ? », « Fort ? »)
  jusqu'à ce qu'il soit nommé, puis, une fois que le groupe y est entré, ses indices tous entendus (« Britain 3/7 »),
  A sur lui les indices entendus là, Y où il gît et qui y a encore un indice à dire. Les indices d'un lieu sont lus
  dans les propres fichiers TLK du joueur : chaque ligne que peuvent dire ses habitants qui nomme une chose de la
  quête, comme les indices ci-dessous sont tenus, ne comptant que ce qui est dit, jamais une question qui demande - un
  secret dit sans détour aussi, un mantra ou un Mot de pouvoir dit clairement (« SUMM is the chant that thou dost
  seek! ») ou à l'envers, comme le dit Goeth de Jhelom, et ce que le jeu dit là où serait une question, quand il le
  dit (le mot de passe de Chamfort, l'Amulette de Dame Tessa) ; l'un est entendu quand il est prononcé. Une ligne
  jamais entendue de quelqu'un parti du lieu - joint au groupe, ou tué - n'est plus comptée, si bien que le lieu peut
  tout de même être fait. Un donjon est aussi « Mystère... » jusqu'à ce que son entrée soit vue, son nom ou son Mot
  entendu, ou que le groupe y soit entré. Les propres choses de la quête - la Couronne, l'Amulette et le Sceptre, le
  tapis volant, les clés-crânes, l'Insigne noir et les moongates - sont chacune « Mystère...? » jusqu'à ce que
  quelqu'un en parle ou que le groupe la tienne, et un compagnon que le groupe n'a pas rencontré est désigné par son
  état (« Mage...? ») jusqu'à ce qu'on lui ait parlé ou qu'on l'ait nommé ; Y donne toujours l'indice. La ligne sous la
  barre qui a quelque chose à dire l'affiche au-dessus du groupe, comme une fiche : un sanctuaire ou un donjon ce que
  le groupe en sait (« Un mystère... » jusqu'à ce qu'il y ait quelque chose, puis trouvé - vu sur la carte - son
  mantra ou son Mot une fois entendu, et où en est sa quête ou s'il est descellé) ; un Shadowlord son nom, une fois
  entendu (sur sa ligne aussi, jusqu'à ce qu'il soit tué), et s'il est en liberté ou tué ; un équipement à quoi il
  sert ; un compagnon son état et où il se trouve ; les Sanctuaires que l'Avatar y est attiré. Une ligne avec un
  indice dit « Y : Indice » au pied de la fiche, et Y le donne : où est le lieu et qui sait ce qu'il veut, jamais le
  mantra ou le Mot eux-mêmes - dans le journal, ou, trop long à lire là (la quête de la Couronne, le chemin de Doom),
  dans un lecteur à part. Une ligne qui nomme un lieu - un sanctuaire, un donjon, une ville, un château, un fort, un
  phare ou une hutte, une fois qu'il n'est plus un mystère - dit aussi « X : Voir » là, et X (Q ou C sur un clavier lu
  comme une manette, X avec la saisie Classique) ouvre la carte dessus : choisi et nommé, sur Britannia ou l'Underworld
  selon où se trouve son entrée (Doom en dessous), et marqué bien que le groupe n'en ait fait qu'entendre parler ;
  fermer la carte revient au journal sur la même ligne. Et les indices que les citadins ont donnés, gardés avec la
  partie sauvegardée : chaque réponse qui nomme une chose de la quête (un mantra, un Mot de pouvoir, un éclat, un
  Shadowlord, les regalia...) gardée en entier, une fois, avec qui l'a dite, où et quand (le nom d'un Shadowlord aussi
  un indice, dit sans le mot Shadowlord) - au plus 200, les plus anciens cédant la place - et lus par sujet : Mantras,
  Mots de pouvoir, Shadowlords, Éclats, Lord British, le Codex, la Résistance, l'Underworld et Doom, et Autres, chacun
  avec son compte et une page à lui, les plus récents d'abord. Ce que le groupe a lui-même tapé n'est jamais un indice.
  Quelqu'un trouvé endormi n'est pas noté : le journal dit quand il se réveille (« The sleeper awakens at 5 PM. »),
  si bien que le groupe peut alors l'Attendre sur place - ou, son heure venue et lui pas encore levé, « The sleeper
  stirs. ». Un indice sur des choses dont la quête est quitte - la quête de sa vertu accomplie, son donjon descellé,
  son Shadowlord tué, son éclat ou ses regalia tenus - est grisé et mis après le reste, et compté à part (« Mantras
  1/3 » : un reste à utiliser, sur trois).

- **La carte** : la carte avec laquelle le groupe est parti - les côtes de Britannia dessinées à l'encre sur papier d'après le
  propre BRIT.DAT du joueur, les lieux que connaissait le cartographe marqués en brun (comme la carte de tissu dans la boîte :
  ses villes, châteaux, forts, villages, phares, sanctuaires et moongates, mais ni hutte ni donjon tant que le groupe ne l'a pas
  trouvé ou entendu nommer - un donjon par son Mot de pouvoir aussi, comme le compte le journal - dessinés du même brun,
  dans l'Underworld aussi, jusqu'à ce que le groupe le voie), et les noms que donne la carte de tissu à la terre - ses mers,
  baies, îles, forêts et plaines, comme ses runes les lisent - chacun une croix là où les runes sont écrites ; avec ce que le
  groupe a vu lui-même peint par-dessus. Elle remplit l'écran, un quart du monde sur son côté le plus court au double de la
  taille, raccordée par-dessus les bords comme le monde boucle, et s'ouvre sur le groupe : là où il se tient clignote (sur le
  lieu où il est entré, quand il est dans un), une marque propre nommée par l'Avatar. La croix passe du groupe à chaque lieu
  marqué, la carte glissant pour centrer chacun ; Y revient au groupe, et un glissement déplace la carte. Une légende dans
  le coin inférieur droit, sa boîte faite au nom, nomme le lieu choisi - par ce à quoi il ressemble (« Ville ? », « Fort ? »)
  jusqu'à ce que le groupe y soit entré ou ait entendu quelqu'un le nommer ; un donjon ne se nomme qu'avec le mot donjon, une
  hutte avec son gardien, un sanctuaire avec sa vertu. L'Underworld n'a pas de carte dessinée et est sombre jusqu'à ce qu'on
  l'ait parcouru. Une image de la carte de tissu qu'un joueur place à côté de la page (sous le nom `U5map.jpg` ; aucune n'est
  livrée) est aussi l'une des cartes. Une moongate que le groupe a empruntée dit où elle menait, par ce que la carte appelle ce
  lieu. Dans une ville, un fort ou un château la carte s'ouvre sur ce niveau ; dans un donjon, sur la grille de cases de ce
  niveau - là où se tient le groupe clignote sur celle d'une ville, fixe sur celle d'un donjon. Un sous-sol (celui de Yew, par
  la cheminée, celui de Lord British, celui de Blackthorn, celui de Doom) est cartographié tel que le groupe l'a vu, comme tout
  autre niveau. Haut et bas sur la croix parcourent les autres niveaux du lieu que le groupe a vus, plus haut et plus profond.
  Sur Britannia ou l'Underworld, A sur une ville, un fort, un château, une hutte ou un donjon où le groupe est allé ouvre sa
  carte, comme celle du portage ultima3 : sur le premier niveau d'une ville, le niveau le plus haut vu d'un donjon - le plus
  profond, ouvert depuis l'Underworld - haut et bas parcourant les niveaux vus, et B revenant au monde. Monter depuis le
  niveau le plus haut d'un lieu remonte aussi au monde : à celui d'où on l'a ouvert, ou, sur le lieu où se trouve le groupe, à
  Britannia. Dans les règles Moderne et Récit une gemme de Vision - et In Quas Wis, le parchemin de Vision et la vision d'une
  boule de cristal, qui montrent la même chose - garde sur la carte la forme de ce qu'elle a montré : les montagnes et pics
  dans sa fenêtre sur le monde (la roche de l'Underworld avec eux), les murs, créneaux, meurtrières et fenêtres d'une ville, et
  la roche autour des passages qu'elle a atteints dans un donjon. Rien d'autre : ni sol, ni eau, ni porte, ni toit, ni mobilier,
  ni la case propre d'un lieu (une gemme ne trouve ni ville, ni sanctuaire, ni donjon), ni porte cachée, qui reste un trou dans
  le mur où elle se cache jusqu'à ce que le groupe la voie. La vue elle-même garde la taille et la fenêtre de 1988 - les 32 sur
  32 cases autour du groupe, quatre pixels la case, au milieu du carré de la carte - mais l'aspect Standard dessine chaque case
  comme sa propre tuile, réduite, le sol posé sous ce qui s'y dresse comme le fait la vue de la carte, et le groupe comme sa
  propre silhouette, qui clignote. Les autres aspects gardent les points et les lignes de 1988 et la case inversée. Dans les
  règles Moderne et Récit elle montre aussi qui s'y tient - les créatures, les citadins et gardes, les navires, chevaux et
  tapis laissés çà et là (un point jaune dans les symboles de 1988) - dans un cadre, nommé dessous : Voir une gemme, In Quas Wis,
  parchemin de Vision ou Boule de cristal. Classique ne montre que le sol, comme 1988.

  <img src="screens/map.jpg" alt="La carte de tissu : les côtes de Britannia à l'encre sur parchemin, ses lieux en brun, les forêts et montagnes que le groupe a vues peintes par-dessus, et la marque propre du groupe nommée Avatar" width="640">

- **L'aide**, comme celle du portage ultima3 : de courtes pages sur les commandes, un combat, les donjons, et comment l'aspect utilisé
  montre le groupe. Pour une manette elle s'ouvre sur une image de celle-ci, dessinée comme le jeu dessine - une manette carrée
  dans les gris de l'EGA, ses boutons de face des lettres de la police propre au jeu dans leurs couleurs - avec ce que fait chaque
  bouton dessous (l'image du README est cette page).
- **Astuces**, pour un nouveau joueur : premiers pas depuis la hutte d'Iolo, nourriture, réactifs, soins, camper, poison, magie,
  progression de niveau, parler, jour et nuit, donjons, portes, vertu, voyage et la quête. Le premier tour d'une nouvelle partie y
  renvoie. Les premiers combats d'un personnage donnent chacun une astuce dans le journal, une par combat et chacune une fois : X
  pour une attaque éclair, Y pour lancer un sort, puis LB/RB pour passer d'une cible éclair à l'autre - les touches du clavier
  (C, Y, [ ou ]) quand le clavier a été pressé en dernier. Elles attendent, à partir de la prochaine pas encore donnée, tant que le
  clavier est lu comme des lettres (Classique) ou qu'Attaque éclair ou Cible éclair est coupée, et celles des gâchettes tant que
  le pavé tactile, qui n'en a pas, a été pressé en dernier ; la partie sauvegardée garde lesquelles ont été données.
- **Triches**, dans le menu pause sous Aide : une restauration complète (la coque du navire aussi), l'or, la nourriture, les gemmes, les
  clés et les torches, cinq Épées de verre, et les réactifs - ce que donnerait un long travail de routine, pour qui préfère s'en passer - Renouveler la
  vertu, qui relève le karma caché à 75 s'il est plus bas (là où la mort du groupe le mettrait, et assez pour chaque mot que les
  citadins gardent pour les vertueux), le disant dans les propres mots du jeu et jamais par un nombre, Ajouter un mot, qui rend connu
  un mot d'un guide comme s'il avait été entendu, et Retour au château, une échappée vers chez soi : la fin de la résurrection par Lord
  British d'un groupe tombé, seul - « Vertigo... », et le groupe à pied dans son château à six heures du matin, rien d'autre de changé.
  Rien de cela n'était dans le jeu de 1988.

## Corrections du jeu de 1988

Comment les plus importantes ont été trouvées - dans le code machine du jeu DOS, et tranchées sur les
disquettes Apple II d'origine - est raconté dans [Corriger le jeu de 1988](fixing-1988.md).

- **L'armure protège.** Dans le jeu DOS de 1988 elle ne faisait rien : les dégâts d'un coup étaient réduits par
  un octet de la fiche du membre, 7 pour tout le monde et jamais modifié, et la routine qui totalise l'armure
  portée, compilée pour comparer chaque objet à -1 non signé, n'en comptait jamais aucun et n'était jamais
  appelée en combat - si bien que le sort Protection, qui s'y ajoute, ne faisait rien non plus. L'original
  Apple II totalise l'armure, et le portage aussi (avec l'aide des règles Récit ou Moderne, si on le veut). La
  potion de sommeil et l'Épée de verre ci-dessous étaient, comme elle, justes sur l'Apple II.
- **Le coup d'une créature est tiré au sort.** Le jeu PC de 1988 prenait toute l'attaque d'une créature à
  chaque coup - les 30 d'un dragon à chaque fois - là où l'Apple II en tire de 1 à elle, comme les dégâts d'une
  arme sont tirés ; le portage la tire comme l'Apple II, si bien qu'un coup vaut en moyenne environ la moitié de
  celui du jeu PC. Avec les règles Récit et Moderne les gros frappeurs - une gargouille, un démon ou un dragon -
  tirent la moitié de leur attaque pour tout (un dragon de 15 à 30), pour qu'un groupe qui vient de commencer ne
  puisse en survivre à un ; Classique garde le 1 à elle de l'Apple II.
- **Une créature du côté du groupe frappe avec sa propre compétence.** Un démon invoqué ou un ennemi charmé, que le
  joueur commande, attaque sans arme, et pour une créature qui n'en a pas le jeu DOS ne lisait aucune stat - sa
  chance de toucher valait ce qui traînait dans un registre. Le portage lui donne sa propre force ou dextérité,
  comme à un tour qui lui est propre contre le groupe.
- **L'évasion d'une créature est une fuite.** Une fois que chaque membre avait quitté le terrain, une créature du
  groupe qui s'échappait en balayait aussi les ennemis, et le combat finissait comme une victoire - une salle de
  donjon nettoyée par elle. Désormais elle part seule, et le combat finit comme la fuite des membres.
- **Les nombres aléatoires sont aléatoires.** Le jeu de 1988 les tirait d'un nombre de 16 bits avancé toujours de
  la même façon, qui tournait en boucles - une partie amorcée dans l'une d'elles voyait ses jets revenir tous les
  40 ou 82 - et liait chaque jet au précédent : la case aléatoire d'un combat, où un démon est invoqué ou une
  créature se téléporte, ne pouvait être que l'une de 63 des 121 du terrain. Le portage prend ceux du navigateur.
  (Les arbres d'une ville flétrie tombent toujours de la même façon chaque jour, d'après les nombres de 1988.)
- **La potion de sommeil endort celui qui la boit.** En combat, 1988 endormait celui qui se tenait au numéro du
  buveur dans le groupe - un autre membre, ou un ennemi - une fois que quelqu'un devant lui était tombé.
- **Les regalia gardent leur pouvoir.** L'Amulette, la Couronne et l'Insigne noir ont chacun un emplacement à eux,
  un seul porté à la fois : en 1988 ils partageaient celui du sort durable, si bien qu'un sort lancé ou une nuit de
  repos leur retirait leur pouvoir sans un mot. Une sauvegarde d'avant est reprise.
- **Une Épée de verre se brise.** En 1988 elle se brisait dans la main du mauvais membre une fois que quelqu'un
  devant son porteur dans le groupe était tombé, si bien qu'elle était gardée pour toujours, un coup sûr mortel à
  chaque coup. Elle se brise désormais dans la main de son porteur ; Triches en donne cinq d'un coup à qui en veut.
- **Un membre empoisonné ne meurt plus à l'auberge pendant la nuit** : il se réveille toujours empoisonné à la moitié
  de ses points de vie (avec les règles Récit ou Moderne).
- **Un lit où l'on dort après minuit** réveille à l'heure demandée (le jeu de 1988 dormait une heure de plus).
- **Plus de combattants fantômes.** Une créature invoquée, divisée ou posée dans une salle alors que chacune des 32
  silhouettes du terrain était prise - cadavres, coffres, butin et champs en tiennent - restait un monstre vivant
  avec la silhouette que sa place avait eue en dernier : il se battait, et déplaçait cette silhouette, celle d'un
  membre du groupe même, jusqu'à être abattu. Elle n'est plus placée.
- **Un corps sous l'or est trouvé.** La fouille de 1988 ne regardait que ce qui était au-dessus d'une case ; un
  cadavre sous l'or qu'un autre avait laissé n'était jamais fouillé.
- **Ce que le groupe laisse reste où il l'a laissé.** En 1988 un véhicule laissé derrière, une chose trouvée et les
  créatures alentour partageaient une seule table de 32 silhouettes, et quand elle était pleine la suivante prenait le
  premier emplacement, quoi qu'il contienne : en pleine mer près du Codex la nuit, une mer de navires pirates la
  remplissait, et une frégate, un esquif ou un tapis volant qu'on venait de quitter disparaissait sous un monstre marin.
  Une chose trouvée dans une ville et quittée était la première prise pour ses habitants, et perdue pour de bon, comme
  elle avait été trouvée. Désormais chaque lieu - Britannia, l'Underworld, chaque ville et chaque donjon - tient la
  sienne, d'une visite à l'autre et dans la partie sauvegardée : trois chevaux, trois tapis volants, trois esquifs et
  trois frégates (un quatrième laisse partir le plus éloigné de son espèce, jamais un en vue ; avec les règles Récit et
  Moderne un tapis volant laissé traîner revient au tas une fois que le groupe est dans un autre lieu - un combat ou une
  échelle n'est pas un autre lieu - et le journal compte celui qu'on chevauche), et 24 choses qui traînent (les corps
  d'abord, puis la nourriture, puis l'or, puis les armes et le reste, puis les coffres, les plus éloignés d'abord).
  Les trouvailles uniques en leur genre - les plans du HMS Cape, les Armes mystiques, l'Épée du Chaos, l'Épée sertie et
  l'Ankh - sont tenues à part et jamais lâchées, et une pierre de lune déterrée, l'Amulette et les éclats sont tirés de
  leurs propres registres. Quand les créatures sont nombreuses, la plus éloignée hors de vue fait de la place à la
  suivante, et aucune n'arrive tant que toutes sont en vue. Une sauvegarde d'avant est reprise.
- **Une salle de donjon se gagne sur son propre étage.** Les plans de salles d'un donjon servent à plus d'un étage, et en
  1988 l'une gagnée n'importe où restait vide sur chaque étage où elle servait. Avec les règles Récit et Moderne la
  salle de chaque étage se gagne à part ; Classique les nettoie toutes d'un coup, comme 1988.
- **Les moments qui comptent attendent d'être lus.** Le jeu attend A ou Entrée là où le journal seul était facile à
  manquer : un Shadowlord qui reprend le Sceptre, la fin du groupe (« The party has perished! », avant que « All is
  lost » soit affiché), et la remontée dans l'Underworld hors d'un tourbillon. Le voleur à la tire du Shadowlord de la
  Fausseté dit désormais ce qui a disparu (« Missing: a gem. »), et un anneau qui disparaît au début d'un combat est
  nommé, avec à qui il était.
- **Les clés de Jeremy ne sont plus une réserve.** Le cuisinier de Yew dit « Have five! » et donne cinq clés avant de
  demander 50 pièces d'or pour elles, si bien qu'en 1988 celui qui ne pouvait pas payer les gardait quand même, et
  pouvait redemander encore et encore, jusqu'à 99 - ou le refuser (« Scoundrel! », 3 de karma), et les garder aussi.
  Les clés non payées ne laissent désormais pas plus de cinq au total : assez pour qu'un prisonnier emmené à la prison
  de Yew, clés disparues, ouvre la cellule, puisqu'il attend près de sa porte chaque matin et chaque soir. Celui qui
  paie en reçoit cinq à chaque fois.
- **Une arrestation dit où le groupe se réveille.** Venant sans résister, le groupe est assommé et se réveille dans la
  prison de Yew, comme en 1988, qui ne disait rien de plus que « Thou dost awaken to... » - dans une ville de l'autre
  côté de la mer de celle où il a été pris, son navire laissé là. Le journal dit désormais « You are knocked out and
  awaken in an unknown location... » la première fois, et « You find yourself in the Yew jail again... » chaque fois
  après (gardé avec la sauvegarde).
- **Un prisonnier libéré a un mot de remerciement.** Libéré des ceps ou des fers (« I thank thee! », 2 de karma), un
  prisonnier perd sa conversation et erre dans la ville, comme en 1988, qui répondait ensuite « No response! » à jamais ;
  il dit désormais « Thank ye! ». Marcher dans l'un lui parle, jamais ne l'attaque.
- **Deux conversations avaient perdu un mot, et le retrouvent.** Weblock, le guide du palais de Blackthorn, répondait à
  Gorn par « hass » : deux chaînes de son fichier avaient été échangées, et « He is a prisoner in the dungeon! » - destiné
  à Gorn et à Hassad à la fois - ne pouvait jamais être entendu. Le « Art thou the one true Avatar? » de Sir Arbuthnot de
  Greyhaven avait perdu le Oui qu'il attend, si bien que son « 'Tis indeed an honor! » (et sa demande du nom de l'Avatar)
  était hors d'atteinte. Les deux sont corrigés à la lecture du fichier par le jeu, qui est laissé tel quel
  ([Corriger le jeu de 1988](fixing-1988.md#deux-conversations-auxquelles-il-manque-un-mot)).

## Sauvegarde

Le jeu se sauvegarde de lui-même, comme le fait le portage ultima3, chaque fois que le groupe passe de l'extérieur à
l'intérieur d'un lieu - une ville, un château, un fort, une hutte ou un donjon - ou en sort (jamais aux portes à
l'intérieur d'un lieu), et dit « (sauvegardé) » quand c'est fait ; ce qui est sauvegardé est toujours le groupe dehors, sur
la case du lieu. Il se sauvegarde aussi à Quitter (Q) et depuis le menu pause, dans le stockage du navigateur. Le
navigateur est prié de garder le stockage de la page, et un onglet de navigateur iOS est averti, une fois par jour, des
sept jours de WebKit.

**Personnages.** Plusieurs personnages peuvent être gardés sur une machine - des gens qui la partagent, ou les parties
côte à côte d'un seul joueur - chacun avec ses propres sauvegardes (la dernière et les sept d'avant) et tous ses propres
réglages, jeu, aspect, son et saisie confondus. Nouveau personnage en ajoute un, avec une copie des réglages utilisés,
et ne remplace personne. Avec un seul personnage Poursuivre le voyage entre directement ; avec plusieurs il demande
_Quel voyageur ?_, la dernière sauvegarde la plus récente d'abord, chacun par nom et niveau, où ils sont et quand ils
ont sauvegardé pour la dernière fois, et sa dernière ligne, Supprimer un perso..., en laisse partir un avec toutes ses
sauvegardes après une double demande ; Supprimer un perso, une ligne propre au titre chaque fois qu'un personnage est
gardé, fait de même pour n'importe lequel, le seul aussi (Poursuivre le voyage devenant alors grisé). Une version plus
récente (dans les applis, une version plus récente ; dans le navigateur, un build téléchargé) a une ligne à elle, Mise à
jour (1.1.44), et les lignes du titre défilent là où elles sont plus de huit dans sa boîte. Huit personnages sont le
maximum gardé - chacun avec jusqu'à huit sauvegardes, bien en deçà des quelques mégaoctets du navigateur : à huit,
Nouveau personnage propose d'en supprimer un à la place, et Importer ne prend qu'une partie d'un personnage déjà gardé
(Remplacer). La liste des personnages ne peut perdre personne : si elle était endommagée, ou non écrite quand on crée un
personnage (stockage plein), chaque personnage est toujours retrouvé par ses sauvegardes, et la première sauvegarde d'un
nouveau n'est jamais mise à la place d'un autre. Le titre montre l'aspect du dernier personnage et joue sa musique, et ses
Réglages sont les siens. Un personnage repris ne part de rien de ce qui est à quelqu'un d'autre : sa propre carte et ses
propres mots. Les sauvegardes d'avant les personnages sont réparties entre leurs Avatars au premier démarrage de cette
version, chacun avec les réglages alors utilisés. Un personnage joué dans deux fenêtres à la fois - chacune sauvegardant
par-dessus la partie de l'autre - est averti dans les deux à l'invite de commande suivante, une fois pour chaque autre
fenêtre ; des fenêtres jouant des personnages différents n'ont rien à voir entre elles.

**L'Ultima V de Steam.** L'appli bureau peut être ce que Jouer de Steam lance pour un exemplaire d'Ultima V acheté là
(le menu Steam (beta) du titre, chaque option désactivée jusqu'à ce qu'on l'active ; voir
[L'Ultima V de Steam](steam.md#jouer-via-steam)). Avec Cloud Steam activé, ses sauvegardes sont gardées avec Steam, dans
le dossier du jeu par compte et synchronisées par Steam Cloud, à part de celles de tout autre lancement ; Exporter et
Importer font passer une partie de l'un à l'autre. Le titre de la fenêtre et l'écran titre disent Ultima V Enhanced
Edition et la version, et Réglages se termine par les deux, une ligne chacun.

La sauvegarde est vérifiée : chaque sauvegarde est relue avant que le jeu dise « (sauvegardé) » ou « Fait ! », et là où elle ne
peut être gardée (stockage plein ou fermé, comme dans une fenêtre privée) le journal dit « Non sauvegardé ! » et les sauvegardes
d'avant sont laissées telles qu'elles étaient. Le jeu garde les sept sauvegardes d'avant la dernière, huit en tout, faites
à la main ou à une porte, et une sauvegarde d'une partie où rien n'a été joué depuis n'est pas gardée deux fois ; quand le
stockage est plein, la plus ancienne sauvegarde antérieure - de n'importe qui - fait de la place, et la dernière sauvegarde
de personne jamais. Si la dernière sauvegarde ne se lit pas, la plus récente antérieure est reprise à la place. Les
sauvegardes sont gardées compressées (deflate, en ASCII simple) : la sauvegarde d'une longue partie - chaque carte parcourue,
tout le vocabulaire entendu, un journal plein - dépasse cent mille caractères en texte et fait bien moins de la moitié une
fois gardée, si bien que huit tels personnages gardent leurs huit sauvegardes chacun dans les cinq millions de caractères
d'un navigateur. Les sauvegardes gardées en texte auparavant se lisent toujours.

Quand tout est perdu, trois choix sont proposés : Charger la dernière sauvegarde, Charger une sauvegarde antérieure, et
l'aide de Lord British. Les sauvegardes antérieures sont listées de la plus récente à la plus ancienne, chacune avec l'heure
à laquelle elle a été faite par l'horloge du joueur (« 1 oct., 16 h 35 ») et où (« Yew », « Wrong, niveau 3 »,
« Britannia ») ; B revient aux trois choix. Charger une sauvegarde du menu Pause propose la même liste, la dernière
sauvegarde d'abord, et demande avant d'en reprendre une.

**Quand quelque chose casse.** Une erreur que rien n'attrape - un plantage en pleine partie, ou un échec au démarrage - met
une boîte sur l'écran disant que le jeu a rencontré un problème et que la dernière sauvegarde est gardée, avec deux choix, à
la croix et A, au clavier, à la souris ou au toucher : Copier les détails (la version et le build, l'heure, le navigateur, la
requête de la page et chaque erreur avec sa pile, pour un rapport de bug ; là où le presse-papiers est refusé ils sont laissés
sélectionnés, pour les copier à la main) et Recharger, qui relance la page. Haut et bas font défiler les détails. Une seule
boîte s'ouvre : les erreurs suivantes rejoignent ses détails, une erreur répétée étant comptée. Ce qui n'est pas du jeu n'ouvre
rien - une extension de navigateur, le « Script error. » caché d'un autre site, l'avertissement ResizeObserver, une requête
annulée. Dans l'appli bureau, un moteur de rendu qui meurt net est rechargé par la fenêtre, au plus trois fois par minute.
L'appli bureau vérifie aussi son propre code au chargement (l'intégrité ASAR d'Electron et les fuses charger-seulement-depuis-ASAR,
avec l'exécution comme Node, NODE_OPTIONS et l'inspecteur désactivés) : une copie altérée refuse de démarrer.

Exporter et Importer (Sauvegardes dans le menu du titre, Réglages en jeu) se font tout à l'écran, si bien qu'une manette peut les
faire, un personnage à la fois : la partie en cours, ou au titre celle choisie (_Exporter la partie de qui ?_, là où il y en a
plusieurs), part avec ses réglages vers le presse-papiers ou un fichier (`ultima5-Name-YYYYMMDD-HHMM.json`), et revient de l'un ou
l'autre, vérifiée - un fichier qui n'est pas une sauvegarde d'Ultima V dit pourquoi - comme un nouveau personnage une fois Ajouter
choisi ; là où un du même nom est gardé, Remplacer le met à la place de sa partie (la partie remplacée gardée parmi ses sauvegardes
antérieures) et Garder les deux l'ajoute à côté. Un fichier d'avant les personnages, sans réglages, prend une copie de ceux utilisés.
Un export est de l'ASCII 7 bits sur une seule ligne - toute autre lettre d'un journal écrite comme son échappement JSON - si bien
qu'il passe intact par le courrier, la messagerie et les presse-papiers ; et ce qu'ils font au texte en chemin (lignes coupées,
guillemets courbés, une marque d'ordre des octets, des espaces de largeur nulle ou insécables insérées) est défait à l'Import, où
le texte ne se lirait pas tel qu'il est venu. Dans l'appli Android, « To a file » d'Exporter ouvre le sélecteur propre à Android pour
l'endroit où va le fichier, proposé sous ce nom ; le nom peut y être changé, et le jeu dit le nom sous lequel il a été sauvegardé.
Annuler le sélecteur ne sauvegarde rien. « Depuis un fichier » d'Importer ouvre le sélecteur d'Android pour un fichier à lire.

## Sous le capot : comment est dessinée l'interface Améliorée

- **L'écran** fait 1280 sur 800, quatre fois celui de l'EGA dans chaque sens, une tuile de 64 pixels. Le canvas a les
  propres pixels de l'affichage : l'image y est agrandie au pixel le plus proche, chaque bord net (`?scale=smooth` montre
  l'autre solution : agrandie à bords carrés jusqu'au nombre entier au-delà puis réduite en lissé), et rendue plus petite,
  sur un petit téléphone, lissée.
- **Le cadre et les menus** (ceux de l'aspect Remastered ; tout autre aspect a le cadre plat propre à sa machine) sont le
  cuivre Standard d'ultima3, taillé à la propre taille de l'écran plutôt que colorié en blocs EGA : la forme du cadre (et son
  bord sombre) suivie le long de chaque courbe et de chaque extrémité inclinée, et biseautée comme l'est le cadre de ce
  portage, une arête de lumière le long d'un bord tourné vers le haut ou la gauche et de l'ombre le long d'un pied. Les
  embouts de chaque côté du titre d'une bordure, et l'invite du journal, sont dessinés comme ceux de ce portage (les pièces
  propres de ce portage, `standard-caps.png`, là où aucune barre n'en rejoint une).
- **Le cadre prend la couleur de l'endroit où se trouve le groupe**, la lumière et l'ombre de son cuivre gardées : cuivre
  dans une ville, un château ou un fort - sûrs - et pourpre dans une ville où se trouve un Shadowlord ; bleu dans Britannia
  et en mer, d'un quart plus sombre la nuit, son crépuscule et son aube ceux du monde (sombre de 20 h à 5 h, le crépuscule
  du jeu entre les deux, adouci minute par minute ; une nuit au camp le change d'un coup) ; un or doux à un sanctuaire et
  au Codex ; gris dans un donjon, plus sombre à chaque niveau vers le bas, le plus sombre dans l'Underworld. Un combat ou un
  camp est coloré comme l'endroit où il est ; le titre, les pages d'histoire, la mort et la fin restent cuivre. Chaque ton
  est aussi clair à l'œil que le cuivre, les menus et dialogues avec lui, et il change d'un coup.
- **Le lettrage** est composé dans une vraie police à la propre taille de l'affichage sur chaque cellule de texte, net quelle
  que soit la taille de la fenêtre : Sixtyfour (Jens Kutilek, licence SIL Open Font 1.1, `public/fonts`), ses traits un peu
  épaissis, ou la police choisie dans Apparence - Atkinson Hyperlegible Mono (le Braille Institute of America, licence SIL
  Open Font 1.1) ou OpenDyslexic Mono (Abbie Gonzalez, opendyslexic.org ; licence Bitstream Vera et CC BY 3.0) - ou, avec
  DOS, les propres glyphes du jeu. Chaque lettre est gardée tant que les pixels de sa cellule restent tels que le jeu les a
  dessinés, et disparaît dès que quelque chose est dessiné par-dessus (la police Standard du portage ultima3,
  `standard-font.png`, n'est dessinée que jusqu'à ce que les polices soient chargées, ou là où elles ne peuvent l'être). Les
  propres symboles du jeu - le curseur d'attente, les regalia, la boîte d'une liste, les lunes et les icônes - sont ses
  propres formes, doublées deux fois et remplies en contours à la taille de l'affichage.
- **Les runes** sont composées en Britannian Runes II (son auteur est inconnu ; d'après
  [The Almighty Guru's Game Font Database, Ultima](https://www.thealmightyguru.com/GameFonts/Series-Ultima.html)), et leur
  anglais en Sixtyfour, la police propre au lettrage, les runes qui valent deux lettres - TH, EE, NG, EA, ST - tenues à une
  cellule chacune pour qu'une pancarte garde sa forme. Un mot dit en runes se lit de la couleur de ce qu'il est : un mantra,
  ou la réponse à la quête du Codex, bleu ; le Mot de pouvoir d'un donjon, le nom d'un donjon ou celui d'un Shadowlord, le
  rouge dans lequel ses pancartes sont taillées ; les syllabes d'un sort, un mot de passe ou une insulte, gris. Une pancarte
  sur le mur d'un donjon est taillée dans les mêmes runes, gravée de ce rouge dans une plaque aux couleurs des pavés, avec un
  bord biseauté et des boulons, plaque et lettres au grain plus grossier des propres images du couloir. Une pancarte se voit
  avant que le groupe se tienne devant (1988 n'en montre une que sur le mur juste devant) : deux cases plus loin dans le
  passage, plus petite, et sur les murs latéraux à côté du groupe ou de la case devant, fuyant le long du mur comme le font
  ses briques - dans ses seules runes, au grain du couloir, lisible seulement de tout devant. `standard-runes.png`
  (`npm run runes`, dessinée d'après Sixtyfour) tient lieu là où les polices ne peuvent être obtenues. Une ligne redessinée telle
  qu'elle était montre ses runes lues.
- **Les pages d'histoire** sont composées en IM Fell English (Igino Marini, licence SIL Open Font 1.1), toute la prose d'une
  page en un seul bloc, en drapeau à droite, dans l'espace libre de la page qui la laisse la plus grande, sa première lettre
  en UnifrakturMaguntia (SIL OFL 1.1), là où 1988 la justifiait autour de l'image.
- **Les images** que le jeu dessine sont celles de la propre copie du joueur, telles qu'elles sont montrées. L'introduction,
  les cartes de la gitane et la fin sont ses propres pixels dans ses propres couleurs, chacun un bloc carré. Dans l'aspect
  Remastered les murs et objets du donjon en vue subjective (DNG1-3.16, ITEMS.16) sont seulement recolorés - les couleurs du
  couloir, un mur dans la lumière de son donjon, chaque pixel un bloc carré, les pointillés et tramages tels que dessinés ; un
  squelette ou un éboulement se trouve là où son image diffère de celle du mur simple, une porte par ses propres couleurs. Les
  créatures du couloir (MON0-7.16) gardent leurs pixels dans les couleurs adoucies de Remastered, chacun un bloc carré aussi,
  comme PC EGA les dessine. La vue du donjon est montrée dans le carré de la carte telle qu'elle est dessinée, à quatre fois
  exactement de la page de couleurs propre, dans une bordure noire : agrandie pour le remplir, chaque pixel de quatre ou cinq
  du carré, les points d'un tramage battraient en bandes. Réduite à côté de la carte du niveau entier, chaque pixel est celui
  de la vue qu'il recouvre, pondéré par la part de chacun qu'il recouvre.
- **Les tuiles Remastered** sont dérivées à l'exécution du TILES.16 du joueur : détachées du sol sur lequel elles étaient
  dessinées, adoucies vers la palette Standard, recolorées là où une couleur se lisait mal, redessinées là où elles étaient
  des taches, et redérivées chaque fois que l'animateur EGA change une tuile. L'apparence de l'Avatar est peinte par des règles
  de région (peau, cheveux, habits principaux, liseré, couvre-chef, capuche du bouffon, barbe) par allure et par image.
  `````docs/standard-originals.md` est le relevé tuile par tuile.
- **Le haut-parleur PC** (les effets d'Upgrade (2001)) fait tourner les quatre routines sonores du jeu DOS comme leurs boucles
  tournaient à la vitesse de DOSBox.
- **Les suites d'effets** sont générées à l'avance, un fichier Opus par suite avec un manifeste de l'emplacement de chaque son
  dedans (`npm run sfx`, `web/tools/sfx/`) : les partitions par le moteur propre à chaque bande-son, la magie et les sons de
  choses faits une fois pour les trois, le tout vérifié contre la musique pour le volume et la dureté. La page garde les trois
  fichiers avec elle, hors ligne, et joue un effet comme une tranche de celui qui est choisi (`web/src/ui/sfxBank.ts`) ; la page
  de test des sons (`sounds.html`) les joue tous, et chaque air dans chaque arrangement dessous.
- **La couche de texte** garde la trace de ce qu'elle a dessiné, si bien qu'une superposition (le panneau du groupe pleine hauteur
  de l'interface Améliorée en est une) peut couvrir une partie d'une fenêtre de texte pendant que la fenêtre continue dessous :
  voir `docs/text-overlays.md`.

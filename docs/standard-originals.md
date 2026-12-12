# Aspect Remastered : les acteurs et le mobilier d'origine

*Ce sont les tuiles de l'aspect Remastered (Apparence, Look ; autrefois le jeu de
tuiles PC moderne, et avant cela l'aspect Standard). Les jeux des autres
ordinateurs sont `web/src/ui/appleArt.ts` et `web/src/ui/sheetArt.ts`.*

L'aspect Remastered dessine les acteurs EGA d'origine et le mobilier des villes,
leur fond détouré pour laisser voir le sol ou l'herbe Standard, retravaillés dans
la palette Standard. Aucun contour n'est mis dans les tuiles elles-mêmes : l'écran
dessine un fin trait noir autour de chaque personnage (autrefois le réglage
Contours ; toujours actif depuis novembre 2026). Les tuiles sont dérivées au
chargement du TILES.16 du joueur (le portage ne livre aucun art du jeu), et celles
que l'animateur EGA change (drapeaux, horloge, échelles selon l'heure du jour) sont
dérivées de nouveau à chaque tic.

Décidé le 2026-09-28 : acteurs plus mobilier ; pas de contour dans les tuiles (le
contour est devenu plus tard le réglage Contours) ; retravaillé en Standard ;
cascades redessinées dans les couleurs de l'eau.

Le fond sur lequel une tuile était dessinée se trouve à partir de son bord : parmi
le noir uni et le sol de briques, l'herbe, les montagnes, le plancher et le sol
hexagonal de l'EGA, celui que son bord ressemble le plus ; puis tout pixel qui lui
ressemble et qui touche le bord est retiré, si bien que le noir à l'intérieur d'une
silhouette (un œil, un vide) reste.

## Liste de contrôle

### Page des tuiles (tiles.html)
- [x] UX (PC EGA, Standard, ou les deux côte à côte), menus contextuels Tuiles et
      Contours, comme les a Réglages
- [x] Une tuile de carte cliquée ouvre le jeu dans une nouvelle fenêtre à côté de
      son meilleur exemple (Britannia, l'Underworld ou un niveau de ville : celui
      qui en a le plus de son espèce autour), dans une nouvelle partie jamais
      sauvegardée (?peek) ; le jeu accepte ?at=world:X,Y, under:X,Y et town:N:X,Y:L
- [x] Tuiles à parties transparentes dessinées sur leur vrai fond, pas sur du noir
- [x] Les quatre images d'animation d'une créature montrées comme une seule entrée,
      animée
- [x] Noms de tuiles corrigés d'après le texte de Regarder du jeu (142 guillotine,
      164 pancarte, 179 viande à la broche, 191 poêle chaud, 132 pilori, 139
      chevalet, ...)

### Acteurs (256-511) : les originaux
- [x] Tous les acteurs tirés des tuiles d'origine, fond détouré
- [x] Gardés Standard : clé (263), gemme (264), anneau (266) - le heaume, l'armure
      et la torche étant les originaux depuis la page des deltas
- [x] Or (258) : le sac, sans signe $
- [x] Vivres (271) : la forme d'origine, colorée en brun et non en or
- [x] Échelles à gravir (279, 280) : brunes, pas or
- [x] Esquifs (276, 277, 296-299) : bruns, pas blanc/or/turquoise
- [x] Navire pirate (300-303) : voiles presque noires, un drapeau noir et blanc
- [x] Assis et mangeant (304-315) : les chaises brunes, pas or
- [x] Âmes prisonnières dans le miroir (316-319) : cadre argenté, couronne retirée

### Tuiles de carte : les originales
- [x] Château (21), donjon (24), sanctuaire (25), ruines (26)
- [x] Lumière vive (42), sphère de cristal (41), lutrin (65)
- [x] Portes de cellule (151, 152)
- [x] Chaises (144-147) brunes comme celles des personnages assis, pour qu'une
      chaise ne change pas de couleur quand quelqu'un s'y assoit
- [x] Portes (184-187) et portes de cellule gardées entières : le sombre entre leurs
      planches et leurs barreaux n'est pas détouré
- [x] Mobilier : mât (66), pilier (70), enclume (88), télescope (89), étagère de
      fenêtre (90), plante en pot (91), bibliothèques (92, 93), pendules
      (128-131), pilori (132), menottes (133), grille (134), boulets de canon
      (136), tombe (137), pierre tombale (138), chevalet (139), clavecin (141),
      guillotine (142), chaises (144-147), tables (148-150), herse (153), tables
      avec nourriture (154-156), poteau indicateur (160), puits (161), poteau
      d'attache (162), bûches (163), pancarte (164), bureau (165), tonneau (166),
      fût de vin (167), coiffeuse (168), cruche (169), tapis (170), lit (171,
      172), commode (173), table de chevet (174), coffre de pied de lit (175),
      brasero (178), broche (179), canons (180-183), portes (184-187), lampadaire
      (189), candélabre (190), poêle (191), clôtures de bois (202, 203), fontaines
      (216-219), la Flamme (222), entrée effondrée (223), réverbère (224), sablier
      (232-235), étendards (236-239), enseignes de boutiques (240-249), horloges
      (250, 251), soufflets (252, 253)
- [x] Miroirs (157-159) : argentés, pas or
- [x] Échelles (200, 201) : brunes, pas or
- [x] Moongate (220) : le carré d'origine, une lueur à l'intérieur

### Les terres du monde (ajouté le 2026-09-28)
- [x] Les tuiles d'origine, entières : eau (1-3), marais, herbe, broussailles,
      désert, taillis, les forêts, collines, montagnes, pics, arbustes, herbe
      rocailleuse (4-15), désert aride (28), fleurs (30, 31), routes et terre
      battue (32-38, 48-51), les coins de côte (52-55, 228-231), rivières (96-105,
      108-111), cultures (44, 45), lave (143), pelouse (227). Les rivages, la terre
      battue et les bords entre sols sont toujours dessinés d'après la carte par-dessus,
      dans leurs propres couleurs.
- [x] La souche (43), l'arbre fruitier (46) et le cactus (47), posés dessus.
- [x] Les chemins (32-38) et les bords de terre (48-51) gardent les mouchetures de
      l'original pixel pour pixel, rien n'étant rempli : chaque moucheture est l'un de
      trois bruns (les deux plus clairs gardés sombres, pour qu'un chemin ne soit pas
      trop net), une sur dix une pierre gris sombre ; les brins sont ceux de l'herbe ;
      entre eux le fond de l'herbe, mais dans la bande d'un chemin (où l'original n'a
      pas de brins) une terre nue sombre, si bien qu'un chemin est une piste mouchetée
- [x] Les rivages, toujours dessinés d'après la carte (shore.ts), calés sur la
      grille des originaux - la ligne d'eau, les bas-fonds, les lignes sur l'eau et la
      berge humide en pixels EGA entiers, les lignes moins nombreuses et plus larges
- [x] Une frange de mouchetures de sable le long de toute côte d'herbe, de tout lac
      et de toute berge de rivière, dessinée d'après la carte : épaisse à la ligne
      d'eau, s'amincissant sur deux ou trois pixels vers l'intérieur ; un bord de terre
      dont les mouchetures font face à l'eau est de l'herbe unie, la frange à sa place
- [x] La terre d'une berge est l'herbe, jamais un chemin ou un bord de terre
      prolongé jusqu'à l'eau (ils faisaient des taches de piste brisées aux coins du
      lac)
- [x] Les routes, la terre battue et les bords entre marais, sable, lave et herbe
      dessinés tuile par tuile, comme les dessinent les originaux - les bords tramés
      de la terre Standard (wear.ts, soils.ts), sur sa grille de 32, ne faisaient que
      brouiller les pixels plus grossiers et mouchetés des originaux. Les rivages sont
      toujours dessinés d'après la carte.
- [x] Les deux couleurs de l'herbe choisies sur la page de l'herbe (grass.html) : son
      fond #162416 (le noir de l'EGA) et ses brins #1f361b. Là où une tuile a sa
      propre dispersion d'herbe (les collines, le donjon-fort), ses brins se
      reconnaissent à leur forme - un trait vert, du noir autour - et le noir ouvert
      qui les entoure est le fond de l'herbe ; un brin égaré laissé sur un endroit
      relevé est relevé avec son fond. Sous le monde, la terre, herbe comprise, est
      dessinée plus sombre et plus froide.
- [x] (Avant la page de l'herbe) l'herbe d'un cinquième plus sombre et d'un cinquième
      plus grise partout où elle se montre : l'herbe elle-même, et entre les buissons
      et les arbres, le long des routes, sur les berges de rivière et la côte, dans les
      cultures - un pixel vert est de l'herbe là où il est comme la tuile d'herbe et
      ce qui l'entoure aussi, si bien que les feuilles gardent leur lumière. Ce qui s'y
      dresse, et les rivages et bords dessinés par-dessus, la prennent de là.

### Choisi sur la page des deltas (deltas.html, 2026-09-28)
- [x] Relevés : la hutte (16), le sanctuaire du Codex (17), le donjon-fort (18), le
      village (19), la ville (20), la grotte (22), la mine (23), le phare (27), le pont
      (29), la bouche de la gargouille (56), le palais de Blackthorn (57), le château
      de Lord British (58-63), le tas de rochers (76), le mur de pierre (77), les ponts
      (106, 107), la jetée (71, relevée sur l'eau, ses planches et ses poteaux plantés
      dans le lac), la brique descellée (140), les torches murales (176, 177), les
      escaliers (196-199), les arches (225, 226), l'éclat (0), le sang (204),
      l'étincelle sombre (205), les yeux (206), et le heaume (265), l'armure (267) et
      la torche (269)
- [x] Entiers : plancher (64), planches (72, 73), meurtrière (74), fenêtre (75),
      porte dérobée (78), mur (79), créneaux (80-87), les fenêtres du Gardien (94, 95),
      cheminée (188), noir (255)
- [x] Les clous du plancher et des planches d'un gris aussi clair que le bois autour
      (0x606060), pas le gris clair de l'EGA
- [x] Les sommets blancs des créneaux d'un cinquième plus sombres (0xc0bdb3)
- [x] Voûte (135) : bâtie à partir du mur, une arche taillée dedans
- [x] Bastingage (67), le bastingage du navire : redessiné sur la grille des
      originaux - une poutre le long du pont, éclairée à l'ouest et ombrée à l'est, son
      ombre sur le pont, un chapeau de poteau boulonné toutes les huit lignes - relevé
      sur le pont

### Gardé Standard
Les toits (39, 40), les pavés (68), le sol hexagonal (69), la pierre blanche (254), le
champ de feu (221), les pièces d'angle (208-211), la clé (263), la gemme (264) et
l'anneau (266) ; la cascade (dessinée par-dessus la rivière, dans les couleurs de
l'eau d'origine).

### Cascades
- [x] Cascades (212-215) redessinées dans les couleurs de l'eau Standard, pour
      qu'elles rejoignent l'eau autour sans raccord : chacune est dessinée par-dessus
      la rivière nord-sud, ses berges et son rivage ceux de la rivière (shore.ts), la
      chute posée dessus - une lèvre d'écume, des traînées qui tombent, de l'écume au
      pied

### L'apparence de l'Avatar (Remastered)
- [x] Cinq silhouettes - guerrier (332), mage (320), barde (324), voleur (le bouffon,
      344), berger (le citadin, 336) - leur peau (8 teintes), leurs cheveux (8
      couleurs), leurs vêtements principaux et leurs finitions (12 teintes nommées, ou
      telles que dessinées) recolorés par des règles de régions (avatarRegions.ts)
- [x] Choisies après le nom et la façon dont l'Avatar est interpellé, dans la chambre
      du titre devant son miroir ; gardées dans la sauvegarde
- [x] Le « Art thou Male or Female? » d'origine posé comme « How art thou
      addressed? » - Dame ou Messire : il ne choisissait que les mots avec lesquels
      on parle à l'Avatar (« lady », « sir »), un signal de mort et le symbole de
      l'écran de stats, jamais l'aspect ou les pouvoirs de l'Avatar
- [x] Changée à n'importe quel miroir : Regarder un miroir, ou en heurter un (157,
      158) hors combat, et l'écran Apparence s'ouvre ; B laisse l'Avatar comme il
      était
- [x] L'Avatar qui marche et se tient debout (332-335, 284) et le miroir réfléchissant
      (158) dessinés comme le joueur a fait l'Avatar
- [x] Les gens de Sosaria : une seule peau brun clair (#c89868, #b07c50, #825a36) en
      Remastered, le reste de leur brun laissé tel quel

## Revue du 2026-09-28 (deuxième passe)
- [x] Gravats (192-194) redessinés sur la grille des originaux - là où l'EGA a un
      petit arc gris, un tas de pierres brisées éclairé dessus, ombré dessous, un tas
      différent chaque fois - relevés sur leur fond
- [x] Ossements (207) redessinés - un crâne, deux os croisés à côté, en os ancien -
      relevés (inutilisés dans les cartes du jeu ; Regarder n'a pas de nom)
- [x] Gemme (264) et anneau (266) les originaux, relevés ; clé (263) gardée Standard ;
      la clé, la gemme, le heaume, l'anneau et l'armure cernés comme tout acteur
- [x] Désert (7) : son noir une couleur de sable à la saturation et à la valeur du
      fond de l'herbe
- [x] Montagnes et pic (12, 13) : leur noir un gris à la valeur du fond de l'herbe
- [x] Fleurs (30, 31) : l'herbe, et des pixels isolés de rouge, de jaune et de bleu à
      la saturation et à la valeur des brins (sombres : à voir à l'œil)
- [x] Chemins et terre battue (32-38, 48-51) : leur noir un brun plus foncé
- [x] Parcelle labourée (44) : un brun plus foncé derrière elle
- [x] Mur, porte dérobée, créneaux (79, 78, 80-87) : noir en gris sombre
- [x] Pièces d'angle (208-211) : la pierre du mur là où elles sont blanches
- [x] Voûte (135) : une arche dessinée sur le mur
- [x] Toits (39, 40) sur la grille des originaux, mêmes couleurs
- [x] Brique descellée (140) : les pavés avec un seul pixel déplacé
- [x] Lave (143) dans ses couleurs d'origine, non assombrie sous le monde
- [x] Tables (148-150, 154-156) : le sol de briques laissé dessous relevé
- [x] Fût de vin (167) : son jaune un brun clair
- [x] Couleurs d'origine, non retravaillées : invisible (285), fantôme (372-375),
      hippocampe (384-387), Éclat, couronne, sceptre, amulette (436-439), champs
      (488-491), Shadowlords (508-511)
- [x] Avatar (284) : la poignée argentée
- [x] Shadowlords (508-511) : leurs corps noirs gardés
- [x] Page des deltas : acteurs cernés comme dans le jeu
- [x] Pierre tombale (137) : une petite stèle à sommet arrondi avec la ligne d'une
      inscription, et non la croix de l'EGA, dans les trois jeux de tuiles
- [x] L'Avatar qui marche (332-335) avec une poignée argentée aussi
- [x] Les rivières et les ponts (96-111) : derrière leurs lignes bleu clair, deux
      bleus plus sombres de sa teinte et de sa saturation (valeur 0,24 là où c'était
      noir, 0,34 là où c'étaient les verts de l'herbe), et non du noir et du vert
      sombre ; la face de la cascade du bleu plus profond. Seul le chenal autour des
      lignes est de l'eau : les berges sont de l'herbe, leurs mouchetures le sable des
      rivages - les tuiles telles qu'elles sont dessinées seules (la page des tuiles).
      Dans le monde, la carte dessine ses rivières (shore.ts), avec l'eau du lac, et
      les pixels propres des tuiles n'y sont jamais vus
- [x] Un pont seul recouvre sa rivière (106 sur 96, 107 sur 97), et non un carré de
      l'eau du lac
- Expliqué, inchangé : la pierre tombale (137) est lisible, comme l'est une pancarte ;
  le dessus du poêle (195), l'étincelle sombre, les yeux (205, 206) et 221 sont
  inutilisés ; le texte de Regarder de 221 est « parched desert » (désert aride), et
  non un champ de feu

## Revue du 2026-09-28 (troisième passe)
- [x] Coffre (257), coffre ouvert (270) et mimiques (424-427) en bois ; l'or (258) un
      sac de cuir - brun, pas or
- [x] Cultures (45) sur le brun de la parcelle labourée, pas sur du noir
- [x] Eau profonde, eau, eau peu profonde (1-3) : des bleus de la teinte du bleu clair
      derrière leurs lignes, plus sombres à mesure que c'est profond (valeur 0,17,
      0,24, 0,31) ; sous certaines lignes de l'eau profonde un bleu plus sombre, sous
      certaines des bas-fonds un plus clair ; l'eau étant le bleu profond des
      rivières, elles se rejoignent comme une seule
- [x] Ponts (29, 106, 107) : leur propre eau relevée, l'eau en dessous roulant sous
      eux
- [x] Les pavés de Remastered (et la brique descellée) : leurs deux tons les plus
      clairs d'un cinquième plus sombres
- [x] Tonneau (166) : son or clair une nuance plus pâle de son brun
- [x] Pierre blanche (254) : la pierre de taille unie des murs, plus sombre
- [x] Cadavre (287) : son rouge clair intérieur plus proche du rouge autour
- [x] Âme prisonnière (316-319) : le fantôme (372-375) dans un miroir d'argent - le
      miroir (157) son cadre, le fantôme remplissant sa glace dans ses propres
      couleurs, un cadre de fantôme pour chacun de ceux de l'âme
- [x] Prisonnier (352-355), enfant (360-363) : la seule peau brun clair des gens de
      Sosaria (voir l'apparence de l'Avatar ci-dessus), le reste de leur brun laissé
      tel quel

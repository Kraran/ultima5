# Le jeu de tuiles Standard : un cahier des charges pour un artiste

*Ce qu'est le jeu de tuiles, ce qui y est déjà bon, ce qui y est faible, et
précisément quelles tuiles dessiner. Les planches à regarder sont dans
`docs/art/`.*

## 0. Direction artistique (septembre 2026)

*Cette section est la règle. Là où quoi que ce soit en dessous la contredit - les
passes qui dessinaient le mobilier sur une grille de 32 et le lissaient, ou le
peignaient - c'est elle qui l'emporte, et ces passages ne sont gardés que comme
trace de la façon dont le jeu de tuiles en est arrivé là.*

**Depuis le 2026-09-28, les acteurs et le mobilier des villes sont les tuiles EGA
d'origine** - détachées de leur fond, retravaillées dans la palette Standard,
quelques-unes recolorées - dérivées à l'exécution des propres tuiles du joueur
(`web/src/ui/originals.ts` ; la liste et ce qui a été décidé dans
`docs/standard-originals.md`). Les propres dessins de la planche pour ces tuiles ne
sont gardés que là où les originaux ne peuvent être obtenus ; ce qui suit sur le
dessin des silhouettes et du mobilier est la trace de ce jeu de tuiles.

Côte à côte avec le jeu Standard du portage ultima3, le nôtre restait en deçà à
l'usage, et pas tuile par tuile : la campagne (qui est en grande partie l'art de ce
portage) tenait bon, tandis que les villes, les châteaux et les choses qu'Ultima V a
et qu'Ultima III n'avait pas, non. Six raisons, et les règles qu'elles donnent :

1. **Un seul grain pour tout ce qui se dresse.** Les gens sont les silhouettes
   d'ultima3, sur une grille de seize (quatre pixels d'écran par case). Le mobilier,
   les accessoires, les pancartes, les portes et les bâtiments et objets de la carte du
   monde étaient dessinés sur une grille de 32 et doublés aux bords lissés (deux
   pixels d'écran), et le sol est peint à 64 (un). Trois grains dans une même vue se
   lisent comme trois jeux différents. **Tout ce qui se dresse sur le sol -
   silhouette, chaise, brasero, hutte, rocher - est dessiné sur la grille de seize**,
   comme le portage ultima3 dessine son château, son coffre et son navire, et comme
   était dessinée la tuile EGA qu'il remplace. Seul le sol lui-même (plancher, herbe,
   eau, faces de murs) est peint plus fin.
2. **Les choses se tiennent sur le sol qui est réellement là.** Le mobilier avait un
   sol peint dans sa tuile, si bien que partout où le vrai sol différait - les braseros
   de la salle pavée de Lord British - chaque pièce reposait sur un carré du mauvais
   sol. **Tout ce qui se dresse est dessiné sur un fond clair**, et le jeu pose dessous
   le sol des cases alentour.
3. **Les sols sont calmes.** La brique des villes et le pavé des châteaux étaient des
   répétitions sombres et très contrastées qui remplissaient la vue, et ce qui s'y
   tenait s'y noyait. **Les sols de pierre d'intérieur sont le sol de ville gris-bleu du
   portage ultima3** : peu contrasté, si bien qu'une personne ou une chaise se voit
   aussitôt.
4. **Remplir la case.** Les chaises, appliques, lampes et la fontaine remplissaient
   environ 40 % de leur case ; le coffre, le château et le navire d'ultima3 en
   remplissent 80 à 90 %. **Une chose qui se dresse remplit sa case** autant que sa
   forme le permet.
5. **Un seul point de vue.** Les sièges, tables et lits EGA sont vus de dessus, les
   gens et les braseros de côté. **Tout est dessiné en vue de trois quarts de face**
   des silhouettes d'ultima3 : de face et un peu de dessus. Une chaise montre son
   siège et son dossier (de face), son dossier (de dos) ou son côté ; un lit sa tête,
   son oreiller et sa couverture ; une table son plateau, sa face et ses pieds.
   **L'exception** : là où la tuile EGA est vue de dessus et où la vue de trois quarts
   tromperait, garder la vue de l'EGA - un canon pointé vers nous se lit comme pointé
   vers le haut, en direction du joueur, si bien que les canons, et les bûches
   tombées, sont dessinés de dessus.
6. **Un contour sur tout ce qui se dresse.** Le build borde chaque pixel dessiné d'une
   ligne à demi noire (`Sprite.rim()`) ; une pièce n'est pas finie tant qu'elle n'en
   porte pas. Le sol peint n'en porte aucun.
7. **Une case qui est en partie une chose et en partie une autre est deux couches.**
   Là où une tuile est de la pierre sur de l'eau, une berge sur une rivière, un pont
   sur la mer, elle est dessinée comme la partie qui se dresse, claire ailleurs, par-
   dessus le sol en dessous - qui continue de bouger (le `under` du manifeste, et la
   règle 2 du sol dessous pour ce qui se dresse sur un plancher). Rien n'est dessiné
   avec une copie immobile d'un sol mouvant peinte dedans. En Britannia et dans
   l'Underworld, dans les villes et sur la carte de combat, les rivages sont dessinés
   d'après la carte (`web/src/ui/shore.ts`) : la ligne d'eau ondule selon le bruit
   propre au monde, continue d'une case à l'autre, le long des côtes comme des
   rivières - un terrain mou qui bombe dans les cases d'eau, de petites baies qui
   mordent la terre - avec un banc de bas-fonds plus pâle, la berge humide à côté, et
   sur l'eau le pointillé de sable des vieilles cartes marines là où une rivière
   traverse un marais, les lignes de la carte gravée suivant le rivage partout
   ailleurs. Les profondeurs de la mer sont fondues d'une case à l'autre. Ailleurs
   (combat, planches de tuiles), une tuile de berge est trois : l'eau en dessous, le
   sol autour de la case posé à travers sa terre (le `land` du manifeste), et ses
   bas-fonds.
8. **Terre et pièces : deux manières, et chaque tuile est l'une ou l'autre.** C'est la
   règle à laquelle répondent les autres (arrêtée en septembre 2026, après des
   maquettes des solutions de rechange : une seule grille de seize pour tout, et une
   rencontre à trente-deux).
   - **La terre** est ce que le groupe traverse : herbe, eau et ses rivages, bois,
     montagnes, collines, marais, sable, terre battue, planchers et murs. Elle est
     dessinée sur la grille de trente-deux, chaque pixel un bloc de quatre sur la
     planche (révisé en septembre 2026 : la terre peinte aux 64 de l'écran se lisait
     floue à côté des collines et des montagnes qui y sont dessinées, et des
     silhouettes dessus) : quelques tons plats, éclairés d'en haut à gauche, dans des
     couleurs calmes - aucun vert de la terre aussi vif qu'un vert de silhouette posée
     dessus - et jamais le fin trait noir, qui est celui des silhouettes seules. L'herbe
     est faite de plaques de deux verts proches avec des touffes de brins, ses verts
     tenus d'un cinquième plus sombres et d'un cinquième plus gris que ceux de la
     palette pour qu'on voie ce qui s'y tient (`pixelGrass()` et `grassTone()` dans
     `web/tools/art/terrain.ts`) ; les bois encrés comme l'est le haut pays - cimes
     bosselées d'une feuille plate, hachurées en bas à droite d'une plus profonde, sans
     trait autour, sur des troncs, un pied pointillé qui s'étire vers la droite
     (`woods()`) ; planchers et murs en assises, planches, pavés et dalles hexagonales
     sur la grille, leurs joints d'un ton plus sombre que la surface
     (`web/tools/art/surfaces.ts`). Toute tuile de fond est dessinée sur 32 de côté et
     doublée, et le build s'arrête si l'une ne l'est pas (`GRIDDED` et `onGrid()` dans
     `build.ts` : chaque bloc de quatre d'une seule couleur, pour la tuile et ses
     versions). Dans le monde, la terre battue, les bords des sols et les rivages sont
     aussi dessinés d'après la carte sur la grille, un bloc à la fois - un sol ou l'autre
     tramé là où deux se rencontrent, jamais une couleur entre les deux (`wear.ts`,
     `soils.ts`) ; la ligne d'eau ondulant par blocs entiers, les bas-fonds, les lignes
     sur l'eau et la berge humide un bloc à la fois (`shore.ts`), seules les propres
     ondulations de l'eau étant plus fines. Pour l'instant le marais et le sable sont
     encore peints. Le haut pays est dessiné de même, une case à la fois aussi
     (`highCountry()` dans `web/tools/art/terrain.ts`, d'après les dessins à l'encre du
     joueur et les montagnes C64 et Apple II du portage ultima3) : la colline une basse
     arche sur l'herbe, hachurée le long de son pied, un pied pointillé qui s'étire -
     trois par case, grandes et petites, en six dispositions (`HILL_LAYOUTS`), une par
     case selon un hachage entier de son emplacement (`variantOf` dans
     `standardArt.ts` : toujours la même, sans motif pour l'œil), et l'herbe rocailleuse
     dont les deux petites collines de chaque disposition sont des pierres grises ; la
     montagne et le pic enneigé des cases entières de roche - un tissage plus sombre de
     petits pics à travers la case, se prolongeant dans les cases voisines, et devant
     lui trois pics remplissant la case (la montagne) ou un grand pic (le pic). Des
     couleurs plates, des contours sombres, des hachures sur le flanc droit ombré, et
     sombres : proches de la luminosité propre du sol. Sous le monde, ce sont des pierres
     grises, le pic coiffé d'une pierre plus sombre, non de neige (le `below` du
     manifeste). Partout pareil : le monde, les villes et les combats (`RANGES_OVERWORLD`
     et `RANGES_CLOSE` dans `standardArt.ts` rétablissent les chaînes dessinées d'après
     la carte).
   - **Les pièces** sont ce qui se dresse sur une case et compte : créatures, groupe,
     citadins, ce qui traîne à prendre, mobilier, portes, pancartes, bâtiments de la
     carte du monde. Elles sont dessinées sur la grille de seize (règle 1), cernées
     (règle 6), et dans leurs propres couleurs pleines.
   - L'œil lit les deux comme décor et plateau : des tons plats calmes sur la grille de
     trente-deux sont du sol à traverser ; vif, sur la grille de seize et finement
     cerné, c'est quelque chose à rencontrer. Une pièce n'est jamais apaisée pour
     s'asseoir dans la terre, et la terre n'est jamais finement cernée pour se dresser
     comme une pièce.
   - **L'échelle.** Dans le monde, une case est une étendue de campagne : une chaîne est
     ses pics, un bois ses cimes. Dans une ville et sur la carte de combat, une case
     est quelques pas : un arbre est un arbre, et une case de montagne une masse de
     roche (`ranges.ts` dessine les deux, selon l'endroit).
   - **Sous le monde**, la terre est plus sombre et plus froide (aucun soleil n'y luit),
     ses pics de pierre sombre sans neige ; les pièces gardent leurs couleurs.
   - **La seule exception :** le groupe dans le monde est ses quatre premiers membres à
     demi-taille dans une grille de deux par deux (celle du portage ultima3), donc des
     pièces à trente-deux pixels la case. Elle est gardée pour ce qu'elle dit au joueur
     d'un coup d'œil.

   **Audit (septembre 2026)** - chaque tuile respecte désormais la règle 8 :
   - *Pièces :* tout ce qui se dresse sur une case est dessiné sur la grille de seize,
     cerné, sur un fond clair (`fittings.ts`) - les grottes, mines et bouches de
     donjon (dressées dans les montagnes dessinées d'après la carte), le cristal et ses
     particules, le sceau du Codex, les ponts et le quai (sur l'eau), les gravats et
     les pierres qui traînent - sauf la ville et le château, ceux du portage ultima3 à
     64, découpés dans l'herbe de ce portage. Tout ce qui se dresse sur un fond clair
     est dessiné par-dessus ce fond comme la carte le dessinerait (`standardArt.ts`
     standing : la terre battue, les fleurs et la lisière du bois se prolongent dessous ;
     son rivage reste celui de la carte, un bord bâti vers l'eau).
   - *Terre :* dessinée d'après la carte partout où elle rencontre une autre terre - les
     rivages (`shore.ts`), montagnes et collines (`ranges.ts`), terre battue et herbe
     fleurie (`wear.ts` : fondues de centre à centre), et marais, sable et lave
     (`soils.ts` : leurs bords avec un autre sol ondulant selon le bruit du monde). La
     roche des salles de donjon (0x4d) remplit sa case, et est de la terre : un mur de
     moellons (`drystone()` dans `web/tools/art/stones.ts`) - des pierres arrondies de
     tailles inégales en assises grossières, plus claires que le sol et aux bords doux
     pour qu'une personne devant se lise aussitôt, six versions selon l'emplacement de
     la case, grises sous le monde ; les murs grossiers des huttes et des villes aussi.
     Les gravats au sol (0x4c) sont une pièce : un tas de rochers arrondis sur la grille
     de seize, éclairés et ombrés comme le sont les silhouettes, cernés, remplissant
     l'essentiel de leur case (`rubble()`), six versions. Le sol de pierre d'intérieur est
     le sol de ville d'ultima3 assombri. La terre d'une berge continue comme le sol à côté.
     Les rangées et colonnes de l'herbe sont égalisées, si bien qu'aucune ligne ne court
     le long des cases.

**Où en est-on (septembre 2026).** Tout ce qui se dresse a été redessiné selon ces
règles dans `web/tools/art/fittings.ts` : le mobilier et les accessoires des salles,
chaque enseigne de boutique, les portes, les échelles et la bannière ; les huttes,
villages, donjon-fort, phare, sanctuaire, ruines de la carte du monde, le dôme du Codex,
les arbres, le cactus, les cultures, le rocher et l'arche ; et le château de Lord
British et le palais de Blackthorn, dessinés entiers et découpés en leurs six tuiles. Les
sols de pierre des intérieurs sont le gris-bleu d'ultima3 ; la terre battue des pistes et
des clairières est un seul motif à chaque pas, et est dessinée d'après la carte
(`web/src/ui/wear.ts`) : l'usure de chaque case court vers celle de ses voisines de centre
à centre, les propres paliers d'usure de la planche tramés entre eux un bloc de la grille
à la fois, si bien qu'une piste ou une clairière n'a pas de bord carré là où elle rencontre
l'herbe ; bois et collines gardent leur propre image, l'usure courant jusqu'à eux. Le marais
est une fagne : de l'eau de tourbe sombre avec des touffes de laîche qui s'y dressent, vue de
face et en miroir dessous. Les bois sont dessinés sur la grille de trente-deux, une case à la
fois (`woods()` dans `web/tools/art/terrain.ts`), encrés comme l'est le haut pays : cimes
bosselées d'une feuille plate hachurées en bas à droite, sans reflets ni contour, un pied
pointillé qui s'étire vers la droite comme celui d'une colline - le taillis quatre buissons
et les broussailles deux, la forêt trois arbres sur leurs troncs et la forêt claire deux -
là où c'étaient le taillis et la forêt peints du portage ultima3, qui se lisaient mous à
côté du haut pays. (Planter les bois arbre par arbre d'après la carte, `web/src/ui/woods.ts`,
est gardé derrière `PLANTED_WOODS` dans `standardArt.ts` ; ses arbres se chevauchaient en une
masse.) L'arbuste (0x0e) est des touffes de brins en éventail à partir de leurs racines sur
l'herbe, dans la même encre (un vert plat, la droite de chaque éventail le plus profond), une
case à la fois (`shrub()` dans `web/tools/art/terrain.ts`). Parmi les créatures, seuls le sable
mouvant et les insectes ont eu besoin d'être redessinés (`beasts.ts`). Les planches plus
anciennes (`sheet-rooms.ts` et le reste) ne contiennent plus que le sol : planchers, murs,
fenêtres, eau, montagnes, et les décalques de l'obscurité.

Deux conséquences pour qui dessine :

- Dessinez sur les grilles de caractères de seize (`beast()` dans
  `web/tools/art/beasts.ts`, le format que les créatures utilisent déjà), avec un fond
  clair, et laissez le build le border et le doubler. Ne dessinez pas à 32, et ne comptez
  pas sur le build pour lisser ou grainer : ce chemin est réservé au sol peint.
- Gardez la silhouette EGA. Un joueur qui connaît la tuile de 1988 doit encore connaître
  la nôtre d'un coup d'œil ; la vue et le grain changent, pas ce qu'est la chose.

## 1. Pour quoi vous dessinez

C'est un nouveau moteur pour **Ultima V: Warriors of Destiny** (Origin, 1988) qui fait
jouer dans un navigateur l'exemplaire du jeu DOS du joueur. Le joueur peut choisir entre
deux aspects :

- **Original** — les propres tuiles EGA du jeu, 16×16 pixels, seize couleurs fixes, lues
  dans les fichiers du joueur. Intouchable ; c'est le jeu de 1988.
- **Standard** — notre jeu. Les 512 tuiles redessinées en **32×32**, dans le style plat de
  notre portage antérieur d'**Ultima III**. C'est le choix par défaut, et c'est l'objet de ce
  cahier des charges.

Le rôle de Standard n'est pas de moderniser Ultima V. C'est d'avoir l'air d'un 1988 un peu
mieux doté : les mêmes silhouettes, la même lecture d'un coup d'œil, plus de place pour le
ton. Un joueur qui connaît la tuile EGA doit reconnaître la nôtre instantanément.

## 2. Le style maison, en sept règles

Elles viennent du jeu de silhouettes du portage d'Ultima III, qui est la référence à
égaler. Planche : **`docs/art/01-ultima3-figures.png`**.

0. **Les silhouettes et le sol sont deux manières différentes.** Les silhouettes d'Ultima
   III sont plates et anguleuses ; son sol - eau, herbe, arbres, montagnes, lave - est
   *peint* : doux, ombré, des centaines de couleurs, fait à 64 pixels et divisé par deux.
   Les règles 1 à 5 ci-dessous sont pour les silhouettes et les objets. Le sol suit la
   règle 7 et les sols mêmes d'Ultima III (`web/art/standard/u3/terrain.png`).
1. **Dessinez sur une grille de 16×16.** Sur la grille de 32 où se dessine une silhouette,
   chaque pixel est un bloc de 2×2 aligné sur des coordonnées paires (quatre pixels
   d'écran). C'est la règle la plus importante et celle que nos tuiles les plus faibles
   enfreignent - et, depuis le §0, elle vaut pour le mobilier, les accessoires et tout ce
   qui se dresse, pas seulement les silhouettes. Mesuré sur tout le jeu : l'art venu
   d'Ultima III est aligné à **83 %** sur la grille 2×2 ; les tuiles que nous avons
   dessinées nous-mêmes le sont à **36 %**, et elles se lisent comme de la bouillie à côté.
   Le terrain et les textures de sol font exception — ils peuvent utiliser toute la grille
   32×32, parce qu'ils sont de la texture plutôt que de la silhouette.
2. **Trois tons par matière : clair, base, ombre.** Ils diffèrent par la *luminance*, pas
   seulement par la teinte. La palette de travail est `web/tools/art/palette.ts` — peau, cuir,
   acier, bleu de clerc, bleu de magicien, sarcelle, olive, rouge, or, os, vert de serpent,
   démon, dragon, corail, brun clair, lilas, pierre, ardoise, charbon, fer, bleu de garde,
   pourpre royal, bois, eau, magie, feu. Utilisez-les avant d'inventer une couleur ; une
   nouvelle matière signifie un nouveau triplet clair/base/ombre ajouté là.
3. **Environ 8 à 10 couleurs dans une créature.** Nos propres créatures en ont 4,6 en moyenne
   et paraissent chauves. Plat ne veut pas dire à deux tons.
4. **Pas d'anticrénelage, pas de tramage, pas de dégradés.** Des bords nets seulement.
5. **Le contour est ajouté pour vous.** Le build met un liseré d'un pixel à 50 % de noir
   autour de chaque pixel opaque (`Sprite.rim()`). Ne dessinez pas vous-même de contour noir.
6. **Les créatures se tiennent sur le sol, pas dans une boîte noire.** Les originaux EGA
   étaient des carrés opaques ; les nôtres sont détourées, avec de la transparence autour,
   pour que l'herbe se voie. Laissez le fond clair.
7. **La lumière vient d'en haut à gauche**, faiblement. Éclairez les faces du haut et de
   gauche, ombrez celles du bas et de droite. N'en faites pas trop — ce n'est pas un rendu.

Deux autres, propres à ce jeu :

- **Deux images par créature**, alternant environ toutes les 350 ms. Gardez le changement
  petit et lisible à 32 px : un battement d'aile, un pas, une lame levée. Pas un changement
  de pose.
- **Se lire d'un coup d'œil sur une carte chargée.** Une tuile est posée dans une grille de
  11×13 autres. La silhouette d'abord, le détail ensuite.

## 3. Comment les tuiles sont livrées et consommées

- L'écran fait **1280×800**, quatre fois l'EGA de 320×200 dans chaque sens, et une tuile y
  fait **64×64** - exactement l'échelle du portage d'Ultima III.
- Une planche, `web/public/graphics/standard-tiles.png`, **2048×1280 RGBA** — 32 colonnes ×
  20 rangées de cellules de **64×64**.
- Deux sortes d'art partagent une cellule. L'art **peint** (le sol) est fait à 64 entiers.
  L'art **dessiné** (silhouettes, objets, murs, mobilier) est fait sur une grille de 32 et
  doublé, si bien qu'un bloc de la grille de 16 d'une silhouette fait quatre pixels d'écran,
  comme dans Ultima III. Une tuile peut être les deux : un sol peint avec quelque chose de
  dessiné dessus garde les pixels de la peinture partout où le dessin n'a pas touché
  (`Sprite.big` dans `tools/art/draw.ts`).
- La tuile *n* se trouve à la colonne `n % 32`, rangée `n / 32`. Les tuiles **0–255** sont la
  carte (terrain, bâtiments, mobilier) ; **256–511** sont les acteurs (objets, gens,
  créatures, effets), ce qui explique que ce cahier des charges écrive les tuiles d'acteurs
  `0x1xx`. Les cellules à partir de **512** sont les cellules supplémentaires
  vers lesquelles pointe le manifeste : images d'animation, terre des berges, versions de
  l'Underworld, variantes d'une tuile, cases du palais et pièces des bois.
- Un manifeste, `standard-tiles.json`, dit comment une tuile bouge :
  - `scroll: {tile: pixels-per-tick}` — l'art défile vers le bas (eau, lave). Une telle tuile
    doit **se raccorder sans couture de haut en bas**.
  - `frames: {tile: [cell, cell, …]}` — des cellules montrées tour à tour.
  - `under: {tile: other}` — cette autre tuile est peinte d'abord et celle-ci par-dessus (un
    rivage sur de l'eau courante, une chaise sur un plancher), donc cette tuile a besoin de
    transparence là où le sol doit se voir.
  - `land: {tile: cell}` — la terre d'une berge : là où cette cellule est opaque, le sol
    autour de la case est posé, entre l'eau et la berge.
  - `pieces: {name: {cell, w, h}}` — les pièces que le jeu pose lui-même (le chêne et le
    buisson des bois) : la cellule où se trouve chacune, depuis son coin supérieur gauche, et
    sa taille.
  - `below: {tile: cell}` — la tuile telle qu'elle est dessinée sous le monde (le haut pays
    gris de l'Underworld).
  - `variants: {tile: [cell, …]}` — une tuile dessinée en plusieurs versions (les dispositions
    de la colline), une par case selon son emplacement, la propre cellule de la tuile
    d'abord ; `variantsBelow` les mêmes versions sous le monde.
  - `palace: {tile: [cell, …]}` — les propres versions du palais de Blackthorn des cases du
    château là où elles diffèrent, images tour à tour.
  - `pc: {tile: cell}` — les propres versions de Remastered des tuiles qu'il garde de cette
    planche, sur la grille des originaux.
  - `clock: [tile, …]` — le moteur dessine lui-même les aiguilles.
- Une créature occupe **quatre tuiles consécutives** — la disposition propre au jeu est
  image 0 et image 1 deux fois de suite, donc en pratique vous en dessinez **deux** et le
  build les répète.

Aujourd'hui, chaque tuile Standard est **générée par le code** par des routines de dessin
TypeScript dans `web/tools/art/` (`npm run tiles` reconstruit la planche). L'art fait main
peut entrer dans ce flux sous forme de PNG ; la remise pratique est **un PNG par image,
RGBA, sans contour - 64×64 pour l'art peint, 32×32 (ou une grille de 16) pour les
silhouettes et objets**, nommés par numéro de tuile et image — `0x180-0.png`, `0x180-1.png`.
Il existe aussi un format de grille en texte brut (`grid()` dans `tools/art/draw.ts` : des
rangées de caractères, un par couleur, 16 de large et doublées) si vous préférez travailler
ainsi.

Pour tout voir tel que c'est : `cd web && npm run dev`, puis
`http://localhost:5173/tiles.html?dev` montre les 512 tuiles dans les deux jeux côte à côte.

## 4. Ce qui est déjà bon — et d'où cela vient

**Planche : `docs/art/02-already-reused.png`.**

Ultima V réutilise une bonne part du bestiaire d'Ultima III, si bien que notre portage
emprunte déjà directement les silhouettes de ce portage. Le citadin, le marchand, le bouffon,
le garde, l'Avatar, le mage, le barde, le guerrier, l'enfant, le mendiant, le paysan, le
fantôme, Lord British, Blackthorn, le squelette, le démon, le dragon, le balron, la
gargouille, le serpent de mer, le troll, l'ettin, le sans-tête, le gremlin, le tourbillon,
le cheval et le coffre sont tous de l'art d'Ultima III, certains recolorés ou remodelés —
l'ettin est le géant, le sans-tête est le zombie privé de sa tête, le gremlin est le gobelin
réduit, le mendiant est le coupe-bourse en haillons, l'enfant est le voleur à 72 %,
Blackthorn est Lord British en rouge et noir.

**Ce sont l'étalon de qualité, et ils ne sont pas le problème.** Le problème, c'est tout ce
qu'il y a à côté.

### De l'art d'Ultima III encore disponible

Les atlas d'Ultima III contiennent 62 silhouettes et 11 classes ; nous en utilisons 25. Ce
qui reste, et ce que cela pourrait devenir :

| Silhouette d'Ultima III | Pourrait devenir | Pourquoi |
|---|---|---|
| `snake-58` / `snake-59` | **serpent `0x1c8`** | Une vraie courbe en S en deux verts ; le nôtre est un tube avec une tête. Échange direct. |
| `wyvern` | **mongbat `0x1d0`** | Un petit reptile ailé — presque exactement ce qu'est un mongbat. Réduire à ~80 %. |
| `griffon` | **chauve-souris `0x194`** | La forme des ailes et la façon dont elles se lisent en deux images. |
| `bradle` | **observateur `0x1b0`** | Une chose cérébrale rose avec un œil ; l'observateur est un œil flottant à pédoncules. Ce que nous avons de plus proche. |
| `mane` | **gelée `0x1a0`** | Une créature en goutte, trapue, jaune-vert. |
| `man-o-war` | **calmar `0x184`** | Une créature marine à tentacules, presque exactement la silhouette du calmar EGA. *Fait : recolorée en vert, yeux rouges.* |
| `pincher` | référence seulement | Des membres rayonnant d'un corps, résolu à cette taille. |
| `golem` / `titan` / `snatch` | référence seulement | Pas d'équivalent dans Ultima V, mais utiles pour voir comment dessiner la masse. |
| `frigate`, `pirate-ship` | **navires `0x120`–`0x12f`** | Les nôtres sont vus de dessus et plats ; ceux-là sont le même gréement bien dessiné. Au minimum, reprendre les couleurs de coque et de voile. |
| `moon-gate` | **moongate `0xdc`** | La nôtre est un rectangle bleu ; la leur est une vraie porte ovale. |
| `shrine`, `towne`, `castle` | **`0x19`, `0x14`, `0x15`** | À comparer côte à côte avant de redessiner les nôtres. |
| `board` | **plancher `0x40`, tables `0x94`–`0x96`** | Une texture de planches qui fonctionne déjà. |
| classes `cleric`, `barbarian`, `illusionist`, `alchemist`,`ranger` | variété de PNJ | Ultima V n'a pas d'emplacements de tuiles pour de nouveaux gens, mais ce sont de bonnes sources de recoloration pour le joueur de clavecin `0x160` et le tisserand `0x164`, qui réutilisent actuellement le barde et le marchand. |
| `orc`, `brigand`, `orcus`, `devil`, `exodus` | rien | Absents d'Ultima V. |

**Réutiliser avant de redessiner.** Si une silhouette d'Ultima III est à portée d'une
recoloration, d'une réduction ou d'un membre déplacé, faites cela — cela garde le jeu
cohérent et coûte un dixième du temps.

## 5. Le travail, par ordre de priorité

### Priorité 1 — les 19 créatures sans source Ultima III

**Planche : `docs/art/03-creatures-to-redraw.png`** (deux images chacune).

Ce sont les tuiles les plus faibles du jeu et celles que le joueur voit le plus en combat.
Toutes ont été dessinées par code avec des ellipses et des rectangles à la pleine résolution
32×32, ce qui est exactement la raison pour laquelle elles détonnent à côté des silhouettes
d'Ultima III — trop fines, trop peu de couleurs, trop douces.

| Tuile | Créature | Note |
|---|---|---|
| `0x180` | hippocampe | Actuellement un contour sarcelle plat. Il lui faut un corps, une courbe, une nageoire. |
| `0x184` | calmar | Une goutte verte avec des ficelles. Voir `pincher`. |
| `0x18c` | requin | Un triangle gris. Il lui faut un corps sous l'aileron et un sillage. |
| `0x190` | rat géant | Se lit comme une pomme de terre. Il lui faut des pattes, un museau, une vraie queue. |
| `0x194` | chauve-souris | Silhouette acceptable, mais les deux images diffèrent à peine. Voir `griffon`. |
| `0x198` | araignée | Les pattes font 1 px et disparaissent à l'échelle. À reconstruire sur la grille 2×2. |
| `0x19c` | feu follet | Un dégradé bleu lisse — enfreint toutes les règles. En faire une flamme vacillante aux bords nets en deux images. |
| `0x1a0` | gelée | Une losange verte. Voir `mane`. |
| `0x1a8` | mimique | Marche presque (c'est le coffre) ; veut une bouche et des dents qui se lisent. |
| `0x1ac` | faucheur | Un arbre brun. Il lui faut un visage, des racines, des membres qui s'agitent. |
| `0x1b0` | observateur | Les pédoncules sont trop fins. Voir `bradle`. |
| `0x1bc` | insectes | Des points jaunes épars sur rien. Il lui faut une forme d'essaim. |
| `0x1c8` | serpent | Voir `snake-58`. Échange direct. |
| `0x1d0` | mongbat | Voir `wyvern`. |
| `0x1e0` | sable mouvant | Une bouche dans le sable ; les deux images doivent s'ouvrir et se fermer. |
| `0x1f3` | gargouille ailée | Une seule tuile ; les ailes doivent se lire contre la gargouille. |
| `0x1f4` | corpser | Trois tentacules roses sur du noir. Il lui faut de la terre, une bouche, du mouvement. |
| `0x1f8` | rôdeur aquatique | Un pédoncule dans l'eau ; le nôtre est une ligne verte. |
| `0x1fc` | Shadowlord | Une capuche bleue — les trois grands méchants du jeu. Doit être vraiment effrayant : Falsehood, Hatred et Cowardice. |

**Une première passe en a été faite** — planche `docs/art/08-creatures-first-pass.png`, avant et
après. Elles sont maintenant dessinées comme des grilles de caractères de seize dans
`web/tools/art/beasts.ts`, tonalisées comme le sont les silhouettes d'Ultima III (la première
case d'une série claire, la dernière dans l'ombre), et le calmar est le man-o-war de ce portage en
vert. Considérez-les comme un plancher à améliorer, pas comme fini : modifiez les grilles, ou
remplacez-les par des PNG.

### Priorité 2 — le terrain

**Planche : `docs/art/04-terrain.png`** (tuiles `0x01`–`0x1f`).

Le terrain, c'est 70 % de ce qu'il y a à l'écran et rien n'en vient d'Ultima III. Les griefs
précis :

- **Herbe, broussailles, taillis `0x05`–`0x08`** sont le même bruit à trois densités. Ils
  doivent différer par la *forme*, pas seulement par le nombre de brins.
- **Forêt et forêt claire `0x09`, `0x0a`** sont le même arbre estampillé en grille ; la
  répétition se voit sur tout un écran.
- **L'eau `0x01`–`0x03`** défile (`scroll` dans le manifeste), donc doit se raccorder sans
  couture de haut en bas ; les bandes se lisent actuellement comme des rayures.
- **Montagnes et pic `0x0c`, `0x0d`** sont des triangles gris plats sans face rocheuse.
- **Marais `0x04`** est presque noir et illisible. *(Redessiné comme une fagne de touffes dans
  l'eau de tourbe, septembre 2026.)*
- **Désert `0x07`** est un motif de dunes qui se répète trop visiblement.
- **Les bâtiments de la carte du monde — hutte, donjon-fort, village, ville, château, phare,
  ruines `0x10`–`0x1b`** — sont les tuiles de terrain les plus fortes et n'ont probablement
  besoin que d'une retouche, pas d'un redessin. Comparez avec la ville et le château
  d'Ultima III.

**Une première passe en a été faite sur le sol** — planches
`docs/art/09-terrain-first-pass.png` et `docs/art/10-britannia-before-after.png`. L'eau,
l'herbe, les taillis, la forêt, les montagnes et la lave sont maintenant les propres peintures
du portage d'Ultima III (`web/art/standard/u3/terrain.png`, 64 pixels la tuile, divisés par
deux) ; les trois profondeurs d'eau sont cette mer dégradée en trois bleus, les pics ses
montagnes sous la neige, les broussailles et la forêt dense ses buissons et chênes découpés et
replantés. Ce qu'Ultima III n'a jamais eu - sable, terre et chemins battus, marais, collines,
rochers - est fait dans la même manière douce par `web/tools/art/paint.ts`. Ce qui se dresse
sur le sol a eu sa passe aussi (planche `docs/art/11-places-first-pass.png`). La règle qui en est
sortie : **la nature est peinte, la maçonnerie est dessinée.** Chaume, roche, bois d'œuvre,
feuille et terre sont ombrés doucement sur la toile de 64 pixels - les huttes, la grotte et la
mine taillées dans les montagnes d'Ultima III, le crâne du donjon, le rocher, le cactus, l'arbre
mort, les cultures dans leurs sillons, les ruines, le dôme du Codex. Les murs, tours et la ville
et le château d'Ultima III restent nets, comme dans ce portage, mais chacun repose désormais
dans une ombre douce (`seat()` dans `paint.ts`) au lieu de flotter sur l'herbe. Depuis (planche
`docs/art/12-fields-craft-banks-town.png`) : les berges des rivières descendent vers l'eau à
travers une boue sèche et humide au bord doux et ondulant ; les montagnes sont réparées pour que
chaîne rejoigne chaîne ; le phare est rond ; les quatre champs magiques sont quatre éléments en
deux images chacun (`fields.ts`) ; l'esquif est dessiné sur la grille des silhouettes, de côté
et de bout ; les sols de briques et les murs de pierre sont posés brique par brique, sans deux
du même ton. Il faut encore une main pour : le marais, la forêt dense, le donjon-fort, et le
mobilier des intérieurs, qui est sain mais simple.

### Priorité 3 — objets, navires et effets

**Planche : `docs/art/05-objects.png`.**

Les objets épars (`0x101`–`0x11f`), les regalia et les sorts en vol ont été redessinés sur la
grille de seize des silhouettes (`docs/art/13-things-on-the-grid.png` ; les grilles sont `THINGS`
dans `web/tools/art/beasts.ts`), si bien qu'ils s'accordent avec le coffre et les créatures
plutôt que de rester à côté. Pour le reste :

- **Navires `0x120`–`0x12f`** — à y regarder de plus près, ce sont déjà la frégate et le navire
  pirate d'Ultima III vus de côté, avec leurs vues d'étrave et de poupe assorties ; ils n'ont
  besoin de rien. L'esquif a été redessiné.
- **Champs magiques `0x1e8`–`0x1eb`** (poison, sommeil, feu, énergie) sont quatre recolorations
  d'une même texture informe. Chacun devrait ressembler à son élément.
- **Les regalia `0x1b4`–`0x1b7`** — moonstone, couronne, sceptre, amulette — sont des objets de
  quête que le joueur voit peut-être cinq fois. Basse priorité, mais ils méritent de se sentir
  comme un trésor.

### Priorité 4 — bâtiments et intérieurs

*Supplanté par le §0 : le mobilier et les accessoires reviennent à la grille de seize, sur un
fond clair, en vue de trois quarts de face, et les sols de pierre d'intérieur au gris-bleu
d'ultima3. Ce qui suit consigne les passes antérieures.*

*Les planches 04-07 sont le jeu tel qu'il est maintenant, à 64 pixels ; 08-16 consignent les
passes qui l'ont amené là.* Les intérieurs ont eu la leur : planchers et murs sont peints à 64
(`web/tools/art/surfaces.ts` - brique, pierre de taille, planches, dalles, pavés, chaque pierre
son propre ton, sans couture entre les tuiles), et `masonry()` construit le donjon-fort et le
château de Lord British de la même pierre. Le mobilier, les portes, les pancartes et les tours
sont toujours dessinés sur la grille de 32, mais le build les double maintenant en suivant leurs
bords (EPX), relève d'un pixel de large chaque haut et chaque gauche, ombre d'un pixel chaque
pied et chaque droite, et pose un peu de grain dans les aplats (`Sprite.full()` dans
`draw.ts`) - si bien qu'ils se tiennent dans la même lumière que le sol peint. **C'est là qu'une
main se verrait le plus** : le mobilier est sain et cohérent mais simple, et toute pièce
redessinée à 64 (un PNG par tuile) élèverait toute une ville.

Ce qui suit est l'évaluation d'origine, gardée comme trace.

**Planches : `docs/art/06-buildings.png`, `docs/art/07-town-fittings.png`.**

Environ 160 tuiles : murs de château, planchers, mobilier, portes, escaliers, fontaines,
cascades, les dix enseignes de boutiques. Honnêtement, **c'est la partie la plus forte du jeu**
— le mobilier, les enseignes de boutiques et les murs de château fonctionnent tous. À traiter
comme une passe de polissage à la fin, pas comme un redessin. Deux choses méritent de
l'attention :

- **Murs de pierre et de brique `0x44`, `0x4f`, `0x50`–`0x57`** se répètent visiblement quand
  une salle en est murée.
- **Planchers `0x40`, `0x48`–`0x4a`** sont plats ; ce sont aussi les tuiles les plus courantes
  dans chaque bâtiment du jeu.

Depuis (`docs/art/17-furniture-with-grain.png`) : ce qui est dessiné sur la grille de 32 et posé
sur un sol peint n'est plus un aplat. Le build le double en suivant ses bords, arrondit la
lumière sur trois pixels depuis chaque bord, et donne à chaque aplat la surface que nomme sa
couleur - un grain dans le sens de la longueur d'une planche, une trame au tissu, un lustre au
métal et au lin (`material()` dans `web/tools/art/draw.ts`). Un artiste qui
redessine une pièce à 64 remplace cela ; d'ici là, elle se tient dans la même lumière que le
sol. Sur la même planche : le groupe en l'air sur le tapis (tuiles `0x114`, `0x115`, qui avaient
été dessinées par erreur comme un esquif), monté (cheval et cavalier une seule silhouette,
entière dans la tuile), le dormeur, le tapis et le croissant de lune, tous sur la grille de
seize. Et `docs/art/18-swamp-and-deep-forest.png` : le marais en monticules arrondis dans de l'eau
stagnante avec des roseaux et des nénuphars, et la forêt dense aux troncs dans l'ombre pour que
ce soient les cimes qu'on voie.

## 6. Portée

| Groupe | Images | Priorité |
|---|---|---|
| Créatures sans source Ultima III | 19 créatures × 2 images = 38 | 1 |
| Terrain | ~31 tuiles, quelques-unes animées | 2 |
| Navires, champs, regalia | ~28 | 3 |
| Bâtiments, intérieurs, accessoires | ~160, polissage seulement | 4 |

**Commencez par les dix-neuf créatures.** C'est un travail autonome, c'est ce que le joueur
regarde quand cela compte, et la moitié d'entre elles ont une silhouette d'Ultima III à portée de
main.

## 7. Questions à régler avant de commencer

1. Format de travail — des PNG RGBA 32×32 par image, ou le format texte en grille de caractères ?
2. Voulez-vous travailler directement à partir des atlas d'Ultima III (`web/art/standard/u3/`),
   ou des planches-contacts ?
3. Le terrain doit-il garder la pleine grille 32×32, ou passer à des blocs de 2×2 comme les
   silhouettes, pour un aspect plus uniforme ? (Notre recommandation : garder la pleine grille
   pour la texture, des blocs pour tout ce qui a une silhouette.)

## 8. Le couloir

Le donjon en vue subjective n'est pas de l'art de tuiles : ce sont les propres DNG1-3.16 et
ITEMS.16 du joueur, remis en style à mesure qu'ils sont dessinés (pierre grise sous la lumière de
chaque donjon, `web/src/ui/standardPictures.ts`). Ce qui se tient dans un couloir garde ses
couleurs. Une échelle ou un coffre est une image à part ; une porte, une arche, un éboulement ou
un squelette enchaîné est dessiné dans l'image du mur, et se retrouve là à l'endroit où cette image
diffère du même mur dessiné nu et aux couleurs que la pierre nue n'emploie jamais
(`docs/art/14-corridor-doors.png`). Il n'y a rien ici à dessiner pour un artiste, mais la palette
(`DUNGEON_EGA`) et les huit teintes (`DUNGEON_TINTS`) sont à lui d'ajuster.

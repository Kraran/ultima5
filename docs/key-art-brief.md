# Cahier des charges de l'illustration : la peinture de la boîte à la place des Shadowlords dessinés

L'art promotionnel du jeu (son visuel de bibliothèque Steam, l'écran de
démarrage et la bannière du README) est aujourd'hui dessiné par
`web/tools/key-art.mjs` : le titre en lettres chromées de la boîte au-dessus
de trois Shadowlords encapuchonnés dessinés en vectoriel, dans le
cadre rouge de la boîte. Ce cahier des charges demande une nouvelle version qui
garde le lettrage et met la peinture de Denis Loubet, tirée de la boîte de
1988, à la place des Shadowlords dessinés.

L'art réalisé d'après ce cahier des charges est désormais l'illustration
principale du jeu : `web/tools/key-art.mjs` la dessine, et `art/` à la racine du
dépôt contient chaque image à sa taille native. Une nouvelle version va dans
`docs/key-art-candidates/<votre nom>/`, pour comparaison.

## Ce qui change, ce qui reste

**Garder**

- **Le titre.** « Ultima V » en IM FELL English dans le chrome de la boîte (blanc
  glacé en haut, un horizon sombre, bleu profond en bas), avec son contour
  sombre, son ombre douce et son liseré clair ; « Warriors of Destiny » dessous
  dans la même police, bleu pâle, contourné. Les deux sont dessinés par
  `chromeText` et `plainText` dans `web/tools/ankh.mjs` (les polices sont dans
  `web/public/fonts/`). Les utiliser telles quelles : le nouvel art porte sur
  l'image, pas sur le lettrage.
- **Nouveau : la ligne de date.** Sous « Warriors of Destiny », en petit :
  **1988 〜 2026**, le jeu de 1988 refait. Dans la police du sous-titre et en bleu
  pâle, à environ six dixièmes de sa taille, contournée comme lui, avec une
  généreuse espace de chaque côté du tiret ondulé (environ une taille de
  caractère et quart). IM FELL n'a pas de tiret ondulé : le dessiner comme une
  seule onde lisse à mi-hauteur des chiffres. Elle accompagne le titre dans les
  capsules, l'écran de démarrage et la bannière.

**Remplacer**

- **Les Shadowlords dessinés** (et leur brume) par la peinture : les
  trois Shadowlords encapuchonnés aux yeux rouges, l'Avatar dans sa
  cotte rouge à croix blanche, et son ami tombé à la lame brillante.

**Retirer**

- **Tout bord rouge.** Pas de cadre rouge : ni celui de la boîte elle-même (les
  rayures sur les côtés des scans de la boîte), ni le cadre dessiné que l'art
  actuel met autour des capsules et de l'écran de démarrage.
- **Le lettrage de la boîte.** Le titre et le sous-titre peints, et « By Lord
  British ». La peinture ne doit montrer aucun texte d'origine : le nouveau titre
  le remplace. (La petite signature du peintre, en bas à droite, peut rester.)
- **L'ankh** peut disparaître de toutes les images ; l'Avatar et son ami sont
  désormais le point focal de l'image. (Il était dans le visuel héros, la capsule
  large, la capsule et l'écran de démarrage ; il reste l'icône de l'appli.)

## Cadrage

**Garder tout le drame dans chaque format :** les trois Shadowlords qui
se dressent, et l'Avatar (le chevalier à la cotte rouge) debout au-dessus de son
ami tombé, qui brandit la lame brillante. Ne jamais rogner l'ami : du ciel juste
au-dessus de la plus haute capuche jusqu'à la mousse aux pieds de l'ami.
`web/art/cover/box-front-crop-800x520.png` montre à quel point la face avant de
la boîte serre les Shadowlords et le chevalier, mais elle coupe l'ami -
descendre plus bas qu'elle. Là où un format est court (la capsule large, le
visuel héros), réduire toute la scène plutôt que la rogner.

**Là où un format est plus large ou plus haut que la peinture, prolonger le fond
de la peinture** - le bois sombre, ses troncs et sa mousse - plutôt que d'étirer
ou de répéter les personnages. Garder tout rouge hors du prolongement : la cotte
du chevalier étalée vers l'extérieur se lit comme un bord rouge. Le meilleur outil
pour cela est le prolongement génératif (Remplissage génératif de Photoshop ou
équivalent) sur le fond seulement, les personnages restant exactement comme
peints. Refléter ou paver la peinture fait apparaître des copies fantômes du
chevalier et des Shadowlords dans le prolongement : ne pas le faire. Là
où rien de mieux n'est possible, fondre la peinture dans ses propres couleurs,
floutées et assombries, puis dans le fond, comme le fait la version livrée.

## Les formats

| Image | Taille | Où elle est montrée | Notes |
|---|---|---|---|
| Capsule portrait | 600 × 900 | La grille de la bibliothèque Steam | Toute la peinture en haut, son pied fondu dans le noir ; le titre, le sous-titre et la ligne de date en bas. |
| Capsule large | 920 × 430 | Les jeux récents de Steam, les rangées façon boutique | Toute la scène à gauche, là où elle a la place ; le titre à droite, la peinture se fondant dessous. |
| Visuel héros | 3840 × 1240 | En haut de la page du jeu dans Steam | **Pas de titre** (règle de Steam : pas de texte dans le visuel héros) ; Steam pose le logo dessus, en bas à gauche, en haut au centre, au centre ou en bas au centre (au choix du joueur ; en bas à gauche sauf changement). **Zone de sécurité : seuls les 860 × 380 du milieu (x 1490–2350, y 430–810) restent à coup sûr visibles** quand la fenêtre de Steam est redimensionnée ; l'exemple de Steam est que le visage d'un personnage principal doit y tenir. L'illustration doit tout de même courir sur toute l'image. Mettre la scène au milieu, aussi haute que le visuel héros, avec **l'Avatar et le visage de son ami dans la zone de sécurité** et les Shadowlords qui s'élèvent au-dessus : tout le drame dans la zone rendrait la scène trop petite pour une fenêtre de forme habituelle, où Steam montre le visuel héros en entier. La Steam Deck pose sa barre d'état (recherche, batterie, horloge) en haut à droite : garder les personnages hors de ce coin. |
| Logo | 1280 × 720 | Sur le visuel héros | Le titre seul sur fond transparent. Inchangé. |
| Écran de démarrage | 1600 × 1000 (16:10) | Pendant le chargement du jeu, dans le navigateur et les applis | Comme la capsule large : la scène à gauche, le titre à droite. (Aujourd'hui 320 × 200 au grain du jeu ; voir Résolution.) |
| Bannière du README | 1920 × 620 | Le haut du README | Comme la capsule large : la scène à gauche, aussi haute que la bannière ; le titre à droite. |

## Résolution

**Pleine résolution, lisse : l'art de la boîte tel que la boîte était, une
peinture.** L'art actuel est dessiné au grain grossier du jeu, chaque pixel
agrandi en bloc, avec des lignes de balayage ; le nouvel art ne l'est pas.
Livrer chaque format à sa pleine taille, lisse, sans lignes de balayage ni
grain de pixel.

## Sources

`web/art/cover/` (voir son README). Utiliser **`cover-hires-900x1301.png`** : le
scan le plus fin (la cotte de mailles, les clous de la ceinture et la signature
du peintre y sont nets) et celui qui montre le plus de la peinture - plus de bois
des deux côtés, les jambes de l'ami tombé, son épée et les fleurs rouges au pied.
À chaque taille ci-dessus, la scène est montrée à une taille qui ne dépasse pas
celle de ce scan : aucun agrandissement n'est donc nécessaire. Deux choses à
savoir : ses couleurs sont plus chaudes que celles des scans de la boîte (la
cotte orange là où ils l'ont rouge), et il paraît accentué, peut-être retouché ;
vérifier les visages et les yeux d'après les autres scans. Le titre de la boîte
est lettré sur son haut, le sous-titre descendant jusqu'à la plus haute capuche,
et doit être retiré.

## Droits

La peinture est de Denis Loubet, pour Origin Systems (1988), et reste à ses
ayants droit. Les Crédits du README la nomment, et l'art ne doit pas être
modifié au-delà du recadrage, du retrait du lettrage et du prolongement du fond
décrits ci-dessus.

## Livraison

1. Les images aux tailles ci-dessus, lisses et à pleine taille, dans
   `docs/key-art-candidates/<votre nom>/`.
2. Une ligne sur la façon dont le fond a été prolongé.
3. Une fois une version choisie, elle remplace le dessin dans
   `web/tools/key-art.mjs` (ou ses fichiers sont pris tels quels), qui les écrit
   là où ils servent : `desktop/build/steam/`
   (`capsule.png`, `wide.png`, `hero.png`, `logo.png`),
   `web/public/boot.jpg` (un JPEG, pour sa taille), `docs/banner.png`, et `art/`
   à leurs tailles natives.

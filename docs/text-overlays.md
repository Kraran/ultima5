# Surcouches sur les fenêtres de texte

La couche de texte (`web/src/ui/text.ts`) peut poser une surcouche sur une
partie d'une fenêtre : quelque chose de dessiné par-dessus les cellules de la
fenêtre pendant un moment, la fenêtre continuant dessous et rien de ce qu'elle
a fait n'étant perdu quand la surcouche est retirée. Le panneau du groupe en
pleine hauteur du look Standard s'en sert (`web/src/game/layout.ts`) ; tout
ce qui a besoin de dessiner un instant par-dessus une fenêtre de texte peut
l'utiliser de la même façon.

## Pourquoi

Le jeu écrit directement à l'écran. Une fenêtre n'a aucun modèle de son
contenu en dehors de ce qui est dessiné : dessiner dessus détruit ce qui y
était, et tout ce que la fenêtre imprime tant qu'une chose la recouvre se
dessinerait par-dessus la surcouche. La première version du panneau en pleine
hauteur contournait cela en descendant la fenêtre du journal de deux lignes
puis en la remontant, ce qui perdait toute ligne sortie du journal raccourci
entretemps (un marchand qui parle à côté d'une liste d'armes) et dépendait
d'un décalage correct du curseur du journal. La surcouche laisse la fenêtre où
elle est.

## Le relevé

`Text` garde un relevé de chaque cellule d'écran qu'il a dessinée : le
caractère, sa police, ses couleurs, s'il était souligné, et s'il est l'extrémité
d'une bordure. Une cellule effacée plutôt que dessinée est marquée comme telle
(`font` -1), de sorte qu'une espace imprimée comme un glyphe est de nouveau
dessinée comme un glyphe. Tout ce que la couche de texte a dessiné peut donc
être redessiné exactement à partir du relevé.

Les extrémités des bordures - les flèches de part et d'autre d'une étiquette,
et l'invite du journal - font pour cette raison partie de la couche de texte.
`printCap(side)` enregistre l'extrémité (2 la gauche, 1 la droite) et le
`TextTarget` de l'écran la dessine : le glyphe et les deux lignes blanches qui
le joignent à la bordure. Auparavant, le jeu dessinait lui-même ces lignes,
hors de la couche de texte, et elles n'auraient pas pu être redessinées.

## L'API

```ts
text.cover(window, c1, r1, c2, r2); // pose une surcouche sur les cellules (c1, r1)-(c2, r2) de l'écran de `window`
// ... dessiner la surcouche avec d'autres fenêtres (ou le framebuffer), et laisser le jeu continuer ...
text.uncover(); // la retire : les cellules couvertes sont dessinées comme la fenêtre les a maintenant
```

Tant que la couverture est posée :

- Ce que la fenêtre couverte écrit dans le rectangle - glyphes, extrémités,
  effacements, lignes qu'elle fait défiler - va dans un relevé à part, le
  relevé « dessous », et n'est pas dessiné.
- Le repliement lit le relevé dessous pour ces cellules, si bien qu'une
  répétition se replie encore dans une ligne couverte, et que le compte est là
  quand elle se montre de nouveau.
- Un défilement de la fenêtre couverte qui touche le rectangle ne peut pas
  remonter d'une ligne les pixels de l'écran (la surcouche les suivrait), si
  bien que les cellules découvertes de la fenêtre sont redessinées à partir du
  relevé.
- Toute autre fenêtre y dessine comme d'habitude, dans le relevé de l'écran.
- `uncover` remet le relevé dessous dans celui de l'écran et dessine le
  rectangle à partir de lui.

Une seule couverture à la fois : un deuxième `cover` avant `uncover` lève une
erreur.

`clearArea(c1, r1, c2, r2)` vide les cellules quelle que soit la fenêtre
courante - pour une mise en page qui passe des cellules d'une fenêtre à une
autre (`relayout` dans `layout.ts`).

## L'utiliser

`layout.ts` est le modèle :

```ts
t.cover(Win.messages, 0x18, 9, 0x27, 10); // les deux premières lignes du journal
drawColumn(g); // le cadre du panneau en pleine hauteur, par le framebuffer
drawVitals(g); // son texte, par la fenêtre des stats
// ... l'écran qui a besoin du panneau tourne ; le journal peut imprimer et défiler ...
drawColumn(g); // de nouveau la hauteur propre du panneau
t.uncover(); // les deux lignes du journal dessinées comme elles se lisent maintenant
```

Enveloppez toute une commande qui a besoin d'une surcouche, pas les fonctions
d'aide qu'elle contient (`withFullPanel(g, () => ...)`) : les écrans qui
utilisent le panneau complet en dessinent leurs parties avant de rien lister.

Tout ce que la surcouche dessine doit passer par une autre fenêtre ou
directement par le framebuffer - jamais par la fenêtre couverte, dont les
écritures à cet endroit sont gardées sous la couverture par conception.

## Tester

`web/tests/overlay.test.ts` y soumet la couche de texte avec un faux écran qui
garde le caractère, la couleur et l'extrémité de chaque cellule : les mêmes
tours de jeu sont imprimés sur une fenêtre qui a été couverte une partie du
temps et sur une jamais couverte, et une fois découvertes, les deux écrans
doivent être identiques, cellule par cellule - lignes défilées, couleurs,
extrémités et comptes repliés compris. `web/tests/layout.test.ts` fait de même
pour le panneau en pleine hauteur dans le jeu. Le `log` de la fausse plateforme
(`web/tests/helpers.ts`) enregistre dans l'ordre ce qui a été imprimé, à
`printChar`, et se lit donc de la même façon qu'une surcouche en ait ou non
gardé une partie cachée sur le moment.

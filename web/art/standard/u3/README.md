# Art d'Ultima III

Ces atlas et leurs manifestes sont copiés du portage ultima3,
[synthwave-pixel/ultima3](https://github.com/synthwave-pixel/ultima3) :
ses silhouettes Standard (`figures.*`), ses classes de personnage (`classes.*`)
et ses sols peints (`terrain.*`). `npm run tiles` les lit
(`web/tools/art/u3.ts` et `paint.ts`) et en tire les silhouettes et sols de
l'aspect Moderne là où Ultima V a la même chose qu'Ultima III, si bien qu'ils
parviennent au jeu par `web/public/graphics/standard-tiles.png`.

Une autre planche vient du même portage, servie telle quelle :
`web/public/graphics/standard-caps.png` (les embouts de sa bordure Standard).

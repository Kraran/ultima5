# Illustration principale

L'illustration principale du jeu à ses tailles natives : chaque image aussi
grande que le permet le scan de la peinture de la boîte, la peinture n'étant
montrée qu'à sa propre taille au plus, et jamais plus petite que la taille à
laquelle l'image sert. Dessinée par `web/tools/key-art.mjs` (`node tools/key-art.mjs`
dans `web/`), qui écrit aussi les copies utilisées par le jeu ;
`docs/key-art-brief.md` dit ce qu'est cette illustration.

| Fichier | Taille | Ce que c'est | Utilisé à cette taille, et où |
|---|---|---|---|
| `capsule.png` | 900 × 1350 | La capsule portrait : la peinture, le titre dessous | 600 × 900, la grille de la bibliothèque Steam (`desktop/build/steam/`) |
| `wide.png` | 2201 × 1029 | La capsule large : la scène à gauche, le titre à droite | 920 × 430, les jeux récents de Steam (`desktop/build/steam/`) |
| `hero.png` | 3840 × 1240 | Le visuel héros : la scène au milieu, sans texte | 3840 × 1240, en haut de la page du jeu dans Steam (`desktop/build/steam/`) |
| `logo.png` | 2560 × 1440 | Le titre et le sous-titre sur rien (dessiné, donc au double de sa taille) | 1280 × 720, posé sur le visuel héros (`desktop/build/steam/`) |
| `boot.png` | 1649 × 1031 | L'écran de démarrage : la scène à gauche, le titre à droite | 1600 × 1000, pendant le chargement du jeu (`web/public/boot.jpg`) |
| `banner.png` | 3840 × 1240 | La bannière du README : comme l'écran de démarrage, en plus large | 1920 × 620, le haut du README (`docs/banner.png`) |

Le visuel héros, à la taille Steam de 3840 × 1240, montre la peinture un peu
plus grande que le scan, et a donc cette taille ici aussi. La peinture est de
Denis Loubet, pour Origin Systems (1988), d'après le scan de `web/art/cover/` ;
elle reste à ses ayants droit.

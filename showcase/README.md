# Parties d'exemple

Des parties sauvegardées devant quelques-unes des plus belles vues d'Ultima V,
chacune avec un groupe du niveau, de l'équipement, des sorts et des objets de
quête qu'un joueur aurait à cet endroit. Elles servent à essayer le jeu, à
faire des captures d'écran et des vidéos, et à tester.

**Pour en jouer une :** téléchargez son fichier `.json`, puis dans le jeu ouvrez
**Sauvegardes → Importer une partie → From a file** dans le menu du titre (ou
**Réglages → Importer une partie** en jeu) et choisissez-le. Choisissez
**Add Showcase** la première fois, ou **Replace Showcase's game** ensuite, puis
**Poursuivre le voyage**. Toutes appartiennent au même Avatar, *Showcase*, et
occupent donc l'une des huit places de personnage du jeu, chaque partie
remplacée étant conservée parmi les sauvegardes antérieures de Showcase. Elles
utilisent les réglages par défaut du jeu.

*(Les écrans d'import — « From a file », « Add Showcase », « Replace Showcase's
game » — ne sont pas encore traduits dans le jeu : ils restent en anglais.)*

| Fichier | Où | Le groupe |
|---|---|---|
| [01-new-game](01-new-game.json) | La hutte d'Iolo : une nouvelle partie, comme 1988 la commence (Shamino est blessé) | comme au début du jeu |
| [02-britain-market](02-britain-market.json) | Britain à midi, quelques pas après la porte | niveau 2, cuir, 400 pièces d'or |
| [03-buccaneers-den](03-buccaneers-den.json) | Buccaneer's Den, la ville des pirates, Dupre avec vous | niveau 3, 1500 pièces d'or pour les boutiques |
| [04-harpsichord](04-harpsichord.json) | Sur le tabouret du clavecin de Lord British, la leçon de Lord Kenneth dans le journal : marchez vers le sud et jouez | niveau 3 |
| [05-lycaeum](05-lycaeum.json) | Le Lycaeum, la salle des mages, Mariah avec vous | niveau 4, cotte de mailles, réactifs, sorts préparés |
| [06-shrine](06-shrine.json) | Près d'un Sanctuaire de Vertu, au matin | niveau 4 |
| [07-magic-carpet](07-magic-carpet.json) | Voler sur le tapis volant près du château de Lord British | niveau 5 |
| [08-frigate](08-frigate.json) | À bord d'une frégate au large de Buccaneer's Den, sa coque intacte | niveau 5 |
| [09-dungeon-deceit](09-dungeon-deceit.json) | Le haut de Deceit, un sort de lumière lancé | niveau 5, un groupe de six |
| [10-underworld](10-underworld.json) | L'Underworld, au sortir des profondeurs de Deceit | niveau 6, plaques et armes magiques |
| [11-stonegate](11-stonegate.json) | Stonegate, le fort des Shadowlords | niveau 6 |
| [12-blackthorns-palace](12-blackthorns-palace.json) | Le palais de Blackthorn, l'Insigne noir en main | niveau 7 |
| [13-doom](13-doom.json) | Doom : le combat de sa première salle commence aussitôt | niveau 8, armes mystiques, les objets de la quête, tous les sorts |

Elles sont fabriquées par `npm run saves` dans `web/`, à partir d'une copie des
fichiers mêmes du jeu (voir [les notes pour les développeurs](../docs/developer-notes.md)) ;
les lieux et les groupes sont dans `web/tools/saves/showcase.ts`.

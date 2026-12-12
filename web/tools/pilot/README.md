# Un joueur à la manette seule pour le navigateur

`bot.js` joue le build de développement avec rien d'autre que les touches d'un clavier lu comme une manette - W A S D, Z et X, et Échap
pour le menu Pause, envoyées comme événements `keydown`, le même chemin que les appuis d'un joueur. Il lit l'état du jeu par le crochet de
développement (`window.u5`) pour planifier - où se tiennent les citadins, sur quelle ligne d'un menu est la barre, la carte - et ne
l'écrit jamais.

Il sert à jouer le jeu de bout en bout pour trouver ce qu'une manette ne peut pas faire. Le serveur de développement lancé
(`npm run dev`), ouvrez `/?dev&play&autoscan=true` (les fichiers du jeu installés par la recherche, la première fois), et dans la console :

    (0, eval)(await (await fetch('/tools/pilot/bot.js')).text())
    bot.bg(() => bot.tour2([[58, 43, 'Yew'], [81, 106, 'Britain']]))
    await bot.poll()

`bot.tour2(places)` va à chaque lieu tour à tour, en tapis là où le groupe en a un et à pied, attend le matin, et le joue de bout en bout
avec `bot.doPlace()` ; `bot.cruise(places)` fait de même en navire, retrouvant le navire après chacun. Les deux gardent ce qui s'est passé
dans `bot.tourLog`. `bot.doPlace()` entre dans le lieu sous les pieds, parle à tout le monde à chaque étage que ses échelles atteignent
(chaque mot que propose le menu Dire, les réponses nommées d'une question avant oui et non), et sort par la porte sud ; `bot.trek(x, y)`
marche en rase campagne, laissant le combat auto combattre ce qui barre la route et pillant le terrain ensuite ; `bot.camp(h)`,
`bot.buyFood(n)`, `bot.jimmy(dir)`, `bot.heal()`, `bot.save()` et `bot.shot(name)` (un PNG du canvas, posté vers un serveur local) sont
le reste. Un Shadowlord dans une ville (« An air of... ») le renvoie aussitôt dehors.

`bot.cheat('Gold +500', ...)` atteint les triches comme le fait un joueur (Pause, Triches) et ne prend que ce que donnerait un long travail de
routine - or, nourriture, niveaux, réactifs, mélanges, clés et torches, Épées de verre, une restauration complète - jamais un objet de la
quête, un mot, un donjon descellé ou un voyage : voilà ce qu'une partie complète est là pour tester. En mer, `bot.trek` trace sa route selon la
règle propre au jeu pour l'engin en main (le cap d'un esquif compte à une côte). Dans un donjon, `bot.dng.follow(goal)` planifie à travers les
huit niveaux - cases, échelles, et salles avec une échelle dedans - et le parcourt en vue subjective, allumant une torche, combattant les salles
avec le combat auto et les quittant par le côté ou l'échelle que le plan veut ; `bot.dng.map(level)` imprime un niveau.

Plus loin dans le jeu le bot a ce que demande la quête : `bot.reach(x, y)` y arrive par navire et tapis ensemble (un esquif quitté à pied au
dernier pas), `bot.backToShip()` retrouve l'engin, `bot.shrine(v)`, `bot.codex()` et `bot.spirituality()` (la chevauchée de la moongate à
minuit) font le cycle des sanctuaires, et `bot.blinkTo(x, y)` traverse les chambres scellées de l'Underworld par Blink, dans la fenêtre
de 32 de large de la carte. Sous terre, `bot.dng.walk(goal)` est `follow` avec les salles résolues : les côtés d'une salle d'après DUNGEON.CBT,
les côtés qu'elle offre vraiment sur son terrain réel (une rivière peut en couper un), ce que chaque salle a donné quand on y est entré de la
même façon auparavant, fosses et trous avec le grappin, et échelles dans les salles ; dans une salle `bot.dng.roomExit` déclenche les
déclencheurs - tirés avec une arme de tir quand ils sont hors de portée, piétinés, ou poussés - et brandit le Sceptre à une barrière magique en
chemin. `bot.skipLoot = true` laisse les coffres fermés ; `bot.fight()` revient à l'instant où le terrain change pour une nouvelle salle. Il a
mené le groupe du titre à la chambre du Codex et à la proclamation sans clavier.

`extra.js`, évalué après lui, contient ce que veut une partie guidée avec seulement les triches du joueur : `bot.addWord(word)` (la triche
Ajouter un mot, le sélecteur de lettres dirigé), `bot.mixSpell(/Blink/, n)`, `bot.unmake(name, shard)` (un Shadowlord hélé à la flamme de son
fort et l'éclat jeté dedans), `bot.grind(done)` (combats rencontrés, un camp pour le vieil homme chaque fois que quelqu'un a l'expérience) et
`bot.glassMode = true`, qui joue à la main chaque tour d'un combat : une Épée de verre équipée dans la main libre quand la dernière se brise, et
l'ennemi le plus proche enjambé. `bot.restoreAt = 0.5` prend la Restauration complète du joueur en plein combat ; `bot.fleeAtOnce = true` fuit
chaque combat, et `bot.fleeAfter` (90 000 ms) est la durée pendant laquelle un combat continue avant qu'il fuie - une salle de donjon quittée
est rencontrée à nouveau quand on y retourne, si bien qu'une salle trop forte pour le groupe est fuie et recombattue à jamais à moins qu'on
n'augmente cette valeur ; `bot.goTo(name)` est le Go to de développement.

Modifier `bot.js` pendant qu'une partie tourne recharge la page (il est sous la surveillance du serveur de développement). Une copie de travail
gardée ailleurs - sous `node_modules`, qu'il ne surveille pas - est servie depuis le cache du serveur de développement : récupérez-la avec une
requête qui change (`?v=${Date.now()}`), sinon la copie d'avant la modification s'exécute.

`bot.shot(name)` poste le canvas à `node web/tools/pilot/shots.mjs`, qui écrit `screenshots/<name>.png` à la racine du dépôt (tenu hors de git
par le propre .gitignore de ce dossier).

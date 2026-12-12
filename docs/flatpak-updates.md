# Un Flatpak qui se met à jour tout seul

Comment le Flatpak de l'appli bureau se tient à jour, rédigé comme un modèle pour
toute appli Electron livrée en Flatpak, y compris le portage d'Ultima III. Le code
est [`desktop/flatpakUpdates.cjs`](../desktop/flatpakUpdates.cjs) (environ 120
lignes), branché par [`desktop/updates.cjs`](../desktop/updates.cjs).

## Le problème

Un Flatpak est normalement mis à jour de l'extérieur : GNOME Logiciels, KDE
Discover, ou `flatpak update`. Sur une Steam Deck, cela veut dire Discover, qui
ne tourne qu'en mode Bureau : un joueur qui reste en mode Jeu, c'est-à-dire la
plupart d'entre eux, ne voit jamais une version avant de passer au bureau pour
regarder. Les autres versions du jeu (l'installeur Windows, l'AppImage) se mettent
à jour avec electron-updater, qui ne peut pas remplacer les fichiers d'un Flatpak.

## La réponse : le portail de mise à jour de Flatpak

Flatpak donne à chaque appli en bac à sable un service D-Bus pour se mettre à jour
elle-même : le portail de mise à jour, `org.freedesktop.portal.Flatpak` à
`/org/freedesktop/portal/Flatpak`. Il ne fait pas partie de xdg-desktop-portal :
c'est le `flatpak-portal` propre à flatpak, démarré à la demande. Il fonctionne
sous le mode Jeu de Steam, et ne demande aucune permission supplémentaire. Le bus de
session filtré d'un Flatpak atteint toujours `org.freedesktop.portal.*`, donc rien
ne change dans `finishArgs`, et il n'y a aucune évasion du bac à sable.

Avec lui, l'appli demande que son propre commit plus récent soit tiré du dépôt
distant d'où elle a été installée et déployé à côté de celui qui tourne. Flatpak le
vérifie exactement comme n'importe quelle mise à jour (ici, le dépôt signé en GPG
que sert le site ; voir `desktop/flatpak-repo.sh`). La copie qui tourne continue, et
le prochain démarrage est la nouvelle version.

### Les appels

| Appel | Ce qu'il fait |
|---|---|
| Propriété `version` | La version du portail. Les moniteurs de mise à jour sont arrivés en version 4 (flatpak 1.6). À vérifier avant de s'en servir. |
| `CreateUpdateMonitor(a{sv} options) → o handle` | Un objet `org.freedesktop.portal.Flatpak.UpdateMonitor` pour cette appli. |
| Signal `UpdateAvailable(a{sv})` | Ce qu'a trouvé la vérification propre du portail : `running-commit`, `local-commit` (déployé) et `remote-commit`. Il vérifie une demi-heure après la création du moniteur, puis toutes les demi-heures, et signale chaque fois que ces valeurs changent. Sa première vérification signale toujours, plus récent ou non. |
| `UpdateMonitor.Update(s parent_window, a{sv} options)` | Le tire et le déploie. Passer `''` et `{}`. Rend la main aussitôt ; la progression arrive par des signaux. |
| Signal `Progress(a{sv} info)` | `status` (uint) : 0 en cours, 1 vide (rien à faire), 2 terminé, 3 erreur (`error`, `error_message`). Aussi `n_ops`, `op`, `progress`. |
| `Spawn(ay cwd, aay argv, a{uh} fds, a{ss} env, u flags, a{sv} options)` | Avec le drapeau 2 (`FLATPAK_SPAWN_FLAGS_LATEST_VERSION`), lance la dernière version déployée dans un bac à sable à part : le redémarrage. |
| `UpdateMonitor.Close()` | Lâche le moniteur. Appelé quand l'appli quitte. |

### L'approbation, une seule fois

Le premier `Update` demandé par une appli affiche une boîte de dialogue,
« Update Ultima V? » (« The application wants to update itself »), avec Deny et
Update. Le portail la demande par le portail Access du bureau
(`org.freedesktop.impl.portal.Access`). La réponse est gardée dans le magasin de
permissions, table `flatpak`, identifiant `updates`, et la boîte de dialogue ne
revient plus. `flatpak permission-show com.synthwavepixel.ultima5` la montre. Tout
cela est dans `request_update_permissions_sync` de `portal/flatpak-portal.c` de
flatpak, et s'exécute avant que le portail ne cherche quoi que ce soit à mettre à
jour.

**Sous le mode Jeu de Steam, la boîte de dialogue peut ne pas s'afficher.** Le
moteur de portails du mode Jeu (`xdg-desktop-portal-holo`) n'est pas celui de KDE.
Sur une Steam Deck, la première mise à jour tentée en mode Jeu a échoué, et le jeu
s'est rabattu sur « mettez-le à jour en mode Bureau ». Lancée depuis le bureau, la
même mise à jour a demandé, a été autorisée, et est passée. Une fois autorisées, les
mises à jour suivantes n'ont plus besoin de boîte de dialogue, mode Jeu compris.

L'appli demande donc au bureau, avant que cela compte. À son premier démarrage hors
du mode Jeu, tant que l'approbation n'est pas donnée, elle appelle `Update` même sans
rien de plus récent. La boîte de dialogue s'affiche ; le portail ne trouve alors
rien à faire (`Progress` statut 1) et l'appli note dans `updates.json` que c'est
autorisé. Un joueur qui installe depuis Discover et lance le jeu une fois avant de
retourner en mode Jeu ne rencontre jamais le problème.

Si une mise à jour échoue malgré tout en mode Jeu faute d'approbation, le jeu le
dit : « Lancez le jeu une fois en mode Bureau et choisissez Mettre à jour quand on
vous le demande : dès lors il se met à jour tout seul, ici aussi. »

Si le joueur a choisi Deny, le magasin dit non, et la boîte de dialogue ne revient
plus. Le jeu dit que les mises à jour ont été refusées. Pour les autoriser de
nouveau, lancez ceci dans Konsole :

    flatpak permission-set flatpak updates com.synthwavepixel.ultima5 yes

ou réinitialisez avec `flatpak permission-reset com.synthwavepixel.ultima5` pour que
la prochaine mise à jour demande de nouveau.

### Le déroulement (`flatpakUpdates.cjs`)

1. Dès que l'appli démarre, regarder la dernière version de GitHub (la même
   vérification que font les autres versions). Le jeu continue pendant que le reste
   se passe en arrière-plan ; personne n'attend au titre pour cela.
2. Se connecter au portail, vérifier sa version, et créer un moniteur de mise à
   jour.
3. Appeler `Update` aussitôt si GitHub a déjà une version plus récente (la
   vérification propre du portail est à une demi-heure), ou, au bureau, pour
   demander l'approbation (ci-dessus). Quand `UpdateAvailable` arrive, comparer ses
   commits :
   - `remote-commit` diffère de `local-commit` : appeler `Update`.
   - Identiques, mais `local-commit` diffère de `running-commit` : une mise à jour
     est déjà installée (Discover, pendant que le jeu tournait). Le dire, sans
     appeler `Update`.
   - Les trois identiques : rien à faire. C'est le signal de la première
     vérification, et appeler `Update` pour elle demanderait l'approbation pour
     rien.

   Une seule mise à jour à la fois ; rien de plus une fois installée.
4. Sur `Progress` :
   - **2 (terminé) :** le dire au jeu. Au titre, une boîte dit « Ultima V 1.1.165
     est installée. Redémarrez pour y jouer maintenant », dans la même boîte et la
     même ligne de menu que les autres versions (`web/src/ui/updates.ts`,
     `intro.ts`). En jeu, une ligne du journal des messages le dit à la place, avant
     le tour suivant, sans rien interrompre (`input.ts`), et le menu Pause garde une
     ligne Mise à jour. Un redémarrage n'est jamais proposé en jeu : il ferait
     perdre la partie depuis la dernière sauvegarde, donc la ligne dit de Sauver et
     quitter.
   - **1 (vide) :** ne rien faire encore. La version est sortie mais le dépôt ne
     l'a pas, parce que le déploiement Pages tourne quelques minutes après le job de
     publication. `UpdateAvailable` du portail arrive dès qu'il l'a.
   - **3 (erreur) :** se rabattre (ci-dessous).
5. Redémarrer : `Spawn` la dernière version avec la propre commande de l'appli, puis
   quitter. **Sous le mode Jeu de Steam, seulement quitter.** Un processus lancé en
   dehors de Steam n'est pas montré en mode Jeu, donc la boîte dit « Quittez, et
   relancez le jeu » et le prochain lancement de Steam exécute la nouvelle version.
6. **Quitter en plein téléchargement l'attend.** Le portail abandonne une mise à jour
   quand l'appli qui l'a demandée disparaît, si bien qu'une courte session ne
   pourrait sinon jamais en finir une. Tant qu'une mise à jour descend, fermer la
   fenêtre (ou le Quitter du jeu) est retenu : la page affiche « Finishing the
   update… » (`preload.cjs`) et l'appli quitte quand la mise à jour finit, ou au bout
   d'une minute au plus (`holdForUpdate` de `main.cjs`). Seul un arrêt que l'appli
   peut voir est retenu ; le « Exit game » de Steam, qui tue le processus, ne l'est
   pas.
7. **Le premier démarrage après une mise à jour le dit.** L'appli garde la version
   qu'elle a lancée en dernier (`updates.json`). Quand une plus récente démarre, quel
   que soit le chemin de la mise à jour, le titre affiche « Mis à jour vers Ultima V
   1.1.168, depuis 1.1.166 » avec un bouton **Nouveautés**. Celui-ci récupère les
   notes de la version sur GitHub et les montre, Markdown retiré, comme les propres
   pages de texte du jeu, ce qui marche sous le mode Jeu où un navigateur ne le
   pourrait pas.

### Le repli

Si le portail est introuvable (pas de bus de session, un flatpak plus ancien que
1.6) ou si la mise à jour échoue, l'appli parle de la version au joueur à la place.
Hors mode Jeu, c'est la page de la version, comme le fait la version macOS. Sous le
mode Jeu, c'est seulement la façon de mettre à jour, puisqu'un navigateur y ferait
quitter le jeu. Cela dépend de la raison de l'échec (`reason` de `flatpakUpdates.cjs`,
tiré du nom d'erreur D-Bus de `Progress`) :

| Échec | Erreur | Ce que dit le jeu |
|---|---|---|
| L'approbation n'a pas pu être demandée | `NotSupported` (« No portal support found »), `ServiceUnknown`, `NoReply`, « Failed to show access dialog » | Lancez le jeu une fois en mode Bureau et choisissez Mettre à jour. |
| L'approbation a été refusée | `AccessDenied` (« Application update not allowed ») | Les mises à jour ont été refusées : autorisez-les comme le dit le guide d'installation, ou utilisez Discover. |
| La version ajoute une permission | « new version requires new permissions » | Mettez-le à jour en mode Bureau, depuis Discover. |
| Tout autre cas (réseau, disque) | autre | Mettez-le à jour en mode Bureau, depuis Discover. |

L'échec est aussi gardé dans `updates.json` (`lastError` : message, raison, version,
heure), puisque le mode Jeu n'a pas de console où le lire. Une mise à jour réussie
plus tard l'efface.

## Pièges

- **Les signaux sont unicast.** Le portail envoie `UpdateAvailable` et `Progress`
  seulement à la connexion qui a créé le moniteur, et `Update` n'est accepté que de
  cette connexion. Donc `gdbus call` et `gdbus monitor` dans des processus séparés ne
  peuvent pas le piloter ; le client D-Bus doit vivre dans l'appli. Nous utilisons
  [`@particle/dbus-next`](https://www.npmjs.com/package/@particle/dbus-next), un
  fork maintenu en JavaScript pur de `dbus-next`. Il ne demande aucun module natif,
  donc ne complique pas les builds multiplateformes d'electron-builder, et il n'est
  `require` que quand le portail sert vraiment.
- **L'appli a elle-même besoin du réseau.** Le portail tire la mise à jour sur
  l'hôte, hors du bac à sable, mais la vérification GitHub de l'appli et les notes
  de version sont récupérées de l'intérieur. Sans `--share=network` dans `finishArgs`,
  Chromium ne voit aucun réseau
  (`net::ERR_INTERNET_DISCONNECTED`), et la mise à jour attend le coup d'œil
  périodique du portail. Ce portage est d'abord sorti sans.
- **Le portail n'accepte pas une mise à jour qui ajoute une permission.** Une
  nouvelle version qui en demande plus que l'installée n'en a (comme l'ajout de
  `--share=network`) doit passer par Discover ou `flatpak update`, qui montrent la
  permission et demandent. Les mises à jour qui gardent les mêmes permissions
  passent par le portail comme d'habitude. Réglez donc les permissions avant de
  compter sur les mises à jour automatiques.
- **La commande à lancer.** La cible flatpak d'electron-builder exécute l'appli
  comme `electron-wrapper` (dans `/app/bin`, qui enveloppe `zypak-wrapper` autour
  d'Electron), c'est donc l'`argv` donné à `Spawn`. Chaque argument `ay` se termine
  par NUL.
- **Dépôt auto-hébergé, pas Flathub.** Flathub construit et sert lui-même les mises
  à jour, et toute appli installée depuis lui se met à jour de la même façon. Le
  portail tire depuis le dépôt distant d'où l'appli est venue : ici le dépôt OSTree
  signé que le déploiement Pages construit à chaque version.
- **La version précède le dépôt.** Le job de publication publie d'abord, et le
  déploiement Pages construit le dépôt après. « Vide » de la part du portail dans
  cette fenêtre est attendu, pas une erreur.
- **Les variants.** dbus-next rend les valeurs `a{sv}` sous la forme
  `{ signature, value }` ; `plain()` dans `flatpakUpdates.cjs` les déballe.
- **L'approbation est demandée, et peut échouer, avant que rien ne soit
  téléchargé.** `Update` rend la main aussitôt quoi qu'il arrive, et la boîte de
  dialogue tourne dans le fil de mise à jour du portail, si bien qu'une boîte
  absente ne se voit que par une erreur `Progress`. Voir « L'approbation, une seule
  fois ».

## Tests

Le côté D-Bus est injecté, si bien que les tests tournent partout :

- `web/tests/flatpakUpdates.test.ts` pilote le déroulement avec un faux portail (une
  mise à jour aussitôt, le dépôt en retard, l'arrêt du mode Jeu, pas de portail, une
  mise à jour échouée, l'approbation demandée au bureau, les commits comparés, la
  raison de chaque échec). Il vérifie aussi les appels D-Bus exacts contre un faux
  bus : la vérification de version, `CreateUpdateMonitor`, `Update`, et les arguments
  de `Spawn`.
- `web/tests/characters.test.ts` vérifie les mots de l'écran-titre pour chaque offre.

Ce que les tests ne peuvent pas montrer, c'est le vrai portail. Vérifiez-le sur une
Steam Deck :

1. Installez une version depuis Discover et lancez-la une fois depuis le bureau.
   « Update Ultima V? » doit apparaître ; choisissez Update.
   `flatpak permission-show com.synthwavepixel.ultima5` doit alors lister
   `flatpak updates com.synthwavepixel.ultima5 yes`.
2. Publiez une version plus récente et attendez le déploiement Pages.
3. Lancez le jeu en mode Jeu. La boîte doit dire que la mise à jour est installée ;
   quittez, et relancez le jeu depuis la bibliothèque.

S'il se rabat à la place, `~/.var/app/com.synthwavepixel.ultima5/config/Ultima V/updates.json`
contient `lastError`.

## Pour l'utiliser ailleurs

1. Copiez `flatpakUpdates.cjs` et ajoutez `@particle/dbus-next` comme dépendance
   (listée dans `files` d'electron-builder pour être empaquetée). Assurez-vous que
   `finishArgs` du Flatpak inclut `--share=network`.
2. Détectez le Flatpak (`FLATPAK_ID` défini, ou `container=flatpak`) et lancez
   `connect()`, puis `watch({ portal, newer, installed, failed })` quelques secondes
   après le démarrage.
3. Dites « installé, redémarrez pour y jouer » dans votre propre interface.
   Redémarrez avec `spawnLatest()` puis quittez, ou quittez seulement sous gamescope
   (`GAMESCOPE_WAYLAND_DISPLAY` défini).
4. Gardez un avis de repli pour quand `connect()` rend null ou que la mise à jour
   échoue, formulé d'après la réponse de `reason`. Passez `approve: true` aux
   démarrages hors gamescope jusqu'à ce que `allowed()` ait été appelé, et gardez-le.
   Appelez `close()` du moniteur quand l'appli quitte.
5. Changez `COMMAND` si la commande de votre Flatpak n'est pas `electron-wrapper`
   d'electron-builder.

# Ultima V, appli bureau

Une fine enveloppe Electron autour du jeu compilé dans `../web`. Voir
les [notes pour les développeurs](../docs/developer-notes.md) pour la façon dont
tout s'assemble, et [L'appli bureau](../docs/advanced.md#lappli-bureau) pour
savoir comment installer les versions sur Windows, macOS, Linux et la Steam Deck.

```sh
npm install
npm run bundle     # builds ../web with relative paths and copies dist/ into app/
npm start          # runs the app; its flags go after -- (npm start -- --dev): --fullscreen, --windowed, --dev
npm run smoke      # launches it, screenshots the running game, exits 0 on success
npm run dist       # installers for this platform into dist/ (dist:linux, dist:win, dist:mac)
```

Le binaire d'Electron est téléchargé la première fois que `npm start` ou `npm run smoke`
tourne, pas à `npm install`. `npm run smoke` échoue tant qu'une copie de l'appli
tourne déjà, puisque la seconde copie quitte aussitôt (voir le verrou d'instance
unique plus bas). La version macOS demande macOS 13 (Ventura) ou plus récent. Si le
moteur de rendu de la page plante, la fenêtre le recharge, trois fois par minute
au plus.

`--dev` active les triches de la version de développement (affichées en rouge sous
Triches : niveaux, sortie d'un donjon, objets de la quête, aller n'importe où, Auto
kill) dans n'importe quelle version de l'appli, de `npm start` à une version
installée (option de lancement Steam comprise). Il est transmis sous la forme
`?dev`, qui fait de même pour le jeu web quand on l'ajoute à son adresse.

Chercher les fichiers du jeu... de l'installeur trouve le jeu sur le disque :
`scan.cjs` regarde à côté de l'appli, dans le dossier personnel et là où GOG et les
lanceurs Linux installent les jeux (des dossiers nommés comme `u5`, `Ultima 5` ou
`Ultima V™.app`, quelques niveaux plus bas, contenant `DATA.OVL` : le motif et le
marqueur de `brand.cjs`), et lit les fichiers que la page nomme et ceux que son
motif dit (`GameSpec.extra` dans `web/src/install/gameFiles.ts` : ceux d'Ultima V,
les `*.XMI` de l'Upgrade) ; `preload.cjs` est l'unique pont de la page vers lui.

Jouer à l'Ultima V de Steam avec ce moteur (voir [Steam](../docs/steam.md)) tient en
quelques modules : `steam.cjs` trouve Steam, le dossier du jeu dans ses
bibliothèques et le compte qui l'a lancé ; `appinfo.cjs` lit et écrit le cache
d'applis de Steam, pour donner au jeu une entrée de lancement Mac ; `steamSaves.cjs`
garde les sauvegardes d'un lancement Steam sous forme de fichiers `SAVED.GAM` pour
Steam Cloud ; `steamSetup.cjs` configure Steam et le défait à chaque système ; et
`instanceMode.cjs` dit à une seconde copie si celle qui est ouverte est un lancement
Steam ou non.

Les versions pour les trois plateformes viennent du workflow « Desktop and Android
builds » sous Actions. Il tourne pour un push sur la branche `release`, qui est une
publication, et quand on le lance à la main (Actions > Run workflow), où « kind »
choisit : `dev-builds` (par défaut) garde les builds comme artefacts du workflow à
essayer, l'appli Mac étant signée mais pas notarisée ; `prerelease` publie une
préversion pour les testeurs ; `release` publie une version. Une version part sur
toutes les plateformes en une seule exécution : les applis et le jeu web sont
compilés, puis la version GitHub est publiée et le site déployé, si bien qu'un échec
n'importe où l'arrête avant que rien ne soit publié. Il ne tourne jamais pour un
push sur `main`, qui n'a que les vérifications (le workflow « Checks » : format,
lint, tests et build web) ; chaque exécution des builds passe d'abord ces
vérifications. La version vient de `version.cjs` : le major.minor de `version` dans
`package.json` avec le numéro d'exécution comme patch dans Actions, ou une
préversion horodatée (`1.0.0-dev.20260915.2214`) pour un build fait ailleurs ;
`BUILD_VERSION` l'emporte sur les deux. Les builds de développement consomment des
numéros d'exécution comme les versions, si bien que chaque build est numéroté
au-dessus du précédent ; les builds doivent rester dans ce seul workflow, un autre
comptant depuis 1. `npm run dist` donne à electron-builder une configuration propre
pour le build, si bien que `package.json` n'est jamais modifié : son `build`, rempli
avec les noms et identifiants du jeu (`builderConfig.cjs`) et la version. Les
versions macOS sont pour Apple Silicon seulement.

Les noms et identifiants du jeu sont ceux de `brand.cjs`, en un seul endroit : son
identifiant (le préfixe de stockage de la page), son nom, son titre complet,
l'identifiant d'appli, le dépôt, la variable globale que sa page en cours définit,
la description du Flatpak, son identifiant d'appli Steam, son dossier d'installation
et son fichier de sauvegarde, et le motif de dossier et le marqueur de la recherche ;
et les noms qui en dérivent, tels que ce moteur les donne (`Ultima V Enhanced Edition`,
`ultima5-sp` de l'AppImage et des sauvegardes Steam, `ultima5_sp` de l'outil,
`Ultima V SP.app` du lanceur Mac et son identifiant de bundle, `Ultima-V` des
artefacts, l'adresse du site). Chaque module les lit là, et `builderConfig.cjs` remplit
à partir d'eux l'identifiant d'appli, le nom de produit, les noms d'artefacts,
`publish`, les textes d'usage Mac, l'entrée de menu Linux, le nom de l'AppImage et les
métadonnées du Flatpak d'electron-builder. Un autre jeu sur ce moteur change les
valeurs de `brand.cjs`, et `name`, `productName`, `description` et `repository` de
`package.json` pour qu'ils correspondent (`desktopBrand.test.ts` vérifie que c'est le
cas ; `brandOf` refuse une valeur qui casserait un fichier où elle va), et aucun
module d'ici ; son art lui est propre à remplacer (`build/icons/`, `build/steam/` et les
empreintes `SHIPPED` de `steamArt.cjs`), et la catégorie et la classification de
contenu des métadonnées restent celles d'un jeu de rôle.
`desktopBrand.ultima5.test.ts` fixe celles d'Ultima V. Les workflows prennent le
chemin du site et les noms des artefacts dans le nom du dépôt. Les noms internes
qu'aucun joueur ne voit restent ce qu'ils sont, quel que soit le jeu : `u5native`,
`ULTIMA5_SMOKE`, et l'hôte `app://ultima5` (l'origine de la page, qui détient le
stockage d'un joueur).

Les notes d'une version sont celles que GitHub génère, le lien de comparaison avec
la version précédente. Le job de publication lance d'abord `release-notes.cjs`, qui
cherche dans le README de la racine une section titrée avec la version publiée
(`### v1.0.27`, ou `### v1.0.27, September 18, 2026`) et l'imprime en rassemblant
chaque élément replié sur une ligne ; le README n'a aucune telle section, donc le
job avertit et la version sort avec les seules notes générées. Ajouter une section
titrée `### v<version>` au README avant l'exécution placerait son texte au-dessus
d'elles ; le patch étant le numéro d'exécution, le titre doit nommer le numéro que
l'exécution aura, un de plus que la dernière, que montre `gh run list --workflow desktop.yml`.

Les mises à jour sont `updates.cjs` : electron-updater pour l'installeur Windows et
l'AppImage, un avis de version pour macOS et le `.exe` portable, et, pour le Flatpak,
le portail de mise à jour de Flatpak (`flatpakUpdates.cjs` ; voir
[flatpak-updates.md](../docs/flatpak-updates.md)), si bien que le jeu se met à jour
lui-même sous le mode Jeu de Steam, où Discover ne tourne jamais.

Une seule copie tourne à la fois (`app.requestSingleInstanceLock()` dans
`main.cjs`) : un second lancement ramène la première fenêtre au premier plan et
quitte, puisque deux copies partageraient une sauvegarde. Sous Flatpak, le verrou
tient entre les lancements parce que le wrapper d'electron-builder fait pointer
`TMPDIR`, où Chromium garde le socket du verrou, vers un dossier que les instances
partagent. Le jeu propose Quitter dans son menu du titre quand il voit le schéma
`app:` d'où la fenêtre le charge, et quitte en fermant cette fenêtre.

Linux a droit à une AppImage et à un paquet Flatpak. L'AppImage est publiée sous le
nom `ultima5-sp-<arch>.AppImage` (`appImage.artifactName`), sans version dans le nom :
electron-updater écrase alors le fichier sur place, si bien que son chemin ne change
jamais et que l'outil de compatibilité Steam peut le désigner (chaque démarrage avec
l'outil activé le pointe sur l'AppImage lancée, `refreshCompatTool`). C'est la version
que la documentation recommande pour Steam sur Linux et la Deck ; le lien permanent
est `releases/latest/download/ultima5-sp-x86_64.AppImage`. Le titre de la fenêtre est
`Ultima V Enhanced Edition <version>` ; la page lit la version par
`u5native.version()`. Le Flatpak n'est construit que là où `flatpak-builder` et le
runtime Freedesktop 25.08, le SDK et l'application de base Electron sont installés, ce
que fait le job Linux (sur une machine Linux : `flatpak install flathub
org.freedesktop.Platform//25.08 org.freedesktop.Sdk//25.08
org.electronjs.Electron2.BaseApp//25.08`), si bien que `npm run dist:linux` ailleurs
ne construit que l'AppImage et que le workflow demande les deux
(`--linux AppImage flatpak`). Ses permissions sont le bloc `flatpak` de `package.json` :
affichage, son, le dossier personnel pour Exporter et Importer, tous les
périphériques, et l'accès en lecture à la base de périphériques d'udev, dont Chromium
a besoin avant de lister une manette. En mode Bureau sous Wayland, l'appli tourne
sous Wayland même ; sous gamescope (le mode Jeu de Steam), `main.cjs` fait encore de
la fenêtre une fenêtre X11 (XWayland), et coupe l'accélération GPU, qui a bloqué
d'autres applis Electron là. Le bac à sable de Chromium ne peut être coupé qu'en ligne
de commande : Chromium démarre son zygote avant que `main.cjs` ne tourne, et
`--no-sandbox` ajouté plus tard n'atteignait que les processus de page, qui plantaient
alors l'un après l'autre dans le bac à sable du zygote (une fenêtre noire en mode
Jeu). L'entrée de menu de l'AppImage et l'outil de compatibilité Steam le passent en
ligne de commande.

Le site sert aussi la dernière version sous forme de dépôt Flatpak, à `/flatpak/` sous
l'adresse Pages. Le job du site de la publication lance `flatpak-repo.sh` sur le build
Flatpak propre à cette exécution : il importe le paquet dans un dépôt OSTree neuf, le
signe avec la clé des secrets `FLATPAK_GPG_KEY` et `FLATPAK_GPG_KEY_ID`, et écrit à côté
les fichiers `.flatpakrepo` et `.flatpakref`. Le site est construit, dépôt Flatpak
compris, avant la publication de la version, et déployé après dans la même exécution,
si bien que le dépôt suit chaque version ; un dépôt élagué ne contient qu'un commit,
donc rien n'est gardé d'un déploiement à l'autre. « Redeploy the latest release »
(`pages.yml`, à la main) remet la dernière version sur le site, en téléchargeant son
paquet. Le service worker laisse `/flatpak/` tranquille (`navigateFallbackDenylist` dans
`../web/vite.config.ts`), faute de quoi un navigateur qui aurait joué au jeu recevrait le
jeu à la place du `.flatpakref`.

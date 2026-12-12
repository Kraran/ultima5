# Ultima V pour Android

Le jeu compilé, enveloppé dans [Capacitor](https://capacitorjs.com/) en appli
Android, pour les consoles portables comme l'AYN Odin, la Retroid Pocket et tout
téléphone ou toute tablette qui peut installer un APK hors du Play Store. iOS
est laissé de côté volontairement : installer hors de l'App Store est plus de
tracas que le Sur l'écran d'accueil de la version web.

## Ce que fait l'appli

- Charge le jeu depuis ses propres fichiers (`app/`, empaquetés dans l'APK) via
  l'origine `https://localhost` de Capacitor, si bien que le stockage, le
  presse-papiers et l'API Gamepad se comportent comme dans un navigateur. Le
  service worker est écarté : les mises à jour sont de nouveaux APK, et la partie
  sauvegardée reste dans le stockage de l'appli d'une version à l'autre.
- Tourne en plein écran en paysage, les barres système masquées ; un balayage
  depuis un bord les montre un instant.
- Associe le bouton Retour du système (et la touche Retour d'une console
  portable) à Échap, qui ouvre le menu Pause du jeu. Quand elle passe en
  arrière-plan (Accueil, ou une autre appli), le jeu ouvre aussi le menu Pause,
  qui l'attend donc au retour.
- Propose Quitter dans le menu du titre, qui ferme l'appli grâce au plugin App de
  Capacitor (`@capacitor/app`, `App.exitApp()`) ; une page web n'a pas un tel
  plugin, donc le site ne propose pas de Quitter.
- Choisir le dossier... dans l'installeur ouvre le sélecteur de dossier propre à
  Android, et To a file de l'Export son sélecteur pour l'endroit où va un nouveau
  fichier (le plugin GameFolder, `GameFolderPlugin.java`), tous deux sans
  permission de stockage. Une vue web ne télécharge rien, donc l'appli écrit
  elle-même le fichier. From a file de l'Import n'a besoin d'aucun plugin : la vue
  web de Capacitor répond au champ fichier de la page par le sélecteur du système.
- Cherche une version plus récente sur GitHub au démarrage du jeu
  (`web/src/ui/updates.ts`) : une version plus récente que celle de l'APK est
  annoncée dans une boîte sur le titre, une fois par version, et une ligne Mise
  à jour dans le menu du titre, qui ouvre la page de la version dans le navigateur
  du système (`openUrl` du plugin GameFolder) - pour lire ce qui a changé et
  télécharger l'APK.
- Les commandes physiques qu'Android déclare comme une manette de jeu font passer
  le jeu en mode manette à la première pression ; un toucher sur l'écran montre
  à la place la manette virtuelle.

L'appli reste sur Capacitor 7, qui cible l'API Android 35, et l'association du
bouton Retour en dépend. `MainActivity.java` intercepte `KEYCODE_BACK`, qu'Android
cesse de livrer aux applis ciblant l'API 36 quand elles tournent sous Android 16 :
Retour quitterait l'appli au lieu d'ouvrir le menu Pause. Capacitor 8 cible l'API
36 ; y passer oblige donc à déplacer aussi l'association, vers l'écouteur
`backButton` du plugin App ou un `OnBackPressedCallback`. L'API 36 met aussi fin au
verrouillage en paysage sur les écrans de 600 dp et plus, si bien que les tablettes
passeraient en portrait. Les consoles portables visées par cette appli sont bien
servies par Capacitor 7, qui reste donc jusqu'à ce qu'il y ait une raison de
passer à autre chose ; le plugin App est tenu avec lui à sa version Capacitor 7
(`@capacitor/app@^7`).

## Obtainium

[Obtainium](https://github.com/ImranR98/Obtainium) peut installer l'APK de la
dernière version et le mettre à jour depuis les suivantes, pourvu qu'on lui donne
ce dépôt (`https://github.com/synthwave-pixel/ultima5`) comme source. L'APK est
le seul `.apk` d'une version, donc aucun filtre de fichier n'est nécessaire.

## Compiler

Prérequis : Node 22, un JDK (17 ou plus récent) et le SDK Android avec la
plateforme 35 et les build-tools (Android Studio les installe ; sur un runner CI
ils sont préinstallés).

```sh
cd web && npm ci && cd ../mobile && npm ci
npm run bundle          # builds ../web with VITE_BASE=./ into app/
npx cap sync android    # copies app/ and the plugin list into android/
npm run apk             # dist/Ultima-V-<version>-android.apk
```

`node ../web/tools/icons.mjs` régénère les icônes de lancement, avec celles du web
et du bureau, à partir du pixel art dessiné dans ce script.

## Signature

Android refuse un APK non signé, et refuse de mettre à jour une appli dont la
nouvelle version est signée avec une autre clé. `sideload.keystore` est donc
versionné : chaque build CI le signe avec lui, si bien qu'une version s'installe
par-dessus la précédente et garde ses sauvegardes. C'est une clé d'installation
hors store seulement ; elle ne prouve rien d'autre que « compilé par la CI de ce
dépôt », et son mot de passe est dans `android/app/build.gradle`.

Pour une clé de version à vous, définissez quatre secrets du dépôt et le workflow
les utilise à la place : `ANDROID_KEYSTORE_BASE64` (le fichier de clés, en base64),
`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` et `ANDROID_KEY_PASSWORD`. En
local, les mêmes noms en variables d'environnement (avec `ANDROID_KEYSTORE_FILE`
pour le chemin) font de même.

## Versions

`apk.cjs` prend la version dans `../desktop/version.cjs`, la source unique pour
tous les builds : dans Actions, le major.minor de `desktop/package.json` avec le
numéro d'exécution comme patch, ailleurs une préversion horodatée. Le
`versionCode` d'Android, qui doit croître pour qu'une version s'installe par-dessus
la précédente, est le numéro d'exécution dans Actions et les minutes depuis 2024
pour un build local, si bien que l'APK d'un développeur s'installe par-dessus
n'importe quelle version ; revenir à une version après cela oblige à désinstaller
d'abord. Le `package.json` d'ici ne porte pas de version propre. Le dossier
`android/` est le projet généré de Capacitor, gardé dans git comme Capacitor le
prévoit, avec ces changements locaux : le bloc version et signature dans
`app/build.gradle`, `screenOrientation` dans le manifeste, `MainActivity.java`, les
icônes, l'écran de démarrage noir et le fond du lanceur.

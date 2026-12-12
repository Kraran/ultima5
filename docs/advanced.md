# Avancé

Pour les joueurs qui veulent garder plus la main sur l'appli bureau : les
options en ligne de commande qu'elle accepte, et la façon dont chaque version
se tient à jour. Cette page sert tous les jeux faits sur ce moteur ; là où un
nom ci-dessous est celui du jeu (son appli, son AppImage, son Flatpak),
l'[Installation](../README.md#installation) du README le donne, et ici
`<Game>` désigne le nom de l'appli et `<game>` son identifiant, le nom en
minuscules dans le nom de fichier de son AppImage.

## Options en ligne de commande

| Option | Ce qu'elle fait |
| --- | --- |
| `--no-auto-update` | Vous prévient qu'une version plus récente est sortie et propose sa page, mais ne télécharge ni n'installe rien. Vous choisissez quand mettre à jour. |
| `--no-update-check` | Ne cherche jamais de mises à jour, et ne dit rien. |
| `--fullscreen` | Démarre en plein écran. |
| `--windowed` | Démarre dans une fenêtre, même sur une Steam Deck (qui démarre sinon toujours en plein écran). |
| `--dev` | Active les triches de développement pour la session ([notes pour les développeurs](developer-notes.md)). Elles peuvent abîmer votre partie. |

Le jeu web n'accepte aucune option, hormis `?dev` dans son adresse.

### Où les mettre

- **Steam** (un raccourci hors Steam, ou le jeu avec l'outil de compatibilité) :
  Propriétés → Options de lancement, après `%command%` :

      %command% --no-auto-update

- **Windows** : clic droit sur le raccourci → Propriétés, et ajoutez l'option à
  la fin de Cible, après le guillemet fermant.
- **macOS**, depuis le Terminal :

      open -a "<Game>" --args --no-auto-update

- **AppImage**, depuis un terminal, ou sur la ligne `Exec=` de son entrée de
  menu :

      ./<game>-sp-x86_64.AppImage --no-auto-update

- **Flatpak** :

      flatpak run com.synthwavepixel.<game> --no-auto-update

## Mises à jour

Chaque version cherche une version plus récente quelques secondes après son
démarrage. La plupart se mettent à jour toutes seules ; quelques-unes se
contentent de vous prévenir et de vous renvoyer à la page de la version.

| Version | La trouve | La récupère | La prend en compte |
| --- | --- | --- | --- |
| Installeur Windows | Lit `latest.yml` sur GitHub | Télécharge en arrière-plan | S'installe quand vous quittez, ou aussitôt avec Redémarrer |
| AppImage | Lit `latest-linux.yml` | Télécharge en arrière-plan | Remplace le fichier quand vous quittez ; même nom, donc les raccourcis continuent de marcher |
| macOS, dans Applications | Lit `latest-mac.yml` | Télécharge le `.zip` en arrière-plan | S'installe quand vous quittez ou redémarrez ; en cas d'échec, vous le dit à la place |
| Flatpak | Le service de mise à jour de Flatpak interroge le dépôt du jeu toutes les 30 minutes, et GitHub au démarrage | Installée à côté de la copie qui tourne (demande une fois, en mode Bureau) | Redémarrer la joue ; en mode Jeu, quittez et relancez |
| Web | Vérifie au chargement et toutes les heures | Récupère la nouvelle version en arrière-plan | Le titre propose Redémarrer |
| `.exe` portable Windows, macOS hors d'Applications | Interroge GitHub pour la dernière version | Un avis sur le titre, une fois par version | Ouvre la page de la version ; vous la téléchargez |
| Android | Interroge GitHub pour la dernière version | Un avis sur le titre, une fois par version | Ouvre la page de la version ; vous l'installez (ou laissez [Obtainium](https://github.com/ImranR98/Obtainium) le faire) |

Avec `--no-auto-update`, toute version bureau se comporte comme les deux
dernières lignes.

- **Lancé par Steam**, le jeu ne se relance jamais lui-même, pour que Steam le
  suive : une mise à jour téléchargée s'installe quand vous quittez, et une mise
  à jour Flatpak est jouée quand vous relancez le jeu depuis Steam.
- **Dans le mode Jeu de Steam**, aucune page de version n'est ouverte (un
  navigateur ferait quitter le jeu). Un avis dit seulement comment mettre à jour.
- **Flatpak sur une Steam Deck** : Flatpak demande une fois « Update <Game> ? » et
  ne peut demander qu'en mode Bureau. Lancez-y le jeu une fois après
  l'installation et choisissez Mettre à jour ; ensuite il se met à jour tout seul
  en mode Jeu aussi. Si vous avez choisi Refuser, autorisez-le de nouveau depuis
  Konsole :

      flatpak permission-set flatpak updates com.synthwavepixel.<game> yes

  Discover le met à jour aussi, avec vos autres Flatpaks
  ([comment le Flatpak se met à jour](flatpak-updates.md)).
- **Après une mise à jour**, le premier démarrage montre les nouveautés de cette
  version.
- **Les versions de test** (préversions) ne sont jamais proposées comme mises à
  jour.
- **Hors ligne**, ou GitHub en panne, rien n'est affiché ; le jeu réessaie la
  fois suivante.

## Les versions qui ne se mettent jamais à jour toutes seules

- Le `.exe` portable de Windows.
- L'appli macOS lancée de n'importe où sauf d'Applications.
- L'APK Android (sauf si vous utilisez Obtainium).
- Le fichier `.flatpak` installé à la main (`flatpak install --user <file>`).
- Toute version lancée avec `--no-auto-update` (prévenue des versions) ou
  `--no-update-check` (silencieuse).

## L'appli bureau

- **Plein écran ou fenêtre.** Elle démarre en plein écran, ou en fenêtre si c'est
  ainsi que vous l'aviez quittée. F11 ou Alt+Entrée passent de l'un à l'autre,
  de même que les commandes du système et l'interrupteur en haut à droite du
  pavé tactile (cliquez n'importe où pour l'afficher).
- **Quitter.** Le menu du titre a un Quitter, pour le plein écran et le mode Jeu
  de Steam, où la fenêtre n'a pas de bouton de fermeture.
- **Une seule copie à la fois.** La relancer ramène l'ouverte au premier plan,
  si bien que deux copies n'écrasent jamais la sauvegarde l'une de l'autre.
- **Ses propres sauvegardes.** L'appli bureau garde ses sauvegardes à part de
  celles du navigateur ; Exporter et Importer font passer une partie de l'un à
  l'autre.
- **Windows : où sont gardées les sauvegardes.** Le jeu installé garde ses
  sauvegardes et ses réglages dans `AppData\Roaming\<Game>`. Le `.exe` portable
  les garde dans un dossier `<Game> Data` à côté de lui, si bien que les deux se
  déplacent ensemble (une copie portable qui a tourné en dernier depuis AppData
  emmène sa sauvegarde la première fois). Là où ce dossier ne peut pas être écrit,
  comme sur un disque en lecture seule, elle se rabat sur AppData.
- **macOS** : une version publiée est signée et notarisée par Apple. Une version
  qui ne l'est pas (une version de développement, ou une version d'avant la
  signature) est refusée au premier lancement jusqu'à ce qu'on l'autorise dans
  Réglages Système → Confidentialité et sécurité → Ouvrir quand même.
- **L'AppImage** n'a pas de version dans son nom, si bien qu'une mise à jour la
  remplace sur place et que son chemin ne change jamais. Déplacez-la si vous
  voulez, puis lancez-la une fois depuis son nouvel emplacement : l'outil de
  compatibilité de Steam suit le fichier qui a été lancé.
- **Le fichier `.flatpak`** de la page Releases est la même version pour une
  installation hors ligne (`flatpak install --user <file>`), qui ne se met jamais
  à jour. Ouvert dans Discover, il s'installe pour tout le système et demande
  votre mot de passe ; le lien d'installation et `flatpak install --user`
  l'installent par utilisateur.

## L'appli Android

Elle tourne en plein écran en paysage, les barres d'état et de navigation
masquées, de nouveau chaque fois qu'elles reviennent (au réveil, elles peuvent
clignoter une fois). Le bouton Retour ouvre le menu Pause, tout comme l'envoi de
l'appli en arrière-plan, et le menu du titre a un Quitter. Les commandes
intégrées qu'Android déclare comme une manette de jeu font passer le jeu en mode
manette à la première pression. L'APK est signé avec une clé gardée dans le
dépôt, si bien qu'une nouvelle version s'installe par-dessus l'ancienne et garde
votre partie sauvegardée. iOS n'a volontairement pas d'appli : ajoutez plutôt le
jeu web à l'écran d'accueil.

## Trouver les fichiers du jeu

Chercher les fichiers du jeu... de l'appli bureau regarde à côté de l'appli, dans
votre dossier personnel, et là où GOG et les lanceurs Linux installent les jeux,
et il trouve tout seul la copie du jeu de Steam où que Steam l'ait installée. La
recherche du jeu web cherche une copie placée sur le site à côté de lui (voir
Héberger soi-même plus bas). Sur Android, Choisir le dossier... ouvre le
sélecteur de dossier du système.

## Parties d'exemple

Là où le jeu a des parties d'exemple - un dossier `showcase/` à la racine du
dépôt, son README disant ce que chacune montre - importez-en une (Sauvegardes →
Importer une partie) pour sauter tout de suite à l'une des plus belles vues du
jeu.

## Comment l'installeur vérifie vos fichiers

Les fichiers que vous donnez à l'installeur restent dans le navigateur (ou le
stockage propre de l'appli). Chacun est comparé aux copies connues - sa taille et
son CRC-32, gardés dans `known.ts` de l'installeur comme empreintes, pas le
jeu - et aux contrôles propres d'un zip. Un fichier qui diffère, modifié ou
abîmé, est nommé, et une copie modifiée est installée si vous le dites. La copie
conservée est revérifiée à chaque démarrage, et une copie abîmée pendant sa
conservation vous renvoie à l'installeur, en disant quel fichier.

## Héberger soi-même

Le jeu web est un site statique : `npm run build` dans `web/` le laisse dans
`web/dist/`, à servir depuis n'importe quel serveur web (réglez `VITE_BASE` sur le
chemin sous lequel il est servi, `/<game>/` par exemple, quand ce n'est pas la
racine). Pour que Chercher les fichiers du jeu... y trouve une copie, mettez les
fichiers du jeu dans un dossier `gamedata/` à côté du `index.html` du site, en
vrac (les fichiers que demande l'installeur, et ceux de l'Upgrade si vous les
avez), et à côté d'eux un `index.json` les nommant, une liste JSON de leurs noms
relatifs à `gamedata/` :

    ["FIRST.DAT", "SECOND.DAT", "MUSIC.XMI", ...]

La recherche lit `gamedata/index.json` et récupère chaque fichier qu'il nomme,
puis les vérifie comme toute autre copie. Un site sans index, ou qui y répond par
sa propre page, n'offre rien à la recherche. Le serveur de développement
(`npm run dev`) fabrique son index lui-même, à partir de la copie du développeur
sous `gamedata/` (voir [gamedata/README.md](../gamedata/README.md)). Le
navigateur de chaque joueur garde encore sa propre copie une fois installée. Tout
ce qui est dans `gamedata/` est servi à quiconque peut ouvrir le site.

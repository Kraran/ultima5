# Steam

L'appli bureau fonctionne avec Steam de deux façons :

- **Vous possédez [Ultima V sur Steam](https://store.steampowered.com/app/3067520/)** :
  le bouton Jouer de Steam peut lancer ce moteur à la place du jeu DOS de 1988,
  avec les fichiers du jeu de Steam et vos sauvegardes dans Steam Cloud. C'est une
  bêta, désactivée tant que vous ne l'activez pas dans le menu Steam (beta) de
  l'écran-titre.
- **Votre exemplaire vient de GOG ou d'ailleurs** : ajoutez l'appli à Steam comme
  jeu hors Steam, pour y jouer depuis votre bibliothèque et dans le mode Jeu d'une
  Steam Deck.

Le jeu web et l'appli Android n'ont aucune prise en charge de Steam.

## En un coup d'œil

| Système | Version | Jouer depuis Steam | Sauvegardes Cloud |
| --- | --- | --- | --- |
| Windows | Installeur | Collez la ligne de lancement que l'appli vous donne dans les Options de lancement de Steam | Oui, qui atteignent aussi un Mac (voir Sync macOS plus bas) |
| Windows | `.exe` portable | Impossible (aucun emplacement fixe où Steam puisse la lancer) | - |
| macOS | Appli dans Applications | L'appli ajoute un lancement Mac aux réglages de Steam, en fermant Steam pour cela | Oui |
| SteamOS et Linux | AppImage | L'outil de compatibilité, Ultima V Enhanced Edition, choisi dans les réglages de Compatibilité de Steam | Oui, qui atteignent aussi un Mac (voir Sync macOS plus bas) |
| SteamOS et Linux | Flatpak | Fonctionne, mais l'AppImage est recommandée : elle atteint les bibliothèques sur carte SD, et ses sauvegardes atteignent un Mac | Oui, mais les sauvegardes faites ici n'atteignent pas un Mac |

## Sync macOS

Steam n'envoie les sauvegardes Cloud d'un jeu qu'aux systèmes que nomment ses règles
cloud, et celles d'EA pour Ultima V ne nomment que Windows. Sous Windows et Linux
(où Steam lance le jeu comme sa version Windows), les sauvegardes envoyées sans
correctif n'atteignent jamais un Mac. Le Jouer via Steam d'un Mac corrige ses propres
règles, si bien que les sauvegardes d'un Mac atteignent tous les systèmes.

**Sync macOS** (menu Steam (beta)) vérifie cela. Elle est activée par défaut, et
prend effet une fois Jouer via Steam activé. Quand elle est activée, l'appli regarde
deux choses à chaque fois :

- **Les réglages de Steam pour Ultima V sur cet ordinateur :** les règles cloud
  incluent-elles macOS ? Si les réglages de Steam sont illisibles, elle le dit au lieu
  de supposer que tout va bien.
- **Ce que Steam a réellement fait :** combien de vos sauvegardes Cloud Steam a
  envoyées à Windows seul. Sur un Mac, elle compte les sauvegardes faites ailleurs qui
  ne peuvent pas l'atteindre.

Tant que quelque chose ne va pas, le titre le dit **chaque fois que vous jouez**, et
propose **Corriger maintenant** là où le correctif peut être fait. Le menu Steam (beta)
montre **Réparer Cloud Mac** sous Sync macOS. Le correctif :

- ajoute macOS aux règles cloud de Steam pour Ultima V. Steam doit être fermé pour
  cela, donc cela ne marche qu'avec l'appli lancée hors de Steam (sur une Steam Deck,
  en mode Bureau) ; l'appli demande d'abord, puis ferme et rouvre Steam. Le Flatpak ne
  peut pas fermer Steam : utilisez l'AppImage.
- marque les sauvegardes que Steam a déjà envoyées à Windows seul pour que Steam les
  renvoie, pour un Mac aussi, à la prochaine fermeture d'Ultima V dans Steam. Là où les
  règles incluent déjà macOS, c'est tout ce que fait le correctif, et il marche
  partout, mode Jeu compris.

Steam peut défaire le changement de règles quand il actualise les détails d'Ultima V ;
l'appli le remet au prochain démarrage hors de Steam avec Steam fermé, et avertit
d'ici là. Désactivez Sync macOS pour arrêter les vérifications et les avertissements.
Copier rapport montre ce qu'elle a trouvé.

## Comme jeu hors Steam

1. Installez l'appli (voir l'[Installation](../README.md#installation)).
2. Dans Steam : Ajouter un jeu → Ajouter un jeu non-Steam, cochez Ultima V (ou
   Parcourir jusqu'à lui) et choisissez Ajouter les programmes sélectionnés.
3. Sur une Steam Deck, si les commandes ne répondent pas, ouvrez les réglages de
   contrôleur du raccourci et choisissez un modèle Manette.

La première fois que vous y jouez depuis Steam, le jeu donne à son entrée de
bibliothèque son propre visuel (jaquette, bannière et logo), que Steam montre au
démarrage suivant. Un visuel que vous avez défini vous-même n'est jamais remplacé ;
quand une mise à jour apporte un nouveau visuel, seules les images que le jeu y a
mises sont mises à jour. Lancée par Steam, l'appli démarre toujours en plein écran, et
passe en mode manette à la première pression. En mode Jeu, elle coupe aussi
l'accélération GPU, qui a bloqué d'autres applis Electron sous gamescope.

## Jouer via Steam

Si vous possédez Ultima V sur Steam, l'appli bureau peut être ce que lance le Jouer de
Steam, à la place du jeu DOS de 1988. C'est une bêta : elle vit dans l'entrée **Steam
(beta)** de l'écran-titre (versions bureau seulement ; le web et Android n'en ont pas).
Jouer via Steam est **désactivé tant que vous ne l'activez pas**, et tant qu'il ne l'est
pas, l'appli n'écrit rien pour Ultima V dans les dossiers de Steam et garde ses
sauvegardes dans son propre stockage. Cloud Steam s'active tout seul la première fois
que Steam lance le jeu (voir Sauvegardes Cloud plus bas). Désactiver une option la
défait.

Le menu montre toujours les mêmes sept lignes : Retour, **Jouer via Steam**,
**Cloud Steam**, **Sync macOS**, **Copier rapport**, **Signaler un bug** et
**Chemins**, avec **Réparer Cloud Mac** sous Sync macOS tant qu'il y a quelque chose à
réparer (voir [Sync macOS](#sync-macos)). La note au bas dit ce que fait la ligne
sous la barre et, pour une option activée, où elle en est. Une ligne inutilisable ici
est grisée (la barre peut s'y poser, et sa note dit pourquoi). **Chemins** montre où
l'appli a trouvé Steam, Ultima V et ses sauvegardes Steam, et la ligne de lancement de
cette copie ; ils ne sont montrés que si vous le choisissez. Sur un Mac, Jouer via
Steam est l'option elle-même. Sous Windows, il ouvre son propre menu, Ligne lanc. et
Copier la ligne ; sous Linux, Outil compat. (et, avec le Flatpak, Obtenir l'AppImage).

Tant qu'une option Jouer via Steam est activée, l'écran-titre s'attend à ce que le jeu
soit lancé depuis Steam : lancé hors de Steam, il montre **Lancer depuis Steam**, grisé,
à la place de Poursuivre le voyage, Créer un personnage et Réglages, si bien qu'il n'y
a qu'un endroit d'où jouer. Sauvegardes et Steam (beta) restent, pour que l'option puisse
y être désactivée. Cloud Steam seul ne change pas le titre.

Les options diffèrent selon le système :

| Système | Option | Activée | Désactivée |
| --- | --- | --- | --- |
| Windows | Jouer via Steam → Ligne lanc. | Montre la ligne de lancement à copier | Vous dit de vider la ligne dans Steam |
| Linux | Jouer via Steam → Ligne lanc., conservée de 1.1.196–1.1.198 | N'est plus proposée | Vous dit de vider la ligne dans Steam |
| Linux | Jouer via Steam → Outil compat. | Installe l'outil de compatibilité, Ultima V Enhanced Edition | Le retire |
| macOS | Jouer via Steam | Avertit qu'elle ferme Steam et demande confirmation, puis modifie les réglages de Steam | Demande de quitter Steam s'il tourne, puis remet les réglages de Steam |
| Tous | Cloud Steam | Copie les sauvegardes de cet ordinateur dans le dossier de Steam | Recopie les sauvegardes de Steam |

- **Windows** : Jouer via Steam ne modifie aucun fichier de Steam (seul le correctif de
  Sync macOS le fait, quand vous le choisissez), et Steam doit avoir installé Ultima V
  d'abord. Dans Jouer via Steam, activez Ligne lanc. et choisissez Copier la ligne,
  puis dans Steam ouvrez Ultima V → ⚙ → Propriétés → Options de lancement et collez.
  Cela demande l'appli installée : le `.exe` portable n'a aucun emplacement fixe où
  Steam puisse pointer, donc n'a aucune ligne.
- **Linux et SteamOS** : l'AppImage est la version à utiliser (voir
  [L'AppImage](#lappimage-pour-steam-sur-linux-et-la-deck)) ; le Flatpak marche moins
  bien avec Steam, et son menu Steam (beta) le dit et renvoie au téléchargement de
  l'AppImage. Outil compat. installe un outil de compatibilité nommé Ultima V Enhanced
  Edition. Redémarrez Steam, puis dans Ultima V → ⚙ → Propriétés → Compatibilité,
  choisissez-le, et laissez les Options de lancement vides : Steam télécharge le jeu
  s'il ne l'a pas encore, et Jouer lance ce moteur, en mode Bureau et dans le mode Jeu
  d'une Steam Deck. L'outil lance le moteur comme le propre lancement du jeu par
  Steam, ce qui est la façon dont le mode Jeu sait que sa fenêtre est celle du jeu, et
  le démarre sans les bibliothèques d'exécution et la surcouche de Steam, qui le
  bloquaient et le faisaient planter. Chaque démarrage de l'appli met l'outil à jour.
  Linux n'a plus de ligne de lancement : collée dans les Options de lancement, elle
  faisait tourner le moteur hors du lancement de Steam, et le mode Jeu ne montrait
  jamais sa fenêtre. Une ligne activée en 1.1.196–1.1.198 est toujours listée, pour être
  désactivée ; videz aussi les Options de lancement dans Steam.

  Steam marque chaque sauvegarde Cloud qu'il envoie avec les systèmes où elle peut aller,
  d'après les règles cloud du jeu, et celles d'EA pour Ultima V ne nomment que Windows.
  Sous Linux, Steam lance le jeu comme sa version Windows, donc sans changement, les
  sauvegardes envoyées d'ici n'atteignent jamais un Mac. Depuis la 1.1.205, Outil compat.
  ajoute aussi macOS à ces règles dans les propres réglages de Steam. Steam doit être
  fermé pour cela, si bien que l'appli demande d'abord, ferme Steam et le rouvre, ce qui
  fait aussi que Steam voit l'outil. Les sauvegardes déjà envoyées d'ici sont légèrement
  modifiées, sans changer ce qu'elles contiennent, pour que Steam les renvoie marquées
  pour un Mac aussi.

  Avec l'outil déjà activé par une version antérieure, ou si Steam défait le changement,
  Sync macOS avertit et propose Réparer Cloud Mac (voir [Sync macOS](#sync-macos)).

  Sur une Steam Deck, la disposition de contrôleur propre à Steam pour Ultima V est clavier
  et souris, faite pour le jeu DOS, et les boutons ne font alors rien ici : appuyez sur le
  bouton Steam, ouvrez les réglages de contrôleur et choisissez le modèle Manette, une fois.
  Le jeu le dit la première fois que Steam le lance sur une Deck, jusqu'à ce qu'une manette
  l'ait atteint.

  Steam installé en Flatpak ne peut pas lancer le Flatpak du jeu tant qu'on ne le lui permet
  pas, avec une ligne dans un terminal, après quoi Steam demande un redémarrage :

      flatpak override --user --talk-name=org.freedesktop.Flatpak com.valvesoftware.Steam

- **macOS** : Steam n'a aucun lancement Mac pour Ultima V, donc Jouer via Steam lui en donne
  un. L'appli doit être dans Applications et ouverte de là : elle refuse une copie encore
  dans Téléchargements, ou un lancement de développement. Avant de rien faire, elle avertit
  qu'elle ferme Steam et modifie les propres réglages de Steam pour Ultima V, que Steam peut
  défaire le changement quand EA met le jeu à jour (l'appli le remet), et que désactiver
  l'option remet les réglages de Steam comme ils étaient ; rien ne se passe sans votre
  confirmation, et confirmer lui permet de fermer Steam. La désactiver modifie aussi les
  fichiers de Steam, donc si Steam tourne, l'appli demande de le quitter d'abord. Dans un jeu
  lancé par Steam, on ne peut pas la désactiver (quitter Steam mettrait fin au jeu) :
  quittez, et désactivez-la hors de Steam. Steam télécharge alors le jeu s'il ne l'a pas
  encore, et Jouer lance ce moteur. Si Jouer dit un jour « Invalid platform », Steam a
  actualisé les réglages d'Ultima V : ouvrez l'appli une fois avec Steam fermé (ou laissez-la
  quitter Steam) et elle les remet. EA met rarement Ultima V à jour, donc c'est rarement
  nécessaire.

Steam nomme le jeu « Ultima V » partout où l'appli ne peut pas le renommer, c'est-à-dire la
ligne de lancement Windows. L'appli dit elle-même de quelle édition il s'agit : le titre de la
fenêtre montre **Ultima V Enhanced Edition** et sa version, et Réglages se termine par la
même chose, grisée, une ligne chacune. L'outil de compatibilité Linux s'appelle Ultima V
Enhanced Edition dans Steam, et l'entrée de lancement Mac faite désormais aussi (celle faite
avant garde son ancien nom, Ultima V SP, car la réécrire obligerait à quitter Steam). Sur un
Mac, Jouer lance une petite appli de lancement dans le dossier du jeu (`Ultima V SP.app`, son nom
de fichier gardé pour qu'une installation antérieure soit retrouvée), qui porte l'icône propre
de l'appli, si bien que le Dock montre celle d'Ultima V pendant que Steam y joue. Les sauvegardes
et les dossiers propres de l'appli gardent leurs noms (`ultima5-sp`).

**Vérifier la ligne de lancement.** Là où Jouer utilise une ligne collée (Windows), le menu relit
ce que Steam a enregistré pour Ultima V (il ne fait jamais que lire ce fichier) et, dans la note
de l'option, dit l'une de ces choses : trouvée et correcte ; absente ; périmée (elle lance un
moteur ailleurs, comme un ancien nom d'AppImage ou une appli déplacée) ; collée deux fois ; ou pas
encore vue. Steam écrit la ligne à sa fermeture, si bien qu'une ligne collée il y a un instant
peut ne pas y être encore, et le menu dit « pas encore vue » plutôt que « fausse ». Chacune vient
avec ce qu'il faut faire, et Copier la ligne. Dans un jeu lancé par Steam, la ligne est connue pour
fonctionner.

**Sauvegardes Cloud.** Elles s'activent toutes seules au titre la première fois que Steam lance le
jeu pour un compte Steam, sur un ordinateur d'abord configuré pour Steam avec la 1.1.203 ou plus
récente : les sauvegardes de cet ordinateur sont copiées dans le dossier de Steam, et une boîte le
dit. Là où un personnage a été joué à la fois ici et dans Steam séparément, la boîte propose à la
place : Activer garde la plus récente sauvegarde de chacun comme dernière sauvegarde et l'autre
comme sauvegarde antérieure, si bien que rien n'est perdu ; Laisser désactivé ne copie rien.
Désactivées, ici ou dans le menu, elles le restent. Un ordinateur configuré avant cela garde les
sauvegardes Cloud comme elles étaient. L'option ne peut être basculée que dans un jeu lancé par
Steam (le dossier de Steam n'est connu qu'alors), avec le dossier d'Ultima V présent et le compte
Steam connu ; sur un Mac, elle ne s'active qu'avec Jouer via Steam activé, mais peut toujours être
désactivée. L'activer copie les sauvegardes de cet ordinateur dans le dossier de Steam
(`ultima5-sp/<votre identifiant de compte Steam>/` dans le dossier du jeu, chaque sauvegarde un
sous-dossier contenant un `SAVED.GAM`), et les sauvegardes faites dans un lancement Steam restent
alors avec Steam, qui les synchronise avec Steam Cloud. La désactiver les recopie. Si un personnage
a été joué ici et dans Steam séparément, l'appli montre les deux versions et demande laquelle
garder ; Annuler laisse tout comme c'était, et si une copie échoue l'option reste comme elle était.
L'option est conservée par compte Steam ; les autres options le sont par machine. Exporter et
Importer font passer une partie entre Steam et les autres lancements tant que l'option est
activée. Si un jeu lancé par Steam ne peut pas dire quel compte joue alors que les sauvegardes
Cloud sont activées pour l'un d'eux, ou que le dossier de Steam ne peut pas être lu ou écrit,
l'appli utilise les sauvegardes de cet ordinateur pour ce lancement et le dit (le menu montre
Cloud Steam comme Inconnu là où le compte n'est pas connu). Désactiver une option Jouer alors que
les sauvegardes Cloud sont activées demande d'abord : les sauvegardes faites depuis Steam restent
avec Steam jusqu'à ce que les sauvegardes Cloud soient désactivées depuis un jeu lancé par Steam.

Pour les testeurs : le menu se termine par **Copier rapport**, un rapport en texte brut de ce qui a
été trouvé (système, version, Steam, le jeu, la ligne de lancement, les options) à coller dans un
ticket, et **Signaler un bug**, qui ouvre [la page des tickets](https://github.com/synthwave-pixel/ultima5/issues)
dans votre navigateur.

Le jeu se joue depuis son dossier dans Steam, où que soit sa bibliothèque : un second disque ou un
disque externe (une carte SD aussi, avec l'AppImage ; le Flatpak n'atteint pas encore les
bibliothèques sur carte SD, [#16](https://github.com/synthwave-pixel/ultima5/issues/16)). Une seule
copie tourne à la fois, donc en lancer une quand une autre est ouverte dit laquelle est ouverte et
quitte. Un lancement Steam ne se relance jamais de lui-même dans une mise à jour : l'installeur
Windows et l'AppImage la téléchargent en arrière-plan et l'installent quand le jeu quitte ; le
Flatpak l'installe par le service de mise à jour de Flatpak, et vous lancez la nouvelle version
depuis Steam de nouveau ; les autres versions disent qu'une version plus récente est sortie.

### L'AppImage, pour Steam sur Linux et la Deck

Pour Steam sur une Steam Deck ou n'importe quel Linux, utilisez l'AppImage. Elle se met à jour
discrètement, elle atteint les bibliothèques sur carte SD, et l'outil de compatibilité pointe
directement sur son fichier, qui garde un seul nom et un seul emplacement d'une mise à jour à
l'autre. Le Flatpak reste l'installation facile par la logithèque pour ceux qui la préfèrent.
Contre l'AppImage : vous la téléchargez en mode Bureau, la rendez exécutable et l'ajoutez à la
main au menu des applications.

Téléchargez
[`ultima5-sp-x86_64.AppImage`](https://github.com/synthwave-pixel/ultima5/releases/latest/download/ultima5-sp-x86_64.AppImage)
(ce lien donne toujours la plus récente), enregistrez-la quelque part de permanent, comme
`~/Applications`, et rendez-la exécutable (clic droit → Propriétés → Permissions → Est exécutable,
ou `chmod +x`). Lancez-la, ouvrez Steam (beta) sur l'écran-titre et activez Jouer via Steam →
Outil compat. Déplacez le fichier ensuite et lancez-le une fois depuis son nouvel emplacement :
chaque démarrage pointe l'outil sur le fichier qui a été lancé.

Le fichier n'a pas de version dans son nom, si bien qu'une mise à jour le remplace sur place et que
son chemin ne change jamais. Si vous utilisez déjà l'AppImage sous son ancien nom versionné, votre
prochaine mise à jour apporte d'elle-même le nouveau nom (l'ancien fichier est supprimé) ; après
cela, chaque mise à jour l'écrase sur place, et l'outil de compatibilité le suit.

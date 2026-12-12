# Corriger le jeu de 1988

Les règles du portage viennent de [u5d](https://github.com/wonst719/u5d), la
reconstitution par la communauté de l'*Ultima V* MS-DOS (v1.16, la version vendue
aujourd'hui en numérique). Suivre de près le code DOS, c'était aussi suivre ses
erreurs. Certaines étaient connues ; la plus grosse ne l'était pas. Voici comment
elles ont été trouvées, et comment la version Apple II d'origine - celle qu'Origin
a écrite la première - a tranché sur ce que le jeu devait faire.

## Une armure qui ne servait à rien

Tout a commencé par un doute. Le portage avait repris de u5d un correctif qui
faisait compter l'armure « comme le dit le manuel », et une liste de ce que le
portage change par rapport à 1988 comprenait « l'armure ne comptait pas dans le jeu
DOS ». Tout reposait sur ce seul commentaire. La question est revenue : *peux-tu
le valider ?* C'est une grosse affirmation. Des joueurs avaient dépensé leur or en
plates pendant près de quarante ans.

**Ce que fait le jeu DOS.** Vérifié dans le code machine d'un exemplaire acheté, et
pas seulement dans la décompilation, il y a deux défauts, chacun suffisant à lui
seul :

- **La formule des dégâts ne demande jamais l'armure.** Quand un membre est touché,
  COMBAT.OVL soustrait un nombre aléatoire de 1 à *n*, où *n* est l'octet 0x18 de la
  fiche du membre. Cet octet vaut 7 pour chaque personnage des données de départ du
  jeu, et rien dans le jeu ne l'écrit jamais. Nu ou en Armure mystique, tout le monde
  encaisse de 1 à 7.
- **La routine qui totalise l'armure ne renvoie jamais rien.** À l'offset 0x6DA8 de
  ULTIMA.EXE, le test « y a-t-il quelque chose de porté dans cet emplacement ? » a
  probablement été écrit `if (item > -1)`. Le compilateur de 1988 en a fait une
  comparaison non signée avec 65535, `cmp si,0FFFFh / jbe`, qu'un numéro d'objet de 0
  à 255 ne peut jamais passer. Le total est donc 0 pour tout le monde. Le combat ne
  le demande de toute façon jamais.

Le sort de Protection (In Sanct) ajoute son bonus à l'intérieur de cette même
routine inutilisée, donc il ne faisait rien non plus. u5d avait signalé les deux
défauts dans son code. Pour autant que nous ayons pu le trouver, aucun guide, wiki
ou FAQ ne l'a jamais dit aux joueurs. En 2024, un joueur du forum de GOG a remarqué
qu'une armure lourde et pas d'armure encaissaient « à peu près les mêmes dégâts ».
On lui a répondu que l'absorption de l'armure est aléatoire, il l'a accepté, et le
bug est de nouveau passé inaperçu.

**Ce qui était voulu.** Le manuel, *The Book of Lore*, classe les armures de corps
de la « protection limitée » du tissu à la « protection la plus complète possible »
des plates. Le guide de Prima donne une défense pour chaque pièce : tissu 1, cuir 2,
mailles 5, plates 7, Armure mystique 10, boucliers 2 à 5. Ces chiffres sont dans les
données mêmes du jeu DOS, objet par objet. Toutes les versions ont livré la bonne
table ; le jeu DOS ne l'a simplement jamais lue.

**L'Apple II tranche.** Les disquettes d'origine sont des volumes ProDOS. Pour les
lire, un petit lecteur ProDOS et un désassembleur 6502 ont été écrits pour
l'occasion. Le module de combat, `MAIN.COMBAT`, se trouve sur les disquettes Dungeon
et Underworld et se charge à $8000. Sa table de défense est recopiée plus bas en
mémoire au démarrage du jeu, ce qui explique que la chercher là où elle est stockée
n'ait rien donné. En remontant depuis le message « grazed! » on est arrivé à la
routine de dégâts en $98E3, puis à une routine en $982B qui parcourt les six
emplacements d'équipement, ajoute la défense de chaque objet d'après la table, et
ajoute 2 de plus pour la Protection. Le coup est un nombre aléatoire de 1 à la
valeur de l'arme, moins un nombre aléatoire de 1 à ce total d'armure ; à zéro ou
moins, la cible est effleurée. La conception, qui fonctionnait depuis toujours.

**Ce que cela a signifié pour les joueurs.** Le bug n'a pas simplement rendu le jeu
DOS plus difficile. Il l'a aplati. Un mage en tissu (armure 1) encaissait environ 4
dans le jeu DOS là où la conception donnait 1, si bien que les peu protégés s'en
sortaient mieux. Un guerrier en plates, heaume de fer et grand bouclier (armure 13)
encaissait environ 4 là où la conception donnait environ 7. Un groupe dans le
meilleur équipement (22) encaissait environ 4 là où la conception donnait environ 11.
L'argent dépensé en armure était perdu, et la première ligne souffrait le plus
justement quand elle aurait dû être la plus à l'abri.

**Le correctif, et le correctif du correctif.** Le portage a d'abord utilisé la
réparation de u5d : le 7 de la fiche *plus* le total d'armure. Cela s'est révélé
faux aussi. Cela donnait à tout le monde un 1 à 7 supplémentaire caché que ni la
conception ni l'Apple II n'ont, si bien que le portage était plus facile que l'un et
l'autre originaux. Désormais la défense d'un membre est son armure seule, avec les 2
de la Protection, comme le compte l'Apple II. Les règles Récit et Moderne ajoutent
un coussin avant le tirage (+10 et +3) ; Classique n'ajoute rien. Des tests tiennent
le correctif : chacun échoue si le comportement de 1988 est remis.

(La version FM Towns, note u5d, a compilé cette comparaison dans l'autre sens, et
totalisait donc au moins correctement l'armure.)

## Le coup d'une créature, jamais tiré

En lisant de près le code des dégâts, une deuxième différence est apparue. Dans le
jeu DOS, le coup d'une créature est toute sa valeur d'attaque, à chaque fois : un
dragon frappe toujours pour 30, un démon ou une gargouille pour 20. Seuls les coups
du groupe sont tirés au hasard. L'Apple II tire les deux, avec la même routine
« aléatoire de 1 à *n* » ($A41D) qu'il emploie pour l'armure. Les créatures du PC
frappent donc environ deux fois plus fort que prévu. Avec le bug de l'armure, un
groupe DOS prenait des coups à pleine force avec la même petite absorption quoi
qu'il porte. Cela explique bien des vieux conseils : que le niveau 8 est à peu près
le seul moyen de survivre, et qu'il faut fuir les dragons tôt.

Le portage tire le coup d'une créature comme le fait l'Apple II. Avec les règles
Récit et Moderne, les plus gros frappeurs (gargouilles, démons et dragons) tirent de
la moitié de leur attaque à sa totalité, pour qu'un groupe à peine commencé ne puisse
en endurer un. Cette partie est l'équilibrage propre au portage, pas un correctif.

## Deux bugs, une même cause

Le code de l'Apple II a aussi montré que deux autres bugs du jeu DOS étaient propres
au jeu DOS. Tous deux passent le numéro d'un membre dans le groupe là où c'est sa
place dans le combat qui est voulue, et les deux ne diffèrent qu'une fois que
quelqu'un devant le membre est tombé :

- **L'Épée de verre ne se brisait jamais.** Le jeu DOS la brisait dans la main de
  celui qui se trouvait au numéro du porteur dans le groupe - le mauvais membre, dès
  que quelqu'un devant le porteur était tombé - si bien que le porteur gardait une mise
  à mort sûre à chaque coup, pour toujours. L'Apple II cherche l'emplacement dans le
  groupe du porteur d'après sa place dans le combat, et elle se brise comme elle le
  doit.
- **La potion de sommeil endormait le mauvais.** En combat, le jeu DOS endormait celui
  qui se trouvait au numéro du buveur : un autre membre, ou un ennemi. L'Apple II
  passe le buveur.

Le portage corrige les deux, comme l'Apple II les a.

## Invocation et possession, côte à côte

Comparer la magie des créatures dans les deux versions a tranché plusieurs questions
plus petites. Les capacités des 48 créatures concordent ; leurs chiffres aussi,
hormis l'armure de la mimique (8 sur l'Apple II, 3 en DOS). La possession fonctionne
de la même façon : une place au hasard dans le combat est choisie, la cible résiste
intelligence contre intelligence, un démon entre dans celui qu'il possède, et rien
ne l'en défait. Mais :

- **Un invocateur fait venir un démon 1 tour sur 32 sur l'Apple II** (`AND #$1F` en
  $A1E2), là où le jeu DOS a 1 sur 8. Les combats de démons et de dragons devaient être
  plus calmes.
- **Quand plus personne de non possédé ne tient debout**, ou qu'un Shadowlord
  est tué, les possédés « s'évanouissent » et sont libérés (un Shadowlord qui
  fuit le champ de bataille le fait aussi). L'Apple II les libère tous d'un coup
  ($A546) ; le jeu DOS ne libère que le premier.

Les règles Classique prennent la voie de l'Apple II dans chaque cas. Les règles Récit
et Moderne gardent le 1 sur 8 plus animé du jeu DOS - ce qu'un combat peut engendrer
y est borné par d'autres moyens - et son évanouissement, et adoucissent la possession
à leur façon - un démon chassé de celui qu'il possédait revient sur le champ
affaibli, et avec les règles Récit, un démon introduit pendant le combat revient avec
un seul point de vie.

## Un combattant sans silhouette

Poser un nouveau combattant - une créature invoquée ou divisée, les ennemis d'une
salle - prend une place dans le combat, puis une silhouette parmi les 32 du champ. Le
jeu DOS (`ULTIMA_6506`) prend d'abord la place ; sans silhouette libre - cadavres,
coffres, butin et champs en tiennent - il dit que le combattant n'a pas été placé,
mais laisse la place prise : un monstre vivant avec tous ses points de vie, sa
silhouette étant celle que la place avait en dernier. Ce fantôme combattait, et
déplaçait la silhouette qu'il avait empruntée - celle d'un membre du groupe, même -
jusqu'à ce qu'on l'abatte. Un champ rempli par des gargouilles qui se divisent sans
limite, comme le permettent les règles Classique, l'a trouvé. Le portage rend la
place.

## Tué, sous le mauvais nom

Une créature qui ne laisse pas de corps en mourant - un essaim d'insectes, une
gargouille qui se change en pierre, tout ce qui est tué au-dessus de l'eau - est
retirée du champ (sa place dans le combat vidée) avant que le compte rendu du coup
(`COMSUBS_0312`) ne la mentionne. Le compte rendu nomme alors le type de la place
vide, le premier de tous : « Mage killed! ». Un Observateur tué laisse sortir un
essaim d'insectes là où il est tombé, comme il l'a toujours fait, si bien qu'un combat
contre un Observateur s'achevait sur un Mage que personne n'avait vu. Le portage garde
le type de chaque place qu'il vide jusqu'à ce que la place soit de nouveau remplie, et
le compte rendu nomme celui-là.

## Des nombres aléatoires qui n'en étaient pas

En réglant la fréquence des invocations de démons, un nouveau tirage de 1 sur 6 est
sorti *moins* souvent que l'ancien 1 sur 8. La cause était le générateur de nombres
aléatoires du jeu. Le jeu DOS garde un seul nombre de 16 bits et le fait avancer
toujours de la même façon : ajouter 0x9248, rotation à droite de 3, xor 0x9248,
ajouter 0x11. Il n'a que 65 536 états, et ils tombent dans sept boucles, la plus
longue de 47 343 pas, d'autres de seulement 82 et 40, et une qui n'est qu'un seul
nombre répété à jamais. Le jeu l'amorce avec l'horloge, si bien que quelques parties
commençaient dans une boucle où chaque tirage revenait tous les 40 ou 82 tirages
(123 graines sur 65 536, environ une partie sur 530). Pire, chaque tirage décide en
grande partie du suivant. Une case aléatoire dans un combat, là où un démon est
introduit ou une créature se téléporte, ne pouvait tomber que sur 63 des 121 cases du
champ.

Le portage utilise les nombres aléatoires du navigateur. Ses tests utilisent un
substitut à graine, pour que chaque test se déroule toujours de la même façon. Une
chose garde volontairement les nombres de 1988 : là où un Shadowlord flétrit
une ville, ses arbres tombent toujours de la même façon chaque jour.

## Deux conversations auxquelles il manque un mot

Une partie jouée en passant par toutes les conversations avec les seules listes de la
manette (`web/tools/talk/audit.ts` : les listes Dire et Répondre et la
correspondance propre au jeu, tour après tour à partir de ce que sait un Avatar neuf
jusqu'à ce qu'il n'apprenne plus rien) a trouvé deux citadins dont les fichiers
avaient perdu un mot, chacun laissant quelque chose qu'aucun joueur ne pouvait
atteindre, en tapant ou non :

- **Weblock**, dans le palais de Blackthorn, indique le chemin de ses salles et de ses
  gens. Après le mot-clé `gorn`, son fichier a `hass`, puis un octet qui veut dire « la
  réponse du suivant » (0x87), puis « He is a prisoner in the dungeon! » : la réponse
  et le mot-clé qui la suit ont été échangés. Interrogé sur Gorn, il disait « hass »,
  et sur Hassad, rien. Les deux sont remis dans l'ordre, Gorn et Hassad partageant la
  ligne du prisonnier. (À la manette, c'était pire : la liste Dire s'arrêtait à
  l'octet égaré, et ses indications vers la cuisine, le vestibule, le donjon, le toit,
  les écuries et la salle du trône n'étaient jamais proposées. La liste passe
  maintenant sur un mot-clé qui n'est pas un mot.)
- **Sir Arbuthnot**, de Greyhaven, demande « Art thou the one true Avatar? ». Le `y`
  qu'attend la question manque, si bien que la réponse qui lui était destinée - « 'Tis
  indeed an honor! », et sa demande du nom de l'Avatar - se trouvait là où va le mot
  de la réponse, et chaque réponse recevait « Oh. ». Le `y` est remis.

Les deux sont corrigés à la lecture du script (`SCRIPT_FIXES` dans
`web/src/game/talk.ts`, à côté de l'Épée sertie de Thrud, donnée comme l'Arbalète en
1988) ; les fichiers du joueur sont laissés tels quels.

## Gardé tel quel

Toute bizarrerie n'est pas un bug, et le portage garde ce qui n'est que la façon de
1988 :

- **Dans Doom, l'armure ne compte qu'avec l'Armure mystique portée.** Les deux
  versions l'ont.
- **Le bouclier serti ne garde de rien, et l'épée sertie ne fait aucun mal.** La
  défense du bouclier est 0 sur l'Apple II comme en DOS, et le jeu DOS ne tire rien de
  l'épée : un trésor, pas de l'équipement.
- **Un démon seul qui possède le dernier membre debout fait perdre le combat** avec
  les règles Classique. Il entre dans le membre, le membre s'évanouit, aucun ennemi
  ne reste, et la bataille est gagnée, comme en 1988. Avec les règles Récit et
  Moderne, le démon est rejeté et le combat continue.
- **Un coffre, ou le butin qu'il répand, barre le chemin en combat** tant que
  quelqu'un ne s'en occupe pas, là où l'on marche sur un corps : le test de case
  (`COMBAT_0000`) laisse tenir debout sur trois choses - les champs, un membre tombé
  et un cadavre - et rien d'autre de visible. Les règles Classique le gardent ; avec
  les règles Récit et Moderne, on enjambe aussi le butin.
- **Ce qu'on ne voit pas ne bloque pas.** Un fantôme invisible ou un Corpser sous
  terre peuvent être foulés, et réapparaissent là où ils sont ; certaines salles posent
  leurs créatures ensemble sur une même case (un essaim de chauves-souris sorti d'une
  fissure), comme le veulent les données.
- **Deux salutations que personne n'entend.** Thorne de Jhelom (« been in any good
  battles lately? ») et Felespar de Yew (« Any news of Lord British? ») saluent un
  Avatar qu'ils connaissent, mais ni l'un ni l'autre ne demande jamais le nom de
  l'Avatar, si bien qu'aucun ne peut en venir à le connaître. Les rendre accessibles
  demanderait une question qu'ils n'ont jamais posée.
- **Quelques plaisanteries demandent un mot que personne ne dit.** Le canard de Dupre,
  la boue de Jacqueline, l'An Ylem de Temme et le clin d'œil de Lord R'hien à l'un des
  auteurs du jeu ne reçoivent de réponse que pour un mot que personne en Britannia ne
  dit ; Ajouter un mot, sous Triches, le dit.
- **Le déclencheur d'une salle lève ses murs où il veut.** Le piège de Wrong ferme la
  sortie derrière le groupe, une porte dérobée y étant - un mur dressé sous quiconque
  s'y tient, qui peut encore en sortir.

## Comment cela a été vérifié

- **u5d**, le code source reconstitué du jeu DOS, qui a signalé les défauts de
  l'armure dans son code.
- **Le code machine DOS** d'un exemplaire acheté (`ULTIMA.EXE`, `COMBAT.OVL`), pour
  confirmer chaque défaut plutôt que de se fier à la reconstitution.
- **Les disquettes Apple II**, lues avec un lecteur ProDOS et un désassembleur 6502
  écrits pour l'occasion.
- **Le manuel**, *The Book of Lore*, et les valeurs d'armure publiées.
- **Les joueurs** : le fil du forum de GOG où le symptôme a été remarqué en 2024,
  l'Ultima Codex et les guides de GameFAQs, dont les conseils se lisent comme des
  joueurs contournant ces bugs sans le savoir.
- **Une simulation** (`web/tools/sim`), jouant des milliers de combats pour des groupes
  à quatre stades du jeu contre des créatures des rats aux dragons, pour mesurer ce que
  faisait chaque changement avant de le garder.
- **Des tests** pour chaque correctif, chacun vérifié comme échouant quand le
  comportement de 1988 est remis.
- **Des milliers de combats insouciants** (`web/tools/sim/fuzz.ts`) avec des règles, des
  groupes, des arènes et des salles aléatoires, en vérifiant après chaque touche ce qui
  doit toujours tenir dans un combat - c'est ainsi que le combattant fantôme a été
  trouvé.
- **Le jeu joué en entier**, du début à la proclamation, par un robot n'ayant que les
  boutons d'une manette, en suivant la solution de GameFAQs.

# Vidéo de présentation d’Event Village : le découpage

Découpage approuvé par Fallou le 30 décembre 2026. Le lien des vidéos, les contrôles et les licences sont dans [le rapport](rapport.md).

**Un film de 1 min 48, en 16:9, livré en deux versions : avec une voix de femme, et sans voix. Les sous-titres sont dans les deux.** Pendant 69 % du temps, on
voit les vrais écrans de l’application. Le reste, ce sont des cartons animés, dessinés à partir du logo.

## L’idée du film

Le logo d’Event Village est un personnage : une tête et deux bras levés. Le film raconte pourquoi ces bras se lèvent.

1. **Au début, tout le monde attend, les bras baissés.** On fait la queue, on négocie, on attend.
2. **Un rond orange part.** C’est la tête du logo. Il devient le doigt qui touche l’écran, puis la poignée de « Glisser pour
   payer ».
3. **Le même geste revient trois fois** : pour le billet, pour la salle, pour le repas. À la troisième, on le connaît.
4. **À la fin, tout le monde lève les bras.** La file est devenue la foule d’un concert, puis le logo.

Trois problèmes, trois réponses : **On sort. On fête. On mange.** Qui regarde sans le son comprend la même histoire.

La file, le cercle du sabar, le grand bol partagé, l’orange qui déborde : tout vient du logo, de Dakar et de l’application.
Rien ne vient d’un modèle de vidéo.

## Vos décisions

| Sujet | Décision du 30 décembre 2026 |
| --- | --- |
| Le découpage et le texte de la voix | Accord |
| L’adresse à la fin | `eventvillage.net` |
| La voix | Une voix de synthèse libre, féminine et française, fabriquée sur GitHub Actions. Une vraie voix pourra la remplacer plus tard sans refilmer |
| Les versions | Deux : avec la voix, et sans voix (musique, bruitages, sous-titres) |
| La musique | La n° 1, « Let’s Play Africa » |
| Le logo | Le logo B, les deux bras entiers : le lot `fix/logo-affichage-domaine` a été fusionné avant le tournage |
| Le restaurant | « Le Bol de Khady », tant que l’accord écrit n’est pas donné |
| Les photos | Celles qui existent déjà dans l’application, aucune autre |
| Le budget | Quatre exécutions au plus. Si un écran ne peut pas être filmé proprement, on s’arrête |

## 1. Le découpage plan par plan

Dans ces tableaux, **le rond** est le rond orange : c’est le doigt. Quand un carton écrit déjà la phrase de la voix, il sert de
sous-titre. Les noms et les prix sont inventés (partie 7).

<!-- decoupage : tableaux écrits par video/plans.mjs, à changer dans ce fichier -->

### Le problème (0:00 à 0:07)

Fond clair. Des cartons dessinés, aucun faux écran. Pas de musique : la voix, et deux ou trois bruits très légers.

| N° | Début | Durée | Écran filmé ou carton | Geste montré | Texte à l’écran | Voix |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0:00,0 | 3,0 s | Carton. Une file de personnages tirés du logo : une tête, deux bras **baissés**. Le dernier est orange : c’est vous. | La file avance d’un seul pas. Le personnage orange se penche pour voir devant. | « À Dakar, » puis « Pour sortir, on fait la queue. » | À Dakar, pour sortir, on fait la queue. |
| 2 | 0:03,0 | 2,1 s | Carton. Trois têtes de la file deviennent les trois points d’une bulle de message. | Les points montent et descendent. Personne ne répond. | « Pour fêter, on négocie. » | Pour fêter, on négocie. |
| 3 | 0:05,1 | 2,7 s | Carton. La bulle s’efface ; ses trois points finissent la phrase. | Tout s’arrête. Une demi-seconde de silence. | « Pour manger, on attend… » (les trois points sont les trois têtes) | Pour manger, on attend… |

### La promesse (0:07 à 0:16)

Fond orange. La musique entre avec le geste.

| N° | Début | Durée | Écran filmé ou carton | Geste montré | Texte à l’écran | Voix |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | 0:07,8 | 1,0 s | Carton. | Le dernier point, l’orange, quitte la phrase et **glisse** à droite. Sa trace remplit l’image. | Aucun | (musique seule) |
| 5 | 0:08,8 | 2,1 s | Carton. Le logo. | Le point rebondit, deux bras se **lèvent** sous lui : c’est le logo. Le nom s’écrit à côté. | « Event Village » | Avec Event Village, |
| 6 | 0:10,9 | 3,1 s | Carton. | « On » et le point ne bougent pas ; le verbe change sur la musique. | « On sort. », « On fête. », « On mange. » | on sort, on fête, on mange. |
| 7 | 0:14,0 | 2,1 s | Du carton à l’application. | L’orange se resserre et devient le vrai bouton « Réserver ». Le téléphone apparaît autour. | Le bouton « Réserver » | Tout au même endroit. |

### Le billet (0:16 à 0:47)

Ambiance du soir : l’application en sombre.

| N° | Début | Durée | Écran filmé ou carton | Geste montré | Texte à l’écran | Voix |
| --- | --- | --- | --- | --- | --- | --- |
| 8 | 0:16,1 | 4,2 s | `/` Accueil, carte « À la une » | L’affiche avance vers nous. Le rond touche « Réserver ». | « Mbalax sous les étoiles », « Dès 5 000 F CFA » | Samedi soir, on sort. Le concert est là, dès l’accueil. |
| 9 | 0:20,3 | 4,2 s | `/events/[id]` Fiche du concert | L’affiche s’agrandit (vrai mouvement de l’application), puis gros plan sur la date, le lieu, le prix. | « Samedi 26 juin 2027 à 21:00 », « Choisir mes billets » | La date, le lieu, le prix : on sait où on va. |
| 10 | 0:24,4 | 2,1 s | `/events/[id]` Choix des places | Un appui sur « + » : 1 devient 2, le total change sur place. | « Acheter (2) » | On prend deux billets. |
| 11 | 0:26,5 | 3,1 s | `/events/[id]` Fenêtre « Paiement sécurisé », gros plan | Le rond passe d’un moyen de paiement à l’autre, puis choisit Wave. | « Payer avec » : Wave, Orange Money | On choisit Wave ou Orange Money. |
| 12 | 0:29,7 | 2,1 s | **La barre « Glisser pour payer », plein cadre** | Le rond devient la poignée et glisse. L’orange déborde et remplit l’image (planche, image 3). | « Glisser pour payer », « 10 500 F CFA » | On glisse, |
| 13 | 0:31,7 | 2,1 s | `/paiement/[id]` « Validez le paiement » | Les trois ronds s’allument l’un après l’autre. | « Demande envoyée », « Validation Wave », « Confirmation » | on valide… |
| 14 | 0:33,8 | 3,1 s | `/paiement/[id]` « Paiement confirmé » | Les confettis de l’application. C’est le seul grand moment du film. | « C’est réservé ! » | c’est réservé ! |
| 15 | 0:36,9 | 5,7 s | `/tickets` Mes billets, le QR en plein écran | La musique se calme. Un appui : le QR s’affiche en grand, puis se renouvelle sous nos yeux. | « Nouveau code dans 3 s » | Le billet est dans le téléphone. Son code change tout seul : une capture d’écran ne suffit pas. |
| 16 | 0:42,7 | 2,6 s | `/tickets` et `/controller/scanner`, deux téléphones face à face | Le QR de la cliente s’approche du scanner du contrôleur. | « Présentez le QR » | À l’entrée, on montre… on passe. |
| 17 | 0:45,3 | 2,1 s | `/controller/scanner`, plein écran vert | Le vert remplit l’image, pile au retour de la musique. | « Entrée validée », « Aminata Sarr » | (musique seule) |

### La salle (0:47 à 1:04)

Ambiance de jour : l’application en clair.

| N° | Début | Durée | Écran filmé ou carton | Geste montré | Texte à l’écran | Voix |
| --- | --- | --- | --- | --- | --- | --- |
| 18 | 0:47,4 | 2,1 s | Carton. Le cercle du sabar, vu d’en haut. | Les têtes forment le cercle ; au milieu, notre personnage lève les bras. | « On fête. » | Un mariage ? Un baptême ? |
| 19 | 0:49,4 | 3,1 s | `/halls` avec une date choisie | La liste glisse et s’arrête sur une salle. | « Les Jardins de Ngor », « 450 000 F CFA par jour » | On cherche une salle libre ce jour-là. |
| 20 | 0:52,5 | 3,7 s | `/halls/[id]` Photos en grand, puis prix et capacité | Le rond fait défiler trois photos. | « Jusqu’à 350 invités », « 450 000 F CFA par jour » | Les photos, le prix, |
| 21 | 0:56,2 | 2,6 s | `/halls/[id]` Calendrier | Le rond se pose sur le samedi 10 juillet : la case devient orange. | « Réserver et payer l’acompte » | les dates libres : tout est affiché. |
| 22 | 0:58,8 | 3,1 s | `/halls/reservations/[id]`, puis **la barre** | La même barre, au même endroit de l’image. Seul le montant a changé. | « Glisser pour payer », « 189 000 F CFA » | On paie l’acompte, avec le même geste… |
| 23 | 1:01,9 | 2,1 s | `/halls/reservations/[id]` Confirmée | La musique se calme. La fiche change d’état sur place. | « Votre salle est réservée ! » | et la date est à nous. |

### Le repas (1:04 à 1:22)

Midi : l’application en clair, sur un fond plus chaud.

| N° | Début | Durée | Écran filmé ou carton | Geste montré | Texte à l’écran | Voix |
| --- | --- | --- | --- | --- | --- | --- |
| 24 | 1:04,0 | 2,1 s | Carton. Le grand bol partagé, vu d’en haut. | Les têtes s’installent autour ; la nôtre arrive la dernière. | « On mange. » | Midi. On a faim. |
| 25 | 1:06,1 | 4,2 s | `/tables?plats=1` Plats du jour | Trois plats passent, chacun au moment où la voix le nomme. | « Yassa poulet », « Dibi d’agneau », « Thiéboudienne », leurs prix | Yassa, dibi, thiéboudienne : les plats du jour sont là. |
| 26 | 1:10,3 | 3,1 s | `/restaurants/[id]/menu` Le plat, puis le panier | « Ajouter », puis « Livraison ». | « Ajouter », « Votre panier », « Commander » | On commande, on paie, |
| 27 | 1:13,4 | 2,1 s | `/orders/[id]` **La barre**, puis la confirmation | Troisième fois le même geste, deux fois plus vite : on le connaît. | « Glisser pour payer », puis « Commande confirmée ! » | (musique seule) |
| 28 | 1:15,5 | 4,2 s | `/orders/[id]` Suivi | Le rond descend d’étape en étape. | « Envoyée », « Acceptée », « En préparation », « Prête », « En route » | on suit chaque étape… |
| 29 | 1:19,6 | 3,1 s | `/orders/[id]` et `/courier/orders/[id]`, deux téléphones | Le code passe d’un téléphone à l’autre. La dernière étape s’allume. | « Le livreur arrive : préparez votre code. », « Livrée » | et le livreur arrive. |

### L’organisateur (1:22 à 1:35)

Retour au soir : l’application en sombre.

| N° | Début | Durée | Écran filmé ou carton | Geste montré | Texte à l’écran | Voix |
| --- | --- | --- | --- | --- | --- | --- |
| 30 | 1:22,7 | 3,6 s | `/partner/events/new` Créer un événement | L’affiche se pose, le titre s’écrit : c’est le concert du début. | « Mbalax sous les étoiles » | Et si c’est vous qui organisez ? Créez votre événement, |
| 31 | 1:26,4 | 3,6 s | `/partner/mise-en-avant/[id]` | On choisit la durée, on confirme. La carte montrée est celle du plan 8. | « Votre sortie est à la une ! » | mettez-le à la une, |
| 32 | 1:30,0 | 5,2 s | `/partner/events/[id]?tab=entrees` Entrées en direct | La file du début revient, mais elle **avance** : à chaque personne qui passe, le vrai compteur monte. | « Entrées validées » et le nombre | et le soir venu, suivez les entrées en direct. |

### La fin (1:35 à 1:48)

Fond clair, comme au début.

| N° | Début | Durée | Écran filmé ou carton | Geste montré | Texte à l’écran | Voix |
| --- | --- | --- | --- | --- | --- | --- |
| 33 | 1:35,2 | 4,2 s | Carton. Les personnages de la file, de face. | Rang après rang, ils lèvent les bras : la file est devenue la foule d’un concert. | « On sort. On fête. On mange. » | On sort. On fête. On mange. |
| 34 | 1:39,4 | 9,1 s | Carton final (planche, image 4). | Un personnage devient le logo. L’adresse se pose. Sur la dernière note, la phrase de marque revient ; puis plus rien ne bouge pendant 2 secondes. | « Event Village », « Rien à installer », « eventvillage.net », « On sort. On fête. On mange. » | Event Village. Rien à installer : ouvrez eventvillage.net, et c’est parti. |

<!-- /decoupage -->

### Pourquoi ces choix

- **Les faux billets arrivent au plan 15**, avec la réponse de l’application. Au début, trois problèmes en 8 secondes suffisent.
- **Un seul grand moment**, au plan 14 : les confettis du premier paiement. Les deux autres paiements réussis sont plus calmes et
  plus courts.
- **Chaque chapitre a son heure.** Le concert et l’organisateur, c’est la nuit : application en sombre. La salle et le repas,
  c’est le jour : application en clair.
- **Chaque texte d’écran cité existe dans l’application**, vérifié dans le code. Seuls les noms et les prix sont inventés.

## 2. Le texte de la voix

**Qui parle ?** Une femme de Dakar qui raconte à une amie. Elle sourit, elle ne vend pas. Elle dit « on », comme tout le monde.

Il y a 194 mots et 68 secondes de parole sur 108. Le reste appartient à la musique et aux gestes. Les « … » sont de vraies
pauses : la fin de la phrase arrive avec l’image suivante.

<!-- voix : tableau écrit par video/plans.mjs, à changer dans ce fichier -->

| Plan | De | À | Texte | Intention |
| --- | --- | --- | --- | --- |
| 1 | 0:00,4 | 0:02,8 | À Dakar, pour sortir, on fait la queue. | Complice, un petit soupir amusé |
| 2 | 0:03,2 | 0:04,8 | Pour fêter, on négocie. | Même ton, un peu plus las |
| 3 | 0:05,3 | 0:07,1 | Pour manger, on attend… | Laisser la phrase en l’air |
| 5 | 0:09,0 | 0:10,4 | Avec Event Village, | Le sourire arrive |
| 6 | 0:11,0 | 0:13,9 | on sort, on fête, on mange. | Trois coups nets, sur la musique |
| 7 | 0:14,4 | 0:15,7 | Tout au même endroit. | Simple, évident |
| 8 | 0:16,4 | 0:17,8 | Samedi soir, on sort. | Envie de sortir |
| 8 | 0:18,2 | 0:20,1 | Le concert est là, dès l’accueil. | On montre du doigt |
| 9 | 0:20,7 | 0:23,7 | La date, le lieu, le prix : on sait où on va. | Rassurante |
| 10 | 0:24,7 | 0:26,0 | On prend deux billets. | Rapide, naturelle |
| 11 | 0:26,9 | 0:29,1 | On choisit Wave ou Orange Money. | Claire, sans appuyer |
| 12 | 0:29,9 | 0:30,7 | On glisse, | Sur le geste |
| 13 | 0:32,0 | 0:33,0 | on valide… | On retient son souffle |
| 14 | 0:34,1 | 0:35,2 | c’est réservé ! | Vraie joie |
| 15 | 0:37,1 | 0:39,1 | Le billet est dans le téléphone. | Plus bas, en confidence |
| 15 | 0:39,4 | 0:42,6 | Son code change tout seul : une capture d’écran ne suffit pas. | Rassurante, un peu maligne |
| 16 | 0:42,9 | 0:45,0 | À l’entrée, on montre… on passe. | Petit suspense, puis légère |
| 18 | 0:47,8 | 0:49,4 | Un mariage ? Un baptême ? | Heureuse pour eux |
| 19 | 0:49,9 | 0:52,0 | On cherche une salle libre ce jour-là. | Posée |
| 20 | 0:52,9 | 0:54,8 | Les photos, le prix, | On énumère sur ses doigts |
| 21 | 0:56,4 | 0:58,6 | les dates libres : tout est affiché. | Soulagée : rien à négocier |
| 22 | 0:59,1 | 1:01,3 | On paie l’acompte, avec le même geste… | Déjà une habitude |
| 23 | 1:02,1 | 1:03,5 | et la date est à nous. | Fière |
| 24 | 1:04,4 | 1:05,9 | Midi. On a faim. | Franche, drôle |
| 25 | 1:06,4 | 1:09,8 | Yassa, dibi, thiéboudienne : les plats du jour sont là. | Gourmande, un mot par plat |
| 26 | 1:10,6 | 1:12,2 | On commande, on paie, | Vite |
| 28 | 1:15,8 | 1:17,2 | on suit chaque étape… | Tranquille |
| 29 | 1:20,0 | 1:21,4 | et le livreur arrive. | Contente |
| 30 | 1:23,0 | 1:24,9 | Et si c’est vous qui organisez ? | On se tourne vers vous |
| 30 | 1:25,0 | 1:26,4 | Créez votre événement, | Encourageante |
| 31 | 1:26,9 | 1:28,2 | mettez-le à la une, | Encourageante |
| 32 | 1:30,4 | 1:33,5 | et le soir venu, suivez les entrées en direct. | Le plaisir de voir la salle se remplir |
| 33 | 1:35,6 | 1:38,9 | On sort. On fête. On mange. | Comme au début, en plus grand |
| 34 | 1:39,9 | 1:41,0 | Event Village. | Nette |
| 34 | 1:41,4 | 1:45,6 | Rien à installer : ouvrez eventvillage.net, et c’est parti. | Une invitation, pas un ordre |

<!-- /voix -->

Pour la personne qui lit :

- Les temps servent au montage. Lisez à votre rythme : je place chaque phrase ensuite.
- « Wave » se dit « wève ». « eventvillage.net » se lit « event village point net ».
- « Thiéboudienne, yassa, dibi » : dites-les comme à la maison.

## 3. Le format

- **Une seule vidéo** : 1920 × 1080, 60 images par seconde, MP4 (H.264, AAC), prête pour les réseaux sociaux.
- **Le téléphone est filmé en 390 × 844**, en haute définition, pour rester net en gros plan.
- **Les sous-titres sont dans l’image**, toujours au même endroit, sur une seule ligne ; une phrase longue passe en deux fois. Ils se
  lisent sur un téléphone tenu droit. Un fichier `.srt` est livré en plus.
- **Des versions courtes, plus tard.** Chaque chapitre se comprend seul : le billet dure 31 s, la salle 17 s, le repas 19 s,
  l’organisateur 12 s. Les écrans sont filmés à part : une version verticale se montera sans refilmer.

## 4. La voix

**La voix du film est une voix de synthèse** : le modèle libre Kokoro-82M, voix féminine française « ff_siwis ». Sa licence permet
l’usage commercial ; le détail est dans [le rapport](rapport.md). Elle n’imite pas une personne choisie par nous : elle vient d’un
corpus publié exprès pour fabriquer des voix.

Pour bien prononcer, elle reçoit une orthographe « à dire » (`video/voix/phrases.mjs`) : « Tiéboudjène », « Ouève ». Les
sous-titres gardent la vraie orthographe. Une reconnaissance vocale relit ensuite chaque phrase, pour repérer un mot mal dit.

### Mettre une vraie voix plus tard

Rien n’est à refilmer : une phrase est un fichier, et chaque phrase a sa place dans le tableau de la partie 2. À transmettre à la
personne qui lit :

1. **La pièce** : petite, avec des tissus (une chambre, rideaux fermés). Ventilateur, climatiseur et frigo coupés. Choisissez une
   heure où la rue est calme.
2. **Le téléphone** : en mode avion, posé sur un coussin, à 20 cm de la bouche, un peu sur le côté. On ne le tient pas à la main.
3. **L’application** : sur iPhone, Dictaphone, avec la qualité audio « sans perte » dans les réglages. Sur Android,
   l’enregistreur du téléphone dans sa meilleure qualité.
4. **La lecture** : un fichier par chapitre. Laissez 5 secondes de silence, puis lisez le chapitre trois fois de suite. En cas
   d’erreur, attendez 2 secondes et reprenez la phrase.
5. **L’envoi** : par e-mail, par un lien de partage, ou comme « Document » dans WhatsApp. Jamais en message vocal : le son serait abîmé.
6. **Un essai d’abord** : envoyez un seul chapitre. On vérifie le bruit de fond et la saturation avant de tout lire.

L’autorisation, à faire signer et à garder chez vous :

> Moi, [nom et prénom], j’autorise Event Village à utiliser ma voix, enregistrée le [date], dans ses vidéos, sur internet et sur
> les réseaux sociaux, sans limite de durée. Fait à [ville], le [date]. Signature.

## 5. La musique et les bruitages

| N° | Morceau | Ambiance | Licence | Coût |
| --- | --- | --- | --- | --- |
| **1** | [« Let’s Play Africa »](https://assets.mixkit.co/music/1084/1084.mp3), Michael Ramir C., 1 min 54 | Joyeuse et vive : guitare, cuivres, rythme de danse | [Mixkit](https://mixkit.co/license/modal/musicFree/) : publicité sur internet et réseaux sociaux permise, sans citer l’auteur. **Interdit à la télé et à la radio** | Gratuit |
| **2** | [« Allada »](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Allada.mp3), Kevin MacLeod, 3 min 43 | Plus douce, plus boisée : marimba, percussions, un court solo de djembé | [Creative Commons BY 4.0](https://incompetech.com/music/royalty-free/licenses/) : tout usage commercial, **si l’auteur est cité** | Gratuit |
| **3** | [« Sahara Sound »](https://www.premiumbeat.com/royalty-free-tracks/sahara-sound), PremiumBeat | La plus proche d’ici : kora, balafon, percussions | Licence payante, selon l’usage | De 29 à 999 $, **à confirmer sur la page** : je n’ai lu ces prix que dans un résultat de recherche |

**Décision : la n° 1.** Avec une seule coupe, elle suit le film. Elle respire sur le QR (plan 15) et sur la salle réservée
(plan 23). Elle repart sur « Entrée validée » (plan 17) et sur l’organisateur (plan 30). Elle finit sur le logo. Avec une autre
musique, le découpage ne change pas : je recale seulement les coupes.

Si vous voulez aussi passer le film à la télé ou à la radio, prenez la n° 2. Il faudra écrire, à la fin du film ou dans la
publication : « "Allada" Kevin MacLeod (incompetech.com). Licensed under Creative Commons Attribution 4.0. »

**Au montage :**

- Pas de musique pendant les 8 premières secondes. Elle entre avec le premier geste.
- La musique baisse toute seule quand la voix parle, puis remonte.
- Le volume final est réglé pour les réseaux sociaux.

| Bruitage | Plans | Son proposé | Licence |
| --- | --- | --- | --- |
| Un appui du doigt, une étape qui s’allume | 8 à 32 | Petits sons fabriqués par le montage | Aucune : ils sont à nous |
| La bulle de message | 2 | « Message pop alert » | [Mixkit, bruitages](https://mixkit.co/license/#sfxFree), usage commercial gratuit |
| L’orange qui glisse | 4, 12, 22, 27 | « Short wind swoosh » | Mixkit, bruitages |
| Le paiement réussi | 14, puis plus doux aux plans 23 et 27 | « Achievement bell » | Mixkit, bruitages |
| La foule | 33 | « Small group cheer and applause » | Mixkit, bruitages |

Je les ai choisis sur leur fiche, pas à l’oreille : vous les entendrez au premier essai. Aucun de ces sons ne sera déposé dans
le dépôt public. Le workflow les prendra à leur adresse officielle, et le rapport gardera une copie datée de chaque licence.

## 6. La planche de style

**Image 1 : les cartons titres.** Une phrase courte par carton. Le dessin remplit l’image et laisse sa place au sous-titre.

![Quatre cartons : la file aux bras baissés, « on attend… », le cercle du sabar, le grand bol partagé](planche/1-cartons-titres.png)

**Image 2 : le téléphone et le sous-titre.** Un cadre sombre et fin, sans marque. On reste tout près, pour lire même sur un petit
écran ; le téléphone entier ne se voit qu’aux plans 7, 16 et 29. L’écran montré ici vient de nos tests : au tournage, ce sera le
concert de la partie 7.

![Gros plan sur la fiche d’un concert, le rond orange près du bouton, le sous-titre en bas](planche/2-telephone-et-sous-titre.png)

**Image 3 : la transition.** Le geste fait la transition : on glisse, l’orange déborde, l’écran suivant est déjà là. La barre est
redessinée ici ; au tournage, c’est la vraie.

![Quatre étapes : la barre, l’orange qui déborde, l’orange presque plein cadre, le paiement confirmé](planche/3-transition-glisser.png)

**Image 4 : la dernière image**, immobile pendant 2 secondes.

![Le logo, « On sort. On fête. On mange. », l’adresse, et la foule qui lève les bras](planche/4-carton-final.png)

**Couleurs, police, mouvements** : ceux de l’application. Orange `#F05A1A`, fond clair `#FAF8F5`, fond sombre `#171412`, Plus
Jakarta Sans. Les mouvements durent de 150 à 300 ms, avec des courbes douces. Rien ne clignote.

**Rythme** : 34 plans en 1 min 48, soit un plan toutes les 3 secondes environ. Le rond orange les relie : c’est lui qui emmène l’œil
d’une image à l’autre.

### Le logo

![À gauche, le logo A, le bras gauche coupé tout droit ; à droite, le logo B, les deux bras entiers](planche/question-logo.png)

**Décision : le logo B**, celui de l’application depuis le 30 décembre 2026. Le film finit sur le même dessin que les écrans filmés. Dans le montage, c’est un simple réglage : `logo` vaut `A` ou `B` (`video/montage/reglages.json`).

## 7. Les données, les photos et les écrans

### Les données à créer

Tout est inventé. Je n’ai trouvé sur internet aucun établissement de ces noms, mais
vous connaissez Dakar mieux que moi : corrigez.

| Quoi | Données |
| --- | --- |
| Le concert | « Mbalax sous les étoiles », samedi 26 juin 2027 à 21 h, « Esplanade des Filaos », Dakar. Standard 5 000 F CFA, VIP 15 000 F CFA. Organisateur : « Ndeggo Productions » |
| Le paiement du billet | 2 billets Standard et 5 % de frais : 10 500 F CFA |
| Les autres sorties de l’accueil | « Djembé au crépuscule » et « La Nuit des Voix », à peine visibles, avec les photos de l’accueil |
| La salle | « Les Jardins de Ngor », 350 invités, 450 000 F CFA par jour. Samedi 10 juillet 2027. Acompte de 40 % : 189 000 F CFA, frais compris |
| L’autre salle de la liste | « Salle Ndaje » |
| Le restaurant | « Le Bol de Khady » : thiéboudienne 3 000, yassa poulet 3 000, dibi d’agneau 4 500, livraison 1 000 F CFA (prix à corriger) |
| Les personnes | Aminata Sarr, la cliente. Modou Fall, le livreur. Numéros de téléphone hors champ, ou inventés |
| Les services | Salles, tables et commandes ouverts dans la base jetable du tournage, nulle part ailleurs |

Les dates sont en juin et en juillet pour que le film ne vieillisse pas trop vite.

### Les photos

Uniquement celles qui sont déjà dans l’application, dans leur taille d’origine (`video/donnees/photos/`). Aucune photo nouvelle.

| Pour | Photo |
| --- | --- |
| L’affiche du concert | La foule du concert de l’accueil, une femme les bras levés |
| La salle, trois vues | La salle de mariage de l’accueil et ses deux autres vues |
| Le yassa poulet | Le plat de l’accueil |
| Les autres sorties de l’accueil | Le chanteur, et le groupe sur la plage |
| La thiéboudienne et le dibi | Pas de photo : l’application affiche ses propres dessins |

### Les écrans à filmer

| Qui | Écran | Adresse | Plans |
| --- | --- | --- | --- |
| Cliente | L’accueil, le concert « À la une » | `/` | 7, 8 |
| Cliente | La fiche du concert, les places, le paiement | `/events/[id]` | 9 à 12 |
| Cliente | Le paiement à valider, puis confirmé | `/paiement/[id]` | 13, 14 |
| Cliente | Mes billets, le QR en plein écran | `/tickets` | 15, 16 |
| Cliente | Les salles libres à une date | `/halls` | 19 |
| Cliente | La salle : photos, prix, calendrier | `/halls/[id]` | 20, 21 |
| Cliente | La réservation : l’acompte, puis confirmée | `/halls/reservations/[id]` | 22, 23 |
| Cliente | Les plats du jour | `/tables?plats=1` | 25 |
| Cliente | Le plat, puis le panier | `/restaurants/[id]/menu` | 26 |
| Cliente | La commande : payer, suivre, recevoir | `/orders/[id]` | 27 à 29 |
| Contrôleur | Le scanner, l’entrée validée | `/controller/scanner` | 16, 17 |
| Livreur | La livraison, le code du client | `/courier/orders/[id]` | 29 |
| Organisateur | Créer un événement | `/partner/events/new` | 30 |
| Organisateur | Mettre à la une | `/partner/mise-en-avant/[id]` | 31 |
| Organisateur | Les entrées en direct | `/partner/events/[id]?tab=entrees` | 32 |

## 8. Ce qui change par rapport à votre cahier

- **« Salle Teranga » et « Chez Adja » sont remplacés.** Le premier est trop proche d’un
  [grand hôtel de Dakar](https://pullman.accor.com/en/hotels/dakar/0563/meetings.html), le second est un
  [vrai restaurant](https://wanderlog.com/place/details/11894761/chez-adja). « Les Jardins de Ngor » reste.
- **« Télécharger » devient « Rien à installer ».** L’application n’est pas dans les magasins d’applications : elle s’ouvre dans le
  navigateur.
- **WhatsApp n’est pas nommé.** C’est une vraie marque. Une bulle de message suffit.
- **Le mode d’essai n’est pas `EV_INTEGRATIONS=fake`.** L’application le refuse hors développement, et le mode
  développement est trop lent pour un film fluide. Je filmerai donc l’application construite comme en vrai, reliée à de faux
  services de paiement et de SMS, ceux de nos tests. Le résultat est le même : **aucun vrai paiement, aucun vrai SMS**.
- **Les grandes traversées de l’orange durent de 500 à 700 ms** (plans 4, 12, 22 et 27), au lieu de 300 au plus. Plus vite, une image
  entière qui change de couleur ferait un flash.
- **Les plats passent dans l’ordre de l’écran** : yassa, dibi, thiéboudienne. L’application montre d’abord les plats qui ont une photo ;
  la phrase du plan 25 suit cet ordre.

Les deux petits défauts signalés dans la première version (prix sur trois lignes, bouton du plat) sont corrigés dans `main` depuis le 30
décembre 2026 : le film montre les écrans corrigés.

**Avant de publier** :

- **Ouvrez les services.** Les salles, les tables et les commandes sont fermées par défaut. Le film ne doit pas promettre ce qu’on ne
  peut pas encore faire.
- **Évitez le ramadan**, attendu [vers le 8 février](https://fr.allafrica.com/stories/202609080204.html), avec la Korité
  [vers le 9 ou le 10 mars](https://www.officeholidays.com/holidays/senegal/eid-al-fitr). Le film montre un concert et un repas de
  midi.
- **Demandez l’accord écrit de Wave et d’Orange Money.** Leurs logos n’apparaissent que dans les vrais écrans de paiement, mais c’est
  une publicité.

## 9. La phase 2

Tout se fabrique sur GitHub Actions, en quatre exécutions au plus :

1. **Répétition** : tous les écrans, la voix, le son et un court essai d’encodage. Un écran qui bloque n’arrête pas les autres : je
   connais tous les défauts d’un coup.
2. **Tournage** : les écrans corrigés, puis le contrôle de trois images fixes par plan.
3. **Montage final** : un seul encodage de l’image, puis les deux versions du son.
4. **Réserve**, si un plan est à refaire.

Si un écran ne peut pas être filmé proprement, je m’arrête et je vous le dis.

Sources de ce document : `video/plans.mjs` pour les temps (les mêmes servent au montage et aux sous-titres), `video/montage/gestes.mjs` pour les gestes et leurs bruits, `video/planche/` pour
les images.

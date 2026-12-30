# Vidéo de présentation : le rapport

**Le film est prêt : 1 min 48, en deux versions, avec la voix et sans la voix.** Les sous-titres sont dans l’image, dans les deux.
Exécutions du workflow de vidéo : **4 sur 4**.

## Les fichiers

**Fallou a téléchargé le film le 30 décembre 2026 ; il n’est plus sur GitHub.** Le dépôt est public : tout compte GitHub pouvait
le prendre. À sa demande, 85 des 86 artefacts des exécutions 1 à 4 ont été supprimés (film, essais, prises de voix, morceaux,
contrôles, images des exécutions 1 à 3), ainsi que la branche d’aperçus `video-resultats`. Il reste seulement l’artefact `tournage` de l’exécution 4 : les images du film, sans son. **Gardez une
copie du `.zip` ailleurs** : le refaire demanderait une nouvelle exécution.

| Fichier | Contenu | Poids |
| --- | --- | --- |
| `event-village-avec-voix.mp4` | Voix, musique, bruitages, sous-titres | 94 Mo |
| `event-village-sans-voix.mp4` | Musique, bruitages, sous-titres | 94 Mo |
| `event-village.srt` | Les sous-titres en texte, pour les réseaux qui les demandent | |

Format des deux : 1920 × 1080, 60 images par seconde, H.264 et AAC, 6,9 Mb/s, 108,5 secondes.

## À écouter avant de publier

**Je ne peux pas entendre le film.** Une reconnaissance vocale a relu chaque phrase : 27 phrases sur 35 sonnent exactement
comme prévu. Écoutez surtout celles-ci, où elle hésite :

| Moment | Phrase | Ce que la machine a compris |
| --- | --- | --- |
| 0:09 et 1:40 | « Event Village » | Bien compris ; l’accent est à vérifier |
| 0:27 | « On choisit Wave ou Orange Money » | « où est-vous orange-monnaie » : le mot « Wave » |
| 0:48 | « Un mariage ? Un baptême ? » | « Un mariage dans baptême » |
| 0:53 | « Les photos, le prix » | « Les photos le prient » |
| 1:06 | « Yassa, dibi, thiéboudienne » | « Yassa, Dibit, Tiebudjen » |
| 1:27 | « mettez-le à la une » | « à la vune » |

Si une phrase ne vous plaît pas, publiez la version sans voix : tout le texte y est.

## Ce qui a été contrôlé

- **Les écrans** : tous filmés dans la vraie application (`main` du 30 décembre 2026, logo B), avec de faux paiements et de faux SMS.
  Aucun écran d’erreur. J’ai relu trois images de chaque plan, puis le film final, une image par
  seconde. **Je n’ai pas pu le regarder en mouvement** : la fluidité est à juger à la lecture.
- **La technique** : 6 510 images, aucune image noire, aucune erreur de lecture, volume de −14,5 LUFS avec la voix et −14,7 sans (le niveau des réseaux).
- **La voix** : chaque phrase tient dans le temps prévu, sans mordre sur la suivante.
- **Les données** : tout est inventé. Aucun vrai établissement, aucune vraie personne, aucun vrai numéro.
- **« SamirPay »** reste hors champ : le film ne nomme que Wave et Orange Money.

## Ce que vous verrez de différent du découpage

- **Les plats passent dans l’ordre de l’écran** : yassa, dibi, thiéboudienne. La phrase suit.
- **Le dibi et la thiéboudienne ont le dessin de l’application**, pas une photo : il n’en existe pas encore, et vous m’avez demandé de ne rien
  inventer.
- **Entre l’accueil et la fiche du concert, l’instant de chargement est coupé.** Partout ailleurs, les passages d’une page à l’autre sont
  raccourcis de la même façon.
- **Le concert de l’entrée est une copie du premier, posée au jour du tournage** : le vrai scanner n’accepte que les billets du jour. Sa date a
  été mise au 26 juin 2027 le temps de filmer le billet, comme dans le reste du film.
- **Deux détails passent en un éclair**, le temps d’un mouvement (moins de deux dixièmes de seconde) : la mention « Gratuit » sur le scanner, à
  0:45, car ces billets d’essai ne sont pas payés ; et « Prête vers 5 h 32 » dans le panier, à 1:11, l’heure du tournage.

## Les licences

Lues le 30 décembre 2026. **Toutes permettent une publicité sur internet et sur les réseaux.**

| Quoi | Source | Licence | Limites |
| --- | --- | --- | --- |
| La musique | [« Let’s Play Africa »](https://assets.mixkit.co/music/1084/1084.mp3), Michael Ramir C. | [Mixkit, musique](https://mixkit.co/license/modal/musicFree/) : « can be used in your commercial and non-commercial projects for free » | **Interdite à la télé, à la radio, sur CD ou DVD et dans un jeu vidéo.** Pas de remix |
| Quatre bruitages : souffle, cloche, foule, bulle | Mixkit, n° 1461, 600, 518 et 2354 | [Mixkit, bruitages](https://mixkit.co/license/modal/sfxFree/) : projets commerciaux permis | Ne pas les redistribuer seuls |
| Les petits clics | Fabriqués par le montage | À nous | Aucune |
| Le modèle de voix | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | Apache 2.0 | Aucune pour une vidéo |
| Les enregistrements qui ont formé la voix `ff_siwis` | [Corpus SIWIS](https://doi.org/10.7488/ds/1705), université d’Édimbourg | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr) : usage commercial permis | **Citer la source** |

**La voix n’imite aucune personne choisie par nous.** Elle vient d’une personne dont la voix est le métier, enregistrée pour
un corpus fait pour fabriquer des voix de synthèse. La licence ne règle pas le droit à l’image et à la voix de cette personne ; je n’ai trouvé aucune restriction de sa part.

À copier dans la description de la version **avec voix** :

> Voix de synthèse : Kokoro-82M (Apache 2.0), d’après « The SIWIS French Speech Synthesis Database », Yamagishi, Honnet, Garner et
> Lazaridis, University of Edinburgh, 2017, CC BY 4.0.

Si un réseau bloque la musique par erreur, écrivez à `team@mixkit.co` avec le nom du morceau.

## Remplacer la voix plus tard

Rien n’est à refilmer **jusqu’au 29 janvier 2027**, tant que les images de l’exécution 4 sont gardées. La méthode d’enregistrement est au
[découpage, partie 4](decoupage.md). Il faut un fichier par phrase, de `01.wav` à `35.wav`, aux temps du tableau de la partie 2. Le montage
baisse la musique tout seul sous la voix.

- **Il faut une exécution de plus**, donc l’accord de Fallou. Le workflow se lance seulement à la main : Actions, « Vidéo de présentation »,
  « Run workflow ». Sa consigne, `video/execution.json`, est déjà tournée vers les images de l’exécution 4.
- **Telle quelle, elle refait la voix de synthèse.** Pour de vrais enregistrements, il reste à ajouter l’étape qui les apporte au montage, sans
  jamais les mettre dans le dépôt, qui est public.
- **Après le 29 janvier**, il faudra tout refilmer : `"tournage": true` et `"reprise": null` dans la consigne. Le montage ne change pas.

## Les quatre exécutions

| N° | But | Résultat |
| --- | --- | --- |
| [1](https://github.com/fallouu-mn/event-village/actions/runs/52675810178) | Répétition de toute la chaîne | Montage et son bons ; cinq séquences sur huit en échec, corrigées ensuite |
| [2](https://github.com/fallouu-mn/event-village/actions/runs/52683226931) | Tournage complet, logo B | Les douze séquences réussies |
| [3](https://github.com/fallouu-mn/event-village/actions/runs/52687158837) | Film entier, nouvelle voix | Film complet ; reprise de l’entrée en échec, anciennes images gardées |
| [4](https://github.com/fallouu-mn/event-village/actions/runs/52690210773) | Film final | Film complet, aucun défaut relevé par les contrôles |

## Avant de publier

1. **Écoutez les deux versions en entier**, sur un téléphone.
2. **Ouvrez les salles, les tables et les commandes** dans l’application : elles sont fermées par défaut, et le film les montre.
3. **Obtenez l’accord écrit de Wave et d’Orange Money** : leurs logos se voient dans les écrans de paiement.
4. **Évitez le ramadan**, attendu vers le 8 février 2027 : le film montre un concert et un repas de midi.
5. **Ne passez pas ce film à la télé ni à la radio** : la musique l’interdit. La musique n° 2 du découpage le permet.

## Reste à décider

- Des versions courtes ou verticales, par chapitre : les écrans sont déjà filmés.

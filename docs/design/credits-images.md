# Photos de l'accueil — crédits, formats et remplacement

Lot design 2c (14/12/2026), mis à jour au lot accueil v3 (16/12/2026). Toutes les photos affichées sont maintenant des
**images générées par IA**, fournies par Fallou ; une seule photo d'Unsplash reste, en réserve. **Toutes sont remplaçables par un
simple fichier**, sans toucher au code.

## Licence

Les photos `.webp` du tableau sont des **images générées par IA**, fournies par Fallou le 16/12/2026 : les personnes et les lieux
n'existent pas. La photo `.jpg` (en réserve) vient d'**Unsplash**, sous la [licence Unsplash](https://unsplash.com/license) : usage commercial
gratuit, sans autorisation à demander ; l'attribution n'est pas obligatoire, mais on la garde ici. Interdits par cette
licence : vendre la photo telle quelle, ou en faire un service concurrent d'Unsplash.

## Les photos

| Fichier (`public/accueil/`) | Où elle s'affiche | Auteur | Page d'origine |
| --- | --- | --- | --- |
| `porte-evenements.webp` | bandeau de marque (accueil sans mise en avant), dès 640 px, et image de partage | image générée par IA (Fallou) | — |
| `porte-evenements-mobile.webp` | bandeau de marque, téléphone (4:5) | image générée par IA (Fallou) | — |
| `porte-salles.webp` | « Réserver », Salles de fête, dès 640 px | image générée par IA (Fallou) | — |
| `porte-salles-mobile.webp` | la même, téléphone | image générée par IA (Fallou) | — |
| `porte-restaurants.webp` | « Réserver », Restaurants et tables (service ouvert seulement), dès 640 px | image générée par IA (Fallou) | — |
| `porte-restaurants-mobile.webp` | la même, téléphone | image générée par IA (Fallou) | — |
| `categorie-concert.webp` | rond « Musique » (carré sur le visage du chanteur) | image générée par IA (Fallou) | — |
| `categorie-festival.webp` | rond « Festivals » | image générée par IA (Fallou) | — |
| `categorie-food.webp` | rond « Gastronomie » (poulet yassa) | image générée par IA (Fallou) | — |
| `categorie-salle.webp` | rond « Réceptions » | image générée par IA (Fallou) | — |
| `organisateurs.jpg` | gardée en réserve (plus affichée depuis l'accueil v3) | Adedotun Adegborioye | <https://unsplash.com/photos/XJ5pqUYhdIQ> |

## Plus tard : de vraies photos (à demander à un photographe de Dakar)

Unsplash et Pexels n'ont aucune photo gratuite d'**événement pris au Sénégal** (seulement des paysages, des pirogues et
des portraits) : d'où les images générées par IA. Si de vraies photos sont faites un jour à Dakar, dans la même famille
(lumière chaude du soir, gens pris sur le vif, aucun logo lisible), par ordre de priorité :

1. une soirée ou un concert dakarois (public de dos, scène en lumière chaude) → `porte-evenements` ;
2. une salle de fête dakaroise décorée pour un mariage ou un baptême → `porte-salles` ;
3. un plat sénégalais servi (thiéboudiène, yassa, mafé) → `categorie-food` ;
4. une table de restaurant dakarois le soir → `porte-restaurants` ;
5. un sabar ou un mbalax sur scène → `categorie-festival` et `categorie-concert` ;
6. une scène vue de la salle (régie, lumières) → `organisateurs`.

## Remplacer une photo

1. Garder le **nom** du fichier (colonne de gauche).
2. Lancer : `node scripts/accueil-photo.mjs <photo-source.jpg> <nom> [--haut|--bas]`.
3. Le script réécrit `public/accueil/<nom>.jpg` avec le traitement commun, puis mettre à jour l'auteur et le lien dans le
   tableau ci-dessus.

Format attendu de la photo source : JPEG ou PNG, **1 280 px de large au moins**, sujet au centre (ou en haut / en bas avec
`--haut` / `--bas`), sans texte ni logo lisible, prise de nuit ou en lumière chaude de préférence.

Photos générées par IA (`.webp`) : ronds fournis en carré (Musique en 3:2), grandes photos en paysage et en portrait (9:16). Le script les recadre sans les
agrandir et les enregistre en WebP, dans un poids borné :

```
node scripts/accueil-photo.mjs <photo-source> <nom> --zone=<gauche>,<haut>,<largeur>
```

| Nom | Format | Poids au plus | Poids du fichier |
| --- | --- | --- | --- |
| `categorie-concert` | carré, 400 px au plus | 40 Ko | 26 Ko |
| `categorie-festival` | carré, 400 px au plus | 40 Ko | 39 Ko |
| `categorie-food` | carré, 400 px au plus | 40 Ko | 34 Ko |
| `categorie-salle` | carré, 400 px au plus | 40 Ko | 35 Ko |
| `porte-evenements` | 16:9 | 250 Ko | 177 Ko |
| `porte-evenements-mobile` | 4:5 | 200 Ko | 120 Ko |
| `porte-salles` | 16:9 | 250 Ko | 219 Ko |
| `porte-salles-mobile` | 16:9 | 120 Ko | 110 Ko |
| `porte-restaurants` | 16:9 | 250 Ko | 169 Ko |
| `porte-restaurants-mobile` | 16:9 | 120 Ko | 71 Ko |

Photos `.jpg` : le script applique à chaque photo le même traitement, pour qu'elles aient l'air prises par le même photographe :
recadrage 4:3 (sujet choisi automatiquement), 1 280 px de large, saturation un peu baissée, balance chaude, léger
contraste, léger adoucissement (rendu « cinéma » sous le voile, et fichier plus léger), JPEG progressif. Le **voile de
marque** (brun-orangé, plus dense en sombre) n'est pas dans le fichier : la page le pose sur chaque photo (classe
`ev-voile` d'`app/globals.css`).

## Poids servi

Next sert chaque photo en AVIF (sinon WebP) à la taille de la carte (`sizes`). Poids AVIF mesurés au réglage de Next
(qualité 75, soit AVIF 47) :

| Fichier | 384 px | 640 px | 750 px | 828 px |
| --- | --- | --- | --- | --- |
| `categorie-*` (128 px : 2 Ko ; 256 px : 5 à 7 Ko) | — | — | — | — |
| `organisateurs` | 10 Ko | 19 Ko | 23 Ko | 27 Ko |
| `porte-evenements` | 6 Ko | 14 Ko | 18 Ko | 22 Ko |
| `porte-evenements-mobile` | 12 Ko | 27 Ko | 34 Ko | 40 Ko |
| `porte-restaurants` | 8 Ko | 17 Ko | 21 Ko | 25 Ko |
| `porte-restaurants-mobile` | 8 Ko | 16 Ko | 20 Ko | 23 Ko |
| `porte-salles` | 9 Ko | 20 Ko | 26 Ko | 30 Ko |
| `porte-salles-mobile` | 10 Ko | 22 Ko | 27 Ko | 33 Ko |

Les ronds sont servis à 256 px au plus, les grandes photos à la taille de leur place : **40 Ko au plus** au téléphone, bandeau
de marque compris.

## Image de partage de l'accueil (WhatsApp, réseaux)

`public/images/og-image.png` (1 200 × 630, 246 Ko, sous les 300 Ko conseillés par WhatsApp) est **fabriquée** à partir
de `porte-evenements.webp` (image générée par IA, comme ci-dessus) : photo à droite, voile de marque à gauche, logo, « Vos prochaines
sorties au Sénégal », « Payez avec Wave ou Orange Money » et une pastille orange. Pour la refaire après un changement de
photo :

```
node --import tsx scripts/og-accueil.tsx [public/accueil/<photo>.jpg]
```

Le script réécrit `public/images/og-image.png` (PNG à palette). L'aperçu de **chaque événement** (lien partagé d'une
fiche) est calculé par le serveur à partir de l'affiche de l'organisateur (`lib/og/event-preview.server.tsx`) : aucune
photo de ce dossier n'y entre.

# Photos de l'accueil — crédits, formats et remplacement

Lot design 2c (14/12/2026). Photos provisoires pour le lancement, en attendant un photographe : **toutes remplaçables par un
simple fichier**, sans toucher au code.

## Licence

Toutes les photos viennent d'**Unsplash**, sous la [licence Unsplash](https://unsplash.com/license) : usage commercial
gratuit, sans autorisation à demander ; l'attribution n'est pas obligatoire, mais on la garde ici. Interdits par cette
licence : vendre la photo telle quelle, ou en faire un service concurrent d'Unsplash. Aucune image n'est faite par
intelligence artificielle.

## Les photos

| Fichier (`public/accueil/`) | Où elle s'affiche | Auteur | Page d'origine |
| --- | --- | --- | --- |
| `porte-evenements.jpg` | porte « Événements » | Michael Odida | <https://unsplash.com/photos/gGqXp88uiHU> |
| `porte-salles.jpg` | porte « Salles de fête » | Manya Sivanandam | <https://unsplash.com/photos/TAhT28V-HWI> |
| `porte-restaurants.jpg` | porte « Restaurants et tables » (service ouvert seulement) | Omar Hakeem | <https://unsplash.com/photos/tsolNJBXN68> |
| `categorie-concert.jpg` | catégorie « Concerts & Musique » | Obafemi Moyosade | <https://unsplash.com/photos/zndslHAXhAw> |
| `categorie-festival.jpg` | catégorie « Festivals » | Michael Umoh | <https://unsplash.com/photos/s32L5adnJ24> |
| `categorie-food.jpg` | catégorie « Gastronomie & Tables » | Tosan Dudun | <https://unsplash.com/photos/0A03YQqU4CU> |
| `categorie-salle.jpg` | catégorie « Salles & Réceptions » | ishakah rumbani | <https://unsplash.com/photos/O_Mg6PpYYvU> |
| `organisateurs.jpg` | bandeau « Vous organisez un événement ? » | Adedotun Adegborioye | <https://unsplash.com/photos/XJ5pqUYhdIQ> |

## Ce qui manque (à demander à un photographe de Dakar)

Unsplash et Pexels n'ont aucune photo gratuite d'**événement pris au Sénégal** (seulement des paysages, des pirogues et
des portraits). Les photos retenues viennent d'Afrique de l'Ouest (Nigeria, Ghana surtout), choisies une par une pour
former une seule famille (lumière chaude du soir, gens pris sur le vif, aucun logo lisible). À refaire en priorité à
Dakar :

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

Le script applique à chaque photo le même traitement, pour qu'elles aient l'air prises par le même photographe :
recadrage 4:3 (sujet choisi automatiquement), 1 280 px de large, saturation un peu baissée, balance chaude, léger
contraste, léger adoucissement (rendu « cinéma » sous le voile, et fichier plus léger), JPEG progressif. Le **voile de
marque** (brun-orangé, plus dense en sombre) n'est pas dans le fichier : la page le pose sur chaque photo (classe
`ev-voile` d'`app/globals.css`).

## Poids servi

Next sert chaque photo en AVIF (sinon WebP) à la taille de la carte (`sizes`). Poids AVIF mesurés au réglage de Next
(qualité 75, soit AVIF 47) :

| Fichier | 384 px | 640 px | 750 px | 828 px |
| --- | --- | --- | --- | --- |
| `categorie-concert` | 4 Ko | 8 Ko | 10 Ko | 12 Ko |
| `categorie-festival` | 8 Ko | 16 Ko | 19 Ko | 22 Ko |
| `categorie-food` | 9 Ko | 19 Ko | 23 Ko | 27 Ko |
| `categorie-salle` | 15 Ko | 37 Ko | 47 Ko | 55 Ko |
| `organisateurs` | 10 Ko | 19 Ko | 23 Ko | 27 Ko |
| `porte-evenements` | 8 Ko | 17 Ko | 20 Ko | 23 Ko |
| `porte-restaurants` | 15 Ko | 33 Ko | 41 Ko | 46 Ko |
| `porte-salles` | 9 Ko | 20 Ko | 25 Ko | 28 Ko |

Les cartes-catégories et les petites portes sont servies à 640 px au plus : **40 Ko au plus par carte**. Seules la porte
« Événements » et le bandeau des organisateurs prennent toute la largeur du téléphone (750-828 px : 20 à 27 Ko).

## Image de partage de l'accueil (WhatsApp, réseaux)

`public/images/og-image.png` (1 200 × 630, 217 Ko, sous les ~300 Ko conseillés par WhatsApp) est **fabriquée** à partir
de `porte-evenements.jpg` (même crédit que ci-dessus) : photo à droite, voile de marque à gauche, logo, « Vos prochaines
sorties au Sénégal », « Payez avec Wave ou Orange Money » et une pastille orange. Pour la refaire après un changement de
photo :

```
node --import tsx scripts/og-accueil.tsx [public/accueil/<photo>.jpg]
```

Le script réécrit `public/images/og-image.png` (PNG à palette). L'aperçu de **chaque événement** (lien partagé d'une
fiche) est calculé par le serveur à partir de l'affiche de l'organisateur (`lib/og/event-preview.server.tsx`) : aucune
photo de ce dossier n'y entre.

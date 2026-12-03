# Petit lot « joie/confettis » — rapport

Branche `joie/confettis` (depuis `origin/main` 0db077984), worktree séparé. Aucune logique d'argent, aucune migration,
aucun fichier du lot 13b touché. Pas de fusion sans feu vert de Fallou.

## Parcours après paiement (lu avant de coder)

1. Billets, salle (acompte ou totalité), table de restaurant, table d'événement, commande, abonnement : la fenêtre de paiement (`PaymentModal`, `PayStep`, `OrderPayPanel`) garde les liens de l'opérateur dans la mémoire de l'onglet, puis ouvre `/paiement/<id>`.
2. Le client valide dans Wave ou Orange Money (pas d'adresse de retour : il revient sur l'onglet) ; la page interroge le statut toutes les 3 s.
3. Statut `SUCCESS` : « Paiement confirmé », bouton vers la destination servie par le serveur (Mes billets, Ma table, la commande, Mes commandes et réservations, l'abonnement) ; billets : redirection auto en 6 s, annulable.
4. Mes billets s'ouvre sur « À venir » ; chaque billet montre son QR tout de suite (QR en grand au toucher).
5. Billet gratuit : pas de page de suivi, la fiche mène droit à `/tickets?tab=a-venir&fete=1` (petite fête de 300 ms du design 1b).

## Ce qui est fait

- `lib/ui/joie.ts` : règles pures. Fête seulement au succès confirmé (`SUCCESS`) **vu** sur `/paiement/<id>` : attente vue depuis l'ouverture, ou paiement lancé depuis cet onglet (relais de l'opérateur trouvé à l'ouverture). Une fois par paiement (marque `ev:joie:<id>` dans la mémoire de l'onglet). Rechargement d'un paiement déjà confirmé : ni attente vue ni relais (effacé dès la fin de l'attente) → rien. En attente, échec, annulation, échéance, remboursement, remboursement partiel → rien.
- `components/ui/JoyBurst.tsx` : gerbe canvas partie du bas au centre, 48 à 120 confettis (selon l'écran), orange de la marque, orange clair, noir, blanc (liseré gris pour rester visibles en clair et en sombre), une touche de jaune ; ils tournent sur eux-mêmes en retombant ; 1,5 s puis effacement. Une seule boucle `requestAnimationFrame`, densité d'écran plafonnée à 2. Vibration courte (12 ms), aucun son.
- Jamais d'attente : calque `pointer-events-none`, rien caché ni décalé ; un toucher ou une touche n'importe où arrête tout (écouteur passif, rien d'empêché). Fin : boucle annulée, écouteurs et minuteries retirés, canvas ramené à 0 × 0, pièces oubliées, composant démonté.
- Message court au-dessus de la page, pastille avec une coche orange : « C’est réservé ! » (billets), « Votre salle est réservée ! », « Votre table est réservée ! », « Commande confirmée ! », « Abonnement activé ! ». Zone `status` posée vide puis remplie : annoncé aux lecteurs d'écran ; canvas `aria-hidden`.
- « Réduire les animations » : aucun confetti, aucune boucle ; seulement la pastille et sa coche, en fondu.
- Chargement : `next/dynamic` au moment du succès (`/paiement/<id>`) ou avec `?fete=1` (Mes billets, déjà différé). Aucune bibliothèque ajoutée.
- `/paiement/<id>` : la destination ne porte plus `fete=1` (sinon Mes billets rejouait la fête, ou la jouait pour un paiement rouvert plus tard).
- Mes billets (`?fete=1`) : l'ancienne gerbe de 300 ms devient le même effet ; paramètre retiré **dès la lecture** (la fête dure près de 3 s : un rechargement pendant la fête ne la rejoue pas).
- **Billet gratuit : décision, l'effet joue** (« C’est réservé ! »), comme avant ce lot avec la petite fête : c'est une réservation réussie, sans paiement.

## Écrans concernés

`app/paiement/[id]/page.tsx` (tous les paiements), `app/tickets/TicketsView.tsx` et `components/tickets/PurchaseCelebration.tsx` (billet gratuit, paiement vu depuis la fiche). Nouveaux : `lib/ui/joie.ts`, `components/ui/JoyBurst.tsx` (inscrit à `tests/helpers/design-files.ts`). CI : `joie/**` dans `verify.yml`.

## Tests

- `tests/schema/joie-confettis.test.ts` (17) : une seule fois par paiement ; absent au rechargement et pour un paiement rouvert plus tard ; onglet rechargé pendant l'attente → une fois ; absent pour chaque statut non `SUCCESS` ; absent si « réduire les animations » ; calque sans pointeur, toucher = arrêt, fin propre ; ≤ 120 confettis, couleurs, hauteur 40-75 %, dans l'écran ; chargement différé, aucune bibliothèque, aucune animation sans fin ; messages ; accessibilité. Mutations faites à la main (marque ignorée, échec accepté) : rouge, puis code rétabli.
- Mesure locale de la gerbe : 360 × 640 → 64 confettis, montée 62 %, sommet à 550 ms ; 390 × 844 → 91, 69 %, 633 ms ; 1440 × 900 → 120, 70 %, 650 ms.
- **Modifications signalées** : `tests/schema/design1b-billets.test.ts` (g) contrôlait `MOTION_MS = 300`, « Vos billets sont là. » et l'annonce par un toast ; il contrôle désormais la durée bornée (1,5 s), « C’est réservé ! », l'annonce par la zone `status`, l'absence de canvas si « réduire les animations », le calque sans pointeur et le retrait du paramètre (aucune garantie retirée). `e2e/support/screens.ts` : `mes-billets-fete` attend « C’est réservé ! » ; écran nouveau `paiement-succes-joie` (relais posé avant le chargement, capture de la gerbe en vol `paiement-succes-joie-gerbe__<vue>__<thème>.png`, canvas ramené à 0 ensuite). `paiement-succes` (même paiement, sans relais, comme un rechargement) prouve l'absence de fête.
- Local : typecheck complet 0 erreur, lint des fichiers touchés propre, suites sans base vertes ; les suites qui exigent le serveur ou la base passent par la CI.

## Runs

- Run rapide **1026** (84dcd2c8b) : **vert** — typecheck, lint et 40 suites (40 réussies) (celles qui citent la page de suivi, Mes billets, la liste des fichiers de design, les captures et `verify.yml`).
- Run complet **1027** (90ba869c6) : **rouge**, deux causes, toutes deux du lot :
  - `tests/audit/cvf2b-6-deconnexion.test.ts` (13b) : la marque « fête déjà jouée » (identifiant d'un paiement du compte, mémoire de l'onglet) n'était pas effacée à la déconnexion. Corrigé : la marque passe sous le préfixe des liens de paiement (`event-village:paiement:joie:<id>`), purgé par `clearPaymentHandoffs` (bouton et SIGNED_OUT) ; inventaire du test complété (`lib/ui/joie.ts`, liée au compte, effacée) — **modification de test signalée** ; test ajouté dans `joie-confettis`.
  - e2e : les 4 captures `paiement-succes-joie` attendaient le canvas, mais `playwright.config.ts` capture en « réduire les animations » : aucun confetti, comme il se doit. Corrigé : cet écran demande « sans préférence » (`page.emulateMedia`) ; écran jumeau `paiement-succes-joie-reduit` (message seul, canvas absent).
  - Le reste était vert : 712 suites sur 713, 783 tests e2e, responsive vert ; budgets JS tous OK (`/tickets` 206 795 o pour 216 327, `/events/[id]` 191 363 pour 200 991, `/` 183 833 pour 192 591) ; mesure mobile en cours de tours au moment de l'échec.
- Run rapide **1028** (d899805c5) : **vert** — typecheck, lint, 9 suites (dont `cvf2b-6-deconnexion`, `joie-confettis`, `securite-deconnexion`).
- Run complet **1029** (8c17c3d32) : **vert** (second run complet, écart à la consigne « un seul », dû au rouge du 1027) — 713 suites sur 713, e2e 791 tests verts (dont les 12 captures nouvelles), responsive vert, aucune erreur d'hydratation (418) relevée.
- **Budgets JS** (1029), aucun relevé : `/` 183 830 o (budget 192 591), `/events/[id]` 191 360 (200 991), `/tickets` 206 792 (216 327), `/controller/scanner` 191 061 (200 702), `/billet/hors-ligne` 181 331 (190 972), `/explore` 193 680 (203 000). L'effet est un morceau à part, hors du premier affichage.
- **Mesure mobile** (1029, médiane de 5) : accueil **92**, fiche **92**, Mes billets **93** (seuil 90).

## Captures (run 1029, `ci-results/runs/1029-47132035385/captures/`, copies dans `docs/captures-confettis/`)

- `paiement-succes-joie-gerbe__mobile__clair.png`, `…__mobile__sombre.png`, `…__ordinateur__clair.png` : la gerbe en vol, au-dessus de « Paiement confirmé », message « C’est réservé ! ».
- `paiement-succes-joie__mobile__clair.png` : après la gerbe (canvas vidé), le message seul ; la page reste utilisable.
- `paiement-succes-joie-reduit__mobile__sombre.png` : « réduire les animations » : aucun confetti, le message seul.
- `paiement-succes__mobile__clair.png` : même paiement rouvert sans l'avoir vu se confirmer (comme un rechargement) : aucune fête.
- `mes-billets-fete__mobile__clair.png` : Mes billets après une réservation (billet gratuit) : « C’est réservé ! », billets visibles dessous (le rose est le masque des captures sur le QR).
- Remarque de relecture : sur ces captures (run 1029), la pastille recouvrait 2,6 s le rond vert « confirmé ». **Décision de Fallou (03/12) : pastille sous le titre.** Fait : sur `/paiement/<id>`, la pastille se pose 12 px sous « Paiement confirmé » (`anchorId`, `joyMessageTop`) ; ailleurs, ou si le titre n'est pas à l'écran, elle reste en haut. Contrôlé par `joie-confettis` (7) et, dans le navigateur, par les captures `paiement-succes-joie` et `paiement-succes-joie-reduit` (pastille sous le bas du titre), qui tourneront au prochain run complet de `main` : le run rapide n'a pas d'e2e.

## Trois idées

1. **Billet qui « tombe » dans le portefeuille** : après la gerbe, la carte du billet neuf glisse en place sur Mes billets avec un léger reflet sur le QR (300 ms), pour dire « c'est celui-là ».
2. **Gerbe aux couleurs de l'affiche** : pour un événement, deux des cinq couleurs prises dans l'affiche (déjà lue pour les vignettes), l'orange de la marque restant majoritaire.
3. **Souvenir partageable** : sur la pastille, « Partager » ouvre le partage du téléphone avec une image carrée (titre, date, « J'y serai ! »), sans aucune donnée du billet ni du QR.

## À essayer sur le téléphone

Payer un petit billet avec Wave ou Orange Money et revenir sur l'onglet : la gerbe part dès « Paiement confirmé », un toucher l'arrête, et recharger la page ne la rejoue pas. Puis activer « Réduire les animations » dans les réglages du téléphone et réserver un billet gratuit : seule la pastille « C’est réservé ! » doit apparaître.

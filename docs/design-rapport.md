# Rapport design 2b — les écrans

Branche : `design/ecrans` · base : `main` `004472017a` (fusion squash de la 2a) · fusion : voir « Fusion ».

## Fusion

**Fusionnée en squash dans `main` le 14/12/2026, feu vert explicite de Fallou** après le run complet 1184 (`6daf30fc4d`). Le SHA de `main` est celui du commit qui porte ce rapport.

- Run 1184 : toutes les suites (argent comprises), construction, budgets JS, responsive et mesure mobile **verts** ; Accueil **94**, fiche **95**, Mes billets **93** [95 ; 96 ; 89 ; 87 ; 93] (cible 92 atteinte).
- Seul rouge : 1 capture e2e sur 795, `pilotage-apercu` (organisateur, téléphone, clair), axe `document-title` : défaut intermittent ancien de `main` (runs 1155 et 1174), sans lien avec ce lot ; non corrigé ici sur décision de Fallou, **noté pour l'audit final**.
- Conditions : aucune migration, aucun test supprimé, aucun budget JS relevé, aucun conflit (la branche contenait `main`), paiement en présentation seule (diff revérifié : `PaymentModal.tsx` seul).
- **Runs complets : 5 utilisés (1178, 1179, 1180, 1181, 1184) pour un budget de 3, le 5ᵉ autorisé par Fallou** ; runs rapides 1175, 1176, 1177, 1182, 1183 comptés à part.

**Budget : runs complets utilisés 4/3 à la date du run 1181 ; 5ᵉ autorisé par Fallou le 14/12** (relances de mesure seule `ci-perf: oui` et runs `ci-rapide:` comptés à part, voir l'historique).

Décision de Fallou après le run 1181 : paiement remis à la mise en page de `main` (seules restent les lignes d'opérateurs compactes et la ligne « Total à payer ») ; 5ᵉ run complet autorisé, fusion squash s'il est vert ; si la mesure de l'Accueil est le seul rouge avec une machine au haut de sa plage, relance de la mesure seule (deux au plus) ; Pilotage — Aperçu non corrigé dans ce lot, noté pour l'audit final.

### État au run 1181 (non fusionnée)

Deux conditions d'arrêt de la consigne de nuit étaient réunies :

1. **Run complet encore rouge après corrections** : run 1181 (`17788a2119`). Verts : toutes les suites (argent comprises), e2e, construction, budgets JS. Rouges :
   - responsive : seule la fenêtre de paiement `paiement-encadre` (pied fixe D7), textes qui se chevauchent de 320 à 1024 px, clair et sombre ; troisième run de suite sur ce même défaut (1179, 1180, 1181) ;
   - mesure mobile : Accueil médiane **89** [92 ; 89 ; 89 ; 89 ; 94] (seuil 90), page que la 2b ne touche pas, machine au haut de sa plage (indice 2 550 à 2 750) ; fiche 93 ; Mes billets **91** [92 ; 91 ; 92 ; 89 ; 90].
2. **Budget épuisé** : 4 runs complets lancés (1178, 1179, 1180, 1181) pour 3 prévus.

Cause probable du rouge paiement (corrigée au lot 6 par le retour à la mise en page de `main`) : le pied fixe contient un second cadre qui défile (conditions bornées à 34 dvh) ; le contrôle responsive compte comme chevauchement le texte caché par ce cadre et par le corps qui défile sous l'en-tête et le pied. Piste la moins risquée : remettre le geste et les conditions à leur place d'origine dans le formulaire (mise en page de `main`, verte au responsive) et ne garder de D7 que les lignes d'opérateurs compactes et la ligne « Total à payer ».

Condition paiement vérifiée par diff (voir plus bas) : présentation seule. Aucune migration, aucun test supprimé, la branche contient `main` (aucun conflit).

**Pour l'audit final** (non corrigé dans ce lot, décision de Fallou) : le run 1174 de `main` (fusion 2a, `004472017a`) est rouge sur deux captures `pilotage-apercu` (axe `document-title`) ; défaut intermittent ancien, déjà au run 1155 de `main` (fusion UX-A), sans lien avec le design.

## Ce que la 2b change

Périmètre visé : les 20 fiches de l'audit (`docs/design-examen.md`, partie B), les 4 ajouts de Fallou et la mesure de Mes billets. Les fondations (jetons, composants partagés) viennent de la 2a.

### Avancé dans ce lot

- **D2 / ajout « une seule barre fixe »** : la barre du bas disparaît sur les fiches événement, salle et table (`singleBarRoute` dans `AppLayout`) ; la barre d'achat de la fiche événement est collée au bas de l'écran (zone sûre comprise), la place réservée est réduite.
- **Ajout « plus de En direct décoratif »** : l'indicateur est retiré des surfaces client (Explorer, Mes billets, Notifications, fiche événement, offre de tables) ; il reste là où il pilote (espace partenaire, administration, équipe, planification).
- **D4 / ajout « Explorer raccourci »** : plus de titre ni de phrase d'introduction ; la recherche vient d'abord ; un bouton « Filtres » porte le nombre de filtres actifs ; une seule rangée de puces commence par « Quand ? » puis les catégories ; ville, tri et gratuit vivent dans la feuille de filtres ; le calendrier s'ouvre dans la feuille « Quand ? » ; un bouton flottant unique bascule Carte / Liste (la vue `?vue=calendrier` reste servie pour les anciens liens).
- **D5 (partiel)** : lien retour sobre de la fiche événement, aligné sur « Toutes les salles ».
- **D6 (partiel)** : Mes billets reçoit les leviers H2 (billets reçus chargés au premier moment libre, 1,5 s au plus tard ; lecture séparée du rendu, rendu chargé à l'ouverture de l'onglet), H3 (place des compteurs réservée dès le premier rendu) et H4 (en-tête d'une ligne) ; le plein écran du QR montre la date et le lieu.
- **D7 (réduit au lot 6)** : opérateurs en lignes compactes au logo officiel, sélection par bordure et coche ; ligne « Total à payer » avant les conditions quand le récapitulatif n'a pas déjà la sienne (le récapitulatif des billets l'a : pas de doublon). Le pied fixe (lots 1 à 5) est retiré : le geste et les conditions sont à leur place de `main` (barre sticky dans le formulaire), après trois runs rouges au responsive. **Présentation seulement.**
- **D9** : la rangée de jours des tables passe au `DayStrip` partagé, « Autre jour… » garde le champ natif habillé ; les créneaux disponibles sont en contour sobre, le choisi seul en orange plein.
- **D8 (partiel)** : le champ de date des salles utilise `DateField` (format français annoncé).
- **D13 (partiel)** : aperçu des notifications limité à deux lignes.
- **D15** : les offres d'abonnement sont empilées sous 1024 px (comparateur en grille au-dessus).
- **D17 (partiel)** : la galerie des établissements passe au `Gallery` partagé (plein écran et zoom compris).
- **D19** : couleur de lancement de l'application installée en neutre chaud unique ; marge de défilement des champs pour le clavier.

### Reste (documenté, non fait dans ce lot)

- D3 accueil (héros couverture, recherche en tête), D10 images des vitrines (CardImage généralisé), D11 finitions d'en-tête au-delà des cercles, D14 rangées d'actions restantes (tableau de bord partenaire, fiche plat), D16 étapes (création d'événement, inscription, campagnes), D18 les 42 `loading.tsx` restants, D20 listes terrain (livreur, page publique partenaire), KPI admin compacts, plus la part pro/admin de D8/D9/D13/D17 au-delà de ce qui est listé ci-dessus.

## Mes billets (cible ≥ 92)

- Run 1179 puis 1180 (runs complets 2b) : médiane **91** [88 ; 90 ; 95 ; 91 ; 94] puis **91** (TBT 389 puis 384 ms), LCP ≈ 1,0 s, CLS 0,0019 — seuil 90 tenu, cible 92 pas encore.
- Meilleure mesure antérieure du même travail : 91 (run 1164) ; le seuil est 90, la cible 92.
- Run 1184 (dernier run complet) : médiane **93** [95 ; 96 ; 89 ; 87 ; 93], TBT 222 à 530 ms, LCP ≈ 0,92 s, CLS 0 — **cible 92 atteinte** ; deux passages sous 90 montrent que la marge reste mince (piste ci-dessous si elle retombe).
- Hypothèses de l'audit appliquées : H2 (billets reçus hors du chemin critique), H3 (compteurs réservés), H4 (en-tête court). Le lot 3 pousse H2 plus loin (rendu de l'onglet « Reçus » en import dynamique).
- Piste suivante si le score reste sous 92 : réduire la surface hydratée de la coquille de `/tickets` (portefeuille et carte chargés au premier billet, synchro hors ligne au temps libre), mesurée par le découpage bootup de Lighthouse.

## Paiement (vérification de la condition de fusion)

`git diff origin/main..design/ecrans` sur `components/payment/**`, `app/paiement/**`, `lib/payments/**`, `app/api/**` (revérifié au lot 6) :

- un seul fichier touché : `components/payment/PaymentModal.tsx` ; `SwipeToPay.tsx` est revenu à l'état de `main` ;
- trois changements, tous d'affichage : (1) constante `OPERATOR_TILE` retirée (couleurs saturées des tuiles) ; (2) les deux opérateurs en lignes compactes (`flex flex-col`, bordure, logo `h-10 w-10`, coche à droite) au lieu de deux tuiles saturées — même `<input type="radio">`, même `onChange={() => selectOperator(op)}`, même `required` ; (3) une ligne « Total à payer » qui affiche `payableAmount` (chaîne déjà calculée, non modifiée), rendue seulement hors parcours billets et quand ce total est connu ;
- inchangés : `handleSubmit`, `onSubmit` du formulaire (`preventDefault()` seul), `<PaymentTerms>` (même place, mêmes props), `<SwipeToPay sticky …>` (même place, mêmes props, `onConfirm={handleSubmit}`), `payableAmount`, `payableValue`, `swipeBlockReason`, `useIdempotencyKey`, appels d'API, statuts, ordre des étapes (opérateur → numéro → récapitulatif → conditions → geste) ;
- aucun autre fichier de `components/payment`, `app/paiement`, `lib/payments` ou `app/api`.

## Conditions de fusion vérifiées

- **Aucune migration de base** : `git diff origin/main...design/ecrans -- supabase/migrations` vide.
- **Aucun budget JS relevé** : `js_budget=success` aux runs complets de la 2b ; aucun plafond modifié.
- **Aucun test retiré, aucun seuil baissé** : voir le tableau ci-dessous ; aucun fichier de test supprimé.

## Tests modifiés en 2b (ancienne → nouvelle valeur)

| Fichier | Ancienne règle | Nouvelle règle |
| --- | --- | --- |
| `tests/schema/design1b-fiche.test.ts` (barre d'achat) | `bottom-[calc(4rem+…)]` (au-dessus de la nav) | `bottom-0 … pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]` (seule barre fixe) |
| idem (place réservée) | `h-40 lg:hidden` | `h-24 lg:hidden` |
| idem (opérateurs) | `WAVE: 'bg-op-wave'`, `OPERATOR_TILE[op]`, tuiles saturées | `WAVE: { mark: 'W', tile: 'bg-op-wave text-on-op' }`, `<OperatorLogo operator={op}`, sélection `border-primary-text bg-primary-soft` |
| idem (frais / geste) | les frais s'écrivent avant `<SwipeToPay` | inchangé, plus l'ordre frais → `Total à payer` → `<PaymentTerms` → `<SwipeToPay` (exigence ajoutée) |
| `tests/schema/design1e-navigation.test.ts` (fiche) | barre d'achat à `bottom-[calc(4rem+…)]` | `bottom-0 z-30 …` + `{!singleBarRoute && <BottomNav` |
| `tests/schema/carte-b-ecrans.test.ts` (vues) | `<ViewTabs>`, `role="tablist" aria-label="Affichage des événements"`, flèches/Début/Fin, indicateur glissant | ni ViewTabs ni tablist ; bouton flottant `aria-pressed={mode === 'carte'}`, bascule `mode === 'liste' ? 'carte' : 'liste'`, calendrier dans `title="Quand ?"` |
| idem (rangée de filtres) | `aria-label="Date et prix"`, `CategoryChipsBar` avec `aria-label` | `role="group" aria-label="Date et prix"` et `role="group" aria-label="Catégorie"` (mêmes noms pour la mesure du toucher) |
| `tests/schema/design1b-catalogue.test.ts` (Explorer) | libellés `label: 'Liste'/'Carte'/'Calendrier'` de ViewTabs | textes `'Liste'`/`'Carte'` du bouton flottant, `title="Quand ?"`, mêmes imports dynamiques |
| `tests/parcours/uxb-ecrans.test.ts` (Explorer) | `grid-cols-1 gap-3 sm:max-w-xl sm:grid-cols-2` (menus empilés) | feuille `title="Filtres"` contenant `<Select label="Ville"` et `<Select label="Trier par"` |
| `tests/parcours/temps-reel-hook.test.ts` | `indicator: true` pour catalogue, page événement, Mes billets | `indicator: false` (surfaces client), abonnements toujours exigés ; commentaire de décision |
| `e2e/support/screens.ts` (Explorer) | H1 « Explorer les événements » attendu ; pastilles collantes ; hors-ligne capturé sur Explorer | rangée de catégories et « Quand ? » attendus ; capture renommée (même id) ; hors-ligne vérifié sur `/partner/team` (rôle organisateur), qui garde l'indicateur |
| `e2e/support/terrain.ts` (barre d'achat) | nav du bas présente, barre au-dessus d'elle, ≤ 72 px du bas | nav absente (hauteur 0), bas de la barre au bas de l'écran (± 2 px) |
| `e2e/carte-b.responsive.spec.ts` | onglets `Liste`/`Carte` (`aria-selected`), ancrage `[role=tablist]`, `[role=tabpanel]` | bouton flottant `Carte`/`Liste`, ancrage `section[aria-label="Recherche et filtres"]`, `region` « Liste des événements » |

Aucun autre test modifié. `tests/schema/glisser-payer-statique.test.ts`, modifié aux lots 1 à 5 pour le pied fixe, est revenu à l'état de `main` au lot 6.

## Captures avant / après

- Avant : `docs/design-captures-avant/` (24 captures, 390 px, clair et sombre).
- Après : captures de la CI dans les artefacts `ci-results` des runs de la branche (`.e2e-captures/captures/`, clair et sombre, 390/768/1024/1440 px), plus `docs/design-apercus/planche-apres.html` pour la direction.
- Vitrine : `/vitrine-design` (catalogue complet, clair et sombre).

## Ce qui reste côté pro/admin

Les écrans pro et admin gardent leur mise en page d'origine, à part les composants partagés et les corrections décidées (menu neutre, barre du bas pro avec Scanner, offres d'abonnement empilées). La liste des restants est dans « Reste » ci-dessus.

## Historique des runs de la 2b

- 1175 rapide : rouge (type du relais QR, `text-caption` d'Explorer, tests de design figés) → corrigé.
- 1176 rapide : rouge (text-caption dans un span) → corrigé.
- 1177 rapide : vert.
- 1178 complet : rouge (e2e : H1 d'Explorer, pastilles collantes, hors-ligne, barre d'achat, nom accessible du bouton Filtres ; responsive : onglets de vues ; perf Mes billets 89 ; suite temps réel) → corrigé.
- 1179 complet : rouge (e2e : nom accessible du bouton Filtres, H1 d'Explorer, ville dans la feuille ; responsive : barre glisser hors écran et chevauchements du pied de paiement ; tests : manifeste, dynamique des billets reçus, vues d'Explorer) ; **perf verte** : Mes billets 91 → correctifs lot 4.
- 1180 complet : rouge (responsive : région « Carte des événements » rendue deux fois, chevauchements du pied de paiement à 320 px ; suite recette-matrice : citations de `e2e/recette.spec.ts` décalées de +4) ; **e2e et perf verts** (Mes billets 91) → correctifs lot 5 → run 1181.
- 1181 complet (4ᵉ sur 3) : rouge (responsive : `paiement-encadre`, pied fixe, 3ᵉ fois ; perf : Accueil 89, machine au haut de sa plage) ; suites, e2e, budgets verts ; Mes billets 91 → arrêt, rapport poussé (`ce0a5782b0`, rapide), décision de Fallou.
- Lot 6 (`fc27926564`) : paiement remis à la mise en page de `main` ; run rapide 1183 vert.
- 1184 complet (5ᵉ, autorisé) : tout vert sauf la capture intermittente `pilotage-apercu` (défaut ancien de `main`) ; Mes billets 93 → fusion squash sur feu vert de Fallou.

# Passation design 2a / 2b

**État au 14/12/2026 : lots 2a et 2b fusionnés dans `main` (2b : run 1184, rapport `docs/design-rapport.md`). Ce document décrit l'état d'avant la fusion de la 2b ; ne pas suivre sa section 5 pour lire la CI (`git fetch` de `ci-results` remplit le disque : lire les fichiers bruts par HTTP).**

Document de reprise, à lire en premier si tu continues ce travail sans l'historique de la conversation. Il explique le lot 2a (fusionné), puis le lot 2b (en cours), l'état exact de la CI et ce qui reste à faire. Les rapports détaillés sont `docs/design-rapport-2a.md` (2a, fusionné) et `docs/design-rapport.md` (2b, en cours). L'audit d'origine est `docs/design-examen.md` (20 fiches D1 à D20, idées I1 à I10).

## 0. Dépôt, branches, postes de travail

- Dépôt : `fallouu-mn/event-village` (GitHub). Branche de référence : `main`.
- Dépôt principal : `C:\Users\DELL\Documents\event-village` (branche `main`, propre).
- Worktree de travail (un seul, à supprimer à la fin) : `C:\Users\DELL\Documents\event-village-design`, jonction `node_modules` vers le dépôt principal.
- `main` au moment de cette passation : **`004472017a`** (fusion squash du lot 2a).
- Branche 2b : **`design/ecrans`**, créée depuis `main` après la fusion 2a.
- Branche 2a : `design/finition`, pointe finale `c01ad80f5b` (fusionnée en squash, gardée pour l'historique des runs).

## 1. Contraintes durables données par Fallou

1. **Aucune construction locale, aucun Docker, aucune Supabase locale.** Tous les tests passent par GitHub Actions. Ne pas lancer `npm run build`, `next dev`, `supabase start` sur le poste. Le disque de Fallou est presque plein.
2. **Aucun test retiré, aucun seuil baissé, aucun budget JS relevé.** Quand un test fige une classe qu'une décision de design change, on met à jour le test vers la nouvelle règle et on liste chaque modification (ancienne valeur → nouvelle valeur) dans le rapport.
3. **Paiement : présentation seulement** pour la 2b tant que la modale D7 est concernée : même montant, mêmes appels d'API, mêmes statuts, même ordre d'étapes. Le diff de `components/payment/**`, `app/paiement/**`, `lib/payments/**` et `app/api/**` ne doit contenir que de l'affichage. Si un appel, un montant, un statut ou l'ordre change : ne pas fusionner.
4. **Fusion de la 2b** seulement si : run complet vert (suites d'argent comprises), aucune migration de base, aucun conflit avec `main` (un conflit uniquement de classes ou de styles peut être résolu, sinon arrêt), et la condition paiement ci-dessus. Si Mes billets reste sous 92 alors que tout le reste est vert, fusionner quand même, noter le score et la piste suivante dans le rapport.
5. **Arrêt immédiat sans fusion** si : un run complet reste rouge après corrections, budget épuisé, un test d'argent échoue, ou quelque chose oblige à sortir des règles. Dans ce cas : pousser la branche et écrire ce qui bloque dans le rapport.
6. Fusionner en **squash** dans `main` avec l'accord de Fallou (feu vert d'avance donné pour la nuit du 14/12 sous les conditions ci-dessus).

## 2. Lot 2a « fondations » (FUSIONNÉ) — `docs/design-rapport-2a.md`

Direction artistique appliquée : retenue (l'orange seulement pour l'action principale, une action évidente par écran), typographie d'abord (titre / sous-titre / texte / légende, chiffres `tabular-nums`), grille 4/8, neutres chauds, sombre profond non noir, contraste AA, mouvement 150–250 ms qui respecte « réduire les animations », chaque état fini. Identité gardée : logo, orange `#F05A1A`, Plus Jakarta Sans, clair et sombre.

Livré :

- **Jetons** chauds clair (`#FAF8F5` fond, `#FFFFFF` carte, `#E6DED2` bordure, texte `#44403C`/`#1C1917`) et sombre (`#171412`, `#221E1A`, `#292420`, filet `#3B342C`), échelle de rayons (lg 12, xl 16, 2xl 20, 3xl 24, 4xl 32, pilule), table de contraste régénérée (95 couples, 0 sous le seuil) dans `docs/design/direction.md` et `docs/design/jetons.css`, synchronisée avec `app/globals.css` (test `tests/schema/design-jetons.test.ts`).
- **Boutons** : famille resserrée `primary` / `secondary` / `ghost` / `danger` + `gradient` réservé à l'appel « Devenir partenaire » de l'accueil. `glass`, `dark`, `outline` retirés, 23 fichiers migrés, 7 anciens boutons dégradés passés en `primary` taille `lg`.
- **Composants partagés** créés ou refaits : `Spinner`, `CountBadge`, `Checkbox`, `RadioGroup`, `SegmentedControl`, `SearchField`, `ProgressBar`, `Stepper`, `CardImage`, `DateField`/`DayStrip`, `Gallery`, `Skeleton` (et squelettes publics alignés), `Switch`, `FilterChip` (coche Lucide), `Tabs.reserveCountSpace`, `BottomSheet` (transform seul).
- **Nettoyage** : ancien `StatusBadge` dormant retiré de `components/ui/Badge.tsx`.
- **Coquille** : barre du bas plate (client : Accueil · Explorer · Billets · Favoris · Portefeuille ; plus d'onglet Notifications, la cloche porte le compteur ; Scanner gardé dans les barres partenaire et contrôleur, décision de Fallou), menu du téléphone neutre chaud, boutons d'en-tête circulaires, `ThemeToggle` en pilule.
- **E-mail** : gabarit de marque refait (`lib/notifications/email-layout.ts`, logo PNG hébergé, pré-en-tête, texte sombre sur orange AA), couleurs orange des PDF billets/bons alignées (constantes seulement).
- **Vitrine** `/vitrine-design` refaite : catalogue complet des composants (preuve visuelle).
- **Mes billets** : leviers H2/H3/H4 de l'audit (billets reçus hors du chemin critique, place des compteurs réservée, en-tête d'une ligne).

## 3. Lot 2b « les écrans » (EN COURS) — `docs/design-rapport.md`

### Ce qui est déjà fait sur `design/ecrans`

- **Lot 1** (`58714c483d`, correctifs `96f2f491bd`, `5f95fb0015`) :
  - une seule barre fixe sur les fiches événement / salle / table : `singleBarRoute` dans `components/layout/AppLayout.tsx` masque `BottomNav` ; la barre d'achat de `components/event-page/EventTicketing.tsx` est en `bottom-0` avec zone sûre et place réservée `h-24` ;
  - « En direct » retiré des surfaces client décoratives (Explorer, Mes billets, Notifications, fiche événement, offre de tables), gardé là où il pilote (partenaire, admin, équipe, planification) ;
  - Explorer raccourci (D4 + ajout de Fallou) : plus de titre ni d'intro, recherche d'abord, bouton « Filtres » avec count des filtres actifs, rangée unique « Quand ? » puis catégories, ville/tri/gratuit dans la feuille, calendrier dans « Quand ? », bouton flottant Carte/Liste ; la vue `?vue=calendrier` reste servie pour les anciens liens ;
  - plein écran QR : date et lieu sous le titre (`components/tickets/QrFullscreen.tsx`, `TicketCard.tsx`) ;
  - lien retour sobre de la fiche événement (D5 partiel).
- **Lot 2** (`047a7ca7c4`) : D9 tables (`DayStrip` partagé, « Autre jour… », créneaux disponibles sobres et choisi seul en orange), D8 partiel (`DateField` des salles), D13 partiel (aperçu 2 lignes), D15 (offres d'abonnement empilées sous 1024 px).
- **Lot 3** (`aefe574d0c`) : Mes billets H2 poursuivi (lecture des billets reçus dans `components/tickets/incoming-read.ts`, rendu de l'onglet « Reçus » en import dynamique), vue calendrier gardée, captures e2e et contrôle responsive alignés.
- **Lot 4** (`bb79bf0f5d`) : H1 masqué d'Explorer, nom accessible du bouton Filtres calculé depuis le contenu, conditions bornées dans le pied de paiement (`max-h-[34dvh]` + défilement interne), manifeste PWA en `#FAF8F5`, test notif-interface aligné, recette e2e (ville dans la feuille).

### Mesure « Mes billets » (cible ≥ 92, seuil 90)

- Run 1178 : médiane 89 [87 ; 90 ; 89 ; 89 ; 87], TBT 438 ms.
- Run 1179 : médiane **91** [88 ; 90 ; 95 ; 91 ; 94], TBT 389 ms, LCP 979 ms, CLS 0,0019 ; accueil 93, fiche 91 → **perf verte**, seuil tenu, cible 92 pas encore.
- Piste suivante si besoin : réduire la surface hydratée de `/tickets` (portefeuille/carte au premier billet, synchro hors ligne au temps libre), mesurée par le découpage bootup de Lighthouse.

### État de la CI et du run en cours

- Dernier run complet : **1180** (`bb79bf0f5d`) : ROUGE pour responsive (région « Carte des événements » rendue deux fois, chevauchements du pied de paiement à 320 px) et une suite (recette-matrice : citations de `e2e/recette.spec.ts` décalées de +4) ; **e2e et perf verts** (Mes billets 91). Correctifs du lot 5 poussés ensuite → run complet suivant (voir `ci-results`).

### Historique utile des runs de la 2b

- 1175 rapide : rouge (type du relais QR, `text-caption` d'Explorer, tests de design figés) → corrigé.
- 1176 rapide : rouge (text-caption dans un span) → corrigé.
- 1177 rapide : vert.
- 1178 complet : rouge (e2e : H1 d'Explorer, pastilles collantes, hors-ligne, barre d'achat, nom accessible ; responsive : onglets de vues ; perf Mes billets 89 ; suite temps réel) → corrigé.
- 1179 complet : rouge (voir ci-dessus) → corrigé.
- 1180 complet : rouge (responsive + recette-matrice) ; e2e et perf verts → corrigé par le lot 5.
- 1181 complet : en cours.

## 4. Ce qui reste des 20 fiches (état par fiche)

| Fiche | État | Suite à faire |
| --- | --- | --- |
| D1 barre du bas | fait (2a) | rien |
| D2 une seule barre fixe | fait sur fiche événement/salle/table | pieds de feuille produit/commande à vérifier |
| D3 accueil héros + recherche en tête | à faire | `app/_accueil/HomeBanner.tsx`, `app/page.tsx` ; repli si LCP baisse |
| D4 Explorer résultats d'abord | fait | vérifier les captures |
| D5 fiche : affiche sans bandes, titre une fois | partiel (retour sobre) | cadre d'affiche plafonné, `object-cover` si paysage |
| D6 Mes billets | partiel (H2/H3/H4, QR date+lieu, 91) | pousser ≥ 92 si possible |
| D7 paiement pied fixe | fait (présentation) | vérifier la condition de fusion du paiement |
| D8 salles/prestataires cartes d'abord | partiel (DateField) | recherche compacte en rangée, feuille de filtres |
| D9 tables jour/heure | fait | captures |
| D10 images des vitrines | à faire | généraliser `CardImage`, `sizes` des 29 `<img>` bruts |
| D11 en-tête mobile | fait l'essentiel (cercles) | nom du logo sous 640 px si place |
| D12 menu mobile | fait (neutre chaud) | captures |
| D13 cloche | partiel (2 lignes) | icônes par sujet déjà présentes, vérifier le reste |
| D14 rangées d'actions | partiel (fiche plat) | tableau de bord partenaire, Mes billets |
| D15 pro/admin mobile | partiel (abonnement) | nav admin 4 + « Plus », KPI compactes |
| D16 étapes des parcours | à faire | `EventForm`, inscription client/partenaire, campagnes |
| D17 galeries | partiel (établissements) | salle, admin, page publique partenaire |
| D18 squelettes + un spinner | partiel (2a) | les 42 `loading.tsx` restants |
| D19 téléphone réel | fait (themeColor 2a, manifeste, scroll-margin) | vérifier `100dvh` du QR |
| D20 listes terrain | à faire | livreur, page publique partenaire, pied de fiche plat |

La part pro/admin non traitée est à lister dans le rapport 2b final.

## 5. La CI : comment lancer et lire les runs

- Workflow : `.github/workflows/verify.yml`. Déclenché à chaque poussée sur une branche.
- Modes par message de commit (ligne exacte) :
  - `ci-rapide: <suites de test séparées par des espaces>` : mode rapide, ne lance que typecheck/lint et les suites citées (≈ 3 minutes). Le nom de suite doit être un vrai chemin de test.
  - `ci-perf: oui` : mesure de performance mobile seule.
  - sans ligne spéciale : **run complet** (toutes les suites, build, budgets JS, e2e, responsive, perf) ≈ 50 minutes.
- Les résultats sont publiés dans la branche `ci-results` : `runs/<numéro>-<id>/` avec `run.txt` (résumé), `verify.log`, `test-logs/`, `perf/`, `responsive.log`, `captures/index.txt` (détail axe par capture)…
- Lecture : `git fetch origin ci-results` puis `git show origin/ci-results:runs/<...>/run.txt`.
- Suivi : `git ls-remote origin refs/heads/ci-results` (l'API GitHub non authentifiée est très limitée ; `gh` n'est pas installé, aucun jeton disponible).
- Le dépôt `ci-results` est gros : les `git fetch` peuvent prendre plusieurs minutes.

## 6. Procédure de fusion (2b)

1. Vérifier que `main` n'a pas bougé : `git -C C:\Users\DELL\Documents\event-village fetch origin` puis comparer `origin/main`.
2. Vérifier la condition paiement : `git diff origin/main..design/ecrans -- components/payment app/paiement lib/payments app/api` ne doit montrer que de l'affichage.
3. Vérifier : aucune migration (`supabase/migrations` vide dans le diff), aucun test supprimé (`git diff --diff-filter=D --name-only origin/main...design/ecrans -- tests e2e` vide), budgets JS verts dans le dernier run complet.
4. Squash : dans le dépôt principal (sur `main` propre), `git merge --squash origin/design/ecrans`, puis un message de commit complet, puis `git push origin main`.
5. Mettre à jour `docs/design-rapport.md` (section Fusion : SHA de `main`, run vert, conditions).
6. Supprimer le worktree à la toute fin : depuis le dépôt principal, `git worktree remove C:\Users\DELL\Documents\event-village-design` (la branche `design/ecrans` reste sur le serveur).

## 7. Pièges déjà rencontrés

- **PowerShell** coupe les scripts Python en ligne : écrire les petits scripts dans `C:\Users\DELL\AppData\Local\Temp\opencode\*.py` puis `python fichier.py`.
- Les logs de tests sont du TAP imbriqué : le sous-test en échec est **au-dessus** de la ligne `not ok` du parent.
- `git ls-tree runs/` trie en texte : `runs/999` arrive après `runs/1179` ; filtrer avec `runs/1\d\d\d-` ou parser les entiers.
- Une poussée pendant un run en cours l'annule (concurrency) : attendre la fin avant de pousser.
- Les mesures de perf dépendent de l'indice de puissance de la machine (voir `perf/lighthouse.txt`) : un indice au-delà de ~2600 rend les scores pessimistes même si le code n'a pas changé ; la plage officielle est 1000–3000.
- Un push échoue parfois avec un message PowerShell « NativeCommandError » alors qu'il a réussi : vérifier avec `git rev-parse --short HEAD` et `git ls-remote`.

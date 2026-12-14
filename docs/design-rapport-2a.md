# Rapport design 2a — fondations

Branche : `design/finition` · fusion : **squash dans `main`** si le run complet est vert (voir « Fusion » en tête après le dernier run).
Base : `main` `d7f8d5a3b9`.

## Fusion

Run complet **1166 vert** sur `eb3311a258` (build, budgets JS inchangés, e2e, responsive, perf mobile, 4 lots de tests dont les suites d'argent, `controle_lots` ok). Le rapport ci-dessous est un commit de documentation ajouté après ce run ; un run de contrôle du commit final est lancé avant la fusion en squash dans `main` (SHA de `main` après fusion : voir le message de livraison).

## Ce que la 2a change

Fondations seulement (aucune fiche refaite : c'est la 2b) :

- **Jetons** : neutres chauds en clair (`#FAF8F5` fond, `#FFFFFF` carte, `#E6DED2` bordure, texte `#44403C` / `#1C1917`) et sombre profond chaud (`#171412` fond, `#221E1A` carte, `#292420` bordure, filet `#3B342C`) ; échelle de rayons (lg 12, xl 16, 2xl 20, 3xl 24, 4xl 32, pilule). Table de contraste régénérée : 95 couples, 0 sous le seuil AA (`docs/design/direction.md`). Identité gardée : logo, orange `#F05A1A`, Plus Jakarta Sans, clair et sombre.
- **Boutons** : famille resserrée à `primary`, `secondary`, `ghost`, `danger` + `gradient` réservé à l'appel « Devenir partenaire » de l'accueil (`glass`, `dark`, `outline` retirés ; 23 fichiers migrés, 7 anciens boutons dégradés passés en `primary` taille `lg`).
- **Composants partagés créés ou refaits** : `Spinner`, `CountBadge`, `Checkbox`, `RadioGroup`, `SegmentedControl`, `SearchField`, `ProgressBar`, `Stepper`, `CardImage`, `DateField`/`DayStrip`, `Gallery`, `Skeleton` (et squelettes publics alignés), `Switch`, `FilterChip` (coche Lucide), `Tabs.reserveCountSpace`.
- **Nettoyage** : ancien `StatusBadge` dormant retiré de `Badge.tsx` (les libellés vivent dans `paymentStatusLabel` et `components/ui/StatusBadge.tsx`).
- **Coquille** : barre du bas plate pleine largeur (ordre client Accueil · Explorer · Billets · Favoris · Portefeuille ; plus d'onglet Notifications, la cloche porte seule le compteur) ; barres pro avec Scanner conservé chez le partenaire et le contrôleur ; menu du téléphone neutre chaud (orange seulement pour l'action) ; boutons circulaires d'en-tête ; `BottomSheet` en transform seul ; `ThemeToggle` en pilule.
- **E-mail** : gabarit `lib/notifications/email-layout.ts` refait (logo PNG hébergé, pré-en-tête, couleurs de marque, texte sombre sur orange, AA) ; couleurs orange des PDF billets et bons mis à jour (constantes seulement).
- **Vitrine** : `/vitrine-design` refaite, catalogue complet des composants (preuve visuelle de la 2a).
- **Docs** : `docs/design/direction.md`, `docs/design/jetons.css`, `design-system/event-village/MASTER.md` mis à jour.

## Conditions de fusion vérifiées

- **Run complet vert** : voir « Fusion ».
- **Aucune migration de base** : `git diff origin/main...design/finition -- supabase/migrations` est vide.
- **Aucun budget JS relevé** : `js_budget=success` aux runs complets 1160, 1162 et 1164 ; aucun plafond modifié dans le lot.
- **Aucun test retiré, aucun seuil baissé** : seules les modifications listées ci-dessous (toutes motivées par une décision de design) ; aucun test supprimé.
- **Paiement intact** : vérifié par diff (`be7fbc7a89..ca1932e5b7`) : seuls des attributs visuels (`variant`/`size`) changent dans `components/event-page/EventTicketing.tsx`, `components/events/EventTicketing.tsx`, `components/halls/client/HallBookingPanel.tsx`, `components/tables/client/{BookingPanel,TablePayButton,ReservationDetail}.tsx`, `components/event-tables/client/{TableConfirmed,TablesOffer}.tsx`, `components/orders/client/menu/CartPanel.tsx`, `app/partner/subscription/page.tsx` ; les PDF ne changent qu'en constantes de couleur (`lib/tickets/ticket-pdf.service.ts`, `lib/halls/voucher-pdf.ts`) ; `components/payment/**`, `app/paiement/**`, `lib/payments/**`, `app/api/**` : aucun changement. La modale de paiement (D7) sera revérifiée de la même façon en 2b.

## Tests modifiés (ancienne → nouvelle valeur)

| Fichier | Ancienne règle | Nouvelle règle |
| --- | --- | --- |
| `tests/schema/design1e-navigation.test.ts` (barre du bas) | `rounded-full bg-nav-bar p-1 shadow-lg` ; pastille `ev-nav-pill` orange glissante, 250 ms | barre plate `border-t border-border bg-nav-bar`, pas de pilule ni d'ombre |
| idem (`--nav-bar` sombre) | `--nav-bar: 0 0 0` (noir pur) | `--nav-bar: 34 30 26` (neutre chaud) |
| idem (onglet actif) | `active ? 'text-brand-vif-foreground'` (texte sombre sur pastille orange) | `active ? 'font-bold text-primary-text'` (orange foncé sur fond neutre) |
| idem (case) | `flex h-12 min-w-0 flex-1` (48 px) | `flex h-16 min-w-11 flex-col` (64 px, cible ≥ 44 px) + `flexGrow: label.length, flexShrink: 1, flexBasis: '2.75rem'` |
| idem (libellés) | `[overflow-wrap:anywhere]` | `whitespace-nowrap`, jamais `truncate` |
| idem (notifications) | onglet `Notifications` avec `count: unreadCount` dans la barre | plus d'onglet Notifications ; `Favoris` à sa place ; assertions `Scanner` dans les barres partenaire et contrôleur ; compteur seulement sur la cloche (`CountBadge`, `ev-count-pop`) |
| idem (barre d'achat fiche) | `bottom-[calc(3.5rem+max(0.5rem,env(safe-area-inset-bottom)))]` (nav 56 px) | `bottom-[calc(4rem+max(0.5rem,env(safe-area-inset-bottom)))]` (nav 72 px) |
| idem (menu du téléphone) | `bg-brand-vif`, entrées blanches 19 px gras | `bg-background` neutre, entrées `text-foreground-strong` 16 px semibold, page courante `bg-primary-soft text-primary-text` |
| idem (compteur de la cloche) | `key={countText} className="ev-count-pop …"` | `<CountBadge key={countText} count={unreadCount} />` |
| `tests/schema/design1b-fiche.test.ts` (barre d'achat) | `bottom-[calc(3.5rem+…)]` ; place réservée `h-36 min-[390px]:h-20` | `bottom-[calc(4rem+…)]` ; place réservée `h-40` |
| idem (grand bouton) | dégradé exigé dans la barre ET le panneau (`variant="gradient"`, panneau `hidden lg:inline-flex`) | aucun dégradé sur la fiche ; primaire plein `size="lg"` dans la barre et le panneau (panneau masqué sur téléphone) |
| `tests/schema/design1c-organisatrice.test.ts` | un `variant="gradient"` sur « Envoyer pour validation » | zéro dégradé ; `variant="primary" size="lg"` sur « Envoyer pour validation » |
| `tests/schema/design1e-orange.test.ts` (fond sombre) | `background` sombre `#0A0A0A` | `background` sombre `#171412` (neutre chaud, plus de noir pur) |
| `tests/schema/uxa-vocabulaire.test.ts` | onglet Notifications exigé, `count: unreadCount` dans la barre, `99+` dans `BottomNav` | onglet Notifications interdit, `Favoris` exigé, aucun compteur dans `BottomNav`, `99+` dans `CountBadge` (cloche) |
| `tests/schema/f3a-periode-libelles.test.ts` | `Badge.tsx` doit contenir `label = 'PAYÉ'` (StatusBadge partagé « inchangé ») | `Badge.tsx` ne contient plus l'ancien `StatusBadge` dormant ni `label = 'PAYÉ'` ; `paymentStatusLabel('SUCCESS').label === 'Payé'` |
| `tests/parcours/notif-modeles.test.ts` | aucune balise `<img>` dans le HTML d'un e-mail | seule image admise : le logo hébergé `/icon-192x192.png` ; le payload injecté `<img src=x onerror=…>` reste échappé |
| `tests/parcours/email-verification.test.ts` | `/<img/i` interdit | logo hébergé admis (retiré avant contrôle) ; toute autre image et `data:image` (QR) interdits |
| `tests/parcours/email-regle-envoi.test.ts` | `/<img|data:image/i` interdit | idem, hors logo hébergé |
| `tests/parcours/confirmation-achat.test.ts` | motifs interdits et `src=` sur le HTML brut | logo hébergé retiré avant les mêmes contrôles (tout autre `<img>`, `src=`, `url()` ou police distante reste un défaut) |
| `e2e/emails.spec.ts` | `images: document.querySelectorAll('img').length` et 0 image attendue ; toute requête réseau refusée | `images` = liste des `src` ; exactement `/icon-192x192.png` attendu, servi depuis `public/icon-192x192.png` (`route.fulfill`), toute autre requête toujours refusée |
| `tests/helpers/design-files.ts` | liste des fichiers migrés (doublon `app/vitrine-design/Vitrine.tsx` présent) | doublon retiré ; les 11 nouveaux composants partagés ajoutés à `MIGRATED_DESIGN_FILES` |

Aucun autre test modifié. `docs/recette-billetterie.md` ne change que des numéros de ligne cités (décalés par les insertions ci-dessus).

## Captures avant / après

- Avant : `docs/design-captures-avant/` (24 captures du site actuel, clair et sombre).
- Après : `docs/design-apercus/planche-apres.html` (planche de la direction) et les captures générées par la CI (`.e2e-captures/captures/`, clair et sombre, 390/768/1024/1440 px) disponibles dans les artefacts des runs ci-results.
- Vitrine de preuve : `/vitrine-design`.

## Mes billets

Non mesuré en 2a (la cible ≥ 92 est celle de la 2b). Le budget `/tickets` n'a jamais été relevé.

## Ce qui reste côté pro/admin

La 2a migre les fondations et les écrans visiteur/client ; les écrans pro et admin gardent leur mise en page d'origine (menu neutre et boutons partagés déjà appliqués) et seront finis en 2b au budget disponible, avec la liste des restants dans le rapport 2b.

## Historique des runs de la 2a

- 1158 rapide : rouge (typecheck, lint, tests de design) → corrigé.
- 1159 rapide : vert.
- 1160 complet : rouge (responsive : nav 72 px, onglets à 320 px, contraste du jour choisi, nœud ARIA de la vitrine, e-mails `<img>`).
- 1161 rapide : vert.
- 1162 complet : rouge (responsive + e-mails, mêmes familles).
- 1163 rapide : vert.
- 1164 complet : rouge (responsive : adm-comptes à 1024 px, débordement de 20 px).
- 1165 rapide : vert (responsive vert, correction adm-comptes confirmée).
- 1166 complet : voir « Fusion ».

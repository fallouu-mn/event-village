# Lot « Nettoyage et passation » — rapport (09/12/2026, branche `nettoyage/passation`)
- **Branches** : 72 fusionnées supprimées ; 33 non fusionnées gardées (preuves rouges, états des lieux, `legal/textes`), une phrase chacune dans `docs/nettoyage-passation-branches.md`.
- **Supprimé** (14 fichiers, 4 728 lignes, importés ou cités par rien : relevé des imports puis recherche du nom) : `agents/` (8), `scripts/generate-icons.js` (il réécrirait les icônes actuelles), `components/events/CategoryFilters.tsx`, `EventCancellationBanner.tsx`, `components/ui/Input.tsx`, `lib/realtime/types.ts` ; variables lues nulle part `PAYMENT_PROVIDER_NAME`, `SUPERADMIN_PHONE`. Gardés : `FeaturedEventCard`, `LiveBadge` (cités par une liste de test). Rapports laissés en place (liens et tests nombreux, aucun gain).
- **`.gitignore`** : `.env*` sauf les deux exemples, journaux, captures, réglages locaux d'éditeurs ; aucun fichier suivi devenu ignoré.
- **Secrets** : arbre actuel propre (seules les clés de démonstration du Supabase local). Historique : commit `7489bf333`, `tests/mtarget-sms.test.ts` (identifiants MTarget, secret du hook SMS ; retiré en `90fdcc214`) ; `7489bf333` `scratch/test-*.ts` et `cc72a6e52` `tests/exploit-before.ts` (mots de passe de comptes d'essai ; retirés en `38e742a19`). Aucun `.env` réel jamais commité. **Changer le mot de passe MTarget avant l'ouverture.**
- **Passation** : `docs/passation/01` à `06` et `README.md` ; `.env.example` complété (`NEXT_PUBLIC_MAP_TILE_URL_DARK`, `ADMIN_IDLE_TIMEOUT_MINUTES`, Stadia par défaut) ; test `lnet-passation` (liste du 01 = `.env.example`). SMS déjà isolé derrière `SmsAdapter` : documenté, rien changé. Constats : pas d'adresse de santé dédiée (`/api/features` en tient lieu) ; **aucune suppression de compte** dans l'application, exigée par Apple.
- **Petits restes** (migration `20270218000001_lnet_petits_restes.sql`) : C1 numéro de réservation (détail et calendrier de la salle) ; C2 lien `#justificatif` des avis « confirmée » et « solde payé » ; C3 `notification_outbox_claim` revérifie les rappels des favoris (non publié, commencé, billet acheté, plus de places : annulé) ; C4 `favorite_reminders_run` nomme la catégorie la plus basse ; C5 « Signaler cette page » sur `/p/<nom>` (sorte PARTNER : `content_report_permission`, `content_report_target_title`, `content_report_create`).
- **Resend 429** : avant, refus ordinaire (relances à 1, 5, 15, 60 min puis abandon : e-mail perdu si le quota du jour restait épuisé). Corrigé : `notification_outbox_mark` (ajouts seuls) remet l'e-mail en attente sans user de tentative, au délai de Retry-After ou à minuit UTC ; SMS, cloche et push partent sans attendre ; test sur base (6 refus, puis un seul envoi).
- **Registres** : `tests/helpers/recopies-declarees.ts` : `favorite_reminders_run` (ligne `data`), `content_report_permission` (2 entrées), `content_report_create` ; `REDEFINITIONS_ARGENT` : `notification_outbox_claim` ; tous dans `20270218000001_lnet_petits_restes.sql`. Manifeste à compléter au commit de fusion.
- **Tests modifiés (signalés)** : `notif-modeles` (liens attendus avec `#justificatif`), `llegala-statique` (lit la dernière migration qui pose les sortes de fiches). Aucun test retiré ni affaibli.
- **Runs** : rapide 1093 rouge (mon expression ignorait les espaces insécables des guillemets ; `notif-admin` 6.8 : ligne SYNC_LOG laissée par une suite précédente du même run, vert placé en tête) ; rapide 1094 vert (18 suites) ; complet : en cours.
**Le client doit fournir :**
1. Le domaine définitif (27 caractères au plus avec `https://`) et l'accès à ses DNS.
2. L'hébergeur choisi : nom, adresse, téléphone, pays.
3. Un projet Supabase à son nom (offre Pro, région Irlande) et un accès administrateur.
4. L'identité de l'exploitant : raison sociale, siège, e-mail, téléphone, RCCM ou NINEA, forme, capital, représentant légal, directeur de la publication.
5. La validation des textes légaux par le juriste.
6. Les clés SamirPay de production (et le secret de signature s'il est activé).
7. Le compte MTarget : identifiants (mot de passe changé), nom d'expéditeur, identifiant de service.
8. Un compte Resend (offre Pro), l'adresse d'expédition et l'adresse de support.
9. Un compte Stadia Maps couvrant l'usage commercial.
10. Les tarifs : abonnements, mise en avant, frais, barèmes du parrainage.
11. Les services à ouvrir dès l'ouverture (salles, tables, commandes).
12. La personne désignée comme premier super-administrateur (avec un e-mail vérifié).
13. Sa décision pour l'App Store : achat intégré ou non pour les abonnements et la mise en avant.

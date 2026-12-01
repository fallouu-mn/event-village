# Lot « Légal A » — textes légaux dans l'application

Branche `legal/integration` (depuis `main` 656d5e33c, textes de `legal/textes` de2e8446e repris), worktree
`event-village-legala`. **Non fusionnée, aucune migration appliquée.** Consigne : version révisée du 29/11/2026
(garde de mise en ligne (a) + (b), récépissé CDP facultatif, SamirPay agréé et autorisation CDP confirmés).

**État au 01/12 :** `main` f77d925b5 (poids 2) fusionné (aef057fbb). **Run complet 975 (deebcb905)** : 697 suites sur 697
vertes, contrôle responsive 0 défaut (220 pages × thèmes), construction et poids JavaScript dans les budgets ; mesure
mobile faussée (machine de la CI trop rapide, trois fois), **valide au run 983 : 93 / 94 / 91** (seuil 90). Deux rouges
e2e, connus et sans lien avec le lot : capture « pilotage — aperçu » (axe : page sans `<title>`, intermittente, déjà au
run 874) et recette acte 10 (une ligne de la file d'envoi devenue due entre le vidage et la vérification des invariants ;
cet acte était vert au run 937 du lot). **À décider par toi :** accepter ce run, ou relancer le job e2e (je ne peux pas
le faire). Historique : runs rapides 932 (rouge, D1, D2), 935, 936, 964, 970 verts ; run complet 937 (avant le poids 2 :
D4, D5) ; 945, 956, 957, 959 (contrôle responsive) ; essais 951 et 954 (`legal/essai-418`) ; run complet 967 (2 tests
figeant le balisage d'AppLayout, corrigés).

## À lire en premier

### Failles et défauts trouvés (test rouge, correctif)

| # | Constat | Gravité | Preuve rouge | Correctif |
|---|---|---|---|---|
| D1 | **Rétractation des salles jamais ouverte.** Le déclencheur qui pose l'échéance (`private.hall_reservation_retract_stamp`) lisait `slot`, colonne générée encore vide dans un déclencheur BEFORE INSERT : `retract_until` restait toujours vide, le droit de 7 jours ouvrables ne s'ouvrait jamais. Défaut créé par ce lot, jamais livré. | Élevée (argent du client) | run rapide 932, `llegala-remboursements` R2 | 3c6cbdde3 : début calculé par `hall_slot` depuis les dates |
| D2 | **Garde de mise en ligne en erreur.** `legal_launch_check` ajoutait un texte non typé à un tableau (`malformed array literal`) : dès qu'un champ manquait, la fonction échouait. `npm run verif:mise-en-ligne` aurait répondu « contrôle impossible » (code 2) au lieu de lister ce qui manque ; la page « Informations légales » n'aurait rien affiché. Défaut créé par ce lot. | Moyenne (la production restait refusée, mais sans dire pourquoi) | run rapide 932, `llegala-signalements-recus` S4 | 3c6cbdde3 : `array_append` |
| D3 | **Réservation gratuite cassée.** Exiger l'accord exprès à chaque appel de `/api/checkout` aurait refusé la réservation de billets gratuits de la fiche (elle n'envoie ni opérateur ni case). Trouvé en relisant l'e2e de la recette, avant tout run. | Élevée (parcours principal) | — (trouvé à la relecture) | ad57fafb5 : l'acceptation est exigée dès qu'un opérateur est donné (seul cas où un paiement peut être créé) ; test `llegala-acceptations` A2 |
| D4 | **Achat d'une table d'événement cassé (écran et API).** Le schéma de l'achat d'une table est strict (toute clé inconnue est refusée) : le champ `legal` ajouté par le lot faisait répondre « Choix de table illisible » à chaque achat. | Élevée (vente impossible) | run complet 937 (13 suites des tables, dont 6 d'audit) | b5b6f19d1 : `legal` retiré du corps transmis à l'achat, après son enregistrement |
| D5 | **Erreurs d'hydratation sur toutes les pages.** Passé à `AppLayout` (composant client), même masqué, le pied de page rendait fréquente l'erreur n° 418 de Next 15.5 : 53 et 50 erreurs aux runs 937 et 945, 0 sur `main`. Cause prouvée par deux runs d'essai (branche jetable `legal/essai-418`) : sans pied de page, 0 (run 951) ; rendu dans `<body>` hors des composants clients, 1, niveau résiduel connu de `main` (run 954). | Moyenne (pages qui se rechargent, contrôle bloquant) | runs 937, 945 ; essais 951, 954 | b5b6f19d1 puis 222bb8506 : pied de page rendu par `app/layout.tsx`, masqué par CSS (`data-ev-shell`) dans les espaces professionnels et les pages nues |

Aucune faille trouvée dans le code existant. Aucun montant d'argent n'est calculé ou écrit différemment : le seul chemin
d'argent touché est la rétractation, qui appelle la fonction de remboursement existante (`hall_cancel_apply`) à 100 %.

### Bloqué, à décider

- **G29 (images Unsplash) non fait.** Le test d'audit `tests/audit/cvcb-2-gardes.test.ts` (ligne 231) exige qu'Unsplash
  reste autorisé dans la politique des images ; les audits ne changent pas d'assertion. **À décider** : faire retirer
  Unsplash par un lot qui modifie aussi cet audit, au moment du lancement.

### Décisions appliquées (version révisée et Q1 à Q22)

| Décision | Où |
|---|---|
| Garde : production refusée si l'identité de l'exploitant (nom ou raison sociale, siège, email, téléphone, RCCM ou NINEA) est incomplète ou si « Textes validés par le juriste » n'est pas coché | `legal_launch_check`, `npm run verif:mise-en-ligne`, `docs/deploiement-projet-neuf.md` § 9 bis, tête de la page « Informations légales » |
| Récépissé CDP facultatif, jamais bloquant | réglage `legal.cdp_recepisse`, absent du contrôle (test statique T3 bis) |
| Juriste : seulement les changements imposés, listés | `docs/legal/changements-apres-relecture.md` (T1-T4, C1-C35, P1-P13, M1-M5) |
| SamirPay agréé, autorisation CDP : retirés de `a-verifier.md` | J2 et J16 marqués réglés |
| Q1 informations légales en réglages du super-administrateur, historisés, « [à compléter] » si vides | `legal_settings`, `legal_settings_history`, Administration > Informations légales |
| Q3 base dans l'Union européenne | `docs/deploiement-projet-neuf.md` § 2 (Irlande conseillée) |
| Q4 jamais de paiement avec un solde | opérateurs Wave et Orange Money seulement (test statique T8) |
| Q6 vente au nom et pour le compte du partenaire, vendeur affiché | encadré avant paiement et reçu |
| Q7 18 ans et plus | cases de l'inscription (client et partenaire), base `AGE_REQUIRED` |
| Q8 changement de ville = remboursement ; salles 7 jours ouvrables ; billets, tables, repas sans rétractation | `event_city_changed_since`, `hall_reservation_retract`, case d'accord exprès |
| Q9 15 jours, alerte à 10 jours | encadrés, textes, `refund_overdue_alert` (tâche de rapprochement) |
| Q13, Q14 offres et mise en avant masquées tant qu'elles ne sont pas livrées | blocs conditionnels des textes, réglages `afficher_abonnements`, `afficher_mise_en_avant` (non par défaut) |
| Q16 TVA | réglages `tva_assujettie` (non par défaut) et `tva_taux` (18) ; reçu |
| Q21 français seulement | aucun texte traduit |

Les autres décisions (Q2, Q5, Q10-Q12, Q15, Q17-Q20, Q22) sont dans les textes, sans écran nouveau : voir
`docs/legal/a-verifier.md`, partie C.

### Migrations (`20270115000001` à `20270115000006`, préfixe `_llegala_`, sans BEGIN ni COMMIT, rejouables)

| Fichier | Contenu |
|---|---|
| `…01_llegala_informations.sql` | `legal_settings` (clés `legal.*`), historique par déclencheur, `legal_setting_set` (super-administrateur actif seul), `legal_launch_check` |
| `…02_llegala_textes.sql` | `legal_documents` (versions figées, code LG001), `legal_current_version`, `legal_document_publish`, versions 1.0 des trois textes (contenu exact de `docs/legal`) |
| `…03_llegala_acceptations.sql` | `legal_acceptances` (version, date, canal, paiement ; ni modifiée ni supprimée, LG003), `legal_has_accepted_current`, `legal_acceptance_record`, `legal_acceptance_link_payment` |
| `…04_llegala_remboursements.sql` | journal `event_city_changes`, `event_city_changed_since`, recopies par ajout de `ticket_postponement_refund_open` et `private.event_table_postponement_window`, `business_days_shift`, `hall_reservations.retract_until`, `hall_retract_window`, `hall_reservation_retract`, `refund_overdue_alert` et type d'avis `ADMIN_REFUND_OVERDUE` |
| `…05_llegala_signalements.sql` | `content_reports`, permissions de modération, `content_report_create`, `content_report_handle`, avis `ADMIN_CONTENT_REPORTED` et `CONTENT_REPORT_RECEIVED` |
| `…06_llegala_recus.sql` | `payment_receipt` (lecture seule) |

Droits (test `tests/schema/migration-llegala-rejouable.test.ts`) : nouvelles fonctions publiques au rôle de service
seul ; fonctions `private` à aucun rôle de l'API ; sept tables fermées à la REST (RLS active, aucune règle).

### Registres du 13-0 et du 13-0 bis (`main` 7bc2b39dd fusionné dans la branche)

- **Recopies déclarées (`tests/helpers/recopies-declarees.ts`) : aucune entrée.** Les deux recopies
  (`public.ticket_postponement_refund_open` et `private.event_table_postponement_window`, dans
  `20270115000004_llegala_remboursements.sql`) partent de leur dernière définition (`20261201000005_l11c_remboursement.sql`)
  et gardent chaque ligne, dans le même ordre, en-tête compris ; elles ajoutent seulement un bloc
  `IF public.event_city_changed_since(…) THEN … END IF;`. Ce ne sont pas des fonctions d'argent (lecture seule, aucun
  écrivain appelé) : rien à inscrire à `REDEFINITIONS_ARGENT`.
- **Écritures d'argent (`tests/helpers/ecritures-argent.ts`) : aucune entrée.** Aucune migration du lot n'écrit dans une
  table d'argent ; aucune écriture TypeScript nouvelle ; aucun `EXECUTE` ; aucun DDL sur une table d'argent.
- **`TABLES_CLASSEES` (`tests/helpers/registres-gardes.ts`) : sept tables, toutes « pas d'argent »** (aucun montant,
  RLS active, fermées à anon et authenticated) :
  - `public.legal_settings` et `public.legal_settings_history` — `20270115000001_llegala_informations.sql` ;
  - `public.legal_documents` — `20270115000002_llegala_textes.sql` ;
  - `public.legal_acceptances` — `20270115000003_llegala_acceptations.sql` ;
  - `public.event_city_changes` et `public.refund_overdue_alerts` — `20270115000004_llegala_remboursements.sql` ;
  - `public.content_reports` — `20270115000005_llegala_signalements.sql`.
- **`APPELS_ECRIVAINS` : une entrée.** `public.hall_reservation_retract` (`20270115000004_llegala_remboursements.sql`)
  appelle `public.hall_cancel_apply` (migration `20261122000005_l10a_annulation.sql`, non recopiée) : la rétractation
  rembourse à 100 % par la fonction existante, avec les mêmes verrou et contrôles que l'annulation par le client.
- **Manifeste des migrations :** les six fichiers `20270115…_llegala_` sont au-dessus du plus grand horodatage du
  manifeste ; ils s'y ajoutent dans le commit de fusion dans `main` (règle 4), pas avant.

### Tests modifiés (aucune assertion d'audit changée ; `tests/audit/` et `tests/audit-auth/` inchangés)

| Fichier | Changement |
|---|---|
| `tests/helpers/legal.ts` (nouveau) | `LEGAL_OK` (version 1.0, accord exprès) et `withLegal` |
| `tests/parcours/paiement-helpers.ts`, `l10a-helpers.ts`, `l11a-helpers.ts`, `l11c-helpers.ts`, `l12a-helpers.ts` et 11 suites (finance-cibles, interrupteurs, l12b-commandes-client, l13c1-commissions, lot9bis-abonnement, notif-abonnement, paiement-retour-9ter, paiement-attente-lot7, paiement-controles, achat-serveur, email-optionnel) | champ `legal` ajouté aux corps de paiement ; case des conditions d'annulation des salles ; aucune assertion changée |
| `terrain-helpers.ts` (`registerSubmit`), `tests/security/helpers.ts`, 15 suites d'inscription partenaire, `validations-metier` | cases `acceptTerms` et `adult` ajoutées aux corps d'inscription |
| `tests/schema/f3b-ecrans.test.ts` | menu de l'administration : « Signalements » et « Informations légales » ajoutés aux listes attendues |
| `tests/parcours/notif-modeles.test.ts` | texte du doublon (retenue annoncée, G7) ; trois nouveaux types d'avis ; canal EMAIL des deux alertes de l'administration (règle G.49) |
| `tests/parcours/notif-outbox.test.ts` | registre attendu : les trois nouveaux types d'avis |
| `tests/parcours/compte-paiements.test.ts` | clés d'une ligne de Mes paiements : `has_receipt` (lien « Reçu ») |
| `tests/helpers/design-files.ts` | les 19 fichiers d'écran du lot, soumis aux règles du système de design |
| `docs/recette-billetterie.md` | 48 numéros de ligne recalés (lignes des tests décalées par les ajouts du lot) |
| `e2e/support/parcours.ts`, `fumee.spec.ts`, `recette.spec.ts`, `lot11cb`, `lot11cc`, `lot12b` | cases de l'encadré avant paiement et de l'inscription ; corps des achats directs avec `legal` |
| `tests/schema/f5-liens-avis.test.ts` | trois exceptions pour les nouveaux avis (pages de liste, sans fiche) |

### Fichiers partagés modifiés

`middleware.ts` (pages légales publiques), `.github/workflows/verify.yml` (branches `legal/**`), `package.json`
(`verif:mise-en-ligne`), `components/layout/AppLayout.tsx` et `app/layout.tsx` (pied de page commun),
`lib/notifications/catalog.ts` et `catalog-types.ts`, `lib/validations/auth.ts`, aides de test (ci-dessus), aides e2e
(`e2e/support/parcours.ts`, `responsive-pages.ts`).

## Écarts G corrigés, un par un

Tableau complet : `docs/legal/a-verifier.md`, « Statut des écarts après le lot Légal A ». Résumé :

- **Corrigés :** G1, G2, G3, G4, G5, G6, G7, G19, G20, G23, G28, G30.
- **Partiels :** G21 (frais du reste annoncés ; livraison « en route » et remboursement après remise : lot suivant),
  G25 (offres masquées dans les textes ; limites des offres : lot suivant).
- **Lot « Légal B » :** G8, G9, G10, G11, G12, G14, G16, G17, G18, G26, G27.
- **Ouverts :** G13, G15, G22, G24.
- **Bloqué :** G29 (voir plus haut).

Limites à connaître :
- la ligne « Reçu » de l'email de confirmation n'est pas un lien (le gabarit des emails n'en accepte pas) ;
- l'avis automatique et le changement programmé du préavis de 30 jours aux partenaires : lot 13a ;
- à la création d'une commande, l'acceptation n'est imposée que si l'écran l'envoie (tests d'audit cv12b) ; elle est
  toujours imposée au paiement ;
- à l'inscription d'un partenaire, un échec de l'enregistrement de l'acceptation est journalisé, sans bloquer (le compte
  est déjà créé à ce moment) ;
- jours fériés non décomptés dans les 7 jours ouvrables (lundi à samedi) ;
- la raison sociale et le NINEA du partenaire sont montrés à l'acheteur connecté avant paiement (décision Q6) ;
- le changement de ville est annoncé dans Mes billets et par l'avis, pas sur la fiche publique ;
- le refus `POSTPONEMENT_REFUND_CLOSED` ne parle pas de la ville.

## Écrans

| Écran | Adresse | Qui | Ce qui change |
|---|---|---|---|
| Conditions générales, Confidentialité, Mentions légales | `/conditions`, `/confidentialite`, `/mentions-legales` | tout le monde, sans compte | texte en vigueur avec les informations légales des réglages ; « L'essentiel en 6 points » en tête ; sommaire (collant sur ordinateur, repliable sur téléphone) ; recherche dans le texte ; impression ; version et date affichées |
| Versions publiées | `/…/versions`, `/…/versions/1.0` | tout le monde | liste des versions, texte archivé, téléchargement en `.txt` |
| Pied de page commun | toutes les pages hors espaces professionnels | tout le monde | Sortir, Services, Mon compte, Event Village ; liens Aide et contact, Conditions, Confidentialité, Mentions légales, Vendre mes billets. Rendu serveur, aucun module ajouté au premier chargement |
| Inscription client et partenaire | `/register`, `/partner/register` | nouveau compte | deux cases jamais cochées d'avance : « J'accepte les conditions générales » (lien), « J'ai 18 ans ou plus » |
| Encadré avant paiement | fenêtre de paiement des billets, tables d'un événement, salles, tables de restaurant ; panier et suivi d'une commande | client | ce qui est remboursé et quand ; délai de 15 jours ; vendeur (pour son compte) et frais d'Event Village ; case des conditions (une fois par version) ; case « Je comprends qu'il n'y a pas de droit de rétractation » (billets, tables d'un événement) |
| Reçu | `/recu/<paiement>`, liens dans Mes billets, Mes paiements, Mes commandes | acheteur seul | vendeur, Event Village, détail, total, moyen de paiement (2 derniers chiffres du numéro), numéro de commande, date, TVA si le réglage est activé ; bouton PDF |
| Ma réservation de salle | `/halls/reservations/<id>` | client | « Me rétracter » tant que le délai court (date limite affichée) ; remboursement de tout ce qui est payé |
| Mes billets | `/tickets` | client | « déplacé dans une autre ville » ouvre le même remboursement qu'un report |
| Signaler un contenu | lien « Signaler » des fiches d'événement, de salle, d'établissement et des plats ; `/signaler` | compte connecté | motif, détail, accusé de réception dans la cloche |
| Signalements | `/admin/signalements` | administrateurs qui modèrent cette sorte de fiche | files Nouveaux, Traités, Rejetés ; suite donnée avec une note |
| Informations légales | `/admin/informations-legales` | lecture : `settings.read` ; modification : super-administrateur | identité de l'exploitant, hébergeur, région de la base, TVA, affichage des offres, « Textes validés par le juriste » ; contrôle de mise en ligne en tête ; historique |
| Plats | fiche d'un plat | client | « Allergènes non indiqués : demandez au restaurant » quand rien n'est renseigné ; « Signaler ce plat » sur la ligne du prix ; image du plat en 16/9 (était 16/10) pour que la fiche tienne sans défiler à 390 px et à 1 440 px (e2e lot12b, lot12d) |

Aucun repère `[JURISTE …]` ni `[ÉCART …]` dans un texte public (test statique T2). Aucun mot technique à l'écran.

## Tests

| Suite | Ce qu'elle prouve |
|---|---|
| `tests/schema/llegala-statique.test.ts` (sans base) | textes en base = fichiers `docs/legal` à l'octet ; aucun repère juridique ; champs des textes = réglages ; blocs conditionnels ; rendu Markdown ; phrases exactes des encadrés par service ; SMS du changement de ville en un seul SMS au pire cas ; pied de page et pages publiques ; jamais de paiement avec un solde ; cœur de la garde de mise en ligne ; PDF du reçu ; motifs de signalement = base |
| `tests/schema/migration-llegala-rejouable.test.ts` | six migrations dans l'ordre, rejouées deux fois sans erreur, textes 1.0 intacts ; droits des fonctions et des tables |
| `tests/parcours/llegala-acceptations.test.ts` | inscription (cases exigées, acceptation enregistrée) ; paiement (409 TERMS_REQUIRED, 400 NO_WITHDRAWAL_REQUIRED, 409 VERSION_OUTDATED, rien chez l'opérateur, acceptation rattachée au paiement, une fois par version) ; panier gratuit ; nouvelle version (transaction annulée) ; LG001, LG003 ; salle ; tables illisibles par anon et authenticated |
| `tests/parcours/llegala-remboursements.test.ts` | changement de ville : droit ouvert, avis, remboursement total égal au paiement ; même ville réécrite : rien ; retour à la ville d'origine : droit refermé ; jours ouvrables ; rétractation dans le délai (règle stricte : 100 %), délai passé, date trop proche ; alerte à 10 jours, une seule, jamais pour un remboursement versé |
| `tests/parcours/llegala-signalements-recus.test.ts` | signalement (401, 404, 400, doublon, quota 429) ; traitement (403 sans le droit, note exigée, journal, une seule fois) ; reçu égal au paiement enregistré, autre compte 404, paiement non abouti 404, TVA, PDF ; garde de mise en ligne |

Runs : voir « État » en tête.

## Poids JavaScript et mesure mobile

Octets compressés du premier chargement (run 975), comparés à `main` après le poids 2 (run 962) :

| Page | `main` | Lot | Écart | Budget |
|---|---|---|---|---|
| Accueil `/` | 152 951 | 153 001 | +50 | 226 342 |
| Fiche `/events/[id]` | 161 349 | 161 400 | +51 | 233 316 |
| Mes billets `/tickets` | 176 869 | 177 013 | +144 | 250 417 |
| Explorer `/explore` | 163 629 | 163 679 | +50 | 235 712 |
| Scanner, billet hors ligne | 162 082, 151 681 | 162 132, 151 731 | +50 | dans le budget |

Le pied de page est rendu en HTML par le serveur (aucun module ajouté au premier chargement) ; l'écart de Mes billets vient
du lien « Reçu ». Budgets non relevés. Mesure mobile (run 983, médiane de 5 passages) : accueil 93, fiche 94, Mes billets
91 ; LCP, CLS et toucher dans les seuils.

**Erreurs d'hydratation résiduelles.** Après le correctif D5, 0 à 3 erreurs n° 418 par passage du contrôle responsive
(0 au run 975 ; 1 à 3 aux runs rapides 954 à 970), surtout sur des pages professionnelles où le pied de page est rendu
puis masqué. C'est le défaut de React embarqué par Next 15.5 (corrigé dans Next 16.4.6, lot « Next 16 ») ; le supprimer
tout à fait demanderait de lire l'adresse de la page dans la mise en page racine, ce qui rendrait toutes les pages
dynamiques (coût en vitesse) : non fait.

## Captures

Contrôle responsive (320 à 1 440 px ; captures à 360, 768 et 1 440 px, en clair et en sombre) des pages nouvelles :
conditions, confidentialité, mentions légales, versions, version 1.0, signalement, reçu, encadré avant paiement des
billets, informations légales et signalements de l'administration. Le pied de page est visible sur toutes les pages
publiques capturées. Encadré des tables d'un événement : `e2e/lot11cb.responsive.spec.ts` ; des commandes :
`e2e/lot12b.responsive.spec.ts`. Captures du run 975 (819 images) :
`https://github.com/fallouu-mn/event-village/tree/ci-results/runs/975-46609098062/captures` et
`…/captures-responsive`.

## Essais pour un non-développeur

Sur l'environnement de recette, une fois les migrations appliquées :

1. Sans être connecté, ouvrir `/conditions` : le texte s'affiche, avec « [à compléter] » là où une information légale
   manque. En bas de page : les liens Conditions, Confidentialité, Mentions légales.
2. Administration > Informations légales (super-administrateur) : en tête, « Mise en ligne refusée » et la liste de ce qui
   manque. Remplir la raison sociale, puis recharger `/mentions-legales` : elle y apparaît, et dans l'historique.
3. Créer un compte client : le bouton reste refusé tant que les deux cases ne sont pas cochées.
4. Acheter un billet payant : l'encadré dit « Remboursé si l'événement est annulé, reporté de plus de 24 h ou déplacé
   dans une autre ville » et donne le délai de 15 jours ; « Payer » reste grisé tant que la case « pas de droit de
   rétractation » n'est pas cochée. Au deuxième achat, la case des conditions ne revient pas, celle de la rétractation si.
5. Paiement réussi : Mes paiements > « Reçu » : vendeur, total, frais ; bouton « PDF ».
6. Réserver une salle à plus de deux semaines et payer l'acompte : Ma réservation affiche « Droit de rétractation »,
   « Jusqu'au …, vous pouvez annuler et être remboursé en entier » et le bouton « Me rétracter » : tout l'acompte est remboursé.
7. Avec le compte de l'organisateur, changer la ville d'un événement dont un client a un billet : le client reçoit l'avis
   « déplacé à … » et voit « Me faire rembourser » dans Mes billets.
8. Sur une fiche d'événement, « Signaler » : choisir un motif, envoyer ; l'administrateur le voit dans Signalements.
9. Sur un poste qui a le `.env.local` de production : `npm run verif:mise-en-ligne` répond « MISE EN LIGNE REFUSÉE » et la
   liste, tant que l'étape 2 n'est pas complète et que la case du juriste n'est pas cochée.

## Idées (classées, de la plus utile à la moins utile)

1. **Lien cliquable « Reçu » dans l'email** de confirmation : demande un gabarit d'email qui accepte un lien.
2. **Jours fériés** du Sénégal dans le calcul des 7 jours ouvrables (liste tenue par l'équipe).
3. **Bandeau sur la fiche publique** quand l'événement a changé de ville, avec la date du changement.
4. **Publication guidée d'une nouvelle version** des conditions depuis l'administration (aujourd'hui : fonction en base),
   avec l'avis aux comptes et le préavis de 30 jours aux partenaires (lot 13a).
5. **Export des acceptations** d'un compte (version, date, canal) pour un litige ou une demande d'accès.
6. **Signalement sans compte** depuis la fiche, avec un quota par adresse, pour les visiteurs.

## Ce qui reste pour le juriste

1. Relire **seulement** les passages de `docs/legal/changements-apres-relecture.md` (57 changements, chacun avec sa
   raison), puis faire cocher « Textes validés par le juriste » par le super-administrateur.
2. Confirmer le point de départ des 7 jours ouvrables (création de la réservation) et le choix « lundi à samedi, jours
   fériés non décomptés ».
3. Confirmer que montrer la raison sociale et le NINEA du partenaire à l'acheteur connecté, avant paiement et sur le
   reçu, suffit pour la vente « au nom et pour le compte » (Q6).
4. Dire si l'accusé de réception d'un signalement et la file de l'équipe suffisent pour la loi n° 2008-08, art. 3-5, ou
   s'il faut aussi publier une adresse email dédiée dans les mentions légales.
5. Les points de la partie A de `docs/legal/a-verifier.md` encore ouverts.

## Fusion du 01/12

Décision de Fallou : runs 975 et 987 acceptés, sans contre-vérification. `main` 5e256f771 (lot Next 16) fusionné dans
`legal/integration` sans conflit (e1fca6588) ; manifeste : six migrations `20270115000001` à `20270115000006`. Run rapide
992 vert (15 suites, responsive 0 défaut). Run complet 993 (0d5b3c1ce) : première tentative arrêtée au démarrage de
Supabase local du job « tests 1/4 » (« failed to start containers », aucune suite lancée) ; relancé par Fallou, entièrement
vert : 699/699 suites, e2e vert (les deux rouges connus du run 975 ont disparu), responsive 0 défaut, budgets JS tenus,
mesure mobile 91/94/91. Aucun rouge restant. Fusion dans `main` sans avance rapide : commit « Fusion du lot « Légal A » ».
Migrations à appliquer sur dev : voir la fin de `docs/legal-b-rapport.md` (liste complète, dans l'ordre).

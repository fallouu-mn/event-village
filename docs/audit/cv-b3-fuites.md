# Contre-vérification du lot B3 (fuites internes et nettoyage)

23/12/2026. Branche `securite/c1-fuites` à `139d4d35bc`, comparée à `main` à `b10ea09d90`. Lecteurs : Fallou, et la session du lot B3.
Lecture seule : rien de modifié, rien de commité, aucune migration appliquée, aucun run lancé (complets : 0, rapides : 0).

**Méthode.** Lecture de tout le diff. Les cinq fonctions redéfinies ont été comparées ligne à ligne à leur dernière version. Cinq
gardes statiques ont été relancées sur le poste : 123 tests, tous verts. Trois essais ont été faits hors du dépôt : les vraies
fonctions `order_admin_cancel`, `order_cancel`, `order_payer_cleanup` et `audit_logs_pseudonymize` dans un Postgres en mémoire
(tables réduites, clôture simplifiée), et la garde des règles sur les vraies migrations.

## Bloquants

Aucun.

## Importants

### I-1. Le nettoyage laisse le payeur dans les motifs longs, et la vérification dit « OK »

**À corriger avant d'appliquer les migrations** : une fois appliquée, `20270314000001_lb3_payeur.sql` ne se modifie plus.

**Preuve**

- L'ancien `order_admin_cancel` ajoute la mention après un motif de 300 caractères au plus (`20270310000003_ldroa_argent.sql:934-935`),
  puis appelle `order_cancel`, qui recoupe le tout à 300 (`20270310000003_ldroa_argent.sql:841`). La mention peut donc être coupée
  **dans `orders.cancel_reason` lui-même**, pas seulement dans l'historique.
- Le nettoyage ne cherche que la mention entière (`20270314000001_lb3_payeur.sql:350`, `:356`, `:363`, et de même pour les avis).
  Son commentaire suppose que seule la note de l'historique est coupée.
- La vérification cherche la même mention entière (`supabase/hotfix/2026-12-23-c1-fuites/03-verification.sql:31`, `:61`). Elle ne voit
  donc pas ces lignes.
- Le test pose un motif de 285 caractères, puis colle la mention entière avec un `UPDATE` (`tests/parcours/lb3-fuites.test.ts:139`,
  `:158`). « Annuler et rembourser » ne produisait jamais cet état.

**Scénario.** Avant le lot, l'équipe annule une commande avec un motif de 262 caractères ; l'écran en accepte 300. Résultat de l'essai
après le nettoyage :

| Motif saisi | Payeur | Fin du motif que lit encore le client |
|---|---|---|
| 253 | Établissement | propre |
| 254 | Établissement | `(remboursement à la charge de l’établissement` |
| 262 | Établissement | `(remboursement à la charge de l’établ` |
| 262 | Event Village | `(remboursement à la charge d’Event Vi` |
| 270 | les deux | `… à la charge de` ou `… à la charge d’` : le payeur se devine |
| 285 | les deux | `(remboursement` : ne dit plus qui paie, mais reste à l'écran |

Même reste dans l'historique, le texte de l'avis et sa copie. Le point 4 du script compte 0 ligne et dit OK. Sont touchés les motifs
de plus de 253 caractères (établissement) ou 256 (Event Village), pour une annulation par l'administration. Les décisions sur une
absence sont bien nettoyées. `refund_payer` est juste dans tous les cas.

**Savoir si la base est concernée** (lecture seule, dans l'éditeur SQL) :

```sql
SELECT count(*) FROM public.orders
 WHERE cancel_origin = 'EVENT_VILLAGE' AND length(cancel_reason) = 300 AND cancel_reason ~ ' \(remboursement[^()]*$';
```

**Correction proposée**, même si ce compte est 0 :

1. Dans `order_payer_cleanup`, traiter aussi la mention coupée. Pour un motif de 300 caractères exactement, prendre
   `f := substring(motif from ' \(remboursement[^()]*$')`. Retirer `f` si `starts_with(mention établissement, f)` ou
   `starts_with(mention Event Village, f)`. Essayé sur 122 cas (motifs de 240 à 300 caractères, deux payeurs) : aucun reste, et un
   texte propre à l'équipe comme « (remboursement promis au tel » n'est pas touché.
2. Faire de même pour l'historique et pour les avis : `content`, `metadata.reason`, `template_data.reason`.
3. Ajouter cette forme au point 4 du script de vérification.
4. Ajouter un cas au test avec l'état réel : `cancel_reason = left(motif || mention, 300)`, 262 caractères, deux payeurs.

### I-2. `orders.partner_fault` : à fermer avant le lancement, de préférence dans ce lot

**Preuve.** La colonne n'est pas dans la liste fermée (`20261228000001_l12d_schema.sql:182-185`) et `orders_read` donne sa ligne au
client. Aucun écran ni aucune route ne la lit.

**Scénario.** L'équipe coche « Faute de l'établissement ou de son livreur (notée dans son suivi) »
(`components/orders/admin/AdminOrderMoneyActions.tsx`). Le client lit `partner_fault = true` par la REST. Deux conséquences :

- il connaît un jugement interne sur l'établissement, qu'il peut lui opposer dans un litige ;
- **il devine le payeur.** Avant `20270310000003`, sans choix explicite, le payeur était déduit de cette colonne
  (`20261228000007_l12d_cv_correctifs.sql:46`) : pour ces lignes, elle donne la réponse exacte. Cela contourne F4.

**Correction proposée.** Dans `20270314000002_lb3_colonnes.sql` :
`REVOKE SELECT (commission_rate, partner_fault, code_hash) ON TABLE public.orders FROM PUBLIC, anon, authenticated;`.
À mettre à jour en même temps : l'extrait dans `DDL_ARGENT`, `FERMEES` (`lb3-colonnes-fermees`), `ORDERS_CLOSED`
(`migration-lot12d-rejouable`), le script de vérification, et `l12d-livreur-admin.test.ts:657`, qui lit `code_hash` en client.

**`orders.code_hash` : pas nécessaire pour le lancement, à fermer par la même ligne.** C'est un HMAC-SHA256 avec une clé secrète de 32
octets (`20261130000003_l12a_commandes_schema.sql:177`). Seul le client de la commande lit la ligne, et il voit déjà son code en
clair. Ni l'établissement ni le livreur ne la lisent en direct. L'empreinte ne permet donc rien ; la fermer est de l'hygiène, comme F7.

## Mineurs

**M-1. F6 reste servie à l'établissement par des routes.**
Preuve : `GET /api/partner/products` rend la ligne entière (`lib/products/product.service.ts:185`, `app/api/partner/products/route.ts:25-26`).
Les réponses de modification et de changement de statut aussi (`.select()` de `writeProduct` ;
`to_jsonb(v_new)`, `20261224000001_l12c_verification.sql:635`).
Scénario : une partenaire ouvre cette adresse et lit `regulated_checked_by`, l'identifiant de l'administrateur que F6 voulait cacher,
et `review_note`. C'est antérieur au lot, et la lecture directe est bien fermée. F11, elle, a été corrigée aussi dans sa route.
Correction : nommer les colonnes rendues. Aucun écran n'appelle la liste, et les écrans ne lisent que `id` et `review_state` dans les
réponses d'enregistrement.

**M-2. La garde des règles oblige à montrer une erreur, elle ne la refuse pas.**
Preuve : `checkRegles` compare la migration au registre (`tests/audit/lb3-regles-recopiees.test.ts`).
Scénario : l'auteur se trompe comme au lot B1, le test devient rouge et affiche les deux textes ; il les recopie au registre, le test
devient vert. C'est voulu, comme pour les fonctions, mais « se voit tout de suite » suppose que quelqu'un relise.
Correction : ajouter à `CLAUDE.md` § 1 bis que la contre-vérification relit chaque « avant / après », et que la raison nomme chaque
condition retirée.

**M-3. Un nom court qui est aussi un mot courant abîme les phrases du journal.**
Preuve : essai avec le nom « Par » : « Vu par Fal » devient « Vu [anonymisé] Fal ». Un quartier ou une enseigne de deux ou trois
lettres fait de même.
Portée : seulement les lignes du compte supprimé ; actions, montants, codes et valeurs `true`, `false`, `null` restent intacts.
Correction : aucune nécessaire. Le signaler au rapport du lot suffit.

## Conforme

1. **Nettoyage des commandes** (hors I-1)
   - Colonnes écrites sur `orders` : `refund_payer` (seulement si vide et si une somme a été rendue) et `cancel_reason`. Aucun montant,
     statut, paiement ni remboursement.
   - Les déclencheurs ne font que recalculer le même ancien état et changer `updated_at`, qu'aucune lecture de commande n'utilise.
     Aucun avis ne part.
   - Payeur et motif sont calculés sur la même ancienne ligne, dans une seule instruction : rien ne se perd. L'historique passe avant.
   - Les motifs d'un client ou d'un établissement sont exclus. Les avis de l'établissement ne sont pas touchés.
   - Rejouable : second passage sans effet. Le journal et `refunds.reason` gardent l'ancien texte.
2. **F4, nouvelles écritures**
   - Côté client, le payeur est absent de la lecture directe, de `order_view`, de l'historique et des avis (cloche, téléphone, e-mail,
     SMS : mêmes données, filtrées dans `order_notify`). Aucune route ne lui rend `refunds.reason`.
   - L'établissement l'a dans sa fiche et son avis ; l'administration, dans sa fiche et au journal.
3. **F5 à F11 et taux des commandes**
   - Les 18 colonnes sont fermées à `anon` et `authenticated`.
   - Les lectures des onze tables dans `app/` et `lib/` passent toutes par la clé du serveur, `select('*')` compris.
     `getServerClient` n'est appelé nulle part ; le navigateur ne fait que de l’authentification et du temps réel.
   - Aucune règle RLS ne dépend d'une colonne fermée. Les filtres du temps réel portent sur des colonnes ouvertes.
4. **Fonctions d'argent**
   - Les écarts avec la dernière version sont exactement ceux du rapport. Calculs, verrous, ordre des écritures et en-têtes identiques.
   - Registres complets, chaque entrée relue et citée au rapport. Aucun `EXECUTE`, aucun déclencheur nouveau.
5. **Migrations**
   - Ordre et noms corrects, au-dessus du manifeste. Droits et fonctions se rétablissent par une migration nouvelle ; seul le texte
     retiré des motifs ne se rétablit pas, et il reste au journal.
   - Le script compte bien 23 points. Il teste chaque colonne pour les deux rôles : une colonne rouverte, seule ou par un droit de table,
     donne ÉCHEC.
6. **Fenêtre entre migrations et fusion**
   - Nouveau code sur ancienne base : l'essai échoue avec « Fal » (`invalid input syntax for type json`). La suppression s'arrête, les
     ventes sont déjà fermées, et la relancer la termine. L'ordre « migrations d'abord » est donc nécessaire.
   - Ancien code sur nouvelle base : fonctionne. Seule l'information « Event Village paie » manque un moment à l'établissement, comme annoncé.
7. **Garde des règles.** Avec la vraie règle `ticket_categories_read_public` réécrite sans `sale_online` dans une migration neuve et non
   inscrite, elle signale un changement et montre la bonne dernière version (`20261106000001_lot8_canaux.sql`). Inscrite depuis une
   version ancienne : rouge aussi.
8. **Noms courts.** « Fal » et « Ba » sont effacés. `false`, `true`, `null`, « Falilou », « Bah », « VALIDE », `REFUND_BA` et les montants
   restent intacts. Le numéro est effacé aussi dans les lignes des autres comptes.
9. **Tests.** Aucun retiré, sauté ni affaibli : les valeurs changées suivent les décisions, et plusieurs sont plus strictes (égalité au
   lieu de « contient »). Les nouveaux ont leurs témoins. Seul défaut : l'état de départ du cas long (I-1).
10. **Périmètre.** Un seul écran changé, la fiche d'une commande côté établissement. Runs 1283 et 1284 verts d'après GitHub ; le commit
    suivant ne change que le rapport.

## Verdict

**Fusionnable après corrections** : I-1 avant d'appliquer les migrations, et I-2 dans la même passe. Les mineurs n'empêchent pas la fusion.

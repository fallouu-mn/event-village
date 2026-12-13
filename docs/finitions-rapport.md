# Lot « Finitions » — avis de lieux, réponses, bilan, catégories, effet du thème
Base `origin/main` (`e03b30461`), branche `lot/finitions`, worktree séparé ; aucun fichier du lot « Préparation de la production » touché (CSP, erreurs, layout, middleware).
1. Avis vérifiés des salles et établissements : réservation de salle payée et passée, table du client venu, commande remise ; un avis par source, 90 jours, 1–5 étoiles, 500 caractères, modération existante. Affichage sur la fiche (`/halls/<id>`, `/tables/<id>`) et la page publique du prestataire, prénom et initiale de l’auteur.
2. Réponse publique unique du prestataire par avis (événement ou lieu), corrigeable 48 h, auteur prévenu par cloche et push ; affichée sous l’avis.
3. Bilan de mise en avant dans « Mes mises en avant » : billets vendus et montant pendant la période, comparés à la même durée juste avant, sans promesse de cause.
4. Rangée de catégories sous le bandeau de l’accueil (depuis le catalogue déjà en cache 60 s : aucune lecture de plus), catégories vides absentes, défilement au doigt vers Explorer filtré.
5. Effet « Telegram » au changement de thème : cercle View Transitions depuis le bouton, seulement si l’appareil est assez puissant ; sinon le fondu actuel ; rien en mouvement réduit ; éclipse et premier affichage inchangés.
Migrations (à partir de 20270224000001, préfixe `_lfin_`) : `20270224000001_lfin_avis_schema.sql` — tables `public.venue_reviews` et `public.review_replies` (RLS fermée, service_role), types facultatifs `VENUE_REVIEW_INVITE` et `REVIEW_REPLY_RECEIVED` (sujet AFTER_EVENT, IN_APP et PUSH seulement).
`20270224000002_lfin_avis_fonctions.sql` — `venue_review_eligibility`, `venue_review_submit`, `venue_reviews_summary`, `review_replies_for`, `partner_reviews_inbox`, `review_reply_submit`, `review_reply_update` (48 h), `admin_venue_review_hide`, `admin_review_reply_hide`, `venue_review_invite_enqueue`.
`20270224000003_lfin_bilan_mise_en_avant.sql` — `promotion_sales_report` (lecture seule, même durée avant) ; aucune réécriture de fonction d’argent, aucun montant écrit.
Registres : `public.venue_reviews` et `public.review_replies` classées non-argent dans `tests/helpers/registres-gardes.ts` (fichier `20270224000001_lfin_avis_schema.sql`, ce rapport) — aucune autre entrée ; le manifeste suivra le commit de fusion.
Invitation après coup : à l’ouverture de la cloche, `venue_review_invite_enqueue` émet une fois par source honorée sans avis (clé stable) ; aucun SMS ni e-mail.
Idée 1 : réponse du prestataire signalée aussi par un compteur « avis sans réponse » sur le tableau de bord.
Idée 2 : bilan de mise en avant exportable en PDF pour l’organisateur.
Idée 3 : note moyenne des salles et établissements dans les cartes de recherche.
À essayer — 1 : terminez une réservation de table (venue), ouvrez-la, « Donner mon avis », puis répondez-y depuis « Avis clients » : le client reçoit la réponse.
À essayer — 2 : sur l’accueil, faites défiler la rangée de catégories et touchez « Concerts » : Explorer arrive filtré.
À essayer — 3 : touchez le bouton de thème : la nouvelle couleur s’étend en cercle depuis le bouton (désactivé en « réduire les animations »).
Tests : `tests/schema/lfin-finitions.test.ts` (catégories vides, thème, catalogue) et `tests/parcours/lfin-avis.test.ts` (refus, réponse 48 h, masquage, bilan au franc, invitation) ; runs 49069709778 (rapide), 49070879021 et 49075168645 (complets, budget épuisé : voir limite ci-dessous).
Limites : invitation à la prochaine ouverture de la cloche (idempotente) ; dernier complet rouge sur G.50 (corrigé après, exception signalée) et un doublon de champ de recherche à Explorer en e2e recette (code inchangé, vert au run précédent) — le run de fusion tranchera, pas de fusion sans feu vert.

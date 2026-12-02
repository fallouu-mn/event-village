# Lot « salles/justificatif » — rapport

Branche `salles/justificatif` (depuis `origin/main` 0b8918865), worktree séparé. Aucune migration, manifeste inchangé,
aucune écriture en base, aucune logique d'argent modifiée. Registres de `CLAUDE.md` : aucune entrée (aucune écriture
d'argent, aucune recopie de fonction, aucune table, aucun `EXECUTE`, aucune écriture TypeScript nouvelle ; les deux
lectures de `payments` et `cashouts` sont des `select`).

## Ce qui est fait

1. **Justificatif de réservation de salle (PDF)** — `GET /api/halls/reservations/[id]/pdf`
   (`app/api/halls/reservations/[id]/pdf/route.ts`), contenu et dessin dans `lib/halls/voucher-pdf.ts`, assemblage du
   PDF dans `lib/pdf/pdf-document.ts`, lecture dans `hallVoucherSource` (`lib/halls/queries.ts`).
   - Contenu : salle et adresse, date et horaire, durée, client en prénom et initiale, numéro de réservation, montant
     total, déjà payé (« Acompte payé » tant que seul l'acompte l'est, mot de l'application), reste à payer et date
     limite, règle d'annulation en une phrase, « Ce document n'est pas un billet d'entrée ». Aucun code d'accès.
   - Nombre de personnes : **jamais écrit**, car une réservation de salle ne l'enregistre pas (rien plutôt que faux).
   - Annulée ou non payée à temps : cadre épais en tête (« RÉSERVATION ANNULÉE »), date, remboursements versés ou en
     cours ; plus de « reste à payer ».
   - Numéro de réservation : 8 premiers caractères de l'identifiant (`3F2A-91C0`), aussi affiché sur la page.
   - Accès : client de la réservation ou administrateur ; autre compte, partenaire de la salle, réservation inconnue :
     404 « Réservation introuvable » (même règle que le détail) ; sans session : 401.
   - Style du billet : A4, carte blanche, bande corail, Helvetica ; texte foncé sur blanc (impression en noir et blanc) ;
     logo « Bras levés » dessiné en vecteurs. Fichier `Justificatif-salle-<nom>-<date>.pdf`.
   - Bouton « Télécharger mon justificatif » (secondaire, icône, chargement, erreur avec « Réessayer ») sur la page de la
     réservation, dès qu'un paiement a été reçu.
2. **Liens vers le reçu** sur la page de la réservation : « Reçu de l'acompte », « Reçu du solde », « Reçu du paiement »,
   vers `/recu/<paiement>`, pour les seuls paiements aboutis (mêmes statuts que `payment_receipt` en base).
3. **Rien plutôt que faux** : `app/api/tickets/route.ts` (plus de date du jour, « 20:00 », « Dakar, Sénégal »,
   « Catégorie inconnue » ; `lib/tickets/ticket-display.ts`), `components/tickets/TicketCard.tsx` (plus de « Fosse
   générale » par défaut, valeur vide non affichée), `lib/events/map-data.ts` (plus de « Dakar, Sénégal » ni « DAKAR » :
   un événement sans ville n'est plus trouvé par le filtre ou la recherche « Dakar »).
- Point 5 : aucun mot technique à l'écran.

Tests : `tests/schema/salles-justificatif-pur.test.ts` (20 tests, sans base, verts en local) et
`tests/parcours/salles-justificatif.test.ts` (base locale : accès croisé, administrateur, reçus, lecture seule,
annulation). Aucun test retiré ni affaibli.

## Point 4 — saisie manuelle du numéro au scanner

**Oui.** Mode « Saisie manuelle » du scanner (`app/controller/scanner/page.tsx`, `components/scan/ManualEntryForm.tsx`) :
« Vérifier » (`POST /api/controller/scan/lookup`, lecture seule), puis « Pièce conforme, valider l'entrée »
(`POST /api/controller/scan` avec `manualTicketNumber` et `identityVerified`), dans le périmètre réglé par
`access.manual_entry_scope`. Indisponible hors ligne.

## Runs

- Rapide **1015** (c640c69d3) vert : typecheck, lint, 46 suites sur 46 (les deux nouvelles, gardes du lot 13-0, suites
  des salles, de Mes billets, de la carte, des tables et des reçus).
- Complet **1016** (fdcb67dc7) entièrement vert : qualité, tests 4/4, e2e, responsive. Budgets JS : 6 routes sur 6 « OK »,
  jamais relevés (`/` 183 566 o, `/tickets` 206 518 o, `/explore` 193 416 o, gzip). Mesure mobile (médianes de 5) :
  accueil 92, fiche 93, Mes billets 90 ; CLS 0,000. Aucune erreur 418.

## Trois idées

1. Afficher le même numéro de réservation sur l'écran de la salle (partenaire), pour qu'elle retrouve le client qui
   présente son justificatif.
2. « Ajouter à mon agenda » sur la réservation de salle, comme sur le billet.
3. Lien « Télécharger mon justificatif » dans l'avis « Réservation de salle confirmée » et « Solde payé » (vers la page,
   sans pièce jointe).

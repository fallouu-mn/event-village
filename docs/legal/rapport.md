# Rapport : rédaction des textes légaux (29/11/2026)

Branche `legal/textes`, partie de `main` à `656d5e33c`. **Textes seulement** : aucun code, aucune migration, aucun test,
aucune construction, aucun run de CI. Le code a été lu sans rien modifier ; `.env.local` et `.private/` n'ont pas été
ouverts.

## Ce qui est livré

| Fichier | Contenu | Lecteur |
|---|---|---|
| `conditions-generales.md` | Conditions générales d'utilisation et de vente : partie commune, clients (billets, tables d'un événement, salles, tables de restaurant, repas), partenaires (organisateurs, salles, restaurants, livreurs, contrôleurs, argent), parrainage, essai, abonnements et mise en avant. | Public, après relecture |
| `confidentialite.md` | Politique de confidentialité, avec la partie cookies et stockage de l'appareil. | Public, après relecture |
| `mentions-legales.md` | Mentions légales. | Public, après relecture |
| `a-verifier.md` | 26 points de droit (J1-J26), 30 écarts de l'application (G1-G30), 22 questions au client (Q1-Q22), annexe des preuves dans le code, sources. | Juriste et client |

Chaque document public commence par « L'essentiel en 6 points ». Les informations de la société restent entre
crochets. Les repères [JURISTE Jn] et [ÉCART Gn] marquent les phrases à trancher ou à ne pas publier avant correction.

## Méthode

- **Droit** : deux recherches sur les sources officielles (CDP, Journal officiel via vie-publique.sn, BCEAO, WIPO Lex,
  Union africaine). Chaque obligation citée porte son article et sa source ; un texte non lu est marqué comme tel
  (J26). Le site jo.gouv.sn était injoignable : seuls la loi n° 2021-25 et le décret n° 2008-721 ont été lus au JO.
- **Code** : cinq relevés (billets et tables d'un événement ; salles, repas et livreurs ; argent, parrainage et offres ;
  comptes, conservation et suppression ; avis, prestataires et stockage). Chaque règle écrite dans les textes est
  rattachée à un fichier ou à une fonction SQL en vigueur (annexe, partie D de `a-verifier.md`). Les règles d'argent les
  plus engageantes ont été relues une seconde fois dans le code.

## Les écarts, par priorité

- **Avant d'encaisser de l'argent** (14, dont 3 seulement si salles ou repas ouvrent) : G1 pages légales absentes, G2
  aucune acceptation enregistrée, G3 case de la salle non gardée, G4 conditions de remboursement non affichées avant
  le paiement, G5 ni facture ni identité légale, G6 aucun délai de remboursement, G12 purges dépendantes d'un script
  manuel, G16 avis facultatifs activés par défaut, G19 âge non demandé, G20 allergènes, G21 commandes, G28 aucun
  signalement de contenu, G29 images de démonstration, G30 région et hébergeur non documentés.
- **Avant de publier la phrase concernée** (7) : G7, G8 (l'anonymisation réécrit l'ancien profil en clair dans le
  journal), G9, G11 (durées de conservation non appliquées), G13, G23, G24.
- **Ensuite** (8) : G10, G14, G15, G17, G18, G22, G26, G27. **Avant toute vente d'offre** (1) : G25.

## Limites

- Les textes décrivent `main`. Les migrations des lots 12e-1 et 13c-1 n'étaient pas encore appliquées sur la base de
  démonstration le 29/11.
- Les montants et délais sont les valeurs par défaut ; le super-administrateur peut les changer (Q12, J7).
- La région de la base de données (Irlande selon le client), l'hébergeur, le pays de chaque prestataire et l'agrément
  de SamirPay n'ont pas pu être vérifiés dans le dépôt (Q2 à Q4).
- Les pages seront créées au lot Accueil A, à partir des textes validés.

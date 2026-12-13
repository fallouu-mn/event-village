# Changements après la relecture du juriste

Le juriste a validé les textes de la branche `legal/textes` (commit `de2e8446e`). Ce document liste **tous** les
changements faits ensuite, un par un, pour que la relecture porte sur ces seuls passages. Chacun découle d'une décision
du chef de projet du 29/11/2026 (questions Q1 à Q22 de `a-verifier.md`) ou d'une confirmation du client.

## Changements communs aux trois textes

| N° | Avant | Après | Pourquoi |
|---|---|---|---|
| T1 | Encadré de tête « Brouillon du 29/11/2026, pour relecture… » et légende des repères | Supprimé. La version et sa date sont affichées par la page, au-dessus du texte. | Texte public |
| T2 | Repères [JURISTE Jn] et [ÉCART Gn] dans le texte | Retirés du texte public. Les points encore ouverts restent dans `a-verifier.md`. | Consigne : aucun repère dans le texte public |
| T3 | [NOM EXACT DE LA SOCIÉTÉ], [FORME], [CAPITAL], [ADRESSE DU SIÈGE], [RCCM], [NINEA], [NOM DU REPRÉSENTANT LÉGAL], [EMAIL DE CONTACT], [TÉLÉPHONE], [HÉBERGEUR], [NUMÉRO DE DÉCLARATION CDP] | Champs lus dans les réglages « Informations légales » du super-administrateur, écrits `{{raison_sociale}}`, `{{email}}`, etc. Un champ vide s'affiche « [à compléter] » en démonstration ; la mise en ligne est refusée tant que l'identité de l'exploitant n'est pas complète. | Q1, Q2, Q5, Q20 |
| T4 | [DATE DE PUBLICATION] et « Les versions précédentes sont disponibles sur demande au support » | Date et numéro de version affichés par la page ; chaque version publiée reste consultable et téléchargeable (page « Versions »). | Consigne, point 1 |

## Conditions générales (`conditions-generales.md`)

| N° | Où | Avant | Après | Pourquoi |
|---|---|---|---|---|
| C1 | L'essentiel, point 3 | « …s'il est reporté de plus de 24 heures. » | « …s'il est reporté de plus de 24 heures ou déplacé dans une autre ville. » | Q8 |
| C2 | L'essentiel, point 4 | « …revient toujours sur le compte Wave ou Orange Money qui a payé. » | « …qui a payé, au plus tard 15 jours après la décision de rembourser. » | Q9 |
| C3 | 1.2 | « Vous acceptez ces conditions en créant votre compte, et de nouveau avant chaque paiement. » | « Vous acceptez ces conditions en créant votre compte. Quand une nouvelle version paraît, nous vous demandons de l'accepter avant votre paiement suivant. Nous gardons la version acceptée, sa date, et le moment où vous l'avez acceptée : inscription ou paiement. » | Consigne, point 4 (case une fois par version) |
| C4 | 1.3 | — | Ajout : « Nous vendons en notre nom nos frais de service, nos abonnements et nos mises en avant. » et « Avant de payer, et sur votre reçu, vous voyez qui vend : le nom du partenaire et, s'ils sont connus, sa raison sociale et son NINEA. » | Q6 |
| C5 | 1.4 | « Billetterie : ouverte. Tables d'un événement, salles…, commandes de repas : ces services s'ouvrent séparément… » | Liste des cinq services proposés ; « Un service peut être momentanément indisponible. Il n'apparaît alors pas dans l'application. » | Q18 |
| C6 | 1.5 | « Toute personne de 18 ans ou plus. Un mineur passe par un parent ou un tuteur. » | Ajout : « Vous le confirmez en cochant une case à l'inscription. » | Q7 |
| C7 | 1.6 | « …par notre prestataire de paiement SamirPay. … Les prix sont en francs CFA. » | « …SamirPay, établissement agréé par la BCEAO. … Les prix sont en francs CFA, toutes taxes comprises. » | Confirmation du client (agrément) ; Q16 |
| C8 | 1.6, « Le prix » | Trois puces (prix, frais, total) | Quatrième puce : « qui vend, et les règles d'annulation et de remboursement de ce que vous achetez ». | Q6, consigne point 5 |
| C9 | 1.6, paiement en double | — | Ajout : « Vous en êtes prévenu au moment du paiement en double. » | G7 |
| C10 | 1.6, justificatifs | « Vos achats sont dans « Mes billets » et dans l'historique de vos paiements. » | « Pour chaque paiement, un reçu est disponible dans l'application, à l'écran et en PDF. Il indique qui vend, le détail, les frais de service, le total, le moyen de paiement, le numéro de commande et la date. » | Consigne point 6 (G5) |
| C11 | 1.7, point 4 | « au plus tard [15] jours » | « au plus tard 15 jours » | Q9 |
| C12 | 1.10 | « de revendre un billet hors de l'application. [À COMPLÉTER…] » | « de revendre un billet hors de l'application à un prix supérieur à celui que vous avez payé. Pour donner un billet, utilisez le transfert gratuit de l'application ; » | Q11 |
| C13 | 1.10, signaler | « Écrivez au support en indiquant la page concernée. » | « Utilisez le lien « Signaler » de la page concernée, ou écrivez au support en indiquant la page. Vous recevez un accusé de réception. » | G28 |
| C14 | 1.12 | « La version en vigueur est datée et toujours accessible dans l'application. » | Ajout : « Les versions précédentes restent consultables et téléchargeables. » ; pour un client : « Elle vous est présentée avant votre paiement suivant. » ; « [30] jours » → « 30 jours ». | Consigne point 1 et 4 ; Q12 |
| C15 | 1.13 | « [7] jours ouvrables » | « 7 jours ouvrables » (valeur proposée gardée) | Retrait des crochets |
| C16 | 1.13 | — | Point 4 ajouté : « Entre Event Village et un partenaire, le tribunal de commerce de Dakar est compétent. » Rien n'est imposé aux consommateurs. | Q22 |
| C17 | 2.1, tableau | — | Ligne ajoutée : « L'événement est déplacé dans une autre ville : même règle, remboursement total à votre demande dans « Mes billets », jusqu'au début. » ; la ligne « changement de lieu » devient « changement de lieu dans la même ville ». | Q8 |
| C18 | 2.1, fin | « Droit de rétractation. [à rédiger après décision] » | « Pas de droit de rétractation. Un billet est lié à une date : vous ne pouvez pas vous rétracter après l'achat. Avant de payer, vous le confirmez en cochant la case « Je comprends qu'il n'y a pas de droit de rétractation ». » | Q8 |
| C19 | 2.2 | « *S'applique quand le service est ouvert.* » | Supprimé (aussi en 2.3, 2.4, 2.5, 3.3, 3.4). | Q18 |
| C20 | 2.2 | « …reportée de plus de 24 heures et que vous le demandez avant le nouveau début… » | « …reportée de plus de 24 heures ou déplacée dans une autre ville et que vous le demandez avant le début… » ; ajout : « Pas de droit de rétractation, comme pour les billets. Avant de payer, vous le confirmez en cochant une case. » | Q8 |
| C21 | 2.3 | — | Nouvelle section « Le droit de rétractation » : 7 jours ouvrables après la réservation, remboursement total, frais compris, tant que le début est à plus de 7 jours ouvrables ; ensuite la règle de la salle. « Les jours ouvrables vont du lundi au samedi. » (jours fériés non décomptés : voir `a-verifier.md`, J3) | Q8 |
| C22 | 2.3, fin | « Une case « J'ai lu les conditions d'annulation » est à cocher avant de payer. » | Ajout : « Votre réponse est gardée avec la réservation. » | G3 |
| C23 | 2.5 | « Si vous payez plus tard le reste en ligne, ce reste porte aussi des frais de service. » | Ajout : « …: leur montant est affiché avant de commander. » | G21 |
| C24 | 2.5, allergènes | « En cas d'allergie, appelez-le avant de commander. » | Ajout avant : « Sinon, la fiche affiche « Allergènes non indiqués : demandez au restaurant ». » | G20 |
| C25 | 3.1 | — | Ajout : « Le gérant confirme avoir 18 ans ou plus et accepte ces conditions en cochant deux cases. » | Q7, consigne point 4 |
| C26 | 3.2, créer et publier | « Un report de plus de 24 heures leur ouvre le droit au remboursement » | « Un report de plus de 24 heures, ou un déplacement dans une autre ville, leur ouvre le droit au remboursement » | Q8 |
| C27 | 3.3 | — | Ajout : « Le client dispose de 7 jours ouvrables de rétractation (2.3) : il est alors remboursé en entier. » | Q8 |
| C28 | 3.5 | « Leur relation de travail est avec le restaurant. » | « Le livreur dépend du restaurant, comme salarié ou comme indépendant : leur relation de travail ne concerne qu'eux. » | Q17 |
| C29 | 3.6, circuit | « Le client paie Event Village par SamirPay. » | « …par SamirPay, établissement de paiement agréé par la BCEAO. » ; ajout : « Un solde ne sert jamais à payer un achat. » | Confirmation du client ; Q4 |
| C30 | 3.6, documents | « Un rapport de clôture par événement et un export comptable. » | Ajout : « Le client reçoit, pour chaque paiement, un reçu qui indique que la vente est faite en votre nom et pour votre compte. » | Q6, G5 |
| C31 | 3.6, réglages | « **[30]** jours » | « **30** jours » | Q12 |
| C32 | 4.5 | « Event Village peut annuler les commissions concernées et suspendre le compte. » | Ajout : « L'annulation est décidée par le super-administrateur, avec un motif, et le parrain en est prévenu. » | Q15 |
| C33 | 5.1 | — | Ajout : « À la fin de l'essai, le partenaire ne perd rien d'essentiel : ses événements, ses ventes, son solde et ses retraits continuent. » | Q13 |
| C34 | 5.2 | « Aucune offre payante ne se souscrit aujourd'hui… » puis « Clause prête pour l'ouverture, à valider » | Deux versions : tant que les offres ne sont pas ouvertes, le texte actuel ; dès leur ouverture (réglage du super-administrateur), le tableau Starter 2 500 / 7 500 F, Business 5 000 / 15 000 F, Premium 10 000 / 30 000 F (mois / trimestre), « Ces prix sont ceux du lancement. Le contenu et le prix en vigueur de chaque offre sont affichés avant le paiement. », paiement sans frais de service, jamais de renouvellement automatique. | Q13 (masqué tant que la fonction n'est pas livrée) |
| C35 | 5.3 | « La mise en avant payante n'est pas proposée. » puis « Clause prête pour l'ouverture » | Deux versions : texte actuel tant que la mise en avant n'est pas ouverte ; ensuite forfaits de 3, 7 ou 14 jours, prix fixés par Event Village et affichés avant le paiement, mention « Sponsorisé » et nom de l'annonceur, « À la une » toujours gratuit. | Q14 (masqué tant que la fonction n'est pas livrée) |

## Politique de confidentialité (`confidentialite.md`)

| N° | Où | Avant | Après | Pourquoi |
|---|---|---|---|---|
| P1 | Encadré de tête | « Les durées marquées « à appliquer » sont des propositions… » | Supprimé. | Durées validées (décisions du lot « Légal B ») |
| P2 | L'essentiel, point 4 | « …dont notre base de données, en Irlande (Union européenne). » | « …dont notre base de données, dans l'Union européenne. » (la région exacte est un réglage) | Q3 |
| P3 | 1 | « Déclaration à la CDP : [NUMÉRO DE DÉCLARATION CDP]. » | « Event Village a obtenu l'autorisation de la Commission de protection des données personnelles (CDP) pour ces traitements. » ; le numéro de récépissé n'apparaît que s'il est renseigné. | Confirmation du client ; numéro facultatif |
| P4 | 2, compte | — | Ligne ajoutée au tableau : « Confirmation d'avoir 18 ans ou plus, et acceptation des conditions — Oui — Prouver que vous avez accepté les conditions générales, dans quelle version et quand. » | Q7, G2 |
| P5 | 2, achat | — | Puce ajoutée : la version des conditions acceptée au paiement et sa date ; l'accord sur l'absence de rétractation (billet, table) ; la lecture des conditions d'annulation (salle). | G2, G3, Q8 |
| P6 | 2 | — | Nouvelle rubrique « Si vous signalez un contenu » : page, motif, message, date, suite donnée. | G28 |
| P7 | 3, tableau | — | Lignes ajoutées : « Traiter un signalement de contenu — Obligation légale (loi n° 2008-08, art. 3) » ; « Garder la trace des paiements, des contrats et des conditions acceptées » (au lieu de « des paiements et des contrats »). | G28, G2 |
| P8 | 4, équipe | « support, contrôle des partenaires, remboursements » | « …, remboursements, signalements » | G28 |
| P9 | 5, tableau | SamirPay « Sénégal [À CONFIRMER] » ; Supabase « Irlande, Union européenne [À CONFIRMER] » ; MTarget, Resend, Stadia, OpenStreetMap « [À CONFIRMER] » | SamirPay « établissement agréé par la BCEAO », « Sénégal » ; Supabase « Union européenne ({{region_base}}) » ; hébergeur et pays lus dans les réglages ; MTarget France, Resend États-Unis, Stadia Maps États-Unis, Fondation OpenStreetMap Royaume-Uni, sans mention « à confirmer ». | Confirmation du client ; Q2, Q3. Les pays des quatre derniers prestataires restent à vérifier sur leurs contrats (`a-verifier.md`, J15). |
| P10 | 5, transferts | « Nous les avons signalés à la CDP [ou : la CDP les a autorisés]. » | « Ils sont couverts par l'autorisation de la CDP. Notre base de données est dans l'Union européenne, que la CDP considère comme offrant une protection suffisante. » | Confirmation du client ; Q3 |
| P11 | 6, tableau | Colonne « Appliqué aujourd'hui ? » et valeurs entre crochets ([1 an], [3 mois], [12 mois], [6 mois]) | Colonne retirée ; valeurs sans crochets. Lignes ajoutées : « Conditions acceptées : 10 ans après le paiement ou l'inscription » ; « Signalements de contenu : 12 mois après leur traitement ». | Durées validées (décision du lot « Légal B ») ; G2, G28 |
| P12 | 10 | « Event Village est réservé aux personnes de 18 ans ou plus. » | Ajout : « …, qui le confirment en cochant une case à l'inscription. » | Q7 |
| P13 | 11, cookies | « au plus [400 jours] » | « au plus 400 jours » (durée actuelle ; le lot « Légal B » la ramène à 30 jours au plus) | Retrait des crochets |
| P14 | 11, cookies | Nom du cookie de connexion écrit en entier (`sb-…-auth-token`) | « Cookie de connexion (`sb-…`) » | Aucun mot technique à l'écran (contrôle de la page, run 937) ; le nom exact reste dans `a-verifier.md` (K1) |
| P15 | L'essentiel, point 5 et chapitre 7 (politique de confidentialité **v1.1**, lot 13g-1) | « Écrivez au support depuis le numéro de votre compte, ou à {{email_donnees}}. » ; délai : « Un mois au plus après votre demande. » | Ajout : suppression du compte directement depuis le profil (rubrique « Sécurité », code SMS au numéro du compte, effet immédiat et sessions fermées partout), avec ses conditions (argent retirable, retrait en cours, dette envers Event Village, événement organisé à venir) et l'avertissement sur les billets à venir ; la voie par le support (code SMS, délai d'un mois) est conservée. Le reste du texte v1.0 est inchangé. | Décision du chef de projet (lot 13g-1, 13/12/2026) ; exigence Apple 5.1.1(v) pour l'application mobile ; publiée par la migration `20270220000004_l13g1_confidentialite_v11.sql`, la v1.0 reste consultable |

## Mentions légales (`mentions-legales.md`)

| N° | Où | Avant | Après | Pourquoi |
|---|---|---|---|---|
| M1 | L'essentiel, point 5 | « Les paiements passent par SamirPay, avec Wave et Orange Money. » | « …par SamirPay, établissement agréé par la BCEAO, avec Wave et Orange Money. » | Confirmation du client |
| M2 | L'hébergeur | « Supabase, Inc., [ADRESSE], données stockées en Irlande (Union européenne) [À CONFIRMER] » | « Supabase, données stockées dans l'Union européenne ({{region_base}}) » ; adresse et téléphone de l'hébergeur de l'application lus dans les réglages. | Q2, Q3 |
| M3 | Les paiements | « [RAISON SOCIALE ET ADRESSE DE SAMIRPAY], [AGRÉMENT : numéro et autorité…] » | « …SamirPay, établissement de paiement agréé par la BCEAO. » (sans numéro inventé) | Confirmation du client |
| M4 | Les données personnelles | « Déclaration à la CDP : [NUMÉRO DE DÉCLARATION CDP] [ou d'autorisation]. » | « Event Village a obtenu l'autorisation de la CDP. » ; numéro de récépissé affiché seulement s'il est renseigné. | Confirmation du client |
| M5 | Les contenus | « Signaler un contenu illégal : écrivez à [EMAIL DE CONTACT]… » | « …utilisez le lien « Signaler » de la page, ou écrivez à {{email}}… » | G28 |

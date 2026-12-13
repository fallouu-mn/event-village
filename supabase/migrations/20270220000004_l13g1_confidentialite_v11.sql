-- Lot 13g-1 (décision 7) — politique de confidentialité v1.1 : suppression du compte depuis le profil.
-- Texte = v1.0 de 20270115000002_llegala_textes.sql, avec le point 5 de « L'essentiel » et le chapitre 7
-- amendés (code SMS depuis le profil, conditions, billets à venir, délai immédiat) ; aucune autre ligne changée.
-- La v1.0 reste en place et consultable ; la version en vigueur est la dernière publiée (legal_current_version).

INSERT INTO public.legal_documents (kind, version, published_at, content, notes)
VALUES ('CONFIDENTIALITE', '1.1', TIMESTAMPTZ '2026-12-20 12:00:00+00', $ev_legal_conf_l13g1$# Politique de confidentialité d'Event Village

## L'essentiel en 6 points

1. **Nous recueillons peu de choses** : votre numéro, votre nom, vos achats. L'email est facultatif. Pas de carte
   bancaire, pas de date de naissance.
2. **Nous utilisons vos données pour vous servir** : votre compte, vos billets, vos paiements, vos remboursements, vos
   avis. **Jamais pour de la publicité, et nous ne les vendons pas.**
3. **Le partenaire chez qui vous achetez voit ce qu'il lui faut** pour vous servir : votre nom à l'entrée, votre
   adresse pour la livraison.
4. **Certains de nos prestataires sont hors du Sénégal**, dont notre base de données, dans l'Union européenne.
5. **Vous pouvez voir, corriger ou faire effacer vos données, et supprimer votre compte depuis votre profil par code SMS.** Écrivez sinon à {{email_donnees}}. Réponse sous un mois.
6. **Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.** Seulement ceux qui font marcher le service.

---

## 1. Qui est responsable de vos données

{{raison_sociale}}, {{forme}}, {{siege}}, RCCM {{rccm}}, NINEA {{ninea}}, qui exploite Event Village.

- Contact pour vos données : {{email_donnees}}, {{telephone}}.
- Event Village a obtenu l'autorisation de la Commission de protection des données personnelles (CDP) pour ces
  traitements.
<!-- si:cdp_recepisse -->
- Numéro de récépissé de la CDP : {{cdp_recepisse}}.
<!-- fin:cdp_recepisse -->

Cette politique applique la loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère
personnel et son décret n° 2008-721.

## 2. Les données que nous recueillons

### Quand vous créez votre compte

| Donnée | Obligatoire ? | Pourquoi |
|---|---|---|
| Numéro de mobile sénégalais | Oui | Vous identifier, vous envoyer vos codes et vos billets. Il est vérifié par un code SMS. |
| Prénom et nom | Oui | Mettre votre nom sur vos billets et vérifier votre identité à l'entrée. |
| Mot de passe | Oui | Protéger votre compte. Nous ne pouvons pas le lire. |
| Confirmation d'avoir 18 ans ou plus, et acceptation des conditions | Oui | Prouver que vous avez accepté les conditions générales, dans quelle version et quand. |
| Adresse email | Non | Vous envoyer vos confirmations par email, une fois l'adresse vérifiée. |
| Code de parrainage reçu | Non | Rattacher votre compte à votre parrain. |
| Photo de profil | Non | L'afficher sur votre profil. |
| Ville | Non | Vous montrer les événements près de chez vous. |

Si vous ne donnez pas une donnée obligatoire, vous ne pouvez pas créer de compte.

### Quand vous achetez ou réservez

- Vos billets, vos réservations, vos commandes et leur historique.
- **Le numéro Wave ou Orange Money qui paie** et l'opérateur, le montant, la date. Ce numéro sert aussi aux
  remboursements.
- La version des conditions générales que vous acceptez au paiement, avec la date ; pour un billet ou une table, votre
  accord sur l'absence de rétractation ; pour une salle, votre lecture des conditions d'annulation.
- Pour un remboursement : ce numéro, avec votre prénom et votre nom, demandés par notre prestataire de paiement.
- Pour un transfert de billet : le numéro de la personne à qui vous l'envoyez.
- Pour une commande livrée : l'adresse, le téléphone et les consignes que vous saisissez.
- Pour une salle ou une table : vos notes ou votre demande particulière.
- Vos événements favoris.

### À l'entrée d'un événement

L'heure, la porte, le résultat du contrôle, et si une pièce d'identité a été vérifiée.

### Si vous signalez un contenu

La page signalée, le motif choisi, votre message, la date, et la suite donnée par l'équipe.

### Si vous êtes partenaire

- Votre dossier : raison sociale, nom commercial, adresse, ville, activités, prénom et nom du gérant, téléphone, email,
  NINEA et RCCM si vous les donnez.
- **La pièce d'identité du gérant et un document de l'entreprise.** Ils sont rangés dans un espace privé. Seuls vous et
  les membres autorisés de l'équipe Event Village peuvent les ouvrir.
- La position de votre établissement, si vous la choisissez sur la carte.
- L'adresse internet (IP) de l'appareil utilisé pour l'inscription.
- Le numéro Wave ou Orange Money de vos retraits.

### Si vous êtes contrôleur ou livreur

Votre numéro et votre prénom, donnés par le partenaire qui vous invite. Votre activité : billets scannés, caisse,
livraisons, appels au client.

### Pour la sécurité du service

- **Les tentatives de connexion**, sous une forme qui ne permet pas de relire l'identifiant saisi.
- **L'adresse internet (IP) et le numéro** utilisés pour demander un code SMS, pour limiter les abus. Effacés après
  environ 2 jours.
- **Le journal des actions sensibles** : changements de compte, actions de l'équipe, mouvements d'argent.
- **Pour les notifications du navigateur** : l'adresse technique d'envoi et le type de navigateur.
- Notre prestataire de base de données enregistre aussi l'adresse internet et le navigateur des connexions.

### Ce que nous ne recueillons pas

Pas de carte bancaire, pas de coordonnées bancaires, pas de date de naissance. **Pas de suivi de votre position** : le
bouton « Autour de moi » centre seulement la carte sur votre téléphone. Votre position n'est ni envoyée ni gardée.

## 3. Pourquoi nous les utilisons

| Ce que nous faisons | Base légale (loi n° 2008-12, art. 33) |
|---|---|
| Créer et gérer votre compte | Exécution du contrat |
| Vendre vos billets, prendre vos réservations et commandes | Exécution du contrat |
| Encaisser, rembourser, verser aux partenaires | Exécution du contrat |
| Vous laisser entrer à un événement | Exécution du contrat |
| Envoyer les avis indispensables (codes, confirmations, annulations, remboursements) | Exécution du contrat |
| Envoyer les avis facultatifs (rappels, nouvelles, message après l'événement) | Votre consentement |
| Calculer et verser les commissions de parrainage | Exécution du contrat |
| Traiter un signalement de contenu | Obligation légale (loi n° 2008-08, art. 3) |
| Prévenir la fraude et protéger les comptes | Exécution du contrat et obligation de sécurité |
| Garder la trace des paiements, des contrats et des conditions acceptées | Obligation légale (loi n° 2008-08, art. 33 et 37) |
| Répondre à une demande d'une autorité | Obligation légale |

Nous ne prenons **aucune décision automatique** qui vous affecte gravement sans intervention humaine. Une suspension de
compte est décidée par une personne de l'équipe.

## 4. Qui voit vos données

**Vous.** Dans votre profil, « Mes billets » et l'historique de vos paiements.

**Le partenaire chez qui vous achetez**, seulement ce qu'il lui faut :

| Partenaire | Ce qu'il voit | Quand |
|---|---|---|
| Organisateur | Votre nom, votre catégorie, votre statut, votre heure d'entrée. Votre téléphone et votre email seulement pour une information urgente ou pour la sécurité et l'accueil. | Pour son événement |
| Contrôleur à l'entrée | Votre nom, le numéro, la catégorie et le prix du billet | Au scan |
| Salle | Votre nom, votre téléphone, vos notes | Après le paiement de l'acompte |
| Restaurant (table) | Votre prénom et l'initiale de votre nom, votre téléphone, votre demande | Pendant la réservation |
| Restaurant (commande) | Votre adresse, votre téléphone, vos consignes, le contenu. Pas votre nom. | Tant que la commande est ouverte |
| Livreur | Votre adresse, votre téléphone, vos consignes. Pas votre nom. | Pendant la livraison seulement |

Chaque partenaire s'engage à n'utiliser ces données que pour vous servir.

**L'équipe Event Village**, selon les permissions de chacun : support, contrôle des partenaires, remboursements,
signalements. Chaque membre est tenu à la confidentialité. Le journal des actions sensibles n'est lisible que par le
super-administrateur.

**Nos prestataires** (partie 5), seulement pour le service qu'ils nous rendent.

**Les autorités**, sur demande légale.

**Nous ne vendons ni ne louons vos données.**

## 5. Nos prestataires et les pays où vont vos données

| Prestataire | Ce qu'il fait | Données reçues | Pays |
|---|---|---|---|
| SamirPay | Paiements et versements, établissement agréé par la BCEAO | Montant, numéro payeur, opérateur, objet de l'achat ; pour un versement, prénom et nom | Sénégal |
| Wave, Orange Money | Opérateurs de paiement | Ce que vous leur donnez en payant | Sénégal |
| Supabase | Base de données, connexion, fichiers | Toutes les données du service | Union européenne ({{region_base}}) |
| {{hebergeur}} | Hébergement de l'application | Données qui passent par l'application | {{hebergeur_pays}} |
| MTarget | Envoi des SMS | Numéro et texte du message | France |
| Resend | Envoi des emails | Adresse email et contenu du message | États-Unis |
| Stadia Maps | Fonds de carte | Adresse internet et zone de carte affichée | États-Unis |
| Fondation OpenStreetMap | Recherche d'adresse pour les partenaires | Texte de l'adresse cherchée (aucune donnée de client) | Royaume-Uni |
| Google, Mozilla, Apple | Notifications du navigateur, si vous les activez | Message chiffré, illisible par eux | États-Unis |

**Transferts hors du Sénégal.** Ces envois sont nécessaires au service. Ils sont couverts par l'autorisation de la CDP.
Notre base de données est dans l'Union européenne, que la CDP considère comme offrant une protection suffisante. Nous
choisissons des prestataires qui s'engagent par contrat à protéger vos données.

**Les liens que vous ouvrez vous-même** (itinéraire Google Maps, agenda Google, partage WhatsApp) vous font quitter
Event Village : ces services appliquent leurs propres règles.

## 6. Combien de temps nous les gardons

| Donnée | Durée |
|---|---|
| Compte | Tant que votre compte existe |
| Adresse, téléphone et consignes d'une commande | 7 jours après la remise ; tout de suite si la commande n'est jamais transmise |
| IP et numéro des demandes de code (anti-abus) | Environ 2 jours |
| Tentatives de connexion | 1 jour |
| Recherches d'adresse des partenaires | 30 jours |
| Pièces d'un dossier de partenaire jamais terminé | 24 heures |
| Codes à usage unique (sous forme illisible) | 24 heures |
| Paiements, remboursements, retraits, billets, réservations, commandes (sans l'adresse) | 10 ans après l'événement ou la commande |
| Conditions acceptées (version, date, moment) | 10 ans après le paiement ou l'inscription |
| Pièces d'identité et documents d'un partenaire | Durée du partenariat, puis 1 an |
| Téléphone et notes d'une réservation de salle ou de table | 3 mois après la date |
| Numéro du destinataire d'un transfert | 12 mois après l'événement |
| Journal du contrôle à l'entrée | 12 mois après l'événement |
| Avis reçus (cloche, file d'envoi des SMS et emails) | 12 mois |
| Signalements de contenu | 12 mois après leur traitement |
| Journal des actions sensibles | 12 mois, 10 ans pour ce qui touche l'argent |
| Inscription aux notifications du navigateur | Jusqu'à la désactivation, ou 6 mois sans usage |

À la fin de la durée, la donnée est effacée ou rendue anonyme.

## 7. Supprimer votre compte

**Depuis votre profil.** Dans votre profil, rubrique « Sécurité », le bouton « Supprimer mon compte » lance la
suppression : nous envoyons un code par SMS au numéro de votre compte. La suppression est immédiate une fois le
code confirmé ; elle est définitive et ferme vos sessions sur tous vos appareils.

**Conditions.** La suppression est refusée tant qu'il reste de l'argent retirable sur votre compte, tant qu'un retrait
est en cours, tant que votre compte doit de l'argent à Event Village, ou tant que vous organisez un événement à
venir. La fenêtre de suppression vous dit précisément quoi régler avant. Si vous avez encore des billets à venir,
nous vous prévenons clairement : après la suppression, vous ne pourrez plus les utiliser depuis ce compte.

**Sans le profil.** Vous pouvez aussi écrire au support depuis le numéro de votre compte, ou à {{email_donnees}} ;
nous vous envoyons alors un code par SMS pour vérifier la demande.

**Ce qui est effacé.** Votre nom, votre numéro, votre email, votre photo, votre ville, votre code de parrainage. Votre
compte ne peut plus être utilisé. Vos sessions sont fermées.

**Ce qui est gardé.** La trace de vos paiements, billets, réservations et commandes, pour la durée imposée par la loi
(partie 6), sans votre nom quand c'est possible.

**Délai.** Depuis le profil : immédiat après confirmation du code. Par le support : un mois au plus après votre demande.

## 8. Vos droits

La loi vous donne le droit :
- de **savoir** quelles données nous avons sur vous et d'en recevoir une copie ;
- de les **faire corriger** ou compléter ;
- de **vous opposer** à leur utilisation pour un motif légitime, et **sans motif** pour toute prospection ;
- de les **faire effacer**, et de demander à ne plus figurer dans nos fichiers.

**Comment.** Écrivez à {{email_donnees}} ou au support, depuis le numéro de votre compte si possible. Pour vérifier
que la demande vient bien de vous, nous pouvons vous envoyer un code par SMS.

**Délai.** Nous répondons par écrit sous **un mois**. C'est gratuit.

**Corriger vous-même.** Votre nom, votre email et votre photo se changent dans votre profil.

**Couper les avis facultatifs.** Dans « Profil », « Notifications ». Chaque email facultatif contient aussi un lien
pour se désabonner.

**Réclamer auprès de la CDP.** Si notre réponse ne vous satisfait pas : Commission de protection des données
personnelles, www.cdp.sn.

## 9. Sécurité

- Les échanges avec l'application sont chiffrés.
- Les mots de passe et les codes reçus par SMS sont gardés sous une forme illisible.
- Chacun n'accède qu'à ce que son rôle lui ouvre. Les pièces des partenaires ne s'ouvrent que par un lien valable
  5 minutes.
- Les membres de l'équipe confirment leur identité par un code SMS sur chaque nouvel appareil.
- Vous pouvez fermer toutes vos sessions avec « Se déconnecter partout ».

**Sur votre téléphone.** L'application garde quelques données pour fonctionner sans réseau (partie 11). Elles sont
effacées quand vous vous déconnectez. Sur un téléphone partagé, déconnectez-vous après usage.

## 10. Les mineurs

Event Village est réservé aux personnes de **18 ans ou plus**, qui le confirment en cochant une case à l'inscription.
Si nous apprenons qu'un mineur a créé un compte sans l'accord de ses parents, nous le supprimons.

## 11. Cookies et stockage sur votre appareil

**Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.** Tout ce qui suit sert au fonctionnement du
service. Vous pouvez l'effacer à tout moment dans les réglages de votre navigateur ; certaines fonctions ne marcheront
plus, comme rester connecté ou ouvrir son billet sans réseau.

### Cookies

| Nom | À quoi il sert | Durée |
|---|---|---|
| Cookie de connexion (`sb-…`) | Vous garder connecté | Jusqu'à la déconnexion, au plus 400 jours |
| `ev-theme` | Retenir le thème clair ou sombre | 1 an |
| `ev-session-close` | Effacer vos données de l'appareil à la déconnexion | 5 minutes |
| `ev_admin_device` | Reconnaître l'appareil d'un membre de l'équipe | 1 an |

### Mémoire de l'application sur l'appareil

| Ce qui est gardé | À quoi ça sert | Effacé |
|---|---|---|
| Vos billets hors ligne (codes d'entrée, numéro, catégorie, nom et date de l'événement) | Entrer sans réseau | À la déconnexion, au transfert, à l'expiration (48 heures au plus) |
| Votre dernier opérateur et numéro de paiement | Préremplir le paiement | À la déconnexion |
| Votre panier, vos recherches récentes, votre table choisie, vos demandes de table | Reprendre où vous en étiez | À la déconnexion, ou à la fermeture de l'onglet |
| Le brouillon d'un événement (partenaires) | Ne pas perdre la saisie | 7 jours, ou à la déconnexion |
| Votre ville, vos choix d'affichage, le refus des notifications sur cet appareil | Retenir vos préférences | Quand vous les changez |
| Le nombre d'essais de connexion | Bloquer les essais en série | Après le délai de blocage |
| La mémoire du contrôle à l'entrée (contrôleurs), sans nom ni téléphone | Reprendre le contrôle sans réseau | 24 heures |
| La page « billet hors ligne » et les fichiers de l'application | Ouvrir l'application sans réseau | À la mise à jour de l'application |

### Ce que l'application peut vous demander

- **La position** : pour centrer la carte (« Autour de moi »), jamais envoyée. Pour un partenaire, « Utiliser ma
  position » enregistre l'adresse de son lieu.
- **La caméra** : pour scanner les billets à l'entrée. Aucune image n'est envoyée.
- **Les notifications** : seulement si vous appuyez sur « Activer les notifications ».

Vous pouvez retirer ces autorisations dans les réglages de votre téléphone ou de votre navigateur.

### Les cartes

Les fonds de carte viennent de Stadia Maps, qui reçoit l'adresse internet de votre appareil et la zone affichée.
© Stadia Maps, © OpenMapTiles, © contributeurs OpenStreetMap.

## 12. Les avis et la prospection

- Les **avis indispensables** accompagnent ce que vous avez acheté ou demandé. Ils ne se coupent pas.
- Les **avis facultatifs** se coupent à tout moment dans votre profil.
- **Nous n'envoyons aucune publicité par SMS, email ou notification.** Si nous le faisons un jour, ce sera seulement
  avec votre accord préalable, et chaque message permettra de l'arrêter.

## 13. Les changements de cette politique

La version en vigueur est datée et toujours accessible dans l'application. Pour un changement important, nous vous
prévenons dans l'application avant qu'il s'applique.
$ev_legal_conf_l13g1$,
        'Lot 13g-1 : suppression du compte depuis le profil par code SMS (conditions, billets à venir, sessions fermées).')
ON CONFLICT (kind, version) DO NOTHING;

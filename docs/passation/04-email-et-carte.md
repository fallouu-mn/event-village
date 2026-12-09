# 04 — E-mails (Resend) et carte (Stadia Maps)

Pour la personne qui configure les comptes du client. Les deux services sont facultatifs pour démarrer : sans Resend,
aucun e-mail ne part (les SMS et la cloche continuent) ; sans Stadia, la carte cède la place à la liste.

## 1. Resend (e-mails)

Tous les e-mails partent de l'application (`lib/email/resend-http.adapter.ts`, `POST https://api.resend.com/emails`) :
confirmations d'achat, lien de vérification d'adresse, mot de passe oublié, avis aux partenaires et aux administrateurs.
Supabase n'envoie aucun e-mail.

### Offre à choisir

- [ ] **Tests et recette : offre gratuite** (3 000 e-mails par mois, **100 par jour**).
- [ ] **Mise en ligne : offre Pro** (50 000 e-mails par mois, **sans limite par jour**). Avec l'offre gratuite, la
      101e confirmation d'achat d'une journée de forte vente attendrait le lendemain.

### Domaine et DNS

1. [ ] Compte Resend **au nom du client**. **Domains > Add domain** : de préférence un sous-domaine d'envoi
       (`notifications.eventvillage.sn` ou le domaine principal), région la plus proche (Irlande).
2. [ ] Recopier chez le gestionnaire DNS les enregistrements donnés par Resend :
   - **SPF** : l'enregistrement `TXT` (et le `MX` de retour) indiqués par Resend ;
   - **DKIM** : l'enregistrement `TXT` `resend._domainkey…` ;
   - **DMARC** : à ajouter soi-même sur le domaine, d'abord en observation :
     `_dmarc.eventvillage.sn  TXT  "v=DMARC1; p=none; rua=mailto:<adresse du client>"`, puis `p=quarantine` après deux
     semaines sans rejet légitime dans les rapports.
3. [ ] Attendre le statut **Verified** dans Resend (quelques minutes à quelques heures).
4. [ ] **API Keys > Create** : droit « Sending access » seulement, limité au domaine. La valeur va **directement** dans
       `RESEND_API_KEY` de l'hébergeur (jamais dans un message).
5. [ ] `NOTIFICATION_FROM_EMAIL` : expéditeur sur le domaine vérifié (défaut `notifications@eventvillage.sn`).
       `SUPPORT_EMAIL` : adresse de contact affichée (boîte réellement lue).
6. [ ] Redémarrer l'application.

### Test

- [ ] Depuis un compte de l'équipe : Profil > ajouter un e-mail > recevoir le lien et le valider (« E-mail vérifié »).
- [ ] « Mot de passe oublié » avec ce compte : le lien arrive.
- [ ] Le message n'est pas en indésirables chez Gmail et Outlook ; en-têtes « SPF: PASS », « DKIM: PASS », « DMARC: PASS ».
- [ ] Administration > Notifications, filtre E-mail : statut « Envoyée ».

### Quand Resend refuse un envoi pour limite atteinte (429)

Vérifié et corrigé dans ce lot (`docs/nettoyage-passation-rapport.md`) :

- l'e-mail **reste en file**, motif « Limite d'envoi des emails atteinte : nouvel essai plus tard », et repart au délai
  annoncé par Resend (en-tête `Retry-After`) ; pour le quota du jour épuisé (offre gratuite), le lendemain à 00 h 01 ;
- ce refus **n'use aucune tentative** : l'e-mail n'est jamais abandonné pour cette raison, et il part **une seule fois**
  (clé d'idempotence transmise à Resend) ;
- le SMS, la cloche et le push du même avis **partent sans attendre** (chaque canal a sa propre ligne et son propre
  passage).

Si ce motif apparaît souvent : passer à l'offre supérieure.

## 2. Stadia Maps (fond de carte)

La carte (Explorer, aperçu de l'accueil, fiche d'un événement, choix du lieu) utilise les tuiles « Alidade Smooth »
(clair) et « Alidade Smooth Dark » (sombre) de Stadia Maps, décision du client du 21/11 (`lib/map/tiles.ts`).

- [ ] Compte Stadia Maps **au nom du client**. Offre : vérifier les conditions d'usage commercial et le volume sur
      `stadiamaps.com/pricing` (l'offre gratuite ne couvre pas un usage commercial).
- [ ] **Aucune clé** : l'autorisation se fait **par domaine**. Dans le tableau de bord Stadia, **Manage Properties >
      Authentication** : ajouter le domaine de production (`app.eventvillage.sn`) et celui de la recette. Rien à poser
      dans l'application.
- [ ] Variables facultatives (à ne poser que pour changer de fournisseur) : `NEXT_PUBLIC_MAP_TILE_URL`,
      `NEXT_PUBLIC_MAP_TILE_URL_DARK`, `NEXT_PUBLIC_MAP_TILE_ATTRIBUTION`. Elles sont **figées à la construction** :
      reconstruire après un changement. La politique de sécurité du contenu n'autorise que l'hôte de ces adresses.
- [ ] Recherche d'adresse (étape « Accès » d'un événement) : Nominatim (`NOMINATIM_URL`, `NOMINATIM_CONTACT` = une
      adresse e-mail joignable du client, exigée par la politique d'usage d'OpenStreetMap).

**Sans autorisation de domaine** (ou Stadia indisponible) : les tuiles échouent ; après **4 tuiles en échec sans
aucune chargée**, l'Explorer repasse en vue **Liste** et l'aperçu de l'accueil disparaît. Rien n'est cassé, la carte
manque. Sur `localhost`, Stadia sert sans autorisation (volume limité) pour la recette.

**Test** : ouvrir Explorer > Carte en clair puis en sombre sur le domaine de production ; les fonds s'affichent, la
mention « © Stadia Maps © OpenMapTiles © OpenStreetMap » est visible.

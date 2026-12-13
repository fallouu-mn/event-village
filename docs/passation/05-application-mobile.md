# 05 — Application mobile : emballer le site plutôt que le réécrire

Pour le développeur de l'application mobile. Le site est déjà conçu pour le téléphone (320 à 430 px, installable,
billets hors ligne, scanner). **Recommandation : Capacitor** (une vue web native qui charge le site de production,
plus des greffons natifs là où la vue web ne suffit pas). Réécrire en natif doublerait chaque écran et chaque règle.

## 1. Montage recommandé

- [ ] Projet Capacitor (iOS et Android) avec `server.url = "https://app.eventvillage.sn"` : l'application charge le site
      de production ; une mise à jour du site met l'application à jour sans passer par les magasins.
- [ ] `server.allowNavigation` : le domaine de production seulement ; tout autre lien (Wave, Orange Money, liens
      externes) s'ouvre hors de la vue web (section 3).
- [ ] iOS : **App-Bound Domains** (`WKAppBoundDomains` dans `Info.plist` avec le domaine de production) : sans eux, le
      service worker ne tourne pas dans la vue web d'iOS.
- [ ] Une page d'erreur locale quand le téléphone est hors ligne au lancement, avec un bouton « Mes billets hors ligne »
      (section 5).

## 2. Cookies et session

- [ ] La session est dans les cookies `sb-<ref>-auth-token` (SameSite **Lax**, `Secure` en HTTPS, non HttpOnly : le
      client Supabase du navigateur les lit). Le middleware et les routes `/api/*` ne lisent **que les cookies** : pas
      d'en-tête `Authorization` à ajouter.
- [ ] Le site étant chargé depuis son propre domaine, les cookies sont « de premier rang » : rien à faire, à condition
      de ne pas charger le site depuis `capacitor://localhost` (sinon les cookies deviennent tiers et la session se perd).
- [ ] À vérifier sur les deux systèmes : la session survit à la fermeture de l'application et au redémarrage du
      téléphone (jeton d'accès de 10 minutes rafraîchi par le client Supabase).

## 3. Paiement Wave et Orange Money (liens profonds)

Aujourd'hui (`lib/payments/cashin-init.ts`) : SamirPay renvoie des liens qui ouvrent l'application Wave ou Orange Money ;
au retour, le client revient sur `https://<domaine>/paiement/<id>` (`successUrl` = `errorUrl`), page qui lit l'issue sur
le serveur (session requise).

- [ ] Intercepter dans la vue web les liens `wave://…`, `orangemoney://…`, `intent://…` (et les `https://` de
      paiement) et les ouvrir par le système (`App.openUrl` / `Browser.open`), sinon rien ne se passe.
- [ ] **Retour dans l'application** : liens universels (iOS) et App Links (Android) sur `/paiement/*`, pour que
      `https://<domaine>/paiement/<id>` rouvre l'application et non le navigateur. Le site sert déjà les deux fichiers
      (lot 13g-1) : `/.well-known/apple-app-site-association` et `/.well-known/assetlinks.json`, construits à chaque
      requête depuis les variables d'environnement `MOBILE_APPLE_APP_ID`, `MOBILE_ANDROID_PACKAGE_NAME` et
      `MOBILE_ANDROID_SHA256_CERT_FINGERPRINTS` (404 tant qu'elles sont absentes ou invalides). Reste à renseigner
      ces variables avec les identifiants fournis par le développeur mobile.
- [ ] Si le retour échoue (application tuée pendant le paiement) : à la réouverture, `/profile/payments` et la
      confirmation par SMS donnent l'issue ; le rapprochement confirme le paiement en 5 minutes au plus.
- [ ] Essai réel : un paiement Wave et un Orange Money, application en arrière-plan puis tuée pendant le paiement.

## 4. Notifications natives à la place du push web

Le push web (VAPID, `lib/push/`) **ne fonctionne pas** dans une vue web. Il faut :

- [ ] le greffon `@capacitor/push-notifications` (APNs sur iOS, Firebase Cloud Messaging sur Android) ;
- [ ] une table des jetons d'appareils (migration nouvelle, préfixe du lot, règles de `CLAUDE.md`) et une route
      d'enregistrement du jeton, sur le modèle de `/api/push` ;
- [ ] un adaptateur qui implémente `PushAdapter` (`lib/integrations/types.ts`) pour APNs et FCM, choisi dans
      `getPushAdapter()` (`lib/integrations/registry.ts`) ; l'envoyeur de la boîte d'envoi n'a pas à changer ;
- [ ] dans l'application, masquer le bouton « Activer les notifications » du web (page Préférences) et demander
      l'autorisation native à la place.

## 5. Billets hors ligne

Sur le site : la page `/billet/hors-ligne` et les codes du billet (48 h au plus) sont gardés par le service worker
(cache `ev-hors-ligne-lot7-1`) et dans IndexedDB (`event-village-offline`).

- [ ] iOS : le service worker n'est **pas garanti** dans la vue web (seulement avec les App-Bound Domains, et le
      système peut vider le stockage). **Copier les codes hors ligne dans un stockage natif** (`@capacitor/preferences`
      ou fichier de l'application) à chaque ouverture de « Mes billets » avec du réseau, et afficher une page locale
      « Mes billets hors ligne » qui les lit.
- [ ] Essai : ouvrir le billet la veille avec du réseau, passer en mode avion, fermer l'application, la rouvrir le
      lendemain : le QR s'affiche et passe au scanner (`docs/installer-application.md` décrit l'essai côté site).

## 6. Scanner et caméra

Le scanner (`/controller/scanner`, `/scan`, caisse) lit les QR avec `BarcodeDetector` quand il existe, sinon
`@zxing/browser` puis `jsqr`, par `getUserMedia`.

- [ ] iOS : `NSCameraUsageDescription` dans `Info.plist` ; `getUserMedia` marche dans la vue web depuis iOS 14.3.
      `BarcodeDetector` n'existe pas : le repli `@zxing` prend le relais (plus lent).
- [ ] Android : permission `CAMERA` ; Capacitor accorde la caméra à la vue web.
- [ ] Si la lecture est trop lente sur les téléphones des contrôleurs : greffon natif
      (`@capacitor-mlkit/barcode-scanning`) qui renvoie le texte du QR à la page.
- [ ] Essai : 50 billets scannés d'affilée, en lumière faible, sur un Android d'entrée de gamme.

## 7. Liens qui ouvrent l'application

Mêmes fichiers `.well-known` que la section 3. Les chemins effectivement associés côté iOS sont ceux de
`APPLE_DEEP_LINK_PATHS` (`lib/mobile/deep-links.ts`) ; le tableau ci-dessous est la cible complète :

| Chemin | Écran |
|---|---|
| `/p/<nom>` | page publique d'un prestataire (un ancien nom redirige, code 308) |
| `/events/<id>` | fiche d'un événement |
| `/tickets/<id>`, `/tickets/claim/<jeton>` | un billet ; billet reçu en transfert ou en invitation |
| `/billet/hors-ligne` | billets hors ligne (seule page sous `/billet`) |
| `/paiement/<id>`, `/recu/<id>` | suivi d'un paiement ; reçu |
| `/t/<code>`, `/d/<code>` | liens courts des SMS (réservation de table ; désabonnement d'une campagne) |
| `/avis/<billet>` | donner son avis après un événement |
| `/halls/reservations/<id>`, `/tables/reservations/<id>`, `/orders/<id>` | réservations et commandes |

## 8. Exigences d'Apple (App Store)

- [ ] **4.2, fonctionnalité minimale** : un simple site emballé est refusé. Les sections 4, 5 et 6 (notifications
      natives, billets hors ligne natifs, scanner) sont ce qui justifie l'application.
- [x] **5.1.1 (v), suppression du compte : faite côté site (lot 13g-1)** : Profil → Sécurité → « Supprimer mon
      compte », code SMS au numéro du compte, conditions affichées (argent retirable, retrait en cours, dette,
      événement organisé à venir), avertissement sur les billets à venir, anonymisation existante et fermeture de
      toutes les sessions. Politique de confidentialité v1.1 publiée par migration. Reste à vérifier le parcours
      dans la vue web de l'application avant soumission.
- [ ] **3.1, achats** : les billets d'événements réels sont des services consommés hors de l'application, payés par
      Wave et Orange Money sans achat intégré d'Apple. **Les abonnements des partenaires et la mise en avant** sont des
      services numériques : soit ils restent payables sur le site seulement (masqués dans l'application iOS), soit ils
      passent par l'achat intégré. Décision à prendre avec le client.
- [ ] Connexion avec Apple : **non exigée** (aucune connexion par un service tiers).
- [ ] Fiche de confidentialité de l'App Store : téléphone, e-mail, nom, historique d'achats, position approximative
      (recherche de lieu) ; aucun pistage publicitaire.
- [ ] Compte de démonstration pour la revue d'Apple (client, partenaire, contrôleur), sans paiement réel.

## 9. Écrans à couvrir (essai complet dans l'application)

- **Public** : `/`, `/explore`, `/explore/prestataires`, `/events/<id>`, `/p/<nom>`, `/halls`, `/tables`,
  `/restaurants/<id>/menu`, `/restaurants/<id>/tables`, `/offres`, `/aide`, `/signaler`, `/conditions`,
  `/confidentialite`, `/mentions-legales`, `/hors-ligne`.
- **Compte** : `/login`, `/register`, `/activation`, `/forgot-password`, `/reset-password`, `/verify-email`, `/profile`
  (et `/profile/favoris`, `/profile/notifications`, `/profile/payments`, `/profile/soirees`), `/notifications`,
  `/invitations`, `/wallet`.
- **Achat et billets** : `/paiement/<id>`, `/recu/<id>`, `/tickets`, `/tickets/<id>`, `/tickets/claim/<jeton>`,
  `/billet/hors-ligne`, `/avis/<billet>`.
- **Réservations et commandes** : `/halls/reservations`, `/tables/reservations`, `/orders` et leurs détails.
- **Contrôleur** : `/controller/setup`, `/controller/scanner`, `/controller/porte/<id>`, `/controller/profile`, `/scan`.
- **Livreur** : `/courier/orders`, `/courier/invitations`.
- **Partenaire** (`/partner/*`) : tableau de bord, événements (création, édition, équipe, porte, caisse), salles,
  commandes, finance et retraits, campagnes, mise en avant, page publique. Utilisable dans l'application, mais
  l'administration (`/admin/*`) reste à faire depuis un ordinateur.

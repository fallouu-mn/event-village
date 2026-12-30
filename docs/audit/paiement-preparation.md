# Préparer l'arrivée d'un nouveau prestataire de paiement

Vérification du 30/12/2026, sur `main` à jour (`4689d35ba5`). Lecture seule : aucun fichier modifié, aucun run lancé, aucune
base interrogée. Seul fichier créé : ce rapport. Rien n'est corrigé ici.

**Comment lire les preuves.** `fichier:ligne` renvoie au code de `main`. Pour une fonction de la base, la migration citée est la
**dernière** qui la définit. Les migrations sont citées par leur horodatage (`20261201000004` =
`supabase/migrations/20261201000004_*.sql`). Une phrase marquée « déduit » vient de la lecture du code, sans essai.

**Ce qui n'a pas pu être vérifié** : l'état de la base (paiements SamirPay existants, tâches planifiées actives ou non), la
configuration de Vercel, et les documentations fermées d'Orange Money et de PI-SPI. Le contrat SamirPay confidentiel n'est pas
recopié.

## L'essentiel

1. **Les appels à SamirPay sont bien regroupés, mais le module commun parle SamirPay.** Une seule porte d'entrée
   (`lib/integrations/registry.ts:102-112`), mais ses types, ses erreurs, son webhook, ses références et ses colonnes sont ceux de
   SamirPay. Changer de prestataire aujourd'hui touche le code, sept fonctions de création en base, les écrans et les textes légaux.
2. **Le montant réellement reçu n'est comparé à rien.** Un paiement est confirmé dès que le prestataire répond « succès ». C'est le
   manque numéro un.
3. **Trois défauts existent quel que soit le prestataire** : un seul paiement en erreur peut bloquer toute la réconciliation (D1) ;
   une coupure au mauvais moment laisse un versement payé, ou refusé, sans suite (D2) ; un paiement encaissé mais non confirmable ne
   prévient personne (D3).
4. **Retraits et remboursements passent par le même canal d'envoi d'argent.** Si le nouveau prestataire ne sait pas envoyer d'argent,
   les deux s'arrêtent. Aucun mode manuel propre n'existe.
5. **L'essentiel de la préparation peut se faire sans attendre le prestataire** (section 7).

---

## 1. Inventaire des points de contact SamirPay

299 fichiers hors `docs/` citent « samirpay » (dont environ 150 dans `tests/`). Le tableau regroupe tous ceux qui ont un rôle.
**C** = passe par le module commun ; **D** = connaissance directe de SamirPay hors du module ; **M** = le module lui-même.

### 1.1 Module et configuration

| Point de contact | Fichier | Rôle | Type |
|---|---|---|---|
| Interface commune | `lib/integrations/types.ts:114-127` | `initDirectPayment`, `checkTransactionStatus`, `getSolde`, `sendCashout`, avec des types `SamirPay…` | M |
| Choix du prestataire | `lib/integrations/registry.ts:102-112` | Substitut de test, sinon doublure, sinon `new SamirPayHttpClient()` écrit en dur | M |
| Façade | `lib/samirpay/client.ts:12-17` | `samirPayClient`, appelé par tout le code métier | M |
| Client HTTP | `lib/samirpay/http-client.ts:238,266,291,302` | Quatre appels : création, statut, solde, envoi | M |
| Statuts et erreurs | `lib/samirpay/types.ts:19-28,103` | Traduction des statuts ; REJECTED, DUPLICATE, NOT_FOUND, UNAUTHORIZED, INVALID_RESPONSE, UNCERTAIN | M |
| Signature du webhook | `lib/samirpay/webhook-signature.ts` | HMAC-SHA256, tolérance de 300 s | M |
| Variables d'environnement | `lib/env.ts:40-48` | URL, clé et secret **obligatoires** ; délai d'attente ; secret du webhook **facultatif** | D |
| Secrets distincts | `lib/env.ts:202` | Les secrets SamirPay ne servent à rien d'autre | D |
| Modèles d'environnement | `.env.example:12-21,176-180,201-208`, `.env.test.example:19-25` | Noms et consignes | D |
| Mode d'essai | `lib/integrations/registry.ts:28-36` | `EV_INTEGRATIONS=fake`, refusé en production | M |
| Garde contre les vrais appels | `lib/integrations/real-mode.ts:17,27-29`, `simulation.ts:32-35` | Lisent `SAMIRPAY_API_URL` pour reconnaître un serveur local | D |

### 1.2 Encaissement

| Point de contact | Fichier | Rôle | Type |
|---|---|---|---|
| Billets | `lib/payments/checkout.service.ts:317-355` | Création, lien, enregistrement de l'identifiant | C, enchaînement recopié |
| Tables d'événement | `lib/event-tables/event-tables.server.ts:267-295` | Idem | C, recopié |
| Salles (acompte, solde, totalité) | `lib/halls/hall-payment.service.ts:73-103` | Idem | C, recopié |
| Tables de restaurant | `lib/tables/table-payment.service.ts:62-91` | Idem | C, recopié |
| Commandes | `lib/orders/order-payment.service.ts:92-121` | Idem | C, recopié |
| Abonnement et mise en avant | `lib/payments/payment.service.ts:207-247` | Idem | C, recopié |
| Relance, conflit, adresses de retour | `lib/payments/cashin-init.ts:49-118` | Relance unique au même numéro, reprise d'une transaction existante | C |
| Lien, QR, applications | `lib/payments/checkout.service.ts:77-95` | Lit `paymentUrl`, `deepLinks.wave`, `deepLinks.orange`, `qrCode` | D |
| Références | `lib/payments/checkout.service.ts:62-66` | `ORD-EV-…`, `TX-EV-…` | Neutre |

### 1.3 Confirmation, statut, expiration, annulation

| Point de contact | Fichier | Rôle | Type |
|---|---|---|---|
| Route du webhook | `app/api/webhooks/samirpay/route.ts` | Adresse publique au nom de SamirPay | D |
| Traitement du webhook | `lib/payments/webhook.service.ts:73-169` | Journal, signature, format, jeton, corrélation, relecture du statut | D |
| Schéma du webhook | `lib/validations/payment.ts:52-58` | Utilisé seulement par `tests/schema/validations-metier.test.ts` | D |
| Réconciliation | `lib/payments/confirmation.service.ts:130-198` | Relit le statut, puis confirme, libère ou fait expirer | C |
| Sondage par l'écran | `app/api/payments/[transactionId]/status/route.ts:163` | Réconciliation espacée | C |
| Annulation par le client | `app/api/payments/[transactionId]/cancel/route.ts:77-86` | Vérifie d'abord chez le prestataire | C |
| Tâche de rapprochement | `app/api/cron/payments-reconcile/route.ts:50-101` | Paiements en attente, succès tardifs, versements | C |
| Planification | `supabase/ops/schedule-crons.sql:101` | Toutes les 5 minutes | Neutre |

### 1.4 Envois d'argent, frais, rapprochement

| Point de contact | Fichier ou migration | Rôle | Type |
|---|---|---|---|
| Envoi | `lib/payments/cashout.service.ts:263-363` | Remboursements, retraits, commissions de parrainage | C + colonnes `samirpay_*` |
| Envoi en lot | `lib/payments/cashout.service.ts:374-444` | Solde lu une fois, puis envois successifs | C |
| Reprise et confirmation | `lib/payments/cashout.service.ts:452,586-607` | Reprise des non-envoyés, relecture des envoyés | C |
| Décision d'un administrateur | `lib/payments/cashout.service.ts:481-542`, `cashout_admin_decide` (`20270310000003:58-229`) | « Renvoyer » ou « Marquer versé » ; référence au format SamirPay ; issue `CONFIRME_PAR_SAMIRPAY` | D |
| Remboursement | `refund_request` (`20261101000005:194-256`), `refund_request_withheld` (`20261111000005:82-146`) | Crée un remboursement et son versement | Neutre |
| Fin d'un versement | `cashout_finalize` (`20261111000005:1238-1315`) | Effets sur remboursement, retrait, billets | Neutre |
| Frais réels de versement | `cashout_fee_apply` (`20261110000005:151-253`) | Lit `samirpay_fees`, libellé « Frais SamirPay » | D |
| Frais d'encaissement | `finance_compute` (`20261101000003:47-119`) | Estimés d'après `finance.aggregator_fee_rate.WAVE` et `.ORANGE_MONEY` | D, opérateurs en dur |
| Retraits | `app/api/withdrawals/request/route.ts`, `lib/payments/withdrawal.service.ts`, `withdrawal_request` (`20261109000006:649-765`) | Demande, contrôle, débit, versement | C |
| Solde | `lib/finance/admin-summary.ts:160-187`, table `samirpay_balance_reads` (`20261117000004:17-27`) | Solde lu, « Retirable » | C + table au nom de SamirPay |
| Gains de la plateforme | `finance_admin_earned` (`20261130000008:16-108`) | Clé `samirpay_fees` | D |
| Rapprochement des frais | `lib/admin/finance-reconciliation.ts:58` | Frais des versements seulement | D |

### 1.5 Base

| Élément | Migration | Constat |
|---|---|---|
| `payments.aggregator` | `0001_initial_schema.sql:530` | Défaut `'SAMIRPAY'` |
| Création des paiements | `20261201000004:432,584`, `20261122000010:473`, `20261123000111:381`, `20261130000005:234`, `20270125000002:377`, `20270206000002:582` | `'SAMIRPAY'` écrit en dur dans sept fonctions en vigueur |
| Identifiant du prestataire | `20261031000013:38-39` | Unique **sans** le nom du prestataire |
| Opérateur et téléphone | `20261031000013:27-30` | `WAVE` ou `ORANGE_MONEY`, 9 chiffres |
| Opérateur des versements et retraits | `20261031000017:19`, `20261101000007:19` | Mêmes deux valeurs |
| Journal des webhooks | `20261031000016:10-54` | `provider` par défaut `'SAMIRPAY'` ; la fonction d'enregistrement ne reçoit pas de prestataire |
| Colonnes `samirpay_*` | `20261109000005:47-60` | Sur `cashouts` (utilisées) et `payments` (jamais remplies par le code) |

### 1.6 Textes affichés

| Où | Fichier | Texte |
|---|---|---|
| Client, fenêtre de paiement | `components/payment/PaymentModal.tsx:566,876` | « Mobile Money, par SamirPay », « Paiement sécurisé par SamirPay… » |
| Inscription partenaire | `app/partner/register/page.tsx:437` | Mention de SamirPay |
| Commandes | `app/api/orders/route.ts:138,163,185` | « SamirPay (Wave / OM) » |
| E-mail, SMS, notifications | `lib/notifications/catalog.ts:243,3900`, `catalog-types.ts:452` | Mentions aux administrateurs |
| Administration, finance | `app/admin/finance/page.tsx:226-303`, `components/admin/finance/*`, `RefundsToRetry.tsx` | Une quarantaine de libellés |
| Réglages | `app/admin/finance-settings/page.tsx:74-86,259-273`, `lib/settings/catalog.ts:150-172` | Aides et avertissements |
| Reçu PDF | `lib/legal/receipt.ts:38` | « Wave » ou « Orange Money » : **rien à changer** pour SamirPay |
| Textes légaux, en base | `20270115000002:226,623,909,1066,1091`, `20270220000004:154` | SamirPay nommé, parfois comme établissement agréé |

### 1.7 Intégration continue, tests, doublures

| Point de contact | Fichier |
|---|---|
| Run de vérification | `.github/workflows/verify.yml:528-552` |
| Run de charge | `.github/workflows/charge.yml:80-95`, `scripts/loadtest/run.mjs` |
| Doublure des tests | `tests/fakes/fake-samirpay.ts` |
| Doublures des parcours d'écran | `scripts/e2e/fake-core.mjs`, `scripts/e2e/fake-services.mjs`, `scripts/e2e/fake-prod.mjs` |
| Doublure de développement | `scripts/dev/fake-samirpay.mjs` (`npm run fake:samirpay`, `package.json:22`), `app/api/dev/samirpay/[action]/route.dev.ts`, `app/dev/paiements/` |

---

## 2. Fuites hors du module commun, par gravité

Une fuite est un endroit qui « sait » qu'il parle à SamirPay alors qu'il ne devrait connaître que le module commun. **Aucun appel
réseau direct** à SamirPay n'a été trouvé hors de `lib/samirpay/http-client.ts` : c'est le point solide.

### Bloquantes : le nouveau prestataire ne marchera pas sans les traiter

| N° | Fuite | Preuve | Effet |
|---|---|---|---|
| F1 | L'interface commune est écrite en types SamirPay | `lib/integrations/types.ts:114-127` | Un autre prestataire doit se déguiser en SamirPay |
| F2 | Un seul prestataire à la fois, écrit en dur | `lib/integrations/registry.ts:102-112` | Impossible d'avoir Wave et Orange Money en direct, ni de suivre les anciens paiements après la bascule |
| F3 | Le webhook exige un formulaire, un identifiant UUID, `status=success` et un jeton dans l'adresse | `lib/payments/webhook.service.ts:90,123-135` | Un webhook JSON à adresse unique est refusé. Les identifiants Wave ont la forme `cos-18qq25rgr100a` [W1] |
| F4 | `SAMIRPAY_API_URL`, `_KEY` et `_SECRET_KEY` obligatoires | `lib/env.ts:40-42` | Sans ces variables, la configuration est refusée, même si SamirPay ne sert plus |
| F5 | `'SAMIRPAY'` en dur dans sept fonctions de création | section 1.5 | Les nouveaux paiements seraient attribués au mauvais prestataire |
| F6 | Le solde du compte est exigé avant tout envoi | `lib/payments/cashout.service.ts:289-303` | Un prestataire sans lecture de solde : **aucun versement ne part jamais** |

### Graves : risque d'erreur sur l'argent

| N° | Fuite | Preuve | Effet |
|---|---|---|---|
| F7 | La demande d'envoi ne porte aucune référence de notre côté | `lib/samirpay/types.ts:62-68`, `cashout.service.ts:319-325` | La clé anti-doublon que d'autres prestataires proposent ne serait pas utilisée |
| F8 | Le statut ne rend aucun montant | `lib/samirpay/types.ts:56-59` | Contrôle du montant impossible (M1) |
| F9 | Le refus « solde insuffisant » est reconnu par des mots français | `lib/samirpay/http-client.ts:130-135` | Avec d'autres messages, un simple manque de solde deviendrait un refus définitif |
| F10 | Identifiant unique sans le nom du prestataire | `20261031000013:38-39` | Collision possible entre deux prestataires |
| F11 | Référence de versement au format SamirPay (`TX` + 8 caractères, ou UUID) | `cashout.service.ts:103,492`, `cashout_admin_decide` (`20270310000003:58-229`) | Impossible de noter la preuve d'un versement fait ailleurs |
| F12 | Six copies de « adresse de notification, appel, enregistrement, libération » | section 1.2 | Une correction oubliée dans une copie touche un seul type d'achat |

### Moyennes : à adapter selon le prestataire

| N° | Fuite | Preuve |
|---|---|---|
| F13 | Opérateurs limités à Wave et Orange Money : base, frais, validations, préférences de l'appareil | section 1.5, `lib/validations/payment.ts:22,68`, `app/api/checkout/quote/route.ts:10`, `app/api/events/[id]/tables/quote/route.ts:10`, `lib/device/device-prefs.ts:14,61,67`, `lib/finance/engine.ts:9` |
| F14 | Mobile sénégalais de 9 chiffres exigé : bloque la carte et les alias PI-SPI | `lib/payments/payer-phone.ts:6-13` |
| F15 | Validité de 60 minutes en dur ; « échec » jugé réversible pendant 2 h | `lib/payments/checkout.service.ts:101`, `lib/payments/confirmation.service.ts:50`. Chez Wave, une session expire par défaut après 30 min [W1] |
| F16 | L'écran lit la réponse brute (`deepLinks.wave`, `deepLinks.orange`) | `lib/payments/checkout.service.ts:77-95` |
| F17 | Colonnes et table `samirpay_*` | section 1.5 |

### Légères : textes et noms

| N° | Fuite | Preuve |
|---|---|---|
| F18 | Textes légaux publiés nommant SamirPay | section 1.6 ; une **nouvelle version** des textes est nécessaire, donc une action juridique |
| F19 | Libellés du client et de l'administration | section 1.6 |
| F20 | Types SamirPay importés par une dizaine d'écrans | par exemple `app/paiement/[id]/page.tsx:75`, `app/wallet/page.tsx:62`, `components/payment/PaymentModal.tsx:56`, `lib/payments/payment-client.ts:14` |
| F21 | Une mise en avant s'affiche « Autre paiement » | `lib/payments/payment-labels.ts:16-23` (`PROMOTION` absent) |

---

## 3. Contrat que le nouveau prestataire doit remplir

### 3.1 Interface proposée

Le code métier ne connaît que cette interface. Chaque prestataire a son adaptateur, seul endroit où ses mots apparaissent.

```ts
type CodePrestataire = string;              // 'WAVE_DIRECT', 'ORANGE_DIRECT', 'PISPI'… ; 'SAMIRPAY' pour l'historique
type Moyen = 'WAVE' | 'ORANGE_MONEY' | 'PI_SPI' | 'CARTE';
interface Montant { valeur: number; devise: 'XOF' }  // entier : aucun centime en franc CFA

interface CapacitesPrestataire {
  moyens: Moyen[];
  montantMin: number; montantMax: number;
  dureeValiditeMinutes: number;             // durée réelle du lien de paiement
  annulationLien: boolean;
  rechercheParReference: boolean;           // retrouver un paiement avec NOTRE référence
  remboursement: 'AUCUN' | 'TOTAL' | 'TOTAL_ET_PARTIEL';
  envoiArgent: boolean;
  lectureSolde: boolean;
  montantDansStatut: boolean;               // false = refus d'ouverture, sauf décision écrite
  delaiReponseWebhookMs: number;
}

interface PrestatairePaiement {
  code: CodePrestataire;
  capacites: CapacitesPrestataire;

  // 1. Encaissement
  creerPaiement(e: {
    reference: string;                      // unique, sert aussi de clé anti-doublon
    montant: Montant; moyen: Moyen; libelle: string;
    telephonePayeur?: string;               // facultatif : inutile pour la carte ou un alias
    urlRetourSucces: string; urlRetourEchec: string; urlNotification: string;
  }): Promise<{ idPrestataire: string; lien?: string; lienApplication?: string; qrCode?: string; expireLe: Date }>;
  annulerLien?(idPrestataire: string): Promise<'ANNULE' | 'DEJA_PAYE' | 'DEJA_EXPIRE'>;

  // 2. Confirmation
  lireNotification(brut: { corps: Uint8Array; entetes: Headers; url: URL }): Promise<{
    evenementId: string;                    // pour écarter les doublons
    reference?: string; idPrestataire?: string;
    nature: 'PAIEMENT' | 'REMBOURSEMENT' | 'ENVOI' | 'ESSAI' | 'IGNOREE';
  }>;                                       // lève SIGNATURE_INVALIDE avant toute autre lecture
  lireStatut(cle: { idPrestataire: string } | { reference: string }): Promise<{
    idPrestataire: string; reference?: string;
    statut: StatutPaiement; definitif: boolean;
    montantRecu?: Montant;                  // obligatoire quand statut = REUSSI
    frais?: Montant; net?: Montant;
    payeur?: { telephone?: string; alias?: string }; payeLe?: Date;
  }>;

  // 3. Remboursement
  rembourser?(e: { idPrestataire: string; montant: Montant; cleAntiDoublon: string }): Promise<ResultatEnvoi>;

  // 4. Envoi d'argent (retraits, commissions, remboursements sans API dédiée)
  envoyer?(e: {
    cleAntiDoublon: string; reference: string; montant: Montant; moyen: Moyen;
    telephone: string; prenom?: string; nom?: string; motif: string;
  }): Promise<ResultatEnvoi>;
  lireEnvoi?(cle: { idPrestataire: string } | { reference: string }): Promise<ResultatEnvoi>;

  // 5. Comptabilité
  lireSolde?(): Promise<Montant>;
  lireReleve?(du: Date, au: Date): Promise<LigneReleve[]>;
}

interface ResultatEnvoi {
  statut: StatutEnvoi; idPrestataire?: string;
  montantRecuParBeneficiaire: Montant; frais?: Montant; debitTotal?: Montant;
}
interface LigneReleve {
  idPrestataire: string; reference?: string; date: Date;
  nature: 'ENCAISSEMENT' | 'REMBOURSEMENT' | 'ENVOI' | 'FRAIS' | 'REGLEMENT';
  montant: Montant; frais?: Montant;
}
```

### 3.2 Statuts normalisés

| Paiement | Sens | Effet |
|---|---|---|
| `EN_ATTENTE` | Pas encore payé, ou inconnu | On garde, on relit |
| `REUSSI` | Argent reçu, avec montant | Contrôle du montant, puis livraison |
| `ECHOUE` | Refusé | On libère. `definitif: false` : on continue de surveiller |
| `ANNULE` | Annulé | On libère |
| `EXPIRE` | Lien périmé | On libère, on surveille les succès tardifs |
| `REMBOURSE`, `REMBOURSE_EN_PARTIE` | Argent rendu chez le prestataire | Comparé à nos remboursements ; alerte si l'on n'a rien demandé |

| Envoi | Sens | Effet |
|---|---|---|
| `EN_COURS` | Accepté, pas fini | On relit |
| `REUSSI` | Le bénéficiaire a reçu | On clôt |
| `REFUSE` | **Certain** que rien n'est parti | On rend le solde, ou nouvelle tentative avec une **nouvelle** clé |
| `INCERTAIN` | On ne sait pas | On ne renvoie jamais avec une nouvelle clé : relecture, ou même clé |

**Règle de sûreté** : un statut inconnu devient `EN_ATTENTE` (paiement) ou `INCERTAIN` (envoi), avec une alerte. Jamais un succès, jamais
un échec.

### 3.3 Erreurs normalisées

| Erreur | Quand | Conduite |
|---|---|---|
| `REFUS` (+ `SOLDE_INSUFFISANT`, `PLAFOND_ATTEINT`, `BENEFICIAIRE_INVALIDE`, `MONTANT_INVALIDE`) | Refus certain, rien n'est débité | Message clair, pas de relance automatique |
| `DOUBLON` (+ identifiant existant) | Référence déjà connue | Reprendre l'existant |
| `INTROUVABLE` | Identifiant ou référence inconnus | Attendre, puis faire expirer |
| `ACCES_REFUSE` | Clé absente, fausse ou sans droit | Alerte immédiate, **aucun** paiement ni retrait mis en échec |
| `TROP_DE_DEMANDES` | Limite de débit | Ralentir |
| `INCERTAIN` | Délai dépassé, coupure, réponse illisible, 5xx | Relire avant tout nouvel essai |
| `SIGNATURE_INVALIDE` | Webhook falsifié ou périmé | 401, trace, rien d'autre |

Aujourd'hui, une clé refusée pendant un envoi met le versement en `ECHOUE` (`cashout.service.ts:353-357`), ce qui refuse le retrait du
partenaire pour une erreur qui est la nôtre. La lecture du solde, faite avant, masque ce cas. Il apparaîtrait avec un prestataire sans
solde.

### 3.4 Obligations du contrat

1. `creerPaiement` et `envoyer` : même clé, même résultat, jamais deux débits.
2. `REUSSI` porte toujours le montant reçu et la devise.
3. Le webhook est signé et la signature est **obligatoire** en production.
4. Un webhook ne confirme jamais seul : il déclenche une relecture du statut (déjà la règle, `webhook.service.ts:158-164`).
5. Le webhook répond vite, puis traite. Wave demande une réponse en 5 s et réessaie pendant 3 jours [W2]. Aujourd'hui, la relecture se
   fait **avant** de répondre, avec un délai pouvant aller à 15 s (`SAMIRPAY_TIMEOUT_MS`).
6. Les événements peuvent manquer, arriver deux fois ou dans le désordre (écrit noir sur blanc par Wave [W2]).

### 3.5 Suppositions propres à SamirPay qui peuvent être fausses ailleurs

| Supposition | Preuve | Ailleurs |
|---|---|---|
| Une notification seulement en cas de succès | `webhook.service.ts:127` | Wave notifie aussi des échecs, parfois plusieurs avant un succès [W2] |
| Une adresse de notification par paiement, avec jeton | `webhook.service.ts:134` | Wave : adresse enregistrée une fois dans son portail [W2] |
| Signature sur `horodatage + "." + corps` | `webhook-signature.ts` | Wave signe `horodatage + corps`, **sans point** [W2]. Le code ressemble mais ne se réutilise pas tel quel |
| Identifiant UUID | `webhook.service.ts:33,124` | Autres formats |
| Statut sans montant | `lib/samirpay/types.ts:56-59` | Wave rend le montant et la devise [W1] |
| Pas de recherche par notre référence | interface actuelle | Wave la propose, pour encaissements et envois [W1][W3] |
| Relancer la création au même numéro est sans danger | `cashin-init.ts:98-104` | À vérifier : la doc publique de création chez Wave ne mentionne pas de clé anti-doublon, contrairement à celle des envois |
| Pas d'API de remboursement | tout remboursement est un envoi | Wave rembourse un paiement **en entier** ; aucun montant partiel documenté [W1] |
| Pas de clé anti-doublon sur les envois | `lib/integrations/types.ts:125-126` | Wave l'exige [W3] |
| Prénom et nom exigés pour envoyer | `20261111000005:123-128` | Souvent facultatifs |
| Le payeur est le numéro saisi | `payments.payer_phone` | N'importe qui peut payer un lien. Wave permet de le restreindre à un numéro [W1] |
| Encaissements et envois sur le même compte | lecture du solde avant envoi | Souvent deux comptes, à alimenter |

---

## 4. Robustesse : solide ou manquant

### 4.1 Manques et défauts, du plus grave au moins grave

**M1. Montant annoncé jamais comparé au montant attendu (critique).** `reconcilePayment` appelle la confirmation sur le seul mot
`SUCCESS` (`confirmation.service.ts:135,159-175`). Aucune des six fonctions de confirmation ne reçoit un montant du prestataire. Les
contrôles de montant des salles, tables, commandes, abonnements et mises en avant (`20261122000008:62-66`, `20261123000105:246`,
`20261130000005:304-314`, `20270125000002:456`, `20270207000002:63`) comparent deux chiffres **de notre base** entre eux. Le code le
reconnaît (`webhook.service.ts:17-19`) : SamirPay ne donne pas ce montant. Un paiement de 100 F pour un billet à 10 000 F serait donc livré
si le prestataire le déclarait réussi. De plus, le remboursement rend le montant **attendu**, pas reçu (`20261101000005:194-256`).

**D1. Un paiement en erreur bloque toute la réconciliation (grave).** La boucle n'isole pas les erreurs (`payments-reconcile/route.ts:55`
et `:65-68`). `reconcilePayment` peut lever une exception, et le passage s'arrête (`:102-105`). Les paiements en attente sont lus du plus
ancien au plus récent (`:51-53`) : le même paiement bloque chaque passage, donc les paiements suivants, les succès tardifs, la reprise des
versements et les alertes de retard. S'y ajoute la durée : jusqu'à 50 paiements l'un après l'autre, 15 s de délai chacun, pour un appel
planifié qui attend 60 s (`schedule-crons.sql:101`).

**D2. Un versement peut rester sans suite (grave).** `confirmSent` écrit `CONFIRME` ou `ECHOUE`, puis applique les effets dans un second
appel (`cashout.service.ts:594-599`). Si ce second appel échoue, la ligne n'est plus relue, car seules les lignes `ENVOYE` le sont (`:587`).
Conséquences : un remboursement versé reste « en cours », ou un retrait refusé n'est **pas recrédité** au partenaire. La liste « à
reprendre » exclut les versements `CONFIRME` et les retraits `ECHOUE` (`cashouts_to_resume`, `20261109000007:86-112`). Même faille au refus
direct (`:354-355`). En revanche, un envoi direct **réussi** dont la suite échoue passe en `INCERTAIN` avec alerte (`:336-360`) : ce cas est
rattrapé par un administrateur.

**D3. Argent encaissé, achat non confirmable, personne n'est prévenu (grave).** Le résultat `NOT_CONFIRMABLE` n'écrit qu'une ligne dans le
journal du serveur (`confirmation.service.ts:170-177`). Aucun test ne cite ce code.

**M2. Devise non contrôlée.** `payments.currency` vaut `'XOF'` par défaut (`0001_initial_schema.sql:526`). Elle n'est ni envoyée ni
comparée.

**M3. Signature du webhook facultative.** Sans `SAMIRPAY_WEBHOOK_SECRET`, seul le jeton de l'adresse protège (`webhook.service.ts:117-121`).
Avec une adresse unique, ce jeton n'existe plus : la signature doit devenir obligatoire au démarrage.

**M4. Paiement dont la création est restée sans réponse.** Sans identifiant enregistré, on ne peut rien relire. Il expire après 60 min
(`payments-reconcile/route.ts:70-74`), puis n'est plus surveillé. Les paiements en échec sans identifiant sont signalés 48 h à
l'administrateur, qui doit rembourser **dans l'outil de SamirPay**, hors de nos comptes (`app/api/admin/refunds/route.ts:256-281`). La
recherche par notre référence supprime ce trou.

**M5. Succès au-delà de 48 h ignoré.** La surveillance s'arrête à 48 h (`lib/env.ts:100-103`, `payments-reconcile/route.ts:57-61`).

**M6. Aucun rapprochement avec un relevé du prestataire.** Rien ne compare la somme encaissée, versée et prélevée au solde réel.
`lib/admin/admin.service.ts:227` ne compare que des chiffres internes. Le solde est affiché, un écart n'est pas signalé.

**M7. Frais d'encaissement toujours estimés.** Ils viennent d'un pourcentage réglable. Les colonnes de frais réels de `payments` ne sont
jamais remplies.

**M8. Montants à décimales possibles.** Les frais ont deux décimales (`20261101000003:103`). Le remboursement d'un doublon les retient sur
le montant à verser (`20261111000005:114`), alors que le client HTTP arrondit à l'entier (`http-client.ts:305`) : écart d'un franc au plus
entre nos comptes et la réalité (déduit). Wave **refuse** toute décimale en XOF [W1].

**M9. Contrôle du solde sans les frais.** `solde < montant` (`cashout.service.ts:297`) oublie les frais de l'envoi. Le refus qui suit doit
être reconnu comme « solde insuffisant » (F9).

**M10. Statuts successifs non conservés.** Le journal garde les webhooks, pas les relectures. Seul le dernier `provider_status` reste. En cas
de litige, l'historique manque.

**M11. Aucun interrupteur « paiement en ligne fermé ».** Seuls les salles, tables et commandes peuvent être coupés. En cas de panne ou
d'incident de sécurité, on ne peut pas fermer proprement la vente de billets, abonnements et mises en avant.

**M12. Pas de limite de débit propre à la route du webhook.** La taille est bornée à 16 Ko (`webhook.service.ts:45`), mais chaque appel, même
faux, écrit une ligne dans le journal.

**M13. Données personnelles dans le journal.** Le corps brut est conservé (`20261031000016:10-31`). Un autre prestataire peut y mettre nom
et téléphone : durée de conservation et accès à revoir.

### 4.2 Par chemin d'argent

✔ solide, ✘ manquant, ◐ partiel. « Compare en base » : la confirmation compare nos chiffres internes, jamais le montant reçu.

| Chemin | Anti-doublon | Double notification | Après expiration | Notification perdue | Montant reçu | Compare en base |
|---|---|---|---|---|---|---|
| Billet | ✔ clé du client | ✔ | ✔ billet si la place reste, sinon remboursé | ◐ D1 | ✘ | ✘ |
| Table d'événement | ✔ | ✔ | ✔ | ◐ D1 | ✘ | ✘ |
| Salle | ✔ | ✔ | ✔ | ◐ D1 | ✘ | ✔ |
| Table de restaurant | ✔ | ✔ | ✔ | ◐ D1 | ✘ | ✔ |
| Commande | ✔ | ✔ | ✔ | ◐ D1 | ✘ | ✔ |
| Abonnement | ✔ | ✔ | ✔ | ◐ D1 | ✘ | ✔ |
| Mise en avant | ✔ | ✔ | ✔ | ◐ D1 | ✘ | ✔ |
| Remboursement | ✔ de notre côté, ✘ chez SamirPay | sans objet | sans objet | ◐ D2 | ✘ rend l'attendu | sans objet |
| Retrait et commissions | ✔ de notre côté, ✘ chez SamirPay | sans objet | sans objet | ◐ D2 | ◐ frais réels si fournis | sans objet |

### 4.3 Ce qui est solide

- **Confirmation tout ou rien, sous verrou, répétable** : `payment_confirm` (`20261201000004:707-929`) et les cinq autres fonctions.
  Deux webhooks et un sondage simultanés donnent un seul achat (`tests/paiement-confirmation*`).
- **Webhook jamais cru sur parole** : journal avant traitement (`webhook.service.ts:96-104`), jeton comparé, puis statut relu.
- **Paiement tardif ou en double** : remboursé automatiquement si l'achat ne peut plus être honoré.
- **Notification perdue** : rattrapée par l'écran du client et la tâche de 5 minutes. **Condition** : la tâche doit être active. D'après
  nos notes, son activation attendait les secrets de la base : **à vérifier par Fallou**.
- **Envoi incertain jamais renvoyé tout seul** : réservation avant l'appel, `INCERTAIN` si l'issue est inconnue (`cashout.service.ts:306-360`).
- **Demande de retrait** : session, téléphone vérifié, code SMS, quota, verrou, débit immédiat du solde (`20261109000006:649-765`). Décision
  d'un administrateur sur un retrait : super-administrateur et mot de passe récent.
- **Le prix vient toujours de la base**, jamais de l'écran. Les prix sont des entiers (`lib/validations/event.ts:339`).

### 4.4 Ce que voit le client

| Situation | Écran (`app/paiement/[id]/page.tsx:243-360`) | Jugement |
|---|---|---|
| En attente | « Validez le paiement », relu toutes les 3 s | ✔ |
| Payé | « Paiement confirmé » | ✔ |
| Échec, annulation, délai dépassé | Trois messages distincts | ✔ |
| Payé après le délai | Confirmé, ou « en cours de remboursement » | ✔ |
| Payé, mais notification perdue | « Confirmation non reçue », l'écran cesse de relire 2 min après l'échéance (`:93`) | ◐ la suite dépend de la tâche planifiée |
| Payé, non confirmable (D3) | « Statut à vérifier » ou attente | ✘ ni explication, ni suite |
| Montant différent (M1) | Rien de prévu | ✘ |

### 4.5 Traitement recommandé d'un montant différent

Une **seule** fonction nouvelle en base reçoit statut, montant et devise, verrouille le paiement, enregistre le montant reçu, puis :

- égal : elle appelle la confirmation existante, inchangée ;
- différent, ou devise autre que XOF : rien n'est livré ; le paiement passe « à vérifier », les administrateurs sont prévenus, le client lit
  « Paiement reçu, montant à vérifier ». L'administrateur décide : rembourser **ce qui a été reçu**, ou livrer (et rendre le trop-perçu) ;
- absent : même mise de côté, sauf prestataire autorisé par décision écrite.

Avantage : les six fonctions de confirmation ne sont pas réécrites.

---

## 5. Retraits et versements

### 5.1 Fonctionnement actuel

1. Le partenaire (ou le parrain) demande un retrait vers Wave ou Orange Money, confirmé par un code SMS.
2. Son solde est débité tout de suite et un versement `A_ENVOYER` est créé, au montant net.
3. Le serveur lit le solde du compte SamirPay, puis envoie.
4. Issue : `CONFIRME`, `ENVOYE` (relu ensuite), `ECHOUE` (solde rendu) ou `INCERTAIN` (décision humaine).
5. Un solde insuffisant bloque le versement ; il repart seul quand le solde revient.

**Les remboursements suivent les étapes 3 à 5**, vers le numéro **saisi** au paiement. Si une autre personne a payé avec le lien ou le QR,
l'argent va au numéro saisi.

**À ne jamais activer en l'état : les retraits par virement bancaire** (`finance.withdrawal_bank_enabled`, fermé par défaut). Le solde
serait débité sans aucun versement créé, et rien dans l'application ne permet de clore cette demande : seul `cashout_finalize` écrit
« payé » ou « refusé », et `/api/admin/withdrawals` ne fait que lire et exporter.

### 5.2 Selon ce que sait faire le prestataire

| Cas | Remboursements | Retraits |
|---|---|---|
| Envoi d'argent disponible | API de remboursement si elle existe, sinon envoi | Automatiques, comme aujourd'hui |
| Remboursement total seulement (cas documenté de Wave) | Total par l'API ; **billet isolé ou retenue de frais : par envoi** | Automatiques si l'envoi est ouvert sur le contrat |
| Ni envoi ni remboursement | Manuels | Manuels : plan B |

### 5.3 Plan B : versements manuels tracés

« Marquer versé » existe, mais exige une référence au format SamirPay (F11). Et un versement `A_ENVOYER` non bloqué repart par la tâche
planifiée : un administrateur qui paierait à la main pendant ce temps créerait un **double versement**. Il faut donc un vrai mode manuel.

1. **Réglage « mode de versement »** réservé au super-administrateur : automatique ou manuel, séparé pour retraits et remboursements.
2. En mode manuel, tout nouveau versement naît bloqué (`VERSEMENT_MANUEL`) : la tâche ne peut pas l'envoyer.
3. **Liste à payer** : bénéficiaire, numéro, opérateur, montant exact, ancienneté, export CSV.
4. **Prise en charge** : un administrateur réserve la ligne, un second ne peut plus la payer.
5. **Preuve obligatoire** : référence de l'opérateur en texte libre contrôlé et **unique**, date, capture facultative.
6. **Deux personnes** au-dessus d'un montant à fixer : l'une paie, l'autre valide.
7. Les effets passent par `cashout_finalize`, comme un envoi automatique : grand livre et message au bénéficiaire identiques.
8. Repasser en automatique est refusé tant qu'une ligne est réservée.
9. **Délais annoncés** au partenaire et au client pendant ce mode (l'alerte actuelle part à 10 jours, pour 15 promis).

### 5.4 Point de vue comptable

- Le compte du prestataire doit contenir de quoi payer partenaires, parrains et remboursements. Le « Retirable » actuel ne déduit ni les
  paiements en échec sans identifiant, ni les frais des versements à venir (`docs/apres-lancement.md`).
- Si l'encaissement et l'envoi sont sur deux comptes, il faut prévoir qui alimente le second, et quand.
- Avec Wave **et** Orange Money en direct, il y a deux soldes. Un remboursement doit partir du compte qui a encaissé, ou le transfert doit
  être tracé.
- L'argent des partenaires transite par la plateforme. SamirPay est présenté dans nos textes comme l'établissement agréé. **Question pour
  le juriste** : avec un contrat direct, qui détient ces fonds, et à quel titre ?

---

## 6. Tests

### 6.1 Ce qui existe

| Sujet | Tests | Doublure |
|---|---|---|
| Contrat HTTP de SamirPay | `tests/samirpay-contrat.test.ts` | `tests/fakes/fake-samirpay.ts` |
| Notification falsifiée | `paiement-webhook.test.ts` (jeton, corrélation, malformée), `paiement-webhook-signature.test.ts` (8 cas) | idem |
| Notification en double | `paiement-webhook`, `paiement-confirmation` (webhooks simultanés et sondage) | idem |
| Notification perdue | `paiement-reconciliation` | idem |
| Après expiration | `paiement-succes-tardif-v12` | idem |
| Création incertaine, double paiement | `paiement-init-relance`, `double-paiement` | idem |
| Remboursements | `paiement-remboursement`, `remboursement-relance`, `admin-remboursements` | idem |
| Versements et retraits | `versements-frais`, `versements-reprise`, `argent9ter-non-verse`, `finance-retraits` | idem |
| Commande, salle, table, abonnement | `finance-cibles` | idem |
| Parcours d'écran | dossier `e2e/` | `scripts/e2e/fake-*.mjs` |

La doublure simule déjà : succès, refus, délai dépassé, transaction créée malgré le délai, clé refusée, solde insuffisant, limite, conflit.

### 6.2 Ce qui manque, par priorité

**Priorité 1 : les quatre cas demandés**

| Cas | État |
|---|---|
| Notification falsifiée | ✔ pour SamirPay. **À refaire** pour la signature du nouveau prestataire, avec un exemple officiel |
| Notification en double | ✔ même corps. ✘ même événement avec un corps différent ; ✘ événements dans le désordre |
| Montant différent | ✘ **aucun test, impossible à écrire aujourd'hui**. À prévoir : moins, plus, zéro, absent, autre devise, sur les sept achats |
| Notification perdue | ✔ billets. ✘ les autres achats après un paiement qui plante (D1) |

**Priorité 2 : les défauts de la section 4**

- un paiement qui plante n'empêche ni les suivants ni les versements (D1) ;
- une coupure entre l'issue d'un versement et ses effets est reprise, sans double effet (D2) ;
- un paiement encaissé non confirmable alerte (D3).

**Priorité 3 : l'arrivée du prestataire**

- prestataire sans solde, sans envoi, sans remboursement, ou remboursement total seulement ;
- identifiant non UUID, webhook JSON à adresse unique, réponse rapide au webhook ;
- anciens paiements SamirPay encore ouverts après la bascule : relus chez SamirPay, jamais chez le nouveau ;
- mode manuel : aucun envoi automatique, référence unique, deux administrateurs en même temps ;
- rapprochement avec un relevé : ligne en trop, ligne manquante, montant différent ;
- retrait bancaire : fermé, et refusé si aucun circuit ne le clôt.

**Doublure générique** : une seule doublure pilotée par les capacités (section 3.1), et une **même série de tests de contrat** que chaque
adaptateur doit passer. Le jour J, il ne reste qu'à brancher l'adaptateur réel sur cette série.

---

## 7. Plan d'intégration

**Base des estimations.** Les durées sont celles du travail de Claude (écriture, lectures, corrections), déduites du volume de code et de
tests à écrire. Ce sont des **ordres de grandeur**, pas des engagements. L'essentiel de l'attente vient des runs : un run complet a été mesuré
entre 36 et 41 minutes (`docs/ci-parallele-rapport.md:24` ; durée à actualiser). S'y ajoutent, hors estimation, les relectures et feux verts de
Fallou, et l'application des migrations.

### 7.1 Dès maintenant, sans le prestataire

| Étape | Contenu | Migration | Travail de Claude | Runs complets |
|---|---|---|---|---|
| **P1. Défauts urgents** | D1 : isoler chaque paiement, borner la durée du passage. D2 : reprendre les versements sans suite. D3 : alerte aux administrateurs. Tests associés | Oui, petite | 10 à 20 min | 1 à 2 |
| **P2. Module neutre** | Interface de la section 3, SamirPay devenu un adaptateur, choix du prestataire **par paiement**, un seul lanceur au lieu de six copies, capacités, variables obligatoires seulement pour le prestataire actif. Aucun changement visible | Non | 20 à 35 min | 1 à 2 |
| **P3. Base neutre et montant reçu** | Colonnes ajoutées (prestataire, montant et devise reçus, frais, référence), unicité par prestataire, identifiant d'événement, historique des statuts, fonction unique de contrôle (4.5), prestataire transmis aux sept fonctions de création, remboursement du montant reçu | Oui, **argent** | 30 à 45 min | 2 |
| **P4. Webhook générique** | Une adresse par prestataire, signature obligatoire, réponse rapide puis traitement, limite de débit, durée de conservation | Oui, petite | 15 à 25 min | 1 |
| **P5. Plan B et interrupteur** | Versements manuels (5.3), fermeture du paiement en ligne avec message clair, virement bancaire verrouillé | Oui, **argent** | 30 à 45 min | 1 à 2 |
| **P6. Rapprochement** | Import d'un relevé, comparaison ligne à ligne, écart signalé | Oui | 20 à 30 min | 1 |
| **P7. Textes** | « SamirPay » remplacé par une formule neutre ou le nom du prestataire actif ; brouillon des textes légaux | Oui pour les textes légaux | 10 à 20 min | 1 |

**Total : environ 2 h 15 à 3 h 40 de travail et 8 à 11 runs complets** (5 à 7 h 30 de runs), plus une contre-vérification par lot.

**Ordre conseillé** : P1 d'abord (ces défauts existent déjà), puis P2, P3 et P4, qui se suivent. P5 est indispensable **avant l'ouverture** si
l'envoi d'argent n'est pas confirmé par écrit. P6 et P7 peuvent aller en parallèle.

**Règles des lots à prévoir** : P1, P3 et P5 touchent des fonctions d'argent, donc inscriptions à `REDEFINITIONS_ARGENT`, `ecritures-argent`,
`DDL_ARGENT` et `APPELS_ECRIVAINS`, une seule redéfinition d'une fonction par lot, et migrations numérotées au-dessus du manifeste (dernière :
`20270314000003`). On **ajoute** des colonnes neutres ; on ne renomme ni ne supprime les colonnes `samirpay_*`, qui gardent l'historique.

### 7.2 Le jour J

| Étape | Contenu | Travail de Claude | Attente externe |
|---|---|---|---|
| **J0. Lecture** | Remplir la section 8 avec la documentation, lister les écarts avec l'interface | 5 à 10 min | Documentation et clés de test |
| **J1. Adaptateur** | Encaissement, statut, webhook signé, correspondance des statuts et erreurs | 15 à 25 min **par prestataire** | |
| **J2. Remboursement et envoi** | Selon ses capacités, sinon mode manuel | 10 à 20 min | Ouverture de l'envoi par le prestataire |
| **J3. Série de contrat** | Tests sur la doublure, puis sur le bac à sable | 10 à 20 min, et 1 à 2 runs | Disponibilité du bac à sable |
| **J4. Réglages** | Frais réels, plafonds, durée de validité, moyens affichés, textes légaux publiés | 5 à 10 min | Validation du juriste |
| **J5. Essais en vrai** | Section 8.3 | Suivi et contrôle des comptes | **Fallou et le client**, avec de l'argent réel ; délai de règlement |
| **J6. Ouverture** | Nouveau prestataire pour les nouveaux paiements. Anciens paiements suivis chez SamirPay jusqu'à épuisement | 5 min | Feu vert de Fallou |

**Total : environ 50 min à 1 h 30 de travail et 1 à 2 runs pour un prestataire**, essais réels non compris. Wave et Orange Money en direct sont **deux** prestataires : compter J1 à J3
deux fois. Si P1 à P5 ne sont pas faits avant, leur durée s'ajoute, au plus mauvais moment.

**Retour arrière** : l'interrupteur de P5 ferme la vente ; les paiements en cours continuent d'être relus et confirmés.

### 7.3 Décisions attendues de Fallou

1. Un seul prestataire, ou Wave et Orange Money en direct ?
2. Montant différent : mise de côté avec décision humaine (recommandé), ou remboursement automatique ?
3. Plan B : à partir de quel montant faut-il deux personnes ?
4. Existe-t-il de vrais paiements SamirPay à suivre ou à rembourser ? Si oui, garder l'accès SamirPay jusqu'à leur clôture.
5. Carte bancaire : dans le premier contrat, ou plus tard ?

---

## 8. Liste de contrôle du jour J

### 8.1 À demander au prestataire, par écrit

**Accès**
- [ ] Bac à sable : adresse, clés distinctes de la production, numéros de test, façon de simuler échec, expiration et délai dépassé
- [ ] S'il n'y a pas de bac à sable : comment tester, et qui rembourse les essais
- [ ] Droits de chaque clé (encaisser, rembourser, envoyer), renouvellement, adresses IP à autoriser. Vérifier que notre hébergement a une
      adresse de sortie fixe si le prestataire l'exige
- [ ] Contact technique, contact d'urgence, page d'état du service

**Webhooks et signature**
- [ ] Algorithme, en-tête, texte exact signé, forme du secret, tolérance d'horloge, **exemple complet avec secret d'essai**
- [ ] Renouvellement du secret sans coupure
- [ ] Liste des événements, identifiant unique, format du corps
- [ ] Délai de réponse, nombre et durée des nouveaux essais, ordre garanti ou non
- [ ] Une adresse par compte ou par paiement

**Encaissement et statuts**
- [ ] Liste complète des statuts, lesquels sont définitifs, un échec peut-il redevenir un succès ?
- [ ] Montant **réellement reçu** et devise dans le statut
- [ ] Recherche par notre référence, clé anti-doublon à la création
- [ ] Durée de validité du lien, réglable ou non ; peut-on l'annuler ? Un paiement peut-il arriver après ?
- [ ] Montants minimum et maximum, plafonds du payeur, entiers obligatoires
- [ ] Le payeur peut-il être différent du numéro saisi ? Peut-on connaître son numéro ?

**Remboursements**
- [ ] API, manuel ou impossible ; total et **partiel** ; plusieurs partiels sur un même paiement
- [ ] Délai maximum après le paiement, clé anti-doublon, statut consultable
- [ ] Les frais d'encaissement sont-ils rendus ? Que se passe-t-il si le compte du client est bloqué ?

**Envoi d'argent (retraits)**
- [ ] Inclus dans **ce** contrat ? Délai d'ouverture
- [ ] Clé anti-doublon, recherche par notre référence, statut immédiat ou différé
- [ ] Frais à notre charge ou à celle du bénéficiaire ; plafonds par envoi, jour et mois
- [ ] Numéro sans compte, compte bloqué, numéro erroné : que se passe-t-il ? Annulation possible ?
- [ ] Wave vers Orange Money possible, ou un contrat par opérateur ?

**Argent et comptabilité**
- [ ] Frais d'encaissement, d'envoi et de remboursement, taxes comprises, arrondis, prélevés quand
- [ ] **Délai de versement** sur notre compte, jours ouvrés, réserve ou blocage éventuel
- [ ] Compte d'encaissement et compte d'envoi : le même ?
- [ ] Lecture du solde et relevé (API ou fichier), avec notre référence et les frais par ligne
- [ ] Contestations : procédure, délais, qui supporte la perte

**Moyens de paiement**
- [ ] Wave : lien, application, QR
- [ ] Orange Money : lien, code USSD, Max it, QR
- [ ] PI-SPI : par quel établissement participant ? Demande de paiement, alias, QR, retour de fonds, notification
- [ ] Carte : page hébergée par le prestataire (aucun numéro de carte ne doit passer chez nous), 3-D Secure, contestations

**Juridique**
- [ ] Agrément du prestataire, au nom de qui sont les fonds, contrat signé au nom du client
- [ ] Mentions obligatoires, usage du nom et du logo, données personnelles, durée de conservation

### 8.2 Ce qu'on sait déjà par les sources publiques

À confirmer avec la documentation remise au client : elle fait foi.

| Sujet | Wave | Orange Money | PI-SPI |
|---|---|---|---|
| Bac à sable | Rien trouvé dans les pages publiques lues : **à demander en premier** | À demander | Bac à sable de l'API Business annoncé le 13/11/2025 [P1] |
| Notification | JSON signé HMAC-SHA256, réponse en 5 s, essais pendant 3 jours [W2] | Page officielle inaccessible à la lecture automatique ; guides de tiers concordants sur un jeton de notification à comparer | Rien trouvé de public |
| Montant dans le statut | Oui, avec la devise [W1] | À demander | À demander |
| Validité | 30 min par défaut [W1] | À demander | À demander |
| Remboursement | Total, répétable sans doublon [W1] | À demander | À demander |
| Envoi d'argent | Oui, clé anti-doublon obligatoire, frais rendus dans la réponse, annulation possible pendant 3 jours [W3] | À demander | Envois et règlements groupés annoncés pour les API homologuées [P2] |
| Anti-doublon à la création | Non mentionné dans la page lue [W1] | À demander | À demander |

Deux conséquences si c'est Wave : la garde des places et la durée de l'écran doivent s'aligner sur 30 min au lieu de 60, et le remboursement
d'un seul billet d'une commande passera par un envoi.

### 8.3 Essais en vrai avant ouverture

Petits montants, comptes de test internes, vente fermée au public. Le montant exact dépend du minimum du prestataire et du prix minimum réglé.
Après **chaque** essai : statut chez le prestataire, montant reçu, frais, grand livre, message au client, solde.

| N° | Essai | Attendu |
|---|---|---|
| 1 | Billet payé avec Wave, puis avec Orange Money | Billet reçu, montant égal, frais réels notés |
| 2 | Billet payé, téléphone éteint juste après | Billet livré sans revenir sur l'écran |
| 3 | Paiement abandonné, puis lien rouvert après l'échéance | Refusé, ou confirmé, ou remboursé. Jamais perdu |
| 4 | Deux billets, un seul remboursé | Bon montant, un seul billet annulé |
| 5 | Acompte d'une salle, puis solde | Réservation « acompte payé », puis « payée » |
| 6 | Commande chez un restaurant ou une boutique | Commande payée, part du partenaire juste |
| 7 | Table, abonnement, mise en avant | Activés une seule fois |
| 8 | Remboursement total | Argent reçu, délai noté, client prévenu |
| 9 | Retrait d'un partenaire, et d'une commission de parrainage | Net reçu exact, frais exacts |
| 10 | Retrait vers un numéro erroné | Refus clair, solde rendu |
| 11 | Webhook coupé (secret faux pendant 15 min) | Refus 401, puis paiement confirmé par la tâche planifiée |
| 12 | Même webhook envoyé deux fois | Un seul effet |
| 13 | Paiement par un autre numéro que celui saisi | Livré ; destinataire du remboursement connu et accepté |
| 14 | Compte d'envoi vide, puis réalimenté | Bloqué avec alerte, puis envoyé une seule fois |
| 15 | Fin de journée | Encaissé − versé − frais = solde, au franc près |
| 16 | Premier règlement sur le compte du client | Montant et délai conformes au contrat |

### 8.4 Conditions d'ouverture

- [ ] P1 à P5 fusionnés et contre-vérifiés, migrations appliquées
- [ ] Tâche de réconciliation active et vérifiée sur l'environnement de production
- [ ] Signature obligatoire, clés de production hors du dépôt, clés de test absentes de la production
- [ ] Frais réels saisis dans les réglages ; prix minimum supérieur aux frais
- [ ] Alertes reçues par deux administrateurs, essai fait
- [ ] Textes légaux validés et publiés, plus aucune mention active de SamirPay
- [ ] Essais 1 à 15 réussis, comptes justes au franc près (l'essai 16 suit le délai de règlement)
- [ ] Interrupteur de fermeture essayé
- [ ] Ouverture progressive : quelques événements d'abord, comptes vérifiés chaque jour la première semaine

---

## Sources publiques consultées le 30/12/2026

- [W1] Wave, API d'encaissement : <https://docs.wave.com/checkout>
- [W2] Wave, webhooks : <https://docs.wave.com/webhook>
- [W3] Wave, API d'envoi : <https://docs.wave.com/payout>
- [P1] BCEAO, communiqué du 13/11/2025 sur le bac à sable de l'API Business (lu par extrait de recherche) :
  <https://www.bceao.int/sites/default/files/2025-11/Communique%CC%81_De%CC%81ploiement%20du%20sandbox%20de%20l%27API-Business%20du%20du%20Syste%CC%80me%20de%20paiement%20instantane%CC%81_13%20nov%202025.pdf>
- [P2] BCEAO, homologation des API Business (lu par extrait de recherche) :
  <https://www.bceao.int/fr/communique-presse/homologation-des-api-business-de-la-plateforme-interoperable-du-systeme-de>
- Orange, page officielle du paiement web, non lue (accès refusé) : <https://developer.orange.com/apis/om-webpay>

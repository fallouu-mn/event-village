# 03 — SMS : envoi actuel et changement de fournisseur

Pour la personne qui gère les SMS. Le SMS est le canal **indispensable** (codes de connexion, billets, paiements) : le
serveur refuse de démarrer sans identifiants SMS.

## 1. Comment un SMS part aujourd'hui

```
 envoyeur de la boîte d'envoi (chaque minute)      envois immédiats (codes, invitation de contrôleur)
 lib/notifications/dispatcher.ts → deliverSms       lib/sms/mtarget.service.ts → sendOtp, sendControllerInvite
                     │                                              │
                     └──────────────► mTargetService.sendSms ◄──────┘   lib/sms/mtarget.service.ts (façade unique)
                                         │ 1. réservation de quota en base (lib/sms/sms-guard.ts)
                                         │ 2. getSmsAdapter()          (lib/integrations/registry.ts)
                                         ▼
                                  MTargetHttpAdapter.sendSms(to, message)   lib/sms/mtarget-http.adapter.ts
                                         │  seul fichier qui parle au réseau MTarget
                                         ▼
                                  API REST MTarget
```

- **Fournisseur** : MTarget. Variables : `MTARGET_USERNAME`, `MTARGET_PASSWORD` (obligatoires), `MTARGET_SENDER`
  (nom d'expéditeur déclaré chez MTarget, défaut `EV-Village`), `MTARGET_SERVICE_ID`, `MTARGET_API_URL`,
  `MTARGET_TIMEOUT_MS` (15 000 ms).
- **Format du numéro** : E.164 en base (`+221771234567`) ; l'adaptateur le convertit au format MTarget
  (`00221771234567`, fonction `formatMTargetPhoneNumber`).
- **Un seul segment GSM-7** : chaque modèle de SMS tient en **160 caractères GSM-7** (pas d'emoji, pas de caractère
  hors de l'alphabet GSM, sinon le SMS passe en UCS-2 à 70 caractères et coûte plusieurs segments). Mesure :
  `smsSegments()` ; coupe des variables trop longues : `smsVar()` (`lib/notifications/sms-format.ts`). Les tests
  vérifient chaque modèle au pire cas (`tests/parcours/notif-modeles.test.ts`).
- **Nuit** : les SMS **facultatifs** (rappels, favoris) ne partent pas entre `notif.sms_quiet_start` et
  `notif.sms_quiet_end` (22 h – 8 h, heure de Dakar) : ils sont **reportés** au matin, pas perdus. Les SMS indispensables
  (codes, billets, paiements) partent à toute heure.
- **Budget** : `notif.sms_optional_daily_cap` (700 SMS facultatifs par jour, alerte aux administrateurs à 80 %) ;
  `SMS_GLOBAL_DAILY_CAP` (plafond total de sécurité, une part réservée aux codes : `SMS_GLOBAL_OTP_RESERVED_PERCENT`) ;
  limites par numéro, par compte et par IP (`SMS_*` de `.env.example`). Alerte quand les SMS indispensables du jour
  dépassent `notif.sms_essential_daily_alert` (2 000), jamais de blocage.
- **Issue d'un envoi** : `SENT` ; `REJECTED` (rien n'est parti ; relance si `retryable` : HTTP 429, 5xx, réseau) ;
  `UNCERTAIN` (parti, issue inconnue : **jamais renvoyé automatiquement**, visible dans Administration > Notifications).
- Le texte d'un SMS n'est jamais écrit dans les journaux (il peut contenir un code).

## 2. L'interface à respecter

Tout fournisseur se branche derrière cette interface (`lib/integrations/types.ts`). Rien d'autre ne change.

```ts
export interface SmsAdapter {
    /** `to` est un numéro brut (E.164) : l'adaptateur applique son propre formatage. */
    sendSms(to: string, message: string): Promise<SmsSendResult>;
}

export type SmsOutcome = 'SENT' | 'REJECTED' | 'UNCERTAIN';

export interface SmsSendResult {
    success: boolean;            // === (outcome === 'SENT')
    messageId?: string;          // identifiant du fournisseur (pour le support)
    recipient: string;
    error?: string;              // message lisible, sans le texte du SMS
    rawResponse?: unknown;
    outcome?: SmsOutcome;
    retryable?: boolean;         // pour REJECTED : true si rien n'est parti et qu'un nouvel essai a du sens
    // (code et retryAfterSeconds : réservés à la garde anti-abus, ne pas les remplir)
}
```

Règles :

- [ ] **REJECTED seulement si le fournisseur n'a certainement rien envoyé** (refus explicite, 4xx, connexion refusée,
      nom de domaine introuvable). Délai dépassé ou réponse illisible après l'envoi : **UNCERTAIN** (sinon le client
      reçoit deux fois son SMS).
- [ ] Délai maximal par appel (comme `MTARGET_TIMEOUT_MS`), avec `AbortSignal.timeout`.
- [ ] Jamais le texte du message dans un journal ni dans `error`.

## 3. Brancher un autre fournisseur

1. [ ] Créer `lib/sms/<fournisseur>-http.adapter.ts`, une classe qui implémente `SmsAdapter` (prendre
       `lib/sms/mtarget-http.adapter.ts` comme modèle). Le placer **dans `lib/sms/`** : un test refuse tout accès à
       l'adaptateur SMS en dehors de `lib/sms/` et `lib/integrations/` (`tests/parcours/sms-anti-abus.test.ts`).
2. [ ] Choisir le fournisseur dans `getSmsAdapter()` (`lib/integrations/registry.ts`), par une variable nouvelle :

   ```ts
   if (!realCache.sms) {
       realCache.sms = process.env.SMS_PROVIDER === '<fournisseur>'
           ? new FournisseurHttpAdapter()
           : new MTargetHttpAdapter();     // défaut inchangé
   }
   ```

3. [ ] Dans `lib/env.ts` : ajouter `SMS_PROVIDER` et les identifiants du nouveau fournisseur ; rendre `MTARGET_USERNAME`
       et `MTARGET_PASSWORD` obligatoires **seulement** quand MTarget est choisi. Ajouter les variables à `.env.example`
       et à la liste du document 01 (un test compare les deux).
4. [ ] Format du numéro : celui qu'attend le fournisseur, depuis l'E.164.
5. [ ] Garder `MTARGET_*` en place jusqu'à la bascule : revenir en arrière = retirer `SMS_PROVIDER` et redémarrer.

## 4. Quoi tester

- [ ] Tests de l'adaptateur sans réseau (`fetch` simulé) : succès → `SENT` avec identifiant ; refus 4xx → `REJECTED`
      non relançable ; 429 et 5xx → `REJECTED` relançable ; délai dépassé → `UNCERTAIN` ; réponse illisible →
      `UNCERTAIN` ; format du numéro. Modèles : `tests/parcours/notif-canaux.test.ts` (lignes 295-380) et
      `tests/schema/essai-integrations.test.ts`.
- [ ] `npm run typecheck`, puis les suites `sms-anti-abus`, `notif-canaux`, `notif-envoyeur`, `notif-modeles`,
      `essai-integrations`.
- [ ] Essai réel avant la bascule, vers trois numéros de l'équipe (Orange, Free, Expresso) : un code de connexion, un
      achat de billet gratuit, un SMS avec accent (`é`, `à` sont dans l'alphabet GSM ; vérifier l'affichage), l'arrivée
      en moins de 30 secondes, le nom d'expéditeur.
- [ ] Le lendemain : Administration > Notifications, filtre SMS : aucun échec inattendu, aucun envoi incertain.

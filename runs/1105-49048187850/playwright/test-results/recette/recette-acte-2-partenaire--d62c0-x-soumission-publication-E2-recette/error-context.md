# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recette.spec.ts >> acte 2 [partenaire] [admin] : inscription avec pièces, validation, E1 et ses canaux, soumission, publication, E2
- Location: e2e/recette.spec.ts:369:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('tab', { name: /^en attente/i })

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - generic [ref=f1e2]:
    - complementary [ref=f1e4]:
      - generic [ref=f1e5]:
        - link "Event Village, accueil" [ref=f1e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f1e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f1e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f1e16]:
        - generic [ref=f1e17]: Administration
        - link "Tableau de bord" [ref=f1e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f1e29]:
          - paragraph [ref=f1e30]: Gestion
          - generic [ref=f1e31]:
            - link "Événements" [ref=f1e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Partenaires" [ref=f1e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f1e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f1e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f1e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f1e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f1e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f1e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f1e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f1e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f1e83]:
          - paragraph [ref=f1e84]: Finances
          - generic [ref=f1e85]:
            - link "Finance" [ref=f1e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f1e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f1e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f1e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f1e104]:
          - paragraph [ref=f1e105]: Engagement
          - generic [ref=f1e106]:
            - link "Parrainage" [ref=f1e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f1e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f1e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f1e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f1e129]:
          - paragraph [ref=f1e130]: Système
          - generic [ref=f1e131]:
            - link "Réglages" [ref=f1e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f1e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f1e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f1e148] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f1e155] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f1e161] [cursor=pointer]:
          - /url: /
      - generic [ref=f1e166]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f1e167] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f1e169]: ES
          - generic [ref=f1e170]:
            - generic [ref=f1e171]: Elhadji SuperAdmin
            - generic [ref=f1e172]: Super-administrateur
        - generic [ref=f1e173]:
          - button "Se déconnecter" [ref=f1e174] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f1e179] [cursor=pointer]':
            - generic [ref=f1e180]: "Mode d'affichage :"
            - generic [ref=f1e181]: passer en mode sombre
    - generic [ref=f1e187]:
      - banner [ref=f1e188]:
        - link "Rechercher un événement…" [ref=f1e190] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f1e195]:
          - button "Notifications, 70 non lues" [ref=f1e197] [cursor=pointer]:
            - generic [ref=f1e201]: "70"
          - button "Elhadji SuperAdmin" [ref=f1e203] [cursor=pointer]:
            - generic [aria-hidden] [ref=f1e204]: ES
      - main [ref=f1e206]:
        - generic [ref=f1e208]:
          - generic [ref=f1e210]:
            - generic [ref=f1e211]:
              - heading "Tableau de bord" [level=1] [ref=f1e212]
              - paragraph [ref=f1e213]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=f1e214]:
              - status [ref=f1e215]: Mis à jour à 01:31
              - button "Actualiser" [ref=f1e217] [cursor=pointer]
          - region [ref=f1e225]:
            - heading "À faire maintenant" [level=2] [ref=f1e226]
            - list [ref=f1e227]:
              - listitem [ref=f1e228]:
                - paragraph [ref=f1e234]: "Argent qui attend : 4 versements à reprendre, aucune créance"
                - paragraph [ref=f1e235]: 75 600 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes.
                - link "Voir les versements à reprendre" [ref=f1e236] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=f1e241]:
                - paragraph [ref=f1e248]: 4 événements à valider
                - paragraph [ref=f1e249]: Le plus ancien attend depuis moins d’une heure.
                - link "Examiner les événements" [ref=f1e250] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
              - listitem [ref=f1e255]:
                - paragraph [ref=f1e262]: 1 candidature de partenaire
                - paragraph [ref=f1e263]: Inscriptions avec leurs pièces justificatives.
                - link "Examiner les candidatures" [ref=f1e264] [cursor=pointer]:
                  - /url: /admin/partners?partenaires=EN_ATTENTE
              - listitem [ref=f1e269]:
                - paragraph [ref=f1e276]: 1 salle à valider
                - paragraph [ref=f1e277]: La plus ancienne attend depuis moins d’une heure.
                - link "Examiner les salles" [ref=f1e278] [cursor=pointer]:
                  - /url: /admin/halls
              - listitem [ref=f1e283]:
                - paragraph [ref=f1e291]: 1 établissement à valider
                - paragraph [ref=f1e292]: Le plus ancien attend depuis moins d’une heure.
                - link "Examiner les établissements" [ref=f1e293] [cursor=pointer]:
                  - /url: /admin/venues
              - listitem [ref=f1e298]:
                - paragraph [ref=f1e305]: 1 événement suspendu à décider
                - paragraph [ref=f1e306]: "1 à venir : réactivez-le ou annulez-le."
                - link "Voir les événements suspendus" [ref=f1e307] [cursor=pointer]:
                  - /url: /admin/events?status=SUSPENDU
              - listitem [ref=f1e312]:
                - paragraph [ref=f1e318]: 1 écart de caisse à valider
                - paragraph [ref=f1e319]: "Événement : « Nuit du Sabar — édition d’automne ». Recomptez l’argent avec le contrôleur avant de valider."
                - link "Voir la caisse" [ref=f1e320] [cursor=pointer]:
                  - /url: /partner/events/42a534ff-f2b7-48e7-99ac-d69eaa10a2c2?tab=caisse
              - listitem [ref=f1e325]:
                - paragraph [ref=f1e330]: 1 envoi en échec aujourd’hui
                - paragraph [ref=f1e331]: SMS, emails ou notifications qui ne sont pas partis.
                - link "Voir les envois en échec" [ref=f1e332] [cursor=pointer]:
                  - /url: /admin/notifications?status=FAILED
          - region [ref=f1e337]:
            - generic [ref=f1e338]:
              - heading "Indicateurs" [level=2] [ref=f1e339]
              - group "Période des indicateurs" [ref=f1e340]:
                - button "7 jours" [ref=f1e341] [cursor=pointer]
                - button "30 jours" [ref=f1e343] [cursor=pointer]
                - button "Ce mois-ci" [pressed] [ref=f1e345] [cursor=pointer]
            - paragraph [ref=f1e347]: Ce mois-ci — du 1er au 13 décembre 2026. Chaque variation compare à la période précédente comparable (du 1er au 13 novembre 2026).
            - generic [ref=f1e348]:
              - generic [ref=f1e349]:
                - paragraph [ref=f1e351]: Frais encaissés
                - paragraph [ref=f1e355]: 68 593,21 F CFA
                - paragraph [ref=f1e356]: 0 sur la période précédente.
              - generic [ref=f1e357]:
                - paragraph [ref=f1e359]: Billets vendus
                - paragraph [ref=f1e363]: "309"
                - paragraph [ref=f1e364]: 0 sur la période précédente.
              - generic [ref=f1e365]:
                - paragraph [ref=f1e367]: Nouveaux comptes
                - paragraph [ref=f1e374]: "45"
                - paragraph [ref=f1e375]: 0 sur la période précédente.
              - generic [ref=f1e376]:
                - paragraph [ref=f1e378]: Nouveaux partenaires
                - paragraph [ref=f1e384]: "7"
                - paragraph [ref=f1e385]: 0 sur la période précédente.
            - generic [ref=f1e386]:
              - region [ref=f1e387]:
                - generic [ref=f1e388]:
                  - heading "Ventes par jour" [level=3] [ref=f1e389]
                  - paragraph [ref=f1e390]: Billets créés chaque jour de la période (heure de Dakar).
                - 'img "Ventes par jour : 309 billets du 2026-12-01 au 2026-12-13" [ref=f1e391]':
                  - 'generic "2026-12-01 : 2 billet(s)" [ref=f1e392]'
                  - 'generic "2026-12-02 : 2 billet(s)" [ref=f1e393]'
                  - 'generic "2026-12-03 : 5 billet(s)" [ref=f1e394]'
                  - 'generic "2026-12-04 : 18 billet(s)" [ref=f1e395]'
                  - 'generic "2026-12-05 : 12 billet(s)" [ref=f1e396]'
                  - 'generic "2026-12-06 : 17 billet(s)" [ref=f1e397]'
                  - 'generic "2026-12-07 : 18 billet(s)" [ref=f1e398]'
                  - 'generic "2026-12-08 : 15 billet(s)" [ref=f1e399]'
                  - 'generic "2026-12-09 : 17 billet(s)" [ref=f1e400]'
                  - 'generic "2026-12-10 : 11 billet(s)" [ref=f1e401]'
                  - 'generic "2026-12-11 : 25 billet(s)" [ref=f1e402]'
                  - 'generic "2026-12-12 : 44 billet(s)" [ref=f1e403]'
                  - 'generic "2026-12-13 : 123 billet(s)" [ref=f1e404]'
                - generic [ref=f1e405]:
                  - generic [ref=f1e406]: 2026-12-01
                  - generic [ref=f1e407]: 309 billet(s)
                  - generic [ref=f1e408]: 2026-12-13
              - region [ref=f1e409]:
                - heading "Activité récente" [level=3] [ref=f1e410]
                - list [ref=f1e411]:
                  - listitem [ref=f1e412]:
                    - generic [ref=f1e414]:
                      - text: Nouvelle candidature de partenaire
                      - time [ref=f1e415]: dim. 13 déc. 2026 à 01:31
                  - listitem [ref=f1e416]:
                    - generic [ref=f1e418]:
                      - text: Événement soumis à validation
                      - time [ref=f1e419]: dim. 13 déc. 2026 à 01:28
                  - listitem [ref=f1e420]:
                    - generic [ref=f1e422]:
                      - text: Événement soumis à validation
                      - time [ref=f1e423]: dim. 13 déc. 2026 à 01:27
                  - listitem [ref=f1e424]:
                    - generic [ref=f1e426]:
                      - text: Événement soumis à validation
                      - time [ref=f1e427]: dim. 13 déc. 2026 à 01:27
                  - listitem [ref=f1e428]:
                    - generic [ref=f1e430]:
                      - text: Événement soumis à validation
                      - time [ref=f1e431]: dim. 13 déc. 2026 à 01:27
                  - listitem [ref=f1e432]:
                    - generic [ref=f1e434]:
                      - text: Événement soumis à validation
                      - time [ref=f1e435]: dim. 13 déc. 2026 à 01:27
                  - listitem [ref=f1e436]:
                    - generic [ref=f1e438]:
                      - text: Événement soumis à validation
                      - time [ref=f1e439]: dim. 13 déc. 2026 à 01:27
                  - listitem [ref=f1e440]:
                    - generic [ref=f1e442]:
                      - text: Événement soumis à validation
                      - time [ref=f1e443]: dim. 13 déc. 2026 à 01:27
                  - listitem [ref=f1e444]:
                    - generic [ref=f1e446]:
                      - text: Événement soumis à validation
                      - time [ref=f1e447]: dim. 13 déc. 2026 à 01:27
                  - listitem [ref=f1e448]:
                    - generic [ref=f1e450]:
                      - text: Événement soumis à validation
                      - time [ref=f1e451]: dim. 13 déc. 2026 à 01:27
          - region [ref=f1e452]:
            - heading "Raccourcis" [level=2] [ref=f1e453]
            - generic [ref=f1e454]:
              - link "Parrainage et ambassadeurs" [ref=f1e455] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=f1e461] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=f1e466] [cursor=pointer]:
                - /url: /admin/services
  - alert [ref=f1e473]
```

# Test source

```ts
  192 |     await expect(wave).toBeChecked();
  193 |     await dialog.getByLabel(/numéro/i).fill(payerPhone);
  194 |     await acceptPaymentTerms(dialog); // lot « Légal A »
  195 |     await payWithSwipeBar(dialog, /^Payer .* avec Wave$/); // lot « Glisser pour payer » : équivalent clavier du geste
  196 |     await client.waitForURL(/\/paiement\/[0-9a-f-]{36}/);
  197 |     const succeeded = client.waitForResponse(async (r) => {
  198 |         if (!/\/api\/payments\/[^/]+\/status/.test(r.url()) || !r.ok()) return false;
  199 |         const body = (await r.json()) as { status?: string; ticket_ids?: unknown };
  200 |         return body.status === 'SUCCESS' && Array.isArray(body.ticket_ids) && body.ticket_ids.length > 0;
  201 |     }, { timeout: 45_000 });
  202 |     const done = await fakeServices('/__test/samirpay/complete', { telephone: payerPhone });
  203 |     expect(done.status, `faux SamirPay : ${JSON.stringify(done.json)}`).toBe(200);
  204 |     expect(done.json.webhookStatus, `réponse du webhook réel : ${JSON.stringify(done.json)}`).toBe(200);
  205 |     const status = (await (await succeeded).json()) as { ticket_ids: string[] };
  206 |     await expect(client.getByText('Paiement confirmé')).toBeVisible({ timeout: 45_000 });
  207 |     expect(status.ticket_ids.length, `billets émis par l’achat de ${quantity} billet(s)`).toBe(quantity);
  208 |     return status.ticket_ids;
  209 | }
  210 | 
  211 | // ── Fumée, lot 7 (D81, fumée prolongée) : étapes 8, 10 et 11 à 16 ───────────
  212 | 
  213 | export interface IdentifiedSms { sms: FakeSms; line: SentSmsLine | null }
  214 | 
  215 | /** SMS du faux MTarget identifiés par la boîte d'envoi (provider_message_id = ticket), imprimés [FUMEE-SMS]. */
  216 | export async function identifySms(label: string, received: FakeSms[], names: Record<string, string>): Promise<IdentifiedSms[]> {
  217 |     const lines = await outboxByProviderIds(received.map((m) => m.ticket));
  218 |     const byTicket = new Map(lines.map((l) => [l.provider_message_id, l]));
  219 |     const out = received.map((sms) => ({ sms, line: byTicket.get(sms.ticket) ?? null }));
  220 |     console.log(`[FUMEE-SMS] ${label} : ${out.length} SMS`);
  221 |     for (const { sms, line } of out) {
  222 |         console.log(line
  223 |             ? `[FUMEE-SMS]   ${line.type} · ${line.event_id ? names[line.event_id] ?? `événement ${line.event_id}` : 'sans événement'} · clé ${line.idempotency_key} · ${line.status} · ticket ${sms.ticket} · ${sms.receivedAt}`
  224 |             : `[FUMEE-SMS]   NON IDENTIFIÉ · ticket ${sms.ticket} · ${sms.receivedAt} · « ${sms.message.slice(0, 80)} »`);
  225 |     }
  226 |     return out;
  227 | }
  228 | 
  229 | /** Lot hors ligne d'un billet lu dans IndexedDB (lib/tickets/offline-store.ts : base event-village-offline, magasin lots). */
  230 | export interface StoredLot { ticket_id: string; secret_version: number; prefix: string; step_seconds: number; digits: number; first_counter: number; count: number; codes: string }
  231 | 
  232 | export async function readStoredLots(page: Page, ticketId: string): Promise<StoredLot[]> {
  233 |     return page.evaluate(async (id) => {
  234 |         const db = await new Promise<IDBDatabase>((resolve, reject) => {
  235 |             const r = indexedDB.open('event-village-offline');
  236 |             r.onsuccess = () => resolve(r.result);
  237 |             r.onerror = () => reject(r.error ?? new Error('ouverture de event-village-offline impossible'));
  238 |         });
  239 |         try {
  240 |             if (!db.objectStoreNames.contains('lots')) return [];
  241 |             return await new Promise<StoredLot[]>((resolve, reject) => {
  242 |                 const q = db.transaction('lots', 'readonly').objectStore('lots').index('ticketId').getAll(id);
  243 |                 q.onsuccess = () => resolve((q.result as Array<{ lot: StoredLot }>).map((r) => r.lot));
  244 |                 q.onerror = () => reject(q.error ?? new Error('lecture du magasin lots impossible'));
  245 |             });
  246 |         } finally {
  247 |             db.close();
  248 |         }
  249 |     }, ticketId);
  250 | }
  251 | 
  252 | /** Payload du pas courant calculé depuis un lot (même règle que pickOfflineCode, heure du serveur local ≈ Date.now()). */
  253 | export function payloadFromLot(lot: StoredLot, at = Date.now()): { payload: string; counter: number } {
  254 |     const counter = Math.floor(at / (Number(lot.step_seconds) * 1000));
  255 |     const index = counter - Number(lot.first_counter);
  256 |     if (index < 0 || index >= Number(lot.count)) throw new Error(`pas ${counter} hors du lot du billet ${lot.ticket_id} (premier ${lot.first_counter}, ${lot.count} codes)`);
  257 |     const digits = Number(lot.digits);
  258 |     const code = lot.codes.substr(index * digits, digits);
  259 |     if (!/^\d+$/.test(code)) throw new Error(`code illisible dans le lot du billet ${lot.ticket_id} (pas ${counter})`);
  260 |     return { payload: `${lot.prefix}:${lot.ticket_id}:${code}`, counter };
  261 | }
  262 | 
  263 | export const OFFLINE_CACHE = 'ev-hors-ligne-lot7-1';
  264 | 
  265 | /** Cloche ouverte sur « Mes billets » ; renvoie le panneau (design 1e : fenêtre modale « Notifications », modification signalée). */
  266 | export async function openBell(client: Page): Promise<Locator> {
  267 |     await client.goto('/tickets');
  268 |     await client.getByRole('button', { name: /^notifications/i }).filter({ visible: true }).first().click();
  269 |     const panel = client.getByRole('dialog', { name: /^notifications$/i });
  270 |     await expect(panel).toBeVisible();
  271 |     return panel;
  272 | }
  273 | 
  274 | // ── Scanner : reprise de session (projet terrain, amendement A10) ──────────
  275 | 
  276 | /** Contrôle repris sans repasser par l'écran de choix : même événement, même mode ; caméra : « Reprendre le contrôle ». */
  277 | export async function expectResumed(page: Page, title: string, mode: 'camera' | 'manual', what: string): Promise<void> {
  278 |     await expect(page.getByRole('heading', { level: 1, name: title }), `${what} : même événement repris (barre d'état du scanner)`).toBeVisible({ timeout: 45_000 });
  279 |     await expect(page.getByRole('heading', { level: 1, name: /^commencer le contr[ôo]le$/i }), `${what} : l'écran de choix n'est pas réaffiché`).toHaveCount(0);
  280 |     const pressed = page.getByRole('button', { name: mode === 'camera' ? /^caméra$/i : /^saisie manuelle$/i });
  281 |     await expect(pressed, `${what} : même mode (${mode === 'camera' ? 'caméra' : 'saisie manuelle'})`).toHaveAttribute('aria-pressed', 'true');
  282 |     if (mode === 'camera') {
  283 |         await expect(page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i }), `${what} : écran « Reprendre le contrôle »`).toBeVisible();
  284 |     }
  285 | }
  286 | 
  287 | // ── Recette (contrat 15.5) ─────────────────────────────────────────────────
  288 | 
  289 | /** Onglet d'une page (rôle tab), sélection vérifiée. */
  290 | export async function openTab(page: Page, name: RegExp): Promise<void> {
  291 |     const tab = page.getByRole('tab', { name });
> 292 |     await tab.click();
      |               ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  293 |     await expect(tab).toHaveAttribute('aria-selected', 'true');
  294 | }
  295 | 
  296 | /** Tickets des SMS déjà reçus par ce numéro : repère avant une demande de code. */
  297 | export async function smsSeen(phone: string): Promise<Set<string>> {
  298 |     return new Set((await fakeSmsTo(phone)).map((m) => m.ticket));
  299 | }
  300 | 
  301 | /**
  302 |  * Code à 6 chiffres du dernier SMS reçu par ce numéro depuis le repère. Aucune route de test dans l'application : le code
  303 |  * n'est lu que sur le faux MTarget. Attente plafonnée : l'envoi est synchrone côté application.
  304 |  */
  305 | export async function smsCode(phone: string, seen: ReadonlySet<string>, what: string): Promise<string> {
  306 |     let code = '';
  307 |     await expect.poll(async () => {
  308 |         const fresh = (await fakeSmsTo(phone)).filter((m) => !seen.has(m.ticket));
  309 |         code = fresh.map((m) => /(?<!\d)\d{6}(?!\d)/.exec(m.message)?.[0] ?? '').find(Boolean) ?? '';
  310 |         return code;
  311 |     }, { message: `${what} : code à 6 chiffres reçu par SMS sur le faux MTarget`, timeout: 20_000, intervals: [250, 500, 1000] }).toMatch(/^\d{6}$/);
  312 |     return code;
  313 | }
  314 | 
  315 | /** Code saisi dans OtpInput : le premier champ accepte les 6 chiffres (remplissage automatique du code reçu). */
  316 | export async function fillOtp(page: Page, code: string): Promise<void> {
  317 |     await page.getByRole('textbox', { name: /^chiffre 1 sur 6$/i }).fill(code);
  318 |     await expect(page.getByRole('textbox', { name: /^chiffre 6 sur 6$/i }), 'code réparti sur les 6 champs').toHaveValue(code.slice(-1));
  319 | }
  320 | 
  321 | /** Valeur courante d'un réglage de platform_settings (contrat I1 : { value }). */
  322 | export async function settingValue(key: string): Promise<unknown> {
  323 |     const { data, error } = await serviceClient().from('platform_settings').select('value').eq('key', key).maybeSingle();
  324 |     if (error) throw new Error(`[e2e] réglage ${key} : ${error.message}`);
  325 |     if (!data) throw new Error(`[e2e] réglage ${key} absent de platform_settings`);
  326 |     return (data.value as { value?: unknown } | null)?.value;
  327 | }
  328 | 
  329 | /** Réglage écrit comme la route, par finance_setting_set : remise en état après la recette, jamais une étape du parcours. */
  330 | export async function restoreSetting(key: string, value: unknown, superadminId: string): Promise<void> {
  331 |     const { data, error } = await serviceClient().rpc('finance_setting_set', {
  332 |         p_key: key, p_value: { value }, p_actor: superadminId, p_reason: 'Remise en état après la recette e2e (lot 8).',
  333 |     });
  334 |     if (error) throw new Error(`[e2e] finance_setting_set ${key} : ${error.code ?? ''} ${error.message}`);
  335 |     if ((data as { ok?: boolean } | null)?.ok !== true) throw new Error(`[e2e] finance_setting_set ${key} refusé : ${JSON.stringify(data)}`);
  336 | }
  337 | 
  338 | /**
  339 |  * Boîte d'envoi vidée par la vraie route (Bearer CRON_SECRET, adaptateurs de l'application pointés sur les faux services),
  340 |  * passages répétés jusqu'à ce qu'aucune ligne due ne reste. Même hôte que run-e2e.mjs : le serveur écoute sur 127.0.0.1.
  341 |  */
  342 | /**
  343 |  * Lot « Next 16 » (runs 975 et 977 : « 2 lignes dues après le passage de la vraie route ») : heure de départ du dernier passage
  344 |  * de la vraie route qui n'a plus rien trouvé. Toute ligne due à cette heure aurait dû partir ; une ligne dont l'échéance tombe
  345 |  * APRÈS (rappel planifié, nouvel essai) n'était pas due, et le script des invariants, lancé quelques secondes plus tard, la
  346 |  * trouve due sans qu'il y ait de faute : il reçoit cette heure (EV_OUTBOX_DRAINED_AT) pour les distinguer.
  347 |  */
  348 | let lastEmptyPassAt: string | null = null;
  349 | 
  350 | export async function drainOutbox(what: string): Promise<number> {
  351 |     const secret = process.env.CRON_SECRET;
  352 |     if (!secret) throw new Error(`CRON_SECRET absente de ${e2eConfig().envFile} : la vraie route de l’envoyeur est protégée`);
  353 |     let total = 0;
  354 |     for (let i = 0; i < 30; i++) {
  355 |         const passStartedAt = new Date().toISOString();
  356 |         const res = await fetch(`http://127.0.0.1:${new URL(APP_URL).port}/api/cron/notifications-dispatch`, { method: 'GET', headers: { authorization: `Bearer ${secret}` } });
  357 |         const text = await res.text();
  358 |         if (res.status !== 200) throw new Error(`${what} : route de l’envoyeur, HTTP ${res.status} ${text.slice(0, 300)}`);
  359 |         let report: { claimed?: unknown };
  360 |         try {
  361 |             report = JSON.parse(text) as { claimed?: unknown };
  362 |         } catch (err) {
  363 |             throw new Error(`${what} : réponse de l’envoyeur illisible (${err instanceof Error ? err.message : String(err)}) : ${text.slice(0, 300)}`);
  364 |         }
  365 |         const claimed = Number(report.claimed);
  366 |         if (!Number.isInteger(claimed)) throw new Error(`${what} : réponse de l’envoyeur sans « claimed » : ${text.slice(0, 300)}`);
  367 |         if (claimed === 0) {
  368 |             lastEmptyPassAt = passStartedAt;
  369 |             console.log(`[e2e][recette] ${what} : ${total} ligne(s) envoyée(s) par la vraie route (dernier passage à vide : ${passStartedAt})`);
  370 |             return total;
  371 |         }
  372 |         total += claimed;
  373 |     }
  374 |     throw new Error(`${what} : lignes encore dues après 30 passages de l’envoyeur (${total} réservées)`);
  375 | }
  376 | 
  377 | const INVARIANTS_SCRIPT = path.join('scripts', 'e2e', 'invariants-run.ts');
  378 | 
  379 | /**
  380 |  * Invariants (a) à (v) sur toute la base locale, boîte d'envoi d'abord vidée par la vraie route (L79) : le script exige de
  381 |  * ne trouver aucune ligne due, ses faux adaptateurs l'enverraient dans le vide. Journaux [INVARIANT-…] recopiés dans e2e.log.
  382 |  */
  383 | export async function assertInvariants(label: string): Promise<void> {
  384 |     lastEmptyPassAt = null;
  385 |     await drainOutbox(`avant les invariants ${label}`);
  386 |     if (!lastEmptyPassAt) throw new Error(`[e2e][recette] invariants ${label} : heure du dernier passage à vide inconnue`);
  387 |     e2eConfig(); // .env.e2e chargé et URL locales vérifiées avant de lancer le script
  388 |     const r = spawnSync(process.execPath, ['--import', 'tsx', '--import', './tests/helpers/env.ts', INVARIANTS_SCRIPT, label], {
  389 |         cwd: process.cwd(), env: { ...process.env, EV_ENV_FILE: E2E_ENV_FILE, EV_OUTBOX_DRAINED_AT: lastEmptyPassAt }, encoding: 'utf8', timeout: 180_000, maxBuffer: 16 * 1024 * 1024,
  390 |     });
  391 |     if (r.error) throw new Error(`[e2e][recette] ${INVARIANTS_SCRIPT} ${label} : ${r.error.message}`);
  392 |     const out = (r.stdout ?? '').trim().split(/\r?\n/).filter(Boolean);
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recette.spec.ts >> acte 6 [partenaire] : pilotage, rapport de clôture, export, retrait, remboursement d’un billet à l’écran
- Location: e2e/recette.spec.ts:841:5

# Error details

```
Error: invariants recette-partenaire : lignes de la boîte d’envoi trouvées dues après le passage de la vraie route

expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 2
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - complementary [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f2e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f2e16]:
        - generic [ref=f2e17]: Administration
        - link "Tableau de bord" [ref=f2e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f2e29]:
          - paragraph [ref=f2e30]: Gestion
          - generic [ref=f2e31]:
            - link "Événements" [ref=f2e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e60] [cursor=pointer]:
              - /url: /admin/orders
        - generic [ref=f2e65]:
          - paragraph [ref=f2e66]: Finances
          - link "Finance" [ref=f2e68] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f2e72]:
          - paragraph [ref=f2e73]: Engagement
          - generic [ref=f2e74]:
            - link "Parrainage" [ref=f2e75] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f2e80] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e85] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e89]:
          - paragraph [ref=f2e90]: Système
          - generic [ref=f2e91]:
            - link "Réglages" [ref=f2e92] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Journal d’audit" [ref=f2e97] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f2e102] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f2e109] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f2e117] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e123] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e128]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e129] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e131]: ES
          - generic [ref=f2e132]:
            - generic [ref=f2e133]: Elhadji SuperAdmin
            - generic [ref=f2e134]: Super-administrateur
        - generic [ref=f2e135]:
          - button "Se déconnecter" [ref=f2e136] [cursor=pointer]
          - button "Basculer le thème" [ref=f2e141] [cursor=pointer]
    - generic [ref=f2e145]:
      - banner [ref=f2e146]:
        - link "Rechercher un événement…" [ref=f2e148] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e153]:
          - button "Notifications, 70 non lues" [ref=f2e155] [cursor=pointer]:
            - generic [ref=f2e159]: "70"
          - button "Elhadji SuperAdmin" [ref=f2e161] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e162]: ES
      - main [ref=f2e164]:
        - generic [ref=f2e166]:
          - generic [ref=f2e167]:
            - link "Retour aux événements" [ref=f2e169] [cursor=pointer]:
              - /url: /admin/events
            - generic [ref=f2e174]:
              - generic [ref=f2e175]:
                - generic [ref=f2e176]:
                  - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f2e177]': Validé
                  - generic [ref=f2e180]: Concerts & Musique
                - heading "Recette — Nuit de Ngor 10.13.20" [level=1] [ref=f2e181]
                - paragraph [ref=f2e182]: Recette Productions 10.13.20 · mer. 2 déc. 2026 à 06:15
              - generic [ref=f2e183]:
                - button "Publier" [ref=f2e184] [cursor=pointer]
                - button "Annuler l’événement" [ref=f2e186] [cursor=pointer]
                - link "Ouvrir le pilotage" [ref=f2e188] [cursor=pointer]:
                  - /url: /partner/events/b717747b-cf75-40b8-88ad-dea2065791bb
                - link "Équipe de cet événement" [ref=f2e194] [cursor=pointer]:
                  - /url: /partner/events/b717747b-cf75-40b8-88ad-dea2065791bb?tab=equipe
          - generic [ref=f2e202]:
            - generic [ref=f2e203]:
              - region [ref=f2e204]:
                - heading "Dates et lieu" [level=2] [ref=f2e205]
                - generic [ref=f2e206]:
                  - generic [ref=f2e207]:
                    - term [ref=f2e208]: Début
                    - definition [ref=f2e212]: mer. 2 déc. 2026 à 06:15
                  - generic [ref=f2e213]:
                    - term [ref=f2e214]: Fin
                    - definition [ref=f2e219]: mer. 2 déc. 2026 à 10:15
                  - generic [ref=f2e220]:
                    - term [ref=f2e221]: Lieu
                    - definition [ref=f2e226]: Corniche de Ngor, Dakar
                  - generic [ref=f2e227]:
                    - term [ref=f2e228]: Jauge déclarée
                    - definition [ref=f2e235]: 100 personnes
                - generic [ref=f2e236]:
                  - 'region "Carte : Corniche de Ngor" [ref=f2e237]':
                    - generic:
                      - 'img "Emplacement : Corniche de Ngor" [ref=f2e238] [cursor=pointer]'
                      - generic [ref=f2e239]:
                        - strong [ref=f2e242]: Corniche de Ngor
                        - button "Fermer la bulle" [ref=f2e244] [cursor=pointer]: ×
                    - generic:
                      - generic [ref=f2e245]:
                        - button "Zoom avant" [ref=f2e246] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=f2e247] [cursor=pointer]: −
                      - generic [ref=f2e248]:
                        - text: ©
                        - link "Stadia Maps" [ref=f2e249] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=f2e250] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=f2e251] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - link "Voir l’itinéraire" [ref=f2e252] [cursor=pointer]:
                    - /url: https://www.google.com/maps/dir/?api=1&destination=14.693036,-17.446632
                - generic [ref=f2e262]:
                  - generic [ref=f2e263]:
                    - term [ref=f2e264]: Adresse
                    - definition [ref=f2e265]: 12, route de la Corniche, Ngor
                  - generic [ref=f2e266]:
                    - term [ref=f2e267]: Accès
                    - definition [ref=f2e268]: Entrée principale par la plage de Ngor.
                  - generic [ref=f2e269]:
                    - term [ref=f2e270]: Stationnement
                    - definition [ref=f2e271]: Parking surveillé devant le site.
                  - generic [ref=f2e272]:
                    - term [ref=f2e273]: Règlement
                    - definition [ref=f2e274]: Billet présenté sur téléphone, sans objet en verre.
              - region [ref=f2e275]:
                - heading "Description" [level=2] [ref=f2e276]
                - paragraph [ref=f2e277]: "Soirée de la recette : vente en ligne et au guichet, scan, annulation et finance. Données fictives."
              - region [ref=f2e278]:
                - heading "Programme" [level=2] [ref=f2e279]
                - list [ref=f2e280]:
                  - listitem [ref=f2e281]:
                    - generic [ref=f2e282]: 20:30
                    - generic [ref=f2e283]:
                      - generic [ref=f2e284]:
                        - generic [ref=f2e285]: Grand cercle de recette
                        - generic [ref=f2e286]: Artiste
                      - paragraph [ref=f2e288]: Ensemble des Almadies
              - region [ref=f2e289]:
                - heading "Catégories et prix" [level=2] [ref=f2e290]
                - region "Catégories de billets, tous canaux et inactives comprises" [ref=f2e292]:
                  - table [ref=f2e293]:
                    - caption [ref=f2e294]: Catégories de billets, tous canaux et inactives comprises
                    - rowgroup [ref=f2e295]:
                      - row [ref=f2e296]:
                        - columnheader "Catégorie" [ref=f2e297]
                        - columnheader "Prix" [ref=f2e298]
                        - columnheader "Quota" [ref=f2e299]
                        - columnheader "Période de vente" [ref=f2e300]
                        - columnheader "Par commande" [ref=f2e301]
                        - columnheader "Au contrôle" [ref=f2e302]
                        - columnheader "Canaux et état" [ref=f2e303]
                    - rowgroup [ref=f2e304]:
                      - row [ref=f2e305]:
                        - cell "Standard" [ref=f2e306]
                        - cell "6 000 F CFA" [ref=f2e309]
                        - cell "50" [ref=f2e310]
                        - cell "Dès la publication · jusqu’à l’événement" [ref=f2e311]
                        - cell "10 au plus" [ref=f2e313]
                        - cell "Blanc Aucune consigne" [ref=f2e314]:
                          - generic [ref=f2e315]:
                            - generic [ref=f2e316]: Blanc
                            - generic [ref=f2e319]: Aucune consigne
                        - cell "En ligne et au guichet Active" [ref=f2e320]:
                          - generic [ref=f2e321]:
                            - generic [ref=f2e322]: En ligne et au guichet
                            - generic [ref=f2e324]: Active
                      - row [ref=f2e326]:
                        - cell "Sur place" [ref=f2e327]
                        - cell "5 000 F CFA" [ref=f2e330]
                        - cell "20" [ref=f2e331]
                        - cell "Dès la publication · jusqu’à l’événement" [ref=f2e332]
                        - cell "10 au plus" [ref=f2e334]
                        - cell "Noir Aucune consigne" [ref=f2e335]:
                          - generic [ref=f2e336]:
                            - generic [ref=f2e337]: Noir
                            - generic [ref=f2e340]: Aucune consigne
                        - cell "Sur place uniquement Active" [ref=f2e341]:
                          - generic [ref=f2e342]:
                            - generic [ref=f2e343]: Sur place uniquement
                            - generic [ref=f2e345]: Active
                      - row [ref=f2e347]:
                        - cell "Invitations" [ref=f2e348]
                        - cell "Gratuit" [ref=f2e351]
                        - cell "10" [ref=f2e352]
                        - cell "Dès la publication · jusqu’à l’événement" [ref=f2e353]
                        - cell "10 au plus" [ref=f2e355]
                        - cell "Violet Aucune consigne" [ref=f2e356]:
                          - generic [ref=f2e357]:
                            - generic [ref=f2e358]: Violet
                            - generic [ref=f2e361]: Aucune consigne
                        - cell "Invitations seulement Active" [ref=f2e362]:
                          - generic [ref=f2e363]:
                            - generic [ref=f2e364]: Invitations seulement
                            - generic [ref=f2e366]: Active
                      - row [ref=f2e368]:
                        - cell "Découverte" [ref=f2e369]
                        - cell "Gratuit" [ref=f2e372]
                        - cell "20" [ref=f2e373]
                        - cell "Dès la publication · jusqu’à l’événement" [ref=f2e374]
                        - cell "10 au plus" [ref=f2e376]
                        - cell "Rose Aucune consigne" [ref=f2e377]:
                          - generic [ref=f2e378]:
                            - generic [ref=f2e379]: Rose
                            - generic [ref=f2e382]: Aucune consigne
                        - cell "En ligne uniquement Active" [ref=f2e383]:
                          - generic [ref=f2e384]:
                            - generic [ref=f2e385]: En ligne uniquement
                            - generic [ref=f2e387]: Active
              - region [ref=f2e389]:
                - heading "Contrôle à l’entrée" [level=2] [ref=f2e390]
                - paragraph [ref=f2e391]: "Une seule entrée : chaque contrôleur laisse entrer toutes les catégories."
            - generic [ref=f2e392]:
              - region [ref=f2e393]:
                - heading "Affiche" [level=2] [ref=f2e394]
                - img "Affiche de « Recette — Nuit de Ngor 10.13.20 »" [ref=f2e395]
              - region [ref=f2e396]:
                - heading "Organisateur" [level=2] [ref=f2e397]
                - generic [ref=f2e398]:
                  - generic [ref=f2e399]:
                    - term [ref=f2e400]: Structure
                    - definition [ref=f2e406]:
                      - text: Recette Productions 10.13.20
                      - generic [ref=f2e407]: Recette Productions 10.13.20 (enseigne)
                      - generic [ref=f2e408]: Compte validé
                  - generic [ref=f2e411]:
                    - term [ref=f2e412]: Responsable
                    - definition [ref=f2e419]: Mame Recette
                  - generic [ref=f2e420]:
                    - term [ref=f2e421]: Téléphone
                    - definition [ref=f2e425]:
                      - link "+221770000858" [ref=f2e426] [cursor=pointer]:
                        - /url: tel:+221770000858
                  - generic [ref=f2e427]:
                    - term [ref=f2e428]: Email
                    - definition [ref=f2e433]:
                      - link "p1.0000858@recette.eventvillage.local" [ref=f2e434] [cursor=pointer]:
                        - /url: mailto:p1.0000858@recette.eventvillage.local
                  - generic [ref=f2e435]:
                    - term [ref=f2e436]: Ville
                    - definition [ref=f2e441]: Dakar
              - region [ref=f2e442]:
                - heading "Historique des statuts" [level=2] [ref=f2e443]
                - list [ref=f2e444]:
                  - listitem [ref=f2e445]:
                    - paragraph [ref=f2e447]: En attente de validation → Validé
                    - paragraph [ref=f2e448]: Elhadji SuperAdmin (Administration) · Changement de statut
                    - paragraph [ref=f2e449]:
                      - time [ref=f2e450]: mar. 1 déc. 2026 à 10:13
                  - listitem [ref=f2e451]:
                    - paragraph [ref=f2e453]: Brouillon → En attente de validation
                    - paragraph [ref=f2e454]: Mame Recette (Partenaire) · Changement de statut
                    - paragraph [ref=f2e455]:
                      - time [ref=f2e456]: mar. 1 déc. 2026 à 10:13
                  - listitem [ref=f2e457]:
                    - paragraph [ref=f2e459]: "Création : Brouillon"
                    - paragraph [ref=f2e460]: Mame Recette (Partenaire) · Création
                    - paragraph [ref=f2e461]:
                      - time [ref=f2e462]: mar. 1 déc. 2026 à 10:13
  - alert [ref=f2e463]
```

# Test source

```ts
  247 | export async function openTab(page: Page, name: RegExp): Promise<void> {
  248 |     const tab = page.getByRole('tab', { name });
  249 |     await tab.click();
  250 |     await expect(tab).toHaveAttribute('aria-selected', 'true');
  251 | }
  252 | 
  253 | /** Tickets des SMS déjà reçus par ce numéro : repère avant une demande de code. */
  254 | export async function smsSeen(phone: string): Promise<Set<string>> {
  255 |     return new Set((await fakeSmsTo(phone)).map((m) => m.ticket));
  256 | }
  257 | 
  258 | /**
  259 |  * Code à 6 chiffres du dernier SMS reçu par ce numéro depuis le repère. Aucune route de test dans l'application : le code
  260 |  * n'est lu que sur le faux MTarget. Attente plafonnée : l'envoi est synchrone côté application.
  261 |  */
  262 | export async function smsCode(phone: string, seen: ReadonlySet<string>, what: string): Promise<string> {
  263 |     let code = '';
  264 |     await expect.poll(async () => {
  265 |         const fresh = (await fakeSmsTo(phone)).filter((m) => !seen.has(m.ticket));
  266 |         code = fresh.map((m) => /(?<!\d)\d{6}(?!\d)/.exec(m.message)?.[0] ?? '').find(Boolean) ?? '';
  267 |         return code;
  268 |     }, { message: `${what} : code à 6 chiffres reçu par SMS sur le faux MTarget`, timeout: 20_000, intervals: [250, 500, 1000] }).toMatch(/^\d{6}$/);
  269 |     return code;
  270 | }
  271 | 
  272 | /** Code saisi dans OtpInput : le premier champ accepte les 6 chiffres (remplissage automatique du code reçu). */
  273 | export async function fillOtp(page: Page, code: string): Promise<void> {
  274 |     await page.getByRole('textbox', { name: /^chiffre 1 sur 6$/i }).fill(code);
  275 |     await expect(page.getByRole('textbox', { name: /^chiffre 6 sur 6$/i }), 'code réparti sur les 6 champs').toHaveValue(code.slice(-1));
  276 | }
  277 | 
  278 | /** Valeur courante d'un réglage de platform_settings (contrat I1 : { value }). */
  279 | export async function settingValue(key: string): Promise<unknown> {
  280 |     const { data, error } = await serviceClient().from('platform_settings').select('value').eq('key', key).maybeSingle();
  281 |     if (error) throw new Error(`[e2e] réglage ${key} : ${error.message}`);
  282 |     if (!data) throw new Error(`[e2e] réglage ${key} absent de platform_settings`);
  283 |     return (data.value as { value?: unknown } | null)?.value;
  284 | }
  285 | 
  286 | /** Réglage écrit comme la route, par finance_setting_set : remise en état après la recette, jamais une étape du parcours. */
  287 | export async function restoreSetting(key: string, value: unknown, superadminId: string): Promise<void> {
  288 |     const { data, error } = await serviceClient().rpc('finance_setting_set', {
  289 |         p_key: key, p_value: { value }, p_actor: superadminId, p_reason: 'Remise en état après la recette e2e (lot 8).',
  290 |     });
  291 |     if (error) throw new Error(`[e2e] finance_setting_set ${key} : ${error.code ?? ''} ${error.message}`);
  292 |     if ((data as { ok?: boolean } | null)?.ok !== true) throw new Error(`[e2e] finance_setting_set ${key} refusé : ${JSON.stringify(data)}`);
  293 | }
  294 | 
  295 | /**
  296 |  * Boîte d'envoi vidée par la vraie route (Bearer CRON_SECRET, adaptateurs de l'application pointés sur les faux services),
  297 |  * passages répétés jusqu'à ce qu'aucune ligne due ne reste. Même hôte que run-e2e.mjs : le serveur écoute sur 127.0.0.1.
  298 |  */
  299 | export async function drainOutbox(what: string): Promise<number> {
  300 |     const secret = process.env.CRON_SECRET;
  301 |     if (!secret) throw new Error(`CRON_SECRET absente de ${e2eConfig().envFile} : la vraie route de l’envoyeur est protégée`);
  302 |     let total = 0;
  303 |     for (let i = 0; i < 30; i++) {
  304 |         const res = await fetch(`http://127.0.0.1:${new URL(APP_URL).port}/api/cron/notifications-dispatch`, { method: 'GET', headers: { authorization: `Bearer ${secret}` } });
  305 |         const text = await res.text();
  306 |         if (res.status !== 200) throw new Error(`${what} : route de l’envoyeur, HTTP ${res.status} ${text.slice(0, 300)}`);
  307 |         let report: { claimed?: unknown };
  308 |         try {
  309 |             report = JSON.parse(text) as { claimed?: unknown };
  310 |         } catch (err) {
  311 |             throw new Error(`${what} : réponse de l’envoyeur illisible (${err instanceof Error ? err.message : String(err)}) : ${text.slice(0, 300)}`);
  312 |         }
  313 |         const claimed = Number(report.claimed);
  314 |         if (!Number.isInteger(claimed)) throw new Error(`${what} : réponse de l’envoyeur sans « claimed » : ${text.slice(0, 300)}`);
  315 |         if (claimed === 0) {
  316 |             console.log(`[e2e][recette] ${what} : ${total} ligne(s) envoyée(s) par la vraie route`);
  317 |             return total;
  318 |         }
  319 |         total += claimed;
  320 |     }
  321 |     throw new Error(`${what} : lignes encore dues après 30 passages de l’envoyeur (${total} réservées)`);
  322 | }
  323 | 
  324 | const INVARIANTS_SCRIPT = path.join('scripts', 'e2e', 'invariants-run.ts');
  325 | 
  326 | /**
  327 |  * Invariants (a) à (v) sur toute la base locale, boîte d'envoi d'abord vidée par la vraie route (L79) : le script exige de
  328 |  * ne trouver aucune ligne due, ses faux adaptateurs l'enverraient dans le vide. Journaux [INVARIANT-…] recopiés dans e2e.log.
  329 |  */
  330 | export async function assertInvariants(label: string): Promise<void> {
  331 |     await drainOutbox(`avant les invariants ${label}`);
  332 |     e2eConfig(); // .env.e2e chargé et URL locales vérifiées avant de lancer le script
  333 |     const r = spawnSync(process.execPath, ['--import', 'tsx', '--import', './tests/helpers/env.ts', INVARIANTS_SCRIPT, label], {
  334 |         cwd: process.cwd(), env: { ...process.env, EV_ENV_FILE: E2E_ENV_FILE }, encoding: 'utf8', timeout: 180_000, maxBuffer: 16 * 1024 * 1024,
  335 |     });
  336 |     if (r.error) throw new Error(`[e2e][recette] ${INVARIANTS_SCRIPT} ${label} : ${r.error.message}`);
  337 |     const out = (r.stdout ?? '').trim().split(/\r?\n/).filter(Boolean);
  338 |     for (const line of out) if (line.startsWith('[INVARIANT')) console.log(line);
  339 |     if (r.status !== 0) throw new Error(`[e2e][recette] invariants ${label} : code ${r.status}\n${(r.stderr ?? '').slice(-3000)}\n${out.slice(-10).join('\n')}`);
  340 |     const last = out[out.length - 1] ?? '';
  341 |     let reserved: unknown;
  342 |     try {
  343 |         reserved = (JSON.parse(last) as { reserved?: unknown }).reserved;
  344 |     } catch (err) {
  345 |         throw new Error(`[e2e][recette] invariants ${label} : réponse illisible (${err instanceof Error ? err.message : String(err)}) : ${last.slice(0, 300)}`);
  346 |     }
> 347 |     expect(reserved, `invariants ${label} : lignes de la boîte d’envoi trouvées dues après le passage de la vraie route`).toBe(0);
      |                                                                                                                           ^ Error: invariants recette-partenaire : lignes de la boîte d’envoi trouvées dues après le passage de la vraie route
  348 | }
  349 | 
```
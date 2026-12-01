# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: recette.spec.ts >> acte 10 [partenaire] [contrôleur] [client] : grande soirée, deux zones, trois portes, liste des invités, mauvaise zone, double entrée, catégorie épuisée puis réouverte
- Location: e2e/recette.spec.ts:1228:5

# Error details

```
Error: invariants recette-grande-soiree : lignes de la boîte d’envoi trouvées dues après le passage de la vraie route

expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 1
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e2]:
    - complementary [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f5e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f5e16]:
        - generic [ref=f5e17]: Administration
        - link "Tableau de bord" [ref=f5e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f5e29]:
          - paragraph [ref=f5e30]: Gestion
          - generic [ref=f5e31]:
            - link "Événements" [ref=f5e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=f5e69]:
          - paragraph [ref=f5e70]: Finances
          - link "Finance" [ref=f5e72] [cursor=pointer]:
            - /url: /admin/finance
        - generic [ref=f5e76]:
          - paragraph [ref=f5e77]: Engagement
          - generic [ref=f5e78]:
            - link "Parrainage" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=f5e84] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e89] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e93]:
          - paragraph [ref=f5e94]: Système
          - generic [ref=f5e95]:
            - link "Réglages" [ref=f5e96] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e101] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=f5e119] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=f5e127] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e133] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e138]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e139] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e141]: ES
          - generic [ref=f5e142]:
            - generic [ref=f5e143]: Elhadji SuperAdmin
            - generic [ref=f5e144]: Super-administrateur
        - generic [ref=f5e145]:
          - button "Se déconnecter" [ref=f5e146] [cursor=pointer]
          - button "Basculer le thème" [ref=f5e151] [cursor=pointer]
    - generic [ref=f5e155]:
      - banner [ref=f5e156]:
        - link "Rechercher un événement…" [ref=f5e158] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e163]:
          - button "Notifications, 99+ non lues" [ref=f5e165] [cursor=pointer]:
            - generic [ref=f5e169]: 99+
          - button "Elhadji SuperAdmin" [ref=f5e171] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e172]: ES
      - main [ref=f5e174]:
        - generic [ref=f5e176]:
          - generic [ref=f5e178]:
            - generic [ref=f5e179]:
              - heading "Tableau de bord" [level=1] [ref=f5e180]
              - paragraph [ref=f5e181]: Dossiers à traiter et vue d’ensemble de la plateforme.
            - generic [ref=f5e182]:
              - status [ref=f5e183]: Mis à jour à 09:13
              - button "Actualiser" [ref=f5e185] [cursor=pointer]
          - region [ref=f5e193]:
            - heading "À faire aujourd’hui" [level=2] [ref=f5e194]
            - list [ref=f5e195]:
              - listitem [ref=f5e196]:
                - paragraph [ref=f5e202]: "Argent qui attend : 2 versements à reprendre, aucune créance"
                - paragraph [ref=f5e203]: 40 950 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes.
                - link "Voir l’argent qui attend" [ref=f5e204] [cursor=pointer]:
                  - /url: "#argent-qui-attend"
              - listitem [ref=f5e209]:
                - paragraph [ref=f5e216]: 4 événements à valider
                - paragraph [ref=f5e217]: Le plus ancien attend depuis moins d’une heure.
                - link "Examiner les événements" [ref=f5e218] [cursor=pointer]:
                  - /url: /admin/events?status=EN_ATTENTE
              - listitem [ref=f5e223]:
                - paragraph [ref=f5e230]: 3 événements suspendus à décider
                - paragraph [ref=f5e231]: "3 à venir : réactivez-les ou annulez-les."
                - link "Voir les événements suspendus" [ref=f5e232] [cursor=pointer]:
                  - /url: /admin/events?status=SUSPENDU
              - listitem [ref=f5e237]:
                - paragraph [ref=f5e243]: 1 écart de caisse à valider
                - paragraph [ref=f5e244]: "Événement : « Nuit du Sabar — édition d’automne ». Recomptez l’argent avec le contrôleur avant de valider."
                - link "Voir la caisse" [ref=f5e245] [cursor=pointer]:
                  - /url: /partner/events/f6121bba-ac2d-4a1f-8af7-db5315f2d5d6?tab=caisse
            - list "À jour" [ref=f5e250]:
              - listitem [ref=f5e251]: "Candidatures de partenaires : aucune"
              - listitem [ref=f5e255]: "Envois en échec aujourd’hui : aucun"
              - listitem [ref=f5e259]: "SMS optionnels : sous le seuil d’alerte"
          - region [ref=f5e264]:
            - heading "Argent qui attend" [level=2] [ref=f5e265]
            - list [ref=f5e266]:
              - listitem [ref=f5e267]:
                - paragraph [ref=f5e273]: 2 versements à reprendre
                - paragraph [ref=f5e274]: 40 950 F CFA que des clients ou des partenaires attendent depuis plus de 30 minutes.
                - link "Traiter les versements" [ref=f5e275] [cursor=pointer]:
                  - /url: /admin/finance#versements-a-reprendre
              - listitem [ref=f5e280]:
                - paragraph [ref=f5e289]: 4 remboursements à verser
                - paragraph [ref=f5e290]: 66 150 F CFA demandés et pas encore reçus par les clients.
                - link "Voir les remboursements" [ref=f5e291] [cursor=pointer]:
                  - /url: /admin/finance#remboursements-a-verser
            - list "À jour" [ref=f5e296]:
              - listitem [ref=f5e297]: "Créances : aucune"
          - region [ref=f5e301]:
            - heading "Indicateurs" [level=2] [ref=f5e302]
            - generic [ref=f5e303]:
              - generic [ref=f5e304]:
                - paragraph [ref=f5e306]: Gagné par Event Village
                - paragraph [ref=f5e310]: 20 615,99 F CFA
                - paragraph [ref=f5e311]: Ce mois-ci, le 1er décembre 2026. Détail sur la page Finance.
              - generic [ref=f5e312]:
                - paragraph [ref=f5e314]: Encaissé ce mois-ci
                - paragraph [ref=f5e319]: 798 600 F CFA
                - paragraph [ref=f5e320]: Paiements en ligne, frais de service compris.
              - generic [ref=f5e321]:
                - paragraph [ref=f5e323]: Partenaires validés
                - paragraph [ref=f5e329]: "6"
                - paragraph [ref=f5e330]: sur 7 inscrits
              - generic [ref=f5e331]:
                - paragraph [ref=f5e333]: Utilisateurs inscrits
                - paragraph [ref=f5e340]: "49"
                - paragraph [ref=f5e341]: 0 ambassadeur(s) actif(s)
          - region [ref=f5e342]:
            - generic [ref=f5e343]:
              - heading "Candidatures des partenaires" [level=2] [ref=f5e344]
              - paragraph [ref=f5e345]: Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.
            - tablist "Statut des candidatures" [ref=f5e347]:
              - tab "En attente , 0" [ref=f5e348] [cursor=pointer]:
                - generic [ref=f5e349]: En attente
                - generic [ref=f5e350]:
                  - generic [ref=f5e351]: ","
                  - text: "0"
              - tab "Validés , 6" [ref=f5e352] [cursor=pointer]:
                - generic [ref=f5e353]: Validés
                - generic [ref=f5e354]:
                  - generic [ref=f5e355]: ","
                  - text: "6"
              - tab "Refusés , 0" [ref=f5e356] [cursor=pointer]:
                - generic [ref=f5e357]: Refusés
                - generic [ref=f5e358]:
                  - generic [ref=f5e359]: ","
                  - text: "0"
              - tab "Tous , 7" [selected] [ref=f5e360] [cursor=pointer]:
                - generic [ref=f5e361]: Tous
                - generic [ref=f5e362]:
                  - generic [ref=f5e363]: ","
                  - text: "7"
            - tabpanel "Tous , 7" [ref=f5e364]:
              - region "Candidatures des partenaires" [ref=f5e366]:
                - table [ref=f5e367]:
                  - caption [ref=f5e368]: Candidatures des partenaires
                  - rowgroup [ref=f5e369]:
                    - row [ref=f5e370]:
                      - columnheader "Partenaire" [ref=f5e371]
                      - columnheader "Responsable" [ref=f5e372]
                      - columnheader "Statut" [ref=f5e373]
                      - columnheader "Inscrit le" [ref=f5e374]
                      - columnheader "Actions" [ref=f5e375]
                  - rowgroup [ref=f5e376]:
                    - row [ref=f5e377]:
                      - cell "Recette Productions 09.12.39 Recette Productions 09.12.39 (enseigne) Organisateur" [ref=f5e378]:
                        - generic [ref=f5e379]:
                          - generic [ref=f5e380]: Recette Productions 09.12.39
                          - generic [ref=f5e381]: Recette Productions 09.12.39 (enseigne)
                          - generic [ref=f5e382]: Organisateur
                      - cell "Mame Recette +221776359659 Dakar" [ref=f5e385]:
                        - generic [ref=f5e386]:
                          - generic [ref=f5e387]: Mame Recette
                          - generic [ref=f5e388]: "+221776359659"
                          - generic [ref=f5e389]: Dakar
                      - cell "Suspendu" [ref=f5e390]
                      - cell [ref=f5e393]:
                        - time [ref=f5e394]: mar. 1 déc. 2026 à 09:12
                      - cell [ref=f5e395]:
                        - button "Dossier" [ref=f5e397] [cursor=pointer]
                    - row [ref=f5e403]:
                      - cell "Teranga Découvertes Organisateur" [ref=f5e404]:
                        - generic [ref=f5e405]:
                          - generic [ref=f5e406]: Teranga Découvertes
                          - generic [ref=f5e407]: Organisateur
                      - cell "Ndèye Gning +221700000109 Rufisque" [ref=f5e410]:
                        - generic [ref=f5e411]:
                          - generic [ref=f5e412]: Ndèye Gning
                          - generic [ref=f5e413]: "+221700000109"
                          - generic [ref=f5e414]: Rufisque
                      - cell "Validé" [ref=f5e415]
                      - cell [ref=f5e418]:
                        - time [ref=f5e419]: mar. 1 déc. 2026 à 08:44
                      - cell [ref=f5e420]:
                        - button "Dossier" [ref=f5e422] [cursor=pointer]
                    - row [ref=f5e428]:
                      - cell "Atelier Petite-Côte Petite-Côte Événements Organisateur" [ref=f5e429]:
                        - generic [ref=f5e430]:
                          - generic [ref=f5e431]: Atelier Petite-Côte
                          - generic [ref=f5e432]: Petite-Côte Événements
                          - generic [ref=f5e433]: Organisateur
                      - cell "Khady Sarr +221700000103 Mbour" [ref=f5e436]:
                        - generic [ref=f5e437]:
                          - generic [ref=f5e438]: Khady Sarr
                          - generic [ref=f5e439]: "+221700000103"
                          - generic [ref=f5e440]: Mbour
                      - cell "Validé" [ref=f5e441]
                      - cell [ref=f5e444]:
                        - time [ref=f5e445]: mar. 1 déc. 2026 à 08:44
                      - cell [ref=f5e446]:
                        - button "Dossier" [ref=f5e448] [cursor=pointer]
                    - row [ref=f5e454]:
                      - cell "Sine-Saloum Culture & Loisirs Saloum Culture Organisateur" [ref=f5e455]:
                        - generic [ref=f5e456]:
                          - generic [ref=f5e457]: Sine-Saloum Culture & Loisirs
                          - generic [ref=f5e458]: Saloum Culture
                          - generic [ref=f5e459]: Organisateur
                      - cell "Ousmane Faye +221700000102 Kaolack" [ref=f5e462]:
                        - generic [ref=f5e463]:
                          - generic [ref=f5e464]: Ousmane Faye
                          - generic [ref=f5e465]: "+221700000102"
                          - generic [ref=f5e466]: Kaolack
                      - cell "Validé" [ref=f5e467]
                      - cell [ref=f5e470]:
                        - time [ref=f5e471]: mar. 1 déc. 2026 à 08:44
                      - cell [ref=f5e472]:
                        - button "Dossier" [ref=f5e474] [cursor=pointer]
                    - row [ref=f5e480]:
                      - cell "Baobab Scène Productions Baobab Scène Organisateur" [ref=f5e481]:
                        - generic [ref=f5e482]:
                          - generic [ref=f5e483]: Baobab Scène Productions
                          - generic [ref=f5e484]: Baobab Scène
                          - generic [ref=f5e485]: Organisateur
                      - cell "Mariama Ndiaye +221700000101 Dakar" [ref=f5e488]:
                        - generic [ref=f5e489]:
                          - generic [ref=f5e490]: Mariama Ndiaye
                          - generic [ref=f5e491]: "+221700000101"
                          - generic [ref=f5e492]: Dakar
                      - cell "Validé" [ref=f5e493]
                      - cell [ref=f5e496]:
                        - time [ref=f5e497]: mar. 1 déc. 2026 à 08:44
                      - cell [ref=f5e498]:
                        - button "Dossier" [ref=f5e500] [cursor=pointer]
                    - row [ref=f5e506]:
                      - cell "TEST Organisateur B Orga B (test) Organisateur" [ref=f5e507]:
                        - generic [ref=f5e508]:
                          - generic [ref=f5e509]: TEST Organisateur B
                          - generic [ref=f5e510]: Orga B (test)
                          - generic [ref=f5e511]: Organisateur
                      - cell "Bassirou OrgaB +221700000004 Thiès" [ref=f5e514]:
                        - generic [ref=f5e515]:
                          - generic [ref=f5e516]: Bassirou OrgaB
                          - generic [ref=f5e517]: "+221700000004"
                          - generic [ref=f5e518]: Thiès
                      - cell "Validé" [ref=f5e519]
                      - cell [ref=f5e522]:
                        - time [ref=f5e523]: mar. 1 déc. 2026 à 08:44
                      - cell [ref=f5e524]:
                        - button "Dossier" [ref=f5e526] [cursor=pointer]
                    - row [ref=f5e532]:
                      - cell "TEST Organisateur A Orga A (test) Organisateur" [ref=f5e533]:
                        - generic [ref=f5e534]:
                          - generic [ref=f5e535]: TEST Organisateur A
                          - generic [ref=f5e536]: Orga A (test)
                          - generic [ref=f5e537]: Organisateur
                      - cell "Aïssatou OrgaA +221700000003 Dakar" [ref=f5e540]:
                        - generic [ref=f5e541]:
                          - generic [ref=f5e542]: Aïssatou OrgaA
                          - generic [ref=f5e543]: "+221700000003"
                          - generic [ref=f5e544]: Dakar
                      - cell "Validé" [ref=f5e545]
                      - cell [ref=f5e548]:
                        - time [ref=f5e549]: mar. 1 déc. 2026 à 08:44
                      - cell [ref=f5e550]:
                        - button "Dossier" [ref=f5e552] [cursor=pointer]
          - region [ref=f5e558]:
            - heading "Raccourcis" [level=2] [ref=f5e559]
            - generic [ref=f5e560]:
              - link "Parrainage et ambassadeurs" [ref=f5e561] [cursor=pointer]:
                - /url: /admin/referral
              - link "Journal d’audit" [ref=f5e567] [cursor=pointer]:
                - /url: /admin/audit
              - link "Catalogues et services" [ref=f5e572] [cursor=pointer]:
                - /url: /admin/services
  - alert [ref=f5e579]
```

# Test source

```ts
  277 | export async function openTab(page: Page, name: RegExp): Promise<void> {
  278 |     const tab = page.getByRole('tab', { name });
  279 |     await tab.click();
  280 |     await expect(tab).toHaveAttribute('aria-selected', 'true');
  281 | }
  282 | 
  283 | /** Tickets des SMS déjà reçus par ce numéro : repère avant une demande de code. */
  284 | export async function smsSeen(phone: string): Promise<Set<string>> {
  285 |     return new Set((await fakeSmsTo(phone)).map((m) => m.ticket));
  286 | }
  287 | 
  288 | /**
  289 |  * Code à 6 chiffres du dernier SMS reçu par ce numéro depuis le repère. Aucune route de test dans l'application : le code
  290 |  * n'est lu que sur le faux MTarget. Attente plafonnée : l'envoi est synchrone côté application.
  291 |  */
  292 | export async function smsCode(phone: string, seen: ReadonlySet<string>, what: string): Promise<string> {
  293 |     let code = '';
  294 |     await expect.poll(async () => {
  295 |         const fresh = (await fakeSmsTo(phone)).filter((m) => !seen.has(m.ticket));
  296 |         code = fresh.map((m) => /(?<!\d)\d{6}(?!\d)/.exec(m.message)?.[0] ?? '').find(Boolean) ?? '';
  297 |         return code;
  298 |     }, { message: `${what} : code à 6 chiffres reçu par SMS sur le faux MTarget`, timeout: 20_000, intervals: [250, 500, 1000] }).toMatch(/^\d{6}$/);
  299 |     return code;
  300 | }
  301 | 
  302 | /** Code saisi dans OtpInput : le premier champ accepte les 6 chiffres (remplissage automatique du code reçu). */
  303 | export async function fillOtp(page: Page, code: string): Promise<void> {
  304 |     await page.getByRole('textbox', { name: /^chiffre 1 sur 6$/i }).fill(code);
  305 |     await expect(page.getByRole('textbox', { name: /^chiffre 6 sur 6$/i }), 'code réparti sur les 6 champs').toHaveValue(code.slice(-1));
  306 | }
  307 | 
  308 | /** Valeur courante d'un réglage de platform_settings (contrat I1 : { value }). */
  309 | export async function settingValue(key: string): Promise<unknown> {
  310 |     const { data, error } = await serviceClient().from('platform_settings').select('value').eq('key', key).maybeSingle();
  311 |     if (error) throw new Error(`[e2e] réglage ${key} : ${error.message}`);
  312 |     if (!data) throw new Error(`[e2e] réglage ${key} absent de platform_settings`);
  313 |     return (data.value as { value?: unknown } | null)?.value;
  314 | }
  315 | 
  316 | /** Réglage écrit comme la route, par finance_setting_set : remise en état après la recette, jamais une étape du parcours. */
  317 | export async function restoreSetting(key: string, value: unknown, superadminId: string): Promise<void> {
  318 |     const { data, error } = await serviceClient().rpc('finance_setting_set', {
  319 |         p_key: key, p_value: { value }, p_actor: superadminId, p_reason: 'Remise en état après la recette e2e (lot 8).',
  320 |     });
  321 |     if (error) throw new Error(`[e2e] finance_setting_set ${key} : ${error.code ?? ''} ${error.message}`);
  322 |     if ((data as { ok?: boolean } | null)?.ok !== true) throw new Error(`[e2e] finance_setting_set ${key} refusé : ${JSON.stringify(data)}`);
  323 | }
  324 | 
  325 | /**
  326 |  * Boîte d'envoi vidée par la vraie route (Bearer CRON_SECRET, adaptateurs de l'application pointés sur les faux services),
  327 |  * passages répétés jusqu'à ce qu'aucune ligne due ne reste. Même hôte que run-e2e.mjs : le serveur écoute sur 127.0.0.1.
  328 |  */
  329 | export async function drainOutbox(what: string): Promise<number> {
  330 |     const secret = process.env.CRON_SECRET;
  331 |     if (!secret) throw new Error(`CRON_SECRET absente de ${e2eConfig().envFile} : la vraie route de l’envoyeur est protégée`);
  332 |     let total = 0;
  333 |     for (let i = 0; i < 30; i++) {
  334 |         const res = await fetch(`http://127.0.0.1:${new URL(APP_URL).port}/api/cron/notifications-dispatch`, { method: 'GET', headers: { authorization: `Bearer ${secret}` } });
  335 |         const text = await res.text();
  336 |         if (res.status !== 200) throw new Error(`${what} : route de l’envoyeur, HTTP ${res.status} ${text.slice(0, 300)}`);
  337 |         let report: { claimed?: unknown };
  338 |         try {
  339 |             report = JSON.parse(text) as { claimed?: unknown };
  340 |         } catch (err) {
  341 |             throw new Error(`${what} : réponse de l’envoyeur illisible (${err instanceof Error ? err.message : String(err)}) : ${text.slice(0, 300)}`);
  342 |         }
  343 |         const claimed = Number(report.claimed);
  344 |         if (!Number.isInteger(claimed)) throw new Error(`${what} : réponse de l’envoyeur sans « claimed » : ${text.slice(0, 300)}`);
  345 |         if (claimed === 0) {
  346 |             console.log(`[e2e][recette] ${what} : ${total} ligne(s) envoyée(s) par la vraie route`);
  347 |             return total;
  348 |         }
  349 |         total += claimed;
  350 |     }
  351 |     throw new Error(`${what} : lignes encore dues après 30 passages de l’envoyeur (${total} réservées)`);
  352 | }
  353 | 
  354 | const INVARIANTS_SCRIPT = path.join('scripts', 'e2e', 'invariants-run.ts');
  355 | 
  356 | /**
  357 |  * Invariants (a) à (v) sur toute la base locale, boîte d'envoi d'abord vidée par la vraie route (L79) : le script exige de
  358 |  * ne trouver aucune ligne due, ses faux adaptateurs l'enverraient dans le vide. Journaux [INVARIANT-…] recopiés dans e2e.log.
  359 |  */
  360 | export async function assertInvariants(label: string): Promise<void> {
  361 |     await drainOutbox(`avant les invariants ${label}`);
  362 |     e2eConfig(); // .env.e2e chargé et URL locales vérifiées avant de lancer le script
  363 |     const r = spawnSync(process.execPath, ['--import', 'tsx', '--import', './tests/helpers/env.ts', INVARIANTS_SCRIPT, label], {
  364 |         cwd: process.cwd(), env: { ...process.env, EV_ENV_FILE: E2E_ENV_FILE }, encoding: 'utf8', timeout: 180_000, maxBuffer: 16 * 1024 * 1024,
  365 |     });
  366 |     if (r.error) throw new Error(`[e2e][recette] ${INVARIANTS_SCRIPT} ${label} : ${r.error.message}`);
  367 |     const out = (r.stdout ?? '').trim().split(/\r?\n/).filter(Boolean);
  368 |     for (const line of out) if (line.startsWith('[INVARIANT')) console.log(line);
  369 |     if (r.status !== 0) throw new Error(`[e2e][recette] invariants ${label} : code ${r.status}\n${(r.stderr ?? '').slice(-3000)}\n${out.slice(-10).join('\n')}`);
  370 |     const last = out[out.length - 1] ?? '';
  371 |     let reserved: unknown;
  372 |     try {
  373 |         reserved = (JSON.parse(last) as { reserved?: unknown }).reserved;
  374 |     } catch (err) {
  375 |         throw new Error(`[e2e][recette] invariants ${label} : réponse illisible (${err instanceof Error ? err.message : String(err)}) : ${last.slice(0, 300)}`);
  376 |     }
> 377 |     expect(reserved, `invariants ${label} : lignes de la boîte d’envoi trouvées dues après le passage de la vraie route`).toBe(0);
      |                                                                                                                           ^ Error: invariants recette-grande-soiree : lignes de la boîte d’envoi trouvées dues après le passage de la vraie route
  378 | }
  379 | 
```
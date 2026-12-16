# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> org-tables-liste — Établissement — mes établissements (validés, en attente, refusé avec son motif)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de org-tables-liste__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]:
              - heading "Mes établissements" [level=1] [ref=e47]
              - paragraph [ref=e48]: 8 établissements · 1 réservation aujourd’hui.
            - generic [ref=e49]:
              - link "Recettes" [ref=e50] [cursor=pointer]:
                - /url: /partner/tables/recettes
              - link "Ajouter un établissement" [ref=e56] [cursor=pointer]:
                - /url: /partner/tables/edition/nouveau
          - generic [ref=e60]:
            - status [ref=e61]:
              - generic [ref=e66]:
                - paragraph [ref=e67]: Une demande attend votre réponse
                - generic [ref=e68]: Ouvrez le planning de l’établissement concerné pour accepter ou refuser. Sans réponse à temps, la demande est annulée et le client remboursé.
            - article [ref=e69]:
              - generic [ref=e70]: Aucune photo
              - generic [ref=e78]:
                - generic [ref=e79]: Validé
                - generic [ref=e82]:
                  - heading "Le Fromager 222187" [level=2] [ref=e83]
                  - paragraph [ref=e84]: Restaurant · Dakar
                  - paragraph [ref=e85]:
                    - generic [ref=e89]: Rue 6, Médina
                - generic [ref=e90]:
                  - generic [ref=e91]:
                    - term [ref=e98]: tables
                    - definition [ref=e99]: "0"
                  - generic [ref=e100]:
                    - term [ref=e106]: réservations aujourd’hui
                    - definition [ref=e107]: "0"
                  - generic [ref=e108]:
                    - term [ref=e115]: à accepter
                    - definition [ref=e116]: "0"
                - generic [ref=e117]:
                  - link "Planning du jour" [ref=e118] [cursor=pointer]:
                    - /url: /partner/tables/ee0bc9e0-3664-4249-b7df-0e62439dd784
                  - link "Modifier" [ref=e123] [cursor=pointer]:
                    - /url: /partner/tables/edition/ee0bc9e0-3664-4249-b7df-0e62439dd784
            - article [ref=e129]:
              - generic [ref=e130]: Aucune photo
              - generic [ref=e138]:
                - generic [ref=e139]: Validé
                - generic [ref=e142]:
                  - heading "Chez Fatou 222187" [level=2] [ref=e143]
                  - paragraph [ref=e144]: Restaurant · Dakar
                  - paragraph [ref=e145]:
                    - generic [ref=e149]: Rue 6, Médina
                - generic [ref=e150]:
                  - generic [ref=e151]:
                    - term [ref=e158]: tables
                    - definition [ref=e159]: "0"
                  - generic [ref=e160]:
                    - term [ref=e166]: réservations aujourd’hui
                    - definition [ref=e167]: "0"
                  - generic [ref=e168]:
                    - term [ref=e175]: à accepter
                    - definition [ref=e176]: "0"
                - generic [ref=e177]:
                  - link "Planning du jour" [ref=e178] [cursor=pointer]:
                    - /url: /partner/tables/10ee0613-7c3f-48ab-97da-2c9d82f4b596
                  - link "Modifier" [ref=e183] [cursor=pointer]:
                    - /url: /partner/tables/edition/10ee0613-7c3f-48ab-97da-2c9d82f4b596
            - article [ref=e189]:
              - generic [ref=e190]: Aucune photo
              - generic [ref=e198]:
                - generic [ref=e199]: Validé
                - generic [ref=e202]:
                  - heading "Le Fromager 88e2ec" [level=2] [ref=e203]
                  - paragraph [ref=e204]: Restaurant · Dakar
                  - paragraph [ref=e205]:
                    - generic [ref=e209]: Avenue Blaise Diagne, Dakar
                - generic [ref=e210]:
                  - generic [ref=e211]:
                    - term [ref=e218]: tables
                    - definition [ref=e219]: "0"
                  - generic [ref=e220]:
                    - term [ref=e226]: réservations aujourd’hui
                    - definition [ref=e227]: "0"
                  - generic [ref=e228]:
                    - term [ref=e235]: à accepter
                    - definition [ref=e236]: "0"
                - generic [ref=e237]:
                  - link "Planning du jour" [ref=e238] [cursor=pointer]:
                    - /url: /partner/tables/2b4537d5-1a7f-48f3-84cc-1f931ca8ba26
                  - link "Modifier" [ref=e243] [cursor=pointer]:
                    - /url: /partner/tables/edition/2b4537d5-1a7f-48f3-84cc-1f931ca8ba26
            - article [ref=e249]:
              - generic [ref=e250]: Aucune photo
              - generic [ref=e258]:
                - generic [ref=e259]: Validé
                - generic [ref=e262]:
                  - heading "Le Baobab 88e2ec" [level=2] [ref=e263]
                  - paragraph [ref=e264]: Restaurant · Dakar
                  - paragraph [ref=e265]:
                    - generic [ref=e269]: Rue 10, Médina
                - generic [ref=e270]:
                  - generic [ref=e271]:
                    - term [ref=e278]: tables
                    - definition [ref=e279]: "0"
                  - generic [ref=e280]:
                    - term [ref=e286]: réservations aujourd’hui
                    - definition [ref=e287]: "0"
                  - generic [ref=e288]:
                    - term [ref=e295]: à accepter
                    - definition [ref=e296]: "0"
                - generic [ref=e297]:
                  - link "Planning du jour" [ref=e298] [cursor=pointer]:
                    - /url: /partner/tables/a03476de-e9e5-45ba-a895-b7bf9cea57e9
                  - link "Modifier" [ref=e303] [cursor=pointer]:
                    - /url: /partner/tables/edition/a03476de-e9e5-45ba-a895-b7bf9cea57e9
            - article [ref=e309]:
              - generic [ref=e312]:
                - generic [ref=e313]:
                  - generic [ref=e314]: Validé
                  - generic [ref=e316]: 1 demande à accepter
                - generic [ref=e324]:
                  - heading "Le Petit Jardin" [level=2] [ref=e325]
                  - paragraph [ref=e326]: Restaurant · Dakar
                  - paragraph [ref=e327]:
                    - generic [ref=e331]: Rue 10, Sicap Liberté 2
                - generic [ref=e332]:
                  - generic [ref=e333]:
                    - term [ref=e340]: tables
                    - definition [ref=e341]: "4"
                  - generic [ref=e342]:
                    - term [ref=e348]: réservation aujourd’hui
                    - definition [ref=e349]: "1"
                  - generic [ref=e350]:
                    - term [ref=e357]: à accepter
                    - definition [ref=e358]: "1"
                - generic [ref=e359]:
                  - link "Planning du jour" [ref=e360] [cursor=pointer]:
                    - /url: /partner/tables/3267d559-fe75-4799-8c39-2cde0f97fd03
                  - link "Modifier" [ref=e365] [cursor=pointer]:
                    - /url: /partner/tables/edition/3267d559-fe75-4799-8c39-2cde0f97fd03
            - article [ref=e371]:
              - generic [ref=e374]:
                - generic [ref=e375]: Refusé
                - generic [ref=e378]:
                  - heading "Espace Lounge des Almadies" [level=2] [ref=e379]
                  - paragraph [ref=e380]: Espace · Dakar
                  - paragraph [ref=e381]:
                    - generic [ref=e385]: Route des Almadies
                - status [ref=e386]:
                  - generic [ref=e391]:
                    - paragraph [ref=e392]: "Refusé : motif de l’équipe d’Event Village"
                    - generic [ref=e393]: "Les photos ne montrent pas l’espace : ajoutez des photos de la salle et précisez l’accès depuis la route des Almadies."
                - generic [ref=e395]:
                  - generic [ref=e396]:
                    - term [ref=e403]: tables
                    - definition [ref=e404]: "2"
                  - generic [ref=e405]:
                    - term [ref=e411]: réservations aujourd’hui
                    - definition [ref=e412]: "0"
                  - generic [ref=e413]:
                    - term [ref=e420]: à accepter
                    - definition [ref=e421]: "0"
                - generic [ref=e422]:
                  - link "Planning du jour" [ref=e423] [cursor=pointer]:
                    - /url: /partner/tables/f71e3342-94e5-4a22-af64-d69839d5c614
                  - link "Corriger et renvoyer" [ref=e428] [cursor=pointer]:
                    - /url: /partner/tables/edition/f71e3342-94e5-4a22-af64-d69839d5c614
            - article [ref=e434]:
              - generic [ref=e437]:
                - generic [ref=e438]: En attente de validation
                - generic [ref=e441]:
                  - heading "Le Comptoir de la Médina" [level=2] [ref=e442]
                  - paragraph [ref=e443]: Bar · Dakar
                  - paragraph [ref=e444]:
                    - generic [ref=e448]: 45, avenue Blaise-Diagne, Médina
                - paragraph [ref=e449]: L’équipe d’Event Village vérifie l’établissement avant de le rendre visible.
                - generic [ref=e450]:
                  - generic [ref=e451]:
                    - term [ref=e458]: tables
                    - definition [ref=e459]: "3"
                  - generic [ref=e460]:
                    - term [ref=e466]: réservations aujourd’hui
                    - definition [ref=e467]: "0"
                  - generic [ref=e468]:
                    - term [ref=e475]: à accepter
                    - definition [ref=e476]: "0"
                - generic [ref=e477]:
                  - link "Planning du jour" [ref=e478] [cursor=pointer]:
                    - /url: /partner/tables/eacaee98-4b81-4ff6-bcfc-06498fb63ca5
                  - link "Modifier" [ref=e483] [cursor=pointer]:
                    - /url: /partner/tables/edition/eacaee98-4b81-4ff6-bcfc-06498fb63ca5
            - article [ref=e489]:
              - generic [ref=e492]:
                - generic [ref=e493]: Validé
                - generic [ref=e496]:
                  - heading "La Terrasse du Plateau" [level=2] [ref=e497]
                  - paragraph [ref=e498]: Restaurant · Dakar
                  - paragraph [ref=e499]:
                    - generic [ref=e503]: 8, rue Carnot, Dakar-Plateau
                - generic [ref=e504]:
                  - generic [ref=e505]:
                    - term [ref=e512]: tables
                    - definition [ref=e513]: "8"
                  - generic [ref=e514]:
                    - term [ref=e520]: réservations aujourd’hui
                    - definition [ref=e521]: "0"
                  - generic [ref=e522]:
                    - term [ref=e529]: à accepter
                    - definition [ref=e530]: "0"
                - generic [ref=e531]:
                  - link "Planning du jour" [ref=e532] [cursor=pointer]:
                    - /url: /partner/tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
                  - link "Modifier" [ref=e537] [cursor=pointer]:
                    - /url: /partner/tables/edition/fe80228e-1866-40fa-b50e-d1367c9f90d2
    - navigation "Navigation rapide":
      - generic [ref=e543]:
        - link "Accueil" [ref=e544] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e551] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e555] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e563] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e567] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e572]
```

# Test source

```ts
  267 |                     }
  268 |                     // Retenue jusqu'à la fermeture de la page : ni réponse ni erreur (réseau lent, téléchargement en cours)
  269 |                     await new Promise<void>((resolve) => { page.once('close', () => resolve()); });
  270 |                 });
  271 |             }
  272 |             if (screen.fakePush) {
  273 |                 const subscription = screen.fakePush === 'granted' ? await fakePushSubscriber() : null;
  274 |                 record.notes.push(screen.fakePush === 'granted'
  275 |                     ? `push simulé (granted) : permission accordée au clic sans fenêtre, inscription du service worker et pushManager.subscribe remplacés ; abonnement du faux service push ${subscription?.endpoint ?? '?'} ; configuration VAPID, route d'inscription et base réelles`
  276 |                     : screen.fakePush === 'denied'
  277 |                         ? 'push simulé (denied) : Notification.permission = « denied », appels à requestPermission comptés'
  278 |                         : 'push simulé (unsupported) : window.PushManager et window.Notification supprimés');
  279 |                 await context.addInitScript(installFakePush, { mode: screen.fakePush, subscription });
  280 |             }
  281 |             if (screen.fakeCamera) {
  282 |                 const mode = screen.fakeCamera === 'barcode-detector' ? 'barcode-detector' : fakeScanMode();
  283 |                 record.notes.push(`caméra simulée (${mode})${mode === 'barcode-detector' ? ' : faux BarcodeDetector, payload posé par le test' : ''}`);
  284 |                 await context.addInitScript(installFakeCamera, { mode });
  285 |             }
  286 |             if (screen.offline === 'before-load') {
  287 |                 record.notes.push('connexion coupée avant le chargement (collecte d’erreurs arrêtée)');
  288 |                 guard.freeze();
  289 |                 await context.setOffline(true);
  290 |             }
  291 |             if (screen.beforeLoad) await screen.beforeLoad({ page, context });
  292 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  293 |             record.status = response ? response.status() : null;
  294 |             if (screen.expectStatus !== undefined) {
  295 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  296 |             }
  297 |             if (screen.offline === 'after-load') {
  298 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  299 |                 guard.freeze();
  300 |                 await context.setOffline(true);
  301 |             }
  302 |             const sc = { page, context, guard, ids: demo };
  303 |             if (screen.ready) await screen.ready(sc);
  304 |             await settle(page, guard, record.notes);
  305 |             if (screen.actions) {
  306 |                 await screen.actions(sc);
  307 |                 await settle(page, guard, record.notes);
  308 |             }
  309 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  310 |                 const problem = await markAllOnOneLine(page);
  311 |                 if (problem) record.blocking.push(problem);
  312 |             }
  313 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  314 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  315 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  316 |             // de l'écran (barre d'achat sur page défilée…).
  317 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  318 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  319 |             // Lot « Next 16 » (capture « pilotage — aperçu », axe document-title, intermittente depuis le run 810) : Next sert les
  320 |             // métadonnées en flux à un navigateur ordinaire (`serveStreamingMetadata`, next/dist/server/app-render/app-render.js) ;
  321 |             // le <title> peut arriver après le contenu, et axe le cherchait avant lui. Les contrôles attendent donc le vrai
  322 |             // titre du document (non vide), sans délai fixe ; un titre qui n'arrive jamais reste un échec, nommé.
  323 |             const titleWait = Date.now();
  324 |             await expect(page, `titre du document de ${file}`).toHaveTitle(/\S/, { timeout: 30_000 });
  325 |             const titleMs = Date.now() - titleWait;
  326 |             if (titleMs >= 200) record.notes.push(`titre du document arrivé ${titleMs} ms après la fin des actions (métadonnées en flux)`);
  327 |             record.themeLu = await readTheme(page);
  328 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  329 |             if (themeIssue) record.blocking.push(themeIssue);
  330 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  331 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  332 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  333 |             record.blocking.push(...checks.blocking);
  334 |             record.warnings.push(...checks.warnings);
  335 |             record.axeDetails = checks.axeDetails;
  336 |             record.smallTextDetails = checks.smallTextDetails;
  337 |             record.metrics = checks.metrics;
  338 |             const shot = await capture(page, screen, file);
  339 |             record.captured = true;
  340 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  341 |         } catch (err) {
  342 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  343 |             if (!record.captured && !page.isClosed()) {
  344 |                 await capture(page, screen, file).then(
  345 |                     async (shot) => {
  346 |                         record.captured = true;
  347 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  348 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  349 |                     },
  350 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  351 |                 );
  352 |             }
  353 |             throw err;
  354 |         } finally {
  355 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  356 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  357 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  358 |                 console.log(`[hydratation] sonde · ${file}
  359 | ${report}`);
  360 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  361 |             }
  362 |             record.blocking.push(...guard.blockingIssues());
  363 |             record.warnings.push(...guard.nonBlockingIssues());
  364 |             record.durationMs = Date.now() - started;
  365 |             writeCaptureRecord(record);
  366 |         }
> 367 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de org-tables-liste__mobile__sombre.png
  368 |     });
  369 | }
  370 | 
  371 | for (const theme of THEMES) {
  372 |     for (const role of ROLE_ORDER) {
  373 |         const screens = SCREENS.filter((s) => s.role === role);
  374 |         if (screens.length === 0) continue;
  375 |         test.describe(`${theme.key} · ${role}`, () => {
  376 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  377 | 
  378 |             for (const screen of screens) {
  379 |                 if (screen.serviceWorkers === 'allow') {
  380 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  381 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  382 |                         test.use({ serviceWorkers: 'allow' });
  383 |                         defineCapture(screen, theme, role);
  384 |                     });
  385 |                 } else {
  386 |                     defineCapture(screen, theme, role);
  387 |                 }
  388 |             }
  389 |         });
  390 |     }
  391 | }
  392 | 
```
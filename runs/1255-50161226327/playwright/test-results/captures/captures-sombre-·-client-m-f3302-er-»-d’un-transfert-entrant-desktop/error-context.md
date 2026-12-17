# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> mes-billets-recus-refuser — Mes billets — Reçus : confirmation « Refuser » d’un transfert entrant
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de mes-billets-recus-refuser__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "axe-core label-content-name-mismatch (serious, 1 nœud(s)) : Elements must have their visible text as part of their accessible name",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - link "Event Village, accueil" [ref=e8] [cursor=pointer]:
            - /url: /
            - generic [ref=e9]: Event Village
          - navigation "Rubriques" [ref=e14]:
            - link "Accueil" [ref=e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=e24]: "Rechercher :"
          - generic [ref=e25]: Artiste, lieu, salle…
        - generic [ref=e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=e28] [cursor=pointer]':
            - generic [ref=e29]: "Mode d'affichage :"
            - generic [ref=e30]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "13"
          - button "Mon compte Fatou Mbaye" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
            - generic [ref=e45]: Mon compte
            - generic [ref=e46]: Fatou Mbaye
    - main [ref=e47]:
      - generic [ref=e49]:
        - generic [ref=e51]:
          - generic [ref=e52]:
            - heading "Mes billets" [level=1] [ref=e53]
            - paragraph [ref=e54]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
          - generic [ref=e55]:
            - link "Mes billets sans réseau" [ref=e56] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=e64] [cursor=pointer]
            - link "Réserver un billet" [ref=e71] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=e78]:
          - tab "À venir , 3" [ref=e79] [cursor=pointer]:
            - generic [ref=e80]: À venir
            - generic [ref=e81]:
              - generic [ref=e82]: ","
              - text: "3"
          - tab "Passés , 3" [ref=e83] [cursor=pointer]:
            - generic [ref=e84]: Passés
            - generic [ref=e85]:
              - generic [ref=e86]: ","
              - text: "3"
          - tab "Billets reçus, 1 à accepter" [selected] [ref=e87] [cursor=pointer]:
            - generic [aria-hidden] [ref=e88]: "1"
            - generic [ref=e89]: Billets reçus
        - status [ref=e90]
        - tabpanel "Billets reçus, 1 à accepter" [ref=e91]:
          - list [ref=e93]:
            - listitem [ref=e94]:
              - article [ref=e95]:
                - generic [ref=e100]:
                  - heading "Festival Jazz sur le Fleuve" [level=3] [ref=e101]
                  - paragraph [ref=e102]: Envoyé par Marième N.
                - generic [ref=e106]:
                  - generic [ref=e107]:
                    - term [ref=e108]: Date
                    - definition [ref=e109]:
                      - generic [ref=e114]: mar. 29 déc. 2026 à 18:00
                  - generic [ref=e115]:
                    - term [ref=e116]: Lieu
                    - definition [ref=e117]:
                      - generic [ref=e121]: Quai des Pêcheurs, Saint-Louis
                  - generic [ref=e122]:
                    - term [ref=e123]: Billet
                    - definition [ref=e124]:
                      - generic [ref=e127]: Pass soirée · 7 500 F CFA
                  - generic [ref=e128]:
                    - term [ref=e129]: Délai
                    - definition [ref=e130]:
                      - generic [ref=e134]: À accepter avant le sam. 19 déc. 2026 à 21:27
                - generic [ref=e135]:
                  - button "Accepter le billet" [ref=e136] [cursor=pointer]
                  - button "Refuser le billet pour Festival Jazz sur le Fleuve" [ref=e144] [cursor=pointer]:
                    - generic [ref=e150]: Refuser
        - status [ref=e151]
  - contentinfo [ref=e153]:
    - heading "Pied de page" [level=2] [ref=e154]
    - generic [ref=e155]:
      - generic [ref=e156]:
        - paragraph [ref=e157]: Event Village
        - paragraph [ref=e158]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e159]:
        - paragraph [ref=e160]: Sortir
        - list [ref=e161]:
          - listitem [ref=e162]:
            - link "Explorer" [ref=e163] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e164]:
            - link "Ce week-end" [ref=e165] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e166]:
            - link "Gratuits" [ref=e167] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e168]:
        - paragraph [ref=e169]: Réserver
        - list [ref=e170]:
          - listitem [ref=e171]:
            - link "Salles de fête" [ref=e172] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e173]:
            - link "Restaurants et tables" [ref=e174] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e175]:
        - paragraph [ref=e176]: Professionnels
        - list [ref=e177]:
          - listitem [ref=e178]:
            - link "Vendre mes billets" [ref=e179] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e180]:
            - link "Proposer ma salle" [ref=e181] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e182]:
        - paragraph [ref=e183]: Aide
        - list [ref=e184]:
          - listitem [ref=e185]:
            - link "Aide et contact" [ref=e186] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e188]:
            - link "Conditions" [ref=e189] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e190]:
            - link "Confidentialité" [ref=e191] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e192]:
            - link "Mentions légales" [ref=e193] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e194]:
      - generic [ref=e195]: © Event Village 2026
  - alert [ref=e196]
  - alertdialog [ref=e199]:
    - generic [ref=e200]:
      - heading "Refuser ce billet ?" [level=2] [ref=e203]
      - button "Fermer" [ref=e204] [cursor=pointer]
    - paragraph [ref=e217]: Le billet pour « Festival Jazz sur le Fleuve » reste à son expéditeur, qui est prévenu. Vous ne pourrez plus l’accepter.
    - generic [ref=e218]:
      - button "Revenir" [active] [ref=e219] [cursor=pointer]
      - button "Refuser le billet" [ref=e221] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de mes-billets-recus-refuser__ordinateur__sombre.png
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
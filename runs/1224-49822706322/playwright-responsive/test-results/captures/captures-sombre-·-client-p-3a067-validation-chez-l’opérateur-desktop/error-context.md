# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> paiement-attente — Paiement — en attente de validation chez l’opérateur
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de paiement-attente__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
          - button "Mon compte" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
    - main [ref=e46]:
      - generic [ref=e48]:
        - region [ref=e49]:
          - generic [ref=e51]:
            - status [ref=e58]:
              - generic [ref=e59]: En attente
              - heading "Validez le paiement" [level=1] [ref=e62]
              - paragraph [ref=e63]: Confirmez le paiement de 10 500 F CFA dans Orange Money. Cette page se met à jour automatiquement.
            - list "Étapes du paiement" [ref=e64]:
              - listitem [ref=e65]:
                - generic [ref=e69]:
                  - text: Demande envoyée
                  - generic [ref=e70]: ": terminé"
              - listitem [ref=e71]:
                - generic [ref=e75]:
                  - text: Validation Orange Money
                  - generic [ref=e76]: ": en cours"
              - listitem [ref=e77]:
                - generic [ref=e81]:
                  - text: Confirmation
                  - generic [ref=e82]: ": à venir"
            - generic [ref=e83]:
              - generic [ref=e84]:
                - generic [ref=e85]: Places gardées encore
                - generic [ref=e89]: 3 h 23 min
              - paragraph [ref=e92]:
                - text: Vos places sont gardées 10 minutes. Validez le paiement sur votre téléphone avant l’échéance. Échéance à
                - time [ref=e93]: 18:44
                - text: .
            - paragraph [ref=e95]:
              - generic [ref=e98]: Validez la demande dans Orange Money, sur le téléphone du payeur.
            - region [ref=e99]:
              - heading "Ce que vous allez recevoir" [level=2] [ref=e100]
              - generic [ref=e101]:
                - generic [ref=e105]:
                  - paragraph [ref=e106]: Gala des entrepreneurs du Saloum
                  - paragraph [ref=e107]:
                    - time [ref=e108]: mer. 6 janv. 2027 à 19:30
                - generic [ref=e112]:
                  - paragraph [ref=e113]: 1 billet, avec son QR code, dans Mes billets
                  - list [ref=e114]:
                    - listitem [ref=e115]: 1 × Entrée individuelle
              - generic [ref=e116]:
                - paragraph [ref=e117]: "Dès la confirmation :"
                - list [ref=e118]:
                  - listitem [ref=e119]:
                    - generic [ref=e122]: Un SMS de confirmation au 70*****05
                  - listitem [ref=e123]:
                    - generic [ref=e127]: Une notification dans Event Village
                  - listitem [ref=e128]:
                    - generic [ref=e131]: Une notification sur votre téléphone, si vous les avez activées
              - paragraph [ref=e132]: "Gardez cette page ouverte pour suivre la confirmation. Si elle se ferme, votre achat est quand même enregistré : vous recevrez un SMS au 70*****05 et vos billets apparaîtront dans Mes billets."
            - generic [ref=e133]:
              - generic [ref=e134]:
                - term [ref=e135]: Prix
                - definition [ref=e136]: 10 000 F CFA
              - generic [ref=e137]:
                - term [ref=e138]: Frais de service
                - definition [ref=e139]: 500 F CFA
              - generic [ref=e140]:
                - term [ref=e141]: Total
                - definition [ref=e142]: 10 500 F CFA
              - generic [ref=e143]:
                - term [ref=e144]: Opérateur
                - definition [ref=e145]: Orange Money
              - generic [ref=e147]:
                - term [ref=e148]: Référence
                - definition [ref=e149]:
                  - code [ref=e150]: c76bdba3-daed-433b-ab83-723560dff343
                  - button "Copier la référence du paiement" [ref=e151] [cursor=pointer]:
                    - generic [ref=e156]: Copier
            - button "Annuler ce paiement" [ref=e158] [cursor=pointer]
        - paragraph [ref=e160]:
          - generic [ref=e164]: "Ne communiquez jamais votre code secret : Event Village ne vous le demandera pas."
  - contentinfo [ref=e166]:
    - heading "Pied de page" [level=2] [ref=e167]
    - generic [ref=e168]:
      - generic [ref=e169]:
        - paragraph [ref=e170]: Event Village
        - paragraph [ref=e171]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e172]:
        - paragraph [ref=e173]: Sortir
        - list [ref=e174]:
          - listitem [ref=e175]:
            - link "Explorer" [ref=e176] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e177]:
            - link "Ce week-end" [ref=e178] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e179]:
            - link "Gratuits" [ref=e180] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e181]:
        - paragraph [ref=e182]: Réserver
        - list [ref=e183]:
          - listitem [ref=e184]:
            - link "Salles de fête" [ref=e185] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e186]:
            - link "Restaurants et tables" [ref=e187] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e188]:
        - paragraph [ref=e189]: Professionnels
        - list [ref=e190]:
          - listitem [ref=e191]:
            - link "Vendre mes billets" [ref=e192] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e193]:
            - link "Proposer ma salle" [ref=e194] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e195]:
        - paragraph [ref=e196]: Aide
        - list [ref=e197]:
          - listitem [ref=e198]:
            - link "Aide et contact" [ref=e199] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e201]:
            - link "Conditions" [ref=e202] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e203]:
            - link "Confidentialité" [ref=e204] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e205]:
            - link "Mentions légales" [ref=e206] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e207]:
      - generic [ref=e208]: © Event Village 2026
  - alert [ref=e209]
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
      |                                                                   ^ Error: contrôles bloquants de paiement-attente__ordinateur__sombre.png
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
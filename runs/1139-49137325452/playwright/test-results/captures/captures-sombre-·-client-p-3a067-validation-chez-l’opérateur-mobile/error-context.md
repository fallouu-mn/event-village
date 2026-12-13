# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> paiement-attente — Paiement — en attente de validation chez l’opérateur
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de paiement-attente__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "valeur technique affichée : 27fe3e20-3082-4a3f-af71-143894b54dad — ex. texte : « 27fe3e20-3082-4a3f-af71-143894b54dad »",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "13"
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - region [ref=e35]:
            - generic [ref=e37]:
              - status [ref=e44]:
                - generic [ref=e45]: En attente
                - heading "Validez le paiement" [level=1] [ref=e48]
                - paragraph [ref=e49]: Confirmez le paiement de 10 500 F CFA dans Orange Money. Cette page se met à jour automatiquement.
              - list "Étapes du paiement" [ref=e50]:
                - listitem [ref=e51]:
                  - generic [ref=e55]:
                    - text: Demande envoyée
                    - generic [ref=e56]: ": terminé"
                - listitem [ref=e57]:
                  - generic [ref=e61]:
                    - text: Validation Orange Money
                    - generic [ref=e62]: ": en cours"
                - listitem [ref=e63]:
                  - generic [ref=e67]:
                    - text: Confirmation
                    - generic [ref=e68]: ": à venir"
              - generic [ref=e69]:
                - generic [ref=e70]:
                  - generic [ref=e71]: Places gardées encore
                  - generic [ref=e75]: 3 h 51 min
                - paragraph [ref=e78]:
                  - text: Vos places sont gardées 10 minutes. Validez le paiement sur votre téléphone avant l’échéance. Échéance à
                  - time [ref=e79]: 21:00
                  - text: .
              - paragraph [ref=e81]:
                - generic [ref=e84]: Validez la demande dans Orange Money, sur le téléphone du payeur.
              - region [ref=e85]:
                - heading "Ce que vous allez recevoir" [level=2] [ref=e86]
                - generic [ref=e87]:
                  - generic [ref=e91]:
                    - paragraph [ref=e92]: Gala des entrepreneurs du Saloum
                    - paragraph [ref=e93]:
                      - time [ref=e94]: dim. 3 janv. 2027 à 19:30
                  - generic [ref=e98]:
                    - paragraph [ref=e99]: 1 billet, avec son QR code, dans Mes billets
                    - list [ref=e100]:
                      - listitem [ref=e101]: 1 × Entrée individuelle
                - generic [ref=e102]:
                  - paragraph [ref=e103]: "Dès la confirmation :"
                  - list [ref=e104]:
                    - listitem [ref=e105]:
                      - generic [ref=e108]: Un SMS de confirmation au 70*****05
                    - listitem [ref=e109]:
                      - generic [ref=e113]: Une notification dans Event Village
                    - listitem [ref=e114]:
                      - generic [ref=e117]: Une notification sur votre téléphone, si vous les avez activées
                - paragraph [ref=e118]: "Gardez cette page ouverte pour suivre la confirmation. Si elle se ferme, votre achat est quand même enregistré : vous recevrez un SMS au 70*****05 et vos billets apparaîtront dans Mes billets."
              - generic [ref=e119]:
                - generic [ref=e120]:
                  - term [ref=e121]: Prix
                  - definition [ref=e122]: 10 000 F CFA
                - generic [ref=e123]:
                  - term [ref=e124]: Frais de service
                  - definition [ref=e125]: 500 F CFA
                - generic [ref=e126]:
                  - term [ref=e127]: Total
                  - definition [ref=e128]: 10 500 F CFA
                - generic [ref=e129]:
                  - term [ref=e130]: Opérateur
                  - definition [ref=e131]: Orange Money
                - generic [ref=e133]:
                  - term [ref=e134]: Référence
                  - definition [ref=e135]:
                    - code [ref=e136]: 27fe3e20-3082-4a3f-af71-143894b54dad
                    - button "Copier la référence du paiement" [ref=e137] [cursor=pointer]:
                      - generic [ref=e142]: Copier
              - button "Annuler ce paiement" [ref=e144] [cursor=pointer]
          - paragraph [ref=e146]:
            - generic [ref=e150]: "Ne communiquez jamais votre code secret : Event Village ne vous le demandera pas."
    - navigation "Navigation rapide":
      - generic [ref=e151]:
        - link "Accueil" [ref=e153] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e159] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e165] [cursor=pointer]:
          - /url: /tickets
        - link "Alertes (nouvelles notifications)" [ref=e170] [cursor=pointer]:
          - /url: /notifications
          - generic [ref=e176]:
            - text: Alertes
            - generic [ref=e177]: (nouvelles notifications)
        - link "Gains" [ref=e178] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e185]:
    - heading "Pied de page" [level=2] [ref=e186]
    - generic [ref=e187]:
      - generic [ref=e188]:
        - paragraph [ref=e189]: Event Village
        - paragraph [ref=e190]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e191]:
        - paragraph [ref=e192]: Sortir
        - list [ref=e193]:
          - listitem [ref=e194]:
            - link "Explorer les événements" [ref=e195] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e196]:
            - link "Aujourd’hui" [ref=e197] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e198]:
            - link "Ce week-end" [ref=e199] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e200]:
            - link "Événements gratuits" [ref=e201] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e202]:
        - paragraph [ref=e203]: Services
        - list [ref=e204]:
          - listitem [ref=e205]:
            - link "Billetterie" [ref=e206] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e207]:
            - link "Salles de fête" [ref=e208] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e209]:
            - link "Restaurants et tables" [ref=e210] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e211]:
        - paragraph [ref=e212]: Mon compte
        - list [ref=e213]:
          - listitem [ref=e214]:
            - link "Mes billets" [ref=e215] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e216]:
            - link "Mes commandes" [ref=e217] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e218]:
            - link "Notifications" [ref=e219] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e220]:
            - link "Mon profil" [ref=e221] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e222]:
        - paragraph [ref=e223]: Professionnels
        - list [ref=e224]:
          - listitem [ref=e225]:
            - link "Vendre mes billets" [ref=e226] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e227]:
            - link "Proposer ma salle ou mon restaurant" [ref=e228] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e229]:
        - paragraph [ref=e230]: Event Village
        - list [ref=e231]:
          - listitem [ref=e232]:
            - link "Aide et contact" [ref=e233] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e234]:
            - link "Conditions générales" [ref=e235] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e236]:
            - link "Confidentialité" [ref=e237] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e238]:
            - link "Mentions légales" [ref=e239] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e240]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e241]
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
      |                                                                   ^ Error: contrôles bloquants de paiement-attente__mobile__sombre.png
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
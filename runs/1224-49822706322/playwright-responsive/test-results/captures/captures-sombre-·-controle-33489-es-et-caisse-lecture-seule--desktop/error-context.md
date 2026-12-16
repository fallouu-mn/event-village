# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · controleur >> controleur-soirees — Historique des contrôles du contrôleur (entrées et caisse, lecture seule)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de controleur-soirees__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « IG » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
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
          - button "Notifications, 1 non lue" [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "1"
          - link "Scanner" [ref=e43] [cursor=pointer]:
            - /url: /controller/scanner
          - button "Mon compte" [ref=e53] [cursor=pointer]:
            - generic [aria-hidden] [ref=e54]: IG
    - main [ref=e56]:
      - generic [ref=e58]:
        - generic [ref=e59]:
          - link "Mon profil" [ref=e61] [cursor=pointer]:
            - /url: /profile
          - generic [ref=e67]:
            - heading "Mes événements" [level=1] [ref=e68]
            - paragraph [ref=e69]: "Les événements passés que vous avez contrôlés : vos entrées et votre caisse."
        - list "Vos événements passés" [ref=e70]:
          - listitem [ref=e71]:
            - generic [ref=e73]:
              - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e74]
              - paragraph [ref=e75]:
                - time [ref=e76]: sam. 7 nov. 2026 à 20:00
                - text: · Teranga Events
            - generic [ref=e77]:
              - generic [ref=e78]:
                - term [ref=e79]:
                  - generic [ref=e83]: Votre porte
                - definition [ref=e84]: Porte VIP · Carré VIP
              - generic [ref=e85]:
                - term [ref=e86]:
                  - generic [ref=e89]: Vos entrées
                - definition [ref=e90]: 214 entrées validées
              - generic [ref=e91]:
                - term [ref=e92]:
                  - generic [ref=e96]: Votre caisse
                - definition [ref=e97]: "Caisse : 36 000 F CFA encaissés · Clôturée"
          - listitem [ref=e98]:
            - generic [ref=e100]:
              - heading "Gala de la Teranga" [level=2] [ref=e101]
              - paragraph [ref=e102]:
                - time [ref=e103]: sam. 24 oct. 2026 à 19:30
                - text: · Teranga Events
            - generic [ref=e104]:
              - generic [ref=e105]:
                - term [ref=e106]:
                  - generic [ref=e110]: Votre porte
                - definition [ref=e111]: "Point d’entrée : Entrée principale"
              - generic [ref=e112]:
                - term [ref=e113]:
                  - generic [ref=e116]: Vos entrées
                - definition [ref=e117]: 87 entrées validées
              - generic [ref=e118]:
                - term [ref=e119]:
                  - generic [ref=e123]: Votre caisse
                - definition [ref=e124]: "Caisse : 12 000 F CFA encaissés · Clôturée, il manquait 2 000 F CFA : en attente de l’organisatrice"
          - listitem [ref=e125]:
            - generic [ref=e126]:
              - generic [ref=e127]:
                - heading "Festival du Fleuve" [level=2] [ref=e128]
                - paragraph [ref=e129]:
                  - time [ref=e130]: sam. 10 oct. 2026 à 18:00
                  - text: · Saint-Louis Live
              - generic [ref=e131]: Événement annulé
            - generic [ref=e133]:
              - generic [ref=e134]:
                - term [ref=e135]:
                  - generic [ref=e139]: Votre porte
                - definition [ref=e140]: Porte non précisée
              - generic [ref=e141]:
                - term [ref=e142]:
                  - generic [ref=e145]: Vos entrées
                - definition [ref=e146]: Aucune entrée validée
              - generic [ref=e147]:
                - term [ref=e148]:
                  - generic [ref=e152]: Votre caisse
                - definition [ref=e153]: Pas de caisse
  - contentinfo [ref=e155]:
    - heading "Pied de page" [level=2] [ref=e156]
    - generic [ref=e157]:
      - generic [ref=e158]:
        - paragraph [ref=e159]: Event Village
        - paragraph [ref=e160]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e161]:
        - paragraph [ref=e162]: Sortir
        - list [ref=e163]:
          - listitem [ref=e164]:
            - link "Explorer" [ref=e165] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e166]:
            - link "Ce week-end" [ref=e167] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e168]:
            - link "Gratuits" [ref=e169] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e170]:
        - paragraph [ref=e171]: Réserver
        - list [ref=e172]:
          - listitem [ref=e173]:
            - link "Salles de fête" [ref=e174] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e175]:
            - link "Restaurants et tables" [ref=e176] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e177]:
        - paragraph [ref=e178]: Professionnels
        - list [ref=e179]:
          - listitem [ref=e180]:
            - link "Vendre mes billets" [ref=e181] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e182]:
            - link "Proposer ma salle" [ref=e183] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e184]:
        - paragraph [ref=e185]: Aide
        - list [ref=e186]:
          - listitem [ref=e187]:
            - link "Aide et contact" [ref=e188] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e190]:
            - link "Conditions" [ref=e191] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e192]:
            - link "Confidentialité" [ref=e193] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e194]:
            - link "Mentions légales" [ref=e195] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e196]:
      - generic [ref=e197]: © Event Village 2026
  - alert [ref=e198]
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
      |                                                                   ^ Error: contrôles bloquants de controleur-soirees__ordinateur__sombre.png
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
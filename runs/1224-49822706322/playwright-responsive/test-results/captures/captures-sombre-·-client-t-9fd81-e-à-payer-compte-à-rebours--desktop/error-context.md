# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-ma-reservation — Ma réservation de table (acompte à payer, compte à rebours)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-ma-reservation__ordinateur__sombre.png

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
            - link "Commandes" [ref=e18] [cursor=pointer]:
              - /url: /orders
            - link "Portefeuille" [ref=e19] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=e21] [cursor=pointer]':
          - /url: /explore
          - generic [ref=e25]: "Rechercher :"
          - generic [ref=e26]: Artiste, lieu, salle…
        - generic [ref=e27]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=e29] [cursor=pointer]':
            - generic [ref=e30]: "Mode d'affichage :"
            - generic [ref=e31]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=e38] [cursor=pointer]:
            - generic [aria-hidden] [ref=e42]: "13"
          - button "Mon compte" [ref=e44] [cursor=pointer]:
            - generic [aria-hidden] [ref=e45]: FM
    - main [ref=e47]:
      - generic [ref=e49]:
        - generic [ref=e50]:
          - link "Mes réservations" [ref=e52] [cursor=pointer]:
            - /url: /tables/reservations
          - generic [ref=e58]:
            - generic [ref=e59]: Acompte à payer pour garder la table
            - heading "La Terrasse du Plateau" [level=1] [ref=e62]
            - paragraph [ref=e63]: Samedi 19 décembre · 20 h · 4 personnes
        - paragraph [ref=e64]:
          - generic [ref=e72]: Il vous reste 3 h 22 pour payer l’acompte
        - generic [ref=e73]:
          - generic [ref=e74]:
            - region "Votre table" [ref=e75]:
              - heading "Votre table" [level=2] [ref=e76]
              - list [ref=e80]:
                - listitem [ref=e81]:
                  - generic [ref=e85]: Samedi 19 décembre
                - listitem [ref=e86]:
                  - generic [ref=e91]:
                    - text: 20 h à 22 h
                    - generic [ref=e92]: Table gardée jusqu’à 20 h 30 en cas de retard
                - listitem [ref=e93]:
                  - generic [ref=e100]:
                    - text: 4 personnes
                    - generic [ref=e101]: Table 3 · Salle climatisée
                - listitem [ref=e102]:
                  - generic [ref=e106]:
                    - generic [ref=e107]: Votre demande
                    - text: Table en terrasse si possible.
            - region "L’établissement" [ref=e108]:
              - heading "L’établissement" [level=2] [ref=e109]
              - generic [ref=e116]:
                - paragraph [ref=e117]: La Terrasse du Plateau
                - paragraph [ref=e118]: 8, rue Carnot, Dakar-Plateau, Dakar
                - link "Voir la fiche de l’établissement" [ref=e119] [cursor=pointer]:
                  - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2
            - region "Montants" [ref=e120]:
              - heading "Montants" [level=2] [ref=e121]
              - generic [ref=e126]:
                - generic [ref=e127]:
                  - term [ref=e128]: Acompte (4 personnes)
                  - definition [ref=e129]: 20 000 F CFA
                - generic [ref=e130]:
                  - term [ref=e131]: Frais de service
                  - definition [ref=e132]: 1 000 F CFA
                - generic [ref=e133]:
                  - term [ref=e134]: Total
                  - definition [ref=e135]: 21 000 F CFA
                - generic [ref=e136]:
                  - term [ref=e137]: Déjà payé
                  - definition [ref=e138]: 0 F CFA
            - paragraph [ref=e139]: Réservation faite le mercredi 16 décembre · acompte à payer avant le mercredi 16 décembre à 18 h 44.
          - complementary "Actions" [ref=e140]:
            - button "Payer l’acompte de 21 000 F CFA" [ref=e141] [cursor=pointer]
            - paragraph [ref=e147]: "Total à payer, frais compris : 21 000 F CFA. Paiement par Wave ou Orange Money."
            - button "Annuler la réservation" [ref=e148] [cursor=pointer]
  - contentinfo [ref=e151]:
    - heading "Pied de page" [level=2] [ref=e152]
    - generic [ref=e153]:
      - generic [ref=e154]:
        - paragraph [ref=e155]: Event Village
        - paragraph [ref=e156]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e157]:
        - paragraph [ref=e158]: Sortir
        - list [ref=e159]:
          - listitem [ref=e160]:
            - link "Explorer" [ref=e161] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e162]:
            - link "Ce week-end" [ref=e163] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e164]:
            - link "Gratuits" [ref=e165] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e166]:
        - paragraph [ref=e167]: Réserver
        - list [ref=e168]:
          - listitem [ref=e169]:
            - link "Salles de fête" [ref=e170] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e171]:
            - link "Restaurants et tables" [ref=e172] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e173]:
        - paragraph [ref=e174]: Professionnels
        - list [ref=e175]:
          - listitem [ref=e176]:
            - link "Vendre mes billets" [ref=e177] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e178]:
            - link "Proposer ma salle" [ref=e179] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e180]:
        - paragraph [ref=e181]: Aide
        - list [ref=e182]:
          - listitem [ref=e183]:
            - link "Aide et contact" [ref=e184] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e186]:
            - link "Conditions" [ref=e187] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e188]:
            - link "Confidentialité" [ref=e189] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e190]:
            - link "Mentions légales" [ref=e191] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e192]:
      - generic [ref=e193]: © Event Village 2026
  - alert [ref=e194]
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
      |                                                                   ^ Error: contrôles bloquants de tables-ma-reservation__ordinateur__sombre.png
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
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> salles-catalogue — Salles de fête — catalogue (salle validée de la démonstration)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-catalogue__ordinateur__sombre.png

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
        - generic [ref=e51]:
          - generic [ref=e52]:
            - heading "Salles de fête" [level=1] [ref=e53]
            - paragraph [ref=e54]: Trouvez une salle libre à votre date, voyez le prix exact avant de payer et réservez avec un acompte.
          - link "Mes réservations" [ref=e56] [cursor=pointer]:
            - /url: /halls/reservations
        - generic [ref=e62]:
          - search "Rechercher une salle" [ref=e63]:
            - generic [ref=e64]:
              - generic [ref=e65]:
                - generic [ref=e66]: Ville
                - combobox "Ville" [ref=e69] [cursor=pointer]:
                  - option "Toutes les villes" [selected]
                  - option "Dakar"
              - generic [ref=e70]:
                - generic [ref=e71]: Date de la fête
                - textbox "Date de la fête" [ref=e73]
                - paragraph [ref=e74]: Seules les salles libres s’affichent.
              - generic [ref=e75]:
                - generic [ref=e76]: Nombre de jours
                - combobox "Nombre de jours" [disabled] [ref=e79]:
                  - option "1 jour" [selected]
                  - option "2 jours"
                  - option "3 jours"
                  - option "4 jours"
                  - option "5 jours"
                  - option "6 jours"
                  - option "7 jours"
                  - option "8 jours"
                  - option "9 jours"
                  - option "10 jours"
                  - option "11 jours"
                  - option "12 jours"
                  - option "13 jours"
                  - option "14 jours"
                  - option "15 jours"
                  - option "16 jours"
                  - option "17 jours"
                  - option "18 jours"
                  - option "19 jours"
                  - option "20 jours"
                  - option "21 jours"
                  - option "22 jours"
                  - option "23 jours"
                  - option "24 jours"
                  - option "25 jours"
                  - option "26 jours"
                  - option "27 jours"
                  - option "28 jours"
                  - option "29 jours"
                  - option "30 jours"
                - paragraph [ref=e80]: Choisissez d’abord une date.
              - generic [ref=e81]:
                - generic [ref=e82]: Nombre d’invités
                - spinbutton "Nombre d’invités" [ref=e84]
              - generic [ref=e85]:
                - generic [ref=e86]:
                  - generic [ref=e87]: Nom de la salle ou quartier
                  - searchbox "Nom de la salle ou quartier" [ref=e89]
                - generic [ref=e90]:
                  - generic [ref=e91]: Prix maximum par jour (F CFA)
                  - spinbutton "Prix maximum par jour (F CFA)" [ref=e93]
                - generic [ref=e94]:
                  - generic [ref=e95]: Trier par
                  - combobox "Trier par" [ref=e98] [cursor=pointer]:
                    - option "Les plus récentes" [selected]
                    - option "Prix par jour, du moins cher au plus cher"
              - button "Rechercher" [ref=e100] [cursor=pointer]
          - generic [ref=e106]:
            - status [ref=e107]
            - region [ref=e108]:
              - heading "1 salle trouvée" [level=2] [ref=e109]
              - list [ref=e110]:
                - listitem [ref=e111]:
                  - link "Salle des Fromagers Dakar · 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau Jusqu’à 350 invités Équipements 450 000 F CFA par jour ou 60 000 F CFA par heure" [ref=e112] [cursor=pointer]:
                    - /url: /halls/cdd93089-b649-4257-b328-1f11fb27f96a
                    - generic [ref=e114]:
                      - generic [ref=e115]:
                        - heading "Salle des Fromagers" [level=3] [ref=e116]
                        - paragraph [ref=e117]:
                          - generic [ref=e121]: Dakar · 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau
                        - paragraph [ref=e122]:
                          - generic [ref=e128]: Jusqu’à 350 invités
                      - list "Équipements" [ref=e129]:
                        - listitem [ref=e130]:
                          - generic [ref=e131]: Climatisation
                        - listitem [ref=e133]:
                          - generic [ref=e134]: Sonorisation
                        - listitem [ref=e136]:
                          - generic [ref=e137]: Scène
                        - listitem [ref=e139]:
                          - generic [ref=e140]: + 5
                      - generic [ref=e142]:
                        - paragraph [ref=e143]: 450 000 F CFA par jour
                        - paragraph [ref=e144]: ou 60 000 F CFA par heure
  - contentinfo [ref=e146]:
    - heading "Pied de page" [level=2] [ref=e147]
    - generic [ref=e148]:
      - generic [ref=e149]:
        - paragraph [ref=e150]: Event Village
        - paragraph [ref=e151]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e152]:
        - paragraph [ref=e153]: Sortir
        - list [ref=e154]:
          - listitem [ref=e155]:
            - link "Explorer" [ref=e156] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e157]:
            - link "Ce week-end" [ref=e158] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e159]:
            - link "Gratuits" [ref=e160] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e161]:
        - paragraph [ref=e162]: Réserver
        - list [ref=e163]:
          - listitem [ref=e164]:
            - link "Salles de fête" [ref=e165] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e166]:
            - link "Restaurants et tables" [ref=e167] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e168]:
        - paragraph [ref=e169]: Professionnels
        - list [ref=e170]:
          - listitem [ref=e171]:
            - link "Vendre mes billets" [ref=e172] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e173]:
            - link "Proposer ma salle" [ref=e174] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e175]:
        - paragraph [ref=e176]: Aide
        - list [ref=e177]:
          - listitem [ref=e178]:
            - link "Aide et contact" [ref=e179] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e181]:
            - link "Conditions" [ref=e182] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e183]:
            - link "Confidentialité" [ref=e184] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e185]:
            - link "Mentions légales" [ref=e186] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e187]:
      - generic [ref=e188]: © Event Village 2026
  - alert [ref=e189]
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
      |                                                                   ^ Error: contrôles bloquants de salles-catalogue__ordinateur__sombre.png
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
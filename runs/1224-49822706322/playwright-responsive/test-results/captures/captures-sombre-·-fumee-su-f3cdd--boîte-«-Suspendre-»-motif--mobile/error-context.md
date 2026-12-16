# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-fiche-partenaire-suspendre — Administration — fiche d’un partenaire validé : boîte « Suspendre » (motif)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-fiche-partenaire-suspendre__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
            - button "Notifications, 65 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: ES
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e45]:
            - generic [ref=e46]:
              - heading "Partenaires" [level=1] [ref=e47]
              - paragraph [ref=e48]: Candidatures et dossiers des organisateurs, restaurants et gestionnaires de salles.
            - button "Actualiser" [ref=e50] [cursor=pointer]
          - region [ref=e58]:
            - generic [ref=e59]:
              - heading "Candidatures des partenaires" [level=2] [ref=e60]
              - paragraph [ref=e61]: Validez ou refusez les organisateurs, restaurants et gestionnaires de salles après examen de leur dossier.
            - tablist "Statut des candidatures" [ref=e63]:
              - tab "En attente , 0" [ref=e64] [cursor=pointer]:
                - generic [ref=e65]: En attente
                - generic [ref=e66]:
                  - generic [ref=e67]: ","
                  - text: "0"
              - tab "Validés , 6" [ref=e68] [cursor=pointer]:
                - generic [ref=e69]: Validés
                - generic [ref=e70]:
                  - generic [ref=e71]: ","
                  - text: "6"
              - tab "Refusés , 0" [ref=e72] [cursor=pointer]:
                - generic [ref=e73]: Refusés
                - generic [ref=e74]:
                  - generic [ref=e75]: ","
                  - text: "0"
              - tab "Tous , 6" [selected] [ref=e76] [cursor=pointer]:
                - generic [ref=e77]: Tous
                - generic [ref=e78]:
                  - generic [ref=e79]: ","
                  - text: "6"
            - tabpanel "Tous , 6" [ref=e80]:
              - list "Candidatures des partenaires" [ref=e82]:
                - listitem [ref=e83]:
                  - generic [ref=e84]:
                    - generic [ref=e85]:
                      - generic [ref=e86]:
                        - paragraph [ref=e87]: Teranga Découvertes
                        - paragraph [ref=e88]: Ndèye Gning · Rufisque
                      - generic [ref=e89]: Validé
                    - generic [ref=e91]: Organisateur
                    - paragraph [ref=e94]:
                      - text: Inscrit le
                      - time [ref=e95]: mer. 16 déc. 2026 à 14:43
                    - button "Dossier" [ref=e97] [cursor=pointer]
                - listitem [ref=e103]:
                  - generic [ref=e104]:
                    - generic [ref=e105]:
                      - generic [ref=e106]:
                        - paragraph [ref=e107]: Atelier Petite-Côte
                        - paragraph [ref=e108]: Khady Sarr · Mbour
                      - generic [ref=e109]: Validé
                    - generic [ref=e111]: Organisateur
                    - paragraph [ref=e114]:
                      - text: Inscrit le
                      - time [ref=e115]: mer. 16 déc. 2026 à 14:43
                    - button "Dossier" [ref=e117] [cursor=pointer]
                - listitem [ref=e123]:
                  - generic [ref=e124]:
                    - generic [ref=e125]:
                      - generic [ref=e126]:
                        - paragraph [ref=e127]: Sine-Saloum Culture & Loisirs
                        - paragraph [ref=e128]: Ousmane Faye · Kaolack
                      - generic [ref=e129]: Validé
                    - generic [ref=e131]: Organisateur
                    - paragraph [ref=e134]:
                      - text: Inscrit le
                      - time [ref=e135]: mer. 16 déc. 2026 à 14:43
                    - button "Dossier" [ref=e137] [cursor=pointer]
                - listitem [ref=e143]:
                  - generic [ref=e144]:
                    - generic [ref=e145]:
                      - generic [ref=e146]:
                        - paragraph [ref=e147]: Baobab Scène Productions
                        - paragraph [ref=e148]: Mariama Ndiaye · Dakar
                      - generic [ref=e149]: Validé
                    - generic [ref=e151]: Organisateur
                    - paragraph [ref=e154]:
                      - text: Inscrit le
                      - time [ref=e155]: mer. 16 déc. 2026 à 14:43
                    - button "Dossier" [ref=e157] [cursor=pointer]
                - listitem [ref=e163]:
                  - generic [ref=e164]:
                    - generic [ref=e165]:
                      - generic [ref=e166]:
                        - paragraph [ref=e167]: TEST Organisateur B
                        - paragraph [ref=e168]: Bassirou OrgaB · Thiès
                      - generic [ref=e169]: Validé
                    - generic [ref=e171]: Organisateur
                    - paragraph [ref=e174]:
                      - text: Inscrit le
                      - time [ref=e175]: mer. 16 déc. 2026 à 14:43
                    - button "Dossier" [ref=e177] [cursor=pointer]
                - listitem [ref=e183]:
                  - generic [ref=e184]:
                    - generic [ref=e185]:
                      - generic [ref=e186]:
                        - paragraph [ref=e187]: TEST Organisateur A
                        - paragraph [ref=e188]: Aïssatou OrgaA · Dakar
                      - generic [ref=e189]: Validé
                    - generic [ref=e191]: Organisateur
                    - paragraph [ref=e194]:
                      - text: Inscrit le
                      - time [ref=e195]: mer. 16 déc. 2026 à 14:43
                    - button "Dossier" [ref=e197] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e203]:
        - link "Accueil" [ref=e204] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e211] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e215] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e222] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e226] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e230]
  - dialog [ref=e233]:
    - generic [ref=e234]:
      - generic [ref=e236]:
        - heading "Suspendre le partenaire" [level=2] [ref=e237]
        - paragraph [ref=e238]: "« Baobab Scène Productions » ne pourra plus vendre : ses événements en ligne sont suspendus et ses fonds sont gelés jusqu’à la réactivation. Prévenus : le partenaire par SMS, notification et email (si une adresse vérifiée), avec votre motif ; les détenteurs de billets de ses événements en ligne par SMS, notification et email (si une adresse vérifiée), sans votre motif ; les contrôleurs de ses événements par SMS, notification et email (si une adresse vérifiée), sans votre motif."
      - button "Fermer" [ref=e239] [cursor=pointer]
    - generic [ref=e246]:
      - generic [ref=e247]:
        - generic [ref=e248]:
          - text: Motif de la suspension*
          - generic [ref=e249]: (obligatoire)
        - generic [ref=e250]: 0 / 1000
      - textbox "Motif de la suspension (obligatoire)" [active] [ref=e251]
      - paragraph [ref=e252]: Au moins 3 caractères. Envoyé au partenaire (le SMS n’en garde que le début) et enregistré au journal.
    - generic [ref=e253]:
      - button "Annuler" [ref=e254] [cursor=pointer]
      - button "Suspendre le partenaire" [ref=e256] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de admin-fiche-partenaire-suspendre__mobile__sombre.png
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
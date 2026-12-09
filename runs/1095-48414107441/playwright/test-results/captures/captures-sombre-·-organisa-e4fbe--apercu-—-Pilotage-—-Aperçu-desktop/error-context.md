# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-apercu — Pilotage — Aperçu
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-apercu__ordinateur__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "axe-core document-title (serious, 1 nœud(s)) : Documents must have <title> element to aid in navigation",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - complementary [ref=e4]:
      - generic [ref=e5]:
        - link "Event Village, accueil" [ref=e7] [cursor=pointer]:
          - /url: /
          - generic [ref=e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=e16]:
        - generic [ref=e17]:
          - paragraph [ref=e18]: Gestion
          - generic [ref=e19]:
            - link "Tableau de bord" [ref=e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=e38]:
          - paragraph [ref=e39]: Outils
          - generic [ref=e40]:
            - link "Finances" [ref=e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Profil partenaire" [ref=e78] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=e84] [cursor=pointer]:
          - /url: /
      - generic [ref=e90]:
        - link "Mariama Ndiaye Partenaire" [ref=e91] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=e93]: MN
          - generic [ref=e94]:
            - generic [ref=e95]: Mariama Ndiaye
            - generic [ref=e96]: Partenaire
        - generic [ref=e97]:
          - button "Se déconnecter" [ref=e98] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=e103] [cursor=pointer]':
            - generic [ref=e104]: "Mode d'affichage :"
            - generic [ref=e105]: passer en mode clair
    - generic [ref=e111]:
      - banner [ref=e112]:
        - link "Rechercher un événement…" [ref=e114] [cursor=pointer]:
          - /url: /explore
        - generic [ref=e119]:
          - button "Notifications, 37 non lues" [ref=e121] [cursor=pointer]:
            - generic [ref=e125]: "37"
          - button "Mariama Ndiaye" [ref=e127] [cursor=pointer]:
            - generic [aria-hidden] [ref=e128]: MN
      - main [ref=e130]:
        - generic [ref=e132]:
          - generic [ref=e133]:
            - link "Mes événements" [ref=e135] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=e140]:
              - generic [ref=e141]:
                - generic [ref=e142]:
                  - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e143]': Publié
                  - status [ref=e146]: En direct
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e148]
                - paragraph [ref=e149]:
                  - generic [ref=e150]:
                    - generic [ref=e151]: mer. 9 déc. 2026 à 22:45
                    - generic [ref=e154]: Esplanade de la Corniche Ouest, Dakar
              - generic [ref=e159]:
                - link "Mettre en avant" [ref=e160] [cursor=pointer]:
                  - /url: /partner/mise-en-avant/68d84ed9-f00c-4eb1-afd1-0475ec5c1725
                - link "Modifier" [ref=e166] [cursor=pointer]:
                  - /url: /partner/events/68d84ed9-f00c-4eb1-afd1-0475ec5c1725/edit
                - button "Annuler l’événement" [ref=e172] [cursor=pointer]
          - generic [ref=e178]:
            - tablist "Rubriques du pilotage" [ref=e181]:
              - tab "Aperçu" [active] [selected] [ref=e182] [cursor=pointer]
              - tab "Infos" [ref=e184] [cursor=pointer]
              - tab "Ventes" [ref=e186] [cursor=pointer]
              - tab "Invitations" [ref=e188] [cursor=pointer]
              - tab "Entrées" [ref=e190] [cursor=pointer]
              - tab "Équipe" [ref=e192] [cursor=pointer]
              - tab "Caisse" [ref=e194] [cursor=pointer]
              - tab "Clôture" [ref=e196] [cursor=pointer]
            - tabpanel "Aperçu" [ref=e198]:
              - generic [ref=e199]:
                - region [ref=e200]:
                  - generic [ref=e202]:
                    - heading "Billetterie" [level=2] [ref=e203]
                    - paragraph [ref=e204]: Billets valides et utilisés, hors invitations.
                  - generic [ref=e205]:
                    - generic [ref=e206]:
                      - paragraph [ref=e208]: Billets vendus
                      - paragraph [ref=e212]: "83"
                      - paragraph [ref=e213]: Toutes catégories, y compris désactivées
                    - generic [ref=e214]:
                      - paragraph [ref=e216]: Places en vente
                      - paragraph [ref=e222]: "250"
                      - paragraph [ref=e223]: Quantités mises en vente des catégories actives
                    - generic [ref=e224]:
                      - paragraph [ref=e226]: Places restantes
                      - paragraph [ref=e231]: "187"
                      - paragraph [ref=e232]: Dans les catégories actives, sans compter 2 en cours de paiement
                    - generic [ref=e233]:
                      - paragraph [ref=e235]: Invitations
                      - paragraph [ref=e241]: "0"
                      - paragraph [ref=e242]: Places offertes, comptées à part
                - region [ref=e243]:
                  - generic [ref=e245]:
                    - heading "Contrôle d’accès" [level=2] [ref=e246]
                    - paragraph [ref=e247]: Passages validés au scan et au guichet.
                  - generic [ref=e248]:
                    - generic [ref=e249]:
                      - paragraph [ref=e251]: Entrées
                      - paragraph [ref=e256]: "63"
                      - paragraph [ref=e257]: dont 17 au guichet
                    - generic [ref=e258]:
                      - paragraph [ref=e260]: Taux de présence
                      - paragraph [ref=e266]: 76 %
                      - paragraph [ref=e267]: Part des participants attendus (ventes et invitations) déjà passés
                - region [ref=e268]:
                  - generic [ref=e270]:
                    - heading "Recettes" [level=2] [ref=e271]
                    - paragraph [ref=e272]: Ventes en ligne, remboursements, recettes nettes ; les espèces sont comptées à part.
                  - generic [ref=e273]:
                    - generic [ref=e274]:
                      - paragraph [ref=e276]: Ventes en ligne (brut)
                      - paragraph [ref=e280]:
                        - generic [ref=e281]: 351 000 F CFA
                      - paragraph [ref=e282]: Paiements mobiles confirmés, avant remboursements
                    - generic [ref=e283]:
                      - paragraph [ref=e285]: Remboursements
                      - paragraph [ref=e290]:
                        - generic [ref=e291]: 0 F CFA
                      - paragraph [ref=e292]: Billets payés en ligne puis remboursés
                    - generic [ref=e293]:
                      - paragraph [ref=e295]: Recettes nettes
                      - paragraph [ref=e299]:
                        - generic [ref=e300]: 351 000 F CFA
                      - paragraph [ref=e301]: Ventes en ligne moins les remboursements.
                    - generic [ref=e302]:
                      - paragraph [ref=e304]: Ventes en espèces
                      - paragraph [ref=e309]:
                        - generic [ref=e310]: 120 000 F CFA
                      - paragraph [ref=e311]: Encaissées par vos contrôleurs, hors solde
                - paragraph [ref=e312]:
                  - text: Chiffres calculés le
                  - time [ref=e313]: mer. 9 déc. 2026 à 22:14
                  - text: .
  - alert [ref=e314]: Nuit du Sabar — édition d’automne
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-apercu__ordinateur__sombre.png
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
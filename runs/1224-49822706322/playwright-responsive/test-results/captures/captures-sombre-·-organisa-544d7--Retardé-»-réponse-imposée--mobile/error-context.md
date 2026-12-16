# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-finances-retrait-retarde — Partenaire — finances : retrait retardé (badge « Retardé » ; réponse imposée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-finances-retrait-retarde__mobile__sombre.png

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
              - heading "Finances" [level=1] [ref=e47]
              - paragraph [ref=e48]: Ventes en ligne de vos événements. Les ventes en espèces et les invitations n’alimentent pas ce solde.
            - generic [ref=e49]:
              - link "Statistiques de ventes" [ref=e50] [cursor=pointer]:
                - /url: /partner/stats
              - button "Actualiser" [ref=e55] [cursor=pointer]
          - region [ref=e63]:
            - heading "Soldes" [level=2] [ref=e64]
            - generic [ref=e65]:
              - paragraph [ref=e66]: Disponible au retrait
              - paragraph [ref=e67]: 4 000 F CFA
              - paragraph [ref=e68]: Montant que vous pouvez retirer dès maintenant.
            - generic [ref=e69]:
              - generic [ref=e70]:
                - paragraph [ref=e72]: En attente
                - paragraph [ref=e77]: 0 F CFA
                - paragraph [ref=e78]: Les ventes deviennent disponibles après la fin de l’événement et le délai de garde.
              - generic [ref=e79]:
                - paragraph [ref=e81]: Retraits en cours
                - paragraph [ref=e86]: 6 000 F CFA
                - paragraph [ref=e87]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=e88]:
                - paragraph [ref=e90]: À compenser
                - paragraph [ref=e95]: 0 F CFA
                - paragraph [ref=e96]: Aucune somme à compenser.
          - region [ref=e97]:
            - generic [ref=e98]:
              - heading "Demander un retrait" [level=2] [ref=e99]
              - paragraph [ref=e103]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=e104]:
              - listitem [ref=e105]:
                - generic [aria-hidden] [ref=e106]: "1"
                - generic [ref=e107]: Demande
              - listitem [ref=e109]:
                - generic [aria-hidden] [ref=e110]: "2"
                - generic [ref=e111]: Code SMS
              - listitem [ref=e113]:
                - generic [aria-hidden] [ref=e114]: "3"
                - generic [ref=e115]: Suivi
            - generic [ref=e116]:
              - group "Recevoir sur" [ref=e117]:
                - generic [ref=e118]: Recevoir sur *
                - generic [ref=e119]:
                  - generic [ref=e120] [cursor=pointer]:
                    - radio "Wave" [ref=e121]
                    - generic [ref=e122]: Wave
                  - generic [ref=e125] [cursor=pointer]:
                    - radio "Orange Money" [ref=e126]
                    - generic [ref=e127]: Orange Money
              - generic [ref=e130]:
                - generic [ref=e132]:
                  - text: Numéro Mobile Money qui reçoit le retrait*
                  - generic [ref=e133]: (obligatoire)
                - textbox "Numéro Mobile Money qui reçoit le retrait (obligatoire)" [ref=e134]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 01
                - paragraph [ref=e135]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=e136]:
                - generic [ref=e138]:
                  - text: Montant à retirer (F CFA)*
                  - generic [ref=e139]: (obligatoire)
                - textbox "Montant à retirer (F CFA) (obligatoire)" [ref=e140]:
                  - /placeholder: "Ex : 50000"
                - paragraph [ref=e141]: "Disponible : 4 000 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=e142]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Recevoir le code de confirmation" [ref=e143] [cursor=pointer]
          - region [ref=e149]:
            - generic [ref=e150]:
              - heading "Mes retraits" [level=2] [ref=e151]
              - paragraph [ref=e152]: Vos 20 dernières demandes.
            - list [ref=e153]:
              - listitem [ref=e154]:
                - generic [ref=e155]:
                  - generic [ref=e156]:
                    - generic [ref=e157]: Retardé
                    - generic [ref=e159]:
                      - text: Wave
                      - generic [ref=e160]: · 77*****67
                  - paragraph [ref=e161]:
                    - text: Demandé le
                    - time [ref=e162]: mer. 16 déc. 2026 à 13:14
                  - paragraph [ref=e163]:
                    - text: "Retardé : l’équipe Event Village s’en occupe. Vous n’avez rien à faire : un message vous prévient dès le versement."
                    - link "Aide et contact" [ref=e164] [cursor=pointer]:
                      - /url: /aide
                - generic [ref=e165]:
                  - paragraph [ref=e166]: 6 000 F CFA
                  - paragraph [ref=e167]: "Montant que vous recevrez : 5 940 F CFA · frais : 60 F CFA"
          - region [ref=e168]:
            - generic [ref=e169]:
              - heading "Historique du compte" [level=2] [ref=e170]
              - paragraph [ref=e171]: Les 50 dernières écritures, de la plus récente à la plus ancienne.
            - generic [ref=e172]:
              - heading "Aucune opération" [level=3] [ref=e178]
              - paragraph [ref=e179]: Vos ventes en ligne confirmées apparaîtront ici.
    - navigation "Navigation rapide":
      - generic [ref=e180]:
        - link "Accueil" [ref=e181] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e188] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e192] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e200] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e204] [cursor=pointer]:
          - /url: /partner/profile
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
      |                                                                   ^ Error: contrôles bloquants de partenaire-finances-retrait-retarde__mobile__sombre.png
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
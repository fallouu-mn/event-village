# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> pilotage-especes-a-rembourser — Événement annulé — espèces à rembourser par l’organisateur (ventes au guichet)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de pilotage-especes-a-rembourser__mobile__sombre.png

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
          - generic [ref=e44]:
            - link "Mes événements" [ref=e46] [cursor=pointer]:
              - /url: /partner/events
            - generic [ref=e52]:
              - generic [ref=e53]:
                - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=e54]': Annulé
                - status [ref=e57]: Mis à jour à 15:14
              - heading "Croisière musicale vers Gorée" [level=1] [ref=e59]
              - paragraph [ref=e60]:
                - generic [ref=e61]:
                  - generic [ref=e62]: mer. 16 déc. 2026 à 18:45
                  - generic [ref=e65]: Embarcadère du port de Dakar, Dakar
          - region [ref=e70]:
            - generic [ref=e71]:
              - generic [ref=e72]:
                - heading "Remboursements" [level=2] [ref=e73]
                - paragraph [ref=e74]: Avancement des remboursements des billets payés en ligne après l’annulation.
              - button "Actualiser l’avancement des remboursements" [ref=e75] [cursor=pointer]
            - generic [ref=e82]:
              - status [ref=e83]:
                - generic [ref=e88]:
                  - paragraph [ref=e89]: "Retardé : l’équipe Event Village s’en occupe"
                  - paragraph [ref=e91]: "4 remboursements (69 300 F CFA) : versement retardé, repris par l’équipe Event Village. Rien n’est à faire de votre côté."
              - generic [ref=e92]:
                - generic [ref=e93]:
                  - paragraph [ref=e95]: Versés
                  - paragraph [ref=e100]: 88 200 F CFA
                  - paragraph [ref=e101]: 5 remboursements
                - generic [ref=e102]:
                  - paragraph [ref=e104]: En cours
                  - paragraph [ref=e109]: 40 950 F CFA
                  - paragraph [ref=e110]: 2 remboursements
                - generic [ref=e111]:
                  - paragraph [ref=e113]: En vérification
                  - paragraph [ref=e119]: 28 350 F CFA
                  - paragraph [ref=e120]: "2 remboursements : issue à confirmer auprès de l’opérateur"
              - generic [ref=e121]:
                - paragraph [ref=e123]: Espèces du guichet rendues par l’organisateur
                - paragraph [ref=e128]: 0 F CFA sur 18 000 F CFA
                - paragraph [ref=e129]: 0 vente sur 1 cochée « Remboursé » (jamais remboursées par Event Village)
          - region [ref=e130]:
            - generic [ref=e131]:
              - generic [ref=e132]:
                - heading "Espèces à rembourser par l’organisateur" [level=2] [ref=e133]
                - paragraph [ref=e134]: "Ventes au guichet de cet événement annulé. Event Village ne les rembourse jamais : rendez les espèces à chaque acheteur, puis cochez « Remboursé »."
              - button "Actualiser la liste des espèces à rembourser" [ref=e135] [cursor=pointer]
            - generic [ref=e142]:
              - generic [ref=e143]:
                - generic [ref=e144]:
                  - paragraph [ref=e146]: Ventes au guichet
                  - paragraph [ref=e151]: 18 000 F CFA
                  - paragraph [ref=e152]: 1 vente à rendre en espèces
                - generic [ref=e153]:
                  - paragraph [ref=e155]: Déjà remboursé
                  - paragraph [ref=e160]: 0 F CFA
                  - paragraph [ref=e161]: 0 vente cochée « Remboursé » sur 1
              - list "Ventes au guichet à rembourser en espèces" [ref=e162]:
                - listitem [ref=e163]:
                  - generic [ref=e164]:
                    - paragraph [ref=e165]:
                      - generic [ref=e166]: Vente E9FB5238
                      - generic [ref=e167]: 18 000 F CFA
                    - paragraph [ref=e168]: 2 billets · *** ** 05
                    - paragraph [ref=e169]:
                      - text: Vendue le
                      - time [ref=e170]: mer. 16 déc. 2026 à 14:44
                      - text: par Lamine Cissé
                  - generic [ref=e172] [cursor=pointer]:
                    - 'checkbox "Remboursé : vente E9FB5238, 18 000 F CFA" [ref=e173]'
                    - text: Remboursé
          - generic [ref=e174]:
            - tablist "Rubriques du pilotage" [ref=e177]:
              - tab "Aperçu" [selected] [ref=e178] [cursor=pointer]
              - tab "Infos" [ref=e180] [cursor=pointer]
              - tab "Ventes" [ref=e182] [cursor=pointer]
              - tab "Invitations" [ref=e184] [cursor=pointer]
              - tab "Entrées" [ref=e186] [cursor=pointer]
              - tab "Équipe" [ref=e188] [cursor=pointer]
              - tab "Caisse" [ref=e190] [cursor=pointer]
              - tab "Clôture" [ref=e192] [cursor=pointer]
            - tabpanel "Aperçu" [ref=e194]:
              - generic [ref=e195]:
                - region [ref=e196]:
                  - generic [ref=e198]:
                    - heading "Billetterie" [level=2] [ref=e199]
                    - paragraph [ref=e200]: Billets valides et utilisés, hors invitations.
                  - generic [ref=e201]:
                    - generic [ref=e202]:
                      - paragraph [ref=e204]: Billets vendus
                      - paragraph [ref=e208]: "2"
                      - paragraph [ref=e209]: Toutes catégories, y compris désactivées
                    - generic [ref=e210]:
                      - paragraph [ref=e212]: Vente
                      - paragraph [ref=e218]: Arrêtée
                      - paragraph [ref=e219]: "Événement annulé : aucune place n’est plus proposée"
                    - generic [ref=e220]:
                      - paragraph [ref=e222]: Invitations
                      - paragraph [ref=e228]: "0"
                      - paragraph [ref=e229]: Places offertes, comptées à part
                - region [ref=e230]:
                  - generic [ref=e232]:
                    - heading "Contrôle d’accès" [level=2] [ref=e233]
                    - paragraph [ref=e234]: Passages validés au scan et au guichet.
                  - generic [ref=e235]:
                    - generic [ref=e236]:
                      - paragraph [ref=e238]: Entrées
                      - paragraph [ref=e243]: "2"
                      - paragraph [ref=e244]: dont 2 au guichet
                    - generic [ref=e245]:
                      - paragraph [ref=e247]: Taux de présence
                      - paragraph [ref=e253]: 100 %
                      - paragraph [ref=e254]: Part des participants attendus (ventes et invitations) déjà passés
                - region [ref=e255]:
                  - generic [ref=e257]:
                    - heading "Recettes" [level=2] [ref=e258]
                    - paragraph [ref=e259]: Ventes en ligne, remboursements, recettes nettes ; les espèces sont comptées à part.
                  - generic [ref=e260]:
                    - generic [ref=e261]:
                      - paragraph [ref=e263]: Ventes en ligne (brut)
                      - paragraph [ref=e267]:
                        - generic [ref=e268]: 150 000 F CFA
                      - paragraph [ref=e269]: Paiements mobiles confirmés, avant remboursements
                    - generic [ref=e270]:
                      - paragraph [ref=e272]: Remboursements
                      - paragraph [ref=e277]:
                        - generic [ref=e278]: 150 000 F CFA
                      - paragraph [ref=e279]: Billets payés en ligne puis remboursés
                    - generic [ref=e280]:
                      - paragraph [ref=e282]: Recettes nettes
                      - paragraph [ref=e286]:
                        - generic [ref=e287]: 0 F CFA
                      - paragraph [ref=e288]: Ventes en ligne moins les remboursements.
                    - generic [ref=e289]:
                      - paragraph [ref=e291]: Ventes en espèces
                      - paragraph [ref=e296]:
                        - generic [ref=e297]: 18 000 F CFA
                      - paragraph [ref=e298]: Encaissées par vos contrôleurs, hors solde
                - paragraph [ref=e299]:
                  - text: Chiffres calculés le
                  - time [ref=e300]: mer. 16 déc. 2026 à 15:14
                  - text: .
    - navigation "Navigation rapide":
      - generic [ref=e301]:
        - link "Accueil" [ref=e302] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e309] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e313] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e321] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e325] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e330]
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
      |                                                                   ^ Error: contrôles bloquants de pilotage-especes-a-rembourser__mobile__sombre.png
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
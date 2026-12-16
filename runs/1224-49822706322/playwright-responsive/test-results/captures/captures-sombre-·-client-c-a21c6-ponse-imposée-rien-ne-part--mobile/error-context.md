# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> confirmation-mot-de-passe — Mes billets — transfert : boîte « mot de passe » avant l’envoi (réponse imposée, rien ne part)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de confirmation-mot-de-passe__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "1 cible(s) < 44 px : a « Aide » 30×44",
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
              - generic [ref=e16]: Event Village
          - generic [ref=e19]:
            - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e25] [cursor=pointer]':
              - generic [ref=e26]: "Mode d'affichage :"
              - generic [ref=e27]: passer en mode clair
            - button "Notifications, 13 non lues" [ref=e34] [cursor=pointer]:
              - generic [aria-hidden] [ref=e38]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e39] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e40]: FM
      - main [ref=e42]:
        - generic [ref=e44]:
          - generic [ref=e46]:
            - generic [ref=e47]:
              - heading "Mes billets" [level=1] [ref=e48]
              - paragraph [ref=e49]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
            - generic [ref=e50]:
              - link "Mes billets sans réseau" [ref=e51] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e59] [cursor=pointer]
              - link "Réserver un billet" [ref=e65] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e72]:
            - tab "À venir , 3" [selected] [ref=e73] [cursor=pointer]:
              - generic [ref=e74]: À venir
              - generic [ref=e75]:
                - generic [ref=e76]: ","
                - text: "3"
            - tab "Tous mes billets" [ref=e77] [cursor=pointer]:
              - generic [aria-hidden] [ref=e79]: "00"
            - tab "Historique" [ref=e80] [cursor=pointer]:
              - generic [aria-hidden] [ref=e82]: "00"
            - tab "Billets reçus , 1" [ref=e83] [cursor=pointer]:
              - generic [ref=e84]: Billets reçus
              - generic [ref=e85]:
                - generic [ref=e86]: ","
                - text: "1"
          - tabpanel "À venir , 3" [ref=e87]:
            - region "Billets à venir" [ref=e88]:
              - generic [ref=e89]:
                - paragraph [ref=e90]: Billet 1 sur 3
                - generic [ref=e91]:
                  - button "Billet précédent" [disabled] [ref=e92]
                  - button "Billet suivant" [ref=e96] [cursor=pointer]
              - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e100]':
                - listitem [ref=e101]:
                  - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e103]:
                    - generic [ref=e104]:
                      - generic [ref=e105]:
                        - generic [ref=e109]:
                          - paragraph [ref=e110]:
                            - generic [ref=e111]: "Catégorie :"
                            - text: Standard
                          - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e112]
                          - paragraph [ref=e113]: Baobab Scène
                        - generic [ref=e114]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e115]': Valable
                          - generic [ref=e118]: Dans 18 min
                      - generic [ref=e125]:
                        - generic [ref=e126]:
                          - generic [ref=e127]:
                            - term [ref=e128]: Date
                            - definition [ref=e129]: 16 DÉC 2026
                          - generic [ref=e130]:
                            - term [ref=e131]: Heure d’accès
                            - definition [ref=e132]: 15:30
                          - generic [ref=e133]:
                            - term [ref=e134]: Lieu
                            - definition [ref=e135]: Esplanade de la Corniche Ouest
                          - generic [ref=e136]:
                            - term [ref=e137]: Prix
                            - definition [ref=e138]: 5 000 F CFA
                          - generic [ref=e139]:
                            - term [ref=e140]: Frais de service
                            - definition [ref=e141]: 250 F CFA
                        - link "Reçu" [ref=e142] [cursor=pointer]:
                          - /url: /recu/e11641bd-1eca-48de-8ffc-100bbd1874e8
                        - generic [ref=e143]:
                          - button "Agrandir le QR code en plein écran" [ref=e144] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e145]
                          - paragraph [ref=e148]:
                            - generic [ref=e149]: "Numéro du billet :"
                            - text: TCK-20261216-DE81CC5233
                          - paragraph [ref=e150]: Touchez le QR pour l’agrandir.
                          - generic [ref=e151]:
                            - generic [ref=e152]:
                              - generic [ref=e153]: Code renouvelé toutes les 20 s
                              - generic [ref=e155]:
                                - generic [aria-hidden] [ref=e156]: 20 s
                                - generic [ref=e157]: Nouveau code dans 20 secondes
                            - paragraph [ref=e158]: Une capture d’écran n’est pas acceptée au contrôle.
                            - paragraph [ref=e159]:
                              - generic [ref=e164]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - status [ref=e166]:
                            - generic [ref=e169]: Ouvrez ce billet avec du réseau avant d’arriver
                          - paragraph [ref=e170]:
                            - generic [ref=e174]: Billet authentique, émis par Event Village
                    - generic [ref=e175]:
                      - button "Transférer" [ref=e176] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e182] [cursor=pointer]:
                        - generic [ref=e186]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e187] [cursor=pointer]:
                        - generic [ref=e195]: Lien
                      - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e196] [cursor=pointer]':
                        - generic [ref=e201]: PDF sans QR
                      - group "Ajouter à mon agenda" [ref=e202]:
                        - button "Ajouter à mon agenda" [ref=e203] [cursor=pointer]
                        - button "Google Agenda" [ref=e208] [cursor=pointer]
                      - button "Aide au transfert" [ref=e210] [cursor=pointer]
                - listitem [ref=e216]:
                  - article "Billet pour Concert des Lumières de Gorée" [ref=e217]:
                    - 'button "Catégorie : Entrée Concert des Lumières de Gorée 17 DÉC 2026 · 10:45 · Place du Gouvernement Numéro du billet : TCK-20261216-4794E523EE Afficher le billet" [ref=e218] [cursor=pointer]':
                      - generic [ref=e219]:
                        - generic [ref=e220]: "Catégorie :"
                        - text: Entrée
                      - generic [ref=e221]: Concert des Lumières de Gorée
                      - generic [ref=e222]: 17 DÉC 2026 · 10:45 · Place du Gouvernement
                      - generic [ref=e223]:
                        - generic [ref=e224]: "Numéro du billet :"
                        - text: TCK-20261216-4794E523EE
                      - generic [ref=e225]: Afficher le billet
                - listitem [ref=e228]:
                  - article "Billet pour Festival Jazz sur le Fleuve" [ref=e229]:
                    - 'button "Catégorie : Pass soirée Festival Jazz sur le Fleuve 28 DÉC 2026 · 18:00 · Quai des Pêcheurs Numéro du billet : TCK-20261216-009EA9C232 Afficher le billet" [ref=e230] [cursor=pointer]':
                      - generic [ref=e231]:
                        - generic [ref=e232]: "Catégorie :"
                        - text: Pass soirée
                      - generic [ref=e233]: Festival Jazz sur le Fleuve
                      - generic [ref=e234]: 28 DÉC 2026 · 18:00 · Quai des Pêcheurs
                      - generic [ref=e235]:
                        - generic [ref=e236]: "Numéro du billet :"
                        - text: TCK-20261216-009EA9C232
                      - generic [ref=e237]: Afficher le billet
          - status [ref=e244]
    - navigation "Navigation rapide":
      - generic [ref=e245]:
        - link "Accueil" [ref=e246] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e251] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e256] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e260] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e264] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e270]:
    - heading "Pied de page" [level=2] [ref=e271]
    - navigation "Aide" [ref=e273]:
      - list [ref=e274]:
        - listitem [ref=e275]:
          - link "Aide" [ref=e276] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e278]:
          - link "Conditions" [ref=e279] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e280]:
          - link "Confidentialité" [ref=e281] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e282]:
          - link "Mentions légales" [ref=e283] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e284]:
      - generic [ref=e285]: © Event Village 2026
  - alert [ref=e286]
  - dialog [ref=e289]:
    - generic [ref=e290]:
      - generic [ref=e296]:
        - heading "Transférer ce billet" [level=2] [ref=e297]
        - paragraph [ref=e298]: Billet TCK-20261216-DE81CC5233 · Standard
      - button "Fermer" [ref=e299] [cursor=pointer]
    - generic [ref=e305]:
      - status [ref=e306]:
        - generic [ref=e311]:
          - paragraph [ref=e312]: Vous envoyez ce billet au 77 123 45 67 ?
          - generic [ref=e313]: Le billet sera bloqué 48 h, jusqu’à son acceptation. Sans acceptation sous 48 h, il vous revient automatiquement. Vérifiez chaque chiffre avant de confirmer.
      - generic [ref=e314]:
        - paragraph [ref=e315]: Nuit du Sabar — édition d’automne
        - paragraph [ref=e316]: 16 DÉC 2026 à 15:30
        - paragraph [ref=e317]: Esplanade de la Corniche Ouest
        - paragraph [ref=e318]: Transfert gratuit
    - generic [ref=e320]:
      - button "Modifier le numéro" [ref=e321] [cursor=pointer]
      - button "Confirmer et envoyer le billet" [ref=e323] [cursor=pointer]
  - dialog [ref=e331]:
    - generic [ref=e332]:
      - generic [ref=e339]:
        - heading "Confirmez votre mot de passe" [level=2] [ref=e340]
        - paragraph [ref=e341]: Par sécurité, cette action demande votre mot de passe.
      - button "Fermer" [ref=e342] [cursor=pointer]
    - generic [ref=e349]:
      - generic [ref=e350]:
        - generic [ref=e351]:
          - text: Mot de passe*
          - generic [ref=e352]: (obligatoire)
        - button "Afficher le mot de passe" [ref=e354] [cursor=pointer]
      - textbox "Mot de passe (obligatoire)" [active] [ref=e359]
      - paragraph [ref=e360]: Le billet sera envoyé juste après.
    - generic [ref=e362]:
      - button "Annuler" [ref=e363] [cursor=pointer]
      - button "Confirmer" [ref=e365] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de confirmation-mot-de-passe__mobile__sombre.png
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
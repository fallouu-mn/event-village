# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-zones — Modifier l’événement — Contrôle à l’entrée : zones et portes (éditeur)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-zones__mobile__sombre.png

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
          - link "Retour à mes événements" [ref=e46] [cursor=pointer]:
            - /url: /partner/events
          - generic [ref=e52]:
            - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=e54]': Validé
            - heading "Modifier l’événement" [level=1] [ref=e57]
            - paragraph [ref=e58]: Grande soirée du Monument de la Renaissance
        - status [ref=e59]:
          - generic [ref=e64]:
            - paragraph [ref=e65]: "Votre événement est validé : ce que vos modifications changent"
            - list [ref=e67]:
              - listitem [ref=e68]: "Description, programme, informations pratiques et affiche : modifiables à tout moment, personne n’est prévenu."
              - listitem [ref=e69]: "Dates, heures, lieu, ville et adresse : les détenteurs de billets, invités compris, sont prévenus dans l’application et par SMS. Avant d’enregistrer, vous voyez combien recevront un SMS et à quelle heure."
              - listitem [ref=e70]: "Titre : les détenteurs de billets sont prévenus dans l’application."
              - listitem [ref=e71]: Déplacer le repère de plus de 200 m prévient les détenteurs de billets par SMS.
              - listitem [ref=e72]: "Un seul SMS par heure : les changements faits dans l’heure partent ensemble. À moins d’une heure du début, l’avis part tout de suite."
              - listitem [ref=e73]: "Type d’événement : verrouillé dès qu’un billet est vendu, réservé ou offert. Jauge : elle ne peut alors plus être retirée ni descendre sous les billets vendus et en cours de paiement, et jamais sous les places mises en vente, billets et tables compris."
        - navigation "Étapes du formulaire" [ref=e74]:
          - paragraph [ref=e75]: Étape 5 sur 5 — Contrôle à l’entrée (facultatif)
          - list [ref=e76]:
            - listitem [ref=e77]:
              - 'button "Étape 1 : Informations générales (terminée)" [ref=e78] [cursor=pointer]'
            - listitem [ref=e83]:
              - 'button "Étape 2 : Programme (terminée)" [ref=e84] [cursor=pointer]'
            - listitem [ref=e89]:
              - 'button "Étape 3 : Accès et informations pratiques (terminée)" [ref=e90] [cursor=pointer]'
            - listitem [ref=e95]:
              - 'button "Étape 4 : Billetterie (terminée)" [ref=e96] [cursor=pointer]'
            - listitem [ref=e101]:
              - 'button "Étape 5 : Contrôle à l’entrée (facultatif)" [ref=e102] [cursor=pointer]':
                - generic [aria-hidden] [ref=e103]: "5"
            - listitem [ref=e105]:
              - button "Vérifier avant d’envoyer" [ref=e106] [cursor=pointer]
        - generic [ref=e112]:
          - heading "Contrôle à l’entrée (facultatif)" [level=2] [ref=e113]
          - generic [ref=e114]:
            - paragraph [ref=e115]: Facultatif. Les portes, les zones et les couleurs s’enregistrent ici, chacune avec son bouton.
            - region [ref=e116]:
              - heading "Couleurs au contrôle" [level=3] [ref=e117]
              - paragraph [ref=e118]: Bande de couleur montrée au contrôleur avec le nom de la catégorie.
              - generic [ref=e119]:
                - generic [ref=e120]:
                  - generic [ref=e121]: SIMPLE
                  - combobox "SIMPLE" [ref=e126] [cursor=pointer]:
                    - option "Blanc" [selected]
                    - option "Argent"
                    - option "Rose"
                    - option "Turquoise"
                    - option "Bleu nuit"
                    - option "Violet"
                    - option "Noir"
                - generic [ref=e127]:
                  - generic [ref=e128]: VIP
                  - combobox "VIP" [ref=e133] [cursor=pointer]:
                    - option "Choisir une couleur" [selected]
                    - option "Blanc"
                    - option "Argent"
                    - option "Rose"
                    - option "Turquoise"
                    - option "Bleu nuit"
                    - option "Violet"
                    - option "Noir"
                - generic [ref=e134]:
                  - generic [ref=e135]: VVIP
                  - combobox "VVIP" [ref=e140] [cursor=pointer]:
                    - option "Blanc"
                    - option "Argent"
                    - option "Rose"
                    - option "Turquoise"
                    - option "Bleu nuit"
                    - option "Violet" [selected]
                    - option "Noir"
              - button "Enregistrer les couleurs" [disabled] [ref=e142]
            - region [ref=e144]:
              - generic [ref=e146]:
                - heading "Zones et portes" [level=2] [ref=e147]
                - paragraph [ref=e148]: "Sans zone, une seule entrée « Entrée » admet toutes les catégories : rien à régler. Ajoutez des zones pour séparer les accès (carré VIP, backstage)."
              - list "Zones de l’événement" [ref=e149]:
                - listitem [ref=e150]:
                  - generic [ref=e151]:
                    - generic [ref=e153]:
                      - text: Nom de la zone*
                      - generic [ref=e154]: (obligatoire)
                    - textbox "Nom de la zone (obligatoire)" [ref=e155]: Entrée générale
                  - group "Type" [ref=e156]:
                    - generic [ref=e158] [cursor=pointer]:
                      - 'radio "Entrée Composte le billet : la personne entre." [checked] [ref=e159]'
                      - generic [ref=e160]:
                        - generic [ref=e161]: Entrée
                        - generic [ref=e162]: "Composte le billet : la personne entre."
                    - generic [ref=e163] [cursor=pointer]:
                      - radio "Contrôle de zone Vérifie la catégorie sans composter. Un billet jamais composté est signalé « Pas encore entré »." [ref=e164]
                      - generic [ref=e165]:
                        - generic [ref=e166]: Contrôle de zone
                        - generic [ref=e167]: Vérifie la catégorie sans composter. Un billet jamais composté est signalé « Pas encore entré ».
                  - group "Catégories admises" [ref=e168]:
                    - generic [ref=e170] [cursor=pointer]:
                      - checkbox "SIMPLE · Blanc" [checked] [ref=e171]
                      - generic [ref=e173]:
                        - text: SIMPLE
                        - generic [ref=e174]: · Blanc
                    - generic [ref=e175] [cursor=pointer]:
                      - checkbox "VIP · Or" [checked] [ref=e176]
                      - generic [ref=e178]:
                        - text: VIP
                        - generic [ref=e179]: · Or
                    - generic [ref=e180] [cursor=pointer]:
                      - checkbox "VVIP · Violet" [checked] [ref=e181]
                      - generic [ref=e183]:
                        - text: VVIP
                        - generic [ref=e184]: · Violet
                  - generic [ref=e185]:
                    - paragraph [ref=e186]: Portes
                    - list [ref=e187]:
                      - listitem [ref=e188]:
                        - generic [ref=e189]:
                          - generic [ref=e190]: Nom de la porte
                          - textbox "Nom de la porte" [ref=e192]: Porte Nord
                        - button "Retirer la porte Porte Nord" [ref=e193] [cursor=pointer]
                      - listitem [ref=e198]:
                        - generic [ref=e199]:
                          - generic [ref=e200]: Nom de la porte
                          - textbox "Nom de la porte" [ref=e202]: Porte Sud
                        - button "Retirer la porte Porte Sud" [ref=e203] [cursor=pointer]
                    - generic [ref=e208]:
                      - button "Ajouter une porte" [ref=e209] [cursor=pointer]
                      - button "Retirer la zone Entrée générale" [ref=e213] [cursor=pointer]
                - listitem [ref=e219]:
                  - generic [ref=e220]:
                    - generic [ref=e222]:
                      - text: Nom de la zone*
                      - generic [ref=e223]: (obligatoire)
                    - textbox "Nom de la zone (obligatoire)" [ref=e224]: Carré VIP
                  - group "Type" [ref=e225]:
                    - generic [ref=e227] [cursor=pointer]:
                      - 'radio "Entrée Composte le billet : la personne entre." [ref=e228]'
                      - generic [ref=e229]:
                        - generic [ref=e230]: Entrée
                        - generic [ref=e231]: "Composte le billet : la personne entre."
                    - generic [ref=e232] [cursor=pointer]:
                      - radio "Contrôle de zone Vérifie la catégorie sans composter. Un billet jamais composté est signalé « Pas encore entré »." [checked] [ref=e233]
                      - generic [ref=e234]:
                        - generic [ref=e235]: Contrôle de zone
                        - generic [ref=e236]: Vérifie la catégorie sans composter. Un billet jamais composté est signalé « Pas encore entré ».
                  - group "Catégories admises" [ref=e237]:
                    - generic [ref=e239] [cursor=pointer]:
                      - checkbox "SIMPLE · Blanc" [ref=e240]
                      - generic [ref=e242]:
                        - text: SIMPLE
                        - generic [ref=e243]: · Blanc
                    - generic [ref=e244] [cursor=pointer]:
                      - checkbox "VIP · Or" [checked] [ref=e245]
                      - generic [ref=e247]:
                        - text: VIP
                        - generic [ref=e248]: · Or
                    - generic [ref=e249] [cursor=pointer]:
                      - checkbox "VVIP · Violet" [checked] [ref=e250]
                      - generic [ref=e252]:
                        - text: VVIP
                        - generic [ref=e253]: · Violet
                  - generic [ref=e254]:
                    - paragraph [ref=e255]: Portes
                    - list [ref=e256]:
                      - listitem [ref=e257]:
                        - generic [ref=e258]:
                          - generic [ref=e259]: Nom de la porte
                          - textbox "Nom de la porte" [ref=e261]: Accès carré
                        - button "Retirer la porte Accès carré" [ref=e262] [cursor=pointer]
                    - generic [ref=e267]:
                      - button "Ajouter une porte" [ref=e268] [cursor=pointer]
                      - button "Retirer la zone Carré VIP" [ref=e272] [cursor=pointer]
              - generic [ref=e278]:
                - button "Ajouter une zone" [ref=e279] [cursor=pointer]
                - button "Enregistrer les zones" [disabled] [ref=e283]
                - button "Revenir à une seule entrée" [ref=e285] [cursor=pointer]
          - generic [ref=e287]:
            - button "Précédent" [ref=e288] [cursor=pointer]
            - generic [ref=e293]:
              - button "Suivant" [ref=e294] [cursor=pointer]
              - button "Enregistrer les modifications" [ref=e299] [cursor=pointer]
  - alert [ref=e306]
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
      |                                                                   ^ Error: contrôles bloquants de partenaire-zones__mobile__sombre.png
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
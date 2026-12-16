# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> billet-hors-ligne-disponible (service worker autorisé) >> billet-hors-ligne-disponible — Mes billets — billet disponible hors ligne (service worker actif)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de billet-hors-ligne-disponible__ordinateur__sombre.png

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
          - button "Notifications, 13 non lues" [ref=e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=e41]: "13"
          - button "Mon compte" [ref=e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=e44]: FM
    - main [ref=e46]:
      - generic [ref=e48]:
        - generic [ref=e50]:
          - generic [ref=e51]:
            - heading "Mes billets" [level=1] [ref=e52]
            - paragraph [ref=e53]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
          - generic [ref=e54]:
            - link "Mes billets sans réseau" [ref=e55] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=e63] [cursor=pointer]
            - link "Réserver un billet" [ref=e69] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=e76]:
          - tab "À venir , 3" [selected] [ref=e77] [cursor=pointer]:
            - generic [ref=e78]: À venir
            - generic [ref=e79]:
              - generic [ref=e80]: ","
              - text: "3"
          - tab "Tous mes billets" [ref=e81] [cursor=pointer]:
            - generic [aria-hidden] [ref=e83]: "00"
          - tab "Historique" [ref=e84] [cursor=pointer]:
            - generic [aria-hidden] [ref=e86]: "00"
          - tab "Billets reçus , 1" [ref=e87] [cursor=pointer]:
            - generic [ref=e88]: Billets reçus
            - generic [ref=e89]:
              - generic [ref=e90]: ","
              - text: "1"
        - tabpanel "À venir , 3" [ref=e91]:
          - region "Billets à venir" [ref=e92]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e93]':
              - listitem [ref=e94]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e96]:
                  - generic [ref=e97]:
                    - generic [ref=e98]:
                      - generic [ref=e102]:
                        - paragraph [ref=e103]:
                          - generic [ref=e104]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e105]
                        - paragraph [ref=e106]: Baobab Scène
                      - generic [ref=e107]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e108]': Valable
                        - generic [ref=e111]: Dans 10 min
                    - generic [ref=e118]:
                      - generic [ref=e119]:
                        - generic [ref=e120]:
                          - term [ref=e121]: Date
                          - definition [ref=e122]: 16 DÉC 2026
                        - generic [ref=e123]:
                          - term [ref=e124]: Heure d’accès
                          - definition [ref=e125]: 15:30
                        - generic [ref=e126]:
                          - term [ref=e127]: Lieu
                          - definition [ref=e128]: Esplanade de la Corniche Ouest
                        - generic [ref=e129]:
                          - term [ref=e130]: Prix
                          - definition [ref=e131]: 5 000 F CFA
                        - generic [ref=e132]:
                          - term [ref=e133]: Frais de service
                          - definition [ref=e134]: 250 F CFA
                      - link "Reçu" [ref=e135] [cursor=pointer]:
                        - /url: /recu/e11641bd-1eca-48de-8ffc-100bbd1874e8
                      - generic [ref=e136]:
                        - button "Agrandir le QR code en plein écran" [ref=e137] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e138]
                        - paragraph [ref=e141]:
                          - generic [ref=e142]: "Numéro du billet :"
                          - text: TCK-20261216-DE81CC5233
                        - paragraph [ref=e143]: Touchez le QR pour l’agrandir.
                        - generic [ref=e144]:
                          - generic [ref=e145]:
                            - generic [ref=e146]: Code renouvelé toutes les 20 s
                            - generic [ref=e148]:
                              - generic [aria-hidden] [ref=e149]: 19 s
                              - generic [ref=e150]: Nouveau code dans 19 secondes
                          - paragraph [ref=e151]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e152]:
                            - generic [ref=e157]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - generic [ref=e158]:
                          - status [ref=e159]:
                            - generic [ref=e163]: Disponible sans réseau
                          - link "Ouvrir ce billet sans réseau" [ref=e164] [cursor=pointer]:
                            - /url: /billet/hors-ligne?id=085819d6-daa7-441a-b4e2-482effc3c564
                        - paragraph [ref=e172]:
                          - generic [ref=e176]: Billet authentique, émis par Event Village
                  - generic [ref=e177]:
                    - button "Transférer" [ref=e178] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=e184] [cursor=pointer]:
                      - generic [ref=e188]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=e189] [cursor=pointer]:
                      - generic [ref=e197]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e198] [cursor=pointer]':
                      - generic [ref=e203]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=e204]:
                      - button "Ajouter à mon agenda" [ref=e205] [cursor=pointer]
                      - button "Google Agenda" [ref=e210] [cursor=pointer]
                    - button "Aide au transfert" [ref=e212] [cursor=pointer]
              - listitem [ref=e218]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=e220]:
                  - generic [ref=e221]:
                    - generic [ref=e222]:
                      - generic [ref=e226]:
                        - paragraph [ref=e227]:
                          - generic [ref=e228]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=e229]
                        - paragraph [ref=e230]: Baobab Scène
                      - generic [ref=e231]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e232]': Valable
                        - generic [ref=e235]: Dans 19 h 25 min
                    - generic [ref=e242]:
                      - generic [ref=e243]:
                        - generic [ref=e244]:
                          - term [ref=e245]: Date
                          - definition [ref=e246]: 17 DÉC 2026
                        - generic [ref=e247]:
                          - term [ref=e248]: Heure d’accès
                          - definition [ref=e249]: 10:45
                        - generic [ref=e250]:
                          - term [ref=e251]: Lieu
                          - definition [ref=e252]: Place du Gouvernement
                        - generic [ref=e253]:
                          - term [ref=e254]: Prix
                          - definition [ref=e255]: 6 000 F CFA
                        - generic [ref=e256]:
                          - term [ref=e257]: Frais de service
                          - definition [ref=e258]: 300 F CFA
                      - link "Reçu" [ref=e259] [cursor=pointer]:
                        - /url: /recu/82f01e27-9034-41d7-ad49-8a7f9605d628
                      - generic [ref=e260]:
                        - button "Agrandir le QR code en plein écran" [ref=e261] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e262]
                        - paragraph [ref=e265]:
                          - generic [ref=e266]: "Numéro du billet :"
                          - text: TCK-20261216-4794E523EE
                        - paragraph [ref=e267]: Touchez le QR pour l’agrandir.
                        - generic [ref=e268]:
                          - generic [ref=e269]:
                            - generic [ref=e270]: Code renouvelé toutes les 20 s
                            - generic [ref=e272]:
                              - generic [aria-hidden] [ref=e273]: 19 s
                              - generic [ref=e274]: Nouveau code dans 19 secondes
                          - paragraph [ref=e275]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e276]:
                            - generic [ref=e281]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - generic [ref=e282]:
                          - status [ref=e283]:
                            - generic [ref=e287]: Disponible sans réseau
                          - link "Ouvrir ce billet sans réseau" [ref=e288] [cursor=pointer]:
                            - /url: /billet/hors-ligne?id=fd9ae945-c05d-4286-90a4-2d0a43110f1a
                        - paragraph [ref=e296]:
                          - generic [ref=e300]: Billet authentique, émis par Event Village
                  - generic [ref=e301]:
                    - button "Transférer" [ref=e302] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=e308] [cursor=pointer]:
                      - generic [ref=e312]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=e313] [cursor=pointer]:
                      - generic [ref=e321]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e322] [cursor=pointer]':
                      - generic [ref=e327]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=e328]:
                      - button "Ajouter à mon agenda" [ref=e329] [cursor=pointer]
                      - button "Google Agenda" [ref=e334] [cursor=pointer]
                    - button "Aide au transfert" [ref=e336] [cursor=pointer]
              - listitem [ref=e342]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=e344]:
                  - generic [ref=e345]:
                    - generic [ref=e346]:
                      - generic [ref=e350]:
                        - paragraph [ref=e351]:
                          - generic [ref=e352]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=e353]
                        - paragraph [ref=e354]: Baobab Scène
                      - generic [ref=e355]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e356]': Valable
                        - generic [ref=e359]: Dans 12 jours et 2 h
                    - generic [ref=e366]:
                      - generic [ref=e367]:
                        - generic [ref=e368]:
                          - term [ref=e369]: Date
                          - definition [ref=e370]: 28 DÉC 2026
                        - generic [ref=e371]:
                          - term [ref=e372]: Heure d’accès
                          - definition [ref=e373]: 18:00
                        - generic [ref=e374]:
                          - term [ref=e375]: Lieu
                          - definition [ref=e376]: Quai des Pêcheurs
                        - generic [ref=e377]:
                          - term [ref=e378]: Prix
                          - definition [ref=e379]: 7 500 F CFA
                        - generic [ref=e380]:
                          - term [ref=e381]: Frais de service
                          - definition [ref=e382]: 375 F CFA
                      - link "Reçu" [ref=e383] [cursor=pointer]:
                        - /url: /recu/f96cd2a9-6b10-46e6-bc64-823735a443b5
                      - generic [ref=e384]:
                        - button "Agrandir le QR code en plein écran" [ref=e385] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e386]
                        - paragraph [ref=e389]:
                          - generic [ref=e390]: "Numéro du billet :"
                          - text: TCK-20261216-009EA9C232
                        - paragraph [ref=e391]: Touchez le QR pour l’agrandir.
                        - generic [ref=e392]:
                          - generic [ref=e393]:
                            - generic [ref=e394]: Code renouvelé toutes les 20 s
                            - generic [ref=e396]:
                              - generic [aria-hidden] [ref=e397]: 18 s
                              - generic [ref=e398]: Nouveau code dans 18 secondes
                          - paragraph [ref=e399]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e400]:
                            - generic [ref=e405]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e407]:
                          - generic [ref=e411]: Disponible sans réseau à partir du dim. 27 déc. 2026 à 18:00
                        - paragraph [ref=e412]:
                          - generic [ref=e416]: Billet authentique, émis par Event Village
                  - generic [ref=e417]:
                    - button "Transférer" [ref=e418] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=e424] [cursor=pointer]:
                      - generic [ref=e428]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=e429] [cursor=pointer]:
                      - generic [ref=e437]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e438] [cursor=pointer]':
                      - generic [ref=e443]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=e444]:
                      - button "Ajouter à mon agenda" [ref=e445] [cursor=pointer]
                      - button "Google Agenda" [ref=e450] [cursor=pointer]
                    - button "Aide au transfert" [ref=e452] [cursor=pointer]
        - status [ref=e458]
  - contentinfo [ref=e460]:
    - heading "Pied de page" [level=2] [ref=e461]
    - generic [ref=e462]:
      - generic [ref=e463]:
        - paragraph [ref=e464]: Event Village
        - paragraph [ref=e465]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e466]:
        - paragraph [ref=e467]: Sortir
        - list [ref=e468]:
          - listitem [ref=e469]:
            - link "Explorer" [ref=e470] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e471]:
            - link "Ce week-end" [ref=e472] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e473]:
            - link "Gratuits" [ref=e474] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e475]:
        - paragraph [ref=e476]: Réserver
        - list [ref=e477]:
          - listitem [ref=e478]:
            - link "Salles de fête" [ref=e479] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e480]:
            - link "Restaurants et tables" [ref=e481] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e482]:
        - paragraph [ref=e483]: Professionnels
        - list [ref=e484]:
          - listitem [ref=e485]:
            - link "Vendre mes billets" [ref=e486] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e487]:
            - link "Proposer ma salle" [ref=e488] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e489]:
        - paragraph [ref=e490]: Aide
        - list [ref=e491]:
          - listitem [ref=e492]:
            - link "Aide et contact" [ref=e493] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e495]:
            - link "Conditions" [ref=e496] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e497]:
            - link "Confidentialité" [ref=e498] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e499]:
            - link "Mentions légales" [ref=e500] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e501]:
      - generic [ref=e502]: © Event Village 2026
  - alert [ref=e503]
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
      |                                                                   ^ Error: contrôles bloquants de billet-hors-ligne-disponible__ordinateur__sombre.png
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
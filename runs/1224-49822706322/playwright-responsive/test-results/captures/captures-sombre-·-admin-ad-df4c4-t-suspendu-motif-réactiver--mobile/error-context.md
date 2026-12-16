# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · admin >> admin-fiche-suspendu — Administration — fiche d’un événement suspendu (motif, réactiver)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-fiche-suspendu__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « AD » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
            - button "Notifications, 40 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "40"
            - link "Mon profil (Aïda Diallo)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: AD
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Retour aux événements" [ref=e46] [cursor=pointer]:
              - /url: /admin/events
            - generic [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e53]:
                  - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=e54]': Suspendu
                  - generic [ref=e57]: Festivals
                - heading "Rencontres du conte et de la parole" [level=1] [ref=e58]
                - paragraph [ref=e59]: Sine-Saloum Culture & Loisirs · ven. 25 déc. 2026 à 16:00
              - generic [ref=e60]:
                - button "Réactiver" [ref=e61] [cursor=pointer]
                - button "Annuler l’événement" [ref=e63] [cursor=pointer]
                - link "Ouvrir le pilotage" [ref=e65] [cursor=pointer]:
                  - /url: /partner/events/30566187-3470-4e2b-bf00-dc38b516246a
                - link "Équipe de cet événement" [ref=e71] [cursor=pointer]:
                  - /url: /partner/events/30566187-3470-4e2b-bf00-dc38b516246a?tab=equipe
                - link "Page publique" [ref=e79] [cursor=pointer]:
                  - /url: /events/30566187-3470-4e2b-bf00-dc38b516246a
          - status [ref=e86]:
            - generic [ref=e91]:
              - paragraph [ref=e92]: Motif de la suspension
              - generic [ref=e93]:
                - paragraph [ref=e94]: "Autorisation de la mairie en cours de renouvellement : reprise des ventes dès réception de l’arrêté."
                - paragraph [ref=e95]:
                  - text: Communiqué à l’organisateur le
                  - time [ref=e96]: mer. 16 déc. 2026 à 14:44
                  - text: .
          - generic [ref=e97]:
            - generic [ref=e98]:
              - region [ref=e99]:
                - heading "Dates et lieu" [level=2] [ref=e100]
                - generic [ref=e101]:
                  - generic [ref=e102]:
                    - term [ref=e103]: Début
                    - definition [ref=e107]: ven. 25 déc. 2026 à 16:00
                  - generic [ref=e108]:
                    - term [ref=e109]: Fin
                    - definition [ref=e114]: ven. 25 déc. 2026 à 21:00
                  - generic [ref=e115]:
                    - term [ref=e116]: Lieu
                    - definition [ref=e121]: Cour de l’ancienne gare, Kaolack
                  - generic [ref=e122]:
                    - term [ref=e123]: Jauge déclarée
                    - definition [ref=e130]: 250 personnes
                - generic [ref=e131]:
                  - 'region "Carte : Cour de l’ancienne gare" [ref=e132]':
                    - generic:
                      - 'img "Emplacement : Cour de l’ancienne gare" [ref=e133] [cursor=pointer]'
                      - generic [ref=e134]:
                        - strong [ref=e137]: Cour de l’ancienne gare
                        - button "Fermer la bulle" [ref=e139] [cursor=pointer]: ×
                    - generic:
                      - generic [ref=e140]:
                        - button "Zoom avant" [ref=e141] [cursor=pointer]: +
                        - button "Zoom arrière" [ref=e142] [cursor=pointer]: −
                      - generic [ref=e143]:
                        - text: ©
                        - link "Stadia Maps" [ref=e144] [cursor=pointer]:
                          - /url: https://stadiamaps.com/
                        - text: ©
                        - link "OpenMapTiles" [ref=e145] [cursor=pointer]:
                          - /url: https://openmaptiles.org/
                        - text: ©
                        - link "contributeurs OpenStreetMap" [ref=e146] [cursor=pointer]:
                          - /url: https://www.openstreetmap.org/copyright
                  - link "Voir l’itinéraire" [ref=e147] [cursor=pointer]:
                    - /url: https://www.google.com/maps/dir/?api=1&destination=14.1468,-16.0726
                - generic [ref=e157]:
                  - generic [ref=e158]:
                    - term [ref=e159]: Adresse
                    - definition [ref=e160]: Cour de l’ancienne gare, Kaolack
                  - generic [ref=e161]:
                    - term [ref=e162]: Stationnement
                    - definition [ref=e163]: Stationnement surveillé à proximité.
                  - generic [ref=e164]:
                    - term [ref=e165]: Règlement
                    - definition [ref=e166]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region [ref=e167]:
                - heading "Description" [level=2] [ref=e168]
                - paragraph [ref=e169]: Conteurs et griots de toute la région pour un après-midi de récits et de chants.
              - region [ref=e170]:
                - heading "Programme" [level=2] [ref=e171]
                - list [ref=e172]:
                  - listitem [ref=e173]:
                    - generic [ref=e174]: 16:00
                    - generic [ref=e175]:
                      - generic [ref=e176]:
                        - generic [ref=e177]: Contes pour les enfants
                        - generic [ref=e178]: Intervenant
                      - paragraph [ref=e180]: Conteuse invitée
                  - listitem [ref=e181]:
                    - generic [ref=e182]: 19:00
                    - generic [ref=e184]:
                      - generic [ref=e185]: Veillée de la parole
                      - generic [ref=e186]: Artiste
              - region [ref=e188]:
                - heading "Catégories et prix" [level=2] [ref=e189]
                - list "Catégories de billets, tous canaux et inactives comprises" [ref=e191]:
                  - listitem [ref=e192]:
                    - generic [ref=e193]: Entrée
                    - generic [ref=e194]:
                      - term [ref=e195]: Catégorie
                      - definition [ref=e196]:
                        - generic [ref=e197]:
                          - generic [ref=e198]: Entrée
                          - generic [ref=e199]: Accès à toutes les séances.
                      - term [ref=e200]: Prix
                      - definition [ref=e201]: 3 000 F CFA
                      - term [ref=e202]: Quantité mise en vente
                      - definition [ref=e203]: "200"
                      - term [ref=e204]: Période de vente
                      - definition [ref=e205]:
                        - generic [ref=e206]: Du ven. 4 déc. 2026 à 14:43 · jusqu’à l’événement
                      - term [ref=e207]: Par commande
                      - definition [ref=e208]: 10 au plus
                      - term [ref=e209]: Au contrôle
                      - definition [ref=e210]:
                        - generic [ref=e211]:
                          - generic [ref=e212]: Blanc
                          - generic [ref=e215]: Aucune consigne
                      - term [ref=e216]: Canaux et état
                      - definition [ref=e217]:
                        - generic [ref=e218]:
                          - generic [ref=e219]: En ligne et au guichet
                          - generic [ref=e221]: Active
              - region [ref=e223]:
                - heading "Contrôle à l’entrée" [level=2] [ref=e224]
                - paragraph [ref=e225]: "Une seule entrée : chaque contrôleur laisse entrer toutes les catégories."
            - generic [ref=e226]:
              - region [ref=e227]:
                - heading "Affiche" [level=2] [ref=e228]
                - img "Affiche de « Rencontres du conte et de la parole »" [ref=e229]
              - region [ref=e230]:
                - heading "Organisateur" [level=2] [ref=e231]
                - generic [ref=e232]:
                  - generic [ref=e233]:
                    - term [ref=e234]: Structure
                    - definition [ref=e240]:
                      - text: Sine-Saloum Culture & Loisirs
                      - generic [ref=e241]: Saloum Culture
                      - generic [ref=e242]: Compte validé
                  - generic [ref=e245]:
                    - term [ref=e246]: Responsable
                    - definition [ref=e253]: Ousmane Faye
                  - generic [ref=e254]:
                    - term [ref=e255]: Téléphone
                    - definition [ref=e259]:
                      - link "+221700000102" [ref=e260] [cursor=pointer]:
                        - /url: tel:+221700000102
                  - generic [ref=e261]:
                    - term [ref=e262]: Email
                    - definition [ref=e267]:
                      - link "ousmane.faye@demo.eventvillage.local" [ref=e268] [cursor=pointer]:
                        - /url: mailto:ousmane.faye@demo.eventvillage.local
                  - generic [ref=e269]:
                    - term [ref=e270]: Ville
                    - definition [ref=e275]: Kaolack
              - region [ref=e276]:
                - heading "Historique des statuts" [level=2] [ref=e277]
                - list [ref=e278]:
                  - listitem [ref=e279]:
                    - paragraph [ref=e281]: Publié → Suspendu
                    - paragraph [ref=e282]: Aïda Diallo (Administration) · Changement de statut
                    - paragraph [ref=e283]:
                      - time [ref=e284]: mer. 16 déc. 2026 à 14:44
                    - blockquote [ref=e285]:
                      - generic [ref=e286]: "Motif :"
                      - text: "Autorisation de la mairie en cours de renouvellement : reprise des ventes dès réception de l’arrêté."
                  - listitem [ref=e287]:
                    - paragraph [ref=e289]: Validé → Publié
                    - paragraph [ref=e290]: Ousmane Faye (Partenaire) · Changement de statut
                    - paragraph [ref=e291]:
                      - time [ref=e292]: mer. 16 déc. 2026 à 14:43
                  - listitem [ref=e293]:
                    - paragraph [ref=e295]: En attente de validation → Validé
                    - paragraph [ref=e296]: Aïda Diallo (Administration) · Changement de statut
                    - paragraph [ref=e297]:
                      - time [ref=e298]: mer. 16 déc. 2026 à 14:43
                  - listitem [ref=e299]:
                    - paragraph [ref=e301]: Brouillon → En attente de validation
                    - paragraph [ref=e302]: Ousmane Faye (Partenaire) · Changement de statut
                    - paragraph [ref=e303]:
                      - time [ref=e304]: mer. 16 déc. 2026 à 14:43
                  - listitem [ref=e305]:
                    - paragraph [ref=e307]: "Création : Brouillon"
                    - paragraph [ref=e308]: Ousmane Faye (Partenaire) · Création
                    - paragraph [ref=e309]:
                      - time [ref=e310]: mer. 16 déc. 2026 à 14:43
    - navigation "Navigation rapide":
      - generic [ref=e311]:
        - link "Accueil" [ref=e312] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e319] [cursor=pointer]:
          - /url: /admin/events
  - alert [ref=e323]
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
      |                                                                   ^ Error: contrôles bloquants de admin-fiche-suspendu__mobile__sombre.png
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
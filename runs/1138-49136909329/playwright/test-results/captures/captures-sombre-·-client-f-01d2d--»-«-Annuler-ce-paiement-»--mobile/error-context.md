# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> fiche-paiement-en-attente — Fiche — paiement déjà en attente (« Suivre le paiement », « Annuler ce paiement »)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de fiche-paiement-en-attente__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "13"
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - region [ref=e35]:
            - generic [ref=e37]:
              - link "Retour aux événements" [ref=e38] [cursor=pointer]:
                - /url: /explore
                - generic [aria-hidden] [ref=e41]: Retour
              - generic [ref=e42]:
                - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=e43] [cursor=pointer]'
                - button "Partager l’événement" [ref=e46] [cursor=pointer]
            - generic [ref=e53]:
              - img "Affiche de l’événement Gala des entrepreneurs du Saloum" [ref=e55]
              - generic [ref=e56]:
                - generic [ref=e57]: Salles & Réceptions
                - heading "Gala des entrepreneurs du Saloum" [level=1] [ref=e60]
                - paragraph [ref=e61]: Organisé par Saloum Culture
                - list "Date et lieu" [ref=e62]:
                  - listitem [ref=e63]:
                    - generic [ref=e66]:
                      - generic [ref=e67]: Dimanche 3 janvier 2027 à 19:30
                      - generic [ref=e68]: Jusqu’au lundi 4 janvier à 00:30
                  - listitem [ref=e69]:
                    - generic [ref=e73]:
                      - generic [ref=e74]: Salle des Palétuviers
                      - generic [ref=e75]: Salle des Palétuviers, Kaolack · Kaolack
          - generic [ref=e77]:
            - status [ref=e78]:
              - generic [ref=e84]:
                - paragraph [ref=e85]: Un paiement est déjà en attente pour cet événement
                - generic [ref=e86]:
                  - paragraph [ref=e87]:
                    - text: Paiement de 10 500 F CFA par Orange Money à valider avant
                    - time [ref=e88]: 20:56
                    - text: ". Un seul paiement à la fois pour cet événement : suivez celui-ci, ou annulez-le pour en lancer un autre."
                  - paragraph [ref=e89]:
                    - generic [aria-hidden] [ref=e93]: 3 h 50 min 58 s pour finir le paiement
                    - generic [ref=e94]: 3 heures et 51 minutes pour finir le paiement
              - generic [ref=e96]:
                - link "Suivre le paiement" [ref=e97] [cursor=pointer]:
                  - /url: /paiement/e27f3c74-d125-42b5-8669-305dd9ecf38d
                - button "Annuler ce paiement" [ref=e99] [cursor=pointer]
            - generic [ref=e101]:
              - article [ref=e102]:
                - list "Infos de l’événement" [ref=e103]:
                  - listitem [ref=e104]:
                    - generic [ref=e108]:
                      - paragraph [ref=e109]: Billet dans l’application
                      - paragraph [ref=e110]: Présentez son QR code à l’entrée, depuis Mes billets.
                - region [ref=e111]:
                  - heading "À propos" [level=2] [ref=e112]
                  - paragraph [ref=e113]: Dîner de gala et remise des trophées de l’entrepreneuriat local. Tenue de soirée souhaitée.
                - region [ref=e114]:
                  - heading "Programme" [level=2] [ref=e115]
                  - list [ref=e116]:
                    - listitem [ref=e117]:
                      - generic [ref=e119]:
                        - paragraph [ref=e120]: 19:30
                        - generic [ref=e121]: Activité
                      - paragraph [ref=e123]: Cocktail d’accueil
                    - listitem [ref=e124]:
                      - generic [ref=e126]:
                        - paragraph [ref=e127]: 20:30
                        - generic [ref=e128]: Intervenant
                      - paragraph [ref=e130]: Discours d’ouverture
                      - paragraph [ref=e131]: Chambre des métiers (représentant)
                    - listitem [ref=e132]:
                      - generic [ref=e134]:
                        - paragraph [ref=e135]: 21:30
                        - generic [ref=e136]: Activité
                      - paragraph [ref=e138]: Remise des trophées
                - region [ref=e139]:
                  - heading "Lieu et accès" [level=2] [ref=e140]
                  - generic [ref=e141]:
                    - paragraph [ref=e142]: Salle des Palétuviers
                    - paragraph [ref=e143]: Salle des Palétuviers, Kaolack · Kaolack
                  - generic [ref=e144]:
                    - img "Gala des entrepreneurs du Saloum, Salle des Palétuviers" [ref=e151]:
                      - generic [ref=e152]: Gala des entrepreneurs du S…
                    - button "Afficher la carte" [ref=e156] [cursor=pointer]
                  - link "Voir l’itinéraire" [ref=e161] [cursor=pointer]:
                    - /url: https://www.google.com/maps/dir/?api=1&destination=14.1652,-16.0758
                  - generic [ref=e171]:
                    - generic [ref=e178]:
                      - paragraph [ref=e179]: Stationnement
                      - generic [ref=e180]: Stationnement surveillé à proximité.
                    - generic [ref=e186]:
                      - paragraph [ref=e187]: Paiement
                      - generic [ref=e188]: Wave ou Orange Money, en ligne. Les frais de service s’affichent avant le paiement.
                    - generic [ref=e194]:
                      - paragraph [ref=e195]: Règlement et consignes
                      - generic [ref=e196]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
                - region "Organisateur" [ref=e197]:
                  - generic [ref=e199]:
                    - paragraph [ref=e200]: Organisateur
                    - paragraph [ref=e201]: Saloum Culture
                  - 'link "Voir sa page : Saloum Culture" [ref=e202] [cursor=pointer]':
                    - /url: /p/saloum-culture
                    - text: Voir sa page
                    - generic [ref=e205]: ": Saloum Culture"
                - paragraph [ref=e206]:
                  - text: Un problème avec cette fiche ?
                  - link "Signaler" [ref=e207] [cursor=pointer]:
                    - /url: /signaler?type=EVENT&id=518316f8-5000-4551-a1c6-263576532a9d
              - complementary [ref=e208]:
                - generic [ref=e209]:
                  - generic [ref=e210]:
                    - generic [ref=e211]:
                      - heading "Billetterie" [level=2] [ref=e212]
                      - paragraph [ref=e213]: "Choisissez vos billets : places mises à jour en direct."
                    - status [ref=e214]: En direct
                  - list "Catégories de billets" [ref=e216]:
                    - listitem [ref=e217]:
                      - generic [ref=e219]:
                        - generic [ref=e220]:
                          - heading "Entrée individuelle" [level=3] [ref=e221]
                          - paragraph [ref=e222]: 10 000 F CFA
                          - paragraph [ref=e223]: Disponible
                          - paragraph [ref=e224]: Place assise, dîner compris.
                        - group "Quantité Entrée individuelle" [ref=e225]:
                          - button "Retirer un billet Entrée individuelle" [disabled] [ref=e226]
                          - status [ref=e229]: "0"
                          - button "Ajouter un billet Entrée individuelle" [ref=e230] [cursor=pointer]
                    - listitem [ref=e233]:
                      - generic [ref=e236]:
                        - heading "Table de 8" [level=3] [ref=e237]
                        - paragraph [ref=e238]: 80 000 F CFA
                        - paragraph [ref=e239]: Complet
                        - paragraph [ref=e240]: Table réservée pour huit convives.
                  - paragraph [ref=e241]: Choisissez au moins un billet avec le bouton « + ».
                  - generic [ref=e242]:
                    - paragraph [ref=e243]:
                      - generic [ref=e244]: Payer avec
                      - generic [ref=e245]: Wave
                      - generic [ref=e247]: ou
                      - generic [ref=e248]: Orange Money
                    - paragraph [ref=e250]: Billet avec QR code dans Mes billets, dès le paiement
                - region "Achat des billets" [ref=e255]:
                  - generic [ref=e256]:
                    - generic [ref=e257]:
                      - paragraph [ref=e258]: Paiement en attente
                      - paragraph [ref=e259]: Suivez-le ou annulez-le
                    - link "Suivre le paiement" [ref=e260] [cursor=pointer]:
                      - /url: /paiement/e27f3c74-d125-42b5-8669-305dd9ecf38d
    - navigation "Navigation rapide":
      - generic [ref=e262]:
        - link "Accueil" [ref=e264] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e270] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e276] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e281] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e286]: "13"
          - generic [ref=e287]:
            - text: Notifications
            - generic [ref=e288]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e289] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e296]:
    - heading "Pied de page" [level=2] [ref=e297]
    - generic [ref=e298]:
      - generic [ref=e299]:
        - paragraph [ref=e300]: Event Village
        - paragraph [ref=e301]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e302]:
        - paragraph [ref=e303]: Sortir
        - list [ref=e304]:
          - listitem [ref=e305]:
            - link "Explorer les événements" [ref=e306] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e307]:
            - link "Aujourd’hui" [ref=e308] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e309]:
            - link "Ce week-end" [ref=e310] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e311]:
            - link "Événements gratuits" [ref=e312] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e313]:
        - paragraph [ref=e314]: Services
        - list [ref=e315]:
          - listitem [ref=e316]:
            - link "Billetterie" [ref=e317] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e318]:
            - link "Salles de fête" [ref=e319] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e320]:
            - link "Restaurants et tables" [ref=e321] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e322]:
        - paragraph [ref=e323]: Mon compte
        - list [ref=e324]:
          - listitem [ref=e325]:
            - link "Mes billets" [ref=e326] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e327]:
            - link "Mes commandes" [ref=e328] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e329]:
            - link "Notifications" [ref=e330] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e331]:
            - link "Mon profil" [ref=e332] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e333]:
        - paragraph [ref=e334]: Professionnels
        - list [ref=e335]:
          - listitem [ref=e336]:
            - link "Vendre mes billets" [ref=e337] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e338]:
            - link "Proposer ma salle ou mon restaurant" [ref=e339] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e340]:
        - paragraph [ref=e341]: Event Village
        - list [ref=e342]:
          - listitem [ref=e343]:
            - link "Aide et contact" [ref=e344] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e345]:
            - link "Conditions générales" [ref=e346] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e347]:
            - link "Confidentialité" [ref=e348] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e349]:
            - link "Mentions légales" [ref=e350] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e351]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e352]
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
      |                                                                   ^ Error: contrôles bloquants de fiche-paiement-en-attente__mobile__sombre.png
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
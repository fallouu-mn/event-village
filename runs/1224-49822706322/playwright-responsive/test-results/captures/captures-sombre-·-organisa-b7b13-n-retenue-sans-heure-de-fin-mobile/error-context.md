# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-creation-fin-retenue — Création d’un événement — fin retenue sans heure de fin
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-creation-fin-retenue__mobile__sombre.png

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
- generic [ref=e1]:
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
            - heading "Créer un événement" [level=1] [ref=e53]
            - paragraph [ref=e54]: L’événement est enregistré en brouillon. À la dernière étape, vérifiez-le puis envoyez-le pour validation (ou plus tard, depuis la liste de vos événements).
        - navigation "Étapes du formulaire" [ref=e55]:
          - paragraph [ref=e56]: Étape 1 sur 5 — Informations générales
          - list [ref=e57]:
            - listitem [ref=e58]:
              - 'button "Étape 1 : Informations générales" [ref=e59] [cursor=pointer]':
                - generic [aria-hidden] [ref=e60]: "1"
            - listitem [ref=e62]:
              - 'button "Étape 2 : Programme" [ref=e63] [cursor=pointer]':
                - generic [aria-hidden] [ref=e64]: "2"
            - listitem [ref=e66]:
              - 'button "Étape 3 : Accès et informations pratiques" [ref=e67] [cursor=pointer]':
                - generic [aria-hidden] [ref=e68]: "3"
            - listitem [ref=e70]:
              - 'button "Étape 4 : Billetterie" [ref=e71] [cursor=pointer]':
                - generic [aria-hidden] [ref=e72]: "4"
            - listitem [ref=e74]:
              - 'button "Étape 5 : Contrôle à l’entrée (facultatif)" [ref=e75] [cursor=pointer]':
                - generic [aria-hidden] [ref=e76]: "5"
            - listitem [ref=e78]:
              - button "Vérifier avant d’envoyer" [ref=e79] [cursor=pointer]
        - generic [ref=e85]:
          - heading "Informations générales" [level=2] [ref=e86]
          - generic [ref=e87]:
            - generic [ref=e88]:
              - generic [ref=e90]:
                - text: Titre de l’événement*
                - generic [ref=e91]: (obligatoire)
              - textbox "Titre de l’événement (obligatoire)" [ref=e92]:
                - /placeholder: "Par exemple : Nuit du Mbalax"
            - generic [ref=e93]:
              - generic [ref=e94]:
                - text: Type d’événement*
                - generic [ref=e95]: (obligatoire)
              - radiogroup "Type d’événement (obligatoire)" [ref=e96]:
                - radio "Concerts & Musique" [ref=e97] [cursor=pointer]
                - radio "Festivals" [ref=e99] [cursor=pointer]
                - radio "Gastronomie & Tables" [ref=e101] [cursor=pointer]
                - radio "Salles & Réceptions" [ref=e103] [cursor=pointer]
            - generic [ref=e105]:
              - generic [ref=e106]:
                - generic [ref=e107]: Description
                - generic [ref=e108]: 0 / 5000
              - textbox "Description" [ref=e109]:
                - /placeholder: "Présentez l’événement : artistes, ambiance, public attendu…"
            - generic [ref=e110]:
              - generic [ref=e111]: Affiche de l’événement
              - button "Affiche de l’événement" [ref=e112]
              - generic [ref=e113] [cursor=pointer]: Choisir une image ou la déposer ici
              - paragraph [ref=e120]: "Format conseillé : paysage, 1 600 × 1 000 pixels (proportion des cartes du site), recadré au centre. JPEG, PNG ou WebP, 5 Mo au plus. Obligatoire pour soumettre l’événement à la validation."
            - group "Dates et horaires (heure de Dakar)" [ref=e121]:
              - generic [ref=e123]:
                - generic [ref=e124]:
                  - generic [ref=e126]:
                    - text: Date de début*
                    - generic [ref=e127]: (obligatoire)
                  - textbox "Date de début (obligatoire)" [ref=e128]: 2026-12-26
                - generic [ref=e129]:
                  - generic [ref=e131]:
                    - text: Heure de début*
                    - generic [ref=e132]: (obligatoire)
                  - textbox "Heure de début (obligatoire)" [active] [ref=e133]: 22:00
                - generic [ref=e134]:
                  - generic [ref=e135]: Date de fin
                  - textbox "Date de fin" [ref=e137]
                  - paragraph [ref=e138]: Facultative. Pour une soirée qui passe minuit, indiquez la date du lendemain.
                - generic [ref=e139]:
                  - generic [ref=e140]: Heure de fin
                  - textbox "Heure de fin" [ref=e142]
                  - paragraph [ref=e143]: Facultative ; avec une heure de fin, la date de fin est demandée.
              - generic [ref=e144]:
                - paragraph [ref=e145]: "Fin retenue : dim. 27 déc. 2026 à 04:00"
                - paragraph [ref=e146]: La vente s’arrête à cette heure. Indiquez l’heure de fin si votre événement dure plus longtemps.
            - generic [ref=e147]:
              - generic [ref=e148]:
                - generic [ref=e150]:
                  - text: Lieu*
                  - generic [ref=e151]: (obligatoire)
                - textbox "Lieu (obligatoire)" [ref=e152]:
                  - /placeholder: "Par exemple : Grand Théâtre National"
              - generic [ref=e153]:
                - generic [ref=e155]:
                  - text: Ville*
                  - generic [ref=e156]: (obligatoire)
                - combobox "Ville (obligatoire)" [ref=e158] [cursor=pointer]:
                  - option "Cap Skirring"
                  - option "Dakar" [selected]
                  - option "Diamniadio"
                  - option "Diourbel"
                  - option "Fatick"
                  - option "Guédiawaye"
                  - option "Joal-Fadiouth"
                  - option "Kaffrine"
                  - option "Kaolack"
                  - option "Kédougou"
                  - option "Kolda"
                  - option "Louga"
                  - option "Matam"
                  - option "Mbacké"
                  - option "Mbour"
                  - option "Pikine"
                  - option "Richard-Toll"
                  - option "Rufisque"
                  - option "Saint-Louis"
                  - option "Saly"
                  - option "Sédhiou"
                  - option "Tambacounda"
                  - option "Thiès"
                  - option "Tivaouane"
                  - option "Touba"
                  - option "Ziguinchor"
                  - option "Autre ville"
            - generic [ref=e159]:
              - generic [ref=e160]: Jauge
              - spinbutton "Jauge" [ref=e162]
              - paragraph [ref=e163]: Facultative sans table. Les places mises en vente, billets et tables compris, ne peuvent pas la dépasser.
          - generic [ref=e164]:
            - button "Précédent" [disabled] [ref=e165]
            - button "Suivant" [ref=e171] [cursor=pointer]
  - alert [ref=e176]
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
      |                                                                   ^ Error: contrôles bloquants de partenaire-creation-fin-retenue__mobile__sombre.png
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
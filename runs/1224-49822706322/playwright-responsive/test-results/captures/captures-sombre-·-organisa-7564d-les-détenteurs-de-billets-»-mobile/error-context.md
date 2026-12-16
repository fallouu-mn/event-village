# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-edition-prevenir — Modifier un événement publié — fenêtre « Prévenir les détenteurs de billets »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-edition-prevenir__mobile__sombre.png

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
            - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e54]': Publié
            - heading "Modifier l’événement" [level=1] [ref=e57]
            - paragraph [ref=e58]: Festival Jazz sur le Fleuve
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
          - paragraph [ref=e75]: Étape 1 sur 5 — Informations générales
          - list [ref=e76]:
            - listitem [ref=e77]:
              - 'button "Étape 1 : Informations générales" [ref=e78] [cursor=pointer]':
                - generic [aria-hidden] [ref=e79]: "1"
            - listitem [ref=e81]:
              - 'button "Étape 2 : Programme" [ref=e82] [cursor=pointer]':
                - generic [aria-hidden] [ref=e83]: "2"
            - listitem [ref=e85]:
              - 'button "Étape 3 : Accès et informations pratiques" [ref=e86] [cursor=pointer]':
                - generic [aria-hidden] [ref=e87]: "3"
            - listitem [ref=e89]:
              - 'button "Étape 4 : Billetterie" [ref=e90] [cursor=pointer]':
                - generic [aria-hidden] [ref=e91]: "4"
            - listitem [ref=e93]:
              - 'button "Étape 5 : Contrôle à l’entrée (facultatif)" [ref=e94] [cursor=pointer]':
                - generic [aria-hidden] [ref=e95]: "5"
            - listitem [ref=e97]:
              - button "Vérifier avant d’envoyer" [ref=e98] [cursor=pointer]
        - generic [ref=e104]:
          - heading "Informations générales" [level=2] [ref=e105]
          - generic [ref=e106]:
            - generic [ref=e107]:
              - generic [ref=e109]:
                - text: Titre de l’événement*
                - generic [ref=e110]: (obligatoire)
              - textbox "Titre de l’événement (obligatoire)" [ref=e111]:
                - /placeholder: "Par exemple : Nuit du Mbalax"
                - text: Festival Jazz sur le Fleuve
              - paragraph [ref=e112]: Les détenteurs de billets seront prévenus de ce changement.
            - generic [ref=e113]:
              - generic [ref=e114]:
                - text: Type d’événement*
                - generic [ref=e115]: (obligatoire)
              - radiogroup "Type d’événement (obligatoire)" [ref=e116]:
                - radio "Concerts & Musique" [disabled] [ref=e117]
                - radio "Festivals" [checked] [disabled] [ref=e119]
                - radio "Gastronomie & Tables" [disabled] [ref=e123]
                - radio "Salles & Réceptions" [disabled] [ref=e125]
              - paragraph [ref=e127]: "Verrouillé : des billets ont déjà été vendus ou réservés."
            - generic [ref=e131]:
              - generic [ref=e132]:
                - generic [ref=e133]: Description
                - generic [ref=e134]: 103 / 5000
              - textbox "Description" [ref=e135]:
                - /placeholder: "Présentez l’événement : artistes, ambiance, public attendu…"
                - text: "Deux soirées de jazz au bord du fleuve : quartets, big band du conservatoire et jam session de clôture."
            - generic [ref=e136]:
              - generic [ref=e137]: Affiche de l’événement
              - button "Affiche de l’événement" [ref=e138]
              - generic [ref=e139]:
                - 'img "Aperçu : Affiche de l’événement" [ref=e140]'
                - generic [ref=e141]:
                  - generic [ref=e142]: Aperçu sur les cartes du site
                  - generic [ref=e143]:
                    - generic [ref=e144] [cursor=pointer]: Remplacer l’image
                    - button "Supprimer l’image sélectionnée" [ref=e150] [cursor=pointer]
              - paragraph [ref=e155]: "Format conseillé : paysage, 1 600 × 1 000 pixels (proportion des cartes du site), recadré au centre. JPEG, PNG ou WebP, 5 Mo au plus. Obligatoire pour soumettre l’événement à la validation."
            - group "Dates et horaires (heure de Dakar)" [ref=e156]:
              - generic [ref=e158]:
                - generic [ref=e159]:
                  - generic [ref=e161]:
                    - text: Date de début*
                    - generic [ref=e162]: (obligatoire)
                  - textbox "Date de début (obligatoire)" [ref=e163]: 2026-12-28
                  - paragraph [ref=e164]: Les détenteurs de billets seront prévenus de ce changement.
                - generic [ref=e165]:
                  - generic [ref=e167]:
                    - text: Heure de début*
                    - generic [ref=e168]: (obligatoire)
                  - textbox "Heure de début (obligatoire)" [ref=e169]: 18:00
                  - paragraph [ref=e170]: Les détenteurs de billets seront prévenus de ce changement.
                - generic [ref=e171]:
                  - generic [ref=e172]: Date de fin
                  - textbox "Date de fin" [ref=e174]: 2026-12-29
                  - paragraph [ref=e175]: Facultative. Pour une soirée qui passe minuit, indiquez la date du lendemain. Les détenteurs de billets seront prévenus de ce changement.
                - generic [ref=e176]:
                  - generic [ref=e177]: Heure de fin
                  - textbox "Heure de fin" [ref=e179]: 00:00
                  - paragraph [ref=e180]: Facultative ; avec une heure de fin, la date de fin est demandée. Les détenteurs de billets seront prévenus de ce changement.
            - generic [ref=e181]:
              - generic [ref=e182]:
                - generic [ref=e184]:
                  - text: Lieu*
                  - generic [ref=e185]: (obligatoire)
                - textbox "Lieu (obligatoire)" [ref=e186]:
                  - /placeholder: "Par exemple : Grand Théâtre National"
                  - text: Quai des Pêcheurs — salle B
                - paragraph [ref=e187]: Les détenteurs de billets seront prévenus de ce changement.
              - generic [ref=e188]:
                - generic [ref=e190]:
                  - text: Ville*
                  - generic [ref=e191]: (obligatoire)
                - combobox "Ville (obligatoire)" [ref=e193] [cursor=pointer]:
                  - option "Cap Skirring"
                  - option "Dakar"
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
                  - option "Saint-Louis" [selected]
                  - option "Saly"
                  - option "Sédhiou"
                  - option "Tambacounda"
                  - option "Thiès"
                  - option "Tivaouane"
                  - option "Touba"
                  - option "Ziguinchor"
                  - option "Autre ville"
                - paragraph [ref=e194]: Les détenteurs de billets seront prévenus de ce changement.
            - generic [ref=e195]:
              - generic [ref=e196]: Jauge
              - spinbutton "Jauge" [ref=e202]: "400"
              - paragraph [ref=e203]: "Des billets sont vendus ou réservés : la jauge ne peut plus être retirée ni descendre sous 370 places."
          - generic [ref=e204]:
            - button "Précédent" [disabled] [ref=e205]
            - generic [ref=e210]:
              - button "Suivant" [ref=e211] [cursor=pointer]
              - button "Enregistrer les modifications" [ref=e216] [cursor=pointer]
  - alert [ref=e223]
  - alertdialog [ref=e226]:
    - generic [ref=e227]:
      - heading "Prévenir les détenteurs de billets" [level=2] [ref=e230]
      - button "Fermer" [ref=e231] [cursor=pointer]
    - generic [ref=e238]:
      - paragraph [ref=e239]: 13 détenteurs seront prévenus par SMS à 15:23.
      - paragraph [ref=e240]: Vos corrections faites d’ici là partiront dans le même SMS.
    - generic [ref=e241]:
      - button "Annuler" [active] [ref=e242] [cursor=pointer]
      - button "Enregistrer et prévenir" [ref=e244] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de partenaire-edition-prevenir__mobile__sombre.png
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
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> aide-transfert — Mes billets — aide « Comment marche le transfert ? »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de aide-transfert__ordinateur__sombre.png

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
- generic [ref=e1]:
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
          - tab "À venir , 3" [ref=e77] [cursor=pointer]:
            - generic [ref=e78]: À venir
            - generic [ref=e79]:
              - generic [ref=e80]: ","
              - text: "3"
          - tab "Tous mes billets , 6" [ref=e81] [cursor=pointer]:
            - generic [ref=e82]: Tous mes billets
            - generic [ref=e83]:
              - generic [ref=e84]: ","
              - text: "6"
          - tab "Historique , 3" [ref=e85] [cursor=pointer]:
            - generic [ref=e86]: Historique
            - generic [ref=e87]:
              - generic [ref=e88]: ","
              - text: "3"
          - tab "Billets reçus , 1" [selected] [ref=e89] [cursor=pointer]:
            - generic [ref=e90]: Billets reçus
            - generic [ref=e91]:
              - generic [ref=e92]: ","
              - text: "1"
        - tabpanel "Billets reçus , 1" [ref=e93]:
          - list [ref=e95]:
            - listitem [ref=e96]:
              - article [ref=e97]:
                - generic [ref=e102]:
                  - heading "Festival Jazz sur le Fleuve" [level=3] [ref=e103]
                  - paragraph [ref=e104]: Envoyé par Marième N.
                - generic [ref=e108]:
                  - generic [ref=e109]:
                    - term [ref=e110]: Date
                    - definition [ref=e111]:
                      - generic [ref=e116]: lun. 28 déc. 2026 à 18:00
                  - generic [ref=e117]:
                    - term [ref=e118]: Lieu
                    - definition [ref=e119]:
                      - generic [ref=e123]: Quai des Pêcheurs, Saint-Louis
                  - generic [ref=e124]:
                    - term [ref=e125]: Billet
                    - definition [ref=e126]:
                      - generic [ref=e129]: Pass soirée · 7 500 F CFA
                  - generic [ref=e130]:
                    - term [ref=e131]: Délai
                    - definition [ref=e132]:
                      - generic [ref=e136]: À accepter avant le ven. 18 déc. 2026 à 14:44
                - generic [ref=e137]:
                  - button "Accepter le billet" [ref=e138] [cursor=pointer]
                  - button "Refuser le billet pour Festival Jazz sur le Fleuve" [ref=e145] [cursor=pointer]:
                    - generic [ref=e150]: Refuser
        - status [ref=e151]
  - contentinfo [ref=e153]:
    - heading "Pied de page" [level=2] [ref=e154]
    - generic [ref=e155]:
      - generic [ref=e156]:
        - paragraph [ref=e157]: Event Village
        - paragraph [ref=e158]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e159]:
        - paragraph [ref=e160]: Sortir
        - list [ref=e161]:
          - listitem [ref=e162]:
            - link "Explorer" [ref=e163] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e164]:
            - link "Ce week-end" [ref=e165] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e166]:
            - link "Gratuits" [ref=e167] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e168]:
        - paragraph [ref=e169]: Réserver
        - list [ref=e170]:
          - listitem [ref=e171]:
            - link "Salles de fête" [ref=e172] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e173]:
            - link "Restaurants et tables" [ref=e174] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e175]:
        - paragraph [ref=e176]: Professionnels
        - list [ref=e177]:
          - listitem [ref=e178]:
            - link "Vendre mes billets" [ref=e179] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e180]:
            - link "Proposer ma salle" [ref=e181] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e182]:
        - paragraph [ref=e183]: Aide
        - list [ref=e184]:
          - listitem [ref=e185]:
            - link "Aide et contact" [ref=e186] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e188]:
            - link "Conditions" [ref=e189] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e190]:
            - link "Confidentialité" [ref=e191] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e192]:
            - link "Mentions légales" [ref=e193] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e194]:
      - generic [ref=e195]: © Event Village 2026
  - alert [ref=e196]: Mes billets
  - dialog [ref=e199]:
    - generic [ref=e200]:
      - generic [ref=e206]:
        - heading "Comment marche le transfert ?" [level=2] [ref=e207]
        - paragraph [ref=e208]: Donnez un billet à un proche en trois étapes.
      - button "Fermer" [ref=e209] [cursor=pointer]
    - generic [ref=e215]:
      - region [ref=e216]:
        - heading "Les trois étapes" [level=3] [ref=e217]
        - list [ref=e218]:
          - listitem [ref=e219]:
            - generic [aria-hidden] [ref=e221]: "1"
            - paragraph [ref=e225]:
              - generic [ref=e226]: "Étape 1 :"
              - text: Indiquez le destinataire
            - paragraph [ref=e227]: Saisissez son numéro de téléphone. Le transfert est gratuit.
          - listitem [ref=e228]:
            - generic [aria-hidden] [ref=e230]: "2"
            - paragraph [ref=e235]:
              - generic [ref=e236]: "Étape 2 :"
              - text: Il est prévenu par SMS
            - paragraph [ref=e237]: Votre proche reçoit un SMS. Il se connecte avec ce numéro et accepte le billet dans « Mes billets » sous 48 heures.
          - listitem [ref=e238]:
            - generic [aria-hidden] [ref=e240]: "3"
            - paragraph [ref=e246]:
              - generic [ref=e247]: "Étape 3 :"
              - text: Le billet est à lui
            - paragraph [ref=e248]: Le billet passe sur son compte avec un nouveau code d’entrée. L’ancien code ne fonctionne plus.
      - region [ref=e249]:
        - heading "Pourquoi passer par le transfert" [level=3] [ref=e250]
        - generic [ref=e251]:
          - generic [ref=e252]:
            - paragraph [ref=e253]: "Capture d’écran : refusée"
            - paragraph [ref=e256]: "Le code change toutes les 20 secondes : une capture est refusée à l’entrée."
          - generic [ref=e257]:
            - paragraph [ref=e258]: "Transfert : accepté"
            - paragraph [ref=e262]: Votre proche présente son propre billet, à son nom de compte, depuis son téléphone.
      - region [ref=e263]:
        - heading "Questions fréquentes" [level=3] [ref=e264]
        - generic [ref=e265]:
          - group [ref=e266]:
            - generic "Mon proche doit-il avoir un compte pour recevoir le billet ?" [ref=e267] [cursor=pointer]
          - group [ref=e271]:
            - generic "Pourquoi une capture d’écran ne fonctionne-t-elle pas ?" [ref=e272] [cursor=pointer]
          - group [ref=e276]:
            - generic "Que se passe-t-il si le destinataire n’accepte pas le billet ?" [ref=e277] [cursor=pointer]
          - group [ref=e281]:
            - generic "Puis-je annuler le transfert si je me suis trompé de numéro ?" [ref=e282] [cursor=pointer]
          - group [ref=e286]:
            - generic "Puis-je télécharger le billet en PDF et l’imprimer ?" [ref=e287] [cursor=pointer]
    - button "J’ai compris" [active] [ref=e292] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de aide-transfert__ordinateur__sombre.png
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
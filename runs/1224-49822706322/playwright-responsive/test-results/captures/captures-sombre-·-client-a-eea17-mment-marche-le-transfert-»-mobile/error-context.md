# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> aide-transfert — Mes billets — aide « Comment marche le transfert ? »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de aide-transfert__mobile__sombre.png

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
            - tab "À venir , 3" [ref=e73] [cursor=pointer]:
              - generic [ref=e74]: À venir
              - generic [ref=e75]:
                - generic [ref=e76]: ","
                - text: "3"
            - tab "Tous mes billets , 6" [ref=e77] [cursor=pointer]:
              - generic [ref=e78]: Tous mes billets
              - generic [ref=e79]:
                - generic [ref=e80]: ","
                - text: "6"
            - tab "Historique , 3" [ref=e81] [cursor=pointer]:
              - generic [ref=e82]: Historique
              - generic [ref=e83]:
                - generic [ref=e84]: ","
                - text: "3"
            - tab "Billets reçus , 1" [selected] [ref=e85] [cursor=pointer]:
              - generic [ref=e86]: Billets reçus
              - generic [ref=e87]:
                - generic [ref=e88]: ","
                - text: "1"
          - tabpanel "Billets reçus , 1" [ref=e89]:
            - list [ref=e91]:
              - listitem [ref=e92]:
                - article [ref=e93]:
                  - generic [ref=e98]:
                    - heading "Festival Jazz sur le Fleuve" [level=3] [ref=e99]
                    - paragraph [ref=e100]: Envoyé par Marième N.
                  - generic [ref=e104]:
                    - generic [ref=e105]:
                      - term [ref=e106]: Date
                      - definition [ref=e107]:
                        - generic [ref=e112]: lun. 28 déc. 2026 à 18:00
                    - generic [ref=e113]:
                      - term [ref=e114]: Lieu
                      - definition [ref=e115]:
                        - generic [ref=e119]: Quai des Pêcheurs, Saint-Louis
                    - generic [ref=e120]:
                      - term [ref=e121]: Billet
                      - definition [ref=e122]:
                        - generic [ref=e125]: Pass soirée · 7 500 F CFA
                    - generic [ref=e126]:
                      - term [ref=e127]: Délai
                      - definition [ref=e128]:
                        - generic [ref=e132]: À accepter avant le ven. 18 déc. 2026 à 14:44
                  - generic [ref=e133]:
                    - button "Accepter le billet" [ref=e134] [cursor=pointer]
                    - button "Refuser le billet pour Festival Jazz sur le Fleuve" [ref=e141] [cursor=pointer]:
                      - generic [ref=e146]: Refuser
          - status [ref=e147]
    - navigation "Navigation rapide":
      - generic [ref=e148]:
        - link "Accueil" [ref=e149] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e154] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e159] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e163] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e167] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e173]:
    - heading "Pied de page" [level=2] [ref=e174]
    - navigation "Aide" [ref=e176]:
      - list [ref=e177]:
        - listitem [ref=e178]:
          - link "Aide" [ref=e179] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e181]:
          - link "Conditions" [ref=e182] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e183]:
          - link "Confidentialité" [ref=e184] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e185]:
          - link "Mentions légales" [ref=e186] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e187]:
      - generic [ref=e188]: © Event Village 2026
  - alert [ref=e189]: Mes billets
  - dialog [ref=e192]:
    - generic [ref=e193]:
      - generic [ref=e199]:
        - heading "Comment marche le transfert ?" [level=2] [ref=e200]
        - paragraph [ref=e201]: Donnez un billet à un proche en trois étapes.
      - button "Fermer" [ref=e202] [cursor=pointer]
    - generic [ref=e208]:
      - region [ref=e209]:
        - heading "Les trois étapes" [level=3] [ref=e210]
        - list [ref=e211]:
          - listitem [ref=e212]:
            - generic [aria-hidden] [ref=e214]: "1"
            - paragraph [ref=e218]:
              - generic [ref=e219]: "Étape 1 :"
              - text: Indiquez le destinataire
            - paragraph [ref=e220]: Saisissez son numéro de téléphone. Le transfert est gratuit.
          - listitem [ref=e221]:
            - generic [aria-hidden] [ref=e223]: "2"
            - paragraph [ref=e228]:
              - generic [ref=e229]: "Étape 2 :"
              - text: Il est prévenu par SMS
            - paragraph [ref=e230]: Votre proche reçoit un SMS. Il se connecte avec ce numéro et accepte le billet dans « Mes billets » sous 48 heures.
          - listitem [ref=e231]:
            - generic [aria-hidden] [ref=e233]: "3"
            - paragraph [ref=e239]:
              - generic [ref=e240]: "Étape 3 :"
              - text: Le billet est à lui
            - paragraph [ref=e241]: Le billet passe sur son compte avec un nouveau code d’entrée. L’ancien code ne fonctionne plus.
      - region [ref=e242]:
        - heading "Pourquoi passer par le transfert" [level=3] [ref=e243]
        - generic [ref=e244]:
          - generic [ref=e245]:
            - paragraph [ref=e246]: "Capture d’écran : refusée"
            - paragraph [ref=e249]: "Le code change toutes les 20 secondes : une capture est refusée à l’entrée."
          - generic [ref=e250]:
            - paragraph [ref=e251]: "Transfert : accepté"
            - paragraph [ref=e255]: Votre proche présente son propre billet, à son nom de compte, depuis son téléphone.
      - region [ref=e256]:
        - heading "Questions fréquentes" [level=3] [ref=e257]
        - generic [ref=e258]:
          - group [ref=e259]:
            - generic "Mon proche doit-il avoir un compte pour recevoir le billet ?" [ref=e260] [cursor=pointer]
          - group [ref=e264]:
            - generic "Pourquoi une capture d’écran ne fonctionne-t-elle pas ?" [ref=e265] [cursor=pointer]
          - group [ref=e269]:
            - generic "Que se passe-t-il si le destinataire n’accepte pas le billet ?" [ref=e270] [cursor=pointer]
          - group [ref=e274]:
            - generic "Puis-je annuler le transfert si je me suis trompé de numéro ?" [ref=e275] [cursor=pointer]
          - group [ref=e279]:
            - generic "Puis-je télécharger le billet en PDF et l’imprimer ?" [ref=e280] [cursor=pointer]
    - button "J’ai compris" [active] [ref=e285] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de aide-transfert__mobile__sombre.png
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
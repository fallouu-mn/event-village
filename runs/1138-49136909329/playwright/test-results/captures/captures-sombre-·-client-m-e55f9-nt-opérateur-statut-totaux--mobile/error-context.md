# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> mes-paiements — Mes paiements (date, événement, montant, opérateur, statut, totaux)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de mes-paiements__mobile__sombre.png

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
          - generic [ref=e35]:
            - link "Mon profil" [ref=e37] [cursor=pointer]:
              - /url: /profile
            - heading "Mes paiements" [level=1] [ref=e44]
          - generic [ref=e45]:
            - generic [ref=e46]:
              - paragraph [ref=e48]: Total payé
              - paragraph [ref=e53]: 56 175 F CFA
            - generic [ref=e54]:
              - paragraph [ref=e56]: Total remboursé
              - paragraph [ref=e61]: 15 750 F CFA
          - list "Liste de vos paiements" [ref=e62]:
            - listitem [ref=e63]:
              - link "Festival Jazz sur le Fleuve dim. 13 déc. 2026 à 16:56 Orange Money 7 875 F CFA Échoué" [ref=e64] [cursor=pointer]:
                - /url: /paiement/9d50271c-05be-4c6d-bed6-5d9a9a233350
                - generic [ref=e65]:
                  - generic [ref=e66]: Festival Jazz sur le Fleuve
                  - time [ref=e68]: dim. 13 déc. 2026 à 16:56
                  - generic [ref=e69]: Orange Money
                - generic [ref=e70]:
                  - generic [ref=e71]: 7 875 F CFA
                  - generic [ref=e72]: Échoué
            - listitem [ref=e76]:
              - link "Gala des entrepreneurs du Saloum dim. 13 déc. 2026 à 16:56 Orange Money 10 500 F CFA En attente" [ref=e77] [cursor=pointer]:
                - /url: /paiement/e27f3c74-d125-42b5-8669-305dd9ecf38d
                - generic [ref=e78]:
                  - generic [ref=e79]: Gala des entrepreneurs du Saloum
                  - time [ref=e81]: dim. 13 déc. 2026 à 16:56
                  - generic [ref=e82]: Orange Money
                - generic [ref=e83]:
                  - generic [ref=e84]: 10 500 F CFA
                  - generic [ref=e85]: En attente
            - listitem [ref=e89]:
              - link "Concert des Lumières de Gorée dim. 13 déc. 2026 à 13:57 Orange Money 6 300 F CFA Confirmé" [ref=e90] [cursor=pointer]:
                - /url: /paiement/1ef70fa1-5a84-4ece-b2b7-d0927565e495
                - generic [ref=e91]:
                  - generic [ref=e92]: Concert des Lumières de Gorée
                  - time [ref=e94]: dim. 13 déc. 2026 à 13:57
                  - generic [ref=e95]: Orange Money
                - generic [ref=e96]:
                  - generic [ref=e97]: 6 300 F CFA
                  - generic [ref=e98]: Confirmé
              - link "Reçu" [ref=e102] [cursor=pointer]:
                - /url: /recu/1ef70fa1-5a84-4ece-b2b7-d0927565e495
            - listitem [ref=e105]:
              - link "Croisière musicale vers Gorée sam. 12 déc. 2026 à 14:51 Wave 15 750 F CFA Remboursé" [ref=e106] [cursor=pointer]:
                - /url: /paiement/7350de61-d382-4f2a-94d0-8fb8eaf994d0
                - generic [ref=e107]:
                  - generic [ref=e108]: Croisière musicale vers Gorée
                  - time [ref=e110]: sam. 12 déc. 2026 à 14:51
                  - generic [ref=e111]: Wave
                - generic [ref=e112]:
                  - generic [ref=e113]: 15 750 F CFA
                  - generic [ref=e114]: Remboursé
              - link "Reçu" [ref=e118] [cursor=pointer]:
                - /url: /recu/7350de61-d382-4f2a-94d0-8fb8eaf994d0
            - listitem [ref=e121]:
              - link "Festival Jazz sur le Fleuve sam. 12 déc. 2026 à 14:17 Wave 7 875 F CFA Confirmé" [ref=e122] [cursor=pointer]:
                - /url: /paiement/6bd4b067-b0b2-46ff-ad71-ada1df5d0d43
                - generic [ref=e123]:
                  - generic [ref=e124]: Festival Jazz sur le Fleuve
                  - time [ref=e126]: sam. 12 déc. 2026 à 14:17
                  - generic [ref=e127]: Wave
                - generic [ref=e128]:
                  - generic [ref=e129]: 7 875 F CFA
                  - generic [ref=e130]: Confirmé
              - link "Reçu" [ref=e134] [cursor=pointer]:
                - /url: /recu/6bd4b067-b0b2-46ff-ad71-ada1df5d0d43
            - listitem [ref=e137]:
              - link "Nuit du Sabar — édition d’automne mar. 8 déc. 2026 à 09:17 Orange Money 10 500 F CFA Confirmé" [ref=e138] [cursor=pointer]:
                - /url: /paiement/e1b84ca4-346d-4b29-9785-e606d74bc4e4
                - generic [ref=e139]:
                  - generic [ref=e140]: Nuit du Sabar — édition d’automne
                  - time [ref=e142]: mar. 8 déc. 2026 à 09:17
                  - generic [ref=e143]: Orange Money
                - generic [ref=e144]:
                  - generic [ref=e145]: 10 500 F CFA
                  - generic [ref=e146]: Confirmé
              - link "Reçu" [ref=e150] [cursor=pointer]:
                - /url: /recu/e1b84ca4-346d-4b29-9785-e606d74bc4e4
            - listitem [ref=e153]:
              - link "Brunch électro des Almadies dim. 6 déc. 2026 à 05:35 Wave 15 750 F CFA Confirmé" [ref=e154] [cursor=pointer]:
                - /url: /paiement/3668850f-73e9-4f00-be25-d3ffce8858f9
                - generic [ref=e155]:
                  - generic [ref=e156]: Brunch électro des Almadies
                  - time [ref=e158]: dim. 6 déc. 2026 à 05:35
                  - generic [ref=e159]: Wave
                - generic [ref=e160]:
                  - generic [ref=e161]: 15 750 F CFA
                  - generic [ref=e162]: Confirmé
              - link "Reçu" [ref=e166] [cursor=pointer]:
                - /url: /recu/3668850f-73e9-4f00-be25-d3ffce8858f9
    - navigation "Navigation rapide":
      - generic [ref=e169]:
        - link "Accueil" [ref=e171] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e177] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e183] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e188] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e193]: "13"
          - generic [ref=e194]:
            - text: Notifications
            - generic [ref=e195]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e196] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e203]:
    - heading "Pied de page" [level=2] [ref=e204]
    - generic [ref=e205]:
      - generic [ref=e206]:
        - paragraph [ref=e207]: Event Village
        - paragraph [ref=e208]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e209]:
        - paragraph [ref=e210]: Sortir
        - list [ref=e211]:
          - listitem [ref=e212]:
            - link "Explorer les événements" [ref=e213] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e214]:
            - link "Aujourd’hui" [ref=e215] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e216]:
            - link "Ce week-end" [ref=e217] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e218]:
            - link "Événements gratuits" [ref=e219] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e220]:
        - paragraph [ref=e221]: Services
        - list [ref=e222]:
          - listitem [ref=e223]:
            - link "Billetterie" [ref=e224] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e225]:
            - link "Salles de fête" [ref=e226] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e227]:
            - link "Restaurants et tables" [ref=e228] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e229]:
        - paragraph [ref=e230]: Mon compte
        - list [ref=e231]:
          - listitem [ref=e232]:
            - link "Mes billets" [ref=e233] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e234]:
            - link "Mes commandes" [ref=e235] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e236]:
            - link "Notifications" [ref=e237] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e238]:
            - link "Mon profil" [ref=e239] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e240]:
        - paragraph [ref=e241]: Professionnels
        - list [ref=e242]:
          - listitem [ref=e243]:
            - link "Vendre mes billets" [ref=e244] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e245]:
            - link "Proposer ma salle ou mon restaurant" [ref=e246] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e247]:
        - paragraph [ref=e248]: Event Village
        - list [ref=e249]:
          - listitem [ref=e250]:
            - link "Aide et contact" [ref=e251] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e252]:
            - link "Conditions générales" [ref=e253] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e254]:
            - link "Confidentialité" [ref=e255] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e256]:
            - link "Mentions légales" [ref=e257] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e258]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e259]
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
      |                                                                   ^ Error: contrôles bloquants de mes-paiements__mobile__sombre.png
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
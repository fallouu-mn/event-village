# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> preferences-push-refuse — Préférences de notification — push refusé dans le navigateur
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de preferences-push-refuse__mobile__sombre.png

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
- generic [active] [ref=e1]:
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
          - generic [ref=e45]:
            - link "Mon profil" [ref=e47] [cursor=pointer]:
              - /url: /profile
            - generic [ref=e53]:
              - heading "Préférences de notification" [level=1] [ref=e54]
              - paragraph [ref=e55]: Choisissez comment Event Village vous prévient. Les messages indispensables partent toujours.
          - region [ref=e56]:
            - heading "Avis facultatifs" [level=2] [ref=e57]
            - paragraph [ref=e61]: "Rappels avant un événement, nouveautés, « Merci » du lendemain, activité des ventes : ils ne partent qu’avec votre accord. Les messages indispensables (billets, paiements, changements d’un événement, sécurité) partent toujours. Chaque SMS facultatif contient un lien « STOP » pour revenir ici."
            - generic [ref=e63]:
              - generic [ref=e64]: Recevoir les rappels et nouveautés facultatifs
              - generic [ref=e66]:
                - generic [aria-hidden] [ref=e67]: Activé
                - switch "Recevoir les rappels et nouveautés facultatifs" [checked] [ref=e68] [cursor=pointer]
          - region [ref=e70]:
            - heading "Sur cet appareil" [level=2] [ref=e71]
            - status [ref=e74]:
              - generic [ref=e80]:
                - paragraph [ref=e81]: Refusées dans le navigateur
                - paragraph [ref=e82]: Vous avez bloqué les notifications pour Event Village. Pour les réactiver, ouvrez les réglages du site dans votre navigateur (icône à gauche de l’adresse), autorisez les notifications, puis revenez sur cette page.
            - paragraph [ref=e83]: "Si vous activez, votre navigateur vous demande d’abord l’autorisation. Vous recevrez sur cet appareil les messages d’Event Village : billets, paiements et remboursements, changements d’un événement, sécurité du compte, et les rappels facultatifs que vous avez acceptés. Le message passe par le service de notification de votre navigateur (Google, Apple, Microsoft ou Mozilla) ; vous pouvez l’arrêter ici à tout moment."
          - region [ref=e84]:
            - generic [ref=e85]:
              - heading "Vous choisissez" [level=2] [ref=e86]
              - paragraph [ref=e87]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
            - status [ref=e88]:
              - generic [ref=e93]:
                - paragraph [ref=e94]: Emails non disponibles
                - generic [ref=e95]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
              - link "Ouvrir mon profil" [ref=e97] [cursor=pointer]:
                - /url: /profile
            - region [ref=e99]:
              - generic [ref=e106]:
                - heading "Rappels avant l’événement" [level=3] [ref=e107]
                - paragraph [ref=e108]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
              - list [ref=e109]:
                - listitem [ref=e110]:
                  - generic [ref=e112]:
                    - generic [ref=e113]: Application
                    - generic [ref=e115]:
                      - generic [aria-hidden] [ref=e116]: Activé
                      - switch "Application" [checked] [ref=e117] [cursor=pointer]
                - listitem [ref=e119]:
                  - generic [ref=e121]:
                    - generic [ref=e122]: SMS
                    - generic [ref=e124]:
                      - generic [aria-hidden] [ref=e125]: Désactivé
                      - switch "SMS" [ref=e126] [cursor=pointer]
                - listitem [ref=e128]:
                  - generic [ref=e130]:
                    - generic [ref=e131]:
                      - generic [ref=e132]: Email
                      - paragraph [ref=e133]: Adresse email non vérifiée
                    - generic [ref=e134]:
                      - generic [aria-hidden] [ref=e135]: Désactivé
                      - switch "Email" [disabled] [ref=e136]
                - listitem [ref=e138]:
                  - generic [ref=e140]:
                    - generic [ref=e141]: Notifications du téléphone
                    - generic [ref=e143]:
                      - generic [aria-hidden] [ref=e144]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e145] [cursor=pointer]
            - region [ref=e147]:
              - generic [ref=e152]:
                - heading "Rappels de mes favoris" [level=3] [ref=e153]
                - paragraph [ref=e154]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
              - list [ref=e155]:
                - listitem [ref=e156]:
                  - generic [ref=e158]:
                    - generic [ref=e159]: Cloche et notification du téléphone
                    - generic [ref=e161]:
                      - generic [aria-hidden] [ref=e162]: Activé
                      - switch "Cloche et notification du téléphone" [checked] [ref=e163] [cursor=pointer]
            - region [ref=e165]:
              - generic [ref=e173]:
                - heading "Reprise d’un événement" [level=3] [ref=e174]
                - paragraph [ref=e175]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
              - list [ref=e176]:
                - listitem [ref=e177]:
                  - generic [ref=e179]:
                    - generic [ref=e180]: Application
                    - generic [ref=e182]:
                      - generic [aria-hidden] [ref=e183]: Activé
                      - switch "Application" [checked] [ref=e184] [cursor=pointer]
                - listitem [ref=e186]:
                  - generic [ref=e188]:
                    - generic [ref=e189]: SMS
                    - generic [ref=e191]:
                      - generic [aria-hidden] [ref=e192]: Activé
                      - switch "SMS" [checked] [ref=e193] [cursor=pointer]
                - listitem [ref=e195]:
                  - generic [ref=e197]:
                    - generic [ref=e198]:
                      - generic [ref=e199]: Email
                      - paragraph [ref=e200]: Adresse email non vérifiée
                    - generic [ref=e201]:
                      - generic [aria-hidden] [ref=e202]: Désactivé
                      - switch "Email" [disabled] [ref=e203]
                - listitem [ref=e205]:
                  - generic [ref=e207]:
                    - generic [ref=e208]: Notifications du téléphone
                    - generic [ref=e210]:
                      - generic [aria-hidden] [ref=e211]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e212] [cursor=pointer]
            - region [ref=e214]:
              - generic [ref=e222]:
                - heading "Après l’événement" [level=3] [ref=e223]
                - paragraph [ref=e224]: Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.
              - list [ref=e225]:
                - listitem [ref=e226]:
                  - generic [ref=e228]:
                    - generic [ref=e229]: Application
                    - generic [ref=e231]:
                      - generic [aria-hidden] [ref=e232]: Activé
                      - switch "Application" [checked] [ref=e233] [cursor=pointer]
                - listitem [ref=e235]:
                  - generic [ref=e237]:
                    - generic [ref=e238]: SMS
                    - generic [ref=e240]:
                      - generic [aria-hidden] [ref=e241]: Activé
                      - switch "SMS" [checked] [ref=e242] [cursor=pointer]
                - listitem [ref=e244]:
                  - generic [ref=e246]:
                    - generic [ref=e247]:
                      - generic [ref=e248]: Email
                      - paragraph [ref=e249]: Adresse email non vérifiée
                    - generic [ref=e250]:
                      - generic [aria-hidden] [ref=e251]: Désactivé
                      - switch "Email" [disabled] [ref=e252]
                - listitem [ref=e254]:
                  - generic [ref=e256]:
                    - generic [ref=e257]: Notifications du téléphone
                    - generic [ref=e259]:
                      - generic [aria-hidden] [ref=e260]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e261] [cursor=pointer]
            - region [ref=e263]:
              - generic [ref=e269]:
                - heading "Nouveautés d’Event Village" [level=3] [ref=e270]
                - paragraph [ref=e271]: Les nouveautés, les bons plans et les grands événements, aux heures d’envoi réglées par Event Village, jamais la nuit. Chaque message porte un lien pour arrêter en un clic.
              - list [ref=e272]:
                - listitem [ref=e273]:
                  - generic [ref=e275]:
                    - generic [ref=e276]: Application
                    - generic [ref=e278]:
                      - generic [aria-hidden] [ref=e279]: Activé
                      - switch "Application" [checked] [ref=e280] [cursor=pointer]
                - listitem [ref=e282]:
                  - generic [ref=e284]:
                    - generic [ref=e285]: SMS
                    - generic [ref=e287]:
                      - generic [aria-hidden] [ref=e288]: Activé
                      - switch "SMS" [checked] [ref=e289] [cursor=pointer]
                - listitem [ref=e291]:
                  - generic [ref=e293]:
                    - generic [ref=e294]:
                      - generic [ref=e295]: Email
                      - paragraph [ref=e296]: Adresse email non vérifiée
                    - generic [ref=e297]:
                      - generic [aria-hidden] [ref=e298]: Désactivé
                      - switch "Email" [disabled] [ref=e299]
                - listitem [ref=e301]:
                  - generic [ref=e303]:
                    - generic [ref=e304]: Notifications du téléphone
                    - generic [ref=e306]:
                      - generic [aria-hidden] [ref=e307]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e308] [cursor=pointer]
            - region [ref=e310]:
              - generic [ref=e318]:
                - heading "Messages des organisateurs" [level=3] [ref=e319]
                - paragraph [ref=e320]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
              - list [ref=e321]:
                - listitem [ref=e322]:
                  - generic [ref=e324]:
                    - generic [ref=e325]: Application
                    - generic [ref=e327]:
                      - generic [aria-hidden] [ref=e328]: Activé
                      - switch "Application" [checked] [ref=e329] [cursor=pointer]
                - listitem [ref=e331]:
                  - generic [ref=e333]:
                    - generic [ref=e334]: SMS
                    - generic [ref=e336]:
                      - generic [aria-hidden] [ref=e337]: Activé
                      - switch "SMS" [checked] [ref=e338] [cursor=pointer]
                - listitem [ref=e340]:
                  - generic [ref=e342]:
                    - generic [ref=e343]:
                      - generic [ref=e344]: Email
                      - paragraph [ref=e345]: Adresse email non vérifiée
                    - generic [ref=e346]:
                      - generic [aria-hidden] [ref=e347]: Désactivé
                      - switch "Email" [disabled] [ref=e348]
                - listitem [ref=e350]:
                  - generic [ref=e352]:
                    - generic [ref=e353]: Notifications du téléphone
                    - generic [ref=e355]:
                      - generic [aria-hidden] [ref=e356]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e357] [cursor=pointer]
          - region [ref=e359]:
            - generic [ref=e365]:
              - heading "Toujours envoyées" [level=2] [ref=e366]
              - paragraph [ref=e367]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
            - list [ref=e368]:
              - listitem [ref=e369]: Codes de connexion
              - listitem [ref=e373]: Confirmations d’achat et reçus
              - listitem [ref=e377]: Billets transférés
              - listitem [ref=e381]: Annulations
              - listitem [ref=e385]: Remboursements
              - listitem [ref=e389]: Sécurité du compte
              - listitem [ref=e393]: Changements de date ou de lieu
              - listitem [ref=e397]: Suspension d’un événement
    - navigation "Navigation rapide":
      - generic [ref=e401]:
        - link "Accueil" [ref=e402] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e407] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e412] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e416] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e420] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e426]:
    - heading "Pied de page" [level=2] [ref=e427]
    - navigation "Aide" [ref=e429]:
      - list [ref=e430]:
        - listitem [ref=e431]:
          - link "Aide" [ref=e432] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e434]:
          - link "Conditions" [ref=e435] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e436]:
          - link "Confidentialité" [ref=e437] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e438]:
          - link "Mentions légales" [ref=e439] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e440]:
      - generic [ref=e441]: © Event Village 2026
  - alert [ref=e442]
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
      |                                                                   ^ Error: contrôles bloquants de preferences-push-refuse__mobile__sombre.png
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
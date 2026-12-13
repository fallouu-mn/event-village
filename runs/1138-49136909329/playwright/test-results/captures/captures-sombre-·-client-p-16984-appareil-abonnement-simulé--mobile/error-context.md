# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> preferences-push-active — Préférences de notification — push activé sur l’appareil (abonnement simulé)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de preferences-push-active__mobile__sombre.png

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
            - generic [ref=e43]:
              - heading "Préférences de notification" [level=1] [ref=e44]
              - paragraph [ref=e45]: Choisissez comment Event Village vous prévient. Les messages indispensables partent toujours.
          - region [ref=e46]:
            - heading "Avis facultatifs" [level=2] [ref=e47]
            - paragraph [ref=e51]: "Rappels avant un événement, nouveautés, « Merci » du lendemain, activité des ventes : ils ne partent qu’avec votre accord. Les messages indispensables (billets, paiements, changements d’un événement, sécurité) partent toujours. Chaque SMS facultatif contient un lien « STOP » pour revenir ici."
            - generic [ref=e53]:
              - generic [ref=e54]: Recevoir les rappels et nouveautés facultatifs
              - generic [ref=e56]:
                - generic [aria-hidden] [ref=e57]: Activé
                - switch "Recevoir les rappels et nouveautés facultatifs" [checked] [ref=e58] [cursor=pointer]
          - region [ref=e61]:
            - heading "Sur cet appareil" [level=2] [ref=e62]
            - status [ref=e65]:
              - generic [ref=e72]:
                - paragraph [ref=e73]: Activées sur cet appareil
                - paragraph [ref=e74]: Rappels, transferts et changements d’événement s’affichent ici, même quand l’application est fermée.
            - generic [ref=e75]:
              - button "Envoyer une notification d'essai" [ref=e76] [cursor=pointer]
              - button "Désactiver" [ref=e82] [cursor=pointer]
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
                - listitem [ref=e120]:
                  - generic [ref=e122]:
                    - generic [ref=e123]: SMS
                    - generic [ref=e125]:
                      - generic [aria-hidden] [ref=e126]: Désactivé
                      - switch "SMS" [ref=e127] [cursor=pointer]
                - listitem [ref=e130]:
                  - generic [ref=e132]:
                    - generic [ref=e133]:
                      - generic [ref=e134]: Email
                      - paragraph [ref=e135]: Adresse email non vérifiée
                    - generic [ref=e136]:
                      - generic [aria-hidden] [ref=e137]: Désactivé
                      - switch "Email" [disabled] [ref=e138]
                - listitem [ref=e141]:
                  - generic [ref=e143]:
                    - generic [ref=e144]: Notifications du téléphone
                    - generic [ref=e146]:
                      - generic [aria-hidden] [ref=e147]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e148] [cursor=pointer]
            - region [ref=e151]:
              - generic [ref=e156]:
                - heading "Rappels de mes favoris" [level=3] [ref=e157]
                - paragraph [ref=e158]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
              - list [ref=e159]:
                - listitem [ref=e160]:
                  - generic [ref=e162]:
                    - generic [ref=e163]: Cloche et notification du téléphone
                    - generic [ref=e165]:
                      - generic [aria-hidden] [ref=e166]: Activé
                      - switch "Cloche et notification du téléphone" [checked] [ref=e167] [cursor=pointer]
            - region [ref=e170]:
              - generic [ref=e178]:
                - heading "Reprise d’un événement" [level=3] [ref=e179]
                - paragraph [ref=e180]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
              - list [ref=e181]:
                - listitem [ref=e182]:
                  - generic [ref=e184]:
                    - generic [ref=e185]: Application
                    - generic [ref=e187]:
                      - generic [aria-hidden] [ref=e188]: Activé
                      - switch "Application" [checked] [ref=e189] [cursor=pointer]
                - listitem [ref=e192]:
                  - generic [ref=e194]:
                    - generic [ref=e195]: SMS
                    - generic [ref=e197]:
                      - generic [aria-hidden] [ref=e198]: Activé
                      - switch "SMS" [checked] [ref=e199] [cursor=pointer]
                - listitem [ref=e202]:
                  - generic [ref=e204]:
                    - generic [ref=e205]:
                      - generic [ref=e206]: Email
                      - paragraph [ref=e207]: Adresse email non vérifiée
                    - generic [ref=e208]:
                      - generic [aria-hidden] [ref=e209]: Désactivé
                      - switch "Email" [disabled] [ref=e210]
                - listitem [ref=e213]:
                  - generic [ref=e215]:
                    - generic [ref=e216]: Notifications du téléphone
                    - generic [ref=e218]:
                      - generic [aria-hidden] [ref=e219]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e220] [cursor=pointer]
            - region [ref=e223]:
              - generic [ref=e231]:
                - heading "Après l’événement" [level=3] [ref=e232]
                - paragraph [ref=e233]: Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.
              - list [ref=e234]:
                - listitem [ref=e235]:
                  - generic [ref=e237]:
                    - generic [ref=e238]: Application
                    - generic [ref=e240]:
                      - generic [aria-hidden] [ref=e241]: Activé
                      - switch "Application" [checked] [ref=e242] [cursor=pointer]
                - listitem [ref=e245]:
                  - generic [ref=e247]:
                    - generic [ref=e248]: SMS
                    - generic [ref=e250]:
                      - generic [aria-hidden] [ref=e251]: Activé
                      - switch "SMS" [checked] [ref=e252] [cursor=pointer]
                - listitem [ref=e255]:
                  - generic [ref=e257]:
                    - generic [ref=e258]:
                      - generic [ref=e259]: Email
                      - paragraph [ref=e260]: Adresse email non vérifiée
                    - generic [ref=e261]:
                      - generic [aria-hidden] [ref=e262]: Désactivé
                      - switch "Email" [disabled] [ref=e263]
                - listitem [ref=e266]:
                  - generic [ref=e268]:
                    - generic [ref=e269]: Notifications du téléphone
                    - generic [ref=e271]:
                      - generic [aria-hidden] [ref=e272]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e273] [cursor=pointer]
            - region [ref=e276]:
              - generic [ref=e282]:
                - heading "Nouveautés d’Event Village" [level=3] [ref=e283]
                - paragraph [ref=e284]: Les nouveautés, les bons plans et les grands événements, aux heures d’envoi réglées par Event Village, jamais la nuit. Chaque message porte un lien pour arrêter en un clic.
              - list [ref=e285]:
                - listitem [ref=e286]:
                  - generic [ref=e288]:
                    - generic [ref=e289]: Application
                    - generic [ref=e291]:
                      - generic [aria-hidden] [ref=e292]: Activé
                      - switch "Application" [checked] [ref=e293] [cursor=pointer]
                - listitem [ref=e296]:
                  - generic [ref=e298]:
                    - generic [ref=e299]: SMS
                    - generic [ref=e301]:
                      - generic [aria-hidden] [ref=e302]: Activé
                      - switch "SMS" [checked] [ref=e303] [cursor=pointer]
                - listitem [ref=e306]:
                  - generic [ref=e308]:
                    - generic [ref=e309]:
                      - generic [ref=e310]: Email
                      - paragraph [ref=e311]: Adresse email non vérifiée
                    - generic [ref=e312]:
                      - generic [aria-hidden] [ref=e313]: Désactivé
                      - switch "Email" [disabled] [ref=e314]
                - listitem [ref=e317]:
                  - generic [ref=e319]:
                    - generic [ref=e320]: Notifications du téléphone
                    - generic [ref=e322]:
                      - generic [aria-hidden] [ref=e323]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e324] [cursor=pointer]
            - region [ref=e327]:
              - generic [ref=e335]:
                - heading "Messages des organisateurs" [level=3] [ref=e336]
                - paragraph [ref=e337]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
              - list [ref=e338]:
                - listitem [ref=e339]:
                  - generic [ref=e341]:
                    - generic [ref=e342]: Application
                    - generic [ref=e344]:
                      - generic [aria-hidden] [ref=e345]: Activé
                      - switch "Application" [checked] [ref=e346] [cursor=pointer]
                - listitem [ref=e349]:
                  - generic [ref=e351]:
                    - generic [ref=e352]: SMS
                    - generic [ref=e354]:
                      - generic [aria-hidden] [ref=e355]: Activé
                      - switch "SMS" [checked] [ref=e356] [cursor=pointer]
                - listitem [ref=e359]:
                  - generic [ref=e361]:
                    - generic [ref=e362]:
                      - generic [ref=e363]: Email
                      - paragraph [ref=e364]: Adresse email non vérifiée
                    - generic [ref=e365]:
                      - generic [aria-hidden] [ref=e366]: Désactivé
                      - switch "Email" [disabled] [ref=e367]
                - listitem [ref=e370]:
                  - generic [ref=e372]:
                    - generic [ref=e373]: Notifications du téléphone
                    - generic [ref=e375]:
                      - generic [aria-hidden] [ref=e376]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e377] [cursor=pointer]
          - region [ref=e380]:
            - generic [ref=e386]:
              - heading "Toujours envoyées" [level=2] [ref=e387]
              - paragraph [ref=e388]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
            - list [ref=e389]:
              - listitem [ref=e390]: Codes de connexion
              - listitem [ref=e394]: Confirmations d’achat et reçus
              - listitem [ref=e398]: Billets transférés
              - listitem [ref=e402]: Annulations
              - listitem [ref=e406]: Remboursements
              - listitem [ref=e410]: Sécurité du compte
              - listitem [ref=e414]: Changements de date ou de lieu
              - listitem [ref=e418]: Suspension d’un événement
    - navigation "Navigation rapide":
      - generic [ref=e422]:
        - link "Accueil" [ref=e424] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e430] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e436] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e441] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e446]: "13"
          - generic [ref=e447]:
            - text: Notifications
            - generic [ref=e448]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e449] [cursor=pointer]:
          - /url: /wallet
  - status [ref=e455]:
    - generic [ref=e460]:
      - paragraph [ref=e461]: C’est fait
      - paragraph [ref=e462]: Notifications activées sur cet appareil.
    - button "Fermer le message" [ref=e463] [cursor=pointer]
  - contentinfo [ref=e469]:
    - heading "Pied de page" [level=2] [ref=e470]
    - generic [ref=e471]:
      - generic [ref=e472]:
        - paragraph [ref=e473]: Event Village
        - paragraph [ref=e474]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e475]:
        - paragraph [ref=e476]: Sortir
        - list [ref=e477]:
          - listitem [ref=e478]:
            - link "Explorer les événements" [ref=e479] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e480]:
            - link "Aujourd’hui" [ref=e481] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e482]:
            - link "Ce week-end" [ref=e483] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e484]:
            - link "Événements gratuits" [ref=e485] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e486]:
        - paragraph [ref=e487]: Services
        - list [ref=e488]:
          - listitem [ref=e489]:
            - link "Billetterie" [ref=e490] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e491]:
            - link "Salles de fête" [ref=e492] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e493]:
            - link "Restaurants et tables" [ref=e494] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e495]:
        - paragraph [ref=e496]: Mon compte
        - list [ref=e497]:
          - listitem [ref=e498]:
            - link "Mes billets" [ref=e499] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e500]:
            - link "Mes commandes" [ref=e501] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e502]:
            - link "Notifications" [ref=e503] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e504]:
            - link "Mon profil" [ref=e505] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e506]:
        - paragraph [ref=e507]: Professionnels
        - list [ref=e508]:
          - listitem [ref=e509]:
            - link "Vendre mes billets" [ref=e510] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e511]:
            - link "Proposer ma salle ou mon restaurant" [ref=e512] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e513]:
        - paragraph [ref=e514]: Event Village
        - list [ref=e515]:
          - listitem [ref=e516]:
            - link "Aide et contact" [ref=e517] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e518]:
            - link "Conditions générales" [ref=e519] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e520]:
            - link "Confidentialité" [ref=e521] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e522]:
            - link "Mentions légales" [ref=e523] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e524]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e525]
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
      |                                                                   ^ Error: contrôles bloquants de preferences-push-active__mobile__sombre.png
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
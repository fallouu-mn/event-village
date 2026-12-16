# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> preferences-push-non-pris-en-charge — Préférences de notification — push non pris en charge par le navigateur
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de preferences-push-non-pris-en-charge__ordinateur__sombre.png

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
        - generic [ref=e49]:
          - link "Mon profil" [ref=e51] [cursor=pointer]:
            - /url: /profile
          - generic [ref=e57]:
            - heading "Préférences de notification" [level=1] [ref=e58]
            - paragraph [ref=e59]: Choisissez comment Event Village vous prévient. Les messages indispensables partent toujours.
        - region [ref=e60]:
          - heading "Avis facultatifs" [level=2] [ref=e61]
          - paragraph [ref=e65]: "Rappels avant un événement, nouveautés, « Merci » du lendemain, activité des ventes : ils ne partent qu’avec votre accord. Les messages indispensables (billets, paiements, changements d’un événement, sécurité) partent toujours. Chaque SMS facultatif contient un lien « STOP » pour revenir ici."
          - generic [ref=e67]:
            - generic [ref=e68]: Recevoir les rappels et nouveautés facultatifs
            - generic [ref=e70]:
              - generic [aria-hidden] [ref=e71]: Activé
              - switch "Recevoir les rappels et nouveautés facultatifs" [checked] [ref=e72] [cursor=pointer]
        - region [ref=e74]:
          - heading "Sur cet appareil" [level=2] [ref=e75]
          - status [ref=e78]:
            - generic [ref=e83]:
              - paragraph [ref=e84]: Non prises en charge par ce navigateur
              - paragraph [ref=e85]: Ce navigateur ne peut pas recevoir les notifications du téléphone. Sur iPhone, ajoutez d’abord Event Village à l’écran d’accueil (bouton Partager, puis « Sur l’écran d’accueil »), ouvrez l’application depuis cette icône, puis revenez ici.
          - paragraph [ref=e86]: "Si vous activez, votre navigateur vous demande d’abord l’autorisation. Vous recevrez sur cet appareil les messages d’Event Village : billets, paiements et remboursements, changements d’un événement, sécurité du compte, et les rappels facultatifs que vous avez acceptés. Le message passe par le service de notification de votre navigateur (Google, Apple, Microsoft ou Mozilla) ; vous pouvez l’arrêter ici à tout moment."
        - region [ref=e87]:
          - generic [ref=e88]:
            - heading "Vous choisissez" [level=2] [ref=e89]
            - paragraph [ref=e90]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
          - status [ref=e91]:
            - generic [ref=e96]:
              - paragraph [ref=e97]: Emails non disponibles
              - generic [ref=e98]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
            - link "Ouvrir mon profil" [ref=e100] [cursor=pointer]:
              - /url: /profile
          - region [ref=e102]:
            - generic [ref=e109]:
              - heading "Rappels avant l’événement" [level=3] [ref=e110]
              - paragraph [ref=e111]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
            - list [ref=e112]:
              - listitem [ref=e113]:
                - generic [ref=e115]:
                  - generic [ref=e116]: Application
                  - generic [ref=e118]:
                    - generic [aria-hidden] [ref=e119]: Activé
                    - switch "Application" [checked] [ref=e120] [cursor=pointer]
              - listitem [ref=e122]:
                - generic [ref=e124]:
                  - generic [ref=e125]: SMS
                  - generic [ref=e127]:
                    - generic [aria-hidden] [ref=e128]: Désactivé
                    - switch "SMS" [ref=e129] [cursor=pointer]
              - listitem [ref=e131]:
                - generic [ref=e133]:
                  - generic [ref=e134]:
                    - generic [ref=e135]: Email
                    - paragraph [ref=e136]: Adresse email non vérifiée
                  - generic [ref=e137]:
                    - generic [aria-hidden] [ref=e138]: Désactivé
                    - switch "Email" [disabled] [ref=e139]
              - listitem [ref=e141]:
                - generic [ref=e143]:
                  - generic [ref=e144]: Notifications du téléphone
                  - generic [ref=e146]:
                    - generic [aria-hidden] [ref=e147]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e148] [cursor=pointer]
          - region [ref=e150]:
            - generic [ref=e155]:
              - heading "Rappels de mes favoris" [level=3] [ref=e156]
              - paragraph [ref=e157]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
            - list [ref=e158]:
              - listitem [ref=e159]:
                - generic [ref=e161]:
                  - generic [ref=e162]: Cloche et notification du téléphone
                  - generic [ref=e164]:
                    - generic [aria-hidden] [ref=e165]: Activé
                    - switch "Cloche et notification du téléphone" [checked] [ref=e166] [cursor=pointer]
          - region [ref=e168]:
            - generic [ref=e176]:
              - heading "Reprise d’un événement" [level=3] [ref=e177]
              - paragraph [ref=e178]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
            - list [ref=e179]:
              - listitem [ref=e180]:
                - generic [ref=e182]:
                  - generic [ref=e183]: Application
                  - generic [ref=e185]:
                    - generic [aria-hidden] [ref=e186]: Activé
                    - switch "Application" [checked] [ref=e187] [cursor=pointer]
              - listitem [ref=e189]:
                - generic [ref=e191]:
                  - generic [ref=e192]: SMS
                  - generic [ref=e194]:
                    - generic [aria-hidden] [ref=e195]: Activé
                    - switch "SMS" [checked] [ref=e196] [cursor=pointer]
              - listitem [ref=e198]:
                - generic [ref=e200]:
                  - generic [ref=e201]:
                    - generic [ref=e202]: Email
                    - paragraph [ref=e203]: Adresse email non vérifiée
                  - generic [ref=e204]:
                    - generic [aria-hidden] [ref=e205]: Désactivé
                    - switch "Email" [disabled] [ref=e206]
              - listitem [ref=e208]:
                - generic [ref=e210]:
                  - generic [ref=e211]: Notifications du téléphone
                  - generic [ref=e213]:
                    - generic [aria-hidden] [ref=e214]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e215] [cursor=pointer]
          - region [ref=e217]:
            - generic [ref=e225]:
              - heading "Après l’événement" [level=3] [ref=e226]
              - paragraph [ref=e227]: Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.
            - list [ref=e228]:
              - listitem [ref=e229]:
                - generic [ref=e231]:
                  - generic [ref=e232]: Application
                  - generic [ref=e234]:
                    - generic [aria-hidden] [ref=e235]: Activé
                    - switch "Application" [checked] [ref=e236] [cursor=pointer]
              - listitem [ref=e238]:
                - generic [ref=e240]:
                  - generic [ref=e241]: SMS
                  - generic [ref=e243]:
                    - generic [aria-hidden] [ref=e244]: Activé
                    - switch "SMS" [checked] [ref=e245] [cursor=pointer]
              - listitem [ref=e247]:
                - generic [ref=e249]:
                  - generic [ref=e250]:
                    - generic [ref=e251]: Email
                    - paragraph [ref=e252]: Adresse email non vérifiée
                  - generic [ref=e253]:
                    - generic [aria-hidden] [ref=e254]: Désactivé
                    - switch "Email" [disabled] [ref=e255]
              - listitem [ref=e257]:
                - generic [ref=e259]:
                  - generic [ref=e260]: Notifications du téléphone
                  - generic [ref=e262]:
                    - generic [aria-hidden] [ref=e263]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e264] [cursor=pointer]
          - region [ref=e266]:
            - generic [ref=e272]:
              - heading "Nouveautés d’Event Village" [level=3] [ref=e273]
              - paragraph [ref=e274]: Les nouveautés, les bons plans et les grands événements, aux heures d’envoi réglées par Event Village, jamais la nuit. Chaque message porte un lien pour arrêter en un clic.
            - list [ref=e275]:
              - listitem [ref=e276]:
                - generic [ref=e278]:
                  - generic [ref=e279]: Application
                  - generic [ref=e281]:
                    - generic [aria-hidden] [ref=e282]: Activé
                    - switch "Application" [checked] [ref=e283] [cursor=pointer]
              - listitem [ref=e285]:
                - generic [ref=e287]:
                  - generic [ref=e288]: SMS
                  - generic [ref=e290]:
                    - generic [aria-hidden] [ref=e291]: Activé
                    - switch "SMS" [checked] [ref=e292] [cursor=pointer]
              - listitem [ref=e294]:
                - generic [ref=e296]:
                  - generic [ref=e297]:
                    - generic [ref=e298]: Email
                    - paragraph [ref=e299]: Adresse email non vérifiée
                  - generic [ref=e300]:
                    - generic [aria-hidden] [ref=e301]: Désactivé
                    - switch "Email" [disabled] [ref=e302]
              - listitem [ref=e304]:
                - generic [ref=e306]:
                  - generic [ref=e307]: Notifications du téléphone
                  - generic [ref=e309]:
                    - generic [aria-hidden] [ref=e310]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e311] [cursor=pointer]
          - region [ref=e313]:
            - generic [ref=e321]:
              - heading "Messages des organisateurs" [level=3] [ref=e322]
              - paragraph [ref=e323]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
            - list [ref=e324]:
              - listitem [ref=e325]:
                - generic [ref=e327]:
                  - generic [ref=e328]: Application
                  - generic [ref=e330]:
                    - generic [aria-hidden] [ref=e331]: Activé
                    - switch "Application" [checked] [ref=e332] [cursor=pointer]
              - listitem [ref=e334]:
                - generic [ref=e336]:
                  - generic [ref=e337]: SMS
                  - generic [ref=e339]:
                    - generic [aria-hidden] [ref=e340]: Activé
                    - switch "SMS" [checked] [ref=e341] [cursor=pointer]
              - listitem [ref=e343]:
                - generic [ref=e345]:
                  - generic [ref=e346]:
                    - generic [ref=e347]: Email
                    - paragraph [ref=e348]: Adresse email non vérifiée
                  - generic [ref=e349]:
                    - generic [aria-hidden] [ref=e350]: Désactivé
                    - switch "Email" [disabled] [ref=e351]
              - listitem [ref=e353]:
                - generic [ref=e355]:
                  - generic [ref=e356]: Notifications du téléphone
                  - generic [ref=e358]:
                    - generic [aria-hidden] [ref=e359]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e360] [cursor=pointer]
        - region [ref=e362]:
          - generic [ref=e368]:
            - heading "Toujours envoyées" [level=2] [ref=e369]
            - paragraph [ref=e370]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
          - list [ref=e371]:
            - listitem [ref=e372]: Codes de connexion
            - listitem [ref=e376]: Confirmations d’achat et reçus
            - listitem [ref=e380]: Billets transférés
            - listitem [ref=e384]: Annulations
            - listitem [ref=e388]: Remboursements
            - listitem [ref=e392]: Sécurité du compte
            - listitem [ref=e396]: Changements de date ou de lieu
            - listitem [ref=e400]: Suspension d’un événement
  - contentinfo [ref=e405]:
    - heading "Pied de page" [level=2] [ref=e406]
    - generic [ref=e407]:
      - generic [ref=e408]:
        - paragraph [ref=e409]: Event Village
        - paragraph [ref=e410]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e411]:
        - paragraph [ref=e412]: Sortir
        - list [ref=e413]:
          - listitem [ref=e414]:
            - link "Explorer" [ref=e415] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e416]:
            - link "Ce week-end" [ref=e417] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e418]:
            - link "Gratuits" [ref=e419] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e420]:
        - paragraph [ref=e421]: Réserver
        - list [ref=e422]:
          - listitem [ref=e423]:
            - link "Salles de fête" [ref=e424] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e425]:
            - link "Restaurants et tables" [ref=e426] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e427]:
        - paragraph [ref=e428]: Professionnels
        - list [ref=e429]:
          - listitem [ref=e430]:
            - link "Vendre mes billets" [ref=e431] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e432]:
            - link "Proposer ma salle" [ref=e433] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e434]:
        - paragraph [ref=e435]: Aide
        - list [ref=e436]:
          - listitem [ref=e437]:
            - link "Aide et contact" [ref=e438] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e440]:
            - link "Conditions" [ref=e441] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e442]:
            - link "Confidentialité" [ref=e443] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e444]:
            - link "Mentions légales" [ref=e445] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e446]:
      - generic [ref=e447]: © Event Village 2026
  - alert [ref=e448]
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
      |                                                                   ^ Error: contrôles bloquants de preferences-push-non-pris-en-charge__ordinateur__sombre.png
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
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> preferences-push-active — Préférences de notification — push activé sur l’appareil (abonnement simulé)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de preferences-push-active__ordinateur__sombre.png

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
            - generic [ref=e85]:
              - paragraph [ref=e86]: Activées sur cet appareil
              - paragraph [ref=e87]: Rappels, transferts et changements d’événement s’affichent ici, même quand l’application est fermée.
          - generic [ref=e88]:
            - button "Envoyer une notification d'essai" [ref=e89] [cursor=pointer]
            - button "Désactiver" [ref=e95] [cursor=pointer]
        - region [ref=e97]:
          - generic [ref=e98]:
            - heading "Vous choisissez" [level=2] [ref=e99]
            - paragraph [ref=e100]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
          - status [ref=e101]:
            - generic [ref=e106]:
              - paragraph [ref=e107]: Emails non disponibles
              - generic [ref=e108]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
            - link "Ouvrir mon profil" [ref=e110] [cursor=pointer]:
              - /url: /profile
          - region [ref=e112]:
            - generic [ref=e119]:
              - heading "Rappels avant l’événement" [level=3] [ref=e120]
              - paragraph [ref=e121]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
            - list [ref=e122]:
              - listitem [ref=e123]:
                - generic [ref=e125]:
                  - generic [ref=e126]: Application
                  - generic [ref=e128]:
                    - generic [aria-hidden] [ref=e129]: Activé
                    - switch "Application" [checked] [ref=e130] [cursor=pointer]
              - listitem [ref=e132]:
                - generic [ref=e134]:
                  - generic [ref=e135]: SMS
                  - generic [ref=e137]:
                    - generic [aria-hidden] [ref=e138]: Désactivé
                    - switch "SMS" [ref=e139] [cursor=pointer]
              - listitem [ref=e141]:
                - generic [ref=e143]:
                  - generic [ref=e144]:
                    - generic [ref=e145]: Email
                    - paragraph [ref=e146]: Adresse email non vérifiée
                  - generic [ref=e147]:
                    - generic [aria-hidden] [ref=e148]: Désactivé
                    - switch "Email" [disabled] [ref=e149]
              - listitem [ref=e151]:
                - generic [ref=e153]:
                  - generic [ref=e154]: Notifications du téléphone
                  - generic [ref=e156]:
                    - generic [aria-hidden] [ref=e157]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e158] [cursor=pointer]
          - region [ref=e160]:
            - generic [ref=e165]:
              - heading "Rappels de mes favoris" [level=3] [ref=e166]
              - paragraph [ref=e167]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
            - list [ref=e168]:
              - listitem [ref=e169]:
                - generic [ref=e171]:
                  - generic [ref=e172]: Cloche et notification du téléphone
                  - generic [ref=e174]:
                    - generic [aria-hidden] [ref=e175]: Activé
                    - switch "Cloche et notification du téléphone" [checked] [ref=e176] [cursor=pointer]
          - region [ref=e178]:
            - generic [ref=e186]:
              - heading "Reprise d’un événement" [level=3] [ref=e187]
              - paragraph [ref=e188]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
            - list [ref=e189]:
              - listitem [ref=e190]:
                - generic [ref=e192]:
                  - generic [ref=e193]: Application
                  - generic [ref=e195]:
                    - generic [aria-hidden] [ref=e196]: Activé
                    - switch "Application" [checked] [ref=e197] [cursor=pointer]
              - listitem [ref=e199]:
                - generic [ref=e201]:
                  - generic [ref=e202]: SMS
                  - generic [ref=e204]:
                    - generic [aria-hidden] [ref=e205]: Activé
                    - switch "SMS" [checked] [ref=e206] [cursor=pointer]
              - listitem [ref=e208]:
                - generic [ref=e210]:
                  - generic [ref=e211]:
                    - generic [ref=e212]: Email
                    - paragraph [ref=e213]: Adresse email non vérifiée
                  - generic [ref=e214]:
                    - generic [aria-hidden] [ref=e215]: Désactivé
                    - switch "Email" [disabled] [ref=e216]
              - listitem [ref=e218]:
                - generic [ref=e220]:
                  - generic [ref=e221]: Notifications du téléphone
                  - generic [ref=e223]:
                    - generic [aria-hidden] [ref=e224]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e225] [cursor=pointer]
          - region [ref=e227]:
            - generic [ref=e235]:
              - heading "Après l’événement" [level=3] [ref=e236]
              - paragraph [ref=e237]: Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.
            - list [ref=e238]:
              - listitem [ref=e239]:
                - generic [ref=e241]:
                  - generic [ref=e242]: Application
                  - generic [ref=e244]:
                    - generic [aria-hidden] [ref=e245]: Activé
                    - switch "Application" [checked] [ref=e246] [cursor=pointer]
              - listitem [ref=e248]:
                - generic [ref=e250]:
                  - generic [ref=e251]: SMS
                  - generic [ref=e253]:
                    - generic [aria-hidden] [ref=e254]: Activé
                    - switch "SMS" [checked] [ref=e255] [cursor=pointer]
              - listitem [ref=e257]:
                - generic [ref=e259]:
                  - generic [ref=e260]:
                    - generic [ref=e261]: Email
                    - paragraph [ref=e262]: Adresse email non vérifiée
                  - generic [ref=e263]:
                    - generic [aria-hidden] [ref=e264]: Désactivé
                    - switch "Email" [disabled] [ref=e265]
              - listitem [ref=e267]:
                - generic [ref=e269]:
                  - generic [ref=e270]: Notifications du téléphone
                  - generic [ref=e272]:
                    - generic [aria-hidden] [ref=e273]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e274] [cursor=pointer]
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
              - listitem [ref=e295]:
                - generic [ref=e297]:
                  - generic [ref=e298]: SMS
                  - generic [ref=e300]:
                    - generic [aria-hidden] [ref=e301]: Activé
                    - switch "SMS" [checked] [ref=e302] [cursor=pointer]
              - listitem [ref=e304]:
                - generic [ref=e306]:
                  - generic [ref=e307]:
                    - generic [ref=e308]: Email
                    - paragraph [ref=e309]: Adresse email non vérifiée
                  - generic [ref=e310]:
                    - generic [aria-hidden] [ref=e311]: Désactivé
                    - switch "Email" [disabled] [ref=e312]
              - listitem [ref=e314]:
                - generic [ref=e316]:
                  - generic [ref=e317]: Notifications du téléphone
                  - generic [ref=e319]:
                    - generic [aria-hidden] [ref=e320]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e321] [cursor=pointer]
          - region [ref=e323]:
            - generic [ref=e331]:
              - heading "Messages des organisateurs" [level=3] [ref=e332]
              - paragraph [ref=e333]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
            - list [ref=e334]:
              - listitem [ref=e335]:
                - generic [ref=e337]:
                  - generic [ref=e338]: Application
                  - generic [ref=e340]:
                    - generic [aria-hidden] [ref=e341]: Activé
                    - switch "Application" [checked] [ref=e342] [cursor=pointer]
              - listitem [ref=e344]:
                - generic [ref=e346]:
                  - generic [ref=e347]: SMS
                  - generic [ref=e349]:
                    - generic [aria-hidden] [ref=e350]: Activé
                    - switch "SMS" [checked] [ref=e351] [cursor=pointer]
              - listitem [ref=e353]:
                - generic [ref=e355]:
                  - generic [ref=e356]:
                    - generic [ref=e357]: Email
                    - paragraph [ref=e358]: Adresse email non vérifiée
                  - generic [ref=e359]:
                    - generic [aria-hidden] [ref=e360]: Désactivé
                    - switch "Email" [disabled] [ref=e361]
              - listitem [ref=e363]:
                - generic [ref=e365]:
                  - generic [ref=e366]: Notifications du téléphone
                  - generic [ref=e368]:
                    - generic [aria-hidden] [ref=e369]: Activé
                    - switch "Notifications du téléphone" [checked] [ref=e370] [cursor=pointer]
        - region [ref=e372]:
          - generic [ref=e378]:
            - heading "Toujours envoyées" [level=2] [ref=e379]
            - paragraph [ref=e380]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
          - list [ref=e381]:
            - listitem [ref=e382]: Codes de connexion
            - listitem [ref=e386]: Confirmations d’achat et reçus
            - listitem [ref=e390]: Billets transférés
            - listitem [ref=e394]: Annulations
            - listitem [ref=e398]: Remboursements
            - listitem [ref=e402]: Sécurité du compte
            - listitem [ref=e406]: Changements de date ou de lieu
            - listitem [ref=e410]: Suspension d’un événement
  - status [ref=e414]:
    - generic [ref=e419]:
      - paragraph [ref=e420]: C’est fait
      - paragraph [ref=e421]: Notifications activées sur cet appareil.
    - button "Fermer le message" [ref=e422] [cursor=pointer]
  - contentinfo [ref=e428]:
    - heading "Pied de page" [level=2] [ref=e429]
    - generic [ref=e430]:
      - generic [ref=e431]:
        - paragraph [ref=e432]: Event Village
        - paragraph [ref=e433]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e434]:
        - paragraph [ref=e435]: Sortir
        - list [ref=e436]:
          - listitem [ref=e437]:
            - link "Explorer" [ref=e438] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e439]:
            - link "Ce week-end" [ref=e440] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e441]:
            - link "Gratuits" [ref=e442] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e443]:
        - paragraph [ref=e444]: Réserver
        - list [ref=e445]:
          - listitem [ref=e446]:
            - link "Salles de fête" [ref=e447] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e448]:
            - link "Restaurants et tables" [ref=e449] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e450]:
        - paragraph [ref=e451]: Professionnels
        - list [ref=e452]:
          - listitem [ref=e453]:
            - link "Vendre mes billets" [ref=e454] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e455]:
            - link "Proposer ma salle" [ref=e456] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e457]:
        - paragraph [ref=e458]: Aide
        - list [ref=e459]:
          - listitem [ref=e460]:
            - link "Aide et contact" [ref=e461] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e463]:
            - link "Conditions" [ref=e464] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e465]:
            - link "Confidentialité" [ref=e466] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e467]:
            - link "Mentions légales" [ref=e468] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e469]:
      - generic [ref=e470]: © Event Village 2026
  - alert [ref=e471]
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
      |                                                                   ^ Error: contrôles bloquants de preferences-push-active__ordinateur__sombre.png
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
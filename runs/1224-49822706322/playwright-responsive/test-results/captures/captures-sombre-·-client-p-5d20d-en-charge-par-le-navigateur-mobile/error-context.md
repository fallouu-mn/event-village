# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> preferences-push-non-pris-en-charge — Préférences de notification — push non pris en charge par le navigateur
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de preferences-push-non-pris-en-charge__mobile__sombre.png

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
              - generic [ref=e79]:
                - paragraph [ref=e80]: Non prises en charge par ce navigateur
                - paragraph [ref=e81]: Ce navigateur ne peut pas recevoir les notifications du téléphone. Sur iPhone, ajoutez d’abord Event Village à l’écran d’accueil (bouton Partager, puis « Sur l’écran d’accueil »), ouvrez l’application depuis cette icône, puis revenez ici.
            - paragraph [ref=e82]: "Si vous activez, votre navigateur vous demande d’abord l’autorisation. Vous recevrez sur cet appareil les messages d’Event Village : billets, paiements et remboursements, changements d’un événement, sécurité du compte, et les rappels facultatifs que vous avez acceptés. Le message passe par le service de notification de votre navigateur (Google, Apple, Microsoft ou Mozilla) ; vous pouvez l’arrêter ici à tout moment."
          - region [ref=e83]:
            - generic [ref=e84]:
              - heading "Vous choisissez" [level=2] [ref=e85]
              - paragraph [ref=e86]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
            - status [ref=e87]:
              - generic [ref=e92]:
                - paragraph [ref=e93]: Emails non disponibles
                - generic [ref=e94]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
              - link "Ouvrir mon profil" [ref=e96] [cursor=pointer]:
                - /url: /profile
            - region [ref=e98]:
              - generic [ref=e105]:
                - heading "Rappels avant l’événement" [level=3] [ref=e106]
                - paragraph [ref=e107]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
              - list [ref=e108]:
                - listitem [ref=e109]:
                  - generic [ref=e111]:
                    - generic [ref=e112]: Application
                    - generic [ref=e114]:
                      - generic [aria-hidden] [ref=e115]: Activé
                      - switch "Application" [checked] [ref=e116] [cursor=pointer]
                - listitem [ref=e118]:
                  - generic [ref=e120]:
                    - generic [ref=e121]: SMS
                    - generic [ref=e123]:
                      - generic [aria-hidden] [ref=e124]: Désactivé
                      - switch "SMS" [ref=e125] [cursor=pointer]
                - listitem [ref=e127]:
                  - generic [ref=e129]:
                    - generic [ref=e130]:
                      - generic [ref=e131]: Email
                      - paragraph [ref=e132]: Adresse email non vérifiée
                    - generic [ref=e133]:
                      - generic [aria-hidden] [ref=e134]: Désactivé
                      - switch "Email" [disabled] [ref=e135]
                - listitem [ref=e137]:
                  - generic [ref=e139]:
                    - generic [ref=e140]: Notifications du téléphone
                    - generic [ref=e142]:
                      - generic [aria-hidden] [ref=e143]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e144] [cursor=pointer]
            - region [ref=e146]:
              - generic [ref=e151]:
                - heading "Rappels de mes favoris" [level=3] [ref=e152]
                - paragraph [ref=e153]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
              - list [ref=e154]:
                - listitem [ref=e155]:
                  - generic [ref=e157]:
                    - generic [ref=e158]: Cloche et notification du téléphone
                    - generic [ref=e160]:
                      - generic [aria-hidden] [ref=e161]: Activé
                      - switch "Cloche et notification du téléphone" [checked] [ref=e162] [cursor=pointer]
            - region [ref=e164]:
              - generic [ref=e172]:
                - heading "Reprise d’un événement" [level=3] [ref=e173]
                - paragraph [ref=e174]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
              - list [ref=e175]:
                - listitem [ref=e176]:
                  - generic [ref=e178]:
                    - generic [ref=e179]: Application
                    - generic [ref=e181]:
                      - generic [aria-hidden] [ref=e182]: Activé
                      - switch "Application" [checked] [ref=e183] [cursor=pointer]
                - listitem [ref=e185]:
                  - generic [ref=e187]:
                    - generic [ref=e188]: SMS
                    - generic [ref=e190]:
                      - generic [aria-hidden] [ref=e191]: Activé
                      - switch "SMS" [checked] [ref=e192] [cursor=pointer]
                - listitem [ref=e194]:
                  - generic [ref=e196]:
                    - generic [ref=e197]:
                      - generic [ref=e198]: Email
                      - paragraph [ref=e199]: Adresse email non vérifiée
                    - generic [ref=e200]:
                      - generic [aria-hidden] [ref=e201]: Désactivé
                      - switch "Email" [disabled] [ref=e202]
                - listitem [ref=e204]:
                  - generic [ref=e206]:
                    - generic [ref=e207]: Notifications du téléphone
                    - generic [ref=e209]:
                      - generic [aria-hidden] [ref=e210]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e211] [cursor=pointer]
            - region [ref=e213]:
              - generic [ref=e221]:
                - heading "Après l’événement" [level=3] [ref=e222]
                - paragraph [ref=e223]: Le lendemain d’un événement où vous êtes entré, un message de remerciement avec le lien de l’événement.
              - list [ref=e224]:
                - listitem [ref=e225]:
                  - generic [ref=e227]:
                    - generic [ref=e228]: Application
                    - generic [ref=e230]:
                      - generic [aria-hidden] [ref=e231]: Activé
                      - switch "Application" [checked] [ref=e232] [cursor=pointer]
                - listitem [ref=e234]:
                  - generic [ref=e236]:
                    - generic [ref=e237]: SMS
                    - generic [ref=e239]:
                      - generic [aria-hidden] [ref=e240]: Activé
                      - switch "SMS" [checked] [ref=e241] [cursor=pointer]
                - listitem [ref=e243]:
                  - generic [ref=e245]:
                    - generic [ref=e246]:
                      - generic [ref=e247]: Email
                      - paragraph [ref=e248]: Adresse email non vérifiée
                    - generic [ref=e249]:
                      - generic [aria-hidden] [ref=e250]: Désactivé
                      - switch "Email" [disabled] [ref=e251]
                - listitem [ref=e253]:
                  - generic [ref=e255]:
                    - generic [ref=e256]: Notifications du téléphone
                    - generic [ref=e258]:
                      - generic [aria-hidden] [ref=e259]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e260] [cursor=pointer]
            - region [ref=e262]:
              - generic [ref=e268]:
                - heading "Nouveautés d’Event Village" [level=3] [ref=e269]
                - paragraph [ref=e270]: Les nouveautés, les bons plans et les grands événements, aux heures d’envoi réglées par Event Village, jamais la nuit. Chaque message porte un lien pour arrêter en un clic.
              - list [ref=e271]:
                - listitem [ref=e272]:
                  - generic [ref=e274]:
                    - generic [ref=e275]: Application
                    - generic [ref=e277]:
                      - generic [aria-hidden] [ref=e278]: Activé
                      - switch "Application" [checked] [ref=e279] [cursor=pointer]
                - listitem [ref=e281]:
                  - generic [ref=e283]:
                    - generic [ref=e284]: SMS
                    - generic [ref=e286]:
                      - generic [aria-hidden] [ref=e287]: Activé
                      - switch "SMS" [checked] [ref=e288] [cursor=pointer]
                - listitem [ref=e290]:
                  - generic [ref=e292]:
                    - generic [ref=e293]:
                      - generic [ref=e294]: Email
                      - paragraph [ref=e295]: Adresse email non vérifiée
                    - generic [ref=e296]:
                      - generic [aria-hidden] [ref=e297]: Désactivé
                      - switch "Email" [disabled] [ref=e298]
                - listitem [ref=e300]:
                  - generic [ref=e302]:
                    - generic [ref=e303]: Notifications du téléphone
                    - generic [ref=e305]:
                      - generic [aria-hidden] [ref=e306]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e307] [cursor=pointer]
            - region [ref=e309]:
              - generic [ref=e317]:
                - heading "Messages des organisateurs" [level=3] [ref=e318]
                - paragraph [ref=e319]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
              - list [ref=e320]:
                - listitem [ref=e321]:
                  - generic [ref=e323]:
                    - generic [ref=e324]: Application
                    - generic [ref=e326]:
                      - generic [aria-hidden] [ref=e327]: Activé
                      - switch "Application" [checked] [ref=e328] [cursor=pointer]
                - listitem [ref=e330]:
                  - generic [ref=e332]:
                    - generic [ref=e333]: SMS
                    - generic [ref=e335]:
                      - generic [aria-hidden] [ref=e336]: Activé
                      - switch "SMS" [checked] [ref=e337] [cursor=pointer]
                - listitem [ref=e339]:
                  - generic [ref=e341]:
                    - generic [ref=e342]:
                      - generic [ref=e343]: Email
                      - paragraph [ref=e344]: Adresse email non vérifiée
                    - generic [ref=e345]:
                      - generic [aria-hidden] [ref=e346]: Désactivé
                      - switch "Email" [disabled] [ref=e347]
                - listitem [ref=e349]:
                  - generic [ref=e351]:
                    - generic [ref=e352]: Notifications du téléphone
                    - generic [ref=e354]:
                      - generic [aria-hidden] [ref=e355]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e356] [cursor=pointer]
          - region [ref=e358]:
            - generic [ref=e364]:
              - heading "Toujours envoyées" [level=2] [ref=e365]
              - paragraph [ref=e366]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
            - list [ref=e367]:
              - listitem [ref=e368]: Codes de connexion
              - listitem [ref=e372]: Confirmations d’achat et reçus
              - listitem [ref=e376]: Billets transférés
              - listitem [ref=e380]: Annulations
              - listitem [ref=e384]: Remboursements
              - listitem [ref=e388]: Sécurité du compte
              - listitem [ref=e392]: Changements de date ou de lieu
              - listitem [ref=e396]: Suspension d’un événement
    - navigation "Navigation rapide":
      - generic [ref=e400]:
        - link "Accueil" [ref=e401] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e406] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e411] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e415] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e419] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e425]:
    - heading "Pied de page" [level=2] [ref=e426]
    - navigation "Aide" [ref=e428]:
      - list [ref=e429]:
        - listitem [ref=e430]:
          - link "Aide" [ref=e431] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e433]:
          - link "Conditions" [ref=e434] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e435]:
          - link "Confidentialité" [ref=e436] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e437]:
          - link "Mentions légales" [ref=e438] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e439]:
      - generic [ref=e440]: © Event Village 2026
  - alert [ref=e441]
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
      |                                                                   ^ Error: contrôles bloquants de preferences-push-non-pris-en-charge__mobile__sombre.png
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
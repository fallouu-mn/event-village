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
              - generic [ref=e70]:
                - paragraph [ref=e71]: Non prises en charge par ce navigateur
                - paragraph [ref=e72]: Ce navigateur ne peut pas recevoir les notifications du téléphone. Sur iPhone, ajoutez d’abord Event Village à l’écran d’accueil (bouton Partager, puis « Sur l’écran d’accueil »), ouvrez l’application depuis cette icône, puis revenez ici.
            - paragraph [ref=e73]: "Si vous activez, votre navigateur vous demande d’abord l’autorisation. Vous recevrez sur cet appareil les messages d’Event Village : billets, paiements et remboursements, changements d’un événement, sécurité du compte, et les rappels facultatifs que vous avez acceptés. Le message passe par le service de notification de votre navigateur (Google, Apple, Microsoft ou Mozilla) ; vous pouvez l’arrêter ici à tout moment."
          - region [ref=e74]:
            - generic [ref=e75]:
              - heading "Vous choisissez" [level=2] [ref=e76]
              - paragraph [ref=e77]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
            - status [ref=e78]:
              - generic [ref=e83]:
                - paragraph [ref=e84]: Emails non disponibles
                - generic [ref=e85]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
              - link "Ouvrir mon profil" [ref=e87] [cursor=pointer]:
                - /url: /profile
            - region [ref=e89]:
              - generic [ref=e96]:
                - heading "Rappels avant l’événement" [level=3] [ref=e97]
                - paragraph [ref=e98]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
              - list [ref=e99]:
                - listitem [ref=e100]:
                  - generic [ref=e102]:
                    - generic [ref=e103]: Application
                    - generic [ref=e105]:
                      - generic [aria-hidden] [ref=e106]: Activé
                      - switch "Application" [checked] [ref=e107] [cursor=pointer]
                - listitem [ref=e110]:
                  - generic [ref=e112]:
                    - generic [ref=e113]: SMS
                    - generic [ref=e115]:
                      - generic [aria-hidden] [ref=e116]: Désactivé
                      - switch "SMS" [ref=e117] [cursor=pointer]
                - listitem [ref=e120]:
                  - generic [ref=e122]:
                    - generic [ref=e123]:
                      - generic [ref=e124]: Email
                      - paragraph [ref=e125]: Adresse email non vérifiée
                    - generic [ref=e126]:
                      - generic [aria-hidden] [ref=e127]: Désactivé
                      - switch "Email" [disabled] [ref=e128]
                - listitem [ref=e131]:
                  - generic [ref=e133]:
                    - generic [ref=e134]: Notifications du téléphone
                    - generic [ref=e136]:
                      - generic [aria-hidden] [ref=e137]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e138] [cursor=pointer]
            - region [ref=e141]:
              - generic [ref=e146]:
                - heading "Rappels de mes favoris" [level=3] [ref=e147]
                - paragraph [ref=e148]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
              - list [ref=e149]:
                - listitem [ref=e150]:
                  - generic [ref=e152]:
                    - generic [ref=e153]: Cloche et notification du téléphone
                    - generic [ref=e155]:
                      - generic [aria-hidden] [ref=e156]: Activé
                      - switch "Cloche et notification du téléphone" [checked] [ref=e157] [cursor=pointer]
            - region [ref=e160]:
              - generic [ref=e168]:
                - heading "Reprise d’un événement" [level=3] [ref=e169]
                - paragraph [ref=e170]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
              - list [ref=e171]:
                - listitem [ref=e172]:
                  - generic [ref=e174]:
                    - generic [ref=e175]: Application
                    - generic [ref=e177]:
                      - generic [aria-hidden] [ref=e178]: Activé
                      - switch "Application" [checked] [ref=e179] [cursor=pointer]
                - listitem [ref=e182]:
                  - generic [ref=e184]:
                    - generic [ref=e185]: SMS
                    - generic [ref=e187]:
                      - generic [aria-hidden] [ref=e188]: Activé
                      - switch "SMS" [checked] [ref=e189] [cursor=pointer]
                - listitem [ref=e192]:
                  - generic [ref=e194]:
                    - generic [ref=e195]:
                      - generic [ref=e196]: Email
                      - paragraph [ref=e197]: Adresse email non vérifiée
                    - generic [ref=e198]:
                      - generic [aria-hidden] [ref=e199]: Désactivé
                      - switch "Email" [disabled] [ref=e200]
                - listitem [ref=e203]:
                  - generic [ref=e205]:
                    - generic [ref=e206]: Notifications du téléphone
                    - generic [ref=e208]:
                      - generic [aria-hidden] [ref=e209]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e210] [cursor=pointer]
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
                - listitem [ref=e235]:
                  - generic [ref=e237]:
                    - generic [ref=e238]: SMS
                    - generic [ref=e240]:
                      - generic [aria-hidden] [ref=e241]: Activé
                      - switch "SMS" [checked] [ref=e242] [cursor=pointer]
                - listitem [ref=e245]:
                  - generic [ref=e247]:
                    - generic [ref=e248]:
                      - generic [ref=e249]: Email
                      - paragraph [ref=e250]: Adresse email non vérifiée
                    - generic [ref=e251]:
                      - generic [aria-hidden] [ref=e252]: Désactivé
                      - switch "Email" [disabled] [ref=e253]
                - listitem [ref=e256]:
                  - generic [ref=e258]:
                    - generic [ref=e259]: Notifications du téléphone
                    - generic [ref=e261]:
                      - generic [aria-hidden] [ref=e262]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e263] [cursor=pointer]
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
                - listitem [ref=e286]:
                  - generic [ref=e288]:
                    - generic [ref=e289]: SMS
                    - generic [ref=e291]:
                      - generic [aria-hidden] [ref=e292]: Activé
                      - switch "SMS" [checked] [ref=e293] [cursor=pointer]
                - listitem [ref=e296]:
                  - generic [ref=e298]:
                    - generic [ref=e299]:
                      - generic [ref=e300]: Email
                      - paragraph [ref=e301]: Adresse email non vérifiée
                    - generic [ref=e302]:
                      - generic [aria-hidden] [ref=e303]: Désactivé
                      - switch "Email" [disabled] [ref=e304]
                - listitem [ref=e307]:
                  - generic [ref=e309]:
                    - generic [ref=e310]: Notifications du téléphone
                    - generic [ref=e312]:
                      - generic [aria-hidden] [ref=e313]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e314] [cursor=pointer]
            - region [ref=e317]:
              - generic [ref=e325]:
                - heading "Messages des organisateurs" [level=3] [ref=e326]
                - paragraph [ref=e327]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
              - list [ref=e328]:
                - listitem [ref=e329]:
                  - generic [ref=e331]:
                    - generic [ref=e332]: Application
                    - generic [ref=e334]:
                      - generic [aria-hidden] [ref=e335]: Activé
                      - switch "Application" [checked] [ref=e336] [cursor=pointer]
                - listitem [ref=e339]:
                  - generic [ref=e341]:
                    - generic [ref=e342]: SMS
                    - generic [ref=e344]:
                      - generic [aria-hidden] [ref=e345]: Activé
                      - switch "SMS" [checked] [ref=e346] [cursor=pointer]
                - listitem [ref=e349]:
                  - generic [ref=e351]:
                    - generic [ref=e352]:
                      - generic [ref=e353]: Email
                      - paragraph [ref=e354]: Adresse email non vérifiée
                    - generic [ref=e355]:
                      - generic [aria-hidden] [ref=e356]: Désactivé
                      - switch "Email" [disabled] [ref=e357]
                - listitem [ref=e360]:
                  - generic [ref=e362]:
                    - generic [ref=e363]: Notifications du téléphone
                    - generic [ref=e365]:
                      - generic [aria-hidden] [ref=e366]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e367] [cursor=pointer]
          - region [ref=e370]:
            - generic [ref=e376]:
              - heading "Toujours envoyées" [level=2] [ref=e377]
              - paragraph [ref=e378]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
            - list [ref=e379]:
              - listitem [ref=e380]: Codes de connexion
              - listitem [ref=e384]: Confirmations d’achat et reçus
              - listitem [ref=e388]: Billets transférés
              - listitem [ref=e392]: Annulations
              - listitem [ref=e396]: Remboursements
              - listitem [ref=e400]: Sécurité du compte
              - listitem [ref=e404]: Changements de date ou de lieu
              - listitem [ref=e408]: Suspension d’un événement
    - navigation "Navigation rapide":
      - generic [ref=e412]:
        - link "Accueil" [ref=e414] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e420] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e426] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e431] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e436]: "13"
          - generic [ref=e437]:
            - text: Notifications
            - generic [ref=e438]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e439] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e446]:
    - heading "Pied de page" [level=2] [ref=e447]
    - generic [ref=e448]:
      - generic [ref=e449]:
        - paragraph [ref=e450]: Event Village
        - paragraph [ref=e451]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e452]:
        - paragraph [ref=e453]: Sortir
        - list [ref=e454]:
          - listitem [ref=e455]:
            - link "Explorer les événements" [ref=e456] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e457]:
            - link "Aujourd’hui" [ref=e458] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e459]:
            - link "Ce week-end" [ref=e460] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e461]:
            - link "Événements gratuits" [ref=e462] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e463]:
        - paragraph [ref=e464]: Services
        - list [ref=e465]:
          - listitem [ref=e466]:
            - link "Billetterie" [ref=e467] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e468]:
            - link "Salles de fête" [ref=e469] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e470]:
            - link "Restaurants et tables" [ref=e471] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e472]:
        - paragraph [ref=e473]: Mon compte
        - list [ref=e474]:
          - listitem [ref=e475]:
            - link "Mes billets" [ref=e476] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e477]:
            - link "Mes commandes" [ref=e478] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e479]:
            - link "Notifications" [ref=e480] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e481]:
            - link "Mon profil" [ref=e482] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e483]:
        - paragraph [ref=e484]: Professionnels
        - list [ref=e485]:
          - listitem [ref=e486]:
            - link "Vendre mes billets" [ref=e487] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e488]:
            - link "Proposer ma salle ou mon restaurant" [ref=e489] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e490]:
        - paragraph [ref=e491]: Event Village
        - list [ref=e492]:
          - listitem [ref=e493]:
            - link "Aide et contact" [ref=e494] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e495]:
            - link "Conditions générales" [ref=e496] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e497]:
            - link "Confidentialité" [ref=e498] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e499]:
            - link "Mentions légales" [ref=e500] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e501]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e502]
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
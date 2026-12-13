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
              - generic [ref=e71]:
                - paragraph [ref=e72]: Refusées dans le navigateur
                - paragraph [ref=e73]: Vous avez bloqué les notifications pour Event Village. Pour les réactiver, ouvrez les réglages du site dans votre navigateur (icône à gauche de l’adresse), autorisez les notifications, puis revenez sur cette page.
            - paragraph [ref=e74]: "Si vous activez, votre navigateur vous demande d’abord l’autorisation. Vous recevrez sur cet appareil les messages d’Event Village : billets, paiements et remboursements, changements d’un événement, sécurité du compte, et les rappels facultatifs que vous avez acceptés. Le message passe par le service de notification de votre navigateur (Google, Apple, Microsoft ou Mozilla) ; vous pouvez l’arrêter ici à tout moment."
          - region [ref=e75]:
            - generic [ref=e76]:
              - heading "Vous choisissez" [level=2] [ref=e77]
              - paragraph [ref=e78]: Pour chaque sujet, activez ou coupez un canal. Un canal coupé n’envoie plus rien sur ce sujet ; vous gardez les autres.
            - status [ref=e79]:
              - generic [ref=e84]:
                - paragraph [ref=e85]: Emails non disponibles
                - generic [ref=e86]: Ajoutez et vérifiez une adresse email dans votre profil pour recevoir ces emails.
              - link "Ouvrir mon profil" [ref=e88] [cursor=pointer]:
                - /url: /profile
            - region [ref=e90]:
              - generic [ref=e97]:
                - heading "Rappels avant l’événement" [level=3] [ref=e98]
                - paragraph [ref=e99]: La veille et quelques heures avant le début d’un événement dont vous avez un billet (et, pour un contrôleur, la veille de chaque affectation).
              - list [ref=e100]:
                - listitem [ref=e101]:
                  - generic [ref=e103]:
                    - generic [ref=e104]: Application
                    - generic [ref=e106]:
                      - generic [aria-hidden] [ref=e107]: Activé
                      - switch "Application" [checked] [ref=e108] [cursor=pointer]
                - listitem [ref=e111]:
                  - generic [ref=e113]:
                    - generic [ref=e114]: SMS
                    - generic [ref=e116]:
                      - generic [aria-hidden] [ref=e117]: Désactivé
                      - switch "SMS" [ref=e118] [cursor=pointer]
                - listitem [ref=e121]:
                  - generic [ref=e123]:
                    - generic [ref=e124]:
                      - generic [ref=e125]: Email
                      - paragraph [ref=e126]: Adresse email non vérifiée
                    - generic [ref=e127]:
                      - generic [aria-hidden] [ref=e128]: Désactivé
                      - switch "Email" [disabled] [ref=e129]
                - listitem [ref=e132]:
                  - generic [ref=e134]:
                    - generic [ref=e135]: Notifications du téléphone
                    - generic [ref=e137]:
                      - generic [aria-hidden] [ref=e138]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e139] [cursor=pointer]
            - region [ref=e142]:
              - generic [ref=e147]:
                - heading "Rappels de mes favoris" [level=3] [ref=e148]
                - paragraph [ref=e149]: "Deux rappels au plus pour un événement mis en favori, si vous n’avez pas encore de billet : la veille au soir, et quand il reste peu de places. Jamais plus de deux par jour, rien la nuit."
              - list [ref=e150]:
                - listitem [ref=e151]:
                  - generic [ref=e153]:
                    - generic [ref=e154]: Cloche et notification du téléphone
                    - generic [ref=e156]:
                      - generic [aria-hidden] [ref=e157]: Activé
                      - switch "Cloche et notification du téléphone" [checked] [ref=e158] [cursor=pointer]
            - region [ref=e161]:
              - generic [ref=e169]:
                - heading "Reprise d’un événement" [level=3] [ref=e170]
                - paragraph [ref=e171]: Reprise d’un événement suspendu dont vous avez un billet. La suspension, elle, vous est toujours envoyée.
              - list [ref=e172]:
                - listitem [ref=e173]:
                  - generic [ref=e175]:
                    - generic [ref=e176]: Application
                    - generic [ref=e178]:
                      - generic [aria-hidden] [ref=e179]: Activé
                      - switch "Application" [checked] [ref=e180] [cursor=pointer]
                - listitem [ref=e183]:
                  - generic [ref=e185]:
                    - generic [ref=e186]: SMS
                    - generic [ref=e188]:
                      - generic [aria-hidden] [ref=e189]: Activé
                      - switch "SMS" [checked] [ref=e190] [cursor=pointer]
                - listitem [ref=e193]:
                  - generic [ref=e195]:
                    - generic [ref=e196]:
                      - generic [ref=e197]: Email
                      - paragraph [ref=e198]: Adresse email non vérifiée
                    - generic [ref=e199]:
                      - generic [aria-hidden] [ref=e200]: Désactivé
                      - switch "Email" [disabled] [ref=e201]
                - listitem [ref=e204]:
                  - generic [ref=e206]:
                    - generic [ref=e207]: Notifications du téléphone
                    - generic [ref=e209]:
                      - generic [aria-hidden] [ref=e210]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e211] [cursor=pointer]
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
                - listitem [ref=e236]:
                  - generic [ref=e238]:
                    - generic [ref=e239]: SMS
                    - generic [ref=e241]:
                      - generic [aria-hidden] [ref=e242]: Activé
                      - switch "SMS" [checked] [ref=e243] [cursor=pointer]
                - listitem [ref=e246]:
                  - generic [ref=e248]:
                    - generic [ref=e249]:
                      - generic [ref=e250]: Email
                      - paragraph [ref=e251]: Adresse email non vérifiée
                    - generic [ref=e252]:
                      - generic [aria-hidden] [ref=e253]: Désactivé
                      - switch "Email" [disabled] [ref=e254]
                - listitem [ref=e257]:
                  - generic [ref=e259]:
                    - generic [ref=e260]: Notifications du téléphone
                    - generic [ref=e262]:
                      - generic [aria-hidden] [ref=e263]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e264] [cursor=pointer]
            - region [ref=e267]:
              - generic [ref=e273]:
                - heading "Nouveautés d’Event Village" [level=3] [ref=e274]
                - paragraph [ref=e275]: Les nouveautés, les bons plans et les grands événements, aux heures d’envoi réglées par Event Village, jamais la nuit. Chaque message porte un lien pour arrêter en un clic.
              - list [ref=e276]:
                - listitem [ref=e277]:
                  - generic [ref=e279]:
                    - generic [ref=e280]: Application
                    - generic [ref=e282]:
                      - generic [aria-hidden] [ref=e283]: Activé
                      - switch "Application" [checked] [ref=e284] [cursor=pointer]
                - listitem [ref=e287]:
                  - generic [ref=e289]:
                    - generic [ref=e290]: SMS
                    - generic [ref=e292]:
                      - generic [aria-hidden] [ref=e293]: Activé
                      - switch "SMS" [checked] [ref=e294] [cursor=pointer]
                - listitem [ref=e297]:
                  - generic [ref=e299]:
                    - generic [ref=e300]:
                      - generic [ref=e301]: Email
                      - paragraph [ref=e302]: Adresse email non vérifiée
                    - generic [ref=e303]:
                      - generic [aria-hidden] [ref=e304]: Désactivé
                      - switch "Email" [disabled] [ref=e305]
                - listitem [ref=e308]:
                  - generic [ref=e310]:
                    - generic [ref=e311]: Notifications du téléphone
                    - generic [ref=e313]:
                      - generic [aria-hidden] [ref=e314]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e315] [cursor=pointer]
            - region [ref=e318]:
              - generic [ref=e326]:
                - heading "Messages des organisateurs" [level=3] [ref=e327]
                - paragraph [ref=e328]: Les nouvelles des organisateurs chez qui vous avez acheté ces 12 derniers mois, au plus une fois par semaine chacun. Ils ne voient jamais vos coordonnées.
              - list [ref=e329]:
                - listitem [ref=e330]:
                  - generic [ref=e332]:
                    - generic [ref=e333]: Application
                    - generic [ref=e335]:
                      - generic [aria-hidden] [ref=e336]: Activé
                      - switch "Application" [checked] [ref=e337] [cursor=pointer]
                - listitem [ref=e340]:
                  - generic [ref=e342]:
                    - generic [ref=e343]: SMS
                    - generic [ref=e345]:
                      - generic [aria-hidden] [ref=e346]: Activé
                      - switch "SMS" [checked] [ref=e347] [cursor=pointer]
                - listitem [ref=e350]:
                  - generic [ref=e352]:
                    - generic [ref=e353]:
                      - generic [ref=e354]: Email
                      - paragraph [ref=e355]: Adresse email non vérifiée
                    - generic [ref=e356]:
                      - generic [aria-hidden] [ref=e357]: Désactivé
                      - switch "Email" [disabled] [ref=e358]
                - listitem [ref=e361]:
                  - generic [ref=e363]:
                    - generic [ref=e364]: Notifications du téléphone
                    - generic [ref=e366]:
                      - generic [aria-hidden] [ref=e367]: Activé
                      - switch "Notifications du téléphone" [checked] [ref=e368] [cursor=pointer]
          - region [ref=e371]:
            - generic [ref=e377]:
              - heading "Toujours envoyées" [level=2] [ref=e378]
              - paragraph [ref=e379]: "Ces messages protègent votre compte, votre argent et vos billets : ils ne se désactivent pas."
            - list [ref=e380]:
              - listitem [ref=e381]: Codes de connexion
              - listitem [ref=e385]: Confirmations d’achat et reçus
              - listitem [ref=e389]: Billets transférés
              - listitem [ref=e393]: Annulations
              - listitem [ref=e397]: Remboursements
              - listitem [ref=e401]: Sécurité du compte
              - listitem [ref=e405]: Changements de date ou de lieu
              - listitem [ref=e409]: Suspension d’un événement
    - navigation "Navigation rapide":
      - generic [ref=e413]:
        - link "Accueil" [ref=e415] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e421] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e427] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e432] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e437]: "13"
          - generic [ref=e438]:
            - text: Notifications
            - generic [ref=e439]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e440] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e447]:
    - heading "Pied de page" [level=2] [ref=e448]
    - generic [ref=e449]:
      - generic [ref=e450]:
        - paragraph [ref=e451]: Event Village
        - paragraph [ref=e452]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e453]:
        - paragraph [ref=e454]: Sortir
        - list [ref=e455]:
          - listitem [ref=e456]:
            - link "Explorer les événements" [ref=e457] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e458]:
            - link "Aujourd’hui" [ref=e459] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e460]:
            - link "Ce week-end" [ref=e461] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e462]:
            - link "Événements gratuits" [ref=e463] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e464]:
        - paragraph [ref=e465]: Services
        - list [ref=e466]:
          - listitem [ref=e467]:
            - link "Billetterie" [ref=e468] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e469]:
            - link "Salles de fête" [ref=e470] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e471]:
            - link "Restaurants et tables" [ref=e472] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e473]:
        - paragraph [ref=e474]: Mon compte
        - list [ref=e475]:
          - listitem [ref=e476]:
            - link "Mes billets" [ref=e477] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e478]:
            - link "Mes commandes" [ref=e479] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e480]:
            - link "Notifications" [ref=e481] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e482]:
            - link "Mon profil" [ref=e483] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e484]:
        - paragraph [ref=e485]: Professionnels
        - list [ref=e486]:
          - listitem [ref=e487]:
            - link "Vendre mes billets" [ref=e488] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e489]:
            - link "Proposer ma salle ou mon restaurant" [ref=e490] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e491]:
        - paragraph [ref=e492]: Event Village
        - list [ref=e493]:
          - listitem [ref=e494]:
            - link "Aide et contact" [ref=e495] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e496]:
            - link "Conditions générales" [ref=e497] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e498]:
            - link "Confidentialité" [ref=e499] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e500]:
            - link "Mentions légales" [ref=e501] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e502]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e503]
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
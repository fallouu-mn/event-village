# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · client >> portefeuille-retrait-retarde — Portefeuille du client : retrait retardé (badge « Retardé » ; réponse imposée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de portefeuille-retrait-retarde__mobile__clair.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 cible(s) < 44 px : button « 50 » 42×44",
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
          - button "Basculer le thème" [ref=e21] [cursor=pointer]
          - link "Mon profil (Fatou Mbaye)" [ref=e25] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e26]: FM
      - main [ref=e28]:
        - generic [ref=e30]:
          - generic [ref=e33]:
            - heading "Portefeuille de parrainage" [level=1] [ref=e34]
            - paragraph [ref=e35]: Vos commissions de parrainage deviennent disponibles après leur délai de validation ; retirez-les par Wave ou Orange Money.
          - region [ref=e36]:
            - heading "Soldes" [level=2] [ref=e37]
            - generic [ref=e38]:
              - generic [ref=e39]:
                - generic [ref=e40]: Disponible au retrait
                - generic [ref=e41]: Client standard
              - paragraph [ref=e45]: 4 000 F CFA
              - paragraph [ref=e46]: Commissions validées, retirables dès maintenant.
            - generic [ref=e47]:
              - generic [ref=e48]:
                - paragraph [ref=e49]: En attente
                - paragraph [ref=e53]: 0 F CFA
                - paragraph [ref=e54]: Chaque commission devient disponible après son délai de validation.
              - generic [ref=e55]:
                - paragraph [ref=e56]: Retraits en cours
                - paragraph [ref=e60]: 6 000 F CFA
                - paragraph [ref=e61]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=e62]:
                - paragraph [ref=e63]: À compenser
                - paragraph [ref=e67]: 0 F CFA
                - paragraph [ref=e68]: Aucune somme à compenser.
          - region [ref=e69]:
            - generic [ref=e70]:
              - heading "Retirer mes commissions" [level=2] [ref=e71]
              - paragraph [ref=e75]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=e76]:
              - listitem [ref=e77]:
                - generic [aria-hidden] [ref=e78]: "1"
                - generic [ref=e79]: Demande
              - listitem [ref=e81]:
                - generic [aria-hidden] [ref=e82]: "2"
                - generic [ref=e83]: Code SMS
              - listitem [ref=e85]:
                - generic [aria-hidden] [ref=e86]: "3"
                - generic [ref=e87]: Suivi
            - generic [ref=e88]:
              - group "Recevoir sur" [ref=e89]:
                - generic [ref=e90]: Recevoir sur *
                - generic [ref=e91]:
                  - generic [ref=e92] [cursor=pointer]:
                    - radio "Wave" [ref=e93]
                    - generic [ref=e94]: Wave
                  - generic [ref=e97] [cursor=pointer]:
                    - radio "Orange Money" [ref=e98]
                    - generic [ref=e99]: Orange Money
              - generic [ref=e102]:
                - generic [ref=e103]: Numéro Mobile Money qui reçoit le retrait *
                - textbox "Numéro Mobile Money qui reçoit le retrait" [ref=e104]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 05
                - paragraph [ref=e105]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=e106]:
                - generic [ref=e107]: Montant à retirer (F CFA) *
                - textbox "Montant à retirer (F CFA)" [ref=e108]:
                  - /placeholder: "Ex : 10000"
                - paragraph [ref=e109]: "Disponible : 4 000 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=e110]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Recevoir le code de confirmation" [ref=e111] [cursor=pointer]
          - region [ref=e117]:
            - generic [ref=e124]:
              - heading "Inviter et gagner" [level=2] [ref=e125]
              - paragraph [ref=e126]: "Invitez vos proches et les prestataires que vous connaissez : vous touchez une commission sur leurs achats ou leurs ventes en ligne."
            - generic [ref=e127]:
              - generic [ref=e128]:
                - generic [ref=e129]:
                  - button "Inviter un client" [ref=e134] [cursor=pointer]
                  - paragraph [ref=e143]: 5 % de la part d’Event Village sur ses achats en ligne, pendant 12 mois.
                  - button "Copier le lien pour inviter un client" [ref=e144] [cursor=pointer]: Copier le lien
                - generic [ref=e148]:
                  - button "Inviter un prestataire" [ref=e155] [cursor=pointer]
                  - paragraph [ref=e164]: 7 % de la part d’Event Village sur ses ventes en ligne, pendant 24 mois.
                  - button "Copier le lien pour inviter un prestataire" [ref=e165] [cursor=pointer]: Copier le lien
              - paragraph [ref=e169]: Les personnes invitées par vos filleuls vous rapportent aussi une petite commission. Les taux sont fixés le jour où chaque filleul s’inscrit et ne changent plus ensuite.
              - generic [ref=e170]:
                - heading "Combien rapporte un prestataire ?" [level=3] [ref=e174]
                - group "Billets vendus" [ref=e175]:
                  - generic [ref=e177]:
                    - button "50" [ref=e178] [cursor=pointer]
                    - button "100" [pressed] [ref=e179] [cursor=pointer]
                    - button "500" [ref=e180] [cursor=pointer]
                - group "Prix du billet" [ref=e181]:
                  - generic [ref=e183]:
                    - button "2 000 F CFA" [ref=e184] [cursor=pointer]
                    - button "5 000 F CFA" [pressed] [ref=e185] [cursor=pointer]
                    - button "10 000 F CFA" [ref=e186] [cursor=pointer]
                    - button "20 000 F CFA" [ref=e187] [cursor=pointer]
                - paragraph [ref=e188]:
                  - text: Si votre prestataire vend 100 billets à 5 000 F CFA, vous gagnez environ
                  - strong [ref=e189]: 1 199 F CFA
                  - text: .
                - paragraph [ref=e190]: "Estimation avec les frais d’aujourd’hui : votre commission (7 %) porte sur la part d’Event Village, pas sur le prix du billet."
              - generic [ref=e191]:
                - generic [ref=e192]:
                  - heading "Clients invités (0)" [level=3] [ref=e193]:
                    - text: Clients invités
                    - generic [ref=e194]: (0)
                  - paragraph [ref=e195]: Aucun client invité pour l’instant.
                - generic [ref=e196]:
                  - heading "Prestataires invités (0)" [level=3] [ref=e197]:
                    - text: Prestataires invités
                    - generic [ref=e198]: (0)
                  - paragraph [ref=e199]: Aucun prestataire invité pour l’instant.
          - region [ref=e200]:
            - heading "Mes retraits" [level=2] [ref=e201]
            - list [ref=e202]:
              - listitem [ref=e203]:
                - generic [ref=e204]:
                  - generic [ref=e205]:
                    - generic [ref=e206]: Retardé
                    - generic [ref=e208]:
                      - text: Wave
                      - generic [ref=e209]: · 77*****67
                  - paragraph [ref=e210]: Demandé le dim. 29 nov. 2026 à 02:59
                  - paragraph [ref=e211]: "Retardé : l’équipe Event Village s’en occupe."
                - generic [ref=e212]:
                  - paragraph [ref=e213]: 6 000 F CFA
                  - paragraph [ref=e214]: "Montant envoyé : 5 940 F CFA · frais : 60 F CFA"
          - region [ref=e215]:
            - heading "Historique du compte" [level=2] [ref=e216]
            - generic [ref=e217]:
              - heading "Aucune opération" [level=3] [ref=e223]
              - paragraph [ref=e224]: "Partagez votre lien : les commissions de vos filleuls apparaîtront ici."
    - navigation "Navigation rapide":
      - generic [ref=e225]:
        - link "Accueil" [ref=e227] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e233] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e239] [cursor=pointer]:
          - /url: /tickets
        - link "Avis (nouvelles notifications)" [ref=e244] [cursor=pointer]:
          - /url: /notifications
          - generic [ref=e250]:
            - text: Avis
            - generic [ref=e251]: (nouvelles notifications)
        - link "Portefeuille" [ref=e252] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e258]
```

# Test source

```ts
  258 |                     await route.fulfill({ status: stub.status, contentType: 'application/json; charset=utf-8', body: JSON.stringify(stub.body) });
  259 |                 });
  260 |             }
  261 |             for (const hold of screen.holdRequests ?? []) {
  262 |                 record.notes.push(`requête retenue (jamais servie) : ${hold.method ?? 'toute méthode'} ${hold.url}`);
  263 |                 await page.route(hold.url, async (route) => {
  264 |                     if (!methodMatches(hold.method, route.request().method())) {
  265 |                         await route.fallback();
  266 |                         return;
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
  291 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  292 |             record.status = response ? response.status() : null;
  293 |             if (screen.expectStatus !== undefined) {
  294 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  295 |             }
  296 |             if (screen.offline === 'after-load') {
  297 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  298 |                 guard.freeze();
  299 |                 await context.setOffline(true);
  300 |             }
  301 |             const sc = { page, context, guard, ids: demo };
  302 |             if (screen.ready) await screen.ready(sc);
  303 |             await settle(page, guard, record.notes);
  304 |             if (screen.actions) {
  305 |                 await screen.actions(sc);
  306 |                 await settle(page, guard, record.notes);
  307 |             }
  308 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  309 |                 const problem = await markAllOnOneLine(page);
  310 |                 if (problem) record.blocking.push(problem);
  311 |             }
  312 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  313 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  314 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  315 |             // de l'écran (barre d'achat sur page défilée…).
  316 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  317 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  318 |             record.themeLu = await readTheme(page);
  319 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  320 |             if (themeIssue) record.blocking.push(themeIssue);
  321 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  322 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  323 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  324 |             record.blocking.push(...checks.blocking);
  325 |             record.warnings.push(...checks.warnings);
  326 |             record.axeDetails = checks.axeDetails;
  327 |             record.smallTextDetails = checks.smallTextDetails;
  328 |             record.metrics = checks.metrics;
  329 |             const shot = await capture(page, screen, file);
  330 |             record.captured = true;
  331 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  332 |         } catch (err) {
  333 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  334 |             if (!record.captured && !page.isClosed()) {
  335 |                 await capture(page, screen, file).then(
  336 |                     async (shot) => {
  337 |                         record.captured = true;
  338 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  339 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  340 |                     },
  341 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  342 |                 );
  343 |             }
  344 |             throw err;
  345 |         } finally {
  346 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  347 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  348 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  349 |                 console.log(`[hydratation] sonde · ${file}
  350 | ${report}`);
  351 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  352 |             }
  353 |             record.blocking.push(...guard.blockingIssues());
  354 |             record.warnings.push(...guard.nonBlockingIssues());
  355 |             record.durationMs = Date.now() - started;
  356 |             writeCaptureRecord(record);
  357 |         }
> 358 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de portefeuille-retrait-retarde__mobile__clair.png
  359 |     });
  360 | }
  361 | 
  362 | for (const theme of THEMES) {
  363 |     for (const role of ROLE_ORDER) {
  364 |         const screens = SCREENS.filter((s) => s.role === role);
  365 |         if (screens.length === 0) continue;
  366 |         test.describe(`${theme.key} · ${role}`, () => {
  367 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  368 | 
  369 |             for (const screen of screens) {
  370 |                 if (screen.serviceWorkers === 'allow') {
  371 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  372 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  373 |                         test.use({ serviceWorkers: 'allow' });
  374 |                         defineCapture(screen, theme, role);
  375 |                     });
  376 |                 } else {
  377 |                     defineCapture(screen, theme, role);
  378 |                 }
  379 |             }
  380 |         });
  381 |     }
  382 | }
  383 | 
```
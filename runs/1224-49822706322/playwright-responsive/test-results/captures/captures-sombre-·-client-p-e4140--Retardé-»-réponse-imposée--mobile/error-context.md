# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> portefeuille-retrait-retarde — Portefeuille du client : retrait retardé (badge « Retardé » ; réponse imposée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de portefeuille-retrait-retarde__mobile__sombre.png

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
          - generic [ref=e47]:
            - heading "Portefeuille de parrainage" [level=1] [ref=e48]
            - paragraph [ref=e49]: Vos commissions de parrainage deviennent disponibles après leur délai de validation ; retirez-les par Wave ou Orange Money.
          - region [ref=e50]:
            - heading "Soldes" [level=2] [ref=e51]
            - generic [ref=e52]:
              - generic [ref=e53]:
                - generic [ref=e54]: Disponible au retrait
                - generic [ref=e55]: Client standard
              - paragraph [ref=e59]: 4 000 F CFA
              - paragraph [ref=e60]: Commissions validées, retirables dès maintenant.
            - generic [ref=e61]:
              - generic [ref=e62]:
                - paragraph [ref=e63]: En attente
                - paragraph [ref=e67]: 0 F CFA
                - paragraph [ref=e68]: Chaque commission devient disponible après son délai de validation.
              - generic [ref=e69]:
                - paragraph [ref=e70]: Retraits en cours
                - paragraph [ref=e74]: 6 000 F CFA
                - paragraph [ref=e75]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=e76]:
                - paragraph [ref=e77]: À compenser
                - paragraph [ref=e81]: 0 F CFA
                - paragraph [ref=e82]: Aucune somme à compenser.
          - region [ref=e83]:
            - generic [ref=e84]:
              - heading "Retirer mes commissions" [level=2] [ref=e85]
              - paragraph [ref=e89]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=e90]:
              - listitem [ref=e91]:
                - generic [aria-hidden] [ref=e92]: "1"
                - generic [ref=e93]: Demande
              - listitem [ref=e95]:
                - generic [aria-hidden] [ref=e96]: "2"
                - generic [ref=e97]: Code SMS
              - listitem [ref=e99]:
                - generic [aria-hidden] [ref=e100]: "3"
                - generic [ref=e101]: Suivi
            - generic [ref=e102]:
              - group "Recevoir sur" [ref=e103]:
                - generic [ref=e104]: Recevoir sur *
                - generic [ref=e105]:
                  - generic [ref=e106] [cursor=pointer]:
                    - radio "Wave" [ref=e107]
                    - generic [ref=e108]: Wave
                  - generic [ref=e111] [cursor=pointer]:
                    - radio "Orange Money" [ref=e112]
                    - generic [ref=e113]: Orange Money
              - generic [ref=e116]:
                - generic [ref=e117]: Numéro Mobile Money qui reçoit le retrait *
                - textbox "Numéro Mobile Money qui reçoit le retrait" [ref=e118]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 05
                - paragraph [ref=e119]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte — pas au numéro qui reçoit le retrait.
              - generic [ref=e120]:
                - generic [ref=e121]: Montant à retirer (F CFA) *
                - textbox "Montant à retirer (F CFA)" [ref=e122]:
                  - /placeholder: "Ex : 10000"
                - paragraph [ref=e123]: "Disponible : 4 000 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=e124]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Recevoir le code de confirmation" [ref=e125] [cursor=pointer]
          - region [ref=e131]:
            - generic [ref=e138]:
              - heading "Inviter et gagner" [level=2] [ref=e139]
              - paragraph [ref=e140]: "Invitez vos proches et les prestataires que vous connaissez : vous touchez une commission sur leurs achats ou leurs ventes en ligne."
            - generic [ref=e141]:
              - generic [ref=e142]:
                - generic [ref=e143]:
                  - button "Inviter un client" [ref=e148] [cursor=pointer]
                  - paragraph [ref=e157]: 5 % de la part d’Event Village sur ses achats en ligne, pendant 12 mois.
                  - button "Copier le lien pour inviter un client" [ref=e158] [cursor=pointer]: Copier le lien
                - generic [ref=e162]:
                  - button "Inviter un prestataire" [ref=e169] [cursor=pointer]
                  - paragraph [ref=e178]: 7 % de la part d’Event Village sur ses ventes en ligne, pendant 24 mois.
                  - button "Copier le lien pour inviter un prestataire" [ref=e179] [cursor=pointer]: Copier le lien
              - paragraph [ref=e183]: Les personnes invitées par vos filleuls vous rapportent aussi une petite commission. Les taux sont fixés le jour où chaque filleul s’inscrit et ne changent plus ensuite.
              - generic [ref=e184]:
                - heading "Combien rapporte un prestataire ?" [level=3] [ref=e188]
                - group "Billets vendus" [ref=e189]:
                  - generic [ref=e191]:
                    - button "50" [ref=e192] [cursor=pointer]
                    - button "100" [pressed] [ref=e193] [cursor=pointer]
                    - button "500" [ref=e194] [cursor=pointer]
                - group "Prix du billet" [ref=e195]:
                  - generic [ref=e197]:
                    - button "2 000 F CFA" [ref=e198] [cursor=pointer]
                    - button "5 000 F CFA" [pressed] [ref=e199] [cursor=pointer]
                    - button "10 000 F CFA" [ref=e200] [cursor=pointer]
                    - button "20 000 F CFA" [ref=e201] [cursor=pointer]
                - paragraph [ref=e202]:
                  - text: Si votre prestataire vend 100 billets à 5 000 F CFA, vous gagnez environ
                  - strong [ref=e203]: 1 199 F CFA
                  - text: .
                - paragraph [ref=e204]: "Estimation avec les frais d’aujourd’hui : votre commission (7 %) porte sur la part d’Event Village, pas sur le prix du billet."
              - generic [ref=e205]:
                - generic [ref=e206]:
                  - heading "Clients invités (1)" [level=3] [ref=e207]:
                    - text: Clients invités
                    - generic [ref=e208]: (1)
                  - list [ref=e209]:
                    - listitem [ref=e210]:
                      - generic [ref=e211]:
                        - generic [aria-hidden] [ref=e212]: A
                        - generic [ref=e213]:
                          - generic [ref=e214]: Awa S.
                          - generic [ref=e215]: Depuis le 16/12/2026 · 5 % pendant 12 mois
                - generic [ref=e216]:
                  - heading "Prestataires invités (1)" [level=3] [ref=e217]:
                    - text: Prestataires invités
                    - generic [ref=e218]: (1)
                  - list [ref=e219]:
                    - listitem [ref=e220]:
                      - generic [ref=e221]:
                        - generic [aria-hidden] [ref=e222]: A
                        - generic [ref=e223]:
                          - generic [ref=e224]: Awa S.
                          - generic [ref=e225]: Depuis le 16/12/2026 · 7 % pendant 24 mois
                      - generic [ref=e226]: Dossier en vérification
          - region [ref=e228]:
            - heading "Mes retraits" [level=2] [ref=e229]
            - list [ref=e230]:
              - listitem [ref=e231]:
                - generic [ref=e232]:
                  - generic [ref=e233]:
                    - generic [ref=e234]: Retardé
                    - generic [ref=e236]:
                      - text: Wave
                      - generic [ref=e237]: · 77*****67
                  - paragraph [ref=e238]: Demandé le mer. 16 déc. 2026 à 13:12
                  - paragraph [ref=e239]: "Retardé : l’équipe Event Village s’en occupe."
                - generic [ref=e240]:
                  - paragraph [ref=e241]: 6 000 F CFA
                  - paragraph [ref=e242]: "Montant que vous recevrez : 5 940 F CFA · frais : 60 F CFA"
          - region [ref=e243]:
            - heading "Historique du compte" [level=2] [ref=e244]
            - generic [ref=e245]:
              - heading "Aucune opération" [level=3] [ref=e251]
              - paragraph [ref=e252]: "Partagez votre lien : les commissions de vos filleuls apparaîtront ici."
    - navigation "Navigation rapide":
      - generic [ref=e253]:
        - link "Accueil" [ref=e254] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e259] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e264] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e268] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e272] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e278]:
    - heading "Pied de page" [level=2] [ref=e279]
    - navigation "Aide" [ref=e281]:
      - list [ref=e282]:
        - listitem [ref=e283]:
          - link "Aide" [ref=e284] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e286]:
          - link "Conditions" [ref=e287] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e288]:
          - link "Confidentialité" [ref=e289] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e290]:
          - link "Mentions légales" [ref=e291] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e292]:
      - generic [ref=e293]: © Event Village 2026
  - alert [ref=e294]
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
      |                                                                   ^ Error: contrôles bloquants de portefeuille-retrait-retarde__mobile__sombre.png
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
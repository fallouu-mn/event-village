# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> portefeuille-retrait-retarde — Portefeuille du client : retrait retardé (badge « Retardé » ; réponse imposée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de portefeuille-retrait-retarde__ordinateur__sombre.png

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
        - generic [ref=e51]:
          - heading "Portefeuille de parrainage" [level=1] [ref=e52]
          - paragraph [ref=e53]: Vos commissions de parrainage deviennent disponibles après leur délai de validation ; retirez-les par Wave ou Orange Money.
        - region [ref=e54]:
          - heading "Soldes" [level=2] [ref=e55]
          - generic [ref=e56]:
            - generic [ref=e57]:
              - generic [ref=e58]: Disponible au retrait
              - generic [ref=e59]: Client standard
            - paragraph [ref=e63]: 4 000 F CFA
            - paragraph [ref=e64]: Commissions validées, retirables dès maintenant.
          - generic [ref=e65]:
            - generic [ref=e66]:
              - paragraph [ref=e67]: En attente
              - paragraph [ref=e71]: 0 F CFA
              - paragraph [ref=e72]: Chaque commission devient disponible après son délai de validation.
            - generic [ref=e73]:
              - paragraph [ref=e74]: Retraits en cours
              - paragraph [ref=e78]: 6 000 F CFA
              - paragraph [ref=e79]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
            - generic [ref=e80]:
              - paragraph [ref=e81]: À compenser
              - paragraph [ref=e85]: 0 F CFA
              - paragraph [ref=e86]: Aucune somme à compenser.
        - region [ref=e87]:
          - generic [ref=e88]:
            - heading "Retirer mes commissions" [level=2] [ref=e89]
            - paragraph [ref=e93]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
          - list "Étapes du retrait" [ref=e94]:
            - listitem [ref=e95]:
              - generic [aria-hidden] [ref=e96]: "1"
              - generic [ref=e97]: Demande
            - listitem [ref=e99]:
              - generic [aria-hidden] [ref=e100]: "2"
              - generic [ref=e101]: Code SMS
            - listitem [ref=e103]:
              - generic [aria-hidden] [ref=e104]: "3"
              - generic [ref=e105]: Suivi
          - generic [ref=e106]:
            - group "Recevoir sur" [ref=e107]:
              - generic [ref=e108]: Recevoir sur *
              - generic [ref=e109]:
                - generic [ref=e110] [cursor=pointer]:
                  - radio "Wave" [ref=e111]
                  - generic [ref=e112]: Wave
                - generic [ref=e115] [cursor=pointer]:
                  - radio "Orange Money" [ref=e116]
                  - generic [ref=e117]: Orange Money
            - generic [ref=e120]:
              - generic [ref=e121]: Numéro Mobile Money qui reçoit le retrait *
              - textbox "Numéro Mobile Money qui reçoit le retrait" [ref=e122]:
                - /placeholder: 77 123 45 67
                - text: 70 000 01 05
              - paragraph [ref=e123]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte — pas au numéro qui reçoit le retrait.
            - generic [ref=e124]:
              - generic [ref=e125]: Montant à retirer (F CFA) *
              - textbox "Montant à retirer (F CFA)" [ref=e126]:
                - /placeholder: "Ex : 10000"
              - paragraph [ref=e127]: "Disponible : 4 000 F CFA. Les frais sont déduits du montant versé."
            - paragraph [ref=e128]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
            - button "Recevoir le code de confirmation" [ref=e129] [cursor=pointer]
        - region [ref=e135]:
          - generic [ref=e142]:
            - heading "Inviter et gagner" [level=2] [ref=e143]
            - paragraph [ref=e144]: "Invitez vos proches et les prestataires que vous connaissez : vous touchez une commission sur leurs achats ou leurs ventes en ligne."
          - generic [ref=e145]:
            - generic [ref=e146]:
              - generic [ref=e147]:
                - button "Inviter un client" [ref=e152] [cursor=pointer]
                - paragraph [ref=e161]: 5 % de la part d’Event Village sur ses achats en ligne, pendant 12 mois.
                - button "Copier le lien pour inviter un client" [ref=e162] [cursor=pointer]: Copier le lien
              - generic [ref=e166]:
                - button "Inviter un prestataire" [ref=e173] [cursor=pointer]
                - paragraph [ref=e182]: 7 % de la part d’Event Village sur ses ventes en ligne, pendant 24 mois.
                - button "Copier le lien pour inviter un prestataire" [ref=e183] [cursor=pointer]: Copier le lien
            - paragraph [ref=e187]: Les personnes invitées par vos filleuls vous rapportent aussi une petite commission. Les taux sont fixés le jour où chaque filleul s’inscrit et ne changent plus ensuite.
            - generic [ref=e188]:
              - heading "Combien rapporte un prestataire ?" [level=3] [ref=e192]
              - group "Billets vendus" [ref=e193]:
                - generic [ref=e195]:
                  - button "50" [ref=e196] [cursor=pointer]
                  - button "100" [pressed] [ref=e197] [cursor=pointer]
                  - button "500" [ref=e198] [cursor=pointer]
              - group "Prix du billet" [ref=e199]:
                - generic [ref=e201]:
                  - button "2 000 F CFA" [ref=e202] [cursor=pointer]
                  - button "5 000 F CFA" [pressed] [ref=e203] [cursor=pointer]
                  - button "10 000 F CFA" [ref=e204] [cursor=pointer]
                  - button "20 000 F CFA" [ref=e205] [cursor=pointer]
              - paragraph [ref=e206]:
                - text: Si votre prestataire vend 100 billets à 5 000 F CFA, vous gagnez environ
                - strong [ref=e207]: 1 199 F CFA
                - text: .
              - paragraph [ref=e208]: "Estimation avec les frais d’aujourd’hui : votre commission (7 %) porte sur la part d’Event Village, pas sur le prix du billet."
            - generic [ref=e209]:
              - generic [ref=e210]:
                - heading "Clients invités (1)" [level=3] [ref=e211]:
                  - text: Clients invités
                  - generic [ref=e212]: (1)
                - list [ref=e213]:
                  - listitem [ref=e214]:
                    - generic [ref=e215]:
                      - generic [aria-hidden] [ref=e216]: A
                      - generic [ref=e217]:
                        - generic [ref=e218]: Awa S.
                        - generic [ref=e219]: Depuis le 16/12/2026 · 5 % pendant 12 mois
              - generic [ref=e220]:
                - heading "Prestataires invités (1)" [level=3] [ref=e221]:
                  - text: Prestataires invités
                  - generic [ref=e222]: (1)
                - list [ref=e223]:
                  - listitem [ref=e224]:
                    - generic [ref=e225]:
                      - generic [aria-hidden] [ref=e226]: A
                      - generic [ref=e227]:
                        - generic [ref=e228]: Awa S.
                        - generic [ref=e229]: Depuis le 16/12/2026 · 7 % pendant 24 mois
                    - generic [ref=e230]: Dossier en vérification
        - region [ref=e232]:
          - heading "Mes retraits" [level=2] [ref=e233]
          - list [ref=e234]:
            - listitem [ref=e235]:
              - generic [ref=e236]:
                - generic [ref=e237]:
                  - generic [ref=e238]: Retardé
                  - generic [ref=e240]:
                    - text: Wave
                    - generic [ref=e241]: · 77*****67
                - paragraph [ref=e242]: Demandé le mer. 16 déc. 2026 à 13:21
                - paragraph [ref=e243]: "Retardé : l’équipe Event Village s’en occupe."
              - generic [ref=e244]:
                - paragraph [ref=e245]: 6 000 F CFA
                - paragraph [ref=e246]: "Montant que vous recevrez : 5 940 F CFA · frais : 60 F CFA"
        - region [ref=e247]:
          - heading "Historique du compte" [level=2] [ref=e248]
          - generic [ref=e249]:
            - heading "Aucune opération" [level=3] [ref=e255]
            - paragraph [ref=e256]: "Partagez votre lien : les commissions de vos filleuls apparaîtront ici."
  - contentinfo [ref=e258]:
    - heading "Pied de page" [level=2] [ref=e259]
    - generic [ref=e260]:
      - generic [ref=e261]:
        - paragraph [ref=e262]: Event Village
        - paragraph [ref=e263]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e264]:
        - paragraph [ref=e265]: Sortir
        - list [ref=e266]:
          - listitem [ref=e267]:
            - link "Explorer" [ref=e268] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e269]:
            - link "Ce week-end" [ref=e270] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e271]:
            - link "Gratuits" [ref=e272] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e273]:
        - paragraph [ref=e274]: Réserver
        - list [ref=e275]:
          - listitem [ref=e276]:
            - link "Salles de fête" [ref=e277] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e278]:
            - link "Restaurants et tables" [ref=e279] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e280]:
        - paragraph [ref=e281]: Professionnels
        - list [ref=e282]:
          - listitem [ref=e283]:
            - link "Vendre mes billets" [ref=e284] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e285]:
            - link "Proposer ma salle" [ref=e286] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e287]:
        - paragraph [ref=e288]: Aide
        - list [ref=e289]:
          - listitem [ref=e290]:
            - link "Aide et contact" [ref=e291] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e293]:
            - link "Conditions" [ref=e294] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e295]:
            - link "Confidentialité" [ref=e296] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e297]:
            - link "Mentions légales" [ref=e298] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e299]:
      - generic [ref=e300]: © Event Village 2026
  - alert [ref=e301]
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
      |                                                                   ^ Error: contrôles bloquants de portefeuille-retrait-retarde__ordinateur__sombre.png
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
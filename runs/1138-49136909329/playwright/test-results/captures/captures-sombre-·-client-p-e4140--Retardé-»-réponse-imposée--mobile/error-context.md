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
          - generic [ref=e37]:
            - heading "Portefeuille de parrainage" [level=1] [ref=e38]
            - paragraph [ref=e39]: Vos commissions de parrainage deviennent disponibles après leur délai de validation ; retirez-les par Wave ou Orange Money.
          - region [ref=e40]:
            - heading "Soldes" [level=2] [ref=e41]
            - generic [ref=e42]:
              - generic [ref=e43]:
                - generic [ref=e44]: Disponible au retrait
                - generic [ref=e45]: Client standard
              - paragraph [ref=e49]: 4 000 F CFA
              - paragraph [ref=e50]: Commissions validées, retirables dès maintenant.
            - generic [ref=e51]:
              - generic [ref=e52]:
                - paragraph [ref=e53]: En attente
                - paragraph [ref=e57]: 0 F CFA
                - paragraph [ref=e58]: Chaque commission devient disponible après son délai de validation.
              - generic [ref=e59]:
                - paragraph [ref=e60]: Retraits en cours
                - paragraph [ref=e64]: 6 000 F CFA
                - paragraph [ref=e65]: Montant réservé sur votre solde, frais compris, pendant l’envoi vers Wave ou Orange Money.
              - generic [ref=e66]:
                - paragraph [ref=e67]: À compenser
                - paragraph [ref=e71]: 0 F CFA
                - paragraph [ref=e72]: Aucune somme à compenser.
          - region [ref=e73]:
            - generic [ref=e74]:
              - heading "Retirer mes commissions" [level=2] [ref=e75]
              - paragraph [ref=e79]: Wave ou Orange Money. Le minimum, les frais et le montant que vous recevrez sont affichés avant l’envoi du code.
            - list "Étapes du retrait" [ref=e80]:
              - listitem [ref=e81]:
                - generic [aria-hidden] [ref=e82]: "1"
                - generic [ref=e83]: Demande
              - listitem [ref=e85]:
                - generic [aria-hidden] [ref=e86]: "2"
                - generic [ref=e87]: Code SMS
              - listitem [ref=e89]:
                - generic [aria-hidden] [ref=e90]: "3"
                - generic [ref=e91]: Suivi
            - generic [ref=e92]:
              - group "Recevoir sur" [ref=e93]:
                - generic [ref=e94]: Recevoir sur *
                - generic [ref=e95]:
                  - generic [ref=e96] [cursor=pointer]:
                    - radio "Wave" [ref=e97]
                    - generic [ref=e98]: Wave
                  - generic [ref=e101] [cursor=pointer]:
                    - radio "Orange Money" [ref=e102]
                    - generic [ref=e103]: Orange Money
              - generic [ref=e106]:
                - generic [ref=e107]: Numéro Mobile Money qui reçoit le retrait *
                - textbox "Numéro Mobile Money qui reçoit le retrait" [ref=e108]:
                  - /placeholder: 77 123 45 67
                  - text: 70 000 01 05
                - paragraph [ref=e109]: Mobile sénégalais de 9 chiffres. Le code de confirmation part au numéro de votre compte.
              - generic [ref=e110]:
                - generic [ref=e111]: Montant à retirer (F CFA) *
                - textbox "Montant à retirer (F CFA)" [ref=e112]:
                  - /placeholder: "Ex : 10000"
                - paragraph [ref=e113]: "Disponible : 4 000 F CFA. Les frais sont déduits du montant versé."
              - paragraph [ref=e114]: "Minimum de retrait : 5 000 F CFA. Frais : 1 % du montant."
              - button "Recevoir le code de confirmation" [ref=e115] [cursor=pointer]
          - region [ref=e121]:
            - generic [ref=e128]:
              - heading "Inviter et gagner" [level=2] [ref=e129]
              - paragraph [ref=e130]: "Invitez vos proches et les prestataires que vous connaissez : vous touchez une commission sur leurs achats ou leurs ventes en ligne."
            - generic [ref=e131]:
              - generic [ref=e132]:
                - generic [ref=e133]:
                  - button "Inviter un client" [ref=e138] [cursor=pointer]
                  - paragraph [ref=e147]: 5 % de la part d’Event Village sur ses achats en ligne, pendant 12 mois.
                  - button "Copier le lien pour inviter un client" [ref=e148] [cursor=pointer]: Copier le lien
                - generic [ref=e152]:
                  - button "Inviter un prestataire" [ref=e159] [cursor=pointer]
                  - paragraph [ref=e168]: 7 % de la part d’Event Village sur ses ventes en ligne, pendant 24 mois.
                  - button "Copier le lien pour inviter un prestataire" [ref=e169] [cursor=pointer]: Copier le lien
              - paragraph [ref=e173]: Les personnes invitées par vos filleuls vous rapportent aussi une petite commission. Les taux sont fixés le jour où chaque filleul s’inscrit et ne changent plus ensuite.
              - generic [ref=e174]:
                - heading "Combien rapporte un prestataire ?" [level=3] [ref=e178]
                - group "Billets vendus" [ref=e179]:
                  - generic [ref=e181]:
                    - button "50" [ref=e182] [cursor=pointer]
                    - button "100" [pressed] [ref=e183] [cursor=pointer]
                    - button "500" [ref=e184] [cursor=pointer]
                - group "Prix du billet" [ref=e185]:
                  - generic [ref=e187]:
                    - button "2 000 F CFA" [ref=e188] [cursor=pointer]
                    - button "5 000 F CFA" [pressed] [ref=e189] [cursor=pointer]
                    - button "10 000 F CFA" [ref=e190] [cursor=pointer]
                    - button "20 000 F CFA" [ref=e191] [cursor=pointer]
                - paragraph [ref=e192]:
                  - text: Si votre prestataire vend 100 billets à 5 000 F CFA, vous gagnez environ
                  - strong [ref=e193]: 1 199 F CFA
                  - text: .
                - paragraph [ref=e194]: "Estimation avec les frais d’aujourd’hui : votre commission (7 %) porte sur la part d’Event Village, pas sur le prix du billet."
              - generic [ref=e195]:
                - generic [ref=e196]:
                  - heading "Clients invités (0)" [level=3] [ref=e197]:
                    - text: Clients invités
                    - generic [ref=e198]: (0)
                  - paragraph [ref=e199]: Aucun client invité pour l’instant.
                - generic [ref=e200]:
                  - heading "Prestataires invités (0)" [level=3] [ref=e201]:
                    - text: Prestataires invités
                    - generic [ref=e202]: (0)
                  - paragraph [ref=e203]: Aucun prestataire invité pour l’instant.
          - region [ref=e204]:
            - heading "Mes retraits" [level=2] [ref=e205]
            - list [ref=e206]:
              - listitem [ref=e207]:
                - generic [ref=e208]:
                  - generic [ref=e209]:
                    - generic [ref=e210]: Retardé
                    - generic [ref=e212]:
                      - text: Wave
                      - generic [ref=e213]: · 77*****67
                  - paragraph [ref=e214]: Demandé le dim. 13 déc. 2026 à 15:06
                  - paragraph [ref=e215]: "Retardé : l’équipe Event Village s’en occupe."
                - generic [ref=e216]:
                  - paragraph [ref=e217]: 6 000 F CFA
                  - paragraph [ref=e218]: "Montant envoyé : 5 940 F CFA · frais : 60 F CFA"
          - region [ref=e219]:
            - heading "Historique du compte" [level=2] [ref=e220]
            - generic [ref=e221]:
              - heading "Aucune opération" [level=3] [ref=e227]
              - paragraph [ref=e228]: "Partagez votre lien : les commissions de vos filleuls apparaîtront ici."
    - navigation "Navigation rapide":
      - generic [ref=e229]:
        - link "Accueil" [ref=e231] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e237] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e243] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e248] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e253]: "13"
          - generic [ref=e254]:
            - text: Notifications
            - generic [ref=e255]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e256] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e263]:
    - heading "Pied de page" [level=2] [ref=e264]
    - generic [ref=e265]:
      - generic [ref=e266]:
        - paragraph [ref=e267]: Event Village
        - paragraph [ref=e268]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e269]:
        - paragraph [ref=e270]: Sortir
        - list [ref=e271]:
          - listitem [ref=e272]:
            - link "Explorer les événements" [ref=e273] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e274]:
            - link "Aujourd’hui" [ref=e275] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e276]:
            - link "Ce week-end" [ref=e277] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e278]:
            - link "Événements gratuits" [ref=e279] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e280]:
        - paragraph [ref=e281]: Services
        - list [ref=e282]:
          - listitem [ref=e283]:
            - link "Billetterie" [ref=e284] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e285]:
            - link "Salles de fête" [ref=e286] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e287]:
            - link "Restaurants et tables" [ref=e288] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e289]:
        - paragraph [ref=e290]: Mon compte
        - list [ref=e291]:
          - listitem [ref=e292]:
            - link "Mes billets" [ref=e293] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e294]:
            - link "Mes commandes" [ref=e295] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e296]:
            - link "Notifications" [ref=e297] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e298]:
            - link "Mon profil" [ref=e299] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e300]:
        - paragraph [ref=e301]: Professionnels
        - list [ref=e302]:
          - listitem [ref=e303]:
            - link "Vendre mes billets" [ref=e304] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e305]:
            - link "Proposer ma salle ou mon restaurant" [ref=e306] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e307]:
        - paragraph [ref=e308]: Event Village
        - list [ref=e309]:
          - listitem [ref=e310]:
            - link "Aide et contact" [ref=e311] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e312]:
            - link "Conditions générales" [ref=e313] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e314]:
            - link "Confidentialité" [ref=e315] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e316]:
            - link "Mentions légales" [ref=e317] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e318]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e319]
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
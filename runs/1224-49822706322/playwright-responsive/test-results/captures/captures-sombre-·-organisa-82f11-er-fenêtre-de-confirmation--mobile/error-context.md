# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> edition-quitter-sans-enregistrer — Édition d’un événement — quitter sans enregistrer (fenêtre de confirmation)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de edition-quitter-sans-enregistrer__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
          - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
            - /url: /
        - generic [ref=e18]:
          - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
            - generic [ref=e25]: "Mode d'affichage :"
            - generic [ref=e26]: passer en mode clair
          - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
            - generic [aria-hidden] [ref=e37]: "37"
          - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e39]: MN
    - main [ref=e41]:
      - generic [ref=e43]:
        - generic [ref=e44]:
          - link "Retour à mes événements" [ref=e46] [cursor=pointer]:
            - /url: /partner/events
          - generic [ref=e52]:
            - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=e54]': Publié
            - heading "Modifier l’événement" [level=1] [ref=e57]
            - paragraph [ref=e58]: Festival Jazz sur le Fleuve
        - status [ref=e59]:
          - generic [ref=e64]:
            - paragraph [ref=e65]: "Votre événement est validé : ce que vos modifications changent"
            - list [ref=e67]:
              - listitem [ref=e68]: "Description, programme, informations pratiques et affiche : modifiables à tout moment, personne n’est prévenu."
              - listitem [ref=e69]: "Dates, heures, lieu, ville et adresse : les détenteurs de billets, invités compris, sont prévenus dans l’application et par SMS. Avant d’enregistrer, vous voyez combien recevront un SMS et à quelle heure."
              - listitem [ref=e70]: "Titre : les détenteurs de billets sont prévenus dans l’application."
              - listitem [ref=e71]: Déplacer le repère de plus de 200 m prévient les détenteurs de billets par SMS.
              - listitem [ref=e72]: "Un seul SMS par heure : les changements faits dans l’heure partent ensemble. À moins d’une heure du début, l’avis part tout de suite."
              - listitem [ref=e73]: "Type d’événement : verrouillé dès qu’un billet est vendu, réservé ou offert. Jauge : elle ne peut alors plus être retirée ni descendre sous les billets vendus et en cours de paiement, et jamais sous les places mises en vente, billets et tables compris."
        - navigation "Étapes du formulaire" [ref=e74]:
          - paragraph [ref=e75]: Étape 4 sur 5 — Billetterie
          - list [ref=e76]:
            - listitem [ref=e77]:
              - 'button "Étape 1 : Informations générales (terminée)" [ref=e78] [cursor=pointer]'
            - listitem [ref=e83]:
              - 'button "Étape 2 : Programme (terminée)" [ref=e84] [cursor=pointer]'
            - listitem [ref=e89]:
              - 'button "Étape 3 : Accès et informations pratiques (terminée)" [ref=e90] [cursor=pointer]'
            - listitem [ref=e95]:
              - 'button "Étape 4 : Billetterie" [ref=e96] [cursor=pointer]':
                - generic [aria-hidden] [ref=e97]: "4"
            - listitem [ref=e99]:
              - 'button "Étape 5 : Contrôle à l’entrée (facultatif)" [ref=e100] [cursor=pointer]':
                - generic [aria-hidden] [ref=e101]: "5"
            - listitem [ref=e103]:
              - button "Vérifier avant d’envoyer" [ref=e104] [cursor=pointer]
        - generic [ref=e110]:
          - heading "Billetterie" [level=2] [ref=e111]
          - generic [ref=e113]:
            - paragraph [ref=e114]: Chaque catégorie s’enregistre séparément. Le prix ne change plus dès qu’un billet est vendu ou réservé ; la quantité ne descend jamais sous les ventes.
            - region [ref=e115]:
              - generic [ref=e117]:
                - heading "Pass soirée" [level=3] [ref=e118]
                - paragraph [ref=e119]: 24 billets vendus · En ligne et au guichet
              - generic [ref=e120]:
                - generic [ref=e121]:
                  - generic [ref=e123]:
                    - text: Nom de la catégorie*
                    - generic [ref=e124]: (obligatoire)
                  - textbox "Nom de la catégorie (obligatoire)" [ref=e125]:
                    - /placeholder: "Par exemple : Standard, VIP, Étudiant"
                    - text: Pass soirée
                - generic [ref=e126]:
                  - generic [ref=e128]:
                    - text: Prix (F CFA)*
                    - generic [ref=e129]: (obligatoire)
                  - spinbutton "Prix (F CFA) (obligatoire)" [disabled] [ref=e134]: "7500"
                - generic [ref=e135]:
                  - generic [ref=e137]:
                    - text: Quantité mise en vente*
                    - generic [ref=e138]: (obligatoire)
                  - spinbutton "Quantité mise en vente (obligatoire)" [ref=e139]: "251"
                  - paragraph [ref=e140]: "Jamais sous les ventes : 24 billets vendus, 0 en cours de paiement."
                - paragraph [ref=e141]: Pour vendre des places supplémentaires à un autre prix, créez une nouvelle catégorie.
                - paragraph [ref=e142]:
                  - generic [ref=e146]: "Prix verrouillé : 24 billets vendus. Créez une autre catégorie pour une nouvelle catégorie."
                - generic [ref=e147]:
                  - generic [ref=e148]: Maximum de billets par commande
                  - spinbutton "Maximum de billets par commande" [ref=e150]: "10"
                  - paragraph [ref=e151]: De 1 à 50 billets.
                - generic [ref=e152]:
                  - generic [ref=e153]: Début de la vente
                  - textbox "Début de la vente" [ref=e155]: 2026-12-04T14:43
                  - paragraph [ref=e156]: "Heure de Dakar. Vide : en vente dès la publication."
                - generic [ref=e157]:
                  - generic [ref=e158]: Fin de la vente
                  - textbox "Fin de la vente" [ref=e160]
                  - paragraph [ref=e161]: Heure de Dakar. Au plus tard à la fin de l’événement.
                - generic [ref=e162]:
                  - generic [ref=e163]:
                    - generic [ref=e164]: Détail affiché aux acheteurs
                    - generic [ref=e165]: 20 / 300
                  - textbox "Détail affiché aux acheteurs" [ref=e166]:
                    - /placeholder: "Par exemple : accès à la zone devant la scène"
                    - text: Une soirée au choix.
                - group "Où vendre cette catégorie" [ref=e167]:
                  - generic [ref=e169]:
                    - generic [ref=e170]:
                      - generic [ref=e171] [cursor=pointer]:
                        - checkbox "Vendue en ligne" [checked] [ref=e172]
                        - text: Vendue en ligne
                      - paragraph [ref=e173]: Affichée sur la page de l’événement et achetable sur le site.
                    - generic [ref=e174]:
                      - generic [ref=e175] [cursor=pointer]:
                        - checkbox "Vendue au guichet" [checked] [ref=e176]
                        - text: Vendue au guichet
                      - paragraph [ref=e177]: Proposée au contrôleur et vendue en espèces à l’entrée.
                  - paragraph [ref=e178]: "Résultat : En ligne et au guichet"
                - group "Au contrôle des entrées" [ref=e179]:
                  - generic [ref=e182]:
                    - generic [ref=e183]: Couleur au contrôle
                    - radiogroup "Couleur au contrôle" [ref=e184]:
                      - radio "Blanc" [checked] [ref=e185] [cursor=pointer]
                      - radio "Argent" [ref=e190] [cursor=pointer]
                      - radio "Rose" [ref=e193] [cursor=pointer]
                      - radio "Turquoise" [ref=e196] [cursor=pointer]
                      - radio "Bleu nuit" [ref=e199] [cursor=pointer]
                      - radio "Violet" [ref=e202] [cursor=pointer]
                      - radio "Noir" [ref=e205] [cursor=pointer]
                    - paragraph [ref=e208]: Bande de couleur montrée au contrôleur avec le nom de la catégorie. Proposée automatiquement, modifiable.
                  - generic [ref=e209]:
                    - generic [ref=e210]: Consigne d’entrée
                    - textbox "Consigne d’entrée" [ref=e212]:
                      - /placeholder: "Par exemple : Remettre bracelet doré"
                    - paragraph [ref=e213]: Facultative, 60 caractères au plus. Affichée en gros au contrôleur quand le billet est validé à l’entrée.
                - generic [ref=e216] [cursor=pointer]:
                  - checkbox "Catégorie active" [checked] [ref=e217]
                  - text: Catégorie active
              - button "Enregistrer la catégorie" [ref=e219] [cursor=pointer]
            - region [ref=e221]:
              - generic [ref=e223]:
                - heading "Pass deux soirs" [level=3] [ref=e224]
                - paragraph [ref=e225]: 8 billets vendus · En ligne et au guichet
              - generic [ref=e226]:
                - generic [ref=e227]:
                  - generic [ref=e229]:
                    - text: Nom de la catégorie*
                    - generic [ref=e230]: (obligatoire)
                  - textbox "Nom de la catégorie (obligatoire)" [ref=e231]:
                    - /placeholder: "Par exemple : Standard, VIP, Étudiant"
                    - text: Pass deux soirs
                - generic [ref=e232]:
                  - generic [ref=e234]:
                    - text: Prix (F CFA)*
                    - generic [ref=e235]: (obligatoire)
                  - spinbutton "Prix (F CFA) (obligatoire)" [disabled] [ref=e240]: "12000"
                - generic [ref=e241]:
                  - generic [ref=e243]:
                    - text: Quantité mise en vente*
                    - generic [ref=e244]: (obligatoire)
                  - spinbutton "Quantité mise en vente (obligatoire)" [ref=e245]: "120"
                  - paragraph [ref=e246]: "Jamais sous les ventes : 8 billets vendus, 0 en cours de paiement."
                - paragraph [ref=e247]: Pour vendre des places supplémentaires à un autre prix, créez une nouvelle catégorie.
                - paragraph [ref=e248]:
                  - generic [ref=e252]: "Prix verrouillé : 8 billets vendus. Créez une autre catégorie pour une nouvelle catégorie."
                - generic [ref=e253]:
                  - generic [ref=e254]: Maximum de billets par commande
                  - spinbutton "Maximum de billets par commande" [ref=e256]: "10"
                  - paragraph [ref=e257]: De 1 à 50 billets.
                - generic [ref=e258]:
                  - generic [ref=e259]: Début de la vente
                  - textbox "Début de la vente" [ref=e261]: 2026-12-04T14:43
                  - paragraph [ref=e262]: "Heure de Dakar. Vide : en vente dès la publication."
                - generic [ref=e263]:
                  - generic [ref=e264]: Fin de la vente
                  - textbox "Fin de la vente" [ref=e266]
                  - paragraph [ref=e267]: Heure de Dakar. Au plus tard à la fin de l’événement.
                - generic [ref=e268]:
                  - generic [ref=e269]:
                    - generic [ref=e270]: Détail affiché aux acheteurs
                    - generic [ref=e271]: 17 / 300
                  - textbox "Détail affiché aux acheteurs" [ref=e272]:
                    - /placeholder: "Par exemple : accès à la zone devant la scène"
                    - text: Les deux soirées.
                - group "Où vendre cette catégorie" [ref=e273]:
                  - generic [ref=e275]:
                    - generic [ref=e276]:
                      - generic [ref=e277] [cursor=pointer]:
                        - checkbox "Vendue en ligne" [checked] [ref=e278]
                        - text: Vendue en ligne
                      - paragraph [ref=e279]: Affichée sur la page de l’événement et achetable sur le site.
                    - generic [ref=e280]:
                      - generic [ref=e281] [cursor=pointer]:
                        - checkbox "Vendue au guichet" [checked] [ref=e282]
                        - text: Vendue au guichet
                      - paragraph [ref=e283]: Proposée au contrôleur et vendue en espèces à l’entrée.
                  - paragraph [ref=e284]: "Résultat : En ligne et au guichet"
                - group "Au contrôle des entrées" [ref=e285]:
                  - generic [ref=e288]:
                    - generic [ref=e289]: Couleur au contrôle
                    - radiogroup "Couleur au contrôle" [ref=e290]:
                      - radio "Blanc" [ref=e291] [cursor=pointer]
                      - radio "Argent" [ref=e294] [cursor=pointer]
                      - radio "Rose" [ref=e297] [cursor=pointer]
                      - radio "Turquoise" [ref=e300] [cursor=pointer]
                      - radio "Bleu nuit" [ref=e303] [cursor=pointer]
                      - radio "Violet" [ref=e306] [cursor=pointer]
                      - radio "Noir" [checked] [ref=e309] [cursor=pointer]
                    - paragraph [ref=e314]: Bande de couleur montrée au contrôleur avec le nom de la catégorie. Proposée automatiquement, modifiable.
                  - generic [ref=e315]:
                    - generic [ref=e316]: Consigne d’entrée
                    - textbox "Consigne d’entrée" [ref=e318]:
                      - /placeholder: "Par exemple : Remettre bracelet doré"
                    - paragraph [ref=e319]: Facultative, 60 caractères au plus. Affichée en gros au contrôleur quand le billet est validé à l’entrée.
                - generic [ref=e322] [cursor=pointer]:
                  - checkbox "Catégorie active" [checked] [ref=e323]
                  - text: Catégorie active
              - button "Enregistrer la catégorie" [disabled] [ref=e325]
            - button "Ajouter une catégorie" [ref=e328] [cursor=pointer]
          - generic [ref=e332]:
            - button "Précédent" [ref=e333] [cursor=pointer]
            - generic [ref=e338]:
              - button "Suivant" [ref=e339] [cursor=pointer]
              - button "Enregistrer les modifications" [ref=e344] [cursor=pointer]
  - alert [ref=e351]
  - alertdialog [ref=e354]:
    - generic [ref=e355]:
      - heading "Quitter sans enregistrer ?" [level=2] [ref=e358]
      - button "Fermer" [ref=e359] [cursor=pointer]
    - paragraph [ref=e370]: "Catégorie « Pass soirée » : vos modifications ne sont pas enregistrées et seront perdues."
    - generic [ref=e371]:
      - button "Rester sur la page" [active] [ref=e372] [cursor=pointer]
      - button "Quitter sans enregistrer" [ref=e374] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de edition-quitter-sans-enregistrer__mobile__sombre.png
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
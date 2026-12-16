# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-confirmation — Fiche d’un établissement : demande envoyée (confirmation, réponse de la réservation imposée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-confirmation__ordinateur__sombre.png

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
- generic [ref=e1]:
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
            - link "Commandes" [ref=e18] [cursor=pointer]:
              - /url: /orders
            - link "Portefeuille" [ref=e19] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=e21] [cursor=pointer]':
          - /url: /explore
          - generic [ref=e25]: "Rechercher :"
          - generic [ref=e26]: Artiste, lieu, salle…
        - generic [ref=e27]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=e29] [cursor=pointer]':
            - generic [ref=e30]: "Mode d'affichage :"
            - generic [ref=e31]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=e38] [cursor=pointer]:
            - generic [aria-hidden] [ref=e42]: "13"
          - button "Mon compte" [ref=e44] [cursor=pointer]:
            - generic [aria-hidden] [ref=e45]: FM
    - main [ref=e47]:
      - generic [ref=e49]:
        - link "Tous les établissements" [ref=e50] [cursor=pointer]:
          - /url: /tables
        - generic [ref=e55]:
          - article [ref=e56]:
            - region "Photos de Le Petit Jardin" [ref=e57]:
              - generic [ref=e58]:
                - button "Agrandir la photo 1 sur 1" [ref=e60]:
                  - img "Photo de Le Petit Jardin" [ref=e61]
                - button "Voir les photos en plein écran" [ref=e62] [cursor=pointer]
                - generic [ref=e68]: Photo 1 sur 1
            - generic [ref=e69]:
              - generic [ref=e70]: Restaurant
              - heading "Le Petit Jardin" [level=1] [ref=e72]
              - paragraph [ref=e73]:
                - generic [ref=e77]: Rue 10, Sicap Liberté 2, Dakar
              - paragraph [ref=e78]:
                - generic [ref=e79]: Proposé par
                - link "Baobab Scène" [ref=e80] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=e81]:
              - listitem [ref=e82]:
                - generic [ref=e87]:
                  - paragraph [ref=e88]: Réservation gratuite
                  - paragraph [ref=e89]: Aucun paiement pour réserver
              - listitem [ref=e90]:
                - generic [ref=e95]:
                  - paragraph [ref=e96]: Sur acceptation
                  - paragraph [ref=e97]: L’établissement répond sous 2 h
              - listitem [ref=e98]:
                - generic [ref=e105]:
                  - paragraph [ref=e106]: De 1 à 6 personnes
                  - paragraph [ref=e107]: Selon les tables de l’établissement
              - listitem [ref=e108]:
                - generic [ref=e113]:
                  - paragraph [ref=e114]: Table pour 2 h
                  - paragraph [ref=e115]: Durée prévue pour votre repas ou votre soirée
            - region [ref=e116]:
              - heading "À propos" [level=2] [ref=e117]
              - paragraph [ref=e118]: "Petite table de quartier sous les manguiers : cuisine maison, jus frais et pâtisseries, du petit-déjeuner au dernier service. Chaque demande est confirmée par l’équipe."
            - region [ref=e119]:
              - heading "Horaires" [level=2] [ref=e120]
              - list [ref=e121]:
                - listitem [ref=e122]:
                  - generic [ref=e123]: Lundi
                  - generic [ref=e124]: 7 h à 2 h (le lendemain)
                - listitem [ref=e126]:
                  - generic [ref=e127]: Mardi
                  - generic [ref=e128]: 7 h à 2 h (le lendemain)
                - listitem [ref=e130]:
                  - generic [ref=e131]: Mercredi · aujourd’hui
                  - generic [ref=e132]: 7 h à 2 h (le lendemain)
                - listitem [ref=e134]:
                  - generic [ref=e135]: Jeudi
                  - generic [ref=e136]: 7 h à 2 h (le lendemain)
                - listitem [ref=e138]:
                  - generic [ref=e139]: Vendredi
                  - generic [ref=e140]: 7 h à 2 h (le lendemain)
                - listitem [ref=e142]:
                  - generic [ref=e143]: Samedi
                  - generic [ref=e144]: 7 h à 2 h (le lendemain)
                - listitem [ref=e146]:
                  - generic [ref=e147]: Dimanche
                  - generic [ref=e148]: 7 h à 2 h (le lendemain)
            - region [ref=e150]:
              - heading "Adresse" [level=2] [ref=e151]
              - paragraph [ref=e152]: Rue 10, Sicap Liberté 2, Dakar
              - generic [ref=e153]:
                - img "Le Petit Jardin, Rue 10, Sicap Liberté 2, Dakar" [ref=e160]:
                  - generic [ref=e161]: Le Petit Jardin
                - button "Afficher la carte" [ref=e165] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e170] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.7167,-17.461
            - region [ref=e180]:
              - heading "Bon à savoir" [level=2] [ref=e181]
              - list [ref=e182]:
                - listitem [ref=e183]:
                  - generic [ref=e188]:
                    - heading "Annulation" [level=3] [ref=e189]
                    - paragraph [ref=e190]: "Réservation sans acompte : vous pouvez l’annuler jusqu’à l’heure prévue, sans frais."
                - listitem [ref=e191]:
                  - generic [ref=e196]:
                    - heading "Retard" [level=3] [ref=e197]
                    - paragraph [ref=e198]: Votre table est gardée 30 minutes après l’heure prévue. Au-delà, elle peut être donnée à d’autres clients.
                - listitem [ref=e199]:
                  - generic [ref=e204]:
                    - heading "Réponse de l’établissement" [level=3] [ref=e205]
                    - paragraph [ref=e206]: L’établissement accepte ou refuse votre demande sous 2 h. Sans réponse à temps, la demande est annulée.
            - paragraph [ref=e207]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e208] [cursor=pointer]:
                - /url: /signaler?type=VENUE&id=3267d559-fe75-4799-8c39-2cde0f97fd03
          - complementary [ref=e209]:
            - generic [ref=e210]:
              - generic [ref=e211]:
                - heading "Demande envoyée" [active] [level=2] [ref=e216]
                - paragraph [ref=e217]: L’établissement doit accepter votre demande. Vous recevez un avis dès qu’il répond.
              - generic [ref=e218]: Réponse avant 18 h 22 · reste 2 h 59
              - list [ref=e223]:
                - listitem [ref=e224]:
                  - generic [ref=e229]: Le Petit Jardin
                - listitem [ref=e230]:
                  - generic [ref=e235]: Lundi 21 décembre
                - listitem [ref=e236]:
                  - generic [ref=e241]: 12 h à 14 h
                - listitem [ref=e242]:
                  - generic [ref=e249]: 2 personnes · table J1
              - paragraph [ref=e250]: "Réservation sans acompte : vous pouvez l’annuler jusqu’à l’heure prévue."
              - generic [ref=e251]:
                - link "Voir ma réservation" [ref=e252] [cursor=pointer]:
                  - /url: /tables/reservations/00000000-0000-4000-8000-0000000011b0
                - link "Mes réservations" [ref=e254] [cursor=pointer]:
                  - /url: /tables/reservations
  - contentinfo [ref=e257]:
    - heading "Pied de page" [level=2] [ref=e258]
    - generic [ref=e259]:
      - generic [ref=e260]:
        - paragraph [ref=e261]: Event Village
        - paragraph [ref=e262]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e263]:
        - paragraph [ref=e264]: Sortir
        - list [ref=e265]:
          - listitem [ref=e266]:
            - link "Explorer" [ref=e267] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e268]:
            - link "Ce week-end" [ref=e269] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e270]:
            - link "Gratuits" [ref=e271] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e272]:
        - paragraph [ref=e273]: Réserver
        - list [ref=e274]:
          - listitem [ref=e275]:
            - link "Salles de fête" [ref=e276] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e277]:
            - link "Restaurants et tables" [ref=e278] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e279]:
        - paragraph [ref=e280]: Professionnels
        - list [ref=e281]:
          - listitem [ref=e282]:
            - link "Vendre mes billets" [ref=e283] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e284]:
            - link "Proposer ma salle" [ref=e285] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e286]:
        - paragraph [ref=e287]: Aide
        - list [ref=e288]:
          - listitem [ref=e289]:
            - link "Aide et contact" [ref=e290] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e292]:
            - link "Conditions" [ref=e293] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e294]:
            - link "Confidentialité" [ref=e295] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e296]:
            - link "Mentions légales" [ref=e297] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e298]:
      - generic [ref=e299]: © Event Village 2026
  - alert [ref=e300]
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
      |                                                                   ^ Error: contrôles bloquants de tables-confirmation__ordinateur__sombre.png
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
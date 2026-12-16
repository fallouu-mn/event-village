# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-cloture-motif — Administration — clôture d’un événement suspendu : champ « Motif de la clôture » (fiche imposée, rien n’est envoyé)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-cloture-motif__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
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
            - button "Notifications, 65 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "65"
            - link "Mon profil (Elhadji SuperAdmin)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: ES
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Retour aux événements" [ref=e46] [cursor=pointer]:
              - /url: /admin/events
            - generic [ref=e51]:
              - generic [ref=e52]:
                - generic [ref=e53]:
                  - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=e54]': Suspendu
                  - generic [ref=e57]: Festivals
                - heading "Festival des Lumières de Saint-Louis" [level=1] [ref=e58]
                - paragraph [ref=e59]: Ndar Événements · dim. 1 nov. 2026 à 20:00
              - generic [ref=e60]:
                - button "Clore l’événement" [ref=e61] [cursor=pointer]
                - link "Ouvrir le pilotage" [ref=e63] [cursor=pointer]:
                  - /url: /partner/events/00000000-0000-4000-8000-000000000931
                - link "Équipe de cet événement" [ref=e69] [cursor=pointer]:
                  - /url: /partner/events/00000000-0000-4000-8000-000000000931?tab=equipe
                - link "Page publique" [ref=e77] [cursor=pointer]:
                  - /url: /events/00000000-0000-4000-8000-000000000931
          - status [ref=e84]:
            - generic [ref=e89]:
              - paragraph [ref=e90]: Motif de la suspension
              - generic [ref=e91]:
                - paragraph [ref=e92]: "Lieu fermé par arrêté préfectoral : en attente d’une nouvelle date."
                - paragraph [ref=e93]:
                  - text: Communiqué à l’organisateur le
                  - time [ref=e94]: dim. 1 nov. 2026 à 18:00
                  - text: .
          - generic [ref=e95]:
            - generic [ref=e96]:
              - region [ref=e97]:
                - heading "Dates et lieu" [level=2] [ref=e98]
                - generic [ref=e99]:
                  - generic [ref=e100]:
                    - term [ref=e101]: Début
                    - definition [ref=e105]: dim. 1 nov. 2026 à 20:00
                  - generic [ref=e106]:
                    - term [ref=e107]: Fin
                    - definition [ref=e112]: lun. 2 nov. 2026 à 02:00
                  - generic [ref=e113]:
                    - term [ref=e114]: Lieu
                    - definition [ref=e119]:
                      - text: Quai Henri Jay, Saint-Louis
                      - generic [ref=e120]: Aucun repère sur la carte.
                  - generic [ref=e121]:
                    - term [ref=e122]: Jauge déclarée
                    - definition [ref=e129]: 800 personnes
              - region [ref=e130]:
                - heading "Description" [level=2] [ref=e131]
                - paragraph [ref=e132]: Trois scènes sur les quais, musiques mandingues et mbalax jusqu’à l’aube.
              - region [ref=e133]:
                - heading "Programme" [level=2] [ref=e134]
                - paragraph [ref=e135]: Aucun programme renseigné.
              - region [ref=e136]:
                - heading "Catégories et prix" [level=2] [ref=e137]
                - list "Catégories de billets, tous canaux et inactives comprises" [ref=e139]:
                  - listitem [ref=e140]:
                    - generic [ref=e141]: Standard
                    - generic [ref=e142]:
                      - term [ref=e143]: Catégorie
                      - definition [ref=e144]:
                        - generic [ref=e145]: Standard
                      - term [ref=e147]: Prix
                      - definition [ref=e148]: 5 000 F CFA
                      - term [ref=e149]: Quantité mise en vente
                      - definition [ref=e150]: "600"
                      - term [ref=e151]: Période de vente
                      - definition [ref=e152]:
                        - generic [ref=e153]: Dès la publication · jusqu’à l’événement
                      - term [ref=e154]: Par commande
                      - definition [ref=e155]: 10 au plus
                      - term [ref=e156]: Au contrôle
                      - definition [ref=e157]:
                        - generic [ref=e158]:
                          - generic [ref=e159]: Sans couleur
                          - generic [ref=e161]: Aucune consigne
                      - term [ref=e162]: Canaux et état
                      - definition [ref=e163]:
                        - generic [ref=e164]:
                          - generic [ref=e165]: En ligne et au guichet
                          - generic [ref=e167]: Active
              - region [ref=e169]:
                - heading "Contrôle à l’entrée" [level=2] [ref=e170]
                - paragraph [ref=e171]: "Une seule entrée : chaque contrôleur laisse entrer toutes les catégories."
            - generic [ref=e172]:
              - region [ref=e173]:
                - heading "Affiche" [level=2] [ref=e174]
                - generic [ref=e175]: Aucune affiche
              - region [ref=e181]:
                - heading "Organisateur" [level=2] [ref=e182]
                - generic [ref=e183]:
                  - generic [ref=e184]:
                    - term [ref=e185]: Structure
                    - definition [ref=e191]:
                      - text: Ndar Événements
                      - generic [ref=e192]: Compte validé
                  - generic [ref=e195]:
                    - term [ref=e196]: Responsable
                    - definition [ref=e203]: Mariama Sall
                  - generic [ref=e204]:
                    - term [ref=e205]: Téléphone
                    - definition [ref=e209]:
                      - link "+221771234567" [ref=e210] [cursor=pointer]:
                        - /url: tel:+221771234567
                  - generic [ref=e211]:
                    - term [ref=e212]: Ville
                    - definition [ref=e217]: Saint-Louis
              - region [ref=e218]:
                - heading "Historique des statuts" [level=2] [ref=e219]
                - list [ref=e220]:
                  - listitem [ref=e221]:
                    - paragraph [ref=e223]: "Création : Brouillon"
                    - paragraph [ref=e224]: Mariama Sall (Partenaire) · Création
                    - paragraph [ref=e225]:
                      - time [ref=e226]: sam. 10 oct. 2026 à 09:00
                  - listitem [ref=e227]:
                    - paragraph [ref=e229]: Publié → Suspendu
                    - paragraph [ref=e230]: Ousmane Diallo (Administration) · Changement de statut
                    - paragraph [ref=e231]:
                      - time [ref=e232]: dim. 1 nov. 2026 à 18:00
                    - blockquote [ref=e233]:
                      - generic [ref=e234]: "Motif :"
                      - text: "Lieu fermé par arrêté préfectoral : en attente d’une nouvelle date."
    - navigation "Navigation rapide":
      - generic [ref=e235]:
        - link "Accueil" [ref=e236] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e243] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e247] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e254] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e258] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e262]
  - dialog [ref=e265]:
    - generic [ref=e266]:
      - generic [ref=e268]:
        - heading "Clore l’événement ?" [level=2] [ref=e269]
        - paragraph [ref=e270]: "L’événement passe « Terminé », sans annulation : personne n’est remboursé automatiquement. Prévenus : le partenaire par SMS, notification et email (si une adresse vérifiée), avec votre motif ; les détenteurs de billets par SMS, notification et email (si une adresse vérifiée), sans votre motif. Si une caisse est encore ouverte, le partenaire reçoit aussi une alerte par SMS. Si les participants doivent être remboursés, choisissez plutôt « Annuler l’événement »."
      - button "Fermer" [ref=e271] [cursor=pointer]
    - generic [ref=e278]:
      - generic [ref=e279]:
        - generic [ref=e280]:
          - text: Motif de la clôture*
          - generic [ref=e281]: (obligatoire)
        - generic [ref=e282]: 0 / 500
      - textbox "Motif de la clôture (obligatoire)" [active] [ref=e283]
      - paragraph [ref=e284]: Au moins 3 caractères. Ce motif est communiqué à l’organisateur et reste dans l’historique.
    - generic [ref=e285]:
      - button "Annuler" [ref=e286] [cursor=pointer]
      - button "Clore l’événement" [ref=e288] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de admin-cloture-motif__mobile__sombre.png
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
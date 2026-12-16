# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-sans-email-verifie — Administration — comptes sans adresse e-mail vérifiée : mention, bandeau du nombre, « Changer le rôle » sans promotion possible
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de admin-sans-email-verifie__mobile__sombre.png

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
            - link "Accueil de l’administration" [ref=e46] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e51]:
              - generic [ref=e52]:
                - heading "Comptes et administrateurs" [level=1] [ref=e53]
                - paragraph [ref=e54]: Créez un compte, donnez ses permissions à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e55]:
                - button "Actualiser" [ref=e56] [cursor=pointer]
                - button "Créer un compte" [ref=e64] [cursor=pointer]
          - status [ref=e70]:
            - generic [ref=e75]:
              - paragraph [ref=e76]: 1 compte d’administration sans adresse e-mail vérifiée
              - generic [ref=e77]: Un compte d’administration ne réinitialise son mot de passe que par le lien envoyé à son adresse e-mail. Demandez au titulaire d’ajouter et de vérifier son adresse depuis son profil (filtre Administrateur ou Super-administrateur, mention « E-mail non vérifié »).
          - generic [ref=e78]:
            - searchbox "Rechercher un compte" [ref=e80]
            - group "Filtrer par rôle" [ref=e81]:
              - button "Tous" [pressed] [ref=e82] [cursor=pointer]
              - button "Super-administrateur" [ref=e85] [cursor=pointer]
              - button "Administrateur" [ref=e86] [cursor=pointer]
              - button "Partenaire" [ref=e87] [cursor=pointer]
              - button "Contrôleur" [ref=e88] [cursor=pointer]
              - button "Client" [ref=e89] [cursor=pointer]
          - list "Comptes" [ref=e90]:
            - listitem [ref=e91]:
              - generic [ref=e92]:
                - generic [ref=e93]:
                  - paragraph [ref=e94]: Ousmane Faye
                  - generic [ref=e95]: Administrateur
                  - generic [ref=e97]: Actif
                  - generic [ref=e99]: E-mail non vérifié
                - generic [ref=e101]:
                  - generic [ref=e102]:
                    - generic [ref=e105]: "Téléphone :"
                    - generic [ref=e106]: +221 77 000 00 41
                  - generic [ref=e107]:
                    - generic [ref=e111]: "Email :"
                    - generic [ref=e112]: ousmane.faye@exemple.sn
              - generic [ref=e113]:
                - button "Permissions" [ref=e114] [cursor=pointer]
                - button "Changer le rôle" [ref=e121] [cursor=pointer]
                - button "Changer le numéro" [ref=e136] [cursor=pointer]
                - button "Suspendre" [ref=e138] [cursor=pointer]
                - button "Supprimer" [ref=e140] [cursor=pointer]
            - listitem [ref=e146]:
              - generic [ref=e147]:
                - generic [ref=e148]:
                  - paragraph [ref=e149]: Mamadou Kébé
                  - generic [ref=e150]: Client
                  - generic [ref=e152]: Actif
                - generic [ref=e154]:
                  - generic [ref=e155]:
                    - generic [ref=e158]: "Téléphone :"
                    - generic [ref=e159]: +221 78 000 00 43
                  - generic [ref=e160]:
                    - generic [ref=e164]: "Email :"
                    - generic [ref=e165]: Non renseigné
              - generic [ref=e166]:
                - button "Changer le rôle" [ref=e167] [cursor=pointer]
                - button "Suspendre" [ref=e182] [cursor=pointer]
                - button "Supprimer" [ref=e184] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e190]:
        - link "Accueil" [ref=e191] [cursor=pointer]:
          - /url: /admin/dashboard
        - link "Validation" [ref=e198] [cursor=pointer]:
          - /url: /admin/events
        - link "Comptes" [ref=e202] [cursor=pointer]:
          - /url: /admin/users
        - link "Finance" [ref=e209] [cursor=pointer]:
          - /url: /admin/finance
        - link "Audit" [ref=e213] [cursor=pointer]:
          - /url: /admin/audit
  - alert [ref=e217]
  - dialog [ref=e220]:
    - generic [ref=e221]:
      - generic [ref=e236]:
        - heading "Changer le rôle de Mamadou Kébé ?" [level=2] [ref=e237]
        - paragraph [ref=e238]: "Rôle actuel : Client."
      - button "Fermer" [ref=e239] [cursor=pointer]
    - group "Rôles et raison du refus" [active] [ref=e244]:
      - generic [ref=e245]:
        - status [ref=e246]:
          - generic [ref=e251]:
            - paragraph [ref=e252]: Adresse e-mail non vérifiée
            - generic [ref=e253]: "Un compte d’administration exige une adresse e-mail vérifiée (la réinitialisation du mot de passe passe par elle) : le titulaire ajoute son adresse et la vérifie depuis son profil, puis vous recommencez."
        - group "Nouveau rôle" [ref=e255]:
          - generic [ref=e257]:
            - radio "Client Rôle actuel Achète des billets, sans accès professionnel." [disabled] [ref=e258]
            - generic [ref=e259]:
              - generic [ref=e260]:
                - generic [ref=e261]: Client
                - generic [ref=e262]: Rôle actuel
              - generic [ref=e263]: Achète des billets, sans accès professionnel.
          - generic [ref=e264]:
            - 'radio "Contrôleur Scanne les billets des événements où un partenaire l’affecte. Ne se donne pas ici : créez un compte de contrôleur." [disabled] [ref=e265]'
            - generic [ref=e266]:
              - generic [ref=e267]: Contrôleur
              - generic [ref=e269]: "Scanne les billets des événements où un partenaire l’affecte. Ne se donne pas ici : créez un compte de contrôleur."
          - generic [ref=e270]:
            - 'radio "Administrateur Agit selon les permissions que vous lui donnez. Adresse e-mail non vérifiée : le titulaire l’ajoute et la vérifie depuis son profil." [disabled] [ref=e271]'
            - generic [ref=e272]:
              - generic [ref=e273]: Administrateur
              - generic [ref=e275]: "Agit selon les permissions que vous lui donnez. Adresse e-mail non vérifiée : le titulaire l’ajoute et la vérifie depuis son profil."
          - generic [ref=e276]:
            - radio "Super-administrateur Toutes les permissions, dont les réglages et la création d’administrateurs. Passez d’abord par administrateur." [disabled] [ref=e277]
            - generic [ref=e278]:
              - generic [ref=e279]: Super-administrateur
              - generic [ref=e281]: Toutes les permissions, dont les réglages et la création d’administrateurs. Passez d’abord par administrateur.
    - button "Fermer" [ref=e283] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de admin-sans-email-verifie__mobile__sombre.png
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
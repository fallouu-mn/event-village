# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> profil-mot-de-passe — Profil du client — « Changer de mot de passe » ouvert (trois champs, règle)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de profil-mot-de-passe__mobile__sombre.png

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
- generic [ref=e1]:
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
            - heading "Mon profil" [level=1] [ref=e48]
            - paragraph [ref=e49]: Vos coordonnées, vos préférences et la sécurité de votre compte.
          - region [ref=e50]:
            - generic [ref=e51]:
              - generic [aria-hidden] [ref=e52]: FM
              - button "Choisir une photo" [ref=e54] [cursor=pointer]
              - paragraph [ref=e60]: JPEG, PNG ou WebP, 2 Mo au plus.
            - generic [ref=e61]:
              - heading "Fatou Mbaye" [level=2] [ref=e62]
              - generic [ref=e63]:
                - generic [ref=e64]:
                  - term [ref=e65]:
                    - generic [ref=e68]: Téléphone
                  - definition [ref=e69]: +221 70 000 01 05
                - generic [ref=e70]:
                  - term [ref=e71]:
                    - generic [ref=e75]: Email
                  - definition [ref=e76]: fatou.mbaye@demo.eventvillage.local
                - generic [ref=e77]:
                  - term [ref=e78]:
                    - generic [ref=e82]: "Rôle :"
                  - definition [ref=e83]: Client
                - generic [ref=e84]:
                  - term [ref=e85]:
                    - generic [ref=e89]: Statut du compte
                  - definition [ref=e90]: Compte actif
          - region [ref=e91]:
            - heading "Votre année 2026" [level=2] [ref=e92]
            - generic [ref=e93]:
              - generic [ref=e94]:
                - term [ref=e95]: Ce mois-ci
                - definition [ref=e96]: 40 425 F CFA
                - definition [ref=e97]: dépensés
              - generic [ref=e98]:
                - term [ref=e99]: Cette année
                - definition [ref=e100]: 40 425 F CFA
                - definition [ref=e101]: dépensés
              - generic [ref=e102]:
                - term [ref=e103]: Sorties cette année
                - definition [ref=e104]: 2 sorties
          - region [ref=e105]:
            - heading "Mes informations" [level=2] [ref=e106]
            - generic [ref=e107]:
              - generic [ref=e108]:
                - generic [ref=e109]:
                  - generic [ref=e110]: Prénom
                  - textbox "Prénom" [ref=e112]: Fatou
                - generic [ref=e113]:
                  - generic [ref=e114]: Nom
                  - textbox "Nom" [ref=e116]: Mbaye
              - generic [ref=e117]:
                - generic [ref=e118]: Adresse email
                - textbox "Adresse email" [ref=e120]: fatou.mbaye.pro@demo.eventvillage.local
                - paragraph [ref=e121]: "Recommandé : recevez vos billets et confirmations par email"
              - status [ref=e122]:
                - generic [ref=e128]:
                  - paragraph [ref=e129]: Adresse email non vérifiée
                  - generic [ref=e130]: "fatou.mbaye.pro@demo.eventvillage.local : ouvrez le lien reçu par email pour la vérifier. En attendant, connectez-vous avec votre numéro."
                - button "Recevoir le lien de vérification" [ref=e132] [cursor=pointer]
              - button "Enregistrer le profil" [ref=e138] [cursor=pointer]
            - generic [ref=e145]:
              - generic [ref=e146]:
                - paragraph [ref=e147]: Numéro de téléphone
                - paragraph [ref=e148]: Un code envoyé au nouveau numéro confirme le changement.
              - button "Changer de numéro" [ref=e149] [cursor=pointer]
            - generic [ref=e151]:
              - generic [ref=e152]:
                - paragraph [ref=e153]: Mot de passe
                - paragraph [ref=e154]: Les autres appareils seront déconnectés.
              - button "Changer de mot de passe" [ref=e155] [cursor=pointer]
          - region [ref=e157]:
            - heading "Mon activité" [level=2] [ref=e158]
            - list [ref=e159]:
              - listitem [ref=e160]:
                - link "Mes billets Vos billets, leur QR code et vos transferts" [ref=e161] [cursor=pointer]:
                  - /url: /tickets
                  - generic [ref=e166]:
                    - generic [ref=e167]: Mes billets
                    - generic [ref=e168]: Vos billets, leur QR code et vos transferts
              - listitem [ref=e171]:
                - link "Mes favoris Les événements que vous avez gardés avec le cœur" [ref=e172] [cursor=pointer]:
                  - /url: /profile/favoris
                  - generic [ref=e177]:
                    - generic [ref=e178]: Mes favoris
                    - generic [ref=e179]: Les événements que vous avez gardés avec le cœur
              - listitem [ref=e182]:
                - link "Mes paiements L’historique de vos paiements et de vos remboursements" [ref=e183] [cursor=pointer]:
                  - /url: /profile/payments
                  - generic [ref=e188]:
                    - generic [ref=e189]: Mes paiements
                    - generic [ref=e190]: L’historique de vos paiements et de vos remboursements
              - listitem [ref=e193]:
                - link "Portefeuille de parrainage Vos gains de parrainage et vos demandes de retrait" [ref=e194] [cursor=pointer]:
                  - /url: /wallet
                  - generic [ref=e200]:
                    - generic [ref=e201]: Portefeuille de parrainage
                    - generic [ref=e202]: Vos gains de parrainage et vos demandes de retrait
          - region [ref=e205]:
            - heading "Préférences" [level=2] [ref=e206]
            - link "Préférences de notification Rappels, changements d’événement, SMS et notifications sur cet appareil" [ref=e207] [cursor=pointer]:
              - /url: /profile/notifications
              - generic [ref=e213]:
                - generic [ref=e214]: Préférences de notification
                - generic [ref=e215]: Rappels, changements d’événement, SMS et notifications sur cet appareil
            - generic [ref=e218]:
              - heading "Affichage" [level=3] [ref=e219]
              - group "Affichage" [ref=e220]:
                - button "Clair" [ref=e221] [cursor=pointer]
                - button "Sombre" [pressed] [ref=e229] [cursor=pointer]
                - button "Système" [ref=e233] [cursor=pointer]
          - region [ref=e237]:
            - generic [ref=e243]:
              - heading "Sécurité" [level=2] [ref=e244]
              - paragraph [ref=e245]: « Se déconnecter » ferme seulement cet appareil.
            - button "Se déconnecter" [ref=e246] [cursor=pointer]
            - button "Déconnecter tous mes appareils" [ref=e252] [cursor=pointer]
            - button "Supprimer mon compte" [ref=e258] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e264]:
        - link "Accueil" [ref=e265] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e270] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e275] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e279] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e283] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e289]:
    - heading "Pied de page" [level=2] [ref=e290]
    - navigation "Aide" [ref=e292]:
      - list [ref=e293]:
        - listitem [ref=e294]:
          - link "Aide" [ref=e295] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e297]:
          - link "Conditions" [ref=e298] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e299]:
          - link "Confidentialité" [ref=e300] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e301]:
          - link "Mentions légales" [ref=e302] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e303]:
      - generic [ref=e304]: © Event Village 2026
  - alert [ref=e305]
  - dialog [ref=e308]:
    - generic [ref=e309]:
      - generic [ref=e315]:
        - heading "Changer mon mot de passe" [level=2] [ref=e316]
        - paragraph [ref=e317]: Les autres appareils seront déconnectés ; celui-ci reste connecté.
      - button "Fermer" [ref=e318] [cursor=pointer]
    - generic [ref=e324]:
      - generic [ref=e325]:
        - generic [ref=e326]:
          - generic [ref=e327]:
            - text: Mot de passe actuel*
            - generic [ref=e328]: (obligatoire)
          - button "Afficher les mots de passe" [ref=e330] [cursor=pointer]
        - textbox "Mot de passe actuel (obligatoire)" [active] [ref=e335]
      - generic [ref=e337]:
        - generic [ref=e339]:
          - text: Nouveau mot de passe*
          - generic [ref=e340]: (obligatoire)
        - textbox "Nouveau mot de passe (obligatoire)" [ref=e341]
        - paragraph [ref=e342]: 10 caractères au moins. Une phrase de plusieurs mots est idéale ; majuscules et caractères spéciaux sont facultatifs.
      - generic [ref=e343]:
        - generic [ref=e345]:
          - text: Confirmer le nouveau mot de passe*
          - generic [ref=e346]: (obligatoire)
        - textbox "Confirmer le nouveau mot de passe (obligatoire)" [ref=e347]
    - generic [ref=e349]:
      - button "Annuler" [ref=e350] [cursor=pointer]
      - button "Changer le mot de passe" [ref=e352] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de profil-mot-de-passe__mobile__sombre.png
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
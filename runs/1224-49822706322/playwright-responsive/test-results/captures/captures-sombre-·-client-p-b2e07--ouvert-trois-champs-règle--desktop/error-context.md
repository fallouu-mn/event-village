# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> profil-mot-de-passe — Profil du client — « Changer de mot de passe » ouvert (trois champs, règle)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de profil-mot-de-passe__ordinateur__sombre.png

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
          - heading "Mon profil" [level=1] [ref=e52]
          - paragraph [ref=e53]: Vos coordonnées, vos préférences et la sécurité de votre compte.
        - region [ref=e54]:
          - generic [ref=e55]:
            - generic [aria-hidden] [ref=e56]: FM
            - button "Choisir une photo" [ref=e58] [cursor=pointer]
            - paragraph [ref=e64]: JPEG, PNG ou WebP, 2 Mo au plus.
          - generic [ref=e65]:
            - heading "Fatou Mbaye" [level=2] [ref=e66]
            - generic [ref=e67]:
              - generic [ref=e68]:
                - term [ref=e69]:
                  - generic [ref=e72]: Téléphone
                - definition [ref=e73]: +221 70 000 01 05
              - generic [ref=e74]:
                - term [ref=e75]:
                  - generic [ref=e79]: Email
                - definition [ref=e80]: fatou.mbaye@demo.eventvillage.local
              - generic [ref=e81]:
                - term [ref=e82]:
                  - generic [ref=e86]: "Rôle :"
                - definition [ref=e87]: Client
              - generic [ref=e88]:
                - term [ref=e89]:
                  - generic [ref=e93]: Statut du compte
                - definition [ref=e94]: Compte actif
        - region [ref=e95]:
          - heading "Votre année 2026" [level=2] [ref=e96]
          - generic [ref=e97]:
            - generic [ref=e98]:
              - term [ref=e99]: Ce mois-ci
              - definition [ref=e100]: 40 425 F CFA
              - definition [ref=e101]: dépensés
            - generic [ref=e102]:
              - term [ref=e103]: Cette année
              - definition [ref=e104]: 40 425 F CFA
              - definition [ref=e105]: dépensés
            - generic [ref=e106]:
              - term [ref=e107]: Sorties cette année
              - definition [ref=e108]: 2 sorties
        - region [ref=e109]:
          - heading "Mes informations" [level=2] [ref=e110]
          - generic [ref=e111]:
            - generic [ref=e112]:
              - generic [ref=e113]:
                - generic [ref=e114]: Prénom
                - textbox "Prénom" [ref=e116]: Fatou
              - generic [ref=e117]:
                - generic [ref=e118]: Nom
                - textbox "Nom" [ref=e120]: Mbaye
            - generic [ref=e121]:
              - generic [ref=e122]: Adresse email
              - textbox "Adresse email" [ref=e124]: fatou.mbaye.pro@demo.eventvillage.local
              - paragraph [ref=e125]: "Recommandé : recevez vos billets et confirmations par email"
            - status [ref=e126]:
              - generic [ref=e132]:
                - paragraph [ref=e133]: Adresse email non vérifiée
                - generic [ref=e134]: "fatou.mbaye.pro@demo.eventvillage.local : ouvrez le lien reçu par email pour la vérifier. En attendant, connectez-vous avec votre numéro."
              - button "Recevoir le lien de vérification" [ref=e136] [cursor=pointer]
            - button "Enregistrer le profil" [ref=e142] [cursor=pointer]
          - generic [ref=e149]:
            - generic [ref=e150]:
              - paragraph [ref=e151]: Numéro de téléphone
              - paragraph [ref=e152]: Un code envoyé au nouveau numéro confirme le changement.
            - button "Changer de numéro" [ref=e153] [cursor=pointer]
          - generic [ref=e155]:
            - generic [ref=e156]:
              - paragraph [ref=e157]: Mot de passe
              - paragraph [ref=e158]: Les autres appareils seront déconnectés.
            - button "Changer de mot de passe" [ref=e159] [cursor=pointer]
        - region [ref=e161]:
          - heading "Mon activité" [level=2] [ref=e162]
          - list [ref=e163]:
            - listitem [ref=e164]:
              - link "Mes billets Vos billets, leur QR code et vos transferts" [ref=e165] [cursor=pointer]:
                - /url: /tickets
                - generic [ref=e170]:
                  - generic [ref=e171]: Mes billets
                  - generic [ref=e172]: Vos billets, leur QR code et vos transferts
            - listitem [ref=e175]:
              - link "Mes favoris Les événements que vous avez gardés avec le cœur" [ref=e176] [cursor=pointer]:
                - /url: /profile/favoris
                - generic [ref=e181]:
                  - generic [ref=e182]: Mes favoris
                  - generic [ref=e183]: Les événements que vous avez gardés avec le cœur
            - listitem [ref=e186]:
              - link "Mes paiements L’historique de vos paiements et de vos remboursements" [ref=e187] [cursor=pointer]:
                - /url: /profile/payments
                - generic [ref=e192]:
                  - generic [ref=e193]: Mes paiements
                  - generic [ref=e194]: L’historique de vos paiements et de vos remboursements
            - listitem [ref=e197]:
              - link "Portefeuille de parrainage Vos gains de parrainage et vos demandes de retrait" [ref=e198] [cursor=pointer]:
                - /url: /wallet
                - generic [ref=e204]:
                  - generic [ref=e205]: Portefeuille de parrainage
                  - generic [ref=e206]: Vos gains de parrainage et vos demandes de retrait
        - region [ref=e209]:
          - heading "Préférences" [level=2] [ref=e210]
          - link "Préférences de notification Rappels, changements d’événement, SMS et notifications sur cet appareil" [ref=e211] [cursor=pointer]:
            - /url: /profile/notifications
            - generic [ref=e217]:
              - generic [ref=e218]: Préférences de notification
              - generic [ref=e219]: Rappels, changements d’événement, SMS et notifications sur cet appareil
          - generic [ref=e222]:
            - heading "Affichage" [level=3] [ref=e223]
            - group "Affichage" [ref=e224]:
              - button "Clair" [ref=e225] [cursor=pointer]
              - button "Sombre" [pressed] [ref=e233] [cursor=pointer]
              - button "Système" [ref=e237] [cursor=pointer]
        - region [ref=e241]:
          - generic [ref=e247]:
            - heading "Sécurité" [level=2] [ref=e248]
            - paragraph [ref=e249]: « Se déconnecter » ferme seulement cet appareil.
          - button "Se déconnecter" [ref=e250] [cursor=pointer]
          - button "Déconnecter tous mes appareils" [ref=e256] [cursor=pointer]
          - button "Supprimer mon compte" [ref=e262] [cursor=pointer]
  - contentinfo [ref=e269]:
    - heading "Pied de page" [level=2] [ref=e270]
    - generic [ref=e271]:
      - generic [ref=e272]:
        - paragraph [ref=e273]: Event Village
        - paragraph [ref=e274]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e275]:
        - paragraph [ref=e276]: Sortir
        - list [ref=e277]:
          - listitem [ref=e278]:
            - link "Explorer" [ref=e279] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e280]:
            - link "Ce week-end" [ref=e281] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e282]:
            - link "Gratuits" [ref=e283] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e284]:
        - paragraph [ref=e285]: Réserver
        - list [ref=e286]:
          - listitem [ref=e287]:
            - link "Salles de fête" [ref=e288] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e289]:
            - link "Restaurants et tables" [ref=e290] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e291]:
        - paragraph [ref=e292]: Professionnels
        - list [ref=e293]:
          - listitem [ref=e294]:
            - link "Vendre mes billets" [ref=e295] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e296]:
            - link "Proposer ma salle" [ref=e297] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e298]:
        - paragraph [ref=e299]: Aide
        - list [ref=e300]:
          - listitem [ref=e301]:
            - link "Aide et contact" [ref=e302] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e304]:
            - link "Conditions" [ref=e305] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e306]:
            - link "Confidentialité" [ref=e307] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e308]:
            - link "Mentions légales" [ref=e309] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e310]:
      - generic [ref=e311]: © Event Village 2026
  - alert [ref=e312]
  - dialog [ref=e315]:
    - generic [ref=e316]:
      - generic [ref=e322]:
        - heading "Changer mon mot de passe" [level=2] [ref=e323]
        - paragraph [ref=e324]: Les autres appareils seront déconnectés ; celui-ci reste connecté.
      - button "Fermer" [ref=e325] [cursor=pointer]
    - generic [ref=e331]:
      - generic [ref=e332]:
        - generic [ref=e333]:
          - generic [ref=e334]:
            - text: Mot de passe actuel*
            - generic [ref=e335]: (obligatoire)
          - button "Afficher les mots de passe" [ref=e337] [cursor=pointer]
        - textbox "Mot de passe actuel (obligatoire)" [active] [ref=e342]
      - generic [ref=e344]:
        - generic [ref=e346]:
          - text: Nouveau mot de passe*
          - generic [ref=e347]: (obligatoire)
        - textbox "Nouveau mot de passe (obligatoire)" [ref=e348]
        - paragraph [ref=e349]: 10 caractères au moins. Une phrase de plusieurs mots est idéale ; majuscules et caractères spéciaux sont facultatifs.
      - generic [ref=e350]:
        - generic [ref=e352]:
          - text: Confirmer le nouveau mot de passe*
          - generic [ref=e353]: (obligatoire)
        - textbox "Confirmer le nouveau mot de passe (obligatoire)" [ref=e354]
    - generic [ref=e356]:
      - button "Annuler" [ref=e357] [cursor=pointer]
      - button "Changer le mot de passe" [ref=e359] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de profil-mot-de-passe__ordinateur__sombre.png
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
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
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
            - heading "Mon profil" [level=1] [ref=e38]
            - paragraph [ref=e39]: Vos coordonnées, vos préférences et la sécurité de votre compte.
          - region [ref=e40]:
            - generic [ref=e41]:
              - generic [aria-hidden] [ref=e42]: FM
              - button "Choisir une photo" [ref=e44] [cursor=pointer]
              - paragraph [ref=e50]: JPEG, PNG ou WebP, 2 Mo au plus.
            - generic [ref=e51]:
              - heading "Fatou Mbaye" [level=2] [ref=e52]
              - generic [ref=e53]:
                - generic [ref=e54]:
                  - term [ref=e55]:
                    - generic [ref=e58]: Téléphone
                  - definition [ref=e59]: +221 70 000 01 05
                - generic [ref=e60]:
                  - term [ref=e61]:
                    - generic [ref=e65]: Email
                  - definition [ref=e66]: fatou.mbaye@demo.eventvillage.local
                - generic [ref=e67]:
                  - term [ref=e68]:
                    - generic [ref=e72]: "Rôle :"
                  - definition [ref=e73]: Client
                - generic [ref=e74]:
                  - term [ref=e75]:
                    - generic [ref=e79]: Statut du compte
                  - definition [ref=e80]: Compte actif
          - region [ref=e81]:
            - heading "Votre année 2026" [level=2] [ref=e82]
            - generic [ref=e83]:
              - generic [ref=e84]:
                - term [ref=e85]: Ce mois-ci
                - definition [ref=e86]: 40 425 F CFA
                - definition [ref=e87]: dépensés
              - generic [ref=e88]:
                - term [ref=e89]: Cette année
                - definition [ref=e90]: 40 425 F CFA
                - definition [ref=e91]: dépensés
              - generic [ref=e92]:
                - term [ref=e93]: Sorties cette année
                - definition [ref=e94]: 2 sorties
          - region [ref=e95]:
            - heading "Mes informations" [level=2] [ref=e96]
            - generic [ref=e97]:
              - generic [ref=e98]:
                - generic [ref=e99]:
                  - generic [ref=e100]: Prénom
                  - textbox "Prénom" [ref=e102]: Fatou
                - generic [ref=e103]:
                  - generic [ref=e104]: Nom
                  - textbox "Nom" [ref=e106]: Mbaye
              - generic [ref=e107]:
                - generic [ref=e108]: Adresse email
                - textbox "Adresse email" [ref=e110]: fatou.mbaye.pro@demo.eventvillage.local
                - paragraph [ref=e111]: "Recommandé : recevez vos billets et confirmations par email"
              - status [ref=e112]:
                - generic [ref=e118]:
                  - paragraph [ref=e119]: Adresse email non vérifiée
                  - generic [ref=e120]: "fatou.mbaye.pro@demo.eventvillage.local : ouvrez le lien reçu par email pour la vérifier. En attendant, connectez-vous avec votre numéro."
                - button "Recevoir le lien de vérification" [ref=e122] [cursor=pointer]
              - button "Enregistrer le profil" [ref=e128] [cursor=pointer]
            - generic [ref=e135]:
              - generic [ref=e136]:
                - paragraph [ref=e137]: Numéro de téléphone
                - paragraph [ref=e138]: Un code envoyé au nouveau numéro confirme le changement.
              - button "Changer de numéro" [ref=e139] [cursor=pointer]
            - generic [ref=e141]:
              - generic [ref=e142]:
                - paragraph [ref=e143]: Mot de passe
                - paragraph [ref=e144]: Les autres appareils seront déconnectés.
              - button "Changer de mot de passe" [ref=e145] [cursor=pointer]
          - region [ref=e147]:
            - heading "Mon activité" [level=2] [ref=e148]
            - list [ref=e149]:
              - listitem [ref=e150]:
                - link "Mes billets Vos billets, leur QR code et vos transferts" [ref=e151] [cursor=pointer]:
                  - /url: /tickets
                  - generic [ref=e156]:
                    - generic [ref=e157]: Mes billets
                    - generic [ref=e158]: Vos billets, leur QR code et vos transferts
              - listitem [ref=e161]:
                - link "Mes favoris Les événements que vous avez gardés avec le cœur" [ref=e162] [cursor=pointer]:
                  - /url: /profile/favoris
                  - generic [ref=e167]:
                    - generic [ref=e168]: Mes favoris
                    - generic [ref=e169]: Les événements que vous avez gardés avec le cœur
              - listitem [ref=e172]:
                - link "Mes paiements L’historique de vos paiements et de vos remboursements" [ref=e173] [cursor=pointer]:
                  - /url: /profile/payments
                  - generic [ref=e178]:
                    - generic [ref=e179]: Mes paiements
                    - generic [ref=e180]: L’historique de vos paiements et de vos remboursements
              - listitem [ref=e183]:
                - link "Portefeuille de parrainage Vos gains de parrainage et vos demandes de retrait" [ref=e184] [cursor=pointer]:
                  - /url: /wallet
                  - generic [ref=e190]:
                    - generic [ref=e191]: Portefeuille de parrainage
                    - generic [ref=e192]: Vos gains de parrainage et vos demandes de retrait
          - region [ref=e195]:
            - heading "Préférences" [level=2] [ref=e196]
            - link "Préférences de notification Rappels, changements d’événement, SMS et notifications sur cet appareil" [ref=e197] [cursor=pointer]:
              - /url: /profile/notifications
              - generic [ref=e203]:
                - generic [ref=e204]: Préférences de notification
                - generic [ref=e205]: Rappels, changements d’événement, SMS et notifications sur cet appareil
            - generic [ref=e208]:
              - heading "Affichage" [level=3] [ref=e209]
              - group "Affichage" [ref=e210]:
                - button "Clair" [ref=e211] [cursor=pointer]
                - button "Sombre" [pressed] [ref=e219] [cursor=pointer]
                - button "Système" [ref=e223] [cursor=pointer]
          - region [ref=e227]:
            - generic [ref=e233]:
              - heading "Sécurité" [level=2] [ref=e234]
              - paragraph [ref=e235]: « Se déconnecter » ferme seulement cet appareil.
            - button "Se déconnecter" [ref=e236] [cursor=pointer]
            - button "Déconnecter tous mes appareils" [ref=e242] [cursor=pointer]
            - button "Supprimer mon compte" [ref=e248] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e254]:
        - link "Accueil" [ref=e256] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e262] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e268] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e273] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e278]: "13"
          - generic [ref=e279]:
            - text: Notifications
            - generic [ref=e280]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e281] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e288]:
    - heading "Pied de page" [level=2] [ref=e289]
    - generic [ref=e290]:
      - generic [ref=e291]:
        - paragraph [ref=e292]: Event Village
        - paragraph [ref=e293]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e294]:
        - paragraph [ref=e295]: Sortir
        - list [ref=e296]:
          - listitem [ref=e297]:
            - link "Explorer les événements" [ref=e298] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e299]:
            - link "Aujourd’hui" [ref=e300] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e301]:
            - link "Ce week-end" [ref=e302] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e303]:
            - link "Événements gratuits" [ref=e304] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e305]:
        - paragraph [ref=e306]: Services
        - list [ref=e307]:
          - listitem [ref=e308]:
            - link "Billetterie" [ref=e309] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e310]:
            - link "Salles de fête" [ref=e311] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e312]:
            - link "Restaurants et tables" [ref=e313] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e314]:
        - paragraph [ref=e315]: Mon compte
        - list [ref=e316]:
          - listitem [ref=e317]:
            - link "Mes billets" [ref=e318] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e319]:
            - link "Mes commandes" [ref=e320] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e321]:
            - link "Notifications" [ref=e322] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e323]:
            - link "Mon profil" [ref=e324] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e325]:
        - paragraph [ref=e326]: Professionnels
        - list [ref=e327]:
          - listitem [ref=e328]:
            - link "Vendre mes billets" [ref=e329] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e330]:
            - link "Proposer ma salle ou mon restaurant" [ref=e331] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e332]:
        - paragraph [ref=e333]: Event Village
        - list [ref=e334]:
          - listitem [ref=e335]:
            - link "Aide et contact" [ref=e336] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e337]:
            - link "Conditions générales" [ref=e338] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e339]:
            - link "Confidentialité" [ref=e340] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e341]:
            - link "Mentions légales" [ref=e342] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e343]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e344]
  - dialog [ref=e347]:
    - generic [ref=e348]:
      - generic [ref=e354]:
        - heading "Changer mon mot de passe" [level=2] [ref=e355]
        - paragraph [ref=e356]: Les autres appareils seront déconnectés ; celui-ci reste connecté.
      - button "Fermer" [ref=e357] [cursor=pointer]
    - generic [ref=e363]:
      - generic [ref=e364]:
        - generic [ref=e365]:
          - generic [ref=e366]:
            - text: Mot de passe actuel*
            - generic [ref=e367]: (obligatoire)
          - button "Afficher les mots de passe" [ref=e369] [cursor=pointer]
        - textbox "Mot de passe actuel (obligatoire)" [active] [ref=e374]
      - generic [ref=e376]:
        - generic [ref=e378]:
          - text: Nouveau mot de passe*
          - generic [ref=e379]: (obligatoire)
        - textbox "Nouveau mot de passe (obligatoire)" [ref=e380]
        - paragraph [ref=e381]: 10 caractères au moins. Une phrase de plusieurs mots est idéale ; majuscules et caractères spéciaux sont facultatifs.
      - generic [ref=e382]:
        - generic [ref=e384]:
          - text: Confirmer le nouveau mot de passe*
          - generic [ref=e385]: (obligatoire)
        - textbox "Confirmer le nouveau mot de passe (obligatoire)" [ref=e386]
    - generic [ref=e388]:
      - button "Annuler" [ref=e389] [cursor=pointer]
      - button "Changer le mot de passe" [ref=e391] [cursor=pointer]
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
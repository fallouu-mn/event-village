# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> salles-fiche — Fiche d’une salle validée (photo, équipements, conditions, disponibilités)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-fiche__mobile__sombre.png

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
          - link "Toutes les salles" [ref=e35] [cursor=pointer]:
            - /url: /halls
          - generic [ref=e40]:
            - article [ref=e41]:
              - region "Photos de la salle Salle des Fromagers" [ref=e42]:
                - generic [ref=e43]:
                  - img "Photo 1 sur 1 de la salle Salle des Fromagers" [ref=e45]
                  - button "Voir la photo 1 sur 1 en plein écran" [ref=e46]
                  - button "Voir les photos en plein écran" [ref=e48] [cursor=pointer]
              - generic [ref=e55]:
                - heading "Salle des Fromagers" [level=1] [ref=e56]
                - paragraph [ref=e57]:
                  - generic [ref=e61]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
                - paragraph [ref=e62]:
                  - generic [ref=e63]: Proposée par
                  - link "Baobab Scène" [ref=e64] [cursor=pointer]:
                    - /url: /p/baobab-scene
              - list "L’essentiel" [ref=e65]:
                - listitem [ref=e66]:
                  - generic [ref=e73]:
                    - paragraph [ref=e74]: Jusqu’à 350 invités
                    - paragraph [ref=e75]: Capacité indiquée par la salle
                - listitem [ref=e76]:
                  - generic [ref=e81]:
                    - paragraph [ref=e82]: 450 000 F CFA par jour
                    - paragraph [ref=e83]: ou 60 000 F CFA par heure
              - link "Choisir une date et réserver" [ref=e84] [cursor=pointer]:
                - /url: "#reserver"
              - region [ref=e86]:
                - heading "À propos de la salle" [level=2] [ref=e87]
                - paragraph [ref=e88]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
              - region [ref=e89]:
                - heading "Équipements" [level=2] [ref=e90]
                - list [ref=e91]:
                  - listitem [ref=e92]:
                    - generic [ref=e95]: Climatisation
                  - listitem [ref=e96]:
                    - generic [ref=e99]: Sonorisation
                  - listitem [ref=e100]:
                    - generic [ref=e103]: Scène
                  - listitem [ref=e104]:
                    - generic [ref=e107]: Piste de danse
                  - listitem [ref=e108]:
                    - generic [ref=e111]: Cuisine équipée
                  - listitem [ref=e112]:
                    - generic [ref=e115]: Parking surveillé
                  - listitem [ref=e116]:
                    - generic [ref=e119]: Groupe électrogène
                  - listitem [ref=e120]:
                    - generic [ref=e123]: Terrasse
              - region [ref=e124]:
                - heading "Adresse" [level=2] [ref=e125]
                - paragraph [ref=e126]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
                - generic [ref=e127]:
                  - img "Salle des Fromagers, 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar" [ref=e134]:
                    - generic [ref=e135]: Salle des Fromagers
                  - button "Afficher la carte" [ref=e139] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e144] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.6712,-17.437
              - region [ref=e154]:
                - heading "Paiement et annulation" [level=2] [ref=e155]
                - generic [ref=e156]:
                  - generic [ref=e157]:
                    - heading "Acompte" [level=3] [ref=e158]
                    - paragraph [ref=e159]: Acompte de 40 % du prix, plus sa part des frais de service.
                  - generic [ref=e160]:
                    - heading "Solde" [level=3] [ref=e161]
                    - paragraph [ref=e162]: Le reste est à payer au plus tard 7 jours avant la date. Pour une date plus proche, tout se paie en une fois.
                  - generic [ref=e163]:
                    - heading "Délai pour payer" [level=3] [ref=e164]
                    - paragraph [ref=e165]: La date est gardée 15 minutes pour payer, par Wave ou Orange Money. Sans paiement, elle est libérée.
                  - generic [ref=e166]:
                    - heading "Frais de service" [level=3] [ref=e167]
                    - paragraph [ref=e168]: Ils s’ajoutent au prix ; leur montant exact s’affiche avant de payer.
                  - generic [ref=e169]:
                    - heading "Conditions d’annulation" [level=3] [ref=e170]
                    - paragraph [ref=e171]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
              - region [ref=e172]:
                - heading "Disponibilités" [level=2] [ref=e173]
                - generic [ref=e175]:
                  - generic [ref=e176]:
                    - button "Mois précédent" [disabled] [ref=e177]
                    - heading "Décembre 2026" [level=3] [ref=e181]
                    - button "Mois suivant" [ref=e182] [cursor=pointer]
                  - list "Jours de Décembre 2026" [ref=e187]:
                    - listitem [ref=e188]:
                      - button "Dimanche 13 décembre 2026, aujourd’hui, libre" [ref=e189] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e191]: dim.
                        - generic [aria-hidden] [ref=e192]: "13"
                    - listitem [ref=e195]:
                      - button "Lundi 14 décembre 2026, libre" [ref=e196] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e198]: lun.
                        - generic [aria-hidden] [ref=e199]: "14"
                    - listitem [ref=e202]:
                      - button "Mardi 15 décembre 2026, libre" [ref=e203] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e205]: mar.
                        - generic [aria-hidden] [ref=e206]: "15"
                    - listitem [ref=e209]:
                      - button "Mercredi 16 décembre 2026, libre" [ref=e210] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e212]: mer.
                        - generic [aria-hidden] [ref=e213]: "16"
                    - listitem [ref=e216]:
                      - button "Jeudi 17 décembre 2026, libre" [ref=e217] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e219]: jeu.
                        - generic [aria-hidden] [ref=e220]: "17"
                    - listitem [ref=e223]:
                      - button "Vendredi 18 décembre 2026, libre" [ref=e224] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e226]: ven.
                        - generic [aria-hidden] [ref=e227]: "18"
                    - listitem [ref=e230]:
                      - button "Samedi 19 décembre 2026, libre" [ref=e231] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e233]: sam.
                        - generic [aria-hidden] [ref=e234]: "19"
                    - listitem [ref=e237]:
                      - button "Dimanche 20 décembre 2026, libre" [ref=e238] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e240]: dim.
                        - generic [aria-hidden] [ref=e241]: "20"
                    - listitem [ref=e244]:
                      - button "Lundi 21 décembre 2026, libre" [ref=e245] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e247]: lun.
                        - generic [aria-hidden] [ref=e248]: "21"
                    - listitem [ref=e251]:
                      - button "Mardi 22 décembre 2026, libre" [ref=e252] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e254]: mar.
                        - generic [aria-hidden] [ref=e255]: "22"
                    - listitem [ref=e258]:
                      - button "Mercredi 23 décembre 2026, libre" [ref=e259] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e261]: mer.
                        - generic [aria-hidden] [ref=e262]: "23"
                    - listitem [ref=e265]:
                      - button "Jeudi 24 décembre 2026, libre" [ref=e266] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e268]: jeu.
                        - generic [aria-hidden] [ref=e269]: "24"
                    - listitem [ref=e272]:
                      - button "Vendredi 25 décembre 2026, libre" [ref=e273] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e275]: ven.
                        - generic [aria-hidden] [ref=e276]: "25"
                    - listitem [ref=e279]:
                      - button "Samedi 26 décembre 2026, libre" [ref=e280] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e282]: sam.
                        - generic [aria-hidden] [ref=e283]: "26"
                    - listitem [ref=e286]:
                      - button "Dimanche 27 décembre 2026, libre" [ref=e287] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e289]: dim.
                        - generic [aria-hidden] [ref=e290]: "27"
                    - listitem [ref=e293]:
                      - button "Lundi 28 décembre 2026, libre" [ref=e294] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e296]: lun.
                        - generic [aria-hidden] [ref=e297]: "28"
                    - listitem [ref=e300]:
                      - button "Mardi 29 décembre 2026, libre" [ref=e301] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e303]: mar.
                        - generic [aria-hidden] [ref=e304]: "29"
                    - listitem [ref=e307]:
                      - button "Mercredi 30 décembre 2026, libre" [ref=e308] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e310]: mer.
                        - generic [aria-hidden] [ref=e311]: "30"
                    - listitem [ref=e314]:
                      - button "Jeudi 31 décembre 2026, libre" [ref=e315] [cursor=pointer]:
                        - generic [aria-hidden] [ref=e317]: jeu.
                        - generic [aria-hidden] [ref=e318]: "31"
                  - list "Légende du calendrier" [ref=e321]:
                    - listitem [ref=e322]:
                      - generic [ref=e324]: "5"
                      - text: Libre
                    - listitem [ref=e327]:
                      - generic [ref=e329]: "5"
                      - text: Pris en partie (à l’heure)
                    - listitem [ref=e333]:
                      - generic [ref=e335]: "5"
                      - text: Déjà réservé
                    - listitem [ref=e339]:
                      - generic [ref=e341]: "5"
                      - text: Passé
                    - listitem [ref=e343]:
                      - generic [ref=e345]: "5"
                      - text: Votre date
                    - listitem [ref=e349]:
                      - generic [aria-hidden] [ref=e350]: "5"
                      - text: Aujourd’hui
              - paragraph [ref=e351]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e352] [cursor=pointer]:
                  - /url: /signaler?type=HALL&id=fe2d4fa1-7b98-417b-b0e1-a29b8b9e9602
            - complementary [ref=e353]:
              - generic [ref=e354]:
                - generic [ref=e355]:
                  - heading "Réserver la salle" [level=2] [ref=e356]
                  - paragraph [ref=e357]: 450 000 F CFA par jour ou 60 000 F CFA par heure, frais de service en plus.
                - group "Durée de la location" [ref=e358]:
                  - button "À la journée" [pressed] [ref=e359] [cursor=pointer]:
                    - generic [aria-hidden] [ref=e360]: ✓
                    - text: À la journée
                  - button "À l’heure" [ref=e363] [cursor=pointer]
                - generic [ref=e367]:
                  - generic [ref=e368]:
                    - generic [ref=e369]: Date
                    - textbox "Date" [ref=e371]
                    - paragraph [ref=e372]: Ou touchez un jour libre du calendrier.
                  - generic [ref=e373]:
                    - generic [ref=e374]: Nombre de jours
                    - combobox "Nombre de jours" [ref=e377] [cursor=pointer]:
                      - option "1 jour" [selected]
                      - option "2 jours"
                      - option "3 jours"
                      - option "4 jours"
                      - option "5 jours"
                      - option "6 jours"
                      - option "7 jours"
                      - option "8 jours"
                      - option "9 jours"
                      - option "10 jours"
                      - option "11 jours"
                      - option "12 jours"
                      - option "13 jours"
                      - option "14 jours"
                      - option "15 jours"
                      - option "16 jours"
                      - option "17 jours"
                      - option "18 jours"
                      - option "19 jours"
                      - option "20 jours"
                      - option "21 jours"
                      - option "22 jours"
                      - option "23 jours"
                      - option "24 jours"
                      - option "25 jours"
                      - option "26 jours"
                      - option "27 jours"
                      - option "28 jours"
                      - option "29 jours"
                      - option "30 jours"
                - status [ref=e378]
                - paragraph [ref=e380]: Choisissez une date pour voir le prix exact, l’acompte et les conditions.
                - generic [ref=e381]:
                  - button "Réserver et payer l’acompte" [disabled] [ref=e382]
                  - paragraph [ref=e384]: Après la réservation, la date vous est gardée 15 minutes, le temps de payer par Wave ou Orange Money.
    - navigation "Navigation rapide":
      - generic [ref=e385]:
        - link "Accueil" [ref=e387] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e393] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e399] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e404] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e409]: "13"
          - generic [ref=e410]:
            - text: Notifications
            - generic [ref=e411]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e412] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e419]:
    - heading "Pied de page" [level=2] [ref=e420]
    - generic [ref=e421]:
      - generic [ref=e422]:
        - paragraph [ref=e423]: Event Village
        - paragraph [ref=e424]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e425]:
        - paragraph [ref=e426]: Sortir
        - list [ref=e427]:
          - listitem [ref=e428]:
            - link "Explorer les événements" [ref=e429] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e430]:
            - link "Aujourd’hui" [ref=e431] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e432]:
            - link "Ce week-end" [ref=e433] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e434]:
            - link "Événements gratuits" [ref=e435] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e436]:
        - paragraph [ref=e437]: Services
        - list [ref=e438]:
          - listitem [ref=e439]:
            - link "Billetterie" [ref=e440] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e441]:
            - link "Salles de fête" [ref=e442] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e443]:
            - link "Restaurants et tables" [ref=e444] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e445]:
        - paragraph [ref=e446]: Mon compte
        - list [ref=e447]:
          - listitem [ref=e448]:
            - link "Mes billets" [ref=e449] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e450]:
            - link "Mes commandes" [ref=e451] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e452]:
            - link "Notifications" [ref=e453] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e454]:
            - link "Mon profil" [ref=e455] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e456]:
        - paragraph [ref=e457]: Professionnels
        - list [ref=e458]:
          - listitem [ref=e459]:
            - link "Vendre mes billets" [ref=e460] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e461]:
            - link "Proposer ma salle ou mon restaurant" [ref=e462] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e463]:
        - paragraph [ref=e464]: Event Village
        - list [ref=e465]:
          - listitem [ref=e466]:
            - link "Aide et contact" [ref=e467] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e468]:
            - link "Conditions générales" [ref=e469] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e470]:
            - link "Confidentialité" [ref=e471] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e472]:
            - link "Mentions légales" [ref=e473] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e474]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e475]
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
      |                                                                   ^ Error: contrôles bloquants de salles-fiche__mobile__sombre.png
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
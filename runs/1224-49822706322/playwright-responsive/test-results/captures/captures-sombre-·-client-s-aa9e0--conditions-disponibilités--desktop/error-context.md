# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> salles-fiche — Fiche d’une salle validée (photo, équipements, conditions, disponibilités)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de salles-fiche__ordinateur__sombre.png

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
        - link "Toutes les salles" [ref=e50] [cursor=pointer]:
          - /url: /halls
        - generic [ref=e55]:
          - article [ref=e56]:
            - region "Photos de la salle Salle des Fromagers" [ref=e57]:
              - generic [ref=e58]:
                - img "Photo 1 sur 1 de la salle Salle des Fromagers" [ref=e60]
                - button "Voir la photo 1 sur 1 en plein écran" [ref=e61]
                - button "Voir les photos en plein écran" [ref=e63] [cursor=pointer]
            - generic [ref=e70]:
              - heading "Salle des Fromagers" [level=1] [ref=e71]
              - paragraph [ref=e72]:
                - generic [ref=e76]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - paragraph [ref=e77]:
                - generic [ref=e78]: Proposée par
                - link "Baobab Scène" [ref=e79] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=e80]:
              - listitem [ref=e81]:
                - generic [ref=e88]:
                  - paragraph [ref=e89]: Jusqu’à 350 invités
                  - paragraph [ref=e90]: Capacité indiquée par la salle
              - listitem [ref=e91]:
                - generic [ref=e96]:
                  - paragraph [ref=e97]: 450 000 F CFA par jour
                  - paragraph [ref=e98]: ou 60 000 F CFA par heure
            - region [ref=e99]:
              - heading "À propos de la salle" [level=2] [ref=e100]
              - paragraph [ref=e101]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
            - region [ref=e102]:
              - heading "Équipements" [level=2] [ref=e103]
              - list [ref=e104]:
                - listitem [ref=e105]:
                  - generic [ref=e108]: Climatisation
                - listitem [ref=e109]:
                  - generic [ref=e112]: Sonorisation
                - listitem [ref=e113]:
                  - generic [ref=e116]: Scène
                - listitem [ref=e117]:
                  - generic [ref=e120]: Piste de danse
                - listitem [ref=e121]:
                  - generic [ref=e124]: Cuisine équipée
                - listitem [ref=e125]:
                  - generic [ref=e128]: Parking surveillé
                - listitem [ref=e129]:
                  - generic [ref=e132]: Groupe électrogène
                - listitem [ref=e133]:
                  - generic [ref=e136]: Terrasse
            - region [ref=e137]:
              - heading "Adresse" [level=2] [ref=e138]
              - paragraph [ref=e139]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - generic [ref=e140]:
                - img "Salle des Fromagers, 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar" [ref=e147]:
                  - generic [ref=e148]: Salle des Fromagers
                - button "Afficher la carte" [ref=e152] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e157] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6712,-17.437
            - region [ref=e167]:
              - heading "Paiement et annulation" [level=2] [ref=e168]
              - generic [ref=e169]:
                - generic [ref=e170]:
                  - heading "Acompte" [level=3] [ref=e171]
                  - paragraph [ref=e172]: Acompte de 40 % du prix, plus sa part des frais de service.
                - generic [ref=e173]:
                  - heading "Solde" [level=3] [ref=e174]
                  - paragraph [ref=e175]: Le reste est à payer au plus tard 7 jours avant la date. Pour une date plus proche, tout se paie en une fois.
                - generic [ref=e176]:
                  - heading "Délai pour payer" [level=3] [ref=e177]
                  - paragraph [ref=e178]: La date est gardée 15 minutes pour payer, par Wave ou Orange Money. Sans paiement, elle est libérée.
                - generic [ref=e179]:
                  - heading "Frais de service" [level=3] [ref=e180]
                  - paragraph [ref=e181]: Ils s’ajoutent au prix ; leur montant exact s’affiche avant de payer.
                - generic [ref=e182]:
                  - heading "Conditions d’annulation" [level=3] [ref=e183]
                  - paragraph [ref=e184]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - region [ref=e185]:
              - heading "Disponibilités" [level=2] [ref=e186]
              - generic [ref=e188]:
                - generic [ref=e189]:
                  - button "Mois précédent" [disabled] [ref=e190]
                  - heading "Décembre 2026" [level=3] [ref=e194]
                  - button "Mois suivant" [ref=e195] [cursor=pointer]
                - generic [ref=e200]:
                  - generic [aria-hidden] [ref=e201]:
                    - generic [ref=e202]: lun.
                    - generic [ref=e203]: mar.
                    - generic [ref=e204]: mer.
                    - generic [ref=e205]: jeu.
                    - generic [ref=e206]: ven.
                    - generic [ref=e207]: sam.
                    - generic [ref=e208]: dim.
                  - list "Jours de Décembre 2026" [ref=e209]:
                    - listitem [aria-hidden] [ref=e210]
                    - listitem [ref=e211]:
                      - button "Mardi 1 décembre 2026, passé" [disabled] [ref=e212]:
                        - generic [ref=e213]: "1"
                    - listitem [ref=e215]:
                      - button "Mercredi 2 décembre 2026, passé" [disabled] [ref=e216]:
                        - generic [ref=e217]: "2"
                    - listitem [ref=e219]:
                      - button "Jeudi 3 décembre 2026, passé" [disabled] [ref=e220]:
                        - generic [ref=e221]: "3"
                    - listitem [ref=e223]:
                      - button "Vendredi 4 décembre 2026, passé" [disabled] [ref=e224]:
                        - generic [ref=e225]: "4"
                    - listitem [ref=e227]:
                      - button "Samedi 5 décembre 2026, passé" [disabled] [ref=e228]:
                        - generic [ref=e229]: "5"
                    - listitem [ref=e231]:
                      - button "Dimanche 6 décembre 2026, passé" [disabled] [ref=e232]:
                        - generic [ref=e233]: "6"
                    - listitem [ref=e235]:
                      - button "Lundi 7 décembre 2026, passé" [disabled] [ref=e236]:
                        - generic [ref=e237]: "7"
                    - listitem [ref=e239]:
                      - button "Mardi 8 décembre 2026, passé" [disabled] [ref=e240]:
                        - generic [ref=e241]: "8"
                    - listitem [ref=e243]:
                      - button "Mercredi 9 décembre 2026, passé" [disabled] [ref=e244]:
                        - generic [ref=e245]: "9"
                    - listitem [ref=e247]:
                      - button "Jeudi 10 décembre 2026, passé" [disabled] [ref=e248]:
                        - generic [ref=e249]: "10"
                    - listitem [ref=e251]:
                      - button "Vendredi 11 décembre 2026, passé" [disabled] [ref=e252]:
                        - generic [ref=e253]: "11"
                    - listitem [ref=e255]:
                      - button "Samedi 12 décembre 2026, passé" [disabled] [ref=e256]:
                        - generic [ref=e257]: "12"
                    - listitem [ref=e259]:
                      - button "Dimanche 13 décembre 2026, passé" [disabled] [ref=e260]:
                        - generic [ref=e261]: "13"
                    - listitem [ref=e263]:
                      - button "Lundi 14 décembre 2026, passé" [disabled] [ref=e264]:
                        - generic [ref=e265]: "14"
                    - listitem [ref=e267]:
                      - button "Mardi 15 décembre 2026, passé" [disabled] [ref=e268]:
                        - generic [ref=e269]: "15"
                    - listitem [ref=e271]:
                      - button "Mercredi 16 décembre 2026, aujourd’hui, libre" [ref=e272] [cursor=pointer]:
                        - generic [ref=e273]: "16"
                    - listitem [ref=e276]:
                      - button "Jeudi 17 décembre 2026, libre" [ref=e277] [cursor=pointer]:
                        - generic [ref=e278]: "17"
                    - listitem [ref=e281]:
                      - button "Vendredi 18 décembre 2026, libre" [ref=e282] [cursor=pointer]:
                        - generic [ref=e283]: "18"
                    - listitem [ref=e286]:
                      - button "Samedi 19 décembre 2026, libre" [ref=e287] [cursor=pointer]:
                        - generic [ref=e288]: "19"
                    - listitem [ref=e291]:
                      - button "Dimanche 20 décembre 2026, libre" [ref=e292] [cursor=pointer]:
                        - generic [ref=e293]: "20"
                    - listitem [ref=e296]:
                      - button "Lundi 21 décembre 2026, libre" [ref=e297] [cursor=pointer]:
                        - generic [ref=e298]: "21"
                    - listitem [ref=e301]:
                      - button "Mardi 22 décembre 2026, libre" [ref=e302] [cursor=pointer]:
                        - generic [ref=e303]: "22"
                    - listitem [ref=e306]:
                      - button "Mercredi 23 décembre 2026, libre" [ref=e307] [cursor=pointer]:
                        - generic [ref=e308]: "23"
                    - listitem [ref=e311]:
                      - button "Jeudi 24 décembre 2026, libre" [ref=e312] [cursor=pointer]:
                        - generic [ref=e313]: "24"
                    - listitem [ref=e316]:
                      - button "Vendredi 25 décembre 2026, libre" [ref=e317] [cursor=pointer]:
                        - generic [ref=e318]: "25"
                    - listitem [ref=e321]:
                      - button "Samedi 26 décembre 2026, libre" [ref=e322] [cursor=pointer]:
                        - generic [ref=e323]: "26"
                    - listitem [ref=e326]:
                      - button "Dimanche 27 décembre 2026, libre" [ref=e327] [cursor=pointer]:
                        - generic [ref=e328]: "27"
                    - listitem [ref=e331]:
                      - button "Lundi 28 décembre 2026, libre" [ref=e332] [cursor=pointer]:
                        - generic [ref=e333]: "28"
                    - listitem [ref=e336]:
                      - button "Mardi 29 décembre 2026, libre" [ref=e337] [cursor=pointer]:
                        - generic [ref=e338]: "29"
                    - listitem [ref=e341]:
                      - button "Mercredi 30 décembre 2026, libre" [ref=e342] [cursor=pointer]:
                        - generic [ref=e343]: "30"
                    - listitem [ref=e346]:
                      - button "Jeudi 31 décembre 2026, libre" [ref=e347] [cursor=pointer]:
                        - generic [ref=e348]: "31"
                - list "Légende du calendrier" [ref=e351]:
                  - listitem [ref=e352]:
                    - generic [ref=e354]: "5"
                    - text: Libre
                  - listitem [ref=e357]:
                    - generic [ref=e359]: "5"
                    - text: Pris en partie (à l’heure)
                  - listitem [ref=e363]:
                    - generic [ref=e365]: "5"
                    - text: Déjà réservé
                  - listitem [ref=e369]:
                    - generic [ref=e371]: "5"
                    - text: Passé
                  - listitem [ref=e373]:
                    - generic [ref=e375]: "5"
                    - text: Votre date
                  - listitem [ref=e379]:
                    - generic [aria-hidden] [ref=e380]: "5"
                    - text: Aujourd’hui
            - paragraph [ref=e381]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e382] [cursor=pointer]:
                - /url: /signaler?type=HALL&id=cdd93089-b649-4257-b328-1f11fb27f96a
          - complementary [ref=e383]:
            - generic [ref=e384]:
              - generic [ref=e385]:
                - heading "Réserver la salle" [level=2] [ref=e386]
                - paragraph [ref=e387]: 450 000 F CFA par jour ou 60 000 F CFA par heure, frais de service en plus.
              - group "Durée de la location" [ref=e388]:
                - button "À la journée" [pressed] [ref=e389] [cursor=pointer]
                - button "À l’heure" [ref=e394] [cursor=pointer]
              - generic [ref=e398]:
                - generic [ref=e399]:
                  - generic [ref=e400]: Date
                  - textbox "Date" [ref=e402]
                  - paragraph [ref=e403]: Ou touchez un jour libre du calendrier.
                - generic [ref=e404]:
                  - generic [ref=e405]: Nombre de jours
                  - combobox "Nombre de jours" [ref=e408] [cursor=pointer]:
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
              - status [ref=e409]
              - paragraph [ref=e411]: Choisissez une date pour voir le prix exact, l’acompte et les conditions.
              - generic [ref=e412]:
                - button "Réserver et payer l’acompte" [disabled] [ref=e413]
                - paragraph [ref=e415]: Après la réservation, la date vous est gardée 15 minutes, le temps de payer par Wave ou Orange Money.
  - contentinfo [ref=e417]:
    - heading "Pied de page" [level=2] [ref=e418]
    - generic [ref=e419]:
      - generic [ref=e420]:
        - paragraph [ref=e421]: Event Village
        - paragraph [ref=e422]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e423]:
        - paragraph [ref=e424]: Sortir
        - list [ref=e425]:
          - listitem [ref=e426]:
            - link "Explorer" [ref=e427] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e428]:
            - link "Ce week-end" [ref=e429] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e430]:
            - link "Gratuits" [ref=e431] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e432]:
        - paragraph [ref=e433]: Réserver
        - list [ref=e434]:
          - listitem [ref=e435]:
            - link "Salles de fête" [ref=e436] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e437]:
            - link "Restaurants et tables" [ref=e438] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e439]:
        - paragraph [ref=e440]: Professionnels
        - list [ref=e441]:
          - listitem [ref=e442]:
            - link "Vendre mes billets" [ref=e443] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e444]:
            - link "Proposer ma salle" [ref=e445] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e446]:
        - paragraph [ref=e447]: Aide
        - list [ref=e448]:
          - listitem [ref=e449]:
            - link "Aide et contact" [ref=e450] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e452]:
            - link "Conditions" [ref=e453] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e454]:
            - link "Confidentialité" [ref=e455] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e456]:
            - link "Mentions légales" [ref=e457] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e458]:
      - generic [ref=e459]: © Event Village 2026
  - alert [ref=e460]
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
      |                                                                   ^ Error: contrôles bloquants de salles-fiche__ordinateur__sombre.png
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
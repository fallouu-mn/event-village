# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> tables-fiche — Fiche d’un établissement validé : pastilles du jour et devis (4 personnes, acompte)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de tables-fiche__ordinateur__sombre.png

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
        - link "Tous les établissements" [ref=e50] [cursor=pointer]:
          - /url: /tables
        - generic [ref=e55]:
          - article [ref=e56]:
            - region "Photos de La Terrasse du Plateau" [ref=e57]:
              - generic [ref=e58]:
                - generic [ref=e59]:
                  - button "Agrandir la photo 1 sur 2" [ref=e60]:
                    - img "Photo 1 sur 2 de La Terrasse du Plateau" [ref=e61]
                  - button "Agrandir la photo 2 sur 2" [ref=e62]
                - button "Photo précédente" [ref=e64] [cursor=pointer]
                - button "Photo suivante" [ref=e69] [cursor=pointer]
                - button "Voir les photos en plein écran" [ref=e76] [cursor=pointer]
                - generic [ref=e82]: Photo 1 sur 2
              - group "Choisir une photo" [ref=e83]:
                - button "Photo 1" [ref=e84] [cursor=pointer]
                - button "Photo 2" [ref=e85] [cursor=pointer]
            - generic [ref=e86]:
              - generic [ref=e87]: Restaurant
              - heading "La Terrasse du Plateau" [level=1] [ref=e89]
              - paragraph [ref=e90]:
                - generic [ref=e94]: 8, rue Carnot, Dakar-Plateau, Dakar
              - paragraph [ref=e95]:
                - generic [ref=e96]: Proposé par
                - link "Baobab Scène" [ref=e97] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=e98]:
              - listitem [ref=e99]:
                - generic [ref=e104]:
                  - paragraph [ref=e105]: Acompte 5 000 F CFA par personne
                  - paragraph [ref=e106]: Payé en ligne pour garder la table, frais de service en plus
              - listitem [ref=e107]:
                - generic [ref=e111]:
                  - paragraph [ref=e112]: Confirmation immédiate
                  - paragraph [ref=e113]: Votre table est confirmée tout de suite
              - listitem [ref=e114]:
                - generic [ref=e121]:
                  - paragraph [ref=e122]: De 1 à 8 personnes
                  - paragraph [ref=e123]: Selon les tables de l’établissement
              - listitem [ref=e124]:
                - generic [ref=e129]:
                  - paragraph [ref=e130]: Table pour 2 h
                  - paragraph [ref=e131]: Durée prévue pour votre repas ou votre soirée
            - region [ref=e132]:
              - heading "À propos" [level=2] [ref=e133]
              - paragraph [ref=e134]: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
            - region [ref=e135]:
              - heading "Horaires" [level=2] [ref=e136]
              - list [ref=e137]:
                - listitem [ref=e138]:
                  - generic [ref=e139]: Lundi
                  - generic [ref=e140]:
                    - generic [ref=e141]: 12 h à 15 h
                    - generic [ref=e142]: 19 h à 23 h 30
                - listitem [ref=e143]:
                  - generic [ref=e144]: Mardi
                  - generic [ref=e145]:
                    - generic [ref=e146]: 12 h à 15 h
                    - generic [ref=e147]: 19 h à 23 h 30
                - listitem [ref=e148]:
                  - generic [ref=e149]: Mercredi · aujourd’hui
                  - generic [ref=e150]:
                    - generic [ref=e151]: 12 h à 15 h
                    - generic [ref=e152]: 19 h à 23 h 30
                - listitem [ref=e153]:
                  - generic [ref=e154]: Jeudi
                  - generic [ref=e155]:
                    - generic [ref=e156]: 12 h à 15 h
                    - generic [ref=e157]: 19 h à 23 h 30
                - listitem [ref=e158]:
                  - generic [ref=e159]: Vendredi
                  - generic [ref=e160]:
                    - generic [ref=e161]: 12 h à 15 h
                    - generic [ref=e162]: 19 h à 23 h 30
                - listitem [ref=e163]:
                  - generic [ref=e164]: Samedi
                  - generic [ref=e165]:
                    - generic [ref=e166]: 12 h à 15 h
                    - generic [ref=e167]: 19 h à 23 h 30
                - listitem [ref=e168]:
                  - generic [ref=e169]: Dimanche
                  - generic [ref=e170]:
                    - generic [ref=e171]: 12 h à 15 h
                    - generic [ref=e172]: 19 h à 23 h 30
              - generic [ref=e173]:
                - heading "Fermetures exceptionnelles à venir" [level=3] [ref=e174]
                - list [ref=e179]:
                  - listitem [ref=e180]: Samedi 26 décembre, toute la journée
            - region [ref=e181]:
              - heading "Adresse" [level=2] [ref=e182]
              - paragraph [ref=e183]: 8, rue Carnot, Dakar-Plateau, Dakar
              - generic [ref=e184]:
                - img "La Terrasse du Plateau, 8, rue Carnot, Dakar-Plateau, Dakar" [ref=e191]:
                  - generic [ref=e192]: La Terrasse du Plateau
                - button "Afficher la carte" [ref=e196] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e201] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6681,-17.4335
            - region [ref=e211]:
              - heading "Bon à savoir" [level=2] [ref=e212]
              - list [ref=e213]:
                - listitem [ref=e214]:
                  - generic [ref=e219]:
                    - heading "Annulation" [level=3] [ref=e220]
                    - paragraph [ref=e221]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement."
                - listitem [ref=e222]:
                  - generic [ref=e227]:
                    - heading "Retard" [level=3] [ref=e228]
                    - paragraph [ref=e229]: Votre table est gardée 30 minutes après l’heure prévue. Au-delà, elle peut être donnée à d’autres clients.
                - listitem [ref=e230]:
                  - generic [ref=e235]:
                    - heading "Paiement de l’acompte" [level=3] [ref=e236]
                    - paragraph [ref=e237]: "Après la réservation, vous avez 15 minutes pour payer par Wave ou Orange Money ; sinon la table est libérée. Des frais de service s’ajoutent : leur montant exact s’affiche avant de réserver."
            - paragraph [ref=e238]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e239] [cursor=pointer]:
                - /url: /signaler?type=VENUE&id=fe80228e-1866-40fa-b50e-d1367c9f90d2
          - complementary [ref=e240]:
            - generic [ref=e241]:
              - generic [ref=e242]:
                - heading "Réserver une table" [level=2] [ref=e243]
                - list [ref=e244]:
                  - listitem [ref=e245]: Acompte 5 000 F CFA par personne
                  - listitem [ref=e249]: Confirmation immédiate
              - region [ref=e252]:
                - heading "Combien de personnes ?" [level=3] [ref=e254]:
                  - generic [aria-hidden] [ref=e255]: "1"
                  - text: Combien de personnes ?
                - generic [ref=e256]:
                  - generic [ref=e257]: Personnes
                  - generic [ref=e258]:
                    - button "Une personne de moins" [ref=e259] [cursor=pointer]
                    - generic [ref=e262]:
                      - textbox "Personnes" [ref=e263]: "4"
                      - generic [aria-hidden] [ref=e264]: personnes
                    - button "Une personne de plus" [ref=e265] [cursor=pointer]
                  - paragraph [ref=e268]: Tables de 1 à 8 personnes. Plus de 50 ? Contactez l’établissement.
              - region [ref=e269]:
                - heading "Quel jour ?" [level=3] [ref=e271]:
                  - generic [aria-hidden] [ref=e272]: "2"
                  - text: Quel jour ?
                - group "Jour" [ref=e273]:
                  - radiogroup "Choisir un jour" [ref=e275]:
                    - radio "mer. 16 déc. 2026" [ref=e276] [cursor=pointer]:
                      - generic [ref=e277]: mer.
                      - generic [ref=e278]: "16"
                      - generic [ref=e279]: déc.
                    - radio "jeu. 17 déc. 2026" [ref=e280] [cursor=pointer]:
                      - generic [ref=e281]: jeu.
                      - generic [ref=e282]: "17"
                      - generic [ref=e283]: déc.
                    - radio "ven. 18 déc. 2026" [ref=e284] [cursor=pointer]:
                      - generic [ref=e285]: ven.
                      - generic [ref=e286]: "18"
                      - generic [ref=e287]: déc.
                    - radio "sam. 19 déc. 2026" [checked] [ref=e288] [cursor=pointer]:
                      - generic [ref=e289]: sam.
                      - generic [ref=e290]: "19"
                      - generic [ref=e291]: déc.
                    - radio "dim. 20 déc. 2026" [ref=e292] [cursor=pointer]:
                      - generic [ref=e293]: dim.
                      - generic [ref=e294]: "20"
                      - generic [ref=e295]: déc.
                    - radio "lun. 21 déc. 2026" [ref=e296] [cursor=pointer]:
                      - generic [ref=e297]: lun.
                      - generic [ref=e298]: "21"
                      - generic [ref=e299]: déc.
                    - radio "mar. 22 déc. 2026" [ref=e300] [cursor=pointer]:
                      - generic [ref=e301]: mar.
                      - generic [ref=e302]: "22"
                      - generic [ref=e303]: déc.
                    - radio "mer. 23 déc. 2026" [ref=e304] [cursor=pointer]:
                      - generic [ref=e305]: mer.
                      - generic [ref=e306]: "23"
                      - generic [ref=e307]: déc.
                    - radio "jeu. 24 déc. 2026" [ref=e308] [cursor=pointer]:
                      - generic [ref=e309]: jeu.
                      - generic [ref=e310]: "24"
                      - generic [ref=e311]: déc.
                    - radio "ven. 25 déc. 2026" [ref=e312] [cursor=pointer]:
                      - generic [ref=e313]: ven.
                      - generic [ref=e314]: "25"
                      - generic [ref=e315]: déc.
                    - radio "sam. 26 déc. 2026" [ref=e316] [cursor=pointer]:
                      - generic [ref=e317]: sam.
                      - generic [ref=e318]: "26"
                      - generic [ref=e319]: déc.
                    - radio "dim. 27 déc. 2026" [ref=e320] [cursor=pointer]:
                      - generic [ref=e321]: dim.
                      - generic [ref=e322]: "27"
                      - generic [ref=e323]: déc.
                    - radio "lun. 28 déc. 2026" [ref=e324] [cursor=pointer]:
                      - generic [ref=e325]: lun.
                      - generic [ref=e326]: "28"
                      - generic [ref=e327]: déc.
                    - radio "mar. 29 déc. 2026" [ref=e328] [cursor=pointer]:
                      - generic [ref=e329]: mar.
                      - generic [ref=e330]: "29"
                      - generic [ref=e331]: déc.
                  - generic [ref=e332]:
                    - generic [ref=e333]: Autre jour…
                    - textbox "Autre jour…" [ref=e335]
                    - paragraph [ref=e336]: Jusqu’à 90 jours à l’avance.
              - region [ref=e337]:
                - generic [ref=e338]:
                  - heading "À quelle heure ?" [level=3] [ref=e339]:
                    - generic [aria-hidden] [ref=e340]: "3"
                    - text: À quelle heure ?
                  - paragraph [ref=e341]: Table pour 2 h
                - group "Zone (facultatif)" [ref=e342]:
                  - button "Toutes les zones" [pressed] [ref=e343] [cursor=pointer]
                  - button "Salle climatisée" [ref=e346] [cursor=pointer]
                  - button "Terrasse" [ref=e351] [cursor=pointer]
                - status [ref=e356]
                - generic [ref=e357]:
                  - generic [ref=e358]:
                    - heading "Midi" [level=4] [ref=e359]
                    - list [ref=e360]:
                      - listitem [ref=e361]:
                        - button "12 h" [ref=e362] [cursor=pointer]
                      - listitem [ref=e364]:
                        - button "12 h 30" [ref=e365] [cursor=pointer]
                      - listitem [ref=e367]:
                        - button "13 h" [ref=e368] [cursor=pointer]
                  - generic [ref=e370]:
                    - heading "Soir" [level=4] [ref=e371]
                    - list [ref=e372]:
                      - listitem [ref=e373]:
                        - button "19 h" [ref=e374] [cursor=pointer]
                      - listitem [ref=e376]:
                        - button "19 h 30" [ref=e377] [cursor=pointer]
                      - listitem [ref=e379]:
                        - button "20 h" [ref=e380] [cursor=pointer]
                      - listitem [ref=e382]:
                        - button "20 h 30" [ref=e383] [cursor=pointer]
                      - listitem [ref=e385]:
                        - button "21 h" [ref=e386] [cursor=pointer]
                      - listitem [ref=e388]:
                        - button "21 h 30" [ref=e389] [cursor=pointer]
              - region [ref=e391]:
                - heading "Une demande particulière ?" [level=3] [ref=e393]:
                  - generic [aria-hidden] [ref=e394]: "4"
                  - text: Une demande particulière ?
                - generic [ref=e395]:
                  - generic [ref=e396]:
                    - generic [ref=e397]: Demande particulière (facultatif)
                    - generic [ref=e398]: 0 / 500
                  - textbox "Demande particulière (facultatif)" [ref=e399]:
                    - /placeholder: "Par exemple : anniversaire, chaise haute, table au calme"
                  - paragraph [ref=e400]: Transmise à l’établissement avec votre réservation.
              - generic [ref=e401]:
                - paragraph [ref=e402]:
                  - generic [ref=e407]: Samedi 19 décembre · 4 personnes · choisissez une heure
                - generic [ref=e408]:
                  - status [ref=e409]: "Total à payer : 21 000 F CFA."
                  - generic [ref=e410]:
                    - generic [ref=e411]:
                      - term [ref=e412]: Acompte (4 personnes)
                      - definition [ref=e413]: 20 000 F CFA
                    - generic [ref=e414]:
                      - term [ref=e415]: Frais de service
                      - definition [ref=e416]: 1 000 F CFA
                    - generic [ref=e417]:
                      - term [ref=e418]: Total à payer
                      - definition [ref=e419]: 21 000 F CFA
                - paragraph [ref=e420]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement. Cet acompte, frais de service compris, est le seul paiement demandé ici pour réserver."
              - generic [ref=e421]:
                - button "Réserver et payer l’acompte" [disabled] [ref=e422]
                - paragraph [ref=e424]: Choisissez une heure pour réserver.
                - paragraph [ref=e425]: Après la réservation, la table vous est gardée 15 minutes, le temps de payer l’acompte par Wave ou Orange Money.
  - contentinfo [ref=e427]:
    - heading "Pied de page" [level=2] [ref=e428]
    - generic [ref=e429]:
      - generic [ref=e430]:
        - paragraph [ref=e431]: Event Village
        - paragraph [ref=e432]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e433]:
        - paragraph [ref=e434]: Sortir
        - list [ref=e435]:
          - listitem [ref=e436]:
            - link "Explorer" [ref=e437] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e438]:
            - link "Ce week-end" [ref=e439] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e440]:
            - link "Gratuits" [ref=e441] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e442]:
        - paragraph [ref=e443]: Réserver
        - list [ref=e444]:
          - listitem [ref=e445]:
            - link "Salles de fête" [ref=e446] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e447]:
            - link "Restaurants et tables" [ref=e448] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e449]:
        - paragraph [ref=e450]: Professionnels
        - list [ref=e451]:
          - listitem [ref=e452]:
            - link "Vendre mes billets" [ref=e453] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e454]:
            - link "Proposer ma salle" [ref=e455] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e456]:
        - paragraph [ref=e457]: Aide
        - list [ref=e458]:
          - listitem [ref=e459]:
            - link "Aide et contact" [ref=e460] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e462]:
            - link "Conditions" [ref=e463] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e464]:
            - link "Confidentialité" [ref=e465] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e466]:
            - link "Mentions légales" [ref=e467] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e468]:
      - generic [ref=e469]: © Event Village 2026
  - alert [ref=e470]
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
      |                                                                   ^ Error: contrôles bloquants de tables-fiche__ordinateur__sombre.png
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
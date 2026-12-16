# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> confirmation-mot-de-passe — Mes billets — transfert : boîte « mot de passe » avant l’envoi (réponse imposée, rien ne part)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de confirmation-mot-de-passe__ordinateur__sombre.png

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
        - generic [ref=e50]:
          - generic [ref=e51]:
            - heading "Mes billets" [level=1] [ref=e52]
            - paragraph [ref=e53]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
          - generic [ref=e54]:
            - link "Mes billets sans réseau" [ref=e55] [cursor=pointer]:
              - /url: /billet/hors-ligne
            - button "Comment marche le transfert ?" [ref=e63] [cursor=pointer]
            - link "Réserver un billet" [ref=e69] [cursor=pointer]:
              - /url: /explore
        - tablist "Filtrer mes billets" [ref=e76]:
          - tab "À venir , 3" [selected] [ref=e77] [cursor=pointer]:
            - generic [ref=e78]: À venir
            - generic [ref=e79]:
              - generic [ref=e80]: ","
              - text: "3"
          - tab "Tous mes billets" [ref=e81] [cursor=pointer]:
            - generic [aria-hidden] [ref=e83]: "00"
          - tab "Historique" [ref=e84] [cursor=pointer]:
            - generic [aria-hidden] [ref=e86]: "00"
          - tab "Billets reçus , 1" [ref=e87] [cursor=pointer]:
            - generic [ref=e88]: Billets reçus
            - generic [ref=e89]:
              - generic [ref=e90]: ","
              - text: "1"
        - tabpanel "À venir , 3" [ref=e91]:
          - region "Billets à venir" [ref=e92]:
            - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e93]':
              - listitem [ref=e94]:
                - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e96]:
                  - generic [ref=e97]:
                    - generic [ref=e98]:
                      - generic [ref=e102]:
                        - paragraph [ref=e103]:
                          - generic [ref=e104]: "Catégorie :"
                          - text: Standard
                        - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e105]
                        - paragraph [ref=e106]: Baobab Scène
                      - generic [ref=e107]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e108]': Valable
                        - generic [ref=e111]: Dans 9 min
                    - generic [ref=e118]:
                      - generic [ref=e119]:
                        - generic [ref=e120]:
                          - term [ref=e121]: Date
                          - definition [ref=e122]: 16 DÉC 2026
                        - generic [ref=e123]:
                          - term [ref=e124]: Heure d’accès
                          - definition [ref=e125]: 15:30
                        - generic [ref=e126]:
                          - term [ref=e127]: Lieu
                          - definition [ref=e128]: Esplanade de la Corniche Ouest
                        - generic [ref=e129]:
                          - term [ref=e130]: Prix
                          - definition [ref=e131]: 5 000 F CFA
                        - generic [ref=e132]:
                          - term [ref=e133]: Frais de service
                          - definition [ref=e134]: 250 F CFA
                      - link "Reçu" [ref=e135] [cursor=pointer]:
                        - /url: /recu/e11641bd-1eca-48de-8ffc-100bbd1874e8
                      - generic [ref=e136]:
                        - button "Agrandir le QR code en plein écran" [ref=e137] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e138]
                        - paragraph [ref=e141]:
                          - generic [ref=e142]: "Numéro du billet :"
                          - text: TCK-20261216-DE81CC5233
                        - paragraph [ref=e143]: Touchez le QR pour l’agrandir.
                        - generic [ref=e144]:
                          - generic [ref=e145]:
                            - generic [ref=e146]: Code renouvelé toutes les 20 s
                            - generic [ref=e148]:
                              - generic [aria-hidden] [ref=e149]: 5 s
                              - generic [ref=e150]: Nouveau code dans 5 secondes
                          - paragraph [ref=e151]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e152]:
                            - generic [ref=e157]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e159]:
                          - generic [ref=e162]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=e163]:
                          - generic [ref=e167]: Billet authentique, émis par Event Village
                  - generic [ref=e168]:
                    - button "Transférer" [ref=e169] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=e175] [cursor=pointer]:
                      - generic [ref=e179]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=e180] [cursor=pointer]:
                      - generic [ref=e188]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e189] [cursor=pointer]':
                      - generic [ref=e194]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=e195]:
                      - button "Ajouter à mon agenda" [ref=e196] [cursor=pointer]
                      - button "Google Agenda" [ref=e201] [cursor=pointer]
                    - button "Aide au transfert" [ref=e203] [cursor=pointer]
              - listitem [ref=e209]:
                - article "Billet pour Concert des Lumières de Gorée" [ref=e211]:
                  - generic [ref=e212]:
                    - generic [ref=e213]:
                      - generic [ref=e217]:
                        - paragraph [ref=e218]:
                          - generic [ref=e219]: "Catégorie :"
                          - text: Entrée
                        - heading "Concert des Lumières de Gorée" [level=2] [ref=e220]
                        - paragraph [ref=e221]: Baobab Scène
                      - generic [ref=e222]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e223]': Valable
                        - generic [ref=e226]: Dans 19 h 24 min
                    - generic [ref=e233]:
                      - generic [ref=e234]:
                        - generic [ref=e235]:
                          - term [ref=e236]: Date
                          - definition [ref=e237]: 17 DÉC 2026
                        - generic [ref=e238]:
                          - term [ref=e239]: Heure d’accès
                          - definition [ref=e240]: 10:45
                        - generic [ref=e241]:
                          - term [ref=e242]: Lieu
                          - definition [ref=e243]: Place du Gouvernement
                        - generic [ref=e244]:
                          - term [ref=e245]: Prix
                          - definition [ref=e246]: 6 000 F CFA
                        - generic [ref=e247]:
                          - term [ref=e248]: Frais de service
                          - definition [ref=e249]: 300 F CFA
                      - link "Reçu" [ref=e250] [cursor=pointer]:
                        - /url: /recu/82f01e27-9034-41d7-ad49-8a7f9605d628
                      - generic [ref=e251]:
                        - button "Agrandir le QR code en plein écran" [ref=e252] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e253]
                        - paragraph [ref=e256]:
                          - generic [ref=e257]: "Numéro du billet :"
                          - text: TCK-20261216-4794E523EE
                        - paragraph [ref=e258]: Touchez le QR pour l’agrandir.
                        - generic [ref=e259]:
                          - generic [ref=e260]:
                            - generic [ref=e261]: Code renouvelé toutes les 20 s
                            - generic [ref=e263]:
                              - generic [aria-hidden] [ref=e264]: 4 s
                              - generic [ref=e265]: Nouveau code dans 4 secondes
                          - paragraph [ref=e266]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e267]:
                            - generic [ref=e272]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e274]:
                          - generic [ref=e277]: Ouvrez ce billet avec du réseau avant d’arriver
                        - paragraph [ref=e278]:
                          - generic [ref=e282]: Billet authentique, émis par Event Village
                  - generic [ref=e283]:
                    - button "Transférer" [ref=e284] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=e290] [cursor=pointer]:
                      - generic [ref=e294]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=e295] [cursor=pointer]:
                      - generic [ref=e303]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e304] [cursor=pointer]':
                      - generic [ref=e309]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=e310]:
                      - button "Ajouter à mon agenda" [ref=e311] [cursor=pointer]
                      - button "Google Agenda" [ref=e316] [cursor=pointer]
                    - button "Aide au transfert" [ref=e318] [cursor=pointer]
              - listitem [ref=e324]:
                - article "Billet pour Festival Jazz sur le Fleuve" [ref=e326]:
                  - generic [ref=e327]:
                    - generic [ref=e328]:
                      - generic [ref=e332]:
                        - paragraph [ref=e333]:
                          - generic [ref=e334]: "Catégorie :"
                          - text: Pass soirée
                        - heading "Festival Jazz sur le Fleuve" [level=2] [ref=e335]
                        - paragraph [ref=e336]: Baobab Scène
                      - generic [ref=e337]:
                        - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e338]': Valable
                        - generic [ref=e341]: Dans 12 jours et 2 h
                    - generic [ref=e348]:
                      - generic [ref=e349]:
                        - generic [ref=e350]:
                          - term [ref=e351]: Date
                          - definition [ref=e352]: 28 DÉC 2026
                        - generic [ref=e353]:
                          - term [ref=e354]: Heure d’accès
                          - definition [ref=e355]: 18:00
                        - generic [ref=e356]:
                          - term [ref=e357]: Lieu
                          - definition [ref=e358]: Quai des Pêcheurs
                        - generic [ref=e359]:
                          - term [ref=e360]: Prix
                          - definition [ref=e361]: 7 500 F CFA
                        - generic [ref=e362]:
                          - term [ref=e363]: Frais de service
                          - definition [ref=e364]: 375 F CFA
                      - link "Reçu" [ref=e365] [cursor=pointer]:
                        - /url: /recu/f96cd2a9-6b10-46e6-bc64-823735a443b5
                      - generic [ref=e366]:
                        - button "Agrandir le QR code en plein écran" [ref=e367] [cursor=pointer]:
                          - img "QR d’entrée dynamique" [ref=e368]
                        - paragraph [ref=e371]:
                          - generic [ref=e372]: "Numéro du billet :"
                          - text: TCK-20261216-009EA9C232
                        - paragraph [ref=e373]: Touchez le QR pour l’agrandir.
                        - generic [ref=e374]:
                          - generic [ref=e375]:
                            - generic [ref=e376]: Code renouvelé toutes les 20 s
                            - generic [ref=e378]:
                              - generic [aria-hidden] [ref=e379]: 4 s
                              - generic [ref=e380]: Nouveau code dans 4 secondes
                          - paragraph [ref=e381]: Une capture d’écran n’est pas acceptée au contrôle.
                          - paragraph [ref=e382]:
                            - generic [ref=e387]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                        - status [ref=e389]:
                          - generic [ref=e393]: Disponible sans réseau à partir du dim. 27 déc. 2026 à 18:00
                        - paragraph [ref=e394]:
                          - generic [ref=e398]: Billet authentique, émis par Event Village
                  - generic [ref=e399]:
                    - button "Transférer" [ref=e400] [cursor=pointer]
                    - button "Partager le lien de l’événement sur WhatsApp" [ref=e406] [cursor=pointer]:
                      - generic [ref=e410]: WhatsApp
                    - button "Partager ou copier le lien de l’événement" [ref=e411] [cursor=pointer]:
                      - generic [ref=e419]: Lien
                    - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e420] [cursor=pointer]':
                      - generic [ref=e425]: PDF sans QR
                    - group "Ajouter à mon agenda" [ref=e426]:
                      - button "Ajouter à mon agenda" [ref=e427] [cursor=pointer]
                      - button "Google Agenda" [ref=e432] [cursor=pointer]
                    - button "Aide au transfert" [ref=e434] [cursor=pointer]
        - status [ref=e440]
  - contentinfo [ref=e442]:
    - heading "Pied de page" [level=2] [ref=e443]
    - generic [ref=e444]:
      - generic [ref=e445]:
        - paragraph [ref=e446]: Event Village
        - paragraph [ref=e447]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=e448]:
        - paragraph [ref=e449]: Sortir
        - list [ref=e450]:
          - listitem [ref=e451]:
            - link "Explorer" [ref=e452] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e453]:
            - link "Ce week-end" [ref=e454] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e455]:
            - link "Gratuits" [ref=e456] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=e457]:
        - paragraph [ref=e458]: Réserver
        - list [ref=e459]:
          - listitem [ref=e460]:
            - link "Salles de fête" [ref=e461] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e462]:
            - link "Restaurants et tables" [ref=e463] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=e464]:
        - paragraph [ref=e465]: Professionnels
        - list [ref=e466]:
          - listitem [ref=e467]:
            - link "Vendre mes billets" [ref=e468] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e469]:
            - link "Proposer ma salle" [ref=e470] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=e471]:
        - paragraph [ref=e472]: Aide
        - list [ref=e473]:
          - listitem [ref=e474]:
            - link "Aide et contact" [ref=e475] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e477]:
            - link "Conditions" [ref=e478] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e479]:
            - link "Confidentialité" [ref=e480] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e481]:
            - link "Mentions légales" [ref=e482] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e483]:
      - generic [ref=e484]: © Event Village 2026
  - alert [ref=e485]
  - dialog [ref=e488]:
    - generic [ref=e489]:
      - generic [ref=e495]:
        - heading "Transférer ce billet" [level=2] [ref=e496]
        - paragraph [ref=e497]: Billet TCK-20261216-DE81CC5233 · Standard
      - button "Fermer" [ref=e498] [cursor=pointer]
    - generic [ref=e504]:
      - status [ref=e505]:
        - generic [ref=e510]:
          - paragraph [ref=e511]: Vous envoyez ce billet au 77 123 45 67 ?
          - generic [ref=e512]: Le billet sera bloqué 48 h, jusqu’à son acceptation. Sans acceptation sous 48 h, il vous revient automatiquement. Vérifiez chaque chiffre avant de confirmer.
      - generic [ref=e513]:
        - paragraph [ref=e514]: Nuit du Sabar — édition d’automne
        - paragraph [ref=e515]: 16 DÉC 2026 à 15:30
        - paragraph [ref=e516]: Esplanade de la Corniche Ouest
        - paragraph [ref=e517]: Transfert gratuit
    - generic [ref=e519]:
      - button "Modifier le numéro" [ref=e520] [cursor=pointer]
      - button "Confirmer et envoyer le billet" [ref=e522] [cursor=pointer]
  - dialog [ref=e530]:
    - generic [ref=e531]:
      - generic [ref=e538]:
        - heading "Confirmez votre mot de passe" [level=2] [ref=e539]
        - paragraph [ref=e540]: Par sécurité, cette action demande votre mot de passe.
      - button "Fermer" [ref=e541] [cursor=pointer]
    - generic [ref=e548]:
      - generic [ref=e549]:
        - generic [ref=e550]:
          - text: Mot de passe*
          - generic [ref=e551]: (obligatoire)
        - button "Afficher le mot de passe" [ref=e553] [cursor=pointer]
      - textbox "Mot de passe (obligatoire)" [active] [ref=e558]
      - paragraph [ref=e559]: Le billet sera envoyé juste après.
    - generic [ref=e561]:
      - button "Annuler" [ref=e562] [cursor=pointer]
      - button "Confirmer" [ref=e564] [cursor=pointer]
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
      |                                                                   ^ Error: contrôles bloquants de confirmation-mot-de-passe__ordinateur__sombre.png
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
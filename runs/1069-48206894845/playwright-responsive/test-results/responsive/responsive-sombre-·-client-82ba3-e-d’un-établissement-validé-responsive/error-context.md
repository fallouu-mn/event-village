# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> tables-fiche — Fiche d’un établissement validé
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de tables-fiche (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 5

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Baobab Scène » 115×21",
+   "768 px : 1 cible(s) < 44 px : a « Baobab Scène » 115×21",
+   "1440 px : 1 cible(s) < 44 px : a « Baobab Scène » 115×21",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - navigation "Rubriques" [ref=f2e13]:
          - link "Accueil" [ref=f2e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f2e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f2e16] [cursor=pointer]:
            - /url: /tickets
          - link "Commandes" [ref=f2e17] [cursor=pointer]:
            - /url: /orders
          - link "Portefeuille" [ref=f2e18] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f2e20] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f2e25]:
        - button "Notifications, 13 non lues" [ref=f2e27] [cursor=pointer]:
          - generic [ref=f2e31]: "13"
        - button "Fatou Mbaye" [ref=f2e33] [cursor=pointer]:
          - generic [aria-hidden] [ref=f2e34]: FM
    - main [ref=f2e38]:
      - generic [ref=f2e40]:
        - link "Tous les établissements" [ref=f2e41] [cursor=pointer]:
          - /url: /tables
        - generic [ref=f2e46]:
          - article [ref=f2e47]:
            - region "Photos de La Terrasse du Plateau" [ref=f2e48]:
              - group "Faire défiler les photos avec les flèches gauche et droite" [ref=f2e49]:
                - img "Photo 1 sur 2 de La Terrasse du Plateau" [ref=f2e51]
              - button "Photo précédente" [ref=f2e54] [cursor=pointer]
              - button "Photo suivante" [ref=f2e58] [cursor=pointer]
              - generic:
                - paragraph: Photo 1 sur 2
            - generic [ref=f2e62]:
              - generic [ref=f2e63]: Restaurant
              - heading "La Terrasse du Plateau" [level=1] [ref=f2e65]
              - paragraph [ref=f2e66]:
                - generic [ref=f2e70]: 8, rue Carnot, Dakar-Plateau, Dakar
              - paragraph [ref=f2e71]:
                - text: Proposé par
                - link "Baobab Scène" [ref=f2e72] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=f2e73]:
              - listitem [ref=f2e74]:
                - generic [ref=f2e79]:
                  - paragraph [ref=f2e80]: Acompte 5 000 F CFA par personne
                  - paragraph [ref=f2e81]: Payé en ligne pour garder la table, frais de service en plus
              - listitem [ref=f2e82]:
                - generic [ref=f2e86]:
                  - paragraph [ref=f2e87]: Confirmation immédiate
                  - paragraph [ref=f2e88]: Votre table est confirmée tout de suite
              - listitem [ref=f2e89]:
                - generic [ref=f2e96]:
                  - paragraph [ref=f2e97]: De 1 à 8 personnes
                  - paragraph [ref=f2e98]: Selon les tables de l’établissement
              - listitem [ref=f2e99]:
                - generic [ref=f2e104]:
                  - paragraph [ref=f2e105]: Table pour 2 h
                  - paragraph [ref=f2e106]: Durée prévue pour votre repas ou votre soirée
            - region [ref=f2e107]:
              - heading "À propos" [level=2] [ref=f2e108]
              - paragraph [ref=f2e109]: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
            - region [ref=f2e110]:
              - heading "Horaires" [level=2] [ref=f2e111]
              - list [ref=f2e112]:
                - listitem [ref=f2e113]:
                  - generic [ref=f2e114]: Lundi
                  - generic [ref=f2e115]:
                    - generic [ref=f2e116]: 12 h à 15 h
                    - generic [ref=f2e117]: 19 h à 23 h 30
                - listitem [ref=f2e118]:
                  - generic [ref=f2e119]: Mardi
                  - generic [ref=f2e120]:
                    - generic [ref=f2e121]: 12 h à 15 h
                    - generic [ref=f2e122]: 19 h à 23 h 30
                - listitem [ref=f2e123]:
                  - generic [ref=f2e124]: Mercredi · aujourd’hui
                  - generic [ref=f2e125]:
                    - generic [ref=f2e126]: 12 h à 15 h
                    - generic [ref=f2e127]: 19 h à 23 h 30
                - listitem [ref=f2e128]:
                  - generic [ref=f2e129]: Jeudi
                  - generic [ref=f2e130]:
                    - generic [ref=f2e131]: 12 h à 15 h
                    - generic [ref=f2e132]: 19 h à 23 h 30
                - listitem [ref=f2e133]:
                  - generic [ref=f2e134]: Vendredi
                  - generic [ref=f2e135]:
                    - generic [ref=f2e136]: 12 h à 15 h
                    - generic [ref=f2e137]: 19 h à 23 h 30
                - listitem [ref=f2e138]:
                  - generic [ref=f2e139]: Samedi
                  - generic [ref=f2e140]:
                    - generic [ref=f2e141]: 12 h à 15 h
                    - generic [ref=f2e142]: 19 h à 23 h 30
                - listitem [ref=f2e143]:
                  - generic [ref=f2e144]: Dimanche
                  - generic [ref=f2e145]:
                    - generic [ref=f2e146]: 12 h à 15 h
                    - generic [ref=f2e147]: 19 h à 23 h 30
              - generic [ref=f2e148]:
                - heading "Fermetures exceptionnelles à venir" [level=3] [ref=f2e149]
                - list [ref=f2e154]:
                  - listitem [ref=f2e155]: Samedi 19 décembre, toute la journée
            - region [ref=f2e156]:
              - heading "Adresse" [level=2] [ref=f2e157]
              - paragraph [ref=f2e158]: 8, rue Carnot, Dakar-Plateau, Dakar
              - generic [ref=f2e159]:
                - img "La Terrasse du Plateau, 8, rue Carnot, Dakar-Plateau, Dakar" [ref=f2e166]:
                  - generic [ref=f2e167]: La Terrasse du Plateau
                - button "Afficher la carte" [ref=f2e171] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f2e176] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6681,-17.4335
            - region [ref=f2e186]:
              - heading "Bon à savoir" [level=2] [ref=f2e187]
              - list [ref=f2e188]:
                - listitem [ref=f2e189]:
                  - generic [ref=f2e194]:
                    - heading "Annulation" [level=3] [ref=f2e195]
                    - paragraph [ref=f2e196]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement."
                - listitem [ref=f2e197]:
                  - generic [ref=f2e202]:
                    - heading "Retard" [level=3] [ref=f2e203]
                    - paragraph [ref=f2e204]: Votre table est gardée 30 minutes après l’heure prévue. Au-delà, elle peut être donnée à d’autres clients.
                - listitem [ref=f2e205]:
                  - generic [ref=f2e210]:
                    - heading "Paiement de l’acompte" [level=3] [ref=f2e211]
                    - paragraph [ref=f2e212]: "Après la réservation, vous avez 15 minutes pour payer par Wave ou Orange Money ; sinon la table est libérée. Des frais de service s’ajoutent : leur montant exact s’affiche avant de réserver."
            - paragraph [ref=f2e213]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f2e214] [cursor=pointer]:
                - /url: /signaler?type=VENUE&id=9c13f48d-e237-4dd2-86bc-5b02034610d2
          - complementary [ref=f2e215]:
            - generic [ref=f2e216]:
              - generic [ref=f2e217]:
                - heading "Réserver une table" [level=2] [ref=f2e218]
                - list [ref=f2e219]:
                  - listitem [ref=f2e220]: Acompte 5 000 F CFA par personne
                  - listitem [ref=f2e224]: Confirmation immédiate
              - region [ref=f2e227]:
                - heading "Combien de personnes ?" [level=3] [ref=f2e229]:
                  - generic [aria-hidden] [ref=f2e230]: "1"
                  - text: Combien de personnes ?
                - generic [ref=f2e231]:
                  - generic [ref=f2e232]: Personnes
                  - generic [ref=f2e233]:
                    - button "Une personne de moins" [ref=f2e234] [cursor=pointer]
                    - generic [ref=f2e237]:
                      - textbox "Personnes" [ref=f2e238]: "2"
                      - generic [aria-hidden] [ref=f2e239]: personnes
                    - button "Une personne de plus" [ref=f2e240] [cursor=pointer]
                  - paragraph [ref=f2e243]: Tables de 1 à 8 personnes. Plus de 50 ? Contactez l’établissement.
              - region [ref=f2e244]:
                - heading "Quel jour ?" [level=3] [ref=f2e246]:
                  - generic [aria-hidden] [ref=f2e247]: "2"
                  - text: Quel jour ?
                - group "Jour" [ref=f2e248]:
                  - generic [ref=f2e250]:
                    - button "Auj. 9 déc , aujourd’hui, mercredi 9 décembre" [pressed] [ref=f2e251] [cursor=pointer]:
                      - generic [ref=f2e252]: Auj.
                      - generic [ref=f2e253]: "9"
                      - generic [ref=f2e254]: déc
                      - generic [ref=f2e255]: ", aujourd’hui, mercredi 9 décembre"
                    - button "Dem. 10 déc , demain, jeudi 10 décembre" [ref=f2e256] [cursor=pointer]:
                      - generic [ref=f2e257]: Dem.
                      - generic [ref=f2e258]: "10"
                      - generic [ref=f2e259]: déc
                      - generic [ref=f2e260]: ", demain, jeudi 10 décembre"
                    - button "ven 11 déc , vendredi 11 décembre" [ref=f2e261] [cursor=pointer]:
                      - generic [ref=f2e262]: ven
                      - generic [ref=f2e263]: "11"
                      - generic [ref=f2e264]: déc
                      - generic [ref=f2e265]: ", vendredi 11 décembre"
                    - button "sam 12 déc , samedi 12 décembre" [ref=f2e266] [cursor=pointer]:
                      - generic [ref=f2e267]: sam
                      - generic [ref=f2e268]: "12"
                      - generic [ref=f2e269]: déc
                      - generic [ref=f2e270]: ", samedi 12 décembre"
                    - button "dim 13 déc , dimanche 13 décembre" [ref=f2e271] [cursor=pointer]:
                      - generic [ref=f2e272]: dim
                      - generic [ref=f2e273]: "13"
                      - generic [ref=f2e274]: déc
                      - generic [ref=f2e275]: ", dimanche 13 décembre"
                    - button "lun 14 déc , lundi 14 décembre" [ref=f2e276] [cursor=pointer]:
                      - generic [ref=f2e277]: lun
                      - generic [ref=f2e278]: "14"
                      - generic [ref=f2e279]: déc
                      - generic [ref=f2e280]: ", lundi 14 décembre"
                    - button "mar 15 déc , mardi 15 décembre" [ref=f2e281] [cursor=pointer]:
                      - generic [ref=f2e282]: mar
                      - generic [ref=f2e283]: "15"
                      - generic [ref=f2e284]: déc
                      - generic [ref=f2e285]: ", mardi 15 décembre"
                    - button "mer 16 déc , mercredi 16 décembre" [ref=f2e286] [cursor=pointer]:
                      - generic [ref=f2e287]: mer
                      - generic [ref=f2e288]: "16"
                      - generic [ref=f2e289]: déc
                      - generic [ref=f2e290]: ", mercredi 16 décembre"
                    - button "jeu 17 déc , jeudi 17 décembre" [ref=f2e291] [cursor=pointer]:
                      - generic [ref=f2e292]: jeu
                      - generic [ref=f2e293]: "17"
                      - generic [ref=f2e294]: déc
                      - generic [ref=f2e295]: ", jeudi 17 décembre"
                    - button "ven 18 déc , vendredi 18 décembre" [ref=f2e296] [cursor=pointer]:
                      - generic [ref=f2e297]: ven
                      - generic [ref=f2e298]: "18"
                      - generic [ref=f2e299]: déc
                      - generic [ref=f2e300]: ", vendredi 18 décembre"
                    - button "sam 19 déc , samedi 19 décembre" [ref=f2e301] [cursor=pointer]:
                      - generic [ref=f2e302]: sam
                      - generic [ref=f2e303]: "19"
                      - generic [ref=f2e304]: déc
                      - generic [ref=f2e305]: ", samedi 19 décembre"
                    - button "dim 20 déc , dimanche 20 décembre" [ref=f2e306] [cursor=pointer]:
                      - generic [ref=f2e307]: dim
                      - generic [ref=f2e308]: "20"
                      - generic [ref=f2e309]: déc
                      - generic [ref=f2e310]: ", dimanche 20 décembre"
                    - button "lun 21 déc , lundi 21 décembre" [ref=f2e311] [cursor=pointer]:
                      - generic [ref=f2e312]: lun
                      - generic [ref=f2e313]: "21"
                      - generic [ref=f2e314]: déc
                      - generic [ref=f2e315]: ", lundi 21 décembre"
                    - button "mar 22 déc , mardi 22 décembre" [ref=f2e316] [cursor=pointer]:
                      - generic [ref=f2e317]: mar
                      - generic [ref=f2e318]: "22"
                      - generic [ref=f2e319]: déc
                      - generic [ref=f2e320]: ", mardi 22 décembre"
                  - generic [ref=f2e321]:
                    - generic [ref=f2e322]: Autre jour
                    - textbox "Autre jour" [ref=f2e324]
                    - paragraph [ref=f2e325]: Jusqu’à 90 jours à l’avance.
              - region [ref=f2e326]:
                - generic [ref=f2e327]:
                  - heading "À quelle heure ?" [level=3] [ref=f2e328]:
                    - generic [aria-hidden] [ref=f2e329]: "3"
                    - text: À quelle heure ?
                  - paragraph [ref=f2e330]: Table pour 2 h
                - group "Zone (facultatif)" [ref=f2e331]:
                  - button "Toutes les zones" [pressed] [ref=f2e332] [cursor=pointer]:
                    - generic [aria-hidden] [ref=f2e333]: ✓
                    - text: Toutes les zones
                  - button "Salle climatisée" [ref=f2e334] [cursor=pointer]
                  - button "Terrasse" [ref=f2e339] [cursor=pointer]
                - status [ref=f2e344]
                - generic [ref=f2e345]:
                  - generic [ref=f2e346]:
                    - heading "Midi" [level=4] [ref=f2e347]
                    - list [ref=f2e348]:
                      - listitem [ref=f2e349]:
                        - button "12 h" [ref=f2e350] [cursor=pointer]
                      - listitem [ref=f2e352]:
                        - button "12 h 30" [ref=f2e353] [cursor=pointer]
                      - listitem [ref=f2e355]:
                        - button "13 h" [ref=f2e356] [cursor=pointer]
                  - generic [ref=f2e358]:
                    - heading "Soir" [level=4] [ref=f2e359]
                    - list [ref=f2e360]:
                      - listitem [ref=f2e361]:
                        - button "19 h" [ref=f2e362] [cursor=pointer]
                      - listitem [ref=f2e364]:
                        - button "19 h 30" [ref=f2e365] [cursor=pointer]
                      - listitem [ref=f2e367]:
                        - button "20 h" [ref=f2e368] [cursor=pointer]
                      - listitem [ref=f2e370]:
                        - button "20 h 30" [ref=f2e371] [cursor=pointer]
                      - listitem [ref=f2e373]:
                        - button "21 h" [ref=f2e374] [cursor=pointer]
                      - listitem [ref=f2e376]:
                        - button "21 h 30" [ref=f2e377] [cursor=pointer]
              - region [ref=f2e379]:
                - heading "Une demande particulière ?" [level=3] [ref=f2e381]:
                  - generic [aria-hidden] [ref=f2e382]: "4"
                  - text: Une demande particulière ?
                - generic [ref=f2e383]:
                  - generic [ref=f2e384]:
                    - generic [ref=f2e385]: Demande particulière (facultatif)
                    - generic [ref=f2e386]: 0 / 500
                  - textbox "Demande particulière (facultatif)" [ref=f2e387]:
                    - /placeholder: "Par exemple : anniversaire, chaise haute, table au calme"
                  - paragraph [ref=f2e388]: Transmise à l’établissement avec votre réservation.
              - generic [ref=f2e389]:
                - paragraph [ref=f2e390]:
                  - generic [ref=f2e395]: Mercredi 9 décembre · 2 personnes · choisissez une heure
                - generic [ref=f2e396]:
                  - status [ref=f2e397]: "Total à payer : 10 500 F CFA."
                  - generic [ref=f2e398]:
                    - generic [ref=f2e399]:
                      - term [ref=f2e400]: Acompte (2 personnes)
                      - definition [ref=f2e401]: 10 000 F CFA
                    - generic [ref=f2e402]:
                      - term [ref=f2e403]: Frais de service
                      - definition [ref=f2e404]: 500 F CFA
                    - generic [ref=f2e405]:
                      - term [ref=f2e406]: Total à payer
                      - definition [ref=f2e407]: 10 500 F CFA
              - generic [ref=f2e408]:
                - button "Réserver et payer l’acompte" [disabled] [ref=f2e409]
                - paragraph [ref=f2e411]: Choisissez une heure pour réserver.
                - paragraph [ref=f2e412]: Après la réservation, la table vous est gardée 15 minutes, le temps de payer l’acompte par Wave ou Orange Money.
  - contentinfo [ref=f2e414]:
    - heading "Pied de page" [level=2] [ref=f2e415]
    - generic [ref=f2e416]:
      - generic [ref=f2e417]:
        - paragraph [ref=f2e418]: Event Village
        - paragraph [ref=f2e419]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e420]:
        - paragraph [ref=f2e421]: Sortir
        - list [ref=f2e422]:
          - listitem [ref=f2e423]:
            - link "Explorer les événements" [ref=f2e424] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e425]:
            - link "Aujourd’hui" [ref=f2e426] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e427]:
            - link "Ce week-end" [ref=f2e428] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e429]:
            - link "Événements gratuits" [ref=f2e430] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e431]:
        - paragraph [ref=f2e432]: Services
        - list [ref=f2e433]:
          - listitem [ref=f2e434]:
            - link "Billetterie" [ref=f2e435] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e436]:
            - link "Salles de fête" [ref=f2e437] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e438]:
            - link "Restaurants et tables" [ref=f2e439] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e440]:
        - paragraph [ref=f2e441]: Mon compte
        - list [ref=f2e442]:
          - listitem [ref=f2e443]:
            - link "Mes billets" [ref=f2e444] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e445]:
            - link "Mes commandes" [ref=f2e446] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e447]:
            - link "Notifications" [ref=f2e448] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e449]:
            - link "Mon profil" [ref=f2e450] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e451]:
        - paragraph [ref=f2e452]: Professionnels
        - list [ref=f2e453]:
          - listitem [ref=f2e454]:
            - link "Vendre mes billets" [ref=f2e455] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e456]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e457] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e458]:
        - paragraph [ref=f2e459]: Event Village
        - list [ref=f2e460]:
          - listitem [ref=f2e461]:
            - link "Aide et contact" [ref=f2e462] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e463]:
            - link "Conditions générales" [ref=f2e464] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e465]:
            - link "Confidentialité" [ref=f2e466] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e467]:
            - link "Mentions légales" [ref=f2e468] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e469]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f2e470]
```

# Test source

```ts
  39  | ];
  40  | 
  41  | interface Size { width: number; height: number; paysage?: boolean }
  42  | 
  43  | function sizesFor(p: ResponsivePage, theme: ThemeKey): Size[] {
  44  |     const base: Size[] = RESPONSIVE_WIDTHS
  45  |         .filter((w) => theme === 'clair' || RESPONSIVE_CAPTURE_WIDTHS.includes(w.width))
  46  |         .map((w) => ({ width: w.width, height: w.height }));
  47  |     const land: Size[] = p.paysage ? RESPONSIVE_LANDSCAPE.map((w) => ({ width: w.width, height: w.height, paysage: true })) : [];
  48  |     return [...base, ...land];
  49  | }
  50  | 
  51  | /** Page stable : polices chargées, réseau au repos (plafond 3 s, noté sinon), deux images d'affichage. */
  52  | async function settle(page: Page, notes: string[], at: string): Promise<void> {
  53  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  54  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => { notes.push(`${at} : réseau jamais au repos en 3 s (attente plafonnée)`); });
  55  |     await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete), undefined, { timeout: 5_000 })
  56  |         .catch(() => { notes.push(`${at} : images encore en chargement après 5 s`); });
  57  |     await page.evaluate(() => new Promise<void>((resolve) => { requestAnimationFrame(() => requestAnimationFrame(() => resolve())); }));
  58  | }
  59  | 
  60  | interface ResponsiveRecord {
  61  |     page: string;
  62  |     titre: string;
  63  |     groupe: string;
  64  |     role: CaptureRole;
  65  |     theme: ThemeKey;
  66  |     url: string | null;
  67  |     sizes: Array<{ size: string; blocking: string[]; warnings: string[]; capture: string | null }>;
  68  |     notes: string[];
  69  |     error: string | null;
  70  | }
  71  | 
  72  | for (const theme of THEMES) {
  73  |     const roles = Array.from(new Set(RESPONSIVE_PAGES.map((p) => p.role)));
  74  |     for (const role of roles) {
  75  |         test.describe(`${theme.key} · ${role}`, () => {
  76  |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  77  |             for (const p of RESPONSIVE_PAGES.filter((x) => x.role === role)) {
  78  |                 test(`${p.id} — ${p.titre}`, async ({ page, context, guard, servicesLock }) => {
  79  |                     test.setTimeout(240_000);
  80  |                     const record: ResponsiveRecord = { page: p.id, titre: p.titre, groupe: p.groupe, role, theme: theme.key, url: null, sizes: [], notes: [], error: null };
  81  |                     try {
  82  |                         // Lot 10b (lot 11b : salles et tables) : verrou des services avant tout chargement (attente ajoutée au délai du test)
  83  |                         await servicesLock.enter(p.services ? 'services' : 'autres');
  84  |                         if (servicesLock.waitedMs >= 1_000) record.notes.push(`attente du verrou des services : ${Math.round(servicesLock.waitedMs / 1000)} s`);
  85  |                         if (p.services) {
  86  |                             record.notes.push('page des services : interrupteurs features.halls_enabled et features.tables_enabled ouverts le temps du test (e2e/support/services-switch.ts)');
  87  |                             await keepHomeOutOfServicesWindow(page);
  88  |                         }
  89  |                         const demo: DemoIds | null = p.needsIds ? readDemoIds() : null;
  90  |                         record.url = p.path(demo);
  91  |                         guard.configure({ allowFailures: p.allowFailures ?? [], ignoreConsoleErrors: false });
  92  |                         if (p.fakeCamera) await context.addInitScript(installFakeCamera, { mode: fakeScanMode() });
  93  |                         // Lot stabilité (contrôle durable) : erreur d'hydratation de React (n° 418, 423, 425, « did not match ») =
  94  |                         // page en échec, avec son nom et la largeur (les autres erreurs de la page restent notées)
  95  |                         const hydration = watchHydration(page);
  96  |                         let hydrationSeen = 0;
  97  |                         // Sonde de diagnostic (e2e/support/hydration.ts) : endroit de l'écart, imprimé au journal en cas d'erreur
  98  |                         await installHydrationProbe(context);
  99  |                         for (const size of sizesFor(p, theme.key)) {
  100 |                             const at = size.paysage ? `${size.width}×${size.height} px (paysage)` : `${size.width} px`;
  101 |                             await page.setViewportSize({ width: size.width, height: size.height });
  102 |                             const response = await page.goto(record.url, { waitUntil: 'load' });
  103 |                             if (p.expectStatus !== undefined) expect(response?.status(), `statut HTTP de ${record.url}`).toBe(p.expectStatus);
  104 |                             if (p.ready) await p.ready(page);
  105 |                             else await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
  106 |                             if (p.actions) await p.actions(page);
  107 |                             await settle(page, record.notes, at);
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH });
  109 |                             const blocking = checks.blocking.map((b) => (size.paysage ? b.replace(`${size.width} px`, at) : b));
  110 |                             // Finition 5 (point 1) : thème demandé vraiment affiché (classe dark et fond lus sur la page), bloquant
  111 |                             const themeIssue = themeProblem(await readTheme(page), theme.key, at);
  112 |                             if (themeIssue) blocking.push(themeIssue);
  113 |                             for (const h of hydration.since(hydrationSeen)) blocking.push(`erreur d'hydratation sur ${p.id} à ${at} : ${h}`);
  114 |                             if (hydration.since(hydrationSeen).length > 0) console.log(`[hydratation] sonde · ${p.id} · ${theme.key} · ${at}
  115 | ${formatProbe(await readProbe(page))}`);
  116 |                             hydrationSeen = hydration.mark();
  117 |                             let capture: string | null = null;
  118 |                             if (size.paysage || RESPONSIVE_CAPTURE_WIDTHS.includes(size.width)) {
  119 |                                 fs.mkdirSync(SHOTS, { recursive: true });
  120 |                                 capture = `${p.id}__${size.paysage ? `${size.width}x${size.height}` : size.width}__${theme.key}.jpg`;
  121 |                                 await page.screenshot({ path: path.join(SHOTS, capture), type: 'jpeg', quality: 80, animations: 'disabled', caret: 'hide', scale: 'css' });
  122 |                             }
  123 |                             record.sizes.push({ size: at, blocking, warnings: checks.warnings, capture });
  124 |                         }
  125 |                         // Erreur d'hydratation arrivée après le relevé de la dernière largeur : rattachée à celle-ci
  126 |                         const late = hydration.since(hydrationSeen);
  127 |                         const last = record.sizes[record.sizes.length - 1];
  128 |                         if (last) for (const h of late) last.blocking.push(`erreur d'hydratation sur ${p.id} (après le relevé de ${last.size}) : ${h}`);
  129 |                     } catch (err) {
  130 |                         record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  131 |                         throw err;
  132 |                     } finally {
  133 |                         // Erreurs de la page (console, requêtes) : notées, déjà bloquantes dans les captures
  134 |                         record.notes.push(...guard.blockingIssues().map((i) => `erreur de la page : ${i}`));
  135 |                         fs.mkdirSync(RESULTS, { recursive: true });
  136 |                         fs.writeFileSync(path.join(RESULTS, `${p.id}__${theme.key}.json`), `${JSON.stringify(record, null, 1)}\n`, 'utf8');
  137 |                     }
  138 |                     const blocking = record.sizes.flatMap((s) => s.blocking);
> 139 |                     expect(blocking, `contrôles responsive de ${p.id} (${theme.key})`).toEqual([]);
      |                                                                                        ^ Error: contrôles responsive de tables-fiche (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
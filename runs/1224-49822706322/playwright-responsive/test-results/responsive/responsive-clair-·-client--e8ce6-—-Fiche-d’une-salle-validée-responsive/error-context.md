# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> salles-fiche — Fiche d’une salle validée
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de salles-fiche (clair)

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1024 px : 1 cible(s) < 44 px : button « FM Mon compte » 42×44",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - generic [ref=f5e6]:
          - link "Event Village, accueil" [ref=f5e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f5e9]: Event Village
          - navigation "Rubriques" [ref=f5e14]:
            - link "Accueil" [ref=f5e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f5e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f5e17] [cursor=pointer]:
              - /url: /tickets
            - link "Commandes" [ref=f5e18] [cursor=pointer]:
              - /url: /orders
            - link "Portefeuille" [ref=f5e19] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f5e21] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f5e25]: "Rechercher :"
          - generic [ref=f5e26]: Artiste, lieu, salle…
        - generic [ref=f5e27]:
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e29] [cursor=pointer]':
            - generic [ref=f5e30]: "Mode d'affichage :"
            - generic [ref=f5e31]: passer en mode sombre
          - button "Notifications, 13 non lues" [ref=f5e38] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e42]: "13"
          - button "Mon compte" [ref=f5e44] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e45]: FM
    - main [ref=f5e47]:
      - generic [ref=f5e49]:
        - link "Toutes les salles" [ref=f5e50] [cursor=pointer]:
          - /url: /halls
        - generic [ref=f5e55]:
          - article [ref=f5e56]:
            - region "Photos de la salle Salle des Fromagers" [ref=f5e57]:
              - generic [ref=f5e58]:
                - img "Photo 1 sur 1 de la salle Salle des Fromagers" [ref=f5e60]
                - button "Voir la photo 1 sur 1 en plein écran" [ref=f5e61]
                - button "Voir les photos en plein écran" [ref=f5e63] [cursor=pointer]
            - generic [ref=f5e70]:
              - heading "Salle des Fromagers" [level=1] [ref=f5e71]
              - paragraph [ref=f5e72]:
                - generic [ref=f5e76]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - paragraph [ref=f5e77]:
                - generic [ref=f5e78]: Proposée par
                - link "Baobab Scène" [ref=f5e79] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=f5e80]:
              - listitem [ref=f5e81]:
                - generic [ref=f5e88]:
                  - paragraph [ref=f5e89]: Jusqu’à 350 invités
                  - paragraph [ref=f5e90]: Capacité indiquée par la salle
              - listitem [ref=f5e91]:
                - generic [ref=f5e96]:
                  - paragraph [ref=f5e97]: 450 000 F CFA par jour
                  - paragraph [ref=f5e98]: ou 60 000 F CFA par heure
            - region [ref=f5e99]:
              - heading "À propos de la salle" [level=2] [ref=f5e100]
              - paragraph [ref=f5e101]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
            - region [ref=f5e102]:
              - heading "Équipements" [level=2] [ref=f5e103]
              - list [ref=f5e104]:
                - listitem [ref=f5e105]:
                  - generic [ref=f5e108]: Climatisation
                - listitem [ref=f5e109]:
                  - generic [ref=f5e112]: Sonorisation
                - listitem [ref=f5e113]:
                  - generic [ref=f5e116]: Scène
                - listitem [ref=f5e117]:
                  - generic [ref=f5e120]: Piste de danse
                - listitem [ref=f5e121]:
                  - generic [ref=f5e124]: Cuisine équipée
                - listitem [ref=f5e125]:
                  - generic [ref=f5e128]: Parking surveillé
                - listitem [ref=f5e129]:
                  - generic [ref=f5e132]: Groupe électrogène
                - listitem [ref=f5e133]:
                  - generic [ref=f5e136]: Terrasse
            - region [ref=f5e137]:
              - heading "Adresse" [level=2] [ref=f5e138]
              - paragraph [ref=f5e139]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - generic [ref=f5e140]:
                - img "Salle des Fromagers, 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar" [ref=f5e147]:
                  - generic [ref=f5e148]: Salle des Fromagers
                - button "Afficher la carte" [ref=f5e152] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f5e157] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6712,-17.437
            - region [ref=f5e167]:
              - heading "Paiement et annulation" [level=2] [ref=f5e168]
              - generic [ref=f5e169]:
                - generic [ref=f5e170]:
                  - heading "Acompte" [level=3] [ref=f5e171]
                  - paragraph [ref=f5e172]: Acompte de 40 % du prix, plus sa part des frais de service.
                - generic [ref=f5e173]:
                  - heading "Solde" [level=3] [ref=f5e174]
                  - paragraph [ref=f5e175]: Le reste est à payer au plus tard 7 jours avant la date. Pour une date plus proche, tout se paie en une fois.
                - generic [ref=f5e176]:
                  - heading "Délai pour payer" [level=3] [ref=f5e177]
                  - paragraph [ref=f5e178]: La date est gardée 15 minutes pour payer, par Wave ou Orange Money. Sans paiement, elle est libérée.
                - generic [ref=f5e179]:
                  - heading "Frais de service" [level=3] [ref=f5e180]
                  - paragraph [ref=f5e181]: Ils s’ajoutent au prix ; leur montant exact s’affiche avant de payer.
                - generic [ref=f5e182]:
                  - heading "Conditions d’annulation" [level=3] [ref=f5e183]
                  - paragraph [ref=f5e184]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - region [ref=f5e185]:
              - heading "Disponibilités" [level=2] [ref=f5e186]
              - generic [ref=f5e188]:
                - generic [ref=f5e189]:
                  - button "Mois précédent" [disabled] [ref=f5e190]
                  - heading "Décembre 2026" [level=3] [ref=f5e194]
                  - button "Mois suivant" [ref=f5e195] [cursor=pointer]
                - generic [ref=f5e200]:
                  - generic [aria-hidden] [ref=f5e201]:
                    - generic [ref=f5e202]: lun.
                    - generic [ref=f5e203]: mar.
                    - generic [ref=f5e204]: mer.
                    - generic [ref=f5e205]: jeu.
                    - generic [ref=f5e206]: ven.
                    - generic [ref=f5e207]: sam.
                    - generic [ref=f5e208]: dim.
                  - list "Jours de Décembre 2026" [ref=f5e209]:
                    - listitem [aria-hidden] [ref=f5e210]
                    - listitem [ref=f5e211]:
                      - button "Mardi 1 décembre 2026, passé" [disabled] [ref=f5e212]:
                        - generic [ref=f5e213]: "1"
                    - listitem [ref=f5e215]:
                      - button "Mercredi 2 décembre 2026, passé" [disabled] [ref=f5e216]:
                        - generic [ref=f5e217]: "2"
                    - listitem [ref=f5e219]:
                      - button "Jeudi 3 décembre 2026, passé" [disabled] [ref=f5e220]:
                        - generic [ref=f5e221]: "3"
                    - listitem [ref=f5e223]:
                      - button "Vendredi 4 décembre 2026, passé" [disabled] [ref=f5e224]:
                        - generic [ref=f5e225]: "4"
                    - listitem [ref=f5e227]:
                      - button "Samedi 5 décembre 2026, passé" [disabled] [ref=f5e228]:
                        - generic [ref=f5e229]: "5"
                    - listitem [ref=f5e231]:
                      - button "Dimanche 6 décembre 2026, passé" [disabled] [ref=f5e232]:
                        - generic [ref=f5e233]: "6"
                    - listitem [ref=f5e235]:
                      - button "Lundi 7 décembre 2026, passé" [disabled] [ref=f5e236]:
                        - generic [ref=f5e237]: "7"
                    - listitem [ref=f5e239]:
                      - button "Mardi 8 décembre 2026, passé" [disabled] [ref=f5e240]:
                        - generic [ref=f5e241]: "8"
                    - listitem [ref=f5e243]:
                      - button "Mercredi 9 décembre 2026, passé" [disabled] [ref=f5e244]:
                        - generic [ref=f5e245]: "9"
                    - listitem [ref=f5e247]:
                      - button "Jeudi 10 décembre 2026, passé" [disabled] [ref=f5e248]:
                        - generic [ref=f5e249]: "10"
                    - listitem [ref=f5e251]:
                      - button "Vendredi 11 décembre 2026, passé" [disabled] [ref=f5e252]:
                        - generic [ref=f5e253]: "11"
                    - listitem [ref=f5e255]:
                      - button "Samedi 12 décembre 2026, passé" [disabled] [ref=f5e256]:
                        - generic [ref=f5e257]: "12"
                    - listitem [ref=f5e259]:
                      - button "Dimanche 13 décembre 2026, passé" [disabled] [ref=f5e260]:
                        - generic [ref=f5e261]: "13"
                    - listitem [ref=f5e263]:
                      - button "Lundi 14 décembre 2026, passé" [disabled] [ref=f5e264]:
                        - generic [ref=f5e265]: "14"
                    - listitem [ref=f5e267]:
                      - button "Mardi 15 décembre 2026, passé" [disabled] [ref=f5e268]:
                        - generic [ref=f5e269]: "15"
                    - listitem [ref=f5e271]:
                      - button "Mercredi 16 décembre 2026, aujourd’hui, libre" [ref=f5e272] [cursor=pointer]:
                        - generic [ref=f5e273]: "16"
                    - listitem [ref=f5e276]:
                      - button "Jeudi 17 décembre 2026, libre" [ref=f5e277] [cursor=pointer]:
                        - generic [ref=f5e278]: "17"
                    - listitem [ref=f5e281]:
                      - button "Vendredi 18 décembre 2026, libre" [ref=f5e282] [cursor=pointer]:
                        - generic [ref=f5e283]: "18"
                    - listitem [ref=f5e286]:
                      - button "Samedi 19 décembre 2026, libre" [ref=f5e287] [cursor=pointer]:
                        - generic [ref=f5e288]: "19"
                    - listitem [ref=f5e291]:
                      - button "Dimanche 20 décembre 2026, libre" [ref=f5e292] [cursor=pointer]:
                        - generic [ref=f5e293]: "20"
                    - listitem [ref=f5e296]:
                      - button "Lundi 21 décembre 2026, libre" [ref=f5e297] [cursor=pointer]:
                        - generic [ref=f5e298]: "21"
                    - listitem [ref=f5e301]:
                      - button "Mardi 22 décembre 2026, libre" [ref=f5e302] [cursor=pointer]:
                        - generic [ref=f5e303]: "22"
                    - listitem [ref=f5e306]:
                      - button "Mercredi 23 décembre 2026, libre" [ref=f5e307] [cursor=pointer]:
                        - generic [ref=f5e308]: "23"
                    - listitem [ref=f5e311]:
                      - button "Jeudi 24 décembre 2026, libre" [ref=f5e312] [cursor=pointer]:
                        - generic [ref=f5e313]: "24"
                    - listitem [ref=f5e316]:
                      - button "Vendredi 25 décembre 2026, libre" [ref=f5e317] [cursor=pointer]:
                        - generic [ref=f5e318]: "25"
                    - listitem [ref=f5e321]:
                      - button "Samedi 26 décembre 2026, libre" [ref=f5e322] [cursor=pointer]:
                        - generic [ref=f5e323]: "26"
                    - listitem [ref=f5e326]:
                      - button "Dimanche 27 décembre 2026, libre" [ref=f5e327] [cursor=pointer]:
                        - generic [ref=f5e328]: "27"
                    - listitem [ref=f5e331]:
                      - button "Lundi 28 décembre 2026, libre" [ref=f5e332] [cursor=pointer]:
                        - generic [ref=f5e333]: "28"
                    - listitem [ref=f5e336]:
                      - button "Mardi 29 décembre 2026, libre" [ref=f5e337] [cursor=pointer]:
                        - generic [ref=f5e338]: "29"
                    - listitem [ref=f5e341]:
                      - button "Mercredi 30 décembre 2026, libre" [ref=f5e342] [cursor=pointer]:
                        - generic [ref=f5e343]: "30"
                    - listitem [ref=f5e346]:
                      - button "Jeudi 31 décembre 2026, libre" [ref=f5e347] [cursor=pointer]:
                        - generic [ref=f5e348]: "31"
                - list "Légende du calendrier" [ref=f5e351]:
                  - listitem [ref=f5e352]:
                    - generic [ref=f5e354]: "5"
                    - text: Libre
                  - listitem [ref=f5e357]:
                    - generic [ref=f5e359]: "5"
                    - text: Pris en partie (à l’heure)
                  - listitem [ref=f5e363]:
                    - generic [ref=f5e365]: "5"
                    - text: Déjà réservé
                  - listitem [ref=f5e369]:
                    - generic [ref=f5e371]: "5"
                    - text: Passé
                  - listitem [ref=f5e373]:
                    - generic [ref=f5e375]: "5"
                    - text: Votre date
                  - listitem [ref=f5e379]:
                    - generic [aria-hidden] [ref=f5e380]: "5"
                    - text: Aujourd’hui
            - paragraph [ref=f5e381]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f5e382] [cursor=pointer]:
                - /url: /signaler?type=HALL&id=cdd93089-b649-4257-b328-1f11fb27f96a
          - complementary [ref=f5e383]:
            - generic [ref=f5e384]:
              - generic [ref=f5e385]:
                - heading "Réserver la salle" [level=2] [ref=f5e386]
                - paragraph [ref=f5e387]: 450 000 F CFA par jour ou 60 000 F CFA par heure, frais de service en plus.
              - group "Durée de la location" [ref=f5e388]:
                - button "À la journée" [pressed] [ref=f5e389] [cursor=pointer]
                - button "À l’heure" [ref=f5e394] [cursor=pointer]
              - generic [ref=f5e398]:
                - generic [ref=f5e399]:
                  - generic [ref=f5e400]: Date
                  - textbox "Date" [ref=f5e402]
                  - paragraph [ref=f5e403]: Ou touchez un jour libre du calendrier.
                - generic [ref=f5e404]:
                  - generic [ref=f5e405]: Nombre de jours
                  - combobox "Nombre de jours" [ref=f5e408] [cursor=pointer]:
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
              - status [ref=f5e409]
              - paragraph [ref=f5e411]: Choisissez une date pour voir le prix exact, l’acompte et les conditions.
              - generic [ref=f5e412]:
                - button "Réserver et payer l’acompte" [disabled] [ref=f5e413]
                - paragraph [ref=f5e415]: Après la réservation, la date vous est gardée 15 minutes, le temps de payer par Wave ou Orange Money.
  - contentinfo [ref=f5e417]:
    - heading "Pied de page" [level=2] [ref=f5e418]
    - generic [ref=f5e419]:
      - generic [ref=f5e420]:
        - paragraph [ref=f5e421]: Event Village
        - paragraph [ref=f5e422]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e423]:
        - paragraph [ref=f5e424]: Sortir
        - list [ref=f5e425]:
          - listitem [ref=f5e426]:
            - link "Explorer" [ref=f5e427] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e428]:
            - link "Ce week-end" [ref=f5e429] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e430]:
            - link "Gratuits" [ref=f5e431] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e432]:
        - paragraph [ref=f5e433]: Réserver
        - list [ref=f5e434]:
          - listitem [ref=f5e435]:
            - link "Salles de fête" [ref=f5e436] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e437]:
            - link "Restaurants et tables" [ref=f5e438] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e439]:
        - paragraph [ref=f5e440]: Professionnels
        - list [ref=f5e441]:
          - listitem [ref=f5e442]:
            - link "Vendre mes billets" [ref=f5e443] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e444]:
            - link "Proposer ma salle" [ref=f5e445] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e446]:
        - paragraph [ref=f5e447]: Aide
        - list [ref=f5e448]:
          - listitem [ref=f5e449]:
            - link "Aide et contact" [ref=f5e450] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e452]:
            - link "Conditions" [ref=f5e453] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e454]:
            - link "Confidentialité" [ref=f5e455] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e456]:
            - link "Mentions légales" [ref=f5e457] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e458]:
      - generic [ref=f5e459]: © Event Village 2026
  - alert [ref=f5e460]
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
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH, references: p.references });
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
      |                                                                                        ^ Error: contrôles responsive de salles-fiche (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
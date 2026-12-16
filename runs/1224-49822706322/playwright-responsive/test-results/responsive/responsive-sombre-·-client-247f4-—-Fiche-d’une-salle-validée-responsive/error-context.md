# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> salles-fiche — Fiche d’une salle validée
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de salles-fiche (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - generic [ref=f2e6]:
          - link "Event Village, accueil" [ref=f2e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f2e9]: Event Village
          - navigation "Rubriques" [ref=f2e14]:
            - link "Accueil" [ref=f2e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f2e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f2e17] [cursor=pointer]:
              - /url: /tickets
            - link "Commandes" [ref=f2e18] [cursor=pointer]:
              - /url: /orders
            - link "Portefeuille" [ref=f2e19] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f2e21] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f2e25]: "Rechercher :"
          - generic [ref=f2e26]: Artiste, lieu, salle…
        - generic [ref=f2e27]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e29] [cursor=pointer]':
            - generic [ref=f2e30]: "Mode d'affichage :"
            - generic [ref=f2e31]: passer en mode clair
          - button "Notifications, 13 non lues" [ref=f2e38] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e42]: "13"
          - button "Mon compte" [ref=f2e44] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e45]: FM
    - main [ref=f2e47]:
      - generic [ref=f2e49]:
        - link "Toutes les salles" [ref=f2e50] [cursor=pointer]:
          - /url: /halls
        - generic [ref=f2e55]:
          - article [ref=f2e56]:
            - region "Photos de la salle Salle des Fromagers" [ref=f2e57]:
              - generic [ref=f2e58]:
                - img "Photo 1 sur 1 de la salle Salle des Fromagers" [ref=f2e60]
                - button "Voir la photo 1 sur 1 en plein écran" [ref=f2e61]
                - button "Voir les photos en plein écran" [ref=f2e63] [cursor=pointer]
            - generic [ref=f2e70]:
              - heading "Salle des Fromagers" [level=1] [ref=f2e71]
              - paragraph [ref=f2e72]:
                - generic [ref=f2e76]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - paragraph [ref=f2e77]:
                - generic [ref=f2e78]: Proposée par
                - link "Baobab Scène" [ref=f2e79] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=f2e80]:
              - listitem [ref=f2e81]:
                - generic [ref=f2e88]:
                  - paragraph [ref=f2e89]: Jusqu’à 350 invités
                  - paragraph [ref=f2e90]: Capacité indiquée par la salle
              - listitem [ref=f2e91]:
                - generic [ref=f2e96]:
                  - paragraph [ref=f2e97]: 450 000 F CFA par jour
                  - paragraph [ref=f2e98]: ou 60 000 F CFA par heure
            - region [ref=f2e99]:
              - heading "À propos de la salle" [level=2] [ref=f2e100]
              - paragraph [ref=f2e101]: Grande salle climatisée au cœur du Plateau, avec scène, piste de danse et terrasse ombragée. Mariages, baptêmes, galas et séminaires jusqu’à 350 invités ; cuisine équipée pour le traiteur et parking surveillé.
            - region [ref=f2e102]:
              - heading "Équipements" [level=2] [ref=f2e103]
              - list [ref=f2e104]:
                - listitem [ref=f2e105]:
                  - generic [ref=f2e108]: Climatisation
                - listitem [ref=f2e109]:
                  - generic [ref=f2e112]: Sonorisation
                - listitem [ref=f2e113]:
                  - generic [ref=f2e116]: Scène
                - listitem [ref=f2e117]:
                  - generic [ref=f2e120]: Piste de danse
                - listitem [ref=f2e121]:
                  - generic [ref=f2e124]: Cuisine équipée
                - listitem [ref=f2e125]:
                  - generic [ref=f2e128]: Parking surveillé
                - listitem [ref=f2e129]:
                  - generic [ref=f2e132]: Groupe électrogène
                - listitem [ref=f2e133]:
                  - generic [ref=f2e136]: Terrasse
            - region [ref=f2e137]:
              - heading "Adresse" [level=2] [ref=f2e138]
              - paragraph [ref=f2e139]: 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar
              - generic [ref=f2e140]:
                - img "Salle des Fromagers, 22, avenue Léopold-Sédar-Senghor, Dakar-Plateau, Dakar" [ref=f2e147]:
                  - generic [ref=f2e148]: Salle des Fromagers
                - button "Afficher la carte" [ref=f2e152] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=f2e157] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6712,-17.437
            - region [ref=f2e167]:
              - heading "Paiement et annulation" [level=2] [ref=f2e168]
              - generic [ref=f2e169]:
                - generic [ref=f2e170]:
                  - heading "Acompte" [level=3] [ref=f2e171]
                  - paragraph [ref=f2e172]: Acompte de 40 % du prix, plus sa part des frais de service.
                - generic [ref=f2e173]:
                  - heading "Solde" [level=3] [ref=f2e174]
                  - paragraph [ref=f2e175]: Le reste est à payer au plus tard 7 jours avant la date. Pour une date plus proche, tout se paie en une fois.
                - generic [ref=f2e176]:
                  - heading "Délai pour payer" [level=3] [ref=f2e177]
                  - paragraph [ref=f2e178]: La date est gardée 15 minutes pour payer, par Wave ou Orange Money. Sans paiement, elle est libérée.
                - generic [ref=f2e179]:
                  - heading "Frais de service" [level=3] [ref=f2e180]
                  - paragraph [ref=f2e181]: Ils s’ajoutent au prix ; leur montant exact s’affiche avant de payer.
                - generic [ref=f2e182]:
                  - heading "Conditions d’annulation" [level=3] [ref=f2e183]
                  - paragraph [ref=f2e184]: "Règle Modérée : remboursement total si vous annulez au moins 30 jours avant la date, 50 % jusqu’à 7 jours avant, rien ensuite."
            - region [ref=f2e185]:
              - heading "Disponibilités" [level=2] [ref=f2e186]
              - generic [ref=f2e188]:
                - generic [ref=f2e189]:
                  - button "Mois précédent" [disabled] [ref=f2e190]
                  - heading "Décembre 2026" [level=3] [ref=f2e194]
                  - button "Mois suivant" [ref=f2e195] [cursor=pointer]
                - generic [ref=f2e200]:
                  - generic [aria-hidden] [ref=f2e201]:
                    - generic [ref=f2e202]: lun.
                    - generic [ref=f2e203]: mar.
                    - generic [ref=f2e204]: mer.
                    - generic [ref=f2e205]: jeu.
                    - generic [ref=f2e206]: ven.
                    - generic [ref=f2e207]: sam.
                    - generic [ref=f2e208]: dim.
                  - list "Jours de Décembre 2026" [ref=f2e209]:
                    - listitem [aria-hidden] [ref=f2e210]
                    - listitem [ref=f2e211]:
                      - button "Mardi 1 décembre 2026, passé" [disabled] [ref=f2e212]:
                        - generic [ref=f2e213]: "1"
                    - listitem [ref=f2e215]:
                      - button "Mercredi 2 décembre 2026, passé" [disabled] [ref=f2e216]:
                        - generic [ref=f2e217]: "2"
                    - listitem [ref=f2e219]:
                      - button "Jeudi 3 décembre 2026, passé" [disabled] [ref=f2e220]:
                        - generic [ref=f2e221]: "3"
                    - listitem [ref=f2e223]:
                      - button "Vendredi 4 décembre 2026, passé" [disabled] [ref=f2e224]:
                        - generic [ref=f2e225]: "4"
                    - listitem [ref=f2e227]:
                      - button "Samedi 5 décembre 2026, passé" [disabled] [ref=f2e228]:
                        - generic [ref=f2e229]: "5"
                    - listitem [ref=f2e231]:
                      - button "Dimanche 6 décembre 2026, passé" [disabled] [ref=f2e232]:
                        - generic [ref=f2e233]: "6"
                    - listitem [ref=f2e235]:
                      - button "Lundi 7 décembre 2026, passé" [disabled] [ref=f2e236]:
                        - generic [ref=f2e237]: "7"
                    - listitem [ref=f2e239]:
                      - button "Mardi 8 décembre 2026, passé" [disabled] [ref=f2e240]:
                        - generic [ref=f2e241]: "8"
                    - listitem [ref=f2e243]:
                      - button "Mercredi 9 décembre 2026, passé" [disabled] [ref=f2e244]:
                        - generic [ref=f2e245]: "9"
                    - listitem [ref=f2e247]:
                      - button "Jeudi 10 décembre 2026, passé" [disabled] [ref=f2e248]:
                        - generic [ref=f2e249]: "10"
                    - listitem [ref=f2e251]:
                      - button "Vendredi 11 décembre 2026, passé" [disabled] [ref=f2e252]:
                        - generic [ref=f2e253]: "11"
                    - listitem [ref=f2e255]:
                      - button "Samedi 12 décembre 2026, passé" [disabled] [ref=f2e256]:
                        - generic [ref=f2e257]: "12"
                    - listitem [ref=f2e259]:
                      - button "Dimanche 13 décembre 2026, passé" [disabled] [ref=f2e260]:
                        - generic [ref=f2e261]: "13"
                    - listitem [ref=f2e263]:
                      - button "Lundi 14 décembre 2026, passé" [disabled] [ref=f2e264]:
                        - generic [ref=f2e265]: "14"
                    - listitem [ref=f2e267]:
                      - button "Mardi 15 décembre 2026, passé" [disabled] [ref=f2e268]:
                        - generic [ref=f2e269]: "15"
                    - listitem [ref=f2e271]:
                      - button "Mercredi 16 décembre 2026, aujourd’hui, libre" [ref=f2e272] [cursor=pointer]:
                        - generic [ref=f2e273]: "16"
                    - listitem [ref=f2e276]:
                      - button "Jeudi 17 décembre 2026, libre" [ref=f2e277] [cursor=pointer]:
                        - generic [ref=f2e278]: "17"
                    - listitem [ref=f2e281]:
                      - button "Vendredi 18 décembre 2026, libre" [ref=f2e282] [cursor=pointer]:
                        - generic [ref=f2e283]: "18"
                    - listitem [ref=f2e286]:
                      - button "Samedi 19 décembre 2026, libre" [ref=f2e287] [cursor=pointer]:
                        - generic [ref=f2e288]: "19"
                    - listitem [ref=f2e291]:
                      - button "Dimanche 20 décembre 2026, libre" [ref=f2e292] [cursor=pointer]:
                        - generic [ref=f2e293]: "20"
                    - listitem [ref=f2e296]:
                      - button "Lundi 21 décembre 2026, libre" [ref=f2e297] [cursor=pointer]:
                        - generic [ref=f2e298]: "21"
                    - listitem [ref=f2e301]:
                      - button "Mardi 22 décembre 2026, libre" [ref=f2e302] [cursor=pointer]:
                        - generic [ref=f2e303]: "22"
                    - listitem [ref=f2e306]:
                      - button "Mercredi 23 décembre 2026, libre" [ref=f2e307] [cursor=pointer]:
                        - generic [ref=f2e308]: "23"
                    - listitem [ref=f2e311]:
                      - button "Jeudi 24 décembre 2026, libre" [ref=f2e312] [cursor=pointer]:
                        - generic [ref=f2e313]: "24"
                    - listitem [ref=f2e316]:
                      - button "Vendredi 25 décembre 2026, libre" [ref=f2e317] [cursor=pointer]:
                        - generic [ref=f2e318]: "25"
                    - listitem [ref=f2e321]:
                      - button "Samedi 26 décembre 2026, libre" [ref=f2e322] [cursor=pointer]:
                        - generic [ref=f2e323]: "26"
                    - listitem [ref=f2e326]:
                      - button "Dimanche 27 décembre 2026, libre" [ref=f2e327] [cursor=pointer]:
                        - generic [ref=f2e328]: "27"
                    - listitem [ref=f2e331]:
                      - button "Lundi 28 décembre 2026, libre" [ref=f2e332] [cursor=pointer]:
                        - generic [ref=f2e333]: "28"
                    - listitem [ref=f2e336]:
                      - button "Mardi 29 décembre 2026, libre" [ref=f2e337] [cursor=pointer]:
                        - generic [ref=f2e338]: "29"
                    - listitem [ref=f2e341]:
                      - button "Mercredi 30 décembre 2026, libre" [ref=f2e342] [cursor=pointer]:
                        - generic [ref=f2e343]: "30"
                    - listitem [ref=f2e346]:
                      - button "Jeudi 31 décembre 2026, libre" [ref=f2e347] [cursor=pointer]:
                        - generic [ref=f2e348]: "31"
                - list "Légende du calendrier" [ref=f2e351]:
                  - listitem [ref=f2e352]:
                    - generic [ref=f2e354]: "5"
                    - text: Libre
                  - listitem [ref=f2e357]:
                    - generic [ref=f2e359]: "5"
                    - text: Pris en partie (à l’heure)
                  - listitem [ref=f2e363]:
                    - generic [ref=f2e365]: "5"
                    - text: Déjà réservé
                  - listitem [ref=f2e369]:
                    - generic [ref=f2e371]: "5"
                    - text: Passé
                  - listitem [ref=f2e373]:
                    - generic [ref=f2e375]: "5"
                    - text: Votre date
                  - listitem [ref=f2e379]:
                    - generic [aria-hidden] [ref=f2e380]: "5"
                    - text: Aujourd’hui
            - paragraph [ref=f2e381]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=f2e382] [cursor=pointer]:
                - /url: /signaler?type=HALL&id=cdd93089-b649-4257-b328-1f11fb27f96a
          - complementary [ref=f2e383]:
            - generic [ref=f2e384]:
              - generic [ref=f2e385]:
                - heading "Réserver la salle" [level=2] [ref=f2e386]
                - paragraph [ref=f2e387]: 450 000 F CFA par jour ou 60 000 F CFA par heure, frais de service en plus.
              - group "Durée de la location" [ref=f2e388]:
                - button "À la journée" [pressed] [ref=f2e389] [cursor=pointer]
                - button "À l’heure" [ref=f2e394] [cursor=pointer]
              - generic [ref=f2e398]:
                - generic [ref=f2e399]:
                  - generic [ref=f2e400]: Date
                  - textbox "Date" [ref=f2e402]
                  - paragraph [ref=f2e403]: Ou touchez un jour libre du calendrier.
                - generic [ref=f2e404]:
                  - generic [ref=f2e405]: Nombre de jours
                  - combobox "Nombre de jours" [ref=f2e408] [cursor=pointer]:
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
              - status [ref=f2e409]
              - paragraph [ref=f2e411]: Choisissez une date pour voir le prix exact, l’acompte et les conditions.
              - generic [ref=f2e412]:
                - button "Réserver et payer l’acompte" [disabled] [ref=f2e413]
                - paragraph [ref=f2e415]: Après la réservation, la date vous est gardée 15 minutes, le temps de payer par Wave ou Orange Money.
  - contentinfo [ref=f2e417]:
    - heading "Pied de page" [level=2] [ref=f2e418]
    - generic [ref=f2e419]:
      - generic [ref=f2e420]:
        - paragraph [ref=f2e421]: Event Village
        - paragraph [ref=f2e422]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e423]:
        - paragraph [ref=f2e424]: Sortir
        - list [ref=f2e425]:
          - listitem [ref=f2e426]:
            - link "Explorer" [ref=f2e427] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e428]:
            - link "Ce week-end" [ref=f2e429] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e430]:
            - link "Gratuits" [ref=f2e431] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e432]:
        - paragraph [ref=f2e433]: Réserver
        - list [ref=f2e434]:
          - listitem [ref=f2e435]:
            - link "Salles de fête" [ref=f2e436] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e437]:
            - link "Restaurants et tables" [ref=f2e438] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e439]:
        - paragraph [ref=f2e440]: Professionnels
        - list [ref=f2e441]:
          - listitem [ref=f2e442]:
            - link "Vendre mes billets" [ref=f2e443] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e444]:
            - link "Proposer ma salle" [ref=f2e445] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e446]:
        - paragraph [ref=f2e447]: Aide
        - list [ref=f2e448]:
          - listitem [ref=f2e449]:
            - link "Aide et contact" [ref=f2e450] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e452]:
            - link "Conditions" [ref=f2e453] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e454]:
            - link "Confidentialité" [ref=f2e455] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e456]:
            - link "Mentions légales" [ref=f2e457] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e458]:
      - generic [ref=f2e459]: © Event Village 2026
  - alert [ref=f2e460]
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
      |                                                                                        ^ Error: contrôles responsive de salles-fiche (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
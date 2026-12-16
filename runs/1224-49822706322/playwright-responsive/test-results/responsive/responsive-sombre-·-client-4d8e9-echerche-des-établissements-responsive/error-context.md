# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · client >> tables-recherche — Tables — recherche des établissements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de tables-recherche (sombre)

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
        - generic [ref=f2e51]:
          - generic [ref=f2e52]:
            - heading "Réserver une table" [level=1] [ref=f2e53]
            - paragraph [ref=f2e54]: "Choisissez votre jour, votre heure et le nombre de personnes : les tables libres s’affichent tout de suite."
          - link "Mes réservations" [ref=f2e56] [cursor=pointer]:
            - /url: /tables/reservations
        - generic [ref=f2e62]:
          - search "Rechercher une table" [ref=f2e63]:
            - group "Aujourd’hui" [ref=f2e64]:
              - button "Plats du jour 3" [ref=f2e65] [cursor=pointer]:
                - text: Plats du jour
                - generic [ref=f2e66]: "3"
            - generic [ref=f2e67]:
              - generic [ref=f2e68]:
                - generic [ref=f2e69]: Jour
                - textbox "Jour" [ref=f2e71]: 2026-12-16
              - generic [ref=f2e72]:
                - generic [ref=f2e73]: Heure
                - combobox "Heure" [ref=f2e76] [cursor=pointer]:
                  - option "Toute la journée" [selected]
                  - option "0 h"
                  - option "0 h 15"
                  - option "0 h 30"
                  - option "0 h 45"
                  - option "1 h"
                  - option "1 h 15"
                  - option "1 h 30"
                  - option "1 h 45"
                  - option "2 h"
                  - option "2 h 15"
                  - option "2 h 30"
                  - option "2 h 45"
                  - option "3 h"
                  - option "3 h 15"
                  - option "3 h 30"
                  - option "3 h 45"
                  - option "4 h"
                  - option "4 h 15"
                  - option "4 h 30"
                  - option "4 h 45"
                  - option "5 h"
                  - option "5 h 15"
                  - option "5 h 30"
                  - option "5 h 45"
                  - option "6 h"
                  - option "6 h 15"
                  - option "6 h 30"
                  - option "6 h 45"
                  - option "7 h"
                  - option "7 h 15"
                  - option "7 h 30"
                  - option "7 h 45"
                  - option "8 h"
                  - option "8 h 15"
                  - option "8 h 30"
                  - option "8 h 45"
                  - option "9 h"
                  - option "9 h 15"
                  - option "9 h 30"
                  - option "9 h 45"
                  - option "10 h"
                  - option "10 h 15"
                  - option "10 h 30"
                  - option "10 h 45"
                  - option "11 h"
                  - option "11 h 15"
                  - option "11 h 30"
                  - option "11 h 45"
                  - option "12 h"
                  - option "12 h 15"
                  - option "12 h 30"
                  - option "12 h 45"
                  - option "13 h"
                  - option "13 h 15"
                  - option "13 h 30"
                  - option "13 h 45"
                  - option "14 h"
                  - option "14 h 15"
                  - option "14 h 30"
                  - option "14 h 45"
                  - option "15 h"
                  - option "15 h 15"
                  - option "15 h 30"
                  - option "15 h 45"
                  - option "16 h"
                  - option "16 h 15"
                  - option "16 h 30"
                  - option "16 h 45"
                  - option "17 h"
                  - option "17 h 15"
                  - option "17 h 30"
                  - option "17 h 45"
                  - option "18 h"
                  - option "18 h 15"
                  - option "18 h 30"
                  - option "18 h 45"
                  - option "19 h"
                  - option "19 h 15"
                  - option "19 h 30"
                  - option "19 h 45"
                  - option "20 h"
                  - option "20 h 15"
                  - option "20 h 30"
                  - option "20 h 45"
                  - option "21 h"
                  - option "21 h 15"
                  - option "21 h 30"
                  - option "21 h 45"
                  - option "22 h"
                  - option "22 h 15"
                  - option "22 h 30"
                  - option "22 h 45"
                  - option "23 h"
                  - option "23 h 15"
                  - option "23 h 30"
                  - option "23 h 45"
              - generic [ref=f2e77]:
                - generic [ref=f2e78]: Personnes
                - spinbutton "Personnes" [ref=f2e80]
              - generic [ref=f2e81]:
                - generic [ref=f2e82]: Ville
                - combobox "Ville" [ref=f2e85] [cursor=pointer]:
                  - option "Toutes les villes" [selected]
                  - option "Dakar"
              - generic [ref=f2e86]:
                - generic [ref=f2e87]:
                  - generic [ref=f2e88]:
                    - generic [ref=f2e89]: Nom ou quartier
                    - searchbox "Nom ou quartier" [ref=f2e91]
                  - group "Genre" [ref=f2e92]:
                    - generic [ref=f2e94]:
                      - button "Tous" [pressed] [ref=f2e95] [cursor=pointer]
                      - button "Restaurant" [ref=f2e98] [cursor=pointer]
                      - button "Bar" [ref=f2e99] [cursor=pointer]
                      - button "Espace" [ref=f2e100] [cursor=pointer]
                - generic [ref=f2e102]:
                  - generic [ref=f2e103]:
                    - generic [ref=f2e104] [cursor=pointer]: Seulement les tables libres
                    - paragraph [ref=f2e105]: Cache les établissements complets à ce moment-là.
                  - generic [ref=f2e106]:
                    - generic [aria-hidden] [ref=f2e107]: Désactivé
                    - switch "Seulement les tables libres" [ref=f2e108] [cursor=pointer]
              - button "Rechercher" [ref=f2e111] [cursor=pointer]
          - generic [ref=f2e117]:
            - status [ref=f2e118]
            - region [ref=f2e119]:
              - heading "3 établissements" [level=2] [ref=f2e120]
              - list [ref=f2e121]:
                - listitem [ref=f2e122]:
                  - article [ref=f2e123]:
                    - generic [ref=f2e124]: Restaurant
                    - generic [ref=f2e128]:
                      - generic [ref=f2e129]:
                        - heading [level=3] [ref=f2e130]:
                          - link "Chez Fatou 9d31f9" [ref=f2e131] [cursor=pointer]:
                            - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&guests=2
                        - paragraph [ref=f2e132]:
                          - generic [ref=f2e136]: Dakar · Route de la Corniche Ouest
                      - list "Conditions" [ref=f2e137]:
                        - listitem [ref=f2e138]: Gratuit
                        - listitem [ref=f2e142]: Confirmation immédiate
                      - generic [ref=f2e145]:
                        - paragraph [ref=f2e146]: Aujourd’hui, 2 personnes
                        - list "Créneaux aujourd’hui" [ref=f2e147]:
                          - listitem [ref=f2e148]:
                            - link "Réserver à 15 h 30" [ref=f2e149] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=15%3A30&guests=2
                              - text: 15 h 30
                          - listitem [ref=f2e150]:
                            - link "Réserver à 16 h" [ref=f2e151] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=16%3A00&guests=2
                              - text: 16 h
                          - listitem [ref=f2e152]:
                            - link "Réserver à 16 h 30" [ref=f2e153] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=16%3A30&guests=2
                              - text: 16 h 30
                          - listitem [ref=f2e154]:
                            - link "Réserver à 17 h" [ref=f2e155] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=17%3A00&guests=2
                              - text: 17 h
                          - listitem [ref=f2e156]:
                            - link "Réserver à 17 h 30" [ref=f2e157] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=17%3A30&guests=2
                              - text: 17 h 30
                          - listitem [ref=f2e158]:
                            - link "Réserver à 18 h" [ref=f2e159] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&time=18%3A00&guests=2
                              - text: 18 h
                          - listitem [ref=f2e160]:
                            - link "+ 8 autres" [ref=f2e161] [cursor=pointer]:
                              - /url: /tables/74daf9b5-6c2c-4c5f-9212-3b960a84aa3f?date=2026-12-16&guests=2
                - listitem [ref=f2e162]:
                  - article [ref=f2e163]:
                    - generic [ref=f2e164]: Restaurant
                    - generic [ref=f2e168]:
                      - generic [ref=f2e169]:
                        - heading [level=3] [ref=f2e170]:
                          - link "Le Petit Jardin" [ref=f2e171] [cursor=pointer]:
                            - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&guests=2
                        - paragraph [ref=f2e172]:
                          - generic [ref=f2e176]: Dakar · Rue 10, Sicap Liberté 2
                      - list "Conditions" [ref=f2e177]:
                        - listitem [ref=f2e178]: Gratuit
                        - listitem [ref=f2e182]: Sur acceptation
                      - generic [ref=f2e186]:
                        - paragraph [ref=f2e187]: Aujourd’hui, 2 personnes
                        - list "Créneaux aujourd’hui" [ref=f2e188]:
                          - listitem [ref=f2e189]:
                            - link "Réserver à 15 h 30" [ref=f2e190] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=15%3A30&guests=2
                              - text: 15 h 30
                          - listitem [ref=f2e191]:
                            - link "Réserver à 16 h" [ref=f2e192] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=16%3A00&guests=2
                              - text: 16 h
                          - listitem [ref=f2e193]:
                            - link "Réserver à 16 h 30" [ref=f2e194] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=16%3A30&guests=2
                              - text: 16 h 30
                          - listitem [ref=f2e195]:
                            - link "Réserver à 17 h" [ref=f2e196] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=17%3A00&guests=2
                              - text: 17 h
                          - listitem [ref=f2e197]:
                            - link "Réserver à 17 h 30" [ref=f2e198] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=17%3A30&guests=2
                              - text: 17 h 30
                          - listitem [ref=f2e199]:
                            - link "Réserver à 18 h" [ref=f2e200] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&time=18%3A00&guests=2
                              - text: 18 h
                          - listitem [ref=f2e201]:
                            - link "+ 8 autres" [ref=f2e202] [cursor=pointer]:
                              - /url: /tables/3267d559-fe75-4799-8c39-2cde0f97fd03?date=2026-12-16&guests=2
                - listitem [ref=f2e203]:
                  - article [ref=f2e204]:
                    - generic [ref=f2e205]:
                      - generic [ref=f2e206]: Restaurant
                      - generic [ref=f2e209]: 2 photos
                    - generic [ref=f2e218]:
                      - generic [ref=f2e219]:
                        - heading [level=3] [ref=f2e220]:
                          - link "La Terrasse du Plateau" [ref=f2e221] [cursor=pointer]:
                            - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&guests=2
                        - paragraph [ref=f2e222]:
                          - generic [ref=f2e226]: Dakar · 8, rue Carnot, Dakar-Plateau
                      - list "Conditions" [ref=f2e227]:
                        - listitem [ref=f2e228]:
                          - generic [ref=f2e232]: Acompte 5 000 F CFA par personne
                        - listitem [ref=f2e233]: Confirmation immédiate
                      - generic [ref=f2e236]:
                        - paragraph [ref=f2e237]: Aujourd’hui, 2 personnes
                        - list "Créneaux aujourd’hui" [ref=f2e238]:
                          - listitem [ref=f2e239]:
                            - link "Réserver à 19 h" [ref=f2e240] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=19%3A00&guests=2
                              - text: 19 h
                          - listitem [ref=f2e241]:
                            - link "Réserver à 19 h 30" [ref=f2e242] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=19%3A30&guests=2
                              - text: 19 h 30
                          - listitem [ref=f2e243]:
                            - link "Réserver à 20 h" [ref=f2e244] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=20%3A00&guests=2
                              - text: 20 h
                          - listitem [ref=f2e245]:
                            - link "Réserver à 20 h 30" [ref=f2e246] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=20%3A30&guests=2
                              - text: 20 h 30
                          - listitem [ref=f2e247]:
                            - link "Réserver à 21 h" [ref=f2e248] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=21%3A00&guests=2
                              - text: 21 h
                          - listitem [ref=f2e249]:
                            - link "Réserver à 21 h 30" [ref=f2e250] [cursor=pointer]:
                              - /url: /tables/fe80228e-1866-40fa-b50e-d1367c9f90d2?date=2026-12-16&time=21%3A30&guests=2
                              - text: 21 h 30
  - contentinfo [ref=f2e252]:
    - heading "Pied de page" [level=2] [ref=f2e253]
    - generic [ref=f2e254]:
      - generic [ref=f2e255]:
        - paragraph [ref=f2e256]: Event Village
        - paragraph [ref=f2e257]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e258]:
        - paragraph [ref=f2e259]: Sortir
        - list [ref=f2e260]:
          - listitem [ref=f2e261]:
            - link "Explorer" [ref=f2e262] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e263]:
            - link "Ce week-end" [ref=f2e264] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e265]:
            - link "Gratuits" [ref=f2e266] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e267]:
        - paragraph [ref=f2e268]: Réserver
        - list [ref=f2e269]:
          - listitem [ref=f2e270]:
            - link "Salles de fête" [ref=f2e271] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e272]:
            - link "Restaurants et tables" [ref=f2e273] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e274]:
        - paragraph [ref=f2e275]: Professionnels
        - list [ref=f2e276]:
          - listitem [ref=f2e277]:
            - link "Vendre mes billets" [ref=f2e278] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e279]:
            - link "Proposer ma salle" [ref=f2e280] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e281]:
        - paragraph [ref=f2e282]: Aide
        - list [ref=f2e283]:
          - listitem [ref=f2e284]:
            - link "Aide et contact" [ref=f2e285] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e287]:
            - link "Conditions" [ref=f2e288] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e289]:
            - link "Confidentialité" [ref=f2e290] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e291]:
            - link "Mentions légales" [ref=f2e292] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e293]:
      - generic [ref=f2e294]: © Event Village 2026
  - alert [ref=f2e295]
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
      |                                                                                        ^ Error: contrôles responsive de tables-recherche (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
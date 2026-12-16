# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-calendrier — Calendrier
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-calendrier (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - complementary [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f2e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f2e16]:
        - generic [ref=f2e17]:
          - paragraph [ref=f2e18]: Gestion
          - generic [ref=f2e19]:
            - link "Tableau de bord" [ref=f2e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f2e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e97]: MN
          - generic [ref=f2e98]:
            - generic [ref=f2e99]: Mariama Ndiaye
            - generic [ref=f2e100]: Partenaire
        - generic [ref=f2e101]:
          - button "Se déconnecter" [ref=f2e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e107] [cursor=pointer]':
            - generic [ref=f2e108]: "Mode d'affichage :"
            - generic [ref=f2e109]: passer en mode clair
    - generic [ref=f2e115]:
      - banner [ref=f2e116]:
        - generic [ref=f2e117]:
          - link "Rechercher un événement…" [ref=f2e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e124]:
            - button "Notifications, 37 non lues" [ref=f2e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e130]: "37"
            - button "Mariama Ndiaye" [ref=f2e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e133]: MN
      - main [ref=f2e135]:
        - generic [ref=f2e137]:
          - generic [ref=f2e139]:
            - generic [ref=f2e140]:
              - heading "Calendrier" [level=1] [ref=f2e141]
              - paragraph [ref=f2e142]: Vos événements, placés à leur date de début.
            - link "Nouvel événement" [ref=f2e144] [cursor=pointer]:
              - /url: /partner/events/new
          - generic [ref=f2e148]:
            - region [ref=f2e149]:
              - generic [ref=f2e150]:
                - generic [ref=f2e151]:
                  - heading "décembre 2026" [level=2] [ref=f2e152]
                  - paragraph [ref=f2e153]: 11 événements ce mois-ci
                - generic [ref=f2e154]:
                  - button "Mois précédent" [ref=f2e155] [cursor=pointer]
                  - button "Mois suivant" [ref=f2e159] [cursor=pointer]
              - generic [ref=f2e163]:
                - generic [aria-hidden] [ref=f2e164]:
                  - generic [ref=f2e165]: Lun
                  - generic [ref=f2e166]: Mar
                  - generic [ref=f2e167]: Mer
                  - generic [ref=f2e168]: Jeu
                  - generic [ref=f2e169]: Ven
                  - generic [ref=f2e170]: Sam
                  - generic [ref=f2e171]: Dim
                - list "Jours de décembre 2026" [ref=f2e172]:
                  - listitem [aria-hidden] [ref=f2e173]
                  - listitem [ref=f2e174]:
                    - button "mardi 1 décembre 2026, aucun événement" [ref=f2e175] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e176]: "1"
                  - listitem [ref=f2e177]:
                    - button "mercredi 2 décembre 2026, aucun événement" [ref=f2e178] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e179]: "2"
                  - listitem [ref=f2e180]:
                    - button "jeudi 3 décembre 2026, aucun événement" [ref=f2e181] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e182]: "3"
                  - listitem [ref=f2e183]:
                    - button "vendredi 4 décembre 2026, aucun événement" [ref=f2e184] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e185]: "4"
                  - listitem [ref=f2e186]:
                    - button "samedi 5 décembre 2026, aucun événement" [ref=f2e187] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e188]: "5"
                  - listitem [ref=f2e189]:
                    - button "dimanche 6 décembre 2026, aucun événement" [ref=f2e190] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e191]: "6"
                  - listitem [ref=f2e192]:
                    - button "lundi 7 décembre 2026, aucun événement" [ref=f2e193] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e194]: "7"
                  - listitem [ref=f2e195]:
                    - button "mardi 8 décembre 2026, aucun événement" [ref=f2e196] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e197]: "8"
                  - listitem [ref=f2e198]:
                    - button "mercredi 9 décembre 2026, aucun événement" [ref=f2e199] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e200]: "9"
                  - listitem [ref=f2e201]:
                    - button "jeudi 10 décembre 2026, aucun événement" [ref=f2e202] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e203]: "10"
                  - listitem [ref=f2e204]:
                    - button "vendredi 11 décembre 2026, aucun événement" [ref=f2e205] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e206]: "11"
                  - listitem [ref=f2e207]:
                    - button "samedi 12 décembre 2026, 1 événement" [ref=f2e208] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e209]: "12"
                      - generic [aria-hidden] [ref=f2e210]: 1 év.
                  - listitem [ref=f2e211]:
                    - button "dimanche 13 décembre 2026, aucun événement" [ref=f2e212] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e213]: "13"
                  - listitem [ref=f2e214]:
                    - button "lundi 14 décembre 2026, aucun événement" [ref=f2e215] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e216]: "14"
                  - listitem [ref=f2e217]:
                    - button "mardi 15 décembre 2026, aucun événement" [ref=f2e218] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e219]: "15"
                  - listitem [ref=f2e220]:
                    - button "mercredi 16 décembre 2026, 5 événements, aujourd’hui" [ref=f2e221] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e222]: "16"
                      - generic [aria-hidden] [ref=f2e223]: 5 év.
                  - listitem [ref=f2e224]:
                    - button "jeudi 17 décembre 2026, 1 événement" [ref=f2e225] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e226]: "17"
                      - generic [aria-hidden] [ref=f2e227]: 1 év.
                  - listitem [ref=f2e228]:
                    - button "vendredi 18 décembre 2026, aucun événement" [ref=f2e229] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e230]: "18"
                  - listitem [ref=f2e231]:
                    - button "samedi 19 décembre 2026, 1 événement" [ref=f2e232] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e233]: "19"
                      - generic [aria-hidden] [ref=f2e234]: 1 év.
                  - listitem [ref=f2e235]:
                    - button "dimanche 20 décembre 2026, aucun événement" [ref=f2e236] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e237]: "20"
                  - listitem [ref=f2e238]:
                    - button "lundi 21 décembre 2026, aucun événement" [ref=f2e239] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e240]: "21"
                  - listitem [ref=f2e241]:
                    - button "mardi 22 décembre 2026, 2 événements" [ref=f2e242] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e243]: "22"
                      - generic [aria-hidden] [ref=f2e244]: 2 év.
                  - listitem [ref=f2e245]:
                    - button "mercredi 23 décembre 2026, aucun événement" [ref=f2e246] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e247]: "23"
                  - listitem [ref=f2e248]:
                    - button "jeudi 24 décembre 2026, aucun événement" [ref=f2e249] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e250]: "24"
                  - listitem [ref=f2e251]:
                    - button "vendredi 25 décembre 2026, aucun événement" [ref=f2e252] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e253]: "25"
                  - listitem [ref=f2e254]:
                    - button "samedi 26 décembre 2026, aucun événement" [ref=f2e255] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e256]: "26"
                  - listitem [ref=f2e257]:
                    - button "dimanche 27 décembre 2026, aucun événement" [ref=f2e258] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e259]: "27"
                  - listitem [ref=f2e260]:
                    - button "lundi 28 décembre 2026, 1 événement" [ref=f2e261] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e262]: "28"
                      - generic [aria-hidden] [ref=f2e263]: 1 év.
                  - listitem [ref=f2e264]:
                    - button "mardi 29 décembre 2026, aucun événement" [ref=f2e265] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e266]: "29"
                  - listitem [ref=f2e267]:
                    - button "mercredi 30 décembre 2026, aucun événement" [ref=f2e268] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e269]: "30"
                  - listitem [ref=f2e270]:
                    - button "jeudi 31 décembre 2026, aucun événement" [ref=f2e271] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e272]: "31"
                - paragraph [ref=f2e273]: Un jour avec des événements est encadré et indique leur nombre ; choisissez-le pour n’afficher que ses événements.
            - region [ref=f2e274]:
              - heading "Événements de décembre 2026" [level=2] [ref=f2e276]
              - list [ref=f2e277]:
                - listitem [ref=f2e278]:
                  - heading "samedi 12 décembre 2026" [level=3] [ref=f2e279]
                  - list [ref=f2e280]:
                    - listitem [ref=f2e281]:
                      - link "Brunch électro des Almadies Terminé sam. 12 déc. 2026 à 12:00 Rooftop de la Pointe des Almadies, Dakar" [ref=f2e282] [cursor=pointer]:
                        - /url: /partner/events/a2c9292f-fc2b-4da0-816a-b69899c78f6e
                        - generic [ref=f2e283]:
                          - generic [ref=f2e284]: Brunch électro des Almadies
                          - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f2e285]': Terminé
                        - generic [ref=f2e288]: sam. 12 déc. 2026 à 12:00
                        - generic [ref=f2e289]: Rooftop de la Pointe des Almadies, Dakar
                - listitem [ref=f2e294]:
                  - heading "mercredi 16 décembre 2026" [level=3] [ref=f2e295]
                  - list [ref=f2e296]:
                    - listitem [ref=f2e297]:
                      - link "Soirée en cours b8751ee6 Publié mer. 16 déc. 2026 à 14:28 Esplanade de test, Dakar" [ref=f2e298] [cursor=pointer]:
                        - /url: /partner/events/99f8b07c-f513-439c-9f9a-a49d745da267
                        - generic [ref=f2e299]:
                          - generic [ref=f2e300]: Soirée en cours b8751ee6
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e301]': Publié
                        - generic [ref=f2e304]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f2e305]: Esplanade de test, Dakar
                    - listitem [ref=f2e310]:
                      - link "Soirée en cours 7093cd43 Publié mer. 16 déc. 2026 à 14:28 Esplanade de test, Dakar" [ref=f2e311] [cursor=pointer]:
                        - /url: /partner/events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                        - generic [ref=f2e312]:
                          - generic [ref=f2e313]: Soirée en cours 7093cd43
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e314]': Publié
                        - generic [ref=f2e317]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f2e318]: Esplanade de test, Dakar
                    - listitem [ref=f2e323]:
                      - link "Soirée en cours ea6ef567 Publié mer. 16 déc. 2026 à 14:28 Esplanade de test, Dakar" [ref=f2e324] [cursor=pointer]:
                        - /url: /partner/events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                        - generic [ref=f2e325]:
                          - generic [ref=f2e326]: Soirée en cours ea6ef567
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e327]': Publié
                        - generic [ref=f2e330]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f2e331]: Esplanade de test, Dakar
                    - listitem [ref=f2e336]:
                      - link "Nuit du Sabar — édition d’automne Publié mer. 16 déc. 2026 à 15:30 Esplanade de la Corniche Ouest, Dakar" [ref=f2e337] [cursor=pointer]:
                        - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389
                        - generic [ref=f2e338]:
                          - generic [ref=f2e339]: Nuit du Sabar — édition d’automne
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e340]': Publié
                        - generic [ref=f2e343]: mer. 16 déc. 2026 à 15:30
                        - generic [ref=f2e344]: Esplanade de la Corniche Ouest, Dakar
                    - listitem [ref=f2e349]:
                      - link "Croisière musicale vers Gorée Annulé mer. 16 déc. 2026 à 18:45 Embarcadère du port de Dakar, Dakar" [ref=f2e350] [cursor=pointer]:
                        - /url: /partner/events/6dfe8c38-ddae-49d6-961e-706762ebcce3
                        - generic [ref=f2e351]:
                          - generic [ref=f2e352]: Croisière musicale vers Gorée
                          - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f2e353]': Annulé
                        - generic [ref=f2e356]: mer. 16 déc. 2026 à 18:45
                        - generic [ref=f2e357]: Embarcadère du port de Dakar, Dakar
                - listitem [ref=f2e362]:
                  - heading "jeudi 17 décembre 2026" [level=3] [ref=f2e363]
                  - list [ref=f2e364]:
                    - listitem [ref=f2e365]:
                      - link "Concert des Lumières de Gorée Publié jeu. 17 déc. 2026 à 10:45 Place du Gouvernement, Gorée" [ref=f2e366] [cursor=pointer]:
                        - /url: /partner/events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                        - generic [ref=f2e367]:
                          - generic [ref=f2e368]: Concert des Lumières de Gorée
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e369]': Publié
                        - generic [ref=f2e372]: jeu. 17 déc. 2026 à 10:45
                        - generic [ref=f2e373]: Place du Gouvernement, Gorée
                - listitem [ref=f2e378]:
                  - heading "samedi 19 décembre 2026" [level=3] [ref=f2e379]
                  - list [ref=f2e380]:
                    - listitem [ref=f2e381]:
                      - link "Grande soirée du Monument de la Renaissance Validé sam. 19 déc. 2026 à 20:00 Esplanade du Monument de la Renaissance, Dakar" [ref=f2e382] [cursor=pointer]:
                        - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787
                        - generic [ref=f2e383]:
                          - generic [ref=f2e384]: Grande soirée du Monument de la Renaissance
                          - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f2e385]': Validé
                        - generic [ref=f2e388]: sam. 19 déc. 2026 à 20:00
                        - generic [ref=f2e389]: Esplanade du Monument de la Renaissance, Dakar
                - listitem [ref=f2e394]:
                  - heading "mardi 22 décembre 2026" [level=3] [ref=f2e395]
                  - list [ref=f2e396]:
                    - listitem [ref=f2e397]:
                      - link "Carte B arrêt de vente 85c226e2 Publié mar. 22 déc. 2026 à 20:00 Esplanade de test, Dakar" [ref=f2e398] [cursor=pointer]:
                        - /url: /partner/events/1b228d00-1ba7-4225-8f4d-f80c402cbb5e
                        - generic [ref=f2e399]:
                          - generic [ref=f2e400]: Carte B arrêt de vente 85c226e2
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e401]': Publié
                        - generic [ref=f2e404]: mar. 22 déc. 2026 à 20:00
                        - generic [ref=f2e405]: Esplanade de test, Dakar
                    - listitem [ref=f2e410]:
                      - link "Carte B suspension f3422fa3 Suspendu mar. 22 déc. 2026 à 20:00 Esplanade de test, Dakar" [ref=f2e411] [cursor=pointer]:
                        - /url: /partner/events/aba39bfd-7029-4bfb-b900-e7decbcde6de
                        - generic [ref=f2e412]:
                          - generic [ref=f2e413]: Carte B suspension f3422fa3
                          - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f2e414]': Suspendu
                        - generic [ref=f2e417]: mar. 22 déc. 2026 à 20:00
                        - generic [ref=f2e418]: Esplanade de test, Dakar
                - listitem [ref=f2e423]:
                  - heading "lundi 28 décembre 2026" [level=3] [ref=f2e424]
                  - list [ref=f2e425]:
                    - listitem [ref=f2e426]:
                      - link "Festival Jazz sur le Fleuve Publié lun. 28 déc. 2026 à 18:00 Quai des Pêcheurs, Saint-Louis" [ref=f2e427] [cursor=pointer]:
                        - /url: /partner/events/d5aed0c4-2a7e-4266-b162-c58c9a563be7
                        - generic [ref=f2e428]:
                          - generic [ref=f2e429]: Festival Jazz sur le Fleuve
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e430]': Publié
                        - generic [ref=f2e433]: lun. 28 déc. 2026 à 18:00
                        - generic [ref=f2e434]: Quai des Pêcheurs, Saint-Louis
  - alert [ref=f2e439]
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
      |                                                                                        ^ Error: contrôles responsive de org-calendrier (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
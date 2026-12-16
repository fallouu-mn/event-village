# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-calendrier — Calendrier
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-calendrier (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e2]:
    - complementary [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f5e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f5e16]:
        - generic [ref=f5e17]:
          - paragraph [ref=f5e18]: Gestion
          - generic [ref=f5e19]:
            - link "Tableau de bord" [ref=f5e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f5e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e38]:
          - paragraph [ref=f5e39]: Outils
          - generic [ref=f5e40]:
            - link "Finances" [ref=f5e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e97]: MN
          - generic [ref=f5e98]:
            - generic [ref=f5e99]: Mariama Ndiaye
            - generic [ref=f5e100]: Partenaire
        - generic [ref=f5e101]:
          - button "Se déconnecter" [ref=f5e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e107] [cursor=pointer]':
            - generic [ref=f5e108]: "Mode d'affichage :"
            - generic [ref=f5e109]: passer en mode sombre
    - generic [ref=f5e115]:
      - banner [ref=f5e116]:
        - generic [ref=f5e117]:
          - link "Rechercher un événement…" [ref=f5e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e124]:
            - button "Notifications, 37 non lues" [ref=f5e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e130]: "37"
            - button "Mariama Ndiaye" [ref=f5e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e133]: MN
      - main [ref=f5e135]:
        - generic [ref=f5e137]:
          - generic [ref=f5e139]:
            - generic [ref=f5e140]:
              - heading "Calendrier" [level=1] [ref=f5e141]
              - paragraph [ref=f5e142]: Vos événements, placés à leur date de début.
            - link "Nouvel événement" [ref=f5e144] [cursor=pointer]:
              - /url: /partner/events/new
          - generic [ref=f5e148]:
            - region [ref=f5e149]:
              - generic [ref=f5e150]:
                - generic [ref=f5e151]:
                  - heading "décembre 2026" [level=2] [ref=f5e152]
                  - paragraph [ref=f5e153]: 11 événements ce mois-ci
                - generic [ref=f5e154]:
                  - button "Mois précédent" [ref=f5e155] [cursor=pointer]
                  - button "Mois suivant" [ref=f5e159] [cursor=pointer]
              - generic [ref=f5e163]:
                - generic [aria-hidden] [ref=f5e164]:
                  - generic [ref=f5e165]: Lun
                  - generic [ref=f5e166]: Mar
                  - generic [ref=f5e167]: Mer
                  - generic [ref=f5e168]: Jeu
                  - generic [ref=f5e169]: Ven
                  - generic [ref=f5e170]: Sam
                  - generic [ref=f5e171]: Dim
                - list "Jours de décembre 2026" [ref=f5e172]:
                  - listitem [aria-hidden] [ref=f5e173]
                  - listitem [ref=f5e174]:
                    - button "mardi 1 décembre 2026, aucun événement" [ref=f5e175] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e176]: "1"
                  - listitem [ref=f5e177]:
                    - button "mercredi 2 décembre 2026, aucun événement" [ref=f5e178] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e179]: "2"
                  - listitem [ref=f5e180]:
                    - button "jeudi 3 décembre 2026, aucun événement" [ref=f5e181] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e182]: "3"
                  - listitem [ref=f5e183]:
                    - button "vendredi 4 décembre 2026, aucun événement" [ref=f5e184] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e185]: "4"
                  - listitem [ref=f5e186]:
                    - button "samedi 5 décembre 2026, aucun événement" [ref=f5e187] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e188]: "5"
                  - listitem [ref=f5e189]:
                    - button "dimanche 6 décembre 2026, aucun événement" [ref=f5e190] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e191]: "6"
                  - listitem [ref=f5e192]:
                    - button "lundi 7 décembre 2026, aucun événement" [ref=f5e193] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e194]: "7"
                  - listitem [ref=f5e195]:
                    - button "mardi 8 décembre 2026, aucun événement" [ref=f5e196] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e197]: "8"
                  - listitem [ref=f5e198]:
                    - button "mercredi 9 décembre 2026, aucun événement" [ref=f5e199] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e200]: "9"
                  - listitem [ref=f5e201]:
                    - button "jeudi 10 décembre 2026, aucun événement" [ref=f5e202] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e203]: "10"
                  - listitem [ref=f5e204]:
                    - button "vendredi 11 décembre 2026, aucun événement" [ref=f5e205] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e206]: "11"
                  - listitem [ref=f5e207]:
                    - button "samedi 12 décembre 2026, 1 événement" [ref=f5e208] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e209]: "12"
                      - generic [aria-hidden] [ref=f5e210]: 1 év.
                  - listitem [ref=f5e211]:
                    - button "dimanche 13 décembre 2026, aucun événement" [ref=f5e212] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e213]: "13"
                  - listitem [ref=f5e214]:
                    - button "lundi 14 décembre 2026, aucun événement" [ref=f5e215] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e216]: "14"
                  - listitem [ref=f5e217]:
                    - button "mardi 15 décembre 2026, aucun événement" [ref=f5e218] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e219]: "15"
                  - listitem [ref=f5e220]:
                    - button "mercredi 16 décembre 2026, 5 événements, aujourd’hui" [ref=f5e221] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e222]: "16"
                      - generic [aria-hidden] [ref=f5e223]: 5 év.
                  - listitem [ref=f5e224]:
                    - button "jeudi 17 décembre 2026, 1 événement" [ref=f5e225] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e226]: "17"
                      - generic [aria-hidden] [ref=f5e227]: 1 év.
                  - listitem [ref=f5e228]:
                    - button "vendredi 18 décembre 2026, aucun événement" [ref=f5e229] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e230]: "18"
                  - listitem [ref=f5e231]:
                    - button "samedi 19 décembre 2026, 1 événement" [ref=f5e232] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e233]: "19"
                      - generic [aria-hidden] [ref=f5e234]: 1 év.
                  - listitem [ref=f5e235]:
                    - button "dimanche 20 décembre 2026, aucun événement" [ref=f5e236] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e237]: "20"
                  - listitem [ref=f5e238]:
                    - button "lundi 21 décembre 2026, aucun événement" [ref=f5e239] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e240]: "21"
                  - listitem [ref=f5e241]:
                    - button "mardi 22 décembre 2026, 2 événements" [ref=f5e242] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e243]: "22"
                      - generic [aria-hidden] [ref=f5e244]: 2 év.
                  - listitem [ref=f5e245]:
                    - button "mercredi 23 décembre 2026, aucun événement" [ref=f5e246] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e247]: "23"
                  - listitem [ref=f5e248]:
                    - button "jeudi 24 décembre 2026, aucun événement" [ref=f5e249] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e250]: "24"
                  - listitem [ref=f5e251]:
                    - button "vendredi 25 décembre 2026, aucun événement" [ref=f5e252] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e253]: "25"
                  - listitem [ref=f5e254]:
                    - button "samedi 26 décembre 2026, aucun événement" [ref=f5e255] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e256]: "26"
                  - listitem [ref=f5e257]:
                    - button "dimanche 27 décembre 2026, aucun événement" [ref=f5e258] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e259]: "27"
                  - listitem [ref=f5e260]:
                    - button "lundi 28 décembre 2026, 1 événement" [ref=f5e261] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e262]: "28"
                      - generic [aria-hidden] [ref=f5e263]: 1 év.
                  - listitem [ref=f5e264]:
                    - button "mardi 29 décembre 2026, aucun événement" [ref=f5e265] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e266]: "29"
                  - listitem [ref=f5e267]:
                    - button "mercredi 30 décembre 2026, aucun événement" [ref=f5e268] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e269]: "30"
                  - listitem [ref=f5e270]:
                    - button "jeudi 31 décembre 2026, aucun événement" [ref=f5e271] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e272]: "31"
                - paragraph [ref=f5e273]: Un jour avec des événements est encadré et indique leur nombre ; choisissez-le pour n’afficher que ses événements.
            - region [ref=f5e274]:
              - heading "Événements de décembre 2026" [level=2] [ref=f5e276]
              - list [ref=f5e277]:
                - listitem [ref=f5e278]:
                  - heading "samedi 12 décembre 2026" [level=3] [ref=f5e279]
                  - list [ref=f5e280]:
                    - listitem [ref=f5e281]:
                      - link "Brunch électro des Almadies Terminé sam. 12 déc. 2026 à 12:00 Rooftop de la Pointe des Almadies, Dakar" [ref=f5e282] [cursor=pointer]:
                        - /url: /partner/events/a2c9292f-fc2b-4da0-816a-b69899c78f6e
                        - generic [ref=f5e283]:
                          - generic [ref=f5e284]: Brunch électro des Almadies
                          - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f5e285]': Terminé
                        - generic [ref=f5e288]: sam. 12 déc. 2026 à 12:00
                        - generic [ref=f5e289]: Rooftop de la Pointe des Almadies, Dakar
                - listitem [ref=f5e294]:
                  - heading "mercredi 16 décembre 2026" [level=3] [ref=f5e295]
                  - list [ref=f5e296]:
                    - listitem [ref=f5e297]:
                      - link "Soirée en cours b8751ee6 Publié mer. 16 déc. 2026 à 14:28 Esplanade de test, Dakar" [ref=f5e298] [cursor=pointer]:
                        - /url: /partner/events/99f8b07c-f513-439c-9f9a-a49d745da267
                        - generic [ref=f5e299]:
                          - generic [ref=f5e300]: Soirée en cours b8751ee6
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e301]': Publié
                        - generic [ref=f5e304]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f5e305]: Esplanade de test, Dakar
                    - listitem [ref=f5e310]:
                      - link "Soirée en cours 7093cd43 Publié mer. 16 déc. 2026 à 14:28 Esplanade de test, Dakar" [ref=f5e311] [cursor=pointer]:
                        - /url: /partner/events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                        - generic [ref=f5e312]:
                          - generic [ref=f5e313]: Soirée en cours 7093cd43
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e314]': Publié
                        - generic [ref=f5e317]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f5e318]: Esplanade de test, Dakar
                    - listitem [ref=f5e323]:
                      - link "Soirée en cours ea6ef567 Publié mer. 16 déc. 2026 à 14:28 Esplanade de test, Dakar" [ref=f5e324] [cursor=pointer]:
                        - /url: /partner/events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                        - generic [ref=f5e325]:
                          - generic [ref=f5e326]: Soirée en cours ea6ef567
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e327]': Publié
                        - generic [ref=f5e330]: mer. 16 déc. 2026 à 14:28
                        - generic [ref=f5e331]: Esplanade de test, Dakar
                    - listitem [ref=f5e336]:
                      - link "Nuit du Sabar — édition d’automne Publié mer. 16 déc. 2026 à 15:30 Esplanade de la Corniche Ouest, Dakar" [ref=f5e337] [cursor=pointer]:
                        - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389
                        - generic [ref=f5e338]:
                          - generic [ref=f5e339]: Nuit du Sabar — édition d’automne
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e340]': Publié
                        - generic [ref=f5e343]: mer. 16 déc. 2026 à 15:30
                        - generic [ref=f5e344]: Esplanade de la Corniche Ouest, Dakar
                    - listitem [ref=f5e349]:
                      - link "Croisière musicale vers Gorée Annulé mer. 16 déc. 2026 à 18:45 Embarcadère du port de Dakar, Dakar" [ref=f5e350] [cursor=pointer]:
                        - /url: /partner/events/6dfe8c38-ddae-49d6-961e-706762ebcce3
                        - generic [ref=f5e351]:
                          - generic [ref=f5e352]: Croisière musicale vers Gorée
                          - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f5e353]': Annulé
                        - generic [ref=f5e356]: mer. 16 déc. 2026 à 18:45
                        - generic [ref=f5e357]: Embarcadère du port de Dakar, Dakar
                - listitem [ref=f5e362]:
                  - heading "jeudi 17 décembre 2026" [level=3] [ref=f5e363]
                  - list [ref=f5e364]:
                    - listitem [ref=f5e365]:
                      - link "Concert des Lumières de Gorée Publié jeu. 17 déc. 2026 à 10:45 Place du Gouvernement, Gorée" [ref=f5e366] [cursor=pointer]:
                        - /url: /partner/events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                        - generic [ref=f5e367]:
                          - generic [ref=f5e368]: Concert des Lumières de Gorée
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e369]': Publié
                        - generic [ref=f5e372]: jeu. 17 déc. 2026 à 10:45
                        - generic [ref=f5e373]: Place du Gouvernement, Gorée
                - listitem [ref=f5e378]:
                  - heading "samedi 19 décembre 2026" [level=3] [ref=f5e379]
                  - list [ref=f5e380]:
                    - listitem [ref=f5e381]:
                      - link "Grande soirée du Monument de la Renaissance Validé sam. 19 déc. 2026 à 20:00 Esplanade du Monument de la Renaissance, Dakar" [ref=f5e382] [cursor=pointer]:
                        - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787
                        - generic [ref=f5e383]:
                          - generic [ref=f5e384]: Grande soirée du Monument de la Renaissance
                          - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f5e385]': Validé
                        - generic [ref=f5e388]: sam. 19 déc. 2026 à 20:00
                        - generic [ref=f5e389]: Esplanade du Monument de la Renaissance, Dakar
                - listitem [ref=f5e394]:
                  - heading "mardi 22 décembre 2026" [level=3] [ref=f5e395]
                  - list [ref=f5e396]:
                    - listitem [ref=f5e397]:
                      - link "Carte B arrêt de vente 85c226e2 Publié mar. 22 déc. 2026 à 20:00 Esplanade de test, Dakar" [ref=f5e398] [cursor=pointer]:
                        - /url: /partner/events/1b228d00-1ba7-4225-8f4d-f80c402cbb5e
                        - generic [ref=f5e399]:
                          - generic [ref=f5e400]: Carte B arrêt de vente 85c226e2
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e401]': Publié
                        - generic [ref=f5e404]: mar. 22 déc. 2026 à 20:00
                        - generic [ref=f5e405]: Esplanade de test, Dakar
                    - listitem [ref=f5e410]:
                      - link "Carte B suspension f3422fa3 Suspendu mar. 22 déc. 2026 à 20:00 Esplanade de test, Dakar" [ref=f5e411] [cursor=pointer]:
                        - /url: /partner/events/aba39bfd-7029-4bfb-b900-e7decbcde6de
                        - generic [ref=f5e412]:
                          - generic [ref=f5e413]: Carte B suspension f3422fa3
                          - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f5e414]': Suspendu
                        - generic [ref=f5e417]: mar. 22 déc. 2026 à 20:00
                        - generic [ref=f5e418]: Esplanade de test, Dakar
                - listitem [ref=f5e423]:
                  - heading "lundi 28 décembre 2026" [level=3] [ref=f5e424]
                  - list [ref=f5e425]:
                    - listitem [ref=f5e426]:
                      - link "Festival Jazz sur le Fleuve Publié lun. 28 déc. 2026 à 18:00 Quai des Pêcheurs, Saint-Louis" [ref=f5e427] [cursor=pointer]:
                        - /url: /partner/events/d5aed0c4-2a7e-4266-b162-c58c9a563be7
                        - generic [ref=f5e428]:
                          - generic [ref=f5e429]: Festival Jazz sur le Fleuve
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e430]': Publié
                        - generic [ref=f5e433]: lun. 28 déc. 2026 à 18:00
                        - generic [ref=f5e434]: Quai des Pêcheurs, Saint-Louis
  - alert [ref=f5e439]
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
      |                                                                                        ^ Error: contrôles responsive de org-calendrier (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
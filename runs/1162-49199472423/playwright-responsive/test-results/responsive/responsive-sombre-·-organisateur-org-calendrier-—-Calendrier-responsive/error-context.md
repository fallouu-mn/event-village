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
+ Received  + 3

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
        - link "Rechercher un événement…" [ref=f2e118] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e123]:
          - button "Notifications, 37 non lues" [ref=f2e125] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e129]: "37"
          - button "Mariama Ndiaye" [ref=f2e131] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e132]: MN
      - main [ref=f2e134]:
        - generic [ref=f2e136]:
          - generic [ref=f2e138]:
            - generic [ref=f2e139]:
              - heading "Calendrier" [level=1] [ref=f2e140]
              - paragraph [ref=f2e141]: Vos événements, placés à leur date de début.
            - link "Nouvel événement" [ref=f2e143] [cursor=pointer]:
              - /url: /partner/events/new
          - generic [ref=f2e147]:
            - region [ref=f2e148]:
              - generic [ref=f2e149]:
                - generic [ref=f2e150]:
                  - heading "décembre 2026" [level=2] [ref=f2e151]
                  - paragraph [ref=f2e152]: 12 événements ce mois-ci
                - generic [ref=f2e153]:
                  - button "Mois précédent" [ref=f2e154] [cursor=pointer]
                  - button "Mois suivant" [ref=f2e158] [cursor=pointer]
              - generic [ref=f2e162]:
                - generic [aria-hidden] [ref=f2e163]:
                  - generic [ref=f2e164]: Lun
                  - generic [ref=f2e165]: Mar
                  - generic [ref=f2e166]: Mer
                  - generic [ref=f2e167]: Jeu
                  - generic [ref=f2e168]: Ven
                  - generic [ref=f2e169]: Sam
                  - generic [ref=f2e170]: Dim
                - list "Jours de décembre 2026" [ref=f2e171]:
                  - listitem [aria-hidden] [ref=f2e172]
                  - listitem [ref=f2e173]:
                    - button "mardi 1 décembre 2026, aucun événement" [ref=f2e174] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e175]: "1"
                  - listitem [ref=f2e176]:
                    - button "mercredi 2 décembre 2026, aucun événement" [ref=f2e177] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e178]: "2"
                  - listitem [ref=f2e179]:
                    - button "jeudi 3 décembre 2026, aucun événement" [ref=f2e180] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e181]: "3"
                  - listitem [ref=f2e182]:
                    - button "vendredi 4 décembre 2026, aucun événement" [ref=f2e183] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e184]: "4"
                  - listitem [ref=f2e185]:
                    - button "samedi 5 décembre 2026, aucun événement" [ref=f2e186] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e187]: "5"
                  - listitem [ref=f2e188]:
                    - button "dimanche 6 décembre 2026, aucun événement" [ref=f2e189] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e190]: "6"
                  - listitem [ref=f2e191]:
                    - button "lundi 7 décembre 2026, aucun événement" [ref=f2e192] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e193]: "7"
                  - listitem [ref=f2e194]:
                    - button "mardi 8 décembre 2026, aucun événement" [ref=f2e195] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e196]: "8"
                  - listitem [ref=f2e197]:
                    - button "mercredi 9 décembre 2026, aucun événement" [ref=f2e198] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e199]: "9"
                  - listitem [ref=f2e200]:
                    - button "jeudi 10 décembre 2026, 1 événement" [ref=f2e201] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e202]: "10"
                      - generic [aria-hidden] [ref=f2e203]: 1 év.
                  - listitem [ref=f2e204]:
                    - button "vendredi 11 décembre 2026, aucun événement" [ref=f2e205] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e206]: "11"
                  - listitem [ref=f2e207]:
                    - button "samedi 12 décembre 2026, aucun événement" [ref=f2e208] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e209]: "12"
                  - listitem [ref=f2e210]:
                    - button "dimanche 13 décembre 2026, aucun événement" [ref=f2e211] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e212]: "13"
                  - listitem [ref=f2e213]:
                    - button "lundi 14 décembre 2026, 6 événements, aujourd’hui" [ref=f2e214] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e215]: "14"
                      - generic [aria-hidden] [ref=f2e216]: 6 év.
                  - listitem [ref=f2e217]:
                    - button "mardi 15 décembre 2026, aucun événement" [ref=f2e218] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e219]: "15"
                  - listitem [ref=f2e220]:
                    - button "mercredi 16 décembre 2026, aucun événement" [ref=f2e221] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e222]: "16"
                  - listitem [ref=f2e223]:
                    - button "jeudi 17 décembre 2026, 1 événement" [ref=f2e224] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e225]: "17"
                      - generic [aria-hidden] [ref=f2e226]: 1 év.
                  - listitem [ref=f2e227]:
                    - button "vendredi 18 décembre 2026, aucun événement" [ref=f2e228] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e229]: "18"
                  - listitem [ref=f2e230]:
                    - button "samedi 19 décembre 2026, aucun événement" [ref=f2e231] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e232]: "19"
                  - listitem [ref=f2e233]:
                    - button "dimanche 20 décembre 2026, 2 événements" [ref=f2e234] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e235]: "20"
                      - generic [aria-hidden] [ref=f2e236]: 2 év.
                  - listitem [ref=f2e237]:
                    - button "lundi 21 décembre 2026, aucun événement" [ref=f2e238] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e239]: "21"
                  - listitem [ref=f2e240]:
                    - button "mardi 22 décembre 2026, aucun événement" [ref=f2e241] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e242]: "22"
                  - listitem [ref=f2e243]:
                    - button "mercredi 23 décembre 2026, aucun événement" [ref=f2e244] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e245]: "23"
                  - listitem [ref=f2e246]:
                    - button "jeudi 24 décembre 2026, aucun événement" [ref=f2e247] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e248]: "24"
                  - listitem [ref=f2e249]:
                    - button "vendredi 25 décembre 2026, aucun événement" [ref=f2e250] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e251]: "25"
                  - listitem [ref=f2e252]:
                    - button "samedi 26 décembre 2026, 1 événement" [ref=f2e253] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e254]: "26"
                      - generic [aria-hidden] [ref=f2e255]: 1 év.
                  - listitem [ref=f2e256]:
                    - button "dimanche 27 décembre 2026, aucun événement" [ref=f2e257] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e258]: "27"
                  - listitem [ref=f2e259]:
                    - button "lundi 28 décembre 2026, aucun événement" [ref=f2e260] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e261]: "28"
                  - listitem [ref=f2e262]:
                    - button "mardi 29 décembre 2026, aucun événement" [ref=f2e263] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e264]: "29"
                  - listitem [ref=f2e265]:
                    - button "mercredi 30 décembre 2026, aucun événement" [ref=f2e266] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e267]: "30"
                  - listitem [ref=f2e268]:
                    - button "jeudi 31 décembre 2026, 1 événement" [ref=f2e269] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f2e270]: "31"
                      - generic [aria-hidden] [ref=f2e271]: 1 év.
                - paragraph [ref=f2e272]: Un jour avec des événements est encadré et indique leur nombre ; choisissez-le pour n’afficher que ses événements.
            - region [ref=f2e273]:
              - heading "Événements de décembre 2026" [level=2] [ref=f2e275]
              - list [ref=f2e276]:
                - listitem [ref=f2e277]:
                  - heading "jeudi 10 décembre 2026" [level=3] [ref=f2e278]
                  - list [ref=f2e279]:
                    - listitem [ref=f2e280]:
                      - link "Brunch électro des Almadies Terminé jeu. 10 déc. 2026 à 12:00 Rooftop de la Pointe des Almadies, Dakar" [ref=f2e281] [cursor=pointer]:
                        - /url: /partner/events/717cbb06-ea9b-4e7e-8a1d-add20423d9c7
                        - generic [ref=f2e282]:
                          - generic [ref=f2e283]: Brunch électro des Almadies
                          - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f2e284]': Terminé
                        - generic [ref=f2e287]: jeu. 10 déc. 2026 à 12:00
                        - generic [ref=f2e288]: Rooftop de la Pointe des Almadies, Dakar
                - listitem [ref=f2e293]:
                  - heading "lundi 14 décembre 2026" [level=3] [ref=f2e294]
                  - list [ref=f2e295]:
                    - listitem [ref=f2e296]:
                      - link "Soirée en cours 03c0de16 Publié lun. 14 déc. 2026 à 02:21 Esplanade de test, Dakar" [ref=f2e297] [cursor=pointer]:
                        - /url: /partner/events/1b894006-2cdb-4fa3-b5b4-f4df697f8df6
                        - generic [ref=f2e298]:
                          - generic [ref=f2e299]: Soirée en cours 03c0de16
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e300]': Publié
                        - generic [ref=f2e303]: lun. 14 déc. 2026 à 02:21
                        - generic [ref=f2e304]: Esplanade de test, Dakar
                    - listitem [ref=f2e309]:
                      - link "Soirée en cours c00b9bbf Publié lun. 14 déc. 2026 à 02:21 Esplanade de test, Dakar" [ref=f2e310] [cursor=pointer]:
                        - /url: /partner/events/fbb67cca-c7c6-467e-a6b2-7faf41cd89e8
                        - generic [ref=f2e311]:
                          - generic [ref=f2e312]: Soirée en cours c00b9bbf
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e313]': Publié
                        - generic [ref=f2e316]: lun. 14 déc. 2026 à 02:21
                        - generic [ref=f2e317]: Esplanade de test, Dakar
                    - listitem [ref=f2e322]:
                      - link "Soirée en cours 1cbab24c Publié lun. 14 déc. 2026 à 02:22 Esplanade de test, Dakar" [ref=f2e323] [cursor=pointer]:
                        - /url: /partner/events/40c6e2f8-fdda-4891-b172-76a001a47ff2
                        - generic [ref=f2e324]:
                          - generic [ref=f2e325]: Soirée en cours 1cbab24c
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e326]': Publié
                        - generic [ref=f2e329]: lun. 14 déc. 2026 à 02:22
                        - generic [ref=f2e330]: Esplanade de test, Dakar
                    - listitem [ref=f2e335]:
                      - link "Nuit du Sabar — édition d’automne Publié lun. 14 déc. 2026 à 03:30 Esplanade de la Corniche Ouest, Dakar" [ref=f2e336] [cursor=pointer]:
                        - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34
                        - generic [ref=f2e337]:
                          - generic [ref=f2e338]: Nuit du Sabar — édition d’automne
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e339]': Publié
                        - generic [ref=f2e342]: lun. 14 déc. 2026 à 03:30
                        - generic [ref=f2e343]: Esplanade de la Corniche Ouest, Dakar
                    - listitem [ref=f2e348]:
                      - link "Croisière musicale vers Gorée Annulé lun. 14 déc. 2026 à 06:45 Embarcadère du port de Dakar, Dakar" [ref=f2e349] [cursor=pointer]:
                        - /url: /partner/events/ffa877cc-f1d1-4053-92b4-5ddbde48741b
                        - generic [ref=f2e350]:
                          - generic [ref=f2e351]: Croisière musicale vers Gorée
                          - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f2e352]': Annulé
                        - generic [ref=f2e355]: lun. 14 déc. 2026 à 06:45
                        - generic [ref=f2e356]: Embarcadère du port de Dakar, Dakar
                    - listitem [ref=f2e361]:
                      - link "Concert des Lumières de Gorée Publié lun. 14 déc. 2026 à 22:45 Place du Gouvernement, Gorée" [ref=f2e362] [cursor=pointer]:
                        - /url: /partner/events/d8428f5d-d0d2-4a88-89a5-0cd974b78bbf
                        - generic [ref=f2e363]:
                          - generic [ref=f2e364]: Concert des Lumières de Gorée
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e365]': Publié
                        - generic [ref=f2e368]: lun. 14 déc. 2026 à 22:45
                        - generic [ref=f2e369]: Place du Gouvernement, Gorée
                - listitem [ref=f2e374]:
                  - heading "jeudi 17 décembre 2026" [level=3] [ref=f2e375]
                  - list [ref=f2e376]:
                    - listitem [ref=f2e377]:
                      - link "Grande soirée du Monument de la Renaissance Validé jeu. 17 déc. 2026 à 20:00 Esplanade du Monument de la Renaissance, Dakar" [ref=f2e378] [cursor=pointer]:
                        - /url: /partner/events/55c97743-15c3-4e25-bc39-c91a276c84ed
                        - generic [ref=f2e379]:
                          - generic [ref=f2e380]: Grande soirée du Monument de la Renaissance
                          - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f2e381]': Validé
                        - generic [ref=f2e384]: jeu. 17 déc. 2026 à 20:00
                        - generic [ref=f2e385]: Esplanade du Monument de la Renaissance, Dakar
                - listitem [ref=f2e390]:
                  - heading "dimanche 20 décembre 2026" [level=3] [ref=f2e391]
                  - list [ref=f2e392]:
                    - listitem [ref=f2e393]:
                      - link "Carte B arrêt de vente f573e043 Publié dim. 20 déc. 2026 à 20:00 Esplanade de test, Dakar" [ref=f2e394] [cursor=pointer]:
                        - /url: /partner/events/b7169db3-8312-4bf7-b109-f459f6e4ea68
                        - generic [ref=f2e395]:
                          - generic [ref=f2e396]: Carte B arrêt de vente f573e043
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e397]': Publié
                        - generic [ref=f2e400]: dim. 20 déc. 2026 à 20:00
                        - generic [ref=f2e401]: Esplanade de test, Dakar
                    - listitem [ref=f2e406]:
                      - link "Carte B suspension 2e42bbdc Suspendu dim. 20 déc. 2026 à 20:00 Esplanade de test, Dakar" [ref=f2e407] [cursor=pointer]:
                        - /url: /partner/events/282873c9-dfc6-4a8d-bc50-caeb3ec9f9e7
                        - generic [ref=f2e408]:
                          - generic [ref=f2e409]: Carte B suspension 2e42bbdc
                          - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f2e410]': Suspendu
                        - generic [ref=f2e413]: dim. 20 déc. 2026 à 20:00
                        - generic [ref=f2e414]: Esplanade de test, Dakar
                - listitem [ref=f2e419]:
                  - heading "samedi 26 décembre 2026" [level=3] [ref=f2e420]
                  - list [ref=f2e421]:
                    - listitem [ref=f2e422]:
                      - link "Festival Jazz sur le Fleuve Publié sam. 26 déc. 2026 à 18:00 Quai des Pêcheurs, Saint-Louis" [ref=f2e423] [cursor=pointer]:
                        - /url: /partner/events/e3fd38be-a135-44a5-97e5-45614498f1b4
                        - generic [ref=f2e424]:
                          - generic [ref=f2e425]: Festival Jazz sur le Fleuve
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e426]': Publié
                        - generic [ref=f2e429]: sam. 26 déc. 2026 à 18:00
                        - generic [ref=f2e430]: Quai des Pêcheurs, Saint-Louis
                - listitem [ref=f2e435]:
                  - heading "jeudi 31 décembre 2026" [level=3] [ref=f2e436]
                  - list [ref=f2e437]:
                    - listitem [ref=f2e438]:
                      - link "Soirée Kora & Lumières Publié jeu. 31 déc. 2026 à 20:30 Jardin de la Maison des Arts, Dakar" [ref=f2e439] [cursor=pointer]:
                        - /url: /partner/events/00479902-6aa4-4150-a22a-b3c2640ab4ce
                        - generic [ref=f2e440]:
                          - generic [ref=f2e441]: Soirée Kora & Lumières
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e442]': Publié
                        - generic [ref=f2e445]: jeu. 31 déc. 2026 à 20:30
                        - generic [ref=f2e446]: Jardin de la Maison des Arts, Dakar
  - alert [ref=f2e451]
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
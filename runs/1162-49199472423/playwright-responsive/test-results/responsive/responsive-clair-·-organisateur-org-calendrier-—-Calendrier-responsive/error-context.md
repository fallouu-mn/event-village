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
+ Received  + 4

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Avis » 37×64",
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
        - link "Rechercher un événement…" [ref=f5e118] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e123]:
          - button "Notifications, 37 non lues" [ref=f5e125] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e129]: "37"
          - button "Mariama Ndiaye" [ref=f5e131] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e132]: MN
      - main [ref=f5e134]:
        - generic [ref=f5e136]:
          - generic [ref=f5e138]:
            - generic [ref=f5e139]:
              - heading "Calendrier" [level=1] [ref=f5e140]
              - paragraph [ref=f5e141]: Vos événements, placés à leur date de début.
            - link "Nouvel événement" [ref=f5e143] [cursor=pointer]:
              - /url: /partner/events/new
          - generic [ref=f5e147]:
            - region [ref=f5e148]:
              - generic [ref=f5e149]:
                - generic [ref=f5e150]:
                  - heading "décembre 2026" [level=2] [ref=f5e151]
                  - paragraph [ref=f5e152]: 12 événements ce mois-ci
                - generic [ref=f5e153]:
                  - button "Mois précédent" [ref=f5e154] [cursor=pointer]
                  - button "Mois suivant" [ref=f5e158] [cursor=pointer]
              - generic [ref=f5e162]:
                - generic [aria-hidden] [ref=f5e163]:
                  - generic [ref=f5e164]: Lun
                  - generic [ref=f5e165]: Mar
                  - generic [ref=f5e166]: Mer
                  - generic [ref=f5e167]: Jeu
                  - generic [ref=f5e168]: Ven
                  - generic [ref=f5e169]: Sam
                  - generic [ref=f5e170]: Dim
                - list "Jours de décembre 2026" [ref=f5e171]:
                  - listitem [aria-hidden] [ref=f5e172]
                  - listitem [ref=f5e173]:
                    - button "mardi 1 décembre 2026, aucun événement" [ref=f5e174] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e175]: "1"
                  - listitem [ref=f5e176]:
                    - button "mercredi 2 décembre 2026, aucun événement" [ref=f5e177] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e178]: "2"
                  - listitem [ref=f5e179]:
                    - button "jeudi 3 décembre 2026, aucun événement" [ref=f5e180] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e181]: "3"
                  - listitem [ref=f5e182]:
                    - button "vendredi 4 décembre 2026, aucun événement" [ref=f5e183] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e184]: "4"
                  - listitem [ref=f5e185]:
                    - button "samedi 5 décembre 2026, aucun événement" [ref=f5e186] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e187]: "5"
                  - listitem [ref=f5e188]:
                    - button "dimanche 6 décembre 2026, aucun événement" [ref=f5e189] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e190]: "6"
                  - listitem [ref=f5e191]:
                    - button "lundi 7 décembre 2026, aucun événement" [ref=f5e192] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e193]: "7"
                  - listitem [ref=f5e194]:
                    - button "mardi 8 décembre 2026, aucun événement" [ref=f5e195] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e196]: "8"
                  - listitem [ref=f5e197]:
                    - button "mercredi 9 décembre 2026, aucun événement" [ref=f5e198] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e199]: "9"
                  - listitem [ref=f5e200]:
                    - button "jeudi 10 décembre 2026, 1 événement" [ref=f5e201] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e202]: "10"
                      - generic [aria-hidden] [ref=f5e203]: 1 év.
                  - listitem [ref=f5e204]:
                    - button "vendredi 11 décembre 2026, aucun événement" [ref=f5e205] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e206]: "11"
                  - listitem [ref=f5e207]:
                    - button "samedi 12 décembre 2026, aucun événement" [ref=f5e208] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e209]: "12"
                  - listitem [ref=f5e210]:
                    - button "dimanche 13 décembre 2026, aucun événement" [ref=f5e211] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e212]: "13"
                  - listitem [ref=f5e213]:
                    - button "lundi 14 décembre 2026, 6 événements, aujourd’hui" [ref=f5e214] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e215]: "14"
                      - generic [aria-hidden] [ref=f5e216]: 6 év.
                  - listitem [ref=f5e217]:
                    - button "mardi 15 décembre 2026, aucun événement" [ref=f5e218] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e219]: "15"
                  - listitem [ref=f5e220]:
                    - button "mercredi 16 décembre 2026, aucun événement" [ref=f5e221] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e222]: "16"
                  - listitem [ref=f5e223]:
                    - button "jeudi 17 décembre 2026, 1 événement" [ref=f5e224] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e225]: "17"
                      - generic [aria-hidden] [ref=f5e226]: 1 év.
                  - listitem [ref=f5e227]:
                    - button "vendredi 18 décembre 2026, aucun événement" [ref=f5e228] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e229]: "18"
                  - listitem [ref=f5e230]:
                    - button "samedi 19 décembre 2026, aucun événement" [ref=f5e231] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e232]: "19"
                  - listitem [ref=f5e233]:
                    - button "dimanche 20 décembre 2026, 2 événements" [ref=f5e234] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e235]: "20"
                      - generic [aria-hidden] [ref=f5e236]: 2 év.
                  - listitem [ref=f5e237]:
                    - button "lundi 21 décembre 2026, aucun événement" [ref=f5e238] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e239]: "21"
                  - listitem [ref=f5e240]:
                    - button "mardi 22 décembre 2026, aucun événement" [ref=f5e241] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e242]: "22"
                  - listitem [ref=f5e243]:
                    - button "mercredi 23 décembre 2026, aucun événement" [ref=f5e244] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e245]: "23"
                  - listitem [ref=f5e246]:
                    - button "jeudi 24 décembre 2026, aucun événement" [ref=f5e247] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e248]: "24"
                  - listitem [ref=f5e249]:
                    - button "vendredi 25 décembre 2026, aucun événement" [ref=f5e250] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e251]: "25"
                  - listitem [ref=f5e252]:
                    - button "samedi 26 décembre 2026, 1 événement" [ref=f5e253] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e254]: "26"
                      - generic [aria-hidden] [ref=f5e255]: 1 év.
                  - listitem [ref=f5e256]:
                    - button "dimanche 27 décembre 2026, aucun événement" [ref=f5e257] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e258]: "27"
                  - listitem [ref=f5e259]:
                    - button "lundi 28 décembre 2026, aucun événement" [ref=f5e260] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e261]: "28"
                  - listitem [ref=f5e262]:
                    - button "mardi 29 décembre 2026, aucun événement" [ref=f5e263] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e264]: "29"
                  - listitem [ref=f5e265]:
                    - button "mercredi 30 décembre 2026, aucun événement" [ref=f5e266] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e267]: "30"
                  - listitem [ref=f5e268]:
                    - button "jeudi 31 décembre 2026, 1 événement" [ref=f5e269] [cursor=pointer]:
                      - generic [aria-hidden] [ref=f5e270]: "31"
                      - generic [aria-hidden] [ref=f5e271]: 1 év.
                - paragraph [ref=f5e272]: Un jour avec des événements est encadré et indique leur nombre ; choisissez-le pour n’afficher que ses événements.
            - region [ref=f5e273]:
              - heading "Événements de décembre 2026" [level=2] [ref=f5e275]
              - list [ref=f5e276]:
                - listitem [ref=f5e277]:
                  - heading "jeudi 10 décembre 2026" [level=3] [ref=f5e278]
                  - list [ref=f5e279]:
                    - listitem [ref=f5e280]:
                      - link "Brunch électro des Almadies Terminé jeu. 10 déc. 2026 à 12:00 Rooftop de la Pointe des Almadies, Dakar" [ref=f5e281] [cursor=pointer]:
                        - /url: /partner/events/717cbb06-ea9b-4e7e-8a1d-add20423d9c7
                        - generic [ref=f5e282]:
                          - generic [ref=f5e283]: Brunch électro des Almadies
                          - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f5e284]': Terminé
                        - generic [ref=f5e287]: jeu. 10 déc. 2026 à 12:00
                        - generic [ref=f5e288]: Rooftop de la Pointe des Almadies, Dakar
                - listitem [ref=f5e293]:
                  - heading "lundi 14 décembre 2026" [level=3] [ref=f5e294]
                  - list [ref=f5e295]:
                    - listitem [ref=f5e296]:
                      - link "Soirée en cours 03c0de16 Publié lun. 14 déc. 2026 à 02:21 Esplanade de test, Dakar" [ref=f5e297] [cursor=pointer]:
                        - /url: /partner/events/1b894006-2cdb-4fa3-b5b4-f4df697f8df6
                        - generic [ref=f5e298]:
                          - generic [ref=f5e299]: Soirée en cours 03c0de16
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e300]': Publié
                        - generic [ref=f5e303]: lun. 14 déc. 2026 à 02:21
                        - generic [ref=f5e304]: Esplanade de test, Dakar
                    - listitem [ref=f5e309]:
                      - link "Soirée en cours c00b9bbf Publié lun. 14 déc. 2026 à 02:21 Esplanade de test, Dakar" [ref=f5e310] [cursor=pointer]:
                        - /url: /partner/events/fbb67cca-c7c6-467e-a6b2-7faf41cd89e8
                        - generic [ref=f5e311]:
                          - generic [ref=f5e312]: Soirée en cours c00b9bbf
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e313]': Publié
                        - generic [ref=f5e316]: lun. 14 déc. 2026 à 02:21
                        - generic [ref=f5e317]: Esplanade de test, Dakar
                    - listitem [ref=f5e322]:
                      - link "Soirée en cours 1cbab24c Publié lun. 14 déc. 2026 à 02:22 Esplanade de test, Dakar" [ref=f5e323] [cursor=pointer]:
                        - /url: /partner/events/40c6e2f8-fdda-4891-b172-76a001a47ff2
                        - generic [ref=f5e324]:
                          - generic [ref=f5e325]: Soirée en cours 1cbab24c
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e326]': Publié
                        - generic [ref=f5e329]: lun. 14 déc. 2026 à 02:22
                        - generic [ref=f5e330]: Esplanade de test, Dakar
                    - listitem [ref=f5e335]:
                      - link "Nuit du Sabar — édition d’automne Publié lun. 14 déc. 2026 à 03:30 Esplanade de la Corniche Ouest, Dakar" [ref=f5e336] [cursor=pointer]:
                        - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34
                        - generic [ref=f5e337]:
                          - generic [ref=f5e338]: Nuit du Sabar — édition d’automne
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e339]': Publié
                        - generic [ref=f5e342]: lun. 14 déc. 2026 à 03:30
                        - generic [ref=f5e343]: Esplanade de la Corniche Ouest, Dakar
                    - listitem [ref=f5e348]:
                      - link "Croisière musicale vers Gorée Annulé lun. 14 déc. 2026 à 06:45 Embarcadère du port de Dakar, Dakar" [ref=f5e349] [cursor=pointer]:
                        - /url: /partner/events/ffa877cc-f1d1-4053-92b4-5ddbde48741b
                        - generic [ref=f5e350]:
                          - generic [ref=f5e351]: Croisière musicale vers Gorée
                          - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f5e352]': Annulé
                        - generic [ref=f5e355]: lun. 14 déc. 2026 à 06:45
                        - generic [ref=f5e356]: Embarcadère du port de Dakar, Dakar
                    - listitem [ref=f5e361]:
                      - link "Concert des Lumières de Gorée Publié lun. 14 déc. 2026 à 22:45 Place du Gouvernement, Gorée" [ref=f5e362] [cursor=pointer]:
                        - /url: /partner/events/d8428f5d-d0d2-4a88-89a5-0cd974b78bbf
                        - generic [ref=f5e363]:
                          - generic [ref=f5e364]: Concert des Lumières de Gorée
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e365]': Publié
                        - generic [ref=f5e368]: lun. 14 déc. 2026 à 22:45
                        - generic [ref=f5e369]: Place du Gouvernement, Gorée
                - listitem [ref=f5e374]:
                  - heading "jeudi 17 décembre 2026" [level=3] [ref=f5e375]
                  - list [ref=f5e376]:
                    - listitem [ref=f5e377]:
                      - link "Grande soirée du Monument de la Renaissance Validé jeu. 17 déc. 2026 à 20:00 Esplanade du Monument de la Renaissance, Dakar" [ref=f5e378] [cursor=pointer]:
                        - /url: /partner/events/55c97743-15c3-4e25-bc39-c91a276c84ed
                        - generic [ref=f5e379]:
                          - generic [ref=f5e380]: Grande soirée du Monument de la Renaissance
                          - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f5e381]': Validé
                        - generic [ref=f5e384]: jeu. 17 déc. 2026 à 20:00
                        - generic [ref=f5e385]: Esplanade du Monument de la Renaissance, Dakar
                - listitem [ref=f5e390]:
                  - heading "dimanche 20 décembre 2026" [level=3] [ref=f5e391]
                  - list [ref=f5e392]:
                    - listitem [ref=f5e393]:
                      - link "Carte B arrêt de vente f573e043 Publié dim. 20 déc. 2026 à 20:00 Esplanade de test, Dakar" [ref=f5e394] [cursor=pointer]:
                        - /url: /partner/events/b7169db3-8312-4bf7-b109-f459f6e4ea68
                        - generic [ref=f5e395]:
                          - generic [ref=f5e396]: Carte B arrêt de vente f573e043
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e397]': Publié
                        - generic [ref=f5e400]: dim. 20 déc. 2026 à 20:00
                        - generic [ref=f5e401]: Esplanade de test, Dakar
                    - listitem [ref=f5e406]:
                      - link "Carte B suspension 2e42bbdc Suspendu dim. 20 déc. 2026 à 20:00 Esplanade de test, Dakar" [ref=f5e407] [cursor=pointer]:
                        - /url: /partner/events/282873c9-dfc6-4a8d-bc50-caeb3ec9f9e7
                        - generic [ref=f5e408]:
                          - generic [ref=f5e409]: Carte B suspension 2e42bbdc
                          - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f5e410]': Suspendu
                        - generic [ref=f5e413]: dim. 20 déc. 2026 à 20:00
                        - generic [ref=f5e414]: Esplanade de test, Dakar
                - listitem [ref=f5e419]:
                  - heading "samedi 26 décembre 2026" [level=3] [ref=f5e420]
                  - list [ref=f5e421]:
                    - listitem [ref=f5e422]:
                      - link "Festival Jazz sur le Fleuve Publié sam. 26 déc. 2026 à 18:00 Quai des Pêcheurs, Saint-Louis" [ref=f5e423] [cursor=pointer]:
                        - /url: /partner/events/e3fd38be-a135-44a5-97e5-45614498f1b4
                        - generic [ref=f5e424]:
                          - generic [ref=f5e425]: Festival Jazz sur le Fleuve
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e426]': Publié
                        - generic [ref=f5e429]: sam. 26 déc. 2026 à 18:00
                        - generic [ref=f5e430]: Quai des Pêcheurs, Saint-Louis
                - listitem [ref=f5e435]:
                  - heading "jeudi 31 décembre 2026" [level=3] [ref=f5e436]
                  - list [ref=f5e437]:
                    - listitem [ref=f5e438]:
                      - link "Soirée Kora & Lumières Publié jeu. 31 déc. 2026 à 20:30 Jardin de la Maison des Arts, Dakar" [ref=f5e439] [cursor=pointer]:
                        - /url: /partner/events/00479902-6aa4-4150-a22a-b3c2640ab4ce
                        - generic [ref=f5e440]:
                          - generic [ref=f5e441]: Soirée Kora & Lumières
                          - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e442]': Publié
                        - generic [ref=f5e445]: jeu. 31 déc. 2026 à 20:30
                        - generic [ref=f5e446]: Jardin de la Maison des Arts, Dakar
  - alert [ref=f5e451]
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
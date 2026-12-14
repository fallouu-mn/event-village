# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-equipe — Mon équipe
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-equipe (clair)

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
          - generic [ref=f5e139]:
            - heading "Équipe de contrôle" [level=1] [ref=f5e140]
            - paragraph [ref=f5e141]: "Les personnes qui scannent les billets à l’entrée de vos événements : leur état, leur porte et leurs espèces, événement par événement."
          - region [ref=f5e142]:
            - generic [ref=f5e143]:
              - generic [ref=f5e144]:
                - heading "Vos contrôleurs" [level=2] [ref=f5e145]
                - paragraph [ref=f5e146]: 4 contrôleurs · 4 prêts · 1 en attente
                - status [ref=f5e147]: Mis à jour à 02:52
              - generic [ref=f5e149]:
                - button "Actualiser" [ref=f5e150] [cursor=pointer]
                - button "Inviter un contrôleur" [ref=f5e158] [cursor=pointer]
            - status [ref=f5e164]:
              - generic [ref=f5e169]:
                - paragraph [ref=f5e170]: "« Grande soirée du Monument de la Renaissance » : porte sans contrôleur"
                - generic [ref=f5e171]: "Accès carré, Porte Sud : personne ne contrôle cette porte. Choisissez-la pour un contrôleur avec « Modifier »."
              - link "Modifier les portes et les couleurs" [ref=f5e173] [cursor=pointer]:
                - /url: /partner/events/55c97743-15c3-4e25-bc39-c91a276c84ed/edit?etape=controle
            - group [ref=f5e175]:
              - generic "Portes et couleurs" [ref=f5e176] [cursor=pointer]
            - generic [ref=f5e177]:
              - generic [ref=f5e178]:
                - generic [ref=f5e179]:
                  - generic [ref=f5e180]: Rechercher
                  - textbox "Rechercher" [ref=f5e186]:
                    - /placeholder: Nom ou numéro
                - generic [ref=f5e187]:
                  - generic [ref=f5e188]: Événement
                  - combobox "Événement" [ref=f5e191] [cursor=pointer]:
                    - option "Tous les événements" [selected]
                    - option "Brunch électro des Almadies · 10 déc. 2026 à 12:00 (passé)"
                    - option "Soirée en cours 03c0de16 · 14 déc. 2026 à 02:21"
                    - option "Soirée en cours c00b9bbf · 14 déc. 2026 à 02:21"
                    - option "Soirée en cours 1cbab24c · 14 déc. 2026 à 02:22"
                    - option "Nuit du Sabar — édition d’automne · 14 déc. 2026 à 03:30"
                    - option "Croisière musicale vers Gorée · 14 déc. 2026 à 06:45 (passé)"
                    - option "Concert des Lumières de Gorée · 14 déc. 2026 à 22:45"
                    - option "Grande soirée du Monument de la Renaissance · 17 déc. 2026 à 20:00"
                    - option "Carte B arrêt de vente f573e043 · 20 déc. 2026 à 20:00"
                    - option "Carte B suspension 2e42bbdc · 20 déc. 2026 à 20:00"
                    - option "Festival Jazz sur le Fleuve · 26 déc. 2026 à 18:00"
                    - option "Soirée Kora & Lumières · 31 déc. 2026 à 20:30"
                    - option "Matinée gospel et chorales · 7 janv. 2027 à 10:00"
                    - option "Concert acoustique au jardin · 23 janv. 2027 à 19:00"
              - group "Filtrer l’équipe" [ref=f5e192]:
                - button "Tous" [pressed] [ref=f5e193] [cursor=pointer]
                - button "Prêts" [ref=f5e194] [cursor=pointer]
                - button "En attente" [ref=f5e195] [cursor=pointer]
                - button "Sans porte" [ref=f5e196] [cursor=pointer]
                - button "À relancer" [ref=f5e197] [cursor=pointer]
            - generic [ref=f5e198]:
              - generic [ref=f5e199]:
                - paragraph [ref=f5e200]: Vous (organisatrice) — toutes les portes
                - paragraph [ref=f5e201]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
              - link "Scanner les billets" [ref=f5e202] [cursor=pointer]:
                - /url: /partner/scan
            - region "Contrôleurs de l’équipe" [ref=f5e205]:
              - table [ref=f5e206]:
                - caption [ref=f5e207]: Contrôleurs de l’équipe
                - rowgroup [ref=f5e208]:
                  - row [ref=f5e209]:
                    - columnheader "Contrôleur" [ref=f5e210]
                    - columnheader "État" [ref=f5e211]
                    - columnheader "Événements, porte et espèces" [ref=f5e212]
                - rowgroup [ref=f5e213]:
                  - row [ref=f5e214]:
                    - cell [ref=f5e215]:
                      - generic [ref=f5e216]:
                        - generic [ref=f5e217]:
                          - paragraph [ref=f5e218]: Ibrahima Gueye
                          - paragraph [ref=f5e219]: 70 000 01 06
                        - generic [ref=f5e220]:
                          - link "Appeler Ibrahima Gueye" [ref=f5e221] [cursor=pointer]:
                            - /url: tel:+221700000106
                            - generic [ref=f5e224]: Appeler
                          - link "Écrire à Ibrahima Gueye sur WhatsApp" [ref=f5e225] [cursor=pointer]:
                            - /url: https://wa.me/221700000106?text=Bonjour%20Ibrahima%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2014%20d%C3%A9c.%202026%20%C3%A0%2003%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f5e228]: WhatsApp
                    - cell "Prêt Actif depuis le 14 déc. 2026 Retirer de l’équipe" [ref=f5e229]:
                      - generic [ref=f5e230]:
                        - generic [ref=f5e231]: Prêt
                        - paragraph [ref=f5e233]: Actif depuis le 14 déc. 2026
                        - button "Retirer de l’équipe" [ref=f5e235] [cursor=pointer]
                    - cell [ref=f5e237]:
                      - list "Événements de Ibrahima Gueye" [ref=f5e239]:
                        - listitem [ref=f5e240]:
                          - paragraph [ref=f5e241]: Nuit du Sabar — édition d’automne · 14 déc. 2026 à 03:30
                          - paragraph [ref=f5e242]: "Point d’entrée : Entrée principale"
                          - paragraph [ref=f5e243]: "Laisse entrer : toutes les catégories"
                          - generic [ref=f5e244]:
                            - generic [ref=f5e245]: Espèces autorisées
                            - generic [ref=f5e247]:
                              - link "Caisse ouverte" [ref=f5e248] [cursor=pointer]:
                                - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34?tab=caisse
                              - link "32 entrées · dernier scan à 02:35" [ref=f5e249] [cursor=pointer]:
                                - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34?tab=entrees
                          - button "Modifier" [ref=f5e251] [cursor=pointer]
                  - row [ref=f5e253]:
                    - cell [ref=f5e254]:
                      - generic [ref=f5e255]:
                        - generic [ref=f5e256]:
                          - paragraph [ref=f5e257]: Lamine Cissé
                          - paragraph [ref=f5e258]: 70 000 01 08
                        - generic [ref=f5e259]:
                          - link "Appeler Lamine Cissé" [ref=f5e260] [cursor=pointer]:
                            - /url: tel:+221700000108
                            - generic [ref=f5e263]: Appeler
                          - link "Écrire à Lamine Cissé sur WhatsApp" [ref=f5e264] [cursor=pointer]:
                            - /url: https://wa.me/221700000108?text=Bonjour%20Lamine%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2014%20d%C3%A9c.%202026%20%C3%A0%2003%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f5e267]: WhatsApp
                    - cell "Prêt Actif depuis le 14 déc. 2026 Retirer de l’équipe" [ref=f5e268]:
                      - generic [ref=f5e269]:
                        - generic [ref=f5e270]: Prêt
                        - paragraph [ref=f5e272]: Actif depuis le 14 déc. 2026
                        - button "Retirer de l’équipe" [ref=f5e274] [cursor=pointer]
                    - cell [ref=f5e276]:
                      - generic [ref=f5e277]:
                        - list "Événements de Lamine Cissé" [ref=f5e278]:
                          - listitem [ref=f5e279]:
                            - paragraph [ref=f5e280]: Nuit du Sabar — édition d’automne · 14 déc. 2026 à 03:30
                            - paragraph [ref=f5e281]: "Point d’entrée : Entrée principale"
                            - paragraph [ref=f5e282]: "Laisse entrer : toutes les catégories"
                            - generic [ref=f5e283]:
                              - generic [ref=f5e284]: Espèces autorisées
                              - link "21 entrées · dernier scan à 02:31" [ref=f5e287] [cursor=pointer]:
                                - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34?tab=entrees
                            - button "Modifier" [ref=f5e289] [cursor=pointer]
                        - group [ref=f5e291]:
                          - generic "Événements passés" [ref=f5e292] [cursor=pointer]
                  - row [ref=f5e293]:
                    - cell [ref=f5e294]:
                      - generic [ref=f5e295]:
                        - generic [ref=f5e296]:
                          - paragraph [ref=f5e297]: Mamadou Sall
                          - paragraph [ref=f5e298]: 70 000 01 10
                        - generic [ref=f5e299]:
                          - link "Appeler Mamadou Sall" [ref=f5e300] [cursor=pointer]:
                            - /url: tel:+221700000110
                            - generic [ref=f5e303]: Appeler
                          - link "Écrire à Mamadou Sall sur WhatsApp" [ref=f5e304] [cursor=pointer]:
                            - /url: https://wa.me/221700000110?text=Bonjour%20Mamadou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Grande%20soir%C3%A9e%20du%20Monument%20de%20la%20Renaissance%20%C2%BB%20le%2017%20d%C3%A9c.%202026%20%C3%A0%2020%3A00%2C%20porte%20Porte%20Nord.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f5e307]: WhatsApp
                    - cell "Prêt Actif depuis le 14 déc. 2026 Retirer de l’équipe" [ref=f5e308]:
                      - generic [ref=f5e309]:
                        - generic [ref=f5e310]: Prêt
                        - paragraph [ref=f5e312]: Actif depuis le 14 déc. 2026
                        - button "Retirer de l’équipe" [ref=f5e314] [cursor=pointer]
                    - cell [ref=f5e316]:
                      - list "Événements de Mamadou Sall" [ref=f5e318]:
                        - listitem [ref=f5e319]:
                          - paragraph [ref=f5e320]: Grande soirée du Monument de la Renaissance · 17 déc. 2026 à 20:00
                          - paragraph [ref=f5e321]: "Porte : Porte Nord · Entrée générale"
                          - generic [ref=f5e322]:
                            - generic [ref=f5e323]: "Laisse entrer :"
                            - generic [ref=f5e324]:
                              - generic [ref=f5e326]: SIMPLE
                              - generic [ref=f5e327]: ", pastille blanc"
                            - generic [ref=f5e328]:
                              - generic [ref=f5e330]: VIP
                              - generic [ref=f5e331]: ", pastille or"
                            - generic [ref=f5e332]:
                              - generic [ref=f5e334]: VVIP
                              - generic [ref=f5e335]: ", pastille violet"
                          - generic [ref=f5e336]:
                            - generic [ref=f5e337]: Sans espèces
                            - generic [ref=f5e339]: Aucune entrée
                          - button "Modifier" [ref=f5e342] [cursor=pointer]
                  - row [ref=f5e344]:
                    - cell [ref=f5e345]:
                      - generic [ref=f5e346]:
                        - generic [ref=f5e347]:
                          - paragraph [ref=f5e348]: Seynabou Ba
                          - paragraph [ref=f5e349]: 70 000 01 07
                        - generic [ref=f5e350]:
                          - link "Appeler Seynabou Ba" [ref=f5e351] [cursor=pointer]:
                            - /url: tel:+221700000107
                            - generic [ref=f5e354]: Appeler
                          - link "Écrire à Seynabou Ba sur WhatsApp" [ref=f5e355] [cursor=pointer]:
                            - /url: https://wa.me/221700000107?text=Bonjour%20Seynabou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2014%20d%C3%A9c.%202026%20%C3%A0%2003%3A30%2C%20Entr%C3%A9e%20VIP.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f5e358]: WhatsApp
                    - cell "Prêt Actif depuis le 14 déc. 2026 Retirer de l’équipe" [ref=f5e359]:
                      - generic [ref=f5e360]:
                        - generic [ref=f5e361]: Prêt
                        - paragraph [ref=f5e363]: Actif depuis le 14 déc. 2026
                        - button "Retirer de l’équipe" [ref=f5e365] [cursor=pointer]
                    - cell [ref=f5e367]:
                      - list "Événements de Seynabou Ba" [ref=f5e369]:
                        - listitem [ref=f5e370]:
                          - paragraph [ref=f5e371]: Nuit du Sabar — édition d’automne · 14 déc. 2026 à 03:30
                          - paragraph [ref=f5e372]: "Point d’entrée : Entrée VIP"
                          - paragraph [ref=f5e373]: "Laisse entrer : toutes les catégories"
                          - generic [ref=f5e374]:
                            - generic [ref=f5e375]: Espèces autorisées
                            - link "10 entrées · dernier scan à 02:27" [ref=f5e378] [cursor=pointer]:
                              - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34?tab=entrees
                          - button "Modifier" [ref=f5e380] [cursor=pointer]
            - region [ref=f5e382]:
              - heading "Invitations" [level=3] [ref=f5e383]
              - list "Invitations" [ref=f5e384]:
                - listitem [ref=f5e385]:
                  - generic [ref=f5e386]:
                    - generic [ref=f5e387]:
                      - paragraph [ref=f5e388]: Fa*** M***
                      - generic [ref=f5e389]: Invitation envoyée
                    - paragraph [ref=f5e391]: "Envoyée le lun. 14 déc. 2026 à 02:38. Fa*** M*** doit accepter avant le jeu. 17 déc. 2026 à 02:38. Événements : « Festival Jazz sur le Fleuve »."
                  - generic [ref=f5e393]:
                    - button "Renvoyer l’invitation" [ref=f5e394] [cursor=pointer]
                    - button "Annuler l’invitation" [ref=f5e396] [cursor=pointer]
  - alert [ref=f5e398]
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
      |                                                                                        ^ Error: contrôles responsive de org-equipe (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
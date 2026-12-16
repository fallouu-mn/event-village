# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-equipe — Mon équipe
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-equipe (sombre)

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
          - generic [ref=f2e140]:
            - heading "Équipe de contrôle" [level=1] [ref=f2e141]
            - paragraph [ref=f2e142]: "Les personnes qui scannent les billets à l’entrée de vos événements : leur état, leur porte et leurs espèces, événement par événement."
          - region [ref=f2e143]:
            - generic [ref=f2e144]:
              - generic [ref=f2e145]:
                - heading "Vos contrôleurs" [level=2] [ref=f2e146]
                - paragraph [ref=f2e147]: 4 contrôleurs · 4 prêts · 1 en attente
                - status [ref=f2e148]: Mis à jour à 15:05
              - generic [ref=f2e150]:
                - button "Actualiser" [ref=f2e151] [cursor=pointer]
                - button "Inviter un contrôleur" [ref=f2e159] [cursor=pointer]
            - status [ref=f2e165]:
              - generic [ref=f2e170]:
                - paragraph [ref=f2e171]: "« Grande soirée du Monument de la Renaissance » : porte sans contrôleur"
                - generic [ref=f2e172]: "Accès carré, Porte Sud : personne ne contrôle cette porte. Choisissez-la pour un contrôleur avec « Modifier »."
              - link "Modifier les portes et les couleurs" [ref=f2e174] [cursor=pointer]:
                - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787/edit?etape=controle
            - group [ref=f2e176]:
              - generic "Portes et couleurs" [ref=f2e177] [cursor=pointer]
            - generic [ref=f2e178]:
              - generic [ref=f2e179]:
                - generic [ref=f2e180]:
                  - generic [ref=f2e181]: Rechercher
                  - textbox "Rechercher" [ref=f2e187]:
                    - /placeholder: Nom ou numéro
                - generic [ref=f2e188]:
                  - generic [ref=f2e189]: Événement
                  - combobox "Événement" [ref=f2e192] [cursor=pointer]:
                    - option "Tous les événements" [selected]
                    - option "Brunch électro des Almadies · 12 déc. 2026 à 12:00 (passé)"
                    - option "Soirée en cours 7093cd43 · 16 déc. 2026 à 14:28"
                    - option "Soirée en cours b8751ee6 · 16 déc. 2026 à 14:28"
                    - option "Soirée en cours ea6ef567 · 16 déc. 2026 à 14:28"
                    - option "Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30"
                    - option "Croisière musicale vers Gorée · 16 déc. 2026 à 18:45 (passé)"
                    - option "Concert des Lumières de Gorée · 17 déc. 2026 à 10:45"
                    - option "Grande soirée du Monument de la Renaissance · 19 déc. 2026 à 20:00"
                    - option "Carte B arrêt de vente 85c226e2 · 22 déc. 2026 à 20:00"
                    - option "Carte B suspension f3422fa3 · 22 déc. 2026 à 20:00"
                    - option "Festival Jazz sur le Fleuve · 28 déc. 2026 à 18:00"
                    - option "Soirée Kora & Lumières · 2 janv. 2027 à 20:30"
                    - option "Matinée gospel et chorales · 9 janv. 2027 à 10:00"
                    - option "Concert acoustique au jardin · 25 janv. 2027 à 19:00"
              - group "Filtrer l’équipe" [ref=f2e193]:
                - button "Tous" [pressed] [ref=f2e194] [cursor=pointer]
                - button "Prêts" [ref=f2e195] [cursor=pointer]
                - button "En attente" [ref=f2e196] [cursor=pointer]
                - button "Sans porte" [ref=f2e197] [cursor=pointer]
                - button "À relancer" [ref=f2e198] [cursor=pointer]
            - generic [ref=f2e199]:
              - generic [ref=f2e200]:
                - paragraph [ref=f2e201]: Vous (organisatrice) — toutes les portes
                - paragraph [ref=f2e202]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
              - link "Scanner les billets" [ref=f2e203] [cursor=pointer]:
                - /url: /partner/scan
            - region "Contrôleurs de l’équipe" [ref=f2e206]:
              - table [ref=f2e207]:
                - caption [ref=f2e208]: Contrôleurs de l’équipe
                - rowgroup [ref=f2e209]:
                  - row [ref=f2e210]:
                    - columnheader "Contrôleur" [ref=f2e211]
                    - columnheader "État" [ref=f2e212]
                    - columnheader "Événements, porte et espèces" [ref=f2e213]
                - rowgroup [ref=f2e214]:
                  - row [ref=f2e215]:
                    - cell [ref=f2e216]:
                      - generic [ref=f2e217]:
                        - generic [ref=f2e218]:
                          - paragraph [ref=f2e219]: Ibrahima Gueye
                          - paragraph [ref=f2e220]: 70 000 01 06
                        - generic [ref=f2e221]:
                          - link "Appeler Ibrahima Gueye" [ref=f2e222] [cursor=pointer]:
                            - /url: tel:+221700000106
                            - generic [ref=f2e225]: Appeler
                          - link "Écrire à Ibrahima Gueye sur WhatsApp" [ref=f2e226] [cursor=pointer]:
                            - /url: https://wa.me/221700000106?text=Bonjour%20Ibrahima%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f2e229]: WhatsApp
                    - cell "Prêt Actif depuis le 16 déc. 2026 Retirer de l’équipe" [ref=f2e230]:
                      - generic [ref=f2e231]:
                        - generic [ref=f2e232]: Prêt
                        - paragraph [ref=f2e234]: Actif depuis le 16 déc. 2026
                        - button "Retirer de l’équipe" [ref=f2e236] [cursor=pointer]
                    - cell [ref=f2e238]:
                      - list "Événements de Ibrahima Gueye" [ref=f2e240]:
                        - listitem [ref=f2e241]:
                          - paragraph [ref=f2e242]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                          - paragraph [ref=f2e243]: "Point d’entrée : Entrée principale"
                          - paragraph [ref=f2e244]: "Laisse entrer : toutes les catégories"
                          - generic [ref=f2e245]:
                            - generic [ref=f2e246]: Espèces autorisées
                            - generic [ref=f2e248]:
                              - link "Caisse ouverte" [ref=f2e249] [cursor=pointer]:
                                - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=caisse
                              - link "32 entrées · dernier scan à 14:40" [ref=f2e250] [cursor=pointer]:
                                - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=entrees
                          - button "Modifier" [ref=f2e252] [cursor=pointer]
                  - row [ref=f2e254]:
                    - cell [ref=f2e255]:
                      - generic [ref=f2e256]:
                        - generic [ref=f2e257]:
                          - paragraph [ref=f2e258]: Lamine Cissé
                          - paragraph [ref=f2e259]: 70 000 01 08
                        - generic [ref=f2e260]:
                          - link "Appeler Lamine Cissé" [ref=f2e261] [cursor=pointer]:
                            - /url: tel:+221700000108
                            - generic [ref=f2e264]: Appeler
                          - link "Écrire à Lamine Cissé sur WhatsApp" [ref=f2e265] [cursor=pointer]:
                            - /url: https://wa.me/221700000108?text=Bonjour%20Lamine%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f2e268]: WhatsApp
                    - cell "Prêt Actif depuis le 16 déc. 2026 Retirer de l’équipe" [ref=f2e269]:
                      - generic [ref=f2e270]:
                        - generic [ref=f2e271]: Prêt
                        - paragraph [ref=f2e273]: Actif depuis le 16 déc. 2026
                        - button "Retirer de l’équipe" [ref=f2e275] [cursor=pointer]
                    - cell [ref=f2e277]:
                      - generic [ref=f2e278]:
                        - list "Événements de Lamine Cissé" [ref=f2e279]:
                          - listitem [ref=f2e280]:
                            - paragraph [ref=f2e281]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                            - paragraph [ref=f2e282]: "Point d’entrée : Entrée principale"
                            - paragraph [ref=f2e283]: "Laisse entrer : toutes les catégories"
                            - generic [ref=f2e284]:
                              - generic [ref=f2e285]: Espèces autorisées
                              - link "21 entrées · dernier scan à 14:36" [ref=f2e288] [cursor=pointer]:
                                - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=entrees
                            - button "Modifier" [ref=f2e290] [cursor=pointer]
                        - group [ref=f2e292]:
                          - generic "Événements passés" [ref=f2e293] [cursor=pointer]
                  - row [ref=f2e294]:
                    - cell [ref=f2e295]:
                      - generic [ref=f2e296]:
                        - generic [ref=f2e297]:
                          - paragraph [ref=f2e298]: Mamadou Sall
                          - paragraph [ref=f2e299]: 70 000 01 10
                        - generic [ref=f2e300]:
                          - link "Appeler Mamadou Sall" [ref=f2e301] [cursor=pointer]:
                            - /url: tel:+221700000110
                            - generic [ref=f2e304]: Appeler
                          - link "Écrire à Mamadou Sall sur WhatsApp" [ref=f2e305] [cursor=pointer]:
                            - /url: https://wa.me/221700000110?text=Bonjour%20Mamadou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Grande%20soir%C3%A9e%20du%20Monument%20de%20la%20Renaissance%20%C2%BB%20le%2019%20d%C3%A9c.%202026%20%C3%A0%2020%3A00%2C%20porte%20Porte%20Nord.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f2e308]: WhatsApp
                    - cell "Prêt Actif depuis le 16 déc. 2026 Retirer de l’équipe" [ref=f2e309]:
                      - generic [ref=f2e310]:
                        - generic [ref=f2e311]: Prêt
                        - paragraph [ref=f2e313]: Actif depuis le 16 déc. 2026
                        - button "Retirer de l’équipe" [ref=f2e315] [cursor=pointer]
                    - cell [ref=f2e317]:
                      - list "Événements de Mamadou Sall" [ref=f2e319]:
                        - listitem [ref=f2e320]:
                          - paragraph [ref=f2e321]: Grande soirée du Monument de la Renaissance · 19 déc. 2026 à 20:00
                          - paragraph [ref=f2e322]: "Porte : Porte Nord · Entrée générale"
                          - generic [ref=f2e323]:
                            - generic [ref=f2e324]: "Laisse entrer :"
                            - generic [ref=f2e325]:
                              - generic [ref=f2e327]: SIMPLE
                              - generic [ref=f2e328]: ", pastille blanc"
                            - generic [ref=f2e329]:
                              - generic [ref=f2e331]: VIP
                              - generic [ref=f2e332]: ", pastille or"
                            - generic [ref=f2e333]:
                              - generic [ref=f2e335]: VVIP
                              - generic [ref=f2e336]: ", pastille violet"
                          - generic [ref=f2e337]:
                            - generic [ref=f2e338]: Sans espèces
                            - generic [ref=f2e340]: Aucune entrée
                          - button "Modifier" [ref=f2e343] [cursor=pointer]
                  - row [ref=f2e345]:
                    - cell [ref=f2e346]:
                      - generic [ref=f2e347]:
                        - generic [ref=f2e348]:
                          - paragraph [ref=f2e349]: Seynabou Ba
                          - paragraph [ref=f2e350]: 70 000 01 07
                        - generic [ref=f2e351]:
                          - link "Appeler Seynabou Ba" [ref=f2e352] [cursor=pointer]:
                            - /url: tel:+221700000107
                            - generic [ref=f2e355]: Appeler
                          - link "Écrire à Seynabou Ba sur WhatsApp" [ref=f2e356] [cursor=pointer]:
                            - /url: https://wa.me/221700000107?text=Bonjour%20Seynabou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20VIP.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f2e359]: WhatsApp
                    - cell "Prêt Actif depuis le 16 déc. 2026 Retirer de l’équipe" [ref=f2e360]:
                      - generic [ref=f2e361]:
                        - generic [ref=f2e362]: Prêt
                        - paragraph [ref=f2e364]: Actif depuis le 16 déc. 2026
                        - button "Retirer de l’équipe" [ref=f2e366] [cursor=pointer]
                    - cell [ref=f2e368]:
                      - list "Événements de Seynabou Ba" [ref=f2e370]:
                        - listitem [ref=f2e371]:
                          - paragraph [ref=f2e372]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                          - paragraph [ref=f2e373]: "Point d’entrée : Entrée VIP"
                          - paragraph [ref=f2e374]: "Laisse entrer : toutes les catégories"
                          - generic [ref=f2e375]:
                            - generic [ref=f2e376]: Espèces autorisées
                            - link "10 entrées · dernier scan à 14:32" [ref=f2e379] [cursor=pointer]:
                              - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=entrees
                          - button "Modifier" [ref=f2e381] [cursor=pointer]
            - region [ref=f2e383]:
              - heading "Invitations" [level=3] [ref=f2e384]
              - list "Invitations" [ref=f2e385]:
                - listitem [ref=f2e386]:
                  - generic [ref=f2e387]:
                    - generic [ref=f2e388]:
                      - paragraph [ref=f2e389]: Fa*** M***
                      - generic [ref=f2e390]: Invitation envoyée
                    - paragraph [ref=f2e392]: "Envoyée le mer. 16 déc. 2026 à 14:44. Fa*** M*** doit accepter avant le sam. 19 déc. 2026 à 14:44. Événements : « Festival Jazz sur le Fleuve »."
                  - generic [ref=f2e394]:
                    - button "Renvoyer l’invitation" [ref=f2e395] [cursor=pointer]
                    - button "Annuler l’invitation" [ref=f2e397] [cursor=pointer]
  - alert [ref=f2e399]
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
      |                                                                                        ^ Error: contrôles responsive de org-equipe (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
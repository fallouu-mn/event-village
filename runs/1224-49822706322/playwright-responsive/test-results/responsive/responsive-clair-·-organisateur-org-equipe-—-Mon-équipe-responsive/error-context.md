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
          - generic [ref=f5e140]:
            - heading "Équipe de contrôle" [level=1] [ref=f5e141]
            - paragraph [ref=f5e142]: "Les personnes qui scannent les billets à l’entrée de vos événements : leur état, leur porte et leurs espèces, événement par événement."
          - region [ref=f5e143]:
            - generic [ref=f5e144]:
              - generic [ref=f5e145]:
                - heading "Vos contrôleurs" [level=2] [ref=f5e146]
                - paragraph [ref=f5e147]: 4 contrôleurs · 4 prêts · 1 en attente
                - status [ref=f5e148]: Mis à jour à 14:57
              - generic [ref=f5e150]:
                - button "Actualiser" [ref=f5e151] [cursor=pointer]
                - button "Inviter un contrôleur" [ref=f5e159] [cursor=pointer]
            - status [ref=f5e165]:
              - generic [ref=f5e170]:
                - paragraph [ref=f5e171]: "« Grande soirée du Monument de la Renaissance » : porte sans contrôleur"
                - generic [ref=f5e172]: "Accès carré, Porte Sud : personne ne contrôle cette porte. Choisissez-la pour un contrôleur avec « Modifier »."
              - link "Modifier les portes et les couleurs" [ref=f5e174] [cursor=pointer]:
                - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787/edit?etape=controle
            - group [ref=f5e176]:
              - generic "Portes et couleurs" [ref=f5e177] [cursor=pointer]
            - generic [ref=f5e178]:
              - generic [ref=f5e179]:
                - generic [ref=f5e180]:
                  - generic [ref=f5e181]: Rechercher
                  - textbox "Rechercher" [ref=f5e187]:
                    - /placeholder: Nom ou numéro
                - generic [ref=f5e188]:
                  - generic [ref=f5e189]: Événement
                  - combobox "Événement" [ref=f5e192] [cursor=pointer]:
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
              - group "Filtrer l’équipe" [ref=f5e193]:
                - button "Tous" [pressed] [ref=f5e194] [cursor=pointer]
                - button "Prêts" [ref=f5e195] [cursor=pointer]
                - button "En attente" [ref=f5e196] [cursor=pointer]
                - button "Sans porte" [ref=f5e197] [cursor=pointer]
                - button "À relancer" [ref=f5e198] [cursor=pointer]
            - generic [ref=f5e199]:
              - generic [ref=f5e200]:
                - paragraph [ref=f5e201]: Vous (organisatrice) — toutes les portes
                - paragraph [ref=f5e202]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
              - link "Scanner les billets" [ref=f5e203] [cursor=pointer]:
                - /url: /partner/scan
            - region "Contrôleurs de l’équipe" [ref=f5e206]:
              - table [ref=f5e207]:
                - caption [ref=f5e208]: Contrôleurs de l’équipe
                - rowgroup [ref=f5e209]:
                  - row [ref=f5e210]:
                    - columnheader "Contrôleur" [ref=f5e211]
                    - columnheader "État" [ref=f5e212]
                    - columnheader "Événements, porte et espèces" [ref=f5e213]
                - rowgroup [ref=f5e214]:
                  - row [ref=f5e215]:
                    - cell [ref=f5e216]:
                      - generic [ref=f5e217]:
                        - generic [ref=f5e218]:
                          - paragraph [ref=f5e219]: Ibrahima Gueye
                          - paragraph [ref=f5e220]: 70 000 01 06
                        - generic [ref=f5e221]:
                          - link "Appeler Ibrahima Gueye" [ref=f5e222] [cursor=pointer]:
                            - /url: tel:+221700000106
                            - generic [ref=f5e225]: Appeler
                          - link "Écrire à Ibrahima Gueye sur WhatsApp" [ref=f5e226] [cursor=pointer]:
                            - /url: https://wa.me/221700000106?text=Bonjour%20Ibrahima%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f5e229]: WhatsApp
                    - cell "Prêt Actif depuis le 16 déc. 2026 Retirer de l’équipe" [ref=f5e230]:
                      - generic [ref=f5e231]:
                        - generic [ref=f5e232]: Prêt
                        - paragraph [ref=f5e234]: Actif depuis le 16 déc. 2026
                        - button "Retirer de l’équipe" [ref=f5e236] [cursor=pointer]
                    - cell [ref=f5e238]:
                      - list "Événements de Ibrahima Gueye" [ref=f5e240]:
                        - listitem [ref=f5e241]:
                          - paragraph [ref=f5e242]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                          - paragraph [ref=f5e243]: "Point d’entrée : Entrée principale"
                          - paragraph [ref=f5e244]: "Laisse entrer : toutes les catégories"
                          - generic [ref=f5e245]:
                            - generic [ref=f5e246]: Espèces autorisées
                            - generic [ref=f5e248]:
                              - link "Caisse ouverte" [ref=f5e249] [cursor=pointer]:
                                - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=caisse
                              - link "32 entrées · dernier scan à 14:40" [ref=f5e250] [cursor=pointer]:
                                - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=entrees
                          - button "Modifier" [ref=f5e252] [cursor=pointer]
                  - row [ref=f5e254]:
                    - cell [ref=f5e255]:
                      - generic [ref=f5e256]:
                        - generic [ref=f5e257]:
                          - paragraph [ref=f5e258]: Lamine Cissé
                          - paragraph [ref=f5e259]: 70 000 01 08
                        - generic [ref=f5e260]:
                          - link "Appeler Lamine Cissé" [ref=f5e261] [cursor=pointer]:
                            - /url: tel:+221700000108
                            - generic [ref=f5e264]: Appeler
                          - link "Écrire à Lamine Cissé sur WhatsApp" [ref=f5e265] [cursor=pointer]:
                            - /url: https://wa.me/221700000108?text=Bonjour%20Lamine%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f5e268]: WhatsApp
                    - cell "Prêt Actif depuis le 16 déc. 2026 Retirer de l’équipe" [ref=f5e269]:
                      - generic [ref=f5e270]:
                        - generic [ref=f5e271]: Prêt
                        - paragraph [ref=f5e273]: Actif depuis le 16 déc. 2026
                        - button "Retirer de l’équipe" [ref=f5e275] [cursor=pointer]
                    - cell [ref=f5e277]:
                      - generic [ref=f5e278]:
                        - list "Événements de Lamine Cissé" [ref=f5e279]:
                          - listitem [ref=f5e280]:
                            - paragraph [ref=f5e281]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                            - paragraph [ref=f5e282]: "Point d’entrée : Entrée principale"
                            - paragraph [ref=f5e283]: "Laisse entrer : toutes les catégories"
                            - generic [ref=f5e284]:
                              - generic [ref=f5e285]: Espèces autorisées
                              - link "21 entrées · dernier scan à 14:36" [ref=f5e288] [cursor=pointer]:
                                - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=entrees
                            - button "Modifier" [ref=f5e290] [cursor=pointer]
                        - group [ref=f5e292]:
                          - generic "Événements passés" [ref=f5e293] [cursor=pointer]
                  - row [ref=f5e294]:
                    - cell [ref=f5e295]:
                      - generic [ref=f5e296]:
                        - generic [ref=f5e297]:
                          - paragraph [ref=f5e298]: Mamadou Sall
                          - paragraph [ref=f5e299]: 70 000 01 10
                        - generic [ref=f5e300]:
                          - link "Appeler Mamadou Sall" [ref=f5e301] [cursor=pointer]:
                            - /url: tel:+221700000110
                            - generic [ref=f5e304]: Appeler
                          - link "Écrire à Mamadou Sall sur WhatsApp" [ref=f5e305] [cursor=pointer]:
                            - /url: https://wa.me/221700000110?text=Bonjour%20Mamadou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Grande%20soir%C3%A9e%20du%20Monument%20de%20la%20Renaissance%20%C2%BB%20le%2019%20d%C3%A9c.%202026%20%C3%A0%2020%3A00%2C%20porte%20Porte%20Nord.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f5e308]: WhatsApp
                    - cell "Prêt Actif depuis le 16 déc. 2026 Retirer de l’équipe" [ref=f5e309]:
                      - generic [ref=f5e310]:
                        - generic [ref=f5e311]: Prêt
                        - paragraph [ref=f5e313]: Actif depuis le 16 déc. 2026
                        - button "Retirer de l’équipe" [ref=f5e315] [cursor=pointer]
                    - cell [ref=f5e317]:
                      - list "Événements de Mamadou Sall" [ref=f5e319]:
                        - listitem [ref=f5e320]:
                          - paragraph [ref=f5e321]: Grande soirée du Monument de la Renaissance · 19 déc. 2026 à 20:00
                          - paragraph [ref=f5e322]: "Porte : Porte Nord · Entrée générale"
                          - generic [ref=f5e323]:
                            - generic [ref=f5e324]: "Laisse entrer :"
                            - generic [ref=f5e325]:
                              - generic [ref=f5e327]: SIMPLE
                              - generic [ref=f5e328]: ", pastille blanc"
                            - generic [ref=f5e329]:
                              - generic [ref=f5e331]: VIP
                              - generic [ref=f5e332]: ", pastille or"
                            - generic [ref=f5e333]:
                              - generic [ref=f5e335]: VVIP
                              - generic [ref=f5e336]: ", pastille violet"
                          - generic [ref=f5e337]:
                            - generic [ref=f5e338]: Sans espèces
                            - generic [ref=f5e340]: Aucune entrée
                          - button "Modifier" [ref=f5e343] [cursor=pointer]
                  - row [ref=f5e345]:
                    - cell [ref=f5e346]:
                      - generic [ref=f5e347]:
                        - generic [ref=f5e348]:
                          - paragraph [ref=f5e349]: Seynabou Ba
                          - paragraph [ref=f5e350]: 70 000 01 07
                        - generic [ref=f5e351]:
                          - link "Appeler Seynabou Ba" [ref=f5e352] [cursor=pointer]:
                            - /url: tel:+221700000107
                            - generic [ref=f5e355]: Appeler
                          - link "Écrire à Seynabou Ba sur WhatsApp" [ref=f5e356] [cursor=pointer]:
                            - /url: https://wa.me/221700000107?text=Bonjour%20Seynabou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20VIP.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                            - generic [ref=f5e359]: WhatsApp
                    - cell "Prêt Actif depuis le 16 déc. 2026 Retirer de l’équipe" [ref=f5e360]:
                      - generic [ref=f5e361]:
                        - generic [ref=f5e362]: Prêt
                        - paragraph [ref=f5e364]: Actif depuis le 16 déc. 2026
                        - button "Retirer de l’équipe" [ref=f5e366] [cursor=pointer]
                    - cell [ref=f5e368]:
                      - list "Événements de Seynabou Ba" [ref=f5e370]:
                        - listitem [ref=f5e371]:
                          - paragraph [ref=f5e372]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                          - paragraph [ref=f5e373]: "Point d’entrée : Entrée VIP"
                          - paragraph [ref=f5e374]: "Laisse entrer : toutes les catégories"
                          - generic [ref=f5e375]:
                            - generic [ref=f5e376]: Espèces autorisées
                            - link "10 entrées · dernier scan à 14:32" [ref=f5e379] [cursor=pointer]:
                              - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=entrees
                          - button "Modifier" [ref=f5e381] [cursor=pointer]
            - region [ref=f5e383]:
              - heading "Invitations" [level=3] [ref=f5e384]
              - list "Invitations" [ref=f5e385]:
                - listitem [ref=f5e386]:
                  - generic [ref=f5e387]:
                    - generic [ref=f5e388]:
                      - paragraph [ref=f5e389]: Fa*** M***
                      - generic [ref=f5e390]: Invitation envoyée
                    - paragraph [ref=f5e392]: "Envoyée le mer. 16 déc. 2026 à 14:44. Fa*** M*** doit accepter avant le sam. 19 déc. 2026 à 14:44. Événements : « Festival Jazz sur le Fleuve »."
                  - generic [ref=f5e394]:
                    - button "Renvoyer l’invitation" [ref=f5e395] [cursor=pointer]
                    - button "Annuler l’invitation" [ref=f5e397] [cursor=pointer]
  - alert [ref=f5e399]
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
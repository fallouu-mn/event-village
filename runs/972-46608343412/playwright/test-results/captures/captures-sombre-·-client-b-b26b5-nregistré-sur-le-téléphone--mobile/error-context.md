# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> billet-vignette-hors-ligne (service worker autorisé) >> billet-vignette-hors-ligne — Mes billets — billet en vignette ouvert sans réseau (lot enregistré sur le téléphone)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: lot hors ligne du billet en vignette e325f21c-7432-406f-8645-22048dedcc92 enregistré (codes)

lot hors ligne du billet en vignette e325f21c-7432-406f-8645-22048dedcc92 enregistré (codes)

expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0

Call Log:
- Timeout 60000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "13"
          - button "Basculer le thème" [pressed] [ref=e21] [cursor=pointer]
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e36]:
            - generic [ref=e37]:
              - status [ref=e39]: En direct
              - heading "Mes billets" [level=1] [ref=e41]
              - paragraph [ref=e42]: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
            - generic [ref=e43]:
              - link "Mes billets sans réseau" [ref=e44] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e52] [cursor=pointer]
              - link "Réserver un billet" [ref=e58] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e65]:
            - tab "À venir" [selected] [ref=e66] [cursor=pointer]
            - tab "Tous mes billets" [ref=e68] [cursor=pointer]
            - tab "Historique" [ref=e70] [cursor=pointer]
            - tab "Reçus , 1" [ref=e72] [cursor=pointer]:
              - generic [ref=e73]: Reçus
              - generic [ref=e74]:
                - generic [ref=e75]: ","
                - text: "1"
          - tabpanel "À venir" [ref=e76]:
            - region "Billets à venir" [ref=e77]:
              - generic [ref=e78]:
                - paragraph [ref=e79]: Billet 1 sur 3
                - generic [ref=e80]:
                  - button "Billet précédent" [disabled] [ref=e81]
                  - button "Billet suivant" [ref=e85] [cursor=pointer]
              - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e89]':
                - listitem [ref=e90]:
                  - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e92]:
                    - generic [ref=e93]:
                      - generic [ref=e94]:
                        - generic [ref=e97]:
                          - paragraph [ref=e98]:
                            - generic [ref=e99]: "Catégorie :"
                            - text: Standard
                          - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e100]
                          - paragraph [ref=e101]: Baobab Scène
                        - generic [ref=e102]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e103]': Valable
                          - generic [ref=e106]: Dans 41 min
                      - generic [ref=e113]:
                        - generic [ref=e114]:
                          - generic [ref=e115]:
                            - term [ref=e116]: Date
                            - definition [ref=e117]: 01 DÉC 2026
                          - generic [ref=e118]:
                            - term [ref=e119]: Heure d’accès
                            - definition [ref=e120]: 09:30
                          - generic [ref=e121]:
                            - term [ref=e122]: Lieu
                            - definition [ref=e123]: Esplanade de la Corniche Ouest
                          - generic [ref=e124]:
                            - term [ref=e125]: Prix
                            - definition [ref=e126]: 5 000 F CFA
                          - generic [ref=e127]:
                            - term [ref=e128]: Frais de service
                            - definition [ref=e129]: 250 F CFA
                        - generic [ref=e130]:
                          - button "Agrandir le QR code en plein écran" [ref=e131] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e132]
                          - paragraph [ref=e135]:
                            - generic [ref=e136]: "Numéro du billet :"
                            - text: TCK-20261201-92ABA10EC7
                          - paragraph [ref=e137]: Touchez le QR pour l’agrandir.
                          - generic [ref=e138]:
                            - generic [ref=e139]:
                              - generic [ref=e140]: Code renouvelé toutes les 20 s
                              - generic [ref=e142]:
                                - generic [aria-hidden] [ref=e143]: 3 s
                                - generic [ref=e144]: Nouveau code dans 3 secondes
                            - paragraph [ref=e145]: Une capture d’écran n’est pas acceptée au contrôle.
                            - paragraph [ref=e146]:
                              - generic [ref=e151]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - status [ref=e153]:
                            - generic [ref=e156]: Ouvrez ce billet avec du réseau avant d’arriver
                          - paragraph [ref=e157]:
                            - generic [ref=e161]: Billet authentique, émis par Event Village
                    - generic [ref=e162]:
                      - button "Transférer" [ref=e163] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e169] [cursor=pointer]:
                        - generic [ref=e173]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e174] [cursor=pointer]:
                        - generic [ref=e182]: Lien
                      - button "Télécharger le billet en PDF" [ref=e183] [cursor=pointer]:
                        - generic [ref=e188]: PDF
                      - group "Ajouter à mon agenda" [ref=e189]:
                        - button "Ajouter à mon agenda" [ref=e190] [cursor=pointer]
                        - button "Google Agenda" [ref=e195] [cursor=pointer]
                      - button "Aide au transfert" [ref=e197] [cursor=pointer]
                - listitem [ref=e203]:
                  - article "Billet pour Concert des Lumières de Gorée" [ref=e204]:
                    - 'button "Catégorie : Entrée Concert des Lumières de Gorée 02 DÉC 2026 · 04:45 · Place du Gouvernement Numéro du billet : TCK-20261201-7397A31834 Afficher le billet" [ref=e205] [cursor=pointer]':
                      - generic [ref=e206]:
                        - generic [ref=e207]: "Catégorie :"
                        - text: Entrée
                      - generic [ref=e208]: Concert des Lumières de Gorée
                      - generic [ref=e209]: 02 DÉC 2026 · 04:45 · Place du Gouvernement
                      - generic [ref=e210]:
                        - generic [ref=e211]: "Numéro du billet :"
                        - text: TCK-20261201-7397A31834
                      - generic [ref=e212]: Afficher le billet
                - listitem [ref=e215]:
                  - article "Billet pour Festival Jazz sur le Fleuve" [ref=e216]:
                    - 'button "Catégorie : Pass soirée Festival Jazz sur le Fleuve 13 DÉC 2026 · 18:00 · Quai des Pêcheurs Numéro du billet : TCK-20261201-6ADCCBA42C Afficher le billet" [ref=e217] [cursor=pointer]':
                      - generic [ref=e218]:
                        - generic [ref=e219]: "Catégorie :"
                        - text: Pass soirée
                      - generic [ref=e220]: Festival Jazz sur le Fleuve
                      - generic [ref=e221]: 13 DÉC 2026 · 18:00 · Quai des Pêcheurs
                      - generic [ref=e222]:
                        - generic [ref=e223]: "Numéro du billet :"
                        - text: TCK-20261201-6ADCCBA42C
                      - generic [ref=e224]: Afficher le billet
          - status [ref=e231]
    - navigation "Navigation rapide":
      - generic [ref=e232]:
        - link "Accueil" [ref=e234] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e240] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e246] [cursor=pointer]:
          - /url: /tickets
        - link "Avis (nouvelles notifications)" [ref=e251] [cursor=pointer]:
          - /url: /notifications
          - generic [ref=e257]:
            - text: Avis
            - generic [ref=e258]: (nouvelles notifications)
        - link "Portefeuille" [ref=e259] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e265]
```

# Test source

```ts
  1950 |     {
  1951 |         id: 'admin-equipe-organisatrices', titre: 'Administration — page Équipe : choisir l’organisatrice dans une liste avec recherche',
  1952 |         role: 'fumee-superadmin', needsIds: true, path: () => '/partner/team',
  1953 |         ready: async ({ page }) => {
  1954 |             await expect(page.getByRole('heading', { name: /^choisissez l[’']organisatrice$/i })).toBeVisible({ timeout: 30_000 });
  1955 |             await expect(page.getByRole('list', { name: /^organisatrices$/i })).toBeVisible({ timeout: 30_000 });
  1956 |         },
  1957 |     },
  1958 |     {
  1959 |         id: 'admin-especes-rendues', titre: 'Administration — événement annulé : « Marquer rendu » à la place de l’organisatrice, motif (non confirmé)',
  1960 |         role: 'fumee-superadmin', needsIds: true, path: pilotage('annule'),
  1961 |         ready: async ({ page }) => {
  1962 |             const heading = page.getByRole('heading', { name: /^espèces à rembourser par l[’']organisateur/i });
  1963 |             await expect(heading).toBeVisible({ timeout: 30_000 });
  1964 |             await revealCenter(heading);
  1965 |         },
  1966 |         actions: async ({ page }) => {
  1967 |             await page.getByRole('button', { name: /^marquer rendu : espèces de la vente/i }).first().click();
  1968 |             const dialog = anyDialog(page, /^marquer ces espèces rendues/i);
  1969 |             await expect(dialog).toBeVisible();
  1970 |             await expect(dialog.getByLabel(/^motif/i)).toBeVisible();
  1971 |         },
  1972 |     },
  1973 |     {
  1974 |         id: 'admin-ecart-a-valider', titre: 'Administration — Pilotage, Caisse : « Valider l’écart » pour un admin qui gère les événements',
  1975 |         role: 'fumee-superadmin', needsIds: true, path: pilotage('ceSoir'),
  1976 |         stubResponses: [F3D_CASH],
  1977 |         actions: async ({ page }) => {
  1978 |             await openTab(page, /^caisse/i);
  1979 |             const heading = page.getByRole('heading', { name: /^écarts à valider$/i });
  1980 |             await expect(heading).toBeVisible({ timeout: 30_000 });
  1981 |             await expect(page.getByRole('button', { name: /^valider l[’']écart de la caisse de moussa ndiaye$/i })).toBeVisible();
  1982 |             await revealCenter(heading);
  1983 |         },
  1984 |     },
  1985 |     // ── Contrôle d'accès ────────────────────────────────────────────────────
  1986 |     // Lot 7 (D85, E3) : thème sombre forcé, 2 vues ; après « Commencer le contrôle » (l'écran de départ est
  1987 |     // capturé à part : scanner-accueil)
  1988 |     {
  1989 |         id: 'controleur-scanner', titre: 'Scanner du contrôleur en cours de contrôle (caméra simulée)', role: 'controleur', needsIds: true,
  1990 |         path: () => '/controller/scanner', fakeCamera: true, views: DARK_VIEWS,
  1991 |         ready: async ({ page }) => startScanner(page),
  1992 |     },
  1993 |     // ── Lot 7 : billet hors ligne (7.1, E2) ─────────────────────────────────
  1994 |     {
  1995 |         id: 'billet-hors-ligne-disponible', titre: 'Mes billets — billet disponible hors ligne (service worker actif)', role: 'client', needsIds: true,
  1996 |         path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', // A10 (R45) : onglet des billets demandé, sinon « Reçus » d'office
  1997 |         ready: async ({ page }) => {
  1998 |             const state = page.locator('[data-ev-offline-state="available"]').first();
  1999 |             await expect(state).toBeVisible({ timeout: 45_000 });
  2000 |             // L'indicateur est sous l'affiche et le QR : sans défilement, aucune image ne le montrait (run 77)
  2001 |             await revealCenter(state);
  2002 |         },
  2003 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2004 |     },
  2005 |     {
  2006 |         id: 'billet-hors-ligne-a-telecharger', titre: 'Mes billets — billet pas encore enregistré sur le téléphone (téléchargement en cours)', role: 'client', needsIds: true,
  2007 |         path: () => '/tickets?tab=a-venir', holdRequests: [{ url: OFFLINE_CODES_URL, method: 'GET' }], // A10 (R45)
  2008 |         ready: async ({ page }) => {
  2009 |             const state = page.locator('[data-ev-offline-state="missing"]').first();
  2010 |             await expect(state).toBeVisible({ timeout: 30_000 });
  2011 |             await revealCenter(state); // même raison que billet-hors-ligne-disponible
  2012 |         },
  2013 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2014 |     },
  2015 |     {
  2016 |         id: 'billet-hors-ligne-qr', titre: 'Billet hors ligne — QR affiché sans réseau (page servie par le service worker)', role: 'client', needsIds: true,
  2017 |         path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', // A10 (R45)
  2018 |         // Billet de « ce soir » (contrôle déjà ouvert), pas celui de « la veille » : le seed ne modifie pas
  2019 |         // access.scan_window_before_hours, donc le lot téléchargé la veille commence à l'ouverture du contrôle
  2020 |         // (début − before_hours, D31) et la page affiche à juste titre « Le code d'entrée s'affichera ici à partir
  2021 |         // du … » sans QR (run 77). Le billet de « la veille » reste celui de billet-hors-ligne-sans-codes.
  2022 |         ready: async (c) => {
  2023 |             await expect(offlineLink(c.page, ids(c.ids).tickets.clientValide)).toBeVisible({ timeout: 45_000 });
  2024 |         },
  2025 |         actions: async (c) => {
  2026 |             const id = ids(c.ids).tickets.clientValide;
  2027 |             c.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
  2028 |             await c.context.setOffline(true);
  2029 |             const res = await c.page.goto(`/billet/hors-ligne?id=${encodeURIComponent(id)}`);
  2030 |             expect(res?.fromServiceWorker(), '/billet/hors-ligne hors ligne : réponse servie par le service worker').toBe(true);
  2031 |             await expect(c.page.locator('[data-ev-qr-payload]')).toBeVisible({ timeout: 20_000 });
  2032 |         },
  2033 |         masks: (page) => [page.locator('[data-ev-qr-payload]')],
  2034 |     },
  2035 |     // Décision du 19/11 (Mes billets, option 1) : l'enregistrement hors ligne garde TOUS les billets, même ceux en vignette.
  2036 |     // Sur téléphone, le second billet à venir (« la veille ») est une vignette ; son lot (codes) est enregistré par la
  2037 |     // synchronisation de tous les billets ; réseau coupé, la vignette touchée s'ouvre sur ce lot (état hors ligne du billet
  2038 |     // lu sur le téléphone, jamais « à télécharger »).
  2039 |     {
  2040 |         id: 'billet-vignette-hors-ligne', titre: 'Mes billets — billet en vignette ouvert sans réseau (lot enregistré sur le téléphone)', role: 'client', needsIds: true,
  2041 |         path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', views: MOBILE_VIEWS,
  2042 |         // Lot « Next 16 » (rouge aux runs 930 et 953, cause non trouvée) : journal des téléchargements de ce billet
  2043 |         beforeLoad: async ({ page, context }) => startOfflineJournal(page, context),
  2044 |         ready: async (c) => {
  2045 |             const id = ids(c.ids).tickets.clientVeille;
  2046 |             try {
  2047 |                 await expect(c.page.locator('[data-ev-ticket-thumb]').first(), 'au moins un billet en vignette').toBeVisible({ timeout: 45_000 });
  2048 |                 await expect.poll(async () => (await readStoredLots(c.page, id)).reduce((n, l) => n + Number(l.count), 0), {
  2049 |                     message: `lot hors ligne du billet en vignette ${id} enregistré (codes)`, timeout: 60_000,
> 2050 |                 }).toBeGreaterThan(0);
       |                    ^ Error: lot hors ligne du billet en vignette e325f21c-7432-406f-8645-22048dedcc92 enregistré (codes)
  2051 |             } catch (err) {
  2052 |                 await printOfflineJournal(c.page, id, 'ÉCHEC');
  2053 |                 throw err;
  2054 |             }
  2055 |             await printOfflineJournal(c.page, id, 'lot enregistré');
  2056 |         },
  2057 |         actions: async (c) => {
  2058 |             const id = ids(c.ids).tickets.clientVeille;
  2059 |             c.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
  2060 |             await c.context.setOffline(true);
  2061 |             const thumb = c.page.locator('[data-ev-ticket-thumb]').first();
  2062 |             const title = String(await thumb.getAttribute('aria-label'));
  2063 |             await thumb.getByRole('button').click();
  2064 |             const card = c.page.locator(`article[aria-label="${title.replace(/"/g, '\\"')}"]:not([data-ev-ticket-thumb])`).last();
  2065 |             await expect(card.locator('[data-ev-offline-state]'), 'billet ouvert sans réseau : état lu dans le lot du téléphone')
  2066 |                 .toHaveAttribute('data-ev-offline-state', /^(available|not_yet)$/, { timeout: 20_000 });
  2067 |             expect((await readStoredLots(c.page, id)).length, 'lot toujours sur le téléphone').toBeGreaterThan(0);
  2068 |         },
  2069 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2070 |     },
  2071 |     {
  2072 |         id: 'billet-hors-ligne-sans-codes', titre: 'Billet hors ligne — aucun code enregistré sur ce téléphone, réseau coupé', role: 'client', needsIds: true,
  2073 |         path: (i) => `/billet/hors-ligne?id=${encodeURIComponent(ids(i).tickets.clientVeille)}`,
  2074 |         holdRequests: [{ url: OFFLINE_CODES_URL, method: 'GET' }], offline: 'after-load',
  2075 |         ready: async ({ page }) => {
  2076 |             await expect(page.locator('[data-ev-offline-state="offline_missing"]').first()).toBeVisible({ timeout: 20_000 });
  2077 |         },
  2078 |     },
  2079 |     // ── Lot 7 : scanner professionnel (7.2, E3) ─────────────────────────────
  2080 |     {
  2081 |         id: 'scanner-accueil', titre: 'Scanner — écran « Commencer le contrôle » (événement, porte)', role: 'controleur', needsIds: true,
  2082 |         path: () => '/controller/scanner', fakeCamera: true, views: DARK_VIEWS,
  2083 |         ready: async ({ page }) => scannerStartReady(page),
  2084 |     },
  2085 |     scanResultScreen('scanner-accepte', 'Scanner — entrée validée (plein écran)', { result: 'valid', scan_id: '5d2c7a10-8e4b-4f61-9a3d-1c2b3e4f5a60', ticket: SCAN_TICKET }),
  2086 |     // Lot 9 ter (consigne 2, C.4, X5) : porte d'entrée servie ; ligne « Déjà utilisé à {HH:MM}, {porte} » et rouge #991B1B
  2087 |     withExtraActions(
  2088 |         scanResultScreen('scanner-deja-utilise', 'Scanner — billet déjà utilisé (plein écran, heure d’entrée)', {
  2089 |             result: 'already_used', scan_id: '6e3d8b21-9f5c-4a72-8b4e-2d3c4f5a6b71',
  2090 |             ticket: { ...SCAN_TICKET, checked_in_at: '2026-11-04T19:42:00.000Z', checked_in_by_me: false, checked_in_gate: 'Porte Nord' },
  2091 |         }),
  2092 |         async ({ page }) => {
  2093 |             const overlay = scanOverlay(page);
  2094 |             await expect(overlay.getByText('Déjà utilisé à 19:42, Porte Nord', { exact: true }), 'heure et porte de la première entrée (C.2.4, X5)').toBeVisible();
  2095 |             await expect(overlay, 'fond du jeton scan-used : rouge #991B1B (C.2.4)').toHaveCSS('background-color', SCAN_USED_RED);
  2096 |         },
  2097 |     ),
  2098 |     scanResultScreen('scanner-refuse', 'Scanner — entrée refusée (plein écran, QR expiré)', { result: 'qr_expired', scan_id: '7f4e9c32-a06d-4b83-9c5f-3e4d5a6b7c82', ticket: SCAN_TICKET }),
  2099 |     scanResultScreen('scanner-hors-fenetre', 'Scanner — contrôle pas encore ouvert (plein écran)', { result: 'event_not_open', scan_id: '91b6be54-c28f-4da5-9e7b-5a6f7c8d9ea4' }),
  2100 |     scanResultScreen('scanner-evenement-annule', 'Scanner — événement annulé (plein écran)', { result: 'event_cancelled', scan_id: 'a2c7cf65-d39a-4eb6-8f8c-6b7a8d9eafb5' }),
  2101 |     // Lot 8 (8.2 e, contrat 3.5) : réponse d'un renvoi sans ligne, ni scan_id ni ticket ; le parcours réel est au projet terrain
  2102 |     scanResultScreen('scanner-non-traite', 'Scanner — scan non traité après un renvoi (plein écran)', {
  2103 |         result: 'not_processed', code: 'REPLAY_NOT_FOUND', message: 'Scan non traité : aucune entrée enregistrée. Scannez le billet de nouveau.',
  2104 |     }),
  2105 |     {
  2106 |         id: 'scanner-reseau-lent', titre: 'Scanner — réseau lent (envoi retenu, nouvel essai automatique)', role: 'controleur', needsIds: true,
  2107 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
  2108 |         holdRequests: [{ url: SCAN_URL, method: 'POST' }], allowFailures: [SCAN_URL],
  2109 |         ready: async ({ page }) => startScanner(page),
  2110 |         actions: async (c) => {
  2111 |             await presentToFakeDetector(c.page, demoPayload(c));
  2112 |             await expect(c.page.locator('[data-scan-state="slow"]')).toBeVisible({ timeout: 10_000 });
  2113 |         },
  2114 |     },
  2115 |     {
  2116 |         id: 'scanner-hors-ligne', titre: 'Scanner — hors ligne (bandeau permanent, rien n’est validé)', role: 'controleur', needsIds: true,
  2117 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector',
  2118 |         ready: async ({ page }) => startScanner(page),
  2119 |         actions: async ({ page, context, guard }) => {
  2120 |             guard.freeze(); // passage hors ligne volontaire après le chargement
  2121 |             await context.setOffline(true);
  2122 |             await expect(page.locator('[data-scan-state="offline"]')).toBeVisible({ timeout: 10_000 });
  2123 |         },
  2124 |     },
  2125 |     {
  2126 |         id: 'scanner-saisie-manuelle', titre: 'Scanner — saisie manuelle, étape « Vérifier » (titulaire affiché)', role: 'controleur', needsIds: true,
  2127 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2128 |         ready: async ({ page }) => startScanner(page),
  2129 |         actions: async (c) => {
  2130 |             const number = ids(c.ids).tickets.manualLookup.number;
  2131 |             await c.page.getByRole('button', { name: /^saisie manuelle$/i }).click();
  2132 |             await c.page.getByLabel(/^numéro du billet/i).fill(number);
  2133 |             await c.page.getByRole('button', { name: /^vérifier le billet$/i }).click();
  2134 |             await expect(c.page.getByRole('heading', { name: new RegExp(`billet ${number}`, 'i') })).toBeVisible();
  2135 |             await expect(c.page.getByText(/^titulaire$/i)).toBeVisible();
  2136 |         },
  2137 |     },
  2138 |     {
  2139 |         id: 'scanner-guichet', titre: 'Scanner — onglet Guichet, devis servi par le serveur', role: 'controleur', needsIds: true,
  2140 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2141 |         ready: async ({ page }) => startScanner(page),
  2142 |         actions: async ({ page }) => {
  2143 |             await openTab(page, /^guichet$/i);
  2144 |             await page.getByRole('button', { name: /^ajouter un billet standard$/i }).click();
  2145 |             await expect(page.getByRole('region', { name: /^total à encaisser$/i })).toBeVisible();
  2146 |             // Lot 8 (T23) : catégorie vendue au guichet seulement, reconnue d'un coup d'œil
  2147 |             const press = page.getByRole('list', { name: /^catégories en vente$/i }).getByRole('listitem').filter({ hasText: 'Carré presse' });
  2148 |             const mention = press.getByText('Sur place uniquement', { exact: true });
  2149 |             await expect(mention).toBeVisible();
  2150 |             expect(await fontSizePx(mention), 'taille de la mention « Sur place uniquement », en pixels').toBeGreaterThanOrEqual(14);
```
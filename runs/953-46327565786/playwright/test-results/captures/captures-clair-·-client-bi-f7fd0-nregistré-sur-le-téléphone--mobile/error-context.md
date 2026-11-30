# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · client >> billet-vignette-hors-ligne (service worker autorisé) >> billet-vignette-hors-ligne — Mes billets — billet en vignette ouvert sans réseau (lot enregistré sur le téléphone)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: lot hors ligne du billet en vignette b49d57ce-c6b7-468c-b1de-0532e18d12fd enregistré (codes)

lot hors ligne du billet en vignette b49d57ce-c6b7-468c-b1de-0532e18d12fd enregistré (codes)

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
          - button "Basculer le thème" [ref=e21] [cursor=pointer]
          - link "Mon profil (Fatou Mbaye)" [ref=e25] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e26]: FM
      - main [ref=e28]:
        - generic [ref=e30]:
          - generic [ref=e32]:
            - generic [ref=e33]:
              - status [ref=e35]: En direct
              - heading "Mes billets" [level=1] [ref=e37]
              - paragraph [ref=e38]: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
            - generic [ref=e39]:
              - link "Mes billets sans réseau" [ref=e40] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e48] [cursor=pointer]
              - link "Réserver un billet" [ref=e54] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e61]:
            - tab "À venir" [selected] [ref=e62] [cursor=pointer]
            - tab "Tous mes billets" [ref=e64] [cursor=pointer]
            - tab "Historique" [ref=e66] [cursor=pointer]
            - tab "Reçus , 1" [ref=e68] [cursor=pointer]:
              - generic [ref=e69]: Reçus
              - generic [ref=e70]:
                - generic [ref=e71]: ","
                - text: "1"
          - tabpanel "À venir" [ref=e72]:
            - region "Billets à venir" [ref=e73]:
              - generic [ref=e74]:
                - paragraph [ref=e75]: Billet 1 sur 3
                - generic [ref=e76]:
                  - button "Billet précédent" [disabled] [ref=e77]
                  - button "Billet suivant" [ref=e81] [cursor=pointer]
              - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e85]':
                - listitem [ref=e86]:
                  - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e88]:
                    - generic [ref=e89]:
                      - generic [ref=e90]:
                        - generic [ref=e93]:
                          - paragraph [ref=e94]:
                            - generic [ref=e95]: "Catégorie :"
                            - text: Standard
                          - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e96]
                          - paragraph [ref=e97]: Baobab Scène
                        - generic [ref=e98]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e99]': Valable
                          - generic [ref=e102]: Dans 40 min
                      - generic [ref=e109]:
                        - generic [ref=e110]:
                          - generic [ref=e111]:
                            - term [ref=e112]: Date
                            - definition [ref=e113]: 30 NOV 2026
                          - generic [ref=e114]:
                            - term [ref=e115]: Heure d’accès
                            - definition [ref=e116]: 01:00
                          - generic [ref=e117]:
                            - term [ref=e118]: Lieu
                            - definition [ref=e119]: Esplanade de la Corniche Ouest
                          - generic [ref=e120]:
                            - term [ref=e121]: Prix
                            - definition [ref=e122]: 5 000 F CFA
                          - generic [ref=e123]:
                            - term [ref=e124]: Frais de service
                            - definition [ref=e125]: 250 F CFA
                        - generic [ref=e126]:
                          - button "Agrandir le QR code en plein écran" [ref=e127] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e128]
                          - paragraph [ref=e131]:
                            - generic [ref=e132]: "Numéro du billet :"
                            - text: TCK-20261130-32E8A07DB0
                          - paragraph [ref=e133]: Touchez le QR pour l’agrandir.
                          - generic [ref=e134]:
                            - generic [ref=e135]:
                              - generic [ref=e136]: Code renouvelé toutes les 20 s
                              - generic [ref=e138]:
                                - generic [aria-hidden] [ref=e139]: 12 s
                                - generic [ref=e140]: Nouveau code dans 12 secondes
                            - paragraph [ref=e141]: Une capture d’écran n’est pas acceptée au contrôle.
                            - paragraph [ref=e142]:
                              - generic [ref=e147]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - status [ref=e149]:
                            - generic [ref=e152]: Ouvrez ce billet avec du réseau avant d’arriver
                          - paragraph [ref=e153]:
                            - generic [ref=e157]: Billet authentique, émis par Event Village
                    - generic [ref=e158]:
                      - button "Transférer" [ref=e159] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e165] [cursor=pointer]:
                        - generic [ref=e169]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e170] [cursor=pointer]:
                        - generic [ref=e178]: Lien
                      - button "Télécharger le billet en PDF" [ref=e179] [cursor=pointer]:
                        - generic [ref=e184]: PDF
                      - group "Ajouter à mon agenda" [ref=e185]:
                        - button "Ajouter à mon agenda" [ref=e186] [cursor=pointer]
                        - button "Google Agenda" [ref=e191] [cursor=pointer]
                      - button "Aide au transfert" [ref=e193] [cursor=pointer]
                - listitem [ref=e199]:
                  - article "Billet pour Concert des Lumières de Gorée" [ref=e200]:
                    - 'button "Catégorie : Entrée Concert des Lumières de Gorée 30 NOV 2026 · 20:15 · Place du Gouvernement Numéro du billet : TCK-20261130-F5F7F88BD5 Afficher le billet" [ref=e201] [cursor=pointer]':
                      - generic [ref=e202]:
                        - generic [ref=e203]: "Catégorie :"
                        - text: Entrée
                      - generic [ref=e204]: Concert des Lumières de Gorée
                      - generic [ref=e205]: 30 NOV 2026 · 20:15 · Place du Gouvernement
                      - generic [ref=e206]:
                        - generic [ref=e207]: "Numéro du billet :"
                        - text: TCK-20261130-F5F7F88BD5
                      - generic [ref=e208]: Afficher le billet
                - listitem [ref=e211]:
                  - article "Billet pour Festival Jazz sur le Fleuve" [ref=e212]:
                    - 'button "Catégorie : Pass soirée Festival Jazz sur le Fleuve 12 DÉC 2026 · 18:00 · Quai des Pêcheurs Numéro du billet : TCK-20261130-636E4BE794 Afficher le billet" [ref=e213] [cursor=pointer]':
                      - generic [ref=e214]:
                        - generic [ref=e215]: "Catégorie :"
                        - text: Pass soirée
                      - generic [ref=e216]: Festival Jazz sur le Fleuve
                      - generic [ref=e217]: 12 DÉC 2026 · 18:00 · Quai des Pêcheurs
                      - generic [ref=e218]:
                        - generic [ref=e219]: "Numéro du billet :"
                        - text: TCK-20261130-636E4BE794
                      - generic [ref=e220]: Afficher le billet
          - status [ref=e227]
    - navigation "Navigation rapide":
      - generic [ref=e228]:
        - link "Accueil" [ref=e230] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e236] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e242] [cursor=pointer]:
          - /url: /tickets
        - link "Avis (nouvelles notifications)" [ref=e247] [cursor=pointer]:
          - /url: /notifications
          - generic [ref=e253]:
            - text: Avis
            - generic [ref=e254]: (nouvelles notifications)
        - link "Portefeuille" [ref=e255] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e261]
```

# Test source

```ts
  1893 |             await expect(page.getByRole('button', { name: /^utiliser le code de secours$/i })).toBeVisible();
  1894 |         },
  1895 |     },
  1896 |     {
  1897 |         id: 'admin-equipe-organisatrices', titre: 'Administration — page Équipe : choisir l’organisatrice dans une liste avec recherche',
  1898 |         role: 'fumee-superadmin', needsIds: true, path: () => '/partner/team',
  1899 |         ready: async ({ page }) => {
  1900 |             await expect(page.getByRole('heading', { name: /^choisissez l[’']organisatrice$/i })).toBeVisible({ timeout: 30_000 });
  1901 |             await expect(page.getByRole('list', { name: /^organisatrices$/i })).toBeVisible({ timeout: 30_000 });
  1902 |         },
  1903 |     },
  1904 |     {
  1905 |         id: 'admin-especes-rendues', titre: 'Administration — événement annulé : « Marquer rendu » à la place de l’organisatrice, motif (non confirmé)',
  1906 |         role: 'fumee-superadmin', needsIds: true, path: pilotage('annule'),
  1907 |         ready: async ({ page }) => {
  1908 |             const heading = page.getByRole('heading', { name: /^espèces à rembourser par l[’']organisateur/i });
  1909 |             await expect(heading).toBeVisible({ timeout: 30_000 });
  1910 |             await revealCenter(heading);
  1911 |         },
  1912 |         actions: async ({ page }) => {
  1913 |             await page.getByRole('button', { name: /^marquer rendu : espèces de la vente/i }).first().click();
  1914 |             const dialog = anyDialog(page, /^marquer ces espèces rendues/i);
  1915 |             await expect(dialog).toBeVisible();
  1916 |             await expect(dialog.getByLabel(/^motif/i)).toBeVisible();
  1917 |         },
  1918 |     },
  1919 |     {
  1920 |         id: 'admin-ecart-a-valider', titre: 'Administration — Pilotage, Caisse : « Valider l’écart » pour un admin qui gère les événements',
  1921 |         role: 'fumee-superadmin', needsIds: true, path: pilotage('ceSoir'),
  1922 |         stubResponses: [F3D_CASH],
  1923 |         actions: async ({ page }) => {
  1924 |             await openTab(page, /^caisse/i);
  1925 |             const heading = page.getByRole('heading', { name: /^écarts à valider$/i });
  1926 |             await expect(heading).toBeVisible({ timeout: 30_000 });
  1927 |             await expect(page.getByRole('button', { name: /^valider l[’']écart de la caisse de moussa ndiaye$/i })).toBeVisible();
  1928 |             await revealCenter(heading);
  1929 |         },
  1930 |     },
  1931 |     // ── Contrôle d'accès ────────────────────────────────────────────────────
  1932 |     // Lot 7 (D85, E3) : thème sombre forcé, 2 vues ; après « Commencer le contrôle » (l'écran de départ est
  1933 |     // capturé à part : scanner-accueil)
  1934 |     {
  1935 |         id: 'controleur-scanner', titre: 'Scanner du contrôleur en cours de contrôle (caméra simulée)', role: 'controleur', needsIds: true,
  1936 |         path: () => '/controller/scanner', fakeCamera: true, views: DARK_VIEWS,
  1937 |         ready: async ({ page }) => startScanner(page),
  1938 |     },
  1939 |     // ── Lot 7 : billet hors ligne (7.1, E2) ─────────────────────────────────
  1940 |     {
  1941 |         id: 'billet-hors-ligne-disponible', titre: 'Mes billets — billet disponible hors ligne (service worker actif)', role: 'client', needsIds: true,
  1942 |         path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', // A10 (R45) : onglet des billets demandé, sinon « Reçus » d'office
  1943 |         ready: async ({ page }) => {
  1944 |             const state = page.locator('[data-ev-offline-state="available"]').first();
  1945 |             await expect(state).toBeVisible({ timeout: 45_000 });
  1946 |             // L'indicateur est sous l'affiche et le QR : sans défilement, aucune image ne le montrait (run 77)
  1947 |             await revealCenter(state);
  1948 |         },
  1949 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  1950 |     },
  1951 |     {
  1952 |         id: 'billet-hors-ligne-a-telecharger', titre: 'Mes billets — billet pas encore enregistré sur le téléphone (téléchargement en cours)', role: 'client', needsIds: true,
  1953 |         path: () => '/tickets?tab=a-venir', holdRequests: [{ url: OFFLINE_CODES_URL, method: 'GET' }], // A10 (R45)
  1954 |         ready: async ({ page }) => {
  1955 |             const state = page.locator('[data-ev-offline-state="missing"]').first();
  1956 |             await expect(state).toBeVisible({ timeout: 30_000 });
  1957 |             await revealCenter(state); // même raison que billet-hors-ligne-disponible
  1958 |         },
  1959 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  1960 |     },
  1961 |     {
  1962 |         id: 'billet-hors-ligne-qr', titre: 'Billet hors ligne — QR affiché sans réseau (page servie par le service worker)', role: 'client', needsIds: true,
  1963 |         path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', // A10 (R45)
  1964 |         // Billet de « ce soir » (contrôle déjà ouvert), pas celui de « la veille » : le seed ne modifie pas
  1965 |         // access.scan_window_before_hours, donc le lot téléchargé la veille commence à l'ouverture du contrôle
  1966 |         // (début − before_hours, D31) et la page affiche à juste titre « Le code d'entrée s'affichera ici à partir
  1967 |         // du … » sans QR (run 77). Le billet de « la veille » reste celui de billet-hors-ligne-sans-codes.
  1968 |         ready: async (c) => {
  1969 |             await expect(offlineLink(c.page, ids(c.ids).tickets.clientValide)).toBeVisible({ timeout: 45_000 });
  1970 |         },
  1971 |         actions: async (c) => {
  1972 |             const id = ids(c.ids).tickets.clientValide;
  1973 |             c.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
  1974 |             await c.context.setOffline(true);
  1975 |             const res = await c.page.goto(`/billet/hors-ligne?id=${encodeURIComponent(id)}`);
  1976 |             expect(res?.fromServiceWorker(), '/billet/hors-ligne hors ligne : réponse servie par le service worker').toBe(true);
  1977 |             await expect(c.page.locator('[data-ev-qr-payload]')).toBeVisible({ timeout: 20_000 });
  1978 |         },
  1979 |         masks: (page) => [page.locator('[data-ev-qr-payload]')],
  1980 |     },
  1981 |     // Décision du 19/11 (Mes billets, option 1) : l'enregistrement hors ligne garde TOUS les billets, même ceux en vignette.
  1982 |     // Sur téléphone, le second billet à venir (« la veille ») est une vignette ; son lot (codes) est enregistré par la
  1983 |     // synchronisation de tous les billets ; réseau coupé, la vignette touchée s'ouvre sur ce lot (état hors ligne du billet
  1984 |     // lu sur le téléphone, jamais « à télécharger »).
  1985 |     {
  1986 |         id: 'billet-vignette-hors-ligne', titre: 'Mes billets — billet en vignette ouvert sans réseau (lot enregistré sur le téléphone)', role: 'client', needsIds: true,
  1987 |         path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', views: MOBILE_VIEWS,
  1988 |         ready: async (c) => {
  1989 |             const id = ids(c.ids).tickets.clientVeille;
  1990 |             await expect(c.page.locator('[data-ev-ticket-thumb]').first(), 'au moins un billet en vignette').toBeVisible({ timeout: 45_000 });
  1991 |             await expect.poll(async () => (await readStoredLots(c.page, id)).reduce((n, l) => n + Number(l.count), 0), {
  1992 |                 message: `lot hors ligne du billet en vignette ${id} enregistré (codes)`, timeout: 60_000,
> 1993 |             }).toBeGreaterThan(0);
       |                ^ Error: lot hors ligne du billet en vignette b49d57ce-c6b7-468c-b1de-0532e18d12fd enregistré (codes)
  1994 |         },
  1995 |         actions: async (c) => {
  1996 |             const id = ids(c.ids).tickets.clientVeille;
  1997 |             c.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
  1998 |             await c.context.setOffline(true);
  1999 |             const thumb = c.page.locator('[data-ev-ticket-thumb]').first();
  2000 |             const title = String(await thumb.getAttribute('aria-label'));
  2001 |             await thumb.getByRole('button').click();
  2002 |             const card = c.page.locator(`article[aria-label="${title.replace(/"/g, '\\"')}"]:not([data-ev-ticket-thumb])`).last();
  2003 |             await expect(card.locator('[data-ev-offline-state]'), 'billet ouvert sans réseau : état lu dans le lot du téléphone')
  2004 |                 .toHaveAttribute('data-ev-offline-state', /^(available|not_yet)$/, { timeout: 20_000 });
  2005 |             expect((await readStoredLots(c.page, id)).length, 'lot toujours sur le téléphone').toBeGreaterThan(0);
  2006 |         },
  2007 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2008 |     },
  2009 |     {
  2010 |         id: 'billet-hors-ligne-sans-codes', titre: 'Billet hors ligne — aucun code enregistré sur ce téléphone, réseau coupé', role: 'client', needsIds: true,
  2011 |         path: (i) => `/billet/hors-ligne?id=${encodeURIComponent(ids(i).tickets.clientVeille)}`,
  2012 |         holdRequests: [{ url: OFFLINE_CODES_URL, method: 'GET' }], offline: 'after-load',
  2013 |         ready: async ({ page }) => {
  2014 |             await expect(page.locator('[data-ev-offline-state="offline_missing"]').first()).toBeVisible({ timeout: 20_000 });
  2015 |         },
  2016 |     },
  2017 |     // ── Lot 7 : scanner professionnel (7.2, E3) ─────────────────────────────
  2018 |     {
  2019 |         id: 'scanner-accueil', titre: 'Scanner — écran « Commencer le contrôle » (événement, porte)', role: 'controleur', needsIds: true,
  2020 |         path: () => '/controller/scanner', fakeCamera: true, views: DARK_VIEWS,
  2021 |         ready: async ({ page }) => scannerStartReady(page),
  2022 |     },
  2023 |     scanResultScreen('scanner-accepte', 'Scanner — entrée validée (plein écran)', { result: 'valid', scan_id: '5d2c7a10-8e4b-4f61-9a3d-1c2b3e4f5a60', ticket: SCAN_TICKET }),
  2024 |     // Lot 9 ter (consigne 2, C.4, X5) : porte d'entrée servie ; ligne « Déjà utilisé à {HH:MM}, {porte} » et rouge #991B1B
  2025 |     withExtraActions(
  2026 |         scanResultScreen('scanner-deja-utilise', 'Scanner — billet déjà utilisé (plein écran, heure d’entrée)', {
  2027 |             result: 'already_used', scan_id: '6e3d8b21-9f5c-4a72-8b4e-2d3c4f5a6b71',
  2028 |             ticket: { ...SCAN_TICKET, checked_in_at: '2026-11-04T19:42:00.000Z', checked_in_by_me: false, checked_in_gate: 'Porte Nord' },
  2029 |         }),
  2030 |         async ({ page }) => {
  2031 |             const overlay = scanOverlay(page);
  2032 |             await expect(overlay.getByText('Déjà utilisé à 19:42, Porte Nord', { exact: true }), 'heure et porte de la première entrée (C.2.4, X5)').toBeVisible();
  2033 |             await expect(overlay, 'fond du jeton scan-used : rouge #991B1B (C.2.4)').toHaveCSS('background-color', SCAN_USED_RED);
  2034 |         },
  2035 |     ),
  2036 |     scanResultScreen('scanner-refuse', 'Scanner — entrée refusée (plein écran, QR expiré)', { result: 'qr_expired', scan_id: '7f4e9c32-a06d-4b83-9c5f-3e4d5a6b7c82', ticket: SCAN_TICKET }),
  2037 |     scanResultScreen('scanner-hors-fenetre', 'Scanner — contrôle pas encore ouvert (plein écran)', { result: 'event_not_open', scan_id: '91b6be54-c28f-4da5-9e7b-5a6f7c8d9ea4' }),
  2038 |     scanResultScreen('scanner-evenement-annule', 'Scanner — événement annulé (plein écran)', { result: 'event_cancelled', scan_id: 'a2c7cf65-d39a-4eb6-8f8c-6b7a8d9eafb5' }),
  2039 |     // Lot 8 (8.2 e, contrat 3.5) : réponse d'un renvoi sans ligne, ni scan_id ni ticket ; le parcours réel est au projet terrain
  2040 |     scanResultScreen('scanner-non-traite', 'Scanner — scan non traité après un renvoi (plein écran)', {
  2041 |         result: 'not_processed', code: 'REPLAY_NOT_FOUND', message: 'Scan non traité : aucune entrée enregistrée. Scannez le billet de nouveau.',
  2042 |     }),
  2043 |     {
  2044 |         id: 'scanner-reseau-lent', titre: 'Scanner — réseau lent (envoi retenu, nouvel essai automatique)', role: 'controleur', needsIds: true,
  2045 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
  2046 |         holdRequests: [{ url: SCAN_URL, method: 'POST' }], allowFailures: [SCAN_URL],
  2047 |         ready: async ({ page }) => startScanner(page),
  2048 |         actions: async (c) => {
  2049 |             await presentToFakeDetector(c.page, demoPayload(c));
  2050 |             await expect(c.page.locator('[data-scan-state="slow"]')).toBeVisible({ timeout: 10_000 });
  2051 |         },
  2052 |     },
  2053 |     {
  2054 |         id: 'scanner-hors-ligne', titre: 'Scanner — hors ligne (bandeau permanent, rien n’est validé)', role: 'controleur', needsIds: true,
  2055 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector',
  2056 |         ready: async ({ page }) => startScanner(page),
  2057 |         actions: async ({ page, context, guard }) => {
  2058 |             guard.freeze(); // passage hors ligne volontaire après le chargement
  2059 |             await context.setOffline(true);
  2060 |             await expect(page.locator('[data-scan-state="offline"]')).toBeVisible({ timeout: 10_000 });
  2061 |         },
  2062 |     },
  2063 |     {
  2064 |         id: 'scanner-saisie-manuelle', titre: 'Scanner — saisie manuelle, étape « Vérifier » (titulaire affiché)', role: 'controleur', needsIds: true,
  2065 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2066 |         ready: async ({ page }) => startScanner(page),
  2067 |         actions: async (c) => {
  2068 |             const number = ids(c.ids).tickets.manualLookup.number;
  2069 |             await c.page.getByRole('button', { name: /^saisie manuelle$/i }).click();
  2070 |             await c.page.getByLabel(/^numéro du billet/i).fill(number);
  2071 |             await c.page.getByRole('button', { name: /^vérifier le billet$/i }).click();
  2072 |             await expect(c.page.getByRole('heading', { name: new RegExp(`billet ${number}`, 'i') })).toBeVisible();
  2073 |             await expect(c.page.getByText(/^titulaire$/i)).toBeVisible();
  2074 |         },
  2075 |     },
  2076 |     {
  2077 |         id: 'scanner-guichet', titre: 'Scanner — onglet Guichet, devis servi par le serveur', role: 'controleur', needsIds: true,
  2078 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2079 |         ready: async ({ page }) => startScanner(page),
  2080 |         actions: async ({ page }) => {
  2081 |             await openTab(page, /^guichet$/i);
  2082 |             await page.getByRole('button', { name: /^ajouter un billet standard$/i }).click();
  2083 |             await expect(page.getByRole('region', { name: /^total à encaisser$/i })).toBeVisible();
  2084 |             // Lot 8 (T23) : catégorie vendue au guichet seulement, reconnue d'un coup d'œil
  2085 |             const press = page.getByRole('list', { name: /^catégories en vente$/i }).getByRole('listitem').filter({ hasText: 'Carré presse' });
  2086 |             const mention = press.getByText('Sur place uniquement', { exact: true });
  2087 |             await expect(mention).toBeVisible();
  2088 |             expect(await fontSizePx(mention), 'taille de la mention « Sur place uniquement », en pixels').toBeGreaterThanOrEqual(14);
  2089 |             await revealCenter(mention);
  2090 |         },
  2091 |     },
  2092 |     {
  2093 |         id: 'caisse-ouverture', titre: 'Caisse — ouverture (fonds de caisse, PIN obligatoire)', role: 'controleur', needsIds: true,
```
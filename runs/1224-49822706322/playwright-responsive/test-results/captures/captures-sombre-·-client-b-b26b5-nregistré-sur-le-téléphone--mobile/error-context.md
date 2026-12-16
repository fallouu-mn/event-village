# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> billet-vignette-hors-ligne (service worker autorisé) >> billet-vignette-hors-ligne — Mes billets — billet en vignette ouvert sans réseau (lot enregistré sur le téléphone)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('[data-ev-ticket-thumb]').first().getByRole('button')
    - locator resolved to <button type="button" class="ev-press flex min-h-11 w-full flex-col gap-1 px-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring bg-scan-cat-blanc-bg text-scan-cat-blanc-fg">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action
    - <html lang="fr" data-theme-choice="dark" class="__variable_a8fb83 dark">…</html> intercepts pointer events
  - retrying click action
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying
    - locator resolved to <button type="button" class="ev-press flex min-h-11 w-full flex-col gap-1 px-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring bg-scan-cat-blanc-bg text-scan-cat-blanc-fg">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
  - element was detached from the DOM, retrying

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
              - generic [ref=e16]: Event Village
          - generic [ref=e19]:
            - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e25] [cursor=pointer]':
              - generic [ref=e26]: "Mode d'affichage :"
              - generic [ref=e27]: passer en mode clair
            - button "Notifications, 13 non lues" [ref=e34] [cursor=pointer]:
              - generic [aria-hidden] [ref=e38]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e39] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e40]: FM
      - main [ref=e42]:
        - generic [ref=e44]:
          - generic [ref=e46]:
            - generic [ref=e47]:
              - heading "Mes billets" [level=1] [ref=e48]
              - paragraph [ref=e49]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
            - generic [ref=e50]:
              - link "Mes billets sans réseau" [ref=e51] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e59] [cursor=pointer]
              - link "Réserver un billet" [ref=e65] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e72]:
            - tab "À venir , 3" [selected] [ref=e73] [cursor=pointer]:
              - generic [ref=e74]: À venir
              - generic [ref=e75]:
                - generic [ref=e76]: ","
                - text: "3"
            - tab "Tous mes billets" [ref=e77] [cursor=pointer]:
              - generic [aria-hidden] [ref=e79]: "00"
            - tab "Historique" [ref=e80] [cursor=pointer]:
              - generic [aria-hidden] [ref=e82]: "00"
            - tab "Billets reçus , 1" [ref=e83] [cursor=pointer]:
              - generic [ref=e84]: Billets reçus
              - generic [ref=e85]:
                - generic [ref=e86]: ","
                - text: "1"
          - tabpanel "À venir , 3" [ref=e87]:
            - region "Billets à venir" [ref=e88]:
              - generic [ref=e89]:
                - paragraph [ref=e90]: Billet 3 sur 3
                - generic [ref=e91]:
                  - button "Billet précédent" [ref=e92] [cursor=pointer]
                  - button "Billet suivant" [disabled] [ref=e96]
              - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e100]':
                - listitem [ref=e101]:
                  - article "Billet pour Nuit du Sabar — édition d’automne" [ref=e103]:
                    - generic [ref=e104]:
                      - generic [ref=e105]:
                        - generic [ref=e109]:
                          - paragraph [ref=e110]:
                            - generic [ref=e111]: "Catégorie :"
                            - text: Standard
                          - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=e112]
                          - paragraph [ref=e113]: Baobab Scène
                        - generic [ref=e114]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e115]': Valable
                          - generic [ref=e118]: Dans 19 min
                      - generic [ref=e125]:
                        - generic [ref=e126]:
                          - generic [ref=e127]:
                            - term [ref=e128]: Date
                            - definition [ref=e129]: 16 DÉC 2026
                          - generic [ref=e130]:
                            - term [ref=e131]: Heure d’accès
                            - definition [ref=e132]: 15:30
                          - generic [ref=e133]:
                            - term [ref=e134]: Lieu
                            - definition [ref=e135]: Esplanade de la Corniche Ouest
                          - generic [ref=e136]:
                            - term [ref=e137]: Prix
                            - definition [ref=e138]: 5 000 F CFA
                          - generic [ref=e139]:
                            - term [ref=e140]: Frais de service
                            - definition [ref=e141]: 250 F CFA
                        - link "Reçu" [ref=e142] [cursor=pointer]:
                          - /url: /recu/e11641bd-1eca-48de-8ffc-100bbd1874e8
                        - generic [ref=e143]:
                          - button "Agrandir le QR code en plein écran" [ref=e144] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e145]
                          - paragraph [ref=e148]:
                            - generic [ref=e149]: "Numéro du billet :"
                            - text: TCK-20261216-DE81CC5233
                          - paragraph [ref=e150]: Touchez le QR pour l’agrandir.
                          - generic [ref=e151]:
                            - generic [ref=e152]:
                              - generic [ref=e153]: Sans réseau
                              - generic [ref=e155]:
                                - generic [aria-hidden] [ref=e156]: 0 s
                                - generic [ref=e157]: Nouveau code dans 0 secondes
                            - paragraph [ref=e158]: Le code s’affichera dès le retour du réseau. Une capture d’écran n’est pas acceptée.
                            - paragraph [ref=e159]:
                              - generic [ref=e164]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - generic [ref=e165]:
                            - status [ref=e166]:
                              - generic [ref=e170]: Disponible sans réseau
                            - link "Ouvrir ce billet sans réseau" [ref=e171] [cursor=pointer]:
                              - /url: /billet/hors-ligne?id=085819d6-daa7-441a-b4e2-482effc3c564
                          - paragraph [ref=e179]:
                            - generic [ref=e183]: Billet authentique, émis par Event Village
                    - generic [ref=e184]:
                      - button "Transférer" [ref=e185] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e191] [cursor=pointer]:
                        - generic [ref=e195]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e196] [cursor=pointer]:
                        - generic [ref=e204]: Lien
                      - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e205] [cursor=pointer]':
                        - generic [ref=e210]: PDF sans QR
                      - group "Ajouter à mon agenda" [ref=e211]:
                        - button "Ajouter à mon agenda" [ref=e212] [cursor=pointer]
                        - button "Google Agenda" [ref=e217] [cursor=pointer]
                      - button "Aide au transfert" [ref=e219] [cursor=pointer]
                - listitem [ref=e225]:
                  - article "Billet pour Concert des Lumières de Gorée" [ref=e227]:
                    - generic [ref=e228]:
                      - generic [ref=e229]:
                        - generic [ref=e233]:
                          - paragraph [ref=e234]:
                            - generic [ref=e235]: "Catégorie :"
                            - text: Entrée
                          - heading "Concert des Lumières de Gorée" [level=2] [ref=e236]
                          - paragraph [ref=e237]: Baobab Scène
                        - generic [ref=e238]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e239]': Valable
                          - generic [ref=e242]: Dans 19 h 34 min
                      - generic [ref=e249]:
                        - generic [ref=e250]:
                          - generic [ref=e251]:
                            - term [ref=e252]: Date
                            - definition [ref=e253]: 17 DÉC 2026
                          - generic [ref=e254]:
                            - term [ref=e255]: Heure d’accès
                            - definition [ref=e256]: 10:45
                          - generic [ref=e257]:
                            - term [ref=e258]: Lieu
                            - definition [ref=e259]: Place du Gouvernement
                          - generic [ref=e260]:
                            - term [ref=e261]: Prix
                            - definition [ref=e262]: 6 000 F CFA
                          - generic [ref=e263]:
                            - term [ref=e264]: Frais de service
                            - definition [ref=e265]: 300 F CFA
                        - link "Reçu" [ref=e266] [cursor=pointer]:
                          - /url: /recu/82f01e27-9034-41d7-ad49-8a7f9605d628
                        - generic [ref=e267]:
                          - status [ref=e269]:
                            - paragraph [ref=e277]: Connexion requise pour afficher le code d’entrée.
                          - paragraph [ref=e278]:
                            - generic [ref=e279]: "Numéro du billet :"
                            - text: TCK-20261216-4794E523EE
                          - generic [ref=e280]:
                            - generic [ref=e281]: Sans réseau
                            - paragraph [ref=e284]: Le code s’affichera dès le retour du réseau. Une capture d’écran n’est pas acceptée.
                            - paragraph [ref=e285]:
                              - generic [ref=e290]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - generic [ref=e291]:
                            - status [ref=e292]:
                              - generic [ref=e296]: Disponible sans réseau
                            - link "Ouvrir ce billet sans réseau" [ref=e297] [cursor=pointer]:
                              - /url: /billet/hors-ligne?id=fd9ae945-c05d-4286-90a4-2d0a43110f1a
                          - paragraph [ref=e305]:
                            - generic [ref=e309]: Billet authentique, émis par Event Village
                    - generic [ref=e310]:
                      - button "Transférer" [ref=e311] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e317] [cursor=pointer]:
                        - generic [ref=e321]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e322] [cursor=pointer]:
                        - generic [ref=e330]: Lien
                      - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e331] [cursor=pointer]':
                        - generic [ref=e336]: PDF sans QR
                      - group "Ajouter à mon agenda" [ref=e337]:
                        - button "Ajouter à mon agenda" [ref=e338] [cursor=pointer]
                        - button "Google Agenda" [ref=e343] [cursor=pointer]
                      - button "Aide au transfert" [ref=e345] [cursor=pointer]
                - listitem [ref=e351]:
                  - article "Billet pour Festival Jazz sur le Fleuve" [ref=e353]:
                    - generic [ref=e354]:
                      - generic [ref=e355]:
                        - generic [ref=e359]:
                          - paragraph [ref=e360]:
                            - generic [ref=e361]: "Catégorie :"
                            - text: Pass soirée
                          - heading "Festival Jazz sur le Fleuve" [level=2] [ref=e362]
                          - paragraph [ref=e363]: Baobab Scène
                        - generic [ref=e364]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e365]': Valable
                          - generic [ref=e368]: Dans 12 jours et 2 h
                      - generic [ref=e375]:
                        - generic [ref=e376]:
                          - generic [ref=e377]:
                            - term [ref=e378]: Date
                            - definition [ref=e379]: 28 DÉC 2026
                          - generic [ref=e380]:
                            - term [ref=e381]: Heure d’accès
                            - definition [ref=e382]: 18:00
                          - generic [ref=e383]:
                            - term [ref=e384]: Lieu
                            - definition [ref=e385]: Quai des Pêcheurs
                          - generic [ref=e386]:
                            - term [ref=e387]: Prix
                            - definition [ref=e388]: 7 500 F CFA
                          - generic [ref=e389]:
                            - term [ref=e390]: Frais de service
                            - definition [ref=e391]: 375 F CFA
                        - link "Reçu" [ref=e392] [cursor=pointer]:
                          - /url: /recu/f96cd2a9-6b10-46e6-bc64-823735a443b5
                        - generic [ref=e393]:
                          - status [ref=e395]:
                            - paragraph [ref=e403]: Connexion requise pour afficher le code d’entrée.
                          - paragraph [ref=e404]:
                            - generic [ref=e405]: "Numéro du billet :"
                            - text: TCK-20261216-009EA9C232
                          - generic [ref=e406]:
                            - generic [ref=e407]: Sans réseau
                            - paragraph [ref=e410]: Le code s’affichera dès le retour du réseau. Une capture d’écran n’est pas acceptée.
                            - paragraph [ref=e411]:
                              - generic [ref=e416]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - status [ref=e418]:
                            - generic [ref=e422]: Disponible sans réseau à partir du dim. 27 déc. 2026 à 18:00
                          - paragraph [ref=e423]:
                            - generic [ref=e427]: Billet authentique, émis par Event Village
                    - generic [ref=e428]:
                      - button "Transférer" [ref=e429] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e435] [cursor=pointer]:
                        - generic [ref=e439]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e440] [cursor=pointer]:
                        - generic [ref=e448]: Lien
                      - 'button "Télécharger le billet en PDF — sans QR code : à l’entrée, présentez le numéro du billet et une pièce d’identité" [ref=e449] [cursor=pointer]':
                        - generic [ref=e454]: PDF sans QR
                      - group "Ajouter à mon agenda" [ref=e455]:
                        - button "Ajouter à mon agenda" [ref=e456] [cursor=pointer]
                        - button "Google Agenda" [ref=e461] [cursor=pointer]
                      - button "Aide au transfert" [ref=e463] [cursor=pointer]
          - status [ref=e473]
    - navigation "Navigation rapide":
      - generic [ref=e474]:
        - link "Accueil" [ref=e475] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e480] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e485] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e489] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e493] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e499]:
    - heading "Pied de page" [level=2] [ref=e500]
    - navigation "Aide" [ref=e502]:
      - list [ref=e503]:
        - listitem [ref=e504]:
          - link "Aide" [ref=e505] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e507]:
          - link "Conditions" [ref=e508] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e509]:
          - link "Confidentialité" [ref=e510] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e511]:
          - link "Mentions légales" [ref=e512] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e513]:
      - generic [ref=e514]: © Event Village 2026
  - alert [ref=e515]
```

# Test source

```ts
  2059 |             await expect(heading).toBeVisible({ timeout: 30_000 });
  2060 |             await revealCenter(heading);
  2061 |         },
  2062 |         actions: async ({ page }) => {
  2063 |             await page.getByRole('button', { name: /^marquer rendu : espèces de la vente/i }).first().click();
  2064 |             const dialog = anyDialog(page, /^marquer ces espèces rendues/i);
  2065 |             await expect(dialog).toBeVisible();
  2066 |             await expect(dialog.getByLabel(/^motif/i)).toBeVisible();
  2067 |         },
  2068 |     },
  2069 |     {
  2070 |         id: 'admin-ecart-a-valider', titre: 'Administration — Pilotage, Caisse : « Valider l’écart » pour un admin qui gère les événements',
  2071 |         role: 'fumee-superadmin', needsIds: true, path: pilotage('ceSoir'),
  2072 |         stubResponses: [F3D_CASH],
  2073 |         actions: async ({ page }) => {
  2074 |             await openTab(page, /^caisse/i);
  2075 |             const heading = page.getByRole('heading', { name: /^écarts à valider$/i });
  2076 |             await expect(heading).toBeVisible({ timeout: 30_000 });
  2077 |             await expect(page.getByRole('button', { name: /^valider l[’']écart de la caisse de moussa ndiaye$/i })).toBeVisible();
  2078 |             await revealCenter(heading);
  2079 |         },
  2080 |     },
  2081 |     // ── Contrôle d'accès ────────────────────────────────────────────────────
  2082 |     // Lot 7 (D85, E3) : thème sombre forcé, 2 vues ; après « Commencer le contrôle » (l'écran de départ est
  2083 |     // capturé à part : scanner-accueil)
  2084 |     {
  2085 |         id: 'controleur-scanner', titre: 'Scanner du contrôleur en cours de contrôle (caméra simulée)', role: 'controleur', needsIds: true,
  2086 |         path: () => '/controller/scanner', fakeCamera: true, views: DARK_VIEWS,
  2087 |         ready: async ({ page }) => startScanner(page),
  2088 |     },
  2089 |     // ── Lot 7 : billet hors ligne (7.1, E2) ─────────────────────────────────
  2090 |     {
  2091 |         id: 'billet-hors-ligne-disponible', titre: 'Mes billets — billet disponible hors ligne (service worker actif)', role: 'client', needsIds: true,
  2092 |         path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', // A10 (R45) : onglet des billets demandé, sinon « Reçus » d'office
  2093 |         ready: async ({ page }) => {
  2094 |             const state = page.locator('[data-ev-offline-state="available"]').first();
  2095 |             await expect(state).toBeVisible({ timeout: 45_000 });
  2096 |             // L'indicateur est sous l'affiche et le QR : sans défilement, aucune image ne le montrait (run 77)
  2097 |             await revealCenter(state);
  2098 |         },
  2099 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2100 |     },
  2101 |     {
  2102 |         id: 'billet-hors-ligne-a-telecharger', titre: 'Mes billets — billet pas encore enregistré sur le téléphone (téléchargement en cours)', role: 'client', needsIds: true,
  2103 |         path: () => '/tickets?tab=a-venir', holdRequests: [{ url: OFFLINE_CODES_URL, method: 'GET' }], // A10 (R45)
  2104 |         ready: async ({ page }) => {
  2105 |             const state = page.locator('[data-ev-offline-state="missing"]').first();
  2106 |             await expect(state).toBeVisible({ timeout: 30_000 });
  2107 |             await revealCenter(state); // même raison que billet-hors-ligne-disponible
  2108 |         },
  2109 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2110 |     },
  2111 |     {
  2112 |         id: 'billet-hors-ligne-qr', titre: 'Billet hors ligne — QR affiché sans réseau (page servie par le service worker)', role: 'client', needsIds: true,
  2113 |         path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', // A10 (R45)
  2114 |         // Billet de « ce soir » (contrôle déjà ouvert), pas celui de « la veille » : le seed ne modifie pas
  2115 |         // access.scan_window_before_hours, donc le lot téléchargé la veille commence à l'ouverture du contrôle
  2116 |         // (début − before_hours, D31) et la page affiche à juste titre « Le code d'entrée s'affichera ici à partir
  2117 |         // du … » sans QR (run 77). Le billet de « la veille » reste celui de billet-hors-ligne-sans-codes.
  2118 |         ready: async (c) => {
  2119 |             await expect(offlineLink(c.page, ids(c.ids).tickets.clientValide)).toBeVisible({ timeout: 45_000 });
  2120 |         },
  2121 |         actions: async (c) => {
  2122 |             const id = ids(c.ids).tickets.clientValide;
  2123 |             c.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
  2124 |             await c.context.setOffline(true);
  2125 |             const res = await c.page.goto(`/billet/hors-ligne?id=${encodeURIComponent(id)}`);
  2126 |             expect(res?.fromServiceWorker(), '/billet/hors-ligne hors ligne : réponse servie par le service worker').toBe(true);
  2127 |             await expect(c.page.locator('[data-ev-qr-payload]')).toBeVisible({ timeout: 20_000 });
  2128 |         },
  2129 |         masks: (page) => [page.locator('[data-ev-qr-payload]')],
  2130 |     },
  2131 |     // Décision du 19/11 (Mes billets, option 1) : l'enregistrement hors ligne garde TOUS les billets, même ceux en vignette.
  2132 |     // Sur téléphone, le second billet à venir (« la veille ») est une vignette ; son lot (codes) est enregistré par la
  2133 |     // synchronisation de tous les billets ; réseau coupé, la vignette touchée s'ouvre sur ce lot (état hors ligne du billet
  2134 |     // lu sur le téléphone, jamais « à télécharger »).
  2135 |     {
  2136 |         id: 'billet-vignette-hors-ligne', titre: 'Mes billets — billet en vignette ouvert sans réseau (lot enregistré sur le téléphone)', role: 'client', needsIds: true,
  2137 |         path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', views: MOBILE_VIEWS,
  2138 |         // Lot « Next 16 » (rouge aux runs 930 et 953, cause non trouvée) : journal des téléchargements de ce billet
  2139 |         beforeLoad: async ({ page, context }) => startOfflineJournal(page, context),
  2140 |         ready: async (c) => {
  2141 |             const id = ids(c.ids).tickets.clientVeille;
  2142 |             try {
  2143 |                 await expect(c.page.locator('[data-ev-ticket-thumb]').first(), 'au moins un billet en vignette').toBeVisible({ timeout: 45_000 });
  2144 |                 await expect.poll(async () => (await readStoredLots(c.page, id)).reduce((n, l) => n + Number(l.count), 0), {
  2145 |                     message: `lot hors ligne du billet en vignette ${id} enregistré (codes)`, timeout: 60_000,
  2146 |                 }).toBeGreaterThan(0);
  2147 |             } catch (err) {
  2148 |                 await printOfflineJournal(c.page, id, 'ÉCHEC');
  2149 |                 throw err;
  2150 |             }
  2151 |             await printOfflineJournal(c.page, id, 'lot enregistré');
  2152 |         },
  2153 |         actions: async (c) => {
  2154 |             const id = ids(c.ids).tickets.clientVeille;
  2155 |             c.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
  2156 |             await c.context.setOffline(true);
  2157 |             const thumb = c.page.locator('[data-ev-ticket-thumb]').first();
  2158 |             const title = String(await thumb.getAttribute('aria-label'));
> 2159 |             await thumb.getByRole('button').click();
       |                                             ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  2160 |             const card = c.page.locator(`article[aria-label="${title.replace(/"/g, '\\"')}"]:not([data-ev-ticket-thumb])`).last();
  2161 |             await expect(card.locator('[data-ev-offline-state]'), 'billet ouvert sans réseau : état lu dans le lot du téléphone')
  2162 |                 .toHaveAttribute('data-ev-offline-state', /^(available|not_yet)$/, { timeout: 20_000 });
  2163 |             expect((await readStoredLots(c.page, id)).length, 'lot toujours sur le téléphone').toBeGreaterThan(0);
  2164 |         },
  2165 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  2166 |     },
  2167 |     {
  2168 |         id: 'billet-hors-ligne-sans-codes', titre: 'Billet hors ligne — aucun code enregistré sur ce téléphone, réseau coupé', role: 'client', needsIds: true,
  2169 |         path: (i) => `/billet/hors-ligne?id=${encodeURIComponent(ids(i).tickets.clientVeille)}`,
  2170 |         holdRequests: [{ url: OFFLINE_CODES_URL, method: 'GET' }], offline: 'after-load',
  2171 |         ready: async ({ page }) => {
  2172 |             await expect(page.locator('[data-ev-offline-state="offline_missing"]').first()).toBeVisible({ timeout: 20_000 });
  2173 |         },
  2174 |     },
  2175 |     // ── Lot 7 : scanner professionnel (7.2, E3) ─────────────────────────────
  2176 |     {
  2177 |         id: 'scanner-accueil', titre: 'Scanner — écran « Commencer le contrôle » (événement, porte)', role: 'controleur', needsIds: true,
  2178 |         path: () => '/controller/scanner', fakeCamera: true, views: DARK_VIEWS,
  2179 |         ready: async ({ page }) => scannerStartReady(page),
  2180 |     },
  2181 |     scanResultScreen('scanner-accepte', 'Scanner — entrée validée (plein écran)', { result: 'valid', scan_id: '5d2c7a10-8e4b-4f61-9a3d-1c2b3e4f5a60', ticket: SCAN_TICKET }),
  2182 |     // Lot 9 ter (consigne 2, C.4, X5) : porte d'entrée servie ; ligne « Déjà utilisé à {HH:MM}, {porte} » et rouge #991B1B
  2183 |     withExtraActions(
  2184 |         scanResultScreen('scanner-deja-utilise', 'Scanner — billet déjà utilisé (plein écran, heure d’entrée)', {
  2185 |             result: 'already_used', scan_id: '6e3d8b21-9f5c-4a72-8b4e-2d3c4f5a6b71',
  2186 |             ticket: { ...SCAN_TICKET, checked_in_at: '2026-11-04T19:42:00.000Z', checked_in_by_me: false, checked_in_gate: 'Porte Nord' },
  2187 |         }),
  2188 |         async ({ page }) => {
  2189 |             const overlay = scanOverlay(page);
  2190 |             await expect(overlay.getByText('Déjà utilisé à 19:42, Porte Nord', { exact: true }), 'heure et porte de la première entrée (C.2.4, X5)').toBeVisible();
  2191 |             await expect(overlay, 'fond du jeton scan-used : rouge #991B1B (C.2.4)').toHaveCSS('background-color', SCAN_USED_RED);
  2192 |         },
  2193 |     ),
  2194 |     scanResultScreen('scanner-refuse', 'Scanner — entrée refusée (plein écran, QR expiré)', { result: 'qr_expired', scan_id: '7f4e9c32-a06d-4b83-9c5f-3e4d5a6b7c82', ticket: SCAN_TICKET }),
  2195 |     scanResultScreen('scanner-hors-fenetre', 'Scanner — contrôle pas encore ouvert (plein écran)', { result: 'event_not_open', scan_id: '91b6be54-c28f-4da5-9e7b-5a6f7c8d9ea4' }),
  2196 |     scanResultScreen('scanner-evenement-annule', 'Scanner — événement annulé (plein écran)', { result: 'event_cancelled', scan_id: 'a2c7cf65-d39a-4eb6-8f8c-6b7a8d9eafb5' }),
  2197 |     // Lot 8 (8.2 e, contrat 3.5) : réponse d'un renvoi sans ligne, ni scan_id ni ticket ; le parcours réel est au projet terrain
  2198 |     scanResultScreen('scanner-non-traite', 'Scanner — scan non traité après un renvoi (plein écran)', {
  2199 |         result: 'not_processed', code: 'REPLAY_NOT_FOUND', message: 'Scan non traité : aucune entrée enregistrée. Scannez le billet de nouveau.',
  2200 |     }),
  2201 |     {
  2202 |         id: 'scanner-reseau-lent', titre: 'Scanner — réseau lent (envoi retenu, nouvel essai automatique)', role: 'controleur', needsIds: true,
  2203 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
  2204 |         holdRequests: [{ url: SCAN_URL, method: 'POST' }], allowFailures: [SCAN_URL],
  2205 |         ready: async ({ page }) => startScanner(page),
  2206 |         actions: async (c) => {
  2207 |             await presentToFakeDetector(c.page, demoPayload(c));
  2208 |             await expect(c.page.locator('[data-scan-state="slow"]')).toBeVisible({ timeout: 10_000 });
  2209 |         },
  2210 |     },
  2211 |     {
  2212 |         id: 'scanner-hors-ligne', titre: 'Scanner — hors ligne (bandeau permanent, rien n’est validé)', role: 'controleur', needsIds: true,
  2213 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector',
  2214 |         ready: async ({ page }) => startScanner(page),
  2215 |         actions: async ({ page, context, guard }) => {
  2216 |             guard.freeze(); // passage hors ligne volontaire après le chargement
  2217 |             await context.setOffline(true);
  2218 |             await expect(page.locator('[data-scan-state="offline"]')).toBeVisible({ timeout: 10_000 });
  2219 |         },
  2220 |     },
  2221 |     {
  2222 |         id: 'scanner-saisie-manuelle', titre: 'Scanner — saisie manuelle, étape « Vérifier » (titulaire affiché)', role: 'controleur', needsIds: true,
  2223 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2224 |         ready: async ({ page }) => startScanner(page),
  2225 |         actions: async (c) => {
  2226 |             const number = ids(c.ids).tickets.manualLookup.number;
  2227 |             await c.page.getByRole('button', { name: /^saisie manuelle$/i }).click();
  2228 |             await c.page.getByLabel(/^numéro du billet/i).fill(number);
  2229 |             await c.page.getByRole('button', { name: /^vérifier le billet$/i }).click();
  2230 |             await expect(c.page.getByRole('heading', { name: new RegExp(`billet ${number}`, 'i') })).toBeVisible();
  2231 |             await expect(c.page.getByText(/^titulaire$/i)).toBeVisible();
  2232 |         },
  2233 |     },
  2234 |     {
  2235 |         id: 'scanner-guichet', titre: 'Scanner — onglet Guichet, devis servi par le serveur', role: 'controleur', needsIds: true,
  2236 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2237 |         ready: async ({ page }) => startScanner(page),
  2238 |         actions: async ({ page }) => {
  2239 |             await openTab(page, /^guichet$/i);
  2240 |             await page.getByRole('button', { name: /^ajouter un billet standard$/i }).click();
  2241 |             await expect(page.getByRole('region', { name: /^total à encaisser$/i })).toBeVisible();
  2242 |             // Lot 8 (T23) : catégorie vendue au guichet seulement, reconnue d'un coup d'œil
  2243 |             const press = page.getByRole('list', { name: /^catégories en vente$/i }).getByRole('listitem').filter({ hasText: 'Carré presse' });
  2244 |             const mention = press.getByText('Sur place uniquement', { exact: true });
  2245 |             await expect(mention).toBeVisible();
  2246 |             expect(await fontSizePx(mention), 'taille de la mention « Sur place uniquement », en pixels').toBeGreaterThanOrEqual(14);
  2247 |             await revealCenter(mention);
  2248 |         },
  2249 |     },
  2250 |     {
  2251 |         id: 'caisse-ouverture', titre: 'Caisse — ouverture (fonds de caisse, PIN obligatoire)', role: 'controleur', needsIds: true,
  2252 |         path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
  2253 |         stubResponses: [{ url: /\/api\/controller\/shifts\/active(\?.*)?$/, method: 'GET', status: 200, body: { success: true, shift: null, expected_cash_in_drawer: null } }],
  2254 |         ready: async ({ page }) => startScanner(page),
  2255 |         actions: async ({ page }) => {
  2256 |             await openTab(page, /^caisse$/i);
  2257 |             await page.getByRole('button', { name: /^ouvrir ma caisse$/i }).click();
  2258 |             const dialog = page.getByRole('dialog', { name: /^ouvrir ma caisse$/i });
  2259 |             await expect(dialog).toBeVisible();
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · anonyme >> recherche-recentes — Recherche instantanée — recherches récentes de l’appareil
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('[data-ev-search]').first()
Expected: visible
Received: hidden
Timeout:  30000ms

Call log:
  - Expect "toBeVisible" locator('[data-ev-search]').first() with timeout 30000ms
  - waiting for locator('[data-ev-search]').first()
    63 × locator resolved to <a href="/explore" data-ev-search="" class="flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm text-muted-foreground transition-colors hover:text-foreground-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-w-0 flex-1">…</a>
       - unexpected value "hidden"

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - 'button "Ville : Sénégal"'
  - 'button "Ville : Sénégal"'
  - button "Rechercher"
  - button "Notifications"
  - link "Se connecter":
    - /url: /login
- main:
  - navigation "Portes d’entrée":
    - list:
      - listitem:
        - link "Événements Concerts, festivals, soirées":
          - /url: /explore
  - region "Catégories":
    - heading "Catégories" [level=2]
    - list:
      - listitem:
        - link "Concerts & Musique 24 sorties":
          - /url: /explore?categorie=CONCERT
      - listitem:
        - link "Festivals 3 sorties":
          - /url: /explore?categorie=FESTIVAL
      - listitem:
        - link "Gastronomie & Tables 1 sortie":
          - /url: /explore?categorie=FOOD
      - listitem:
        - link "Salles & Réceptions 2 sorties":
          - /url: /explore?categorie=SALLE
  - link "Tout explorer":
    - /url: /explore
  - region "Comment ça marche":
    - heading "Comment ça marche" [level=2]
    - list:
      - listitem:
        - paragraph: "Étape 1 : Choisissez votre événement et vos billets"
      - listitem:
        - paragraph: "Étape 2 : Payez par Wave ou Orange Money"
      - listitem:
        - paragraph: "Étape 3 : Présentez votre QR à l’entrée (dans Mes billets)"
  - region "Vous organisez un événement ?":
    - paragraph: Organisateurs
    - heading "Vous organisez un événement ?" [level=2]
    - paragraph: Vendez vos billets avec Event Village.
    - list:
      - listitem: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
      - listitem: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
      - listitem: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
    - link "Vendre mes billets":
      - /url: /partner/register
  - region "Parrainez vos amis":
    - heading "Parrainez vos amis" [level=2]
    - paragraph:
      - text: "Partagez votre lien : vous recevez"
      - strong: 5 %
      - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
      - strong: 12 mois
      - text: ", et"
      - strong: 2 %
      - text: sur ceux des personnes qu’ils invitent.
    - link "Obtenir mon lien":
      - /url: /wallet
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /
  - link "Explorer":
    - /url: /explore
  - link "Billets":
    - /url: /tickets
  - link "Favoris":
    - /url: /profile/favoris
  - link "Portefeuille":
    - /url: /wallet
- contentinfo "Pied de page":
  - heading "Pied de page" [level=2]
  - paragraph: Event Village
  - paragraph: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
  - navigation "Sortir":
    - paragraph: Sortir
    - list:
      - listitem:
        - link "Explorer les événements":
          - /url: /explore
      - listitem:
        - link "Aujourd’hui":
          - /url: /explore?quand=aujourdhui
      - listitem:
        - link "Ce week-end":
          - /url: /explore?quand=weekend
      - listitem:
        - link "Événements gratuits":
          - /url: /explore?gratuit=1
  - navigation "Services":
    - paragraph: Services
    - list:
      - listitem:
        - link "Billetterie":
          - /url: /explore
      - listitem:
        - link "Salles de fête":
          - /url: /halls
      - listitem:
        - link "Restaurants et tables":
          - /url: /tables
  - navigation "Mon compte":
    - paragraph: Mon compte
    - list:
      - listitem:
        - link "Mes billets":
          - /url: /tickets
      - listitem:
        - link "Mes commandes":
          - /url: /orders
      - listitem:
        - link "Notifications":
          - /url: /notifications
      - listitem:
        - link "Mon profil":
          - /url: /profile
  - navigation "Professionnels":
    - paragraph: Professionnels
    - list:
      - listitem:
        - link "Vendre mes billets":
          - /url: /partner/register
      - listitem:
        - link "Proposer ma salle ou mon restaurant":
          - /url: /partner/register
  - navigation "Event Village":
    - paragraph: Event Village
    - list:
      - listitem:
        - link "Aide et contact":
          - /url: /aide
      - listitem:
        - link "Conditions générales":
          - /url: /conditions
      - listitem:
        - link "Confidentialité":
          - /url: /confidentialite
      - listitem:
        - link "Mentions légales":
          - /url: /mentions-legales
  - paragraph: Event Village, 2026. Tous droits réservés.
- alert
```

# Test source

```ts
  1116 |                 () => add(`offline-codes ${ticket} → HTTP ${res.status()} (corps illisible)`),
  1117 |             );
  1118 |         } else if (url.pathname === '/api/tickets' && res.request().method() === 'GET') {
  1119 |             void res.json().then(
  1120 |                 (b: { tickets?: Array<{ id: string; status?: string; offline?: { available?: boolean; reason?: string } | null }> }) => add(
  1121 |                     `GET /api/tickets → HTTP ${res.status()} : ${(b.tickets ?? []).map((t) => `${t.id.slice(0, 8)} ${t.status ?? '?'} hors ligne=${t.offline ? (t.offline.available ? 'oui' : `non (${t.offline.reason ?? '?'})`) : 'inconnu'}`).join(' ; ')}`),
  1122 |                 () => add(`GET /api/tickets → HTTP ${res.status()} (corps illisible)`),
  1123 |             );
  1124 |         }
  1125 |     });
  1126 |     page.on('console', (m) => { if (m.text().startsWith('[hors-ligne]')) add(`console ${m.type()} : ${m.text()}`); });
  1127 | }
  1128 | 
  1129 | async function printOfflineJournal(page: Page, ticketId: string, verdict: string): Promise<void> {
  1130 |     const journal = offlineJournals.get(page);
  1131 |     const downloads = await page.evaluate(() => (window as unknown as { __evOfflineDownloads?: unknown[] }).__evOfflineDownloads ?? null).catch((err: unknown) => `illisible (${err instanceof Error ? err.message.split('\n')[0] : String(err)})`);
  1132 |     const lines = [
  1133 |         `[vignette] ${verdict} · billet ${ticketId} · ${journal ? `${Date.now() - journal.t0} ms depuis le chargement` : 'journal absent'}`,
  1134 |         ...(journal?.lines ?? []).map((l) => `[vignette]   +${l.at} ms ${l.what}`),
  1135 |         `[vignette]   issues des téléchargements (ev:offline-download, ms depuis l'ouverture de la page) : ${JSON.stringify(downloads)}`,
  1136 |     ];
  1137 |     console.log(lines.join('\n'));
  1138 | }
  1139 | 
  1140 | function tabScreen(id: string, titre: string, tab: RegExp): Screen {
  1141 |     return {
  1142 |         id, titre, role: 'organisateur', needsIds: true, path: pilotage('ceSoir'),
  1143 |         actions: async ({ page }) => openTab(page, tab),
  1144 |     };
  1145 | }
  1146 | 
  1147 | /**
  1148 |  * Lot « joie/confettis » : relais de l'opérateur posé avant le chargement de /paiement/<id>, comme le fait la fenêtre de
  1149 |  * paiement avant d'ouvrir la page de suivi (paiement lancé depuis cet onglet).
  1150 |  */
  1151 | /** Pastille de la fête sous le titre « Paiement confirmé » : le rond vert « confirmé », au-dessus du titre, reste visible. */
  1152 | async function expectJoyPillBelowTitle(page: Page): Promise<void> {
  1153 |     const pill = await page.locator('[data-ev-joie-message]').boundingBox();
  1154 |     const title = await page.locator('#payment-status-title').boundingBox();
  1155 |     expect(pill, 'pastille de la fête').not.toBeNull();
  1156 |     expect(title, 'titre « Paiement confirmé »').not.toBeNull();
  1157 |     expect(pill!.y, `pastille (haut ${pill!.y}) sous le titre (bas ${title!.y + title!.height})`).toBeGreaterThanOrEqual(title!.y + title!.height);
  1158 | }
  1159 | 
  1160 | function setJoyRelay(): void {
  1161 |     const m = /^\/paiement\/([0-9a-f-]{36})$/.exec(window.location.pathname);
  1162 |     if (m) window.sessionStorage.setItem(`event-village:paiement:${m[1]}`, JSON.stringify({ operator: 'WAVE', opened: true }));
  1163 | }
  1164 | 
  1165 | export const SCREENS: readonly Screen[] = [
  1166 |     // ── Public ──────────────────────────────────────────────────────────────
  1167 |     {
  1168 |         id: 'accueil', titre: 'Accueil', role: 'anonyme', needsIds: false, path: () => '/',
  1169 |         // Design 1b : rangée « À la une » (choix du Superadmin) ou, sans choix, « Populaires » (ventes récentes du seed,
  1170 |         // spreadPurchases), rendue par le serveur
  1171 |         ready: async ({ page }) => { await expect(page.getByRole('region', { name: /^(à la une|populaires)/i }).getByRole('link').first()).toBeVisible({ timeout: 30_000 }); },
  1172 |     },
  1173 |     { id: 'catalogue', titre: 'Catalogue des événements', role: 'anonyme', needsIds: false, path: () => '/explore' },
  1174 |     // Design 1b (point 5) : Explorer avec filtres (adresse ?quand=&gratuit=&categorie=), puces aria-pressed, pagination
  1175 |     {
  1176 |         id: 'explorer-semaine-gratuits', titre: 'Explorer — filtres « Cette semaine » et « Gratuit »', role: 'anonyme', needsIds: false,
  1177 |         path: () => '/explore?quand=semaine&gratuit=1',
  1178 |         ready: async ({ page }) => { await expect(page.getByRole('button', { name: /^cette semaine$/i })).toHaveAttribute('aria-pressed', 'true', { timeout: 30_000 }); },
  1179 |     },
  1180 |     {
  1181 |         id: 'explorer-concerts', titre: 'Explorer — catégorie « Concerts »', role: 'anonyme', needsIds: false, path: () => '/explore?categorie=CONCERT',
  1182 |         // Lot design 2b (D4) : plus de titre de page ; la rangée de catégories est la preuve d'écran.
  1183 |         ready: async ({ page }) => {
  1184 |             const chip = page.getByRole('group', { name: /^catégorie$/i }).getByRole('button', { name: /concerts/i });
  1185 |             await expect(chip).toHaveAttribute('aria-pressed', 'true', { timeout: 30_000 });
  1186 |         },
  1187 |     },
  1188 |     // ── Design 1d (vitrine) ─────────────────────────────────────────────────
  1189 |     // Lot design 2b (D4) : la rangée n'est plus collante ; capture de la rangée unique « Quand ? » puis catégories
  1190 |     {
  1191 |         id: 'explorer-pastilles-collees', titre: 'Explorer — rangée unique « Quand ? » et catégories', role: 'anonyme', needsIds: false,
  1192 |         path: () => '/explore?categorie=CONCERT',
  1193 |         ready: async ({ page }) => {
  1194 |             const chip = page.getByRole('group', { name: /^catégorie$/i }).getByRole('button', { name: /concerts/i });
  1195 |             await expect(chip).toBeVisible({ timeout: 30_000 });
  1196 |             await expect(chip).toHaveAttribute('aria-pressed', 'true');
  1197 |             await expect(page.getByRole('group', { name: /^date et prix$/i }).getByRole('button', { name: /^quand/i })).toBeVisible();
  1198 |         },
  1199 |     },
  1200 |     // Recherche instantanée : fenêtre ouverte depuis l'en-tête (loupe < lg, champ dès lg — lot design 2c), résultats pendant la saisie
  1201 |     {
  1202 |         id: 'recherche-instantanee', titre: 'Recherche instantanée — résultats pendant la saisie', role: 'anonyme', needsIds: false, path: () => '/',
  1203 |         ready: async ({ page }) => { await expect(page.locator('[data-ev-search]').first()).toBeVisible({ timeout: 30_000 }); },
  1204 |         actions: async ({ page }) => {
  1205 |             await page.locator('[data-ev-search]').first().click();
  1206 |             const dialog = page.getByRole('dialog', { name: /^rechercher un événement$/i });
  1207 |             await expect(dialog).toBeVisible({ timeout: 30_000 });
  1208 |             await dialog.getByRole('searchbox').fill('sabar');
  1209 |             await expect(dialog.getByRole('list', { name: /^résultats$/i }).getByRole('link').first()).toBeVisible({ timeout: 30_000 });
  1210 |         },
  1211 |     },
  1212 |     // Recherches récentes gardées sur l'appareil, avec « Effacer »
  1213 |     {
  1214 |         id: 'recherche-recentes', titre: 'Recherche instantanée — recherches récentes de l’appareil', role: 'anonyme', needsIds: false, path: () => '/',
  1215 |         initStorage: { 'event-village:appareil:recherches': JSON.stringify(['sabar', 'jazz', 'Gorée']) },
> 1216 |         ready: async ({ page }) => { await expect(page.locator('[data-ev-search]').first()).toBeVisible({ timeout: 30_000 }); },
       |                                                                                             ^ Error: expect(locator).toBeVisible() failed
  1217 |         actions: async ({ page }) => {
  1218 |             await page.locator('[data-ev-search]').first().click();
  1219 |             const dialog = page.getByRole('dialog', { name: /^rechercher un événement$/i });
  1220 |             await expect(dialog.getByRole('heading', { name: /^recherches récentes$/i })).toBeVisible({ timeout: 30_000 });
  1221 |             await expect(dialog.getByRole('button', { name: /^effacer$/i })).toBeVisible();
  1222 |         },
  1223 |     },
  1224 |     // Design 1a : en-tête et logo, composants de base, toasts, fenêtre de confirmation, pages spéciales (vitrine ouverte par
  1225 |     // scripts/e2e/start-app.mjs, EV_VITRINE_DESIGN=1 ; données fictives)
  1226 |     {
  1227 |         id: 'design-composants', titre: 'Design 1a — en-tête, composants de base, repères, squelettes et état vide', role: 'anonyme', needsIds: false,
  1228 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
  1229 |         path: () => '/vitrine-design',
  1230 |         ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
  1231 |     },
  1232 |     {
  1233 |         id: 'design-toasts', titre: 'Design 1a — toasts : réussite, action annulable, erreur qui reste avec « Réessayer »', role: 'anonyme', needsIds: false,
  1234 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
  1235 |         path: () => '/vitrine-design',
  1236 |         ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
  1237 |         actions: async ({ page }) => {
  1238 |             await page.getByRole('button', { name: /^montrer les toasts$/i }).click();
  1239 |             await expect(page.getByRole('button', { name: /^réessayer$/i })).toBeVisible();
  1240 |             await expect(page.getByRole('button', { name: /^annuler$/i })).toBeVisible();
  1241 |         },
  1242 |     },
  1243 |     {
  1244 |         id: 'design-confirmation', titre: 'Design 1a — confirmation : le bouton dit l’action et le montant', role: 'anonyme', needsIds: false,
  1245 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
  1246 |         path: () => '/vitrine-design',
  1247 |         ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
  1248 |         actions: async ({ page }) => {
  1249 |             await page.getByRole('button', { name: /^ouvrir la confirmation$/i }).click();
  1250 |             await expect(anyDialog(page, /^rembourser ce billet/i)).toBeVisible();
  1251 |         },
  1252 |     },
  1253 |     {
  1254 |         id: 'design-page-introuvable', titre: 'Design 1a — page introuvable', role: 'anonyme', needsIds: false, path: () => '/events/00000000-0000-4000-8000-00000000d1a0',
  1255 |         // Vrai 404 attendu : la page et sa lecture d'API (comparés par URL, e2e/support/network.ts)
  1256 |         expectStatus: 404,
  1257 |         allowFailures: [/\/events\/00000000-0000-4000-8000-00000000d1a0$/, /\/api\/events\/00000000-0000-4000-8000-00000000d1a0(\?.*)?$/],
  1258 |         ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
  1259 |     },
  1260 |     {
  1261 |         id: 'design-erreur', titre: 'Design 1a — page d’erreur (« Quelque chose s’est mal passé de notre côté. »)', role: 'anonyme', needsIds: false,
  1262 |         path: () => '/vitrine-design?erreur=1',
  1263 |         // Erreur volontaire de la vitrine : message générique de Next et empreinte journalisée par app/error.tsx
  1264 |         // Comparés par URL : la page en erreur (500) et les deux journaux attendus, émis par les morceaux de Next
  1265 |         // (erreur du rendu serveur) et de app/error.tsx (empreinte)
  1266 |         allowFailures: [/\/vitrine-design\?erreur=1$/, /\/_next\/static\/chunks\/(?:app\/error-|\d+-)[0-9a-f]+\.js$/],
  1267 |         ready: async ({ page }) => { await expectHeading(page, /^quelque chose s.est mal passé de notre côté\.$/i); },
  1268 |     },
  1269 |     {
  1270 |         id: 'design-hors-ligne', titre: 'Design 1a — page hors ligne (« Vous n’avez pas de réseau. »)', role: 'anonyme', needsIds: false, path: () => '/hors-ligne',
  1271 |         ready: async ({ page }) => { await expectHeading(page, /^vous n.avez pas de réseau\.$/i); },
  1272 |     },
  1273 |     {
  1274 |         id: 'evenement-publie', titre: 'Page publique — événement publié (ce soir)', role: 'anonyme', needsIds: true, path: (i) => `/events/${ids(i).events.ceSoir.id}`, expectStatus: 200,
  1275 |         // Design 1b (point 6) : fiche préparée par le serveur ; billetterie (îlot) prête quand son titre est affiché
  1276 |         ready: async ({ page }) => { await expect(page.getByRole('heading', { name: /^billetterie$/i }).first()).toBeVisible({ timeout: 30_000 }); },
  1277 |     },
  1278 |     // Design 1b (point 11) : « En cours · se termine vers {heure} », calculé sur le téléphone. « ce soir » commence 45 min
  1279 |     // après la graine, pour 5 h : l'horloge de la page est avancée de 2 h (page.clock), dans sa fenêtre.
  1280 |     {
  1281 |         id: 'fiche-en-cours', titre: 'Fiche — événement en cours (« En cours · se termine vers … »)', role: 'anonyme', needsIds: true,
  1282 |         path: (i) => `/events/${ids(i).events.ceSoir.id}`, expectStatus: 200,
  1283 |         // Décision du 18/11 (erreur d'hydratation n° 418, run 401) : trois chargements de suite, heure du téléphone avancée de
  1284 |         // 2 h (événement en cours) ; toute exception de page est bloquante (contrôles de la capture). Badge calculé une fois la
  1285 |         // page chargée dans le navigateur (useLiveNow), jamais au rendu serveur.
  1286 |         actions: async ({ page }) => {
  1287 |             await page.clock.setFixedTime(new Date(Date.now() + 2 * 3600_000));
  1288 |             for (let passage = 1; passage <= 3; passage++) {
  1289 |                 await page.reload();
  1290 |                 await expect(page.getByText(/en cours · se termine vers \d{2}:\d{2}/i).first(), `badge « En cours », chargement ${passage}/3`).toBeVisible({ timeout: 30_000 });
  1291 |             }
  1292 |         },
  1293 |     },
  1294 |     // Design 1b (point 7) : bandeau de paiement en attente sur la fiche, tant que le serveur bloque un nouvel achat
  1295 |     {
  1296 |         id: 'fiche-paiement-en-attente', titre: 'Fiche — paiement déjà en attente (« Suivre le paiement », « Annuler ce paiement »)', role: 'client', needsIds: true,
  1297 |         path: (i) => `/events/${ids(i).events.publieComplet.id}`, expectStatus: 200,
  1298 |         ready: async ({ page }) => {
  1299 |             await expect(page.getByText(/un paiement est déjà en attente pour cet événement/i).first()).toBeVisible({ timeout: 30_000 });
  1300 |             await expect(page.getByRole('button', { name: /^annuler ce paiement$/i }).first()).toBeVisible();
  1301 |         },
  1302 |     },
  1303 |     {
  1304 |         id: 'evenement-suspendu', titre: 'Page publique — événement suspendu (page neutre, carte B3)', role: 'anonyme', needsIds: true,
  1305 |         path: (i) => `/events/${ids(i).events.suspendu.id}`, expectStatus: 200,
  1306 |         ready: async ({ page }) => { await expect(page.getByText(/n’est plus disponible/i).first()).toBeVisible(); },
  1307 |     },
  1308 |     {
  1309 |         id: 'evenement-annule', titre: 'Page publique — événement annulé (avis public, remboursement)', role: 'anonyme', needsIds: true,
  1310 |         path: (i) => `/events/${ids(i).events.annule.id}`, expectStatus: 200,
  1311 |         ready: async ({ page }) => { await expect(page.getByText(/annulé/i).first()).toBeVisible(); },
  1312 |     },
  1313 |     {
  1314 |         id: 'evenement-termine', titre: 'Page publique — événement terminé (archive)', role: 'anonyme', needsIds: true,
  1315 |         path: (i) => `/events/${ids(i).events.termine.id}`, expectStatus: 200,
  1316 |         ready: async ({ page }) => { await expect(page.getByText(/terminé/i).first()).toBeVisible(); },
```
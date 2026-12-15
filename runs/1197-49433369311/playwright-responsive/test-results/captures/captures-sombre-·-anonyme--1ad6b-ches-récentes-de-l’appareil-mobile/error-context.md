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
  - heading "Accueil" [level=1]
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
  1117 |                 () => add(`offline-codes ${ticket} → HTTP ${res.status()} (corps illisible)`),
  1118 |             );
  1119 |         } else if (url.pathname === '/api/tickets' && res.request().method() === 'GET') {
  1120 |             void res.json().then(
  1121 |                 (b: { tickets?: Array<{ id: string; status?: string; offline?: { available?: boolean; reason?: string } | null }> }) => add(
  1122 |                     `GET /api/tickets → HTTP ${res.status()} : ${(b.tickets ?? []).map((t) => `${t.id.slice(0, 8)} ${t.status ?? '?'} hors ligne=${t.offline ? (t.offline.available ? 'oui' : `non (${t.offline.reason ?? '?'})`) : 'inconnu'}`).join(' ; ')}`),
  1123 |                 () => add(`GET /api/tickets → HTTP ${res.status()} (corps illisible)`),
  1124 |             );
  1125 |         }
  1126 |     });
  1127 |     page.on('console', (m) => { if (m.text().startsWith('[hors-ligne]')) add(`console ${m.type()} : ${m.text()}`); });
  1128 | }
  1129 | 
  1130 | async function printOfflineJournal(page: Page, ticketId: string, verdict: string): Promise<void> {
  1131 |     const journal = offlineJournals.get(page);
  1132 |     const downloads = await page.evaluate(() => (window as unknown as { __evOfflineDownloads?: unknown[] }).__evOfflineDownloads ?? null).catch((err: unknown) => `illisible (${err instanceof Error ? err.message.split('\n')[0] : String(err)})`);
  1133 |     const lines = [
  1134 |         `[vignette] ${verdict} · billet ${ticketId} · ${journal ? `${Date.now() - journal.t0} ms depuis le chargement` : 'journal absent'}`,
  1135 |         ...(journal?.lines ?? []).map((l) => `[vignette]   +${l.at} ms ${l.what}`),
  1136 |         `[vignette]   issues des téléchargements (ev:offline-download, ms depuis l'ouverture de la page) : ${JSON.stringify(downloads)}`,
  1137 |     ];
  1138 |     console.log(lines.join('\n'));
  1139 | }
  1140 | 
  1141 | function tabScreen(id: string, titre: string, tab: RegExp): Screen {
  1142 |     return {
  1143 |         id, titre, role: 'organisateur', needsIds: true, path: pilotage('ceSoir'),
  1144 |         actions: async ({ page }) => openTab(page, tab),
  1145 |     };
  1146 | }
  1147 | 
  1148 | /**
  1149 |  * Lot « joie/confettis » : relais de l'opérateur posé avant le chargement de /paiement/<id>, comme le fait la fenêtre de
  1150 |  * paiement avant d'ouvrir la page de suivi (paiement lancé depuis cet onglet).
  1151 |  */
  1152 | /** Pastille de la fête sous le titre « Paiement confirmé » : le rond vert « confirmé », au-dessus du titre, reste visible. */
  1153 | async function expectJoyPillBelowTitle(page: Page): Promise<void> {
  1154 |     const pill = await page.locator('[data-ev-joie-message]').boundingBox();
  1155 |     const title = await page.locator('#payment-status-title').boundingBox();
  1156 |     expect(pill, 'pastille de la fête').not.toBeNull();
  1157 |     expect(title, 'titre « Paiement confirmé »').not.toBeNull();
  1158 |     expect(pill!.y, `pastille (haut ${pill!.y}) sous le titre (bas ${title!.y + title!.height})`).toBeGreaterThanOrEqual(title!.y + title!.height);
  1159 | }
  1160 | 
  1161 | function setJoyRelay(): void {
  1162 |     const m = /^\/paiement\/([0-9a-f-]{36})$/.exec(window.location.pathname);
  1163 |     if (m) window.sessionStorage.setItem(`event-village:paiement:${m[1]}`, JSON.stringify({ operator: 'WAVE', opened: true }));
  1164 | }
  1165 | 
  1166 | export const SCREENS: readonly Screen[] = [
  1167 |     // ── Public ──────────────────────────────────────────────────────────────
  1168 |     {
  1169 |         id: 'accueil', titre: 'Accueil', role: 'anonyme', needsIds: false, path: () => '/',
  1170 |         // Lot design 2c (nouvelle direction) : l'accueil commence par le héros des mises en avant ou, sans aucune,
  1171 |         // par les portes en cartes-photos — la porte « Événements » est la preuve d'écran stable aux deux cas.
  1172 |         ready: async ({ page }) => { await expect(page.getByRole('navigation', { name: /portes d’entrée/i }).getByRole('link', { name: /événements/i }).first()).toBeVisible({ timeout: 30_000 }); },
  1173 |     },
  1174 |     { id: 'catalogue', titre: 'Catalogue des événements', role: 'anonyme', needsIds: false, path: () => '/explore' },
  1175 |     // Design 1b (point 5) : Explorer avec filtres (adresse ?quand=&gratuit=&categorie=), puces aria-pressed, pagination
  1176 |     {
  1177 |         id: 'explorer-semaine-gratuits', titre: 'Explorer — filtres « Cette semaine » et « Gratuit »', role: 'anonyme', needsIds: false,
  1178 |         path: () => '/explore?quand=semaine&gratuit=1',
  1179 |         ready: async ({ page }) => { await expect(page.getByRole('button', { name: /^cette semaine$/i })).toHaveAttribute('aria-pressed', 'true', { timeout: 30_000 }); },
  1180 |     },
  1181 |     {
  1182 |         id: 'explorer-concerts', titre: 'Explorer — catégorie « Concerts »', role: 'anonyme', needsIds: false, path: () => '/explore?categorie=CONCERT',
  1183 |         // Lot design 2b (D4) : plus de titre de page ; la rangée de catégories est la preuve d'écran.
  1184 |         ready: async ({ page }) => {
  1185 |             const chip = page.getByRole('group', { name: /^catégorie$/i }).getByRole('button', { name: /concerts/i });
  1186 |             await expect(chip).toHaveAttribute('aria-pressed', 'true', { timeout: 30_000 });
  1187 |         },
  1188 |     },
  1189 |     // ── Design 1d (vitrine) ─────────────────────────────────────────────────
  1190 |     // Lot design 2b (D4) : la rangée n'est plus collante ; capture de la rangée unique « Quand ? » puis catégories
  1191 |     {
  1192 |         id: 'explorer-pastilles-collees', titre: 'Explorer — rangée unique « Quand ? » et catégories', role: 'anonyme', needsIds: false,
  1193 |         path: () => '/explore?categorie=CONCERT',
  1194 |         ready: async ({ page }) => {
  1195 |             const chip = page.getByRole('group', { name: /^catégorie$/i }).getByRole('button', { name: /concerts/i });
  1196 |             await expect(chip).toBeVisible({ timeout: 30_000 });
  1197 |             await expect(chip).toHaveAttribute('aria-pressed', 'true');
  1198 |             await expect(page.getByRole('group', { name: /^date et prix$/i }).getByRole('button', { name: /^quand/i })).toBeVisible();
  1199 |         },
  1200 |     },
  1201 |     // Recherche instantanée : fenêtre ouverte depuis l'en-tête (loupe < lg, champ dès lg — lot design 2c), résultats pendant la saisie
  1202 |     {
  1203 |         id: 'recherche-instantanee', titre: 'Recherche instantanée — résultats pendant la saisie', role: 'anonyme', needsIds: false, path: () => '/',
  1204 |         ready: async ({ page }) => { await expect(page.locator('[data-ev-search]').first()).toBeVisible({ timeout: 30_000 }); },
  1205 |         actions: async ({ page }) => {
  1206 |             await page.locator('[data-ev-search]').first().click();
  1207 |             const dialog = page.getByRole('dialog', { name: /^rechercher un événement$/i });
  1208 |             await expect(dialog).toBeVisible({ timeout: 30_000 });
  1209 |             await dialog.getByRole('searchbox').fill('sabar');
  1210 |             await expect(dialog.getByRole('list', { name: /^résultats$/i }).getByRole('link').first()).toBeVisible({ timeout: 30_000 });
  1211 |         },
  1212 |     },
  1213 |     // Recherches récentes gardées sur l'appareil, avec « Effacer »
  1214 |     {
  1215 |         id: 'recherche-recentes', titre: 'Recherche instantanée — recherches récentes de l’appareil', role: 'anonyme', needsIds: false, path: () => '/',
  1216 |         initStorage: { 'event-village:appareil:recherches': JSON.stringify(['sabar', 'jazz', 'Gorée']) },
> 1217 |         ready: async ({ page }) => { await expect(page.locator('[data-ev-search]').first()).toBeVisible({ timeout: 30_000 }); },
       |                                                                                             ^ Error: expect(locator).toBeVisible() failed
  1218 |         actions: async ({ page }) => {
  1219 |             await page.locator('[data-ev-search]').first().click();
  1220 |             const dialog = page.getByRole('dialog', { name: /^rechercher un événement$/i });
  1221 |             await expect(dialog.getByRole('heading', { name: /^recherches récentes$/i })).toBeVisible({ timeout: 30_000 });
  1222 |             await expect(dialog.getByRole('button', { name: /^effacer$/i })).toBeVisible();
  1223 |         },
  1224 |     },
  1225 |     // Design 1a : en-tête et logo, composants de base, toasts, fenêtre de confirmation, pages spéciales (vitrine ouverte par
  1226 |     // scripts/e2e/start-app.mjs, EV_VITRINE_DESIGN=1 ; données fictives)
  1227 |     {
  1228 |         id: 'design-composants', titre: 'Design 1a — en-tête, composants de base, repères, squelettes et état vide', role: 'anonyme', needsIds: false,
  1229 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
  1230 |         path: () => '/vitrine-design',
  1231 |         ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
  1232 |     },
  1233 |     {
  1234 |         id: 'design-toasts', titre: 'Design 1a — toasts : réussite, action annulable, erreur qui reste avec « Réessayer »', role: 'anonyme', needsIds: false,
  1235 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
  1236 |         path: () => '/vitrine-design',
  1237 |         ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
  1238 |         actions: async ({ page }) => {
  1239 |             await page.getByRole('button', { name: /^montrer les toasts$/i }).click();
  1240 |             await expect(page.getByRole('button', { name: /^réessayer$/i })).toBeVisible();
  1241 |             await expect(page.getByRole('button', { name: /^annuler$/i })).toBeVisible();
  1242 |         },
  1243 |     },
  1244 |     {
  1245 |         id: 'design-confirmation', titre: 'Design 1a — confirmation : le bouton dit l’action et le montant', role: 'anonyme', needsIds: false,
  1246 |         allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
  1247 |         path: () => '/vitrine-design',
  1248 |         ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
  1249 |         actions: async ({ page }) => {
  1250 |             await page.getByRole('button', { name: /^ouvrir la confirmation$/i }).click();
  1251 |             await expect(anyDialog(page, /^rembourser ce billet/i)).toBeVisible();
  1252 |         },
  1253 |     },
  1254 |     {
  1255 |         id: 'design-page-introuvable', titre: 'Design 1a — page introuvable', role: 'anonyme', needsIds: false, path: () => '/events/00000000-0000-4000-8000-00000000d1a0',
  1256 |         // Vrai 404 attendu : la page et sa lecture d'API (comparés par URL, e2e/support/network.ts)
  1257 |         expectStatus: 404,
  1258 |         allowFailures: [/\/events\/00000000-0000-4000-8000-00000000d1a0$/, /\/api\/events\/00000000-0000-4000-8000-00000000d1a0(\?.*)?$/],
  1259 |         ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
  1260 |     },
  1261 |     {
  1262 |         id: 'design-erreur', titre: 'Design 1a — page d’erreur (« Quelque chose s’est mal passé de notre côté. »)', role: 'anonyme', needsIds: false,
  1263 |         path: () => '/vitrine-design?erreur=1',
  1264 |         // Erreur volontaire de la vitrine : message générique de Next et empreinte journalisée par app/error.tsx
  1265 |         // Comparés par URL : la page en erreur (500) et les deux journaux attendus, émis par les morceaux de Next
  1266 |         // (erreur du rendu serveur) et de app/error.tsx (empreinte)
  1267 |         allowFailures: [/\/vitrine-design\?erreur=1$/, /\/_next\/static\/chunks\/(?:app\/error-|\d+-)[0-9a-f]+\.js$/],
  1268 |         ready: async ({ page }) => { await expectHeading(page, /^quelque chose s.est mal passé de notre côté\.$/i); },
  1269 |     },
  1270 |     {
  1271 |         id: 'design-hors-ligne', titre: 'Design 1a — page hors ligne (« Vous n’avez pas de réseau. »)', role: 'anonyme', needsIds: false, path: () => '/hors-ligne',
  1272 |         ready: async ({ page }) => { await expectHeading(page, /^vous n.avez pas de réseau\.$/i); },
  1273 |     },
  1274 |     {
  1275 |         id: 'evenement-publie', titre: 'Page publique — événement publié (ce soir)', role: 'anonyme', needsIds: true, path: (i) => `/events/${ids(i).events.ceSoir.id}`, expectStatus: 200,
  1276 |         // Design 1b (point 6) : fiche préparée par le serveur ; billetterie (îlot) prête quand son titre est affiché
  1277 |         ready: async ({ page }) => { await expect(page.getByRole('heading', { name: /^billetterie$/i }).first()).toBeVisible({ timeout: 30_000 }); },
  1278 |     },
  1279 |     // Design 1b (point 11) : « En cours · se termine vers {heure} », calculé sur le téléphone. « ce soir » commence 45 min
  1280 |     // après la graine, pour 5 h : l'horloge de la page est avancée de 2 h (page.clock), dans sa fenêtre.
  1281 |     {
  1282 |         id: 'fiche-en-cours', titre: 'Fiche — événement en cours (« En cours · se termine vers … »)', role: 'anonyme', needsIds: true,
  1283 |         path: (i) => `/events/${ids(i).events.ceSoir.id}`, expectStatus: 200,
  1284 |         // Décision du 18/11 (erreur d'hydratation n° 418, run 401) : trois chargements de suite, heure du téléphone avancée de
  1285 |         // 2 h (événement en cours) ; toute exception de page est bloquante (contrôles de la capture). Badge calculé une fois la
  1286 |         // page chargée dans le navigateur (useLiveNow), jamais au rendu serveur.
  1287 |         actions: async ({ page }) => {
  1288 |             await page.clock.setFixedTime(new Date(Date.now() + 2 * 3600_000));
  1289 |             for (let passage = 1; passage <= 3; passage++) {
  1290 |                 await page.reload();
  1291 |                 await expect(page.getByText(/en cours · se termine vers \d{2}:\d{2}/i).first(), `badge « En cours », chargement ${passage}/3`).toBeVisible({ timeout: 30_000 });
  1292 |             }
  1293 |         },
  1294 |     },
  1295 |     // Design 1b (point 7) : bandeau de paiement en attente sur la fiche, tant que le serveur bloque un nouvel achat
  1296 |     {
  1297 |         id: 'fiche-paiement-en-attente', titre: 'Fiche — paiement déjà en attente (« Suivre le paiement », « Annuler ce paiement »)', role: 'client', needsIds: true,
  1298 |         path: (i) => `/events/${ids(i).events.publieComplet.id}`, expectStatus: 200,
  1299 |         ready: async ({ page }) => {
  1300 |             await expect(page.getByText(/un paiement est déjà en attente pour cet événement/i).first()).toBeVisible({ timeout: 30_000 });
  1301 |             await expect(page.getByRole('button', { name: /^annuler ce paiement$/i }).first()).toBeVisible();
  1302 |         },
  1303 |     },
  1304 |     {
  1305 |         id: 'evenement-suspendu', titre: 'Page publique — événement suspendu (page neutre, carte B3)', role: 'anonyme', needsIds: true,
  1306 |         path: (i) => `/events/${ids(i).events.suspendu.id}`, expectStatus: 200,
  1307 |         ready: async ({ page }) => { await expect(page.getByText(/n’est plus disponible/i).first()).toBeVisible(); },
  1308 |     },
  1309 |     {
  1310 |         id: 'evenement-annule', titre: 'Page publique — événement annulé (avis public, remboursement)', role: 'anonyme', needsIds: true,
  1311 |         path: (i) => `/events/${ids(i).events.annule.id}`, expectStatus: 200,
  1312 |         ready: async ({ page }) => { await expect(page.getByText(/annulé/i).first()).toBeVisible(); },
  1313 |     },
  1314 |     {
  1315 |         id: 'evenement-termine', titre: 'Page publique — événement terminé (archive)', role: 'anonyme', needsIds: true,
  1316 |         path: (i) => `/events/${ids(i).events.termine.id}`, expectStatus: 200,
  1317 |         ready: async ({ page }) => { await expect(page.getByText(/terminé/i).first()).toBeVisible(); },
```
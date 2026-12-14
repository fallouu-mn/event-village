# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · anonyme >> hors-ligne — Indicateur « Hors ligne » (catalogue ouvert, connexion coupée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/hors ligne/i).first()
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText(/hors ligne/i).first() with timeout 20000ms
  - waiting for getByText(/hors ligne/i).first()

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Notifications"
  - 'button "Mode d''affichage : passer en mode sombre"'
  - link "Se connecter":
    - /url: /login
- main:
  - region "Recherche et filtres":
    - text: Rechercher un événement
    - searchbox "Rechercher un événement"
    - button "Filtres"
    - group "Date et prix":
      - button "Quand ?"
    - group "Catégorie":
      - button "Toutes" [pressed]
      - button "Concerts & Musique"
      - button "Festivals"
      - button "Gastronomie & Tables"
      - button "Salles & Réceptions"
    - link "Prestataires":
      - /url: /explore/prestataires
  - region "Liste des événements":
    - heading "12 événements" [level=2]
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/3a6d0583-ed1d-465a-b44f-2dc390e34be1
          - paragraph: lun. 14 déc. · 13:30
          - paragraph: Commence dans 42 min
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Concert des Lumières de Gorée"'
          - paragraph: Concerts & Musique
          - heading "Concert des Lumières de Gorée" [level=3]:
            - link "Concert des Lumières de Gorée":
              - /url: /events/42fcdd37-b2e2-457d-a32e-3cc4ec9d99cf
          - paragraph: mar. 15 déc. · 08:45
          - paragraph: Commence dans 19 h 57 min
          - paragraph: Gorée
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du slam de Kaolack"'
          - paragraph: Concerts & Musique
          - heading "Nuit du slam de Kaolack" [level=3]:
            - link "Nuit du slam de Kaolack":
              - /url: /events/3b636889-82be-43f0-beeb-a1a457545139
          - paragraph: mar. 15 déc. · 21:00
          - paragraph: Commence dans 1 j 8 h
          - paragraph: Kaolack
          - text: Dernières places
          - paragraph: Dès 3 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Marché gourmand de la Petite-Côte"'
          - paragraph: Gastronomie & Tables
          - heading "Marché gourmand de la Petite-Côte" [level=3]:
            - link "Marché gourmand de la Petite-Côte":
              - /url: /events/76e33576-d854-4b5b-a29e-9096de59f772
          - paragraph: sam. 19 déc. · 10:00
          - paragraph: Commence dans 4 j 21 h
          - paragraph: Mbour
          - paragraph: Dès 1 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Dîner-spectacle au bord du Saloum" [level=3]:
            - link "Dîner-spectacle au bord du Saloum":
              - /url: /events/ef0aa638-fbd2-4b26-9e24-ff20acbf7966
          - paragraph: mar. 22 déc. · 20:00
          - paragraph: Foundiougne
          - paragraph: Dès 25 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival Jazz sur le Fleuve"'
          - paragraph: Festivals
          - heading "Festival Jazz sur le Fleuve" [level=3]:
            - link "Festival Jazz sur le Fleuve":
              - /url: /events/49b2bbcf-4e78-4c16-9678-fb4d64f2464b
          - paragraph: sam. 26 déc. · 18:00
          - paragraph: Saint-Louis
          - paragraph: Dès 7 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée Kora & Lumières"'
          - paragraph: Concerts & Musique
          - heading "Soirée Kora & Lumières" [level=3]:
            - link "Soirée Kora & Lumières":
              - /url: /events/7392218b-92c5-43a0-a9ef-6881d4d444ae
          - paragraph: jeu. 31 déc. · 20:30
          - paragraph: Dakar
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : TEST Spectacle B (publié, à venir)"'
          - paragraph: Concerts & Musique
          - heading "TEST Spectacle B (publié, à venir)" [level=3]:
            - link "TEST Spectacle B (publié, à venir)":
              - /url: /events/12b632d8-405f-4111-9e6b-33156d96fe01
          - paragraph: dim. 3 janv. · 20:00
          - paragraph: Dakar
          - paragraph: Dès 4 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Gala des entrepreneurs du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Gala des entrepreneurs du Saloum" [level=3]:
            - link "Gala des entrepreneurs du Saloum":
              - /url: /events/da95f569-fe18-4650-b4ec-2d015242ec05
          - paragraph: lun. 4 janv. · 19:30
          - paragraph: Kaolack
          - paragraph: Dès 10 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival des rythmes de Casamance"'
          - paragraph: Festivals
          - heading "Festival des rythmes de Casamance" [level=3]:
            - link "Festival des rythmes de Casamance":
              - /url: /events/be958a3e-3dce-4de1-98b6-d5df23d7f79f
          - paragraph: sam. 9 janv. · 17:00
          - paragraph: Ziguinchor
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Carnaval des enfants de Saly"'
          - paragraph: Festivals
          - heading "Carnaval des enfants de Saly" [level=3]:
            - link "Carnaval des enfants de Saly":
              - /url: /events/9da506ef-8df1-40a6-9d4b-43fa85cbb7e5
          - paragraph: mer. 13 janv. · 15:00
          - paragraph: Saly
          - paragraph: Dès 2 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : TEST Concert A (publié, à venir)"'
          - paragraph: Concerts & Musique
          - heading "TEST Concert A (publié, à venir)" [level=3]:
            - link "TEST Concert A (publié, à venir)":
              - /url: /events/7fca4fc1-d535-414d-ab0c-b399dfd62087
          - paragraph: mer. 13 janv. · 20:00
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
  - button "Carte"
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
  1250 |     {
  1251 |         id: 'design-page-introuvable', titre: 'Design 1a — page introuvable', role: 'anonyme', needsIds: false, path: () => '/events/00000000-0000-4000-8000-00000000d1a0',
  1252 |         // Vrai 404 attendu : la page et sa lecture d'API (comparés par URL, e2e/support/network.ts)
  1253 |         expectStatus: 404,
  1254 |         allowFailures: [/\/events\/00000000-0000-4000-8000-00000000d1a0$/, /\/api\/events\/00000000-0000-4000-8000-00000000d1a0(\?.*)?$/],
  1255 |         ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
  1256 |     },
  1257 |     {
  1258 |         id: 'design-erreur', titre: 'Design 1a — page d’erreur (« Quelque chose s’est mal passé de notre côté. »)', role: 'anonyme', needsIds: false,
  1259 |         path: () => '/vitrine-design?erreur=1',
  1260 |         // Erreur volontaire de la vitrine : message générique de Next et empreinte journalisée par app/error.tsx
  1261 |         // Comparés par URL : la page en erreur (500) et les deux journaux attendus, émis par les morceaux de Next
  1262 |         // (erreur du rendu serveur) et de app/error.tsx (empreinte)
  1263 |         allowFailures: [/\/vitrine-design\?erreur=1$/, /\/_next\/static\/chunks\/(?:app\/error-|\d+-)[0-9a-f]+\.js$/],
  1264 |         ready: async ({ page }) => { await expectHeading(page, /^quelque chose s.est mal passé de notre côté\.$/i); },
  1265 |     },
  1266 |     {
  1267 |         id: 'design-hors-ligne', titre: 'Design 1a — page hors ligne (« Vous n’avez pas de réseau. »)', role: 'anonyme', needsIds: false, path: () => '/hors-ligne',
  1268 |         ready: async ({ page }) => { await expectHeading(page, /^vous n.avez pas de réseau\.$/i); },
  1269 |     },
  1270 |     {
  1271 |         id: 'evenement-publie', titre: 'Page publique — événement publié (ce soir)', role: 'anonyme', needsIds: true, path: (i) => `/events/${ids(i).events.ceSoir.id}`, expectStatus: 200,
  1272 |         // Design 1b (point 6) : fiche préparée par le serveur ; billetterie (îlot) prête quand son titre est affiché
  1273 |         ready: async ({ page }) => { await expect(page.getByRole('heading', { name: /^billetterie$/i }).first()).toBeVisible({ timeout: 30_000 }); },
  1274 |     },
  1275 |     // Design 1b (point 11) : « En cours · se termine vers {heure} », calculé sur le téléphone. « ce soir » commence 45 min
  1276 |     // après la graine, pour 5 h : l'horloge de la page est avancée de 2 h (page.clock), dans sa fenêtre.
  1277 |     {
  1278 |         id: 'fiche-en-cours', titre: 'Fiche — événement en cours (« En cours · se termine vers … »)', role: 'anonyme', needsIds: true,
  1279 |         path: (i) => `/events/${ids(i).events.ceSoir.id}`, expectStatus: 200,
  1280 |         // Décision du 18/11 (erreur d'hydratation n° 418, run 401) : trois chargements de suite, heure du téléphone avancée de
  1281 |         // 2 h (événement en cours) ; toute exception de page est bloquante (contrôles de la capture). Badge calculé une fois la
  1282 |         // page chargée dans le navigateur (useLiveNow), jamais au rendu serveur.
  1283 |         actions: async ({ page }) => {
  1284 |             await page.clock.setFixedTime(new Date(Date.now() + 2 * 3600_000));
  1285 |             for (let passage = 1; passage <= 3; passage++) {
  1286 |                 await page.reload();
  1287 |                 await expect(page.getByText(/en cours · se termine vers \d{2}:\d{2}/i).first(), `badge « En cours », chargement ${passage}/3`).toBeVisible({ timeout: 30_000 });
  1288 |             }
  1289 |         },
  1290 |     },
  1291 |     // Design 1b (point 7) : bandeau de paiement en attente sur la fiche, tant que le serveur bloque un nouvel achat
  1292 |     {
  1293 |         id: 'fiche-paiement-en-attente', titre: 'Fiche — paiement déjà en attente (« Suivre le paiement », « Annuler ce paiement »)', role: 'client', needsIds: true,
  1294 |         path: (i) => `/events/${ids(i).events.publieComplet.id}`, expectStatus: 200,
  1295 |         ready: async ({ page }) => {
  1296 |             await expect(page.getByText(/un paiement est déjà en attente pour cet événement/i).first()).toBeVisible({ timeout: 30_000 });
  1297 |             await expect(page.getByRole('button', { name: /^annuler ce paiement$/i }).first()).toBeVisible();
  1298 |         },
  1299 |     },
  1300 |     {
  1301 |         id: 'evenement-suspendu', titre: 'Page publique — événement suspendu (page neutre, carte B3)', role: 'anonyme', needsIds: true,
  1302 |         path: (i) => `/events/${ids(i).events.suspendu.id}`, expectStatus: 200,
  1303 |         ready: async ({ page }) => { await expect(page.getByText(/n’est plus disponible/i).first()).toBeVisible(); },
  1304 |     },
  1305 |     {
  1306 |         id: 'evenement-annule', titre: 'Page publique — événement annulé (avis public, remboursement)', role: 'anonyme', needsIds: true,
  1307 |         path: (i) => `/events/${ids(i).events.annule.id}`, expectStatus: 200,
  1308 |         ready: async ({ page }) => { await expect(page.getByText(/annulé/i).first()).toBeVisible(); },
  1309 |     },
  1310 |     {
  1311 |         id: 'evenement-termine', titre: 'Page publique — événement terminé (archive)', role: 'anonyme', needsIds: true,
  1312 |         path: (i) => `/events/${ids(i).events.termine.id}`, expectStatus: 200,
  1313 |         ready: async ({ page }) => { await expect(page.getByText(/terminé/i).first()).toBeVisible(); },
  1314 |     },
  1315 |     {
  1316 |         id: 'evenement-non-public', titre: 'URL d’un brouillon : page introuvable propre', role: 'anonyme', needsIds: true,
  1317 |         path: (i) => `/events/${ids(i).events.brouillon.id}`,
  1318 |         expectStatus: 404, allowFailures: EVENT_404_FAILURES,
  1319 |         ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
  1320 |     },
  1321 |     {
  1322 |         id: 'evenement-introuvable', titre: 'URL d’un événement inconnu : vrai 404, page introuvable propre', role: 'anonyme', needsIds: false,
  1323 |         path: () => `/events/${UNKNOWN_EVENT_ID}`, expectStatus: 404, allowFailures: EVENT_404_FAILURES,
  1324 |         ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
  1325 |     },
  1326 |     {
  1327 |         id: 'evenement-identifiant-invalide', titre: 'URL d’un identifiant qui n’est pas un UUID : vrai 404', role: 'anonyme', needsIds: false,
  1328 |         path: () => `/events/${NOT_AN_EVENT_ID}`, views: ['mobile-clair'], expectStatus: 404,
  1329 |         allowFailures: [new RegExp(`/api/events/${NOT_AN_EVENT_ID}(\\?.*)?$`), new RegExp(`/events/${NOT_AN_EVENT_ID}$`)],
  1330 |         ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
  1331 |     },
  1332 |     {
  1333 |         id: 'fiche-barre-achat', titre: 'Fiche d’un événement — barre d’achat fixe, panier non vide, page défilée', role: 'client', needsIds: true,
  1334 |         path: (i) => `/events/${ids(i).events.ceSoir.id}`, views: MOBILE_VIEWS,
  1335 |         actions: async ({ page }) => {
  1336 |             await page.getByRole('button', { name: /^ajouter un billet standard/i }).click();
  1337 |             await expectBuyBarAnchored(page, 'fiche de « ce soir »'); // finit à mi-page : c'est l'état capturé
  1338 |         },
  1339 |     },
  1340 |     {
  1341 |         id: 'accueil-acces-refuse', titre: 'Accueil après un accès refusé (message de la redirection)', role: 'client', needsIds: true,
  1342 |         path: () => '/?error=unauthorized_admin',
  1343 |         ready: async ({ page }) => { await expect(page.getByRole('alert').filter({ hasText: 'Cet espace est réservé aux administrateurs.' })).toBeVisible(); },
  1344 |     },
  1345 |     {
  1346 |         id: 'hors-ligne', titre: 'Indicateur « Hors ligne » (catalogue ouvert, connexion coupée)', role: 'anonyme', needsIds: false, path: () => '/explore',
  1347 |         actions: async ({ page, context, guard }) => {
  1348 |             guard.freeze();
  1349 |             await context.setOffline(true);
> 1350 |             await expect(page.getByText(/hors ligne/i).first()).toBeVisible({ timeout: 20_000 });
       |                                                                 ^ Error: expect(locator).toBeVisible() failed
  1351 |         },
  1352 |     },
  1353 |     // ── Authentification (lot 6, 6.0 e) ─────────────────────────────────────
  1354 |     {
  1355 |         id: 'connexion', titre: 'Connexion (système de design)', role: 'anonyme', needsIds: false, path: () => '/login',
  1356 |         ready: async ({ page }) => {
  1357 |             await expectHeading(page, /^connexion$/i);
  1358 |             await expect(page.getByRole('button', { name: /^se connecter$/i })).toBeVisible();
  1359 |         },
  1360 |     },
  1361 |     {
  1362 |         id: 'inscription', titre: 'Inscription (système de design)', role: 'anonyme', needsIds: false, path: () => '/register',
  1363 |         ready: async ({ page }) => { await expectHeading(page, /^créer un compte$/i); },
  1364 |     },
  1365 |     {
  1366 |         id: 'mot-de-passe-oublie', titre: 'Mot de passe oublié (système de design)', role: 'anonyme', needsIds: false, path: () => '/forgot-password',
  1367 |         ready: async ({ page }) => { await expectHeading(page, /^mot de passe oublié$/i); },
  1368 |     },
  1369 |     // ── Client ──────────────────────────────────────────────────────────────
  1370 |     {
  1371 |         id: 'mes-billets', titre: 'Mes billets (QR masqué)', role: 'client', needsIds: true, path: () => '/tickets?tab=a-venir', // A10 : sans onglet, « Reçus » d'office (transfert entrant du seed)
  1372 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  1373 |         // Design 1b (point 8) : portefeuille, cartes de billet à la couleur de la catégorie
  1374 |         ready: async ({ page }) => { await expect(page.locator('article[aria-label^="Billet pour"]').first()).toBeVisible({ timeout: 30_000 }); },
  1375 |     },
  1376 |     // Design 1b (point 8) : QR en grand, fond blanc (la luminosité du téléphone ne se règle pas depuis le web)
  1377 |     {
  1378 |         id: 'mes-billets-qr-grand', titre: 'Mes billets — QR en grand sur fond blanc', role: 'client', needsIds: true, path: () => '/tickets?tab=a-venir',
  1379 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  1380 |         ready: async ({ page }) => { await expect(page.locator('article[aria-label^="Billet pour"]').first()).toBeVisible({ timeout: 30_000 }); },
  1381 |         actions: async ({ page }) => {
  1382 |             await page.getByRole('button', { name: 'Agrandir le QR code en plein écran' }).first().click();
  1383 |             await expect(page.getByRole('dialog').first()).toBeVisible({ timeout: 15_000 });
  1384 |         },
  1385 |     },
  1386 |     // Design 1b (point 8) : fête après l'achat (?fete=1 : billet gratuit réservé, paiement vu depuis la fiche). Lot « joie/
  1387 |     // confettis » (modification signalée) : explosion de joie commune, message « C’est réservé ! » annoncé par sa propre zone
  1388 |     // status (plus par un toast) ; minuteries étirées pour que le message tienne pendant les contrôles.
  1389 |     {
  1390 |         id: 'mes-billets-fete', titre: 'Mes billets — après l’achat (« C’est réservé ! »)', role: 'client', needsIds: true, path: () => '/tickets?tab=a-venir&fete=1',
  1391 |         slowTimers: { minDelayMs: 2000, factor: 100 },
  1392 |         masks: (page) => [page.getByRole('img', { name: /QR/i })],
  1393 |         ready: async ({ page }) => { await expect(page.locator('[data-ev-joie-message]')).toHaveText('C’est réservé !', { timeout: 30_000 }); },
  1394 |     },
  1395 |     {
  1396 |         id: 'mes-billets-recus', titre: 'Mes billets — onglet « Billets reçus » (transfert entrant à accepter)', role: 'client', needsIds: true,
  1397 |         path: () => '/tickets?tab=recus',
  1398 |         ready: async ({ page }) => {
  1399 |             await expect(page.getByRole('tab', { name: /^billets reçus/i })).toHaveAttribute('aria-selected', 'true'); // lot UX-A : onglet « Billets reçus »
  1400 |             await expect(page.getByRole('button', { name: /^accepter le billet$/i }).first()).toBeVisible();
  1401 |         },
  1402 |     },
  1403 |     {
  1404 |         id: 'preferences-push-active', titre: 'Préférences de notification — push activé sur l’appareil (abonnement simulé)', role: 'client', needsIds: true,
  1405 |         path: () => '/profile/notifications', fakePush: 'granted',
  1406 |         ready: async ({ page }) => {
  1407 |             await preferencesReady(page, /^désactivées$/i);
  1408 |             await expectNoPermissionPrompt(page);
  1409 |         },
  1410 |         actions: async ({ page }) => {
  1411 |             const registered = page.waitForResponse((r) => new URL(r.url()).pathname === '/api/push/subscriptions' && r.request().method() === 'POST');
  1412 |             await page.getByRole('button', { name: /^activer les notifications$/i }).click();
  1413 |             const res = await registered;
  1414 |             // Corps lu seulement en cas d'échec, pour l'afficher (run 65 : lecture bloquée sur une réponse 200).
  1415 |             if (res.status() !== 200) {
  1416 |                 throw new Error(`inscription de l’appareil par POST /api/push/subscriptions : HTTP ${res.status()} ${await res.text()}`);
  1417 |             }
  1418 |             await expect(page.getByText(/^activées sur cet appareil$/i)).toBeVisible();
  1419 |             await expect(page.getByRole('button', { name: /^envoyer une notification d.essai$/i })).toBeVisible();
  1420 |             const counters = await fakePushCounters(page);
  1421 |             expect(counters.requestPermissionCalls, 'une seule demande d’autorisation, au clic').toBe(1);
  1422 |             expect(counters.subscribeCalls, 'un seul abonnement').toBe(1);
  1423 |         },
  1424 |     },
  1425 |     {
  1426 |         id: 'preferences-push-refuse', titre: 'Préférences de notification — push refusé dans le navigateur', role: 'client', needsIds: true,
  1427 |         path: () => '/profile/notifications', fakePush: 'denied',
  1428 |         ready: async ({ page }) => {
  1429 |             await preferencesReady(page, /^refusées dans le navigateur$/i);
  1430 |             await expect(page.getByRole('button', { name: /^activer les notifications$/i })).toHaveCount(0);
  1431 |             await expectNoPermissionPrompt(page);
  1432 |         },
  1433 |     },
  1434 |     {
  1435 |         id: 'preferences-push-non-pris-en-charge', titre: 'Préférences de notification — push non pris en charge par le navigateur', role: 'client', needsIds: true,
  1436 |         path: () => '/profile/notifications', fakePush: 'unsupported',
  1437 |         ready: async ({ page }) => {
  1438 |             await preferencesReady(page, /^non prises en charge par ce navigateur$/i);
  1439 |             await expect(page.getByRole('button', { name: /^activer les notifications$/i })).toHaveCount(0);
  1440 |         },
  1441 |     },
  1442 |     {
  1443 |         id: 'cloche-ouverte', titre: 'Cloche ouverte (non lues d’abord, Tout marquer comme lu)', role: 'client', needsIds: true, path: () => '/tickets',
  1444 |         actions: async ({ page }) => {
  1445 |             await page.getByRole('button', { name: /^notifications/i }).filter({ visible: true }).first().click();
  1446 |             // Design 1e (modification signalée) : le panneau est une fenêtre modale qui glisse (rôle dialog), plus une région
  1447 |             const panel = page.getByRole('dialog', { name: /^notifications$/i });
  1448 |             await expect(panel).toBeVisible();
  1449 |             await expect(panel.getByRole('listitem').first()).toBeVisible();
  1450 |         },
```
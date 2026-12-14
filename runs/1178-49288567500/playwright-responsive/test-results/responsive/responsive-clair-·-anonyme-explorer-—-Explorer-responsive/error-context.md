# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> explorer — Explorer
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { level: 1 }).first()
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { level: 1 }).first() with timeout 30000ms
  - waiting for getByRole('heading', { level: 1 }).first()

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
    - heading "12 sur 27 événements" [level=2]
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours a8b8ba74"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours a8b8ba74" [level=3]:
            - link "Soirée en cours a8b8ba74":
              - /url: /events/02657fdd-36d8-48e3-b6aa-deaa4192d9c2
          - paragraph: lun. 14 déc. · 12:27
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 7e894929"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 7e894929" [level=3]:
            - link "Soirée en cours 7e894929":
              - /url: /events/6d689312-ccf1-4766-9269-7ee6ac9845b4
          - paragraph: lun. 14 déc. · 12:27
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 33c8fa98"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 33c8fa98" [level=3]:
            - link "Soirée en cours 33c8fa98":
              - /url: /events/fa85f8be-8db8-4f95-8825-6791e366b63c
          - paragraph: lun. 14 déc. · 12:27
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/ea7e007f-f780-4aca-a89c-07d21d1505eb
          - paragraph: lun. 14 déc. · 13:30
          - paragraph: Commence dans 35 min
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit des tables f7b151"'
          - paragraph: Concerts & Musique
          - heading "Nuit des tables f7b151" [level=3]:
            - link "Nuit des tables f7b151":
              - /url: /events/9a2a47be-ec3f-465d-8784-42ab95ada87a
          - paragraph: lun. 14 déc. · 13:51
          - paragraph: Commence dans 56 min
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Concert des Lumières de Gorée"'
          - paragraph: Concerts & Musique
          - heading "Concert des Lumières de Gorée" [level=3]:
            - link "Concert des Lumières de Gorée":
              - /url: /events/dd15304c-8c2b-48de-8482-86a3bafbec7e
          - paragraph: mar. 15 déc. · 08:45
          - paragraph: Commence dans 19 h 50 min
          - paragraph: Gorée
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Combat de la barre B 9b0186"'
          - paragraph: Concerts & Musique
          - heading "Combat de la barre B 9b0186" [level=3]:
            - link "Combat de la barre B 9b0186":
              - /url: /events/15a2b568-0304-4bf8-a92c-bffeeeb861aa
          - paragraph: mar. 15 déc. · 14:47
          - paragraph: Commence dans 1 j 1 h
          - paragraph: Dakar
          - paragraph: Dès 15 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Combat de la barre A 9b0186"'
          - paragraph: Concerts & Musique
          - heading "Combat de la barre A 9b0186" [level=3]:
            - link "Combat de la barre A 9b0186":
              - /url: /events/aa931635-a2ec-4858-b902-847f304a7dbb
          - paragraph: mar. 15 déc. · 14:47
          - paragraph: Commence dans 1 j 1 h
          - paragraph: Dakar
          - paragraph: Dès 15 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Combat de la barre C 9b0186"'
          - paragraph: Concerts & Musique
          - heading "Combat de la barre C 9b0186" [level=3]:
            - link "Combat de la barre C 9b0186":
              - /url: /events/b9d67d25-d307-40f3-ba28-0d58f1604e88
          - paragraph: mar. 15 déc. · 14:47
          - paragraph: Commence dans 1 j 1 h
          - paragraph: Dakar
          - paragraph: Dès 15 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Brunch des tables d1912d"'
          - paragraph: Concerts & Musique
          - heading "Brunch des tables d1912d" [level=3]:
            - link "Brunch des tables d1912d":
              - /url: /events/2fc5e4f8-c5f4-4ef3-93ba-cc75cfd3211a
          - paragraph: mar. 15 déc. · 14:51
          - paragraph: Commence dans 1 j 1 h
          - paragraph: Dakar
          - paragraph: Dès 3 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée des tables d1912d"'
          - paragraph: Concerts & Musique
          - heading "Soirée des tables d1912d" [level=3]:
            - link "Soirée des tables d1912d":
              - /url: /events/ef013e91-e992-4b32-aea0-77ecabdb44d3
          - paragraph: mar. 15 déc. · 14:51
          - paragraph: Commence dans 1 j 1 h
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du slam de Kaolack"'
          - paragraph: Concerts & Musique
          - heading "Nuit du slam de Kaolack" [level=3]:
            - link "Nuit du slam de Kaolack":
              - /url: /events/a9b72a9a-45c4-47dd-a285-82b3cb4c0a88
          - paragraph: mar. 15 déc. · 21:00
          - paragraph: Commence dans 1 j 8 h
          - paragraph: Kaolack
          - text: Dernières places
          - paragraph: Dès 3 000 F CFA
    - link "Voir plus d’événements":
      - /url: /explore?page=2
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
  5   |  * Une page, un thème : un test. La page est rechargée à chaque largeur (320, 360, 390, 768, 1024, 1440 px ; le scanner
  6   |  * aussi en paysage), pour que tout ce qui se décide au chargement suive la largeur. En clair : toutes les largeurs ; en
  7   |  * sombre : les largeurs capturées (360, 768, 1440) et le paysage. Les contrôles sont bloquants à chaque largeur contrôlée.
  8   |  *
  9   |  * Captures (JPEG, échelle 1, fenêtre visible) : .e2e-captures/captures-responsive/<page>__<largeur>__<thème>.jpg ;
  10  |  * résultats : .e2e-captures/responsive/<page>__<thème>.json, résumés par scripts/e2e/responsive-resume.mjs
  11  |  * (responsive.tsv et responsive.txt, publiés sur ci-results).
  12  |  *
  13  |  * Lot 10b, généralisé au lot 11b : pages des salles de fête et des tables (`services` dans responsive-pages.ts) contrôlées
  14  |  * interrupteurs features.halls_enabled et features.tables_enabled ouverts. Chaque test prend d'abord le verrou de la phase
  15  |  * (fixture servicesLock, e2e/support/services-switch.ts) : groupe « services » pour ces pages, « autres » pour toutes les
  16  |  * autres ; jamais les deux groupes à la fois, les interrupteurs sont remis à leur valeur d'origine dès que le dernier test
  17  |  * des services en cours est fini. L'attente du verrou est ajoutée au délai du test et notée dans le résultat.
  18  |  */
  19  | import fs from 'node:fs';
  20  | import path from 'node:path';
  21  | import type { Page } from '@playwright/test';
  22  | import { test, expect, type CaptureRole, type ThemeKey } from './support/fixtures';
  23  | import { formatProbe, installHydrationProbe, readProbe, watchHydration } from './support/hydration';
  24  | import { readDemoIds, E2E_OUTPUT_DIR, type DemoIds } from './support/demo-ids';
  25  | import { fakeScanMode, installFakeCamera } from './support/fake-camera';
  26  | import {
  27  |     PHONE_MAX_WIDTH, RESPONSIVE_CAPTURE_WIDTHS, RESPONSIVE_LANDSCAPE, RESPONSIVE_PAGES, RESPONSIVE_WIDTHS, type ResponsivePage,
  28  | } from './support/responsive-pages';
  29  | import { runResponsiveChecks } from './support/responsive-checks';
  30  | import { keepHomeOutOfServicesWindow } from './support/services-switch';
  31  | import { readTheme, themeProblem } from './support/theme-check';
  32  | 
  33  | const RESULTS = path.join(E2E_OUTPUT_DIR, 'responsive');
  34  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  35  | 
  36  | const THEMES: ReadonlyArray<{ key: ThemeKey; colorScheme: 'light' | 'dark' }> = [
  37  |     { key: 'clair', colorScheme: 'light' },
  38  |     { key: 'sombre', colorScheme: 'dark' },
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
> 105 |                             else await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
      |                                                                                                ^ Error: expect(locator).toBeVisible() failed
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
  139 |                     expect(blocking, `contrôles responsive de ${p.id} (${theme.key})`).toEqual([]);
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-client.responsive.spec.ts >> pouce client · clair · client >> points 1 et 2 — Mes billets : QR d’abord, « Transférer » et « Plus » ; « À venir » et « Passés »
- Location: e2e/pouce-client.responsive.spec.ts:75:13

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('article', { name: /^Billet pour / }).first().getByRole('button', { name: /^Plus\s*: / }).visible().first()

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
            - link "Event Village, accueil" [ref=e17] [cursor=pointer]:
              - /url: /
              - generic [ref=e18]: Event Village
          - generic [ref=e21]:
            - button "Ouvrir la recherche" [ref=e22] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode sombre" [ref=e27] [cursor=pointer]':
              - generic [ref=e28]: "Mode d'affichage :"
              - generic [ref=e29]: passer en mode sombre
            - button "Notifications, 13 non lues" [ref=e36] [cursor=pointer]:
              - generic [aria-hidden] [ref=e40]: "13"
            - link "Mon profil (Fatou Mbaye)" [ref=e41] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e42]: FM
      - main [ref=e44]:
        - generic [ref=e46]:
          - generic [ref=e48]:
            - generic [ref=e49]:
              - heading "Mes billets" [level=1] [ref=e50]
              - paragraph [ref=e51]: "Présentez le QR à l’entrée : il se renouvelle tout seul."
            - generic [ref=e52]:
              - link "Mes billets sans réseau" [ref=e53] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e61] [cursor=pointer]
              - link "Réserver un billet" [ref=e68] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e75]:
            - tab "À venir , 3" [ref=e76] [cursor=pointer]:
              - generic [ref=e77]: À venir
              - generic [ref=e78]:
                - generic [ref=e79]: ","
                - text: "3"
            - tab "Passés , 3" [ref=e80] [cursor=pointer]:
              - generic [ref=e81]: Passés
              - generic [ref=e82]:
                - generic [ref=e83]: ","
                - text: "3"
            - tab "Billets reçus , 1" [selected] [ref=e84] [cursor=pointer]:
              - generic [ref=e85]: Billets reçus
              - generic [ref=e86]:
                - generic [ref=e87]: ","
                - text: "1"
          - tabpanel "Billets reçus , 1" [ref=e88]:
            - list [ref=e90]:
              - listitem [ref=e91]:
                - article [ref=e92]:
                  - generic [ref=e97]:
                    - heading "Festival Jazz sur le Fleuve" [level=3] [ref=e98]
                    - paragraph [ref=e99]: Envoyé par Marième N.
                  - generic [ref=e103]:
                    - generic [ref=e104]:
                      - term [ref=e105]: Date
                      - definition [ref=e106]:
                        - generic [ref=e111]: mar. 29 déc. 2026 à 18:00
                    - generic [ref=e112]:
                      - term [ref=e113]: Lieu
                      - definition [ref=e114]:
                        - generic [ref=e118]: Quai des Pêcheurs, Saint-Louis
                    - generic [ref=e119]:
                      - term [ref=e120]: Billet
                      - definition [ref=e121]:
                        - generic [ref=e124]: Pass soirée · 7 500 F CFA
                    - generic [ref=e125]:
                      - term [ref=e126]: Délai
                      - definition [ref=e127]:
                        - generic [ref=e131]: À accepter avant le sam. 19 déc. 2026 à 19:33
                  - generic [ref=e132]:
                    - button "Accepter le billet" [ref=e133] [cursor=pointer]
                    - button "Refuser le billet pour Festival Jazz sur le Fleuve" [ref=e141] [cursor=pointer]:
                      - generic [ref=e147]: Refuser
          - status [ref=e148]
    - navigation "Navigation rapide":
      - generic [ref=e149]:
        - link "Accueil" [ref=e150] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e155] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e160] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e164] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e168] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e174]:
    - heading "Pied de page" [level=2] [ref=e175]
    - navigation "Aide" [ref=e177]:
      - list [ref=e178]:
        - listitem [ref=e179]:
          - link "Aide" [ref=e180] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e182]:
          - link "Conditions" [ref=e183] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e184]:
          - link "Confidentialité" [ref=e185] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e186]:
          - link "Mentions légales" [ref=e187] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e188]:
      - generic [ref=e189]: © Event Village 2026
  - alert [ref=e190]: Mes billets
```

# Test source

```ts
  1   | /**
  2   |  * Lot « Pouce » (partenaires, équipe, administration) — gestes communs des écrans à une action principale : menu « Plus » (ou
  3   |  * « Gérer »), espaces du scanner, rubriques d'un événement. Remplace les onglets et les boutons que ces écrans n'affichent
  4   |  * plus tous à la fois ; les vérifications des parcours ne changent pas.
  5   |  */
  6   | import { expect, type Locator, type Page } from '@playwright/test';
  7   | 
  8   | function escapeRe(s: string): string {
  9   |     return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  10  | }
  11  | 
  12  | /** Ouvre le menu « Plus » (ou « Gérer ») de l'écran, ou celui de `about` quand il y en a un par carte ; rend sa feuille. */
  13  | export async function openMore(page: Page, opts: { label?: 'Plus' | 'Gérer'; about?: string; within?: Locator } = {}): Promise<Locator> {
  14  |     const label = opts.label ?? 'Plus';
  15  |     const name = opts.about ? new RegExp(`^${label}\\s*: ${escapeRe(opts.about)}`) : new RegExp(`^${label}\\s*: `);
> 16  |     await (opts.within ?? page).getByRole('button', { name }).filter({ visible: true }).first().click();
      |                                                                                                 ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  17  |     const sheet = page.getByRole('dialog', { name: label, exact: true });
  18  |     await expect(sheet, `menu « ${label} » ouvert`).toBeVisible();
  19  |     return sheet;
  20  | }
  21  | 
  22  | /** Ligne du menu : bouton ou lien. */
  23  | export function moreRow(sheet: Locator, action: RegExp): Locator {
  24  |     return sheet.getByRole('button', { name: action }).or(sheet.getByRole('link', { name: action })).first();
  25  | }
  26  | 
  27  | /** Ouvre le menu, touche une action ; la feuille se ferme d'elle-même. */
  28  | export async function chooseMore(page: Page, action: RegExp, opts: Parameters<typeof openMore>[1] = {}): Promise<void> {
  29  |     const sheet = await openMore(page, opts);
  30  |     await moreRow(sheet, action).click();
  31  | }
  32  | 
  33  | // ── Scanner ────────────────────────────────────────────────────────────────
  34  | 
  35  | /** Mode en cours du contrôle (caméra ou saisie), lu sur l'écran. */
  36  | export async function expectScanMode(page: Page, mode: 'camera' | 'manual', what = 'scanner'): Promise<void> {
  37  |     await expect(page.locator('[data-scan-mode]').first(), `${what} : mode ${mode === 'camera' ? 'caméra' : 'saisie manuelle'}`)
  38  |         .toHaveAttribute('data-scan-mode', mode, { timeout: 30_000 });
  39  | }
  40  | 
  41  | /** « Guichet » et « Caisse » s'ouvrent depuis « Plus » ; « Revenir au contrôle » ramène à la caméra. */
  42  | export async function openScannerArea(page: Page, area: 'guichet' | 'caisse' | 'contrôle'): Promise<void> {
  43  |     const back = page.getByRole('button', { name: /^revenir au contr[ôo]le$/i });
  44  |     if (area === 'contrôle') {
  45  |         if (await back.isVisible()) await back.click();
  46  |         await expectScanMode(page, 'camera', 'retour au contrôle');
  47  |         return;
  48  |     }
  49  |     await chooseMore(page, area === 'guichet' ? /^guichet/i : /^caisse/i);
  50  |     await expect(page.getByRole('heading', { level: 2, name: area === 'guichet' ? 'Guichet' : 'Caisse', exact: true }), `espace « ${area} »`).toBeVisible();
  51  | }
  52  | 
  53  | // ── Fiche d'un événement : cinq onglets, deux rubriques au plus par onglet ─────────────────────────────────
  54  | 
  55  | const PLACES: Readonly<Record<string, { tab: string; rubrique?: string }>> = {
  56  |     apercu: { tab: 'Aperçu', rubrique: 'Chiffres' },
  57  |     infos: { tab: 'Aperçu', rubrique: 'Infos' },
  58  |     ventes: { tab: 'Ventes' },
  59  |     tables: { tab: 'Ventes', rubrique: 'Tables' },
  60  |     invitations: { tab: 'Invitations' },
  61  |     entrees: { tab: 'Entrées', rubrique: 'Passages' },
  62  |     equipe: { tab: 'Entrées', rubrique: 'Équipe' },
  63  |     caisse: { tab: 'Caisse', rubrique: 'Caisses' },
  64  |     cloture: { tab: 'Caisse', rubrique: 'Clôture' },
  65  | };
  66  | 
  67  | export type Pilotage = 'apercu' | 'infos' | 'ventes' | 'tables' | 'invitations' | 'entrees' | 'equipe' | 'caisse' | 'cloture';
  68  | 
  69  | /** Rubrique affichée : son onglet est sélectionné, et son choix quand l'onglet en a deux. */
  70  | export async function expectPilotage(page: Page, where: Pilotage): Promise<void> {
  71  |     const place = PLACES[where];
  72  |     await expect(page.getByRole('tab', { name: place.tab, exact: true, selected: true })).toBeVisible({ timeout: 30_000 });
  73  |     if (place.rubrique) await expect(page.getByRole('radio', { name: place.rubrique, exact: true })).toHaveAttribute('aria-checked', 'true');
  74  | }
  75  | 
  76  | /** Ouvre une rubrique comme l'organisateur : l'onglet, puis le choix en tête. */
  77  | export async function openPilotage(page: Page, where: Pilotage): Promise<void> {
  78  |     const place = PLACES[where];
  79  |     await page.getByRole('tab', { name: place.tab, exact: true }).click();
  80  |     if (place.rubrique) await page.getByRole('radio', { name: place.rubrique, exact: true }).click();
  81  |     await expectPilotage(page, where);
  82  | }
  83  | 
  84  | // ── Côté client : barres fixes ─────────────────────────────────────────────
  85  | 
  86  | /** Fin de la page : tout ce qui se lit s'arrête au-dessus de la barre fixe, pied de page compris. */
  87  | export async function expectEndReadable(page: Page, bar: Locator, what: string): Promise<void> {
  88  |     await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  89  |     await page.waitForTimeout(300);
  90  |     const top = (await bar.boundingBox())?.y ?? 0;
  91  |     const hidden = await page.evaluate((limit) => {
  92  |         const under: string[] = [];
  93  |         const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  94  |         for (let n = walker.nextNode(); n; n = walker.nextNode()) {
  95  |             const text = (n.textContent ?? '').trim();
  96  |             const el = n.parentElement;
  97  |             if (!text || !el || el.closest('script, style, noscript, [aria-hidden="true"], .sr-only')) continue;
  98  |             let fixed = false;
  99  |             for (let p: HTMLElement | null = el; p; p = p.parentElement) if (['fixed', 'sticky'].includes(getComputedStyle(p).position)) fixed = true;
  100 |             if (fixed) continue;
  101 |             const range = document.createRange();
  102 |             range.selectNodeContents(n);
  103 |             const r = range.getBoundingClientRect();
  104 |             if (r.width > 1 && r.height > 1 && r.bottom > limit + 1) under.push(`${text.slice(0, 60)} (${Math.round(r.bottom)} > ${Math.round(limit)})`);
  105 |         }
  106 |         return under;
  107 |     }, top);
  108 |     expect(hidden, `${what} : rien n'est caché sous la barre en fin de page`).toEqual([]);
  109 |     await page.evaluate(() => window.scrollTo(0, 0));
  110 | }
  111 | 
  112 | /**
  113 |  * Clavier du téléphone (320 px de haut) simulé : le navigateur réduit `visualViewport` sans réduire la page. L'action reste
  114 |  * au-dessus, le champ en cours de saisie aussi. Clavier refermé ensuite.
  115 |  */
  116 | export async function expectAboveKeyboard(page: Page, action: Locator, field: Locator, what: string): Promise<void> {
```
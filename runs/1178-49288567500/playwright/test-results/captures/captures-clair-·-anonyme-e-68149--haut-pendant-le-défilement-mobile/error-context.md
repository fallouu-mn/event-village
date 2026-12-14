# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · anonyme >> explorer-pastilles-collees — Explorer — pastilles de catégories collées en haut pendant le défilement
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /^explorer les événements$/i, level: 1 })
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: /^explorer les événements$/i, level: 1 }) with timeout 15000ms
  - waiting for getByRole('heading', { name: /^explorer les événements$/i, level: 1 })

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
      - button "Toutes"
      - button "Concerts & Musique" [pressed]
      - button "Festivals"
      - button "Gastronomie & Tables"
      - button "Salles & Réceptions"
    - link "Prestataires":
      - /url: /explore/prestataires
  - region "Liste des événements":
    - heading "6 événements" [level=2]
    - button "Effacer les filtres"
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
          - paragraph: Commence dans 43 min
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
          - paragraph: Commence dans 19 h 58 min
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
  122 | export type CaptureView = 'mobile-clair' | 'mobile-sombre' | 'ordinateur-clair' | 'ordinateur-sombre';
  123 | /** Écrans du contrôleur : thème sombre forcé par app/controller/layout.tsx (D85), deux vues seulement. */
  124 | export const DARK_VIEWS: readonly CaptureView[] = ['mobile-sombre', 'ordinateur-sombre'];
  125 | /** Lot 8 : écrans propres au téléphone (barre d'achat, masquée à partir de lg). */
  126 | export const MOBILE_VIEWS: readonly CaptureView[] = ['mobile-clair', 'mobile-sombre'];
  127 | 
  128 | export interface StubResponse { url: RegExp; method?: string; status: number; body: unknown }
  129 | 
  130 | export interface Screen {
  131 |     id: string;
  132 |     titre: string;
  133 |     role: CaptureRole;
  134 |     /** Faux s'il ne dépend pas du seed de démonstration (accueil, catalogue). */
  135 |     needsIds: boolean;
  136 |     path: (ids: DemoIds | null) => string;
  137 |     /** Lot « Next 16 » : préparation avant le chargement de la page (écouteurs d'un journal de diagnostic). */
  138 |     beforeLoad?: (c: { page: Page; context: BrowserContext }) => Promise<void>;
  139 |     /** Attente spécifique avant la capture (contenu attendu). */
  140 |     ready?: (c: ScreenContext) => Promise<void>;
  141 |     /** Interaction avant la capture (onglet, modale, passage hors ligne). */
  142 |     actions?: (c: ScreenContext) => Promise<void>;
  143 |     /** Réponse d'API remplacée par une erreur 500 : capture de l'état d'erreur avec « Réessayer ». */
  144 |     injectError?: RegExp;
  145 |     /** Lot 9 : texte de cette erreur quand l'écran l'affiche tel quel, celui du repli de la route (sinon texte générique). */
  146 |     injectErrorMessage?: string;
  147 |     /** Lot 6 : réponse d'API remplacée par une réponse valide (calqué sur injectError), ex. liste vide. */
  148 |     stubResponse?: { url: RegExp; status: number; body: unknown };
  149 |     /** Lot 6 : état du push simulé avant le chargement (e2e/support/fake-push.ts). */
  150 |     fakePush?: FakePushMode;
  151 |     allowFailures?: RegExp[];
  152 |     /** Caméra simulée (fake-camera.ts) ; 'barcode-detector' impose le faux BarcodeDetector (lot 7). */
  153 |     fakeCamera?: boolean | 'barcode-detector';
  154 |     masks?: (page: Page) => Locator[];
  155 |     /** Lot 7 : vues capturées (défaut : les 4). */
  156 |     views?: readonly CaptureView[];
  157 |     /** Lot 7 : service worker autorisé dans le contexte de cet écran. */
  158 |     serviceWorkers?: 'allow';
  159 |     /** Lot 7 : connexion coupée avant ou après le chargement du document. */
  160 |     offline?: 'before-load' | 'after-load';
  161 |     /** Lot 7 : localStorage posé avant le chargement (clé → valeur). */
  162 |     initStorage?: Record<string, string>;
  163 |     /** Lot 7 : réponses d'API valides imposées (en plus de stubResponse). */
  164 |     stubResponses?: StubResponse[];
  165 |     /** Lot 7 : requêtes retenues, jamais servies. */
  166 |     holdRequests?: Array<{ url: RegExp; method?: string }>;
  167 |     /** Lot 7 : setTimeout de minDelayMs ou plus multipliés par factor (état capturé tenu pendant les contrôles). */
  168 |     slowTimers?: { minDelayMs: number; factor: number };
  169 |     /** Lot 7 : statut HTTP attendu du document (sinon : réponse < 400 non vérifiée, comme avant). */
  170 |     expectStatus?: number;
  171 |     /** Lot 8 : formats exacts, ancrés, de références affichées, qui ne sont pas des valeurs techniques (checks.ts). */
  172 |     references?: readonly RegExp[];
  173 |     /**
  174 |      * Lot 10b, généralisé au lot 11b (ancien champ `salles`) : écran d'une page des services, salles de fête (app/halls,
  175 |      * app/partner/halls) ou tables (app/tables, app/partner/tables, app/admin/venues), en 404 pour une partie d'entre elles
  176 |      * tant que l'interrupteur de leur service est fermé : features.halls_enabled et features.tables_enabled ouverts le temps
  177 |      * de la capture, sous le verrou de e2e/support/services-switch.ts.
  178 |      */
  179 |     services?: boolean;
  180 | }
  181 | 
  182 | const UUID = '[0-9a-f-]{36}';
  183 | // Design 1c (point 5) : l'exception RAW_ID_TEXT du design 1b (identifiant brut admis sur trois écrans de la finance de
  184 | // l'administration) est retirée : la référence d'un paiement sans référence SamirPay s'affiche en référence courte
  185 | // (« Réf. interne … », lib/finance/payment-labels.ts, readablePaymentReference).
  186 | /** Design 1b : préchargement (next/link) d'une fiche fictive de la vitrine ou d'une fiche imposée : 404 attendu. */
  187 | const fakeEventPrefetch = (id: string): RegExp => new RegExp(`/events/${id}(\\?_rsc=[^/]*)?$`);
  188 | /** Lot 8 (8.2 h) : UUID bien formé qu'aucun événement ne porte. */
  189 | const UNKNOWN_EVENT_ID = '00000000-0000-4000-8000-000000000404';
  190 | const NOT_AN_EVENT_ID = 'pas-un-identifiant';
  191 | /** Lot 8 (8.2 h) : document et lecture de l'API en 404, attendus par ces écrans. */
  192 | const EVENT_404_FAILURES = [new RegExp(`/api/events/${UUID}(\\?.*)?$`), new RegExp(`/events/${UUID}$`)];
  193 | 
  194 | function ids(i: DemoIds | null): DemoIds {
  195 |     if (!i) throw new Error('[e2e] écran dépendant du seed de démonstration appelé sans identifiants');
  196 |     return i;
  197 | }
  198 | 
  199 | function pilotage(key: keyof DemoIds['events']) {
  200 |     return (i: DemoIds | null) => `/partner/events/${ids(i).events[key].id}`;
  201 | }
  202 | 
  203 | async function openTab(page: Page, name: RegExp): Promise<void> {
  204 |     const tab = page.getByRole('tab', { name });
  205 |     await tab.click();
  206 |     await expect(tab).toHaveAttribute('aria-selected', 'true');
  207 | }
  208 | 
  209 | async function expectRetry(c: ScreenContext): Promise<void> {
  210 |     await expect(c.page.getByRole('button', { name: /réessayer/i })).toBeVisible();
  211 | }
  212 | 
  213 | /**
  214 |  * Amène l'élément au milieu de la fenêtre avant la capture (prise à la taille de l'écran, pas en pleine page) :
  215 |  * sans cela, un état placé sous la ligne de flottaison n'apparaît sur aucune image (relecture du run 77).
  216 |  */
  217 | async function revealCenter(target: Locator): Promise<void> {
  218 |     await target.evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'nearest' }));
  219 | }
  220 | 
  221 | async function expectHeading(page: Page, name: RegExp): Promise<void> {
> 222 |     await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
      |                                                                 ^ Error: expect(locator).toBeVisible() failed
  223 | }
  224 | 
  225 | // ── Lot 7 : outils des écrans du scanner, du billet hors ligne et des pages migrées ─────────────
  226 | 
  227 | /** Page chargée : un titre de niveau 1 visible (PageHeader du système de design). */
  228 | async function expectPageTitle(page: Page): Promise<void> {
  229 |     await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  230 | }
  231 | 
  232 | /** Écran « Commencer le contrôle » affiché (ScannerStartScreen, D49), événement présélectionné. */
  233 | async function scannerStartReady(page: Page): Promise<void> {
  234 |     await expectHeading(page, /^commencer le contr[ôo]le$/i);
  235 |     await expect(page.getByRole('radio').first()).toBeVisible();
  236 | }
  237 | 
  238 | /** Départ du contrôle : bouton « Commencer le contrôle », mode caméra, flux vidéo en lecture. */
  239 | async function startScanner(page: Page): Promise<void> {
  240 |     await scannerStartReady(page);
  241 |     await page.getByRole('button', { name: /^commencer le contr[ôo]le$/i }).click();
  242 |     await expect(page.getByRole('button', { name: /^caméra$/i })).toHaveAttribute('aria-pressed', 'true');
  243 |     await page.waitForFunction(() => Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2), null, { timeout: 30_000 });
  244 | }
  245 | 
  246 | /** QR présenté au faux BarcodeDetector (fake-camera.ts) : payload au format EVT1 d'un billet du client. */
  247 | async function presentToFakeDetector(page: Page, payload: string): Promise<void> {
  248 |     await page.evaluate((p) => {
  249 |         const cam = (window as unknown as { __evFakeCamera?: { setPayload: (x: string) => void } }).__evFakeCamera;
  250 |         if (!cam) throw new Error('caméra simulée absente de la page (fake-camera.ts)');
  251 |         cam.setPayload(p);
  252 |     }, payload);
  253 | }
  254 | 
  255 | /** Plein écran du résultat affiché (CombatFlashOverlay : data-scan-state="result", data-scan-result). */
  256 | async function expectScanResult(page: Page, result: string): Promise<void> {
  257 |     await expect(page.locator(`[data-scan-state="result"][data-scan-result="${result}"]`)).toBeVisible({ timeout: 20_000 });
  258 | }
  259 | 
  260 | /** Payload EVT1 d'un billet du client de démonstration (la réponse du scan est imposée par stubResponses). */
  261 | function demoPayload(c: ScreenContext): string {
  262 |     return `EVT1:${ids(c.ids).tickets.clientValide}:482913`;
  263 | }
  264 | 
  265 | const SCAN_URL = /\/api\/controller\/scan$/;
  266 | const SCAN_TICKET = { ticket_number: 'TCK-20261104-7C2D9A4B1E', category: 'Standard', holder: 'Fatou Mbaye', is_manual_entry: false };
  267 | /** Délai de retour du scanner pour une entrée validée posé à 3 s (contrat 11.2, initStorage). */
  268 | const SCANNER_STORAGE = { ev_scanner_auto_return_ms: '3000' };
  269 | /** Plein écran tenu pendant les contrôles : retours automatiques de 3 s étirés (×100), « Réseau lent » (1,5 s) intact. */
  270 | const SCANNER_TIMERS = { minDelayMs: 2500, factor: 100 };
  271 | 
  272 | /** Écran d'un résultat de scan : réponse du contrat 3.3 imposée, faux BarcodeDetector, plein écran attendu. */
  273 | function scanResultScreen(id: string, titre: string, body: Record<string, unknown>): Screen {
  274 |     const result = String(body.result);
  275 |     return {
  276 |         id, titre, role: 'controleur', needsIds: true, path: () => '/controller/scanner', views: DARK_VIEWS,
  277 |         fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
  278 |         stubResponses: [{ url: SCAN_URL, method: 'POST', status: 200, body: { replayed: false, ...body } }],
  279 |         ready: async ({ page }) => startScanner(page),
  280 |         actions: async (c) => {
  281 |             await presentToFakeDetector(c.page, demoPayload(c));
  282 |             await expectScanResult(c.page, result);
  283 |         },
  284 |     };
  285 | }
  286 | 
  287 | /** Lien de la carte d'un billet vers sa page hors ligne (TicketCard, état « available »). */
  288 | function offlineLink(page: Page, ticketId: string): Locator {
  289 |     return page.locator(`a[href="/billet/hors-ligne?id=${encodeURIComponent(ticketId)}"]`);
  290 | }
  291 | 
  292 | const OFFLINE_CODES_URL = /\/api\/tickets\/[^/]+\/offline-codes(\?.*)?$/;
  293 | 
  294 | /** Compteurs du push simulé (fake-push.ts) ; erreur explicite si le script d'initialisation manque. */
  295 | async function fakePushCounters(page: Page): Promise<FakePushCounters> {
  296 |     const counters = await page.evaluate(() => (window as unknown as { __evFakePush?: FakePushCounters }).__evFakePush ?? null);
  297 |     if (!counters) throw new Error('[e2e] push simulé absent de la page (script d’initialisation fake-push.ts non chargé)');
  298 |     return counters;
  299 | }
  300 | 
  301 | /** Page des préférences chargée (section « Vous choisissez ») et état du push sur l'appareil affiché. */
  302 | async function preferencesReady(page: Page, deviceState: RegExp): Promise<void> {
  303 |     await expectHeading(page, /^préférences de notification$/i);
  304 |     await expect(page.getByRole('heading', { name: /^vous choisissez$/i })).toBeVisible();
  305 |     await expect(page.getByText(deviceState).first()).toBeVisible();
  306 | }
  307 | 
  308 | /** Aucune demande d'autorisation au chargement de la page (contrat F4 : seulement après un geste). */
  309 | async function expectNoPermissionPrompt(page: Page): Promise<void> {
  310 |     const counters = await fakePushCounters(page);
  311 |     expect(counters.requestPermissionCalls, 'demandes d’autorisation des notifications au chargement').toBe(0);
  312 | }
  313 | 
  314 | // ── Lot 8 : champ de date, canaux de vente, remboursements ──────────────────
  315 | 
  316 | /** Nœud du document lu par CDP (DOM.getDocument en pierce) : champs utiles seulement. */
  317 | interface CdpNode { nodeType?: number; nodeName?: string; nodeValue?: string; attributes?: string[]; children?: CdpNode[]; shadowRoots?: CdpNode[] }
  318 | 
  319 | function cdpKids(node: CdpNode): CdpNode[] {
  320 |     return [...(node.shadowRoots ?? []), ...(node.children ?? [])];
  321 | }
  322 | 
```
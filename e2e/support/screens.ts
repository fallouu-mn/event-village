/**
 * Lot 5.1 — écrans capturés (contrat P et liste de la découverte 5.1, point 20).
 * Chaque écran est capturé en mobile (390×844, DPR 2) et en ordinateur (1440×900), en clair et en
 * sombre. Les routes et les libellés sont ceux du contrat du lot 5 (sections G à J et O) : un écran
 * qui n'existe pas encore (pilotage, /admin/events…) échoue tant que sa tâche n'est pas livrée.
 * Les noms d'onglets suivent le composant Tabs du contrat (rôle tab, nom accessible = libellé).
 * Lot 6 (contrat P1, tâche 6.12) : 13 écrans de plus (connexion, inscription, mot de passe oublié,
 * préférences de notification dans les trois états du push, cloche ouverte, /notifications vide et en
 * erreur, billets reçus, supervision admin des notifications : liste, détail, erreur). Deux mécanismes
 * nouveaux : `stubResponse` (réponse d'API remplacée par une réponse valide, ex. liste vide) et
 * `fakePush` (e2e/support/fake-push.ts : état du push simulé, ce qui est simulé y est décrit).
 *
 * Lot 7 (contrat 11.2, tâche 7.7 ; commit fix(7.7)) : 116 captures de plus (billet hors ligne dans ses états,
 * scanner : départ, chaque résultat, réseau lent, hors ligne, saisie manuelle, guichet, caisse ; paiement : modale,
 * attente, succès, échec ; inscription par le code ; pages partenaire migrées dont la première utilisation ; pages
 * masquées par les interrupteurs en 404 propre ; activation et profil du contrôleur ; campagnes ; aide au
 * transfert ; portefeuille). Champs nouveaux de `Screen` :
 *  - `views` : vues capturées (défaut : les 4) ; écrans du contrôleur en sombre seul (thème forcé, D85) ;
 *  - `serviceWorkers: 'allow'` : service worker autorisé dans le contexte de l'écran (D7 : bloqué partout ailleurs) ;
 *  - `offline` : connexion coupée avant ou après le chargement (collecte d'erreurs arrêtée, guard.freeze) ;
 *  - `initStorage` : localStorage posé avant le chargement (ex. délai de retour du scanner à 3 s) ;
 *  - `stubResponses` : plusieurs réponses d'API valides imposées (méthode facultative), en plus de `stubResponse` ;
 *  - `holdRequests` : requêtes retenues, jamais servies (réseau lent, téléchargement en cours) ;
 *  - `slowTimers` : minuteries de la page de `minDelayMs` ou plus étirées (× `factor`) pour que l'état capturé ne
 *    se referme pas pendant les contrôles (plein écran du scanner, redirection après un paiement réussi) ;
 *  - `fakeCamera: 'barcode-detector'` : faux BarcodeDetector imposé (payload posé par le test) ;
 *  - `expectStatus` : statut HTTP attendu du document (404 des pages masquées).
 * Chaque simulation est écrite dans les notes de l'index (captures.spec.ts).
 *
 * Lot 8 (contrat 15.6, 8.1, 11.4 ; T21, T22, T23) : écrans ajoutés au commit rouge, rouges jusqu'à leur tâche (la colonne
 * « tâche » du contrat). Modifications signalées :
 *  - T21 : evenement-non-public exige un vrai 404 et le titre de la page introuvable (200 sinon, 8.2 h) ; les quatre
 *    témoins publié, suspendu, annulé, terminé exigent 200 ; UUID inconnu et identifiant non UUID ajoutés ;
 *  - T22 : caisse-cloture-ecart répond 400, le vrai statut (contrat 3.6) ; le stub à 409 masquait le défaut f ;
 *  - T23 : scanner-guichet exige la mention « Sur place uniquement » sur la catégorie non vendue en ligne, à 14 px au moins ;
 *  - 8.2 t : admin-notifications lit par CDP le gabarit du champ de date, attendu dd/mm/yyyy (L66).
 * admin-remboursements-a-reprendre impose ses réponses : le compte admin de démonstration n'a ni payments.read ni
 * refunds.manage (L76, aucun rôle de capture ajouté) et le seed n'a aucun remboursement bloqué. Elle prouve l'écran, la
 * route est prouvée par admin-remboursements et par l'acte 8 de la recette.
 *
 * Vague F, écrans livrés (modifications signalées, aucun seuil relâché) :
 *  - partenaire-rapport-cloture : libellés de fix(8.2r) exigés (« Rapport de clôture », « Télécharger le PDF », « Entrées »,
 *    « Généré le … ») ; `references` : le numéro CLOTURE-… n'est pas une valeur technique ; fond ramené en haut de page avant
 *    les contrôles : à 390 px, la feuille coupait un bouton du tableau de bord, relevé par axe target-size (run 96) ;
 *  - pilotage-rembourser-billet : libellés de fix(8.3-A4e) exigés, fiche d'un billet payant (seed), « Revenir à la fiche » joué.
 *
 * Lot 9 (contrat section 7 ; T26) : scanner-a-encaisser retirée (A16 : plus d'encaissement au scan) ; accueil attend Populaires ;
 * sept captures ajoutées, rouges jusqu'à leurs écrans (fix(9.0e), fix(9.1e), fix(9.2e)) : invitations-onglet,
 * invitations-confirmation, mes-paiements, profil, changement-numero, accueil-ville, accueil-populaires-erreur.
 *
 * Lot 9 bis (contrat 7.3, T9 ; commit test(9b.e2e), vague R) : dix écrans ajoutés, rouges jusqu'à leurs écrans et aux
 * données du seed de la vague F (fix(9b.seed)) : admin-versements-marquer-verse, pilotage-especes-a-rembourser,
 * admin-fiche-partenaire-suspendre, profil-email-non-verifie, profil-mot-de-passe, confirmation-mot-de-passe,
 * invitation-controleur, mes-billets-recus-refuser, scanner-transfert-en-cours, verification-email. Aucun n'envoie
 * d'action qui écrit : les boîtes sont ouvertes puis capturées, jamais confirmées ; le transfert de
 * confirmation-mot-de-passe reçoit une réponse imposée (403 PASSWORD_CONFIRMATION_REQUIRED, contrat 4.2), il ne part
 * jamais au serveur. Modifications signalées (aucun seuil relâché) :
 *  - admin-remboursements-a-reprendre : passe sous fumee-superadmin (B114 : le compte admin de démonstration n'a pas
 *    refunds.manage et, avec R51, les boutons y seraient masqués) ; réponse imposée au format du contrat 4.1
 *    (can_resend, can_mark_paid, retrait compris) ; « Relancer » (2 attendus) devient « Renvoyer » et « Marquer versé »,
 *    comptés ligne par ligne selon can_resend et can_mark_paid ; titre « Versements à reprendre », ligne « Retrait »,
 *    conseil exact d'un versement incertain sans identifiant ; plus aucun « Relancer » ;
 *  - caisse-ouverture : PIN obligatoire (R42, A11) : champ du PIN requis (aria-required), plus aucun « facultatif ».
 *
 * Lot 9 ter (contrat 7.1 à 7.4, tâche 9t.20 ; commit test(9t.20), vague R) : seize écrans ajoutés, rouges jusqu'à leurs
 * écrans (vague E) et, pour ceux de l'événement à zones et de « Dernières places », jusqu'à la graine v4 (fix(9t.seed),
 * vague F ; clés lues par seedEvent, erreur explicite tant qu'elles manquent) : scanner-accepte-consigne,
 * scanner-mauvaise-zone, scanner-pas-encore-entre, scanner-zone-ok, scanner-porte-absente, scanner-liste-invites,
 * scanner-liste-invites-resultat, partenaire-zones, partenaire-equipe-portes, pilotage-entrees-zones,
 * accueil-dernieres-places, admin-versements-constater-non-verse, partenaire-finances-retrait-retarde,
 * portefeuille-retrait-retarde, admin-cloture-motif, edition-quitter-sans-enregistrer. Aucune action qui écrit : les
 * boîtes sont ouvertes puis capturées, jamais confirmées ; les réponses imposées portent des identifiants inconnus de la
 * base. Modifications signalées (aucun seuil relâché) :
 *  - scanner-deja-utilise : porte d'entrée dans la réponse (checked_in_gate « Porte Nord ») ; exige « Déjà utilisé à
 *    19:42, Porte Nord » et le fond rouge #991B1B du jeton scan-used (consigne 2, C.4, X5) ;
 *  - admin-remboursements-a-reprendre et admin-versements-marquer-verse (cashoutsReady partagée) : can_mark_not_sent sur
 *    chaque ligne, vrai pour le seul versement incertain sans identifiant ; un bouton « Constater non versé » compté par
 *    ligne où il est vrai (A.2.6) ;
 *  - partenaire-rapport-cloture : « Entrées (dont guichet) » au lieu de « Entrées » (un seul rapport, R106 b, T-B16) ;
 *  - invitations-confirmation : premier numéro saisi dans le champ « Numéro 1 » (lignes numéro et nom, 9t.17).
 * Le contraste de chaque nœud [data-scan-contrast] du plein écran est contrôlé par checks.ts (arbitrage 19).
 *
 * Lot 10b (contrôle responsive et captures des salles de fête) : treize écrans des salles, données de la graine v5
 * (DemoIds.halls : salle validée, en attente, refusée de l'organisatrice ; réservation du client en attente de paiement).
 * Champ nouveau de `Screen` : `salles` (lot 11b : renommé `services`), interrupteur features.halls_enabled ouvert le temps
 * de la capture (pages de app/halls et app/partner/halls, en 404 sinon), sous le verrou entre les workers de
 * e2e/support/halls-switch.ts (lot 11b : e2e/support/services-switch.ts) ; les écrans de l'administration des salles n'en
 * dépendent pas. Aucune action qui écrit : pages ouvertes puis capturées.
 *
 * Lot 11b (contrôle responsive et captures des tables) : dix-neuf écrans des tables, données de la graine v6
 * (DemoIds.tables : restaurant validé avec plan de salle et fermeture à venir, bar en attente, espace refusé, Petit Jardin
 * gratuit à acceptation manuelle ; réservations du client : demande à accepter, confirmée du jour, acompte à payer).
 * Client : recherche, fiche (pastilles et devis), plan de salle de la fiche, confirmation d'une demande (réponse de
 * POST /api/restaurants/reserve-table imposée, identifiant inconnu de la base), mes réservations, une réservation à payer,
 * une réservation ouverte depuis le rappel ; établissement : mes établissements, planning du jour, demande à accepter,
 * détail, création, modification, plan de salle (édition), fermetures et aperçu d'une fermeture (lecture, jamais
 * confirmée), recettes ; administration : file et fiche de décision. Toutes en `services` (interrupteurs des salles et des
 * tables ouverts, administration comprise pour des menus identiques). Aucune action qui écrit.
 */
import type { BrowserContext, Locator, Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { chooseMore, expectPilotage, expectScanMode, openPilotage, openScannerArea, type Pilotage } from './pouce';
import fs from 'node:fs';
import path from 'node:path';
import type {
    DemoAccountKey, DemoEvent, DemoEventKey, DemoHall, DemoHallKey, DemoIds, DemoTableReservation, DemoTableReservationKey, DemoVenue, DemoVenueKey,
} from './demo-ids';
import { CAPTURES_DIR } from './demo-ids';
import type { FakePushCounters, FakePushMode } from './fake-push';
import type { CaptureRole } from './fixtures';
import type { PageGuard } from './network';
import { expectBuyBarAnchored } from './terrain';
import { readStoredLots } from './parcours';

export interface ScreenContext {
    page: Page;
    context: BrowserContext;
    guard: PageGuard;
    ids: DemoIds | null;
}

/** Vue d'une capture : appareil et thème (lot 7, contrat 11.2). */
export type CaptureView = 'mobile-clair' | 'mobile-sombre' | 'ordinateur-clair' | 'ordinateur-sombre';
/** Écrans du contrôleur : thème sombre forcé par app/controller/layout.tsx (D85), deux vues seulement. */
export const DARK_VIEWS: readonly CaptureView[] = ['mobile-sombre', 'ordinateur-sombre'];
/** Lot 8 : écrans propres au téléphone (barre d'achat, masquée à partir de lg). */
export const MOBILE_VIEWS: readonly CaptureView[] = ['mobile-clair', 'mobile-sombre'];

export interface StubResponse { url: RegExp; method?: string; status: number; body: unknown }

export interface Screen {
    id: string;
    titre: string;
    role: CaptureRole;
    /** Faux s'il ne dépend pas du seed de démonstration (accueil, catalogue). */
    needsIds: boolean;
    path: (ids: DemoIds | null) => string;
    /** Lot « Next 16 » : préparation avant le chargement de la page (écouteurs d'un journal de diagnostic). */
    beforeLoad?: (c: { page: Page; context: BrowserContext }) => Promise<void>;
    /** Attente spécifique avant la capture (contenu attendu). */
    ready?: (c: ScreenContext) => Promise<void>;
    /** Interaction avant la capture (onglet, modale, passage hors ligne). */
    actions?: (c: ScreenContext) => Promise<void>;
    /** Réponse d'API remplacée par une erreur 500 : capture de l'état d'erreur avec « Réessayer ». */
    injectError?: RegExp;
    /** Lot 9 : texte de cette erreur quand l'écran l'affiche tel quel, celui du repli de la route (sinon texte générique). */
    injectErrorMessage?: string;
    /** Lot 6 : réponse d'API remplacée par une réponse valide (calqué sur injectError), ex. liste vide. */
    stubResponse?: { url: RegExp; status: number; body: unknown };
    /** Lot 6 : état du push simulé avant le chargement (e2e/support/fake-push.ts). */
    fakePush?: FakePushMode;
    allowFailures?: RegExp[];
    /** Caméra simulée (fake-camera.ts) ; 'barcode-detector' impose le faux BarcodeDetector (lot 7). */
    fakeCamera?: boolean | 'barcode-detector';
    masks?: (page: Page) => Locator[];
    /** Lot 7 : vues capturées (défaut : les 4). */
    views?: readonly CaptureView[];
    /** Lot 7 : service worker autorisé dans le contexte de cet écran. */
    serviceWorkers?: 'allow';
    /** Lot 7 : connexion coupée avant ou après le chargement du document. */
    offline?: 'before-load' | 'after-load';
    /** Lot 7 : localStorage posé avant le chargement (clé → valeur). */
    initStorage?: Record<string, string>;
    /** Lot 7 : réponses d'API valides imposées (en plus de stubResponse). */
    stubResponses?: StubResponse[];
    /** Lot 7 : requêtes retenues, jamais servies. */
    holdRequests?: Array<{ url: RegExp; method?: string }>;
    /** Lot 7 : setTimeout de minDelayMs ou plus multipliés par factor (état capturé tenu pendant les contrôles). */
    slowTimers?: { minDelayMs: number; factor: number };
    /** Lot 7 : statut HTTP attendu du document (sinon : réponse < 400 non vérifiée, comme avant). */
    expectStatus?: number;
    /** Lot 8 : formats exacts, ancrés, de références affichées, qui ne sont pas des valeurs techniques (checks.ts). */
    references?: readonly RegExp[];
    /**
     * Lot 10b, généralisé au lot 11b (ancien champ `salles`) : écran d'une page des services, salles de fête (app/halls,
     * app/partner/halls) ou tables (app/tables, app/partner/tables, app/admin/venues), en 404 pour une partie d'entre elles
     * tant que l'interrupteur de leur service est fermé : features.halls_enabled et features.tables_enabled ouverts le temps
     * de la capture, sous le verrou de e2e/support/services-switch.ts.
     */
    services?: boolean;
}

const UUID = '[0-9a-f-]{36}';
// Design 1c (point 5) : l'exception RAW_ID_TEXT du design 1b (identifiant brut admis sur trois écrans de la finance de
// l'administration) est retirée : la référence d'un paiement sans référence SamirPay s'affiche en référence courte
// (« Réf. interne … », lib/finance/payment-labels.ts, readablePaymentReference).
/** Design 1b : préchargement (next/link) d'une fiche fictive de la vitrine ou d'une fiche imposée : 404 attendu. */
const fakeEventPrefetch = (id: string): RegExp => new RegExp(`/events/${id}(\\?_rsc=[^/]*)?$`);
/** Lot 8 (8.2 h) : UUID bien formé qu'aucun événement ne porte. */
const UNKNOWN_EVENT_ID = '00000000-0000-4000-8000-000000000404';
const NOT_AN_EVENT_ID = 'pas-un-identifiant';
/** Lot 8 (8.2 h) : document et lecture de l'API en 404, attendus par ces écrans. */
const EVENT_404_FAILURES = [new RegExp(`/api/events/${UUID}(\\?.*)?$`), new RegExp(`/events/${UUID}$`)];

function ids(i: DemoIds | null): DemoIds {
    if (!i) throw new Error('[e2e] écran dépendant du seed de démonstration appelé sans identifiants');
    return i;
}

function pilotage(key: keyof DemoIds['events']) {
    return (i: DemoIds | null) => `/partner/events/${ids(i).events[key].id}`;
}

async function openTab(page: Page, name: RegExp): Promise<void> {
    const tab = page.getByRole('tab', { name });
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
}

async function expectRetry(c: ScreenContext): Promise<void> {
    await expect(c.page.getByRole('button', { name: /réessayer/i })).toBeVisible();
}

/**
 * Amène l'élément au milieu de la fenêtre avant la capture (prise à la taille de l'écran, pas en pleine page) :
 * sans cela, un état placé sous la ligne de flottaison n'apparaît sur aucune image (relecture du run 77).
 */
async function revealCenter(target: Locator): Promise<void> {
    await target.evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'nearest' }));
}

async function expectHeading(page: Page, name: RegExp): Promise<void> {
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
}

// ── Lot 7 : outils des écrans du scanner, du billet hors ligne et des pages migrées ─────────────

/** Page chargée : un titre de niveau 1 visible (PageHeader du système de design). */
async function expectPageTitle(page: Page): Promise<void> {
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
}

/** Écran « Commencer le contrôle » affiché (ScannerStartScreen, D49), événement présélectionné. */
async function scannerStartReady(page: Page): Promise<void> {
    await expectHeading(page, /^commencer le contr[ôo]le$/i);
    await expect(page.getByRole('radio').first()).toBeVisible();
}

/** Départ du contrôle : bouton « Commencer le contrôle », mode caméra, flux vidéo en lecture. */
async function startScanner(page: Page): Promise<void> {
    await scannerStartReady(page);
    await page.getByRole('button', { name: /^commencer le contr[ôo]le$/i }).click();
    await expectScanMode(page, 'camera');
    await page.waitForFunction(() => Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2), null, { timeout: 30_000 });
}

/** QR présenté au faux BarcodeDetector (fake-camera.ts) : payload au format EVT1 d'un billet du client. */
async function presentToFakeDetector(page: Page, payload: string): Promise<void> {
    await page.evaluate((p) => {
        const cam = (window as unknown as { __evFakeCamera?: { setPayload: (x: string) => void } }).__evFakeCamera;
        if (!cam) throw new Error('caméra simulée absente de la page (fake-camera.ts)');
        cam.setPayload(p);
    }, payload);
}

/** Plein écran du résultat affiché (CombatFlashOverlay : data-scan-state="result", data-scan-result). */
async function expectScanResult(page: Page, result: string): Promise<void> {
    await expect(page.locator(`[data-scan-state="result"][data-scan-result="${result}"]`)).toBeVisible({ timeout: 20_000 });
}

/** Payload EVT1 d'un billet du client de démonstration (la réponse du scan est imposée par stubResponses). */
function demoPayload(c: ScreenContext): string {
    return `EVT1:${ids(c.ids).tickets.clientValide}:482913`;
}

const SCAN_URL = /\/api\/controller\/scan$/;
const SCAN_TICKET = { ticket_number: 'TCK-20261104-7C2D9A4B1E', category: 'Standard', holder: 'Fatou Mbaye', is_manual_entry: false };
/** Délai de retour du scanner pour une entrée validée posé à 3 s (contrat 11.2, initStorage). */
const SCANNER_STORAGE = { ev_scanner_auto_return_ms: '3000' };
/** Plein écran tenu pendant les contrôles : retours automatiques de 3 s étirés (×100), « Réseau lent » (1,5 s) intact. */
const SCANNER_TIMERS = { minDelayMs: 2500, factor: 100 };

/** Écran d'un résultat de scan : réponse du contrat 3.3 imposée, faux BarcodeDetector, plein écran attendu. */
function scanResultScreen(id: string, titre: string, body: Record<string, unknown>): Screen {
    const result = String(body.result);
    return {
        id, titre, role: 'controleur', needsIds: true, path: () => '/controller/scanner', views: DARK_VIEWS,
        fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
        stubResponses: [{ url: SCAN_URL, method: 'POST', status: 200, body: { replayed: false, ...body } }],
        ready: async ({ page }) => startScanner(page),
        actions: async (c) => {
            await presentToFakeDetector(c.page, demoPayload(c));
            await expectScanResult(c.page, result);
        },
    };
}

/** Lien de la carte d'un billet vers sa page hors ligne (TicketCard, état « available »). */
function offlineLink(page: Page, ticketId: string): Locator {
    return page.locator(`a[href="/billet/hors-ligne?id=${encodeURIComponent(ticketId)}"]`);
}

const OFFLINE_CODES_URL = /\/api\/tickets\/[^/]+\/offline-codes(\?.*)?$/;

/** Compteurs du push simulé (fake-push.ts) ; erreur explicite si le script d'initialisation manque. */
async function fakePushCounters(page: Page): Promise<FakePushCounters> {
    const counters = await page.evaluate(() => (window as unknown as { __evFakePush?: FakePushCounters }).__evFakePush ?? null);
    if (!counters) throw new Error('[e2e] push simulé absent de la page (script d’initialisation fake-push.ts non chargé)');
    return counters;
}

/** Page des préférences chargée (section « Vous choisissez ») et état du push sur l'appareil affiché. */
async function preferencesReady(page: Page, deviceState: RegExp): Promise<void> {
    await expectHeading(page, /^préférences de notification$/i);
    await expect(page.getByRole('heading', { name: /^vous choisissez$/i })).toBeVisible();
    await expect(page.getByText(deviceState).first()).toBeVisible();
}

/** Aucune demande d'autorisation au chargement de la page (contrat F4 : seulement après un geste). */
async function expectNoPermissionPrompt(page: Page): Promise<void> {
    const counters = await fakePushCounters(page);
    expect(counters.requestPermissionCalls, 'demandes d’autorisation des notifications au chargement').toBe(0);
}

// ── Lot 8 : champ de date, canaux de vente, remboursements ──────────────────

/** Nœud du document lu par CDP (DOM.getDocument en pierce) : champs utiles seulement. */
interface CdpNode { nodeType?: number; nodeName?: string; nodeValue?: string; attributes?: string[]; children?: CdpNode[]; shadowRoots?: CdpNode[] }

function cdpKids(node: CdpNode): CdpNode[] {
    return [...(node.shadowRoots ?? []), ...(node.children ?? [])];
}

function findDateInput(node: CdpNode): CdpNode | null {
    const attrs = node.attributes ?? [];
    if (node.nodeName === 'INPUT') {
        for (let i = 0; i < attrs.length; i += 2) if (attrs[i] === 'type' && attrs[i + 1] === 'date') return node;
    }
    for (const kid of cdpKids(node)) {
        const found = findDateInput(kid);
        if (found) return found;
    }
    return null;
}

function cdpText(node: CdpNode): string {
    const own = node.nodeType === 3 ? (node.nodeValue ?? '').trim() : '';
    return own + cdpKids(node).map(cdpText).join('');
}

/**
 * Gabarit affiché par le premier champ de date vide (8.2 t, L66). Il vit dans la racine fantôme du navigateur, que le
 * DOM de la page ne montre pas : lecture par CDP. Non vérifié sous Linux : si le run « avant » lit encore mm/dd/yyyy,
 * le rapport l'explique, sans changer de binaire (contrat 11.4).
 */
async function expectFrenchDateField(c: ScreenContext): Promise<void> {
    await expect(c.page.locator('input[type="date"]').first()).toBeAttached();
    const cdp = await c.context.newCDPSession(c.page);
    try {
        const { root } = await cdp.send('DOM.getDocument', { depth: -1, pierce: true });
        const input = findDateInput(root);
        if (!input) throw new Error('[e2e] aucun champ de date dans l’arbre lu par CDP');
        // Stabilité (mini-lot stabilite/langue) : preuve brute, langue et fuseau vus par la page, langue de la page et gabarit
        const seen = await c.page.evaluate(() => ({
            navigateur: navigator.language,
            langues: navigator.languages.join(','),
            fuseau: Intl.DateTimeFormat().resolvedOptions().timeZone,
            page: document.documentElement.lang,
        }));
        const viewport = c.page.viewportSize();
        const scheme = await c.page.evaluate(() => (matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair'));
        console.log(`[LANGUE] champ de date ${viewport?.width ?? '?'} px, ${scheme} : gabarit « ${cdpText(input)} », navigateur ${seen.navigateur} (${seen.langues}), fuseau ${seen.fuseau}, lang de la page « ${seen.page} »`);
        expect(cdpText(input), 'gabarit du champ de date, lu par CDP (8.2 t)').toBe('dd/mm/yyyy');
    } finally {
        await cdp.detach();
    }
}

/** Taille de texte calculée d'un élément (mention « Sur place uniquement » : 14 px au moins, contrat 15.7). */
async function fontSizePx(target: Locator): Promise<number> {
    return target.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
}

/** Étape « Billetterie » du formulaire d'un événement (EventForm, navigation par étapes). */
async function openTicketingStep(page: Page): Promise<void> {
    await page.getByRole('navigation', { name: /^étapes du formulaire$/i }).getByRole('button', { name: /billetterie/i }).click();
    await expect(page.getByRole('heading', { name: /^billetterie$/i })).toBeVisible();
}

const ONLINE_BOX = /^vendue en ligne/i;
const COUNTER_BOX = /^vendue au guichet/i;

/** Blocs des catégories enregistrées (EventTicketingManager), repérés par la case du guichet. */
function categorySections(page: Page): Locator {
    return page.locator('section').filter({ has: page.getByRole('checkbox', { name: COUNTER_BOX }) });
}

const REFUNDS_URL = /\/api\/admin\/refunds(\?.*)?$/;
const RECONCILIATION_URL = /\/api\/admin\/finance\/reconciliation(\?.*)?$/;
/** Lot 9 bis (B2, D-ver D1) : conseil exact d'un versement incertain sans identifiant SamirPay (seul « Marquer versé »). */
const ADVICE_UNCERTAIN_NO_ID = 'Vérifiez auprès du support SamirPay. Si le versement est parti, marquez-le versé avec sa référence.';
/**
 * Lot 9 bis (contrat 4.1, B1, B2 ; tableau « Renvoyer / Marquer versé » de la découverte D-ver) : réponse de
 * GET /api/admin/refunds?state=to_retry, du plus ancien au plus récent. Cinq versements, retrait compris :
 * « Renvoyer » sur 3 lignes (can_resend 'NOW' ou 'AFTER_CHECK'), « Marquer versé » sur les 5 (can_mark_paid).
 * Identifiants inconnus de la base : une action envoyée par erreur ne toucherait aucun versement réel.
 */
const CASHOUTS_TO_RESUME = {
    items: [
        {
            id: 'f7b8c4ba-28ef-43ab-9ed1-b0cfd23e4a4a', kind: 'TICKET_REFUND', kind_label: 'Remboursement d’un billet', state: 'ECHOUE', state_label: 'Envoi en échec',
            since: '2026-11-04T18:30:00.000Z', amount: 5250, beneficiary: '77 ••• •• 34', event_title: 'Croisière musicale vers Gorée',
            block_label: 'Refusé par l’opérateur Mobile Money', can_resend: 'NOW', can_mark_paid: true, can_mark_not_sent: false, advice: null,
        },
        {
            id: '19dae6dc-4a0b-45cd-9af3-d2e1f4506c6c', kind: 'WITHDRAWAL', kind_label: 'Retrait', state: 'BLOQUE', state_label: 'Bloqué',
            since: '2026-11-04T19:05:00.000Z', amount: 48500, beneficiary: '76 ••• •• 18', event_title: null,
            block_label: 'Solde SamirPay insuffisant', can_resend: 'NOW', can_mark_paid: true, can_mark_not_sent: false, advice: null,
        },
        {
            id: '3bfc08fe-6c2d-47ef-9c15-f40316728e8e', kind: 'EVENT_CANCELLATION_REFUND', kind_label: 'Annulation d’événement', state: 'INCERTAIN', state_label: 'Issue incertaine',
            since: '2026-11-04T20:40:00.000Z', amount: 3150, beneficiary: '78 ••• •• 52', event_title: 'Festival Jazz sur le Fleuve',
            block_label: null, can_resend: false, can_mark_paid: true, can_mark_not_sent: true, advice: ADVICE_UNCERTAIN_NO_ID,
        },
        {
            id: '4c0d19ef-7d3e-48fa-8d26-a51827839f9f', kind: 'REFUND', kind_label: 'Remboursement d’un paiement', state: 'ENVOYE_NON_CONFIRME', state_label: 'Envoyé, non confirmé',
            since: '2026-11-04T21:10:00.000Z', amount: 10500, beneficiary: '70 ••• •• 61', event_title: 'Nuit du Sabar — édition d’automne',
            block_label: null, can_resend: 'AFTER_CHECK', can_mark_paid: true, can_mark_not_sent: false, advice: null,
        },
        {
            id: '5d1e2a0f-8e4f-49ab-9e37-b62938940aa0', kind: 'TICKET_REFUND', kind_label: 'Remboursement d’un billet', state: 'BLOQUE', state_label: 'Bloqué',
            since: '2026-11-04T21:45:00.000Z', amount: 7350, beneficiary: '77 ••• •• 09', event_title: 'Croisière musicale vers Gorée',
            block_label: 'Opérateur Mobile Money inconnu', can_resend: false, can_mark_paid: true, can_mark_not_sent: false, advice: null,
        },
    ],
    total: 5,
};
const CASHOUTS_RESENDABLE = CASHOUTS_TO_RESUME.items.filter((i) => i.can_resend !== false).length;
const CASHOUTS_MARKABLE = CASHOUTS_TO_RESUME.items.filter((i) => i.can_mark_paid).length;
/** Lot 9 ter (A.2.3, A.2.6) : « Constater non versé » sur la seule ligne INCERTAIN sans identifiant SamirPay (SUPERADMIN). */
const CASHOUTS_NOT_SENT = CASHOUTS_TO_RESUME.items.filter((i) => i.can_mark_not_sent).length;
const EMPTY_RECONCILIATION = {
    summary: {
        period: 'Tout', totalTransactionsCount: 0, totalGrossVolume: 0, totalServiceFees: 0, totalAggregatorFees: 0, totalPlatformNetRevenue: 0,
        totalPartnerPayouts: 0, totalReferralCommissions: 0, totalWithdrawalsPaid: 0, totalRefunds: 0, platformNetBalance: 0, discrepanciesCount: 0,
    },
    items: [],
    // Lot 9 bis (H6, contrat 4.1), relecture des captures du run 121 : sans ces champs, readCashoutFees (app/admin/finance/page.tsx)
    // affichait « Frais SamirPay non disponibles » sur la capture. Forme de cashoutFeeReconciliation (lib/admin/finance-reconciliation.ts) ;
    // cashinNote recopie CASHIN_FEES_NOTE. Aucun versement à la page : 12 versements aux frais connus, 280 000 F CFA au taux de 1,5 %.
    cashoutFeesReal: 4290,
    cashoutFeesEstimated: 4200,
    gap: 90,
    cashoutFeeRate: 1.5,
    cashoutCount: 12,
    cashinFeesReal: null,
    cashinNote: 'Frais réels non fournis par SamirPay pour ce mode d’encaissement : comparez avec votre tableau de bord SamirPay.',
};
/** Lot 9 bis : réponses imposées des deux écrans « Versements à reprendre » (fumee-superadmin, B114). */
const CASHOUTS_STUBS: StubResponse[] = [
    { url: RECONCILIATION_URL, method: 'GET', status: 200, body: EMPTY_RECONCILIATION },
    { url: REFUNDS_URL, method: 'GET', status: 200, body: CASHOUTS_TO_RESUME },
];

// ── Finition 3a : argent de l'administration (page Finance, accueil) ─────────
// Réponses imposées aux montants cohérents entre eux (voir le rapport de la finition 3a) : les captures montrent chaque
// état sans dépendre des données du seed ; les règles de calcul sont prouvées par les suites f3a-* (base locale).
const F3A_SUMMARY_URL = /\/api\/admin\/finance\/summary(\?.*)?$/;
const F3A_PAYMENTS_URL = /\/api\/admin\/finance\/payments(\?.*)?$/;
const F3A_DEBTS_URL = /\/api\/admin\/finance\/debts(\?.*)?$/;
const F3A_WAITING_URL = /\/api\/admin\/finance\/waiting(\?.*)?$/;
const F3A_PERIOD = {
    key: 'month', from: '2026-11-01T00:00:00.000Z', to: '2026-11-17T00:00:00.000Z', firstDay: '2026-11-01', lastDay: '2026-11-16',
    label: 'Ce mois-ci', range: 'du 1er au 16 novembre 2026',
};
const F3A_SUMMARY = {
    computed_at: '2026-11-16T14:32:00.000Z',
    earned: {
        from: F3A_PERIOD.from, to: F3A_PERIOD.to, total: 182437.5, payments: 412, volume: 9845000, service_fees: 468810,
        aggregator_fees: 147675, net_revenue: 321135, refunded_net: 41200, duplicate_withheld: 157.5, service_net: 280092.5,
        commissions: 9870.25, commissions_unrecovered: 0, withdrawal_fees: 38500, withdrawals_paid: 37, samirpay_fees: 126284.75,
        cashouts_with_fees: 52, rebilled: 0,
    },
    owed_partners: {
        total: 6412850, ledger: 6108850, available: 4233600, pending: 1875250, frozen: 98000, withdrawable_now: 4135600,
        withdrawals_in_progress: 304000, withdrawals_in_progress_count: 3, accounts: 28,
    },
    owed_referrers: {
        total: 21340.5, ledger: 21340.5, available: 15200.5, pending: 6140, frozen: 0, withdrawable_now: 15200,
        withdrawals_in_progress: 0, withdrawals_in_progress_count: 0, accounts: 41,
    },
    debts: { total: 12450, count: 3, partners_total: 11900, partners_count: 2, referrers_total: 550, referrers_count: 1 },
    refunds_to_pay: { total: 63000, count: 6, failed: 1, uncertain: 1 },
    reserve: { mode: 'AUTO_3_DAYS', amount: 1320000, auto_amount: 1320000, fixed_amount: 0, window_hours: 72 },
};
/** Solde 9 250 000 − dû 6 412 850 − parrains 21 340,50 − remboursements 63 000 − réserve 1 320 000 = 1 432 809,50. */
const F3A_WITHDRAWABLE = { visible: true, balance: { solde: 9250000, readAt: '2026-11-16T14:32:00.000Z', cached: false }, amount: 1432809.5, shortfall: 0, simulated: false };
/** Solde 7 500 000 : il manque 317 190,50 pour couvrir tout ce qui est dû et la réserve. */
const F3A_WITHDRAWABLE_ZERO = { visible: true, balance: { solde: 7500000, readAt: '2026-11-16T14:32:00.000Z', cached: true }, amount: 0, shortfall: 317190.5, simulated: false };
const F3A_WITHDRAWABLE_UNREADABLE = { visible: true, balance: null, amount: null, shortfall: null, simulated: false };
const f3aSummary = (withdrawable: unknown): StubResponse => ({ url: F3A_SUMMARY_URL, method: 'GET', status: 200, body: { period: F3A_PERIOD, summary: F3A_SUMMARY, withdrawable } });
const F3A_DEBTS: StubResponse = {
    url: F3A_DEBTS_URL, method: 'GET', status: 200,
    body: {
        page: 1, pageSize: 20, total: 3, amount: 12450, pages: 1,
        items: [
            { id: 'f3a-d1', who: 'Sahel Événements', whoKind: 'Partenaire', reason: 'Remboursement avancé par Event Village', eventTitle: 'Concert au bord du Fleuve', amount: 10500, remaining: 10500, since: '2026-11-03T18:20:00.000Z' },
            { id: 'f3a-d2', who: 'Teranga Prod', whoKind: 'Partenaire', reason: 'Frais SamirPay d’un remboursement', eventTitle: 'Soirée Gorée', amount: 1600, remaining: 1400, since: '2026-11-09T10:05:00.000Z' },
            { id: 'f3a-d3', who: 'Awa N.', whoKind: 'Parrain', reason: 'Commission de parrainage reprise après un remboursement', eventTitle: 'Soirée Gorée', amount: 550, remaining: 550, since: '2026-11-12T08:40:00.000Z' },
        ],
    },
};
const F3A_PAYMENTS: StubResponse = {
    url: F3A_PAYMENTS_URL, method: 'GET', status: 200,
    body: {
        status: 'ALL', page: 1, pageSize: 20, total: 412, pages: 21,
        items: [
            { id: 'f3a-p1', transactionReference: 'SP-2611-8F3A21', target: 'Billets', eventTitle: 'Concert au bord du Fleuve', encashedAt: '2026-11-16T13:58:00.000Z', amount: 21000, serviceFee: 1000, evNet: 650.75, status: 'SUCCESS', discrepancy: 0 },
            { id: 'f3a-p2', transactionReference: 'SP-2611-7C1B09', target: 'Billets', eventTitle: 'Soirée Gorée', encashedAt: '2026-11-16T11:12:00.000Z', amount: 21000, serviceFee: 1000, evNet: 325.37, status: 'PARTIAL', discrepancy: 0 },
            { id: 'f3a-p3', transactionReference: 'SP-2611-55E0D4', target: 'Billets', eventTitle: 'Soirée Gorée', encashedAt: '2026-11-15T21:47:00.000Z', amount: 10500, serviceFee: 500, evNet: 0, status: 'REFUND_PENDING', discrepancy: 0 },
            { id: 'f3a-p4', transactionReference: 'SP-2611-4A9F70', target: 'Billets', eventTitle: 'Festival Jazz sur le Fleuve', encashedAt: '2026-11-15T19:03:00.000Z', amount: 10500, serviceFee: 500, evNet: -157.5, status: 'REFUNDED', discrepancy: 0 },
            { id: 'f3a-p5', transactionReference: 'EV-TX-2611-0007', target: 'Abonnement', eventTitle: null, encashedAt: '2026-11-14T09:30:00.000Z', amount: 15000, serviceFee: 0, evNet: 14775, status: 'SUCCESS', discrepancy: 1 },
        ],
    },
};
const F3A_WAITING: StubResponse = {
    url: F3A_WAITING_URL, method: 'GET', status: 200,
    body: { lines: {
        toResume: { visible: true, unavailable: false, count: 2, amount: 17850 },
        refundsToPay: { visible: true, unavailable: false, count: 6, amount: 63000 },
        debts: { visible: true, unavailable: false, count: 3, amount: 12450 },
    } },
};

// ── Finition 3b : réponses imposées (aucune écriture : POST /api/admin/users est simulé) ──────────────────────────
const F3B_TODO_URL = /\/api\/admin\/todo(\?.*)?$/;
const F3B_ALL_LINES = ['to_resume', 'events_to_validate', 'partners_to_validate', 'events_suspended', 'cash_discrepancies', 'failed_sends', 'sms_cap', 'debts'];
const F3B_TODO: StubResponse = {
    url: F3B_TODO_URL, method: 'GET', status: 200,
    body: {
        lines: [
            { key: 'to_resume', count: 2, amount: 17850 },
            { key: 'events_to_validate', count: 3, oldest_at: '2026-11-14T09:00:00.000Z' },
            { key: 'partners_to_validate', count: 2, resubmitted: 1 },
            { key: 'events_suspended', count: 2, past: 1, upcoming: 1 },
            { key: 'cash_discrepancies', count: 1, amount: 2500, events_count: 1, events: [{ event_id: '00000000-0000-4000-8000-00000000f3b1', title: 'Soirée Gorée', count: 1 }] },
            { key: 'debts', count: 3, amount: 12450 },
        ],
        upToDate: ['failed_sends', 'sms_cap'], allowed: F3B_ALL_LINES, partial: false, computedAt: '2026-11-16T14:32:00.000Z',
    },
};
const F3B_TODO_EMPTY: StubResponse = {
    url: F3B_TODO_URL, method: 'GET', status: 200,
    body: { lines: [], upToDate: F3B_ALL_LINES, allowed: F3B_ALL_LINES, partial: false, computedAt: '2026-11-16T14:32:00.000Z' },
};
/** ADMIN qui n'a que « Consulter » et « Gérer les événements » : menu et « Mes droits » (le serveur garde la vraie session). */
const F3B_LIMITED_ADMIN_ME: StubResponse = {
    url: /\/api\/auth\/me(\?.*)?$/, method: 'GET', status: 200,
    body: {
        authenticated: true,
        user: { id: '00000000-0000-4000-8000-00000000f3b2', email: null },
        profile: { id: '00000000-0000-4000-8000-00000000f3b2', first_name: 'Awa', last_name: 'Ndiaye', phone: '+221770000032', status: 'ACTIF', role: 'ADMIN', roles: ['ADMIN'] },
        roles: ['ADMIN'], partner: null, admin_permissions: ['events.read', 'events.write'],
    },
};
const F3B_TODO_LIMITED: StubResponse = {
    url: F3B_TODO_URL, method: 'GET', status: 200,
    body: {
        lines: [{ key: 'events_to_validate', count: 3, oldest_at: '2026-11-14T09:00:00.000Z' }],
        upToDate: ['events_suspended', 'cash_discrepancies'], allowed: ['events_to_validate', 'events_suspended', 'cash_discrepancies'],
        partial: true, computedAt: '2026-11-16T14:32:00.000Z',
    },
};
const F3B_NEW_ADMIN_ID = '00000000-0000-4000-8000-00000000f3b3';
const F3B_USERS_EMPTY: StubResponse = { url: /\/api\/admin\/users(\?.*)?$/, method: 'GET', status: 200, body: { users: [] } };
const F3B_NEW_ADMIN_RIGHTS: StubResponse = {
    url: /\/api\/admin\/permissions\?adminId=/, method: 'GET', status: 200, body: { success: true, adminId: F3B_NEW_ADMIN_ID, assignedPermissions: [] },
};
/**
 * Design 1c (administration, point 4) : liste des comptes imposée (un administrateur, une contrôleuse, un client), pour
 * capturer la liste remplie et la fenêtre « Changer le rôle » ; aucune écriture (la fenêtre est fermée sans valider).
 */
const D1C_USERS: StubResponse = {
    url: /\/api\/admin\/users(\?.*)?$/, method: 'GET', status: 200,
    body: {
        users: [
            { id: '00000000-0000-4000-8000-00000000d1c1', first_name: 'Ousmane', last_name: 'Faye', phone: '+221 77 000 00 41', email: 'ousmane.faye@exemple.sn', role: 'ADMIN', status: 'ACTIF', referral_status: 'STANDARD', created_at: '2026-11-02T09:00:00.000Z', activation: null },
            { id: '00000000-0000-4000-8000-00000000d1c2', first_name: 'Khadija', last_name: 'Sarr', phone: '+221 76 000 00 42', email: '', role: 'CONTROLEUR', status: 'SUSPENDU', referral_status: 'STANDARD', created_at: '2026-11-05T09:00:00.000Z', activation: 'PENDING' },
            { id: '00000000-0000-4000-8000-00000000d1c3', first_name: 'Mamadou', last_name: 'Kébé', phone: '+221 78 000 00 43', email: 'mamadou.kebe@exemple.sn', role: 'CLIENT', status: 'ACTIF', referral_status: 'AMBASSADEUR', created_at: '2026-11-07T09:00:00.000Z', activation: null },
        ],
    },
};

// ── Finition 3d : réponses imposées (aucune écriture réelle : codes, numéro et étape de sécurité simulés) ─────────
const F3D_BACKUP_URL = /\/api\/admin\/security\/backup-codes(\?.*)?$/;
const F3D_BACKUP_STATUS: StubResponse = { url: F3D_BACKUP_URL, method: 'GET', status: 200, body: { remaining: 7, generated_at: '2026-11-02T09:15:00.000Z' } };
const F3D_BACKUP_NONE: StubResponse = { url: F3D_BACKUP_URL, method: 'GET', status: 200, body: { remaining: 0, generated_at: null } };
const F3D_BACKUP_CREATED: StubResponse = {
    url: F3D_BACKUP_URL, method: 'POST', status: 200,
    body: {
        ok: true, remaining: 10, generated_at: '2026-11-17T10:00:00.000Z',
        codes: ['K7M2Q-R9XWT', 'B4NHP-3ZC8D', 'TQ6W2-MV9KA', 'H3RX7-PE5NJ', 'Z8CFA-2LUQ6', 'D5VKM-W7T3R', 'P2JE9-XN4HC', 'U6GQ3-B8ZMW', 'A9TRL-5KD2F', 'M3WX8-HQ7PV'],
    },
};
const F3D_PHONE_START: StubResponse = {
    url: /\/api\/admin\/(security|users\/[^/]+)\/phone\/start(\?.*)?$/, method: 'POST', status: 200,
    body: { ok: true, request_id: '00000000-0000-4000-8000-00000000f3d1', expires_at: '2026-11-17T10:10:00.000Z' },
};
/** Fenêtre du code administrateur (nouvel appareil) : le serveur garde la vraie session, seul l'état lu est imposé. */
const F3D_STEP_UP_SMS: StubResponse = {
    url: /\/api\/admin\/step-up(\?.*)?$/, method: 'GET', status: 200,
    body: { required: 'ADMIN_SMS_REQUIRED', reason: null, idleMinutes: 30, phone: '+221 77 *** ** 67' },
};
/** Caisse de « ce soir » : une caisse fermée avec un écart de 2 500 F en attente de validation (point 4c). */
const F3D_CASH: StubResponse = {
    url: /\/api\/partner\/events\/[^/]+\/pilotage\/cash(\?.*)?$/, method: 'GET', status: 200,
    body: {
        shifts: [{
            id: '00000000-0000-4000-8000-00000000f3d4', controller_id: '00000000-0000-4000-8000-00000000f3d5', controller_name: 'Moussa Ndiaye',
            status: 'CLOTURE', opened_at: '2026-11-16T18:00:00.000Z', closed_at: '2026-11-16T23:40:00.000Z', opening_float: 20000,
            cash_collected: 147500, expected: 167500, declared: 165000, difference: -2500, justification: 'Monnaie rendue en trop à la porte Nord',
            pin_cosigned: true, discrepancy_validated_at: null, scan_count: 12, scan_amount: 126000, counter_count: 2, counter_amount: 21500,
        }],
        by_controller: [{ controller_id: '00000000-0000-4000-8000-00000000f3d5', name: 'Moussa Ndiaye', cash_collected: 147500, shifts: 1, open_shifts: 0 }],
        totals: { cash_collected: 147500, open: 0, closed: 1, difference: -2500 },
        pin: { hasPin: true, updatedAt: '2026-11-16T17:30:00.000Z' },
        computed_at: '2026-11-16T23:45:00.000Z',
    },
};

/**
 * Ouvre la fenêtre de création d'un compte. Lot « administrateurs par e-mail » (modification signalée au rapport) : plus
 * de choix « Administrateur » (un compte neuf n'a pas d'adresse vérifiée) ; la phrase dit le chemin (client, adresse
 * vérifiée, puis « Changer le rôle »).
 */
async function f3bOpenCreateAccount(page: Page): Promise<void> {
    await expectHeading(page, /^comptes et administrateurs$/i);
    await page.getByRole('button', { name: /^créer un compte$/i }).click();
    const dialog = anyDialog(page, /^créer un compte/i);
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: /^administrateur/i }), 'plus de création directe d’un administrateur').toHaveCount(0);
    await expect(dialog.getByText(/pour nommer un administrateur : créez le compte comme client avec son adresse e-mail/i)).toBeVisible();
}

/**
 * Lot « administrateurs par e-mail » : liste avec un administrateur et un client sans adresse vérifiée (mention
 * « E-mail non vérifié », bandeau du nombre) ; aucune écriture.
 */
const LADMEL_USERS: StubResponse = {
    url: /\/api\/admin\/users(\?.*)?$/, method: 'GET', status: 200,
    body: {
        users: [
            { id: '00000000-0000-4000-8000-00000000ad01', first_name: 'Ousmane', last_name: 'Faye', phone: '+221 77 000 00 41', email: 'ousmane.faye@exemple.sn', email_verified: false, role: 'ADMIN', status: 'ACTIF', referral_status: 'STANDARD', created_at: '2026-11-02T09:00:00.000Z', activation: null },
            { id: '00000000-0000-4000-8000-00000000ad02', first_name: 'Mamadou', last_name: 'Kébé', phone: '+221 78 000 00 43', email: '', email_verified: false, role: 'CLIENT', status: 'ACTIF', referral_status: 'STANDARD', created_at: '2026-11-07T09:00:00.000Z', activation: null },
        ],
        admins_without_email: 1,
    },
};
/** Promotion simulée (aucune écriture) : réponse de « Changer le rôle » pour Mamadou Kébé (D1C_USERS, adresse vérifiée). */
const LADMEL_PROMOTE: StubResponse = {
    url: /\/api\/admin\/users\/00000000-0000-4000-8000-00000000d1c3\/role$/, method: 'POST', status: 200,
    body: { ok: true, role_after: 'ADMIN', roles: ['ADMIN', 'CLIENT'] },
};

/** Chiffres en place (plus aucun squelette « Chargement : … »). */
async function f3aFiguresReady(page: Page): Promise<void> {
    await expectHeading(page, /^finance$/i);
    await expect(page.getByRole('heading', { name: /^gagné par event village$/i })).toBeVisible();
    await expect(page.locator('[aria-busy="true"][aria-label^="Chargement :"]')).toHaveCount(0);
}

/**
 * Lot 9 bis : « Versements à reprendre » de /admin/finance (RefundsToRetry, contrat 5.1) chargé : titre exact, ligne
 * « Retrait » (retraits compris, R10), conseil exact d'un versement incertain sans identifiant (B2), puis un bouton
 * « Renvoyer » par ligne où can_resend n'est pas faux et un « Marquer versé » par ligne où can_mark_paid est vrai
 * (R51 : boutons conditionnés), et plus aucun « Relancer » (route retry supprimée, B4). Lot 9 ter (A.2.6) : un
 * « Constater non versé » par ligne où can_mark_not_sent est vrai (jamais grisé, absent ailleurs).
 */
async function cashoutsReady(page: Page): Promise<{ resend: Locator; markPaid: Locator; markNotSent: Locator }> {
    await expect(page.getByRole('heading', { name: /^versements à reprendre$/i })).toBeVisible();
    await expect(page.getByText(/^retrait$/i).filter({ visible: true }).first(), 'ligne « Retrait » (retraits compris, R10)').toBeVisible();
    await expect(page.getByText(ADVICE_UNCERTAIN_NO_ID).filter({ visible: true }).first(), 'conseil d’un versement incertain sans identifiant (B2)').toBeVisible();
    const resend = page.getByRole('button', { name: /^renvoyer/i }).filter({ visible: true });
    const markPaid = page.getByRole('button', { name: /^marquer versé/i }).filter({ visible: true });
    await expect(resend, 'un bouton « Renvoyer » par ligne où can_resend n’est pas faux').toHaveCount(CASHOUTS_RESENDABLE);
    await expect(markPaid, 'un bouton « Marquer versé » par ligne où can_mark_paid est vrai').toHaveCount(CASHOUTS_MARKABLE);
    await expect(page.getByRole('button', { name: /^relancer/i }), 'plus aucun « Relancer » (B4)').toHaveCount(0);
    const markNotSent = page.getByRole('button', { name: /^constater non versé/i }).filter({ visible: true });
    await expect(markNotSent, 'un bouton « Constater non versé » par ligne où can_mark_not_sent est vrai (lot 9 ter, A.2.4)').toHaveCount(CASHOUTS_NOT_SENT);
    return { resend, markPaid, markNotSent };
}

// ── Lot 9 : invitations, découverte, compte ─────────────────────────────────

/** Onglet « Invitations » du pilotage ouvert par ?tab=invitations (libellés figés, contrat 5.1). */
async function invitationsReady(page: Page): Promise<void> {
    await expect(page.getByRole('tab', { name: /^invitations/i })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('button', { name: /^envoyer les invitations$/i })).toBeVisible();
}

/** Déclencheur de recherche visible selon la largeur : loupe sous lg, champ dès lg (les deux sont dans le DOM). */
function searchTrigger(page: Page): Locator {
    return page.locator('[data-ev-search]').filter({ visible: true }).first();
}

// ── Lot 9 bis : versements, droits, transferts, email (contrat 7.3) ─────────

const TRANSFER_URL = /\/api\/tickets\/[^/]+\/transfer$/;
/** Contrat 4.2 : refus d'une action sensible sans mot de passe saisi depuis moins de 10 minutes (R57). */
const PASSWORD_CONFIRMATION_REQUIRED = {
    error: 'Par sécurité, saisissez votre mot de passe pour continuer.', code: 'PASSWORD_CONFIRMATION_REQUIRED',
};
/** Aide exacte de PasswordChangeDialog (contrat 5.42). */
// Lot 9 quinquies (A7 : AUTH-11 ; modification signalée au rapport) : règle commune, 10 caractères, sans composition imposée
// (PASSWORD_HINT de lib/auth/password-rules.ts)
const PASSWORD_RULES_HELP = '10 caractères au moins. Une phrase de plusieurs mots est idéale ; majuscules et caractères spéciaux sont facultatifs.';
/** Jeton factice de /verify-email : la page ne valide rien au chargement (contrat 4.6), il n'est jamais envoyé. */
const VERIFY_EMAIL_TOKEN = 'e2e-jeton-factice-jamais-envoye-0123456789abcdef';
const VERIFY_EMAIL_API = '/api/account/email/verify';

/** Boîte de dialogue ouverte, modale simple ou de confirmation (ConfirmDialog). */
function anyDialog(page: Page, name?: RegExp): Locator {
    return name
        ? page.getByRole('dialog', { name }).or(page.getByRole('alertdialog', { name }))
        : page.getByRole('dialog').or(page.getByRole('alertdialog'));
}

/** Fiche partenaire d'un compte organisateur du seed de démonstration (erreur explicite si le seed ne l'a pas écrite). */
function partnerIdOf(i: DemoIds | null, key: DemoAccountKey): string {
    const id = ids(i).accounts[key].partnerId;
    if (!id) throw new Error(`[e2e] demo-ids.json : accounts.${key}.partnerId absent (fiche partenaire du seed de démonstration)`);
    return id;
}

/** Écran existant prolongé d'un contrôle après ses propres actions. */
function withExtraActions(screen: Screen, extra: (c: ScreenContext) => Promise<void>): Screen {
    return {
        ...screen,
        actions: async (c) => {
            if (screen.actions) await screen.actions(c);
            await extra(c);
        },
    };
}

/** Requêtes déjà parties vers un chemin d'API, lues dans le minutage des ressources de la page. */
async function requestsTo(page: Page, pathname: string): Promise<number> {
    return page.evaluate((p) => performance.getEntriesByType('resource').filter((e) => new URL(e.name).pathname === p).length, pathname);
}

// ── Lot 9 ter : zones, portes, liste des invités, stock, versements (contrat 7.1 à 7.4) ──

/** Clés de la graine v4 (D.3.2, fix(9t.seed), vague F). */
type Lot9terEventKey = Extract<DemoEventKey, 'zones' | 'dernieresPlaces'>;

/** Événement de la graine v4 lu par sa clé ; erreur explicite si le seed ne l'a pas écrit (capture rouge). */
function seedEvent(i: DemoIds | null, key: Lot9terEventKey): DemoEvent {
    const event: DemoEvent | undefined = ids(i).events[key];
    if (!event?.id) throw new Error(`[e2e] demo-ids.json : events.${key} absent (graine v4 du lot 9 ter, fix(9t.seed))`);
    return event;
}

/** Plein écran du résultat (CombatFlashOverlay). */
function scanOverlay(page: Page): Locator {
    return page.locator('[data-scan-state="result"]');
}

/** Jeton scan-used du lot 9 ter (#991B1B, C.2.4), tel que getComputedStyle le rend. */
const SCAN_USED_RED = 'rgb(153, 27, 27)';

/** Zones et portes des réponses imposées du scanner : identifiants inconnus de la base (C.6). */
const ZONE_ENTREE_VIP = { id: '00000000-0000-4000-8000-000000000911', name: 'Entrée VIP', kind: 'ENTREE', implicit: false };
const ZONE_ENTREE_GENERALE = { id: '00000000-0000-4000-8000-000000000912', name: 'Entrée générale', kind: 'ENTREE', implicit: false };
const ZONE_CARRE_VIP = { id: '00000000-0000-4000-8000-000000000913', name: 'Carré VIP', kind: 'CONTROLE', implicit: false };
const GATE_VIP = { id: '00000000-0000-4000-8000-000000000921', name: 'Porte VIP' };
const GATE_NORD = { id: '00000000-0000-4000-8000-000000000922', name: 'Porte Nord' };
const GATE_ACCES_CARRE = { id: '00000000-0000-4000-8000-000000000923', name: 'Accès carré' };
const SCAN_TICKET_VIP = { ...SCAN_TICKET, category: 'VIP' };
/** Consigne d'entrée de la capture scanner-accepte-consigne (C.6, mot pour mot). */
const ENTRY_INSTRUCTION_VIP = 'Remettre bracelet doré — orienter vers le carré VVIP';

/** Texte exact de GATE_REQUIRED au scan (contrat 11.3). */
const GATE_REQUIRED_MESSAGE = 'Aucune porte ne vous est attribuée : demandez à l’organisateur de vous en attribuer une. Rien n’a été validé.';

/** Plein écran attendu : résultat, famille de couleur (data-scan-category) et textes exacts de C.2.4. */
async function expectScanLines(page: Page, category: string, lines: readonly string[]): Promise<void> {
    const overlay = scanOverlay(page);
    await expect(overlay, `famille du résultat (C.2.4) : ${category}`).toHaveAttribute('data-scan-category', category);
    for (const line of lines) {
        await expect(overlay.getByText(line, { exact: true }).first(), `texte exact du plein écran (C.2.4) : « ${line} »`).toBeVisible();
    }
}

const GUESTS_URL = /\/api\/controller\/scan\/guests$/;
/** Réponse imposée de POST /api/controller/scan/guests (C.6) : deux billets d'un même invité, identifiants inconnus de la base. */
const GUEST_SEARCH_STUB = {
    items: [{
        guest_name: 'Awa Diop', category: 'VIP', ticket_count: 2,
        ticket_ids: ['00000000-0000-4000-8000-000000000941', '00000000-0000-4000-8000-000000000942'],
    }],
    truncated: false,
};

/**
 * Liste des invités du scanner (C.3.5) : ouverture depuis « Plus » (lot « Pouce »), saisie des 4 derniers chiffres,
 * recherche envoyée avec `query` (corps de la route, C.3.4), carte de l'invité de la réponse imposée.
 */
async function searchGuestList(page: Page): Promise<void> {
    await chooseMore(page, /^liste des invités/i);
    await expect(page.getByRole('heading', { name: /^liste des invités$/i })).toBeVisible();
    await page.getByLabel(/^numéro de l.invité/i).fill('4567');
    const sent = page.waitForRequest((r) => GUESTS_URL.test(new URL(r.url()).pathname) && r.method() === 'POST');
    await page.getByRole('button', { name: /^rechercher$/i }).click();
    const body = (await sent).postDataJSON() as { query?: unknown } | null;
    expect(body?.query, 'recherche envoyée avec les 4 chiffres saisis (C.3.4)').toBe('4567');
    await expect(page.getByText('Awa Diop', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('2 billets', { exact: true }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /^choisir/i }), 'un bouton « Choisir » par invité trouvé').toHaveCount(1);
}

/** Lot 9 ter (B.6) : retrait en cours depuis 2 h, marqué retardé par le serveur. */
const TWO_HOURS_AGO = new Date(Date.now() - 2 * 3_600_000).toISOString();

/** Réponse imposée de GET /api/finance/balance (B.6) : un retrait PROCESSING retardé, identifiant inconnu de la base. */
function delayedWithdrawalBalance(account: 'ORGANISATEUR' | 'PARRAINAGE'): Record<string, unknown> {
    return {
        account_kind: account, available: 4000, pending: 0, next_available_at: null, in_progress: 6000, debt: 0, frozen: 0,
        withdrawable: 4000, withdrawal_min_amount: 5000, withdrawal_fee_rate: 1, history: [],
        withdrawals: [{
            id: '00000000-0000-4000-8000-000000000901', gross_amount: 6000, fee_amount: 60, net_amount: 5940, status: 'PROCESSING',
            operator: 'WAVE', phone_number: '771234567', withdrawal_method: 'MOBILE_MONEY', created_at: TWO_HOURS_AGO, processed_at: null,
            rejection_reason: null, effective_status: 'PROCESSING', delayed: true,
        }],
    };
}

/** Badge « Retardé » et phrase des deux écrans de retraits (0.9). */
async function delayedWithdrawalReady(page: Page): Promise<void> {
    await expect(page.getByText('Retardé', { exact: true }).filter({ visible: true }).first(), 'badge « Retardé » (delayed servi par le serveur)').toBeVisible();
    // Lot UX-B : aux finances, la phrase continue (« Vous n’avez rien à faire… » + lien d’aide) — début de phrase épinglé.
    const phrase = page.getByText(/Retardé : l’équipe Event Village s’en occupe\./).filter({ visible: true }).first();
    await expect(phrase).toBeVisible();
    // Design 1c (E-03, N-02) + lot UX-B : un retrait retardé n'est jamais dit « Versé » ni « envoyé » ; son montant est « Montant que vous recevrez : … »
    await expect(page.getByText(/^Montant que vous recevrez : 5\s940\sF\sCFA · frais : 60\sF\sCFA$/).filter({ visible: true }).first(), 'retrait retardé : « Montant que vous recevrez »').toBeVisible();
    await expect(page.getByText(/^Versé/).filter({ visible: true }), 'retrait retardé : aucun « Versé »').toHaveCount(0);
    await revealCenter(phrase);
}

/**
 * Fiche admin imposée (B.6) au format d'AdminEventsService.getEventSheet : événement SUSPENDU dont la fin est passée,
 * seule action « Clore l’événement » avec motif. Identifiants inconnus de la base : une clôture envoyée par erreur ne
 * toucherait aucun événement réel.
 */
const CLOSING_SHEET = {
    event: {
        id: '00000000-0000-4000-8000-000000000931', title: 'Festival des Lumières de Saint-Louis', status: 'SUSPENDU',
        description: 'Trois scènes sur les quais, musiques mandingues et mbalax jusqu’à l’aube.', category: 'FESTIVAL', image_url: null,
        start_date: '2026-11-01', start_time: '20:00', end_date: '2026-11-02', end_time: '02:00', location: 'Quai Henri Jay', city: 'Saint-Louis',
        capacity: 800, program: [], practical_info: null, created_at: '2026-10-10T09:00:00.000Z', updated_at: '2026-11-01T18:00:00.000Z',
    },
    categories: [{
        id: '00000000-0000-4000-8000-000000000932', name: 'Standard', description: null, price: 5000, total_quantity: 600,
        sale_start: null, sale_end: null, max_per_order: 10, sale_online: true, sale_counter: true, is_active: true,
    }],
    organizer: {
        id: '00000000-0000-4000-8000-000000000933', company_name: 'Ndar Événements', commercial_name: null, phone: '+221771234567', email: null,
        city: 'Saint-Louis', status: 'VALIDE', contact_name: 'Mariama Sall', contact_phone: '+221771234567', contact_email: null,
    },
    history: [
        {
            id: '00000000-0000-4000-8000-000000000934', old_status: 'PUBLIE', new_status: 'SUSPENDU', actor_role: 'ADMIN', actor_name: 'Ousmane Diallo',
            reason: 'Lieu fermé par arrêté préfectoral : en attente d’une nouvelle date.', channel: 'TRANSITION', created_at: '2026-11-01T18:00:00.000Z',
        },
        {
            id: '00000000-0000-4000-8000-000000000935', old_status: null, new_status: 'BROUILLON', actor_role: 'PARTENAIRE', actor_name: 'Mariama Sall',
            reason: null, channel: 'CREATION', created_at: '2026-10-10T09:00:00.000Z',
        },
    ],
    actions: {
        status: 'SUSPENDU', actions: [{ to: 'TERMINE', label: 'Clore l’événement', reason_required: true }], can_edit: false, can_cancel: false,
        last_reason: { kind: 'SUSPENSION', reason: 'Lieu fermé par arrêté préfectoral : en attente d’une nouvelle date.', at: '2026-11-01T18:00:00.000Z' },
    },
    cancellation: null,
};

const ENTRIES_URL = /\/api\/partner\/events\/[^/]+\/pilotage\/entries$/;
const ENTRIES_GATE_NORD = '00000000-0000-4000-8000-000000000951';
const ENTRIES_GATE_SUD = '00000000-0000-4000-8000-000000000952';
const ENTRIES_GATE_CARRE = '00000000-0000-4000-8000-000000000953';
const ENTRIES_ZONE_GENERALE = '00000000-0000-4000-8000-000000000954';
const ENTRIES_ZONE_CARRE = '00000000-0000-4000-8000-000000000955';
/** 30 minutes de débit (heure de Dakar), les 5 dernières à 11 entrées : 2,2 par minute. */
const ENTRIES_BY_MINUTE = Array.from({ length: 30 }, (_, k) => ({
    start: `2026-11-07T20:${String(30 + k).padStart(2, '0')}:00`,
    accepted: k >= 25 ? [2, 3, 2, 2, 2][k - 25] : (k * 3) % 5,
}));
/**
 * PilotageEntries complet d'un événement à zones (D.3.1) : réponse imposée de GET …/pilotage/entries, toutes les clés
 * actuelles gardées (pilotage_entries) et celles du lot 9 ter (F46, D.1.3). Totaux cohérents : 112 entrées (Porte Nord 64,
 * Porte Sud 48), 17 refus (zones 14 + 3, motifs 8 + 4 + 3 + 2), 180 attendus (catégories et origines).
 */
const ENTRIES_ZONES_STUB = {
    ok: true, event_id: '00000000-0000-4000-8000-000000000950',
    total: 112, counter: 4, refused: 17, cash_pending: 0,
    by_scanner: [
        { scanner_id: '00000000-0000-4000-8000-000000000961', name: 'Moussa Ndiaye', role: 'CONTROLEUR', entry_point: null, gate: 'Porte Nord', assigned: true, active: true, accepted: 64, refused: 2, incidents: 0, last_activity_at: '2026-11-07T20:58:00.000Z', last_incident_at: null },
        { scanner_id: '00000000-0000-4000-8000-000000000962', name: 'Aminata Sow', role: 'CONTROLEUR', entry_point: null, gate: 'Porte Sud', assigned: true, active: true, accepted: 48, refused: 12, incidents: 0, last_activity_at: '2026-11-07T20:59:00.000Z', last_incident_at: null },
        { scanner_id: '00000000-0000-4000-8000-000000000963', name: 'Khady Diouf', role: 'CONTROLEUR', entry_point: null, gate: 'Accès carré', assigned: true, active: true, accepted: 0, refused: 3, incidents: 0, last_activity_at: '2026-11-07T20:57:00.000Z', last_incident_at: null },
        { scanner_id: '00000000-0000-4000-8000-000000000964', name: 'Cheikh Fall', role: 'CONTROLEUR', entry_point: null, gate: 'Porte Sud', assigned: true, active: false, accepted: 0, refused: 0, incidents: 0, last_activity_at: null, last_incident_at: null },
    ],
    by_entry_point: [
        { entry_point: 'Porte Nord', accepted: 64, refused: 2 },
        { entry_point: 'Porte Sud', accepted: 48, refused: 12 },
        { entry_point: 'Accès carré', accepted: 0, refused: 3 },
    ],
    by_category: [
        { category_id: '00000000-0000-4000-8000-000000000971', name: 'SIMPLE', expected: 120, accepted: 70 },
        { category_id: '00000000-0000-4000-8000-000000000972', name: 'VIP', expected: 45, accepted: 30 },
        { category_id: '00000000-0000-4000-8000-000000000973', name: 'VVIP', expected: 15, accepted: 12 },
    ],
    by_quarter: [
        { start: '2026-11-07T20:00:00', accepted: 30, refused: 3 },
        { start: '2026-11-07T20:15:00', accepted: 38, refused: 5 },
        { start: '2026-11-07T20:30:00', accepted: 26, refused: 6 },
        { start: '2026-11-07T20:45:00', accepted: 18, refused: 3 },
    ],
    refusals_by_reason: [
        { result: 'invalid', label: 'Billet invalide', count: 8 },
        { result: 'already_used', label: 'Billet déjà utilisé', count: 4 },
        { result: 'wrong_zone', label: 'Mauvaise zone', count: 3 },
        { result: 'not_entered', label: 'Pas encore entré', count: 2 },
    ],
    repeated_attempts: [],
    incidents: [],
    configured: true,
    zone_checks: 21,
    by_zone: [
        { zone_id: ENTRIES_ZONE_GENERALE, name: 'Entrée générale', kind: 'ENTREE', implicit: false, expected: 180, entered: 112, checked: null, refused: 14 },
        { zone_id: ENTRIES_ZONE_CARRE, name: 'Carré VIP', kind: 'CONTROLE', implicit: false, expected: 30, entered: null, checked: 21, refused: 3 },
    ],
    by_gate: [
        { gate_key: ENTRIES_GATE_NORD, gate_id: ENTRIES_GATE_NORD, name: 'Porte Nord', zone_id: ENTRIES_ZONE_GENERALE, zone_name: 'Entrée générale', accepted: 64, refused: 2, controllers_assigned: 1, rate_per_minute: 1.4, controllers_active: 1 },
        { gate_key: ENTRIES_GATE_SUD, gate_id: ENTRIES_GATE_SUD, name: 'Porte Sud', zone_id: ENTRIES_ZONE_GENERALE, zone_name: 'Entrée générale', accepted: 48, refused: 12, controllers_assigned: 2, rate_per_minute: 0.8, controllers_active: 1 },
        { gate_key: ENTRIES_GATE_CARRE, gate_id: ENTRIES_GATE_CARRE, name: 'Accès carré', zone_id: ENTRIES_ZONE_CARRE, zone_name: 'Carré VIP', accepted: 0, refused: 3, controllers_assigned: 1, rate_per_minute: 0, controllers_active: 1 },
    ],
    by_origin: [
        { origin: 'ONLINE', label: 'En ligne', expected: 160, entered: 98 },
        { origin: 'COUNTER', label: 'Guichet', expected: 6, entered: 4 },
        { origin: 'FREE', label: 'Gratuit', expected: 4, entered: 0 },
        { origin: 'INVITATION', label: 'Invitation', expected: 10, entered: 10 },
    ],
    guest_list: {
        count: 1,
        items: [{
            scan_id: '00000000-0000-4000-8000-000000000981', at: '2026-11-07T20:12:00.000Z', category: 'VIP', gate: 'Porte Nord',
            zone: 'Entrée générale', controller: 'Moussa Ndiaye', guest_name: 'Awa Diop',
        }],
    },
    rate: { window_minutes: 5, per_minute: 2.2, by_minute: ENTRIES_BY_MINUTE },
    controllers: { window_minutes: 10, assigned: 4, active: 3 },
    alert_settings: { threshold: 10, minutes: 5 },
    alerts: [{ gate_key: 'porte-sud', name: 'Porte Sud', zone_name: 'Entrée générale', refused: 12, window_minutes: 5, threshold: 10 }],
    computed_at: '2026-11-07T21:00:00.000Z',
};

/** Onglet Équipe de l'événement à zones de la graine v4 (organisateur). */
function zonesTeamPath(i: DemoIds | null): string {
    return `/partner/events/${seedEvent(i, 'zones').id}?tab=equipe`;
}

/**
 * Finition 2b (B, E-23) : étape « Contrôle à l'entrée » du formulaire de modification de l'événement à zones de la graine
 * v4 (cible de « Modifier les portes et les couleurs ») ; l'éditeur des zones a quitté l'onglet Équipe.
 */
function zonesStepPath(i: DemoIds | null): string {
    return `/partner/events/${seedEvent(i, 'zones').id}/edit?etape=controle`;
}

/** Onglet Équipe ouvert (?tab=equipe). */
async function teamTabReady(page: Page): Promise<void> {
    await expectPilotage(page, 'equipe'); // lot « Pouce » (recalé, signalé au rapport) : onglet « Entrées », rubrique « Équipe »
}

/** Éditeur des zones chargé avec les deux zones et les trois portes de la graine v4 (D.3.2), à l'étape du formulaire. */
async function zonesEditorReady(page: Page): Promise<Locator> {
    await expect(page.getByRole('heading', { name: /^contrôle à l.entrée \(facultatif\)$/i }), 'étape « Contrôle à l’entrée » ouverte')
        .toBeVisible({ timeout: 30_000 });
    const heading = page.getByRole('heading', { name: /^zones et portes$/i });
    await expect(heading, 'section « Zones et portes » de l’étape « Contrôle à l’entrée »').toBeVisible({ timeout: 30_000 });
    const zoneNames = page.getByLabel(/^nom de la zone/i);
    await expect(zoneNames, 'deux zones de la graine v4').toHaveCount(2);
    await expect(zoneNames.nth(0)).toHaveValue('Entrée générale');
    await expect(zoneNames.nth(1)).toHaveValue('Carré VIP');
    await expect(page.getByLabel(/^nom de la porte/i), 'trois portes de la graine v4').toHaveCount(3);
    return heading;
}

// ── Lot 10b : salles de fête (graine v5, DemoIds.halls) ─────────────────────

/**
 * Lot 10b : préchargement (next/link) de « Voir le détail » de la notification « Réservation demandée » du client de
 * démonstration (graine v5) : la page /halls/reservations/<id> répond 404 tant que l'interrupteur des salles est fermé,
 * ce qui est le cas de toute capture hors des écrans des salles. 404 attendu sur la liste des notifications du client
 * (modification signalée : constat produit, un lien de notification mène à un service fermé).
 */
export const HALL_RESERVATION_PREFETCH = /\/halls\/reservations\/[0-9a-f-]{36}(\?_rsc=[^/]*)?$/;

function demoHall(i: DemoIds | null, key: DemoHallKey): DemoHall {
    const hall = ids(i).halls?.[key];
    if (!hall?.id) throw new Error(`[e2e] demo-ids.json : halls.${key} absent (graine v5 du lot 10b)`);
    return hall;
}

/** Titre de niveau 1 au nom exact d'une salle du seed (fiche, réservation, administration). */
async function hallHeading(page: Page, name: string): Promise<void> {
    await expect(page.getByRole('heading', { level: 1, name, exact: true })).toBeVisible({ timeout: 30_000 });
}

/** Fiche d'une salle de la partenaire : titre, puis calendrier des réservations chargé. */
async function partnerHallSheetReady(c: ScreenContext): Promise<Locator> {
    await hallHeading(c.page, demoHall(c.ids, 'validee').name);
    const calendar = c.page.locator('#calendrier');
    await expect(calendar.getByRole('heading', { level: 2, name: /^calendrier des réservations$/i })).toBeVisible();
    await expect(calendar.locator('[aria-busy="true"]'), 'réservations du mois chargées').toHaveCount(0, { timeout: 30_000 });
    return calendar;
}

/**
 * Calendrier de la salle validée ouvert sur le mois de la réservation du client (J+24 au seed : ce mois-ci ou le suivant).
 * Jours de Dakar (UTC toute l'année), comme HallCalendar ; la réservation doit figurer dans la liste du mois.
 */
async function showReservationMonth(c: ScreenContext): Promise<void> {
    const calendar = await partnerHallSheetReady(c);
    const { id, startDate } = ids(c.ids).halls.reservation;
    const now = new Date();
    const months = (Number(startDate.slice(0, 4)) - now.getUTCFullYear()) * 12 + (Number(startDate.slice(5, 7)) - 1 - now.getUTCMonth());
    for (let k = 0; k < months; k++) await calendar.getByRole('button', { name: /^mois suivant$/i }).click();
    await expect(calendar.locator(`a[href="/partner/halls/reservations/${id}"]`), `réservation du ${startDate} dans la liste du mois`).toBeVisible({ timeout: 30_000 });
    await expect(calendar.locator('[aria-busy="true"]')).toHaveCount(0);
    // Haut du calendrier en haut de la fenêtre (scroll-mt-24 : sous l'en-tête fixe)
    await calendar.evaluate((el) => el.scrollIntoView({ block: 'start' }));
}

// ── Lot 11b : tables (graine v6, DemoIds.tables) ────────────────────────────

function demoVenue(i: DemoIds | null, key: DemoVenueKey): DemoVenue {
    const venue = ids(i).tables?.[key];
    if (!venue?.id) throw new Error(`[e2e] demo-ids.json : tables.${key} absent (graine v6 du lot 11b)`);
    return venue;
}

function demoTableReservation(i: DemoIds | null, key: DemoTableReservationKey): DemoTableReservation {
    const r = ids(i).tables?.reservations?.[key];
    if (!r?.id) throw new Error(`[e2e] demo-ids.json : tables.reservations.${key} absent (graine v6 du lot 11b)`);
    return r;
}

/** « 20:00 » → « 20 h », « 19:30 » → « 19 h 30 » (comme hmText de lib/tables/views.ts). */
function hmLabel(time: string): string {
    const [h, m] = time.split(':');
    return m === '00' ? `${Number(h)} h` : `${Number(h)} h ${m}`;
}

/** Fiche d'un établissement, choix gardé dans l'adresse (components/tables/client/booking-choice.ts). */
function venueSheetPath(i: DemoIds | null, key: DemoVenueKey, choice: Record<string, string>): string {
    return `/tables/${demoVenue(i, key).id}?${new URLSearchParams(choice).toString()}`;
}

/** Fiche du restaurant : titre, panneau « Réserver une table », pastilles du jour choisi et devis de la base. */
async function venueSheetReady(c: ScreenContext): Promise<void> {
    await hallHeading(c.page, demoVenue(c.ids, 'restaurant').name);
    await expect(c.page.getByRole('heading', { level: 2, name: /^réserver une table$/i })).toBeVisible();
    await expect(c.page.getByRole('button', { name: '20 h', exact: true }), 'pastille de 20 h libre').toBeVisible({ timeout: 30_000 });
    await expect(c.page.getByText(/^total à payer$/i).first(), 'devis de la base (acompte de 4 personnes)').toBeVisible({ timeout: 30_000 });
}

/** Planning du jour d'un établissement : titre, frise du jour chargée. */
async function planningReady(c: ScreenContext, key: DemoVenueKey): Promise<void> {
    await hallHeading(c.page, demoVenue(c.ids, key).name);
    await expect(c.page.locator('#planning-frise'), 'frise du jour').toBeVisible({ timeout: 30_000 });
}

/** Détail d'une réservation côté établissement : « 2 personnes à 19 h 30 ». */
async function partnerReservationHeading(c: ScreenContext, key: DemoTableReservationKey, guests: number): Promise<void> {
    const name = `${guests} personne${guests > 1 ? 's' : ''} à ${hmLabel(demoTableReservation(c.ids, key).time)}`;
    await expect(c.page.getByRole('heading', { level: 1, name, exact: true })).toBeVisible({ timeout: 30_000 });
}

/**
 * Lot 11b : confirmation après une demande au Petit Jardin (gratuit, acceptation manuelle). Aucune écriture : la réponse de
 * POST /api/restaurants/reserve-table est imposée (identifiant inconnu de la base), la relecture de la réservation reçoit
 * une réponse vide (la confirmation garde l'état de la réponse) ; le client du seed a déjà ses trois réservations non
 * payées, la base refuserait une quatrième (tables.max_pending_per_client).
 */
const FAKE_TABLE_RESERVATION_ID = '00000000-0000-4000-8000-0000000011b0';
const CONFIRMATION_DAY = new Date(Date.now() + 5 * 86_400_000).toISOString().slice(0, 10);
const CONFIRMATION_RESPONSE_DUE = new Date(Date.now() + 3 * 3_600_000).toISOString();

/**
 * Lot « Next 16 » — journal de la capture « billet en vignette hors ligne » (rouge aux runs complets 930 et 953 : lot jamais
 * enregistré en 60 s, cause non trouvée) : réponses de GET /api/tickets (disponibilité hors ligne de chaque billet),
 * réponses de /api/tickets/[id]/offline-codes (statut, code de refus), issues de chaque téléchargement demandé (annonce
 * `ev:offline-download` de components/tickets/OfflineTicketsSync.tsx : saved, fresh, not_yet, refused, rate_limited,
 * network, signed_out, storage, server ; `unavailable` si le serveur dit le billet hors fenêtre) et messages
 * « [hors-ligne] » de la console. Imprimé au journal de l'e2e, lignes « [vignette] ».
 */
interface OfflineJournalLine { at: number; what: string }
const offlineJournals = new WeakMap<Page, { t0: number; lines: OfflineJournalLine[] }>();

async function startOfflineJournal(page: Page, context: BrowserContext): Promise<void> {
    const journal = { t0: Date.now(), lines: [] as OfflineJournalLine[] };
    offlineJournals.set(page, journal);
    const add = (what: string) => journal.lines.push({ at: Date.now() - journal.t0, what });
    await context.addInitScript(() => {
        const w = window as unknown as { __evOfflineDownloads?: unknown[] };
        w.__evOfflineDownloads = [];
        window.addEventListener('ev:offline-download', (e) => {
            w.__evOfflineDownloads?.push({ at: Math.round(performance.now()), ...(e as CustomEvent).detail });
        });
    });
    page.on('response', (res) => {
        const url = new URL(res.url());
        if (/^\/api\/tickets\/[^/]+\/offline-codes$/.test(url.pathname)) {
            const ticket = url.pathname.split('/')[3];
            void res.json().then(
                (b: { code?: unknown; count?: unknown }) => add(`offline-codes ${ticket} → HTTP ${res.status()}${res.ok() ? ` (${String(b.count)} codes)` : ` ${String(b.code ?? '')}`}`),
                () => add(`offline-codes ${ticket} → HTTP ${res.status()} (corps illisible)`),
            );
        } else if (url.pathname === '/api/tickets' && res.request().method() === 'GET') {
            void res.json().then(
                (b: { tickets?: Array<{ id: string; status?: string; offline?: { available?: boolean; reason?: string } | null }> }) => add(
                    `GET /api/tickets → HTTP ${res.status()} : ${(b.tickets ?? []).map((t) => `${t.id.slice(0, 8)} ${t.status ?? '?'} hors ligne=${t.offline ? (t.offline.available ? 'oui' : `non (${t.offline.reason ?? '?'})`) : 'inconnu'}`).join(' ; ')}`),
                () => add(`GET /api/tickets → HTTP ${res.status()} (corps illisible)`),
            );
        }
    });
    page.on('console', (m) => { if (m.text().startsWith('[hors-ligne]')) add(`console ${m.type()} : ${m.text()}`); });
}

async function printOfflineJournal(page: Page, ticketId: string, verdict: string): Promise<void> {
    const journal = offlineJournals.get(page);
    const downloads = await page.evaluate(() => (window as unknown as { __evOfflineDownloads?: unknown[] }).__evOfflineDownloads ?? null).catch((err: unknown) => `illisible (${err instanceof Error ? err.message.split('\n')[0] : String(err)})`);
    const lines = [
        `[vignette] ${verdict} · billet ${ticketId} · ${journal ? `${Date.now() - journal.t0} ms depuis le chargement` : 'journal absent'}`,
        ...(journal?.lines ?? []).map((l) => `[vignette]   +${l.at} ms ${l.what}`),
        `[vignette]   issues des téléchargements (ev:offline-download, ms depuis l'ouverture de la page) : ${JSON.stringify(downloads)}`,
    ];
    console.log(lines.join('\n'));
}

function tabScreen(id: string, titre: string, where: Pilotage): Screen {
    return {
        id, titre, role: 'organisateur', needsIds: true, path: pilotage('ceSoir'),
        actions: async ({ page }) => openPilotage(page, where),
    };
}

/**
 * Lot « joie/confettis » : relais de l'opérateur posé avant le chargement de /paiement/<id>, comme le fait la fenêtre de
 * paiement avant d'ouvrir la page de suivi (paiement lancé depuis cet onglet).
 */
/** Pastille de la fête sous le titre « Paiement confirmé » : le rond vert « confirmé », au-dessus du titre, reste visible. */
async function expectJoyPillBelowTitle(page: Page): Promise<void> {
    const pill = await page.locator('[data-ev-joie-message]').boundingBox();
    const title = await page.locator('#payment-status-title').boundingBox();
    expect(pill, 'pastille de la fête').not.toBeNull();
    expect(title, 'titre « Paiement confirmé »').not.toBeNull();
    expect(pill!.y, `pastille (haut ${pill!.y}) sous le titre (bas ${title!.y + title!.height})`).toBeGreaterThanOrEqual(title!.y + title!.height);
}

function setJoyRelay(): void {
    const m = /^\/paiement\/([0-9a-f-]{36})$/.exec(window.location.pathname);
    if (m) window.sessionStorage.setItem(`event-village:paiement:${m[1]}`, JSON.stringify({ operator: 'WAVE', opened: true }));
}

export const SCREENS: readonly Screen[] = [
    // ── Public ──────────────────────────────────────────────────────────────
    {
        id: 'accueil', titre: 'Accueil', role: 'anonyme', needsIds: false, path: () => '/',
        // Accueil v3 : l'accueil commence par « À la une » ou, sans mise en avant, par le bandeau de marque ; la carte-aperçu
        // « Explorer sur la carte » est la preuve d'écran stable aux deux cas.
        ready: async ({ page }) => { await expect(page.getByRole('link', { name: 'Explorer sur la carte' })).toBeVisible({ timeout: 30_000 }); },
    },
    { id: 'catalogue', titre: 'Catalogue des événements', role: 'anonyme', needsIds: false, path: () => '/explore' },
    // Design 1b (point 5) : Explorer avec filtres (adresse ?quand=&gratuit=&categorie=), puces aria-pressed, pagination
    {
        id: 'explorer-semaine-gratuits', titre: 'Explorer — filtres « Cette semaine » et « Gratuit »', role: 'anonyme', needsIds: false,
        path: () => '/explore?quand=semaine&gratuit=1',
        ready: async ({ page }) => { await expect(page.getByRole('button', { name: /^cette semaine$/i })).toHaveAttribute('aria-pressed', 'true', { timeout: 30_000 }); },
    },
    {
        id: 'explorer-concerts', titre: 'Explorer — catégorie « Concerts »', role: 'anonyme', needsIds: false, path: () => '/explore?categorie=CONCERT',
        // Lot design 2b (D4) : plus de titre de page ; la rangée de catégories est la preuve d'écran.
        ready: async ({ page }) => {
            const chip = page.getByRole('group', { name: /^catégorie$/i }).getByRole('button', { name: /concerts/i });
            await expect(chip).toHaveAttribute('aria-pressed', 'true', { timeout: 30_000 });
        },
    },
    // ── Design 1d (vitrine) ─────────────────────────────────────────────────
    // Lot design 2b (D4) : la rangée n'est plus collante ; capture de la rangée unique « Quand ? » puis catégories
    {
        id: 'explorer-pastilles-collees', titre: 'Explorer — rangée unique « Quand ? » et catégories', role: 'anonyme', needsIds: false,
        path: () => '/explore?categorie=CONCERT',
        ready: async ({ page }) => {
            const chip = page.getByRole('group', { name: /^catégorie$/i }).getByRole('button', { name: /concerts/i });
            await expect(chip).toBeVisible({ timeout: 30_000 });
            await expect(chip).toHaveAttribute('aria-pressed', 'true');
            await expect(page.getByRole('group', { name: /^date et prix$/i }).getByRole('button', { name: /^quand/i })).toBeVisible();
        },
    },
    // Recherche instantanée : fenêtre ouverte depuis l'en-tête (loupe < lg, champ dès lg — lot design 2c), résultats pendant la saisie
    {
        id: 'recherche-instantanee', titre: 'Recherche instantanée — résultats pendant la saisie', role: 'anonyme', needsIds: false, path: () => '/',
        ready: async ({ page }) => { await expect(searchTrigger(page)).toBeVisible({ timeout: 30_000 }); },
        actions: async ({ page }) => {
            await searchTrigger(page).click();
            const dialog = page.getByRole('dialog', { name: /^rechercher un événement$/i });
            await expect(dialog).toBeVisible({ timeout: 30_000 });
            await dialog.getByRole('searchbox').fill('sabar');
            await expect(dialog.getByRole('list', { name: /^résultats$/i }).getByRole('link').first()).toBeVisible({ timeout: 30_000 });
        },
    },
    // Recherches récentes gardées sur l'appareil, avec « Effacer »
    {
        id: 'recherche-recentes', titre: 'Recherche instantanée — recherches récentes de l’appareil', role: 'anonyme', needsIds: false, path: () => '/',
        initStorage: { 'event-village:appareil:recherches': JSON.stringify(['sabar', 'jazz', 'Gorée']) },
        ready: async ({ page }) => { await expect(searchTrigger(page)).toBeVisible({ timeout: 30_000 }); },
        actions: async ({ page }) => {
            await searchTrigger(page).click();
            const dialog = page.getByRole('dialog', { name: /^rechercher un événement$/i });
            await expect(dialog.getByRole('heading', { name: /^recherches récentes$/i })).toBeVisible({ timeout: 30_000 });
            await expect(dialog.getByRole('button', { name: /^effacer$/i })).toBeVisible();
        },
    },
    // Design 1a : en-tête et logo, composants de base, toasts, fenêtre de confirmation, pages spéciales (vitrine ouverte par
    // scripts/e2e/start-app.mjs, EV_VITRINE_DESIGN=1 ; données fictives)
    {
        id: 'design-composants', titre: 'Design 1a — en-tête, composants de base, repères, squelettes et état vide', role: 'anonyme', needsIds: false,
        allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
        path: () => '/vitrine-design',
        ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
    },
    {
        // Lot design 2c (idée F, décision de Fallou) : capture de la section « Accueil » de la vitrine avec les deux
        // essais du point du logo, pour choix — l'écran design-composants s'arrête au premier écran de la vitrine.
        id: 'vitrine-accueil', titre: 'Design 2c — vitrine, section Accueil : dosages du voile et point du logo essai 2 retenu (idée F)', role: 'anonyme', needsIds: false,
        allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
        path: () => '/vitrine-design',
        ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
        actions: async ({ page }) => {
            const essai2 = page.getByText(/Point du logo, essai 2 \(retenu\) : progression du héros/);
            await essai2.scrollIntoViewIfNeeded();
            await expect(essai2).toBeVisible({ timeout: 30_000 });
            await expect(page.getByText(/Point du logo, essai 1 : repère des titres de section/), 'essai 1 retiré de la vitrine (décision de Fallou)').toHaveCount(0);
        },
    },
    {
        id: 'design-toasts', titre: 'Design 1a — toasts : réussite, action annulable, erreur qui reste avec « Réessayer »', role: 'anonyme', needsIds: false,
        allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
        path: () => '/vitrine-design',
        ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^montrer les toasts$/i }).click();
            await expect(page.getByRole('button', { name: /^réessayer$/i })).toBeVisible();
            await expect(page.getByRole('button', { name: /^annuler$/i })).toBeVisible();
        },
    },
    {
        id: 'design-confirmation', titre: 'Design 1a — confirmation : le bouton dit l’action et le montant', role: 'anonyme', needsIds: false,
        allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000001')],
        path: () => '/vitrine-design',
        ready: async ({ page }) => { await expectHeading(page, /^composants$/i); },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^ouvrir la confirmation$/i }).click();
            await expect(anyDialog(page, /^rembourser ce billet/i)).toBeVisible();
        },
    },
    {
        id: 'design-page-introuvable', titre: 'Design 1a — page introuvable', role: 'anonyme', needsIds: false, path: () => '/events/00000000-0000-4000-8000-00000000d1a0',
        // Vrai 404 attendu : la page et sa lecture d'API (comparés par URL, e2e/support/network.ts)
        expectStatus: 404,
        allowFailures: [/\/events\/00000000-0000-4000-8000-00000000d1a0$/, /\/api\/events\/00000000-0000-4000-8000-00000000d1a0(\?.*)?$/],
        ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
    },
    {
        id: 'design-erreur', titre: 'Design 1a — page d’erreur (« Quelque chose s’est mal passé de notre côté. »)', role: 'anonyme', needsIds: false,
        path: () => '/vitrine-design?erreur=1',
        // Erreur volontaire de la vitrine : message générique de Next et empreinte journalisée par app/error.tsx
        // Comparés par URL : la page en erreur (500) et les deux journaux attendus, émis par les morceaux de Next
        // (erreur du rendu serveur) et de app/error.tsx (empreinte)
        allowFailures: [/\/vitrine-design\?erreur=1$/, /\/_next\/static\/chunks\/(?:app\/error-|\d+-)[0-9a-f]+\.js$/],
        ready: async ({ page }) => { await expectHeading(page, /^quelque chose s.est mal passé de notre côté\.$/i); },
    },
    {
        id: 'design-hors-ligne', titre: 'Design 1a — page hors ligne (« Vous n’avez pas de réseau. »)', role: 'anonyme', needsIds: false, path: () => '/hors-ligne',
        ready: async ({ page }) => { await expectHeading(page, /^vous n.avez pas de réseau\.$/i); },
    },
    {
        id: 'evenement-publie', titre: 'Page publique — événement publié (ce soir)', role: 'anonyme', needsIds: true, path: (i) => `/events/${ids(i).events.ceSoir.id}`, expectStatus: 200,
        // Design 1b (point 6) : fiche préparée par le serveur ; billetterie (îlot) prête quand son titre est affiché
        ready: async ({ page }) => { await expect(page.getByRole('heading', { name: /^billetterie$/i }).first()).toBeVisible({ timeout: 30_000 }); },
    },
    // Design 1b (point 11) : « En cours · se termine vers {heure} », calculé sur le téléphone. « ce soir » commence 45 min
    // après la graine, pour 5 h : l'horloge de la page est avancée de 2 h (page.clock), dans sa fenêtre.
    {
        id: 'fiche-en-cours', titre: 'Fiche — événement en cours (« En cours · se termine vers … »)', role: 'anonyme', needsIds: true,
        path: (i) => `/events/${ids(i).events.ceSoir.id}`, expectStatus: 200,
        // Décision du 18/11 (erreur d'hydratation n° 418, run 401) : trois chargements de suite, heure du téléphone avancée de
        // 2 h (événement en cours) ; toute exception de page est bloquante (contrôles de la capture). Badge calculé une fois la
        // page chargée dans le navigateur (useLiveNow), jamais au rendu serveur.
        actions: async ({ page }) => {
            await page.clock.setFixedTime(new Date(Date.now() + 2 * 3600_000));
            for (let passage = 1; passage <= 3; passage++) {
                await page.reload();
                await expect(page.getByText(/en cours · se termine vers \d{2}:\d{2}/i).first(), `badge « En cours », chargement ${passage}/3`).toBeVisible({ timeout: 30_000 });
            }
        },
    },
    // Design 1b (point 7) : bandeau de paiement en attente sur la fiche, tant que le serveur bloque un nouvel achat
    {
        id: 'fiche-paiement-en-attente', titre: 'Fiche — paiement déjà en attente (« Suivre le paiement », « Annuler ce paiement »)', role: 'client', needsIds: true,
        path: (i) => `/events/${ids(i).events.publieComplet.id}`, expectStatus: 200,
        ready: async ({ page }) => {
            await expect(page.getByText(/un paiement est déjà en attente pour cet événement/i).first()).toBeVisible({ timeout: 30_000 });
            await expect(page.getByRole('button', { name: /^annuler ce paiement$/i }).first()).toBeVisible();
        },
    },
    {
        id: 'evenement-suspendu', titre: 'Page publique — événement suspendu (page neutre, carte B3)', role: 'anonyme', needsIds: true,
        path: (i) => `/events/${ids(i).events.suspendu.id}`, expectStatus: 200,
        ready: async ({ page }) => { await expect(page.getByText(/n’est plus disponible/i).first()).toBeVisible(); },
    },
    {
        id: 'evenement-annule', titre: 'Page publique — événement annulé (avis public, remboursement)', role: 'anonyme', needsIds: true,
        path: (i) => `/events/${ids(i).events.annule.id}`, expectStatus: 200,
        ready: async ({ page }) => { await expect(page.getByText(/annulé/i).first()).toBeVisible(); },
    },
    {
        id: 'evenement-termine', titre: 'Page publique — événement terminé (archive)', role: 'anonyme', needsIds: true,
        path: (i) => `/events/${ids(i).events.termine.id}`, expectStatus: 200,
        ready: async ({ page }) => { await expect(page.getByText(/terminé/i).first()).toBeVisible(); },
    },
    {
        id: 'evenement-non-public', titre: 'URL d’un brouillon : page introuvable propre', role: 'anonyme', needsIds: true,
        path: (i) => `/events/${ids(i).events.brouillon.id}`,
        expectStatus: 404, allowFailures: EVENT_404_FAILURES,
        ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
    },
    {
        id: 'evenement-introuvable', titre: 'URL d’un événement inconnu : vrai 404, page introuvable propre', role: 'anonyme', needsIds: false,
        path: () => `/events/${UNKNOWN_EVENT_ID}`, expectStatus: 404, allowFailures: EVENT_404_FAILURES,
        ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
    },
    {
        id: 'evenement-identifiant-invalide', titre: 'URL d’un identifiant qui n’est pas un UUID : vrai 404', role: 'anonyme', needsIds: false,
        path: () => `/events/${NOT_AN_EVENT_ID}`, views: ['mobile-clair'], expectStatus: 404,
        allowFailures: [new RegExp(`/api/events/${NOT_AN_EVENT_ID}(\\?.*)?$`), new RegExp(`/events/${NOT_AN_EVENT_ID}$`)],
        ready: async ({ page }) => { await expectHeading(page, /^page introuvable$/i); },
    },
    {
        id: 'fiche-barre-achat', titre: 'Fiche d’un événement — barre d’achat fixe, panier non vide, page défilée', role: 'client', needsIds: true,
        path: (i) => `/events/${ids(i).events.ceSoir.id}`, views: MOBILE_VIEWS,
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^ajouter un billet standard/i }).click();
            await expectBuyBarAnchored(page, 'fiche de « ce soir »'); // finit à mi-page : c'est l'état capturé
        },
    },
    {
        id: 'accueil-acces-refuse', titre: 'Accueil après un accès refusé (message de la redirection)', role: 'client', needsIds: true,
        path: () => '/?error=unauthorized_admin',
        ready: async ({ page }) => { await expect(page.getByRole('alert').filter({ hasText: 'Cet espace est réservé aux administrateurs.' })).toBeVisible(); },
    },
    {
        // Lot design 2b : l'indicateur « En direct / Hors ligne » a quitté les surfaces client (Explorer) ; il
        // reste dans les espaces de pilotage. Le contrôle hors ligne se fait donc sur l'espace partenaire.
        id: 'hors-ligne', titre: 'Indicateur « Hors ligne » (espace partenaire ouvert, connexion coupée)', role: 'organisateur', needsIds: false, path: () => '/partner/team',
        actions: async ({ page, context, guard }) => {
            guard.freeze();
            await context.setOffline(true);
            await expect(page.getByText(/hors ligne/i).first()).toBeVisible({ timeout: 20_000 });
        },
    },
    // ── Authentification (lot 6, 6.0 e) ─────────────────────────────────────
    {
        id: 'connexion', titre: 'Connexion (système de design)', role: 'anonyme', needsIds: false, path: () => '/login',
        ready: async ({ page }) => {
            await expectHeading(page, /^connexion$/i);
            await expect(page.getByRole('button', { name: /^se connecter$/i })).toBeVisible();
        },
    },
    {
        id: 'inscription', titre: 'Inscription (système de design)', role: 'anonyme', needsIds: false, path: () => '/register',
        ready: async ({ page }) => { await expectHeading(page, /^créer un compte$/i); },
    },
    {
        id: 'mot-de-passe-oublie', titre: 'Mot de passe oublié (système de design)', role: 'anonyme', needsIds: false, path: () => '/forgot-password',
        ready: async ({ page }) => { await expectHeading(page, /^mot de passe oublié$/i); },
    },
    // ── Client ──────────────────────────────────────────────────────────────
    {
        id: 'mes-billets', titre: 'Mes billets (QR masqué)', role: 'client', needsIds: true, path: () => '/tickets?tab=a-venir', // A10 : sans onglet, « Reçus » d'office (transfert entrant du seed)
        masks: (page) => [page.getByRole('img', { name: /QR/i })],
        // Design 1b (point 8) : portefeuille, cartes de billet à la couleur de la catégorie
        ready: async ({ page }) => { await expect(page.locator('article[aria-label^="Billet pour"]').first()).toBeVisible({ timeout: 30_000 }); },
    },
    // Design 1b (point 8) : QR en grand, fond blanc (la luminosité du téléphone ne se règle pas depuis le web)
    {
        id: 'mes-billets-qr-grand', titre: 'Mes billets — QR en grand sur fond blanc', role: 'client', needsIds: true, path: () => '/tickets?tab=a-venir',
        masks: (page) => [page.getByRole('img', { name: /QR/i })],
        ready: async ({ page }) => { await expect(page.locator('article[aria-label^="Billet pour"]').first()).toBeVisible({ timeout: 30_000 }); },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: 'Agrandir le QR code en plein écran' }).first().click();
            await expect(page.getByRole('dialog').first()).toBeVisible({ timeout: 15_000 });
        },
    },
    // Design 1b (point 8) : fête après l'achat (?fete=1 : billet gratuit réservé, paiement vu depuis la fiche). Lot « joie/
    // confettis » (modification signalée) : explosion de joie commune, message « C’est réservé ! » annoncé par sa propre zone
    // status (plus par un toast) ; minuteries étirées pour que le message tienne pendant les contrôles.
    {
        id: 'mes-billets-fete', titre: 'Mes billets — après l’achat (« C’est réservé ! »)', role: 'client', needsIds: true, path: () => '/tickets?tab=a-venir&fete=1',
        slowTimers: { minDelayMs: 2000, factor: 100 },
        masks: (page) => [page.getByRole('img', { name: /QR/i })],
        ready: async ({ page }) => { await expect(page.locator('[data-ev-joie-message]')).toHaveText('C’est réservé !', { timeout: 30_000 }); },
    },
    {
        id: 'mes-billets-recus', titre: 'Mes billets — onglet « Billets reçus » (transfert entrant à accepter)', role: 'client', needsIds: true,
        path: () => '/tickets?tab=recus',
        ready: async ({ page }) => {
            await expect(page.getByRole('tab', { name: /^billets reçus/i })).toHaveAttribute('aria-selected', 'true'); // lot UX-A : onglet « Billets reçus »
            await expect(page.getByRole('button', { name: /^accepter le billet$/i }).first()).toBeVisible();
        },
    },
    {
        id: 'preferences-push-active', titre: 'Préférences de notification — push activé sur l’appareil (abonnement simulé)', role: 'client', needsIds: true,
        path: () => '/profile/notifications', fakePush: 'granted',
        ready: async ({ page }) => {
            await preferencesReady(page, /^désactivées$/i);
            await expectNoPermissionPrompt(page);
        },
        actions: async ({ page }) => {
            const registered = page.waitForResponse((r) => new URL(r.url()).pathname === '/api/push/subscriptions' && r.request().method() === 'POST');
            await page.getByRole('button', { name: /^activer les notifications$/i }).click();
            const res = await registered;
            // Corps lu seulement en cas d'échec, pour l'afficher (run 65 : lecture bloquée sur une réponse 200).
            if (res.status() !== 200) {
                throw new Error(`inscription de l’appareil par POST /api/push/subscriptions : HTTP ${res.status()} ${await res.text()}`);
            }
            await expect(page.getByText(/^activées sur cet appareil$/i)).toBeVisible();
            await expect(page.getByRole('button', { name: /^envoyer une notification d.essai$/i })).toBeVisible();
            const counters = await fakePushCounters(page);
            expect(counters.requestPermissionCalls, 'une seule demande d’autorisation, au clic').toBe(1);
            expect(counters.subscribeCalls, 'un seul abonnement').toBe(1);
        },
    },
    {
        id: 'preferences-push-refuse', titre: 'Préférences de notification — push refusé dans le navigateur', role: 'client', needsIds: true,
        path: () => '/profile/notifications', fakePush: 'denied',
        ready: async ({ page }) => {
            await preferencesReady(page, /^refusées dans le navigateur$/i);
            await expect(page.getByRole('button', { name: /^activer les notifications$/i })).toHaveCount(0);
            await expectNoPermissionPrompt(page);
        },
    },
    {
        id: 'preferences-push-non-pris-en-charge', titre: 'Préférences de notification — push non pris en charge par le navigateur', role: 'client', needsIds: true,
        path: () => '/profile/notifications', fakePush: 'unsupported',
        ready: async ({ page }) => {
            await preferencesReady(page, /^non prises en charge par ce navigateur$/i);
            await expect(page.getByRole('button', { name: /^activer les notifications$/i })).toHaveCount(0);
        },
    },
    {
        id: 'cloche-ouverte', titre: 'Cloche ouverte (non lues d’abord, Tout marquer comme lu)', role: 'client', needsIds: true, path: () => '/tickets',
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^notifications/i }).filter({ visible: true }).first().click();
            // Design 1e (modification signalée) : le panneau est une fenêtre modale qui glisse (rôle dialog), plus une région
            const panel = page.getByRole('dialog', { name: /^notifications$/i });
            await expect(panel).toBeVisible();
            await expect(panel.getByRole('listitem').first()).toBeVisible();
        },
    },
    {
        id: 'notifications-vide', titre: 'Notifications du client — aucune notification', role: 'client', needsIds: true, path: () => '/notifications',
        stubResponse: { url: /\/api\/notifications(\?|$)/, status: 200, body: { notifications: [], unreadCount: 0, total: 0, page: 1, pageSize: 20 } },
        ready: async ({ page }) => { await expect(page.getByText('Aucune notification', { exact: true })).toBeVisible(); },
    },
    // Lot 10b : notification de la réservation de salle du seed, lien vers une page fermée (HALL_RESERVATION_PREFETCH)
    { id: 'notifications', titre: 'Notifications du client', role: 'client', needsIds: true, path: () => '/notifications', allowFailures: [HALL_RESERVATION_PREFETCH] },
    {
        id: 'notifications-erreur', titre: 'Notifications du client — état d’erreur', role: 'client', needsIds: true, path: () => '/notifications',
        injectError: /\/api\/notifications(\?|$)/, ready: expectRetry,
    },
    // ── Organisateur ────────────────────────────────────────────────────────
    { id: 'partenaire-evenements', titre: 'Liste des événements de l’organisateur', role: 'organisateur', needsIds: true, path: () => '/partner/events' },
    {
        id: 'partenaire-evenements-annules', titre: 'Liste de l’organisateur — onglet Annulé', role: 'organisateur', needsIds: true, path: () => '/partner/events',
        actions: async ({ page }) => openTab(page, /^annulé/i),
    },
    {
        id: 'partenaire-evenements-erreur', titre: 'Liste de l’organisateur — état d’erreur', role: 'organisateur', needsIds: true, path: () => '/partner/events',
        injectError: /\/api\/partner\/events(\/overview)?(\?.*)?$/, ready: expectRetry,
    },
    { id: 'partenaire-creation', titre: 'Création d’un événement (formulaire partagé)', role: 'organisateur', needsIds: true, path: () => '/partner/events/new' },
    // Finition 2a : étape Accès du formulaire (carte du lieu, recherche), captures avant et après
    {
        id: 'partenaire-creation-acces', titre: 'Création d’un événement — étape Accès (carte du lieu)', role: 'organisateur', needsIds: true,
        path: () => '/partner/events/new',
        actions: async ({ page }) => {
            await page.getByRole('navigation', { name: /^étapes du formulaire$/i }).getByRole('button', { name: /accès/i }).click();
            await expect(page.getByRole('heading', { name: /^accès et informations pratiques$/i })).toBeVisible();
            // Finition 2b (C) : écran tactile (vues téléphone), le bouton « Déplacer la carte » est amené sur la barre d'actions
            // fixe ; au point commun, c'est la barre qui reçoit l'appui (« Suivant » jamais recouvert) ; puis haut de page
            if (await page.evaluate(() => window.matchMedia('(pointer: coarse)').matches)) {
                const move = page.getByRole('button', { name: /^déplacer la carte$/i });
                await expect(move, 'bouton « Déplacer la carte » (écran tactile)').toBeVisible();
                const hit = await move.evaluate((btn) => {
                    const bar = document.querySelector('.form-action-bar');
                    if (!bar) return 'barre d’actions absente';
                    const start = btn.getBoundingClientRect();
                    const barStart = bar.getBoundingClientRect();
                    const shift = start.top + start.height / 2 - (barStart.top + barStart.height / 2);
                    window.scrollTo({ top: window.scrollY + shift, behavior: 'instant' });
                    const r = btn.getBoundingClientRect();
                    const b = bar.getBoundingClientRect();
                    const y = b.top + b.height / 2;
                    const el = document.elementFromPoint(r.left + r.width / 2, y);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                    if (!(r.top < y && r.bottom > y)) return `bouton non amené sur la barre (bouton ${Math.round(r.top)} à ${Math.round(r.bottom)}, milieu de la barre ${Math.round(y)})`;
                    return el && bar.contains(el) ? 'barre' : `barre recouverte par « ${(el?.textContent ?? '').trim().slice(0, 40)} »`;
                });
                expect(hit, 'appui au point commun du bouton de la carte et de la barre d’actions').toBe('barre');
            }
        },
    },
    // Finition 2a (captures « après » seulement) : la même étape descendue jusqu'à la recherche et à la carte (aucun repère
    // avant un choix) ; l'étape Informations avec un début à 22:00 sans fin (« Fin retenue : … à 04:00 » et son aide)
    {
        id: 'partenaire-creation-carte', titre: 'Création d’un événement — recherche de lieu et carte sans repère', role: 'organisateur', needsIds: true,
        path: () => '/partner/events/new',
        actions: async ({ page }) => {
            await page.getByRole('navigation', { name: /^étapes du formulaire$/i }).getByRole('button', { name: /accès/i }).click();
            const search = page.getByRole('search', { name: 'Rechercher un lieu' });
            await expect(search).toBeVisible();
            await expect(page.getByRole('region', { name: 'Carte du lieu' })).toBeVisible();
            await search.evaluate((el) => {
                el.scrollIntoView({ block: 'start' });
                window.scrollBy(0, -96);
            });
        },
    },
    {
        id: 'partenaire-creation-fin-retenue', titre: 'Création d’un événement — fin retenue sans heure de fin', role: 'organisateur', needsIds: true,
        path: () => '/partner/events/new',
        actions: async ({ page }) => {
            const day = new Date(Date.now() + 10 * 86_400_000).toISOString().slice(0, 10);
            await page.getByLabel(/^date de début/i).fill(day);
            await page.getByLabel(/^heure de début/i).fill('22:00');
            const retained = page.getByText(/^Fin retenue : /);
            await expect(retained).toBeVisible();
            await retained.evaluate((el) => el.scrollIntoView({ block: 'center' }));
        },
    },
    // Finition 2b : les cinq étapes de la création (Informations : partenaire-creation ; Accès : partenaire-creation-acces),
    // l'écran « Vérifier avant d'envoyer » (formulaire vide : liste de ce qui manque) et la fenêtre « Prévenir »
    ...([
        ['partenaire-creation-programme', 'Création d’un événement — étape 2, Programme', /programme/i, /^programme$/i],
        // Nom accessible d'une case du pas à pas : le titre de l'étape (« Billetterie »), le libellé visible est masqué (run 263)
        ['partenaire-creation-billets', 'Création d’un événement — étape 4, Billets (couleur au contrôle, prix minimum)', /billetterie/i, /^billetterie$/i],
        ['partenaire-creation-controle', 'Création d’un événement — étape 5, Contrôle à l’entrée (facultatif)', /contrôle/i, /^contrôle à l’entrée \(facultatif\)$/i],
        ['partenaire-creation-verifier', 'Création d’un événement — Vérifier avant d’envoyer (ce qui manque)', /vérifier/i, /^vérifier avant d’envoyer$/i],
    ] as const).map(([id, titre, stepButton, heading]): Screen => ({
        id, titre, role: 'organisateur', needsIds: true,
        path: () => '/partner/events/new',
        actions: async ({ page }) => {
            await page.getByRole('navigation', { name: /^étapes du formulaire$/i }).getByRole('button', { name: stepButton }).click();
            await expect(page.getByRole('heading', { name: heading })).toBeVisible();
            // Une seule barre fixe en bas : « Navigation rapide » masquée tant que la barre du formulaire est affichée (règle
            // :has() de app/globals.css ; au-delà de 1 024 px, elle l'est de toute façon)
            await expect(page.getByRole('navigation', { name: /^navigation rapide$/i }), 'barre « Navigation rapide » sous le formulaire').toBeHidden();
        },
    })),
    {
        id: 'partenaire-edition', titre: 'Édition d’un événement publié avec ventes (champs verrouillés)', role: 'organisateur', needsIds: true,
        path: (i) => `/partner/events/${ids(i).events.publie.id}/edit`,
    },
    // Finition 2b (D, E-27) : lieu changé, « Enregistrer les modifications » : fenêtre « Prévenir » (jamais confirmée :
    // rien n'est enregistré)
    {
        id: 'partenaire-edition-prevenir', titre: 'Modifier un événement publié — fenêtre « Prévenir les détenteurs de billets »', role: 'organisateur', needsIds: true,
        path: (i) => `/partner/events/${ids(i).events.publie.id}/edit`,
        actions: async ({ page }) => {
            const place = page.locator('#ev-location');
            await expect(place, 'champ « Lieu »').toBeVisible({ timeout: 30_000 });
            await place.fill(`${await place.inputValue()} — salle B`);
            await page.getByRole('button', { name: /^enregistrer les modifications$/i }).click();
            const dialog = page.getByRole('alertdialog', { name: /^prévenir les détenteurs de billets$/i });
            await expect(dialog, 'fenêtre « Prévenir »').toBeVisible({ timeout: 30_000 });
            await expect(dialog.getByText(/(seront prévenus|sera prévenu) par SMS (à \d{2}:\d{2}|tout de suite)\./)).toBeVisible();
            await expect(dialog.getByRole('button', { name: /^enregistrer et prévenir$/i })).toBeVisible();
        },
    },
    {
        id: 'partenaire-categorie-canaux', titre: 'Catégorie « Carré presse » : deux canaux, sur place uniquement', role: 'organisateur', needsIds: true,
        path: (i) => `/partner/events/${ids(i).events.ceSoir.id}/edit`,
        actions: async ({ page }) => {
            await openTicketingStep(page);
            const card = categorySections(page).filter({ has: page.getByRole('heading', { name: 'Carré presse', exact: true }) });
            await expect(card.getByRole('checkbox', { name: ONLINE_BOX })).not.toBeChecked();
            await expect(card.getByRole('checkbox', { name: COUNTER_BOX })).toBeChecked();
            await expect(card.getByText('Sur place uniquement').first()).toBeVisible();
            await revealCenter(card.getByRole('checkbox', { name: ONLINE_BOX }));
        },
    },
    {
        id: 'partenaire-categorie-invitations', titre: 'Catégorie sans aucun canal : aide factuelle, aucune distribution', role: 'organisateur', needsIds: true,
        path: (i) => `/partner/events/${ids(i).events.ceSoir.id}/edit`,
        actions: async ({ page }) => {
            await openTicketingStep(page);
            // Ligne ajoutée au seed par fix(8.0-seed) (L80) : son nom n'est pas fixé par le contrat, seul son résumé l'est
            const card = categorySections(page).filter({ hasText: 'Invitations seulement' });
            await expect(card.getByRole('checkbox', { name: ONLINE_BOX })).not.toBeChecked();
            await expect(card.getByRole('checkbox', { name: COUNTER_BOX })).not.toBeChecked();
            await expect(card.getByText('Cette catégorie n’est vendue ni en ligne ni au guichet. Distribuez ses billets depuis l’onglet Invitations du pilotage.')).toBeVisible();
            await revealCenter(card.getByRole('checkbox', { name: ONLINE_BOX }));
        },
    },
    {
        id: 'partenaire-rapport-cloture', titre: 'Rapport de clôture d’un événement terminé (modale du tableau de bord)', role: 'organisateur', needsIds: true,
        path: () => '/partner/dashboard', references: [/^CLOTURE-[0-9A-F]{8}-\d{8}$/],
        actions: async (c) => {
            const { title } = ids(c.ids).events.termine;
            const button = c.page.locator('tr, li, article')
                .filter({ hasText: title })
                .getByRole('button', { name: /^clôture$/i })
                .filter({ visible: true })
                .first();
            const loaded = c.page.waitForResponse((r) => new URL(r.url()).pathname === '/api/partner/reports/closing');
            await button.click();
            const report = await loaded;
            expect(report.status(), `rapport de clôture de « ${title} »`).toBe(200);
            const dialog = c.page.getByRole('dialog', { name: /^rapport de clôture$/i });
            await expect(dialog).toBeVisible();
            await expect(dialog.getByText(title).first()).toBeVisible();
            await expect(dialog.getByText(/^généré le/i)).toBeVisible();
            await expect(dialog.getByText('Entrées (dont guichet)', { exact: true }).filter({ visible: true }).first(), 'un seul rapport (lot 9 ter, R106 b)').toBeVisible();
            await expect(dialog.getByRole('button', { name: /^télécharger le pdf$/i })).toBeVisible();
            await c.page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        },
    },
    tabScreen('pilotage-apercu', 'Pilotage — Aperçu', 'apercu'),
    tabScreen('pilotage-ventes', 'Pilotage — Ventes', 'ventes'),
    {
        id: 'pilotage-rembourser-billet', titre: 'Pilotage — Ventes : fiche d’un billet à rembourser', role: 'organisateur', needsIds: true, path: pilotage('ceSoir'),
        actions: async (c) => {
            const { number } = ids(c.ids).tickets.manualLookup;
            await openPilotage(c.page, 'ventes');
            await c.page.getByLabel(/^numéro du billet/i).fill(number);
            const found = c.page.waitForResponse((r) => new URL(r.url()).pathname.endsWith('/tickets/lookup'));
            await c.page.getByRole('button', { name: /^rechercher le billet$/i }).click();
            expect((await found).status(), `recherche du billet ${number}`).toBe(200);
            const refund = c.page.getByRole('button', { name: /^rembourser ce billet$/i });
            await expect(refund).toBeVisible();
            await expect(c.page.getByRole('button', { name: /^annuler ce billet gratuit$/i }), 'billet payant : jamais l’action du billet gratuit').toHaveCount(0);
            // Le motif se quitte sans rien envoyer : capture de la fiche, pas d'un remboursement
            await refund.click();
            const reason = c.page.getByRole('dialog', { name: /^motif du remboursement$/i });
            await reason.getByRole('button', { name: /^revenir à la fiche$/i }).click();
            await expect(reason).toBeHidden();
            await revealCenter(refund);
        },
    },
    tabScreen('pilotage-entrees', 'Pilotage — Entrées en direct', 'entrees'),
    tabScreen('pilotage-equipe', 'Pilotage — Équipe', 'equipe'),
    tabScreen('pilotage-caisse', 'Pilotage — Caisse', 'caisse'),
    tabScreen('pilotage-cloture', 'Pilotage — Clôture et export', 'cloture'),
    {
        id: 'pilotage-annulation', titre: 'Modale « Annuler l’événement » (impact, titre à retaper)', role: 'organisateur', needsIds: true, path: pilotage('publie'),
        actions: async ({ page }) => {
            await chooseMore(page, /^annuler l[’']événement/i);
            await expect(page.getByRole('dialog').or(page.getByRole('alertdialog'))).toBeVisible();
        },
    },
    {
        id: 'pilotage-remboursements', titre: 'Événement annulé — avancement des remboursements', role: 'organisateur', needsIds: true, path: pilotage('annule'),
        ready: async ({ page }) => { await expect(page.getByText(/remboursements/i).first()).toBeVisible(); },
    },
    {
        id: 'pilotage-erreur', titre: 'Pilotage — état d’erreur', role: 'organisateur', needsIds: true, path: pilotage('ceSoir'),
        injectError: /\/api\/partner\/events\/[^/]+\/pilotage\/overview(\?.*)?$/, ready: expectRetry,
    },
    // ── Administration ──────────────────────────────────────────────────────
    { id: 'admin-evenements', titre: 'Administration — événements (filtres, pagination)', role: 'admin', needsIds: true, path: () => '/admin/events' },
    { id: 'admin-evenements-en-attente', titre: 'Administration — file de validation', role: 'admin', needsIds: true, path: () => '/admin/events?status=EN_ATTENTE' },
    {
        id: 'admin-evenements-erreur', titre: 'Administration — état d’erreur', role: 'admin', needsIds: true, path: () => '/admin/events',
        injectError: /\/api\/admin\/events(\?.*)?$/, ready: expectRetry,
    },
    { id: 'admin-fiche-en-attente', titre: 'Administration — fiche complète avant validation', role: 'admin', needsIds: true, path: (i) => `/admin/events/${ids(i).events.enAttente.id}` },
    // Finition 2a : onglet Infos du pilotage (dates et fin retenue, lieu, carte, itinéraire). Avant la finition, l'onglet
    // n'existe pas et l'adresse ouvre l'Aperçu : la capture « avant » montre ce qui en tenait lieu (en-tête).
    {
        id: 'pilotage-infos', titre: 'Pilotage — onglet Infos (dates, fin retenue, lieu, carte)', role: 'organisateur', needsIds: true,
        path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=infos`,
    },
    { id: 'admin-fiche-suspendu', titre: 'Administration — fiche d’un événement suspendu (motif, réactiver)', role: 'admin', needsIds: true, path: (i) => `/admin/events/${ids(i).events.suspendu.id}` },
    {
        id: 'admin-notifications', titre: 'Administration — supervision des notifications (liste filtrable, compteurs)', role: 'admin', needsIds: true,
        path: () => '/admin/notifications',
        ready: async ({ page }) => {
            await expectHeading(page, /^notifications$/i);
            await expect(page.getByRole('link', { name: /^voir le détail/i }).first()).toBeVisible();
        },
        actions: expectFrenchDateField,
    },
    {
        id: 'admin-notifications-detail', titre: 'Administration — détail d’une notification en échec (Relancer)', role: 'admin', needsIds: true,
        path: (i) => `/admin/notifications/${ids(i).notifications.failedId}`,
        ready: async ({ page }) => { await expect(page.getByRole('button', { name: /^relancer$/i })).toBeVisible(); },
    },
    {
        id: 'admin-notifications-erreur', titre: 'Administration — supervision des notifications, état d’erreur', role: 'admin', needsIds: true,
        path: () => '/admin/notifications',
        injectError: /\/api\/admin\/notifications(\?.*)?$/,
        // L'état d'erreur est sous les compteurs et les filtres : à 390 px, il était hors de l'image (run 77)
        ready: async (c) => {
            await expectRetry(c);
            await revealCenter(c.page.getByRole('button', { name: /réessayer/i }));
        },
    },
    {
        id: 'admin-services-desactive', titre: 'Administration — services : mention « Service désactivé » (interrupteur fermé)', role: 'admin', needsIds: true,
        path: () => '/admin/services?tab=salles',
        ready: async ({ page }) => {
            await expect(page.getByRole('tab', { name: /^salles de fête/i })).toHaveAttribute('aria-selected', 'true');
            await expect(page.getByText('Service désactivé', { exact: true })).toBeVisible();
            await expect(page.getByText('Ce service est fermé par son interrupteur : il est masqué au public. Les données restent consultables ici.')).toBeVisible();
        },
    },
    {
        // Lot 9 bis (7.3, B114) : sous fumee-superadmin, réponse au format du contrat 4.1 ; voir l'en-tête du fichier
        id: 'admin-remboursements-a-reprendre', titre: 'Administration — finances : versements à reprendre (Renvoyer, Marquer versé ; réponses imposées)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: CASHOUTS_STUBS,
        ready: async ({ page }) => {
            const { resend } = await cashoutsReady(page);
            await revealCenter(resend.first());
        },
    },
    // ── Finition 3a : argent de l'administration (sous fumee-superadmin ; réponses imposées cohérentes) ──
    {
        id: 'admin-finance-chiffres', titre: 'Administration — finance : période, « Gagné par Event Village », « Dû aux partenaires » (haut de page)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
        ready: async ({ page }) => { await f3aFiguresReady(page); },
    },
    {
        id: 'admin-finance-retirable', titre: 'Administration — finance : « Retirable par Event Village » et « Créances » (solde lu à 14:32)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
        ready: async ({ page }) => {
            await f3aFiguresReady(page);
            await revealCenter(page.getByRole('heading', { name: /^retirable par event village$/i }));
        },
    },
    {
        id: 'admin-finance-rien-a-retirer', titre: 'Administration — finance : rien n’est retirable (compte insuffisant, manque affiché)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: [f3aSummary(F3A_WITHDRAWABLE_ZERO), F3A_DEBTS, F3A_PAYMENTS],
        ready: async ({ page }) => {
            await f3aFiguresReady(page);
            const text = page.getByText('Rien n’est retirable pour le moment : l’argent du compte est dû aux partenaires et aux clients.').first();
            await expect(text).toBeVisible();
            await revealCenter(text);
        },
    },
    {
        id: 'admin-finance-solde-illisible', titre: 'Administration — finance : solde SamirPay illisible, aucun chiffre retirable',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: [f3aSummary(F3A_WITHDRAWABLE_UNREADABLE), F3A_DEBTS, F3A_PAYMENTS],
        ready: async ({ page }) => {
            await f3aFiguresReady(page);
            const text = page.getByText('Solde SamirPay illisible pour le moment').first();
            await expect(text).toBeVisible();
            await revealCenter(text);
        },
    },
    {
        id: 'admin-finance-detail-gagne', titre: 'Administration — finance : détail de ce qui a été gagné (chaque ligne et sa date)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
        ready: async ({ page }) => {
            await f3aFiguresReady(page);
            const h = page.getByRole('heading', { name: /^détail de ce qui a été gagné$/i });
            await expect(h).toBeVisible();
            await h.evaluate((el) => el.scrollIntoView({ block: 'start' }));
        },
    },
    {
        id: 'admin-finance-calcul-retirable', titre: 'Administration — finance : calcul de ce qui est retirable (solde, dû, réserve de prudence)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
        ready: async ({ page }) => {
            await f3aFiguresReady(page);
            const h = page.getByRole('heading', { name: /^calcul de ce qui est retirable$/i });
            await expect(h).toBeVisible();
            await h.evaluate((el) => el.scrollIntoView({ block: 'start' }));
        },
    },
    {
        id: 'admin-finance-creances', titre: 'Administration — finance : créances (qui, pourquoi, depuis, reste dû)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance#creances',
        stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
        ready: async ({ page }) => {
            await f3aFiguresReady(page);
            await expect(page.getByText('Sahel Événements').filter({ visible: true }).first()).toBeVisible();
            await page.getByRole('heading', { name: /^créances$/i, level: 2 }).last().evaluate((el) => el.scrollIntoView({ block: 'start' }));
        },
    },
    {
        id: 'admin-finance-paiements', titre: 'Administration — finance : paiements encaissés (statuts en français, écart signalé, pages)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
        ready: async ({ page }) => {
            await f3aFiguresReady(page);
            await expect(page.getByText('Remboursement en cours').filter({ visible: true }).first()).toBeVisible();
            await page.getByRole('heading', { name: /^paiements encaissés$/i }).evaluate((el) => el.scrollIntoView({ block: 'start' }));
        },
    },
    {
        id: 'admin-accueil-argent-qui-attend', titre: 'Administration — accueil : l’argent qui attend dans « À faire maintenant » (lien vers la page Finance, lot 13g-1)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard',
        stubResponses: [F3B_TODO, F3A_WAITING],
        ready: async ({ page }) => {
            await expect(page.getByRole('heading', { name: /^à faire maintenant$/i })).toBeVisible({ timeout: 30_000 });
            await expect(page.getByRole('link', { name: /^voir les versements à reprendre/i })).toBeVisible();
        },
    },
    // ── Finition 3b : accueil, menu et droits, réglages, création d'un administrateur ──
    {
        id: 'admin-accueil-a-faire', titre: 'Administration — accueil : « À faire maintenant » en tête (une carte par file à traiter, lot 13g-1)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard',
        stubResponses: [F3B_TODO, F3A_WAITING],
        ready: async ({ page }) => {
            await expect(page.getByRole('heading', { name: /^à faire maintenant$/i })).toBeVisible({ timeout: 30_000 });
            await expect(page.getByRole('link', { name: /^examiner les événements/i })).toBeVisible();
        },
    },
    {
        id: 'admin-accueil-rien-a-faire', titre: 'Administration — accueil : « Rien à faire pour le moment. » (lot 13g-1)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard', views: ['mobile-clair', 'ordinateur-sombre'],
        stubResponses: [F3B_TODO_EMPTY, F3A_WAITING],
        ready: async ({ page }) => {
            await expect(page.getByText(/^rien à faire pour le moment\.$/i)).toBeVisible({ timeout: 30_000 });
        },
    },
    {
        id: 'admin-mes-droits', titre: 'Administration — « Mes permissions » d’un ADMIN qui ne gère que les événements (menu filtré à l’ordinateur)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/mes-droits',
        stubResponses: [F3B_LIMITED_ADMIN_ME, F3B_TODO_LIMITED],
        ready: async ({ page }) => {
            await expectHeading(page, /^mes permissions$/i); // lot UX-A : permissions (glossaire)
            await expect(page.getByRole('heading', { name: /^vous pouvez$/i })).toBeVisible();
            await expect(page.getByRole('heading', { name: /^vous ne pouvez pas$/i })).toBeVisible();
        },
    },
    {
        id: 'admin-menu-droits-limites', titre: 'Administration — menu d’un ADMIN qui ne gère que les événements (téléphone, tiroir ouvert)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard', views: MOBILE_VIEWS,
        stubResponses: [F3B_LIMITED_ADMIN_ME, F3B_TODO_LIMITED],
        ready: async ({ page }) => {
            await expect(page.getByRole('heading', { name: /^à faire maintenant$/i })).toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^ouvrir le menu$/i }).click();
            await expect(page.getByRole('link', { name: /^mes permissions$/i }).filter({ visible: true }).first()).toBeVisible();
            await expect(page.getByRole('link', { name: /^finance$/i }).filter({ visible: true }), 'Finance masquée sans droit sur l’argent').toHaveCount(0);
        },
    },
    {
        id: 'admin-reglages', titre: 'Administration — Réglages de la plateforme : sommaire des thèmes, défaut et alertes',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance-settings',
        ready: async ({ page }) => {
            await expectHeading(page, /^réglages de la plateforme$/i);
            await expect(page.getByRole('navigation', { name: /^sommaire des réglages$/i })).toBeVisible({ timeout: 30_000 });
        },
    },
    {
        id: 'admin-reglages-borne', titre: 'Administration — Réglages : valeur hors bornes dite sous le champ, avant tout envoi',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance-settings',
        ready: async ({ page }) => {
            await expect(page.getByRole('navigation', { name: /^sommaire des réglages$/i })).toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^modifier frais de service$/i }).click();
            const field = page.getByLabel(/^nouvelle valeur/i).first();
            await field.fill('60');
            await field.blur();
            await expect(page.getByText(/^choisissez entre 0 et 50 %\.$/i)).toBeVisible();
        },
    },
    {
        id: 'admin-reglages-confirmation', titre: 'Administration — Réglages : confirmation « Avant → Après » avec le motif (non confirmée)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance-settings',
        ready: async ({ page }) => {
            await expect(page.getByRole('navigation', { name: /^sommaire des réglages$/i })).toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^modifier frais de service$/i }).click();
            await page.getByLabel(/^nouvelle valeur/i).first().fill('6');
            await page.getByLabel(/^motif/i).first().fill('Décision du comité du 16 novembre');
            await page.getByRole('button', { name: /^vérifier et enregistrer$/i }).click();
            const dialog = anyDialog(page, /^confirmer le changement/i);
            await expect(dialog).toBeVisible();
            await expect(dialog.getByText(/personne n[’']est prévenu/i)).toBeVisible();
        },
    },
    {
        // Lot « administrateurs par e-mail » (modification signalée au rapport) : création d'un compte sans choix
        // « Administrateur », phrase du chemin permis ; la grille des droits s'ouvre après « Changer le rôle ».
        id: 'admin-creation-administrateur', titre: 'Administration — créer un compte de client ; pour nommer un administrateur, adresse vérifiée puis « Changer le rôle »',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/users',
        stubResponses: [F3B_USERS_EMPTY],
        actions: async ({ page }) => { await f3bOpenCreateAccount(page); },
    },
    {
        id: 'admin-droits-apres-creation', titre: 'Administration — après la nomination d’un administrateur (« Changer le rôle », adresse vérifiée) : ses droits, profil « Validation » choisi (nomination simulée)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/users',
        stubResponses: [D1C_USERS, LADMEL_PROMOTE, F3B_NEW_ADMIN_RIGHTS],
        ready: async ({ page }) => {
            await expectHeading(page, /^comptes et administrateurs$/i);
            await expect(page.getByText('Mamadou Kébé', { exact: true })).toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            const row = page.getByRole('listitem').filter({ hasText: 'Mamadou Kébé' });
            await chooseMore(page, /^changer le rôle/i, { label: 'Gérer', within: row });
            const dialog = anyDialog(page, /^changer le rôle de mamadou kébé \?$/i);
            await expect(dialog).toBeVisible();
            await dialog.getByRole('radio', { name: /^administrateur/i }).check();
            await dialog.getByLabel(/^motif/i).fill('Rejoint l’équipe Event Village');
            await dialog.getByRole('button', { name: /^passer en administrateur$/i }).click();
            const rights = anyDialog(page, /^permissions de mamadou kébé/i); // lot UX-A : permissions (glossaire)
            await expect(rights).toBeVisible({ timeout: 30_000 });
            await rights.getByRole('button', { name: /^validation$/i }).click();
            // Lot « Pouce » (recalé, signalé au rapport) : groupes repliés, le nombre de permissions données se lit fermé
            await rights.locator('summary').filter({ hasText: 'Événements et partenaires' }).click();
            await expect(rights.getByRole('checkbox', { name: /^gérer les événements/i })).toBeChecked();
            await expect(rights.getByRole('checkbox', { name: /^consulter les événements/i }), 'la lecture suit l’écriture').toBeChecked();
        },
    },
    {
        id: 'admin-changer-role', titre: 'Administration — comptes : liste remplie, fenêtre « Changer le rôle » (quatre rôles en cartes, qui est prévenu ; aucune écriture)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/users',
        stubResponses: [D1C_USERS],
        ready: async ({ page }) => {
            await expectHeading(page, /^comptes et administrateurs$/i);
            await expect(page.getByText('Ousmane Faye', { exact: true })).toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            const row = page.getByRole('listitem').filter({ hasText: 'Ousmane Faye' });
            await chooseMore(page, /^changer le rôle/i, { label: 'Gérer', within: row });
            const dialog = anyDialog(page, /^changer le rôle de ousmane faye \?$/i);
            await expect(dialog).toBeVisible();
            await expect(dialog.getByRole('radio')).toHaveCount(4);
            await expect(dialog.getByRole('radio', { name: /^administrateur/i })).toBeDisabled();
            await dialog.getByRole('radio', { name: /^super-administrateur/i }).check();
            await expect(dialog.getByText(/chaque super-administrateur reçoit un sms d’alerte/i)).toBeVisible();
            await expect(dialog.getByRole('button', { name: /^passer en super-administrateur$/i })).toBeDisabled();
            await expect(dialog.getByRole('button', { name: /^garder le rôle actuel$/i })).toBeVisible();
        },
    },
    {
        // Lot « administrateurs par e-mail » : comptes sans adresse vérifiée signalés ; promotion impossible (aucune écriture)
        id: 'admin-sans-email-verifie', titre: 'Administration — comptes sans adresse e-mail vérifiée : mention, bandeau du nombre, « Changer le rôle » sans promotion possible',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/users',
        stubResponses: [LADMEL_USERS],
        ready: async ({ page }) => {
            await expectHeading(page, /^comptes et administrateurs$/i);
            await expect(page.getByText('Mamadou Kébé', { exact: true })).toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            await expect(page.getByText(/^1 compte d’administration sans adresse e-mail vérifiée$/i)).toBeVisible();
            await expect(page.getByText(/^e-mail non vérifié$/i).filter({ visible: true }).first()).toBeVisible();
            const row = page.getByRole('listitem').filter({ hasText: 'Mamadou Kébé' });
            await chooseMore(page, /^changer le rôle/i, { label: 'Gérer', within: row });
            const dialog = anyDialog(page, /^changer le rôle de mamadou kébé \?$/i);
            await expect(dialog).toBeVisible();
            // Correctif d'écran (modification signalée au rapport) : le bandeau reste à l'écran (plus de motif qui prend le
            // focus), ni motif ni bouton « Passer en … », un seul bouton « Fermer »
            await expect(dialog.getByText(/exige une adresse e-mail vérifiée/i)).toBeInViewport();
            await expect(dialog.getByRole('radio', { name: /^administrateur/i })).toBeDisabled();
            await expect(dialog.getByRole('button', { name: /^passer en/i })).toHaveCount(0);
            await expect(dialog.getByLabel(/^motif/i)).toHaveCount(0);
            await expect(dialog.getByRole('button', { name: /^fermer$/i }).filter({ hasText: /^fermer$/i }), 'bouton « Fermer » du pied (la croix n’a pas de texte)').toBeVisible();
        },
    },
    // ── Finition 3d : recours et suppléance (sous fumee-superadmin ; réponses imposées, aucune écriture réelle) ──
    // Point 5 : la ligne unique de l'argent est capturée par admin-accueil (F3B_TODO : versements et créances).
    // Points 2a et 3 : « Changer le numéro » et « Changer le rôle » s'ouvrent sur une ligne de /admin/users. Design 1c : la
    // page passe aux jetons (liste remplie capturée par admin-changer-role, plus haut) ; PhoneChangeFlow est capturé par
    // admin-numero-apres-secours ; les deux boutons sont aussi prouvés par f3d-ecrans.
    // Design 1b (point 3) : « À la une » choisi par le Superadmin (ajouter, ordonner, retirer, dates, motif, journal)
    {
        id: 'admin-a-la-une', titre: 'Administration — « À la une » de l’accueil (super-administrateur)', role: 'fumee-superadmin', needsIds: false,
        path: () => '/admin/a-la-une',
        ready: async ({ page }) => {
            await expect(page.getByText(/étiquette vue par les visiteurs/i).first()).toBeVisible({ timeout: 30_000 });
            await expect(page.locator('[aria-busy="true"]')).toHaveCount(0, { timeout: 30_000 });
        },
    },
    // Lot « Catégories » : catégories d'événement, vrais ronds de l'accueil, dans l'ordre (super-administrateur)
    {
        id: 'admin-categories', titre: 'Administration — catégories d’événement (super-administrateur)', role: 'fumee-superadmin', needsIds: false,
        path: () => '/admin/categories',
        ready: async ({ page }) => {
            await expect(page.getByRole('button', { name: /^modifier concerts & musique\b/i })).toBeVisible({ timeout: 30_000 });
            await expect(page.locator('[aria-busy="true"]')).toHaveCount(0, { timeout: 30_000 });
        },
    },
    {
        id: 'admin-securite', titre: 'Administration — « Sécurité du compte » du super-administrateur : codes de secours restants, son numéro',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/securite',
        stubResponses: [F3D_BACKUP_STATUS],
        ready: async ({ page }) => {
            await expectHeading(page, /^sécurité du compte$/i);
            await expect(page.getByText(/il vous reste/i)).toBeVisible({ timeout: 30_000 });
            await expect(page.getByRole('heading', { name: /^mon numéro de téléphone$/i })).toBeVisible();
        },
    },
    {
        id: 'admin-codes-de-secours', titre: 'Administration — codes de secours montrés une seule fois (« Imprimez-les ou notez-les en lieu sûr », création simulée)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/securite',
        stubResponses: [F3D_BACKUP_NONE, F3D_BACKUP_CREATED],
        ready: async ({ page }) => {
            await expect(page.getByRole('button', { name: /^créer mes codes de secours$/i })).toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^créer mes codes de secours$/i }).click();
            await expect(page.getByText(/^imprimez-les ou notez-les en lieu sûr$/i)).toBeVisible();
            await expect(page.getByRole('list', { name: /^vos 10 codes de secours$/i }).getByRole('listitem')).toHaveCount(10);
        },
    },
    {
        id: 'admin-numero-apres-secours', titre: 'Administration — après un code de secours : son nouveau numéro, code envoyé au nouveau numéro (envoi simulé)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/securite?numero=1',
        stubResponses: [F3D_BACKUP_STATUS, F3D_PHONE_START],
        ready: async ({ page }) => {
            await expect(page.getByText(/^code de secours accepté$/i)).toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            await page.getByLabel(/^nouveau numéro/i).fill('76 555 44 33');
            await page.getByRole('button', { name: /^envoyer le code au nouveau numéro$/i }).click();
            await expect(page.getByText(/saisissez les 6 chiffres reçus au 76 555 44 33/i)).toBeVisible();
        },
    },
    {
        id: 'admin-telephone-perdu', titre: 'Administration — fenêtre du code administrateur : « J’ai perdu mon téléphone » (mot de passe et code de secours)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/mes-droits',
        stubResponses: [F3D_STEP_UP_SMS],
        ready: async ({ page }) => {
            await expect(page.getByRole('button', { name: /^j[’']ai perdu mon téléphone$/i })).toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^j[’']ai perdu mon téléphone$/i }).click();
            await expect(page.getByLabel(/^code de secours/i)).toBeVisible();
            await expect(page.getByRole('button', { name: /^utiliser le code de secours$/i })).toBeVisible();
        },
    },
    {
        id: 'admin-equipe-organisatrices', titre: 'Administration — page Équipe : choisir l’organisatrice dans une liste avec recherche',
        role: 'fumee-superadmin', needsIds: true, path: () => '/partner/team',
        ready: async ({ page }) => {
            await expect(page.getByRole('heading', { name: /^choisissez l[’']organisatrice$/i })).toBeVisible({ timeout: 30_000 });
            await expect(page.getByRole('list', { name: /^organisatrices$/i })).toBeVisible({ timeout: 30_000 });
        },
    },
    {
        id: 'admin-especes-rendues', titre: 'Administration — événement annulé : « Marquer rendu » à la place de l’organisatrice, motif (non confirmé)',
        role: 'fumee-superadmin', needsIds: true,
        // Lot « Droits admin — A » (Q5) : depuis la fiche d'administration ; le pilotage du partenaire est en lecture seule
        path: (i) => `/admin/events/${ids(i).events.annule.id}`,
        ready: async ({ page }) => {
            const heading = page.getByRole('heading', { name: /^espèces à rembourser par l[’']organisateur/i });
            await expect(heading).toBeVisible({ timeout: 30_000 });
            await revealCenter(heading);
        },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^marquer rendu : espèces de la vente/i }).first().click();
            const dialog = anyDialog(page, /^marquer ces espèces rendues/i);
            await expect(dialog).toBeVisible();
            await expect(dialog.getByRole('checkbox', { name: /^l[’']organisatrice est suspendue$/i })).toBeVisible();
            await expect(dialog.getByRole('checkbox', { name: /^l[’']organisatrice est injoignable$/i })).toBeVisible();
            await expect(dialog.getByLabel(/^motif/i)).toBeVisible();
            await expect(dialog.getByRole('button', { name: /^marquer rendu$/i })).toBeDisabled();
        },
    },
    {
        id: 'admin-ecart-a-valider', titre: 'Administration — Pilotage, Caisse : vue de supervision, l’écart se lit et ne se valide pas',
        role: 'fumee-superadmin', needsIds: true, path: pilotage('ceSoir'),
        stubResponses: [F3D_CASH],
        actions: async ({ page }) => {
            await openPilotage(page, 'caisse');
            const heading = page.getByRole('heading', { name: /^caisses de l[’']événement$/i });
            await expect(heading).toBeVisible({ timeout: 30_000 });
            await expect(page.getByText('Moussa Ndiaye').first()).toBeVisible();
            await expect(page.getByRole('heading', { name: /^écarts à valider$/i })).toHaveCount(0);
            await expect(page.getByRole('button', { name: /code pin/i }), 'l’administration ne génère pas de code PIN').toHaveCount(0);
            await expect(page.getByTestId('bandeau-supervision')).toContainText('Lecture seule — vue de supervision');
            await expect(page.getByRole('button', { name: /^valider l[’']écart/i }), 'l’administration ne valide pas un écart').toHaveCount(0);
            await revealCenter(heading);
        },
    },
    {
        // Lot « Droits admin — A » (C2, décision du 23/12) : fiche du partenaire dite suspendue dans la vraie réponse du serveur
        id: 'admin-ecart-partenaire-suspendu', titre: 'Administration — partenaire suspendu : valider l’écart de caisse à sa place, motif (non confirmé)',
        role: 'fumee-superadmin', needsIds: true, path: (i) => `/admin/events/${ids(i).events.ceSoir.id}`,
        stubResponses: [F3D_CASH],
        beforeLoad: async ({ page }) => {
            await page.route(/\/api\/admin\/events\/[0-9a-f-]{36}$/, async (route) => {
                const response = await route.fetch();
                const sheet = (await response.json()) as { organizer: Record<string, unknown> };
                await route.fulfill({ response, json: { ...sheet, organizer: { ...sheet.organizer, status: 'SUSPENDU' } } });
            });
        },
        ready: async ({ page }) => {
            const heading = page.getByRole('heading', { name: /^écarts de caisse à valider$/i });
            await expect(heading).toBeVisible({ timeout: 30_000 });
            await revealCenter(heading);
        },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^valider l[’']écart de la caisse de moussa ndiaye$/i }).click();
            const dialog = anyDialog(page, /^valider cet écart de caisse/i);
            await expect(dialog).toBeVisible();
            await expect(dialog.getByText(/il manque 2.500.F.CFA/i)).toBeVisible();
            await expect(dialog.getByLabel(/^motif/i)).toBeVisible();
        },
    },
    // ── Contrôle d'accès ────────────────────────────────────────────────────
    // Lot 7 (D85, E3) : thème sombre forcé, 2 vues ; après « Commencer le contrôle » (l'écran de départ est
    // capturé à part : scanner-accueil)
    {
        id: 'controleur-scanner', titre: 'Scanner du contrôleur en cours de contrôle (caméra simulée)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', fakeCamera: true, views: DARK_VIEWS,
        ready: async ({ page }) => startScanner(page),
    },
    // ── Lot 7 : billet hors ligne (7.1, E2) ─────────────────────────────────
    {
        id: 'billet-hors-ligne-disponible', titre: 'Mes billets — billet disponible hors ligne (service worker actif)', role: 'client', needsIds: true,
        path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', // onglet des billets demandé dans l'adresse
        ready: async ({ page }) => {
            const state = page.locator('[data-ev-offline-state="available"]').first();
            await expect(state).toBeVisible({ timeout: 45_000 });
            // L'indicateur est sous l'affiche et le QR : sans défilement, aucune image ne le montrait (run 77)
            await revealCenter(state);
        },
        masks: (page) => [page.getByRole('img', { name: /QR/i })],
    },
    {
        id: 'billet-hors-ligne-a-telecharger', titre: 'Mes billets — billet pas encore enregistré sur le téléphone (téléchargement en cours)', role: 'client', needsIds: true,
        path: () => '/tickets?tab=a-venir', holdRequests: [{ url: OFFLINE_CODES_URL, method: 'GET' }],
        ready: async ({ page }) => {
            const state = page.locator('[data-ev-offline-state="missing"]').first();
            await expect(state).toBeVisible({ timeout: 30_000 });
            await revealCenter(state); // même raison que billet-hors-ligne-disponible
        },
        masks: (page) => [page.getByRole('img', { name: /QR/i })],
    },
    {
        id: 'billet-hors-ligne-qr', titre: 'Billet hors ligne — QR affiché sans réseau (page servie par le service worker)', role: 'client', needsIds: true,
        path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow',
        // Billet de « ce soir » (contrôle déjà ouvert), pas celui de « la veille » : le seed ne modifie pas
        // access.scan_window_before_hours, donc le lot téléchargé la veille commence à l'ouverture du contrôle
        // (début − before_hours, D31) et la page affiche à juste titre « Le code d'entrée s'affichera ici à partir
        // du … » sans QR (run 77). Le billet de « la veille » reste celui de billet-hors-ligne-sans-codes.
        ready: async (c) => {
            await expect(offlineLink(c.page, ids(c.ids).tickets.clientValide)).toBeVisible({ timeout: 45_000 });
        },
        actions: async (c) => {
            const id = ids(c.ids).tickets.clientValide;
            c.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
            await c.context.setOffline(true);
            const res = await c.page.goto(`/billet/hors-ligne?id=${encodeURIComponent(id)}`);
            expect(res?.fromServiceWorker(), '/billet/hors-ligne hors ligne : réponse servie par le service worker').toBe(true);
            await expect(c.page.locator('[data-ev-qr-payload]')).toBeVisible({ timeout: 20_000 });
        },
        masks: (page) => [page.locator('[data-ev-qr-payload]')],
    },
    // Décision du 19/11 (Mes billets, option 1) : l'enregistrement hors ligne garde TOUS les billets, même ceux en vignette.
    // Sur téléphone, le second billet à venir (« la veille ») est une vignette ; son lot (codes) est enregistré par la
    // synchronisation de tous les billets ; réseau coupé, la vignette touchée s'ouvre sur ce lot (état hors ligne du billet
    // lu sur le téléphone, jamais « à télécharger »).
    {
        id: 'billet-vignette-hors-ligne', titre: 'Mes billets — billet en vignette ouvert sans réseau (lot enregistré sur le téléphone)', role: 'client', needsIds: true,
        path: () => '/tickets?tab=a-venir', serviceWorkers: 'allow', views: MOBILE_VIEWS,
        // Lot « Next 16 » (rouge aux runs 930 et 953, cause non trouvée) : journal des téléchargements de ce billet
        beforeLoad: async ({ page, context }) => startOfflineJournal(page, context),
        ready: async (c) => {
            const id = ids(c.ids).tickets.clientVeille;
            try {
                await expect(c.page.locator('[data-ev-ticket-thumb]').first(), 'au moins un billet en vignette').toBeVisible({ timeout: 45_000 });
                await expect.poll(async () => (await readStoredLots(c.page, id)).reduce((n, l) => n + Number(l.count), 0), {
                    message: `lot hors ligne du billet en vignette ${id} enregistré (codes)`, timeout: 60_000,
                }).toBeGreaterThan(0);
            } catch (err) {
                await printOfflineJournal(c.page, id, 'ÉCHEC');
                throw err;
            }
            await printOfflineJournal(c.page, id, 'lot enregistré');
        },
        actions: async (c) => {
            const id = ids(c.ids).tickets.clientVeille;
            c.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
            await c.context.setOffline(true);
            const thumb = c.page.locator('[data-ev-ticket-thumb]').first();
            const title = String(await thumb.getAttribute('aria-label'));
            await thumb.getByRole('button').click();
            const card = c.page.locator(`article[aria-label="${title.replace(/"/g, '\\"')}"]:not([data-ev-ticket-thumb])`).last();
            await expect(card.locator('[data-ev-offline-state]'), 'billet ouvert sans réseau : état lu dans le lot du téléphone')
                .toHaveAttribute('data-ev-offline-state', /^(available|not_yet)$/, { timeout: 20_000 });
            expect((await readStoredLots(c.page, id)).length, 'lot toujours sur le téléphone').toBeGreaterThan(0);
        },
        masks: (page) => [page.getByRole('img', { name: /QR/i })],
    },
    {
        id: 'billet-hors-ligne-sans-codes', titre: 'Billet hors ligne — aucun code enregistré sur ce téléphone, réseau coupé', role: 'client', needsIds: true,
        path: (i) => `/billet/hors-ligne?id=${encodeURIComponent(ids(i).tickets.clientVeille)}`,
        holdRequests: [{ url: OFFLINE_CODES_URL, method: 'GET' }], offline: 'after-load',
        ready: async ({ page }) => {
            await expect(page.locator('[data-ev-offline-state="offline_missing"]').first()).toBeVisible({ timeout: 20_000 });
        },
    },
    // ── Lot 7 : scanner professionnel (7.2, E3) ─────────────────────────────
    {
        id: 'scanner-accueil', titre: 'Scanner — écran « Commencer le contrôle » (événement, porte)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', fakeCamera: true, views: DARK_VIEWS,
        ready: async ({ page }) => scannerStartReady(page),
    },
    scanResultScreen('scanner-accepte', 'Scanner — entrée validée (plein écran)', { result: 'valid', scan_id: '5d2c7a10-8e4b-4f61-9a3d-1c2b3e4f5a60', ticket: SCAN_TICKET }),
    // Lot 9 ter (consigne 2, C.4, X5) : porte d'entrée servie ; ligne « Déjà utilisé à {HH:MM}, {porte} » et rouge #991B1B
    withExtraActions(
        scanResultScreen('scanner-deja-utilise', 'Scanner — billet déjà utilisé (plein écran, heure d’entrée)', {
            result: 'already_used', scan_id: '6e3d8b21-9f5c-4a72-8b4e-2d3c4f5a6b71',
            ticket: { ...SCAN_TICKET, checked_in_at: '2026-11-04T19:42:00.000Z', checked_in_by_me: false, checked_in_gate: 'Porte Nord' },
        }),
        async ({ page }) => {
            const overlay = scanOverlay(page);
            await expect(overlay.getByText('Déjà utilisé à 19:42, Porte Nord', { exact: true }), 'heure et porte de la première entrée (C.2.4, X5)').toBeVisible();
            await expect(overlay, 'fond du jeton scan-used : rouge #991B1B (C.2.4)').toHaveCSS('background-color', SCAN_USED_RED);
        },
    ),
    scanResultScreen('scanner-refuse', 'Scanner — entrée refusée (plein écran, QR expiré)', { result: 'qr_expired', scan_id: '7f4e9c32-a06d-4b83-9c5f-3e4d5a6b7c82', ticket: SCAN_TICKET }),
    scanResultScreen('scanner-hors-fenetre', 'Scanner — contrôle pas encore ouvert (plein écran)', { result: 'event_not_open', scan_id: '91b6be54-c28f-4da5-9e7b-5a6f7c8d9ea4' }),
    scanResultScreen('scanner-evenement-annule', 'Scanner — événement annulé (plein écran)', { result: 'event_cancelled', scan_id: 'a2c7cf65-d39a-4eb6-8f8c-6b7a8d9eafb5' }),
    // Lot 8 (8.2 e, contrat 3.5) : réponse d'un renvoi sans ligne, ni scan_id ni ticket ; le parcours réel est au projet terrain
    scanResultScreen('scanner-non-traite', 'Scanner — scan non traité après un renvoi (plein écran)', {
        result: 'not_processed', code: 'REPLAY_NOT_FOUND', message: 'Scan non traité : aucune entrée enregistrée. Scannez le billet de nouveau.',
    }),
    {
        id: 'scanner-reseau-lent', titre: 'Scanner — réseau lent (envoi retenu, nouvel essai automatique)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
        holdRequests: [{ url: SCAN_URL, method: 'POST' }], allowFailures: [SCAN_URL],
        ready: async ({ page }) => startScanner(page),
        actions: async (c) => {
            await presentToFakeDetector(c.page, demoPayload(c));
            await expect(c.page.locator('[data-scan-state="slow"]')).toBeVisible({ timeout: 10_000 });
        },
    },
    {
        id: 'scanner-hors-ligne', titre: 'Scanner — hors ligne (bandeau permanent, rien n’est validé)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector',
        ready: async ({ page }) => startScanner(page),
        actions: async ({ page, context, guard }) => {
            guard.freeze(); // passage hors ligne volontaire après le chargement
            await context.setOffline(true);
            await expect(page.locator('[data-scan-state="offline"]')).toBeVisible({ timeout: 10_000 });
        },
    },
    {
        id: 'scanner-saisie-manuelle', titre: 'Scanner — saisie manuelle, étape « Vérifier » (titulaire affiché)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
        ready: async ({ page }) => startScanner(page),
        actions: async (c) => {
            const number = ids(c.ids).tickets.manualLookup.number;
            await c.page.getByRole('button', { name: /^saisie manuelle$/i }).click();
            await c.page.getByLabel(/^numéro du billet/i).fill(number);
            await c.page.getByRole('button', { name: /^vérifier le billet$/i }).click();
            await expect(c.page.getByRole('heading', { name: new RegExp(`billet ${number}`, 'i') })).toBeVisible();
            await expect(c.page.getByText(/^titulaire$/i)).toBeVisible();
        },
    },
    {
        id: 'scanner-guichet', titre: 'Scanner — onglet Guichet, devis servi par le serveur', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
        ready: async ({ page }) => startScanner(page),
        actions: async ({ page }) => {
            await openScannerArea(page, 'guichet');
            await page.getByRole('button', { name: /^ajouter un billet standard$/i }).click();
            await expect(page.getByRole('region', { name: /^total à encaisser$/i })).toBeVisible();
            // Lot 8 (T23) : catégorie vendue au guichet seulement, reconnue d'un coup d'œil
            const press = page.getByRole('list', { name: /^catégories en vente$/i }).getByRole('listitem').filter({ hasText: 'Carré presse' });
            const mention = press.getByText('Sur place uniquement', { exact: true });
            await expect(mention).toBeVisible();
            expect(await fontSizePx(mention), 'taille de la mention « Sur place uniquement », en pixels').toBeGreaterThanOrEqual(14);
            await revealCenter(mention);
        },
    },
    {
        id: 'caisse-ouverture', titre: 'Caisse — ouverture (fonds de caisse, PIN obligatoire)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
        stubResponses: [{ url: /\/api\/controller\/shifts\/active(\?.*)?$/, method: 'GET', status: 200, body: { success: true, shift: null, expected_cash_in_drawer: null } }],
        ready: async ({ page }) => startScanner(page),
        actions: async ({ page }) => {
            await openScannerArea(page, 'caisse');
            await page.getByRole('button', { name: /^ouvrir ma caisse$/i }).click();
            const dialog = page.getByRole('dialog', { name: /^ouvrir ma caisse$/i });
            await expect(dialog).toBeVisible();
            // Lot 9 bis (R42, A11, contrat 4.3 PIN_REQUIRED) : le PIN du régisseur est obligatoire à l'ouverture
            await expect(dialog.getByLabel(/^code pin du régisseur/i), 'PIN du régisseur obligatoire à l’ouverture (R42)').toHaveAttribute('aria-required', 'true');
            await expect(dialog.getByText(/facultatif/i), 'plus aucune mention « facultatif » du PIN (R42)').toHaveCount(0);
        },
    },
    {
        id: 'caisse-cloture-ecart', titre: 'Caisse — clôture avec écart constaté par le serveur (justification, PIN)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
        stubResponses: [{
            url: /\/api\/controller\/shifts\/close$/, method: 'POST', status: 400,
            body: { success: false, code: 'JUSTIFICATION_REQUIRED', discrepancy: -2000, error: 'Écart constaté : justification et code PIN du régisseur requis.' },
        }],
        allowFailures: [/\/api\/controller\/shifts\/close$/],
        ready: async ({ page }) => startScanner(page),
        actions: async ({ page }) => {
            await openScannerArea(page, 'caisse');
            await page.getByRole('button', { name: /^clôturer ma caisse$/i }).click();
            const dialog = page.getByRole('dialog', { name: /^clôturer ma caisse$/i });
            await expect(dialog).toBeVisible();
            // 2 000 de moins que le montant enregistré à l'écran : l'écart affiché (-2 000, réponse figée ci-dessus) tombe juste
            const recorded = Number((await dialog.locator('dd').nth(1).innerText()).replace(/\D/g, ''));
            await dialog.getByLabel(/^espèces encaissées comptées/i).fill(String(recorded - 2000));
            await dialog.getByRole('button', { name: /^clôturer la caisse$/i }).click();
            await expect(dialog.getByText(/^écart constaté$/i)).toBeVisible();
            await expect(dialog.getByLabel(/^justification de l.écart/i)).toBeVisible();
        },
    },
    {
        id: 'caisse-ticket-z', titre: 'Caisse — récapitulatif de caisse après la clôture', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
        stubResponses: [{
            url: /\/api\/controller\/shifts\/close$/, method: 'POST', status: 200,
            body: {
                success: true,
                summary: {
                    shift_id: 'b3d8d076-e4ab-4fc7-9a9d-7c8b9eafc0c6', controller_id: 'c4e9e187-f5bc-40d8-8bae-8d9caf0b1d17',
                    controller_name: 'Ibrahima Gueye', controller_phone: '+221700000106', event_id: 'd5fae298-06cd-41e9-9cbf-9eadb01c2e28',
                    event_title: 'Nuit du Sabar — édition d’automne', opened_at: '2026-11-04T18:30:00.000Z', closed_at: '2026-11-04T23:45:00.000Z',
                    opening_float_amount: 10000, expected_cash_total: 23000, declared_cash_total: 21000, discrepancy_amount: -2000,
                    discrepancy_justification: 'Monnaie rendue en trop à un spectateur, signalée au régisseur.', status: 'CLOTURE', closing_confirmed_by_pin: true,
                },
            },
        }],
        ready: async ({ page }) => startScanner(page),
        actions: async ({ page }) => {
            await openScannerArea(page, 'caisse');
            await page.getByRole('button', { name: /^clôturer ma caisse$/i }).click();
            const dialog = page.getByRole('dialog', { name: /^clôturer ma caisse$/i });
            await dialog.getByLabel(/^espèces encaissées comptées/i).fill('21000');
            await dialog.getByRole('button', { name: /^clôturer la caisse$/i }).click();
            await expect(page.getByRole('dialog', { name: /^caisse clôturée$/i })).toBeVisible();
        },
    },
    // ── Lot 7 : paiement et inscription (7.3, E4) ───────────────────────────
    {
        id: 'paiement-modale', titre: 'Paiement — modale d’achat ouverte (opérateur, numéro)', role: 'client', needsIds: true,
        path: (i) => `/events/${ids(i).events.ceSoir.id}`,
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^ajouter un billet standard/i }).click();
            // Lot « Pouce », côté client (décision 6, modification signalée) : un seul « Acheter » à l'écran, « Acheter (1) » dans la barre du téléphone
            await page.getByRole('button', { name: /^acheter/i }).click();
            await expect(page.getByRole('dialog').or(page.getByRole('alertdialog'))).toBeVisible();
            // Design 1b (point 7) : opérateur choisi (grand bouton Wave sélectionné)
            // Bouton radio visuellement masqué : on touche son étiquette, comme une personne
            await page.locator('label').filter({ has: page.locator('input[type="radio"][value="WAVE"]') }).first().click();
            await expect(page.getByRole('radio', { name: /^wave/i }).first()).toBeChecked();
        },
    },
    // Design 1d (point 6) : achat rapide, dernier opérateur et numéro de CET appareil proposés d'avance ; fenêtre qui monte
    {
        id: 'paiement-rapide', titre: 'Paiement — achat rapide (dernier opérateur et numéro de l’appareil proposés)', role: 'client', needsIds: true,
        path: (i) => `/events/${ids(i).events.ceSoir.id}`,
        initStorage: { 'event-village:appareil:paiement': JSON.stringify({ operator: 'ORANGE_MONEY', phone: '781234567' }) },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^ajouter un billet standard/i }).click();
            await page.getByRole('button', { name: /^acheter/i }).click();
            await expect(page.getByRole('dialog').or(page.getByRole('alertdialog'))).toBeVisible();
            await expect(page.getByRole('radio', { name: /^orange money/i }).first()).toBeChecked();
            await expect(page.getByText(/dernier paiement sur ce téléphone/i)).toBeVisible();
        },
    },
    // Design 1d (point 8) : Mes favoris (favori posé par la route, compte de la session)
    {
        id: 'mes-favoris', titre: 'Mes favoris — événements gardés avec le cœur', role: 'client', needsIds: true,
        path: () => '/profile/favoris',
        ready: async ({ page }) => { await expectHeading(page, /^mes favoris$/i); },
        actions: async (c) => {
            const { page } = c;
            const res = await page.request.put(`/api/favorites/${ids(c.ids).events.publie.id}`);
            expect(res.status(), await res.text()).toBe(200);
            await page.reload();
            await expectHeading(page, /^mes favoris$/i);
            await expect(page.getByRole('list', { name: /^vos événements favoris$/i }).getByRole('link').first()).toBeVisible({ timeout: 30_000 });
            await expect(page.locator('[data-ev-fav][aria-pressed="true"]').first()).toBeVisible({ timeout: 30_000 });
        },
    },
    {
        id: 'paiement-attente', titre: 'Paiement — en attente de validation chez l’opérateur', role: 'client', needsIds: true,
        // Lot UX-B : la référence de paiement entière est affichée copiable — référence légitime, pas une valeur technique.
        references: [/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/],
        path: (i) => `/paiement/${ids(i).payments.pending}`,
        ready: async ({ page }) => {
            await expect(page.locator('#payment-status-title')).toBeVisible({ timeout: 30_000 });
        },
    },
    {
        id: 'paiement-succes', titre: 'Paiement — confirmé (billets émis, redirection annulable)', role: 'client', needsIds: true,
        references: [/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/],
        path: (i) => `/paiement/${ids(i).payments.success}`, slowTimers: { minDelayMs: 1000, factor: 100 },
        ready: async ({ page }) => {
            await expect(page.locator('#payment-status-title')).toHaveText(/paiement confirmé/i, { timeout: 30_000 });
        },
    },
    // Lot « joie/confettis » : succès vu sur la page de suivi d'un paiement lancé depuis cet onglet (relais de l'opérateur
    // posé avant le chargement, comme le fait la fenêtre de paiement) : confettis et « C’est réservé ! ». Une capture de la
    // gerbe en vol est prise dès son départ (paiement-succes-joie-gerbe__<vue>__<thème>.png), puis la gerbe doit s'éteindre
    // seule (canvas ramené à 0 × 0). Minuteries d'une seconde et plus étirées (redirection et message tenus pendant les
    // contrôles). La capture « paiement-succes » (même paiement, sans relais : comme un rechargement) prouve l'absence de fête.
    // Les captures tournent avec « réduire les animations » (playwright.config.ts) : cet écran demande « sans préférence »
    // (run 1027 : canvas absent, comme il se doit en mouvement réduit) ; son jumeau paiement-succes-joie-reduit garde le
    // réglage et prouve qu'il n'y a alors aucun confetti, seulement le message.
    {
        id: 'paiement-succes-joie', titre: 'Paiement — confirmé sous les yeux : explosion de joie (« C’est réservé ! »)', role: 'client', needsIds: true,
        references: [/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/],
        path: (i) => `/paiement/${ids(i).payments.success}`, slowTimers: { minDelayMs: 1000, factor: 100 },
        beforeLoad: async ({ page, context }) => {
            await page.emulateMedia({ reducedMotion: 'no-preference' });
            await context.addInitScript(setJoyRelay);
        },
        ready: async ({ page }) => {
            const burst = page.locator('canvas[data-ev-joie]');
            await expect(burst).toBeAttached({ timeout: 30_000 });
            await expect(burst).toHaveAttribute('aria-hidden', 'true');
            await page.waitForTimeout(180);
            const vue = (page.viewportSize()?.width ?? 0) < 800 ? 'mobile' : 'ordinateur';
            const theme = await page.evaluate(() => (document.documentElement.classList.contains('dark') ? 'sombre' : 'clair'));
            fs.mkdirSync(CAPTURES_DIR, { recursive: true });
            await page.screenshot({ path: path.join(CAPTURES_DIR, `paiement-succes-joie-gerbe__${vue}__${theme}.png`), caret: 'hide', scale: 'device' });
            await expect(page.locator('#payment-status-title')).toHaveText(/paiement confirmé/i);
            await expect(page.locator('[data-ev-joie-message]')).toHaveText('C’est réservé !');
            await expectJoyPillBelowTitle(page);
            // gerbe finie : canvas vidé et ramené à 0 × 0 (mémoire rendue), la page de succès reste
            await expect.poll(() => burst.evaluate((c) => (c as HTMLCanvasElement).width), { timeout: 10_000 }).toBe(0);
        },
    },
    {
        id: 'paiement-succes-joie-reduit', titre: 'Paiement — confirmé sous les yeux, « réduire les animations » : message seul, aucun confetti', role: 'client', needsIds: true,
        references: [/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/],
        path: (i) => `/paiement/${ids(i).payments.success}`, slowTimers: { minDelayMs: 1000, factor: 100 },
        beforeLoad: async ({ context }) => { await context.addInitScript(setJoyRelay); },
        ready: async ({ page }) => {
            await expect(page.locator('[data-ev-joie-message]')).toHaveText('C’est réservé !', { timeout: 30_000 });
            await expect(page.locator('canvas[data-ev-joie]')).toHaveCount(0);
            await expectJoyPillBelowTitle(page);
        },
    },
    {
        id: 'paiement-echec', titre: 'Paiement — refusé (Réessayer le paiement)', role: 'client', needsIds: true,
        references: [/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/],
        path: (i) => `/paiement/${ids(i).payments.failed}`,
        ready: async ({ page }) => {
            await expect(page.locator('#payment-status-title')).toHaveText(/n.a pas abouti/i, { timeout: 30_000 });
        },
    },
    {
        id: 'inscription-code', titre: 'Inscription — étape 2 : code reçu et profil (envoi du code simulé)', role: 'anonyme', needsIds: false, path: () => '/register',
        stubResponses: [{ url: /\/api\/auth\/register\/start$/, method: 'POST', status: 200, body: { ok: true, phone: '+221771234567', resend_after: 60 } }],
        ready: async ({ page }) => { await expectHeading(page, /^créer un compte$/i); },
        actions: async ({ page }) => {
            await page.getByLabel(/^numéro de téléphone/i).fill('77 123 45 67');
            await page.getByRole('button', { name: /^recevoir le code par sms$/i }).click();
            await expect(page.getByText(/^code reçu par sms$/i)).toBeVisible();
        },
    },
    // ── Lot 7 : pages partenaire migrées (7.4, E5 ; 7.0 f, E1) ──────────────
    {
        id: 'partenaire-inscription', titre: 'Inscription d’un partenaire (système de design)', role: 'anonyme', needsIds: false, path: () => '/partner/register',
        ready: async ({ page }) => expectPageTitle(page),
    },
    { id: 'partenaire-tableau-de-bord', titre: 'Partenaire — tableau de bord (chiffres servis par le serveur)', role: 'organisateur', needsIds: true, path: () => '/partner/dashboard', ready: async ({ page }) => expectPageTitle(page) },
    { id: 'partenaire-finances', titre: 'Partenaire — finances (écritures, retraits)', role: 'organisateur', needsIds: true, path: () => '/partner/finance', ready: async ({ page }) => expectPageTitle(page) },
    { id: 'partenaire-equipe', titre: 'Partenaire — équipe (contrôleurs et affectations)', role: 'organisateur', needsIds: true, path: () => '/partner/team', ready: async ({ page }) => expectPageTitle(page) },
    { id: 'partenaire-profil', titre: 'Partenaire — profil de l’organisateur', role: 'organisateur', needsIds: true, path: () => '/partner/profile', ready: async ({ page }) => expectPageTitle(page) },
    { id: 'partenaire-abonnement', titre: 'Partenaire — abonnement et période d’essai', role: 'organisateur', needsIds: true, path: () => '/partner/subscription', ready: async ({ page }) => expectPageTitle(page) },
    {
        id: 'partenaire-premiers-pas', titre: 'Partenaire validé sans événement — première utilisation (étapes cochées par le serveur)', role: 'partenaire-premiers-pas', needsIds: true,
        path: () => '/partner/dashboard',
        ready: async ({ page }) => {
            await expect(page.getByRole('heading', { name: /^publiez votre premier événement$/i })).toBeVisible({ timeout: 30_000 });
        },
    },
    // ── Lot 7 : pages masquées par les interrupteurs (7.3, D55) ─────────────
    {
        id: 'page-masquee-salles', titre: 'Salles de fête (interrupteur fermé) : « Ce service ouvre bientôt »', role: 'anonyme', needsIds: false, path: () => '/halls',
        expectStatus: 200, allowFailures: [/\/halls(\?.*)?$/],
        ready: async ({ page }) => { await expectHeading(page, /^ce service ouvre bientôt$/i); },
    },
    {
        id: 'page-masquee-commandes', titre: 'Commandes (trois interrupteurs fermés) : « Ce service ouvre bientôt »', role: 'client', needsIds: true, path: () => '/orders',
        expectStatus: 200, allowFailures: [/\/orders(\?.*)?$/],
        ready: async ({ page }) => { await expectHeading(page, /^ce service ouvre bientôt$/i); },
    },
    // ── Lot 7 : restes d'interface du lot 6 (7.0 f, E1) ─────────────────────
    {
        id: 'controleur-activation', titre: 'Activation d’un compte contrôleur (lien de l’invitation)', role: 'anonyme', needsIds: false,
        path: () => '/controller/setup?phone=%2B221700000199', views: DARK_VIEWS,
        ready: async ({ page }) => { await expectHeading(page, /^activer votre compte contrôleur$/i); },
    },
    {
        id: 'controleur-profil', titre: 'Profil du contrôleur (événements assignés, mot de passe)', role: 'controleur', needsIds: true, path: () => '/controller/profile', views: DARK_VIEWS,
        ready: async ({ page }) => { await expectHeading(page, /^mon profil$/i); },
    },
    {
        // Finition 1 (complément 13) : historique des soirées du contrôleur, depuis son profil (réponse imposée : trois
        // soirées types, caisse clôturée, écart en attente, événement annulé sans caisse)
        id: 'controleur-soirees', titre: 'Historique des contrôles du contrôleur (entrées et caisse, lecture seule)', role: 'controleur', needsIds: true,
        path: () => '/profile/soirees',
        stubResponses: [{
            url: /\/api\/account\/evenings(\?|$)/, method: 'GET', status: 200, body: { items: [
                { event_id: '00000000-0000-4000-8000-0000000000a1', title: 'Nuit du Sabar — édition d’automne', status: 'TERMINE', start_at: '2026-11-07T20:00:00.000Z',
                  organizer: 'Teranga Events', gate: 'Porte VIP', zone: 'Carré VIP', entry_point: null, entries: 214,
                  cash: { collected: 36000, gap: 0, state: 'CLOSED' } },
                { event_id: '00000000-0000-4000-8000-0000000000a2', title: 'Gala de la Teranga', status: 'TERMINE', start_at: '2026-10-24T19:30:00.000Z',
                  organizer: 'Teranga Events', gate: null, zone: null, entry_point: 'Entrée principale', entries: 87,
                  cash: { collected: 12000, gap: -2000, state: 'GAP_PENDING' } },
                { event_id: '00000000-0000-4000-8000-0000000000a3', title: 'Festival du Fleuve', status: 'ANNULE', start_at: '2026-10-10T18:00:00.000Z',
                  organizer: 'Saint-Louis Live', gate: null, zone: null, entry_point: null, entries: 0, cash: null },
            ] },
        }],
        ready: async ({ page }) => { await expectHeading(page, /^mes événements$/i); }, // lot UX-A : Mes événements (glossaire)
    },
    {
        id: 'admin-campagnes', titre: 'Administration — campagnes de communication', role: 'admin', needsIds: true, path: () => '/admin/communications',
        ready: async ({ page }) => { await expectHeading(page, /^campagnes de communication$/i); },
    },
    {
        id: 'aide-transfert', titre: 'Mes billets — aide « Comment marche le transfert ? »', role: 'client', needsIds: true, path: () => '/tickets',
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^comment marche le transfert/i }).click();
            await expect(page.getByRole('dialog')).toBeVisible();
        },
        masks: (page) => [page.getByRole('img', { name: /QR/i })],
    },
    { id: 'portefeuille', titre: 'Portefeuille du client (solde, parrainage)', role: 'client', needsIds: true, path: () => '/wallet', ready: async ({ page }) => expectPageTitle(page) },
    // ── Lot 9 : invitations, découverte, compte (contrat section 7) ─────────
    {
        id: 'invitations-onglet', titre: 'Pilotage — Invitations (catégorie, numéros, liste)', role: 'organisateur', needsIds: true,
        path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
        ready: async ({ page }) => invitationsReady(page),
    },
    {
        id: 'invitations-confirmation', titre: 'Pilotage — Invitations : confirmation de l’envoi', role: 'organisateur', needsIds: true,
        path: (i) => `/partner/events/${ids(i).events.ceSoir.id}?tab=invitations`,
        ready: async ({ page }) => invitationsReady(page),
        actions: async ({ page }) => {
            const category = page.getByRole('tabpanel').getByLabel(/^catégorie/i);
            const value = await category.locator('option:not([value=""]):not([disabled])').first().getAttribute('value');
            if (!value) throw new Error('[e2e] aucune catégorie proposée dans le champ Catégorie des invitations');
            await category.selectOption(value);
            await page.getByLabel(/^numéro 1(?!\d)/i).fill('771234567'); // lot 9 ter (9t.17) : lignes numéro et nom
            await page.getByRole('button', { name: /^envoyer les invitations$/i }).click();
            await expect(page.getByRole('alertdialog', { name: /^confirmer l.envoi/i })).toBeVisible();
        },
    },
    {
        id: 'mes-paiements', titre: 'Mes paiements (date, événement, montant, opérateur, statut, totaux)', role: 'client', needsIds: true,
        path: () => '/profile/payments', expectStatus: 200,
        ready: async ({ page }) => {
            await expectHeading(page, /^mes paiements$/i);
            await expect(page.locator('a[href^="/paiement/"]').first()).toBeVisible();
        },
    },
    {
        id: 'profil', titre: 'Profil du client (identité, photo, numéro)', role: 'client', needsIds: true, path: () => '/profile',
        ready: async ({ page }) => {
            await expect(page.getByRole('button', { name: /^enregistrer le profil$/i })).toBeVisible();
            await expect(page.getByRole('button', { name: /^changer de numéro$/i })).toBeVisible();
            await expect(page.getByRole('button', { name: /^choisir une photo$/i })).toBeVisible();
        },
    },
    {
        id: 'changement-numero', titre: 'Profil du client — changement de numéro (boîte ouverte)', role: 'client', needsIds: true, path: () => '/profile',
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^changer de numéro$/i }).click();
            await expect(page.getByRole('dialog')).toBeVisible();
        },
    },
    // Lot design 2c (retrait de la ville, décision de Fallou) : l'écran « accueil-ville » est retiré — plus de
    // bouton de ville, de puce ni de ville gardée sur l'appareil ; l'accueil montre toujours toutes les villes.
    // Design 1b : « accueil-populaires-erreur » retiré : « Populaires » est rendu par le serveur (cache de 60 s, dernière page
    // réussie gardée en cas de panne), le navigateur ne le lit plus.
    // ── Lot 9 bis : versements, droits, transferts, email (contrat 7.3, T9) ──
    // Rouges jusqu'à leurs écrans (vague E) et aux données du seed (fix(9b.seed)) ; aucune boîte n'est confirmée.
    {
        id: 'admin-versements-marquer-verse', titre: 'Administration — versements à reprendre : boîte « Marquer versé » (justification, référence ; réponses imposées)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: CASHOUTS_STUBS,
        ready: async ({ page }) => { await cashoutsReady(page); },
        actions: async ({ page }) => {
            // Ligne incertaine sans identifiant SamirPay : « Marquer versé » seul, avec la référence (B2)
            const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
            await row.getByRole('button', { name: /^marquer versé/i }).filter({ visible: true }).first().click();
            const dialog = anyDialog(page, /marquer/i);
            await expect(dialog).toBeVisible();
            await expect(dialog.getByLabel(/justification/i), 'justification obligatoire (contrat 5.1)').toBeVisible();
            await expect(dialog.getByLabel(/référence/i), 'référence SamirPay du versement (contrat 4.1, REFERENCE_REQUIRED)').toBeVisible();
        },
    },
    {
        id: 'pilotage-especes-a-rembourser', titre: 'Événement annulé — espèces à rembourser par l’organisateur (ventes au guichet)', role: 'organisateur', needsIds: true,
        path: pilotage('annule'),
        ready: async ({ page }) => {
            const heading = page.getByRole('heading', { name: /^espèces à rembourser par l[’']organisateur/i });
            await expect(heading, 'section des ventes au guichet d’un événement annulé (R20)').toBeVisible({ timeout: 30_000 });
            await expect(page.getByRole('checkbox', { name: /remboursé/i }).first(), 'case « Remboursé » d’une vente au guichet du seed').toBeVisible();
            await revealCenter(heading);
        },
    },
    {
        id: 'admin-fiche-partenaire-suspendre', titre: 'Administration — fiche d’un partenaire validé : boîte « Suspendre » (motif)', role: 'fumee-superadmin', needsIds: true,
        path: (i) => `/admin/partners?partenaires=ALL&dossier=${encodeURIComponent(partnerIdOf(i, 'organisateur'))}`,
        ready: async ({ page }) => {
            await expect(page.getByRole('dialog', { name: /^dossier du partenaire/i }), 'fiche ouverte par le lien profond ?dossier= (R6)').toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page }) => {
            const dossier = page.getByRole('dialog', { name: /^dossier du partenaire/i });
            // Partenaire VALIDE : « Valider » et « Refuser » réservés à un dossier en attente, « Réactiver » à un suspendu (5.15)
            await expect(dossier.getByRole('button', { name: /^valider/i }), '« Valider » sur un partenaire validé').toHaveCount(0);
            await expect(dossier.getByRole('button', { name: /^refuser/i }), '« Refuser » sur un partenaire validé').toHaveCount(0);
            await expect(dossier.getByRole('button', { name: /^réactiver/i }), '« Réactiver » sur un partenaire validé').toHaveCount(0);
            await dossier.getByRole('button', { name: /^suspendre/i }).click();
            const box = anyDialog(page, /^suspendre/i);
            await expect(box).toBeVisible();
            await expect(box.getByLabel(/^motif/i), 'motif obligatoire de la suspension (R55)').toBeVisible();
        },
    },
    {
        // Lot 9 quinquies (B5 ; modification signalée au rapport) : bandeau « Adresse email non vérifiée » et bouton
        // « Recevoir le lien de vérification » à la place du badge « Email non vérifié » et de « Renvoyer le lien »
        id: 'profil-email-non-verifie', titre: 'Profil du client — adresse email en attente de vérification (Recevoir le lien de vérification)', role: 'client', needsIds: true, path: () => '/profile',
        ready: async ({ page }) => {
            await expect(page.getByText('Adresse email non vérifiée', { exact: true }).first(), 'adresse en attente du client du seed (email_pending, R87)').toBeVisible();
            const resend = page.getByRole('button', { name: /^recevoir le lien de vérification$/i });
            await expect(resend).toBeVisible();
            await revealCenter(resend);
        },
    },
    {
        id: 'profil-mot-de-passe', titre: 'Profil du client — « Changer de mot de passe » ouvert (trois champs, règle)', role: 'client', needsIds: true, path: () => '/profile',
        ready: async ({ page }) => {
            await expect(page.getByText('Les autres appareils seront déconnectés.', { exact: true }), 'bloc « Mot de passe » du profil (5.42)').toBeVisible();
        },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^changer de mot de passe$/i }).click();
            const dialog = anyDialog(page, /mot de passe/i);
            await expect(dialog).toBeVisible();
            await expect(dialog.locator('input[type="password"]'), 'mot de passe actuel, nouveau et confirmation (R85)').toHaveCount(3);
            await expect(dialog.getByText(PASSWORD_RULES_HELP, { exact: true })).toBeVisible();
        },
    },
    {
        id: 'confirmation-mot-de-passe', titre: 'Mes billets — transfert : boîte « mot de passe » avant l’envoi (réponse imposée, rien ne part)', role: 'client', needsIds: true,
        path: () => '/tickets?tab=a-venir', // la carte et son bouton « Transférer » sont dans « À venir »
        // Le transfert ne part jamais au serveur : réponse 403 du contrat 4.2 imposée (le seed reste intact)
        stubResponses: [{ url: TRANSFER_URL, method: 'POST', status: 403, body: PASSWORD_CONFIRMATION_REQUIRED }],
        allowFailures: [TRANSFER_URL],
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^transférer$/i }).filter({ visible: true }).first().click();
            const transfer = page.getByRole('dialog', { name: /^transférer ce billet$/i });
            await expect(transfer).toBeVisible();
            await transfer.getByLabel(/^numéro de téléphone du destinataire/i).fill('771234567');
            await transfer.getByRole('button', { name: /^vérifier le numéro$/i }).click();
            // Lot UX-B : écran de vérification du numéro destinataire avant l’envoi qui verrouille 48 h
            await expect(transfer.getByText(/Vous envoyez ce billet au/)).toBeVisible();
            await transfer.getByRole('button', { name: /^confirmer et envoyer le billet$/i }).click();
            const confirm = anyDialog(page, /mot de passe/i);
            await expect(confirm, 'boîte « mot de passe » ouverte par PASSWORD_CONFIRMATION_REQUIRED (R57)').toBeVisible();
            await expect(confirm.locator('input[type="password"]'), 'un seul champ : le mot de passe du compte').toHaveCount(1);
        },
        masks: (page) => [page.getByRole('img', { name: /QR/i })],
    },
    {
        id: 'invitation-controleur', titre: 'Invitations — invitation de contrôleur en attente (Accepter, Refuser)', role: 'client', needsIds: true,
        path: () => '/invitations', expectStatus: 200,
        ready: async ({ page }) => {
            await expectPageTitle(page);
            await expect(page.getByRole('button', { name: /^accepter/i }).first(), 'invitation en attente du seed (R37)').toBeVisible();
            await expect(page.getByRole('button', { name: /^refuser/i }).first()).toBeVisible();
        },
    },
    {
        id: 'mes-billets-recus-refuser', titre: 'Mes billets — Reçus : confirmation « Refuser » d’un transfert entrant', role: 'client', needsIds: true,
        path: () => '/tickets?tab=recus',
        ready: async ({ page }) => {
            await expect(page.getByRole('tab', { name: /^billets reçus/i })).toHaveAttribute('aria-selected', 'true'); // lot UX-A : onglet « Billets reçus »
            await expect(page.getByRole('button', { name: /^accepter le billet$/i }).first()).toBeVisible();
        },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^refuser/i }).filter({ visible: true }).first().click();
            const confirm = anyDialog(page);
            await expect(confirm, 'confirmation du refus (R46)').toBeVisible();
            await expect(confirm.getByRole('button', { name: /^refuser/i })).toBeVisible();
        },
    },
    withExtraActions(
        scanResultScreen('scanner-transfert-en-cours', 'Scanner — billet en cours de transfert (plein écran « Transfert en cours »)', {
            result: 'transfer_pending', scan_id: 'c6e1f2a3-b4c5-4d6e-8f70-81a2b3c4d5e6', ticket: SCAN_TICKET,
        }),
        async ({ page }) => {
            await expect(page.locator('[data-scan-state="result"]').getByText(/^transfert en cours/i).first(), 'libellé du résultat transfer_pending (R19)').toBeVisible();
        },
    ),
    {
        id: 'verification-email', titre: 'Vérification d’une adresse email — « Confirmer mon adresse » (rien n’est validé au chargement)', role: 'anonyme', needsIds: false,
        path: () => `/verify-email?t=${VERIFY_EMAIL_TOKEN}`, expectStatus: 200,
        ready: async ({ page }) => {
            await expectHeading(page, /^vérifier mon adresse email$/i);
            await expect(page.getByRole('button', { name: /^confirmer mon adresse$/i })).toBeVisible();
        },
        actions: async ({ page }) => {
            await expect.poll(() => new URL(page.url()).searchParams.has('t'), { message: 'jeton effacé de l’adresse (history.replaceState, contrat 4.6)' }).toBe(false);
            const referrers = await page.evaluate(() => Array.from(document.querySelectorAll('meta[name="referrer"]'), (m) => m.getAttribute('content')));
            expect(referrers, 'politique de référent de la page (contrat 4.6)').toEqual(['no-referrer']);
            expect(await requestsTo(page, VERIFY_EMAIL_API), `aucun appel à ${VERIFY_EMAIL_API} au chargement (contrat 4.6)`).toBe(0);
        },
    },
    // ── Lot 9 ter : zones, portes, liste des invités (C.6) ───────────────────
    // Rouges jusqu'aux écrans d'E-C (fix(9t.15e), fix(9t.16e), fix(9t.17e)) ; partenaire-zones et partenaire-equipe-portes
    // aussi jusqu'à la graine v4 (événement à zones VALIDE, fix(9t.seed)).
    withExtraActions(
        scanResultScreen('scanner-accepte-consigne', 'Scanner — entrée validée : bande de catégorie, consigne, zone et porte, badge Invitation', {
            result: 'valid', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a41',
            ticket: { ...SCAN_TICKET_VIP, category_color: 'OR', entry_instruction: ENTRY_INSTRUCTION_VIP, origin: 'INVITATION' },
            zone: ZONE_ENTREE_VIP, gate: GATE_VIP,
        }),
        async ({ page }) => expectScanLines(page, 'accepte', ['Entrée validée', ENTRY_INSTRUCTION_VIP, 'Zone : Entrée VIP · Porte VIP', 'Invitation']),
    ),
    withExtraActions(
        scanResultScreen('scanner-mauvaise-zone', 'Scanner — mauvaise zone (plein écran orange, zone où se présenter)', {
            result: 'wrong_zone', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a42', message: 'Accès refusé : billet VIP',
            ticket: SCAN_TICKET_VIP, redirect_zones: ['Entrée VIP'], zone: ZONE_ENTREE_GENERALE, gate: GATE_NORD,
        }),
        async ({ page }) => expectScanLines(page, 'oriente', ['Accès refusé : billet VIP', 'Présentez-vous à : Entrée VIP']),
    ),
    withExtraActions(
        scanResultScreen('scanner-pas-encore-entre', 'Scanner — pas encore entré (contrôle de zone, plein écran orange)', {
            result: 'not_entered', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a43',
            ticket: SCAN_TICKET_VIP, redirect_zones: ['Entrée VIP'], zone: ZONE_CARRE_VIP, gate: GATE_ACCES_CARRE,
        }),
        async ({ page }) => expectScanLines(page, 'oriente', ['Pas encore entré', 'Passez d’abord par : Entrée VIP']),
    ),
    withExtraActions(
        scanResultScreen('scanner-zone-ok', 'Scanner — contrôle de zone accepté (heure et porte de l’entrée)', {
            result: 'zone_ok', scan_id: 'd3f8a1b2-4c5d-4e6f-8a7b-9c0d1e2f3a44',
            ticket: { ...SCAN_TICKET_VIP, category_color: 'VIOLET', checked_in_at: '2026-11-04T19:42:00.000Z', checked_in_gate: 'Porte VIP' },
            zone: ZONE_CARRE_VIP, gate: GATE_ACCES_CARRE,
        }),
        async ({ page }) => expectScanLines(page, 'accepte', ['Accès autorisé', 'Zone : Carré VIP', 'Entré à 19:42, Porte VIP']),
    ),
    {
        // 409 GATE_REQUIRED : incident technique (scan-client.ts, échec 'gate'), jamais un refus du billet
        id: 'scanner-porte-absente', titre: 'Scanner — aucune porte affectée (incident technique, rien n’est validé)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: 'barcode-detector', initStorage: SCANNER_STORAGE, slowTimers: SCANNER_TIMERS,
        stubResponses: [{ url: SCAN_URL, method: 'POST', status: 409, body: { error: GATE_REQUIRED_MESSAGE, code: 'GATE_REQUIRED' } }],
        allowFailures: [SCAN_URL],
        ready: async ({ page }) => startScanner(page),
        actions: async (c) => {
            await presentToFakeDetector(c.page, demoPayload(c));
            await expectScanResult(c.page, 'server_error');
            await expectScanLines(c.page, 'technique', ['Aucune porte affectée', 'Demandez à l’organisateur de vous attribuer une porte. Rien n’a été validé.']);
        },
    },
    {
        id: 'scanner-liste-invites', titre: 'Scanner — liste des invités : recherche par les 4 derniers chiffres (réponse imposée)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
        stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
        ready: async ({ page }) => startScanner(page),
        actions: async ({ page }) => searchGuestList(page),
    },
    {
        id: 'scanner-liste-invites-resultat', titre: 'Scanner — liste des invités : invité choisi, pièce d’identité à vérifier (rien n’est validé)', role: 'controleur', needsIds: true,
        path: () => '/controller/scanner', views: DARK_VIEWS, fakeCamera: true,
        stubResponses: [{ url: GUESTS_URL, method: 'POST', status: 200, body: GUEST_SEARCH_STUB }],
        ready: async ({ page }) => startScanner(page),
        actions: async ({ page }) => {
            await searchGuestList(page);
            await page.getByRole('button', { name: /^choisir/i }).click();
            await expect(page.getByText('Vérifiez la pièce d’identité', { exact: true }), 'bandeau de vérification de l’identité (C.3.5)').toBeVisible();
            const verified = page.getByRole('checkbox', { name: /^j.ai vérifié la pièce d.identité/i });
            await expect(verified, 'case décochée à chaque personne (C.3.5)').not.toBeChecked();
            // Jamais cliqué : la capture montre la confirmation, aucune entrée n'est validée
            const validate = page.getByRole('button', { name: /^valider l.entrée d.une personne$/i });
            await expect(validate, '« Valider » désactivé tant que la pièce n’est pas vérifiée (C.3.5)').toBeDisabled();
            await revealCenter(verified);
        },
    },
    {
        id: 'partenaire-zones', titre: 'Modifier l’événement — Contrôle à l’entrée : zones et portes (éditeur)', role: 'organisateur', needsIds: true,
        path: zonesStepPath,
        ready: async ({ page }) => { await revealCenter(await zonesEditorReady(page)); },
    },
    {
        id: 'partenaire-equipe-portes', titre: 'Pilotage — Équipe : porte d’un contrôleur et droit de changer de porte', role: 'organisateur', needsIds: true,
        path: zonesTeamPath,
        ready: async ({ page }) => { await teamTabReady(page); },
        // Finition 1 (E-14) : la porte se règle dans la fenêtre « Modifier » (un seul « Enregistrer ») ; la ligne en donne le
        // résumé « Porte : Porte Nord · Entrée générale » (capture recalée, signalée au rapport)
        actions: async ({ page }) => {
            await expect(page.getByText('Porte : Porte Nord · Entrée générale').filter({ visible: true }).first(), 'résumé de la porte sur la ligne').toBeVisible({ timeout: 30_000 });
            await page.getByRole('button', { name: /^modifier$/i }).filter({ visible: true }).first().click();
            const dialog = page.getByRole('dialog');
            const gate = dialog.getByLabel(/^porte$/i);
            await expect(gate, 'champ « Porte » de la fenêtre « Modifier »').toBeVisible();
            await expect(gate.locator('option:checked'), 'porte posée par la graine v4').toHaveText('Porte Nord · Entrée générale');
            const canChange = dialog.getByRole('switch', { name: /^peut changer de porte/i });
            await expect(canChange, 'interrupteur « Peut changer de porte », fermé dans la graine v4').toHaveAttribute('aria-checked', 'false');
        },
    },
    {
        id: 'partenaire-equipe-inviter', titre: 'Équipe — fenêtre « Inviter un contrôleur »', role: 'organisateur', needsIds: true,
        path: () => '/partner/team',
        ready: async ({ page }) => expectPageTitle(page),
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^inviter un contrôleur$/i }).click();
            await expect(page.getByRole('dialog', { name: /^inviter un contrôleur$/i }), 'fenêtre d’invitation').toBeVisible();
        },
    },
    {
        id: 'partenaire-equipe-retirer', titre: 'Équipe — fenêtre « Retirer de l’équipe » (ce qui se passe, dit vrai)', role: 'organisateur', needsIds: true,
        path: () => '/partner/team',
        ready: async ({ page }) => expectPageTitle(page),
        actions: async ({ page }) => {
            await chooseMore(page, /^retirer de l’équipe$/i);
            await expect(page.getByRole('alertdialog').or(page.getByRole('dialog')).filter({ hasText: /de votre équipe\s\?/ }).first(), 'fenêtre de retrait').toBeVisible();
        },
    },
    // ── Lot 9 ter : pilotage et stock (D.3.1) ───────────────────────────────
    {
        id: 'pilotage-entrees-zones', titre: 'Pilotage — Entrées par zone et par porte, alerte de refus', role: 'organisateur', needsIds: true,
        path: (i) => `/partner/events/${seedEvent(i, 'zones').id}?tab=entrees`,
        stubResponses: [{ url: ENTRIES_URL, method: 'GET', status: 200, body: ENTRIES_ZONES_STUB }],
        ready: async ({ page }) => {
            const alert = page.getByText('Beaucoup de refus à Porte Sud', { exact: true });
            await expect(alert, 'alerte de refus de la porte Sud (D.1.4)').toBeVisible({ timeout: 30_000 });
            await expect(page.getByRole('heading', { name: 'Par zone', exact: true })).toBeVisible();
            await expect(page.getByRole('heading', { name: 'Validations par la liste des invités', exact: true })).toBeVisible();
            await revealCenter(alert);
        },
    },
    {
        // Lot design 2c (nouvelle direction) : l'accueil ne montre que les mises en avant ; la carte de cet
        // événement vit sur Explorer — la preuve du badge s'y prend (idem, article + badge).
        id: 'accueil-dernieres-places', titre: 'Explorer — badge « Dernières places » d’un événement presque complet', role: 'anonyme', needsIds: true,
        path: () => '/explore',
        ready: async (c) => {
            const { title } = seedEvent(c.ids, 'dernieresPlaces');
            // Recherche ciblée : la carte n'est pas forcément dans la première page d'Explorer (tri par date).
            await c.page.goto(`/explore?q=${encodeURIComponent(title)}`);
            const card = c.page.locator('article').filter({ has: c.page.getByRole('heading', { name: title, exact: true }) }).first();
            await card.scrollIntoViewIfNeeded({ timeout: 30_000 });
            await expect(card, `carte de « ${title} » à l’accueil`).toBeVisible({ timeout: 30_000 });
            await expect(card.getByText('Dernières places', { exact: true }), 'badge de stock bas (D.2.4)').toBeVisible();
            await revealCenter(card);
        },
    },
    // ── Lot 9 ter : versements, retraits retardés, clôture, édition (A.2.6, B.6) ──
    {
        id: 'admin-versements-constater-non-verse', titre: 'Administration — versements à reprendre : boîte « Constater non versé » (référence, motif ; réponses imposées)',
        role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
        stubResponses: CASHOUTS_STUBS,
        ready: async ({ page }) => { await cashoutsReady(page); },
        actions: async ({ page }) => {
            // Ligne incertaine sans identifiant SamirPay : seule ligne où can_mark_not_sent est vrai (A.2.3)
            const row = page.locator('tr, li, article').filter({ hasText: 'Festival Jazz sur le Fleuve' });
            await row.getByRole('button', { name: /^constater non versé/i }).filter({ visible: true }).first().click();
            const dialog = anyDialog(page, /^constater que ce versement n.est pas parti/i);
            await expect(dialog).toBeVisible();
            await expect(dialog.getByLabel(/^référence du support samirpay/i), 'référence du support, 100 caractères au plus (A.2.4)').toHaveAttribute('maxlength', '100');
            await expect(dialog.getByLabel(/^motif/i).first(), 'motif obligatoire (A.2.4)').toBeVisible();
            // Jamais confirmé : bouton désactivé tant que le motif et la référence manquent
            await expect(dialog.getByRole('button', { name: /^constater non versé$/i }), 'confirmation désactivée sans motif ni référence (A.2.4)').toBeDisabled();
        },
    },
    {
        id: 'partenaire-finances-retrait-retarde', titre: 'Partenaire — finances : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'organisateur', needsIds: true,
        path: () => '/partner/finance',
        stubResponse: { url: /\/api\/finance\/balance\?account=ORGANISATEUR$/, status: 200, body: delayedWithdrawalBalance('ORGANISATEUR') },
        ready: async ({ page }) => delayedWithdrawalReady(page),
    },
    {
        id: 'portefeuille-retrait-retarde', titre: 'Portefeuille du client : retrait retardé (badge « Retardé » ; réponse imposée)', role: 'client', needsIds: true,
        path: () => '/wallet',
        stubResponse: { url: /\/api\/finance\/balance\?account=PARRAINAGE$/, status: 200, body: delayedWithdrawalBalance('PARRAINAGE') },
        ready: async ({ page }) => delayedWithdrawalReady(page),
    },
    {
        id: 'admin-cloture-motif', titre: 'Administration — clôture d’un événement suspendu : champ « Motif de la clôture » (fiche imposée, rien n’est envoyé)',
        allowFailures: [fakeEventPrefetch('00000000-0000-4000-8000-000000000931')],
        role: 'fumee-superadmin', needsIds: true, path: (i) => `/admin/events/${ids(i).events.termine.id}`,
        // Lot 11c-c (ajout signalé au rapport) : la fiche lit aussi les tables de l'événement ; événement imposé, inconnu de
        // la base : sa lecture des tables est imposée elle aussi (aucune table, section absente)
        stubResponses: [
            { url: new RegExp(`/api/admin/events/${UUID}$`), method: 'GET', status: 200, body: CLOSING_SHEET },
            { url: new RegExp(`/api/admin/events/${UUID}/tables$`), method: 'GET', status: 200, body: { success: true, ok: true, types: [], bookings: [] } },
        ],
        ready: async ({ page }) => { await expectHeading(page, /^festival des lumières de saint-louis$/i); },
        actions: async ({ page }) => {
            await page.getByRole('button', { name: /^clore l.événement$/i }).click();
            const dialog = anyDialog(page);
            await expect(dialog).toBeVisible();
            await expect(dialog.getByLabel(/^motif de la clôture/i), 'libellé du motif à la clôture (0.9, B-D24)').toBeVisible();
        },
    },
    {
        id: 'edition-quitter-sans-enregistrer', titre: 'Édition d’un événement — quitter sans enregistrer (fenêtre de confirmation)', role: 'organisateur', needsIds: true,
        path: (i) => `/partner/events/${ids(i).events.publie.id}/edit`,
        actions: async ({ page }) => {
            await openTicketingStep(page);
            const quantity = page.getByLabel(/^quantité mise en vente/i).first();
            await expect(quantity, 'quantité d’une catégorie modifiable').toBeEditable();
            const current = Number(await quantity.inputValue());
            if (!Number.isInteger(current)) throw new Error(`[e2e] quantité mise en vente illisible : « ${await quantity.inputValue()} »`);
            await quantity.fill(String(current + 1)); // jamais enregistrée
            await page.getByRole('link', { name: /^retour à mes événements$/i }).click();
            const dialog = anyDialog(page, /^quitter sans enregistrer/i);
            await expect(dialog, 'garde avant de quitter avec des modifications (R93)').toBeVisible();
            await expect(dialog.getByRole('button', { name: /^rester sur la page$/i })).toBeVisible();
        },
    },
    // ── Lot 10b : salles de fête (graine v5 ; `services` : interrupteurs ouverts le temps de la capture) ──
    {
        id: 'salles-catalogue', titre: 'Salles de fête — catalogue (salle validée de la démonstration)', role: 'client', needsIds: true, services: true,
        path: () => '/halls',
        ready: async ({ page, ids: i }) => {
            await expectHeading(page, /^salles de fête$/i);
            const name = demoHall(i, 'validee').name;
            await expect(page.getByRole('heading', { level: 3, name, exact: true }), `salle « ${name} » au catalogue`).toBeVisible();
        },
    },
    {
        id: 'salles-fiche', titre: 'Fiche d’une salle validée (photo, équipements, conditions, disponibilités)', role: 'client', needsIds: true, services: true,
        path: (i) => `/halls/${demoHall(i, 'validee').id}`,
        ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'validee').name),
    },
    {
        id: 'salles-mes-reservations', titre: 'Mes réservations de salle — à venir (réservation en attente de paiement)', role: 'client', needsIds: true, services: true,
        path: () => '/halls/reservations',
        ready: async ({ page, ids: i }) => {
            await expectHeading(page, /^mes réservations$/i);
            await expect(page.getByRole('tab', { name: /^à venir/i })).toHaveAttribute('aria-selected', 'true');
            const name = demoHall(i, 'validee').name;
            await expect(page.getByRole('heading', { level: 3, name, exact: true }), `réservation de « ${name} »`).toBeVisible();
        },
    },
    {
        id: 'salles-ma-reservation', titre: 'Ma réservation de salle (en attente de paiement de l’acompte)', role: 'client', needsIds: true, services: true,
        path: (i) => `/halls/reservations/${ids(i).halls.reservation.id}`,
        ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'validee').name),
    },
    {
        id: 'salles-partenaire-liste', titre: 'Partenaire — mes salles (validée, en attente, refusée avec son motif)', role: 'organisateur', needsIds: true, services: true,
        path: () => '/partner/halls',
        ready: async ({ page, ids: i }) => {
            await expectHeading(page, /^mes salles$/i);
            for (const key of ['validee', 'enAttente', 'refusee'] as const) {
                const h = demoHall(i, key);
                await expect(page.getByRole('heading', { level: 2, name: h.name, exact: true }), `salle « ${h.name} » (${h.validationStatus})`).toBeVisible();
            }
        },
    },
    {
        id: 'salles-partenaire-ajout', titre: 'Partenaire — ajout d’une salle (formulaire)', role: 'organisateur', needsIds: false, services: true,
        path: () => '/partner/halls/new',
        ready: async ({ page }) => expectHeading(page, /^ajouter une salle$/i),
    },
    {
        id: 'salles-partenaire-fiche', titre: 'Partenaire — fiche d’une salle validée (informations clés)', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/halls/${demoHall(i, 'validee').id}`,
        ready: async (c) => { await partnerHallSheetReady(c); },
    },
    {
        id: 'salles-partenaire-calendrier', titre: 'Partenaire — calendrier des réservations d’une salle (mois de la réservation du client)', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/halls/${demoHall(i, 'validee').id}`,
        ready: async (c) => { await partnerHallSheetReady(c); },
        actions: showReservationMonth,
    },
    {
        id: 'salles-partenaire-modification', titre: 'Partenaire — modification d’une salle validée (formulaire prérempli)', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/halls/${demoHall(i, 'validee').id}/edit`,
        ready: async ({ page }) => expectHeading(page, /^modifier la salle$/i),
    },
    {
        id: 'salles-partenaire-reservation', titre: 'Partenaire — détail d’une réservation de salle (en attente de paiement)', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/halls/reservations/${ids(i).halls.reservation.id}`,
        ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'validee').name),
    },
    {
        id: 'salles-partenaire-recettes', titre: 'Partenaire — recettes des salles', role: 'organisateur', needsIds: false, services: true,
        path: () => '/partner/halls/recettes',
        ready: async ({ page }) => expectHeading(page, /^recettes des salles$/i),
    },
    {
        id: 'salles-admin-liste', titre: 'Administration — salles à valider (salle en attente de la démonstration)', role: 'fumee-superadmin', needsIds: true,
        path: () => '/admin/halls',
        ready: async ({ page, ids: i }) => {
            await expectHeading(page, /^salles à valider$/i);
            const name = demoHall(i, 'enAttente').name;
            await expect(page.getByRole('link', { name, exact: true }).filter({ visible: true }).first(), `salle « ${name} » en attente`).toBeVisible();
        },
    },
    {
        id: 'salles-admin-fiche', titre: 'Administration — fiche d’une salle en attente de validation (décision)', role: 'fumee-superadmin', needsIds: true,
        path: (i) => `/admin/halls/${demoHall(i, 'enAttente').id}`,
        ready: async ({ page, ids: i }) => hallHeading(page, demoHall(i, 'enAttente').name),
    },
    // ── Lot 11b : tables (graine v6 ; `services` : interrupteurs ouverts le temps de la capture) ──
    {
        id: 'tables-recherche', titre: 'Tables — recherche des établissements (restaurant et Petit Jardin de la démonstration)', role: 'client', needsIds: true, services: true,
        path: () => '/tables',
        ready: async ({ page, ids: i }) => {
            await expectHeading(page, /^réserver une table$/i);
            for (const key of ['restaurant', 'jardin'] as const) {
                const name = demoVenue(i, key).name;
                await expect(page.getByRole('heading', { level: 3, name, exact: true }), `établissement « ${name} » dans la recherche`).toBeVisible({ timeout: 30_000 });
            }
        },
    },
    {
        id: 'tables-fiche', titre: 'Fiche d’un établissement validé : pastilles du jour et devis (4 personnes, acompte)', role: 'client', needsIds: true, services: true,
        path: (i) => venueSheetPath(i, 'restaurant', { date: demoTableReservation(i, 'attentePaiement').date, guests: '4' }),
        ready: venueSheetReady,
        actions: async ({ page }) => { await revealCenter(page.getByRole('heading', { level: 3, name: /à quelle heure \?$/i })); },
    },
    {
        id: 'tables-fiche-plan', titre: 'Fiche d’un établissement : plan de salle au créneau choisi (table de la démonstration prise)', role: 'client', needsIds: true, services: true,
        path: (i) => venueSheetPath(i, 'restaurant', { date: demoTableReservation(i, 'attentePaiement').date, time: '20:00', guests: '4' }),
        ready: async (c) => {
            await venueSheetReady(c);
            const plan = c.page.getByRole('group', { name: `Plan de salle de ${demoVenue(c.ids, 'restaurant').name} à 20 h`, exact: true });
            await expect(plan, 'plan de salle au créneau choisi').toBeVisible({ timeout: 30_000 });
        },
        actions: async ({ page, ids: i }) => {
            await revealCenter(page.getByRole('group', { name: `Plan de salle de ${demoVenue(i, 'restaurant').name} à 20 h`, exact: true }));
        },
    },
    {
        id: 'tables-confirmation', titre: 'Fiche d’un établissement : demande envoyée (confirmation, réponse de la réservation imposée)', role: 'client', needsIds: true, services: true,
        path: (i) => venueSheetPath(i, 'jardin', { date: CONFIRMATION_DAY, time: '12:00', guests: '2' }),
        stubResponses: [
            {
                url: /\/api\/restaurants\/reserve-table(\?.*)?$/, method: 'POST', status: 200,
                body: {
                    success: true,
                    reservation: {
                        id: FAKE_TABLE_RESERVATION_ID, state: 'Demande envoyée', venueName: 'Le Petit Jardin', tableNumber: 'J1', guests: 2,
                        date: CONFIRMATION_DAY, time: '12:00', endTime: '14:00', depositAmount: 0, serviceFee: 0, totalToPay: 0,
                        holdExpiresAt: null, responseDueAt: CONFIRMATION_RESPONSE_DUE,
                        cancellation: 'Réservation sans acompte : vous pouvez l’annuler jusqu’à l’heure prévue.',
                    },
                },
            },
            { url: new RegExp(`/api/tables/reservations/${FAKE_TABLE_RESERVATION_ID}(\\?.*)?$`), method: 'GET', status: 200, body: {} },
        ],
        // Préchargement de « Voir ma réservation » : identifiant imposé, inconnu de la base (404 attendu)
        allowFailures: [new RegExp(`/tables/reservations/${FAKE_TABLE_RESERVATION_ID}(\\?_rsc=[^/]*)?$`)],
        ready: async ({ page, ids: i }) => hallHeading(page, demoVenue(i, 'jardin').name),
        actions: async ({ page }) => {
            const send = page.getByRole('button', { name: /^envoyer la demande$/i });
            await expect(send, 'créneau de 12 h choisi, demande possible').toBeEnabled({ timeout: 30_000 });
            await send.click();
            const heading = page.getByRole('heading', { level: 2, name: /^demande envoyée$/i });
            await expect(heading).toBeVisible({ timeout: 30_000 });
            await revealCenter(heading);
        },
    },
    {
        id: 'tables-mes-reservations', titre: 'Mes réservations de table — à venir (demande, confirmée, acompte à payer)', role: 'client', needsIds: true, services: true,
        path: () => '/tables/reservations',
        ready: async ({ page, ids: i }) => {
            await expectHeading(page, /^mes réservations$/i);
            await expect(page.getByRole('tab', { name: /^à venir/i })).toHaveAttribute('aria-selected', 'true');
            for (const key of ['restaurant', 'jardin'] as const) {
                const name = demoVenue(i, key).name;
                await expect(page.getByRole('heading', { level: 3, name, exact: true }).first(), `réservation à « ${name} »`).toBeVisible();
            }
        },
    },
    {
        id: 'tables-ma-reservation', titre: 'Ma réservation de table (acompte à payer, compte à rebours)', role: 'client', needsIds: true, services: true,
        path: (i) => `/tables/reservations/${demoTableReservation(i, 'attentePaiement').id}`,
        ready: async ({ page, ids: i }) => hallHeading(page, demoVenue(i, 'restaurant').name),
    },
    {
        id: 'tables-ma-reservation-rappel', titre: 'Ma réservation de table confirmée, ouverte depuis le rappel (« Votre table vous attend »)', role: 'client', needsIds: true, services: true,
        path: (i) => `/tables/reservations/${demoTableReservation(i, 'confirmee').id}?rappel=1`,
        ready: async ({ page, ids: i }) => {
            await hallHeading(page, demoVenue(i, 'jardin').name);
            await expect(page.getByRole('heading', { level: 2, name: /^votre table vous attend à /i }), 'carte du rappel').toBeVisible();
        },
    },
    {
        id: 'org-tables-liste', titre: 'Établissement — mes établissements (validés, en attente, refusé avec son motif)', role: 'organisateur', needsIds: true, services: true,
        path: () => '/partner/tables',
        ready: async ({ page, ids: i }) => {
            await expectHeading(page, /^mes établissements$/i);
            for (const key of ['restaurant', 'bar', 'espace', 'jardin'] as const) {
                const v = demoVenue(i, key);
                await expect(page.getByRole('heading', { level: 2, name: v.name, exact: true }), `établissement « ${v.name} » (${v.validationStatus})`).toBeVisible({ timeout: 30_000 });
            }
        },
    },
    {
        id: 'org-tables-planning', titre: 'Établissement — planning du jour (réservation confirmée du jour, demande à accepter en tête)', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/tables/${demoVenue(i, 'jardin').id}`,
        ready: async (c) => {
            await planningReady(c, 'jardin');
            await expect(c.page.getByRole('heading', { level: 2, name: /^une demande à accepter$/i }), 'demande du client').toBeVisible({ timeout: 30_000 });
        },
    },
    {
        id: 'org-tables-demande', titre: 'Établissement — demande de réservation à accepter (détail, accepter ou refuser)', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/tables/reservations/${demoTableReservation(i, 'demande').id}`,
        ready: async (c) => partnerReservationHeading(c, 'demande', 2),
    },
    {
        id: 'org-tables-detail', titre: 'Établissement — détail d’une réservation confirmée du jour', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/tables/reservations/${demoTableReservation(i, 'confirmee').id}`,
        ready: async (c) => partnerReservationHeading(c, 'confirmee', 4),
    },
    {
        id: 'org-tables-creation', titre: 'Établissement — création d’un établissement (formulaire)', role: 'organisateur', needsIds: false, services: true,
        path: () => '/partner/tables/edition/nouveau',
        ready: async ({ page }) => expectHeading(page, /^ajouter un établissement$/i),
    },
    {
        id: 'org-tables-modification', titre: 'Établissement — modification d’un établissement validé (formulaire prérempli)', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/tables/edition/${demoVenue(i, 'restaurant').id}`,
        ready: async ({ page }) => expectHeading(page, /^modifier l’établissement$/i),
    },
    {
        id: 'org-tables-plan', titre: 'Établissement — plan de salle (édition : deux zones, huit tables placées)', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/tables/edition/${demoVenue(i, 'restaurant').id}/plan`,
        ready: async ({ page, ids: i }) => {
            await expectHeading(page, /^plan de salle$/i);
            await expect(page.getByRole('group', { name: `Plan de salle de ${demoVenue(i, 'restaurant').name}`, exact: true }), 'plan de salle placé').toBeVisible({ timeout: 30_000 });
        },
    },
    {
        id: 'org-tables-fermetures', titre: 'Établissement — fermetures exceptionnelles (fermeture à venir de la démonstration)', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/tables/edition/${demoVenue(i, 'restaurant').id}/fermetures`,
        ready: async ({ page }) => {
            await expectHeading(page, /^fermetures exceptionnelles$/i);
            await expect(page.getByRole('heading', { name: /^fermetures à venir$/i })).toBeVisible({ timeout: 30_000 });
        },
    },
    {
        // Aperçu seulement (venue_closure_preview, lecture) : jamais confirmé
        id: 'org-tables-fermeture-apercu', titre: 'Établissement — aperçu d’une fermeture (réservation touchée, remboursée en entier), jamais confirmée', role: 'organisateur', needsIds: true, services: true,
        path: (i) => `/partner/tables/edition/${demoVenue(i, 'restaurant').id}/fermetures`,
        ready: async ({ page }) => expectHeading(page, /^fermetures exceptionnelles$/i),
        actions: async ({ page, ids: i }) => {
            await page.locator('#fermeture-startDate').fill(demoTableReservation(i, 'attentePaiement').date);
            await page.locator('#fermeture-reason').fill('Coupure d’électricité annoncée dans le quartier');
            await page.getByRole('button', { name: /^voir les réservations touchées$/i }).click();
            const heading = page.getByRole('heading', { name: /^vérifiez avant de confirmer$/i });
            await expect(heading, 'aperçu de la fermeture').toBeVisible({ timeout: 30_000 });
            await expect(page.getByText(/^1 réservation sera annulée et remboursée en entier$/i), 'réservation en attente de paiement du seed touchée').toBeVisible();
            await revealCenter(heading);
        },
    },
    {
        id: 'org-tables-recettes', titre: 'Établissement — recettes des tables', role: 'organisateur', needsIds: false, services: true,
        path: () => '/partner/tables/recettes',
        ready: async ({ page }) => expectHeading(page, /^recettes des tables$/i),
    },
    {
        id: 'adm-etablissements-liste', titre: 'Administration — établissements à valider (bar en attente de la démonstration)', role: 'fumee-superadmin', needsIds: true, services: true,
        path: () => '/admin/venues',
        ready: async ({ page, ids: i }) => {
            await expectHeading(page, /^établissements à valider$/i);
            const name = demoVenue(i, 'bar').name;
            await expect(page.getByRole('link', { name, exact: true }).filter({ visible: true }).first(), `établissement « ${name} » en attente`).toBeVisible({ timeout: 30_000 });
        },
    },
    {
        id: 'adm-etablissements-fiche', titre: 'Administration — fiche d’un établissement en attente de validation (décision)', role: 'fumee-superadmin', needsIds: true, services: true,
        path: (i) => `/admin/venues/${demoVenue(i, 'bar').id}`,
        ready: async ({ page, ids: i }) => hallHeading(page, demoVenue(i, 'bar').name),
    },
];

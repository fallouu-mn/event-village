/**
 * Lot 8 (consigne 8.3 b, contrat 15.5, décisions L79, L84 ; commit test(8.3b)) — recette de la billetterie : quatre parcours
 * enchaînés sur une seule base, celle du seed e2e, sans db reset, découpés en 10 actes étiquetés par rôle. Le parcours d'un
 * rôle est la réunion de ses actes :
 *   npx playwright test --project=recette --grep "\[client\]"
 * Mode « serial » : chaque acte s'appuie sur le précédent (le client achète ce que le partenaire a publié, le partenaire
 * retire ce que le client a payé). Un acte rouge saute les suivants : le premier rouge est le seul à lire.
 *
 * Comptes neufs créés à l'écran : client C1, partenaire P1, contrôleur K1 ; numéros dérivés de l'horloge, codes SMS lus sur
 * le faux MTarget (GET /__test/sms). Comptes du seed : fumee-superadmin, admin (démonstration, notifications.write),
 * fumee-client-bis (destinataire du transfert et second acheteur). Aucune route de test dans l'application.
 *
 * Données (contrat 15.5) : E1 de P1, début à ≈ 20 h, 100 places, avec Standard 6 000 F (en ligne et guichet, 50), Sur place
 * 5 000 F (guichet seul, 20), Invitations 0 F (aucun canal, 10), Découverte 0 F (en ligne, 20) ; E2 de P1 à J+2, Standard
 * 3 000 F, pour une annulation qui ne casse pas E1. Réglages posés à l'écran à l'acte 1 et remis dans afterAll :
 * finance.payout_hold_enabled à false (fonds disponibles pour le retrait) et access.scan_window_before_hours à 24.
 *
 * Écart de données, signalé : le contrat achète 2 Standard. C1 les achète, et le second client en achète 2 de plus, seuls
 * billets payants encore valables pour le remboursement à l'écran (acte 6, A4) et le remboursement bloqué (acte 8, A3) :
 * ceux de C1 sont consommés par le scan hors ligne et par le transfert.
 *
 * Invariants (a) à (w) (L79 ; (u) à (v) au lot 9, (w1) à (w21) au lot 9 bis, T5) : fin des actes 4, 5, 6, 8 et 9, boîte
 * d'envoi vidée par la vraie route, 0 ligne restée due exigée, [INVARIANT-…] dans e2e.log. Jamais pendant un paiement en cours.
 *
 * Preuves portées ici et absentes ailleurs : A15 (programme et infos pratiques affichés sur la fiche), A3 et A4 de bout en
 * bout sur les vrais écrans, inscription du partenaire et du client à l'écran, activation d'un contrôleur par son SMS.
 * Les erreurs du navigateur sont imprimées et jointes, sans bloquer, comme la fumée.
 *
 * Lot 9 bis (contrat 7.1, T7, X25 ; commit fix(9b.e2e), avec les correctifs), aucun acte nouveau, adaptations signalées :
 *  1 : l'ADMIN lit les réglages sans bouton « Modifier » (R51, B34) ; sa modification envoyée directement est refusée (403) ;
 *  2 : dossier du partenaire en deux appels (R53 : code envoyé, aucun compte créé ; puis 201), « Compte en cours de
 *      vérification » lu avant la validation (R7), connexion de P1 par son numéro et compte relu par numéro (R87 : l'adresse
 *      saisie attend sa vérification) ;
 *  4 : carte du billet avec prix et frais servis (R66) ; transfert avec mot de passe récent (R57 : refus 403, boîte
 *      « mot de passe », puis le transfert repart) ;
 *  5 : PIN régisseur saisi à l'ouverture de la caisse (R42, A11) ; aide du numéro de l'acheteur au guichet (R12) ;
 *  6 : minimum, frais et « Vous recevrez 5 940 F CFA » lus avant le code (R62) ; tableau « Par canal » (R50) ;
 *  7 : ligne « Ventes au guichet » à 0 dans la fenêtre d'annulation (R20) ; aucun avertissement « en cours » (R48) ;
 *  9 : /tickets reste sur « À venir » quand l'invitation attend, et la pastille de « Billets reçus » le dit (lot « Pouce », à la place de R45) ;
 *  8 : « Versements à reprendre », « Renvoyer » avec justification par POST /api/admin/cashouts/[id]/resend (R1, R9, R10,
 *      B4 : route retry supprimée) ; suspension de P1 depuis sa fiche partenaire avec motif (R6, R55), lien « Voir la fiche
 *      partenaire » de /admin/users, partners.status et trace de cascade sur E3 publié (R5), E1 déjà suspendu hors cascade.
 */
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import type { Browser, BrowserContext, Locator, Page, TestInfo } from '@playwright/test';
import { readDemoIds } from './support/demo-ids';
import { test, expect, openAnonymousContext, openRoleContext } from './support/fixtures';
import type { RoleKey } from './support/accounts';
import { e2eConfig } from './support/env';
import { PageGuard } from './support/network';
import {
    acceptSignupTerms, actionWithConfirm, assertInvariants, buyThroughUi, cardOf, dakarDayFrom, dakarParts, drainOutbox, escapeRe, expectResumed, fakeServices, fakeSmsTo, fillOtp, kpi,
    openTab, payloadFromLot, readStoredLots, restoreSetting, settingValue, smsCode, smsSeen, type StoredLot,
} from './support/parcours';
import { chooseMore, expectPilotage, expectScanMode, moreRow, openMore, openPilotage, openScannerArea } from './support/pouce';
import { posterHtml, POSTER_SIZE } from './support/poster';
import {
    clearPasswordConfirmations, createControllerAccount, createPublishedEvent, eventImageUrl, outboxOfEvent, partnerPosterOf, serviceClient, ticketNumbers, unusedPhone, userIdByEmail, userIdByPhone,
} from './support/service';
import { computedPayload, installScanProbe, livePayload, openScanner, presentPayload, probeVibrations, verifyHolderPhone, type ProbeRecord } from './support/terrain';
import { FIXTURE_USERS, TEST_PASSWORD } from '../tests/helpers/fixture-data';

test.describe.configure({ mode: 'serial' });
test.setTimeout(6 * 60_000);

const HOLD_KEY = 'finance.payout_hold_enabled';
const SCAN_WINDOW_KEY = 'access.scan_window_before_hours';
const FAKE_BALANCE = 50_000_000;
const NOTICE_E2 = 'Concert de recette annulé : les billets payés en ligne sont remboursés automatiquement.';
const PROGRAM = { time: '20:30', title: 'Grand cercle de recette', participant: 'Ensemble des Almadies' };
const PRACTICAL = {
    address: '12, route de la Corniche, Ngor', parking: 'Parking surveillé devant le site.',
    access: 'Entrée principale par la plage de Ngor.', rules: 'Billet présenté sur téléphone, sans objet en verre.',
};

interface CategorySpec { name: string; price: number; total: number; online: boolean; counter: boolean; result: string }
const CATEGORIES: readonly CategorySpec[] = [
    { name: 'Standard', price: 6000, total: 50, online: true, counter: true, result: 'En ligne et au guichet' },
    { name: 'Sur place', price: 5000, total: 20, online: false, counter: true, result: 'Sur place uniquement' },
    { name: 'Invitations', price: 0, total: 10, online: false, counter: false, result: 'Invitations seulement' },
    { name: 'Découverte', price: 0, total: 20, online: true, counter: false, result: 'En ligne uniquement' },
];

/** Numéros dérivés de l'horloge, un préfixe par compte : `^\+221[7][05678]\d{7}$` (lib/validations/auth.ts). */
const TAIL = String(Date.now() % 10_000_000).padStart(7, '0');
const STAMP = new Date().toISOString().slice(11, 19).replace(/:/g, '.');
const local = (prefix: string): string => `${prefix}${TAIL}`;

/** Objet Recette du contrat : état partagé par les actes, en mémoire du fichier. */
interface Recette {
    c1: { local: string; phone: string; firstName: string; userId: string };
    p1: { local: string; phone: string; email: string; company: string; firstName: string; userId: string };
    k1: { local: string; phone: string; firstName: string };
    bisPhone: string;
    e1: { id: string; title: string; categories: Record<string, string> };
    e2: { id: string; title: string };
    /** Lot 9 bis (R5) : événement publié de P1 créé à l'acte 8, suspendu par la cascade de la suspension de P1. */
    e3: { id: string; title: string };
    pin: string;
    /** Billets : Std1 scanné hors ligne, Std2 transféré puis saisi à la main, free scanné en ligne, e2 remboursé par l'annulation. */
    tickets: { std1: string; std2: string; free: string; e2: string; refundShown: string; refundBlocked: string };
    numbers: Record<string, string>;
    /** Lot hors ligne de Std2 relevé AVANT son transfert : ancien code présenté à l'acte 5. */
    oldLot: StoredLot | null;
}

const r: Recette = {
    c1: { local: local('78'), phone: `+221${local('78')}`, firstName: 'Awa', userId: '' },
    p1: {
        local: local('77'), phone: `+221${local('77')}`, email: `p1.${TAIL}@recette.eventvillage.local`, company: `Recette Productions ${STAMP}`, firstName: 'Mame', userId: '',
    },
    k1: { local: local('76'), phone: `+221${local('76')}`, firstName: 'Modou' },
    bisPhone: FIXTURE_USERS.CLIENT_BIS.phone.replace(/^\+221/, ''),
    e1: { id: '', title: `Recette — Nuit de Ngor ${STAMP}`, categories: {} },
    e2: { id: '', title: `Recette — Concert annulé ${STAMP}` },
    e3: { id: '', title: `Recette — Concert suspendu par la cascade ${STAMP}` },
    pin: '',
    tickets: { std1: '', std2: '', free: '', e2: '', refundShown: '', refundBlocked: '' },
    numbers: {},
    oldLot: null,
};

/** Réglages lus avant l'acte 1, remis dans afterAll même après un échec. */
const previousSettings = new Map<string, unknown>();

interface Opened { who: string; context: BrowserContext; page: Page; guard: PageGuard }

/** Contextes gardés d'un acte à l'autre (un seul worker, mode serial), fermés et diagnostiqués dans afterAll. */
const opened: Opened[] = [];
const byWho = new Map<string, Opened>();

function adopt(who: string, context: BrowserContext, page: Page): Page {
    const o = { who, context, page, guard: new PageGuard(page) };
    opened.push(o);
    byWho.set(who, o);
    return page;
}

function known(who: string): Page {
    const o = byWho.get(who);
    if (!o) throw new Error(`[e2e][recette] page de « ${who} » absente : un acte précédent n'a pas abouti`);
    return o.page;
}

async function asRole(browser: Browser, testInfo: TestInfo, role: RoleKey): Promise<Page> {
    const existing = byWho.get(role);
    if (existing) return existing.page;
    const context = await openRoleContext(browser, testInfo, role, 'clair');
    return adopt(role, context, await context.newPage());
}

async function asNew(browser: Browser, testInfo: TestInfo, who: string, opts: { probe?: boolean } = {}): Promise<Page> {
    const context = await openAnonymousContext(browser, testInfo, opts.probe ? 'sombre' : 'clair');
    if (opts.probe) await context.addInitScript(installScanProbe);
    return adopt(who, context, await context.newPage());
}

function pathOf(url: string): string {
    return new URL(url).pathname;
}

/** Montant affiché par formatFcfa (« 6 000 F CFA », espaces insécables admises), ancré. */
function fcfa(amount: number): RegExp {
    const digits = String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return new RegExp(`^${digits.replace(/ /g, '\\s')}\\sF\\sCFA$`);
}

/** Valeur d'une ligne « libellé : valeur » (dt, dd) d'une carte ou d'une fenêtre. */
function definition(scope: Locator, label: string): Locator {
    return scope.locator('div').filter({ has: scope.page().locator('dt', { hasText: new RegExp(`^${escapeRe(label)}$`) }) }).last().locator('dd');
}

/** Réponse d'une route, attendue autour d'une action : statut exigé, corps cité dans le message d'échec. */
async function expectRoute(page: Page, method: string, path: RegExp | string, action: () => Promise<unknown>, status: number, what: string): Promise<Record<string, unknown>> {
    const waited = page.waitForResponse((res) => {
        if (res.request().method() !== method) return false;
        const p = pathOf(res.url());
        return typeof path === 'string' ? p === path : path.test(p);
    });
    await action();
    const res = await waited;
    const text = await res.text();
    expect(res.status(), `${what} : ${text.slice(0, 300)}`).toBe(status);
    if (!/json/i.test(res.headers()['content-type'] ?? '')) return {};
    try {
        return JSON.parse(text) as Record<string, unknown>;
    } catch (err) {
        throw new Error(`${what} : réponse JSON illisible (${err instanceof Error ? err.message : String(err)}) : ${text.slice(0, 300)}`);
    }
}

/** Ligne d'un réglage sur /admin/finance-settings : valeur modifiée à l'écran, motif obligatoire. */
function settingRow(page: Page, label: string): Locator {
    return page.getByRole('listitem').filter({ has: page.getByText(label, { exact: true }) });
}

async function editSetting(page: Page, label: string, apply: (row: Locator) => Promise<unknown>, reason: string): Promise<Locator> {
    const row = settingRow(page, label);
    await row.getByRole('button', { name: `Modifier ${label}` }).click();
    await apply(row);
    await row.getByRole('textbox', { name: /^motif/i }).fill(reason);
    return row;
}

async function saveSetting(page: Page, label: string, row: Locator, value: string): Promise<void> {
    // Finition 3b (E-35) : « Vérifier et enregistrer » ouvre la confirmation « Avant → Après » ; rien n'est envoyé avant
    // « Confirmer le changement ». Modification signalée au rapport.
    await row.getByRole('button', { name: /^vérifier et enregistrer$/i }).click();
    const confirm = page.getByRole('alertdialog', { name: /^confirmer le changement/i });
    await expect(confirm, `confirmation du réglage « ${label} »`).toContainText(/Avant : .+Après : /);
    await expectRoute(page, 'PUT', '/api/admin/finance-settings', () => confirm.getByRole('button', { name: /^confirmer le changement$/i }).click(), 200, `réglage « ${label} »`);
    await expect(confirm).toBeHidden();
    await expect(settingRow(page, label).getByText(value, { exact: true }), `réglage « ${label} » affiché`).toBeVisible();
}

/** Connexion par le formulaire (e2e/auth.setup.ts), mot de passe de test. */
async function signIn(page: Page, identifier: string, arrival: RegExp): Promise<void> {
    await page.goto('/login');
    await page.getByLabel(/e-?mail ou t[ée]l[ée]phone/i).first().fill(identifier);
    await page.getByLabel(/^mot de passe/i).first().fill(TEST_PASSWORD);
    await page.getByRole('button', { name: /^se connecter$/i }).click();
    await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 30_000 });
    await expect.poll(() => pathOf(page.url()), { message: `page d'arrivée de ${identifier}`, timeout: 15_000 }).toMatch(arrival);
}

/** Pièce d'inscription : seule la signature du contenu est lue par la route de dépôt. */
function pdfDocument(name: string): { name: string; mimeType: string; buffer: Buffer } {
    return { name, mimeType: 'application/pdf', buffer: Buffer.from(`%PDF-1.4\n% ${name}, pièce fictive de la recette\n%%EOF\n`, 'latin1') };
}

async function posterPng(page: Page, title: string, dateLabel: string): Promise<Buffer> {
    const poster = await page.context().newPage();
    await poster.setViewportSize(POSTER_SIZE);
    await poster.setContent(posterHtml({ title, kicker: 'Recette', dateLabel, venue: 'Corniche de Ngor', city: 'Dakar', organizer: r.p1.company, palette: 'ocean', motif: 'vagues' }));
    const png = await poster.screenshot({ type: 'png' });
    await poster.close();
    return png;
}

async function addCategory(page: Page, index: number, c: CategorySpec): Promise<void> {
    await page.getByRole('button', { name: /^ajouter une catégorie$/i }).click();
    const section = page.locator('section[aria-labelledby$="-titre"]').nth(index);
    await section.getByLabel(/^nom de la catégorie/i).fill(c.name);
    await section.getByLabel(/^prix/i).fill(String(c.price));
    await section.getByLabel(/^quantité mise en vente/i).fill(String(c.total));
    await section.getByRole('checkbox', { name: /^vendue en ligne/i }).setChecked(c.online);
    await section.getByRole('checkbox', { name: /^vendue au guichet/i }).setChecked(c.counter);
    await expect(section.getByText(c.result, { exact: true }), `résumé des canaux de « ${c.name} »`).toBeVisible();
}

/** Billets d'un compte sur un événement, du plus ancien au plus récent. */
async function ticketsOf(eventId: string, userId: string, categoryId: string): Promise<string[]> {
    const { data, error } = await serviceClient().from('tickets').select('id').eq('event_id', eventId).eq('user_id', userId).eq('category_id', categoryId).order('ticket_number');
    if (error) throw new Error(`[e2e] billets de ${userId} : ${error.message}`);
    return (data ?? []).map((t) => String(t.id));
}

async function ticketStatus(id: string): Promise<string> {
    const { data, error } = await serviceClient().from('tickets').select('status').eq('id', id).single();
    if (error || !data) throw new Error(`[e2e] billet ${id} : ${error?.message ?? 'introuvable'}`);
    return String(data.status);
}

/** Plein écran du résultat refermé : le scanner reçoit de nouveau les gestes. */
async function resultClosed(page: Page): Promise<void> {
    await expect(page.locator('[data-scan-state="result"]'), 'plein écran du résultat refermé').toHaveCount(0, { timeout: 20_000 });
}

async function expectScan(page: Page, payload: string, what: string, expected: string): Promise<void> {
    const { record } = await presentPayload(page, payload, what);
    await expect(page.locator(`[data-scan-result="${expected}"]`).first(), `${what} : « ${expected} » attendu (sonde : « ${record.result ?? '—'} »)`).toBeVisible();
    await resultClosed(page);
}

async function videoPlaying(page: Page, what: string): Promise<void> {
    await page.waitForFunction(() => Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2), null, { timeout: 30_000 })
        .catch((err: unknown) => {
            throw new Error(`${what} : aucun flux vidéo en lecture (${err instanceof Error ? err.message.split('\n')[0] : String(err)})`);
        });
}

/** Remboursement unitaire à l'écran (A4) : recherche, motif, confirmation ; le POST ne part que de la seconde étape. */
async function refundOnScreen(page: Page, ticketNumber: string, reason: string, expectedNotice: RegExp): Promise<void> {
    await page.goto(`/partner/events/${r.e1.id}`);
    await openPilotage(page, 'ventes');
    await page.getByLabel(/^numéro du billet/i).fill(ticketNumber);
    await expectRoute(page, 'GET', /\/tickets\/lookup$/, () => page.getByRole('button', { name: /^rechercher le billet$/i }).click(), 200, `recherche du billet ${ticketNumber}`);
    await page.getByRole('button', { name: /^rembourser ce billet$/i }).click();
    const reasonDialog = page.getByRole('dialog', { name: /^motif du remboursement$/i });
    await expect(reasonDialog).toBeVisible();
    await reasonDialog.getByRole('textbox').fill(reason);
    await reasonDialog.getByRole('button', { name: /^continuer$/i }).click();
    const confirm = page.getByRole('alertdialog', { name: /^confirmer le remboursement/i });
    await expect(confirm).toBeVisible();
    await expect(confirm.getByText(reason), 'motif rappelé dans la confirmation').toBeVisible();
    await expect(confirm.getByRole('button', { name: /^revenir à la fiche$/i })).toBeVisible();
    await expectRoute(page, 'POST', /\/tickets\/[^/]+\/refund$/, () => confirm.getByRole('button', { name: /^rembourser le client$/i }).click(), 200, `remboursement du billet ${ticketNumber}`);
    await expect(page.getByText(expectedNotice).first(), `issue du remboursement du billet ${ticketNumber}`).toBeVisible();
}

test.beforeAll(() => {
    e2eConfig();
});

test.afterAll(async () => {
    const problems: string[] = [];
    const superadminId = await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
    for (const [key, value] of Array.from(previousSettings.entries())) {
        await restoreSetting(key, value, superadminId).catch((err: unknown) => problems.push(err instanceof Error ? err.message : String(err)));
    }
    const balance = await fakeServices('/__test/samirpay/balance', { solde: FAKE_BALANCE })
        .catch((err: unknown) => ({ status: 0, json: { error: err instanceof Error ? err.message : String(err) } }));
    if (balance.status !== 200) problems.push(`solde du faux SamirPay non rétabli : ${JSON.stringify(balance)}`);
    for (const { who, guard } of opened) {
        const seen = [...guard.blockingIssues(), ...guard.nonBlockingIssues()];
        if (seen.length > 0) console.log(`[e2e][recette] ${who} — observations du navigateur (non bloquantes) :\n${seen.join('\n')}`);
    }
    for (const c of Array.from(new Set(opened.map((o) => o.context)))) await c.close();
    if (problems.length > 0) throw new Error(`[e2e][recette] remise en état incomplète :\n${problems.join('\n')}`);
});

test('acte 1 [admin] : délai de garde coupé à l’écran, motif exigé, historique ; un ADMIN est refusé', async ({ browser }, testInfo) => {
    for (const key of [HOLD_KEY, SCAN_WINDOW_KEY]) previousSettings.set(key, await settingValue(key));
    const page = await asRole(browser, testInfo, 'fumee-superadmin');
    const hold = 'Délai de garde des ventes';
    const holdReason = `Recette ${STAMP} : fonds disponibles dès le paiement`;

    await test.step('motif exigé, puis réglage enregistré et historisé', async () => {
        await page.goto('/admin/finance-settings');
        const row = settingRow(page, hold);
        await row.getByRole('button', { name: `Modifier ${hold}` }).click();
        await row.getByLabel(/^nouvelle valeur/i).selectOption('false');
        await row.getByRole('button', { name: /^vérifier et enregistrer$/i }).click();
        await expect(row.getByText(/indiquez le motif/i), 'sans motif, rien n’est envoyé').toBeVisible();
        await row.getByRole('button', { name: /^annuler$/i }).click();

        const edited = await editSetting(page, hold, (l) => l.getByLabel(/^nouvelle valeur/i).selectOption('false'), holdReason);
        await saveSetting(page, hold, edited, 'Désactivé');
        await expect(page.getByRole('listitem').filter({ hasText: holdReason }), 'motif dans l’historique des modifications').toBeVisible();
        expect(await settingValue(HOLD_KEY), `${HOLD_KEY} en base`).toBe(false);
    });

    await test.step('fenêtre de scan portée à 24 h (billet et contrôle de la veille)', async () => {
        const label = 'Ouverture du contrôle avant le début';
        const row = await editSetting(page, label, (l) => l.getByLabel(/^nouvelle valeur/i).fill('24'), `Recette ${STAMP} : contrôle ouvert la veille`);
        await saveSetting(page, label, row, '24 h');
        expect(await settingValue(SCAN_WINDOW_KEY), `${SCAN_WINDOW_KEY} en base`).toBe(24);
    });

    await test.step('un ADMIN lit les réglages sans « Modifier » (R51), sa modification envoyée directement est refusée', async () => {
        const admin = await asRole(browser, testInfo, 'admin');
        await admin.goto('/admin/finance-settings');
        await expect(admin.getByText(/^lecture seule : seul un super-administrateur peut modifier ces réglages\./i), 'lecture seule annoncée (finition 3b, E-37 ; design 1c : rôle nommé « super-administrateur »)').toBeVisible();
        await expect(settingRow(admin, hold).getByText('Désactivé', { exact: true }), 'réglage lu par un ADMIN').toBeVisible();
        await expect(admin.getByRole('button', { name: /^modifier /i }), 'aucun bouton « Modifier » sans le droit (R51, B34)').toHaveCount(0);
        // Le serveur reste juge : la même modification envoyée sans l'écran est refusée
        const status = await admin.evaluate(async (key) => {
            const res = await fetch('/api/admin/finance-settings', {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ key, value: true, reason: 'Tentative d’un ADMIN sans le droit' }),
            });
            return res.status;
        }, HOLD_KEY);
        expect(status, 'modification par un ADMIN').toBe(403);
        expect(await settingValue(HOLD_KEY), `${HOLD_KEY} inchangé après le refus`).toBe(false);
    });
});

test('acte 2 [partenaire] [admin] : inscription avec pièces, validation, E1 et ses canaux, soumission, publication, E2', async ({ browser }, testInfo) => {
    const partner = await asNew(browser, testInfo, 'P1');
    const admin = await asRole(browser, testInfo, 'fumee-superadmin');

    await test.step('inscription du partenaire : formulaire, 2 pièces, code SMS', async () => {
        await partner.goto('/partner/register');
        await partner.locator('#partenaire-raison-sociale').fill(r.p1.company); await partner.locator('#partenaire-enseigne').fill(`${r.p1.company} (enseigne)`); // carte B3 : nom commercial obligatoire
        await partner.locator('#partenaire-description').fill('Organisateur de la recette de la billetterie. Données fictives.');
        await partner.locator('#partenaire-adresse').fill('12, route de la Corniche, Ngor');
        await partner.locator('#partenaire-ville').fill('Dakar');
        await partner.locator('#partenaire-prenom').fill(r.p1.firstName);
        await partner.locator('#partenaire-nom').fill('Recette');
        await partner.locator('#partenaire-telephone').fill(r.p1.local);
        await partner.locator('#partenaire-email').fill(r.p1.email);
        await partner.locator('#partenaire-mot-de-passe').fill(TEST_PASSWORD);
        await partner.locator('#partenaire-confirmation').fill(TEST_PASSWORD);
        await partner.locator('#partenaire-piece-identite').setInputFiles(pdfDocument('piece-identite.pdf'));
        await partner.locator('#partenaire-document-entreprise').setInputFiles(pdfDocument('rccm.pdf'));
        await acceptSignupTerms(partner, 'partenaire'); // lot « Légal A »
        const seen = await smsSeen(r.p1.phone);
        // Lot 9 bis (R53, B40) : appel 1, code envoyé, rien n'est créé tant que le code n'est pas saisi
        await expectRoute(partner, 'POST', '/api/partner/register', () => partner.getByRole('button', { name: /^envoyer mon dossier$/i }).click(), 200, 'dossier, appel 1 : envoi du code');
        await expect(partner.getByRole('heading', { name: /^vérifiez votre numéro$/i })).toBeVisible();
        const { data: early, error: earlyErr } = await serviceClient().from('users').select('id').in('phone', [r.p1.phone, r.p1.phone.slice(1)]);
        if (earlyErr) throw new Error(`[e2e] compte de P1 avant le code : ${earlyErr.message}`);
        expect(early ?? [], 'aucun compte créé avant le code (R53)').toEqual([]);
        await fillOtp(partner, await smsCode(r.p1.phone, seen, 'inscription du partenaire'));
        await expectRoute(partner, 'POST', '/api/partner/register', () => partner.getByRole('button', { name: /^vérifier le code$/i }).click(), 201, 'dossier, appel 2 : compte et fiche créés');
        await expect(partner.getByRole('heading', { name: /^dossier reçu$/i })).toBeVisible();
    });

    await test.step('R7 : espace partenaire en attente, « Compte en cours de vérification » avant la validation', async () => {
        await partner.getByRole('button', { name: /^ouvrir mon espace partenaire$/i }).click();
        await partner.waitForURL(/\/partner\/dashboard/, { timeout: 30_000 });
        await expect(partner.getByText('Compte en cours de vérification', { exact: true }).first(), 'bandeau du compte en attente (R7)').toBeVisible();
        // Session de l'inscription refermée : la connexion de P1 par son numéro est prouvée après la validation
        await partner.context().clearCookies();
    });

    await test.step('validation par le SUPERADMIN, après consultation d’une pièce', async () => {
        await admin.goto('/admin/partners');
        await openTab(admin, /^en attente/i);
        const row = admin.locator('tr').filter({ hasText: r.p1.company });
        await row.getByRole('button', { name: /^dossier$/i }).click();
        const details = admin.getByRole('dialog', { name: /^dossier du partenaire/i });
        await expect(details).toBeVisible();
        const signed = await expectRoute(admin, 'GET', '/api/partner/documents/signed-url',
            () => details.getByRole('button', { name: /^ouvrir la pièce d’identité/i }).click(), 200, 'lien de consultation de la pièce d’identité');
        expect(typeof signed.signedUrl, 'URL signée de la pièce').toBe('string');
        const file = await fetch(String(signed.signedUrl));
        expect(file.status, 'pièce lue par son URL signée').toBe(200);
        expect((await file.text()).startsWith('%PDF-'), 'pièce d’identité : le fichier déposé').toBe(true);
        await details.getByRole('button', { name: /^valider la candidature$/i }).click();
        const validation = admin.getByRole('alertdialog', { name: /^valider la candidature/i });
        await expectRoute(admin, 'PATCH', /^\/api\/admin\/partners\/[^/]+\/status$/, () => validation.getByRole('button', { name: /^valider la candidature$/i }).click(), 200, 'validation de la candidature');
        await expect(row, 'candidature sortie de la file').toHaveCount(0);
    });

    await test.step('P1 se connecte, crée E1 : affiche, programme, infos pratiques, 4 catégories et leurs canaux', async () => {
        // Lot 9 bis (R87) : l'adresse saisie attend sa vérification, P1 se connecte par son numéro
        await signIn(partner, r.p1.local, /^\/partner(\/|$)/);
        r.p1.userId = await userIdByPhone(r.p1.phone);

        const start = new Date(Date.now() + 20 * 3600_000);
        start.setUTCSeconds(0, 0);
        start.setUTCMinutes(Math.ceil(start.getUTCMinutes() / 5) * 5);
        const s = dakarParts(start);
        const e = dakarParts(new Date(start.getTime() + 4 * 3600_000));
        await partner.goto('/partner/events/new');
        await partner.getByLabel(/^titre/i).fill(r.e1.title);
        await partner.getByRole('radio', { name: /concerts/i }).or(partner.getByRole('button', { name: /^concerts/i })).first().click();
        await partner.getByLabel(/^description/i).fill('Soirée de la recette : vente en ligne et au guichet, scan, annulation et finance. Données fictives.');
        await partner.getByLabel(/date de début/i).fill(s.date);
        await partner.getByLabel(/heure de début/i).fill(s.time);
        await partner.getByLabel(/date de fin/i).fill(e.date);
        await partner.getByLabel(/heure de fin/i).fill(e.time);
        await partner.getByLabel(/^lieu/i).fill('Corniche de Ngor');
        await partner.getByLabel(/^ville/i).selectOption({ label: 'Dakar' });
        await partner.getByLabel(/jauge/i).fill('100'); // lot UX-A : « Jauge » (glossaire)
        const upload = partner.waitForResponse((res) => res.url().includes('/api/partner/upload') && res.request().method() === 'POST');
        await partner.getByLabel(/affiche/i).setInputFiles({ name: 'affiche-recette.png', mimeType: 'image/png', buffer: await posterPng(partner, 'Nuit de Ngor', `${s.date} · ${s.time}`) });
        expect((await upload).ok(), 'téléversement de l’affiche').toBe(true);

        await partner.getByRole('button', { name: /^suivant/i }).click();
        await expect(partner.getByRole('heading', { level: 2, name: /^programme$/i })).toBeVisible();
        await partner.getByRole('button', { name: /^ajouter une ligne$/i }).click();
        await partner.getByLabel(/^heure/i).fill(PROGRAM.time);
        await partner.getByLabel(/^intitulé/i).fill(PROGRAM.title);
        await partner.getByLabel(/^artiste ou intervenant/i).fill(PROGRAM.participant);

        await partner.getByRole('button', { name: /^suivant/i }).click();
        await expect(partner.getByRole('heading', { level: 2, name: /^accès et informations pratiques$/i })).toBeVisible();
        // Finition 2a (3) : la soumission exige la position du lieu ; repère placé en touchant la carte
        await partner.getByRole('region', { name: 'Carte du lieu' }).click();
        await expect(partner.getByText(/^Position choisie/), 'repère placé sur la carte').toBeVisible();
        await partner.getByLabel(/^adresse précise/i).fill(PRACTICAL.address);
        await partner.getByLabel(/^stationnement/i).fill(PRACTICAL.parking);
        await partner.getByLabel(/^indications d.accès/i).fill(PRACTICAL.access);
        await partner.getByLabel(/^règles à respecter/i).fill(PRACTICAL.rules);

        await partner.getByRole('button', { name: /^suivant/i }).click();
        await expect(partner.getByRole('heading', { level: 2, name: /^billetterie$/i })).toBeVisible();
        for (let i = 0; i < CATEGORIES.length; i++) await addCategory(partner, i, CATEGORIES[i]);
        // Finition 2b (B, C) : étapes « Contrôle à l'entrée » (une seule entrée) puis « Vérifier avant d'envoyer », où se trouve
        // « Enregistrer le brouillon » (parcours recalé, signalé au rapport) ; la soumission reste celle de la liste
        await partner.getByRole('button', { name: /^suivant/i }).click();
        await expect(partner.getByRole('heading', { level: 2, name: /^contrôle à l.entrée \(facultatif\)$/i })).toBeVisible();
        await partner.getByRole('button', { name: /^suivant/i }).click();
        await expect(partner.getByRole('heading', { level: 2, name: /^vérifier avant d.envoyer$/i })).toBeVisible();
        await partner.getByRole('button', { name: /^enregistrer le brouillon$/i }).click();
        await partner.waitForURL(/\/partner\/events(\?|$)/);
        await expect(partner.getByText(r.e1.title, { exact: true })).toBeVisible();

        const { data: ev, error } = await serviceClient().from('events').select('id').eq('title', r.e1.title).single();
        if (error || !ev) throw new Error(`[e2e] événement E1 : ${error?.message ?? 'introuvable'}`);
        r.e1.id = String(ev.id);
        const { data: cats, error: catErr } = await serviceClient().from('ticket_categories').select('id, name, sale_online, sale_counter, is_visible').eq('event_id', r.e1.id);
        if (catErr) throw new Error(`[e2e] catégories de E1 : ${catErr.message}`);
        for (const c of cats ?? []) r.e1.categories[String(c.name)] = String(c.id);
        expect((cats ?? []).map((c) => `${String(c.name)} ${String(c.sale_online)} ${String(c.sale_counter)} ${String(c.is_visible)}`).sort(), 'canaux enregistrés, is_visible en miroir')
            .toEqual(CATEGORIES.map((c) => `${c.name} ${c.online} ${c.counter} ${c.online}`).sort());
    });

    await test.step('soumission par P1, validation par le SUPERADMIN, publication par P1', async () => {
        await actionWithConfirm(partner, cardOf(partner, r.e1.title, /^soumettre/i), /^soumettre/i);
        await expect(partner.locator('li, article, tr, section, div').filter({ has: partner.getByText(r.e1.title, { exact: true }) }).last()).toContainText(/en attente de validation/i);

        await admin.goto('/admin/events?status=EN_ATTENTE');
        await admin.getByRole('link', { name: new RegExp(escapeRe(r.e1.title)) }).click();
        await admin.waitForURL(/\/admin\/events\/[0-9a-f-]{36}/);
        await actionWithConfirm(admin, admin.locator('main'), /^valider/i);
        await expect(admin.getByText(/^validé$/i).first()).toBeVisible();

        await partner.goto('/partner/events');
        await actionWithConfirm(partner, cardOf(partner, r.e1.title, /^publier/i), /^publier/i);
        await expect(partner.locator('li, article, tr, section, div').filter({ has: partner.getByText(r.e1.title, { exact: true }) }).last()).toContainText(/publié/i);
    });

    await test.step('E2 de P1 à J+2 (RPC du lot 5), Standard 3 000 F : l’annulation de l’acte 7 ne touche pas E1', async () => {
        const day = dakarDayFrom(new Date(), 2);
        r.e2.id = await createPublishedEvent({
            partnerUserId: r.p1.userId,
            superadminId: await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email),
            title: r.e2.title,
            description: 'Concert de la recette destiné à être annulé : remboursement automatique. Données fictives.',
            startDate: day, startTime: '20:00:00', endDate: day, endTime: '23:00:00',
            location: 'Corniche de Ngor', city: 'Dakar', capacity: 100,
            imageUrl: await eventImageUrl(r.e1.id),
            category: { name: 'Standard', price: 3000, total: 50 },
        });
    });
});

test('acte 3 [partenaire] : invitation de K1, permission espèces, point d’entrée, PIN régisseur', async () => {
    const partner = known('P1');
    await partner.goto(`/partner/events/${r.e1.id}`);
    await openPilotage(partner, 'equipe');

    await test.step('invitation de K1 avec la permission espèces, SMS d’activation', async () => {
        // Finition 1 (E-14) : l'invitation passe dans la fenêtre « Inviter un contrôleur » (étape recalée, signalée)
        await partner.getByRole('button', { name: /^inviter un contrôleur$/i }).click();
        const inviteDialog = partner.getByRole('dialog', { name: /^inviter un contrôleur$/i });
        await inviteDialog.getByLabel(/^prénom/i).fill(r.k1.firstName);
        await inviteDialog.getByLabel(/^nom/i).first().fill('Controle');
        await inviteDialog.getByLabel(/^numéro de téléphone/i).fill(r.k1.local);
        await inviteDialog.getByRole('switch', { name: /^encaisser les espèces/i }).click();
        const invited = await expectRoute(partner, 'POST', '/api/partner/team/invite', () => inviteDialog.getByRole('button', { name: /^inviter$/i }).click(), 201, 'invitation du contrôleur');
        expect(String(invited.message ?? ''), 'SMS d’activation parti').toMatch(/^Invitation envoyée à .+ par SMS : code d’activation valable jusqu’au /);
    });

    await test.step('point d’entrée et permission espèces lus sur la fiche du contrôleur', async () => {
        // Finition 1 (E-14) : réglages dans la fenêtre « Modifier », un seul « Enregistrer » (étape recalée, signalée)
        const card = partner.getByRole('table', { name: /^contrôleurs de l’équipe$/i }).getByRole('row').filter({ hasText: r.k1.firstName }).first();
        await expect(card.getByText('Espèces autorisées').first(), 'espèces autorisées sur cet événement').toBeVisible();
        await card.getByRole('button', { name: /^modifier$/i }).first().click();
        const settings = partner.getByRole('dialog');
        await expect(settings.getByRole('switch', { name: /^encaisser les espèces/i }), 'permission espèces de cet événement').toHaveAttribute('aria-checked', 'true');
        await settings.getByLabel(/^point d.entrée/i).fill('Porte Ngor');
        await expectRoute(partner, 'PATCH', '/api/partner/team/settings', () => settings.getByRole('button', { name: /^enregistrer$/i }).click(), 200, 'point d’entrée');
        await expect(card.getByText('Point d’entrée : Porte Ngor').first(), 'résumé exact de la ligne').toBeVisible();
    });

    await test.step('PIN régisseur généré, affiché une fois', async () => {
        await openPilotage(partner, 'caisse');
        await partner.getByRole('button', { name: /^générer le code pin$/i }).click();
        await expectRoute(partner, 'POST', `/api/partner/events/${r.e1.id}/regisseur-pin`, () => partner.getByRole('alertdialog').getByRole('button', { name: /^générer le code$/i }).click(), 200, 'génération du PIN');
        const dialog = partner.getByRole('dialog', { name: /^nouveau code pin régisseur$/i });
        await expect(dialog).toBeVisible();
        r.pin = (await dialog.getByLabel(/^code pin/i).innerText()).trim();
        expect(r.pin, 'PIN affiché à sa génération').toMatch(/^\d{4,8}$/);
        await dialog.getByRole('button', { name: /^j’ai noté le code$/i }).click();
        await expect(partner.getByText(/un code est en place/i)).toBeVisible();
    });
});

test('acte 4 [client] : découverte, fiche, refus direct, inscription depuis l’achat, achats, Mes billets, transfert', async ({ browser }, testInfo) => {
    const client = await asNew(browser, testInfo, 'C1');
    const standard = (): RegExp => /ajouter un billet standard/i;

    await test.step('visiteur : recherche, ville, fiche avec programme et infos pratiques (A15), catégories hors ligne absentes', async () => {
        await client.goto('/explore');
        await client.getByLabel(/^rechercher un événement/i).first().fill(r.e1.title); // lot UX-A : champ présent aussi dans le tiroir mobile, premier visible
        // Lot design 2b (D4) : la ville vit dans la feuille « Filtres ».
        await client.getByRole('button', { name: /^filtres/i }).click();
        const filters = client.getByRole('dialog', { name: /^filtres$/i });
        await filters.getByLabel(/^ville/i).selectOption({ label: 'Dakar' });
        await filters.getByRole('button', { name: /^voir les résultats$/i }).click();
        await expect(client.getByRole('link', { name: /Nuit du Sabar/ }), 'recherche : un autre événement de Dakar disparaît').toHaveCount(0);
        // Design 1b : catalogue d'Explorer en cache 60 s (servi périmé une fois puis renouvelé) : l'événement publié à l'acte
        // précédent peut manquer au plus une minute ; la page est rechargée (filtres gardés dans l'adresse) jusqu'à 90 s.
        const e1Link = client.getByRole('link', { name: new RegExp(escapeRe(r.e1.title)) }).first();
        await expect(async () => {
            if (await e1Link.count() === 0) await client.reload();
            await expect(e1Link).toBeVisible({ timeout: 5_000 });
        }, 'recherche : l’événement publié apparaît (cache de 60 s)').toPass({ timeout: 90_000, intervals: [5_000, 10_000, 15_000] });
        await e1Link.click();
        await client.waitForURL(new RegExp(`/events/${r.e1.id}`));
        await expect(client.getByRole('heading', { level: 1, name: r.e1.title })).toBeVisible();

        await expect(client.getByRole('heading', { name: /^programme$/i }), 'A15 : section Programme').toBeVisible();
        await expect(client.getByText(PROGRAM.title, { exact: true }), 'A15 : ligne du programme').toBeVisible();
        await expect(client.getByText(PROGRAM.participant), 'A15 : artiste du programme').toBeVisible();
        await expect(client.getByRole('heading', { name: /^lieu et accès$/i }), 'A15 : section des infos pratiques').toBeVisible();
        // Design 1b : l'adresse est affichée avec la ville (« 12, route de la Corniche, Ngor · Dakar ») : texte contenu
        await expect(client.getByText(PRACTICAL.address).first(), `A15 : info pratique « ${PRACTICAL.address} »`).toBeVisible();
        for (const text of [PRACTICAL.access, PRACTICAL.parking, PRACTICAL.rules]) {
            await expect(client.getByText(text, { exact: true }), `A15 : info pratique « ${text} »`).toBeVisible();
        }

        await expect(client.getByRole('button', { name: standard() }), 'Standard en vente en ligne').toBeVisible();
        await expect(client.getByRole('button', { name: /ajouter un billet découverte/i }), 'Découverte en vente en ligne').toBeVisible();
        await expect(client.getByRole('button', { name: /ajouter un billet sur place/i }), 'Sur place absente de la vente en ligne').toHaveCount(0);
        await expect(client.getByRole('button', { name: /ajouter un billet invitations/i }), 'Invitations absente de la vente en ligne').toHaveCount(0);
        await expect(client.getByRole('heading', { name: 'Sur place', exact: true }), 'Sur place absente de la fiche').toHaveCount(0);
    });

    await test.step('inscription depuis l’achat : numéro, code, profil, retour sur la fiche', async () => {
        await client.getByRole('button', { name: standard() }).click();
        await client.getByRole('button', { name: /^acheter 1 billet \(/i }).click();
        await client.waitForURL(/\/login\?redirect=/);
        await client.getByRole('link', { name: /^créer un compte client$/i }).click();
        await client.waitForURL(/\/register\?redirect=/);
        const seen = await smsSeen(r.c1.phone);
        await client.locator('#inscription-telephone').fill(r.c1.local);
        await client.getByRole('button', { name: /^recevoir le code par sms$/i }).click();
        await expect(client.getByText(/^code reçu par sms$/i)).toBeVisible();
        await fillOtp(client, await smsCode(r.c1.phone, seen, 'inscription du client'));
        await client.getByLabel(/^prénom/i).fill(r.c1.firstName);
        await client.getByLabel(/^nom/i).fill('Recette');
        await client.getByLabel(/^mot de passe/i).first().fill(TEST_PASSWORD);
        await acceptSignupTerms(client, 'client'); // lot « Légal A »
        await client.getByRole('button', { name: /^créer mon compte$/i }).click();
        await client.waitForURL(new RegExp(`/events/${r.e1.id}`), { timeout: 30_000 });
    });

    await test.step('appel direct de l’API sur une catégorie non vendue en ligne : refus 400', async () => {
        const { data, error } = await serviceClient().from('users').select('id').in('phone', [r.c1.phone, r.c1.phone.slice(1)]).single();
        if (error || !data) throw new Error(`[e2e] compte de C1 : ${error?.message ?? 'introuvable'}`);
        r.c1.userId = String(data.id);
        const refused = await client.evaluate(async ({ eventId, categoryId, phone, key }) => {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
                body: JSON.stringify({ eventId, items: [{ categoryId, quantity: 1 }], operator: 'WAVE', payerPhone: phone, legal: { conditionsVersion: '1.0', noWithdrawal: true } }), // lot « Légal A »
            });
            return { status: res.status, body: (await res.json()) as { code?: string; problems?: Array<{ code?: string }> } };
        }, { eventId: r.e1.id, categoryId: r.e1.categories['Sur place'], phone: r.c1.local, key: `recette-${randomUUID()}` });
        expect(refused.status, `achat direct refusé : ${JSON.stringify(refused.body)}`).toBe(400);
        expect(refused.body.problems?.map((p) => p.code), `motif du refus : ${JSON.stringify(refused.body)}`).toEqual(['CATEGORY_NOT_SOLD_ONLINE']);
    });

    await test.step('achat de 2 Standard, puis achat gratuit', async () => {
        const [std1, std2] = await buyThroughUi(client, r.e1.id, 'Standard', 2, r.c1.local);
        r.tickets.std1 = std1;
        r.tickets.std2 = std2;

        await Promise.all([client.waitForResponse((res) => pathOf(res.url()) === '/api/auth/me'), client.goto(`/events/${r.e1.id}`)]); // session lue : sinon « Réserver » renvoie à la connexion (app/events/[id]/page.tsx:619)
        await client.getByRole('button', { name: /ajouter un billet découverte/i }).click();
        await client.getByRole('button', { name: /^réserver 1 billet gratuit$/i }).click();
        await client.waitForURL(/\/tickets(\?|$)/);
        const free = await ticketsOf(r.e1.id, r.c1.userId, r.e1.categories['Découverte']);
        expect(free.length, 'un billet gratuit émis').toBe(1);
        r.tickets.free = free[0];
    });

    await test.step('Mes billets, service worker autorisé : codes de la veille enregistrés, lot relevé avant le transfert', async () => {
        const context = await openAnonymousContext(browser, testInfo, 'clair', { storageState: await client.context().storageState(), serviceWorkers: 'allow' });
        const sw = adopt('C1-hors-ligne', context, await context.newPage());
        const [n1, n2, nFree] = await ticketNumbers([r.tickets.std1, r.tickets.std2, r.tickets.free]);
        Object.assign(r.numbers, { std1: n1, std2: n2, free: nFree });
        await sw.goto('/tickets');
        for (const number of [n1, n2, nFree]) {
            const card = sw.locator('li, article').filter({ hasText: number }).last();
            await expect(card, `carte du billet ${number} dans Mes billets`).toBeVisible({ timeout: 45_000 });
            await expect(card.locator('[data-ev-offline-state]'), `billet ${number} : « Disponible hors ligne »`).toHaveAttribute('data-ev-offline-state', 'available', { timeout: 60_000 });
        }
        const lots = await readStoredLots(sw, r.tickets.std2);
        expect(lots.length, 'lot du billet à transférer dans IndexedDB').toBe(1);
        r.oldLot = lots[0];
    });

    await test.step('transfert du 2e billet au second client, acceptation', async () => {
        const recipient = verifyHolderPhone('client-bis');
        console.log(`[e2e][recette] numéro du second client ${recipient.changed ? 'marqué vérifié' : 'déjà vérifié'}`);
        await client.goto('/tickets');
        const card = client.locator('li, article').filter({ hasText: r.numbers.std2 }).last();
        // Lot 9 bis (R66, §20) : prix et frais de service lus tels que le serveur les sert à la carte
        const served = await client.evaluate(async (id) => {
            const res = await fetch('/api/tickets', { cache: 'no-store' });
            const body = (await res.json()) as { tickets?: Array<{ id: string; price?: number; serviceFee?: number }> };
            return (body.tickets ?? []).find((t) => t.id === id) ?? null;
        }, r.tickets.std2);
        expect(served?.price, 'prix du billet servi à la carte').toBe(6000);
        await expect(definition(card, 'Prix'), 'prix sur la carte (R66)').toHaveText(fcfa(6000));
        const fee = Number(served?.serviceFee ?? 0);
        if (fee > 0) await expect(definition(card, 'Frais de service'), 'frais de service sur la carte (R66)').toHaveText(fcfa(fee));
        else await expect(card.locator('dt', { hasText: /^Frais de service$/ }), 'aucun frais servi, aucune ligne de frais').toHaveCount(0);

        await card.getByRole('button', { name: /^transférer$/i }).click();
        const dialog = client.getByRole('dialog', { name: /^transférer ce billet$/i });
        await expect(dialog).toBeVisible();
        await dialog.getByLabel(/^numéro de téléphone du destinataire/i).fill(r.bisPhone);
        // Lot 9 bis (R57, B35) : sans mot de passe saisi depuis moins de 10 min, refus, boîte « mot de passe », puis le
        // même transfert repart ; les saisies de C1 sont effacées d'abord pour que l'étape ne dépende pas de l'heure
        await clearPasswordConfirmations(r.c1.userId);
        const refused = await expectRoute(client, 'POST', `/api/tickets/${r.tickets.std2}/transfer`, async () => {
            // Lot UX-B : vérification du numéro destinataire, puis confirmation explicite de l’envoi
            await dialog.getByRole('button', { name: /^vérifier le numéro$/i }).click();
            await expect(dialog.getByText(/Vous envoyez ce billet au/)).toBeVisible();
            await dialog.getByRole('button', { name: /^confirmer et envoyer le billet$/i }).click();
        }, 403, 'transfert sans mot de passe récent');
        expect(refused.code, 'refus du transfert (R57)').toBe('PASSWORD_CONFIRMATION_REQUIRED');
        const confirmBox = client.getByRole('dialog', { name: /^confirmez votre mot de passe$/i });
        await expect(confirmBox, 'boîte « mot de passe » ouverte par le refus').toBeVisible();
        await confirmBox.getByLabel(/^mot de passe/i).fill(TEST_PASSWORD);
        const resent = client.waitForResponse((res) => res.request().method() === 'POST' && pathOf(res.url()) === `/api/tickets/${r.tickets.std2}/transfer`);
        await expectRoute(client, 'POST', '/api/account/password-confirm', () => confirmBox.getByRole('button', { name: /^confirmer$/i }).click(), 200, 'mot de passe confirmé');
        const resentRes = await resent;
        expect(resentRes.status(), `transfert relancé après la confirmation : ${(await resentRes.text()).slice(0, 300)}`).toBe(200);
        await dialog.getByRole('button', { name: /^terminer$/i }).click();

        const bis = await asRole(browser, testInfo, 'fumee-client-bis');
        await bis.goto('/tickets?tab=recus');
        const offer = bis.locator('li, article, section').filter({ hasText: r.e1.title }).filter({ has: bis.getByRole('button', { name: /^accepter le billet$/i }) }).last();
        await offer.getByRole('button', { name: /^accepter le billet$/i }).click();
        const confirm = bis.getByRole('dialog').or(bis.getByRole('alertdialog'));
        await expect(confirm).toBeVisible();
        await expectRoute(bis, 'POST', /^\/api\/tickets\/transfers\/[^/]+\/claim$/, () => confirm.getByRole('button', { name: /^accepter le billet$/i }).click(), 200, 'acceptation du transfert');
    });

    await test.step('le second client achète 2 Standard ; C1 achète un billet de E2', async () => {
        const bis = known('fumee-client-bis');
        const [shown, blocked] = await buyThroughUi(bis, r.e1.id, 'Standard', 2, r.bisPhone);
        r.tickets.refundShown = shown;
        r.tickets.refundBlocked = blocked;
        const [nShown, nBlocked] = await ticketNumbers([shown, blocked]);
        Object.assign(r.numbers, { refundShown: nShown, refundBlocked: nBlocked });
        const [e2Ticket] = await buyThroughUi(client, r.e2.id, 'Standard', 1, r.c1.local);
        r.tickets.e2 = e2Ticket;
    });

    await test.step('invariants (a) à (t)', async () => {
        await assertInvariants('recette-client');
    });
});

test('acte 5 [contrôleur] : activation, caisse, scan en ligne et hors ligne, ancien code, saisie manuelle, guichet, reprise, clôture', async ({ browser }, testInfo) => {
    const page = await asNew(browser, testInfo, 'K1', { probe: true });
    const client = known('C1');
    const sw = known('C1-hors-ligne');
    const receiptTo = local('75');

    await test.step('activation du compte par le code du SMS d’invitation', async () => {
        await page.goto(`/controller/setup?phone=${encodeURIComponent(r.k1.phone)}`);
        await expect(page.getByRole('heading', { level: 1, name: /^activer votre compte contrôleur$/i })).toBeVisible();
        await fillOtp(page, await smsCode(r.k1.phone, new Set(), 'invitation du contrôleur'));
        await page.getByLabel(/^mot de passe/i).first().fill(TEST_PASSWORD);
        await page.getByLabel(/^confirmer le mot de passe/i).fill(TEST_PASSWORD);
        await page.getByRole('button', { name: /^activer mon compte$/i }).click();
        await page.waitForURL(/\/controller\/scanner/, { timeout: 30_000 });
    });

    await test.step('ouverture du contrôle à sa porte et de la caisse', async () => {
        await openScanner(page, r.e1.title);
        await openScannerArea(page, 'caisse');
        await page.getByRole('button', { name: /^ouvrir ma caisse$/i }).click();
        const dialog = page.getByRole('dialog', { name: /^ouvrir ma caisse$/i });
        await expect(dialog).toBeVisible();
        await dialog.getByLabel(/^fonds de caisse/i).fill('5000');
        // Lot 9 bis (R42, A11) : PIN du régisseur obligatoire, celui généré par P1 à l'acte 3
        await dialog.getByLabel(/^code pin du régisseur/i).fill(r.pin);
        await expectRoute(page, 'POST', '/api/controller/shifts/open', () => dialog.getByRole('button', { name: /^ouvrir la caisse$/i }).click(), 200, 'ouverture de la caisse');
        await openScannerArea(page, 'contrôle');
        await videoPlaying(page, 'retour au contrôle après l’ouverture de la caisse');
    });

    await test.step('scan en ligne du billet gratuit, code du porteur', async () => {
        await expectScan(page, await livePayload(client, r.tickets.free), 'billet gratuit en ligne', 'valid');
        expect(await ticketStatus(r.tickets.free), 'billet gratuit composté').toBe('UTILISE');
    });

    await test.step('téléphone du client hors ligne : QR accepté', async () => {
        await sw.context().setOffline(true);
        byWho.get('C1-hors-ligne')?.guard.freeze(); // passage hors ligne volontaire : la collecte d'erreurs s'arrête
        const res = await sw.goto(`/billet/hors-ligne?id=${encodeURIComponent(r.tickets.std1)}`);
        expect(res?.fromServiceWorker(), '/billet/hors-ligne hors ligne : réponse servie par le service worker').toBe(true);
        const qr = sw.locator('[data-ev-qr-payload]');
        await expect(qr, 'QR du billet affiché hors ligne').toBeVisible({ timeout: 20_000 });
        const payload = String(await qr.getAttribute('data-ev-qr-payload'));
        expect(payload, 'payload affiché hors ligne : <préfixe>:<billet>:<6 chiffres>').toMatch(new RegExp(`:${r.tickets.std1}:\\d{6}$`));
        await expectScan(page, payload, 'billet présenté hors ligne', 'valid');
        await sw.context().setOffline(false);
        expect(await ticketStatus(r.tickets.std1), 'billet hors ligne composté').toBe('UTILISE');
    });

    await test.step('ancien code du billet transféré : refusé', async () => {
        if (!r.oldLot) throw new Error('lot d’avant le transfert absent (acte 4)');
        await expectScan(page, payloadFromLot(r.oldLot).payload, 'ancien code du billet transféré', 'qr_expired');
    });

    await test.step('saisie manuelle du billet transféré, pièce conforme', async () => {
        // Le transfert renumérote le billet (ticket_transfer_accept) : l'ancien numéro ne vaut plus rien
        [r.numbers.std2] = await ticketNumbers([r.tickets.std2]);
        await page.getByRole('button', { name: /^saisie manuelle$/i }).click();
        await page.getByLabel(/^numéro du billet/i).fill(r.numbers.std2);
        await page.getByRole('button', { name: /^vérifier le billet$/i }).click();
        await expect(page.getByRole('heading', { name: new RegExp(`billet ${escapeRe(r.numbers.std2)}`, 'i') })).toBeVisible();
        await page.getByRole('checkbox', { name: /^pièce d.identité conforme au titulaire/i }).check();
        await page.getByRole('button', { name: /^pièce conforme, valider l.entrée$/i }).click();
        await expect(page.locator('[data-scan-result="valid"]').first(), 'saisie manuelle : entrée validée').toBeVisible();
        await resultClosed(page);
        expect(await ticketStatus(r.tickets.std2), 'billet saisi à la main composté').toBe('UTILISE');
        await page.getByRole('button', { name: /^caméra$/i }).click();
        await videoPlaying(page, 'retour à la caméra');
    });

    await test.step('guichet : Sur place avec sa mention, Invitations et Découverte absentes, vente, reçu', async () => {
        await openScannerArea(page, 'guichet');
        const list = page.getByRole('list', { name: /^catégories en vente$/i });
        const onSite = list.getByRole('listitem').filter({ hasText: 'Sur place' });
        await expect(onSite.getByText('Sur place uniquement', { exact: true }), 'mention de la catégorie vendue au guichet seulement').toBeVisible();
        await expect(list.getByRole('listitem'), 'guichet : seules les catégories vendues au guichet').toHaveCount(2);
        await page.getByRole('button', { name: /^ajouter un billet sur place$/i }).click();
        await expect(page.getByRole('region', { name: /^total à encaisser$/i })).toContainText(/5\s000/);
        // Lot 9 bis (R12) : le numéro de l'acheteur sert aussi à le prévenir d'un changement ou d'une annulation
        await expect(page.getByText('Pour être prévenu en cas de changement ou d’annulation. Le billet n’est rattaché à aucun compte.', { exact: true }),
            'aide du numéro de l’acheteur au guichet (R12)').toBeVisible();
        await page.getByLabel(/^numéro de l.acheteur/i).fill(receiptTo);
        const sold = await expectRoute(page, 'POST', '/api/controller/counter-sale', () => page.getByRole('button', { name: /^j.ai reçu .*valider la vente$/i }).click(), 200, 'vente au guichet');
        expect(sold.receipt_queued, `reçu SMS mis en file : ${JSON.stringify(sold)}`).toBe(true);
        await expect(page.getByText(/reçu sms envoyé à l.acheteur/i), 'vente et reçu annoncés').toBeVisible();
    });

    await test.step('reprise de session : sortie puis retour, même événement, « Reprendre le contrôle »', async () => {
        await openScannerArea(page, 'contrôle');
        await videoPlaying(page, 'retour au contrôle après le guichet');
        await page.goto('/controller/profile');
        await expect(page.getByRole('heading', { level: 1 }).first(), 'page du profil du contrôleur ouverte').toBeVisible({ timeout: 30_000 });
        await page.goBack();
        await expectResumed(page, r.e1.title, 'camera', 'retour depuis le profil');
        await page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i }).click();
        await videoPlaying(page, '« Reprendre le contrôle »');
    });

    await test.step('clôture de caisse sans écart, récapitulatif de caisse', async () => {
        await openScannerArea(page, 'caisse');
        await page.getByRole('button', { name: /^clôturer ma caisse$/i }).click();
        const dialog = page.getByRole('dialog', { name: /^clôturer ma caisse$/i });
        await expect(dialog).toBeVisible();
        await dialog.getByLabel(/^espèces encaissées comptées/i).fill('5000');
        await expectRoute(page, 'POST', '/api/controller/shifts/close', () => dialog.getByRole('button', { name: /^clôturer la caisse$/i }).click(), 200, 'clôture sans écart');
        const z = page.getByRole('dialog', { name: /^caisse clôturée$/i });
        await expect(z).toBeVisible();
        await z.getByRole('button', { name: /^terminé$/i }).click();
    });

    await test.step('invariants (a) à (t), puis reçu du guichet arrivé au faux MTarget', async () => {
        await assertInvariants('recette-controleur');
        const receipts = await fakeSmsTo(`+221${receiptTo}`);
        expect(receipts.length, 'reçu de la vente au guichet envoyé par la boîte d’envoi').toBe(1);
    });
});

test('acte 6 [partenaire] : pilotage, rapport de clôture, export, retrait, remboursement d’un billet à l’écran', async () => {
    const partner = known('P1');

    await test.step('pilotage : vendus, entrées, espèces, caisse clôturée', async () => {
        await partner.goto(`/partner/events/${r.e1.id}`);
        await openPilotage(partner, 'apercu');
        const panel = partner.getByRole('tabpanel');
        // 2 Standard de C1, 2 du second client, 1 gratuit, 1 au guichet ; entrées : gratuit, hors ligne, saisie manuelle, guichet
        await expect(kpi(panel, /billets vendus/i)).toContainText(/(^|\D)6(\D|$)/);
        await expect(kpi(panel, /^entrées/i)).toContainText(/(^|\D)4(\D|$)/);
        await openPilotage(partner, 'caisse');
        await expect(kpi(partner.getByRole('tabpanel'), /^espèces encaissées/i)).toContainText(/5\s000/);
        await expect(kpi(partner.getByRole('tabpanel'), /^caisses clôturées/i)).toContainText(/(^|\D)1(\D|$)/);
        // Lot 9 bis (R50, B66) : ventes par canal comptées par le serveur ; au guichet, le billet « Sur place » de l'acte 5
        await openPilotage(partner, 'ventes');
        await expect(partner.getByRole('heading', { name: /^par origine$/i }), 'section « Par origine »').toBeVisible(); // lot UX-A : origine (glossaire)
        const counter = partner.getByRole('table', { name: /^ventes par origine$/i }).getByRole('row').filter({ hasText: /^\s*au guichet/i });
        await expect(counter, 'ligne « Au guichet » : 1 billet, 5 000 F CFA').toContainText(/au guichet\s+1\s+5\s000\sF\sCFA/i, { useInnerText: true });
    });

    await test.step('export des participants, journalisé', async () => {
        await openPilotage(partner, 'cloture');
        const exported = partner.waitForResponse((res) => pathOf(res.url()) === `/api/partner/events/${r.e1.id}/participants-export`);
        const [download] = await Promise.all([partner.waitForEvent('download'), partner.getByRole('button', { name: /^exporter les participants$/i }).click()]);
        const res = await exported;
        expect(res.status(), 'export des participants').toBe(200);
        expect(fs.readFileSync(await download.path(), 'utf8'), 'export : le fichier reçu porte les billets de l’événement').toContain('Standard');
        const { data, error } = await serviceClient().from('participant_exports').select('event_id').eq('id', String(res.headers()['x-export-id'])).maybeSingle();
        if (error) throw new Error(`[e2e] journal des exports : ${error.message}`);
        expect(data?.event_id, 'export écrit au journal').toBe(r.e1.id);
    });

    await test.step('rapport de clôture du tableau de bord : libellés, PDF', async () => {
        await partner.goto('/partner/dashboard');
        await partner.locator('tr').filter({ hasText: r.e1.title }).getByRole('button', { name: /^clôture$/i }).click();
        const dialog = partner.getByRole('dialog', { name: /^rapport de clôture$/i });
        await expect(dialog).toBeVisible();
        await expect(dialog.getByText(/^généré le/i)).toBeVisible();
        await expect(dialog.getByText('Entrées (dont guichet)', { exact: true })).toBeVisible();
        await expectRoute(partner, 'GET', '/api/partner/reports/closing/pdf', () => dialog.getByRole('button', { name: /^télécharger le pdf$/i }).click(), 200, 'rapport PDF');
        await dialog.getByRole('button', { name: /^fermer$/i }).click();
        await expect(dialog).toBeHidden();
    });

    await test.step('/partner/finance : code SMS, retrait de 6 000 F, frais de 60 F, envoi au faux SamirPay', async () => {
        await partner.goto('/partner/finance');
        const wave = partner.getByRole('radio', { name: /^wave/i });
        await wave.dispatchEvent('click');
        await expect(wave).toBeChecked();
        await partner.getByLabel(/qui reçoit le retrait/i).fill(r.p1.local);
        await partner.getByLabel(/^montant à retirer/i).fill('6000');
        // Lot 9 bis (R62, B27) : minimum, frais et montant reçu dits AVANT l'envoi du code
        await expect(partner.getByText(/^Minimum de retrait : \d[\d\s]*\sF\sCFA\. Frais : .+ \(60\sF\sCFA\)\. Vous recevrez 5\s940\sF\sCFA\.$/),
            'devis avant le code : minimum, taux, frais et « Vous recevrez 5 940 F CFA »').toBeVisible();
        const seen = await smsSeen(r.p1.phone);
        await expectRoute(partner, 'POST', '/api/withdrawals/otp', () => partner.getByRole('button', { name: /^recevoir le code de confirmation$/i }).click(), 200, 'code de confirmation du retrait');
        await fillOtp(partner, await smsCode(r.p1.phone, seen, 'code du retrait'));
        await expectRoute(partner, 'POST', '/api/withdrawals/request', () => partner.getByRole('button', { name: /^confirmer le retrait$/i }).click(), 200, 'demande de retrait');
        await expect(partner.getByText('Retrait versé', { exact: true })).toBeVisible();
        const summary = partner.locator('dl').filter({ hasText: 'Montant versé' });
        await expect(summary, 'frais de retrait').toContainText(/60\sF/);
        await expect(summary, 'montant versé').toContainText(/5\s940/);
        const res = await fetch(`${e2eConfig().fakeServicesUrl}/__test/samirpay/transactions`);
        const { transactions } = (await res.json()) as { transactions: Array<{ kind: string; amount: number; status: string }> };
        expect(transactions.filter((t) => t.kind === 'CASHOUT' && t.amount === 5940 && t.status === 'SUCCESS').length, 'envoi de 5 940 F au faux SamirPay').toBeGreaterThan(0);
    });

    await test.step('A4 : remboursement d’un billet à l’écran, double confirmation', async () => {
        await refundOnScreen(partner, r.numbers.refundShown, `Recette ${STAMP} : client empêché`, /^remboursement versé$/i);
        await expect.poll(() => ticketStatus(r.tickets.refundShown), { message: 'billet remboursé', timeout: 15_000 }).toBe('REMBOURSE');
    });

    await test.step('invariants (a) à (t)', async () => {
        await assertInvariants('recette-partenaire');
    });
});

test('acte 7 [client] [partenaire] : annulation de E2, envoyeur par la vraie route, billet remboursé, avis, bandeau public', async ({ browser }, testInfo) => {
    const partner = known('P1');
    const client = known('C1');

    await test.step('annulation par P1 dans la modale', async () => {
        await partner.goto(`/partner/events/${r.e2.id}`);
        await chooseMore(partner, /^annuler l[’']événement/i);
        const dialog = partner.getByRole('dialog').or(partner.getByRole('alertdialog'));
        await expect(dialog).toBeVisible();
        await expect(dialog.getByText(/acheteurs à prévenir/i)).toBeVisible();
        // Lot 9 bis (R20, B22) : ventes au guichet dites (aucune pour E2) ; (R48) E2 à J+2 : aucun avertissement « en cours »
        await expect(definition(dialog, 'Ventes au guichet'), 'ventes au guichet de E2').toHaveText(/^0 billet, 0\sF\sCFA$/);
        await expect(dialog.getByText(/^l.événement a commencé/i), 'aucun avertissement d’annulation en cours').toHaveCount(0);
        await expect(dialog.getByRole('checkbox', { name: /j.ai compris/i }), 'aucune case « J’ai compris »').toHaveCount(0);
        await dialog.getByLabel(/^avis public aux participants/i).fill(NOTICE_E2);
        await dialog.getByLabel(/^motif interne/i).fill('Recette de la billetterie, lot 8.');
        await dialog.getByLabel(/pour confirmer, saisissez le titre exact/i).fill(r.e2.title);
        const cancelled = partner.waitForResponse((res) => pathOf(res.url()) === `/api/partner/events/${r.e2.id}/cancel` && res.request().method() === 'POST', { timeout: 60_000 });
        await dialog.getByRole('button', { name: /^confirmer l[’']annulation$/i }).click();
        const res = await cancelled;
        expect(res.status(), `annulation de E2 : ${(await res.text()).slice(0, 300)}`).toBe(200);
        await expect(dialog).toBeHidden();
    });

    await test.step('vraie route de l’envoyeur : avis d’annulation et de remboursement partis', async () => {
        await expect.poll(() => ticketStatus(r.tickets.e2), { message: 'billet de E2 remboursé par l’annulation', timeout: 30_000 }).toBe('REMBOURSE');
        await drainOutbox('après l’annulation de E2');
        const lines = (await outboxOfEvent(r.e2.id, ['EVENT_CANCELLED', 'REFUND_PAID'])).filter((l) => l.channel === 'SMS' && (l.recipient_user_id === r.c1.userId || l.recipient_phone === r.c1.phone));
        expect(lines.map((l) => `${l.type} ${l.status}`).sort(), `avis du client : ${JSON.stringify(lines.map((l) => ({ type: l.type, status: l.status, reason: l.reason })))}`)
            .toEqual(['EVENT_CANCELLED SENT', 'REFUND_PAID SENT']);
    });

    await test.step('Mes billets : billet Remboursé', async () => {
        await client.goto('/tickets?tab=historique'); // lot « Pouce » : onglet « Passés »
        const card = client.locator('li, article').filter({ hasText: r.e2.title }).last();
        await expect(card, 'billet de E2 dans Mes billets').toBeVisible({ timeout: 30_000 });
        await expect(card, 'statut affiché').toContainText(/remboursé/i);
    });

    await test.step('page publique de E2 : bandeau et avis de l’organisateur', async () => {
        const visitor = await asNew(browser, testInfo, 'visiteur');
        const res = await visitor.goto(`/events/${r.e2.id}`);
        expect(res?.status(), 'page d’un événement annulé').toBe(200);
        await expect(visitor.getByText(NOTICE_E2), 'avis public').toBeVisible();
        await expect(visitor.getByRole('button', { name: /ajouter un billet/i }), 'plus aucune vente').toHaveCount(0);
    });
});

test('acte 9 [partenaire] [client] [contrôleur] : invitation d’un numéro sans compte, inscription, réclamation, entrée', async ({ browser }, testInfo) => {
    // Placé avant l'acte 8 (AR8), qui suspend E1 et P1 : une invitation exige un événement publié et un partenaire actif.
    const partner = known('P1');
    const controller = known('K1');
    const invite = { local: local('70'), phone: `+221${local('70')}`, firstName: 'Fatou' };
    const categoryId = r.e1.categories['Invitations'];
    const soldOfCategory = async (): Promise<number> => {
        const { data, error } = await serviceClient().from('ticket_categories').select('sold_quantity').eq('id', categoryId).single();
        if (error || !data) throw new Error(`[e2e] stock de la catégorie Invitations : ${error?.message ?? 'introuvable'}`);
        return Number(data.sold_quantity);
    };
    const soldBefore = await soldOfCategory();
    let ticketId = '';

    await test.step('P1 invite un numéro neuf sur la catégorie Invitations', async () => {
        await partner.goto(`/partner/events/${r.e1.id}?tab=invitations`);
        await expect(partner.getByRole('tab', { name: /^invitations/i }), 'onglet Invitations du pilotage ouvert par ?tab=invitations').toHaveAttribute('aria-selected', 'true');
        const panel = partner.getByRole('tabpanel');
        const category = panel.getByLabel(/^catégorie/i);
        // Le libellé de l'option porte aussi le restant (contrat 5.1) : l'option est repérée par le début du nom
        const value = await category.locator('option', { hasText: /^Invitations/ }).getAttribute('value');
        if (!value) throw new Error('[e2e] option « Invitations » sans valeur dans le champ Catégorie');
        await category.selectOption(value);
        await panel.getByLabel(/^numéro 1(?!\d)/i).fill(invite.local);
        await panel.getByLabel(/^billets par numéro/i).selectOption('1');
        await panel.getByRole('button', { name: /^envoyer les invitations$/i }).click();
        const confirm = partner.getByRole('alertdialog', { name: /^confirmer l.envoi/i });
        await expect(confirm, 'boîte de confirmation de l’envoi').toBeVisible();
        const sent = await expectRoute(partner, 'POST', `/api/partner/events/${r.e1.id}/invitations`, () => confirm.getByRole('button', { name: /^confirmer$/i }).click(), 200, 'envoi de l’invitation');
        expect(sent, 'réponse de l’envoi, identique avec ou sans compte').toMatchObject({ ok: true, ticket_count: 1, phone_count: 1 });
        await expect(partner.getByText(/invitations envoyées/i).first(), 'envoi annoncé à l’écran').toBeVisible();
    });

    await test.step('en base : billet d’invitation à 0 F sans porteur, stock décrémenté, transfert en attente vers le numéro', async () => {
        const { data, error } = await serviceClient().from('tickets').select('id, sale_channel, price, user_id, status, transfer_locked, sale_decision').eq('event_id', r.e1.id).eq('category_id', categoryId);
        if (error) throw new Error(`[e2e] billets de la catégorie Invitations : ${error.message}`);
        expect((data ?? []).length, `un seul billet d’invitation : ${JSON.stringify(data)}`).toBe(1);
        const ticket = data![0];
        ticketId = String(ticket.id);
        expect(ticket.sale_channel, 'canal du billet').toBe('INVITATION');
        expect(Number(ticket.price), 'prix du billet').toBe(0);
        expect(ticket.user_id, 'aucun porteur avant la réclamation').toBeNull();
        expect(ticket.status, 'statut du billet').toBe('VALIDE');
        expect(ticket.transfer_locked, 'billet verrouillé pendant l’attente').toBe(true);
        expect((ticket.sale_decision as { source?: unknown }).source, 'source de la décision figée').toBe('INVITATION');
        expect(await soldOfCategory(), 'stock décrémenté comme une vente').toBe(soldBefore + 1);
        const { data: transfers, error: transferError } = await serviceClient().from('ticket_transfers').select('status, to_phone_or_email, from_user_id').eq('ticket_id', ticketId);
        if (transferError) throw new Error(`[e2e] transfert de l’invitation : ${transferError.message}`);
        expect(transfers, 'un transfert en attente, sans expéditeur').toEqual([{ status: 'PENDING', to_phone_or_email: invite.phone, from_user_id: null }]);
    });

    await test.step('boîte d’envoi vidée par la vraie route : un SMS au numéro, lien vers Mes billets, aucun code', async () => {
        await drainOutbox('après l’envoi de l’invitation');
        const received = await fakeSmsTo(invite.phone);
        expect(received.length, `SMS reçus par le numéro invité : ${JSON.stringify(received.map((m) => m.message))}`).toBe(1);
        expect(received[0].message, 'lien vers Mes billets').toContain('/tickets');
        expect(received[0].message, 'aucun code dans le SMS d’invitation').not.toMatch(/(?<!\d)\d{6}(?!\d)/);
    });

    const invitee = await asNew(browser, testInfo, 'invité');

    await test.step('inscription à l’écran avec le numéro invité, invitation retrouvée dans Reçus et acceptée', async () => {
        await invitee.goto('/register');
        const seen = await smsSeen(invite.phone);
        await invitee.locator('#inscription-telephone').fill(invite.local);
        await invitee.getByRole('button', { name: /^recevoir le code par sms$/i }).click();
        await expect(invitee.getByText(/^code reçu par sms$/i)).toBeVisible();
        await fillOtp(invitee, await smsCode(invite.phone, seen, 'inscription de l’invité'));
        await invitee.getByLabel(/^prénom/i).fill(invite.firstName);
        await invitee.getByLabel(/^nom/i).fill('Recette');
        await invitee.getByLabel(/^mot de passe/i).first().fill(TEST_PASSWORD);
        await acceptSignupTerms(invitee, 'client'); // lot « Légal A »
        await invitee.getByRole('button', { name: /^créer mon compte$/i }).click();
        await invitee.waitForURL((url) => !url.pathname.startsWith('/register'), { timeout: 30_000 });

        // Lot « Pouce » (décision de Fallou, à la place de R45) : Mes billets reste sur « À venir », la pastille dit qu'un billet attend
        await invitee.goto('/tickets');
        const received = invitee.getByRole('tab', { name: /^billets reçus : 1 à accepter$/i });
        await expect(received, 'pastille de « Billets reçus »').toBeVisible({ timeout: 30_000 });
        await expect(invitee.getByRole('tab', { name: /^à venir/i }), '« À venir » reste ouvert').toHaveAttribute('aria-selected', 'true');
        await received.click();
        const offer = invitee.locator('li, article, section').filter({ hasText: r.e1.title }).filter({ has: invitee.getByRole('button', { name: /^accepter le billet$/i }) }).last();
        await expect(offer, 'invitation dans l’onglet Billets reçus').toBeVisible({ timeout: 30_000 });
        // Design 1b (point 8, run 385) : expéditeur d'une invitation écrit « Invitation de l’organisateur » partout côté client
        // (senderLine, components/tickets/wallet.ts : seule source), au lieu de « l’organisateur de l’événement »
        await expect(offer, 'expéditeur affiché').toContainText(/Invitation de l.organisateur/i);
        await offer.getByRole('button', { name: /^accepter le billet$/i }).click();
        const confirm = invitee.getByRole('dialog').or(invitee.getByRole('alertdialog'));
        await expect(confirm).toBeVisible();
        await expectRoute(invitee, 'POST', /^\/api\/tickets\/transfers\/[^/]+\/claim$/, () => confirm.getByRole('button', { name: /^accepter le billet$/i }).click(), 200, 'réclamation de l’invitation');

        const { data: account, error: accountError } = await serviceClient().from('users').select('id').in('phone', [invite.phone, invite.phone.slice(1)]).single();
        if (accountError || !account) throw new Error(`[e2e] compte de l’invité : ${accountError?.message ?? 'introuvable'}`);
        const { data: claimed, error: claimedError } = await serviceClient().from('tickets').select('user_id').eq('id', ticketId).single();
        if (claimedError || !claimed) throw new Error(`[e2e] billet réclamé : ${claimedError?.message ?? 'introuvable'}`);
        expect(String(claimed.user_id), 'billet au compte de l’invité').toBe(String(account.id));
    });

    await test.step('K1 scanne le billet réclamé : entrée validée, sans caisse', async () => {
        // K1 est resté sur le scanner de E1 depuis l'acte 5 ; openScanner attendrait l'écran de départ, que la reprise de session (A10) n'affiche pas
        await openScannerArea(controller, 'contrôle');
        await videoPlaying(controller, 'retour au contrôle après la clôture de caisse');
        await expectScan(controller, await livePayload(invitee, ticketId), 'invitation réclamée', 'valid');
        expect(await ticketStatus(ticketId), 'invitation compostée').toBe('UTILISE');
    });

    await test.step('invariants (a) à (t)', async () => {
        await assertInvariants('recette-invitation');
    });
});

test('acte 8 [admin] : supervision et relance d’une notification, remboursement bloqué relancé (A3), événement et partenaire suspendus', async ({ browser }, testInfo) => {
    const partner = known('P1');
    const superadmin = await asRole(browser, testInfo, 'fumee-superadmin');
    const admin = await asRole(browser, testInfo, 'admin');
    const { failedId } = readDemoIds().notifications;

    await test.step('supervision /admin/notifications, ligne en échec, relance', async () => {
        await admin.goto('/admin/notifications?status=FAILED');
        await expect(admin.getByRole('link', { name: /^voir le détail/i }).first(), 'ligne en échec dans la liste').toBeVisible();
        await admin.goto(`/admin/notifications/${failedId}`);
        await admin.getByRole('button', { name: /^relancer$/i }).click();
        const confirm = admin.getByRole('alertdialog');
        await expect(confirm).toBeVisible();
        await expectRoute(admin, 'POST', `/api/admin/notifications/${failedId}/retry`, () => confirm.getByRole('button', { name: /^relancer$/i }).click(), 200, 'relance de la notification');
        const { data, error } = await serviceClient().from('notification_outbox').select('status').eq('id', failedId).single();
        if (error || !data) throw new Error(`[e2e] ligne ${failedId} : ${error?.message ?? 'introuvable'}`);
        expect(String(data.status), 'ligne relancée, plus en échec').not.toBe('FAILED');
    });

    await test.step('A3 : solde du faux SamirPay à 0, remboursement bloqué à l’écran du partenaire', async () => {
        const emptied = await fakeServices('/__test/samirpay/balance', { solde: 0 });
        expect(emptied.status, `solde vidé : ${JSON.stringify(emptied.json)}`).toBe(200);
        await refundOnScreen(partner, r.numbers.refundBlocked, `Recette ${STAMP} : solde insuffisant`, /^remboursement enregistré, versement en attente$/i);
        expect(await ticketStatus(r.tickets.refundBlocked), 'billet en attente du versement').toBe('REMBOURSEMENT_EN_COURS');
    });

    await test.step('A3 : solde rétabli, « Renvoyer » avec justification sur /admin/finance, billet remboursé', async () => {
        const restored = await fakeServices('/__test/samirpay/balance', { solde: FAKE_BALANCE });
        expect(restored.status, `solde rétabli : ${JSON.stringify(restored.json)}`).toBe(200);
        await superadmin.goto('/admin/finance');
        // Lot 9 bis (R1, R9, R10, B1 à B4) : « Versements à reprendre », renvoi justifié par la route resend (retry supprimée)
        const panel = superadmin.locator('section').filter({ has: superadmin.getByRole('heading', { name: /^versements à reprendre$/i }) });
        const row = panel.locator('tr').filter({ hasText: r.e1.title });
        await expect(row, 'versement bloqué dans la liste').toBeVisible();
        await expect(row, 'motif en français').toContainText(/solde du compte partenaire samirpay insuffisant/i);
        await row.getByRole('button', { name: /^renvoyer le versement/i }).click();
        const confirm = superadmin.getByRole('alertdialog', { name: /^renvoyer ce versement/i });
        await expect(confirm).toBeVisible();
        await confirm.getByLabel(/^justification/i).fill(`Recette ${STAMP} : solde SamirPay rétabli, versement renvoyé`);
        const resent = await expectRoute(superadmin, 'POST', /^\/api\/admin\/cashouts\/[^/]+\/resend$/, () => confirm.getByRole('button', { name: /^renvoyer$/i }).click(), 200, 'renvoi du versement');
        expect(resent.ok, `réponse du renvoi : ${JSON.stringify(resent)}`).toBe(true);
        await expect(panel.getByText(/^versement (confirmé|envoyé)$/i).first(), 'renvoi annoncé').toBeVisible();
        await expect(row, 'la ligne quitte la liste').toHaveCount(0);
        await expect.poll(() => ticketStatus(r.tickets.refundBlocked), { message: 'billet remboursé après le renvoi', timeout: 15_000 }).toBe('REMBOURSE');
        const { data: audit, error: auditErr } = await serviceClient().from('audit_logs').select('metadata').eq('action', 'CASHOUT_RESENT')
            .filter('metadata->>reason', 'eq', `Recette ${STAMP} : solde SamirPay rétabli, versement renvoyé`);
        if (auditErr) throw new Error(`[e2e] journal du renvoi : ${auditErr.message}`);
        expect((audit ?? []).length, 'renvoi journalisé avec sa justification (CASHOUT_RESENT)').toBe(1);
    });

    await test.step('E3 de P1 publié à J+3 (RPC du lot 5) : la cascade de la suspension de P1 le suspendra (R5)', async () => {
        const day = dakarDayFrom(new Date(), 3);
        r.e3.id = await createPublishedEvent({
            partnerUserId: r.p1.userId,
            superadminId: await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email),
            title: r.e3.title,
            description: 'Concert de la recette publié, suspendu avec son organisateur puis jamais rouvert. Données fictives.',
            startDate: day, startTime: '20:00:00', endDate: day, endTime: '23:00:00',
            location: 'Corniche de Ngor', city: 'Dakar', capacity: 100,
            imageUrl: await eventImageUrl(r.e1.id),
            category: { name: 'Standard', price: 3000, total: 50 },
        });
    });

    await test.step('suspension de E1 sur sa fiche, avec motif : plus de vente, bandeau public', async () => {
        await superadmin.goto(`/admin/events/${r.e1.id}`);
        await superadmin.getByRole('button', { name: /^suspendre/i }).click();
        const dialog = superadmin.getByRole('dialog', { name: /^suspendre l’événement$/i });
        await expect(dialog).toBeVisible();
        await dialog.getByLabel(/^motif de la suspension/i).fill(`Recette ${STAMP} : contrôle de l’organisateur`);
        await expectRoute(superadmin, 'POST', /^\/api\/admin\/events\/[^/]+\/transition$/, () => dialog.getByRole('button', { name: /^suspendre/i }).click(), 200, 'suspension de E1');
        const { data, error } = await serviceClient().from('events').select('status').eq('id', r.e1.id).single();
        if (error || !data) throw new Error(`[e2e] statut de E1 : ${error?.message ?? 'introuvable'}`);
        expect(String(data.status), 'E1 suspendu').toBe('SUSPENDU');
        const visitor = known('visiteur');
        await visitor.goto(`/events/${r.e1.id}`);
        await expect(visitor.getByText(/n’est plus disponible/i).first(), 'page neutre (carte B3, décision du client du 25/11)').toBeVisible();
        await expect(visitor.getByRole('button', { name: /ajouter un billet/i }), 'plus aucune vente').toHaveCount(0);
    });

    await test.step('suspension de P1 depuis sa fiche partenaire, avec motif : cascade sur E3, session refusée', async () => {
        // Lot 9 bis (R6, R55) : /admin/users renvoie vers la fiche partenaire, seule à suspendre une partenaire, avec un motif
        await superadmin.goto('/admin/users');
        await superadmin.getByPlaceholder(/rechercher par nom/i).fill(r.p1.local);
        const row = superadmin.locator('li, article, tr, section, div')
            .filter({ has: superadmin.getByText(r.p1.phone, { exact: true }) })
            .filter({ has: superadmin.getByRole('button', { name: /^gérer\s*: /i }) })
            .last();
        // Lot « Pouce » (recalé, signalé au rapport) : les actions du compte sont sous « Gérer »
        const manage = await openMore(superadmin, { label: 'Gérer', within: row });
        await expect(manage.getByRole('button', { name: /^suspendre/i }), 'aucune suspension d’une partenaire depuis la liste des comptes').toHaveCount(0);
        await moreRow(manage, /^voir la fiche partenaire/i).click();
        await superadmin.waitForURL(/\/admin\/partners\?.*dossier=/);
        const dossier = superadmin.getByRole('dialog', { name: /^dossier du partenaire/i });
        await expect(dossier, 'fiche de P1 ouverte par le lien profond').toBeVisible({ timeout: 30_000 });
        await dossier.getByRole('button', { name: /^suspendre$/i }).click();
        const box = superadmin.getByRole('dialog', { name: /^suspendre le partenaire$/i }).or(superadmin.getByRole('alertdialog', { name: /^suspendre le partenaire$/i }));
        await expect(box).toBeVisible();
        await box.getByLabel(/^motif de la suspension/i).fill(`Recette ${STAMP} : contrôle de l’organisateur`);
        await expectRoute(superadmin, 'PATCH', /^\/api\/admin\/partners\/[^/]+\/status$/, () => box.getByRole('button', { name: /^suspendre le partenaire$/i }).click(), 200, 'suspension de P1');

        const { data: fiche, error: ficheErr } = await serviceClient().from('partners').select('id, status').eq('user_id', r.p1.userId).single();
        if (ficheErr || !fiche) throw new Error(`[e2e] fiche de P1 : ${ficheErr?.message ?? 'introuvable'}`);
        expect(String(fiche.status), 'fiche de P1').toBe('SUSPENDU');
        const { data, error } = await serviceClient().from('users').select('status').eq('id', r.p1.userId).single();
        if (error || !data) throw new Error(`[e2e] compte de P1 : ${error?.message ?? 'introuvable'}`);
        expect(String(data.status), 'compte de P1').toBe('SUSPENDU');
        // R5 : la cascade suspend les événements publiés (E3) et en garde la trace ; E1, suspendu avant par l'admin, n'en a pas
        const { data: events, error: eventsErr } = await serviceClient().from('events').select('id, status').in('id', [r.e1.id, r.e3.id]);
        if (eventsErr) throw new Error(`[e2e] événements de P1 : ${eventsErr.message}`);
        expect((events ?? []).map((e) => `${e.id === r.e3.id ? 'E3' : 'E1'} ${String(e.status)}`).sort(), 'E1 et E3 suspendus').toEqual(['E1 SUSPENDU', 'E3 SUSPENDU']);
        const { data: traces, error: tracesErr } = await serviceClient().from('partner_suspension_cascades').select('event_id, closed_at').eq('partner_id', String(fiche.id));
        if (tracesErr) throw new Error(`[e2e] traces de cascade de P1 : ${tracesErr.message}`);
        expect((traces ?? []).map((t) => `${t.event_id === r.e3.id ? 'E3' : String(t.event_id)} ${t.closed_at === null ? 'ouverte' : 'fermée'}`),
            'une trace de cascade ouverte, sur E3 seul').toEqual(['E3 ouverte']);
        await expect.poll(async () => String((await partner.request.get('/api/partner/events', { maxRedirects: 0 })).status()),
            { message: 'P1 suspendu : route partenaire refusée', timeout: 15_000 }).toMatch(/^40[13]$/);
    });

    await test.step('invariants (a) à (t)', async () => {
        await assertInvariants('recette-admin');
    });
});

// ── Lot 9 ter : acte 10 « grande soirée » (contrat D.3.3, consigne 6, tâche 9t.20 ; commit fix(9t.e2e)) ─────────────────

/** Consigne d'entrée de VIP posée à l'écran à l'étape 1 et lue en grand au scanner (C.2.4). */
const GRANDE_SOIREE_VIP_INSTRUCTION = 'Remettre bracelet doré — orienter vers le carré VIP';
/** Refus QUOTA_ABOVE_CAPACITY de SIMPLE portée à 4 avec une jauge de 27 (contrat 9t.19, texte du serveur mot pour mot). */
const GRANDE_SOIREE_QUOTA_REFUSAL = 'Les quantités mises en vente des catégories actives totaliseraient 29 places. Augmentez d’abord la capacité totale de l’événement (actuellement 27).';
const CATEGORY_ROUTE = /^\/api\/partner\/events\/[^/]+\/categories\/[^/]+$/;

/**
 * Lot 9 ter (contrat D.3.3, consigne 6, tâche 9t.20, X5, X6, X7 ; commit fix(9t.e2e)) — acte 10, dernier du fichier, après
 * l'acte 8 (mode serial : un acte 8 rouge le saute). Partenaire fumee-organisateur (PARTNER_A, jamais P1 que l'acte 8
 * suspend) ; événement publié par les RPC du lot 5, début dans ≈ 2 h (fenêtre de contrôle de 24 h posée à l'acte 1) :
 * SIMPLE 5 000 F ×2, VIP 15 000 F ×20, VVIP 30 000 F ×5, jauge 27. Contrôleurs : fumee-controleur, déjà de l'équipe de
 * PARTNER_A, affecté par le formulaire de l'équipe ; K2, compte établi inconnu de PARTNER_A (createControllerAccount), invité
 * à l'écran et qui accepte lui-même (0.5, x5 : aucune insertion directe). Étapes (textes lus à l'écran) :
 *  1. couleur Or et consigne de VIP ; « Entrée générale » (Entrée ; SIMPLE, VIP, VVIP ; Porte Nord, Porte Sud) et « Carré VIP »
 *     (Contrôle de zone ; VIP, VVIP ; Accès carré) ; fumee-controleur à la Porte Nord, K2 à la Porte Sud avec « Peut changer
 *     de porte » ;
 *  2. fumee-client achète 2 SIMPLE et 1 VIP ; invitation VIP nommée « Awa Diop » à un numéro sans compte ;
 *  3. SIMPLE épuisée : fiche « Complet », carte « À partir de 15 000 F CFA » ; SIMPLE à 4 refusée (jauge 27, texte exact) ;
 *     jauge à 29 puis SIMPLE à 4 ; sans recharger : « Plus que 2 places », « À partir de 5 000 F CFA », aucun badge (X6) ;
 *  4. double entrée : SIMPLE#1 vert à la Porte Nord (catégorie, zone), puis « Déjà utilisé à {HH:MM}, Porte Nord » (X5) ;
 *  5. K2 passe à « Accès carré » : SIMPLE#1 orange « Accès refusé : billet SIMPLE » et vibration [250, 100, 250] ; VIP jamais
 *     entré « Pas encore entré » ; VIP vert à la Porte Nord avec la consigne ; VIP « Accès autorisé » à l'accès du carré ;
 *  6. Porte Nord, liste des invités : 4 derniers chiffres, « Awa Diop », VIP, pièce vérifiée, vert ; plus rien ensuite ;
 *  7. pilotage, onglet Entrées : par zone, porte, catégorie, origine ; 1 validation par la liste ; refus par motif ;
 *  8. invariants (a) à (w) et x1 à x13.
 * Le vert du scanner est tenu 3 s (réglage de l'appareil, ev_scanner_auto_return_ms) le temps de lire ses lignes. Durée
 * estimée : 3 à 5 min.
 */
test('acte 10 [partenaire] [contrôleur] [client] : grande soirée, deux zones, trois portes, liste des invités, mauvaise zone, double entrée, catégorie épuisée puis réouverte', async ({ browser }, testInfo) => {
    test.setTimeout(10 * 60_000);
    const partner = await asRole(browser, testInfo, 'fumee-organisateur');
    const client = await asRole(browser, testInfo, 'fumee-client');
    const controllerA = FIXTURE_USERS.CONTROLLER_A;
    const partnerUserId = await userIdByEmail(FIXTURE_USERS.PARTNER_A.email);
    const title = `Recette — Grande soirée ${STAMP}`;
    const start = new Date(Date.now() + 2 * 3600_000);
    start.setUTCSeconds(0, 0);
    start.setUTCMinutes(Math.ceil(start.getUTCMinutes() / 5) * 5);
    const s = dakarParts(start);
    const e = dakarParts(new Date(start.getTime() + 4 * 3600_000));
    const eventId = await createPublishedEvent({
        partnerUserId,
        superadminId: await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email),
        title,
        description: 'Grande soirée de la recette : deux zones, trois portes, liste des invités. Données fictives.',
        startDate: s.date, startTime: `${s.time}:00`, endDate: e.date, endTime: `${e.time}:00`,
        location: 'Esplanade du Monument', city: 'Dakar', capacity: 27,
        imageUrl: await partnerPosterOf(partnerUserId),
        categories: [{ name: 'SIMPLE', price: 5000, total: 2 }, { name: 'VIP', price: 15000, total: 20 }, { name: 'VVIP', price: 30000, total: 5 }],
    });
    const editUrl = `/partner/events/${eventId}/edit`;
    const k2 = await createControllerAccount('grande-soiree');
    const guestPhone = await unusedPhone('70');
    const guestDigits = guestPhone.slice(-4);
    let simple: string[] = [];
    let vip = '';
    let guestTicket = '';

    const north = await scannerPage(browser, testInfo, 'fumee-controleur');
    const k2Page = await scannerPage(browser, testInfo, null);

    await test.step('1. partenaire : couleur et consigne de VIP ; deux zones et trois portes ; équipe à ses portes', async () => {
        await partner.goto(editUrl);
        await openTicketing(partner);
        const vipSection = categorySection(partner, 'VIP');
        // Finition 2b (A, E-22) : couleur en pastilles nommées (groupe de boutons radio) au lieu d'une liste (recalé, signalé)
        // Contre-vérification 2b (2b) : OR n'est plus choisissable ; Rose au lieu d'Or (recalé, signalé)
        await vipSection.getByRole('radio', { name: /^rose$/i }).click();
        await vipSection.getByLabel('Consigne d’entrée').fill(GRANDE_SOIREE_VIP_INSTRUCTION);
        await expectRoute(partner, 'PATCH', CATEGORY_ROUTE, () => vipSection.getByRole('button', { name: /^enregistrer la catégorie$/i }).click(), 200, 'couleur et consigne de VIP');
        await expect(vipSection.getByText('Catégorie enregistrée.', { exact: true }), 'VIP enregistrée').toBeVisible();
        const { data: vipRow, error: vipErr } = await serviceClient().from('ticket_categories').select('scan_color, entry_instruction').eq('event_id', eventId).eq('name', 'VIP').single();
        if (vipErr || !vipRow) throw new Error(`[e2e] catégorie VIP de la grande soirée : ${vipErr?.message ?? 'introuvable'}`);
        expect(vipRow, 'couleur et consigne de VIP en base').toEqual({ scan_color: 'ROSE', entry_instruction: GRANDE_SOIREE_VIP_INSTRUCTION });

        // Finition 2b (B, E-23) : zones et portes à l'étape « Contrôle à l'entrée » du formulaire (avant : sous l'équipe de
        // l'onglet Équipe ; recalé, signalé) ; l'éditeur et l'enregistrement sont les mêmes
        await partner.goto(`${editUrl}?etape=controle`);
        await expect(partner.getByRole('heading', { name: /^contrôle à l.entrée \(facultatif\)$/i }), 'étape « Contrôle à l’entrée » ouverte par ?etape=controle').toBeVisible();
        const zonesRegion = partner.getByRole('region', { name: 'Zones et portes', exact: true });
        await zonesRegion.getByRole('button', { name: /^configurer des zones$/i }).click();
        const zoneItems = zonesRegion.getByRole('list', { name: 'Zones de l’événement' }).locator(':scope > li');
        const general = zoneItems.nth(0);
        await general.getByLabel(/^nom de la zone/i).fill('Entrée générale');
        await expect(general.getByRole('radio', { name: /^entrée/i }), '« Entrée générale » de type Entrée').toBeChecked();
        for (const name of ['SIMPLE', 'VIP', 'VVIP']) await expect(general.getByRole('checkbox', { name: categoryBox(name) }), `« Entrée générale » admet ${name}`).toBeChecked();
        await general.getByLabel(/^nom de la porte/i).first().fill('Porte Nord');
        await general.getByRole('button', { name: /^ajouter une porte$/i }).click();
        await general.getByLabel(/^nom de la porte/i).nth(1).fill('Porte Sud');
        await zonesRegion.getByRole('button', { name: /^ajouter une zone$/i }).click();
        const carre = zoneItems.nth(1);
        await carre.getByLabel(/^nom de la zone/i).fill('Carré VIP');
        await carre.getByRole('radio', { name: /^contrôle de zone/i }).check();
        for (const name of ['VIP', 'VVIP']) await carre.getByRole('checkbox', { name: categoryBox(name) }).check();
        await expect(carre.getByRole('checkbox', { name: categoryBox('SIMPLE') }), '« Carré VIP » n’admet pas SIMPLE').not.toBeChecked();
        await carre.getByLabel(/^nom de la porte/i).fill('Accès carré');
        const saved = await expectRoute(partner, 'PUT', `/api/partner/events/${eventId}/zones`,
            () => zonesRegion.getByRole('button', { name: /^enregistrer les zones$/i }).click(), 200, 'zones et portes');
        const zones = (saved.zones ?? []) as Array<{ name: string; kind: string; category_ids: string[]; gates: Array<{ name: string }> }>;
        expect(zones.map((z) => `${z.name} ${z.kind} ${z.category_ids.length} ${z.gates.map((g) => g.name).join(' + ')}`), 'configuration enregistrée')
            .toEqual(['Entrée générale ENTREE 3 Porte Nord + Porte Sud', 'Carré VIP CONTROLE 2 Accès carré']);

        // Équipe : onglet Équipe du pilotage
        await partner.goto(`/partner/events/${eventId}?tab=equipe`);
        await expectPilotage(partner, 'equipe'); // ?tab=equipe : onglet « Entrées », rubrique « Équipe » (lot « Pouce »)
        // fumee-controleur, déjà de l'équipe de PARTNER_A : affecté directement
        // Finition 1 (E-14, E-18) : invitations dans la fenêtre « Inviter un contrôleur » (étapes recalées, signalées)
        const inviteDialog = partner.getByRole('dialog', { name: /^inviter un contrôleur$/i });
        await partner.getByRole('button', { name: /^inviter un contrôleur$/i }).click();
        await inviteDialog.getByLabel(/^numéro de téléphone/i).fill(controllerA.phone.replace(/^\+221/, ''));
        await expectRoute(partner, 'POST', '/api/partner/team/invite', () => inviteDialog.getByRole('button', { name: /^inviter$/i }).click(), 201, 'affectation de fumee-controleur');
        // K2, compte établi inconnu de PARTNER_A : confirmation, puis invitation qu'il accepte lui-même (0.5)
        await partner.getByRole('button', { name: /^inviter un contrôleur$/i }).click();
        await inviteDialog.getByLabel(/^numéro de téléphone/i).fill(k2.local);
        const asked = await expectRoute(partner, 'POST', '/api/partner/team/invite', () => inviteDialog.getByRole('button', { name: /^inviter$/i }).click(), 200, 'K2 : compte existant');
        expect(asked.requires_confirmation, `K2 inconnu de la partenaire : confirmation demandée (${JSON.stringify(asked)})`).toBe(true);
        const existing = partner.getByRole('dialog', { name: /^ce numéro a déjà un compte/i });
        await expect(existing).toBeVisible();
        const invited = await expectRoute(partner, 'POST', '/api/partner/team/invite', () => existing.getByRole('button', { name: /^envoyer l.invitation$/i }).click(), 201, 'invitation de K2');
        expect(typeof invited.invitation_id, 'invitation à accepter, aucune affectation directe').toBe('string');

        await signIn(k2Page, k2.email, /^\/controller\/scanner/);
        await k2Page.goto('/invitations');
        const offer = k2Page.getByRole('article').filter({ hasText: title });
        await expect(offer, 'invitation de PARTNER_A pour la grande soirée').toBeVisible({ timeout: 30_000 });
        await expectRoute(k2Page, 'POST', /^\/api\/account\/controller-invitations\/[^/]+$/, () => offer.getByRole('button', { name: /^accepter l.invitation$/i }).click(), 200, 'K2 accepte');
        await expect(k2Page.getByText(/^vous contrôlez maintenant les événements de /i), 'acceptation annoncée').toBeVisible();

        await partner.reload();
        await expectPilotage(partner, 'equipe');
        const team = partner.getByRole('table', { name: /^contrôleurs de l’équipe$/i });
        await setGate(partner, team, controllerA.firstName, 'Porte Nord — Entrée générale', false);
        await setGate(partner, team, k2.firstName, 'Porte Sud — Entrée générale', true);
        const { data: gates, error: gatesErr } = await serviceClient().from('event_gates').select('id, name').eq('event_id', eventId);
        if (gatesErr) throw new Error(`[e2e] portes de la grande soirée : ${gatesErr.message}`);
        const gateName = new Map((gates ?? []).map((g) => [String(g.id), String(g.name)]));
        const { data: rows, error: rowsErr } = await serviceClient().from('event_controllers').select('user_id, gate_id, gate_change_allowed').eq('event_id', eventId);
        if (rowsErr) throw new Error(`[e2e] équipe de la grande soirée : ${rowsErr.message}`);
        const controllerAId = await userIdByEmail(controllerA.email);
        expect((rows ?? []).map((x) => `${x.user_id === k2.userId ? 'K2' : x.user_id === controllerAId ? 'A' : String(x.user_id)} ${gateName.get(String(x.gate_id)) ?? 'sans porte'} ${String(x.gate_change_allowed)}`).sort(),
            'équipe en base : une porte chacun, K2 seul peut en changer').toEqual(['A Porte Nord false', 'K2 Porte Sud true']);
    });

    await test.step('2. client : 2 SIMPLE et 1 VIP ; partenaire : invitation VIP « Awa Diop » à un numéro sans compte', async () => {
        simple = await buyThroughUi(client, eventId, 'SIMPLE', 2);
        vip = (await buyThroughUi(client, eventId, 'VIP', 1))[0];

        await partner.goto(`/partner/events/${eventId}?tab=invitations`);
        await expect(partner.getByRole('tab', { name: /^invitations/i })).toHaveAttribute('aria-selected', 'true');
        const panel = partner.getByRole('tabpanel');
        const category = panel.getByLabel(/^catégorie/i);
        const value = await category.locator('option', { hasText: /^VIP/ }).getAttribute('value');
        if (!value) throw new Error('[e2e] option « VIP » sans valeur dans le champ Catégorie');
        await category.selectOption(value);
        await panel.getByLabel(/^numéro 1(?!\d)/i).fill(guestPhone.replace(/^\+221/, ''));
        await panel.getByLabel(/^nom de l.invité 1(?!\d)/i).fill('Awa Diop');
        await panel.getByLabel(/^billets par numéro/i).selectOption('1');
        await panel.getByRole('button', { name: /^envoyer les invitations$/i }).click();
        const confirm = partner.getByRole('alertdialog', { name: /^confirmer l.envoi/i });
        await expect(confirm.getByText('Awa Diop', { exact: true }), 'colonne « Invité » de la confirmation').toBeVisible();
        const sent = await expectRoute(partner, 'POST', `/api/partner/events/${eventId}/invitations`, () => confirm.getByRole('button', { name: /^confirmer$/i }).click(), 200, 'invitation nommée');
        expect(sent, 'un billet pour un numéro').toMatchObject({ ok: true, ticket_count: 1, phone_count: 1 });

        const { data: invitations, error } = await serviceClient().from('tickets').select('id, user_id, guest_name, status').eq('event_id', eventId).eq('sale_channel', 'INVITATION');
        if (error) throw new Error(`[e2e] invitations de la grande soirée : ${error.message}`);
        expect((invitations ?? []).map((t) => `${String(t.guest_name)} ${String(t.user_id)} ${String(t.status)}`), 'invitation nommée sans porteur').toEqual(['Awa Diop null VALIDE']);
        guestTicket = String(invitations![0].id);
    });

    await test.step('3. SIMPLE épuisée puis réouverte : fiche et carte relues sans recharger', async () => {
        const visitorContext = await openAnonymousContext(browser, testInfo, 'clair');
        const catalog = adopt('visiteur-grande-soiree', visitorContext, await visitorContext.newPage());
        const sheet = adopt('visiteur-grande-soiree-fiche', visitorContext, await visitorContext.newPage());
        await catalog.goto(`/explore?q=${encodeURIComponent(title)}`);
        const card = catalog.locator('article').filter({ has: catalog.getByRole('heading', { name: title, exact: true }) });
        await expect(card, 'carte de la grande soirée au catalogue').toBeVisible({ timeout: 30_000 });
        await expect(card.getByText(fcfa(15_000)), 'SIMPLE épuisée : « À partir de 15 000 F CFA »').toBeVisible();
        await expect(card.getByText(/^(Complet|Dernières places)$/), 'aucun badge de stock sur la carte').toHaveCount(0);
        await sheet.goto(`/events/${eventId}`);
        const simpleLine = sheet.getByRole('listitem').filter({ has: sheet.getByRole('heading', { level: 3, name: 'SIMPLE', exact: true }) });
        await expect(simpleLine.getByText('Complet', { exact: true }), 'fiche : SIMPLE « Complet »').toBeVisible({ timeout: 30_000 });

        await partner.goto(editUrl);
        await openTicketing(partner);
        const quantity = categorySection(partner, 'SIMPLE').getByLabel(/^quantité mise en vente/i);
        await quantity.fill('4');
        await expectRoute(partner, 'PATCH', CATEGORY_ROUTE, () => categorySection(partner, 'SIMPLE').getByRole('button', { name: /^enregistrer la catégorie$/i }).click(), 409, 'SIMPLE à 4 sur une jauge de 27');
        await expect(categorySection(partner, 'SIMPLE').getByText(GRANDE_SOIREE_QUOTA_REFUSAL, { exact: true }).first(), 'refus de la jauge, texte exact').toBeVisible();
        await quantity.fill('2'); // brouillon rendu à sa valeur : la page se quitte sans garde

        await partner.goto(editUrl);
        const capacity = partner.getByLabel(/^jauge/i); // lot UX-A : « Jauge » (glossaire)
        await expect(capacity, 'jauge lue').toHaveValue('27');
        await capacity.fill('29');
        await expectRoute(partner, 'PUT', `/api/partner/events/${eventId}`, () => partner.getByRole('button', { name: /^enregistrer les modifications$/i }).click(), 200, 'jauge portée à 29');
        await openTicketing(partner);
        await categorySection(partner, 'SIMPLE').getByLabel(/^quantité mise en vente/i).fill('4');
        await expectRoute(partner, 'PATCH', CATEGORY_ROUTE, () => categorySection(partner, 'SIMPLE').getByRole('button', { name: /^enregistrer la catégorie$/i }).click(), 200, 'SIMPLE portée à 4');

        // Sans recharger : la fiche et la carte suivent le temps réel (consigne 5)
        await expect(simpleLine.getByText('Plus que 2 places', { exact: true }), 'fiche relue en direct : SIMPLE « Plus que 2 places »').toBeVisible({ timeout: 45_000 });
        await expect(card.getByText(fcfa(5_000)), 'carte relue en direct : « À partir de 5 000 F CFA »').toBeVisible({ timeout: 45_000 });
        await expect(card.getByText(/^(Complet|Dernières places)$/), 'aucun badge : 18 VIP restent au-dessus du seuil (X6)').toHaveCount(0);
    });

    await test.step('4. double entrée : SIMPLE#1 vert à la Porte Nord, puis « Déjà utilisé » à la Porte Sud', async () => {
        await north.goto('/controller/scanner');
        await chooseEvent(north, title, /^Votre porte : Porte Nord · Entrée générale \(Entrée\)\./, false);
        await startControl(north, title);
        await scanShown(north, await livePayload(client, simple[0]), 'SIMPLE#1 à la Porte Nord', 'valid', async (o) => {
            await expect(o).toHaveAttribute('data-scan-category', 'accepte');
            await expect(o.getByText('SIMPLE', { exact: true }), 'catégorie').toBeVisible();
            await expect(o.getByText('Zone : Entrée générale · Porte Nord', { exact: true }), 'zone et porte').toBeVisible();
        });
        expect(await ticketStatus(simple[0]), 'SIMPLE#1 composté').toBe('UTILISE');

        await k2Page.goto('/controller/scanner');
        await chooseEvent(k2Page, title, /^Votre porte : Porte Sud · Entrée générale \(Entrée\)\./, true);
        await startControl(k2Page, title);
        await scanShown(k2Page, usedPayload(simple[0], 'SIMPLE#1 à la Porte Sud'), 'SIMPLE#1 à la Porte Sud', 'already_used', async (o) => {
            await expect(o.getByText(/^Déjà utilisé à \d{1,2}:\d{2}, Porte Nord$/), 'heure et porte de la première entrée (X5)').toBeVisible();
        });
    });

    await test.step('5. K2 à « Accès carré » : mauvaise zone, pas encore entré ; VIP à la Porte Nord avec sa consigne ; accès autorisé', async () => {
        await chooseMore(k2Page, /^changer d’événement$/i);
        await chooseEvent(k2Page, title, /^Votre porte : Porte Sud · Entrée générale \(Entrée\)\./, true);
        await k2Page.getByRole('button', { name: /^changer de porte$/i }).click();
        const picker = k2Page.getByRole('dialog', { name: /^choisir ma porte$/i });
        await expect(picker).toBeVisible();
        await picker.getByRole('radio', { name: /^Accès carré · Carré VIP \(Contrôle de zone\)$/ }).check();
        await expectRoute(k2Page, 'POST', '/api/controller/gate', () => picker.getByRole('button', { name: /^enregistrer cette porte$/i }).click(), 200, 'K2 passe à « Accès carré »');
        await expect(picker).toBeHidden();
        await chooseEvent(k2Page, title, /^Votre porte : Accès carré · Carré VIP \(Contrôle de zone\)\./, true);
        await startControl(k2Page, title);

        const wrong = await scanShown(k2Page, usedPayload(simple[0], 'SIMPLE#1 à l’accès du carré'), 'SIMPLE#1 à l’accès du carré', 'wrong_zone', async (o) => {
            await expect(o).toHaveAttribute('data-scan-category', 'oriente');
            await expect(o.getByText('Accès refusé : billet SIMPLE', { exact: true }), 'mauvaise zone').toBeVisible();
            await expect(o.getByText('Présentez-vous à : Entrée générale', { exact: true })).toBeVisible();
        });
        await expect.poll(async () => (await probeVibrations(k2Page)).filter((v) => v.at >= wrong.armedAt).map((v) => v.pattern.join(',')),
            { message: 'vibration orange de la mauvaise zone', timeout: 10_000 }).toContain('250,100,250');
        await scanShown(k2Page, await livePayload(client, vip), 'VIP jamais entré à l’accès du carré', 'not_entered', async (o) => {
            await expect(o).toHaveAttribute('data-scan-category', 'oriente');
            await expect(o.getByText('Pas encore entré', { exact: true })).toBeVisible();
            await expect(o.getByText('Passez d’abord par : Entrée générale', { exact: true })).toBeVisible();
        });
        expect(await ticketStatus(vip), 'un contrôle de zone ne composte jamais').toBe('VALIDE');
        await scanShown(north, await livePayload(client, vip), 'VIP à la Porte Nord', 'valid', async (o) => {
            await expect(o.getByText('VIP', { exact: true }), 'catégorie').toBeVisible();
            await expect(o.getByText(GRANDE_SOIREE_VIP_INSTRUCTION, { exact: true }), 'consigne de VIP').toBeVisible();
            await expect(o.getByText('Zone : Entrée générale · Porte Nord', { exact: true })).toBeVisible();
        });
        await scanShown(k2Page, usedPayload(vip, 'VIP entré, à l’accès du carré'), 'VIP entré, à l’accès du carré', 'zone_ok', async (o) => {
            await expect(o).toHaveAttribute('data-scan-category', 'accepte');
            await expect(o.getByText('Accès autorisé', { exact: true })).toBeVisible();
            await expect(o.getByText('Zone : Carré VIP', { exact: true })).toBeVisible();
            await expect(o.getByText(/^Entré à \d{1,2}:\d{2}, Porte Nord$/)).toBeVisible();
        });
    });

    await test.step('6. Porte Nord : liste des invités, « Awa Diop », pièce vérifiée, entrée validée ; plus rien à valider ensuite', async () => {
        await chooseMore(north, /^liste des invités/i);
        const search = north.getByRole('region', { name: /^liste des invités$/i });
        await expect(search).toBeVisible();
        await search.getByLabel(/^numéro de l.invité/i).fill(guestDigits);
        await expectRoute(north, 'POST', '/api/controller/scan/guests', () => search.getByRole('button', { name: /^rechercher$/i }).click(), 200, 'recherche par les 4 derniers chiffres');
        const found = search.getByRole('list', { name: /^invités trouvés$/i }).getByRole('listitem');
        await expect(found, 'un invité trouvé').toHaveCount(1);
        for (const text of ['Awa Diop', 'VIP', '1 billet']) await expect(found.getByText(text, { exact: true }), `carte de l’invité : « ${text} »`).toBeVisible();
        await found.getByRole('button', { name: /^choisir$/i }).click();
        await expect(north.getByText('Vérifiez la pièce d’identité', { exact: true })).toBeVisible();
        const verified = north.getByRole('checkbox', { name: /^j.ai vérifié la pièce d.identité$/i });
        await expect(verified, 'case décochée').not.toBeChecked();
        const admit = north.getByRole('button', { name: /^valider l.entrée d.une personne$/i });
        await expect(admit, 'validation impossible sans la pièce').toBeDisabled();
        await verified.check();
        await admit.click();
        const overlay = north.locator('[data-scan-state="result"][data-scan-result="valid"]');
        await expect(overlay, 'invitée validée par la liste').toBeVisible({ timeout: 30_000 });
        await expect(overlay.getByText('Awa Diop', { exact: true }).first(), 'porteur : nom de l’invitée').toBeVisible();
        await expect(overlay.getByText('Invitation', { exact: true }), 'badge Invitation').toBeVisible();
        await resultClosed(north);
        expect(await ticketStatus(guestTicket), 'invitation compostée').toBe('UTILISE');
        const { data: transfers, error } = await serviceClient().from('ticket_transfers').select('status').eq('ticket_id', guestTicket);
        if (error) throw new Error(`[e2e] transfert de l’invitation : ${error.message}`);
        expect((transfers ?? []).map((t) => String(t.status)), 'transfert clos ADMITTED').toEqual(['ADMITTED']);

        await search.getByLabel(/^numéro de l.invité/i).fill(guestDigits);
        await expectRoute(north, 'POST', '/api/controller/scan/guests', () => search.getByRole('button', { name: /^rechercher$/i }).click(), 200, 'nouvelle recherche');
        await expect(search.getByText('Aucune invitation non utilisée pour ce numéro.', { exact: true }), 'plus aucun billet à valider').toBeVisible();
        await search.getByRole('button', { name: /^fermer la liste$/i }).click();
    });

    await test.step('7. pilotage, onglet Entrées : zone, porte, catégorie, origine ; liste des invités ; refus par motif', async () => {
        await partner.goto(`/partner/events/${eventId}?tab=entrees`);
        await expect(partner.getByRole('tab', { name: /^entrées/i })).toHaveAttribute('aria-selected', 'true');
        const panel = partner.getByRole('tabpanel');
        for (const heading of ['Par zone', 'Par porte', 'Par catégorie', 'Par origine', 'Refus par motif', 'Validations par la liste des invités']) {
            await expect(panel.getByRole('heading', { name: heading, exact: true }), `section « ${heading} »`).toBeVisible({ timeout: 30_000 });
        }
        await expect(kpi(panel, /^liste des invités$/i), 'validations par la liste des invités : 1').toContainText(/(^|\D)1(\D|$)/);
        await expect(panel.getByRole('region', { name: 'Validations par la liste des invités', exact: true }).getByText('Awa Diop').filter({ visible: true }).first(),
            'invitée dans les validations par la liste').toBeVisible();
        const reasons = panel.getByRole('list', { name: 'Refus par motif', exact: true }).getByRole('listitem');
        await expect(reasons, 'trois motifs de refus').toHaveCount(3);
        for (const label of ['Mauvaise zone', 'Pas encore entré', 'Billet déjà utilisé']) {
            await expect(reasons.filter({ hasText: label }), `refus « ${label} » : 1`).toHaveText(new RegExp(`^${escapeRe(label)}\\s*1 refus$`));
        }
    });

    await test.step('8. invariants (a) à (w), puis x1 à x13', async () => {
        await assertInvariants('recette-grande-soiree');
    });
});

/** Réglage de l'appareil du scanner (1 000 à 3 000 ms) : le vert reste 3 s, le temps de lire la bande, la consigne et la zone. */
function holdGreenThreeSeconds(): void {
    if (window.location.protocol.startsWith('http')) window.localStorage.setItem('ev_scanner_auto_return_ms', '3000');
}

/** Scanner d'un contrôleur (sonde des lectures, vert tenu 3 s) : rôle du seed, ou sans session pour K2 (connexion à l'écran). */
async function scannerPage(browser: Browser, testInfo: TestInfo, role: RoleKey | null): Promise<Page> {
    const context = role ? await openRoleContext(browser, testInfo, role, 'sombre') : await openAnonymousContext(browser, testInfo, 'sombre');
    await context.addInitScript(installScanProbe);
    await context.addInitScript(holdGreenThreeSeconds);
    return adopt(role ? `${role}-grande-soiree` : 'K2', context, await context.newPage());
}

/** Étape « Billets » du formulaire d'édition (EventTicketingManager). */
async function openTicketing(page: Page): Promise<void> {
    await page.getByRole('navigation', { name: /^étapes du formulaire$/i }).getByRole('button', { name: /billetterie/i }).click();
    await expect(page.getByRole('heading', { name: /^billetterie$/i })).toBeVisible();
}

/** Bloc d'une catégorie enregistrée, repéré par son titre exact. */
function categorySection(page: Page, name: string): Locator {
    return page.locator('section').filter({ has: page.getByRole('heading', { level: 3, name, exact: true }) });
}

/** Case d'une catégorie dans l'éditeur des zones : « VIP · Or », « SIMPLE » (nom, puis couleur nommée s'il y en a une). */
function categoryBox(name: string): RegExp {
    return new RegExp(`^${escapeRe(name)}(?: ·|$)`);
}

/**
 * Porte d'un contrôleur de l'équipe (liste « Porte », droit de changer) dans la fenêtre « Modifier », enregistrée par PATCH
 * /api/partner/team/settings (finition 1, E-14 : un seul « Enregistrer » ; recalé, signalé). La ligne en donne le résumé.
 */
async function setGate(page: Page, team: Locator, firstName: string, gateLabel: string, canChange: boolean): Promise<void> {
    const card = team.getByRole('row').filter({ hasText: firstName }).first();
    await expect(card, `ligne de ${firstName} dans l’équipe`).toBeVisible({ timeout: 30_000 });
    await card.getByRole('button', { name: /^modifier$/i }).first().click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel(/^porte$/i).selectOption({ label: gateLabel.replace(' — ', ' · ') });
    const allowed = dialog.getByRole('switch', { name: /^peut changer de porte/i });
    if ((await allowed.getAttribute('aria-checked')) !== String(canChange)) await allowed.click();
    await expect(allowed, `droit de changer de porte de ${firstName}`).toHaveAttribute('aria-checked', String(canChange));
    await expectRoute(page, 'PATCH', '/api/partner/team/settings', () => dialog.getByRole('button', { name: /^enregistrer$/i }).click(), 200, `porte de ${firstName}`);
    await expect(card.getByText(`Porte : ${gateLabel.replace(' — ', ' · ')}`).first(), `porte de ${firstName} enregistrée`).toBeVisible();
}

/** Écran « Commencer le contrôle » : événement choisi, porte annoncée (zone et type), « Changer de porte » selon le droit. */
async function chooseEvent(page: Page, title: string, gateLine: RegExp, canChangeGate: boolean): Promise<void> {
    await expect(page.getByRole('heading', { level: 1, name: /^commencer le contr[ôo]le$/i }), 'écran « Commencer le contrôle »').toBeVisible({ timeout: 45_000 });
    const radio = page.getByRole('radio', { name: new RegExp(escapeRe(title)) });
    await radio.check();
    await expect(radio).toBeChecked();
    await expect(page.getByText(gateLine).first(), `porte annoncée : ${gateLine.source}`).toBeVisible({ timeout: 30_000 });
    await expect(page.getByRole('button', { name: /^changer de porte$/i }), `« Changer de porte » ${canChangeGate ? 'proposé' : 'absent'}`).toHaveCount(canChangeGate ? 1 : 0);
}

/** « Commencer le contrôle », mode caméra, flux vidéo en lecture (comme openScanner, sans revenir à l'écran de départ). */
async function startControl(page: Page, title: string): Promise<void> {
    await page.getByRole('button', { name: /^commencer le contr[ôo]le$/i }).click();
    await expectScanMode(page, 'camera', `contrôle de « ${title} »`); // lot « Pouce » : la caméra est prête, sans bascule à toucher
    await expect(page.getByText(title).filter({ visible: true }).first(), `contrôle de « ${title} »`).toBeVisible();
    await videoPlaying(page, `contrôle de « ${title} »`);
}

/**
 * QR du pas courant d'un billet DÉJÀ COMPOSTÉ : la route live-code du porteur refuse un billet UTILISE (409, depuis le
 * lot 4 ; run 132, étape 4), le porteur montrerait l'écran de son billet utilisé. Calculé comme la série « déjà utilisé »
 * du terrain (computedPayload, lib/security/totp.ts et le secret de la base locale) ; statut UTILISE exigé.
 */
function usedPayload(ticketId: string, what: string): string {
    const out = computedPayload(ticketId);
    expect(out.status, `${what} : billet composté avant sa relecture`).toBe('UTILISE');
    return out.payload;
}

/** QR présenté, plein écran du résultat attendu et lu (lignes exactes de C.2.4), puis refermé ; rend la lecture de la sonde. */
async function scanShown(page: Page, payload: string, what: string, expected: string, read: (overlay: Locator) => Promise<void>): Promise<ProbeRecord> {
    const { record } = await presentPayload(page, payload, what);
    const overlay = page.locator(`[data-scan-state="result"][data-scan-result="${expected}"]`);
    await expect(overlay, `${what} : « ${expected} » attendu (sonde : « ${record.result ?? '—'} »)`).toBeVisible();
    await read(overlay);
    await resultClosed(page);
    return record;
}

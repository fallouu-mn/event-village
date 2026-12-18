/**
 * Design 1c (point 1) — pages du contrôle responsive (e2e/responsive.spec.ts, phase « responsive », job « responsive » de
 * .github/workflows/verify.yml).
 *
 * Toutes les pages publiques (et l'espace client), de l'organisatrice, de l'administration et du contrôleur, chacune
 * vérifiée à 320, 360, 390, 768, 1024 et 1440 px de large ; le scanner aussi en paysage. Une page = une adresse et un
 * rôle ; `ready` attend le contenu utile (titre de niveau 1 par défaut), `actions` amène l'état à contrôler.
 *
 * Exclusions déclarées (vérifiées par tests/schema/design1c-responsive.test.ts : toute page de app/ est soit listée ici,
 * soit exclue avec sa raison) :
 *  - menus, commandes et produits : écrans des services fermés, hors de ce contrôle (consigne du design 1c : ne pas y
 *    toucher) ;
 *  - redirections pures (/partner, /admin, /scan, /partner/halls/reservations ; lot 11b : /restaurants/[id]/tables et le
 *    lien court /t/[code]) ;
 *  - pages à jeton à usage unique ou de démonstration interne (activation, réclamation d'un billet, vitrine du design).
 *
 * Lot 10b : les douze pages des salles de fête sont contrôlées (client : catalogue, fiche d'une salle validée, mes
 * réservations, une réservation ; organisatrice : mes salles, ajout, fiche et calendrier, modification, détail d'une
 * réservation, recettes ; super-administrateur : salles à valider, fiche d'une salle en attente). Données : salles et
 * réservation du seed de démonstration (DemoIds.halls, graine v5). Les pages du client et de l'organisatrice (`salles`)
 * tournent interrupteur features.halls_enabled ouvert, sous le verrou de e2e/support/halls-switch.ts ; celles de
 * l'administration n'en dépendent pas.
 *
 * Lot 11b : exclusions des tables retirées ; les pages des tables sont contrôlées (client : recherche, fiche d'un
 * établissement validé, avec et sans plan de salle et devis, mes réservations, une réservation en attente de paiement,
 * une réservation confirmée ouverte depuis le rappel ; établissement : mes établissements, planning du jour du restaurant
 * et du Petit Jardin (demande à accepter), détail d'une demande, recettes, création, modification, plan de salle,
 * fermetures ; super-administrateur : établissements à valider, fiche d'un établissement en attente). Données : graine v6
 * (DemoIds.tables). Le champ `salles` devient `services` : toutes les pages des salles et des tables (administration des
 * tables comprise, pour des captures cohérentes) tournent interrupteurs features.halls_enabled et features.tables_enabled
 * ouverts, sous le verrou de e2e/support/services-switch.ts (ancien halls-switch.ts).
 */
import { expect, type BrowserContext, type Page } from '@playwright/test';
import { expectPilotage, expectScanMode, type Pilotage } from './pouce';
import type { CaptureRole } from './fixtures';
import { readDemoIds, type DemoHallKey, type DemoIds, type DemoTableReservationKey, type DemoVenueKey } from './demo-ids';

export type ResponsiveGroup = 'public' | 'organisatrice' | 'administration' | 'scanner';

export interface ResponsivePage {
    id: string;
    titre: string;
    groupe: ResponsiveGroup;
    role: CaptureRole;
    needsIds?: boolean;
    path: (ids: DemoIds | null) => string;
    /** Contenu utile affiché (défaut : un titre de niveau 1 visible). */
    ready?: (page: Page) => Promise<void>;
    /** État à contrôler (onglet, fenêtre ouverte…), rejoué après chaque chargement. */
    actions?: (page: Page) => Promise<void>;
    /** Caméra simulée (scanner démarré). */
    fakeCamera?: boolean;
    /** Contrôle aussi en paysage (scanner). */
    paysage?: boolean;
    /** Statut HTTP attendu du document (404 de la page introuvable). */
    expectStatus?: number;
    /** Références légitimes à ne pas lire comme des valeurs techniques (même mécanisme que les captures, lot UX-B : référence de paiement). */
    references?: readonly RegExp[];
    /** Requêtes en échec attendues (404 d'une page introuvable). */
    allowFailures?: RegExp[];
    /**
     * Lot 10b, généralisé au lot 11b (ancien champ `salles`) : page des services, salles de fête (app/halls,
     * app/partner/halls) ou tables (app/tables, app/partner/tables, app/admin/venues), en 404 pour une partie d'entre elles
     * tant que l'interrupteur de leur service est fermé : features.halls_enabled et features.tables_enabled ouverts le temps
     * du test, sous le verrou entre les workers (e2e/support/services-switch.ts).
     */
    services?: boolean;
}

/** Largeurs contrôlées, et hauteur de la fenêtre à chaque largeur (téléphones, tablette portrait, tablette paysage, ordinateur). */
export const RESPONSIVE_WIDTHS = [
    { width: 320, height: 568 },
    { width: 360, height: 800 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
    { width: 1440, height: 900 },
] as const;

/** Largeurs capturées (en clair et en sombre). */
export const RESPONSIVE_CAPTURE_WIDTHS: readonly number[] = [360, 768, 1440];

/** Paysage du scanner : téléphone tenu en largeur (petit et moyen). */
export const RESPONSIVE_LANDSCAPE = [
    { width: 640, height: 360 },
    { width: 844, height: 390 },
] as const;

/** Au plus cette largeur : téléphone (tableaux interdits, cartes attendues). */
export const PHONE_MAX_WIDTH = 390;

function ids(i: DemoIds | null): DemoIds {
    if (!i) throw new Error('[e2e] page dépendant du seed de démonstration appelée sans identifiants');
    return i;
}

async function title(page: Page): Promise<void> {
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
}

function pilotage(key: keyof DemoIds['events'], tab?: string) {
    return (i: DemoIds | null) => `/partner/events/${ids(i).events[key].id}${tab ? `?tab=${tab}` : ''}`;
}

async function rubriqueShown(page: Page, where: Pilotage): Promise<void> {
    await title(page);
    await expectPilotage(page, where);
}

async function scannerStart(page: Page): Promise<void> {
    await expect(page.getByRole('heading', { level: 1, name: /^commencer le contr[ôo]le$/i })).toBeVisible({ timeout: 30_000 });
}

async function scannerStarted(page: Page): Promise<void> {
    // Rechargé à chaque largeur : le scanner reprend le contrôle déjà démarré (reprise du lot 7, A10) ; l'écran de départ
    // n'apparaît qu'au premier chargement (run 439 : attente de l'écran de départ à 360 px, jamais affiché).
    const start = page.getByRole('heading', { level: 1, name: /^commencer le contr[ôo]le$/i });
    const camera = page.locator('[data-scan-mode]');
    await expect(start.or(camera).first()).toBeVisible({ timeout: 30_000 });
    if (await start.isVisible()) await page.getByRole('button', { name: /^commencer le contr[ôo]le$/i }).click();
    // Reprise : la caméra attend le geste « Reprendre le contrôle » (A10)
    const resume = page.getByRole('button', { name: /^reprendre le contr[ôo]le$/i });
    const needsResume = await resume.waitFor({ state: 'visible', timeout: 3_000 }).then(() => true, () => false); // absent : caméra déjà relancée
    if (needsResume) await resume.click();
    await expectScanMode(page, 'camera');
    await page.waitForFunction(() => Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2), null, { timeout: 30_000 });
}

// ── Lot 10b : salles de fête (salles et réservation du seed de démonstration, DemoIds.halls) ──────────────

/**
 * Préchargement de « Voir le détail » de la notification « Réservation demandée » du client (graine v5) : 404 tant que
 * l'interrupteur des salles est fermé. Même motif que HALL_RESERVATION_PREFETCH de screens.ts (recopié : ce module reste
 * sans dépendance vers les écrans, il est lu par tests/schema/design1c-responsive.test.ts).
 */
const HALL_RESERVATION_PREFETCH = /\/halls\/reservations\/[0-9a-f-]{36}(\?_rsc=[^/]*)?$/;

function hallOf(i: DemoIds | null, key: DemoHallKey): DemoIds['halls'][DemoHallKey] {
    return ids(i).halls[key];
}

async function titled(page: Page, name: RegExp | string): Promise<void> {
    const heading = typeof name === 'string'
        ? page.getByRole('heading', { level: 1, name, exact: true })
        : page.getByRole('heading', { level: 1, name });
    await expect(heading).toBeVisible({ timeout: 30_000 });
}

/** Titre de niveau 1 : nom d'une salle du seed (lu dans demo-ids.json, comme l'adresse de la page). */
function hallTitle(key: DemoHallKey) {
    return async (page: Page): Promise<void> => { await titled(page, readDemoIds().halls[key].name); };
}

async function hallsCatalogReady(page: Page): Promise<void> {
    await titled(page, /^salles de fête$/i);
    const name = readDemoIds().halls.validee.name;
    await expect(page.getByRole('heading', { level: 3, name, exact: true }), `salle « ${name} » au catalogue`).toBeVisible();
}

async function myHallReservationsReady(page: Page): Promise<void> {
    await titled(page, /^mes réservations$/i);
    await expect(page.getByRole('tab', { name: /^à venir/i, selected: true })).toBeVisible();
    const name = readDemoIds().halls.validee.name;
    await expect(page.getByRole('heading', { level: 3, name, exact: true }), `réservation de « ${name} » en attente de paiement`).toBeVisible();
}

async function partnerHallsReady(page: Page): Promise<void> {
    await titled(page, /^mes salles$/i);
    const { validee, enAttente, refusee } = readDemoIds().halls;
    for (const h of [validee, enAttente, refusee]) {
        await expect(page.getByRole('heading', { level: 2, name: h.name, exact: true }), `salle « ${h.name} » (${h.validationStatus})`).toBeVisible();
    }
}

async function partnerHallSheetReady(page: Page): Promise<void> {
    await hallTitle('validee')(page);
    const calendar = page.locator('#calendrier');
    await expect(calendar.getByRole('heading', { level: 2, name: /^calendrier des réservations$/i })).toBeVisible();
    await expect(calendar.locator('[aria-busy="true"]'), 'réservations du mois chargées').toHaveCount(0, { timeout: 30_000 });
}

async function adminHallsReady(page: Page): Promise<void> {
    await titled(page, /^salles à valider$/i);
    const name = readDemoIds().halls.enAttente.name;
    await expect(page.getByRole('link', { name, exact: true }).filter({ visible: true }).first(), `salle « ${name} » en attente de validation`).toBeVisible();
}

// ── Lot 11b : tables (établissements, réservations et fermeture du seed de démonstration, DemoIds.tables) ──────

function venueOf(i: DemoIds | null, key: DemoVenueKey): DemoIds['tables'][DemoVenueKey] {
    return ids(i).tables[key];
}

function tableReservationOf(i: DemoIds | null, key: DemoTableReservationKey): DemoIds['tables']['reservations'][DemoTableReservationKey] {
    return ids(i).tables.reservations[key];
}

/** Titre de niveau 1 : nom d'un établissement du seed (lu dans demo-ids.json, comme l'adresse de la page). */
function venueTitle(key: DemoVenueKey) {
    return async (page: Page): Promise<void> => { await titled(page, readDemoIds().tables[key].name); };
}

/**
 * Fiche du restaurant, choix dans l'adresse (booking-choice) : jour de la réservation en attente de paiement du seed, 20:00,
 * 4 personnes ; plan de salle au créneau (table de la réservation du seed prise) et devis de la base.
 */
function venueChoicePath(i: DemoIds | null): string {
    const day = tableReservationOf(i, 'attentePaiement').date;
    return `/tables/${venueOf(i, 'restaurant').id}?${new URLSearchParams({ date: day, time: '20:00', guests: '4' }).toString()}`;
}

async function tablesSearchReady(page: Page): Promise<void> {
    await titled(page, /^réserver une table$/i);
    const name = readDemoIds().tables.restaurant.name;
    await expect(page.getByRole('heading', { level: 3, name, exact: true }), `établissement « ${name} » dans la recherche`).toBeVisible({ timeout: 30_000 });
}

async function venueSheetReady(page: Page): Promise<void> {
    await venueTitle('restaurant')(page);
    await expect(page.getByRole('heading', { level: 2, name: /^réserver une table$/i })).toBeVisible();
}

async function venueSheetPlanReady(page: Page): Promise<void> {
    await venueSheetReady(page);
    const name = readDemoIds().tables.restaurant.name;
    await expect(page.getByRole('group', { name: `Plan de salle de ${name} à 20 h`, exact: true }), 'plan de salle au créneau choisi').toBeVisible({ timeout: 30_000 });
    await expect(page.getByText(/^total à payer$/i).first(), 'devis de la base (acompte de 4 personnes)').toBeVisible({ timeout: 30_000 });
}

async function myTableReservationsReady(page: Page): Promise<void> {
    await titled(page, /^mes réservations$/i);
    await expect(page.getByRole('tab', { name: /^à venir/i, selected: true })).toBeVisible();
    const { restaurant, jardin } = readDemoIds().tables;
    for (const v of [restaurant, jardin]) {
        await expect(page.getByRole('heading', { level: 3, name: v.name, exact: true }).first(), `réservation à « ${v.name} »`).toBeVisible();
    }
}

async function reminderReady(page: Page): Promise<void> {
    await venueTitle('jardin')(page);
    await expect(page.getByRole('heading', { level: 2, name: /^votre table vous attend à /i }), 'carte du rappel').toBeVisible();
}

async function partnerVenuesReady(page: Page): Promise<void> {
    await titled(page, /^mes établissements$/i);
    const t = readDemoIds().tables;
    for (const v of [t.restaurant, t.bar, t.espace, t.jardin]) {
        await expect(page.getByRole('heading', { level: 2, name: v.name, exact: true }), `établissement « ${v.name} » (${v.validationStatus})`).toBeVisible({ timeout: 30_000 });
    }
}

/** Planning du jour : nom de l'établissement, puis la frise du jour chargée (et la demande à accepter du Petit Jardin). */
function planningReady(key: DemoVenueKey, withRequest = false) {
    return async (page: Page): Promise<void> => {
        await venueTitle(key)(page);
        await expect(page.locator('#planning-frise'), 'frise du jour').toBeVisible({ timeout: 30_000 });
        if (withRequest) await expect(page.getByRole('heading', { level: 2, name: /^une demande à accepter$/i }), 'demande du client').toBeVisible({ timeout: 30_000 });
    };
}

/** Détail d'une réservation côté établissement : « 2 personnes à 19 h 30 » (personnes et heure de la réservation du seed). */
function partnerReservationReady(key: DemoTableReservationKey, guests: number) {
    return async (page: Page): Promise<void> => {
        const [h, m] = readDemoIds().tables.reservations[key].time.split(':');
        const hm = m === '00' ? `${Number(h)} h` : `${Number(h)} h ${m}`;
        await titled(page, `${guests} personne${guests > 1 ? 's' : ''} à ${hm}`);
    };
}

async function planEditorReady(page: Page): Promise<void> {
    await titled(page, /^plan de salle$/i);
    const name = readDemoIds().tables.restaurant.name;
    await expect(page.getByRole('group', { name: `Plan de salle de ${name}`, exact: true }), 'plan de salle placé').toBeVisible({ timeout: 30_000 });
}

async function closuresReady(page: Page): Promise<void> {
    await titled(page, /^fermetures exceptionnelles$/i);
    await expect(page.getByRole('heading', { name: /^fermetures à venir$/i })).toBeVisible({ timeout: 30_000 });
}

async function adminVenuesReady(page: Page): Promise<void> {
    await titled(page, /^établissements à valider$/i);
    const name = readDemoIds().tables.bar.name;
    await expect(page.getByRole('link', { name, exact: true }).filter({ visible: true }).first(), `établissement « ${name} » en attente de validation`).toBeVisible({ timeout: 30_000 });
}

const P = (p: Omit<ResponsivePage, 'groupe'>): Omit<ResponsivePage, 'groupe'> => p;

/** Finition 5 (point 2) : identifiant qu'aucun objet ne porte, pour contrôler la page « Cet élément n'est plus disponible ». */
const OBJET_ABSENT = '00000000-0000-4000-8000-000000000f05';
const pagePlusDisponible = async (page: Page): Promise<void> => {
    await expect(page.getByRole('heading', { level: 1, name: 'Cet élément n’est plus disponible' })).toBeVisible({ timeout: 30_000 });
};

const PUBLIQUES: Array<Omit<ResponsivePage, 'groupe'>> = [
    P({ id: 'accueil', titre: 'Accueil', role: 'anonyme', path: () => '/' }),
    // Lot design 2c (décision 7) : l'accueil connecté aussi (le bloc « Comment ça marche » y est masqué) ;
    // avec ou sans mise en avant selon le seed de démonstration de la CI.
    P({ id: 'accueil-connecte', titre: 'Accueil (connecté)', role: 'client', path: () => '/' }),
    P({ id: 'explorer', titre: 'Explorer', role: 'anonyme', path: () => '/explore' }),
    P({ id: 'fiche', titre: 'Fiche d’un événement publié', role: 'anonyme', needsIds: true, path: (i) => `/events/${ids(i).events.publie.id}` }),
    P({ id: 'fiche-en-cours', titre: 'Fiche d’un événement en cours', role: 'anonyme', needsIds: true, path: (i) => `/events/${ids(i).events.ceSoir.id}` }),
    P({
        id: 'fiche-introuvable', titre: 'Événement introuvable', role: 'anonyme', path: () => '/events/00000000-0000-4000-8000-000000000404',
        expectStatus: 404, allowFailures: [/\/api\/events\/[0-9a-f-]{36}(\?.*)?$/, /\/events\/[0-9a-f-]{36}$/],
    }),
    // Lot 13f-1 : désabonnement en un clic depuis un message de campagne (lien inconnu ici : la page dit qu'il n'est plus valable)
    P({ id: 'desabonnement', titre: 'Désabonnement en un clic', role: 'anonyme', path: () => '/d/Ab3De6Gh9K', allowFailures: [/\/api\/d\/[A-Za-z0-9]{10}$/] }),
    P({ id: 'connexion', titre: 'Connexion', role: 'anonyme', path: () => '/login' }),
    P({ id: 'inscription', titre: 'Inscription', role: 'anonyme', path: () => '/register' }),
    P({ id: 'mot-de-passe-oublie', titre: 'Mot de passe oublié', role: 'anonyme', path: () => '/forgot-password' }),
    P({ id: 'inscription-partenaire', titre: 'Inscription de l’organisatrice', role: 'anonyme', path: () => '/partner/register' }),
    P({ id: 'aide', titre: 'Aide', role: 'anonyme', path: () => '/aide' }),
    // Lot 13a-1 : page publique des offres (cartes en défilement horizontal sur téléphone)
    P({ id: 'offres', titre: 'Offres pour les professionnels', role: 'anonyme', path: () => '/offres' }),
    // Lot 13e : recherche des prestataires, ouverture d'un espace professionnel depuis un compte client, avis sur un billet utilisé
    P({ id: 'prestataires', titre: 'Prestataires — recherche', role: 'anonyme', path: () => '/explore/prestataires' }),
    P({ id: 'pro-ouvrir', titre: 'Ouvrir mon espace professionnel (compte client)', role: 'client', path: () => '/pro/ouvrir' }),
    P({ id: 'avis-billet', titre: 'Donner mon avis (billet utilisé)', role: 'client', needsIds: true, path: (i) => `/avis/${ids(i).tickets.clientUtilise}` }),
    // Lot « Légal A » : pages légales publiques (pied de page commun compris), versions, signalement, reçu, encadré avant paiement
    P({ id: 'conditions', titre: 'Conditions générales', role: 'anonyme', path: () => '/conditions' }),
    P({ id: 'confidentialite', titre: 'Politique de confidentialité', role: 'anonyme', path: () => '/confidentialite' }),
    P({ id: 'mentions-legales', titre: 'Mentions légales', role: 'anonyme', path: () => '/mentions-legales' }),
    P({ id: 'conditions-versions', titre: 'Conditions générales — versions publiées', role: 'anonyme', path: () => '/conditions/versions' }),
    P({ id: 'conditions-version', titre: 'Conditions générales — version 1.0', role: 'anonyme', path: () => '/conditions/versions/1.0' }),
    P({ id: 'signaler', titre: 'Signaler un contenu', role: 'client', needsIds: true, path: (i) => `/signaler?type=EVENT&id=${ids(i).events.publie.id}` }),
    P({ id: 'recu', titre: 'Reçu d’un paiement', role: 'client', needsIds: true, path: (i) => `/recu/${ids(i).payments.success}` }),
    P({
        id: 'paiement-encadre', titre: 'Paiement de billets — encadré avant paiement (pas de rétractation, cases)', role: 'client', needsIds: true,
        path: (i) => `/events/${ids(i).events.ceSoir.id}`,
        ready: async (page) => { await expect(page.getByRole('button', { name: /^ajouter un billet standard/i }).first()).toBeVisible({ timeout: 30_000 }); },
        actions: async (page) => {
            await page.getByRole('button', { name: /^ajouter un billet standard/i }).first().click();
            await page.getByRole('button', { name: /^acheter/i }).click(); // lot « Pouce », côté client (décision 6, modification signalée) : un seul « Acheter » à l'écran, « Acheter (1) » dans la barre du téléphone
            const dialog = page.getByRole('dialog').or(page.getByRole('alertdialog'));
            await expect(dialog.getByTestId('payment-terms')).toBeVisible({ timeout: 30_000 });
        },
    }),
    P({ id: 'hors-ligne', titre: 'Page hors ligne', role: 'anonyme', path: () => '/hors-ligne' }),
    P({ id: 'mes-billets', titre: 'Mes billets', role: 'client', path: () => '/tickets?tab=a-venir' }),
    P({ id: 'billet-hors-ligne', titre: 'Billet hors ligne', role: 'client', needsIds: true, path: (i) => `/billet/hors-ligne?id=${encodeURIComponent(ids(i).tickets.clientVeille)}`, ready: async (page) => { await expect(page.locator('main').first()).toBeVisible(); } }),
    P({ id: 'paiement', titre: 'Suivi d’un paiement', role: 'client', needsIds: true, references: [/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/], path: (i) => `/paiement/${ids(i).payments.pending}` }),
    // Finition 5 (point 2) : pages d'arrivée des avis (un billet du compte ; objet absent, d'autrui ou deviné)
    P({ id: 'billet-arrivee-avis', titre: 'Mon billet (arrivée d’un avis)', role: 'client', needsIds: true, path: (i) => `/tickets/${ids(i).tickets.clientValide}` }),
    P({ id: 'retrait-plus-disponible', titre: 'Retrait plus disponible (portefeuille)', role: 'client', path: () => `/wallet/retraits/${OBJET_ABSENT}`, ready: pagePlusDisponible }),
    P({ id: 'profil', titre: 'Profil', role: 'client', path: () => '/profile' }),
    P({ id: 'profil-paiements', titre: 'Mes paiements', role: 'client', path: () => '/profile/payments' }),
    P({ id: 'profil-notifications', titre: 'Réglages des notifications', role: 'client', path: () => '/profile/notifications' }),
    P({ id: 'profil-soirees', titre: 'Mes événements', role: 'client', path: () => '/profile/soirees' }),
    // Design 1d (point 8) : Mes favoris
    P({ id: 'profil-favoris', titre: 'Mes favoris', role: 'client', path: () => '/profile/favoris' }),
    // Lot 10b : notification de la réservation de salle du seed, lien vers une page fermée (HALL_RESERVATION_PREFETCH)
    P({ id: 'notifications', titre: 'Notifications', role: 'client', path: () => '/notifications', allowFailures: [HALL_RESERVATION_PREFETCH] }),
    P({ id: 'invitations', titre: 'Invitations du contrôleur', role: 'client', path: () => '/invitations' }),
    // Lot 10b : salles de fête du client (interrupteur ouvert le temps du test)
    P({ id: 'salles-catalogue', titre: 'Salles de fête — catalogue', role: 'client', services: true, path: () => '/halls', ready: hallsCatalogReady }),
    P({ id: 'salles-fiche', titre: 'Fiche d’une salle validée', role: 'client', services: true, needsIds: true, path: (i) => `/halls/${hallOf(i, 'validee').id}`, ready: hallTitle('validee') }),
    P({ id: 'salles-reservations', titre: 'Mes réservations de salle', role: 'client', services: true, path: () => '/halls/reservations', ready: myHallReservationsReady }),
    P({ id: 'salles-reservation', titre: 'Ma réservation de salle (en attente de paiement)', role: 'client', services: true, needsIds: true, path: (i) => `/halls/reservations/${ids(i).halls.reservation.id}`, ready: hallTitle('validee') }),
    // Lot 11b : tables du client (interrupteurs ouverts le temps du test)
    P({ id: 'tables-recherche', titre: 'Tables — recherche des établissements', role: 'client', services: true, needsIds: true, path: () => '/tables', ready: tablesSearchReady }),
    P({ id: 'tables-fiche', titre: 'Fiche d’un établissement validé', role: 'client', services: true, needsIds: true, path: (i) => `/tables/${venueOf(i, 'restaurant').id}`, ready: venueSheetReady }),
    P({ id: 'tables-fiche-plan', titre: 'Fiche d’un établissement : créneau choisi, plan de salle et devis', role: 'client', services: true, needsIds: true, path: venueChoicePath, ready: venueSheetPlanReady }),
    P({ id: 'tables-reservations', titre: 'Mes réservations de table', role: 'client', services: true, needsIds: true, path: () => '/tables/reservations', ready: myTableReservationsReady }),
    P({ id: 'tables-reservation', titre: 'Ma réservation de table (en attente de paiement)', role: 'client', services: true, needsIds: true, path: (i) => `/tables/reservations/${tableReservationOf(i, 'attentePaiement').id}`, ready: venueTitle('restaurant') }),
    P({ id: 'tables-reservation-rappel', titre: 'Ma réservation de table confirmée, ouverte depuis le rappel', role: 'client', services: true, needsIds: true, path: (i) => `/tables/reservations/${tableReservationOf(i, 'confirmee').id}?rappel=1`, ready: reminderReady }),
];

const ORGANISATRICE: Array<Omit<ResponsivePage, 'groupe'>> = [
    P({ id: 'org-tableau-de-bord', titre: 'Tableau de bord', role: 'organisateur', path: () => '/partner/dashboard' }),
    P({ id: 'org-premiers-pas', titre: 'Tableau de bord sans événement', role: 'partenaire-premiers-pas', path: () => '/partner/dashboard' }),
    P({ id: 'org-evenements', titre: 'Mes événements', role: 'organisateur', path: () => '/partner/events' }),
    P({ id: 'org-creation', titre: 'Création d’un événement', role: 'organisateur', path: () => '/partner/events/new' }),
    P({ id: 'org-modification', titre: 'Modification d’un événement', role: 'organisateur', needsIds: true, path: (i) => `/partner/events/${ids(i).events.publie.id}/edit` }),
    P({ id: 'org-pilotage-apercu', titre: 'Pilotage — Aperçu', role: 'organisateur', needsIds: true, path: pilotage('ceSoir'), ready: (p) => rubriqueShown(p, 'apercu') }),
    P({ id: 'org-pilotage-infos', titre: 'Pilotage — Infos', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'infos'), ready: (p) => rubriqueShown(p, 'infos') }),
    P({ id: 'org-pilotage-ventes', titre: 'Pilotage — Ventes', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'ventes'), ready: (p) => rubriqueShown(p, 'ventes') }),
    P({ id: 'org-pilotage-invitations', titre: 'Pilotage — Invitations', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'invitations'), ready: (p) => rubriqueShown(p, 'invitations') }),
    P({ id: 'org-pilotage-entrees', titre: 'Pilotage — Entrées', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'entrees'), ready: (p) => rubriqueShown(p, 'entrees') }),
    P({ id: 'org-pilotage-equipe', titre: 'Pilotage — Équipe', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'equipe'), ready: (p) => rubriqueShown(p, 'equipe') }),
    P({ id: 'org-pilotage-caisse', titre: 'Pilotage — Caisse', role: 'organisateur', needsIds: true, path: pilotage('ceSoir', 'caisse'), ready: (p) => rubriqueShown(p, 'caisse') }),
    P({ id: 'org-pilotage-cloture', titre: 'Pilotage — Clôture', role: 'organisateur', needsIds: true, path: pilotage('termine', 'cloture'), ready: (p) => rubriqueShown(p, 'cloture') }),
    P({ id: 'org-equipe-evenement', titre: 'Équipe d’un événement', role: 'organisateur', needsIds: true, path: (i) => `/partner/events/${ids(i).events.ceSoir.id}/team` }),
    P({ id: 'org-caisse-evenement', titre: 'Caisse d’un événement', role: 'organisateur', needsIds: true, path: (i) => `/partner/events/${ids(i).events.ceSoir.id}/caisse` }),
    P({ id: 'org-equipe', titre: 'Mon équipe', role: 'organisateur', path: () => '/partner/team' }),
    P({ id: 'org-finance', titre: 'Finances', role: 'organisateur', path: () => '/partner/finance' }),
    P({ id: 'org-retrait-plus-disponible', titre: 'Retrait plus disponible (finances, arrivée d’un avis)', role: 'organisateur', path: () => `/partner/finance/retraits/${OBJET_ABSENT}`, ready: pagePlusDisponible }),
    P({ id: 'org-portefeuille', titre: 'Portefeuille', role: 'organisateur', path: () => '/wallet' }),
    P({ id: 'org-statistiques', titre: 'Statistiques de ventes', role: 'organisateur', path: () => '/partner/stats' }),
    // Lot 13f-1 : écrire à ses clients (nombre atteint, messages envoyés)
    P({ id: 'org-campagnes', titre: 'Écrire à mes clients', role: 'organisateur', path: () => '/partner/campagnes' }),
    P({ id: 'org-calendrier', titre: 'Calendrier', role: 'organisateur', path: () => '/partner/calendar' }),
    P({ id: 'org-profil', titre: 'Profil de l’organisatrice', role: 'organisateur', path: () => '/partner/profile' }),
    P({ id: 'org-abonnement', titre: 'Abonnement', role: 'organisateur', path: () => '/partner/subscription' }),
    // Lot 13e : « Ma page publique » (lien, informations, photos et vidéos, aperçu en direct)
    P({ id: 'org-page-publique', titre: 'Ma page publique', role: 'organisateur', path: () => '/partner/page-publique' }),
    // Lot 13b : mise en avant payante (liste des commandes, puis choix de la durée et du jour pour un événement publié)
    P({ id: 'org-mises-en-avant', titre: 'Mes mises en avant', role: 'organisateur', path: () => '/partner/mise-en-avant' }),
    P({ id: 'org-mettre-en-avant', titre: 'Mettre un événement en avant', role: 'organisateur', needsIds: true, path: (i) => `/partner/mise-en-avant/${ids(i).events.publie.id}` }),
    P({ id: 'org-scan', titre: 'Scanner de l’organisatrice', role: 'organisateur', path: () => '/partner/scan' }),
    // Lot 11c-c : liste de la porte des tables (« ce soir » n'a pas de table : état vide ; l'état rempli est contrôlé et
    // capturé par e2e/lot11cc.responsive.spec.ts)
    P({ id: 'org-porte-tables', titre: 'Liste de la porte des tables', role: 'organisateur', needsIds: true, path: (i) => `/partner/events/${ids(i).events.ceSoir.id}/porte` }),
    // Lot 10b : salles de fête de l'organisatrice (interrupteur ouvert le temps du test)
    P({ id: 'org-salles', titre: 'Mes salles (validée, en attente, refusée)', role: 'organisateur', services: true, path: () => '/partner/halls', ready: partnerHallsReady }),
    P({ id: 'org-salle-ajout', titre: 'Ajout d’une salle', role: 'organisateur', services: true, path: () => '/partner/halls/new', ready: (p) => titled(p, /^ajouter une salle$/i) }),
    P({ id: 'org-salle-fiche', titre: 'Fiche d’une salle et calendrier des réservations', role: 'organisateur', services: true, needsIds: true, path: (i) => `/partner/halls/${hallOf(i, 'validee').id}`, ready: partnerHallSheetReady }),
    P({ id: 'org-salle-modification', titre: 'Modification d’une salle', role: 'organisateur', services: true, needsIds: true, path: (i) => `/partner/halls/${hallOf(i, 'validee').id}/edit`, ready: (p) => titled(p, /^modifier la salle$/i) }),
    P({ id: 'org-salle-reservation', titre: 'Détail d’une réservation de salle', role: 'organisateur', services: true, needsIds: true, path: (i) => `/partner/halls/reservations/${ids(i).halls.reservation.id}`, ready: hallTitle('validee') }),
    P({ id: 'org-salles-recettes', titre: 'Recettes des salles', role: 'organisateur', services: true, path: () => '/partner/halls/recettes', ready: (p) => titled(p, /^recettes des salles$/i) }),
    // Lot 11b : tables de l'établissement (interrupteurs ouverts le temps du test)
    P({ id: 'org-tables', titre: 'Mes établissements (validé, en attente, refusé)', role: 'organisateur', services: true, needsIds: true, path: () => '/partner/tables', ready: partnerVenuesReady }),
    P({ id: 'org-tables-planning', titre: 'Planning du jour d’un établissement validé', role: 'organisateur', services: true, needsIds: true, path: (i) => `/partner/tables/${venueOf(i, 'restaurant').id}`, ready: planningReady('restaurant') }),
    P({ id: 'org-tables-planning-demande', titre: 'Planning du jour avec une demande à accepter', role: 'organisateur', services: true, needsIds: true, path: (i) => `/partner/tables/${venueOf(i, 'jardin').id}`, ready: planningReady('jardin', true) }),
    P({ id: 'org-tables-reservation', titre: 'Détail d’une demande de réservation à accepter', role: 'organisateur', services: true, needsIds: true, path: (i) => `/partner/tables/reservations/${tableReservationOf(i, 'demande').id}`, ready: partnerReservationReady('demande', 2) }),
    P({ id: 'org-tables-recettes', titre: 'Recettes des tables', role: 'organisateur', services: true, path: () => '/partner/tables/recettes', ready: (p) => titled(p, /^recettes des tables$/i) }),
    P({ id: 'org-tables-creation', titre: 'Création d’un établissement', role: 'organisateur', services: true, path: () => '/partner/tables/edition/nouveau', ready: (p) => titled(p, /^ajouter un établissement$/i) }),
    P({ id: 'org-tables-modification', titre: 'Modification d’un établissement validé', role: 'organisateur', services: true, needsIds: true, path: (i) => `/partner/tables/edition/${venueOf(i, 'restaurant').id}`, ready: (p) => titled(p, /^modifier l’établissement$/i) }),
    P({ id: 'org-tables-plan', titre: 'Plan de salle (édition)', role: 'organisateur', services: true, needsIds: true, path: (i) => `/partner/tables/edition/${venueOf(i, 'restaurant').id}/plan`, ready: planEditorReady }),
    P({ id: 'org-tables-fermetures', titre: 'Fermetures exceptionnelles', role: 'organisateur', services: true, needsIds: true, path: (i) => `/partner/tables/edition/${venueOf(i, 'restaurant').id}/fermetures`, ready: closuresReady }),
];

const ADMINISTRATION: Array<Omit<ResponsivePage, 'groupe'>> = [
    P({ id: 'adm-tableau-de-bord', titre: 'Tableau de bord', role: 'fumee-superadmin', path: () => '/admin/dashboard' }),
    P({ id: 'adm-evenements', titre: 'Événements', role: 'fumee-superadmin', path: () => '/admin/events' }),
    P({ id: 'adm-evenement', titre: 'Fiche d’un événement à valider', role: 'fumee-superadmin', needsIds: true, path: (i) => `/admin/events/${ids(i).events.enAttente.id}` }),
    P({ id: 'adm-comptes', titre: 'Comptes et administrateurs', role: 'fumee-superadmin', path: () => '/admin/users' }),
    P({ id: 'adm-journal', titre: 'Journal', role: 'fumee-superadmin', path: () => '/admin/audit' }),
    P({ id: 'adm-erreurs', titre: 'Suivi des erreurs', role: 'fumee-superadmin', path: () => '/admin/erreurs' }),
    P({ id: 'adm-parrainage', titre: 'Parrainage', role: 'fumee-superadmin', path: () => '/admin/referral' }),
    P({ id: 'adm-finance', titre: 'Finances', role: 'fumee-superadmin', path: () => '/admin/finance' }),
    P({ id: 'adm-reglages', titre: 'Réglages de la plateforme', role: 'fumee-superadmin', path: () => '/admin/finance-settings' }),
    // Lot « Légal A » : informations légales (garde de mise en ligne) et signalements
    P({ id: 'adm-informations-legales', titre: 'Informations légales', role: 'fumee-superadmin', path: () => '/admin/informations-legales' }),
    P({ id: 'adm-signalements', titre: 'Signalements', role: 'fumee-superadmin', path: () => '/admin/signalements' }),
    P({ id: 'adm-notifications', titre: 'Supervision des notifications', role: 'fumee-superadmin', path: () => '/admin/notifications' }),
    P({ id: 'adm-notification', titre: 'Détail d’une notification', role: 'fumee-superadmin', needsIds: true, path: (i) => `/admin/notifications/${ids(i).notifications.failedId}` }),
    P({ id: 'adm-communications', titre: 'Communications', role: 'fumee-superadmin', path: () => '/admin/communications' }),
    P({ id: 'adm-services', titre: 'Services', role: 'fumee-superadmin', path: () => '/admin/services' }),
    P({ id: 'adm-securite', titre: 'Sécurité', role: 'fumee-superadmin', path: () => '/admin/securite' }),
    P({ id: 'adm-a-la-une', titre: 'À la une', role: 'fumee-superadmin', path: () => '/admin/a-la-une' }),
    // Lot « Catégories » : liste réordonnable ; la fenêtre de saisie est contrôlée par e2e/categories.responsive.spec.ts
    P({ id: 'adm-categories', titre: 'Catégories', role: 'fumee-superadmin', path: () => '/admin/categories' }),
    // Lot 13g-1 : candidatures sur leur page, outils de support, retraits et commissions
    P({ id: 'adm-partenaires', titre: 'Partenaires', role: 'fumee-superadmin', path: () => '/admin/partners' }),
    P({ id: 'adm-support', titre: 'Support billets', role: 'fumee-superadmin', path: () => '/admin/support' }),
    P({ id: 'adm-retraits', titre: 'Retraits', role: 'fumee-superadmin', path: () => '/admin/retraits' }),
    P({ id: 'adm-commissions', titre: 'Commissions', role: 'fumee-superadmin', path: () => '/admin/commissions' }),
    // Lot 13a-1 : offres et abonnements (super-administrateur)
    P({ id: 'adm-abonnements', titre: 'Abonnements', role: 'fumee-superadmin', path: () => '/admin/abonnements' }),
    // Lot 13e : avis vérifiés des pages publiques (masquer, réafficher)
    P({ id: 'adm-avis', titre: 'Avis', role: 'fumee-superadmin', path: () => '/admin/avis' }),
    // Lot 13b : mise en avant (forfaits, emplacements, offrir, prolonger, planning)
    P({ id: 'adm-mise-en-avant', titre: 'Mise en avant', role: 'fumee-superadmin', path: () => '/admin/mise-en-avant' }),
    P({ id: 'adm-mes-droits', titre: 'Mes permissions', role: 'admin', path: () => '/admin/mes-droits' }),
    // Lot 10b : validation des salles (app/admin/halls ne dépend pas de l'interrupteur)
    P({ id: 'adm-salles', titre: 'Salles à valider', role: 'fumee-superadmin', path: () => '/admin/halls', ready: adminHallsReady }),
    P({ id: 'adm-salle', titre: 'Fiche d’une salle en attente de validation', role: 'fumee-superadmin', needsIds: true, path: (i) => `/admin/halls/${hallOf(i, 'enAttente').id}`, ready: hallTitle('enAttente') }),
    // Lot 11b : validation des établissements (app/admin/venues ne dépend pas de l'interrupteur ; groupe « services » pour des
    // menus identiques à ceux des autres pages des tables)
    P({ id: 'adm-etablissements', titre: 'Établissements à valider', role: 'fumee-superadmin', services: true, needsIds: true, path: () => '/admin/venues', ready: adminVenuesReady }),
    P({ id: 'adm-etablissement', titre: 'Fiche d’un établissement en attente de validation', role: 'fumee-superadmin', services: true, needsIds: true, path: (i) => `/admin/venues/${venueOf(i, 'bar').id}`, ready: venueTitle('bar') }),
    // Lot 12c : produits « à vérifier » (app/admin/products ne dépend pas de l'interrupteur des commandes ; file remplie
    // contrôlée et capturée par e2e/lot12c.responsive.spec.ts)
    P({ id: 'adm-produits', titre: 'Produits à vérifier', role: 'fumee-superadmin', path: () => '/admin/products', ready: (p) => titled(p, /^produits à vérifier$/i) }),
    // Lot 12d : commandes de l'administration (app/admin/orders ne dépend pas de l'interrupteur ; fiche, décision d'absence et
    // file « À décider » remplie : contrôlées et capturées par e2e/lot12d.responsive.spec.ts)
    P({ id: 'adm-commandes', titre: 'Commandes', role: 'fumee-superadmin', path: () => '/admin/orders', ready: (p) => titled(p, /^commandes$/i) }),
    // Lot 12e-1 : statistiques des commandes de la plateforme (pas d'interrupteur ; données remplies, onglets et thèmes :
    // contrôlés et capturés aussi par e2e/lot12e1.responsive.spec.ts)
    P({ id: 'adm-commandes-stats', titre: 'Statistiques des commandes', role: 'fumee-superadmin', path: () => '/admin/orders/stats', ready: (p) => titled(p, /^statistiques des commandes$/i) }),
];

const SCANNER: Array<Omit<ResponsivePage, 'groupe'>> = [
    P({ id: 'scan-depart', titre: 'Scanner — départ du contrôle', role: 'controleur', needsIds: true, path: () => '/controller/scanner', ready: scannerStart, paysage: true }),
    P({ id: 'scan-camera', titre: 'Scanner — caméra en marche', role: 'controleur', needsIds: true, path: () => '/controller/scanner', ready: scannerStarted, fakeCamera: true, paysage: true }),
    P({ id: 'scan-profil', titre: 'Profil du contrôleur', role: 'controleur', path: () => '/controller/profile' }),
    // Lot 11c-c : liste de la porte des tables, pour un contrôleur affecté (« ce soir » : état vide)
    P({ id: 'scan-porte-tables', titre: 'Liste de la porte des tables (contrôleur)', role: 'controleur', needsIds: true, path: (i) => `/controller/porte/${ids(i).events.ceSoir.id}` }),
    P({ id: 'scan-activation', titre: 'Activation du contrôleur', role: 'anonyme', path: () => '/controller/setup?phone=%2B221700000199' }),
];

export const RESPONSIVE_PAGES: readonly ResponsivePage[] = [
    ...PUBLIQUES.map((p) => ({ ...p, groupe: 'public' as const })),
    ...ORGANISATRICE.map((p) => ({ ...p, groupe: 'organisatrice' as const })),
    ...ADMINISTRATION.map((p) => ({ ...p, groupe: 'administration' as const })),
    ...SCANNER.map((p) => ({ ...p, groupe: 'scanner' as const })),
];

/**
 * Routes de app/ non contrôlées, avec leur raison (tests/schema/design1c-responsive.test.ts : toute route est listée ou
 * exclue ici).
 */
export const RESPONSIVE_EXCLUSIONS: Readonly<Record<string, string>> = {
    '/partner': 'redirection vers le tableau de bord',
    '/admin': 'redirection vers le tableau de bord',
    '/scan': 'redirection vers le scanner de l’organisatrice',
    '/activation': 'lien d’activation à usage unique (jeton reçu par SMS)',
    '/tickets/claim/[token]': 'lien de réclamation à usage unique (jeton)',
    '/verify-email': 'lien de vérification à usage unique (jeton)',
    '/reset-password': 'lien de réinitialisation à usage unique (jeton)',
    '/vitrine-design': 'vitrine interne des composants (design 1a), hors parcours',
    // Lot « Légal A » : mêmes composants que les pages contrôlées /conditions/versions et /conditions/versions/[version]
    // (components/legal/legal-pages.tsx, un seul gabarit pour les trois textes)
    '/conditions/versions/[version]': 'version archivée : contrôlée par l’entrée « conditions-version » à l’adresse /conditions/versions/1.0 (un numéro de version, pas un identifiant)',
    '/confidentialite/versions': 'liste des versions : même gabarit que /conditions/versions (components/legal/legal-pages.tsx), contrôlé là',
    '/confidentialite/versions/[version]': 'version archivée : même gabarit que /conditions/versions/[version] (components/legal/legal-pages.tsx), contrôlé là',
    '/mentions-legales/versions': 'liste des versions : même gabarit que /conditions/versions (components/legal/legal-pages.tsx), contrôlé là',
    '/mentions-legales/versions/[version]': 'version archivée : même gabarit que /conditions/versions/[version] (components/legal/legal-pages.tsx), contrôlé là',
    '/partner/halls/reservations': 'salles : redirection vers « Mes salles » (les réservations se consultent dans le calendrier de chaque salle)',
    // Lot 12b : écrans du client derrière l'interrupteur des commandes, contrôlés (390 et 1 440 px, 0 défaut bloquant) et
    // capturés en clair et en sombre par e2e/lot12b.responsive.spec.ts, avec ses propres données (établissement, carte,
    // commandes à chaque étape), service ouvert le temps du spec
    '/orders': 'Mes commandes : contrôlées et capturées par e2e/lot12b.responsive.spec.ts (service des commandes ouvert le temps du spec)',
    '/orders/[id]': 'suivi d’une commande (paiement, compte à rebours, chaque étape, code, annulation) : contrôlé et capturé par e2e/lot12b.responsive.spec.ts',
    '/restaurants/[id]/menu': 'carte des plats, plat du jour, produit non commandable, panier et devis, heure, sur place : contrôlés et capturés par e2e/lot12b.responsive.spec.ts',
    // Lot 12c : écrans de la partenaire derrière l'interrupteur des commandes, contrôlés (390, 768 et 1 440 px, 0 défaut
    // bloquant) et capturés en clair et en sombre par e2e/lot12c.responsive.spec.ts, avec ses propres données (catalogue,
    // produit en vérification, réglages, zones, commandes dans chaque étape, livreurs), service ouvert le temps du spec
    '/partner/products': 'catalogue de la partenaire : contrôlé et capturé par e2e/lot12c.responsive.spec.ts (service des commandes ouvert le temps du spec)',
    '/partner/products/new': 'nouveau produit : contrôlé et capturé par e2e/lot12c.responsive.spec.ts (service des commandes ouvert le temps du spec)',
    '/partner/products/[id]': 'fiche d’un produit (et produit en vérification) : contrôlée et capturée par e2e/lot12c.responsive.spec.ts',
    '/partner/products/vente': 'réglages de vente et zones de livraison : contrôlés et capturés par e2e/lot12c.responsive.spec.ts',
    '/partner/orders': 'commandes de la partenaire (tablette, téléphone, ordinateur) : contrôlées et capturées par e2e/lot12c.responsive.spec.ts',
    '/partner/orders/[id]': 'fiche d’une commande et saisie du code : contrôlées et capturées par e2e/lot12c.responsive.spec.ts',
    '/partner/orders/livreurs': 'livreurs de la partenaire : contrôlés et capturés par e2e/lot12c.responsive.spec.ts',
    '/restaurants/[id]/tables': 'tables : redirection vers la fiche de l’établissement (/tables/<id>) ou la recherche (/tables), lot 11b',
    '/t/[code]': 'tables : lien court des SMS, redirection vers la réservation (client ou établissement), lot 11b',
    '/d/[code]': 'arrêt en un clic des messages de campagne (lot 13f-1) : contrôlé par l’entrée « desabonnement » à l’adresse /d/Ab3De6Gh9K (un code signé, pas un identifiant)',
    '/s': 'lien court « STOP » des SMS facultatifs : redirection vers le réglage des avis du profil, lot « Légal B »',
    // Lot 13e : adresse faite du nom court lu dans la base (aucun identifiant de la démonstration ne le porte)
    '/p/[nom]': 'page publique d’un prestataire : contrôlée (360 et 1 280 px, clair et sombre, contrôles responsive communs, 404) et capturée par e2e/l13e-page-publique.responsive.spec.ts',
    // Lot 12d : espace du livreur derrière l'interrupteur des commandes et fiche d'une commande de l'administration,
    // contrôlés (390 et 1 440 px, 0 défaut bloquant) et capturés en clair et en sombre par e2e/lot12d.responsive.spec.ts,
    // avec ses propres données (livraisons à chaque étape, client absent, décision de l'équipe), service ouvert le temps du spec
    '/courier/orders': 'livraisons du jour du livreur : contrôlées et capturées par e2e/lot12d.responsive.spec.ts (service des commandes ouvert le temps du spec)',
    '/courier/orders/[id]': 'une livraison (prête, en route avec saisie du code et reste en espèces, client absent) : contrôlée et capturée par e2e/lot12d.responsive.spec.ts',
    '/courier/invitations/[id]': 'invitation à livrer : contrôlée et capturée par e2e/lot12d.responsive.spec.ts',
    '/courier/invitations': 'invitations à livrer du compte (lien du SMS du lot avis) : une seule en attente, redirection vers elle (e2e/lot12d.responsive.spec.ts) ; aucune ou plusieurs : message ou liste, même gabarit',
    '/admin/orders/[id]': 'fiche d’une commande de l’administration (frise, paiements, décision après une absence) : contrôlée et capturée par e2e/lot12d.responsive.spec.ts',
    // Lot 12e-1 : statistiques de la partenaire derrière l'interrupteur des commandes, contrôlées (390 et 1 440 px, 0 défaut
    // bloquant) et capturées en clair et en sombre, avec ses propres données (commandes étalées sur 30 jours, plats, livreur)
    '/partner/orders/stats': 'statistiques des commandes de la partenaire (vue d’ensemble, plats, heures de pointe, livreurs) : contrôlées et capturées par e2e/lot12e1.responsive.spec.ts',
    // Lot « Finitions » : écrans de saisie d’avis derrière la session (mêmes gabarits que la page d’avis d’événement
    // et les pages partenaires contrôlées), les données étant celles du compte client ou de la fiche du prestataire
    '/avis-lieu/[kind]/[id]': 'donner un avis sur une salle ou un établissement (session client, réservation ou commande honorée à fabriquer) : même gabarit que /avis/[ticketId]',
    '/partner/avis': 'avis clients de la partenaire (session partenaire) : liste et réponse, mêmes composants que les pages partenaires contrôlées',
};

/** Contexte : caméra simulée posée avant le chargement (scanner démarré). */
export type ResponsiveContextHook = (context: BrowserContext) => Promise<void>;

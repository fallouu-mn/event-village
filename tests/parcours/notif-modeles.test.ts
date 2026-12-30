/**
 * Lot 6, tâche 6.3 — catalogue unique des modèles de messages (contrat G1 à G4, F2, F3 ; S2 « Canaux »).
 *  - registre SQL public.notification_types = NOTIFICATION_CATALOG (type, famille, sujet, canaux,
 *    audience, politique « compte suspendu », journal synchrone, permission admin), et les deux = table G2
 *    (lot 9 bis, T51 : G.49 annule l'amendement 2, EMAIL pour TRANSFER_OFFERED et TRANSFER_CANCELLED ; 26 types nouveaux, 11.1) ;
 *  - chaque type rend chaque canal qu'il déclare avec son `sample` ; aucune variable manquante ni
 *    `{…}`, `undefined`, `null`, `NaN`, `[object Object]` ; TemplateDataError sur une variable absente ;
 *  - SMS : préfixe « Event Village : », un seul SMS GSM-7 (≤ 160) avec les valeurs maximales réalistes de
 *    G3 et une URL de 27 caractères (https://ev.eventvillage.net), texte fixe sans caractère hors GSM-7,
 *    caractère hors GSM-7 retiré (lot 9 bis, R27 : un segment GSM-7, renforcé) ; textes exacts G3 pour des valeurs courtes ;
 *    OTP et invitation (renderSyncSms) : textes du lot 9 bis (R73, R107), l'invitation sur un segment ;
 *  - liens : chemin interne seulement (`/…`, jamais `//` ni schéma), URL de l'application + chemin dans le
 *    SMS et l'email, aucun raccourcisseur ; jamais `claim`, `token` ni code à 6 chiffres hors OTP ;
 *    aucun emoji, aucun « § », aucun code technique affiché ;
 *  - in-app : titres exacts de G4, variables non tronquées ; push : titre in-app, corps ≤ 160 ;
 *    email : sujet « {titre} — Event Village », HTML échappé, bouton vers l'application, pied de
 *    désabonnement pour les familles optionnelles seulement ;
 *  - formats partagés : smsAmount (espace simple), formatFcfa (U+00A0), smsDateTime / smsShortDateTime /
 *    smsTime à l'heure de Dakar (jours et mois du contrat, « aout »), smsSegments, smsVar
 *    (translittération, espaces repliés, troncature avec « ... »).
 * Le calcul GSM-7 / UCS-2 est fait ICI (table GSM 03.38 de base et extension), jamais par le module testé.
 *
 * Lot 7, tâche 7.0 a (T34) : types ADMIN_SMS_OPTIONAL_80 et ADMIN_SMS_FORECAST ajoutés à la table attendue.
 * Lot 7, tâche 7.9 (T25 à T27) : TRANSFER_RECEIVED reçoit l'email (D91) ; les emails de PURCHASE_CONFIRMED,
 * FREE_TICKETS_CONFIRMED et TRANSFER_RECEIVED ont le bouton « Voir mes billets » et les phrases obligatoires
 * (D93, exception nommée de la règle générique) ; contenu in-app de TRANSFER_RECEIVED avec le numéro (D94).
 *
 * Lot 8, T7 (contrat 10.1 et 6.1) : le lien de PAYMENT_SUCCESS dépend de la cible du paiement (8.2 m : liens
 * admis /orders et /partner/subscription) ; type ADMIN_DUPLICATE_PAYMENT ajouté à la table attendue (8.2 a).
 * Rouge jusqu'à fix(8.2m) : lien d'un abonnement (lib/notifications/catalog.ts:882, link: () => '/orders').
 * Rouge jusqu'à fix(8.2a) : le type n'est pas au catalogue ; chaque boucle sur la table le nomme par known().
 *
 * Noms de variables fixés par ce test là où le contrat se tait (G2 « Données », placeholders de G4) :
 * title, location, city, start_at, event_id ; ticket_count, service_fee, total (achat, billets gratuits) ;
 * amount, reference (guichet, retraits, remboursements) ; operator (code WAVE | ORANGE_MONEY, affiché
 * « Wave » / « Orange Money ») ; expires_at (transferts) ; refund_mode (AUTO | ORGANIZER | NONE) ;
 * changed_fields (noms de colonnes du lot 5 : start_date, start_time, end_date, end_time, location,
 * address) avec new_start_at, new_end_at, new_location ; reason (motifs) ; company (société) ; category
 * (catégorie) ; days (essai) ; controller_name, difference (écart signé) ; entry_point (null = absent),
 * can_accept_cash, events (affectations agrégées). Les données de chaque rendu partent du `sample` du
 * catalogue, surchargé par ces noms.
 *
 * Rouge avant correctif : lib/notifications/catalog.ts, lib/notifications/sms-format.ts et la table
 * public.notification_types n'existent pas (chaque cas échoue en nommant le module ou la table absents).
 */
import '../helpers/env';
import { after, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { formatFcfa } from '../../lib/format';
import { NOTIFICATION_TYPE_META } from '../../lib/notifications/notification-types';
import { service } from './paiement-helpers';
import { assertNotificationInvariants, loadLotModule } from './notif-helpers';

after(async () => {
    await assertNotificationInvariants('notif-modeles');
});

// ── GSM 03.38 : calcul indépendant du module testé ─────────────────────────

/** Alphabet GSM-7 de base (127 caractères imprimables, l'échappement 0x1B exclu). */
const GSM7_BASIC = new Set(Array.from(
    '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà',
));
/** Table d'extension (chaque caractère coûte 2 septets). */
const GSM7_EXTENSION = new Set(Array.from('\f^{}\\[~]|€'));

interface SmsMeasure { encoding: 'GSM7' | 'UCS2'; length: number; segments: number }

function measureSms(text: string): SmsMeasure {
    let septets = 0;
    for (const ch of Array.from(text)) {
        if (GSM7_BASIC.has(ch)) septets += 1;
        else if (GSM7_EXTENSION.has(ch)) septets += 2;
        else {
            const units = text.length; // UTF-16
            return { encoding: 'UCS2', length: units, segments: units <= 70 ? 1 : Math.ceil(units / 67) };
        }
    }
    return { encoding: 'GSM7', length: septets, segments: septets <= 160 ? 1 : Math.ceil(septets / 153) };
}

function nonGsmChars(text: string): string[] {
    return Array.from(new Set(Array.from(text).filter((ch) => !GSM7_BASIC.has(ch) && !GSM7_EXTENSION.has(ch))));
}

// ── Types du catalogue (contrat G1), décrits localement ────────────────────

type Ch = 'IN_APP' | 'SMS' | 'EMAIL' | 'PUSH';
type Data = Record<string, unknown>;
interface Ctx { appUrl: string }

interface CatalogEntry {
    type: string;
    family: 'ESSENTIAL' | 'OPTIONAL';
    topic: 'REMINDERS' | 'EVENT_UPDATES' | 'PRO_ACTIVITY' | 'SALES_SUMMARY' | 'AFTER_EVENT' | 'FAVORITES' | 'EV_NEWS' | 'PARTNER_NEWS' | null;
    channels: readonly Ch[];
    audience: string;
    suspendedPolicy: 'BLOCK' | 'ALLOW';
    syncOnly: boolean;
    adminPermission: string | null;
    inAppType: string;
    link(d: Data): string;
    inApp?(d: Data): { title: string; content: string };
    sms?(d: Data, ctx: Ctx): string;
    push?(d: Data): { title: string; body: string };
    email?(d: Data, ctx: Ctx): { subject: string; html: string; text: string };
    sample: Data;
}

interface CatalogModule {
    catalog: Record<string, CatalogEntry>;
    renderNotification: (type: string, channel: Ch, data: unknown, ctx: Ctx) => unknown;
    renderSyncSms: (type: string, data: { code: string; firstName?: string; setupLink?: string }) => string;
    TemplateDataError: new (...args: never[]) => Error;
}

const CATALOG_MODULE = '../../lib/notifications/catalog';
const SMS_FORMAT_MODULE = '../../lib/notifications/sms-format';

let catalogCache: CatalogModule | null = null;

async function catalogModule(): Promise<CatalogModule> {
    if (catalogCache) return catalogCache;
    const mod = await loadLotModule(CATALOG_MODULE, 'catalogue des modèles (contrat G1)');
    assert.ok(mod.NOTIFICATION_CATALOG && typeof mod.NOTIFICATION_CATALOG === 'object', 'lib/notifications/catalog.ts : NOTIFICATION_CATALOG non exporté (contrat G1)');
    for (const name of ['renderNotification', 'renderSyncSms', 'TemplateDataError']) {
        assert.equal(typeof mod[name], 'function', `lib/notifications/catalog.ts : ${name} non exporté (contrat G1)`);
    }
    catalogCache = {
        catalog: mod.NOTIFICATION_CATALOG as Record<string, CatalogEntry>,
        renderNotification: mod.renderNotification as CatalogModule['renderNotification'],
        renderSyncSms: mod.renderSyncSms as CatalogModule['renderSyncSms'],
        TemplateDataError: mod.TemplateDataError as CatalogModule['TemplateDataError'],
    };
    return catalogCache;
}

/** Entrée du catalogue pour un type de la table G2 ; un type absent est nommé, jamais une TypeError. */
function known(catalog: Record<string, CatalogEntry>, type: string): CatalogEntry {
    const e = catalog[type];
    assert.ok(e, `type ${type} absent de NOTIFICATION_CATALOG`);
    return e;
}

async function entry(type: string): Promise<CatalogEntry> {
    const { catalog } = await catalogModule();
    const e = catalog[type];
    assert.ok(e, `type ${type} absent de NOTIFICATION_CATALOG`);
    return e;
}

interface SmsFormatModule {
    smsDateTime: (v: string) => string;
    smsShortDateTime: (v: string) => string;
    smsTime: (v: string) => string;
    smsAmount: (n: number) => string;
    smsSegments: (t: string) => { encoding: string; length: number; segments: number };
    smsVar: (v: string, max: number) => string;
}

async function smsFormat(): Promise<SmsFormatModule> {
    const mod = await loadLotModule(SMS_FORMAT_MODULE, 'formats des SMS (contrat F2.2)');
    for (const name of ['smsDateTime', 'smsShortDateTime', 'smsTime', 'smsAmount', 'smsSegments', 'smsVar']) {
        assert.equal(typeof mod[name], 'function', `lib/notifications/sms-format.ts : ${name} non exporté (contrat F2)`);
    }
    return mod as unknown as SmsFormatModule;
}

// ── Table G2 (amendement 2) ────────────────────────────────────────────────

const I: Ch = 'IN_APP';
const S: Ch = 'SMS';
const M: Ch = 'EMAIL';
const P: Ch = 'PUSH';

interface ExpectedType {
    type: string;
    family: 'ESSENTIAL' | 'OPTIONAL';
    // Lot 13f-1 (signalé au rapport) : sujets des campagnes
    topic: 'REMINDERS' | 'EVENT_UPDATES' | 'PRO_ACTIVITY' | 'SALES_SUMMARY' | 'AFTER_EVENT' | 'FAVORITES' | 'EV_NEWS' | 'PARTNER_NEWS' | null;
    channels: Ch[];
    audience: 'CLIENT' | 'PARTNER' | 'CONTROLLER' | 'ADMIN' | 'ANY';
    suspendedPolicy: 'BLOCK' | 'ALLOW';
    syncOnly: boolean;
    adminPermission: string | null;
    /** notifications.type ; null : aucun canal IN_APP. */
    inAppType: string | null;
    /** Lien interne attendu (`:event` = sample.event_id, `:outbox` = sample.outbox_id) ; null : « — ». */
    links: string[] | null;
    /** Titre in-app exact (G4) ; RegExp quand le titre dépend des données. */
    title: string | RegExp | null;
}

type Aud = ExpectedType['audience'];
function ess(type: string, channels: Ch[], audience: Aud, sus: 'A' | 'B', inAppType: string | null, links: string[] | null, title: string | RegExp | null, perm: string | null = null): ExpectedType {
    return { type, family: 'ESSENTIAL', topic: null, channels, audience, suspendedPolicy: sus === 'A' ? 'ALLOW' : 'BLOCK', syncOnly: false, adminPermission: perm, inAppType, links, title };
}
function opt(type: string, topic: 'REMINDERS' | 'EVENT_UPDATES' | 'PRO_ACTIVITY' | 'SALES_SUMMARY' | 'AFTER_EVENT' | 'FAVORITES' | 'EV_NEWS' | 'PARTNER_NEWS', channels: Ch[], audience: Aud, inAppType: string, links: string[], title: string): ExpectedType {
    return { type, family: 'OPTIONAL', topic, channels, audience, suspendedPolicy: 'BLOCK', syncOnly: false, adminPermission: null, inAppType, links, title };
}
function sync(type: string): ExpectedType {
    return { type, family: 'ESSENTIAL', topic: null, channels: [S], audience: 'ANY', suspendedPolicy: 'ALLOW', syncOnly: true, adminPermission: null, inAppType: null, links: null, title: null };
}

const PE = '/partner/events/:event';
const EXPECTED: ExpectedType[] = [...lot9bisExpected(), ...lot9terExpected(), ...lot9quinquiesExpected(), ...finition4Expected(), ...avisPhase2Expected(), // lot 9 bis (T51) : 26 types nouveaux (11.1), déclaration hissée en fin de fichier ; lot 9 ter (B.7 T-B1) : 4 types ; lot 9 quinquies (D1)
    ess('PURCHASE_CONFIRMED', [I, S, M, P], 'CLIENT', 'A', 'TICKET', ['/tickets/:event'], 'Achat confirmé'), // design 1b (point 8) : onglet qui montre le billet ; finition 5 : billets de l'événement (modification signalée)
    ess('FREE_TICKETS_CONFIRMED', [I, S, M, P], 'CLIENT', 'B', 'TICKET', ['/tickets/:event'], 'Billets confirmés'), // finition 5 : lien de l'objet exact (modification signalée)
    ess('COUNTER_RECEIPT', [S], 'ANY', 'A', null, null, null),
    ess('INVITATION_RECEIVED', [S, I, P, M], 'ANY', 'A', 'TICKET', ['/tickets/:event'], null), // finition 5 : billets de l'événement (modification signalée) ; lot 9 bis (R79, 11.2 M3) : + in-app, push, email au compte ; finition 4 (E-42) : onglet « À venir » (modification signalée)
    ess('TRANSFER_OFFERED', [S, I, P, M], 'CLIENT', 'B', 'TICKET_TRANSFER', ['/tickets?tab=recus#recu-:transfer'], 'Un billet vous est transféré'), // G.49 ; finition 5 : le transfert dans Reçus (modification signalée)
    ess('TRANSFER_CANCELLED', [S, I, P, M], 'CLIENT', 'B', 'TICKET_TRANSFER', ['/tickets?tab=recus'], 'Transfert annulé'), // G.49 ; design 1b : destinataire, onglet Reçus
    ess('TRANSFER_EXPIRED', [I, P, M, S], 'CLIENT', 'B', 'TICKET_TRANSFER', ['/tickets/:ticket'], 'Transfert expiré'), // G.49 ; design 1b : billet revenu ; finition 5 : le billet (modification signalée)
    ess('TRANSFER_CLAIMED_SENDER', [I, P, M, S], 'CLIENT', 'B', 'TICKET_TRANSFER', ['/tickets?tab=a-venir'], 'Billet accepté'), // G.49 ; design 1b : le billet a quitté le compte (absent de l'historique) : billets restants
    // Lot 7, tâche 7.9 (D91) : TRANSFER_RECEIVED reçoit l'email (billet reçu par transfert, nouveau numéro).
    // avis phase 2 (2a, modification signalée) : + SMS (B1)
    ess('TRANSFER_RECEIVED', [I, P, M, S], 'CLIENT', 'B', 'TICKET_TRANSFER', ['/tickets/:ticket'], 'Billet reçu'), // finition 5 : lien de l'objet exact (modification signalée)
    ess('TICKET_SCANNED', [I, P, M], 'CLIENT', 'B', 'TICKET_SCANNED', ['/tickets/:ticket', '/tickets/:event'], 'Entrée validée'), // 11.2 M4 ; finition 5 : le billet, ou ceux de l'événement si plusieurs (modification signalée)
    ess('EVENT_CANCELLED', [I, S, M, P], 'CLIENT', 'A', 'EVENT_STATUS', ['/tickets/:event'], 'Événement annulé'), // finition 5 : billets de l'événement (modification signalée) ; design 1b : billets annulés ou en remboursement
    // avis phase 2 (2a, modification signalée) : indispensable, plus de sujet (B13, D5)
    ess('EVENT_SUSPENDED_HOLDER', [I, P, M, S], 'CLIENT', 'B', 'EVENT_STATUS', ['/tickets/:event'], 'Événement suspendu'), // G.50 ; carte B3 (25/11) : « Mes billets » (modification signalée)
    opt('EVENT_REACTIVATED_HOLDER', 'EVENT_UPDATES', [I, P, M, S], 'CLIENT', 'EVENT_STATUS', ['/events/:event'], 'Événement de nouveau en ligne'), // G.50
    ess('EVENT_CHANGED', [I, P, S, M], 'CLIENT', 'B', 'EVENT_CHANGE', ['/events/:event'], 'Événement modifié'), // lot 9 bis (R14, 11.2 M1) : indispensable
    opt('REMINDER_J1', 'REMINDERS', [I, P, S, M], 'CLIENT', 'REMINDER', ['/tickets/:event'], 'Rappel : c\'est demain'), // finition 5 : lien de l'objet exact (modification signalée)
    opt('REMINDER_H3', 'REMINDERS', [I, P, S, M], 'CLIENT', 'REMINDER', ['/tickets/:event'], 'C\'est bientôt'), // G.50 ; finition 5 : lien de l'objet exact (modification signalée)
    ess('REFUND_REQUESTED', [I, S, M, P], 'CLIENT', 'A', 'REFUND_REQUESTED', ['/tickets/:event'], /^(Remboursement en cours|Billet annulé par l'organisateur|Billet annulé par Event Village)$/), // G.49 ; finition 4 (E-45) : titre selon l'auteur (modification signalée)
    ess('REFUND_PAID', [I, S, M, P], 'CLIENT', 'A', 'REFUND_PROCESSED', ['/tickets/:event', '/tickets?tab=historique'], 'Remboursement versé'), // finition 5 : lien de l'objet exact (modification signalée)
    ess('PASSWORD_CHANGED', [I, S, M, P], 'ANY', 'B', 'SECURITY', ['/profile'], 'Mot de passe modifié'),
    // avis phase 2 (2a, modification signalée) : + cloche et notification (B2)
    ess('PHONE_CHANGED', [S, M, I, P], 'ANY', 'A', 'SECURITY', ['/profile'], 'Numéro de téléphone modifié'), // lot 9 : SMS à l'ancien numéro ; lot 9 bis (11.2 M22) : + EMAIL au compte
    // Lot 9 quater (A9 : AUD-34) : type ajouté (modification signalée au rapport)
    ess('EMAIL_CLAIMED_ELSEWHERE', [I, S, M, P], 'ANY', 'B', 'SECURITY', ['/profile'], 'Adresse email validée par un autre compte'),
    ess('PUSH_TEST', [P], 'ANY', 'B', 'SYSTEM', ['/profile/notifications'], null),
    ess('EVENT_VALIDATED', [I, S, M, P], 'PARTNER', 'B', 'EVENT_STATUS', [PE], 'Événement validé'),
    ess('EVENT_REJECTED', [I, S, M, P], 'PARTNER', 'B', 'EVENT_STATUS', [PE], 'Événement non validé'),
    ess('EVENT_SUSPENDED', [I, S, M, P], 'PARTNER', 'B', 'EVENT_STATUS', [PE], 'Événement suspendu'),
    ess('EVENT_REACTIVATED', [I, S, M, P], 'PARTNER', 'B', 'EVENT_STATUS', [PE], 'Événement réactivé'),
    ess('EVENT_PUBLISHED_BY_ADMIN', [I, P, M, S], 'PARTNER', 'B', 'EVENT_STATUS', [PE], 'Événement publié'), // G.49
    opt('FIRST_TICKET_SOLD', 'PRO_ACTIVITY', [I, P, S, M], 'PARTNER', 'SALES', [`${PE}?tab=ventes`], 'Premier billet vendu'),
    // avis phase 2 (2a, modification signalée) : + notification (B14)
    opt('NEW_ORDER', 'PRO_ACTIVITY', [I, P], 'PARTNER', 'SALES', [`${PE}?tab=ventes`], 'Nouvelle commande'),
    opt('CATEGORY_SOLD_OUT', 'PRO_ACTIVITY', [I, P, S, M], 'PARTNER', 'CATEGORY_SOLD_OUT', [`${PE}?tab=ventes`], 'Catégorie complète'),
    opt('EVENT_SOLD_OUT', 'PRO_ACTIVITY', [I, P, S, M], 'PARTNER', 'EVENT_FULLY_SOLD_OUT', [`${PE}?tab=ventes`], 'Événement complet'),
    ess('SHIFT_DISCREPANCY', [I, S, P, M], 'PARTNER', 'A', 'ALERT', [`${PE}?tab=caisse`], 'Écart de caisse'), // G.49
    ess('WITHDRAWAL_PAID', [I, S, M, P], 'ANY', 'A', 'WITHDRAWAL_PAID', ['/partner/finance/retraits/:cashout', '/wallet/retraits/:cashout'], 'Retrait versé'), // finition 5 : lien de l'objet exact (modification signalée)
    ess('WITHDRAWAL_REJECTED', [I, S, M, P], 'ANY', 'A', 'WITHDRAWAL_REJECTED', ['/partner/finance/retraits/:cashout', '/wallet/retraits/:cashout'], 'Retrait refusé'), // finition 5 : lien de l'objet exact (modification signalée)
    ess('WITHDRAWAL_UNCERTAIN', [I, S, P, M], 'ANY', 'A', 'WITHDRAWAL_PENDING_CHECK', ['/partner/finance/retraits/:cashout', '/wallet/retraits/:cashout'], 'Retrait en vérification'), // G.49 ; finition 5 : lien de l'objet exact (modification signalée)
    ess('CANCEL_REFUNDS_DONE', [I, M, P, S], 'PARTNER', 'A', 'REFUND_PROGRESS', [`${PE}?tab=cloture`], 'Remboursements terminés'),
    ess('CANCEL_REFUNDS_BLOCKED', [I, M, P, S], 'PARTNER', 'A', 'REFUND_PROGRESS', [`${PE}?tab=cloture`], 'Remboursements en attente'),
    ess('PARTNER_REGISTERED_ACK', [I, S, M, P], 'PARTNER', 'B', 'KYC', ['/partner/dashboard'], 'Inscription reçue'), // lot 9 quinquies (C3) : + SMS
    ess('PARTNER_VALIDATED', [I, S, M, P], 'PARTNER', 'B', 'KYC', ['/partner/dashboard'], 'Compte partenaire validé'),
    ess('PARTNER_REJECTED', [I, S, M, P], 'PARTNER', 'B', 'KYC', ['/partner/dashboard'], 'Demande refusée'),
    ess('PARTNER_SUSPENDED', [I, S, M, P], 'PARTNER', 'A', 'KYC', ['/partner/dashboard'], 'Compte suspendu'),
    ess('PARTNER_REACTIVATED', [I, S, M, P], 'PARTNER', 'B', 'KYC', ['/partner/dashboard'], 'Compte réactivé'),
    ess('TRIAL_STARTED', [I, M, P], 'PARTNER', 'B', 'TRIAL', ['/partner/dashboard'], 'Période d\'essai activée'), // lot 9 bis (R31, 11.2 M5) : SMS retiré, + EMAIL
    ess('SUBSCRIPTION_ACTIVATED', [I, M, P], 'PARTNER', 'A', 'SUBSCRIPTION_ACTIVATED', ['/partner/subscription'], 'Abonnement activé'), // G.49
    // Lot 8, tâche 8.2 m (contrat 10.1) : le lien suit la cible du paiement, voir « PAYMENT_SUCCESS : lien selon la cible ».
    // avis phase 2 (2a, modification signalée) : + SMS (B5)
    ess('PAYMENT_SUCCESS', [I, M, P, S], 'CLIENT', 'A', 'PAYMENT_SUCCESS', ['/paiement/:payment', '/partner/subscription'], 'Paiement confirmé'), // G.49 ; lot UX-A : sans cible propre, lien = page du paiement
    // Lot 10a (migration 20261122000007, modification signalée au rapport) : parcours de réservation d'une salle ; SMS
    // pour la confirmation, le rappel du solde, le délai dépassé, l'annulation et le remboursement seulement.
    // Lot 10b (migration 20261126000003, modification signalée au rapport) : 4 canaux à chaque étape ; liens vers la
    // réservation (« Mes réservations » du client, espace de la salle) ; 4 types de plus et 2 avis aux administrateurs.
    ess('HALL_RESERVATION_PENDING', [I, P, M, S], 'CLIENT', 'B', 'HALL_RESERVATION', ['/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Réservation demandée'),
    ess('HALL_RESERVATION_REQUESTED', [I, P, M, S], 'PARTNER', 'B', 'HALL_RESERVATION', ['/partner/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Nouvelle réservation'),
    ess('HALL_RESERVATION_CONFIRMED', [I, P, M, S], 'CLIENT', 'B', 'HALL_RESERVATION', ['/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59#justificatif'], 'Réservation confirmée'),
    ess('HALL_RESERVATION_CANCELLED', [I, P, M, S], 'CLIENT', 'A', 'HALL_RESERVATION', ['/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Réservation annulée'),
    ess('HALL_RESERVATION_CANCELLED_PRO', [I, P, M, S], 'PARTNER', 'A', 'HALL_RESERVATION', ['/partner/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Réservation annulée'),
    ess('HALL_BALANCE_PAID', [I, P, M, S], 'ANY', 'B', 'HALL_RESERVATION', ['/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59#justificatif', '/partner/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Réservation payée'),
    ess('HALL_BALANCE_REMINDER', [I, P, M, S], 'CLIENT', 'B', 'HALL_RESERVATION', ['/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Solde à payer'),
    ess('HALL_PAYMENT_DEADLINE_PASSED', [I, P, M, S], 'CLIENT', 'A', 'HALL_RESERVATION', ['/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Délai de paiement dépassé'),
    ess('HALL_PAYMENT_REFUNDED', [I, P, M, S], 'CLIENT', 'A', 'HALL_RESERVATION', ['/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Paiement remboursé'),
    ess('HALL_REFUND_PAID', [I, P, M, S], 'CLIENT', 'A', 'HALL_RESERVATION', ['/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Remboursement versé'),
    ess('HALL_EVE_REMINDER', [I, P, M, S], 'ANY', 'B', 'HALL_RESERVATION', ['/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59', '/partner/halls/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'C’est demain'),
    ess('HALL_EARNINGS_AVAILABLE', [I, P, M, S], 'PARTNER', 'A', 'HALL_RESERVATION', ['/partner/halls/reservations/:reservation'], 'Recettes disponibles'), // finition 5 : lien de l'objet exact (modification signalée)
    ess('HALL_VALIDATION_DECIDED', [I, P, M, S], 'PARTNER', 'A', 'HALL_RESERVATION', ['/partner/halls/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Salle refusée'),
    ess('ADMIN_HALL_SUBMITTED', [I, P, M], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/halls/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Salle à valider', 'halls.validate'),
    ess('ADMIN_HALL_CHANGED', [I, P, M], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/halls/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Salle modifiée', 'halls.validate'),
    // Contre-vérification du lot 10b (ajout signalé) : droits d'un administrateur donnés ou retirés
    ess('ADMIN_PERMISSIONS_CHANGED', [I, P, M, S], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/mes-droits'], 'Vos permissions ont changé'),
    ess('ADMIN_PERMISSIONS_ALERT', [I, P, M, S], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/users'], 'Permissions d’un administrateur modifiées'),
    // Lot 11a (migration 20261123000108, ajout signalé au rapport) : parcours de réservation d'une table, 4 canaux à chaque étape
    // Lot 11b (modification signalée au rapport) : chaque avis d'une table mène à la réservation (client ou
    // établissement), la décision à la fiche de l'établissement ; deux types ajoutés ; titre du rappel
    ess('TABLE_RESERVATION_CONFIRMED', [I, P, M, S], 'CLIENT', 'B', 'TABLE_RESERVATION', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Table réservée'),
    ess('TABLE_REQUEST_SENT', [I, P, M, S], 'CLIENT', 'B', 'TABLE_RESERVATION', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Demande envoyée'),
    ess('TABLE_REQUEST_TO_ANSWER', [I, P, M, S], 'PARTNER', 'B', 'TABLE_RESERVATION', ['/partner/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Demande à accepter'),
    ess('TABLE_NEW_RESERVATION', [I, P, M, S], 'PARTNER', 'B', 'TABLE_RESERVATION', ['/partner/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Nouvelle réservation'),
    ess('TABLE_REQUEST_REFUSED', [I, P, M, S], 'CLIENT', 'A', 'TABLE_RESERVATION', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Demande refusée'),
    ess('TABLE_REQUEST_EXPIRED', [I, P, M, S], 'CLIENT', 'A', 'TABLE_RESERVATION', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Demande sans réponse'),
    ess('TABLE_HOLD_EXPIRED', [I, P, M, S], 'CLIENT', 'B', 'TABLE_RESERVATION', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Acompte non payé à temps'),
    ess('TABLE_RESERVATION_CANCELLED', [I, P, M, S], 'CLIENT', 'A', 'TABLE_RESERVATION', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Réservation annulée'),
    ess('TABLE_RESERVATION_CANCELLED_PRO', [I, P, M, S], 'PARTNER', 'A', 'TABLE_RESERVATION', ['/partner/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Réservation annulée'),
    ess('TABLE_NO_SHOW', [I, P, M, S], 'CLIENT', 'A', 'TABLE_RESERVATION', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Absence constatée'),
    ess('TABLE_PAYMENT_REFUNDED', [I, P, M, S], 'CLIENT', 'A', 'TABLE_RESERVATION', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Paiement remboursé'),
    opt('TABLE_REMINDER', 'REMINDERS', [I, P, M, S], 'CLIENT', 'REMINDER', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59?rappel=1'], 'Votre table vous attend'),
    ess('TABLE_CLIENT_COMING', [I, P, M, S], 'PARTNER', 'B', 'TABLE_RESERVATION', ['/partner/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Le client arrive'),
    ess('TABLE_REFUND_PAID', [I, P, M, S], 'CLIENT', 'A', 'TABLE_RESERVATION', ['/tables/reservations/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Remboursement versé'),
    // Lot 11c-a (ajout signalé au rapport) : tables d'un événement (migration 20261201000006)
    ess('EVENT_TABLE_CONFIRMED', [I, P, M, S], 'CLIENT', 'B', 'TICKET', ['/tickets?tab=tables#table-:booking'], 'Table réservée'), // lot 11c-b : « Ma table » (modification signalée)
    ess('EVENT_TABLE_SOLD', [I, P, M, S], 'PARTNER', 'B', 'SALES', [`${PE}?tab=ventes`], /^Tables? vendues?$/),
    opt('EVENT_TABLE_SEATS_REMINDER', 'REMINDERS', [I, P, M, S], 'CLIENT', 'REMINDER', ['/tickets?tab=tables#table-:booking'], 'Vos invités attendent leurs places'), // lot 11c-b : « Ma table » (modification signalée)
    ess('ADMIN_EVENT_TABLES_CHANGED', [I, P, M, S], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/events/:event'], 'Tables modifiées après validation', 'events.read'),
    ess('VENUE_VALIDATION_DECIDED', [I, P, M, S], 'PARTNER', 'A', 'TABLE_RESERVATION', ['/partner/tables/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Établissement refusé'),
    // Lot 10b (point 1, modification signalée) : droit halls.validate
    ess('ADMIN_VENUE_SUBMITTED', [I, P, M], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/venues/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Établissement à valider', 'halls.validate'),
    // Lot 12a (migration 20261130000007, ajout signalé au rapport) : étapes d'une commande, 4 canaux à chaque étape ; chaque avis mène à la commande
    ess('ORDER_RECEIVED', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande reçue'),
    // Lot 12b, correctifs après contre-vérification (idée 12, modification signalée) : reste à payer → panneau du solde
    ess('ORDER_ACCEPTED', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59?payer=solde'], 'Commande acceptée'),
    ess('ORDER_PREPARING', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande en préparation'),
    // Lot 12b, correctifs après contre-vérification (idée 11, modification signalée) : à retirer → mode comptoir
    ess('ORDER_READY', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59?comptoir=1'], 'Commande prête'),
    ess('ORDER_ON_THE_WAY', [I, P, M], 'CLIENT', 'B', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande en route'),
    ess('ORDER_HANDED_OVER', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande livrée'),
    ess('ORDER_CANCELLED', [I, P, M, S], 'CLIENT', 'A', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande annulée'),
    ess('ORDER_PAYMENT_REFUNDED', [I, P, M, S], 'CLIENT', 'A', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Paiement remboursé'),
    ess('ORDER_REFUND_PAID', [I, P, M, S], 'CLIENT', 'A', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Remboursement versé'),
    ess('ORDER_PICKUP_REMINDER', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande à retirer'),
    ess('ORDER_NOT_COLLECTED', [I, P, M, S], 'CLIENT', 'A', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande non retirée'),
    ess('ORDER_NEW', [I, P, M, S], 'PARTNER', 'B', 'ORDER', ['/partner/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Nouvelle commande'),
    ess('ORDER_CANCELLED_PRO', [I, P, M, S], 'PARTNER', 'A', 'ORDER', ['/partner/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande annulée'),
    ess('ORDER_HANDED_OVER_PRO', [I, P, M, S], 'PARTNER', 'B', 'ORDER', ['/partner/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande livrée'),
    ess('ORDER_COURIER_ASSIGNED', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/courier/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Livraison à faire'),
    ess('ORDER_COURIER_CANCELLED', [I, P, M, S], 'CLIENT', 'A', 'ORDER', ['/courier/orders'], 'Livraison annulée'),
    // avis phase 2 (2a, modification signalée) : + SMS (B6)
    ess('ORDER_COURIER_INVITED', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/courier/invitations/b2d4f6a8-0c1e-4b3d-9f5a-7c9e1b3d5f04'], 'Invitation à livrer'),
    // Lot 12c (migration 20261224000001, ajout signalé au rapport) : produit « à vérifier » (administration) et décision (partenaire)
    // avis phase 2 (2d, modification signalée) : + notification (B8)
    ess('ADMIN_PRODUCT_REVIEW', [I, M, P], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/products?produit=a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Produit à vérifier', 'partners.validate'),
    ess('PRODUCT_REVIEW_DECIDED', [I, P, M], 'PARTNER', 'A', 'ORDER', ['/partner/products/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], /^Produit (autorisé à la vente|vérifié|non vendu en ligne)$/),
    // Contre-vérification du lot 12c (migration 20261224000005, ajout signalé au rapport) : avis ajoutés (point 7) et revue groupée
    ess('ORDER_CODE_LOCKED', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Code de remise bloqué'),
    ess('ORDER_RESPONSE_REMINDER', [I, P, M, S], 'PARTNER', 'B', 'ORDER', ['/partner/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande sans réponse'),
    ess('ORDER_PREP_REMINDER', [I, P, M, S], 'PARTNER', 'B', 'ORDER', ['/partner/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande à préparer'),
    ess('ORDER_READY_COURIER', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/courier/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande prête à livrer'),
    ess('ORDER_SCHEDULED_REMINDER', [I, P, M, S], 'CLIENT', 'B', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Votre commande approche'),
    ess('PRODUCT_DECISION_SMS', [S], 'PARTNER', 'A', null, ['/partner/products/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], null),
    ess('ADMIN_ORDER_REFUND_BLOCKED', [S], 'ADMIN', 'B', null, ['/admin/finance#versements-a-reprendre'], null, 'refunds.manage'),
    // avis phase 2 (2d, modification signalée) : + notification (B8)
    ess('ADMIN_PRODUCTS_REVIEW_BATCH', [I, M, P], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/products'], 'Produits à vérifier', 'partners.validate'),
    // Lot 12d (ajouts signalés au rapport) : livreur (A6, A7), client absent, signalements, fermetures, pause
    ess('ORDER_COURIER_ANSWERED', [I, P], 'PARTNER', 'B', 'ORDER', ['/partner/orders/livreurs?invitation=b2d4f6a8-0c1e-4b3d-9f5a-7c9e1b3d5f04'], 'Livreur ajouté'),
    ess('ORDER_COURIER_REMOVED', [I, P], 'CLIENT', 'A', 'ORDER', ['/courier/orders?equipe=b2d4f6a8-0c1e-4b3d-9f5a-7c9e1b3d5f04'], 'Vous ne livrez plus'),
    ess('ORDER_COURIER_RETURN', [I, P], 'CLIENT', 'A', 'ORDER', ['/courier/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Rapportez la commande'),
    ess('ORDER_CLIENT_ABSENT', [I, P, M, S], 'CLIENT', 'A', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Le livreur n’arrive pas à vous joindre'),
    ess('ORDER_CLIENT_ABSENT_PRO', [I, P], 'PARTNER', 'A', 'ORDER', ['/partner/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Client absent'),
    ess('ORDER_ABSENCE_DECIDED', [I, P, M, S], 'CLIENT', 'A', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commande non livrée'),
    // Lot 12d, correctifs après contre-vérification (T4, modification signalée au rapport) : email aussi
    ess('ORDER_ABSENCE_DECIDED_PRO', [I, P, M], 'PARTNER', 'A', 'ORDER', ['/partner/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Absence du client : décision'),
    ess('ORDER_ISSUE_PRO', [I, P], 'PARTNER', 'A', 'ORDER', ['/partner/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Problème signalé'),
    ess('ORDER_ISSUE_CLOSED', [I, P], 'CLIENT', 'A', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Signalement traité'),
    ess('ORDER_CLOSURE_ORDERS', [I, P], 'PARTNER', 'B', 'ORDER', ['/partner/tables/edition/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59/fermetures?fermeture=a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commandes pendant la fermeture'),
    ess('ORDER_PAUSE_ENDED', [I, P], 'PARTNER', 'B', 'ORDER', ['/partner/orders?etablissement=a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Commandes reprises'),
    ess('ADMIN_ORDER_ABSENT', [I, M], 'ADMIN', 'B', 'ORDER', ['/admin/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Absence à décider', 'refunds.manage'),
    ess('ADMIN_ORDER_ISSUE', [I, M], 'ADMIN', 'B', 'ORDER', ['/admin/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Signalements à traiter', 'refunds.manage'),
    // Lot 12d, correctifs après contre-vérification (idée 11, ajout signalé au rapport) : « Je suis devant chez vous »
    ess('ORDER_COURIER_AT_DOOR', [I, P, S], 'CLIENT', 'A', 'ORDER', ['/orders/a3c5e7b9-1d2f-4a6c-8e4b-5f7a9c1e3d59'], 'Votre livreur est arrivé'),
    ess('PROMOTION_DECIDED', [I, M, P, S], 'PARTNER', 'B', 'PROMOTION', [PE], /^Mise en avant (acceptée|refusée)$/), // G.49
    ess('CONTROLLER_ASSIGNED', [I, P, S, M], 'CONTROLLER', 'B', 'CONTROLLER', ['/controller/scanner'], 'Nouvelle affectation'), // G.49 (11.3, minimum)
    ess('CONTROLLER_UNASSIGNED', [I, P, S, M], 'CONTROLLER', 'B', 'CONTROLLER', ['/controller/scanner'], 'Affectation retirée'), // G.49 (11.3, minimum)
    opt('CONTROLLER_REMINDER', 'REMINDERS', [I, P, S, M], 'CONTROLLER', 'CONTROLLER', ['/controller/scanner'], 'Contrôle demain'), // G.50
    ess('SHIFT_CLOSED_BY_OTHER', [I, P, M, S], 'CONTROLLER', 'A', 'ALERT', ['/controller/scanner'], 'Caisse fermée'), // G.49
    ess('CONTROLLER_ACTIVATED', [I, S, M, P], 'CONTROLLER', 'B', 'CONTROLLER', ['/controller/scanner'], 'Compte activé'), // G.49
    ess('ADMIN_EVENT_SUBMITTED', [I, P, M], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/events/:event'], 'Événement à valider', 'events.read'),
    ess('ADMIN_PARTNER_REGISTERED', [I, P, M], 'ADMIN', 'B', 'KYC', ['/admin/dashboard?partenaires=ALL&dossier=:partner'], 'Nouvelle candidature', 'partners.read'), // finition 5 : lien de l'objet exact (modification signalée)
    ess('ADMIN_REFUND_TO_RETRY', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#versements-a-reprendre'], 'Remboursement à reprendre', 'refunds.manage'),
    // Lot 8, tâche 8.2 a (contrat 6.1, L32) : alerte du second paiement réussi d'un même panier.
    ess('ADMIN_DUPLICATE_PAYMENT', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#remboursements-a-verser'], 'Paiement en double remboursé', 'refunds.manage'),
    ess('ADMIN_CASHOUT_UNCERTAIN', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#versements-a-reprendre'], 'Versement incertain', 'refunds.manage'),
    // avis phase 2 (2d, modification signalée) : + notification (B9)
    ess('ADMIN_WITHDRAWAL_REJECTED', [I, M, P], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#du-aux-partenaires'], /^Retrait (refusé par l'opérateur|constaté non versé)$/, 'refunds.manage'), // finition 4 (E-33) : variante non versé (signalé)
    // avis phase 2 (2d, modification signalée) : + notification (B9)
    ess('ADMIN_FINANCE_DEBT', [I, M, P], 'ADMIN', 'B', 'FINANCE_ALERT', ['/admin/finance#creances'], 'Créance sur un compte', 'payments.read'),
    // avis phase 2 (2a, modification signalée) : + notification (B11)
    ess('ADMIN_NOTIFICATION_FAILED', [I, M, P], 'ADMIN', 'B', 'NOTIFICATION_ALERT', ['/admin/notifications/:outbox'], 'Envoi en échec', 'notifications.read'), // G.49
    // avis phase 2 (2a, modification signalée) : + notification (B11)
    ess('ADMIN_SMS_DAILY_THRESHOLD', [I, M, P], 'ADMIN', 'B', 'SMS_DAILY_THRESHOLD', ['/admin/notifications'], 'Volume de SMS indispensables élevé', 'notifications.read'), // 11.2 M6
    // avis phase 2 (2d, modification signalée) : + notification seulement (B10, D4)
    ess('ADMIN_SMS_CAP_GLOBAL', [I, M, P], 'ADMIN', 'B', 'SMS_DAILY_CAP_REACHED', ['/admin/notifications'], 'Plafond de SMS atteint : codes bloqués', 'notifications.read'), // G.49 ; finition 4 (E-05) : titre qui dit ce qui s'arrête (signalé)
    // avis phase 2 (2d, modification signalée) : + notification seulement (B10, D4)
    ess('ADMIN_SMS_CAP_NON_OTP', [I, M, P], 'ADMIN', 'B', 'SMS_NON_OTP_SHARE_REACHED', ['/admin/notifications'], 'Quota de SMS hors codes atteint', 'notifications.read'), // G.49 ; finition 4 (E-05) (signalé)
    // Lot 9 quater (A8 : AUD-05) : type ajouté (modification signalée au rapport)
    // avis phase 2 (2d, modification signalée) : + notification seulement (B10, D4)
    ess('ADMIN_SMS_CAP_NEW_NUMBERS', [I, M, P], 'ADMIN', 'B', 'SMS_DAILY_CAP_REACHED', ['/admin/notifications'], 'Codes d’inscription : part du jour atteinte', 'notifications.read'),
    // Lot 7, tâche 7.0 a (contrat 4.1, M2.1, D15) : alerte à 80 % du plafond optionnel et prévision de la veille.
    // avis phase 2 (2a, modification signalée) : + notification (B11)
    ess('ADMIN_SMS_OPTIONAL_80', [I, M, P], 'ADMIN', 'B', 'SMS_DAILY_THRESHOLD', ['/admin/notifications'], 'SMS optionnels : 80 % du plafond', 'notifications.read'),
    // avis phase 2 (2a, modification signalée) : + notification (B11)
    ess('ADMIN_SMS_FORECAST', [I, M, P], 'ADMIN', 'B', 'SMS_DAILY_THRESHOLD', ['/admin/notifications'], 'Budget SMS de demain insuffisant', 'notifications.read'),
    sync('OTP_LOGIN'),
    sync('OTP_REGISTER'),
    sync('OTP_PASSWORD_RESET'),
    sync('OTP_WITHDRAWAL'),
    sync('OTP_PHONE_CHANGE'), // lot 9, tâche 9.2
    sync('OTP_ACCOUNT_DELETION'), // lot 13g-1 (migration 20270220000003) : code de suppression du compte
    // Lot « Légal A » (ajouts signalés au rapport) : remboursement non versé à 10 jours (Q9), signalement d'un contenu et
    // accusé de réception (G28)
    ess('ADMIN_REFUND_OVERDUE', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#remboursements-a-verser'], 'Remboursement en retard', 'refunds.manage'),
    // Lot P1 (migration 20270316000002, ajouts signalés au rapport) : paiement à vérifier, paiements non vérifiés
    ess('ADMIN_PAYMENT_TO_REVIEW', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#versements-a-reprendre'], 'Paiement à vérifier', 'refunds.manage'),
    ess('ADMIN_PAYMENTS_STUCK', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#versements-a-reprendre'], 'Paiements non vérifiés', 'refunds.manage'),
    ess('ADMIN_CASHOUT_SECOND_TRANSACTION', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#versements-a-reprendre'], 'Versement peut-être payé deux fois', 'refunds.manage'),
    // Lot P1-bis (migrations 20270317000001 et 20270317000002, ajouts signalés au rapport)
    ess('ADMIN_CASHOUT_OUTCOME_CONFLICT', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#versements-a-reprendre'], 'Versement à vérifier', 'refunds.manage'),
    ess('ADMIN_PAYMENT_TASK_LATE', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#versements-a-reprendre'], 'Tâche des paiements en retard', 'refunds.manage'),
    ess('ADMIN_CONTENT_REPORTED', [I, P, M], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/signalements'], 'Contenu signalé', 'events.write'),
    ess('CONTENT_REPORT_RECEIVED', [I, M], 'CLIENT', 'A', 'ALERT', ['/aide#signaler'], 'Signalement reçu'),
    sync('OTP_AUTH_HOOK'),
    sync('CONTROLLER_INVITE'),
    // Lot « Finitions » : invitation à donner un avis et réponse du prestataire (cloche et push seulement)
    opt('VENUE_REVIEW_INVITE', 'AFTER_EVENT', [I, P], 'CLIENT', 'VENUE_REVIEW', ['/avis-lieu/TABLE/:source'], 'Votre avis compte'),
    opt('REVIEW_REPLY_RECEIVED', 'AFTER_EVENT', [I, P], 'CLIENT', 'REVIEW_REPLY', ['/tables/:venue'], 'Réponse à votre avis'),
];

const EXPECTED_BY_TYPE = new Map(EXPECTED.map((e) => [e.type, e]));
const RENDERED_TYPES = EXPECTED.filter((e) => !e.syncOnly);
const SMS_TYPES = RENDERED_TYPES.filter((e) => e.channels.includes(S));

/** Types dont le contenu in-app (G4) cite le titre de l'événement en entier (variables non tronquées). */
const IN_APP_WITH_TITLE = new Set([
    'PURCHASE_CONFIRMED', 'FREE_TICKETS_CONFIRMED', 'TRANSFER_OFFERED', 'TRANSFER_CANCELLED', 'TRANSFER_EXPIRED',
    'TRANSFER_CLAIMED_SENDER', 'TRANSFER_RECEIVED', 'TICKET_SCANNED', 'EVENT_CANCELLED', 'EVENT_SUSPENDED_HOLDER',
    'EVENT_REACTIVATED_HOLDER', 'EVENT_CHANGED', 'REMINDER_J1', 'REMINDER_H3', 'REFUND_REQUESTED', 'EVENT_VALIDATED',
    'EVENT_REJECTED', 'EVENT_SUSPENDED', 'EVENT_REACTIVATED', 'EVENT_PUBLISHED_BY_ADMIN', 'FIRST_TICKET_SOLD', 'NEW_ORDER',
    'CATEGORY_SOLD_OUT', 'EVENT_SOLD_OUT', 'SHIFT_DISCREPANCY', 'SHIFT_CLOSED_BY_OTHER', 'CANCEL_REFUNDS_DONE',
    'CANCEL_REFUNDS_BLOCKED', 'CONTROLLER_ASSIGNED', 'CONTROLLER_UNASSIGNED', 'CONTROLLER_REMINDER', 'ADMIN_EVENT_SUBMITTED',
    'PROMOTION_DECIDED', 'TICKET_REFUNDED_HOLDER', 'ADMIN_EVENT_PUBLISHED', 'ADMIN_EVENT_WITHDRAWN', 'SCAN_REFUSALS_ALERT',
]);

/**
 * Lot 7, tâche 7.9 (D93, contrat 19.4) : confirmations dont l'email a son propre contenu ; bouton « Voir mes
 * billets » au lieu de « Ouvrir Event Village », et les trois phrases (P1, P2 de la consigne, P3 de D99).
 */
const CONFIRMATION_EMAIL_TYPES = new Set(['PURCHASE_CONFIRMED', 'FREE_TICKETS_CONFIRMED', 'TRANSFER_RECEIVED']);
const CONFIRMATION_PHRASES = [
    'Votre billet s\'affiche dans l\'application, rubrique Mes billets. Son QR code change toutes les 20 secondes : une capture d\'écran ne sera pas acceptée à l\'entrée.',
    'Ouvrez votre billet avec du réseau avant d\'arriver : il restera disponible même sans connexion.',
    'En cas de problème à l\'entrée, présentez le numéro de votre billet et une pièce d\'identité : le contrôleur peut l\'enregistrer à la main.',
] as const;

/** Lot UX-A (E2) : bouton d'email nommé par la destination du lien — même table que le catalogue (emailCtaLabel). */
function expectedCtaLabel(path: string): string {
    if (path.startsWith('/tickets')) return 'Voir mes billets';
    if (path.startsWith('/halls/reservations')) return 'Voir ma réservation';
    if (path.startsWith('/partner/halls')) return 'Voir mes salles';
    if (path.startsWith('/halls/')) return 'Voir la salle';
    if (path.startsWith('/tables/reservations')) return 'Voir ma réservation';
    if (path.startsWith('/partner/tables')) return 'Voir la réservation';
    if (path.startsWith('/tables/')) return 'Voir l’établissement';
    if (path.startsWith('/partner/orders')) return 'Voir la commande';
    if (path.startsWith('/courier/orders')) return 'Voir la commande';
    if (path.startsWith('/orders')) return 'Voir ma commande';
    if (path.startsWith('/wallet')) return 'Voir mon portefeuille';
    if (path.startsWith('/partner/finance')) return 'Voir mes finances';
    if (path.startsWith('/partner/subscription')) return 'Voir mon abonnement';
    if (path.startsWith('/partner/mise-en-avant')) return 'Voir mes mises en avant';
    if (path.startsWith('/partner/events')) return 'Voir mes événements';
    if (path.startsWith('/partner/dashboard')) return 'Voir mon tableau de bord';
    if (path.startsWith('/partner/team')) return 'Voir mon équipe';
    if (path.startsWith('/partner/stats')) return 'Voir mes statistiques';
    if (path.startsWith('/partner')) return 'Voir mon espace partenaire';
    if (path.startsWith('/notifications')) return 'Voir mes notifications';
    if (path.startsWith('/invitations')) return 'Voir l’invitation';
    if (path.startsWith('/controller')) return 'Ouvrir le scanner';
    if (path.startsWith('/events/')) return 'Voir l’événement';
    if (path.startsWith('/explore')) return 'Explorer les événements';
    if (path.startsWith('/paiement/')) return 'Voir le paiement';
    if (path.startsWith('/profile')) return 'Voir mon profil';
    if (path.startsWith('/aide')) return 'Ouvrir l’aide';
    return 'Ouvrir Event Village';
}

// ── Contexte et données ────────────────────────────────────────────────────

/** URL de 27 caractères (F2.3). */
const APP_URL = 'https://ev.eventvillage.net';
const CTX: Ctx = { appUrl: APP_URL };
assert.equal(APP_URL.length, 27);

/** Espaces insécables et apostrophes typographiques ramenés à leur forme simple (in-app, push, email). */
function norm(s: string): string {
    return s.replace(/[  ]/g, ' ').replace(/[’‘]/g, '\'');
}

function clone(d: Data): Data {
    return JSON.parse(JSON.stringify(d)) as Data;
}

/** sample du catalogue, surchargé par `over`, sans les clés `drop`. */
function dataFrom(sample: Data, over: Data, drop: string[] = []): Data {
    const d: Data = { ...clone(sample), ...over };
    for (const k of drop) delete d[k];
    return d;
}

const EVENT_ID = '7b0c6a52-3f1e-4d2a-9c11-5e8f2a4b6c01';
const SHORT_EVENT: Data = { event_id: EVENT_ID, title: 'Gala Dakar', location: 'CICAD', city: 'Diamniadio', start_at: '2026-11-14T20:00:00.000Z' };
const NO_EVENT_KEYS = ['event_id', 'title', 'location', 'city', 'start_at'];

/** Texte saisi long, entièrement translittérable vers GSM-7 (ê, ë, ç, « », ’, –, …). */
const LONG_GSM_TEXT = 'Grande soirée « Ndëkk » – l’été à Saly : édition spéciale où ça va être très, très grand… vraiment très long';
/** Texte saisi long dont une partie n'est pas translittérable (autres écritures) : SMS UCS-2. */
const LONG_UCS2_TEXT = 'Soirée 日本の夏祭り et مهرجان دكار – édition très spéciale, très longue et encore plus longue que prévu';
/** Date au format le plus long (« mer. 30 sept. à 20:00 », 21 caractères). */
const LONGEST_DATE = '2026-09-30T20:00:00.000Z';

const FREE_TEXT_KEYS = new Set(['title', 'location', 'city', 'reason', 'company', 'category', 'controller_name', 'entry_point',
    'justification', 'public_notice', 'address', 'new_location', 'new_address', 'old_title', 'plan', 'hall_name', 'blocked_reason']);
const AMOUNT_KEYS = new Set(['amount', 'total', 'declared', 'price']);
const ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/;

/** Valeurs maximales réalistes de G3, appliquées à toutes les variables du sample qui en relèvent. */
function stress(sample: Data, text: string): Data {
    const d = clone(sample);
    const walk = (o: Data): void => {
        for (const [k, v] of Object.entries(o)) {
            if (typeof v === 'string' && FREE_TEXT_KEYS.has(k)) o[k] = text;
            else if (typeof v === 'string' && ISO_RE.test(v)) o[k] = LONGEST_DATE;
            else if (typeof v === 'number' && AMOUNT_KEYS.has(k)) o[k] = 9_999_999;
            else if (typeof v === 'number' && k === 'service_fee') o[k] = 99_999; // maximum de G3 (script smslen6/final.mjs)
            else if (typeof v === 'number' && k === 'difference') o[k] = -9_999_999;
            else if (typeof v === 'number' && k === 'ticket_count') o[k] = 10;
            else if (typeof v === 'boolean' && k === 'can_accept_cash') o[k] = false;
            else if (typeof v === 'string' && k === 'operator') o[k] = v === v.toUpperCase() ? 'ORANGE_MONEY' : 'Orange Money';
        }
    };
    walk(d);
    if (Array.isArray(d.events) && d.events.length > 0) {
        const first = d.events[0] as Data;
        d.events = Array.from({ length: 99 }, (_, i) => ({ ...first, title: `${text} ${i}`, start_at: LONGEST_DATE }));
    }
    return d;
}

/** Variantes de rendu d'un type pour la mesure de longueur (G3 : une ligne par variante). */
function variants(type: string, base: Data): Data[] {
    if (type === 'EVENT_CANCELLED') return [...['AUTO', 'ORGANIZER', 'NONE', 'TRANSFERRED'].map((refund_mode) => ({ ...base, refund_mode })), { ...base, refund_mode: 'ORGANIZER', recipient_kind: 'PHONE' }, { ...base, refund_mode: 'NONE', recipient_kind: 'PHONE' }]; // lot 9 bis (11.2 M2)
    if (type === 'EVENT_CHANGED') {
        const loc = typeof base.title === 'string' ? base.title : LONG_GSM_TEXT;
        const strip = ['new_start_at', 'new_end_at', 'new_location', 'new_address', 'old_title'];
        const b = dataFrom(base, {}, strip);
        return [
            { ...b, changed_fields: ['start_date', 'start_time'], new_start_at: LONGEST_DATE },
            { ...b, changed_fields: ['end_date', 'end_time'], new_end_at: LONGEST_DATE },
            { ...b, changed_fields: ['location'], new_location: loc },
            { ...b, changed_fields: ['start_date', 'location'], new_start_at: LONGEST_DATE, new_location: loc },
        ];
    }
    if (type === 'CONTROLLER_REMINDER' || type === 'CONTROLLER_ASSIGNED') {
        return [{ ...base, can_accept_cash: false }, { ...base, can_accept_cash: true }, { ...base, entry_point: null }];
    }
    // Lot 9 quinquies (D1) : texte nominatif (une candidature) et texte regroupé au pire cas (99 et 99).
    if (type === 'ADMIN_REVIEW_SMS') return [base, dataFrom(base, { partner_count: 99, event_count: 99 }, ['company']), dataFrom(base, { partner_count: 0, event_count: 99 }, ['company']),
        // Lot 11a (ajout signalé) : établissements à valider, pire cas des trois parties
        dataFrom(base, { partner_count: 99, event_count: 99, venue_count: 99 }, ['company']),
        // Lot 10b (ajout signalé) : salles à valider, pire cas des quatre parties
        dataFrom(base, { partner_count: 99, event_count: 99, venue_count: 99, hall_count: 99 }, ['company']),
        // Contre-vérification du lot 10b (ajout signalé) : salles validées modifiées, seules puis avec tout le reste
        dataFrom(base, { partner_count: 0, event_count: 0, venue_count: 0, hall_count: 0, hall_changed_count: 99 }, ['company']),
        dataFrom(base, { partner_count: 99, event_count: 99, venue_count: 99, hall_count: 99, hall_changed_count: 99 }, ['company']),
        // Lot « Avis », phase 2 (2d, ajout signalé) : produits à vérifier, seuls puis avec tout le reste
        dataFrom(base, { partner_count: 0, event_count: 0, product_count: 99 }, ['company']),
        dataFrom(base, { partner_count: 99, event_count: 99, venue_count: 99, hall_count: 99, hall_changed_count: 99, product_count: 99 }, ['company'])];
    // Lot « Avis », phase 2 (2g, ajout signalé) : paiement non abouti, chaque objet payé (titre long pour les billets)
    if (type === 'PAYMENT_NOT_COMPLETED') return [base, ...['ORDER', 'HALL_RESERVATION', 'TABLE_RESERVATION', 'SUBSCRIPTION', 'PROMOTION', 'AUTRE'] // lot 13b (ajout signalé) : + PROMOTION
        .map((target) => dataFrom(base, { target, order_id: EVENT_ID, order_number: 'CMD-261205-A1B2C3D4E5F6' }, NO_EVENT_KEYS))];
    // Lot « Avis », phase 2 (2d, ajout signalé) : argent à vérifier, quatre parties au pire cas, puis une seule
    if (type === 'ADMIN_MONEY_SMS') return [dataFrom(base, { resume_count: 99, uncertain_count: 99, duplicate_count: 99, debt_count: 99 }),
        dataFrom(base, { resume_count: 999, uncertain_count: 999, duplicate_count: 999, debt_count: 999 }), dataFrom(base, { resume_count: 99, uncertain_count: 0, duplicate_count: 0, debt_count: 0 })];
    // Lot 13g-1 (ajout signalé) : SMS groupé des signalements, compteur seul puis au pire cas
    if (type === 'ADMIN_CONTENT_REPORTED_SMS') return [dataFrom(base, { report_count: 1 }), dataFrom(base, { report_count: 99 }), dataFrom(base, { report_count: 999 })];
    // Lot P1 (ajout signalé) : un paiement, puis un avis groupé
    if (type === 'ADMIN_PAYMENTS_STUCK') return [dataFrom(base, { count: 1 }), dataFrom(base, { count: 500 })];
    // Lot P1-bis (ajouts signalés) : versement bloqué ou non, issue contraire ou envoi sans réponse, chaque état écrit
    if (type === 'ADMIN_CASHOUT_SECOND_TRANSACTION') return [dataFrom(base, { blocked: false }), dataFrom(base, { blocked: true })];
    if (type === 'ADMIN_CASHOUT_OUTCOME_CONFLICT') return ['CONTRARY', 'NO_ANSWER'].flatMap((cause) => ['CONFIRME', 'ECHOUE', 'A_ENVOYER'].map((cashout_status) => dataFrom(base, { cause, cashout_status })));
    return type === 'ADMIN_EVENT_CHANGED' ? adminChangeVariants(base) : [base]; // lot 9 ter (B.7 T-B3) : parties PRICE et CHANNELS
}

/** Toutes les sorties texte d'un type pour un jeu de données (canaux déclarés). */
interface Rendered { channel: Ch; field: string; value: string }

function renderAll(e: CatalogEntry, d: Data): Rendered[] {
    const out: Rendered[] = [];
    if (e.channels.includes(I) && e.inApp) {
        const r = e.inApp(d);
        out.push({ channel: I, field: 'title', value: r.title }, { channel: I, field: 'content', value: r.content });
    }
    if (e.channels.includes(S) && e.sms) out.push({ channel: S, field: 'sms', value: e.sms(d, CTX) });
    if (e.channels.includes(P) && e.push) {
        const r = e.push(d);
        out.push({ channel: P, field: 'title', value: r.title }, { channel: P, field: 'body', value: r.body });
    }
    if (e.channels.includes(M) && e.email) {
        const r = e.email(d, CTX);
        out.push({ channel: M, field: 'subject', value: r.subject }, { channel: M, field: 'text', value: r.text }, { channel: M, field: 'html', value: r.html });
    }
    return out;
}

const EMOJI_RE = new RegExp('\\p{Extended_Pictographic}', 'u');

/** Défauts de rendu : variable non remplacée, valeur JS affichée, emoji, « § », code technique, lien externe. */
function renderDefects(r: Rendered): string[] {
    const v = r.value;
    const issues: string[] = [];
    if (typeof v !== 'string' || v.trim() === '') return [`${r.channel}.${r.field} vide ou non textuel (${JSON.stringify(v)})`];
    if (r.field === 'html') {
        if (/\{\{|\}\}|\$\{|\{[a-zA-Z_][\w.]*(?::\d+)?\}/.test(v)) issues.push('variable non remplacée dans le HTML');
    } else if (/[{}]/.test(v)) issues.push('accolade (variable non remplacée)');
    for (const bad of [/\bundefined\b/, /\bnull\b/, /\bNaN\b/, /\[object Object\]/, /Invalid Date/]) {
        if (bad.test(v)) issues.push(`valeur JS affichée (${bad.source})`);
    }
    if (EMOJI_RE.test(v)) issues.push('emoji');
    if (v.includes('§')) issues.push('« § »');
    if (r.field !== 'html') {
        const visible = v.replace(/https?:\/\/\S+/g, '');
        const code = /\b[A-Z][A-Z0-9]*_[A-Z0-9_]+\b|\b(WAVE|ORANGE_MONEY|ESSENTIAL|OPTIONAL|PUBLIE|SUSPENDU|ANNULE)\b/.exec(visible);
        if (code) issues.push(`code technique affiché « ${code[0]} »`);
        for (const url of v.match(/https?:\/\/\S+/g) ?? []) {
            if (!url.startsWith(`${APP_URL}/`) || url.slice(APP_URL.length).startsWith('//')) issues.push(`lien hors de l'application : ${url}`);
        }
        if (/claim|token/i.test(v)) issues.push('« claim » ou « token » dans le texte');
        if (/(?<![\w-])\d{6}(?![\w-])/.test(v)) issues.push('code à 6 chiffres');
    } else {
        const hrefRe = /href\s*=\s*"([^"]*)"/g;
        let m: RegExpExecArray | null;
        while ((m = hrefRe.exec(v)) !== null) {
            const href = m[1].replace(/&amp;/g, '&');
            if (href !== APP_URL && !href.startsWith(`${APP_URL}/`) && !href.startsWith('mailto:')) issues.push(`lien HTML hors de l'application : ${href}`);
        }
        if (/claim|token/i.test(v.replace(/<[^>]+>/g, ''))) issues.push('« claim » ou « token » dans le HTML');
    }
    return issues;
}

// ── Registre et catalogue ──────────────────────────────────────────────────

describe('6.3 Catalogue : registre SQL = catalogue TS = table G2 (contrat C1, G1, G2)', () => {
    test('NOTIFICATION_CATALOG contient exactement les types de G2, chacun avec ses attributs', async () => {
        const { catalog } = await catalogModule();
        assert.deepEqual(Object.keys(catalog).sort(), EXPECTED.map((e) => e.type).sort(), 'types du catalogue = types de G2');
        for (const exp of EXPECTED) {
            const e = known(catalog, exp.type);
            assert.equal(e.type, exp.type, `${exp.type} : champ type`);
            assert.deepEqual(
                { family: e.family, topic: e.topic, channels: [...e.channels].sort(), audience: e.audience, suspendedPolicy: e.suspendedPolicy, syncOnly: e.syncOnly, adminPermission: e.adminPermission },
                { family: exp.family, topic: exp.topic, channels: [...exp.channels].sort(), audience: exp.audience, suspendedPolicy: exp.suspendedPolicy, syncOnly: exp.syncOnly, adminPermission: exp.adminPermission },
                `${exp.type} : attributs du catalogue (G2)`);
            if (exp.inAppType) {
                assert.equal(e.inAppType, exp.inAppType, `${exp.type} : inAppType (notifications.type)`);
                assert.ok(Object.prototype.hasOwnProperty.call(NOTIFICATION_TYPE_META, e.inAppType),
                    `${exp.type} : inAppType ${e.inAppType} sans libellé dans lib/notifications/notification-types.ts (G1)`);
            }
        }
    });

    test('public.notification_types = NOTIFICATION_CATALOG (type, famille, sujet, canaux, audience, politique, journal, permission)', async () => {
        const { catalog } = await catalogModule();
        const { data, error } = await service.from('notification_types').select('*');
        assert.equal(error, null, `lecture de public.notification_types : ${error?.message} (code ${error?.code}) — registre du contrat C1, migration 20261103000002`);
        const rows = (data ?? []) as Array<Record<string, unknown>>;
        const fromDb = rows.map((r) => ({
            type: r.type, family: r.family, topic: r.topic ?? null, channels: [...(r.channels as string[])].sort(), audience: r.audience,
            suspendedPolicy: r.suspended_policy, syncOnly: r.sync_only, adminPermission: r.admin_permission ?? null,
        })).sort((a, b) => String(a.type).localeCompare(String(b.type)));
        const fromTs = Object.values(catalog).map((e) => ({
            type: e.type, family: e.family, topic: e.topic, channels: [...e.channels].sort(), audience: e.audience,
            suspendedPolicy: e.suspendedPolicy, syncOnly: e.syncOnly, adminPermission: e.adminPermission,
        })).sort((a, b) => a.type.localeCompare(b.type));
        assert.deepEqual(fromDb, fromTs, 'registre SQL et catalogue TS identiques');
    });

    test('chaque type rend chaque canal qu\'il déclare (sample), sans variable manquante ni valeur JS affichée', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const exp of RENDERED_TYPES) {
            const e = known(catalog, exp.type);
            assert.ok(e.sample && typeof e.sample === 'object', `${exp.type} : sample absent (G1)`);
            const fns: Record<Ch, keyof CatalogEntry> = { IN_APP: 'inApp', SMS: 'sms', PUSH: 'push', EMAIL: 'email' };
            const missing = exp.channels.filter((ch) => typeof e[fns[ch]] !== 'function');
            for (const ch of missing) issues.push(`${exp.type} : rendu ${ch} absent (${String(fns[ch])})`);
            if (missing.length > 0) continue;
            for (const r of renderAll(e, e.sample)) {
                for (const issue of renderDefects(r)) issues.push(`${exp.type} ${r.channel}.${r.field} : ${issue} — ${JSON.stringify(r.value).slice(0, 200)}`);
            }
        }
        assert.deepEqual(issues, [], `rendus défectueux :\n${issues.join('\n')}`);
    });

    test('A29 : ADMIN_REFUND_TO_RETRY nomme le solde insuffisant, pas un bénéficiaire incomplet', async () => {
        const { renderNotification } = await catalogModule();
        const rendered = renderNotification('ADMIN_REFUND_TO_RETRY', 'IN_APP', { cashout_id: '00000000-0000-4000-8000-000000000001', amount: 5000, cashout_status: 'BLOQUE', blocked_reason: 'SOLDE_INSUFFISANT' }, CTX) as { content: string };
        assert.match(rendered.content, /solde/i, rendered.content);
        assert.doesNotMatch(rendered.content, /bénéficiaire/i, rendered.content);
        assert.doesNotMatch(rendered.content, /SOLDE_INSUFFISANT/, rendered.content);
    });

    test('renderNotification lève TemplateDataError quand une variable obligatoire manque, et rend le même texte que le catalogue', async () => {
        const { catalog, renderNotification, TemplateDataError } = await catalogModule();
        const e = catalog.PURCHASE_CONFIRMED;
        const missing = dataFrom(e.sample, {}, ['title']);
        let caught: unknown = null;
        try {
            renderNotification('PURCHASE_CONFIRMED', 'SMS', missing, CTX);
        } catch (err) {
            caught = err;
        }
        assert.ok(caught instanceof TemplateDataError, `TemplateDataError attendue sans « title » (reçu : ${String(caught)})`);
        const err = caught as Error & { variable?: unknown };
        assert.ok(err.variable === 'title' || /\btitle\b/.test(err.message), `l'erreur nomme la variable manquante : ${err.message}`);

        const rendered = renderNotification('PURCHASE_CONFIRMED', 'SMS', e.sample, CTX);
        const sms = e.sms!(e.sample, CTX);
        assert.ok(JSON.stringify(rendered).includes(JSON.stringify(sms).slice(1, -1)), `renderNotification (SMS) = catalogue : ${JSON.stringify(rendered)}`);
    });

    test('liens : chemin interne de G2 (« / », jamais « // » ni schéma), avec l\'identifiant du sample', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const exp of RENDERED_TYPES) {
            if (!exp.links) continue;
            const e = known(catalog, exp.type);
            const link = e.link(e.sample);
            if (typeof link !== 'string' || !link.startsWith('/') || link.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(link) || /\s/.test(link)) {
                issues.push(`${exp.type} : lien non interne ${JSON.stringify(link)}`);
                continue;
            }
            // Finition 5 : identifiants des liens d'objets (:ticket, :transfer, :cashout, :partner, :invitation, :reservation) pris dans le sample
            const allowed = exp.links.map((l) => l.replace(/:(event|outbox|ticket|transfer|cashout|partner|invitation|reservation|booking|source|review|venue|hall|payment)\b/g, (_m, k: string) => String(e.sample[`${k}_id`])));
            if (!allowed.includes(link)) issues.push(`${exp.type} : lien ${link}, attendu ${allowed.join(' ou ')}`);
        }
        assert.deepEqual(issues, [], issues.join('\n'));
    });

    test('PAYMENT_SUCCESS : lien selon la cible, un abonnement mène à /partner/subscription (8.2 m, contrat 10.1)', async () => {
        const e = await entry('PAYMENT_SUCCESS');
        const { renderNotification } = await catalogModule();
        const data = dataFrom(e.sample, { payment_target: 'SUBSCRIPTION' });
        assert.equal(e.link(data), '/partner/subscription', 'lien du catalogue pour payment_target = SUBSCRIPTION');
        const rendered = renderNotification('PAYMENT_SUCCESS', 'IN_APP', data, CTX) as { actionUrl?: unknown };
        assert.equal(rendered.actionUrl, '/partner/subscription', `renderNotification (IN_APP) : ${JSON.stringify(rendered)}`);
    });

    test('PAYMENT_SUCCESS (lot UX-A) : lien selon la cible ; sans cible, la page du paiement', async () => {
        const e = await entry('PAYMENT_SUCCESS');
        assert.equal(e.link(dataFrom(e.sample, { payment_target: 'ORDER' })), '/orders', 'lien pour payment_target = ORDER');
        assert.equal(e.link(dataFrom(e.sample, { payment_target: 'HALL_RESERVATION' })), '/halls/reservations', 'lien pour payment_target = HALL_RESERVATION');
        assert.equal(e.link(dataFrom(e.sample, { payment_target: 'TABLE_RESERVATION' })), '/tables/reservations', 'lien pour payment_target = TABLE_RESERVATION');
        const queued = dataFrom(e.sample, {}, ['payment_target']);
        assert.ok(!('payment_target' in queued), 'ligne d\'avant la migration : données sans payment_target');
        assert.equal(e.link(queued), `/paiement/${e.sample.payment_id}`, 'ligne déjà en file : page du paiement, aucune levée');
    });
});

// ── In-app, push, email ────────────────────────────────────────────────────

describe('6.3 Catalogue : in-app, push et email (contrat G4, F3)', () => {
    test('titres in-app exacts (G4) ; variables in-app non tronquées (titre complet de l\'événement)', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const exp of RENDERED_TYPES) {
            if (!exp.channels.includes(I) || !exp.title) continue;
            const e = known(catalog, exp.type);
            const r = e.inApp!(e.sample);
            const ok = typeof exp.title === 'string' ? norm(r.title) === norm(exp.title) : exp.title.test(norm(r.title));
            if (!ok) issues.push(`${exp.type} : titre « ${r.title} », attendu « ${String(exp.title)} »`);
            if (IN_APP_WITH_TITLE.has(exp.type)) {
                const long = dataFrom(e.sample, { title: LONG_GSM_TEXT });
                if (!norm(e.inApp!(long).content).includes(norm(LONG_GSM_TEXT))) issues.push(`${exp.type} : le contenu in-app ne cite pas le titre complet`);
            }
        }
        assert.deepEqual(issues, [], issues.join('\n'));
    });

    test('contenus in-app exacts pour des valeurs courtes (G4)', async () => {
        // Cinquième élément facultatif : clés retirées du sample (variables facultatives absentes).
        const cases: Array<[string, Data, string, string, string[]?]> = [
            ['TICKET_SCANNED', SHORT_EVENT, 'Entrée validée', 'Votre billet pour « Gala Dakar » a été contrôlé à l\'entrée.'],
            // Lot 7, tâche 7.9 (D94, contrat 19.4) : numéro du billet reçu et date ; sans numéro (ligne d'avant la
            // migration 20261105000007), texte du lot 6.
            ['TRANSFER_RECEIVED', { ...SHORT_EVENT, ticket_number: 'TCK-20261114-4F7A8E162D' }, 'Billet reçu',
                'Le billet TCK-20261114-4F7A8E162D pour « Gala Dakar » du sam. 14 nov. 2026 à 20:00 est ajouté à Mes billets.'],
            ['TRANSFER_RECEIVED', SHORT_EVENT, 'Billet reçu', 'Le billet pour « Gala Dakar » est ajouté à vos billets.', ['ticket_number', 'category']],
            ['TRANSFER_CLAIMED_SENDER', SHORT_EVENT, 'Billet accepté', 'Votre billet pour « Gala Dakar » a été accepté par son destinataire.'],
            ['FIRST_TICKET_SOLD', SHORT_EVENT, 'Premier billet vendu', 'Le premier billet de « Gala Dakar » est vendu.'],
            ['EVENT_SOLD_OUT', SHORT_EVENT, 'Événement complet', 'Toutes les catégories de « Gala Dakar » sont vendues.'],
            // Lot 9 quinquies (B1 : AUTH-06, modification signalée) : action immédiate et page Aide
            ['PASSWORD_CHANGED', {}, 'Mot de passe modifié', 'Le mot de passe de votre compte a été modifié. Si ce n\'est pas vous : utilisez « Mot de passe oublié » sur la page de connexion, puis ouvrez la page Aide pour joindre le support.'],
            ['CONTROLLER_ACTIVATED', {}, 'Compte activé', 'Votre compte est activé : vous pouvez scanner les billets.'],
        ];
        for (const [type, over, title, content, drop] of cases) {
            const e = await entry(type);
            const r = e.inApp!(dataFrom(e.sample, over, drop ?? []));
            assert.deepEqual({ title: norm(r.title), content: norm(r.content) }, { title, content }, `${type} : in-app${drop ? ` (sans ${drop.join(', ')})` : ''}`);
        }
    });

    test('push : titre = titre in-app, corps = contenu in-app (tronqué à 160 caractères au plus)', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const exp of RENDERED_TYPES) {
            if (!exp.channels.includes(P)) continue;
            const e = known(catalog, exp.type);
            for (const d of [e.sample, stress(e.sample, LONG_GSM_TEXT)]) {
                const push = e.push!(d);
                if (push.body.length > 160) issues.push(`${exp.type} : corps push de ${push.body.length} caractères`);
                if (!exp.channels.includes(I)) continue;
                const inApp = e.inApp!(d);
                if (push.title !== inApp.title) issues.push(`${exp.type} : titre push « ${push.title} » ≠ in-app « ${inApp.title} »`);
                const expectedPrefix = push.body.replace(/(\.\.\.|…)$/, '');
                const ok = inApp.content.length <= 160 ? push.body === inApp.content : inApp.content.startsWith(expectedPrefix) && expectedPrefix.length > 0;
                if (!ok) issues.push(`${exp.type} : corps push « ${push.body} » ≠ contenu in-app « ${inApp.content} »`);
            }
        }
        assert.deepEqual(issues, [], issues.join('\n'));
    });

    test('email : sujet « {titre} — Event Village », corps = contenu in-app, bouton vers l\'application, désabonnement des seules familles optionnelles', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const exp of RENDERED_TYPES) {
            if (!exp.channels.includes(M)) continue;
            const e = known(catalog, exp.type);
            const mail = e.email!(e.sample, CTX);
            const inApp = e.inApp!(e.sample);
            const link = e.link(e.sample);
            // Lot 13f-1 (test modifié, signalé au rapport) : une campagne nomme son émetteur dans le sujet et se désabonne en un
            // clic, sans connexion (lien /d/<code>), au lieu de la page des préférences
            const campaign = exp.type === 'CAMPAIGN_EV' || exp.type === 'CAMPAIGN_PARTNER';
            const sender = campaign ? String((e.sample as Record<string, unknown>).sender) : 'Event Village';
            if (norm(mail.subject) !== `${norm(inApp.title)} — ${sender}`) issues.push(`${exp.type} : sujet « ${mail.subject} »`);
            if (!norm(mail.text).includes(norm(inApp.content))) issues.push(`${exp.type} : la version texte ne contient pas le contenu in-app`);
            if (CONFIRMATION_EMAIL_TYPES.has(exp.type)) {
                // Lot 7, tâche 7.9 (D93) : exception nommée, vérifiée en détail par confirmation-achat.test.ts.
                if (!mail.html.includes('Voir mes billets')) issues.push(`${exp.type} : bouton « Voir mes billets » absent (D93)`);
                if (mail.html.includes('Ouvrir Event Village')) issues.push(`${exp.type} : bouton « Ouvrir Event Village » au lieu de « Voir mes billets » (D93)`);
                for (const phrase of CONFIRMATION_PHRASES) {
                    if (!norm(mail.text).includes(phrase)) issues.push(`${exp.type} : phrase obligatoire absente de la version texte : « ${phrase} »`);
                }
            } else if (!mail.html.includes(`>${expectedCtaLabel(link)}</a>`)) issues.push(`${exp.type} : bouton « ${expectedCtaLabel(link)} » absent (lot UX-A, E2)`);
            if (!mail.html.includes(`href="${APP_URL}${link.replace(/&/g, '&amp;')}"`) && !mail.html.includes(`href="${APP_URL}${link}"`)) {
                issues.push(`${exp.type} : bouton sans lien ${APP_URL}${link}`);
            }
            const unsubscribe = campaign ? `${APP_URL}/d/${String((e.sample as Record<string, unknown>).stop_code)}` : `${APP_URL}/profile/notifications?topic=${exp.topic}`;
            const unsubscribeLabel = campaign ? 'Ne plus recevoir ces messages, en un clic' : 'Ne plus recevoir ces emails';
            if (exp.family === 'OPTIONAL') {
                if (!norm(mail.text).includes(`${unsubscribeLabel} : ${unsubscribe}`)) issues.push(`${exp.type} : pied de désabonnement absent de la version texte`);
                if (!mail.html.includes(unsubscribe)) issues.push(`${exp.type} : lien de désabonnement absent du HTML`);
            } else if (/Ne plus recevoir/.test(mail.text) || /Ne plus recevoir/.test(mail.html)) {
                issues.push(`${exp.type} : pied de désabonnement sur un message indispensable`);
            }
        }
        assert.deepEqual(issues, [], issues.join('\n'));
    });

    test('email : toute variable est échappée dans le HTML (balise, &, guillemets), la version texte garde la valeur', async () => {
        const e = await entry('PURCHASE_CONFIRMED');
        const hostile = '<img src=x onerror=alert(1)> & "Cie" \'x\'';
        const mail = e.email!(dataFrom(e.sample, { title: hostile }), CTX);
        // Lot design 2a : la seule balise <img> admise est le logo hébergé de l'en-tête ; le payload injecté reste échappé.
        const withoutLogo = mail.html.replace(/<img src="[^"]*\/icon-192x192\.png"[^>]*>/i, '');
        assert.ok(mail.html.includes('/icon-192x192.png'), 'logo hébergé présent dans l’en-tête (lot design 2a)');
        assert.ok(!/<img/i.test(withoutLogo), `balise injectée dans le HTML : ${withoutLogo.slice(0, 400)}`);
        assert.ok(mail.html.includes('&lt;img src=x onerror=alert(1)&gt;'), 'balise échappée');
        assert.ok(mail.html.includes('&amp; '), '« & » échappé');
        assert.ok(mail.html.includes('&quot;Cie&quot;'), 'guillemets échappés');
        assert.ok(/&#0?39;x&#0?39;|&#x27;x&#x27;|&apos;x&apos;/.test(mail.html), 'apostrophes échappées');
        assert.ok(norm(mail.text).includes(hostile), 'la version texte garde la valeur telle quelle');
        assert.ok(!/<img/i.test(mail.subject), `sujet sans balise injectée : ${mail.subject}`);
    });
});

// ── SMS ────────────────────────────────────────────────────────────────────

describe('6.3 Catalogue : SMS (contrat F2, G3)', () => {
    test('chaque SMS tient en un SMS GSM-7 (≤ 160) avec les valeurs maximales réalistes de G3 et une URL de 27 caractères', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const exp of SMS_TYPES) {
            const e = known(catalog, exp.type);
            for (const d of variants(exp.type, stress(e.sample, LONG_GSM_TEXT))) {
                const text = e.sms!(d, CTX);
                const m = measureSms(text);
                if (m.encoding !== 'GSM7') issues.push(`${exp.type} : hors GSM-7 (${nonGsmChars(text).map((c) => `U+${c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, '0')}`).join(', ')}) — ${text}`);
                else if (m.length > 160) issues.push(`${exp.type} : ${m.length} septets > 160 — ${text}`);
                for (const issue of renderDefects({ channel: S, field: 'sms', value: text })) issues.push(`${exp.type} : ${issue} — ${text}`);
            }
        }
        assert.deepEqual(issues, [], `SMS trop longs ou hors GSM-7 :\n${issues.join('\n')}`);
    });

    test('texte fixe en GSM-7 de base : rendu avec des valeurs ASCII, aucun caractère interdit (« » ’ ° ç ê â ô î û ï ë œ, espaces insécables)', async () => {
        const { catalog } = await catalogModule();
        const forbidden = /[«»’‘“”°çêâôîûïëœ  –—…]/;
        const issues: string[] = [];
        for (const exp of SMS_TYPES) {
            const e = known(catalog, exp.type);
            for (const d of variants(exp.type, stress(e.sample, 'Gala Dakar'))) {
                const text = e.sms!(d, CTX);
                const bad = nonGsmChars(text);
                if (bad.length > 0) issues.push(`${exp.type} : caractères hors GSM-7 ${JSON.stringify(bad)} — ${text}`);
                if (forbidden.test(text)) issues.push(`${exp.type} : caractère interdit par F2.1 — ${text}`);
                // Lot 13f-1 (test modifié, signalé au rapport) : un SMS de campagne commence par son émetteur
                const prefix = exp.type === 'CAMPAIGN_EV' || exp.type === 'CAMPAIGN_PARTNER' ? `${String((d as Record<string, unknown>).sender).slice(0, 30)} : ` : 'Event Village : ';
                if (!text.startsWith(prefix)) issues.push(`${exp.type} : préfixe « ${prefix}» absent — ${text}`);
            }
        }
        assert.deepEqual(issues, [], issues.join('\n'));
    });

    // Lot 9 bis (R27, T51, renforcé) : avant, une saisie dans d'autres écritures donnait un SMS UCS-2 de 3 segments au plus ;
    // désormais smsVar retire tout caractère hors GSM-7 : un segment GSM-7, caractères retirés.
    test('variable non translittérable (autres écritures) : caractères retirés, un SMS GSM-7 d\'un segment', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const exp of SMS_TYPES) {
            const e = known(catalog, exp.type);
            for (const d of variants(exp.type, stress(e.sample, LONG_UCS2_TEXT))) {
                const text = e.sms!(d, CTX);
                const m = measureSms(text);
                if (m.encoding !== 'GSM7' || m.segments !== 1) issues.push(`${exp.type} : ${m.segments} segment(s) ${m.encoding} (${m.length}) — ${text}`);
                if (nonGsmChars(text).length > 0) issues.push(`${exp.type} : caractères hors GSM-7 ${JSON.stringify(nonGsmChars(text))} — ${text}`);
                if (/[{}]/.test(text)) issues.push(`${exp.type} : variable non remplacée — ${text}`);
            }
        }
        assert.deepEqual(issues, [], issues.join('\n'));
    });

    test('textes exacts G3 pour des valeurs courtes', async () => {
        const { catalog } = await catalogModule();
        const U = APP_URL;
        const ev = SHORT_EVENT;
        const cases: Array<[string, Data, string[], string]> = [
            ['PURCHASE_CONFIRMED', { ...ev, ticket_count: 1, service_fee: 50, total: 5050 }, [],
                `Event Village : achat confirmé, 1 billet pour Gala Dakar le 14 nov. à 20:00. Total payé 5 050 F CFA : ${U}/tickets`],
            ['PURCHASE_CONFIRMED', { ...ev, ticket_count: 3, service_fee: 150, total: 15150 }, [],
                `Event Village : achat confirmé, 3 billets pour Gala Dakar le 14 nov. à 20:00. Total payé 15 150 F CFA : ${U}/tickets`],
            ['FREE_TICKETS_CONFIRMED', { ...ev, ticket_count: 1 }, [],
                `Event Village : 1 billet gratuit pour Gala Dakar le sam. 14 nov. à 20:00. Vos billets : ${U}/tickets`],
            ['FREE_TICKETS_CONFIRMED', { ...ev, ticket_count: 2 }, [],
                `Event Village : 2 billets gratuits pour Gala Dakar le sam. 14 nov. à 20:00. Vos billets : ${U}/tickets`],
            ['COUNTER_RECEIPT', { ...ev, ticket_count: 2, amount: 10000, reference: 'AB12CD34' }, [],
                'Event Village : 2 billets achetés au guichet pour Gala Dakar, 10 000 F CFA. Présentez ce numéro à l\'entrée. Réf. AB12CD34.'],
            ['INVITATION_RECEIVED', { ...ev, ticket_count: 1 }, [], `Event Village : 1 invitation pour Gala Dakar le sam. 14 nov. à 20:00. Connectez-vous avec ce numéro : ${U}/tickets`],
            ['INVITATION_RECEIVED', { ...ev, ticket_count: 3 }, [], `Event Village : 3 invitations pour Gala Dakar le sam. 14 nov. à 20:00. Connectez-vous avec ce numéro : ${U}/tickets`],
            ['TRANSFER_OFFERED', { ...ev, expires_at: '2026-11-12T18:30:00.000Z' }, [],
                `Event Village : un billet Gala Dakar vous est transféré. Connectez-vous avec ce numéro avant le 12 nov. à 18:30 : ${U}/tickets`],
            ['TRANSFER_CANCELLED', ev, [], `Event Village : le billet pour Gala Dakar ne vous sera pas transféré. Voir vos billets : ${U}/tickets?tab=recus`],
            ['EVENT_CANCELLED', { ...ev, refund_mode: 'AUTO' }, [],
                `Event Village : Gala Dakar du sam. 14 nov. à 20:00 est annulé. Remboursement automatique en cours. ${U}/tickets`],
            ['EVENT_CANCELLED', { ...ev, refund_mode: 'ORGANIZER' }, [],
                `Event Village : Gala Dakar du sam. 14 nov. à 20:00 est annulé. Remboursement par l'organisateur. ${U}/tickets`],
            ['EVENT_CANCELLED', { ...ev, refund_mode: 'NONE' }, [],
                `Event Village : Gala Dakar du sam. 14 nov. à 20:00 est annulé. Détails : ${U}/tickets`],
            // Lot 9 bis (11.2 M2, R13, R12, R23) : billet reçu par transfert ; numéro seul (guichet, invitation, transfert révoqué), sans lien.
            ['EVENT_CANCELLED', { ...ev, refund_mode: 'TRANSFERRED' }, [],
                `Event Village : Gala Dakar du sam. 14 nov. à 20:00 est annulé. Remboursement à l'acheteur d'origine. ${U}/tickets`],
            ['EVENT_CANCELLED', { ...ev, refund_mode: 'ORGANIZER', recipient_kind: 'PHONE' }, [],
                'Event Village : Gala Dakar du sam. 14 nov. à 20:00 est annulé. Remboursement par l\'organisateur.'],
            ['EVENT_CANCELLED', { ...ev, refund_mode: 'NONE', recipient_kind: 'PHONE' }, [],
                'Event Village : Gala Dakar du sam. 14 nov. à 20:00 est annulé. Ce billet n\'est plus valable.'],
            ['EVENT_CHANGED', { ...ev, changed_fields: ['start_date', 'start_time'], new_start_at: '2026-11-21T21:00:00.000Z' }, ['new_end_at', 'new_location', 'new_address', 'old_title'],
                `Event Village : Gala Dakar change de date : sam. 21 nov. à 21:00. Vos billets restent valables. ${U}/tickets`],
            ['EVENT_CHANGED', { ...ev, changed_fields: ['end_date', 'end_time'], new_end_at: '2026-11-15T02:00:00.000Z' }, ['new_start_at', 'new_location', 'new_address', 'old_title'],
                `Event Village : Gala Dakar : nouvelle fin le dim. 15 nov. à 02:00. Vos billets restent valables. ${U}/tickets`],
            ['EVENT_CHANGED', { ...ev, changed_fields: ['location'], new_location: 'Place du Souvenir' }, ['new_start_at', 'new_end_at', 'new_address', 'old_title'],
                `Event Village : Gala Dakar change de lieu : Place du Souvenir. Vos billets restent valables. ${U}/tickets`],
            ['EVENT_CHANGED', { ...ev, changed_fields: ['start_date', 'location'], new_start_at: '2026-11-21T21:00:00.000Z', new_location: 'Place du Souvenir' }, ['new_end_at', 'new_address', 'old_title'],
                `Event Village : Gala Dakar change : sam. 21 nov. à 21:00, Place du Souvenir. Billets toujours valables. ${U}/tickets`],
            ['REMINDER_J1', ev, [], `Event Village : rappel, Gala Dakar demain à 20:00, CICAD. Billets : ${U}/tickets STOP ${U}/s`], // lot « Légal B » (G16, modification signalée) : moyen d’arrêt des SMS facultatifs
            ['REMINDER_H3', ev, [], `Event Village : Gala Dakar commence à 20:00. Ouvrez votre billet sans réseau : ${U}/tickets STOP ${U}/s`],
            ['REFUND_PAID', { ...ev, amount: 5000, operator: 'WAVE' }, [], 'Event Village : remboursement de 5 000 F CFA versé sur votre compte Wave (Gala Dakar).'],
            ['REFUND_PAID', { amount: 5000, operator: 'ORANGE_MONEY' }, NO_EVENT_KEYS, 'Event Village : remboursement de 5 000 F CFA versé sur votre compte Orange Money.'],
            // Lot 9 quinquies (B1 : AUTH-06, modification signalée) : contact par la page d'aide ; « Mot de passe oublié »
            ['PASSWORD_CHANGED', {}, [], `Event Village : le mot de passe de votre compte a été modifié. Si ce n'est pas vous : Mot de passe oublié sur ${U}/forgot-password`],
            ['PHONE_CHANGED', {}, [], `Event Village : le numéro de votre compte a été modifié. Si ce n'est pas vous : ${U}/aide`],
            // Lot 9 quater (A9 : AUD-34) : type ajouté (modification signalée au rapport)
            ['EMAIL_CLAIMED_ELSEWHERE', {}, [], `Event Village : l'adresse email en attente sur votre compte a été validée par un autre compte. Si c'est votre adresse : ${U}/aide`],
            ['EVENT_VALIDATED', ev, [], `Event Village : votre événement Gala Dakar est validé par Event Village. Publiez-le : ${U}/partner/events`],
            ['EVENT_REJECTED', { ...ev, reason: 'Affiche illisible' }, [], `Event Village : Gala Dakar non validé par Event Village. Motif : Affiche illisible. ${U}/partner/events`],
            ['EVENT_SUSPENDED', { ...ev, reason: 'Signalement en cours' }, [], `Event Village : Gala Dakar suspendu par l'administration. Motif : Signalement en cours. ${U}/partner/events`],
            // Lot « Droits admin — A » (Q6, modification signalée) : motif de l'administration ; sans motif, texte d'avant
            ['EVENT_REACTIVATED', { ...ev, reason: 'Pièces vérifiées' }, [], `Event Village : l'administration a remis en ligne Gala Dakar. Motif : Pièces vérifiées. ${U}/partner/events`],
            ['EVENT_REACTIVATED', ev, ['reason'], `Event Village : l'administration a remis en ligne Gala Dakar. ${U}/partner/events`],
            ['FIRST_TICKET_SOLD', ev, [], `Event Village : premier billet vendu pour Gala Dakar. Ventes : ${U}/partner/events STOP ${U}/s`],
            ['CATEGORY_SOLD_OUT', { ...ev, category: 'VIP' }, [], `Event Village : la catégorie VIP de Gala Dakar est complète. ${U}/partner/events STOP ${U}/s`],
            ['EVENT_SOLD_OUT', ev, [], `Event Village : Gala Dakar est complet : tout est vendu. ${U}/partner/events STOP ${U}/s`],
            ['SHIFT_DISCREPANCY', { ...ev, controller_name: 'Fatou Sow', difference: -2500 }, [],
                `Event Village : caisse de Fatou S. fermée (Gala Dakar). Il manque 2 500 F CFA. ${U}/partner/events`], // avis phase 2 (2h, C1, décision D3 ; modification signalée) : prénom et initiale, avant « Fatou Sow » // Design 1c (via la finition 4, modification signalée au rapport) : « super-administrateur » ; écart de caisse en mots
            ['SHIFT_DISCREPANCY', { ...ev, controller_name: 'Fatou Sow', difference: 1000 }, [],
                `Event Village : caisse de Fatou S. fermée (Gala Dakar). 1 000 F CFA de trop. ${U}/partner/events`], // avis phase 2 (2h, C1, décision D3 ; modification signalée) : prénom et initiale, avant « Fatou Sow »
            ['WITHDRAWAL_PAID', { amount: 25000, operator: 'WAVE' }, [], 'Event Village : votre retrait de 25 000 F CFA a été versé sur votre compte Wave.'],
            ['WITHDRAWAL_REJECTED', { amount: 25000, operator: 'WAVE' }, [],
                'Event Village : votre retrait de 25 000 F CFA a été refusé par l\'opérateur. Le montant est revenu sur votre solde. Vérifiez votre numéro puis réessayez.'],
            ['WITHDRAWAL_UNCERTAIN', { amount: 25000, operator: 'ORANGE_MONEY' }, [],
                'Event Village : votre retrait de 25 000 F CFA est en vérification auprès de l\'opérateur. Aucune action de votre part.'],
            ['PARTNER_VALIDATED', { company: 'Sabar Events' }, [], `Event Village : votre compte partenaire Sabar Events est validé par Event Village. Connectez-vous : ${U}/login`],
            // Finition 4 (E-43) : le SMS dit la suite (modification signalée au rapport)
            ['PARTNER_REJECTED', { reason: 'Pieces illisibles' }, [], `Event Village : demande partenaire refusée par Event Village. Motif : Pieces illisibles. Complétez-la : ${U}/partner/dashboard`],
            ['PARTNER_SUSPENDED', { reason: 'Fraude signalee' }, [], `Event Village : votre compte partenaire est suspendu par l'administration. Motif : Fraude signalee. Aide : ${U}/aide`],
            ['PARTNER_REACTIVATED', {}, [], `Event Village : votre compte partenaire est réactivé par l'administration. Connectez-vous : ${U}/login`],
            // Lot 9 bis (R31, T51) : TRIAL_STARTED n'a plus de SMS, son texte exact est retiré (couverture par type SMS ci-dessous).
            ['CONTROLLER_ASSIGNED', { ...ev, entry_point: null, can_accept_cash: false }, ['events'], `Event Village : affectation à l'entrée de Gala Dakar, 14 nov. à 20:00. Espèces : non. ${U}/login`],
            ['CONTROLLER_ASSIGNED', { ...ev, entry_point: 'Porte B', can_accept_cash: true }, ['events'], `Event Village : affectation à l'entrée de Gala Dakar, 14 nov. à 20:00, point Porte B. Espèces : oui. ${U}/login`],
            ['CONTROLLER_UNASSIGNED', ev, ['events'], 'Event Village : votre affectation à l\'entrée de Gala Dakar est retirée.'],
            ['CONTROLLER_REMINDER', { ...ev, entry_point: 'Porte B', can_accept_cash: true }, [],
                `Event Village : demain Gala Dakar à 20:00, point Porte B, espèces oui. ${U}/login STOP ${U}/s`],
            ['CONTROLLER_REMINDER', { ...ev, entry_point: null, can_accept_cash: false }, [],
                `Event Village : demain Gala Dakar à 20:00, point à préciser, espèces non. ${U}/login STOP ${U}/s`],
            ['CONTROLLER_ACTIVATED', {}, [], 'Event Village : votre compte est activé. Vous pouvez vous connecter et scanner les billets.'],
            // Lot 9 ter (9t.2, contrat 11.1 et 11.2 N1) : détenteur actuel d'un billet transféré, texte de la consigne 0.2 mot pour mot.
            ['TICKET_REFUNDED_HOLDER', { ...ev, ticket_id: '5d1f0c3e-8a2b-4c6d-9e0f-1a2b3c4d5e6f', category: 'VIP' }, [],
                'Event Village : votre billet VIP pour Gala Dakar a été annulé. Le remboursement est versé à l\'acheteur d\'origine.'],
            // Lot 9 quinquies (D1) : textes du chef de projet (« » hors GSM-7 : guillemets droits), partie à zéro omise.
            ['ADMIN_REVIEW_SMS', { partner_count: 1, event_count: 0, company: 'Sabar Events' }, [],
                `Event Village : nouvelle demande de partenaire "Sabar Events". Vérifiez son dossier : ${U}/admin/dashboard`],
            ['ADMIN_REVIEW_SMS', { partner_count: 3, event_count: 2 }, ['company'],
                `Event Village : 3 demande(s) de partenaire et 2 événement(s) attendent votre validation : ${U}/admin/dashboard`],
            ['ADMIN_REVIEW_SMS', { partner_count: 2, event_count: 0 }, ['company'],
                `Event Village : 2 demande(s) de partenaire attendent votre validation : ${U}/admin/dashboard`],
            ['ADMIN_REVIEW_SMS', { partner_count: 0, event_count: 1 }, ['company'],
                `Event Village : 1 événement(s) attendent votre validation : ${U}/admin/dashboard`],
            // Lot 9 quinquies (C2 : AUTH-09 ; C3 : AUTH-12, « enregistrée » : ç hors GSM-7)
            ['EMAIL_ADDED', {}, [], `Event Village : une adresse email a été ajoutée à votre compte. Si ce n'est pas vous : ${U}/aide`],
            ['PARTNER_REGISTERED_ACK', { company: 'Sabar Events' }, [], 'Event Village : votre demande de compte partenaire Sabar Events est enregistrée. Réponse sous 48 h.'],
            // Lot 9 quinquies (A1 : AUTH-01) : 160 septets avec l'URL de 27 caractères (texte de la consigne : 169, deux segments).
            ['ACCOUNT_LOGIN_FAILURES', {}, [],
                `Event Village : plusieurs connexions ont échoué sur votre compte. Si ce n'est pas vous, changez votre mot de passe : ${U}/forgot-password`],
            // Finition 3d (point 3) : alerte aux SUPERADMIN quand un compte devient SUPERADMIN. Ajout signalé.
            ['SUPERADMIN_PROMOTED', { user_name: 'Awa Ndiaye', actor_name: 'Moussa Diop' }, [],
                'Event Village : Awa Ndiaye est maintenant super-administrateur, nommé par Moussa Diop. Si ce n\'est pas prévu, réagissez tout de suite.'], // Design 1c (via la finition 4, modification signalée au rapport) : « super-administrateur » ; écart de caisse en mots
            // Finition 3d (point 2) : code de secours utilisé, numéro d'un administrateur remplacé (ancien et nouveau numéro). Ajout signalé.
            ['ADMIN_BACKUP_CODE_USED', { remaining: 9 }, [],
                'Event Village : un code de secours de votre compte de super-administrateur vient de servir. Si ce n\'est pas vous, alertez vite un autre super-administrateur.'],
            ['ADMIN_PHONE_CHANGED', { by_self: false }, [],
                'Event Village : le super-administrateur a remplacé ce numéro sur votre compte administrateur. Ce téléphone ne sert plus pour vos codes.'],
            ['ADMIN_PHONE_CHANGED', { by_self: true }, [],
                'Event Village : le numéro de votre compte de super-administrateur a été remplacé. Si ce n\'est pas vous, alertez tout de suite un autre super-administrateur.'],
            ['ADMIN_PHONE_CONFIRMED', { by_self: false }, [],
                'Event Village : ce numéro est maintenant celui de votre compte administrateur. Reconnectez-vous avec votre mot de passe.'],
            ['ADMIN_PHONE_CONFIRMED', { by_self: true }, [],
                'Event Village : ce numéro est maintenant celui de votre compte de super-administrateur. Vos autres appareils sont déconnectés.'],
            // Lot 10a (migration 20261122000007) : SMS du parcours de réservation d'une salle, texte exact (exemples du catalogue). Ajout signalé.
            ['HALL_RESERVATION_CONFIRMED', {}, [],
                'Event Village : réservation confirmée : Salle des fetes de Ngor, du 5 déc. au 6 déc. Reste 294 000 F CFA à payer avant le 28 nov.'],
            ['HALL_RESERVATION_CONFIRMED', {}, ['balance_amount', 'balance_due_at'],
                'Event Village : réservation confirmée et payée : Salle des fetes de Ngor, du 5 déc. au 6 déc. Merci !'],
            ['HALL_BALANCE_REMINDER', {}, [],
                `Event Village : reste 294 000 F CFA à payer pour Salle des fetes de Ngor avant le 28 nov. Sinon annulée : ${U}/halls/reservations`],
            ['HALL_PAYMENT_DEADLINE_PASSED', {}, [],
                'Event Village : délai de paiement dépassé, réservation annulée : Salle des fetes de Ngor. Remboursement de 63 000 F CFA en cours.'],
            ['HALL_PAYMENT_DEADLINE_PASSED', { refund_amount: 0 }, [],
                'Event Village : délai de paiement dépassé, réservation annulée : Salle des fetes de Ngor. Aucun remboursement selon les conditions de la salle.'],
            ['HALL_RESERVATION_CANCELLED', {}, [],
                'Event Village : la salle a annulé votre réservation : Salle des fetes de Ngor. Remboursement total de 126 000 F CFA en cours.'],
            ['HALL_RESERVATION_CANCELLED', { origin: 'CLIENT', refund_amount: 63000 }, [],
                'Event Village : réservation annulée : Salle des fetes de Ngor. Remboursement de 63 000 F CFA en cours.'],
            ['HALL_PAYMENT_REFUNDED', {}, [],
                'Event Village : votre paiement de 126 000 F CFA pour Salle des fetes de Ngor n\'a pas pu servir. Il vous est remboursé sur Orange Money.'],
            // Lot 11a (migration 20261123000108) : SMS du parcours de réservation d'une table, texte exact (exemples du catalogue). Ajout signalé.
            // Lot 11b (modification signalée au rapport) : lien court de la réservation au bout de chaque SMS, ce qu'il faut faire ensuite
            // (table gardée jusqu'à…, répondre avant…), deux types ajoutés (le client arrive, remboursement versé)
            ['TABLE_RESERVATION_CONFIRMED', {}, [],
                `Event Village : table chez Le Grand Bleu le 5 déc. à 20:00, 4 pers. Gardée jusqu'à 20 h 30. ${U}/t/k7m2p9x`],
            ['TABLE_RESERVATION_CONFIRMED', { paid_amount: 0, total_amount: 0, deposit_amount: 0 }, [],
                `Event Village : table chez Le Grand Bleu le 5 déc. à 20:00, 4 pers. Gardée jusqu'à 20 h 30. ${U}/t/k7m2p9x`],
            ['TABLE_REQUEST_SENT', {}, [],
                `Event Village : demande envoyée à Le Grand Bleu pour le 5 déc. à 20:00, 4 pers. Réponse avant 5 déc. 18 h. ${U}/t/k7m2p9x`],
            ['TABLE_REQUEST_TO_ANSWER', {}, [],
                `Event Village : demande chez Le Grand Bleu : 4 pers. le 5 déc. à 20:00. Répondez avant 5 déc. 18 h. ${U}/t/k7m2p9x`],
            ['TABLE_NEW_RESERVATION', {}, [],
                `Event Village : nouvelle réservation chez Le Grand Bleu : 4 pers. le 5 déc. à 20:00, table 12. ${U}/t/k7m2p9x`],
            ['TABLE_REQUEST_REFUSED', {}, [],
                `Event Village : Le Grand Bleu ne peut pas vous recevoir le 5 déc. à 20:00. 21 000 F CFA remboursés. ${U}/t/k7m2p9x`],
            ['TABLE_REQUEST_EXPIRED', {}, [],
                `Event Village : Le Grand Bleu n'a pas répondu à temps : demande du 5 déc. annulée. 21 000 F CFA remboursés. ${U}/t/k7m2p9x`],
            ['TABLE_HOLD_EXPIRED', {}, [],
                `Event Village : acompte non payé à temps : la table chez Le Grand Bleu le 5 déc. à 20:00 est libérée. ${U}/t/k7m2p9x`],
            ['TABLE_RESERVATION_CANCELLED', {}, [],
                `Event Village : Le Grand Bleu a annulé votre table le 5 déc. à 20:00. 21 000 F CFA remboursés. ${U}/t/k7m2p9x`],
            ['TABLE_RESERVATION_CANCELLED', { origin: 'CLIENT', refund_amount: 0 }, [],
                `Event Village : table chez Le Grand Bleu le 5 déc. à 20:00 annulée. Acompte non remboursé. ${U}/t/k7m2p9x`],
            ['TABLE_RESERVATION_CANCELLED_PRO', {}, [],
                `Event Village : table chez Le Grand Bleu le 5 déc. à 20:00 (4 pers.) annulée par le client. Table libre. ${U}/t/k7m2p9x`],
            ['TABLE_NO_SHOW', {}, [],
                `Event Village : absence constatée chez Le Grand Bleu le 5 déc. à 20:00 : table libérée, acompte non remboursé. ${U}/t/k7m2p9x`],
            ['TABLE_PAYMENT_REFUNDED', {}, [],
                `Event Village : paiement de 21 000 F CFA pour Le Grand Bleu non utilisé, remboursé sur Orange Money. ${U}/t/k7m2p9x`],
            ['TABLE_REMINDER', {}, [],
                `Event Village : table chez Le Grand... le 5 déc. à 20:00, gardée jusqu'à 20:30. ${U}/t/k7m2p9x STOP ${U}/s`], // lot UX-A : jour ajouté, marge du lot 11b gardée
            ['TABLE_CLIENT_COMING', {}, [],
                `Event Village : le client de 4 pers. à 20:00, table 12, confirme sa venue chez Le Grand Bleu. ${U}/t/k7m2p9x`],
            ['TABLE_REFUND_PAID', {}, [],
                `Event Village : remboursement de 21 000 F CFA versé sur Orange Money pour la table chez Le Grand Bleu. ${U}/t/k7m2p9x`],
            // Lot 11c-a (ajout signalé au rapport) : tables d'un événement
            ['EVENT_TABLE_CONFIRMED', {}, [],
                `Event Village : table 12 réservée pour Gala de la Teranga, 6 places. Envoyez-les à vos invités : ${U}/tickets`],
            ['EVENT_TABLE_SOLD', {}, [],
                `Event Village : une table vendue pour Gala de la Teranga (6 places). ${U}/partner/events`],
            ['EVENT_TABLE_SOLD', { table_count: 3, seat_count: 18 }, [],
                `Event Village : 3 tables vendues pour Gala de la Teranga (18 places). ${U}/partner/events`],
            ['EVENT_TABLE_SEATS_REMINDER', {}, [],
                `Event Village : 4 places à envoyer, table 12, Gala de la T... demain. ${U}/tickets?tab=tables STOP ${U}/s`], // CV 11c-b (T4) : onglet « Tables » (modification signalée)
            ['EVENT_TABLE_SEATS_REMINDER', { seats_left: 1 }, [],
                `Event Village : 1 place à envoyer, table 12, Gala de la T... demain. ${U}/tickets?tab=tables STOP ${U}/s`],
            ['ADMIN_EVENT_TABLES_CHANGED', {}, [],
                `Event Village : tables modifiées après validation pour Gala de la Teranga. Vérifiez la fiche : ${U}/admin/events`],
            ['VENUE_VALIDATION_DECIDED', {}, [],
                'Event Village : votre établissement Le Grand Bleu n\'est pas accepté par Event Village. Motif : Photos manquantes.'],
            ['VENUE_VALIDATION_DECIDED', { decision: 'VALIDER' }, ['reason'],
                'Event Village : votre établissement Le Grand Bleu est validé par Event Village : il est visible et réservable.'],
            ['ADMIN_REVIEW_SMS', { partner_count: 0, event_count: 0, venue_count: 1 }, ['company'],
                `Event Village : 1 établissement(s) attendent votre validation : ${U}/admin/dashboard`],
            // Lot 10b (migration 20261126000003) : SMS ajoutés au parcours des salles, texte exact (exemples du catalogue). Ajout signalé.
            ['HALL_RESERVATION_PENDING', {}, [],
                `Event Village : réservation demandée : Salle des fetes de Ngor, 5 déc. Payez 126 000 F CFA avant 14:32 : ${U}/halls/reservations`],
            ['HALL_RESERVATION_REQUESTED', {}, [],
                'Event Village : nouvelle réservation de Salle des fetes de Ngor, du 5 déc. au 6 déc. Acompte payé : 126 000 F CFA.'],
            ['HALL_RESERVATION_REQUESTED', { paid_amount: 420000 }, [],
                'Event Village : nouvelle réservation de Salle des fetes de Ngor, du 5 déc. au 6 déc. Payée : 420 000 F CFA.'],
            ['HALL_BALANCE_PAID', {}, [],
                'Event Village : solde payé, merci ! Votre réservation de Salle des fetes de Ngor, du 5 déc. au 6 déc., est entièrement payée.'],
            ['HALL_BALANCE_PAID', { recipient_role: 'PARTNER' }, [],
                'Event Village : le client a payé le solde de Salle des fetes de Ngor, du 5 déc. au 6 déc. Total payé : 420 000 F CFA.'],
            ['HALL_RESERVATION_CANCELLED_PRO', {}, [],
                'Event Village : réservation annulée par le client : Salle des fetes de Ngor, du 5 déc. au 6 déc. Le client récupère 63 000 F CFA. La date est libre.'],
            ['HALL_REFUND_PAID', {}, [],
                'Event Village : 63 000 F CFA vous ont été versés sur Wave pour la réservation de Salle des fetes de Ngor.'],
            ['HALL_EVE_REMINDER', {}, [],
                'Event Village : rappel, votre réservation de Salle des fetes de Ngor commence demain. Profitez-en bien !'],
            ['HALL_EVE_REMINDER', { recipient_role: 'PARTNER', start_time: '18:00' }, [],
                'Event Village : rappel, Salle des fetes de Ngor est réservée demain à 18:00. Le client a tout payé.'],
            ['HALL_EARNINGS_AVAILABLE', {}, [],
                'Event Village : 400 000 F CFA disponibles pour Salle des fetes de Ngor, du 5 déc. au 6 déc. Retrait depuis votre espace.'],
            ['HALL_VALIDATION_DECIDED', {}, [],
                'Event Village : votre salle Salle des fetes de Ngor n\'est pas acceptée par Event Village. Motif : Photos manquantes.'],
            ['HALL_VALIDATION_DECIDED', { decision: 'VALIDER' }, ['reason'],
                'Event Village : votre salle Salle des fetes de Ngor est validée par Event Village : elle sera visible et réservable.'],
            ['ADMIN_REVIEW_SMS', { partner_count: 0, event_count: 0, venue_count: 0, hall_count: 1 }, ['company'],
                `Event Village : 1 salle(s) attendent votre validation : ${U}/admin/dashboard`],
            ['ADMIN_REVIEW_SMS', { partner_count: 99, event_count: 99, venue_count: 99, hall_count: 99 }, ['company'],
                `Event Village : 396 demandes attendent votre validation : ${U}/admin/dashboard`],
            // Contre-vérification du lot 10b (ajouts signalés) : salles validées modifiées ; droits d'un administrateur
            ['ADMIN_REVIEW_SMS', { partner_count: 0, event_count: 0, venue_count: 0, hall_count: 0, hall_changed_count: 2 }, ['company'],
                `Event Village : 2 salle(s) validée(s) modifiée(s) à vérifier : ${U}/admin/dashboard`],
            ['ADMIN_PERMISSIONS_CHANGED', {}, [],
                'Event Village : vous pouvez maintenant valider les salles et les établissements.'],
            ['ADMIN_PERMISSIONS_CHANGED', { added: [], removed: ['halls.validate'] }, [],
                'Event Village : vous ne pouvez plus valider les salles et les établissements.'],
            ['ADMIN_PERMISSIONS_CHANGED', { added: ['halls.validate', 'events.write'], removed: ['users.write'] }, [],
                `Event Village : vos permissions ont changé : 2 ajouté(s), 1 retiré(s). Détail : ${U}/admin/mes-droits`],
            ['ADMIN_PERMISSIONS_ALERT', {}, [],
                `Event Village : Moussa Diop a changé les permissions de Ndeye Administr... (1 ajouté(s), 1 retiré(s)). Voir : ${U}/admin/users`],
            // Finition 4 (décision du client du 19/11) : textes exacts des SMS nouveaux et des variantes (ajout signalé au rapport)
            ['CONTROLLER_EVENT_STATUS', {}, [],
                `Event Village : Gala de la Teranga est suspendu par Event Village : le scan des billets est fermé jusqu'à nouvel avis.`],
            ['CONTROLLER_EVENT_STATUS', {status: 'PUBLIE'}, [],
                `Event Village : Gala de la Teranga est remis en ligne par Event Village : votre affectation à l'entrée est maintenue.`],
            ['FUNDS_AVAILABLE', {}, [],
                `Event Village : les recettes de Gala de la Teranga sont disponibles. Demandez votre retrait : ${U}/partner/finance`],
            ['SCAN_REFUSALS_ALERT', {}, [],
                `Event Village : Porte B : 12 refus en 5 min pour Gala de la Teranga. Vérifiez cette porte avec votre équipe. ${U}/partner/events`],
            ['CONTROLLER_INVITATION_ACCEPTED', {}, [],
                `Event Village : Aminata F. a accepté de scanner les billets à vos entrées. Choisissez sa porte : ${U}/partner/team`], // avis phase 2 (2h, C1, D3 ; signalé) : avant « Aminata Fall »
            ['CONTROLLER_INVITATION_DECLINED', {}, [],
                `Event Village : Ou*** B*** a refusé de scanner les billets à vos entrées. Invitez une autre personne : ${U}/partner/team`],
            ['CONTROLLER_INVITATION_EXPIRED', {}, [],
                `Event Village : Kh*** S*** n'a pas répondu à votre invitation à scanner les billets. Invitez de nouveau : ${U}/partner/team`],
            ['CONTROLLER_BECAME_ADMIN', {}, [],
                `Event Village : Aminata F. rejoint l'administration et quitte votre équipe d'entrée. Invitez une autre personne : ${U}/partner/team`], // avis phase 2 (2h, C1, D3 ; signalé) : avant « Aminata Fall »
            ['CASH_REFUND_MARKED_BY_ADMIN', {}, [],
                `Event Village : l'administration a marqué rendues les espèces de la vente 1F6E2B9C (6 000 F CFA) pour Gala de la Teranga.`],
            ['SALES_UPDATE_SMS', {}, [],
                `Event Village : 12 billets vendus depuis 14:00 pour Gala de la Teranga : 60 000 F CFA. STOP ${U}/s`],
            ['SALES_UPDATE_SMS', {ticket_count: 1, total: 5000}, [],
                `Event Village : 1 billet vendu depuis 14:00 pour Gala de la Teranga : 5 000 F CFA. STOP ${U}/s`],
            ['PARTNER_DAILY_SUMMARY', {}, [],
                `Event Village : hier pour Gala de la Teranga : 1 234 billets vendus (6 170 000 F CFA), 12 remboursés, 1 180 entrées. STOP ${U}/s`],
            ['PARTNER_DAILY_SUMMARY', {event_count: 3, refund_count: 0, entry_count: 0}, ['title'],
                `Event Village : hier sur 3 événements : 1 234 billets vendus (6 170 000 F CFA). STOP ${U}/s`],
            ['ENTRY_WELCOME', {}, [],
                `Event Village : Bienvenue à Gala de la Teranga ! Bonne soirée avec Sabar Events.`],
            ['ENTRY_THANKS', {}, [],
                `Event Village : merci pour Gala de la Teranga ! ${U}/events/7b0c6a52-3f1e-4d2a-9c11-5e8f2a4b6c01 STOP ${U}/s`],
            ['PARTNER_REFUND_REQUESTS', {}, [],
                `Event Village : 3 billets de Gala de la Teranga remboursés à la demande des acheteurs depuis 14:05 (-15 000 F CFA).`],
            ['PARTNER_REFUND_REQUESTS', {ticket_count: 1, amount: 5000}, [],
                `Event Village : un billet de Gala de la Teranga est remboursé à la demande de son acheteur (-5 000 F CFA).`],
            // Lot « Avis », phase 2 (ajouts signalés au rapport) : SMS nouveaux
            ['WITHDRAWAL_REQUESTED', {}, [],
                `Event Village : demande de retrait de 25 000 F CFA vers Wave enregistrée. Pas vous ? Ouvrez l'aide : ${U}/aide`],
            ['WITHDRAWAL_REQUESTED', {method: 'BANK'}, ['operator'],
                `Event Village : demande de retrait de 25 000 F CFA vers votre banque enregistrée. Pas vous ? Ouvrez l'aide : ${U}/aide`],
            // 2a : SMS ajoutés à des types existants (B1, B5, B6)
            ['TRANSFER_RECEIVED', {}, [],
                `Event Village : le billet Gala de la Teranga est dans vos billets, avec un nouveau numéro. ${U}/tickets`],
            ['PAYMENT_SUCCESS', {payment_target: 'SUBSCRIPTION'}, [],
                `Event Village : paiement de 15 000 F CFA confirmé pour votre abonnement. Merci. ${U}/partner/subscription`],
            ['PAYMENT_SUCCESS', {}, [],
                `Event Village : paiement de 15 000 F CFA confirmé. Merci. ${U}/paiement/1f6e2b9c-7d3a-4c8e-9b21-0a5d3e7f8c42`],
            ['ORDER_COURIER_INVITED', {partner_name: 'Chez Fatou'}, [],
                `Event Village : Chez Fatou vous invite à livrer ses commandes. Répondez : ${U}/courier/invitations`],
            // 2f, 2g, D8 : SMS nouveaux
            ['REFERRAL_AVAILABLE', {}, [],
                `Event Village : 4 500 F CFA de commissions de parrainage sont disponibles. Retirez-les : ${U}/wallet`],
            // Correctifs après contre-vérification du lot « Avis », phase 2 (modification signalée au rapport) : observation 4, même lien que la cloche
            // (page de l'événement) ; le nom de l'événement laisse la place au lien
            ['PAYMENT_NOT_COMPLETED', {}, [],
                `Event Village : paiement de 15 000 F CFA échoué, rien n'a été débité. Réessayez : ${U}/events/${EVENT_ID}`],
            ['PAYMENT_NOT_COMPLETED', {target: 'ORDER', order_id: '7b0c6a52-3f1e-4d2a-9c11-5e8f2a4b6c01', order_number: 'CMD-261205-A1B2'}, NO_EVENT_KEYS,
                `Event Village : paiement de 15 000 F CFA pour la commande CMD-261205-A1B2 échoué. Rien n'a été débité. Réessayez : ${U}/orders`],
            ['PAYMENT_NOT_COMPLETED', {target: 'HALL_RESERVATION'}, NO_EVENT_KEYS,
                `Event Village : paiement de 15 000 F CFA pour la réservation échoué. Rien n'a été débité. Réessayez : ${U}/halls/reservations`],
            ['PAYMENT_NOT_COMPLETED', {target: 'TABLE_RESERVATION'}, NO_EVENT_KEYS,
                `Event Village : paiement de 15 000 F CFA pour votre table échoué. Rien n'a été débité. Réessayez : ${U}/tables/reservations`],
            ['PAYMENT_NOT_COMPLETED', {target: 'SUBSCRIPTION'}, NO_EVENT_KEYS,
                `Event Village : paiement de 15 000 F CFA pour votre abonnement échoué. Rien n'a été débité. Réessayez : ${U}/partner/subscription`],
            // Lot 13a-1 (ajout signalé au rapport) : rappels de fin d'essai et de fin d'offre
            ['SUBSCRIPTION_TRIAL_ENDING', {}, [],
                `Event Village : votre essai gratuit se termine le 31 déc. Choisissez une offre pour continuer : ${U}/partner/subscription`],
            ['SUBSCRIPTION_TRIAL_ENDED', {}, [],
                `Event Village : votre essai gratuit est terminé. Vos ventes en cours continuent. Choisissez une offre : ${U}/partner/subscription`],
            ['SUBSCRIPTION_EXPIRING', {}, [],
                `Event Village : votre offre Business se termine le 31 déc. Renouvelez-la pour continuer : ${U}/partner/subscription`],
            ['SUBSCRIPTION_EXPIRED', {}, [],
                `Event Village : offre Business terminée. Plus de publication d'événement ni de produit. Renouvelez : ${U}/partner/subscription`],
            // Ajustements du cahier (ajout signalé au rapport) : abonnement facultatif → invitation douce, jamais plus longue
            ['SUBSCRIPTION_TRIAL_ENDING', {required: false}, [],
                `Event Village : votre essai gratuit se termine le 31 déc. Rien ne change, voyez nos offres : ${U}/partner/subscription`],
            ['SUBSCRIPTION_TRIAL_ENDED', {required: false}, [],
                `Event Village : votre essai gratuit est terminé. Vous publiez toujours librement. Nos offres : ${U}/partner/subscription`],
            ['SUBSCRIPTION_EXPIRING', {required: false}, [],
                `Event Village : votre offre Business se termine le 31 déc. Gardez ses avantages : ${U}/partner/subscription`],
            ['SUBSCRIPTION_EXPIRED', {required: false}, [],
                `Event Village : votre offre Business est terminée. Vous publiez librement. Renouvelez-la : ${U}/partner/subscription`],
            // Lot 13b (ajout signalé au rapport) : fin d'une mise en avant, paiement de mise en avant confirmé ou non abouti
            ['PROMOTION_ENDING', {}, [],
                `Event Village : la mise en avant de Gala de la Teranga se termine le 31 déc. Prolongez-la : ${U}/partner/mise-en-avant`],
            ['PROMOTION_ENDED', {}, [],
                `Event Village : la mise en avant de Gala de la Teranga est terminée. Remettez-la en avant : ${U}/partner/mise-en-avant`],
            ['PAYMENT_SUCCESS', {payment_target: 'PROMOTION'}, [],
                `Event Village : paiement de 15 000 F CFA confirmé pour votre mise en avant. Merci. ${U}/partner/mise-en-avant`],
            ['PAYMENT_NOT_COMPLETED', {target: 'PROMOTION'}, NO_EVENT_KEYS,
                `Event Village : paiement de 15 000 F CFA pour la mise en avant échoué. Rien n'a été débité. Réessayez : ${U}/partner/mise-en-avant`],
            ['PAYMENT_NOT_COMPLETED', {target: 'EVENT_TABLE'}, [],
                `Event Village : paiement de 15 000 F CFA échoué, rien n'a été débité. Réessayez : ${U}/events/${EVENT_ID}`], // lot UX-A (§4.4)
            ['ACCOUNT_ANONYMIZATION_NOTICE', {}, [],
                `Event Village : votre compte est supprimé par l'administration, vos informations personnelles sont effacées. Aide : ${U}/aide`],
            // 2d : SMS regroupés des administrateurs (B8, B9)
            ['ADMIN_MONEY_SMS', {}, [],
                `Event Village : argent à vérifier : 2 versements à reprendre, 1 incertain, 1 double paiement, 1 créance. ${U}/admin/finance`],
            ['ADMIN_MONEY_SMS', {resume_count: 0, uncertain_count: 3, duplicate_count: 0, debt_count: 0}, [],
                `Event Village : argent à vérifier : 3 incertains. ${U}/admin/finance`],
            // Lot 13g-1 (ajout signalé au rapport) : SMS groupé des signalements, compteur au singulier et au pluriel
            ['ADMIN_CONTENT_REPORTED_SMS', {}, [],
                `Event Village : 2 nouveaux signalements à traiter. ${U}/admin/signalements`],
            ['ADMIN_CONTENT_REPORTED_SMS', {report_count: 1}, [],
                `Event Village : 1 nouveau signalement à traiter. ${U}/admin/signalements`],
            // Lot « Préparation de la production » (ajout signalé au rapport) : SMS groupé de pic d'erreurs
            ['ADMIN_APP_ERROR_SPIKE', {}, [],
                `Event Village : pic d'erreurs en production : 20 occurrences en 10 minutes. ${U}/admin/erreurs`],
            ['ADMIN_REVIEW_SMS', {partner_count: 0, event_count: 0, product_count: 3}, ['company'],
                `Event Village : 3 produit(s) attendent votre validation : ${U}/admin/dashboard`],
            ['ADMIN_REVIEW_SMS', {partner_count: 2, event_count: 0, product_count: 1}, ['company'],
                `Event Village : 2 demande(s) de partenaire et 1 produit(s) attendent votre validation : ${U}/admin/dashboard`],
            ['TRANSFER_EXPIRED', {}, [],
                `Event Village : votre billet Gala de la Teranga n'a pas été accepté à temps : il vous revient. ${U}/tickets`],
            ['TRANSFER_CLAIMED_SENDER', {}, [],
                `Event Village : votre billet Gala de la Teranga a été accepté par son destinataire. ${U}/tickets`],
            ['TRANSFER_DECLINED_SENDER', {}, [],
                `Event Village : le destinataire a refusé votre billet Gala de la Teranga. Il vous revient : ${U}/tickets`],
            ['TRANSFER_RECIPIENT_CHANGED', {}, [],
                `Event Village : transfert du billet Gala de la Teranga annulé, le destinataire a changé de numéro. Il vous revient : ${U}/tickets`],
            ['EVENT_SUSPENDED_HOLDER', {}, [],
                `Event Village : Gala de la Teranga est suspendu par Event Village. Vos billets restent valables. Vous serez prévenu. ${U}/tickets`],
            ['EVENT_REACTIVATED_HOLDER', {}, [],
                `Event Village : Gala de la Teranga est remis en ligne par Event Village. Vos billets restent valables. STOP ${U}/s`],
            ['REFUND_REQUESTED', {}, [],
                `Event Village : billet Gala de la Teranga annulé par l'organisateur : remboursement de 5 000 F CFA en cours sur votre compte Orange Money.`],
            ['REFUND_REQUESTED', {by: 'ADMIN'}, [],
                `Event Village : billet Gala de la Teranga annulé par l'équipe Event Village : remboursement de 5 000 F CFA en cours sur votre compte Orange Money.`],
            ['REFUND_REQUESTED', {by: 'CLIENT'}, [],
                `Event Village : remboursement de 5 000 F CFA en cours sur votre compte Orange Money pour Gala de la Teranga. Vous serez prévenu quand il sera versé.`],
            ['EVENT_PUBLISHED_BY_ADMIN', {}, [],
                `Event Village : Gala de la Teranga a été publié par l'administration. ${U}/partner/events`],
            ['CANCEL_REFUNDS_DONE', {}, [],
                `Event Village : tous les remboursements en ligne de Gala de la Teranga sont versés. ${U}/partner/events`],
            ['CANCEL_REFUNDS_BLOCKED', {}, [],
                `Event Village : des remboursements de Gala de la Teranga sont bloqués : l'administration les reprend. ${U}/partner/events`],
            ['PROMOTION_DECIDED', {}, [],
                `Event Village : la mise en avant de Gala de la Teranga est acceptée par Event Village. ${U}/partner/events`],
            ['PROMOTION_DECIDED', {status: 'REFUSEE', reason: 'Visuel non conforme'}, [],
                `Event Village : la mise en avant de Gala de la Teranga est refusée par Event Village. Motif : Visuel non conforme.`],
            ['SHIFT_CLOSED_BY_OTHER', {}, [],
                `Event Village : votre caisse pour Gala de la Teranga a été fermée par l'organisateur. Montant déclaré : 47 500 F CFA.`],
            ['WITHDRAWAL_REJECTED', {not_paid: true}, [],
                `Event Village : votre retrait de 25 000 F CFA n'a pas été versé. Le montant est revenu sur votre solde.`],
            ['PARTNER_REJECTED', {resubmitted: true}, [],
                `Event Village : demande partenaire refusée par Event Village. Motif : Pièce d'identité illisible. Dossier déjà complété. Aide : ${U}/aide`],
            // Lot 12a (ajout signalé au rapport) : étapes d'une commande, valeurs courtes (établissement « Chez Fatou »)
            ["ORDER_RECEIVED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : commande CMD-261205-A1B2 transmise à Chez Fatou. Réponse avant 12:15, sinon remboursée."],
            ["ORDER_RECEIVED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "paid_amount": 0}, [],
                "Event Village : commande CMD-261205-A1B2 transmise à Chez Fatou. Réponse avant 12:15, sinon annulée."],
            ["ORDER_ACCEPTED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : Chez Fatou a accepté la commande CMD-261205-A1B2. Prévue vers 12:45."],
            ["ORDER_PREPARING", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : commande CMD-261205-A1B2 en préparation chez Chez Fatou. Prévue vers 12:45."],
            ["ORDER_READY", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "mode": "RETRAIT"}, [],
                "Event Village : votre commande CMD-261205-A1B2 vous attend. Reste à payer sur place : 875 000 F CFA. Le code arrive par SMS."],
            ["ORDER_READY", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "mode": "LIVRAISON"}, [],
                "Event Village : votre commande CMD-261205-A1B2 est terminée chez Chez Fatou, le livreur part dans un instant."],
            ["ORDER_READY", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "mode": "SUR_PLACE"}, [],
                "Event Village : votre commande CMD-261205-A1B2 est terminée : elle vous est servie dans un instant."],
            ["ORDER_HANDED_OVER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "mode": "LIVRAISON"}, [],
                "Event Village : commande CMD-261205-A1B2 de Chez Fatou livrée. Merci et à la prochaine !"],
            ["ORDER_HANDED_OVER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "mode": "RETRAIT"}, [],
                "Event Village : commande CMD-261205-A1B2 de Chez Fatou retirée. Merci et à la prochaine !"],
            ["ORDER_HANDED_OVER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "mode": "SUR_PLACE"}, [],
                "Event Village : commande CMD-261205-A1B2 de Chez Fatou servie. Merci et à la prochaine !"],
            ["ORDER_CANCELLED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "CLIENT", "refund_amount": 5250}, [],
                "Event Village : commande CMD-261205-A1B2 annulée. 5 250 F CFA remboursés."],
            ["ORDER_CANCELLED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "PARTENAIRE", "refund_amount": 5250}, [],
                "Event Village : commande CMD-261205-A1B2 annulée par Chez Fatou. 5 250 F CFA remboursés."],
            ["ORDER_CANCELLED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "EVENT_VILLAGE", "refund_amount": 5250}, [],
                "Event Village : commande CMD-261205-A1B2 annulée par Event Village. 5 250 F CFA remboursés."],
            ["ORDER_CANCELLED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "REFUSEE", "refund_amount": 5250}, [],
                "Event Village : Chez Fatou ne peut pas préparer la commande CMD-261205-A1B2. 5 250 F CFA remboursés."],
            ["ORDER_CANCELLED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "SANS_REPONSE", "refund_amount": 5250}, [],
                "Event Village : Chez Fatou n'a pas répondu : commande CMD-261205-A1B2 annulée. 5 250 F CFA remboursés."],
            ["ORDER_CANCELLED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "EXPIREE", "refund_amount": 0}, [],
                "Event Village : paiement non arrivé à temps : commande CMD-261205-A1B2 annulée, rien ne vous est pris."],
            ["ORDER_PAYMENT_REFUNDED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "amount": 5250}, [],
                "Event Village : votre paiement de 5 250 F CFA pour la commande CMD-261205-A1B2 n'a pas pu servir. Il vous est remboursé sur Orange Money."],
            ["ORDER_REFUND_PAID", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "amount": 5250}, [],
                "Event Village : 5 250 F CFA versés sur votre compte Orange Money : remboursement de la commande CMD-261205-A1B2."],
            ["ORDER_PICKUP_REMINDER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : commande CMD-261205-A1B2 à retirer chez Chez Fatou avant le 6 déc. à 12:45, sinon close sans remboursement."],
            ["ORDER_NOT_COLLECTED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : commande CMD-261205-A1B2 non retirée à temps chez Chez Fatou : close, sans remboursement."],
            ["ORDER_NEW", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "balance_due": 0}, [],
                "Event Village : nouvelle commande CMD-261205-A1B2 (livraison). Répondez avant 12:15, sinon annulée."],
            ["ORDER_NEW", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "balance_due": 875000}, [],
                "Event Village : nouvelle commande CMD-261205-A1B2 (livraison), à encaisser à la remise : 875 000 F CFA. Répondez avant 12:15, sinon annulée."],
            ["ORDER_CANCELLED_PRO", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "CLIENT"}, [],
                "Event Village : commande CMD-261205-A1B2 annulée par le client. Ne la préparez pas."],
            ["ORDER_CANCELLED_PRO", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "EVENT_VILLAGE"}, [],
                "Event Village : commande CMD-261205-A1B2 annulée par Event Village. Ne la préparez pas."],
            ["ORDER_CANCELLED_PRO", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "SANS_REPONSE"}, [],
                "Event Village : commande CMD-261205-A1B2 annulée faute de réponse. Le client est remboursé."],
            ["ORDER_CANCELLED_PRO", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "NON_RETIREE"}, [],
                "Event Village : commande CMD-261205-A1B2 non retirée à temps : elle est close."],
            // Lot 12a, décision du 21/11 : commande refusée par Event Village, un produit étant devenu réglementé
            ["ORDER_CANCELLED_PRO", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "REGLEMENTE"}, [],
                "Event Village : commande CMD-261205-A1B2 annulée par Event Village : produit réglementé, non vendu en ligne. Client remboursé. Ne la remettez pas."],
            ["ORDER_CANCELLED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "REGLEMENTE", "refund_amount": 5250}, [],
                "Event Village : commande CMD-261205-A1B2 annulée par Event Village : produit réglementé, non vendu en ligne. 5 250 F CFA remboursés."],
            ["ORDER_COURIER_CANCELLED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "origin": "REGLEMENTE"}, [],
                "Event Village : commande CMD-261205-A1B2 annulée par Event Village (produit réglementé) : ne la livrez pas, rapportez-la à l'établissement."],
            ["ORDER_HANDED_OVER_PRO", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : votre livreur a remis la commande CMD-261205-A1B2 au client."],
            ["ORDER_COURIER_ASSIGNED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : commande CMD-261205-A1B2 à livrer pour Chez Fatou, zone Ngor. Adresse dans l'application."],
            ["ORDER_COURIER_CANCELLED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : livraison de la commande CMD-261205-A1B2 annulée ou confiée à un autre livreur : ne la livrez pas."],
            // Contre-vérification du lot 12c (point 7, ajout signalé au rapport) : avis ajoutés
            ["ORDER_CODE_LOCKED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : code de remise de la commande CMD-261205-A1B2 bloqué après trop d'essais. Demandez un nouveau code dans l'application."],
            ["ORDER_RESPONSE_REMINDER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : commande CMD-261205-A1B2 toujours sans réponse. Acceptez-la ou refusez-la avant 12:15, sinon elle sera annulée."],
            ["ORDER_PREP_REMINDER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : commande CMD-261205-A1B2 prévue à 12:45 : lancez sa préparation maintenant."],
            ["ORDER_READY_COURIER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : commande CMD-261205-A1B2 à récupérer chez Chez Fatou pour la livrer. Adresse dans l'application."],
            ["ORDER_SCHEDULED_REMINDER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "mode": "LIVRAISON"}, [],
                "Event Village : rappel, commande CMD-261205-A1B2 prévue à 12:45 chez Chez Fatou. Gardez votre téléphone près de vous."],
            ["ORDER_SCHEDULED_REMINDER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "mode": "RETRAIT"}, [],
                "Event Village : rappel, commande CMD-261205-A1B2 prévue à 12:45 chez Chez Fatou. Pensez à votre code de remise."],
            ["ORDER_SCHEDULED_REMINDER", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "mode": "SUR_PLACE"}, [],
                "Event Village : rappel, commande CMD-261205-A1B2 prévue à 12:45 chez Chez Fatou. Elle vous sera servie sur place."],
            // Lot 12d (ajout signalé au rapport) : client absent, décision de l'équipe
            ["ORDER_CLIENT_ABSENT", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "wait_until": "2026-12-05T12:45:00Z"}, [],
                "Event Village : commande CMD-261205-A1B2, le livreur n'a pas pu vous joindre. Il attend jusqu'à 12:45 : rappelez le numéro qui vous a appelé."],
            ["ORDER_ABSENCE_DECIDED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "refund_amount": 5250}, [],
                "Event Village : commande CMD-261205-A1B2 non livrée, client absent. Décision d'Event Village : remboursement de 5 250 F CFA en cours."],
            ["ORDER_ABSENCE_DECIDED", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000, "refund_amount": 0}, [],
                "Event Village : commande CMD-261205-A1B2 non livrée, client absent. Décision d'Event Village : aucun remboursement, motif dans l'application."],
            // Lot 12d, correctifs après contre-vérification (idée 11, ajout signalé au rapport)
            ["ORDER_COURIER_AT_DOOR", {"venue_name": "Chez Fatou", "order_number": "CMD-261205-A1B2", "zone_name": "Ngor", "items_count": 2, "goods_total": 5000}, [],
                "Event Village : votre livreur est devant chez vous avec la commande CMD-261205-A1B2. Donnez-lui votre code de remise."],
            ["PRODUCT_DECISION_SMS", {"product_name": "Bissap et bière", "decision": "AUTORISE", "partner_box": false}, [],
                "Event Village : produit \"Bissap et bière\" vérifié par Event Village : il se commande en ligne."],
            ["PRODUCT_DECISION_SMS", {"product_name": "Bissap et bière", "decision": "AUTORISE", "partner_box": true}, [],
                "Event Village : produit \"Bissap et bière\" vérifié par Event Village. Marqué réglementé par vous, il reste sans vente en ligne."],
            ["PRODUCT_DECISION_SMS", {"product_name": "Bissap et bière", "decision": "REFUSE"}, [],
                "Event Village : produit \"Bissap et bière\" non autorisé à la vente en ligne par Event Village. Motif dans l'application."],
            ["ADMIN_ORDER_REFUND_BLOCKED", {"amount": 5250, "order_number": "CMD-261205-A1B2", "cashout_status": "BLOQUE"}, [],
                "Event Village : remboursement de 5 250 F CFA de la commande CMD-261205-A1B2 bloqué. Reprenez-le depuis les finances."],
            ["ADMIN_ORDER_REFUND_BLOCKED", {"amount": 5250, "order_number": "CMD-261205-A1B2", "cashout_status": "ECHOUE"}, [],
                "Event Village : remboursement de 5 250 F CFA de la commande CMD-261205-A1B2 refusé par l'opérateur. Reprenez-le depuis les finances."],
            ["ADMIN_ORDER_REFUND_BLOCKED", {"amount": 5250, "order_number": "CMD-261205-A1B2", "cashout_status": "INCERTAIN"}, [],
                "Event Village : remboursement de 5 250 F CFA de la commande CMD-261205-A1B2 sans réponse de l'opérateur. Vérifiez-le avant toute reprise."],
            // Lot 13f-1 (ajout signalé au rapport) : SMS de campagne, émetteur en tête, lien d'arrêt en un clic en fin
            ['CAMPAIGN_EV', { sender: 'Event Village Info', sms_text: 'Soirée jazz samedi à Ngor', stop_code: 'Ab3De6Gh9K' }, [],
                `Event Village Info : Soirée jazz samedi à Ngor STOP ${U}/d/Ab3De6Gh9K`],
            ['CAMPAIGN_PARTNER', { sender: 'Teranga Productions', sms_text: 'Nouvelle date le 20 décembre', stop_code: 'Ab3De6Gh9K' }, [],
                `Teranga Productions : Nouvelle date le 20 décembre STOP ${U}/d/Ab3De6Gh9K`],
        ];
        const covered = new Set(cases.map((c) => c[0]));
        // Lot 9 bis (T51) : un type nouveau est couvert par son texte fixe du contrat (LOT9BIS_SMS_PATTERNS, test dédié en fin de fichier).
        assert.deepEqual(SMS_TYPES.map((e) => e.type).filter((t) => !covered.has(t) && !(t in LOT9BIS_SMS_PATTERNS)), [], 'chaque type SMS de G3 a son texte exact');
        const issues: string[] = [];
        for (const [type, over, drop, expected] of cases) {
            const e = known(catalog, type); // lot 9 ter : type absent nommé (jamais une TypeError)
            const text = e.sms!(dataFrom(e.sample, over, drop), CTX);
            if (text !== expected) issues.push(`${type}\n  reçu    : ${text}\n  attendu : ${expected}`);
            else if (measureSms(text).encoding !== 'GSM7') issues.push(`${type} : hors GSM-7`);
        }
        assert.deepEqual(issues, [], issues.join('\n'));
    });

    // Lot 9 bis (R73, R107, T51, contrat 11.2 M11 à M17) : préfixe unique « Event Village : », OTP_WITHDRAWAL dédié,
    // invitation de contrôleur sur un segment (renforcé : 2 segments admis avant).
    test('OTP et invitation (renderSyncSms) : textes du lot 9 bis, le code n\'est jamais stocké ; l\'invitation sur un segment', async () => {
        const { renderSyncSms } = await catalogModule();
        const code = '483920';
        // Lot 9 quinquies (C1 : AUTH-10, modification signalée) : « Ne le donnez à personne. »
        // Lot UX-A (§4.2) : chaque usage a son texte — au SMS seul, on sait pourquoi le code arrive.
        const otps = [
            ['OTP_LOGIN', 'de connexion', 96],
            ['OTP_REGISTER', "d'inscription", 97],
            ['OTP_PHONE_CHANGE', 'pour changer de numéro', 106],
            ['OTP_AUTH_HOOK', 'de confirmation', 99],
        ] as const;
        for (const [type, usage, length] of otps) {
            const text = renderSyncSms(type, { code });
            assert.equal(text, `Event Village : votre code ${usage} est ${code}. Ne le donnez à personne. Valable 10 minutes.`, `${type} : texte dédié à l’usage (lot UX-A)`);
            assert.deepEqual(measureSms(text), { encoding: 'GSM7', length, segments: 1 }, `${type} : un SMS GSM-7`);
        }
        const withdrawal = renderSyncSms('OTP_WITHDRAWAL', { code });
        assert.equal(withdrawal, `Event Village : votre code de retrait est ${code}. Valable 10 minutes. Ne le donnez à personne.`, 'OTP_WITHDRAWAL : texte dédié (11.2 M16, R107)');
        assert.deepEqual(measureSms(withdrawal), { encoding: 'GSM7', length: 94, segments: 1 });
        const reset = renderSyncSms('OTP_PASSWORD_RESET', { code });
        assert.equal(reset, `Event Village : votre code de réinitialisation est ${code}. Ne le donnez à personne. Valable 10 minutes.`, 'OTP_PASSWORD_RESET : lot 9 quinquies (C1)');
        assert.deepEqual(measureSms(reset), { encoding: 'GSM7', length: 103, segments: 1 });

        const setupLink = `${APP_URL}/controller/setup?phone=221771234567`;
        const invite = renderSyncSms('CONTROLLER_INVITE', { code, firstName: 'Awa', setupLink });
        assert.equal(invite, `Event Village : Bonjour Awa, code d'activation ${code} (24 h) pour scanner les billets : ${setupLink}`,
            'CONTROLLER_INVITE : texte du contrat (11.2 M17)');
        assert.deepEqual([measureSms(invite).encoding, measureSms(invite).segments], ['GSM7', 1], 'invitation : un segment GSM-7');
        const longName = renderSyncSms('CONTROLLER_INVITE', { code, firstName: 'Maïmouna', setupLink });
        assert.deepEqual([measureSms(longName).encoding, measureSms(longName).segments], ['GSM7', 1], `prénom long translittéré : un segment GSM-7 (${longName})`);
        const anonymous = renderSyncSms('CONTROLLER_INVITE', { code, setupLink });
        assert.equal(anonymous, `Event Village : code d'activation ${code} (24 h) pour scanner les billets : ${setupLink}`, 'invitation sans prénom (11.2 M17)');
    });
});

// ── Formats partagés ───────────────────────────────────────────────────────

describe('6.3 Formats partagés (contrat F2.2, G1)', () => {
    test('montants : smsAmount avec espace simple, formatFcfa (in-app, push, email) avec U+00A0', async () => {
        const f = await smsFormat();
        assert.equal(f.smsAmount(1050), '1 050 F CFA');
        assert.equal(f.smsAmount(9_999_999), '9 999 999 F CFA');
        assert.equal(f.smsAmount(500), '500 F CFA');
        assert.equal(f.smsAmount(0), '0 F CFA');
        for (const n of [1050, 9_999_999]) assert.ok(!/[  ]/.test(f.smsAmount(n)), 'aucune espace insécable dans un SMS');
        assert.equal(formatFcfa(1050), '1 050 F CFA', 'formatFcfa garde U+00A0');
    });

    test('dates des SMS à l\'heure de Dakar : jours et mois du contrat, « aout », heure sur 24 h', async () => {
        const f = await smsFormat();
        const days = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
        const months = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'aout', 'sept.', 'oct.', 'nov.', 'déc.'];
        for (let m = 0; m < 12; m++) {
            const iso = `2026-${String(m + 1).padStart(2, '0')}-15T20:00:00.000Z`;
            const day = days[new Date(iso).getUTCDay()];
            assert.equal(f.smsDateTime(iso), `${day} 15 ${months[m]} à 20:00`, `smsDateTime ${iso}`);
            assert.equal(f.smsShortDateTime(iso), `15 ${months[m]} à 20:00`, `smsShortDateTime ${iso}`);
        }
        for (let d = 9; d <= 15; d++) {
            const iso = `2026-11-${String(d).padStart(2, '0')}T18:30:00.000Z`;
            assert.ok(f.smsDateTime(iso).startsWith(`${days[new Date(iso).getUTCDay()]} ${d} nov.`), `jour de la semaine de ${iso} : ${f.smsDateTime(iso)}`);
        }
        assert.equal(f.smsDateTime(LONGEST_DATE), 'mer. 30 sept. à 20:00');
        assert.equal(f.smsDateTime(LONGEST_DATE).length, 21, 'date la plus longue : 21 caractères (G3)');
        assert.equal(f.smsTime('2026-11-14T20:00:00.000Z'), '20:00');
        // Heure de Dakar (UTC+0) quel que soit le décalage de la valeur d'entrée.
        assert.equal(f.smsDateTime('2026-11-14T23:30:00-01:00'), 'dim. 15 nov. à 00:30', 'conversion vers Dakar');
        assert.equal(f.smsTime('2026-11-14T21:05:00+01:00'), '20:05', 'smsTime à Dakar');
        for (const s of [f.smsDateTime(LONGEST_DATE), f.smsShortDateTime(LONGEST_DATE), f.smsDateTime('2026-08-15T20:00:00.000Z')]) {
            assert.deepEqual(nonGsmChars(s), [], `format de date en GSM-7 : ${s}`);
        }
    });

    test('smsSegments : encodage et segments conformes à GSM 03.38 (calcul indépendant)', async () => {
        const f = await smsFormat();
        const samples = [
            'Event Village : test',
            'a'.repeat(160),
            'a'.repeat(161),
            `${'a'.repeat(158)}€`,
            `${'a'.repeat(159)}€`,
            'é'.repeat(160),
            `Gala ${'日'.repeat(65)}`,
            `Gala ${'日'.repeat(66)}`,
            `${'ç'.repeat(134)}`,
            `${'ç'.repeat(135)}`,
        ];
        for (const s of samples) {
            const mine = measureSms(s);
            const got = f.smsSegments(s);
            assert.deepEqual({ encoding: got.encoding, segments: got.segments }, { encoding: mine.encoding, segments: mine.segments }, `smsSegments(${s.slice(0, 12)}… ${s.length})`);
        }
        assert.equal(f.smsSegments('a'.repeat(161)).length, 161, 'longueur GSM-7 en septets');
    });

    test('smsVar : translittération vers GSM-7, espaces repliés, troncature avec « ... » au maximum indiqué', async () => {
        const f = await smsFormat();
        assert.equal(f.smsVar('Fête “Noël” – l’été…', 40), 'Fete "Noel" - l\'été...');
        assert.equal(f.smsVar('« Gala » à Saly', 40), '" Gala " à Saly');
        assert.equal(f.smsVar('Fête  de la   ville', 40), 'Fete de la ville', 'espaces repliés, U+202F en espace');
        assert.equal(f.smsVar('ç â ô î û ï ë œ ° ‘x’ — fin', 40), 'c a o i u i e oe o \'x\' - fin');
        assert.equal(f.smsVar('Gala Dakar', 30), 'Gala Dakar', 'valeur courte inchangée');
        assert.equal(f.smsVar('Abcdefghijklmnopqrstuvwxyz', 10), 'Abcdefg...', 'troncature : 10 caractères au plus, « ... » compris');
        assert.equal(f.smsVar('É Ç à é è ù', 30), 'É Ç à é è ù', 'lettres du GSM-7 de base conservées');
        const kept = f.smsVar('Gala 日本', 30); // lot 9 bis (R27, T51) : caractère hors GSM-7 retiré, plus de SMS UCS-2
        assert.equal(kept, 'Gala', 'caractère non translittérable retiré, espaces repliés');
        for (const v of [LONG_GSM_TEXT, 'ç'.repeat(80)]) {
            const out = f.smsVar(v, 30);
            assert.ok(out.length <= 30, `troncature à 30 : ${out}`);
            assert.deepEqual(nonGsmChars(out), [], `translittération complète : ${out}`);
        }
    });
});

// Garde-fou : la table G2 locale ne contient aucun doublon (sinon le test d'égalité serait trompeur).
assert.equal(EXPECTED_BY_TYPE.size, EXPECTED.length, 'table G2 locale sans doublon');

// ── Lot 9 bis (T51) : types nouveaux, textes fixes du contrat 11.1 et 11.2 ─────────────────────────────────

/**
 * Lot 9 bis (T51, contrat 11.1 N1 à N26) : les 26 types nouveaux, insérés en tête de la table G2 par cette déclaration
 * hissée (le fichier est cité par la matrice : les lignes avant la citation gardent leur numéro). Famille, canaux
 * (EMAIL par G.49), audience, politique, permission, inAppType (11.1, note finale) et titres in-app du contrat ; liens
 * vérifiés là où le contrat les fixe (N3, N8, N12), null ailleurs. EMAIL_VERIFICATION : synchrone, EMAIL seul.
 */
function lot9bisExpected(): ExpectedType[] {
    const PEV = '/partner/events/:event';
    return [
        ess('REFUND_DELAYED', [I, S, M, P], 'CLIENT', 'A', 'REFUND_PROGRESS', null, 'Remboursement retardé'),
        ess('WITHDRAWAL_DELAYED', [I, S, M, P], 'ANY', 'A', 'WITHDRAWAL_PENDING_CHECK', null, 'Retrait retardé'),
        ess('ADMIN_CASHOUT_TO_RESUME', [I, P, M], 'ADMIN', 'B', 'CASHOUT_ALERT', ['/admin/finance#versements-a-reprendre'], 'Versement à reprendre', 'refunds.manage'),
        ess('PAYMENT_REFUND_STARTED', [I, S, M, P], 'CLIENT', 'A', 'REFUND_PROGRESS', null, 'Remboursement de votre paiement'),
        ess('ADMIN_PARTNER_RESUBMITTED', [I, P, M], 'ADMIN', 'B', 'ADMIN_REVIEW', null, 'Dossier complété', 'partners.read'),
        ess('EVENT_CLOSED_HOLDER', [I, S, M, P], 'CLIENT', 'A', 'EVENT_STATUS', null, 'Événement clos'),
        ess('EVENT_CLOSED_BY_ADMIN', [I, S, M, P], 'PARTNER', 'B', 'EVENT_STATUS', null, 'Événement clos par l\'administration'),
        ess('SHIFT_OPEN_AT_END', [I, P, S, M], 'PARTNER', 'A', 'EVENT_STATUS', [`${PEV}?tab=caisse`], 'Caisse encore ouverte'),
        ess('TRANSFER_REVOKED', [S, I, P, M], 'CLIENT', 'B', 'TICKET_TRANSFER', null, 'Transfert annulé'),
        ess('TRANSFER_DECLINED_SENDER', [I, P, M, S], /* finition 4 : + SMS (signalé) */ 'CLIENT', 'B', 'TICKET_TRANSFER', null, 'Billet refusé'),
        ess('TRANSFER_RECIPIENT_CHANGED', [I, P, M, S], 'CLIENT', 'B', 'TICKET_TRANSFER', null, 'Transfert annulé'),
        ess('CONTROLLER_INVITATION', [S, I, P, M], 'CLIENT', 'B', 'CONTROLLER', ['/invitations#invitation-:invitation'], /^Invitation de .+$/), // finition 5 : lien de l'objet exact (modification signalée)
        ess('EVENT_CANCELLED_BY_ADMIN', [I, S, M, P], 'PARTNER', 'A', 'EVENT_STATUS', null, 'Événement annulé par l\'administration'),
        // avis phase 2 (2a, modification signalée) : + notification (B11)
        ess('ADMIN_EVENT_CANCELLED', [I, M, P], 'ADMIN', 'B', 'EVENT_STATUS', null, 'Événement annulé par l\'organisateur', 'events.read'),
        ess('CONTROLLER_EVENT_CANCELLED', [I, S, M, P], 'CONTROLLER', 'B', 'CONTROLLER', null, 'Contrôle annulé'),
        ess('CONTROLLER_EVENT_CHANGED', [I, S, M, P], 'CONTROLLER', 'B', 'CONTROLLER', null, 'Contrôle modifié'),
        ess('CONTROLLER_EVENT_STATUS', [I, M, S, P], 'CONTROLLER', 'B', 'CONTROLLER', null, /^Événement (suspendu|de nouveau en ligne)$/),
        ess('TICKET_CANCELLED', [I, S, M, P], 'ANY', 'A', 'TICKET', null, /^(Invitation annulée|Billet annulé)$/),
        ess('ACCOUNT_SUSPENDED', [I, S, M, P], 'ANY', 'A', 'SECURITY', null, 'Compte suspendu'),
        ess('ACCOUNT_REACTIVATED', [I, S, M, P], 'ANY', 'A', 'SECURITY', null, 'Compte réactivé'),
        // avis phase 2 (2a, modification signalée) : + notification (B11)
        ess('ADMIN_EVENT_CHANGED', [I, M, P], 'ADMIN', 'B', 'ADMIN_REVIEW', null, 'Événement modifié après validation', 'events.read'),
        ess('EVENT_SUBMITTED_ACK', [I, M, P], 'PARTNER', 'B', 'EVENT_STATUS', null, 'Événement envoyé en validation'),
        ess('EVENT_FINISHED', [I, M, P], 'PARTNER', 'A', 'EVENT_STATUS', null, 'Événement terminé'),
        ess('CLOSING_REPORT_READY', [I, M, P], 'PARTNER', 'A', 'EVENT_STATUS', null, 'Rapport de clôture prêt'),
        ess('FUNDS_AVAILABLE', [I, M, P, S], 'PARTNER', 'B', 'SALES', null, 'Recettes disponibles'),
        { type: 'EMAIL_VERIFICATION', family: 'ESSENTIAL', topic: null, channels: [M], audience: 'ANY', suspendedPolicy: 'ALLOW', syncOnly: true, adminPermission: null, inAppType: null, links: null, title: null },
    ];
}

function escapeRe(s: string): string {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Texte fixe du contrat, variables libres : `{url}` = URL de l'application de CTX, toute autre `{…}` = `.+`. Les noms
 * des variables de template_data ne sont pas fixés par le contrat pour les types nouveaux : le texte fixe est exigé mot
 * pour mot, les valeurs réelles sont prouvées par les suites de parcours (messages-*-9bis, cycle9bis-*, versements-*).
 */
function fixedText(template: string): RegExp {
    const body = template.split(/(\{[^}]+\})/).map((part) => {
        if (!/^\{[^}]+\}$/.test(part)) return escapeRe(part);
        return part === '{url}' ? escapeRe(APP_URL) : '.+';
    }).join('');
    return new RegExp(`^${body}$`);
}

/** Lot 9 bis (T51) : SMS des types nouveaux, texte fixe exact (11.1), une variante au moins doit correspondre. */
const LOT9BIS_SMS_PATTERNS: Record<string, RegExp[]> = {
    REFUND_DELAYED: [fixedText('Event Village : remboursement de {montant} retardé ("{titre}"). L\'équipe Event Village s\'en occupe, aucune action de votre part.')],
    WITHDRAWAL_DELAYED: [fixedText('Event Village : votre retrait de {montant} est retardé. L\'équipe Event Village s\'en occupe, aucune action de votre part.')],
    PAYMENT_REFUND_STARTED: [
        fixedText('Event Village : paiement de {montant} ("{titre}") sans billet possible : il vous est remboursé sur votre compte {opérateur}.'),
        fixedText('Event Village : paiement en double de {montant} ("{titre}"), remboursé sur votre compte {opérateur}. Vos billets restent valables.'),
    ],
    EVENT_CLOSED_HOLDER: [fixedText('Event Village : {titre} est clos par Event Village, sans annulation ni remboursement automatique. {url}/tickets')],
    EVENT_CLOSED_BY_ADMIN: [fixedText('Event Village : {titre} est clos par l\'équipe Event Village après sa suspension. Motif : {motif}.')],
    SHIFT_OPEN_AT_END: [
        fixedText('Event Village : {titre} est terminé et 1 caisse reste ouverte. Fermez-la dans le pilotage : {url}/partner/events'),
        fixedText('Event Village : {titre} est terminé et {n} caisses restent ouvertes. Fermez-les dans le pilotage : {url}/partner/events'),
    ],
    TRANSFER_REVOKED: [fixedText('Event Village : le billet {titre} qui vous était transféré a été remboursé à son acheteur. Le transfert est annulé.')],
    CONTROLLER_INVITATION: [
        fixedText('Event Village : invitation à scanner {titre} le {date}. Avant le {limite} : {url}/invitations'),
        fixedText('Event Village : invitation à scanner {titre} le {date}, et 1 autre. Avant le {limite} : {url}/invitations'),
        fixedText('Event Village : invitation à scanner {titre} le {date}, et {n} autres. Avant le {limite} : {url}/invitations'),
    ], // lot UX-A (§4.2) : date de l’événement et date limite dans le SMS
    EVENT_CANCELLED_BY_ADMIN: [fixedText('Event Village : {titre} annulé par l\'administration. Motif : {avis public}. {url}/partner/events')],
    CONTROLLER_EVENT_CANCELLED: [fixedText('Event Village : {titre} du {date} est annulé. Votre affectation à l\'entrée est retirée.')],
    CONTROLLER_EVENT_CHANGED: [
        fixedText('Event Village : affectation à l\'entrée de {titre} : nouvelle date {date}. {url}/login'),
        fixedText('Event Village : affectation à l\'entrée de {titre} : nouveau lieu {lieu}. {url}/login'),
        fixedText('Event Village : affectation à l\'entrée de {titre} : {date}, {lieu}. {url}/login'),
        fixedText('Event Village : affectation à l\'entrée de {titre} : nouvelle fin le {date}. {url}/login'),
    ],
    TICKET_CANCELLED: [
        fixedText('Event Village : votre invitation pour {titre} du {date} est annulée par l\'organisateur.'),
        fixedText('Event Village : votre billet gratuit pour {titre} du {date} est annulé par l\'organisateur.'),
        fixedText('Event Village : votre billet pour {titre} du {date} est annulé. Remboursement par l\'organisateur.'),
    ],
    // Lot 9 quinquies (B1 : AUTH-06, modification signalée) : lien de la page d'aide
    // Finition 4 (E-04) : seulement ce qui est vrai (modification signalée au rapport)
    ACCOUNT_SUSPENDED: [fixedText('Event Village : compte suspendu par l\'administration. Motif : {motif}. Billets payés valables. Aide : {url}/aide')],
    ACCOUNT_REACTIVATED: [fixedText('Event Village : votre compte est réactivé par l\'administration. Vous pouvez de nouveau vous connecter : {url}/login')],
};

/** Lot 9 bis (T51) : contenus in-app (et donc push et email) des types nouveaux et modifiés, texte fixe exact. */
const LOT9BIS_IN_APP_PATTERNS: Record<string, RegExp[]> = {
    REFUND_DELAYED: [fixedText('Le remboursement de {montant} pour « {titre} » est retardé. L\'équipe Event Village s\'en occupe : vous serez prévenu dès le versement.')],
    WITHDRAWAL_DELAYED: [fixedText('Votre retrait de {montant} est retardé. L\'équipe Event Village s\'en occupe : le montant reste réservé et vous serez prévenu du versement.')],
    ADMIN_CASHOUT_TO_RESUME: [
        fixedText('Un versement de {montant} ({nature}) attend depuis plus de 30 minutes.'),
        // Lot P1-bis (M-2, ajout signalé au rapport) : reprise en échec
        fixedText('SamirPay a donné l\'issue d\'un versement de {montant} ({nature}), mais elle n\'a pas pu être enregistrée jusqu\'au bout. Un nouvel essai se fait toutes les 5 minutes : prévenez l\'équipe technique si la ligne reste dans la liste.'),
        fixedText('Un retrait de {montant} est bloqué : {motif}.'),
    ],
    PAYMENT_REFUND_STARTED: [
        fixedText('Votre paiement de {montant} pour « {titre} » a été reçu, mais aucun billet n\'a pu être émis. Il vous est remboursé sur votre compte {opérateur} : vous serez prévenu du versement.'),
        // Lot « Légal A » (G7, modification signalée au rapport) : la retenue des frais au 3e doublon est annoncée dès le premier
        fixedText('Un second paiement de {montant} pour « {titre} » a été encaissé pour le même panier. Il vous est remboursé sur votre compte {opérateur} ; vos billets restent valables. À partir du troisième paiement en double en 30 jours, les frais de l\'opérateur de paiement sont retenus.'),
    ],
    ADMIN_PARTNER_RESUBMITTED: [fixedText('{société} a complété son dossier refusé : il attend un nouvel examen.')],
    EVENT_CLOSED_HOLDER: [fixedText('« {titre} » est clos par l\'équipe Event Village après sa suspension. Il n\'est pas annulé : aucun remboursement automatique.')],
    EVENT_CLOSED_BY_ADMIN: [fixedText('« {titre} » du {date} est clos par l\'administration, sans annulation. Motif : {motif}')],
    SHIFT_OPEN_AT_END: [/^« .+ » est terminé et \d+ caisses? restent? ouvertes?\. Fermez-les dans l'onglet Caisse du pilotage\.$/],
    TRANSFER_REVOKED: [fixedText('Le billet pour « {titre} » a été remboursé à son acheteur : le transfert est annulé.')],
    TRANSFER_DECLINED_SENDER: [fixedText('Le destinataire a refusé votre billet pour « {titre} » : il reste dans vos billets.')],
    TRANSFER_RECIPIENT_CHANGED: [fixedText('Le destinataire de votre billet pour « {titre} » a changé de numéro : le transfert est annulé et le billet reste dans vos billets.')],
    CONTROLLER_INVITATION: [/^.+ vous invite à contrôler l'entrée de « .+ »( et \d+ autres? événements?)?\. Répondez avant le .+\.$/],
    EVENT_CANCELLED_BY_ADMIN: [fixedText('« {titre} » du {date} est annulé par l\'administration. Motif : {avis public} Les remboursements en ligne sont lancés : suivez-les dans l\'onglet Clôture.')],
    ADMIN_EVENT_CANCELLED: [fixedText('« {titre} » de {société} est annulé par l\'organisateur. Motif interne : {motif}')],
    CONTROLLER_EVENT_CANCELLED: [fixedText('« {titre} » du {date} est annulé : votre affectation à l\'entrée est retirée.')],
    CONTROLLER_EVENT_CHANGED: [fixedText('« {titre} » : {changement}. Votre affectation est maintenue.')],
    CONTROLLER_EVENT_STATUS: [
        fixedText('« {titre} » est suspendu par Event Village : le contrôle d\'accès est fermé jusqu\'à nouvel avis.'),
        fixedText('« {titre} » est remis en ligne par Event Village : votre affectation est maintenue.'),
    ],
    TICKET_CANCELLED: [
        fixedText('Votre invitation pour « {titre} » du {date} est annulée par l\'organisateur.'),
        fixedText('Votre billet gratuit pour « {titre} » du {date} est annulé par l\'organisateur.'),
        fixedText('Votre billet pour « {titre} » du {date} est annulé. Le remboursement se fait auprès de l\'organisateur.'),
    ],
    // Finition 4 (E-04) : aucune promesse du billet hors ligne (modification signalée au rapport)
    ACCOUNT_SUSPENDED: [fixedText('Votre compte est suspendu par l\'administration. Motif : {motif} Vos billets payés restent valables. Pour toute question, et avant de vous rendre à un événement, ouvrez la page Aide pour joindre le support.')],
    ACCOUNT_REACTIVATED: [fixedText('Votre compte est réactivé par l\'administration : vous pouvez de nouveau vous connecter.')],
    ADMIN_EVENT_CHANGED: [fixedText('« {titre} » de {société} : {changements} après validation. Vérifiez la fiche.')],
    EVENT_SUBMITTED_ACK: [fixedText('« {titre} » est envoyé à l\'équipe Event Village pour validation. Vous serez prévenu de la décision.')],
    EVENT_FINISHED: [fixedText('« {titre} » est terminé. Le rapport de clôture est prêt dans l\'onglet Clôture.')],
    CLOSING_REPORT_READY: [fixedText('Toutes les caisses de « {titre} » sont fermées : le rapport de clôture est prêt.')],
    FUNDS_AVAILABLE: [fixedText('Les recettes de « {titre} » sont disponibles sur votre solde : vous pouvez demander un retrait.')],
    // 11.2 : types modifiés.
    INVITATION_RECEIVED: [/^\d+ invitations? pour « .+ » le .+ : vos billets sont dans Mes billets\.$/],
    // Finition 4 (E-40) : vraies règles (modification signalée au rapport)
    ADMIN_SMS_DAILY_THRESHOLD: [fixedText('{count} SMS indispensables envoyés aujourd\'hui (seuil d\'alerte : {threshold}). Ils n\'ont pas de plafond global ; chaque numéro en reçoit un nombre limité par jour, et les numéros saisis à la main (invitations, transferts) sont aussi limités par compte qui les déclenche. Vérifiez leur origine dans la supervision.')],
    // Finition 4 (E-43) : second refus, la suite est le support (modification signalée au rapport)
    PARTNER_REJECTED: [/^.+ (Vous pouvez compléter votre dossier une fois depuis votre tableau de bord|Votre dossier a déjà été complété une fois : ouvrez la page Aide pour joindre le support)\.$/],
    PHONE_CHANGED: [fixedText('Le numéro de téléphone de votre compte a été modifié. Si ce n\'est pas vous, ouvrez la page Aide pour joindre le support.')],
};

describe('Lot 9 bis (T51) : textes fixes des types nouveaux et modifiés (contrat 11.1, 11.2)', () => {
    test('SMS des types nouveaux : texte fixe du contrat mot pour mot (sample du catalogue)', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const [type, patterns] of Object.entries(LOT9BIS_SMS_PATTERNS)) {
            const e = known(catalog, type);
            assert.equal(typeof e.sms, 'function', `${type} : rendu SMS absent`);
            const text = e.sms!(e.sample, CTX);
            if (!patterns.some((re) => re.test(text))) issues.push(`${type} : « ${text} » ne suit aucun texte du contrat`);
        }
        assert.deepEqual(issues, [], issues.join('\n'));
    });

    test('in-app des types nouveaux et modifiés : texte fixe du contrat mot pour mot ; PHONE_CHANGED titré « Numéro de téléphone modifié »', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const [type, patterns] of Object.entries(LOT9BIS_IN_APP_PATTERNS)) {
            const e = known(catalog, type);
            assert.equal(typeof e.inApp, 'function', `${type} : rendu in-app absent`);
            const content = norm(e.inApp!(e.sample).content);
            if (!patterns.some((re) => re.test(content))) issues.push(`${type} : « ${content} » ne suit aucun texte du contrat`);
        }
        assert.deepEqual(issues, [], issues.join('\n'));
        const phone = await entry('PHONE_CHANGED');
        assert.equal(norm(phone.inApp!(phone.sample).title), 'Numéro de téléphone modifié', 'PHONE_CHANGED : titre de l\'email (11.2 M22)');
        assert.equal(phone.link(phone.sample), '/profile', 'PHONE_CHANGED : lien vers le profil (11.2 M22)');
    });

    test('TICKET_SCANNED regroupé (11.2 M4) : « {n} billets de votre commande pour « {titre} » ont été contrôlés à l\'entrée. »', async () => {
        const e = await entry('TICKET_SCANNED');
        const r = e.inApp!(dataFrom(e.sample, { ...SHORT_EVENT, ticket_count: 4 }));
        assert.deepEqual({ title: norm(r.title), content: norm(r.content) },
            { title: 'Entrée validée', content: '4 billets de votre commande pour « Gala Dakar » ont été contrôlés à l\'entrée.' }, 'in-app regroupé');
    });

    test('SMS de chaque type : aucun caractère hors GSM-7, même avec une saisie dans d\'autres écritures (R27, renforcé)', async () => {
        const { catalog } = await catalogModule();
        const issues: string[] = [];
        for (const exp of SMS_TYPES) {
            const e = known(catalog, exp.type);
            for (const d of variants(exp.type, stress(e.sample, `${LONG_UCS2_TEXT} 🎉 Xew-xew ŋ`))) {
                const text = e.sms!(d, CTX);
                const m = measureSms(text);
                if (m.encoding !== 'GSM7' || m.segments !== 1) issues.push(`${exp.type} : ${m.encoding}, ${m.segments} segment(s), ${m.length} — ${text}`);
                if (EMOJI_RE.test(text)) issues.push(`${exp.type} : émoji conservé — ${text}`);
            }
        }
        assert.deepEqual(issues, [], issues.join('\n'));
    });
});

// ── Lot 9 ter (B.7 T-B1 à T-B3, contrat 11.1 et 11.2) : types nouveaux et parties nouvelles d'ADMIN_EVENT_CHANGED ──

/**
 * Lot 9 ter (B.7 T-B1, contrat 11.1 N1 à N4) : les 4 types nouveaux du lot, dont SCAN_REFUSALS_ALERT de la section D
 * (9t.18), insérés dans la table G2 par cette déclaration hissée (le fichier est cité par la matrice à la ligne 504 : les
 * lignes d'avant gardent leur numéro). Rouge jusqu'à fix(9t.registre) (M04 et catalogue) : chaque boucle nomme le type absent.
 */
function lot9terExpected(): ExpectedType[] {
    return [
        ess('TICKET_REFUNDED_HOLDER', [S, I, P, M], 'CLIENT', 'A', 'TICKET', ['/tickets/:ticket'], 'Billet annulé'), // design 1b : onglet du billet annulé ; finition 5 : le billet (modification signalée)
        // avis phase 2 (2a, modification signalée) : + notification (B11)
        ess('ADMIN_EVENT_PUBLISHED', [I, M, P], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/events/:event'], 'Événement publié par l\'organisateur', 'events.read'),
        // avis phase 2 (2a, modification signalée) : + notification (B11)
        ess('ADMIN_EVENT_WITHDRAWN', [I, M, P], 'ADMIN', 'B', 'ADMIN_REVIEW', ['/admin/events/:event'], 'Soumission retirée par l\'organisateur', 'events.read'),
        ess('SCAN_REFUSALS_ALERT', [I, P, M, S], 'PARTNER', 'B', 'ALERT', ['/partner/events/:event?tab=entrees'], 'Refus en série à une porte'),
    ];
}

/**
 * Lot 9 quinquies (D1) : SMS aux administrateurs pour ce qui attend leur action (migration 20261112000001) ; SMS seul,
 * indispensable, destinataires choisis par notif_admin_review_sms (aucune permission au registre). Ajout signalé au rapport.
 */
/**
 * Finition 4 (décisions du client du 19/11, migration 20261125000001) : cinq types nouveaux. Ajout signalé au rapport ; les
 * canaux élargis des types existants sont repris dans la table ci-dessus (modification signalée au rapport).
 */
function finition4Expected(): ExpectedType[] {
    return [
        opt('SALES_UPDATE_SMS', 'PRO_ACTIVITY', [S], 'PARTNER', null as unknown as string, null as unknown as string[], null as unknown as string),
        opt('PARTNER_DAILY_SUMMARY', 'SALES_SUMMARY', [I, S, M, P], 'PARTNER', 'SALES', [`${PE}?tab=ventes`, '/partner/events'], 'Résumé de la veille'),
        ess('ENTRY_WELCOME', [I, S, M, P], 'CLIENT', 'B', 'TICKET_SCANNED', ['/events/:event'], 'Bienvenue'),
        opt('ENTRY_THANKS', 'AFTER_EVENT', [I, S, M, P], 'CLIENT', 'THANKS', ['/events/:event'], 'Merci d’être venu'),
        ess('PARTNER_REFUND_REQUESTS', [I, S, M, P], 'PARTNER', 'B', 'REFUND_REQUESTED', [`${PE}?tab=ventes`], /^Remboursements? demandés?$/),
    ];
}

/**
 * Lot « Avis », phase 2 (règle du 27/11 : on ajoute ce qui manque, on n'enlève rien) : types nouveaux, ajout signalé au
 * rapport docs/avis-phase2-rapport.md. Petites étapes : cloche et notification du téléphone seulement.
 */
function avisPhase2Expected(): ExpectedType[] {
    return [
        // 2c (migration 20261230000002)
        ess('WITHDRAWAL_REQUESTED', [I, S, M, P], 'ANY', 'A', 'WITHDRAWAL_REQUESTED', ['/partner/finance/retraits/3a7d9e2b-6c1f-4b8a-9d5e-1f3b7c9a2e64'], 'Demande de retrait enregistrée'),
        ess('PARTNER_RESUBMITTED_ACK', [I, P], 'PARTNER', 'B', 'KYC', ['/partner/dashboard'], 'Dossier envoyé'),
        ess('SHIFT_DISCREPANCY_VALIDATED', [I, P], 'CONTROLLER', 'B', 'CONTROLLER', ['/controller/scanner'], 'Caisse validée'),
        ess('CONTROLLER_POST_CHANGED', [I, P], 'CONTROLLER', 'B', 'CONTROLLER', ['/controller/scanner'], 'Votre poste a changé'),
        ess('ACCOUNT_WELCOME', [I, P], 'CLIENT', 'B', 'WELCOME', ['/'], 'Bienvenue sur Event Village'),
        // 2d (migration 20261230000004) : SMS regroupé « argent à vérifier » des administrateurs (SMS seul, comme ADMIN_REVIEW_SMS)
        ess('ADMIN_MONEY_SMS', [S], 'ADMIN', 'B', null, ['/admin/finance'], null),
        // Lot 13g-1 (ajout signalé au rapport) : SMS groupé des signalements de contenu (SMS seul, comme ADMIN_MONEY_SMS)
        ess('ADMIN_CONTENT_REPORTED_SMS', [S], 'ADMIN', 'B', null, ['/admin/signalements'], null),
        // 2f, 2g, D8 (migration 20261230000005) : parrainage (D2), paiement non abouti (D1, sans email), avis avant l'anonymisation (D8)
        ess('REFERRAL_SIGNUP', [I, P], 'CLIENT', 'B', 'REFERRAL', ['/wallet'], 'Nouveau filleul'),
        ess('REFERRAL_EARNED', [I, P], 'CLIENT', 'B', 'REFERRAL', ['/wallet'], 'Commissions de la veille'),
        ess('REFERRAL_AVAILABLE', [I, S, M, P], 'CLIENT', 'B', 'REFERRAL', ['/wallet'], 'Commissions disponibles'),
        ess('PAYMENT_NOT_COMPLETED', [I, S, P], 'ANY', 'B', 'PAYMENT', ['/events/:event'], 'Paiement non abouti'),
        ess('ACCOUNT_ANONYMIZATION_NOTICE', [S, M], 'ANY', 'A', null, ['/aide'], null),
        // Lot 13c-1 (migration 20270110000002, ajout signalé au rapport) : dossier d'une prestataire invitée validé (petite étape)
        ess('REFERRAL_PROVIDER_VALIDATED', [I, P], 'CLIENT', 'B', 'REFERRAL', ['/wallet'], 'Prestataire invité validé'),
        // Lot 13a-1 (migration 20270125000004, ajout signalé au rapport) : rappels de fin d'essai et d'offre (étapes importantes)
        ess('SUBSCRIPTION_TRIAL_ENDING', [I, S, M, P], 'PARTNER', 'B', 'SUBSCRIPTION', ['/partner/subscription'], 'Votre essai se termine bientôt'),
        ess('SUBSCRIPTION_TRIAL_ENDED', [I, S, M, P], 'PARTNER', 'B', 'SUBSCRIPTION', ['/partner/subscription'], 'Votre essai est terminé'),
        ess('SUBSCRIPTION_EXPIRING', [I, S, M, P], 'PARTNER', 'B', 'SUBSCRIPTION', ['/partner/subscription'], 'Votre offre se termine bientôt'),
        ess('SUBSCRIPTION_EXPIRED', [I, S, M, P], 'PARTNER', 'B', 'SUBSCRIPTION', ['/partner/subscription'], 'Votre offre est terminée'),
        // Lot 13b (migration 20270206000003, ajout signalé au rapport) : fin d'une mise en avant (étapes importantes)
        ess('PROMOTION_ENDING', [I, S, M, P], 'PARTNER', 'B', 'PROMOTION', ['/partner/mise-en-avant/:event'], 'Votre mise en avant se termine demain'),
        ess('PROMOTION_ENDED', [I, S, M, P], 'PARTNER', 'B', 'PROMOTION', ['/partner/mise-en-avant/:event'], 'Votre mise en avant est terminée'),
        // Lot « theme/animation » (migration 20270205000001, ajout signalé au rapport) : rappels des favoris, petite étape (cloche
        // et notification du téléphone), lien vers la fiche
        opt('FAVORITE_TOMORROW', 'FAVORITES', [I, P], 'CLIENT', 'REMINDER', ['/events/:event'], 'C’est demain'),
        opt('FAVORITE_FEW_LEFT', 'FAVORITES', [I, P], 'CLIENT', 'REMINDER', ['/events/:event'], 'Il reste peu de places'),
        // Lot 13f-1 (migration 20270212000003, ajout signalé au rapport) : messages de campagne (Event Village, organisateurs),
        // sujets facultatifs propres, quatre canaux, titre choisi par l'émetteur (celui de l'échantillon), lien vers la cloche
        opt('CAMPAIGN_EV', 'EV_NEWS', [I, P, M, S], 'ANY', 'COMMUNICATION', ['/notifications'], 'Les soirées de décembre sont ouvertes'),
        opt('CAMPAIGN_PARTNER', 'PARTNER_NEWS', [I, P, M, S], 'CLIENT', 'PARTNER_MESSAGE', ['/notifications'], 'Les soirées de décembre sont ouvertes'),
        // Lot « Préparation de la production » (migration 20270226000001, ajout signalé au rapport) :
        // erreur nouvelle ou seuil franchi (cloche + e-mail) et SMS groupé de pic (SMS seul)
        ess('ADMIN_APP_ERROR', [I, M], 'ADMIN', 'B', 'APP_ERROR_ALERT', ['/admin/erreurs#erreur-e1b3d5f7-9a2c-4e6b-8d4f-1a3c5e7b9d71'], 'Erreur en production'),
        ess('ADMIN_APP_ERROR_SPIKE', [S], 'ADMIN', 'B', null, ['/admin/erreurs#erreur-e1b3d5f7-9a2c-4e6b-8d4f-1a3c5e7b9d71'], null),
        // Lot « Droits admin — A » (migration 20270310000002, ajout signalé au rapport) : l'administration a agi chez un partenaire
        ess('WITHDRAWAL_DECIDED_BY_ADMIN', [I, P, M], 'ANY', 'A', 'WITHDRAWAL_DECISION', null, 'Décision de l’administration sur votre retrait'),
        ess('TICKET_REFUNDED_BY_ADMIN', [I, P, M], 'PARTNER', 'A', 'EVENT_STATUS', null, 'Billet remboursé par l’administration'),
        ess('PARTICIPANTS_EXPORTED_BY_ADMIN', [I, P, M], 'PARTNER', 'A', 'EVENT_STATUS', null, 'Participants exportés par l’administration'),
        ess('REVIEW_HIDDEN_BY_ADMIN', [I, P, M], 'PARTNER', 'A', 'REVIEW_REPLY', ['/partner/avis'], 'Votre réponse est masquée'),
        ess('CAMPAIGN_SUSPENDED_BY_ADMIN', [I, P, M], 'PARTNER', 'A', 'SYSTEM', ['/partner/campagnes'], 'Campagne suspendue par l’administration'),
        ess('SHIFT_DISCREPANCY_VALIDATED_BY_ADMIN', [I, P, M], 'PARTNER', 'A', 'EVENT_STATUS', [`${PE}?tab=caisse`], 'Écart de caisse validé par l’administration'),
    ];
}

function lot9quinquiesExpected(): ExpectedType[] {
    return [
        ess('ADMIN_REVIEW_SMS', [S], 'ADMIN', 'B', null, ['/admin/dashboard'], null),
        // avis phase 2 (2a, modification signalée) : + cloche et notification (B4)
        ess('ACCOUNT_LOGIN_FAILURES', [S, M, I, P], 'ANY', 'B', 'SECURITY', ['/forgot-password'], 'Essais de connexion échoués'), // A1 (AUTH-01)
        sync('ACCOUNT_ACTIVATION'), // A2 (AUTH-02) : lien d'activation d'un compte créé par un admin, journal seulement
        sync('OTP_ADMIN'), // A3 (AUTH-05) : code administrateur, journal seulement
        // avis phase 2 (2a, modification signalée) : + cloche et notification (B3)
        ess('EMAIL_ADDED', [S, M, I, P], 'ANY', 'B', 'SECURITY', ['/aide'], 'Adresse email ajoutée'), // C2 (AUTH-09)
        // Finition 1 (E-20) : avis à la partenaire, cloche, push et email, sans SMS (migration 20261115000002). Ajout signalé.
        ess('CONTROLLER_INVITATION_ACCEPTED', [I, P, M, S], 'PARTNER', 'B', 'CONTROLLER', ['/partner/team'], 'Invitation acceptée'),
        ess('CONTROLLER_INVITATION_DECLINED', [I, P, M, S], 'PARTNER', 'B', 'CONTROLLER', ['/partner/team'], 'Invitation refusée'),
        ess('CONTROLLER_INVITATION_EXPIRED', [I, P, M, S], 'PARTNER', 'B', 'CONTROLLER', ['/partner/team'], 'Invitation sans réponse'),
        // Correctifs de la contre-vérification (migration 20261115000014) : contrôleur devenu compte d'administration,
        // retiré de l'équipe ; cloche, push et email, sans SMS. Ajout signalé.
        ess('CONTROLLER_BECAME_ADMIN', [I, P, M, S], 'PARTNER', 'B', 'CONTROLLER', ['/partner/team'], 'Contrôleur retiré de votre équipe'),
        // Finition 3d (point 4a, migration 20261120000002) : espèces marquées rendues par un admin, avis à l'organisatrice
        // (cloche, push, email), reçu même fiche suspendue. Ajout signalé.
        ess('CASH_REFUND_MARKED_BY_ADMIN', [I, P, M, S], 'PARTNER', 'A', 'EVENT_STATUS', null, 'Espèces marquées rendues par l’administration'),
        // Finition 3d (point 3, migration 20261120000003) : alerte à chaque SUPERADMIN quand un compte devient SUPERADMIN. Ajout signalé.
        // avis phase 2 (2a, modification signalée) : + notification (B12)
        ess('SUPERADMIN_PROMOTED', [I, S, M, P], 'ADMIN', 'A', 'SECURITY', ['/admin/users'], 'Nouveau super-administrateur'),
        // Finition 3d (point 2, migrations 20261120000004 et …05) : code de secours utilisé, numéro d'un administrateur
        // remplacé (ancien et nouveau numéro), code au nouveau numéro. Ajout signalé.
        // avis phase 2 (2a, modification signalée) : + cloche et notification (B12)
        ess('ADMIN_BACKUP_CODE_USED', [S, M, I, P], 'ADMIN', 'A', 'SECURITY', ['/admin/securite'], 'Code de secours utilisé'),
        ess('ADMIN_PHONE_CHANGED', [S, M], 'ANY', 'A', null, ['/profile'], null),
        // avis phase 2 (2a, modification signalée) : + notification (B12)
        ess('ADMIN_PHONE_CONFIRMED', [I, S, M, P], 'ADMIN', 'A', 'SECURITY', ['/profile'], 'Numéro de téléphone changé'),
        sync('OTP_ADMIN_PHONE'),
        // Lot 12a (ajout signalé au rapport) : code de remise d'une commande, envoi immédiat (jamais dans la boîte d'envoi)
        sync('ORDER_HANDOVER_CODE'),
    ];
}

/** Lot 9 ter (B.7 T-B3, 9t.10) : ADMIN_EVENT_CHANGED rendu aussi avec les parties PRICE, CHANNELS et les deux ensemble. */
function adminChangeVariants(base: Data): Data[] {
    return [
        base,
        { ...base, changes: ['PRICE'], category: base.category ?? 'VIP', old_price: 10000, new_price: 15000 },
        { ...base, changes: ['CHANNELS'], category: base.category ?? 'VIP', sale_online: false, sale_counter: true },
        { ...base, changes: ['PRICE', 'CHANNELS'], category: base.category ?? 'VIP', old_price: 10000, new_price: 15000, sale_online: true, sale_counter: false },
    ];
}

const LOT9TER_TICKET_ID = '5d1f0c3e-8a2b-4c6d-9e0f-1a2b3c4d5e6f';

describe('Lot 9 ter : textes exacts des types nouveaux et des parties nouvelles (contrat 11.1, 11.2 N1 à N4, M1)', () => {
    test('TICKET_REFUNDED_HOLDER (N1, 9t.2) : in-app « Billet annulé », catégorie et titre en entier, lien /tickets ; SMS d\'un segment GSM-7 au pire cas', async () => {
        const e = await entry('TICKET_REFUNDED_HOLDER');
        const d = dataFrom(e.sample, { ...SHORT_EVENT, ticket_id: LOT9TER_TICKET_ID, category: 'VIP' });
        const r = e.inApp!(d);
        assert.equal(norm(r.title), 'Billet annulé');
        assert.match(norm(r.content), fixedText('Votre billet VIP pour « Gala Dakar » du {date} a été annulé. Le remboursement est versé à l\'acheteur d\'origine.'),
            `contenu in-app (N1) : « ${norm(r.content)} »`);
        assert.ok(norm(r.content).startsWith('Votre billet VIP pour « Gala Dakar » du '), `catégorie et titre en clair : « ${norm(r.content)} »`);
        assert.equal(e.link(d), `/tickets/${LOT9TER_TICKET_ID}`, 'lien N1 (finition 5 : le billet annulé lui-même ; modification signalée)');
        const worst = dataFrom(e.sample, { title: LONG_GSM_TEXT, category: 'Carré VVIP « Prestige » {[~]} € tribune d’honneur' });
        const text = e.sms!(worst, CTX);
        const m = measureSms(text);
        assert.deepEqual({ encoding: m.encoding, segments: m.segments }, { encoding: 'GSM7', segments: 1 }, `SMS au pire cas : ${m.length} septets — ${text}`);
        assert.ok(text.endsWith(' a été annulé. Le remboursement est versé à l\'acheteur d\'origine.'), `fin du SMS (consigne 0.2) : ${text}`);
    });

    test('ADMIN_EVENT_PUBLISHED et ADMIN_EVENT_WITHDRAWN (N2, N3, 9t.10) : titres, contenus exacts avec et sans société, lien de la fiche admin, aucun SMS', async () => {
        const pub = await entry('ADMIN_EVENT_PUBLISHED');
        const wd = await entry('ADMIN_EVENT_WITHDRAWN');
        const withCompany = { ...SHORT_EVENT, company: 'Sabar Events' };
        const rendered = (e: CatalogEntry, d: Data): { title: string; content: string } => {
            const r = e.inApp!(d);
            return { title: norm(r.title), content: norm(r.content) };
        };
        assert.deepEqual(rendered(pub, dataFrom(pub.sample, withCompany)), {
            title: 'Événement publié par l\'organisateur',
            content: '« Gala Dakar » de Sabar Events est publié par l\'organisateur : sa page publique est en ligne.',
        }, 'N2 avec société');
        assert.equal(rendered(pub, dataFrom(pub.sample, SHORT_EVENT, ['company'])).content,
            '« Gala Dakar » est publié par l\'organisateur : sa page publique est en ligne.', 'N2 sans société');
        assert.deepEqual(rendered(wd, dataFrom(wd.sample, withCompany)), {
            title: 'Soumission retirée par l\'organisateur',
            content: '« Gala Dakar » de Sabar Events est retiré de la validation par l\'organisateur : il n\'attend plus votre examen.',
        }, 'N3 avec société');
        assert.equal(rendered(wd, dataFrom(wd.sample, SHORT_EVENT, ['company'])).content,
            '« Gala Dakar » est retiré de la validation par l\'organisateur : il n\'attend plus votre examen.', 'N3 sans société');
        assert.equal(pub.link(dataFrom(pub.sample, withCompany)), `/admin/events/${EVENT_ID}`, 'lien N2');
        assert.equal(wd.link(dataFrom(wd.sample, withCompany)), `/admin/events/${EVENT_ID}`, 'lien N3');
        assert.equal(pub.sms, undefined, 'N2 : aucun SMS');
        assert.equal(wd.sms, undefined, 'N3 : aucun SMS');
    });

    test('SCAN_REFUSALS_ALERT (N4, 9t.18) : « {porte} : {n} refus en {m} minutes pour « {titre} ». » ; « minute » au singulier ; lien vers l\'onglet Entrées ; aucun SMS', async () => {
        const e = await entry('SCAN_REFUSALS_ALERT');
        const d = dataFrom(e.sample, { ...SHORT_EVENT, gate_name: 'Porte B', zone_name: 'Entrée générale', refused_count: 12, window_minutes: 5, threshold: 10 });
        const r = e.inApp!(d);
        assert.deepEqual({ title: norm(r.title), content: norm(r.content) }, {
            title: 'Refus en série à une porte',
            content: 'Porte B : 12 refus en 5 minutes pour « Gala Dakar ». Vérifiez la porte avec vos contrôleurs.',
        }, 'N4, 5 minutes');
        assert.equal(norm(e.inApp!(dataFrom(d, { window_minutes: 1 })).content),
            'Porte B : 12 refus en 1 minute pour « Gala Dakar ». Vérifiez la porte avec vos contrôleurs.', 'N4, 1 minute');
        assert.equal(e.link(d), `/partner/events/${EVENT_ID}?tab=entrees`, 'lien N4');
        // Finition 4 (décision du client du 19/11, modification signalée au rapport) : SMS ajouté (au plus un par porte et par 15 min)
        assert.equal(typeof e.sms, 'function', 'finition 4 : SMS de la porte');
    });

    test('ADMIN_EVENT_CHANGED (M1, 9t.10) : parties PRICE et CHANNELS, phrase finale inchangée', async () => {
        const e = await entry('ADMIN_EVENT_CHANGED');
        const base: Data = { ...SHORT_EVENT, company: 'Sabar Events', category: 'VIP' };
        const content = (over: Data): string => norm(e.inApp!(dataFrom(e.sample, { ...base, ...over }, ['old_title'])).content);
        const fcfa = (n: number): string => norm(formatFcfa(n));
        assert.equal(content({ changes: ['PRICE'], old_price: 10000, new_price: 15000 }),
            `« Gala Dakar » de Sabar Events : nouveau prix pour « VIP » (${fcfa(15000)} au lieu de ${fcfa(10000)}) après validation. Vérifiez la fiche.`, 'PRICE');
        const channels: Array<[boolean, boolean, string]> = [
            [true, true, 'en ligne et au guichet'], [true, false, 'en ligne seulement'], [false, true, 'au guichet seulement'], [false, false, 'aucune vente'], // lot UX-A : vente, pas canal
        ];
        for (const [online, counter, label] of channels) {
            assert.equal(content({ changes: ['CHANNELS'], sale_online: online, sale_counter: counter }),
                `« Gala Dakar » de Sabar Events : vente de « VIP » changée (${label}) après validation. Vérifiez la fiche.`, `CHANNELS ${online}/${counter}`);
        }
        assert.equal(content({ changes: ['PRICE', 'CHANNELS'], old_price: 10000, new_price: 15000, sale_online: true, sale_counter: false }),
            `« Gala Dakar » de Sabar Events : nouveau prix pour « VIP » (${fcfa(15000)} au lieu de ${fcfa(10000)}), vente de « VIP » changée (en ligne seulement) après validation. Vérifiez la fiche.`,
            'PRICE et CHANNELS : une alerte, deux parties');
    });
});

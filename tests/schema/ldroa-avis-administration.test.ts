/**
 * Lot « Droits admin — A », contre-vérification I-3 : chaque avis né d'une décision de l'administration la nomme
 * (« administration » ou « Event Village »), sur chaque canal : cloche, téléphone, e-mail et SMS. L'en-tête « Event Village : »
 * des SMS ne compte pas (tous les SMS le portent) ; chaque SMS tient en un segment GSM-7 au pire cas. Sans base.
 *
 * DECISIONS : toutes les décisions, une ligne par variante de texte. Un type nouveau dont le nom dit une décision doit y entrer,
 * ou dans AUTRES avec sa raison : le dernier test échoue sinon.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { NOTIFICATION_CATALOG } from '../../lib/notifications/catalog';
import { smsSegments } from '../../lib/notifications/sms-format';

type Data = Record<string, unknown>;
type Rendered = { title: string; content: string };
type Template = {
    channels: readonly string[]; sample: Data;
    inApp?: (d: Data, c: unknown) => Rendered; push?: (d: Data, c: unknown) => { title: string; body?: string; content?: string };
    email?: (d: Data, c: unknown) => { subject: string; html: string; text: string }; sms?: (d: Data, c: unknown) => string;
};
const CATALOG = NOTIFICATION_CATALOG as unknown as Record<string, Template>;
const CTX = { appUrl: 'https://app.eventvillage.sn', baseUrl: 'https://app.eventvillage.sn' };
const SMS_PREFIX = 'Event Village : ';
const NAMED = /administrat|Event Village/;
const LONG = 'Grande soirée « Ndëkk » – l’été à Saly : édition spéciale où ça va être très, très grand… vraiment très long';
const LONGEST = '2026-09-30T20:00:00.000Z';
const AMOUNTS = ['amount', 'total_amount', 'paid_amount', 'refund_amount', 'deposit_amount', 'partner_amount', 'kept_amount', 'balance_due', 'goods_total'];
/** Textes libres, au plus long : tout le reste est un code, un identifiant ou une heure. */
const FREE = ['title', 'reason', 'company', 'venue_name', 'hall_name', 'product_name', 'name', 'category', 'plan', 'campaign_title', 'public_notice', 'controller_name', 'comment'];

const DECISIONS: Array<[string, Data?]> = [
    // Événements
    ['EVENT_VALIDATED'], ['EVENT_REJECTED'], ['EVENT_SUSPENDED'], ['EVENT_REACTIVATED'], ['EVENT_REACTIVATED', { reason: undefined }],
    ['EVENT_SUSPENDED_HOLDER'], ['EVENT_REACTIVATED_HOLDER'], ['EVENT_CLOSED_BY_ADMIN'], ['EVENT_CLOSED_HOLDER'], ['EVENT_CANCELLED_BY_ADMIN'],
    ['EVENT_CANCELLED', { by: 'ADMIN', refund_mode: 'AUTO' }], ['EVENT_CANCELLED', { by: 'ADMIN', refund_mode: 'NONE' }],
    ['EVENT_CANCELLED', { by: 'ADMIN', refund_mode: 'NONE', recipient_kind: 'PHONE' }],
    ['CONTROLLER_EVENT_CANCELLED', { by: 'ADMIN' }],
    ['CONTROLLER_EVENT_STATUS', { status: 'SUSPENDU' }], ['CONTROLLER_EVENT_STATUS', { status: 'PUBLIE' }],
    // Billets
    ['TICKET_CANCELLED', { by: 'ADMIN', kind: 'INVITATION' }], ['TICKET_CANCELLED', { by: 'ADMIN', kind: 'FREE' }], ['TICKET_CANCELLED', { by: 'ADMIN', kind: 'CASH' }],
    ['TICKET_REFUNDED_HOLDER', { by: 'ADMIN' }], ['TRANSFER_REVOKED', { by: 'ADMIN' }], ['REFUND_REQUESTED', { by: 'ADMIN' }],
    ['TICKET_REFUNDED_BY_ADMIN'], ['CASH_REFUND_MARKED_BY_ADMIN'],
    // Partenaire et compte
    ['PARTNER_VALIDATED'], ['PARTNER_REJECTED', { can_resubmit: true }], ['PARTNER_REJECTED', { can_resubmit: false }], ['PARTNER_SUSPENDED'], ['PARTNER_REACTIVATED'],
    ['ACCOUNT_SUSPENDED'], ['ACCOUNT_REACTIVATED'], ['ACCOUNT_ANONYMIZATION_NOTICE'], ['ADMIN_PHONE_CHANGED'], ['CONTROLLER_BECAME_ADMIN'],
    ['REFERRAL_PROVIDER_VALIDATED'], ['SUBSCRIPTION_ACTIVATED', { by: 'ADMIN' }],
    ['PROMOTION_DECIDED', { status: 'APPROUVEE' }], ['PROMOTION_DECIDED', { status: 'REFUSEE' }], ['PROMOTION_DECIDED', { status: 'REFUSEE', reason: undefined }],
    ['CAMPAIGN_SUSPENDED_BY_ADMIN'], ['WITHDRAWAL_DECIDED_BY_ADMIN'], ['PARTICIPANTS_EXPORTED_BY_ADMIN'], ['REVIEW_HIDDEN_BY_ADMIN'],
    ['SHIFT_DISCREPANCY_VALIDATED_BY_ADMIN'], ['SHIFT_DISCREPANCY_VALIDATED', { by: 'ADMIN' }],
    // Salles, tables, produits, commandes
    ...['VALIDER', 'REFUSER', 'SUSPENDRE', 'REACTIVER'].flatMap((decision): Array<[string, Data]> => [
        ['HALL_VALIDATION_DECIDED', { decision }], ['VENUE_VALIDATION_DECIDED', { decision }]]),
    ['HALL_RESERVATION_CANCELLED', { origin: 'EVENT_VILLAGE' }], ['HALL_RESERVATION_CANCELLED_PRO', { origin: 'EVENT_VILLAGE' }],
    ['TABLE_RESERVATION_CANCELLED', { origin: 'EVENT_VILLAGE' }], ['TABLE_RESERVATION_CANCELLED_PRO', { origin: 'EVENT_VILLAGE' }],
    ['ORDER_CANCELLED', { origin: 'EVENT_VILLAGE' }], ['ORDER_CANCELLED_PRO', { origin: 'EVENT_VILLAGE' }],
    ['ORDER_CANCELLED', { origin: 'REGLEMENTE' }], ['ORDER_CANCELLED_PRO', { origin: 'REGLEMENTE' }],
    ['ORDER_COURIER_CANCELLED', { by: 'ADMIN' }], ['ORDER_COURIER_CANCELLED', { origin: 'REGLEMENTE' }],
    ['ORDER_ABSENCE_DECIDED', { refund_amount: 9_999_999 }], ['ORDER_ABSENCE_DECIDED', { refund_amount: 0 }],
    ['ORDER_ABSENCE_DECIDED_PRO'], ['ORDER_ABSENCE_DECIDED_PRO', { partner_amount: 0 }],
    ['ORDER_ISSUE_CLOSED'],
    ...['PRODUCT_REVIEW_DECIDED', 'PRODUCT_DECISION_SMS'].flatMap((type): Array<[string, Data]> => [
        [type, { decision: 'AUTORISE', partner_box: false }], [type, { decision: 'AUTORISE', partner_box: true }], [type, { decision: 'REFUSE' }]]),
    ['PRODUCT_REVIEW_DECIDED', { decision: 'A_VERIFIER' }],
];

/** Le nom dit une décision, mais l'administration n'en est pas l'auteur (ou l'avis ne part plus). */
const AUTRES: Record<string, string> = {
    WITHDRAWAL_REJECTED: 'refus de l’opérateur, nommé dans le texte',
    TRANSFER_CANCELLED: 'annulé par le propriétaire du billet, nommé dans le texte',
    EVENT_PUBLISHED_BY_ADMIN: 'ne part plus : publication retirée à l’administration (I1)',
    SHIFT_CLOSED_BY_OTHER: 'fermée par l’organisateur, nommé dans le texte (l’administration ne ferme pas de caisse)',
};

/** Le téléphone coupe le texte à 160 caractères : noms de 60 caractères au plus, comme la contre-vérification de la finition 4. */
const cut = (d: Data): Data => Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v === LONG ? LONG.slice(0, k === 'category' ? 12 : 60) : v]));

/** Données au plus long : textes libres, montants et dates ; les codes de la variante restent tels quels. */
function worst(sample: Data, over: Data): Data {
    const d: Data = { ...sample };
    for (const [k, v] of Object.entries(d)) {
        if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v)) d[k] = v.length > 10 ? LONGEST : '2026-12-30';
        else if (typeof v === 'string' && FREE.includes(k)) d[k] = LONG;
        else if (typeof v === 'number' && AMOUNTS.includes(k)) d[k] = 9_999_999;
    }
    return { ...d, ...over };
}

describe('I-3 : chaque décision de l’administration est nommée sur chaque canal', () => {
    for (const [type, over = {}] of DECISIONS) {
        test(`${type} ${JSON.stringify(over)}`, () => {
            const t = CATALOG[type];
            assert.ok(t, `${type} : au catalogue`);
            for (const [cas, data] of [['exemple', { ...t.sample, ...over }], ['pire cas', worst(t.sample, over)]] as Array<[string, Data]>) {
                if (t.channels.includes('IN_APP')) {
                    const r = t.inApp!(data, CTX);
                    assert.match(`${r.title} ${r.content}`, NAMED, `${type} ${cas}, cloche : « ${r.content} »`);
                }
                if (t.channels.includes('PUSH')) {
                    const r = t.push!(cut(data), CTX);
                    assert.match(JSON.stringify(r), NAMED, `${type} ${cas}, téléphone : ${JSON.stringify(r)}`);
                }
                if (t.channels.includes('EMAIL')) {
                    // Le corps de l'e-mail reprend la phrase de la cloche : l'en-tête et le pied de page nomment Event Village partout
                    const phrase = t.inApp!(data, CTX).content;
                    assert.match(phrase + t.inApp!(data, CTX).title, NAMED, `${type} ${cas}, e-mail`);
                    assert.ok(t.email!(data, CTX).text.replace(/\s+/g, ' ').includes(phrase.replace(/\s+/g, ' ').slice(0, 60)), `${type} ${cas} : l’e-mail reprend la phrase`);
                }
                if (t.channels.includes('SMS')) {
                    const sms = t.sms!(data, CTX);
                    assert.ok(sms.startsWith(SMS_PREFIX), `${type} : en-tête du SMS`);
                    assert.match(sms.slice(SMS_PREFIX.length).replace(/https?:\S+/g, ''), NAMED, `${type} ${cas}, SMS : « ${sms} »`);
                    const m = smsSegments(sms);
                    assert.ok(m.encoding === 'GSM7' && m.segments === 1, `${type} ${cas} : ${m.encoding} ${m.length} : « ${sms} »`);
                }
            }
        });
    }

    test('un type dont le nom dit une décision est dans la liste, ou écarté avec sa raison', () => {
        const listed = new Set(DECISIONS.map(([t]) => t));
        const named = Object.keys(CATALOG).filter((t) => !t.startsWith('ADMIN_')
            && /BY_ADMIN|DECIDED|DECISION|VALIDATED|(?<!UN)SUSPENDED|REACTIVATED|REVOKED|_REJECTED|_CANCELLED|_CLOSED_|ISSUE_CLOSED|HIDDEN/.test(t));
        const missing = named.filter((t) => !listed.has(t) && !(t in AUTRES));
        assert.deepEqual(missing, [], `à classer : ${missing.join(', ')}`);
        for (const t of Object.keys(AUTRES)) assert.ok(CATALOG[t] && !listed.has(t), `${t} : exception inutile`);
    });
});

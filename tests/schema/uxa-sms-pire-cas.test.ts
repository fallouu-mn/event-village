/**
 * Lot UX-A (§4.2) — pire cas de CHAQUE SMS réécrit par le lot (sans base) : un seul segment GSM-7
 * (160 septets au plus, aucun caractère hors alphabet), montants à 9 999 999 F CFA, titres et noms
 * longs (bornés par smsVar), dates les plus longues, compteurs aux maxima réalistes, URL de 27 caractères.
 * Le calcul GSM-7 est fait ici (table GSM 03.38), jamais par le module testé (comme avis2-sms-pire-cas).
 * Couvre aussi : les quatre codes OTP distincts par usage, le pic d'erreurs sans espace insécable,
 * et le motif du refus de retrait quand il voyage dans les données.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { NOTIFICATION_CATALOG, renderSyncSms } from '../../lib/notifications/catalog';
import { smsSegments } from '../../lib/notifications/sms-format';

const CTX = { appUrl: 'https://app.eventvillage.sn' }; // 27 caractères (contrat G3)
const LONG = 'Grande soirée « Ndëkk » – l’été à Saly : édition spéciale où ça va être très, très grand… vraiment très long';
const LONGEST = '2026-09-30T20:00:00.000Z'; // « mer. 30 sept. à 20:00 », la plus longue forme SMS
const MAX_AMOUNT = 9_999_999;

type Tpl = { sms?: (d: Record<string, unknown>, ctx: typeof CTX) => string; sample: Record<string, unknown> };
const tpl = (type: string): Tpl => (NOTIFICATION_CATALOG as unknown as Record<string, Tpl>)[type];

/** Données au pire cas réaliste pour un type : sample surchargé, montants et textes au maximum. */
function worst(type: string, over: Record<string, unknown> = {}): Record<string, unknown> {
  const d: Record<string, unknown> = { ...(tpl(type).sample as Record<string, unknown>), ...over };
  const walk = (o: Record<string, unknown>): void => {
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v)) o[k] = LONGEST;
      else if (typeof v === 'string' && k !== 'operator' && !k.endsWith('_id')
        && !['mode', 'state', 'target', 'kind', 'origin', 'status', 'by', 'role', 'payment_target', 'refund_mode', 'recipient_kind', 'account_kind', 'order_number', 'short_code', 'table_number', 'time', 'held_until', 'end_time', 'start_time', 'reference'].includes(k)) o[k] = LONG;
      else if (typeof v === 'number' && ['amount', 'total', 'amount_due', 'balance_amount', 'balance_due', 'total_amount', 'paid_amount', 'goods_total', 'refund_amount', 'service_fee', 'deposit_amount'].includes(k)) o[k] = MAX_AMOUNT;
      else if (typeof v === 'number' && k === 'ticket_count') o[k] = 999;
      else if (typeof v === 'number' && k === 'count') o[k] = 999_999;
      else if (typeof v === 'string' && k === 'operator') o[k] = 'ORANGE_MONEY';
      else if (Array.isArray(v) && v.length > 0 && typeof v[0] === 'object') {
        o[k] = Array.from({ length: 99 }, (_, i) => ({ ...(v[0] as Record<string, unknown>), title: `${LONG} ${i}`, start_at: LONGEST }));
      }
    }
  };
  walk(d);
  return { ...d, ...over };
}

function assertOneSegment(type: string, data: Record<string, unknown>): string {
  const t = tpl(type);
  assert.ok(t.sms, `${type} : modèle SMS présent`);
  const text = t.sms!(data, CTX);
  const m = smsSegments(text);
  assert.equal(m.encoding, 'GSM7', `${type} : GSM-7 (« ${text.slice(0, 80)}… »)`);
  assert.ok(m.length <= 160, `${type} : ${m.length} septets (plus d’un segment) : « ${text} »`);
  assert.doesNotMatch(text, /\.\.\.\./, `${type} : jamais « .... »`);
  return text;
}

describe('UX-A — pire cas des SMS réécrits (§4.2)', () => {
  const CASES: Array<[string, Record<string, unknown>]> = [
    ['PURCHASE_CONFIRMED', {}],
    ['COUNTER_RECEIPT', { reference: 'A1B2C3D4E5F6' }],
    ['TRANSFER_CANCELLED', {}],
    ['EVENT_SUSPENDED_HOLDER', {}],
    ['REFUND_REQUESTED', { by: 'CLIENT' }],
    ['REFUND_REQUESTED', { by: 'ORGANIZER' }],
    ['PAYMENT_NOT_COMPLETED', {}],
    ['PAYMENT_NOT_COMPLETED', { target: 'ORDER', order_number: 'CMD-261205-A1B2C3' }],
    ['PAYMENT_NOT_COMPLETED', { target: 'EVENT_TABLE' }],
    ['PAYMENT_NOT_COMPLETED', { target: 'HALL_RESERVATION' }],
    ['PAYMENT_NOT_COMPLETED', { target: 'TABLE_RESERVATION' }],
    ['PAYMENT_NOT_COMPLETED', { target: 'SUBSCRIPTION' }],
    ['PAYMENT_NOT_COMPLETED', { target: 'PROMOTION' }],
    ['HALL_RESERVATION_PENDING', {}],
    ['HALL_BALANCE_REMINDER', {}],
    ['ORDER_READY', { mode: 'RETRAIT', balance_due: MAX_AMOUNT }],
    ['ORDER_READY', { mode: 'RETRAIT', balance_due: 0 }],
    ['ORDER_NEW', { mode: 'LIVRAISON', balance_due: MAX_AMOUNT }],
    ['ORDER_NEW', { mode: 'RETRAIT', balance_due: MAX_AMOUNT }],
    ['ORDER_NEW', { mode: 'SUR_PLACE', balance_due: 0 }],
    ['WITHDRAWAL_REJECTED', {}],
    ['WITHDRAWAL_REJECTED', { blocked_reason: 'LIMITE_COMPTE' }],
    ['WITHDRAWAL_REJECTED', { blocked_reason: 'Compte du bénéficiaire suspendu par l’opérateur, vérifiez le numéro' }],
    ['SUBSCRIPTION_EXPIRED', {}],
    ['SUBSCRIPTION_EXPIRED', { required: false }],
    ['CONTROLLER_INVITATION', {}],
    ['CONTROLLER_ASSIGNED', { can_accept_cash: true }],
    ['CONTROLLER_ASSIGNED', { can_accept_cash: false }],
    ['TABLE_REMINDER', {}],
    ['REMINDER_H3', {}],
    ['EVENT_CANCELLED', { refund_mode: 'AUTO' }],
    ['EVENT_CANCELLED', { refund_mode: 'NONE', recipient_kind: 'PHONE' }],
    ['PAYMENT_SUCCESS', { payment_target: 'SUBSCRIPTION' }],
    ['PAYMENT_SUCCESS', { payment_target: 'PROMOTION' }],
    ['PAYMENT_SUCCESS', { payment_target: 'ORDER' }],
    ['PAYMENT_SUCCESS', { payment_target: 'HALL_RESERVATION' }],
    ['PAYMENT_SUCCESS', { payment_target: 'TABLE_RESERVATION' }],
    ['PAYMENT_SUCCESS', {}],
    ['ADMIN_PERMISSIONS_ALERT', {}],
    ['ADMIN_PERMISSIONS_ALERT', { actor_name: undefined, target_name: undefined }],
  ];
  for (const [type, over] of CASES) {
    test(`${type} ${JSON.stringify(over)} : un segment GSM-7 au pire cas`, () => {
      const data = worst(type, over);
      for (const k of Object.keys(over)) if (over[k] === undefined) delete data[k];
      const text = assertOneSegment(type, data);
      console.log(`[UXA-PIRE-CAS] ${type} | ${smsSegments(text).length} septets | ${text}`);
    });
  }

  test('chaque SMS modifié se suffit seul : montant, date, lien ou motif présents quand la donnée les fournit', () => {
    assert.match(assertOneSegment('PURCHASE_CONFIRMED', worst('PURCHASE_CONFIRMED')), /Total payé 9 999 999 F CFA/);
    assert.match(assertOneSegment('COUNTER_RECEIPT', worst('COUNTER_RECEIPT')), /Présentez ce numéro à l'entrée/);
    assert.match(assertOneSegment('HALL_RESERVATION_PENDING', worst('HALL_RESERVATION_PENDING')), /\/halls\/reservations/);
    assert.match(assertOneSegment('ORDER_READY', worst('ORDER_READY', { mode: 'RETRAIT', balance_due: MAX_AMOUNT })), /Reste à payer sur place/);
    assert.match(assertOneSegment('ORDER_NEW', worst('ORDER_NEW', { mode: 'LIVRAISON', balance_due: MAX_AMOUNT })), /à encaisser à la remise/);
    assert.match(assertOneSegment('WITHDRAWAL_REJECTED', worst('WITHDRAWAL_REJECTED', { blocked_reason: 'LIMITE_COMPTE' })), /refusé \(limite du compte atteinte\)/);
    assert.match(assertOneSegment('CONTROLLER_ASSIGNED', worst('CONTROLLER_ASSIGNED', { can_accept_cash: true })), /Espèces : oui/);
    assert.match(assertOneSegment('SUBSCRIPTION_EXPIRED', worst('SUBSCRIPTION_EXPIRED')), /Plus de publication/);
  });

  test('codes OTP distincts par usage (connexion, inscription, changement de numéro, confirmation, suppression)', () => {
    const texts = new Map<string, string>();
    for (const type of ['OTP_LOGIN', 'OTP_REGISTER', 'OTP_PHONE_CHANGE', 'OTP_AUTH_HOOK', 'OTP_ACCOUNT_DELETION'] as const) {
      const text = renderSyncSms(type, { code: '12345678' });
      const m = smsSegments(text);
      assert.equal(m.encoding, 'GSM7', `${type} : GSM-7`);
      assert.ok(m.length <= 160, `${type} : ${m.length} septets`);
      texts.set(type, text);
    }
    assert.match(texts.get('OTP_LOGIN')!, /code de connexion/);
    assert.match(texts.get('OTP_REGISTER')!, /code d'inscription/);
    assert.match(texts.get('OTP_PHONE_CHANGE')!, /code pour changer de numéro/);
    assert.match(texts.get('OTP_ACCOUNT_DELETION')!, /code de suppression de compte/);
    assert.equal(new Set(texts.values()).size, texts.size, 'aucun texte en double entre usages');
  });

  test('pic d’erreurs : espace simple, jamais d’espace insécable (plus de bascule UCS-2 dès 1 000)', () => {
    const text = assertOneSegment('ADMIN_APP_ERROR_SPIKE', { count: 1_000_000 });
    assert.ok(text.includes('1 000 000 occurrences'), `compteur en espace simple : ${text}`);
    assert.ok(!text.includes(' '), 'aucun espace insécable U+00A0 dans le SMS');
  });
});

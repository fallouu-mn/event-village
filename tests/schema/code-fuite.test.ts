/**
 * Lot « Next 16 » (complément, run 962 de main) — contrôle exact d'une fuite du code de retrait dans une réponse JSON
 * (tests/helpers/code-fuite.ts), qui remplace `JSON.stringify(body).includes(code)` dans tests/parcours/l12a-commandes.
 *
 * Deux preuves :
 *  1. le contrôle ÉCHOUE toujours si la réponse rend le code, sous toutes les formes qu'une route pourrait employer
 *     (champ texte, champ imbriqué, tableau, message « Donnez le code 1234 au comptoir. », nombre sous un nom de code,
 *     clé d'objet), et pour TOUS les codes de 0000 à 9999 ;
 *  2. il ne voit plus de fuite là où l'ancien en voyait à tort : les 4 chiffres pris dans une date, une heure, un
 *     identifiant, un numéro de commande ou un montant (réponse réelle du run 962 : dates du suivi de la commande).
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { codeLeaks } from '../helpers/code-fuite';

/** Réponse de GET /api/orders/[id] de la même forme que celle du run 962 (dates, montants, identifiants, suivi). */
const vue = (stamp: string) => ({
    order: {
        id: '5f003f37-2026-4214-8459-0a1b2c3d4e5f',
        order_number: 'CMD-2026-1459',
        order_state: 'REMISE',
        total: 6_000,
        delivery_fee: 1_000,
        created_at: `${stamp}T02:14:59.123Z`,
        timeline: [
            { label: 'Reçue', at: `${stamp}T02:14:59.123Z` },
            { label: 'Acceptée', at: `${stamp}T02:15:01.000+00:00` },
            { label: 'Livrée', at: `${stamp}T02:16:20Z` },
        ],
        message: 'Commande remise le 01/12/2026 à 02:16.',
        etag: 'W/"1764555299123"',
    },
});

describe('code-fuite : contrôle exact du code de retrait dans une réponse', () => {
    test('les 4 chiffres d’une date, d’une heure, d’un identifiant, d’un numéro ou d’un montant ne sont pas une fuite', () => {
        const body = vue('2026-12-01');
        // Chaque code ci-dessous est dans le JSON (l'ancien contrôle échouait), aucun n'est rendu par la route
        for (const code of ['2026', '1459', '4214', '8459', '6000', '1000', '1764', '5299']) {
            assert.equal(JSON.stringify(body).includes(code), true, `ancien contrôle : ${code} trouvé à tort`);
            assert.deepEqual(codeLeaks(body, code), [], `nouveau contrôle : ${code} n'est rendu nulle part`);
        }
    });

    test('le contrôle échoue si la route rend le code, sous toutes ses formes, pour les 10 000 codes', () => {
        for (let i = 0; i <= 9_999; i += 1) {
            const code = String(i).padStart(4, '0');
            const base = vue('2026-12-01');
            const formes: Array<[string, unknown, string]> = [
                ['champ texte', { ...base, code }, '$.code'],
                ['champ imbriqué', { order: { ...base.order, handover_code: code } }, '$.order.handover_code'],
                ['blancs de bord', { order: { ...base.order, code: ` ${code}\n` } }, '$.order.code'],
                ['tableau', { order: { ...base.order, codes: ['0000-x', code] } }, '$.order.codes[1]'],
                ['message', { order: { ...base.order, message: `Donnez le code ${code} au comptoir.` } }, '$.order.message'],
                ['message entre guillemets', { note: `Votre code : « ${code} »` }, '$.note'],
                ['message entre parenthèses', { note: `code (${code}), à personne d'autre` }, '$.note'],
                ['étape du suivi', { order: { ...base.order, timeline: [...base.order.timeline, { label: `Code ${code}`, at: null }] } }, '$.order.timeline[3].label'],
                ['nombre sous un nom de code', { order: { ...base.order, codeRetrait: Number(code) } }, '$.order.codeRetrait'],
                ['clé d’objet', { codes: { [code]: true } }, `$.codes{clé ${code}}`],
            ];
            for (const [forme, body, chemin] of formes) {
                const leaks = codeLeaks(body, code);
                if (!leaks.includes(chemin)) assert.fail(`${forme}, code ${code} : fuite non vue (${JSON.stringify(leaks)})`);
            }
        }
    });

    test('un code mal formé est refusé (le contrôle ne passe jamais au vert faute de code)', () => {
        for (const bad of ['', '123', '12345', 'abcd', ' 1234']) assert.throws(() => codeLeaks({}, bad), /code à 4 chiffres attendu/);
    });
});

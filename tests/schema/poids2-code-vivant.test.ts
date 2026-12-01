/**
 * Lot « poids 2 », cause des rouges du run 930 (fumée, étape 5 ; tentative 2 de la recherche, runs 946 et 947) : la liste
 * de Mes billets arrive avec la page, avant l'annonce de la session (faite après l'affichage). Le cycle du code dynamique
 * de la carte dépendait du jeton et du compte : l'annonce le relançait et abandonnait la demande déjà partie (réponse
 * jamais lue). Jeton et compte sont lus au moment de chaque demande ; le cycle ne dépend plus de la session.
 * Le comportement réel est prouvé par l'e2e terrain n° 17 (annonce pendant la demande : une seule demande, réponse lue).
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const src = fs.readFileSync(path.join(process.cwd(), 'components/tickets/TicketCard.tsx'), 'utf8').replace(/\r\n/g, '\n');
const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\'"`])\/\/.*$/gm, '$1');

describe('code dynamique de la carte : jamais relancé par l’arrivée de la session', () => {
    const start = code.indexOf('const loadLiveCode = async () => {');
    const end = code.indexOf('}, [id, showCode, isTransferLocked, started]);', start);

    test('dépendances du cycle sans jeton ni compte', () => {
        assert.ok(start > 0, 'cycle du code dynamique trouvé');
        assert.ok(end > start, 'dépendances du cycle : id, showCode, isTransferLocked, started (ni accessToken ni userId)');
        assert.doesNotMatch(code, /\[id, showCode, isTransferLocked, accessToken, userId, started\]/);
    });

    test('jeton et compte lus au moment de chaque demande (références)', () => {
        assert.match(code, /const accessTokenRef = useRef\(accessToken\);\s*accessTokenRef\.current = accessToken;/);
        assert.match(code, /const userIdRef = useRef\(userId\);\s*userIdRef\.current = userId;/);
        const cycle = code.slice(start, end);
        assert.match(cycle, /const token = accessTokenRef\.current;/);
        assert.match(cycle, /const owner = userIdRef\.current;/);
        assert.doesNotMatch(cycle, /\baccessToken\b|\buserId\b/, 'aucune valeur de la session figée dans le cycle');
    });
});

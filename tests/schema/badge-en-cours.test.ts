/**
 * Correctif « badge En cours » (docs/badge-en-cours-rapport.md).
 *  - La règle (lib/events/live-status.ts) : en cours du début (compris) à la fin retenue (exclue), heure de Dakar = UTC ; les
 *    autres textes « En cours » d'un événement (compte à rebours, Mes billets, accueil) disent la même chose au même instant.
 *  - L'affichage : le badge rendu masqué (`hidden`) l'est vraiment. Cause du défaut : `inline-flex` passe après
 *    `[hidden] { display: none }` de Tailwind, à égalité de priorité ; l'attribut ne cachait plus rien.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import ts from 'typescript';
import { isLiveAt, liveWindow, liveWindowFromIso, type EventTimes } from '../../lib/events/live-status';
import { isLiveAtMs } from '../../lib/events/catalog-home';
import { cardCountdown, eventCountdown } from '../../lib/events/countdown';
import { countdownLabel } from '../../components/tickets/wallet';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');

const SOIREE: EventTimes = { start_date: '2026-12-19', start_time: '20:00:00', end_date: '2026-12-19', end_time: '23:00:00' };
const SANS_FIN: EventTimes = { start_date: '2026-12-19', start_time: '22:00:00', end_date: null, end_time: null };
const FIN_SANS_HEURE: EventTimes = { start_date: '2026-12-19', start_time: '10:00:00', end_date: '2026-12-19', end_time: null };
const FESTIVAL: EventTimes = { start_date: '2026-12-18', start_time: '16:00:00', end_date: '2026-12-20', end_time: '23:30:00' };

/** [cas, événement, heure de Dakar, en cours ?] */
const CAS: ReadonlyArray<readonly [string, EventTimes, string, boolean]> = [
    ['à venir : le samedi suivant', SOIREE, '2026-12-17T12:00:00Z', false],
    ['à venir : le jour même, l’après-midi', SOIREE, '2026-12-19T14:00:00Z', false],
    ['juste avant le début', SOIREE, '2026-12-19T19:59:59.999Z', false],
    ['au début exact', SOIREE, '2026-12-19T20:00:00.000Z', true],
    ['juste après le début', SOIREE, '2026-12-19T20:00:00.001Z', true],
    ['en cours', SOIREE, '2026-12-19T21:30:00Z', true],
    ['juste avant la fin', SOIREE, '2026-12-19T22:59:59.999Z', true],
    ['à la fin exacte', SOIREE, '2026-12-19T23:00:00.000Z', false],
    ['terminé', SOIREE, '2026-12-20T12:00:00Z', false],
    ['sans fin : juste avant le début', SANS_FIN, '2026-12-19T21:59:59Z', false],
    ['sans fin : après minuit, moins de 6 h après le début', SANS_FIN, '2026-12-20T03:59:59Z', true],
    ['sans fin : 6 h après le début', SANS_FIN, '2026-12-20T04:00:00Z', false],
    ['date de fin sans heure : le soir même', FIN_SANS_HEURE, '2026-12-19T23:58:59Z', true],
    ['date de fin sans heure : 23:59', FIN_SANS_HEURE, '2026-12-19T23:59:00Z', false],
    ['plusieurs jours : la veille', FESTIVAL, '2026-12-17T20:00:00Z', false],
    ['plusieurs jours : premier soir', FESTIVAL, '2026-12-18T20:00:00Z', true],
    ['plusieurs jours : la nuit entre deux jours', FESTIVAL, '2026-12-19T05:00:00Z', true],
    ['plusieurs jours : dernier soir', FESTIVAL, '2026-12-20T23:29:59Z', true],
    ['plusieurs jours : après la fin', FESTIVAL, '2026-12-20T23:30:00Z', false],
];

describe('règle « En cours » : du début à la fin retenue, heure de Dakar', () => {
    for (const [cas, evt, quand, attendu] of CAS) {
        test(`${cas} → ${attendu ? 'en cours' : 'pas en cours'}`, () => {
            const now = new Date(quand);
            const fenetre = liveWindow(evt);
            assert.ok(fenetre);
            assert.equal(isLiveAt(fenetre, now), attendu);
            // Mêmes instants servis par le catalogue, et mêmes réponses partout où « En cours » s'écrit
            const startsAt = fenetre.startsAt.toISOString();
            const endsAt = fenetre.endsAt.toISOString();
            assert.equal(isLiveAt(liveWindowFromIso(startsAt, endsAt), now), attendu, 'carte et fiche');
            assert.equal(isLiveAtMs({ startsAt, endsAt }, now.getTime()), attendu, 'accueil');
            assert.equal(eventCountdown(now.getTime(), startsAt, endsAt).kind === 'live', attendu, 'compte à rebours de la fiche');
            assert.equal(cardCountdown(now.getTime(), startsAt, endsAt).kind === 'live', attendu, 'compte à rebours de la carte');
            assert.equal(countdownLabel(startsAt, endsAt, now.getTime()) === 'En cours', attendu, 'Mes billets');
        });
    }
});

const MASQUE = '[&[hidden]]:hidden';
const AFFICHAGE = new Set(['block', 'inline-block', 'inline', 'flex', 'inline-flex', 'grid', 'inline-grid', 'table', 'contents', 'flow-root']);

/** Éléments JSX d'un fichier : attribut `hidden` et mots écrits dans leur className. */
function elementsMasques(rel: string): Array<{ ligne: number; mots: string[] }> {
    const source = ts.createSourceFile(rel, read(rel), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const out: Array<{ ligne: number; mots: string[] }> = [];
    const visite = (n: ts.Node): void => {
        if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
            const attrs = n.attributes.properties.filter(ts.isJsxAttribute);
            if (attrs.some((a) => a.name.getText(source) === 'hidden')) {
                const mots: string[] = [];
                const lire = (x: ts.Node): void => {
                    if (ts.isStringLiteralLike(x)) mots.push(...x.text.split(/\s+/));
                    ts.forEachChild(x, lire);
                };
                attrs.filter((a) => a.name.getText(source) === 'className').forEach((a) => { if (a.initializer) lire(a.initializer); });
                out.push({ ligne: source.getLineAndCharacterOfPosition(n.getStart(source)).line + 1, mots });
            }
        }
        ts.forEachChild(n, visite);
    };
    visite(source);
    return out;
}

function fichiersTsx(dir: string): string[] {
    return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
        const rel = `${dir}/${e.name}`;
        return e.isDirectory() ? fichiersTsx(rel) : e.name.endsWith('.tsx') ? [rel] : [];
    });
}

describe('badge masqué vraiment masqué', () => {
    test('CSS produit : la classe de garde l’emporte sur `inline-flex` quand l’attribut `hidden` est là', async () => {
        const { root } = await postcss([tailwindcss({ content: [{ raw: `<small hidden class="inline-flex ${MASQUE}">` }] })])
            .process('@tailwind base;@tailwind utilities;', { from: undefined });
        const regles: string[] = [];
        (root as postcss.Root).walkDecls('display', (d) => {
            const selecteur = (d.parent as postcss.Rule).selector;
            if (/\[hidden\]/.test(selecteur) || selecteur === '.inline-flex') regles.push(`${selecteur} → ${d.value}`);
        });
        // L'ordre du défaut (`.inline-flex` après la règle de base, même priorité), puis la garde, plus précise (classe + attribut)
        assert.deepEqual(regles, [
            '[hidden]:where(:not([hidden="until-found"])) → none',
            '.inline-flex → inline-flex',
            '.\\[\\&\\[hidden\\]\\]\\:hidden[hidden] → none',
        ]);
    });

    test('app/ et components/ : tout élément `hidden` qui porte une classe d’affichage porte aussi la garde', () => {
        const fautes: string[] = [];
        let vus = 0;
        for (const rel of [...fichiersTsx('app'), ...fichiersTsx('components')]) {
            for (const { ligne, mots } of elementsMasques(rel)) {
                vus += 1;
                if (mots.some((m) => AFFICHAGE.has(m)) && !mots.includes(MASQUE)) fautes.push(`${rel}:${ligne}`);
            }
        }
        assert.ok(vus >= 5, `éléments masqués relevés : ${vus}`);
        assert.deepEqual(fautes, []);
        assert.ok(elementsMasques('components/events/EventCard.tsx').some((e) => e.mots.includes('inline-flex') && e.mots.includes(MASQUE)), 'badge de la carte');
    });

    test('chaque page qui montre des cartes porte l’îlot qui affiche et retire le badge', () => {
        for (const rel of ['app/page.tsx', 'app/explore/ExploreView.tsx', 'app/profile/favoris/page.tsx', 'app/p/[nom]/page.tsx']) {
            assert.match(read(rel), /<CardLiveBadges \/>/, rel);
        }
    });

    test('Mes favoris : un événement suspendu, annulé ou terminé n’a ni « En cours », ni compte à rebours, ni « Dernières places »', () => {
        const page = read('app/profile/favoris/page.tsx');
        assert.match(page, /endsAt=\{evt\.status === 'PUBLIE' \? evt\.endsAt : null\}/);
        assert.match(page, /stock=\{evt\.status === 'PUBLIE' \? evt\.stock : null\}/);
    });
});

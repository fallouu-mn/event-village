/**
 * Lot « poids 2 » — modules en double entre le layout et les pages (next.config.mjs, groupe evCommun → ui-base).
 *
 * Next construit le layout racine et chaque page comme des entrées séparées ; webpack ne met en commun un groupe de modules
 * qu'au-dessus de 20 000 octets. Les petits modules importés à la fois par le layout et par une page étaient recopiés dans
 * le morceau de la page (run 853 : 1 913 à 3 367 octets gzip par route). La règle les range dans ui-base (chargé par toutes
 * les pages). Vérifie, sur un faux graphe des morceaux, que seuls ces modules sont concernés : code de l'application,
 * lucide-react et clsx, présents dans l'entrée app/layout ET dans une autre entrée ; jamais React ni Next, jamais un module
 * des seuls morceaux chargés plus tard.
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();

type Group = { name: string | null; isInitial(): boolean };
type Chunk = { groupsIterable: Group[] };
const entry = (name: string): Group => ({ name, isInitial: () => true });
const lazy = (name: string | null = null): Group => ({ name, isInitial: () => false });

function graph(chunksOf: Record<string, Chunk[]>) {
    return { getModuleChunksIterable: (m: { nameForCondition(): string }) => chunksOf[m.nameForCondition()] ?? [] };
}
const mod = (resource: string) => ({ nameForCondition: () => resource });

describe('lot « poids 2 » — modules partagés avec le layout dans ui-base', () => {
    test('next.config.mjs : groupe evCommun nommé ui-base, imposé, sous ui-base (priorité 44 < 45)', () => {
        const conf = fs.readFileSync(path.join(ROOT, 'next.config.mjs'), 'utf8').replace(/\r\n/g, '\n');
        assert.match(conf, /evCommun: \{\n\s+name: 'ui-base',\n\s+chunks: 'all',\n\s+enforce: true,\n\s+priority: 44,\n\s+test: \(module, \{ chunkGraph \}\) => sharedWithLayout\(module, chunkGraph\),/);
        assert.match(conf, /evUiBase: \{\n\s+name: 'ui-base',[\s\S]*?priority: 45,/);
    });

    test('sharedWithLayout : seulement layout ET autre entrée, seulement l’application, lucide-react et clsx', async () => {
        process.env.NEXT_PUBLIC_SUPABASE_URL ||= 'http://127.0.0.1:54321';
        const { sharedWithLayout, sharedSource } = await import(pathToFileURL(path.join(ROOT, 'next.config.mjs')).href) as {
            sharedWithLayout(m: unknown, g: unknown): boolean; sharedSource(r: string): boolean;
        };
        const layout = { groupsIterable: [entry('app/layout')] };
        const page = { groupsIterable: [entry('app/events/[id]/page')] };
        const later = { groupsIterable: [lazy()] };
        const both = { groupsIterable: [entry('app/layout'), entry('app/tickets/page')] }; // morceau déjà commun
        const R = '/w';
        const g = graph({
            [`${R}/components/ui/Toast.tsx`]: [layout, page],
            [`${R}/components/ui/Modal.tsx`]: [page, later],
            [`${R}/lib/ui/warm-when-idle.ts`]: [layout, later],
            [`${R}/node_modules/lucide-react/dist/esm/Icon.js`]: [layout, page],
            [`${R}/node_modules/clsx/dist/clsx.mjs`]: [both],
            [`${R}/node_modules/next/dist/client/components/layout-router.js`]: [layout, page],
            [`${R}/node_modules/next/dist/compiled/react-dom/cjs/react-dom-client.production.js`]: [layout, page],
            [`${R}/node_modules/@supabase/auth-js/dist/module/GoTrueClient.js`]: [layout, page],
            [`${R}/app/globals.css`]: [layout, page],
        });
        const cases: Array<[string, boolean, string]> = [
            ['components/ui/Toast.tsx', true, 'layout + page : rangé dans ui-base'],
            ['components/ui/Modal.tsx', false, 'page + morceau différé : pas dans le code commun'],
            ['lib/ui/warm-when-idle.ts', false, 'layout + morceau différé seulement : rien à dédoubler au premier chargement'],
            ['node_modules/lucide-react/dist/esm/Icon.js', true, 'cœur de lucide-react'],
            ['node_modules/clsx/dist/clsx.mjs', true, 'clsx dans un morceau des deux entrées'],
            ['node_modules/next/dist/client/components/layout-router.js', false, 'Next garde ses morceaux'],
            ['node_modules/next/dist/compiled/react-dom/cjs/react-dom-client.production.js', false, 'React garde son morceau'],
            ['node_modules/@supabase/auth-js/dist/module/GoTrueClient.js', false, 'autre paquet'],
            ['app/globals.css', false, 'feuille de style'],
        ];
        for (const [rel, want, why] of cases) assert.equal(sharedWithLayout(mod(`${R}/${rel}`), g), want, `${rel} : ${why}`);
        assert.equal(sharedSource(['C:', 'w', 'components', 'ui', 'Toast.tsx'].join('\\')), true, 'chemin Windows (next dev local)');
        assert.equal(sharedWithLayout({ nameForCondition: () => null }, g), false, 'module sans fichier');
    });
});

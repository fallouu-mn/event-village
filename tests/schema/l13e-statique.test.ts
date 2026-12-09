/**
 * Lot 13e — contrôles sans base : liens vidéo, nom court, vignette vidéo chargée au toucher seulement, lecture publique
 * en liste blanche (vie privée), chemins publics, lecteurs vidéo autorisés, budget de /p/[nom], sélecteur d'activité
 * chargé à la demande, migrations rejouables (aucun BEGIN/COMMIT, CREATE … IF NOT EXISTS, CREATE OR REPLACE).
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseVideoLink, videoEmbedUrl, VIDEO_FRAME_ORIGINS } from '../../lib/partner-page/video';
import { isReservedSlug, slugFromText, slugProblem } from '../../lib/partner-page/slug';
import { spacesOfActivities, spaceLabel } from '../../lib/partner/activity-spaces';

const ROOT = process.cwd();
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const MIGRATIONS = ['20270215000001_l13e_page_publique_schema.sql', '20270215000002_l13e_page_publique_fonctions.sql', '20270215000003_l13e_compte_activites.sql']
    .map((f) => `supabase/migrations/${f}`);

describe('liens vidéo', () => {
    test('YouTube, TikTok, Instagram, Facebook reconnus ; lecteur YouTube sans cookie', () => {
        const yt = parseVideoLink('https://youtu.be/dQw4w9WgXcQ?t=3');
        assert.deepEqual([yt?.provider, yt?.ref], ['YOUTUBE', 'dQw4w9WgXcQ']);
        assert.equal(parseVideoLink('https://www.youtube.com/watch?v=dQw4w9WgXcQ')?.ref, 'dQw4w9WgXcQ');
        assert.equal(parseVideoLink('https://www.youtube.com/shorts/dQw4w9WgXcQ')?.ref, 'dQw4w9WgXcQ');
        assert.equal(parseVideoLink('https://www.tiktok.com/@chez.awa/video/7312345678901234567')?.provider, 'TIKTOK');
        assert.equal(parseVideoLink('https://www.instagram.com/reel/C1a2B3c4D5e/')?.provider, 'INSTAGRAM');
        assert.equal(parseVideoLink('https://www.facebook.com/chezawa/videos/123456789012345/')?.provider, 'FACEBOOK');
        assert.match(videoEmbedUrl(yt!) ?? '', /^https:\/\/www\.youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/);
    });
    test('refusés : http, autre site, adresse piégée', () => {
        for (const bad of ['http://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://vimeo.com/123456', 'https://youtube.com.evil.example/watch?v=dQw4w9WgXcQ',
            'javascript:alert(1)', 'https://www.youtube.com/watch?v=<script>', '']) {
            assert.equal(parseVideoLink(bad), null, `« ${bad} » refusé`);
        }
    });
    test('lecteurs autorisés par la politique de sécurité : exactement les hôtes des lecteurs', () => {
        const cfg = read('next.config.mjs');
        const line = /"frame-src ([^"]+)"/.exec(cfg);
        assert.ok(line, 'frame-src absente de next.config.mjs');
        assert.deepEqual(line![1].split(' ').sort(), [...VIDEO_FRAME_ORIGINS].sort());
        for (const origin of VIDEO_FRAME_ORIGINS) {
            for (const v of [parseVideoLink('https://youtu.be/dQw4w9WgXcQ'), parseVideoLink('https://www.tiktok.com/@a/video/7312345678901234567'),
                parseVideoLink('https://www.instagram.com/p/C1a2B3c4D5e/'), parseVideoLink('https://www.facebook.com/a/videos/123456789012345/')]) {
                const url = videoEmbedUrl(v!);
                assert.ok(url && VIDEO_FRAME_ORIGINS.some((o) => url.startsWith(`${o}/`)), `${url} : hôte autorisé`);
            }
            assert.match(origin, /^https:\/\//);
        }
    });
});

describe('vidéo chargée seulement au toucher', () => {
    test('VideoTile : aucun cadre, aucune image du site de la vidéo avant le toucher', () => {
        const src = read('components/partner-page/VideoTile.tsx');
        assert.match(src, /useState\(false\)/, 'état « lecture » faux au départ');
        assert.match(src, /\{playing && embed \? \(\s*<iframe/, 'le cadre n’existe que pendant la lecture');
        assert.equal((src.match(/<iframe/g) ?? []).length, 1, 'un seul cadre');
        assert.ok(!/<img|<Image|img\.youtube|ytimg|thumbnail/i.test(src), 'aucune vignette chargée chez le site de la vidéo');
    });
});

describe('nom court', () => {
    test('forme, mots réservés et « Event Village » sous toutes ses formes', () => {
        assert.equal(slugFromText('Chez Awa & Fils'), 'chez-awa-fils');
        assert.equal(slugFromText('Pâtisserie Ndèye'), 'patisserie-ndeye');
        assert.equal(slugFromText('chez-', true), 'chez-', 'tiret gardé pendant la frappe');
        for (const reserved of ['event-village', 'eventvillage', 'event-village-dakar', 'les-events-villages', 'admin', 'support']) {
            assert.ok(isReservedSlug(reserved) || slugProblem(reserved) !== null, `« ${reserved} » refusé`);
        }
        assert.equal(slugProblem('ok'), slugProblem('ok'), 'stable');
        assert.notEqual(slugProblem('a'), null, 'trop court');
        assert.notEqual(slugProblem('-awa'), null, 'tiret au début');
        assert.notEqual(slugProblem('awa--fils'), null, 'double tiret');
        assert.equal(slugProblem('chez-awa'), null);
    });
});

describe('vie privée de la page publique', () => {
    test('le serveur ne lit la fiche que par public.partner_public_page (liste blanche)', () => {
        const src = read('lib/partner-page/public-page.server.ts');
        assert.ok(!/from\('partners'\)/.test(src), 'aucune lecture directe de la table partners');
        assert.match(src, /rpc\('partner_public_page'/);
    });
    test('partner_public_page ne rend ni numéro, ni e-mail, ni adresse de l’inscription', () => {
        const sql = read(MIGRATIONS[1]);
        const body = /CREATE OR REPLACE FUNCTION public\.partner_public_page[\s\S]*?\$\$;/.exec(sql)?.[0] ?? '';
        assert.ok(body.length > 0, 'fonction trouvée');
        for (const col of ["'phone'", "'email'", "'address'", 'pa.phone', 'pa.email', 'pa.address', 'company_name', "'user_id'"]) {
            assert.ok(!body.includes(col), `${col} absent de la page publique`);
        }
        assert.match(body, /status::text\s*(=|<>)\s*'VALIDE'|status::text = 'VALIDE'/, 'fiche validée seulement');
    });
    test('avis et légendes : modération qui refuse tout numéro ou e-mail', () => {
        assert.match(read('app/api/reviews/[ticketId]/route.ts'), /checkPublicTexts\(\[body\.comment\], \{ phones: \[\], emails: \[\] \}\)/);
        assert.match(read('lib/partner-page/server.ts'), /moderateAll|moderationRules/);
    });
});

describe('accès', () => {
    test('page publique et recherche ouvertes sans connexion ; « Ma page publique » et les avis demandent une session', () => {
        const mw = read('middleware.ts');
        assert.match(mw, /pathname\.startsWith\('\/p\/'\)/);
        assert.match(mw, /'\/explore\/prestataires'/);
        assert.ok(!/startsWith\('\/avis/.test(mw) && !/startsWith\('\/pro/.test(mw), '/avis et /pro restent privés');
    });
    test('fiche suspendue : écriture de la page refusée ; fiche en attente : page et activités fermées (règle A9)', () => {
        const guard = read('lib/auth/partner-fiche-guard.ts');
        assert.match(guard, /path === '\/api\/partner\/page' \|\| path\.startsWith\('\/api\/partner\/page\/'\)/);
        const pending = guard.slice(guard.indexOf('const READ_PENDING'), guard.indexOf('const READ_REJECTED'));
        assert.ok(pending.length > 0 && !/\/api\/partner\/(page|overview)/.test(pending), 'aucune route du lot ouverte à une fiche en attente');
    });
    test('404 de la page : garde dans la mise en page (notFound, redirection permanente de l’ancien nom)', () => {
        const layout = read('app/p/[nom]/layout.tsx');
        assert.match(layout, /notFound\(\)/);
        assert.match(layout, /permanentRedirect\(`\/p\/\$\{read\.slug\}`\)/);
    });
});

describe('poids', () => {
    test('/p/[nom] budgétée, au plus le budget de la fiche d’un événement ; budgets existants inchangés', () => {
        const budgets = JSON.parse(read('scripts/js-budget.json')) as Record<string, number>;
        assert.ok(Number.isInteger(budgets['/p/[nom]']), 'budget de /p/[nom]');
        assert.ok(budgets['/p/[nom]'] <= budgets['/events/[id]'], `${budgets['/p/[nom]']} ≤ ${budgets['/events/[id]']}`);
        assert.deepEqual(
            { '/': budgets['/'], '/events/[id]': budgets['/events/[id]'], '/tickets': budgets['/tickets'], '/controller/scanner': budgets['/controller/scanner'], '/billet/hors-ligne': budgets['/billet/hors-ligne'], '/explore': budgets['/explore'] },
            { '/': 192591, '/events/[id]': 200991, '/tickets': 216327, '/controller/scanner': 200702, '/billet/hors-ligne': 190972, '/explore': 203000 },
            'aucun budget existant relevé',
        );
        assert.match(read('scripts/js-budget.mjs'), /\['\/p\/\[nom\]', '\/p\/\[nom\]\/page', true\]/);
    });
    test('sélecteur d’activité chargé à la demande (rien de plus sur les pages des clients)', () => {
        const layout = read('components/layout/AppLayout.tsx');
        assert.ok(!/^import .*ActivitySwitcher/m.test(layout), 'aucun import direct');
        assert.match(layout, /lazyPart\(\(\) => import\('\.\/ActivitySwitcher'\)/);
    });
});

describe('activités et espaces', () => {
    test('espaces tirés des activités, toujours au moins la billetterie', () => {
        assert.deepEqual(spacesOfActivities([]), ['EVENEMENTS']);
        assert.deepEqual(spacesOfActivities(['TRAITEUR', 'SALLE']), ['SALLES', 'RESTAURANT']);
        assert.deepEqual(spacesOfActivities(['RESTAURANT', 'ORGANISATEUR', 'INCONNUE']), ['EVENEMENTS', 'RESTAURANT']);
        assert.equal(spaceLabel('RESTAURANT', ['TRAITEUR']), 'Commerce');
        assert.equal(spaceLabel('RESTAURANT', ['RESTAURANT', 'PATISSERIE']), 'Restaurant et commerce');
    });
});

describe('migrations du lot rejouables', () => {
    test('sans BEGIN ni COMMIT ; tables, colonnes et index « si absent » ; fonctions « ou remplacer »', () => {
        for (const rel of MIGRATIONS) {
            const sql = read(rel).replace(/--.*$/gm, '');
            assert.ok(!/^\s*(BEGIN|COMMIT)\s*;/im.test(sql), `${rel} : BEGIN/COMMIT`);
            for (const m of sql.matchAll(/CREATE\s+(UNIQUE\s+)?(TABLE|INDEX)\s+(?!IF NOT EXISTS)(\S+)/gi)) assert.fail(`${rel} : CREATE ${m[2]} ${m[3]} sans IF NOT EXISTS`);
            for (const m of sql.matchAll(/ADD COLUMN\s+(?!IF NOT EXISTS)(\S+)/gi)) assert.fail(`${rel} : ADD COLUMN ${m[1]} sans IF NOT EXISTS`);
            for (const m of sql.matchAll(/CREATE\s+FUNCTION\s+(\S+)/gi)) assert.fail(`${rel} : CREATE FUNCTION ${m[1]} sans OR REPLACE`);
            for (const m of sql.matchAll(/CREATE\s+TRIGGER\s+(\S+)/gi)) {
                assert.ok(new RegExp(`DROP TRIGGER IF EXISTS ${m[1]}`).test(sql), `${rel} : déclencheur ${m[1]} sans DROP TRIGGER IF EXISTS`);
            }
        }
    });
});

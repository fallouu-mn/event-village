/**
 * Petit lot « corrections avant la vidéo » (30/12/2026, docs/audit/lot-corrections-video.md) : logo B, bouton de la fiche d'un
 * plat, barre de prix de la fiche d'un événement, adresse publique eventvillage.net. Contrôle à l'écran : pouce-client et lot12b
 * (e2e, *.responsive.spec.ts).
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { addLabel } from '../../components/orders/client/menu/ProductSheet';
import { deletedAccountEmail, LEGACY_TECHNICAL_DOMAIN } from '../../lib/auth/technical-email';
import { isTechnicalAddress } from '../../lib/notifications/channels';
import { DEFAULT_SUPPORT_EMAIL } from '../../lib/support';

const ROOT = path.resolve(__dirname, '../..');
const read = (rel: string): string => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const bytes = (rel: string): Buffer => fs.readFileSync(path.join(ROOT, rel));

function files(dir: string, keep: RegExp): string[] {
    return fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
        const rel = `${dir}/${e.name}`;
        return e.isDirectory() ? files(rel, keep) : keep.test(e.name) ? [rel] : [];
    });
}

describe('logo B : les deux bras entiers, séparés par le filet', () => {
    const svgs = [...files('docs/design/logo/svg', /^(bras-leves-.*|favicon|og-image)\.svg$/), 'public/branding/bras-leves-symbole.svg', 'public/branding/event-village-mark.svg'];

    test('le masque du filet est posé sur un groupe non tourné (posé sur le bras tourné, il le coupait tout droit : dessin A)', () => {
        assert.ok(svgs.length >= 17, `${svgs.length} fichiers`);
        for (const f of svgs) {
            const svg = read(f);
            assert.match(svg, /<g mask="url\(#[a-z-]+\)"><path transform="rotate\(-3[14] 32 52\)"/, `${f} : dessin B`);
            assert.doesNotMatch(svg, /<path mask=/, `${f} : dessin A`);
        }
    });

    test('les fichiers servis sont ceux du dossier du logo', () => {
        for (const [served, source] of [
            ['public/favicon.ico', 'export/favicon.ico'], ['public/icon-192x192.png', 'export/icon-192.png'], ['public/icon-512x512.png', 'export/icon-512.png'],
            ['public/icons/icon-maskable-512.png', 'export/icon-maskable-512.png'], ['public/icons/apple-touch-icon.png', 'export/apple-touch-icon.png'],
        ]) assert.ok(bytes(served).equals(bytes(`docs/design/logo/${source}`)), `${served} ≠ ${source}`);
        assert.equal(read('public/branding/bras-leves-symbole.svg'), read('docs/design/logo/svg/bras-leves-symbole.svg'));
        assert.equal(read('public/branding/event-village-mark.svg'), read('docs/design/logo/svg/favicon.svg'));
    });
});

describe('textes', () => {
    test('bouton de la fiche d’un plat : « Ajouter · 3 500 F CFA », une espace insécable de chaque côté du point', () => {
        assert.equal(addLabel(3500), 'Ajouter\u00a0·\u00a03\u00a0500\u00a0F\u00a0CFA');
        assert.match(read('components/orders/client/menu/ProductSheet.tsx'), /<span className="whitespace-nowrap tabular-nums">\{addLabel\(product\.price\)\}<\/span>/);
    });

    test('barre de la fiche d’un événement : le montant ne se coupe pas, « frais en plus » sur sa propre ligne', () => {
        const src = read('components/event-page/EventTicketing.tsx');
        assert.match(src, /barKind === 'buy' \|\| \(barKind === 'choose' && fromPrice\) \? 'whitespace-nowrap'/);
        assert.match(src, /\{barFeesNote && <p className="whitespace-nowrap text-sm text-muted-foreground">frais en plus<\/p>\}/);
    });
});

describe('adresse publique : eventvillage.net', () => {
    test('aucune adresse eventvillage.sn dans le code, sauf la définition du domaine technique', () => {
        const found = ['app', 'components', 'lib', 'hooks', 'public', 'scripts'].flatMap((d) => files(d, /\.(tsx?|mjs|js|json|css|html|txt|xml)$/))
            .filter((f) => read(f).includes('eventvillage.sn'));
        assert.deepEqual(found, ['lib/auth/technical-email.ts']);
        assert.equal(DEFAULT_SUPPORT_EMAIL, 'support@eventvillage.net');
    });

    test('le domaine technique reste celui que la base reconnaît (sinon un compte anonymisé ne serait pas effacé)', () => {
        const id = '00000000-0000-4000-8000-000000000001';
        assert.equal(deletedAccountEmail(id), `${id}@deleted.${LEGACY_TECHNICAL_DOMAIN}`);
        assert.ok(isTechnicalAddress(deletedAccountEmail(id)));
        assert.ok(read('supabase/migrations/20261230000007_avis_cv_anonymisation.sql').includes(`'@deleted.${LEGACY_TECHNICAL_DOMAIN}'`));
        assert.ok(!isTechnicalAddress(DEFAULT_SUPPORT_EMAIL), 'l’adresse publique reçoit des e-mails');
    });
});

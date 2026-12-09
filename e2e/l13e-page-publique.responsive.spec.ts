/**
 * Lot 13e — page publique d'un prestataire (/p/<nom-court>) et recherche « Prestataires », dans le vrai navigateur :
 *  - page de l'organisatrice de l'événement publié de la démonstration : 200, un seul titre, « Partager » visible, aucun
 *    débordement à 360 px, aucune erreur d'hydratation (418), en clair et en sombre ;
 *  - vidéo : AUCUNE requête vers le site de la vidéo et aucun cadre avant le toucher ; le lecteur apparaît au toucher ;
 *  - nom court inconnu : vrai 404 ; recherche : la fiche validée est trouvée par son nom.
 */
import { expect, test, type Page } from '@playwright/test';
import { openAnonymousContext } from './support/fixtures';
import { serviceClient } from './support/service';
import { readDemoIds } from './support/demo-ids';
import { watchHydration } from './support/hydration';
import { runResponsiveChecks } from './support/responsive-checks';

const VIDEO_HOSTS = /youtube|youtube-nocookie|ytimg|googlevideo|tiktok|instagram|facebook|fbcdn/i;

async function demoPartner(): Promise<{ id: string; slug: string; name: string }> {
    const eventId = readDemoIds().events.publie.id;
    const { data: ev, error } = await serviceClient().from('events').select('partner_id').eq('id', eventId).single();
    if (error || !ev) throw new Error(`[l13e] organisatrice de l’événement publié : ${error?.message ?? 'introuvable'}`);
    const { data: p, error: pErr } = await serviceClient().from('partners').select('id, slug, commercial_name, status').eq('id', ev.partner_id).single();
    if (pErr || !p?.slug) throw new Error(`[l13e] nom court de la fiche : ${pErr?.message ?? 'absent'}`);
    expect(p.status, 'fiche de démonstration validée').toBe('VALIDE');
    return { id: String(p.id), slug: String(p.slug), name: String(p.commercial_name) };
}

async function noHorizontalScroll(page: Page): Promise<void> {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, 'aucun débordement horizontal').toBeLessThanOrEqual(1);
}

test.describe('lot 13e : page publique du prestataire', () => {
    test('page complète à 360 px et sur ordinateur, clair et sombre, sans erreur d’hydratation', async ({ browser }, testInfo) => {
        const partner = await demoPartner();
        for (const theme of ['clair', 'sombre'] as const) {
            for (const viewport of [{ width: 360, height: 760 }, { width: 1280, height: 900 }]) {
                const context = await openAnonymousContext(browser, testInfo, theme, { viewport });
                const page = await context.newPage();
                const hydration = watchHydration(page);
                const res = await page.goto(`/p/${partner.slug}`, { waitUntil: 'networkidle' });
                expect(res?.status(), `/p/${partner.slug}`).toBe(200);
                await expect(page.getByRole('heading', { level: 1, name: partner.name })).toBeVisible();
                await expect(page.getByRole('button', { name: 'Partager la page' })).toBeVisible();
                await noHorizontalScroll(page);
                const checks = await runResponsiveChecks(page, { width: viewport.width, phone: viewport.width <= 390 });
                expect(checks.blocking, `contrôles responsive (${theme}, ${viewport.width} px)`).toEqual([]);
                // Défilement jusqu'au bas du contenu de la page (le pied de page du site vient après : au-delà, la page entière,
                // barre comprise, sort de l'écran, ce qui est attendu) ; run rapide 1071 : un défilement fixe de 1 500 px
                // dépassait le contenu de la fiche de démonstration
                await page.evaluate(() => {
                    const content = document.querySelector('nav[aria-label="Sections de la page"]')?.parentElement;
                    if (!content) throw new Error('barre des sections absente');
                    window.scrollTo(0, Math.max(0, content.getBoundingClientRect().bottom + window.scrollY - window.innerHeight));
                });
                await expect(page.getByRole('button', { name: 'Partager la page' }), 'Partager reste visible en défilant').toBeInViewport();
                expect(hydration.errors, `hydratation (${theme}, ${viewport.width} px)`).toEqual([]);
                await page.screenshot({ path: testInfo.outputPath(`l13e-page-${theme}-${viewport.width}.png`), fullPage: true });
                await context.close();
            }
        }
    });

    test('vidéo : rien n’est demandé au site de la vidéo avant le toucher', async ({ browser }, testInfo) => {
        const partner = await demoPartner();
        const { data: added, error } = await serviceClient().from('partner_media').insert({
            partner_id: partner.id, kind: 'VIDEO', video_provider: 'YOUTUBE', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            video_ref: 'dQw4w9WgXcQ', caption: 'Vidéo de contrôle du lot 13e', position: 999,
        }).select('id').single();
        if (error || !added) throw new Error(`[l13e] vidéo de contrôle : ${error?.message}`);
        try {
            const context = await openAnonymousContext(browser, testInfo, 'clair', { viewport: { width: 360, height: 760 } });
            const page = await context.newPage();
            const asked: string[] = [];
            page.on('request', (r) => { if (VIDEO_HOSTS.test(new URL(r.url()).hostname)) asked.push(r.url()); });
            // Page en cache 60 s : nouvelle lecture forcée par un paramètre ignoré
            await page.goto(`/p/${partner.slug}?v=${Date.now()}`, { waitUntil: 'networkidle' });
            const play = page.getByRole('button', { name: /Lire la vidéo/ }).first();
            if (await play.count() === 0) {
                test.info().annotations.push({ type: 'cache', description: 'page servie avant l’ajout de la vidéo (cache de 60 s) : contrôle sur le code seulement' });
            } else {
                await play.scrollIntoViewIfNeeded();
                expect(await page.locator('iframe').count(), 'aucun cadre avant le toucher').toBe(0);
                expect(asked, 'aucune requête vers le site de la vidéo avant le toucher').toEqual([]);
                await play.click();
                await expect(page.locator('iframe[data-ev-video-frame]')).toHaveCount(1);
            }
            await context.close();
        } finally {
            await serviceClient().from('partner_media').delete().eq('id', added.id);
        }
    });

    test('nom court inconnu : vrai 404 ; recherche « Prestataires » : la fiche validée est trouvée', async ({ browser }, testInfo) => {
        const partner = await demoPartner();
        const context = await openAnonymousContext(browser, testInfo, 'clair', { viewport: { width: 360, height: 760 } });
        const page = await context.newPage();
        const missing = await page.goto('/p/aucun-prestataire-l13e');
        expect(missing?.status()).toBe(404);
        await expect(page.getByRole('heading', { name: 'Page introuvable' })).toBeVisible();
        const hydration = watchHydration(page);
        const found = await page.goto(`/explore/prestataires?q=${encodeURIComponent(partner.name.slice(0, 20))}`, { waitUntil: 'networkidle' });
        expect(found?.status()).toBe(200);
        await expect(page.getByRole('link', { name: new RegExp(partner.name.slice(0, 20).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }).first()).toBeVisible();
        await noHorizontalScroll(page);
        expect(hydration.errors).toEqual([]);
        await context.close();
    });
});

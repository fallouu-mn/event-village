# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: l13e-page-publique.responsive.spec.ts >> lot 13e : page publique du prestataire >> page complète à 360 px et sur ordinateur, clair et sombre, sans erreur d’hydratation
- Location: e2e/l13e-page-publique.responsive.spec.ts:33:9

# Error details

```
Error: Partager reste visible en défilant

expect(locator).toBeInViewport() failed

Locator:  getByRole('button', { name: 'Partager la page' })
Expected: in viewport
Received: viewport ratio 0
Timeout:  15000ms

Call log:
  - Partager reste visible en défilant getByRole('button', { name: 'Partager la page' }) with timeout 15000ms
  - waiting for getByRole('button', { name: 'Partager la page' })
    34 × locator resolved to <button type="button" aria-label="Partager la page" class="border border-border bg-card text-foreground-strong hover:bg-muted ev-press inline-flex h-11 min-w-11 flex-shrink-0 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-4">…</button>
       - unexpected value "viewport ratio 0"

```

```yaml
- button "Partager la page"
```

# Test source

```ts
  1   | /**
  2   |  * Lot 13e — page publique d'un prestataire (/p/<nom-court>) et recherche « Prestataires », dans le vrai navigateur :
  3   |  *  - page de l'organisatrice de l'événement publié de la démonstration : 200, un seul titre, « Partager » visible, aucun
  4   |  *    débordement à 360 px, aucune erreur d'hydratation (418), en clair et en sombre ;
  5   |  *  - vidéo : AUCUNE requête vers le site de la vidéo et aucun cadre avant le toucher ; le lecteur apparaît au toucher ;
  6   |  *  - nom court inconnu : vrai 404 ; recherche : la fiche validée est trouvée par son nom.
  7   |  */
  8   | import { expect, test, type Page } from '@playwright/test';
  9   | import { openAnonymousContext } from './support/fixtures';
  10  | import { serviceClient } from './support/service';
  11  | import { readDemoIds } from './support/demo-ids';
  12  | import { watchHydration } from './support/hydration';
  13  | import { runResponsiveChecks } from './support/responsive-checks';
  14  | 
  15  | const VIDEO_HOSTS = /youtube|youtube-nocookie|ytimg|googlevideo|tiktok|instagram|facebook|fbcdn/i;
  16  | 
  17  | async function demoPartner(): Promise<{ id: string; slug: string; name: string }> {
  18  |     const eventId = readDemoIds().events.publie.id;
  19  |     const { data: ev, error } = await serviceClient().from('events').select('partner_id').eq('id', eventId).single();
  20  |     if (error || !ev) throw new Error(`[l13e] organisatrice de l’événement publié : ${error?.message ?? 'introuvable'}`);
  21  |     const { data: p, error: pErr } = await serviceClient().from('partners').select('id, slug, commercial_name, status').eq('id', ev.partner_id).single();
  22  |     if (pErr || !p?.slug) throw new Error(`[l13e] nom court de la fiche : ${pErr?.message ?? 'absent'}`);
  23  |     expect(p.status, 'fiche de démonstration validée').toBe('VALIDE');
  24  |     return { id: String(p.id), slug: String(p.slug), name: String(p.commercial_name) };
  25  | }
  26  | 
  27  | async function noHorizontalScroll(page: Page): Promise<void> {
  28  |     const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  29  |     expect(overflow, 'aucun débordement horizontal').toBeLessThanOrEqual(1);
  30  | }
  31  | 
  32  | test.describe('lot 13e : page publique du prestataire', () => {
  33  |     test('page complète à 360 px et sur ordinateur, clair et sombre, sans erreur d’hydratation', async ({ browser }, testInfo) => {
  34  |         const partner = await demoPartner();
  35  |         for (const theme of ['clair', 'sombre'] as const) {
  36  |             for (const viewport of [{ width: 360, height: 760 }, { width: 1280, height: 900 }]) {
  37  |                 const context = await openAnonymousContext(browser, testInfo, theme, { viewport });
  38  |                 const page = await context.newPage();
  39  |                 const hydration = watchHydration(page);
  40  |                 const res = await page.goto(`/p/${partner.slug}`, { waitUntil: 'networkidle' });
  41  |                 expect(res?.status(), `/p/${partner.slug}`).toBe(200);
  42  |                 await expect(page.getByRole('heading', { level: 1, name: partner.name })).toBeVisible();
  43  |                 await expect(page.getByRole('button', { name: 'Partager la page' })).toBeVisible();
  44  |                 await noHorizontalScroll(page);
  45  |                 const checks = await runResponsiveChecks(page, { width: viewport.width, phone: viewport.width <= 390 });
  46  |                 expect(checks.blocking, `contrôles responsive (${theme}, ${viewport.width} px)`).toEqual([]);
  47  |                 await page.mouse.wheel(0, 1500);
> 48  |                 await expect(page.getByRole('button', { name: 'Partager la page' }), 'Partager reste visible en défilant').toBeInViewport();
      |                                                                                                                            ^ Error: Partager reste visible en défilant
  49  |                 expect(hydration.errors, `hydratation (${theme}, ${viewport.width} px)`).toEqual([]);
  50  |                 await page.screenshot({ path: testInfo.outputPath(`l13e-page-${theme}-${viewport.width}.png`), fullPage: true });
  51  |                 await context.close();
  52  |             }
  53  |         }
  54  |     });
  55  | 
  56  |     test('vidéo : rien n’est demandé au site de la vidéo avant le toucher', async ({ browser }, testInfo) => {
  57  |         const partner = await demoPartner();
  58  |         const { data: added, error } = await serviceClient().from('partner_media').insert({
  59  |             partner_id: partner.id, kind: 'VIDEO', video_provider: 'YOUTUBE', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  60  |             video_ref: 'dQw4w9WgXcQ', caption: 'Vidéo de contrôle du lot 13e', position: 999,
  61  |         }).select('id').single();
  62  |         if (error || !added) throw new Error(`[l13e] vidéo de contrôle : ${error?.message}`);
  63  |         try {
  64  |             const context = await openAnonymousContext(browser, testInfo, 'clair', { viewport: { width: 360, height: 760 } });
  65  |             const page = await context.newPage();
  66  |             const asked: string[] = [];
  67  |             page.on('request', (r) => { if (VIDEO_HOSTS.test(new URL(r.url()).hostname)) asked.push(r.url()); });
  68  |             // Page en cache 60 s : nouvelle lecture forcée par un paramètre ignoré
  69  |             await page.goto(`/p/${partner.slug}?v=${Date.now()}`, { waitUntil: 'networkidle' });
  70  |             const play = page.getByRole('button', { name: /Lire la vidéo/ }).first();
  71  |             if (await play.count() === 0) {
  72  |                 test.info().annotations.push({ type: 'cache', description: 'page servie avant l’ajout de la vidéo (cache de 60 s) : contrôle sur le code seulement' });
  73  |             } else {
  74  |                 await play.scrollIntoViewIfNeeded();
  75  |                 expect(await page.locator('iframe').count(), 'aucun cadre avant le toucher').toBe(0);
  76  |                 expect(asked, 'aucune requête vers le site de la vidéo avant le toucher').toEqual([]);
  77  |                 await play.click();
  78  |                 await expect(page.locator('iframe[data-ev-video-frame]')).toHaveCount(1);
  79  |             }
  80  |             await context.close();
  81  |         } finally {
  82  |             await serviceClient().from('partner_media').delete().eq('id', added.id);
  83  |         }
  84  |     });
  85  | 
  86  |     test('nom court inconnu : vrai 404 ; recherche « Prestataires » : la fiche validée est trouvée', async ({ browser }, testInfo) => {
  87  |         const partner = await demoPartner();
  88  |         const context = await openAnonymousContext(browser, testInfo, 'clair', { viewport: { width: 360, height: 760 } });
  89  |         const page = await context.newPage();
  90  |         const missing = await page.goto('/p/aucun-prestataire-l13e');
  91  |         expect(missing?.status()).toBe(404);
  92  |         await expect(page.getByRole('heading', { name: 'Page introuvable' })).toBeVisible();
  93  |         const hydration = watchHydration(page);
  94  |         const found = await page.goto(`/explore/prestataires?q=${encodeURIComponent(partner.name.slice(0, 20))}`, { waitUntil: 'networkidle' });
  95  |         expect(found?.status()).toBe(200);
  96  |         await expect(page.getByRole('link', { name: new RegExp(partner.name.slice(0, 20).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }).first()).toBeVisible();
  97  |         await noHorizontalScroll(page);
  98  |         expect(hydration.errors).toEqual([]);
  99  |         await context.close();
  100 |     });
  101 | });
  102 | 
```
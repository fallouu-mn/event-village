# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: l13e-page-publique.responsive.spec.ts >> lot 13e : page publique du prestataire >> page complète à 360 px et sur ordinateur, clair et sombre, sans erreur d’hydratation
- Location: e2e/l13e-page-publique.responsive.spec.ts:33:9

# Error details

```
Error: contrôles responsive (clair, 360 px)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
              - generic [ref=e16]: Event Village
          - generic [ref=e19]:
            - button "Ouvrir la recherche" [ref=e20] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode sombre" [ref=e25] [cursor=pointer]':
              - generic [ref=e26]: "Mode d'affichage :"
              - generic [ref=e27]: passer en mode sombre
            - button "Notifications" [ref=e34] [cursor=pointer]
            - link "Se connecter" [ref=e38] [cursor=pointer]:
              - /url: /login
      - main [ref=e43]:
        - generic [ref=e45]:
          - region [ref=e46]:
            - generic [ref=e48]:
              - img "Logo de Baobab Scène" [ref=e50]
              - generic [ref=e51]:
                - generic [ref=e52]:
                  - heading "Baobab Scène" [level=1] [ref=e53]
                  - generic [ref=e54]: Dakar
                - list "Activités" [ref=e59]:
                  - listitem [ref=e60]: Organisation d’événements et festivals
                - paragraph [ref=e61]: Concerts, soirées et croisières musicales à Dakar depuis 2016.
          - navigation "Sections de la page" [ref=e62]:
            - list [ref=e63]:
              - listitem [ref=e64]:
                - link "Événements" [ref=e65] [cursor=pointer]:
                  - /url: "#evenements"
            - button "Partager la page" [ref=e66] [cursor=pointer]
          - region [ref=e73]:
            - heading "Prochains événements" [level=2] [ref=e76]
            - list [ref=e77]:
              - listitem [ref=e78]:
                - article [ref=e79]:
                  - generic [ref=e80]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours ea6ef567" [ref=e81] [cursor=pointer]'
                  - generic [ref=e84]:
                    - paragraph [ref=e85]: Concerts & Musique
                    - heading [level=3] [ref=e86]:
                      - link "Soirée en cours ea6ef567" [ref=e87] [cursor=pointer]:
                        - /url: /events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                    - paragraph [ref=e88]:
                      - generic [ref=e91]: mer. 16 déc. · 14:28
                    - paragraph [ref=e92]:
                      - generic [ref=e96]: Dakar · Esplanade de test
                    - paragraph [ref=e97]:
                      - generic [ref=e98]:
                        - generic [ref=e99]: Dès
                        - generic [ref=e100]: 5 000 F CFA
              - listitem [ref=e101]:
                - article [ref=e102]:
                  - generic [ref=e103]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours b8751ee6" [ref=e104] [cursor=pointer]'
                  - generic [ref=e107]:
                    - paragraph [ref=e108]: Concerts & Musique
                    - heading [level=3] [ref=e109]:
                      - link "Soirée en cours b8751ee6" [ref=e110] [cursor=pointer]:
                        - /url: /events/99f8b07c-f513-439c-9f9a-a49d745da267
                    - paragraph [ref=e111]:
                      - generic [ref=e114]: mer. 16 déc. · 14:28
                    - paragraph [ref=e115]:
                      - generic [ref=e119]: Dakar · Esplanade de test
                    - paragraph [ref=e120]:
                      - generic [ref=e121]:
                        - generic [ref=e122]: Dès
                        - generic [ref=e123]: 5 000 F CFA
              - listitem [ref=e124]:
                - article [ref=e125]:
                  - generic [ref=e126]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 7093cd43" [ref=e127] [cursor=pointer]'
                  - generic [ref=e130]:
                    - paragraph [ref=e131]: Concerts & Musique
                    - heading [level=3] [ref=e132]:
                      - link "Soirée en cours 7093cd43" [ref=e133] [cursor=pointer]:
                        - /url: /events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                    - paragraph [ref=e134]:
                      - generic [ref=e137]: mer. 16 déc. · 14:28
                    - paragraph [ref=e138]:
                      - generic [ref=e142]: Dakar · Esplanade de test
                    - paragraph [ref=e143]:
                      - generic [ref=e144]:
                        - generic [ref=e145]: Dès
                        - generic [ref=e146]: 5 000 F CFA
              - listitem [ref=e147]:
                - article [ref=e148]:
                  - generic [ref=e149]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e150] [cursor=pointer]'
                  - generic [ref=e153]:
                    - paragraph [ref=e154]: Concerts & Musique
                    - heading [level=3] [ref=e155]:
                      - link "Nuit du Sabar — édition d’automne" [ref=e156] [cursor=pointer]:
                        - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
                    - paragraph [ref=e157]:
                      - generic [ref=e160]: mer. 16 déc. · 15:30
                    - paragraph [ref=e161]:
                      - generic [ref=e165]: Dakar · Esplanade de la Corniche Ouest
                    - paragraph [ref=e166]:
                      - generic [ref=e167]:
                        - generic [ref=e168]: Dès
                        - generic [ref=e169]: 5 000 F CFA
              - listitem [ref=e170]:
                - article [ref=e171]:
                  - generic [ref=e172]:
                    - generic: En cours
                    - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e173] [cursor=pointer]'
                  - generic [ref=e176]:
                    - paragraph [ref=e177]: Concerts & Musique
                    - heading [level=3] [ref=e178]:
                      - link "Concert des Lumières de Gorée" [ref=e179] [cursor=pointer]:
                        - /url: /events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                    - paragraph [ref=e180]:
                      - generic [ref=e183]: jeu. 17 déc. · 10:45
                    - paragraph [ref=e184]:
                      - generic [ref=e188]: Gorée · Place du Gouvernement
                    - paragraph [ref=e189]:
                      - generic [ref=e190]:
                        - generic [ref=e191]: Dès
                        - generic [ref=e192]: 6 000 F CFA
              - listitem [ref=e193]:
                - article [ref=e194]:
                  - generic [ref=e195]:
                    - generic: En cours
                    - 'button "Mettre en favori : Carte B arrêt de vente 85c226e2" [ref=e196] [cursor=pointer]'
                  - generic [ref=e199]:
                    - paragraph [ref=e200]: Concerts & Musique
                    - heading [level=3] [ref=e201]:
                      - link "Carte B arrêt de vente 85c226e2" [ref=e202] [cursor=pointer]:
                        - /url: /events/1b228d00-1ba7-4225-8f4d-f80c402cbb5e
                    - paragraph [ref=e203]:
                      - generic [ref=e206]: mar. 22 déc. · 20:00
                    - paragraph [ref=e207]:
                      - generic [ref=e211]: Dakar · Esplanade de test
                    - paragraph [ref=e212]:
                      - generic [ref=e213]:
                        - generic [ref=e214]: Billetterie
                        - generic [ref=e215]: Bientôt en vente
              - listitem [ref=e216]:
                - article [ref=e217]:
                  - generic [ref=e218]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=e219] [cursor=pointer]'
                  - generic [ref=e222]:
                    - paragraph [ref=e223]: Festivals
                    - heading [level=3] [ref=e224]:
                      - link "Festival Jazz sur le Fleuve" [ref=e225] [cursor=pointer]:
                        - /url: /events/d5aed0c4-2a7e-4266-b162-c58c9a563be7
                    - paragraph [ref=e226]:
                      - generic [ref=e229]: lun. 28 déc. · 18:00
                    - paragraph [ref=e230]:
                      - generic [ref=e234]: Saint-Louis · Quai des Pêcheurs
                    - paragraph [ref=e235]:
                      - generic [ref=e236]:
                        - generic [ref=e237]: Dès
                        - generic [ref=e238]: 7 500 F CFA
              - listitem [ref=e239]:
                - article [ref=e240]:
                  - generic [ref=e241]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée Kora & Lumières" [ref=e242] [cursor=pointer]'
                  - generic [ref=e245]:
                    - paragraph [ref=e246]: Concerts & Musique
                    - heading [level=3] [ref=e247]:
                      - link "Soirée Kora & Lumières" [ref=e248] [cursor=pointer]:
                        - /url: /events/5ab8b822-1a1c-4c1f-8533-3683bd2a5307
                    - paragraph [ref=e249]:
                      - generic [ref=e252]: sam. 2 janv. · 20:30
                    - paragraph [ref=e253]:
                      - generic [ref=e257]: Dakar · Jardin de la Maison des Arts
                    - paragraph [ref=e258]:
                      - generic [ref=e259]:
                        - generic [ref=e260]: Dès
                        - generic [ref=e261]: 6 000 F CFA
          - paragraph [ref=e262]:
            - text: Un problème avec cette page ?
            - link "Signaler cette page" [ref=e263] [cursor=pointer]:
              - /url: /signaler?type=PARTNER&id=a96ce0bc-0831-4086-a9d4-4b6e82a549f1
    - navigation "Navigation rapide":
      - generic [ref=e264]:
        - link "Accueil" [ref=e265] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e270] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e275] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e279] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e283] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e289]:
    - heading "Pied de page" [level=2] [ref=e290]
    - navigation "Aide" [ref=e292]:
      - list [ref=e293]:
        - listitem [ref=e294]:
          - link "Aide" [ref=e295] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e297]:
          - link "Conditions" [ref=e298] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e299]:
          - link "Confidentialité" [ref=e300] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e301]:
          - link "Mentions légales" [ref=e302] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e303]:
      - generic [ref=e304]: © Event Village 2026
  - alert [ref=e305]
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
> 46  |                 expect(checks.blocking, `contrôles responsive (${theme}, ${viewport.width} px)`).toEqual([]);
      |                                                                                                  ^ Error: contrôles responsive (clair, 360 px)
  47  |                 // Défilement jusqu'au bas du contenu de la page (le pied de page du site vient après : au-delà, la page entière,
  48  |                 // barre comprise, sort de l'écran, ce qui est attendu) ; run rapide 1071 : un défilement fixe de 1 500 px
  49  |                 // dépassait le contenu de la fiche de démonstration
  50  |                 await page.evaluate(() => {
  51  |                     const content = document.querySelector('nav[aria-label="Sections de la page"]')?.parentElement;
  52  |                     if (!content) throw new Error('barre des sections absente');
  53  |                     window.scrollTo(0, Math.max(0, content.getBoundingClientRect().bottom + window.scrollY - window.innerHeight));
  54  |                 });
  55  |                 await expect(page.getByRole('button', { name: 'Partager la page' }), 'Partager reste visible en défilant').toBeInViewport();
  56  |                 expect(hydration.errors, `hydratation (${theme}, ${viewport.width} px)`).toEqual([]);
  57  |                 await page.screenshot({ path: testInfo.outputPath(`l13e-page-${theme}-${viewport.width}.png`), fullPage: true });
  58  |                 await context.close();
  59  |             }
  60  |         }
  61  |     });
  62  | 
  63  |     test('vidéo : rien n’est demandé au site de la vidéo avant le toucher', async ({ browser }, testInfo) => {
  64  |         const partner = await demoPartner();
  65  |         const { data: added, error } = await serviceClient().from('partner_media').insert({
  66  |             partner_id: partner.id, kind: 'VIDEO', video_provider: 'YOUTUBE', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  67  |             video_ref: 'dQw4w9WgXcQ', caption: 'Vidéo de contrôle du lot 13e', position: 999,
  68  |         }).select('id').single();
  69  |         if (error || !added) throw new Error(`[l13e] vidéo de contrôle : ${error?.message}`);
  70  |         try {
  71  |             const context = await openAnonymousContext(browser, testInfo, 'clair', { viewport: { width: 360, height: 760 } });
  72  |             const page = await context.newPage();
  73  |             const asked: string[] = [];
  74  |             page.on('request', (r) => { if (VIDEO_HOSTS.test(new URL(r.url()).hostname)) asked.push(r.url()); });
  75  |             // Page en cache 60 s : nouvelle lecture forcée par un paramètre ignoré
  76  |             await page.goto(`/p/${partner.slug}?v=${Date.now()}`, { waitUntil: 'networkidle' });
  77  |             const play = page.getByRole('button', { name: /Lire la vidéo/ }).first();
  78  |             if (await play.count() === 0) {
  79  |                 test.info().annotations.push({ type: 'cache', description: 'page servie avant l’ajout de la vidéo (cache de 60 s) : contrôle sur le code seulement' });
  80  |             } else {
  81  |                 await play.scrollIntoViewIfNeeded();
  82  |                 expect(await page.locator('iframe').count(), 'aucun cadre avant le toucher').toBe(0);
  83  |                 expect(asked, 'aucune requête vers le site de la vidéo avant le toucher').toEqual([]);
  84  |                 await play.click();
  85  |                 await expect(page.locator('iframe[data-ev-video-frame]')).toHaveCount(1);
  86  |             }
  87  |             await context.close();
  88  |         } finally {
  89  |             await serviceClient().from('partner_media').delete().eq('id', added.id);
  90  |         }
  91  |     });
  92  | 
  93  |     test('nom court inconnu : vrai 404 ; recherche « Prestataires » : la fiche validée est trouvée', async ({ browser }, testInfo) => {
  94  |         const partner = await demoPartner();
  95  |         const context = await openAnonymousContext(browser, testInfo, 'clair', { viewport: { width: 360, height: 760 } });
  96  |         const page = await context.newPage();
  97  |         const missing = await page.goto('/p/aucun-prestataire-l13e');
  98  |         expect(missing?.status()).toBe(404);
  99  |         await expect(page.getByRole('heading', { name: 'Page introuvable' })).toBeVisible();
  100 |         const hydration = watchHydration(page);
  101 |         const found = await page.goto(`/explore/prestataires?q=${encodeURIComponent(partner.name.slice(0, 20))}`, { waitUntil: 'networkidle' });
  102 |         expect(found?.status()).toBe(200);
  103 |         await expect(page.getByRole('link', { name: new RegExp(partner.name.slice(0, 20).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }).first()).toBeVisible();
  104 |         await noHorizontalScroll(page);
  105 |         expect(hydration.errors).toEqual([]);
  106 |         await context.close();
  107 |     });
  108 | });
  109 | 
```
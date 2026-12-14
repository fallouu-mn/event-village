# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fumee.spec.ts >> design 1d : aperçu de partage d’un événement publié, aucun pour un annulé ; retour arrière à la même place
- Location: e2e/fumee.spec.ts:678:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /^explorer les événements$/i })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: /^explorer les événements$/i }) with timeout 30000ms
  - waiting for getByRole('heading', { name: /^explorer les événements$/i })

```

```yaml
- banner:
  - link "Event Village, accueil":
    - /url: /
    - text: Event Village
  - navigation "Rubriques":
    - link "Accueil":
      - /url: /
    - link "Explorer":
      - /url: /explore
    - link "Mes billets":
      - /url: /tickets
    - link "Portefeuille":
      - /url: /wallet
  - link "Rechercher un événement…":
    - /url: /explore
  - button "Notifications"
  - button "Mon compte"
- main:
  - region "Recherche et filtres":
    - text: Rechercher un événement
    - searchbox "Rechercher un événement"
    - button "Filtres"
    - group "Date et prix":
      - button "Quand ?"
    - group "Catégorie":
      - button "Toutes" [pressed]
      - button "Concerts & Musique"
      - button "Festivals"
      - button "Gastronomie & Tables"
      - button "Salles & Réceptions"
    - link "Prestataires":
      - /url: /explore/prestataires
  - region "Liste des événements":
    - heading "12 sur 14 événements" [level=2]
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/4804d4f3-4bc0-4824-ad57-df6e773bc8ac
          - paragraph: lun. 14 déc. · 14:45
          - paragraph: Commence dans 27 min
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Fumée — Concert des Parcelles 14.17.46"'
          - paragraph: Concerts & Musique
          - heading "Fumée — Concert des Parcelles 14.17.46" [level=3]:
            - link "Fumée — Concert des Parcelles 14.17.46":
              - /url: /events/3a4d621b-249c-485c-84d1-e063de415020
          - paragraph: lun. 14 déc. · 16:20
          - paragraph: Commence dans 2 h 02 min
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Concert des Lumières de Gorée"'
          - paragraph: Concerts & Musique
          - heading "Concert des Lumières de Gorée" [level=3]:
            - link "Concert des Lumières de Gorée":
              - /url: /events/d8d63108-d358-4489-83a1-e194fbf664f5
          - paragraph: mar. 15 déc. · 10:00
          - paragraph: Commence dans 19 h 42 min
          - paragraph: Gorée
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Terrain — fumee prolongee 14.18.04"'
          - paragraph: Concerts & Musique
          - heading "Terrain — fumee prolongee 14.18.04" [level=3]:
            - link "Terrain — fumee prolongee 14.18.04":
              - /url: /events/8dfcf0ab-b5b3-4e0d-8763-21096f41f24f
          - paragraph: mar. 15 déc. · 10:20
          - paragraph: Commence dans 20 h 02 min
          - paragraph: Dakar
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du slam de Kaolack"'
          - paragraph: Concerts & Musique
          - heading "Nuit du slam de Kaolack" [level=3]:
            - link "Nuit du slam de Kaolack":
              - /url: /events/47080d53-c505-49c6-893c-983d981052b2
          - paragraph: mar. 15 déc. · 21:00
          - paragraph: Commence dans 1 j 6 h
          - paragraph: Kaolack
          - text: Dernières places
          - paragraph: Dès 3 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Marché gourmand de la Petite-Côte"'
          - paragraph: Gastronomie & Tables
          - heading "Marché gourmand de la Petite-Côte" [level=3]:
            - link "Marché gourmand de la Petite-Côte":
              - /url: /events/baf40c43-0f02-4bfa-bae6-83304c61ef69
          - paragraph: sam. 19 déc. · 10:00
          - paragraph: Commence dans 4 j 19 h
          - paragraph: Mbour
          - paragraph: Dès 1 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Dîner-spectacle au bord du Saloum" [level=3]:
            - link "Dîner-spectacle au bord du Saloum":
              - /url: /events/cbca344e-c568-4c1c-bb65-434ff3e6f814
          - paragraph: mar. 22 déc. · 20:00
          - paragraph: Foundiougne
          - paragraph: Dès 25 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival Jazz sur le Fleuve"'
          - paragraph: Festivals
          - heading "Festival Jazz sur le Fleuve" [level=3]:
            - link "Festival Jazz sur le Fleuve":
              - /url: /events/1fcb1b8a-4834-4f4d-8af4-c7427e811243
          - paragraph: sam. 26 déc. · 18:00
          - paragraph: Saint-Louis
          - paragraph: Dès 7 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée Kora & Lumières"'
          - paragraph: Concerts & Musique
          - heading "Soirée Kora & Lumières" [level=3]:
            - link "Soirée Kora & Lumières":
              - /url: /events/4f87226d-a0ff-470f-af14-9eb8c465b36d
          - paragraph: jeu. 31 déc. · 20:30
          - paragraph: Dakar
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : TEST Spectacle B (publié, à venir)"'
          - paragraph: Concerts & Musique
          - heading "TEST Spectacle B (publié, à venir)" [level=3]:
            - link "TEST Spectacle B (publié, à venir)":
              - /url: /events/badba81a-a676-420d-a193-a5fa8866ef92
          - paragraph: dim. 3 janv. · 20:00
          - paragraph: Dakar
          - paragraph: Dès 4 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Gala des entrepreneurs du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Gala des entrepreneurs du Saloum" [level=3]:
            - link "Gala des entrepreneurs du Saloum":
              - /url: /events/f402d300-5c66-42bf-b0da-3d83d5d73cd8
          - paragraph: lun. 4 janv. · 19:30
          - paragraph: Kaolack
          - paragraph: Dès 10 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival des rythmes de Casamance"'
          - paragraph: Festivals
          - heading "Festival des rythmes de Casamance" [level=3]:
            - link "Festival des rythmes de Casamance":
              - /url: /events/1fd4eae4-266a-450c-8a4a-7f79392c9ff9
          - paragraph: sam. 9 janv. · 17:00
          - paragraph: Ziguinchor
          - paragraph: Dès 5 000 F CFA
    - link "Voir plus d’événements":
      - /url: /explore?page=2
  - button "Carte"
- contentinfo "Pied de page":
  - heading "Pied de page" [level=2]
  - paragraph: Event Village
  - paragraph: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
  - navigation "Sortir":
    - paragraph: Sortir
    - list:
      - listitem:
        - link "Explorer les événements":
          - /url: /explore
      - listitem:
        - link "Aujourd’hui":
          - /url: /explore?quand=aujourdhui
      - listitem:
        - link "Ce week-end":
          - /url: /explore?quand=weekend
      - listitem:
        - link "Événements gratuits":
          - /url: /explore?gratuit=1
  - navigation "Services":
    - paragraph: Services
    - list:
      - listitem:
        - link "Billetterie":
          - /url: /explore
      - listitem:
        - link "Salles de fête":
          - /url: /halls
      - listitem:
        - link "Restaurants et tables":
          - /url: /tables
  - navigation "Mon compte":
    - paragraph: Mon compte
    - list:
      - listitem:
        - link "Mes billets":
          - /url: /tickets
      - listitem:
        - link "Mes commandes":
          - /url: /orders
      - listitem:
        - link "Notifications":
          - /url: /notifications
      - listitem:
        - link "Mon profil":
          - /url: /profile
  - navigation "Professionnels":
    - paragraph: Professionnels
    - list:
      - listitem:
        - link "Vendre mes billets":
          - /url: /partner/register
      - listitem:
        - link "Proposer ma salle ou mon restaurant":
          - /url: /partner/register
  - navigation "Event Village":
    - paragraph: Event Village
    - list:
      - listitem:
        - link "Aide et contact":
          - /url: /aide
      - listitem:
        - link "Conditions générales":
          - /url: /conditions
      - listitem:
        - link "Confidentialité":
          - /url: /confidentialite
      - listitem:
        - link "Mentions légales":
          - /url: /mentions-legales
  - paragraph: Event Village, 2026. Tous droits réservés.
- alert
```

# Test source

```ts
  599 |             expect(sentRes.status(), `transfert du billet 2 relancé après la confirmation : ${(await sentRes.text()).slice(0, 300)}`).toBe(200);
  600 |             await dialog.getByRole('button', { name: /^terminer$/i }).click();
  601 | 
  602 |             const bis = await pageAs('fumee-client-bis');
  603 |             await bis.goto('/tickets?tab=recus');
  604 |             const offer = bis.locator('li, article, section').filter({ hasText: e3.title }).filter({ has: bis.getByRole('button', { name: /^accepter le billet$/i }) }).last();
  605 |             await offer.getByRole('button', { name: /^accepter le billet$/i }).click();
  606 |             const confirm = bis.getByRole('dialog').or(bis.getByRole('alertdialog'));
  607 |             await expect(confirm).toBeVisible();
  608 |             const claimed = bis.waitForResponse((r) => /^\/api\/tickets\/transfers\/[^/]+\/claim$/.test(new URL(r.url()).pathname) && r.request().method() === 'POST');
  609 |             await confirm.getByRole('button', { name: /^accepter le billet$/i }).click();
  610 |             const claimRes = await claimed;
  611 |             expect(claimRes.status(), `acceptation du transfert : ${(await claimRes.text()).slice(0, 300)}`).toBe(200);
  612 | 
  613 |             const old = payloadFromLot(lot);
  614 |             console.log(`[e2e][fumée] ancien code du billet ${e3Numbers[1]} (version ${lot.secret_version}, pas ${old.counter}) présenté au contrôleur`);
  615 |             await presentPayload(ctl, old.payload, 'ancien code du billet 2 après le transfert');
  616 |             await expect(ctl.locator('[data-scan-result="qr_expired"]').first(), 'ancien code après le transfert : « qr_expired » (D3)').toBeVisible();
  617 |         });
  618 | 
  619 |         await test.step('16. caches du client : coquille hors ligne seulement, rien de /api/ ; route des codes jamais servie hors ligne', async () => {
  620 |             const page = swClient;
  621 |             if (!page) throw new Error('contexte du client avec service worker absent');
  622 |             const keys = await page.evaluate(async () => (await caches.keys()).sort());
  623 |             expect(keys, `caches du client : seul ${OFFLINE_CACHE} attendu`).toEqual([OFFLINE_CACHE]);
  624 |             const urls = await page.evaluate(async (name) => (await (await caches.open(name)).keys()).map((r) => r.url), OFFLINE_CACHE);
  625 |             const forbidden = urls.filter((u) => {
  626 |                 const url = new URL(u);
  627 |                 return url.pathname.startsWith('/api/') || url.searchParams.has('_rsc');
  628 |             });
  629 |             expect(forbidden, `aucune URL /api/ ni _rsc dans ${OFFLINE_CACHE} (${urls.length} entrée(s))`).toEqual([]);
  630 |             expect(swApiResponses, 'aucune réponse /api/ servie par le service worker').toEqual([]);
  631 |             await page.context().setOffline(true);
  632 |             const outcome = await page.evaluate(async (id) => {
  633 |                 try {
  634 |                     const r = await fetch(`/api/tickets/${id}/offline-codes`, { cache: 'no-store' });
  635 |                     return `servi (HTTP ${r.status})`;
  636 |                 } catch (err) {
  637 |                     return `rejeté (${err instanceof Error ? err.message : String(err)})`;
  638 |                 }
  639 |             }, e3Tickets[0]);
  640 |             expect(outcome, 'hors ligne, la route des codes n’est jamais servie depuis un cache').toMatch(/^rejeté/);
  641 |         });
  642 |     } finally {
  643 |         // Lot 7 (étape 11) : réglage access.scan_window_before_hours remis, même après un échec
  644 |         if (e3) restoreTerrainSetting(e3);
  645 |         const notices = guards.flatMap(({ role, guard }) => guard.nonBlockingIssues().map((i) => `${role} : ${i}`));
  646 |         if (notices.length > 0) console.log(`[e2e][fumée] avertissements non bloquants du navigateur :\n${notices.join('\n')}`);
  647 |         const issues = guards.flatMap(({ role, guard }) => guard.blockingIssues().map((i) => `${role} : ${i}`));
  648 |         if (issues.length > 0) {
  649 |             await testInfo.attach('erreurs-navigateur.txt', { body: issues.join('\n'), contentType: 'text/plain' });
  650 |             console.log(`[e2e][fumée] erreurs observées dans le navigateur :\n${issues.join('\n')}`);
  651 |         }
  652 |         for (const c of contexts) await c.close();
  653 |     }
  654 | });
  655 | 
  656 | test('pages et routes de développement : 404 sur next start, avec et sans session', async ({ browser }, testInfo) => {
  657 |     const anonymous = await browser.newContext(projectContextOptions(testInfo));
  658 |     await prepareContext(anonymous, 'clair');
  659 |     const signedIn = await openRoleContext(browser, testInfo, 'fumee-client');
  660 |     try {
  661 |         const seen: string[] = [];
  662 |         const expected: string[] = [];
  663 |         for (const [who, context] of [['sans session', anonymous], ['avec session', signedIn]] as const) {
  664 |             for (const [method, url] of [['GET', '/dev/paiements'], ['GET', '/api/dev/samirpay/x'], ['POST', '/api/dev/samirpay/x']] as const) {
  665 |                 const res = await context.request.fetch(url, { method, maxRedirects: 0 });
  666 |                 seen.push(`${who} ${method} ${url} : ${res.status()}`);
  667 |                 expected.push(`${who} ${method} ${url} : 404`);
  668 |             }
  669 |         }
  670 |         expect(seen, 'aucune redirection vers la connexion, aucun 401 : ces adresses n’existent pas sur un build').toEqual(expected);
  671 |     } finally {
  672 |         await anonymous.close();
  673 |         await signedIn.close();
  674 |     }
  675 | });
  676 | 
  677 | // Design 1d (points 5 et 10) : image d'aperçu de partage (publié seulement) et retour arrière à la même position
  678 | test('design 1d : aperçu de partage d’un événement publié, aucun pour un annulé ; retour arrière à la même place', async ({ browser }, testInfo) => {
  679 |     const anonymous = await browser.newContext(projectContextOptions(testInfo));
  680 |     await prepareContext(anonymous, 'clair');
  681 |     try {
  682 |         // Imports ici (et pas en tête) : les lignes du fichier citées par la recette (docs/recette-billetterie.md) ne bougent pas
  683 |         const fs = await import('node:fs');
  684 |         const path = await import('node:path');
  685 |         const { CAPTURES_DIR, readDemoIds } = await import('./support/demo-ids');
  686 |         const demo = readDemoIds();
  687 |         const ok = await anonymous.request.get(`/api/events/${demo.events.ceSoir.id}/apercu`);
  688 |         expect(ok.status()).toBe(200);
  689 |         expect(ok.headers()['content-type']).toBe('image/png');
  690 |         const png = await ok.body();
  691 |         fs.mkdirSync(CAPTURES_DIR, { recursive: true });
  692 |         fs.writeFileSync(path.join(CAPTURES_DIR, 'apercu-partage__ce-soir.png'), png);
  693 |         const cancelled = await anonymous.request.get(`/api/events/${demo.events.annule.id}/apercu`);
  694 |         expect(cancelled.status()).toBe(404);
  695 |         expect(cancelled.headers()['content-type'] ?? '').not.toContain('image');
  696 | 
  697 |         const page = await anonymous.newPage();
  698 |         await page.goto('/explore');
> 699 |         await expect(page.getByRole('heading', { name: /^explorer les événements$/i })).toBeVisible({ timeout: 30_000 });
      |                                                                                         ^ Error: expect(locator).toBeVisible() failed
  700 |         const max = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  701 |         const target = Math.max(0, Math.min(600, max - 20));
  702 |         await page.evaluate((y) => window.scrollTo(0, y), target);
  703 |         await page.waitForTimeout(300);
  704 |         const links = page.locator('a[data-ev-card-link]');
  705 |         const count = await links.count();
  706 |         let chosen = -1;
  707 |         for (let i = 0; i < count && chosen < 0; i++) {
  708 |             const box = await links.nth(i).boundingBox();
  709 |             if (box && box.y > 120 && box.y + box.height < (page.viewportSize()?.height ?? 800) - 40) chosen = i;
  710 |         }
  711 |         expect(chosen, 'une carte visible sous l’en-tête').toBeGreaterThanOrEqual(0);
  712 |         const link = links.nth(chosen);
  713 |         const before = (await link.boundingBox())!.y;
  714 |         const scrollBefore = await page.evaluate(() => window.scrollY);
  715 |         await link.click();
  716 |         await page.waitForURL(/\/events\//, { timeout: 30_000 });
  717 |         await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 30_000 });
  718 |         await page.goBack();
  719 |         await expect(page.getByRole('heading', { name: /^explorer les événements$/i })).toBeVisible({ timeout: 30_000 });
  720 |         await page.waitForTimeout(800);
  721 |         const after = (await page.locator('a[data-ev-card-link]').nth(chosen).boundingBox())!.y;
  722 |         const scrollAfter = await page.evaluate(() => window.scrollY);
  723 |         console.log(`[e2e][design 1d] retour arrière : défilement ${scrollBefore} → ${scrollAfter} ; carte à ${Math.round(before)} px → ${Math.round(after)} px du haut`);
  724 |         expect(Math.abs(after - before)).toBeLessThan(40);
  725 |     } finally {
  726 |         await anonymous.close();
  727 |     }
  728 | });
  729 | 
```
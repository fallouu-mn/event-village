# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: terrain.spec.ts >> 10. lot hors ligne : réponse compressée en gzip, moins de 40 000 octets transférés
- Location: e2e/terrain.spec.ts:828:5

# Error details

```
Error: corps transféré plus petit que le corps décompressé

expect(received).toBeLessThan(expected)

Expected: < 16424
Received:   16452
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 6 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "6"
          - button "Basculer le thème" [ref=e21] [cursor=pointer]
          - link "Mon profil (Awa Client)" [ref=e25] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e26]: AC
      - main [ref=e28]:
        - generic [ref=e30]:
          - generic [ref=e32]:
            - generic [ref=e33]:
              - status [ref=e35]: En direct
              - heading "Mes billets" [level=1] [ref=e37]
              - paragraph [ref=e38]: "Présentez le QR code à l’entrée : il se renouvelle tout seul. Glissez d’un billet à l’autre, et touchez le QR pour l’afficher en grand."
            - generic [ref=e39]:
              - link "Mes billets sans réseau" [ref=e40] [cursor=pointer]:
                - /url: /billet/hors-ligne
              - button "Comment marche le transfert ?" [ref=e48] [cursor=pointer]
              - link "Réserver un billet" [ref=e54] [cursor=pointer]:
                - /url: /explore
          - tablist "Filtrer mes billets" [ref=e61]:
            - tab "À venir" [selected] [ref=e62] [cursor=pointer]
            - tab "Tous mes billets" [ref=e64] [cursor=pointer]
            - tab "Historique" [ref=e66] [cursor=pointer]
            - tab "Reçus" [ref=e68] [cursor=pointer]
          - tabpanel "À venir" [ref=e70]:
            - region "Billets à venir" [ref=e71]:
              - generic [ref=e72]:
                - paragraph [ref=e73]: Billet 1 sur 7
                - generic [ref=e74]:
                  - button "Billet précédent" [disabled] [ref=e75]
                  - button "Billet suivant" [ref=e79] [cursor=pointer]
              - 'list "Billets à venir : glissez ou utilisez les flèches pour passer d’un billet à l’autre" [ref=e83]':
                - listitem [ref=e84]:
                  - article "Billet pour Terrain — cache sans api 09.09.25" [ref=e86]:
                    - generic [ref=e87]:
                      - generic [ref=e88]:
                        - generic [ref=e91]:
                          - paragraph [ref=e92]:
                            - generic [ref=e93]: "Catégorie :"
                            - text: Entrée libre
                          - heading "Terrain — cache sans api 09.09.25" [level=2] [ref=e94]
                          - paragraph [ref=e95]: Orga A (test)
                        - generic [ref=e96]:
                          - 'generic "Billet valable : présentez son code d’entrée au contrôle." [ref=e97]': Valable
                          - generic [ref=e100]: Dans 19 h 58 min
                      - generic [ref=e107]:
                        - generic [ref=e108]:
                          - generic [ref=e109]:
                            - term [ref=e110]: Date
                            - definition [ref=e111]: 02 DÉC 2026
                          - generic [ref=e112]:
                            - term [ref=e113]: Heure d’accès
                            - definition [ref=e114]: 05:10
                          - generic [ref=e115]:
                            - term [ref=e116]: Lieu
                            - definition [ref=e117]: Esplanade des Parcelles Assainies
                          - generic [ref=e118]:
                            - term [ref=e119]: Prix
                            - definition [ref=e120]: Gratuit
                        - generic [ref=e121]:
                          - button "Agrandir le QR code en plein écran" [ref=e122] [cursor=pointer]:
                            - img "QR d’entrée dynamique" [ref=e123]
                          - paragraph [ref=e126]:
                            - generic [ref=e127]: "Numéro du billet :"
                            - text: TCK-20261201-76C86ABE20
                          - paragraph [ref=e128]: Touchez le QR pour l’agrandir.
                          - generic [ref=e129]:
                            - generic [ref=e130]:
                              - generic [ref=e131]: Code renouvelé toutes les 20 s
                              - generic [ref=e133]:
                                - generic [aria-hidden] [ref=e134]: 12 s
                                - generic [ref=e135]: Nouveau code dans 12 secondes
                            - paragraph [ref=e136]: Une capture d’écran n’est pas acceptée au contrôle.
                            - paragraph [ref=e137]:
                              - generic [ref=e142]: "Sans téléphone : numéro du billet et pièce d’identité au contrôle."
                          - status [ref=e144]:
                            - generic [ref=e147]: Ouvrez ce billet avec du réseau avant d’arriver
                          - paragraph [ref=e148]:
                            - generic [ref=e152]: Billet authentique, émis par Event Village
                    - generic [ref=e153]:
                      - button "Transférer" [ref=e154] [cursor=pointer]
                      - button "Partager le lien de l’événement sur WhatsApp" [ref=e160] [cursor=pointer]:
                        - generic [ref=e164]: WhatsApp
                      - button "Partager ou copier le lien de l’événement" [ref=e165] [cursor=pointer]:
                        - generic [ref=e173]: Lien
                      - button "Télécharger le billet en PDF" [ref=e174] [cursor=pointer]:
                        - generic [ref=e179]: PDF
                      - group "Ajouter à mon agenda" [ref=e180]:
                        - button "Ajouter à mon agenda" [ref=e181] [cursor=pointer]
                        - button "Google Agenda" [ref=e186] [cursor=pointer]
                      - button "Aide au transfert" [ref=e188] [cursor=pointer]
                - listitem [ref=e194]:
                  - article "Billet pour Terrain — écart -5 min 09.08.38" [ref=e195]:
                    - 'button "Catégorie : Entrée libre Terrain — écart -5 min 09.08.38 02 DÉC 2026 · 05:10 · Esplanade des Parcelles Assainies Numéro du billet : TCK-20261201-4775E5A421 Afficher le billet" [ref=e196] [cursor=pointer]':
                      - generic [ref=e197]:
                        - generic [ref=e198]: "Catégorie :"
                        - text: Entrée libre
                      - generic [ref=e199]: Terrain — écart -5 min 09.08.38
                      - generic [ref=e200]: 02 DÉC 2026 · 05:10 · Esplanade des Parcelles Assainies
                      - generic [ref=e201]:
                        - generic [ref=e202]: "Numéro du billet :"
                        - text: TCK-20261201-4775E5A421
                      - generic [ref=e203]: Afficher le billet
                - listitem [ref=e206]:
                  - article "Billet pour Terrain — écart +5 min 09.07.50" [ref=e207]:
                    - 'button "Catégorie : Entrée libre Terrain — écart +5 min 09.07.50 02 DÉC 2026 · 05:10 · Esplanade des Parcelles Assainies Numéro du billet : TCK-20261201-B722185F5F Afficher le billet" [ref=e208] [cursor=pointer]':
                      - generic [ref=e209]:
                        - generic [ref=e210]: "Catégorie :"
                        - text: Entrée libre
                      - generic [ref=e211]: Terrain — écart +5 min 09.07.50
                      - generic [ref=e212]: 02 DÉC 2026 · 05:10 · Esplanade des Parcelles Assainies
                      - generic [ref=e213]:
                        - generic [ref=e214]: "Numéro du billet :"
                        - text: TCK-20261201-B722185F5F
                      - generic [ref=e215]: Afficher le billet
                - listitem [ref=e218]:
                  - article "Billet pour Terrain — fumee prolongee 09.06.41" [ref=e219]:
                    - 'button "Catégorie : Entrée générale Terrain — fumee prolongee 09.06.41 02 DÉC 2026 · 05:10 · Esplanade des Parcelles Assainies Numéro du billet : TCK-20261201-81BCFDFEB2 Afficher le billet" [ref=e220] [cursor=pointer]':
                      - generic [ref=e221]:
                        - generic [ref=e222]: "Catégorie :"
                        - text: Entrée générale
                      - generic [ref=e223]: Terrain — fumee prolongee 09.06.41
                      - generic [ref=e224]: 02 DÉC 2026 · 05:10 · Esplanade des Parcelles Assainies
                      - generic [ref=e225]:
                        - generic [ref=e226]: "Numéro du billet :"
                        - text: TCK-20261201-81BCFDFEB2
                      - generic [ref=e227]: Afficher le billet
                - listitem [ref=e230]:
                  - article "Billet pour Terrain — fumee prolongee 09.06.41" [ref=e231]:
                    - 'button "Catégorie : Entrée générale Terrain — fumee prolongee 09.06.41 02 DÉC 2026 · 05:10 · Esplanade des Parcelles Assainies Numéro du billet : TCK-20261201-E184670C42 Afficher le billet" [ref=e232] [cursor=pointer]':
                      - generic [ref=e233]:
                        - generic [ref=e234]: "Catégorie :"
                        - text: Entrée générale
                      - generic [ref=e235]: Terrain — fumee prolongee 09.06.41
                      - generic [ref=e236]: 02 DÉC 2026 · 05:10 · Esplanade des Parcelles Assainies
                      - generic [ref=e237]:
                        - generic [ref=e238]: "Numéro du billet :"
                        - text: TCK-20261201-E184670C42
                      - generic [ref=e239]: Afficher le billet
                - listitem [ref=e242]:
                  - article "Billet pour Terrain — taille du lot 09.12.07" [ref=e243]:
                    - 'button "Catégorie : Entrée libre Terrain — taille du lot 09.12.07 02 DÉC 2026 · 05:15 · Esplanade des Parcelles Assainies Numéro du billet : TCK-20261201-4DB6AC3204 Afficher le billet" [ref=e244] [cursor=pointer]':
                      - generic [ref=e245]:
                        - generic [ref=e246]: "Catégorie :"
                        - text: Entrée libre
                      - generic [ref=e247]: Terrain — taille du lot 09.12.07
                      - generic [ref=e248]: 02 DÉC 2026 · 05:15 · Esplanade des Parcelles Assainies
                      - generic [ref=e249]:
                        - generic [ref=e250]: "Numéro du billet :"
                        - text: TCK-20261201-4DB6AC3204
                      - generic [ref=e251]: Afficher le billet
                - listitem [ref=e254]:
                  - article "Billet pour TEST Concert A (publié, à venir)" [ref=e255]:
                    - 'button "Catégorie : Standard TEST Concert A (publié, à venir) 31 DÉC 2026 · 20:00 · Salle de test, Dakar Numéro du billet : TCK-FIXTURE-CLIENT-A-1 Afficher le billet" [ref=e256] [cursor=pointer]':
                      - generic [ref=e257]:
                        - generic [ref=e258]: "Catégorie :"
                        - text: Standard
                      - generic [ref=e259]: TEST Concert A (publié, à venir)
                      - generic [ref=e260]: 31 DÉC 2026 · 20:00 · Salle de test, Dakar
                      - generic [ref=e261]:
                        - generic [ref=e262]: "Numéro du billet :"
                        - text: TCK-FIXTURE-CLIENT-A-1
                      - generic [ref=e263]: Afficher le billet
          - status [ref=e274]
    - navigation "Navigation rapide":
      - generic [ref=e275]:
        - link "Accueil" [ref=e277] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e283] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e289] [cursor=pointer]:
          - /url: /tickets
        - link "Avis (nouvelles notifications)" [ref=e294] [cursor=pointer]:
          - /url: /notifications
          - generic [ref=e300]:
            - text: Avis
            - generic [ref=e301]: (nouvelles notifications)
        - link "Portefeuille" [ref=e302] [cursor=pointer]:
          - /url: /wallet
  - alert [ref=e308]
```

# Test source

```ts
  756 |         expect(db4.scans.filter((r) => r.accepted).length, `billet 4 : une seule entrée acceptée : ${JSON.stringify(db4.scans)}`).toBe(1);
  757 |         expect(db4.scans.filter((r) => r.result === 'already_used').length, `billet 4 : aucune ligne already_used : ${JSON.stringify(db4.scans)}`).toBe(0);
  758 |         expect(db4.ticket.status).toBe('UTILISE');
  759 |         await expectDoorCount(page, 4, 'après le renvoi du billet 4');
  760 |         await expectResumed(page, ev.title, 'camera', 'réouverture pendant l’envoi');
  761 |     } finally {
  762 |         await s.close();
  763 |         restoreTerrainSetting(ev);
  764 |     }
  765 | });
  766 | 
  767 | // ── 8 et 9. Éléments fixes de l'interface (lot 8, 8.2 s) ───────────────────
  768 | 
  769 | test('8. barre d’achat de la fiche : collée au bas de l’écran en haut de page et à mi-page, pleine largeur', async ({ browser }, testInfo) => {
  770 |     test.setTimeout(3 * 60_000);
  771 |     const s = new Session(browser, testInfo);
  772 |     let ev: TerrainEvent | null = null;
  773 |     try {
  774 |         ev = prepareTerrainEvent('barre achat', 'client', 0, { priceFcfa: 5000 });
  775 |         const client = await s.open('fumee-client');
  776 |         await client.page.goto(`/events/${ev.eventId}`);
  777 |         await client.page.getByRole('button', { name: /^ajouter un billet entrée générale/i }).click();
  778 |         await expectBuyBarAnchored(client.page, 'fiche de l’événement');
  779 |     } finally {
  780 |         await s.close();
  781 |         restoreTerrainSetting(ev);
  782 |     }
  783 | });
  784 | 
  785 | test('9. résultat du scanner : plein écran égal à la fenêtre, page défilée de force', async ({ browser }, testInfo) => {
  786 |     test.setTimeout(3 * 60_000);
  787 |     const s = new Session(browser, testInfo);
  788 |     let ev: TerrainEvent | null = null;
  789 |     try {
  790 |         ev = prepareTerrainEvent('plein ecran', 'client-bis', 1);
  791 |         const holder = await s.holder('fumee-client-bis');
  792 |         const ctl = await s.open('fumee-controleur', { probe: true });
  793 |         await openScanner(ctl.page, ev.title);
  794 |         // Code refusé : l'écran reste 3 s, le temps de la mesure, et le billet ne change pas d'état
  795 |         await presentPayload(ctl.page, forgedPayload(await livePayload(holder, ev.tickets[0].id)), 'code qui ne se vérifie pas');
  796 |         const box = await ctl.page.evaluate(() => {
  797 |             const overlay = document.querySelector('[data-scan-state="result"]');
  798 |             if (!overlay) return null;
  799 |             document.body.style.minHeight = '3000px';
  800 |             window.scrollTo({ top: 1000, behavior: 'instant' });
  801 |             const r = overlay.getBoundingClientRect();
  802 |             // Diagnostic (runs 342, 367, 371 : scrollY 0) : élément qui défile, débordements et hauteurs de <html> et <body>
  803 |             const cs = (el: Element) => { const c = getComputedStyle(el); return `${c.overflowX}/${c.overflowY} h=${c.height} min=${c.minHeight} max=${c.maxHeight} d=${c.display} pos=${c.position} contain=${c.contain} cls=${el.getAttribute("class")}`; };
  804 |             const diag = {
  805 |                 scrolling: document.scrollingElement?.tagName ?? null,
  806 |                 scrollTop: document.scrollingElement?.scrollTop ?? null,
  807 |                 htmlScrollHeight: document.documentElement.scrollHeight,
  808 |                 html: cs(document.documentElement), body: cs(document.body),
  809 |                 bodyInline: document.body.getAttribute('style'), htmlInline: document.documentElement.getAttribute('style'),
  810 |             };
  811 |             return { scrollY: window.scrollY, top: r.top, bottom: r.bottom, left: r.left, right: r.right, innerWidth: window.innerWidth, innerHeight: window.innerHeight, diag };
  812 |         });
  813 |         if (!box) throw new Error('plein écran du scanner fermé avant la mesure');
  814 |         const seen = JSON.stringify(box);
  815 |         expect(box.scrollY, `page défilée de force : ${seen}`).toBeGreaterThan(0);
  816 |         expect({ top: Math.round(box.top), left: Math.round(box.left), right: Math.round(box.right), bottom: Math.round(box.bottom) }, `rectangle du plein écran : ${seen}`)
  817 |             .toEqual({ top: 0, left: 0, right: box.innerWidth, bottom: box.innerHeight });
  818 |     } finally {
  819 |         await s.close();
  820 |         restoreTerrainSetting(ev);
  821 |     }
  822 | });
  823 | 
  824 | // ── 10. Taille réelle du lot hors ligne (lot 8, 8.2 x) ─────────────────────
  825 | 
  826 | const OFFLINE_LOT_MAX_ENCODED = 40_000;
  827 | 
  828 | test('10. lot hors ligne : réponse compressée en gzip, moins de 40 000 octets transférés', async ({ browser }, testInfo) => {
  829 |     test.setTimeout(3 * 60_000);
  830 |     const s = new Session(browser, testInfo);
  831 |     let ev: TerrainEvent | null = null;
  832 |     try {
  833 |         ev = prepareTerrainEvent('taille du lot', 'client', 1);
  834 |         const ticket = ev.tickets[0];
  835 |         const client = await s.open('fumee-client');
  836 |         const lotPath = `/api/tickets/${ticket.id}/offline-codes`;
  837 |         const responded = client.page.waitForResponse((r) => new URL(r.url()).pathname === lotPath && r.request().method() === 'GET', { timeout: 45_000 });
  838 |         await client.page.goto('/tickets');
  839 |         const res = await responded;
  840 |         await res.finished();
  841 |         expect(res.status(), `téléchargement automatique du lot ${lotPath}`).toBe(200);
  842 |         const encoding = (await res.allHeaders())['content-encoding'] ?? null;
  843 |         const sizes = await res.request().sizes();
  844 |         // Ni content-length (absent en chunked), ni APIRequestContext : seule la mesure du navigateur dit ce qui a transité
  845 |         await expect.poll(() => client.page.evaluate((p) => performance.getEntriesByType('resource').filter((e) => new URL(e.name).pathname === p).length, lotPath), {
  846 |             message: 'mesure du navigateur (Resource Timing) du téléchargement du lot', timeout: 10_000,
  847 |         }).toBeGreaterThan(0);
  848 |         const timing = await client.page.evaluate((p) => {
  849 |             const entry = performance.getEntriesByType('resource').find((e) => new URL(e.name).pathname === p) as PerformanceResourceTiming;
  850 |             return { encodedBodySize: entry.encodedBodySize, decodedBodySize: entry.decodedBodySize, transferSize: entry.transferSize };
  851 |         }, lotPath);
  852 |         console.log(`[HORS-LIGNE-TRANSFERE] content-encoding=${encoding ?? 'aucun'} encodedBodySize=${timing.encodedBodySize} decodedBodySize=${timing.decodedBodySize} `
  853 |             + `transferSize=${timing.transferSize} responseBodySize=${sizes.responseBodySize} responseHeadersSize=${sizes.responseHeadersSize}`);
  854 |         expect(timing.decodedBodySize, 'taille décompressée du lot lue par le navigateur').toBeGreaterThan(0);
  855 |         expect.soft(encoding, 'en-tête content-encoding de la réponse du lot').toBe('gzip');
> 856 |         expect.soft(timing.encodedBodySize, 'corps transféré plus petit que le corps décompressé').toBeLessThan(timing.decodedBodySize);
      |                                                                                                    ^ Error: corps transféré plus petit que le corps décompressé
  857 |         expect.soft(timing.encodedBodySize, `corps transféré sous ${OFFLINE_LOT_MAX_ENCODED} octets`).toBeLessThan(OFFLINE_LOT_MAX_ENCODED);
  858 |     } finally {
  859 |         await s.close();
  860 |         restoreTerrainSetting(ev);
  861 |     }
  862 | });
  863 | 
  864 | // ── 11. Scan repris sans ligne en base (lot 8, 8.2 e) ──────────────────────
  865 | 
  866 | test('11. lecture jamais arrivée au serveur : au retour, « non traité », pas de « Résultat retrouvé », billet intact', async ({ browser }, testInfo) => {
  867 |     test.setTimeout(4 * 60_000);
  868 |     const s = new Session(browser, testInfo);
  869 |     let ev: TerrainEvent | null = null;
  870 |     try {
  871 |         ev = prepareTerrainEvent('renvoi seulement', 'client-bis', 1);
  872 |         const ticket = ev.tickets[0];
  873 |         const holder = await s.holder('fumee-client-bis');
  874 |         const ctl = await s.open('fumee-controleur', { probe: true });
  875 |         const page = ctl.page;
  876 |         await openScanner(page, ev.title);
  877 | 
  878 |         const keys: Array<string | null> = [];
  879 |         page.on('request', (req) => {
  880 |             if (req.method() === 'POST' && new URL(req.url()).pathname === '/api/controller/scan') keys.push(req.headers()['idempotency-key'] ?? null);
  881 |         });
  882 | 
  883 |         // Toute lecture est coupée AVANT le serveur (aucun route.fetch) ; la première attend que l'application soit sortie
  884 |         let blocked = 0;
  885 |         let releaseAbort: () => void = () => undefined;
  886 |         const abortGate = new Promise<void>((resolve) => { releaseAbort = resolve; });
  887 |         const blockBeforeServer = async (route: Route): Promise<void> => {
  888 |             if (route.request().method() !== 'POST') {
  889 |                 await route.fallback();
  890 |                 return;
  891 |             }
  892 |             blocked += 1;
  893 |             if (blocked === 1) await abortGate;
  894 |             await route.abort('timedout');
  895 |         };
  896 |         await page.route('**/api/controller/scan', blockBeforeServer);
  897 |         const errorsBefore = await probePostErrors(page);
  898 |         await presentPayloadNoResult(page, await livePayload(holder, ticket.id), 'renvoi seulement : lecture coupée avant le serveur');
  899 |         await expect.poll(() => blocked, { message: 'lecture interceptée avant le serveur', timeout: 20_000 }).toBe(1);
  900 |         await setVisibility(page, 'hidden'); // l'application passe en arrière-plan pendant l'envoi
  901 |         releaseAbort();
  902 |         await expect.poll(async () => (await probePostErrors(page)) - errorsBefore, {
  903 |             message: 'trois essais sans réponse (même clé)', timeout: 30_000,
  904 |         }).toBeGreaterThanOrEqual(3);
  905 |         await expect.poll(() => pendingScanKeys(page), { message: 'scan gardé sur l’appareil avec sa clé', timeout: 10_000 }).toEqual([keys[0]]);
  906 |         const blockedTotal = blocked;
  907 |         await page.unroute('**/api/controller/scan', blockBeforeServer);
  908 | 
  909 |         const resumed = page.waitForRequest((r) => r.method() === 'POST' && new URL(r.url()).pathname === '/api/controller/scan', { timeout: 20_000 });
  910 |         await setVisibility(page, 'visible'); // retour au premier plan : le scan est renvoyé
  911 |         const body = (await resumed).postDataJSON() as Record<string, unknown>;
  912 | 
  913 |         expect.soft(body.replayOnly, `renvoi au retour : indicateur replayOnly dans le corps (${blockedTotal} envois coupés avant)`).toBe(true);
  914 |         await expect.soft(page.locator('[data-scan-result="not_processed"]').first(), 'renvoi d’une lecture que le serveur n’a jamais reçue : « non traité »').toBeVisible({ timeout: 30_000 });
  915 |         await expect.soft(page.getByText(/résultat retrouvé/i), 'jamais « Résultat retrouvé » : aucune lecture d’origine').toHaveCount(0);
  916 |         expect.soft(new Set(keys).size, `même clé pour la lecture et son renvoi : ${JSON.stringify(keys)}`).toBe(1);
  917 |         const db = ticketScans(ticket.id);
  918 |         expect(db.ticket.status, `billet ${ticket.number} intact : rien n’a été composté par le renvoi`).toBe('VALIDE');
  919 |         expect(db.scans, 'aucune ligne ticket_scans pour ce billet').toEqual([]);
  920 |         await expect.poll(() => pendingScanKeys(page), { message: 'scan en attente effacé au verdict', timeout: 10_000 }).toEqual([]);
  921 |     } finally {
  922 |         await s.close();
  923 |         restoreTerrainSetting(ev);
  924 |     }
  925 | });
  926 | 
  927 | // ── 12. Écart de caisse (lot 8, 8.2 f) ─────────────────────────────────────
  928 | 
  929 | /** Permission espèces du contrôleur A sur cet événement : prepareTerrainEvent l'affecte sans elle. */
  930 | async function allowControllerCash(ev: TerrainEvent): Promise<void> {
  931 |     const { data, error } = await serviceClient().from('event_controllers').update({ can_accept_cash: true })
  932 |         .eq('event_id', ev.eventId).eq('user_id', ev.controllerUserId).select('user_id');
  933 |     if (error) throw new Error(`permission espèces du contrôleur A sur ${ev.eventId} : ${error.message}`);
  934 |     if ((data ?? []).length !== 1) throw new Error(`affectation du contrôleur A sur ${ev.eventId} introuvable`);
  935 | }
  936 | 
  937 | /**
  938 |  * Lot 9 bis (R42, A11) : PIN régisseur de l'événement, généré par l'organisateur A comme à l'écran du pilotage
  939 |  * (POST /api/partner/events/[id]/regisseur-pin, { confirm: true }), lu une fois dans la réponse.
  940 |  */
  941 | async function regisseurPinOf(s: Session, eventId: string): Promise<string> {
  942 |     const organizer = await s.holder('fumee-organisateur');
  943 |     const out = await organizer.evaluate(async (id) => {
  944 |         const res = await fetch(`/api/partner/events/${id}/regisseur-pin`, {
  945 |             method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ confirm: true }), cache: 'no-store',
  946 |         });
  947 |         return { status: res.status, text: await res.text() };
  948 |     }, eventId);
  949 |     if (out.status !== 200) throw new Error(`PIN régisseur de ${eventId} : HTTP ${out.status} ${out.text.slice(0, 200)}`);
  950 |     const pin = String((JSON.parse(out.text) as { pin?: unknown }).pin ?? '');
  951 |     if (!/^\d{4,8}$/.test(pin)) throw new Error(`PIN régisseur de ${eventId} : réponse sans PIN lisible`);
  952 |     return pin;
  953 | }
  954 | 
  955 | test('12. clôture de caisse avec écart, sans réponse imposée : refus 400, écart du serveur affiché, puis clôture juste', async ({ browser }, testInfo) => {
  956 |     test.setTimeout(3 * 60_000);
```
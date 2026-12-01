# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: terrain.spec.ts >> 13. réseau coupé : billet affiché, aucun script en échec, client Supabase jamais demandé hors ligne, chargé au retour du réseau
- Location: e2e/terrain.spec.ts:1031:5

# Error details

```
Error: indicateur hors ligne de la carte TCK-20261201-ABCE02A92E : « available » attendu

expect(locator).toHaveAttribute(expected) failed

Locator:  locator('li, article').filter({ hasText: 'TCK-20261201-ABCE02A92E' }).last().locator('[data-ev-offline-state]')
Expected: "available"
Received: "missing"
Timeout:  45000ms

Call log:
  - indicateur hors ligne de la carte TCK-20261201-ABCE02A92E : « available » attendu locator('li, article').filter({ hasText: 'TCK-20261201-ABCE02A92E' }).last().locator('[data-ev-offline-state]') with timeout 45000ms
  - waiting for locator('li, article').filter({ hasText: 'TCK-20261201-ABCE02A92E' }).last().locator('[data-ev-offline-state]')
    93 × locator resolved to <p role="status" aria-atomic="true" data-ev-offline-state="missing" class="flex items-start gap-2 rounded-xl border px-3 py-2 text-sm font-medium leading-snug bg-warning-soft text-warning-text border-warning-border">…</p>
       - unexpected value "missing"

```

```yaml
- status: Ouvrez ce billet avec du réseau avant d’arriver
```

# Test source

```ts
  926  | 
  927  | // ── 12. Écart de caisse (lot 8, 8.2 f) ─────────────────────────────────────
  928  | 
  929  | /** Permission espèces du contrôleur A sur cet événement : prepareTerrainEvent l'affecte sans elle. */
  930  | async function allowControllerCash(ev: TerrainEvent): Promise<void> {
  931  |     const { data, error } = await serviceClient().from('event_controllers').update({ can_accept_cash: true })
  932  |         .eq('event_id', ev.eventId).eq('user_id', ev.controllerUserId).select('user_id');
  933  |     if (error) throw new Error(`permission espèces du contrôleur A sur ${ev.eventId} : ${error.message}`);
  934  |     if ((data ?? []).length !== 1) throw new Error(`affectation du contrôleur A sur ${ev.eventId} introuvable`);
  935  | }
  936  | 
  937  | /**
  938  |  * Lot 9 bis (R42, A11) : PIN régisseur de l'événement, généré par l'organisateur A comme à l'écran du pilotage
  939  |  * (POST /api/partner/events/[id]/regisseur-pin, { confirm: true }), lu une fois dans la réponse.
  940  |  */
  941  | async function regisseurPinOf(s: Session, eventId: string): Promise<string> {
  942  |     const organizer = await s.holder('fumee-organisateur');
  943  |     const out = await organizer.evaluate(async (id) => {
  944  |         const res = await fetch(`/api/partner/events/${id}/regisseur-pin`, {
  945  |             method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ confirm: true }), cache: 'no-store',
  946  |         });
  947  |         return { status: res.status, text: await res.text() };
  948  |     }, eventId);
  949  |     if (out.status !== 200) throw new Error(`PIN régisseur de ${eventId} : HTTP ${out.status} ${out.text.slice(0, 200)}`);
  950  |     const pin = String((JSON.parse(out.text) as { pin?: unknown }).pin ?? '');
  951  |     if (!/^\d{4,8}$/.test(pin)) throw new Error(`PIN régisseur de ${eventId} : réponse sans PIN lisible`);
  952  |     return pin;
  953  | }
  954  | 
  955  | test('12. clôture de caisse avec écart, sans réponse imposée : refus 400, écart du serveur affiché, puis clôture juste', async ({ browser }, testInfo) => {
  956  |     test.setTimeout(3 * 60_000);
  957  |     const s = new Session(browser, testInfo);
  958  |     let ev: TerrainEvent | null = null;
  959  |     try {
  960  |         ev = prepareTerrainEvent('ecart de caisse', 'client-bis', 1);
  961  |         await allowControllerCash(ev);
  962  |         // Lot 9 bis (R42, A11, T8) : PIN régisseur obligatoire à l'ouverture, généré par l'organisateur A (route du pilotage)
  963  |         const pin = await regisseurPinOf(s, ev.eventId);
  964  |         const ctl = await s.open('fumee-controleur', { probe: true });
  965  |         const page = ctl.page;
  966  |         await openScanner(page, ev.title);
  967  | 
  968  |         await page.getByRole('tab', { name: /^caisse$/i }).click();
  969  |         await page.getByRole('button', { name: /^ouvrir ma caisse$/i }).click();
  970  |         const opening = page.getByRole('dialog', { name: /^ouvrir ma caisse$/i });
  971  |         await expect(opening).toBeVisible();
  972  |         await opening.getByLabel(/^code pin du régisseur/i).fill(pin);
  973  |         const opened = page.waitForResponse((r) => new URL(r.url()).pathname === '/api/controller/shifts/open' && r.request().method() === 'POST');
  974  |         await opening.getByRole('button', { name: /^ouvrir la caisse$/i }).click();
  975  |         const openedRes = await opened;
  976  |         expect(openedRes.status(), `ouverture de la caisse : ${(await openedRes.text()).slice(0, 300)}`).toBe(200);
  977  | 
  978  |         await page.getByRole('button', { name: /^clôturer ma caisse$/i }).click();
  979  |         const dialog = page.getByRole('dialog', { name: /^clôturer ma caisse$/i });
  980  |         await expect(dialog).toBeVisible();
  981  |         const closeResponse = () => page.waitForResponse((r) => new URL(r.url()).pathname === '/api/controller/shifts/close' && r.request().method() === 'POST');
  982  | 
  983  |         // Rien d'encaissé : 1 000 F comptés font 1 000 F de trop
  984  |         const counted = dialog.getByLabel(/^espèces encaissées comptées/i);
  985  |         await counted.fill('1000');
  986  |         const refusal = closeResponse();
  987  |         await dialog.getByRole('button', { name: /^clôturer la caisse$/i }).click();
  988  |         const refused = await refusal;
  989  |         const refusedBody = (await refused.json()) as Record<string, unknown>;
  990  |         expect(refused.status(), `clôture avec écart : ${JSON.stringify(refusedBody)}`).toBe(400);
  991  |         expect(refusedBody.code, `clôture avec écart : ${JSON.stringify(refusedBody)}`).toBe('JUSTIFICATION_REQUIRED');
  992  |         await expect(dialog.getByText(/^écart constaté$/i)).toBeVisible();
  993  |         // Soft : la caisse est fermée ensuite, même quand l'écart n'est pas affiché
  994  |         expect.soft(refusedBody.discrepancy, 'écart renvoyé par le serveur (contrat 3.6)').toBe(1000);
  995  |         // Design 1c (E-63) : écart dit en mots, sans signe : « 1 000 F CFA de trop par rapport aux encaissements enregistrés. »
  996  |         await expect.soft(dialog.getByText(/1\s000\sF\sCFA de trop/i), 'texte « 1 000 F CFA de trop » à l’écran').toBeVisible();
  997  | 
  998  |         await counted.fill('0');
  999  |         const closed = closeResponse();
  1000 |         await dialog.getByRole('button', { name: /^clôturer la caisse$/i }).click();
  1001 |         const closedRes = await closed;
  1002 |         expect(closedRes.status(), `clôture sans écart : ${(await closedRes.text()).slice(0, 300)}`).toBe(200);
  1003 |         await expect(page.getByRole('dialog', { name: /^caisse clôturée$/i })).toBeVisible();
  1004 |     } finally {
  1005 |         await s.close();
  1006 |         restoreTerrainSetting(ev);
  1007 |     }
  1008 | });
  1009 | 
  1010 | /**
  1011 |  * Lot « poids 2 » (run 874) : billet ouvert dans le carrousel de Mes billets sans course avec l'accrochage du défilement.
  1012 |  * Le carrousel déplie lui-même le billet qui devient la position courante : faire défiler la vignette jusqu'à l'écran
  1013 |  * (ce que fait le clic) peut la remplacer par la carte pendant le clic. Ici : place du billet ramenée à l'écran, puis
  1014 |  * vignette touchée seulement si elle est encore là ; on attend ensuite la carte et son état « available ».
  1015 |  */
  1016 | async function openWalletTicketOffline(page: Page, ticketId: string, ticketNumber: string): Promise<void> {
  1017 |     const slot = page.locator(`[data-wallet-key="${ticketId}"]`);
  1018 |     await expect(slot, `place du billet ${ticketNumber} dans le carrousel`).toHaveCount(1, { timeout: 45_000 });
  1019 |     await slot.scrollIntoViewIfNeeded();
  1020 |     const thumb = slot.locator('[data-ev-ticket-thumb]').getByRole('button');
  1021 |     await expect.poll(async () => (await thumb.count()) === 0 || (await thumb.isVisible()), { timeout: 5_000 }).toBe(true);
  1022 |     if (await thumb.count() > 0) await thumb.click();
  1023 |     const card = ticketCard(page, ticketNumber);
  1024 |     await expect(card, `carte du billet ${ticketNumber} dans Mes billets`).toBeVisible({ timeout: 45_000 });
  1025 |     await expect(card.locator('[data-ev-offline-state]'), `indicateur hors ligne de la carte ${ticketNumber} : « available » attendu`)
> 1026 |         .toHaveAttribute('data-ev-offline-state', 'available', { timeout: 45_000 });
       |          ^ Error: indicateur hors ligne de la carte TCK-20261201-ABCE02A92E : « available » attendu
  1027 | }
  1028 | 
  1029 | // ── 13. Lot « poids 2 » : page hors ligne sans réseau, client Supabase chargé plus tard ─────────────────────────────
  1030 | 
  1031 | test('13. réseau coupé : billet affiché, aucun script en échec, client Supabase jamais demandé hors ligne, chargé au retour du réseau', async ({ browser }, testInfo) => {
  1032 |     test.setTimeout(4 * 60_000);
  1033 |     const s = new Session(browser, testInfo);
  1034 |     let ev: TerrainEvent | null = null;
  1035 |     try {
  1036 |         ev = prepareTerrainEvent('poids 2 hors ligne', 'client', 1);
  1037 |         const ticket = ev.tickets[0];
  1038 |         const client = await s.open('fumee-client', { serviceWorkers: 'allow' });
  1039 |         await client.page.goto('/tickets');
  1040 |         await openWalletTicketOffline(client.page, ticket.id, ticket.number);
  1041 | 
  1042 |         // Le client Supabase (morceau « ev-supabase ») n'est pas dans le premier chargement : la page servie ne le cite pas
  1043 |         // (les morceaux chargés plus tard sont ajoutés par webpack après coup, d'où la lecture du HTML servi)
  1044 |         const html = await client.page.evaluate(async () => (await fetch('/tickets', { cache: 'no-store' })).text());
  1045 |         expect(html.includes('/_next/static/chunks/'), 'HTML de Mes billets lu').toBe(true);
  1046 |         expect(/ev-supabase/.test(html), 'client Supabase absent du premier chargement de Mes billets').toBe(false);
  1047 | 
  1048 |         const scripts: string[] = [];
  1049 |         const failed: string[] = [];
  1050 |         client.page.on('request', (r) => { if (r.resourceType() === 'script') scripts.push(r.url()); });
  1051 |         client.page.on('requestfailed', (r) => { if (r.resourceType() === 'script') failed.push(`${r.url()} : ${r.failure()?.errorText ?? '?'}`); });
  1052 | 
  1053 |         await client.context.setOffline(true);
  1054 |         client.guard.freeze(); // passage hors ligne volontaire
  1055 |         const res = await client.page.goto(`${OFFLINE_PATH}?id=${ticket.id}`);
  1056 |         expect(res?.fromServiceWorker(), `${OFFLINE_PATH} hors ligne : réponse servie par le service worker`).toBe(true);
  1057 |         const qr = client.page.locator('[data-ev-qr-payload]');
  1058 |         await expect(qr, 'QR du billet affiché sans réseau').toBeVisible({ timeout: 20_000 });
  1059 |         // Temps laissé aux chargements différés (moment libre, repli de 3 s de warmWhenIdle) : rien ne doit être demandé
  1060 |         await client.page.waitForTimeout(8_000);
  1061 |         await expect(qr, 'QR toujours affiché après les chargements différés').toBeVisible();
  1062 |         console.log(`[e2e][terrain] 13. hors ligne : ${scripts.length} script(s) demandé(s), ${failed.length} en échec\n${scripts.join('\n')}`);
  1063 |         expect(failed, 'aucun script en échec sans réseau (tout ce que la page demande est dans le cache)').toEqual([]);
  1064 |         expect(scripts.filter((u) => /\/ev-supabase\./.test(u)), 'client Supabase jamais demandé sans réseau').toEqual([]);
  1065 | 
  1066 |         // Retour du réseau : le client de la session est chargé (renouvellement du jeton, autres onglets)
  1067 |         const loaded = client.page.waitForRequest((r) => /\/ev-supabase\.[0-9a-f]{8}\.js$/.test(r.url()), { timeout: 30_000 });
  1068 |         await client.context.setOffline(false);
  1069 |         const req = await loaded;
  1070 |         console.log(`[e2e][terrain] 13. retour du réseau : ${req.url()}`);
  1071 |         await expect(qr, 'QR toujours affiché au retour du réseau').toBeVisible();
  1072 |     } finally {
  1073 |         await s.close();
  1074 |         restoreTerrainSetting(ev);
  1075 |     }
  1076 | });
  1077 | 
  1078 | // ── 14. Lot « poids 2 », correctifs après contre-vérification (T1, T3) : billets hors ligne sans session ni réseau ─────
  1079 | 
  1080 | /** Cookie de session du client (entier ou morceaux .0, .1…), recollé et décodé (base64url de @supabase/ssr). */
  1081 | async function sessionCookie(context: BrowserContext): Promise<{ name: string; parts: string[]; session: Record<string, unknown> }> {
  1082 |     const all = (await context.cookies()).filter((c) => /^sb-.+-auth-token(?:\.\d+)?$/.test(c.name) && c.value);
  1083 |     expect(all.length, 'cookie de session du client présent').toBeGreaterThan(0);
  1084 |     const base = all[0].name.replace(/\.\d+$/, '');
  1085 |     const whole = all.find((c) => c.name === base);
  1086 |     const chunks = all.filter((c) => c.name !== base).sort((x, y) => Number(x.name.split('.').pop()) - Number(y.name.split('.').pop()));
  1087 |     const raw = decodeURIComponent(whole ? whole.value : chunks.map((c) => c.value).join(''));
  1088 |     expect(raw.startsWith('base64-'), 'cookie encodé par @supabase/ssr (base64-)').toBe(true);
  1089 |     const session = JSON.parse(Buffer.from(raw.slice('base64-'.length), 'base64url').toString('utf8')) as Record<string, unknown>;
  1090 |     return { name: base, parts: all.map((c) => c.name), session };
  1091 | }
  1092 | 
  1093 | test('14. réseau coupé : jeton échu puis cookie supprimé → billet gardé ; session close par le serveur → billet effacé', async ({ browser }, testInfo) => {
  1094 |     test.setTimeout(4 * 60_000);
  1095 |     const s = new Session(browser, testInfo);
  1096 |     let ev: TerrainEvent | null = null;
  1097 |     try {
  1098 |         ev = prepareTerrainEvent('poids 2 billets gardés', 'client', 1);
  1099 |         const ticket = ev.tickets[0];
  1100 |         const client = await s.open('fumee-client', { serviceWorkers: 'allow' });
  1101 |         await client.page.goto('/tickets');
  1102 |         await openWalletTicketOffline(client.page, ticket.id, ticket.number);
  1103 |         const origin = new URL(client.page.url()).origin;
  1104 |         const failed: string[] = [];
  1105 |         client.page.on('requestfailed', (r) => { if (r.resourceType() === 'script') failed.push(`${r.url()} : ${r.failure()?.errorText ?? '?'}`); });
  1106 |         const qr = client.page.locator('[data-ev-qr-payload]');
  1107 |         const missing = client.page.getByText(/n’est pas enregistré sur ce téléphone/);
  1108 |         const offlineUrl = `${OFFLINE_PATH}?id=${ticket.id}`;
  1109 | 
  1110 |         // 1. Jeton échu (cookie encore là, expires_at dépassé), sans réseau : T1 « aucune session » sans purge
  1111 |         const { name, parts, session } = await sessionCookie(client.context);
  1112 |         const expired = { ...session, expires_at: Math.floor(Date.now() / 1000) - 3_600 };
  1113 |         await client.context.clearCookies({ name: new RegExp(`^${name.replace(/[-.]/g, '\\$&')}(?:\\.\\d+)?$`) });
  1114 |         await client.context.addCookies([{ name, value: `base64-${Buffer.from(JSON.stringify(expired), 'utf8').toString('base64url')}`, url: origin }]);
  1115 |         await client.context.setOffline(true);
  1116 |         client.guard.freeze(); // passage hors ligne volontaire
  1117 |         const res = await client.page.goto(offlineUrl);
  1118 |         expect(res?.fromServiceWorker(), 'page hors ligne servie par le service worker').toBe(true);
  1119 |         await expect(qr, '1. jeton échu, sans réseau : billet affiché').toBeVisible({ timeout: 20_000 });
  1120 |         await client.page.waitForTimeout(6_000); // AuthProvider : « aucune session » annoncé, aucune purge
  1121 |         await client.page.reload();
  1122 |         await expect(qr, '1. jeton échu, sans réseau : billet toujours là après un nouveau chargement').toBeVisible({ timeout: 20_000 });
  1123 |         console.log(`[e2e][terrain] 14.1 jeton échu (cookie ${parts.join(', ')} → ${name}, expires_at dépassé), sans réseau : billet gardé`);
  1124 | 
  1125 |         // 2. Cookie supprimé (navigateur : cookie expiré ou effacé), sans réseau, sans signal du serveur : billet gardé
  1126 |         await client.context.clearCookies({ name: /^sb-.+-auth-token(?:\.\d+)?$/ });
```
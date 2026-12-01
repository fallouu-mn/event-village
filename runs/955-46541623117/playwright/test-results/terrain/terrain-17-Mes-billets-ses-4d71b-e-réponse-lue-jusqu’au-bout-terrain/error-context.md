# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: terrain.spec.ts >> 17. Mes billets, session annoncée pendant la demande du code dynamique : une seule demande, réponse lue jusqu’au bout
- Location: e2e/terrain.spec.ts:1162:5

# Error details

```
Error: première demande partie avant que la session soit connue (situation du rouge)

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Test source

```ts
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
  1127 |         await client.page.reload();
  1128 |         await expect(qr, '2. cookie supprimé : billet affiché').toBeVisible({ timeout: 20_000 });
  1129 |         await client.page.waitForTimeout(6_000); // AuthProvider : INITIAL_SESSION sans session, sessionEnded() vrai
  1130 |         await client.page.reload();
  1131 |         await expect(qr, '2. cookie supprimé, sans réseau : billet toujours là (décision T3)').toBeVisible({ timeout: 20_000 });
  1132 |         console.log('[e2e][terrain] 14.2 cookie de session supprimé, sans réseau, sans signal : billet gardé');
  1133 | 
  1134 |         // 3. (b) Session close par le serveur : signal du middleware (ev-session-close=1) : billet effacé
  1135 |         await client.context.addCookies([{ name: 'ev-session-close', value: '1', url: origin }]);
  1136 |         await client.page.reload();
  1137 |         await expect.poll(async () => {
  1138 |             await client.page.waitForTimeout(1_500);
  1139 |             await client.page.reload();
  1140 |             return (await missing.count()) > 0 && (await qr.count()) === 0;
  1141 |         }, { message: '3. session close par le serveur : le billet n’est plus sur le téléphone', timeout: 30_000 }).toBe(true);
  1142 |         const signal = (await client.context.cookies()).some((c) => c.name === 'ev-session-close' && c.value);
  1143 |         console.log(`[e2e][terrain] 14.3 signal du serveur : billet effacé ; signal consommé : ${!signal}`);
  1144 |         expect(signal, 'signal du middleware consommé par la page').toBe(false);
  1145 |         expect(failed, 'aucun script en échec sans réseau').toEqual([]);
  1146 |     } finally {
  1147 |         await s.close();
  1148 |         restoreTerrainSetting(ev);
  1149 |     }
  1150 | });
  1151 | 
  1152 | // ── 17. Lot « poids 2 », cause du rouge de la fumée (étape 5, runs 930, 940, 946, 947) : code dynamique jamais abandonné ──
  1153 | 
  1154 | /**
  1155 |  * La liste de Mes billets arrive avec la page, avant l'annonce de la session : la première carte demande son code
  1156 |  * dynamique tout de suite, avec le seul cookie. Avant la correction, l'annonce relançait le cycle de la carte (dépendances
  1157 |  * jeton et compte) : la demande déjà partie était abandonnée, sa réponse jamais lue — Playwright attendait ce corps sans
  1158 |  * fin (fumée, étape 5 : 20 min) — et une seconde demande partait (run 952, sans la correction : deux demandes, sans puis
  1159 |  * avec jeton). La première réponse est retenue 3,5 s : la session arrive à coup sûr pendant la demande (repère : première
  1160 |  * lecture du profil avec le jeton, /api/auth/me, faite par AuthProvider dès que la session est connue).
  1161 |  */
  1162 | test('17. Mes billets, session annoncée pendant la demande du code dynamique : une seule demande, réponse lue jusqu’au bout', async ({ browser }, testInfo) => {
  1163 |     test.setTimeout(3 * 60_000);
  1164 |     const s = new Session(browser, testInfo);
  1165 |     let ev: TerrainEvent | null = null;
  1166 |     try {
  1167 |         ev = prepareTerrainEvent('poids 2 code dynamique', 'client', 1);
  1168 |         const client = await s.open('fumee-client');
  1169 |         const LIVE = /\/api\/tickets\/[^/?]+\/live-code/;
  1170 |         let held = false;
  1171 |         await client.context.route(LIVE, async (route) => {
  1172 |             if (!held) {
  1173 |                 held = true;
  1174 |                 await new Promise((r) => setTimeout(r, 3_500));
  1175 |             }
  1176 |             await route.continue();
  1177 |         });
  1178 |         const sent: Array<{ at: number; bearer: boolean; path: string; request: PwRequest }> = [];
  1179 |         const responses: Array<{ at: number; r: PwResponse }> = [];
  1180 |         const marks: { sessionKnownAt: number | null } = { sessionKnownAt: null };
  1181 |         client.page.on('request', (r) => {
  1182 |             if (marks.sessionKnownAt === null && new URL(r.url()).pathname === '/api/auth/me' && r.headers().authorization) marks.sessionKnownAt = Date.now();
  1183 |             if (LIVE.test(r.url())) sent.push({ at: Date.now(), bearer: Boolean(r.headers().authorization), path: new URL(r.url()).pathname, request: r });
  1184 |         });
  1185 |         client.page.on('response', (r) => { if (LIVE.test(r.url())) responses.push({ at: Date.now(), r }); });
  1186 | 
  1187 |         await client.page.goto('/tickets');
  1188 |         await expect(client.page.getByRole('img', { name: /QR d.entrée dynamique/i }).first(), 'QR du premier billet').toBeVisible({ timeout: 20_000 });
  1189 |         // Première carte : celle de la demande retenue (les autres cartes démarrent plus tard, chacune son billet)
  1190 |         const first = sent[0];
  1191 |         await expect.poll(() => responses.some((x) => x.r.request() === first.request), { message: 'réponse de la demande retenue reçue', timeout: 10_000 }).toBe(true);
  1192 |         const { sessionKnownAt } = marks;
  1193 |         const firstResponseAt = responses.find((x) => x.r.request() === first.request)?.at ?? Date.now();
  1194 |         const sameTicket = sent.filter((x) => x.path === first.path);
  1195 |         console.log(`[e2e][terrain] 17 : ${first.path} : ${sameTicket.length} demande(s) ; jeton : ${sameTicket.map((x) => (x.bearer ? 'oui' : 'non')).join(', ')} ; session connue ${sessionKnownAt === null ? 'jamais' : `${sessionKnownAt - first.at} ms`} après la première demande, réponse retenue ${firstResponseAt - first.at} ms après`);
  1196 | 
> 1197 |         expect(first.bearer, 'première demande partie avant que la session soit connue (situation du rouge)').toBe(false);
       |                                                                                                               ^ Error: première demande partie avant que la session soit connue (situation du rouge)
  1198 |         expect(sessionKnownAt, 'session connue pendant la demande retenue').not.toBeNull();
  1199 |         expect(sessionKnownAt ?? Number.POSITIVE_INFINITY, 'session connue pendant la demande retenue').toBeLessThan(firstResponseAt);
  1200 |         expect(sameTicket.filter((x) => x.at <= firstResponseAt).length, 'aucune seconde demande pendant la première : l’arrivée de la session ne relance pas le cycle').toBe(1);
  1201 |         for (const { r } of responses) {
  1202 |             const read = await Promise.race([
  1203 |                 r.body().then(() => 'lue'),
  1204 |                 new Promise<string>((res) => setTimeout(() => res('jamais finie'), 5_000)),
  1205 |             ]);
  1206 |             expect(read, `réponse ${new URL(r.url()).pathname} lue jusqu’au bout (aucune demande abandonnée)`).toBe('lue');
  1207 |         }
  1208 |     } finally {
  1209 |         await s.close();
  1210 |         restoreTerrainSetting(ev);
  1211 |     }
  1212 | });
  1213 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hydratation.responsive.spec.ts >> hydratation · sombre · 390 px · flux retardé : fin du document après le début de l'hydratation
- Location: e2e/hydratation.responsive.spec.ts:260:13

# Error details

```
Error: erreurs d'hydratation, flux retardé (sombre, 390 px)

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 59

- Array []
+ Array [
+   "sombre · 390 px · explorer (anonyme) · fin du flux à +600 ms, morceaux de page à +2000 ms · chargement 1/3 :
+   exception sur /explore : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.
+   écart à 2057 ms : Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors a
+     pile : rD (/_next/static/chunks/4bd1b696-bad92808725a934a.js:1:35063) | oq (/_next/static/chunks/4bd1b696-bad92808725a934a.js:1:84567) | iw (/_next/static/chunks/4bd1b696-bad92808725a934a.js:1:114962) | /_next/static/chunks/4bd1b696-bad92808725a934a.js:1:110323 | iu (/_next/static/chunks/4bd1b696-bad92808725a934a.js:1:110832) | iX (/_next/static/chunks/4bd1b696-bad92808725a934a.js:1:132935)
+     dernier nœud rattaché : path
+       chemin : body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > header.sticky.top-0.z-20.flex > div.flex.flex-shrink-0.items-center.gap-1.5 > div.relative.hidden.lg:block > button.flex.min-h-11.items-center.rounded-full[type=\"button\"] > svg.lucide.lucide-chevron-down.transition-transform.duration-200 > path
+       précédé de : null
+       html : <path d=\"m6 9 6 6 6-6\"></path>
+       composants parents : path < svg < Symbol(react.forward_ref){ref,iconNode,className,size,aria-hidden} < ChevronDown{size,aria-hidden,className} < button < div < V{pathname,loggedIn,avatar,displayName,subtitle,sections,onSignOut,themeToggle} < div < header < div < div < et < Symbol(react.context){value} < f < Symbol(react.context){value} < d < Symbol(react.context){value} < D < body < html < tag7{0,1} < __next_root_layout_boundary__ < s{router} < f < s{pathname,errorComponent,errorStyles,errorScripts} < f{errorComponent,errorStyles,errorScripts} < i{errorComponent,errorStyles} < Symbol(react.context){value} < Symbol(react.context){value} < Symbol(react.context){value}
+     suivant (non rattaché) : main.mx-auto.w-full.max-w-7xl.flex-1
+       chemin : body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1
+       précédé de : header.sticky.top-0.z-20.flex
+       html : <main class=\"mx-auto w-full max-w-7xl flex-1 p-4 pb-28 sm:p-6 sm:pb-28 lg:p-8\"><div class=\"ev-page-enter\"><!--$--><div class=\"space-y-6 pb-24 lg:pb-12\"><header class=\"flex flex-col gap-3 pb-4 sm:pb-6\"><div class=\"flex flex-wrap items-start justify-between gap-x-6 gap-y-3\"><div class=\"min-w-0 flex-1 basis-64\"><h1 class=\"break-words text-2xl font-bold leading-tight tracking-tight text-foreground-strong sm:text-3xl\">Explorer les événements</h1><p class=\"mt-1.5 max-w-prose text-base leading-relaxed 
+       composants parents : enfants du parent (✓ = rattaché) : header.sticky.top-0.z-20.flex ✓ | main.mx-auto.w-full.max-w-7xl.flex-1 ;; composants du parent : (parent sans composant)
+     suivant (non rattaché) : div.ev-page-enter
+       chemin : body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter
+       précédé de : null
+       html : <div class=\"ev-page-enter\"><!--$--><div class=\"space-y-6 pb-24 lg:pb-12\"><header class=\"flex flex-col gap-3 pb-4 sm:pb-6\"><div class=\"flex flex-wrap items-start justify-between gap-x-6 gap-y-3\"><div class=\"min-w-0 flex-1 basis-64\"><h1 class=\"break-words text-2xl font-bold leading-tight tracking-tight text-foreground-strong sm:text-3xl\">Explorer les événements</h1><p class=\"mt-1.5 max-w-prose text-base leading-relaxed text-muted-foreground\">Concerts, festivals, soirées et rencontres à venir au Sé
+       composants parents : enfants du parent (✓ = rattaché) : div.ev-page-enter ;; composants du parent : (parent sans composant)
+     suivant (non rattaché) : <!--$-->
+       chemin : body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter > <!--$-->
+       précédé de : null
+       html : $
+       composants parents : enfants du parent (✓ = rattaché) : <!--$--> | div.space-y-6.pb-24.lg:pb-12 | <!--$--> | <!--/$--> | <!--/$--> ;; composants du parent : (parent sans composant)
+   écritures dans le document avant l'écart (16) :
+     612 ms data= sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter > <!--$?-->
+       Comment.set [as data] (<anonymous>:179:9) | $RC (/explore:2:105) | /explore:2:321
+     613 ms data= sur body.min-h-screen.antialiased.font-sans > div[hidden=\"\"] > <!--$?-->
+       Comment.set [as data] (<anonymous>:179:9) | $RC (/explore:2:105) | /explore:2:2247
+     618 ms removeChild sur body.min-h-screen.antialiased.font-sans
+       proto.<computed> [as removeChild] (<anonymous>:166:7) | $RV (/explore:1:104984)
+     618 ms removeChild sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter
+       proto.<computed> [as removeChild] (<anonymous>:166:7) | $RV (/explore:1:105210)
+     618 ms removeChild sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter
+       proto.<computed> [as removeChild] (<anonymous>:166:7) | $RV (/explore:1:105210)
+     618 ms insertBefore sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter
+       proto.<computed> [as insertBefore] (<anonymous>:166:7) | $RV (/explore:1:105259)
+     618 ms insertBefore sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter
+       proto.<computed> [as insertBefore] (<anonymous>:166:7) | $RV (/explore:1:105259)
+     618 ms insertBefore sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter
+       proto.<computed> [as insertBefore] (<anonymous>:166:7) | $RV (/explore:1:105259)
+     618 ms insertBefore sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter
+       proto.<computed> [as insertBefore] (<anonymous>:166:7) | $RV (/explore:1:105259)
+     618 ms data= sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter > <!--$~-->
+       Comment.set [as data] (<anonymous>:179:9) | $RV (/explore:1:105294)
+     618 ms removeChild sur body.min-h-screen.antialiased.font-sans
+       proto.<computed> [as removeChild] (<anonymous>:166:7) | $RV (/explore:1:104984)
+     618 ms removeChild sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter
+       proto.<computed> [as removeChild] (<anonymous>:166:7) | $RV (/explore:1:105210)
+     618 ms data= sur body.min-h-screen.antialiased.font-sans > div.ev-push-page.relative.z-10.flex > div.flex.min-w-0.flex-1.flex-col > main.mx-auto.w-full.max-w-7xl.flex-1 > div.ev-page-enter > <!--$~-->
+       Comment.set [as data] (<anonymous>:179:9) | $RV (/explore:1:105294)
+     618 ms removeChild sur body.min-h-screen.antialiased.font-sans
+       proto.<computed> [as removeChild] (<anonymous>:166:7) | $RV (/explore:1:104984)
+     618 ms removeChild sur body.min-h-screen.antialiased.font-sans > div[hidden=\"\"]
+       proto.<computed> [as removeChild] (<anonymous>:166:7) | $RV (/explore:1:105210)
+     618 ms data= sur body.min-h-screen.antialiased.font-sans > div[hidden=\"\"] > <!--$~-->
+       Comment.set [as data] (<anonymous>:179:9) | $RV (/explore:1:105294)",
+ ]
```

# Test source

```ts
  221 | 
  222 | interface LateCase { id: string; role: 'anonyme' | 'organisateur' | 'client'; path: () => string; ready: string; reload?: false }
  223 | const LATE_PAGES: LateCase[] = [
  224 |     { id: 'accueil', role: 'anonyme', path: () => '/', ready: '#accueil-titre' },
  225 |     { id: 'explorer', role: 'anonyme', path: () => '/explore', ready: '#resultats-titre' },
  226 |     { id: 'fiche-ce-soir', role: 'anonyme', path: () => `/events/${readDemoIds().events.ceSoir.id}`, ready: '#billetterie' },
  227 |     { id: 'org-tableau-de-bord', role: 'organisateur', path: () => '/partner/dashboard', ready: 'h1' },
  228 |     { id: 'org-calendrier', role: 'organisateur', path: () => '/partner/calendar', ready: 'h1' },
  229 |     { id: 'client-commandes', role: 'client', path: () => '/orders', ready: 'h1' },
  230 |     // Lot « poids 2 » (session annoncée après l'hydratation, décision du 29/11) : les trois pages publiques, connecté —
  231 |     // c'est là que la session lue dans le cookie est annoncée. Hors des rechargements répétés (durée de l'étape).
  232 |     { id: 'accueil-client', role: 'client', path: () => '/', ready: '#accueil-titre', reload: false },
  233 |     { id: 'explorer-client', role: 'client', path: () => '/explore', ready: '#resultats-titre', reload: false },
  234 |     { id: 'fiche-ce-soir-client', role: 'client', path: () => `/events/${readDemoIds().events.ceSoir.id}`, ready: '#billetterie', reload: false },
  235 | ];
  236 | const LATE_DELAYS = [600, 2_500] as const;
  237 | 
  238 | /**
  239 |  * Rechargements répétés des pages connectées, morceaux de page retardés (run 796 : les deux n° 418 reproduits l'ont été au
  240 |  * rechargement, sur /orders et /partner/dashboard ; run 800 : aucun sur 144 chargements). Sans le verrou des services (les
  241 |  * autres tests ne l'attendent pas) : interrupteurs dans l'état du moment.
  242 |  */
  243 | const RELOAD_PAGES = LATE_PAGES.filter((p) => p.role !== 'anonyme' && p.reload !== false);
  244 | const RELOAD_DELAYS = [600, 1_200, 2_500] as const;
  245 | const RELOADS = 8;
  246 | 
  247 | /**
  248 |  * Flux retardé (relevés du run 796 : écart à la racine ; `$RC` puis `$RV`, la révélation groupée de React 19.2, avaient
  249 |  * déplacé des nœuds AVANT la reprise de l'hydratation). Le document reçu est coupé juste avant le premier bloc différé du
  250 |  * flux (`<div hidden id="S:…">`, contenu d'un Suspense rendu plus tard par le serveur) par un script bloquant servi en
  251 |  * retard : l'analyse du HTML s'arrête là, React démarre l'hydratation sur le début de la page et attend les morceaux de page
  252 |  * (retardés plus longtemps) ; la fin du flux arrive pendant cette attente et révèle les blocs. C'est la course des CI chargées,
  253 |  * rendue certaine. Sans bloc différé dans le document, le cas est noté « sans bloc différé ».
  254 |  */
  255 | const TAIL_SCRIPT = '/__ev-flux-retarde.js';
  256 | const STREAM_CASES: ReadonlyArray<{ tail: number; chunk: number }> = [{ tail: 600, chunk: 2_000 }, { tail: 300, chunk: 0 }];
  257 | 
  258 | for (const theme of THEMES) {
  259 |     for (const vp of VIEWPORTS) {
  260 |         test(`hydratation · ${theme} · ${vp.id} px · flux retardé : fin du document après le début de l'hydratation`, async ({ browser }, testInfo) => {
  261 |             test.skip(!STRESS, 'groupe de stress (défaut de React n° 418, lot Next 16) : ligne « ci-hydratation: stress » du commit');
  262 |             test.setTimeout(900_000);
  263 |             const failures: string[] = [];
  264 |             const notes: string[] = [];
  265 |             let loads = 0;
  266 |             let delayed = 0;
  267 |             for (const lc of LATE_PAGES) {
  268 |                 for (const sc of STREAM_CASES) {
  269 |                     const extra = { ...vp.options, timezoneId: BROWSER_TZ };
  270 |                     const context = lc.role === 'anonyme'
  271 |                         ? await openAnonymousContext(browser, testInfo, theme, extra)
  272 |                         : await openRoleContext(browser, testInfo, lc.role, theme, extra);
  273 |                     try {
  274 |                         await installHydrationProbe(context);
  275 |                         let cut = 0;
  276 |                         await context.route((url) => url.pathname === TAIL_SCRIPT, async (route) => {
  277 |                             await new Promise((r) => setTimeout(r, sc.tail));
  278 |                             await route.fulfill({ status: 200, contentType: 'text/javascript; charset=utf-8', body: '/* fin du flux retardée (e2e) */' });
  279 |                         });
  280 |                         await context.route((url) => url.pathname === new URL(lc.path(), 'http://x').pathname, async (route) => {
  281 |                             if (route.request().resourceType() !== 'document') return route.fallback();
  282 |                             const response = await route.fetch();
  283 |                             const html = await response.text();
  284 |                             const at = html.indexOf('<div hidden id="S:');
  285 |                             if (at < 0) return route.fulfill({ response, body: html });
  286 |                             cut += 1;
  287 |                             const headers = { ...response.headers() };
  288 |                             delete headers['content-length'];
  289 |                             delete headers['content-encoding'];
  290 |                             return route.fulfill({ status: response.status(), headers, body: `${html.slice(0, at)}<script src="${TAIL_SCRIPT}?ms=${sc.tail}"></script>${html.slice(at)}` });
  291 |                         });
  292 |                         if (sc.chunk > 0) {
  293 |                             await context.route(LATE_PAGE_CHUNK, async (route) => {
  294 |                                 delayed += 1;
  295 |                                 await new Promise((r) => setTimeout(r, sc.chunk));
  296 |                                 await route.fallback();
  297 |                             });
  298 |                         }
  299 |                         const p = await context.newPage();
  300 |                         const watch = watchHydration(p);
  301 |                         for (let passage = 1; passage <= 3; passage += 1) {
  302 |                             const mark = watch.mark();
  303 |                             if (passage === 1) await p.goto(lc.path(), { waitUntil: 'load' });
  304 |                             else await p.reload({ waitUntil: 'load' });
  305 |                             await waitHydrated(p, lc.ready);
  306 |                             loads += 1;
  307 |                             const errors = watch.since(mark);
  308 |                             if (errors.length > 0) {
  309 |                                 const report = formatProbe(await readProbe(p));
  310 |                                 failures.push(`${theme} · ${vp.id} px · ${lc.id} (${lc.role}) · fin du flux à +${sc.tail} ms, morceaux de page à +${sc.chunk} ms · chargement ${passage}/3 :\n  ${errors.join('\n  ')}${report ? `\n${report}` : ''}`);
  311 |                             }
  312 |                         }
  313 |                         notes.push(`${lc.id} (fin +${sc.tail} ms, morceaux +${sc.chunk} ms) : document coupé ${cut}/3 fois${cut === 0 ? ' (sans bloc différé)' : ''}`);
  314 |                     } finally {
  315 |                         await context.close();
  316 |                     }
  317 |                 }
  318 |             }
  319 |             console.log(`[hydratation] flux retardé · ${theme} · ${vp.id} px : ${loads} chargements, ${failures.length} en échec, ${delayed} morceau(x) de page retardé(s)\n  ${notes.join('\n  ')}`);
  320 |             for (const f of failures) console.log(`[hydratation] ÉCHEC ${f}`);
> 321 |             expect(failures, `erreurs d'hydratation, flux retardé (${theme}, ${vp.id} px)`).toEqual([]);
      |                                                                                             ^ Error: erreurs d'hydratation, flux retardé (sombre, 390 px)
  322 |             // Lot « Next 16 » : un groupe qui ne retarde aucun morceau (noms de fichiers changés par la construction) ne prouve rien
  323 |             expect(delayed, `aucun morceau de page retardé (motif LATE_PAGE_CHUNK : ${LATE_PAGE_CHUNK})`).toBeGreaterThan(0);
  324 |         });
  325 |     }
  326 | }
  327 | 
  328 | for (const theme of THEMES) {
  329 |     for (const vp of VIEWPORTS) {
  330 |         test(`hydratation · ${theme} · ${vp.id} px · rechargements répétés, page tardive : tableau de bord et calendrier de l'organisatrice, commandes du client`, async ({ browser }, testInfo) => {
  331 |             test.skip(!STRESS, 'groupe de stress (défaut de React n° 418, lot Next 16) : ligne « ci-hydratation: stress » du commit');
  332 |             test.setTimeout(900_000);
  333 |             const failures: string[] = [];
  334 |             let loads = 0;
  335 |             let delayed = 0;
  336 |             for (const lc of RELOAD_PAGES) {
  337 |                 for (const delay of RELOAD_DELAYS) {
  338 |                     const context = await openRoleContext(browser, testInfo, lc.role as 'organisateur' | 'client', theme, { ...vp.options, timezoneId: BROWSER_TZ });
  339 |                     try {
  340 |                         await installHydrationProbe(context);
  341 |                         await context.route(LATE_PAGE_CHUNK, async (route) => {
  342 |                             delayed += 1;
  343 |                             await new Promise((r) => setTimeout(r, delay));
  344 |                             await route.fallback();
  345 |                         });
  346 |                         const p = await context.newPage();
  347 |                         const watch = watchHydration(p);
  348 |                         for (let passage = 1; passage <= RELOADS; passage += 1) {
  349 |                             const mark = watch.mark();
  350 |                             if (passage === 1) await p.goto(lc.path(), { waitUntil: 'load' });
  351 |                             else await p.reload({ waitUntil: 'load' });
  352 |                             await waitHydrated(p, lc.ready);
  353 |                             loads += 1;
  354 |                             const errors = watch.since(mark);
  355 |                             if (errors.length > 0) {
  356 |                                 const report = formatProbe(await readProbe(p));
  357 |                                 failures.push(`${theme} · ${vp.id} px · ${lc.id} (${lc.role}) · morceaux de page retardés de ${delay} ms · chargement ${passage}/${RELOADS} :\n  ${errors.join('\n  ')}${report ? `\n${report}` : ''}`);
  358 |                             }
  359 |                         }
  360 |                     } finally {
  361 |                         await context.close();
  362 |                     }
  363 |                 }
  364 |             }
  365 |             console.log(`[hydratation] rechargements répétés · ${theme} · ${vp.id} px : ${loads} chargements, ${failures.length} en échec, ${delayed} morceau(x) de page retardé(s)`);
  366 |             for (const f of failures) console.log(`[hydratation] ÉCHEC ${f}`);
  367 |             expect(failures, `erreurs d'hydratation, rechargements répétés (${theme}, ${vp.id} px)`).toEqual([]);
  368 |             // Lot « Next 16 » : un groupe qui ne retarde aucun morceau (noms de fichiers changés par la construction) ne prouve rien
  369 |             expect(delayed, `aucun morceau de page retardé (motif LATE_PAGE_CHUNK : ${LATE_PAGE_CHUNK})`).toBeGreaterThan(0);
  370 |         });
  371 |     }
  372 | }
  373 | 
  374 | for (const theme of THEMES) {
  375 |     for (const vp of VIEWPORTS) {
  376 |         test(`hydratation · ${theme} · ${vp.id} px · page tardive, services ouverts : accueil, Explorer, fiche, tableau de bord et calendrier de l'organisatrice, commandes du client`, async ({ browser, servicesLock }, testInfo) => {
  377 |             test.skip(!STRESS, 'groupe de stress (défaut de React n° 418, lot Next 16) : ligne « ci-hydratation: stress » du commit');
  378 |             test.setTimeout(900_000);
  379 |             await servicesLock.enter('services');
  380 |             const failures: string[] = [];
  381 |             let loads = 0;
  382 |             let delayed = 0;
  383 |             for (const lc of LATE_PAGES) {
  384 |                 for (const delay of LATE_DELAYS) {
  385 |                     const extra = { ...vp.options, timezoneId: BROWSER_TZ };
  386 |                     const context = lc.role === 'anonyme'
  387 |                         ? await openAnonymousContext(browser, testInfo, theme, extra)
  388 |                         : await openRoleContext(browser, testInfo, lc.role, theme, extra);
  389 |                     try {
  390 |                         await installHydrationProbe(context);
  391 |                         await context.route(LATE_PAGE_CHUNK, async (route) => {
  392 |                             delayed += 1;
  393 |                             await new Promise((r) => setTimeout(r, delay));
  394 |                             await route.fallback();
  395 |                         });
  396 |                         const p = await context.newPage();
  397 |                         const watch = watchHydration(p);
  398 |                         for (let passage = 1; passage <= 3; passage += 1) {
  399 |                             const mark = watch.mark();
  400 |                             if (passage === 1) await p.goto(lc.path(), { waitUntil: 'load' });
  401 |                             else await p.reload({ waitUntil: 'load' });
  402 |                             await waitHydrated(p, lc.ready);
  403 |                             loads += 1;
  404 |                             const errors = watch.since(mark);
  405 |                             if (errors.length > 0) {
  406 |                                 const report = formatProbe(await readProbe(p));
  407 |                                 failures.push(`${theme} · ${vp.id} px · ${lc.id} (${lc.role}) · morceaux de page retardés de ${delay} ms · chargement ${passage}/3 :\n  ${errors.join('\n  ')}${report ? `\n${report}` : ''}`);
  408 |                             }
  409 |                         }
  410 |                     } finally {
  411 |                         await context.close();
  412 |                     }
  413 |                 }
  414 |             }
  415 |             console.log(`[hydratation] page tardive · ${theme} · ${vp.id} px : ${loads} chargements, ${failures.length} en échec, ${delayed} morceau(x) de page retardé(s)`);
  416 |             for (const f of failures) console.log(`[hydratation] ÉCHEC ${f}`);
  417 |             expect(failures, `erreurs d'hydratation, page tardive (${theme}, ${vp.id} px)`).toEqual([]);
  418 |             // Lot « Next 16 » : un groupe qui ne retarde aucun morceau (noms de fichiers changés par la construction) ne prouve rien
  419 |             expect(delayed, `aucun morceau de page retardé (motif LATE_PAGE_CHUNK : ${LATE_PAGE_CHUNK})`).toBeGreaterThan(0);
  420 |         });
  421 |     }
```
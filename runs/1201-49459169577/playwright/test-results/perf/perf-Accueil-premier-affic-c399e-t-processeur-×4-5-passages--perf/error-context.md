# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: perf.spec.ts >> Accueil : premier affichage utile et JavaScript chargé, 4G simulée et processeur ×4 (5 passages)
- Location: e2e/perf.spec.ts:396:9

# Error details

```
Error: accueil passage 1 : mesure complète

expect(received).toBeNull()

Received: "marqueur d'affichage utile introuvable en 90 s (sélecteurs : section[aria-labelledby=\"une-titre\"] article | section[aria-labelledby=\"une-titre\"]) : page.waitForFunction: Timeout 90000ms exceeded."
```

```
Error: accueil passage 2 : mesure complète

expect(received).toBeNull()

Received: "marqueur d'affichage utile introuvable en 90 s (sélecteurs : section[aria-labelledby=\"une-titre\"] article | section[aria-labelledby=\"une-titre\"]) : page.waitForFunction: Timeout 90000ms exceeded."
```

```
Error: accueil passage 3 : mesure complète

expect(received).toBeNull()

Received: "marqueur d'affichage utile introuvable en 90 s (sélecteurs : section[aria-labelledby=\"une-titre\"] article | section[aria-labelledby=\"une-titre\"]) : page.waitForFunction: Timeout 90000ms exceeded."
```

```
Error: accueil passage 4 : mesure complète

expect(received).toBeNull()

Received: "marqueur d'affichage utile introuvable en 90 s (sélecteurs : section[aria-labelledby=\"une-titre\"] article | section[aria-labelledby=\"une-titre\"]) : page.waitForFunction: Timeout 90000ms exceeded."
```

```
Error: accueil passage 5 : mesure complète

expect(received).toBeNull()

Received: "marqueur d'affichage utile introuvable en 90 s (sélecteurs : section[aria-labelledby=\"une-titre\"] article | section[aria-labelledby=\"une-titre\"]) : page.waitForFunction: Timeout 90000ms exceeded."
```

```
Error: accueil : JavaScript (a) maximal — au-dessus du budget / 192,6 Ko + 20,0 Ko

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Test source

```ts
  346 |                 + `à + 3 s : FCP ${fmtMs(out.fcp)} ms, LCP ${fmtMs(out.lcp)} ms${out.note ? ` — ${out.note}` : ''}`);
  347 |         }
  348 |         const later = await snapshot(page, state.useful);
  349 |         out.js3s = later.js;
  350 |         out.css = later.css;
  351 |         out.total = later.total;
  352 |         const sized = await sumReads(networkSizes);
  353 |         out.jsNetwork = sized.total;
  354 |         if (sized.ignored > 0) console.log(`[PERF] ${screen.id} passage ${pass} : ${sized.ignored} taille(s) de script non lue(s), page déjà fermée (ignorées)`);
  355 |         if (later.biggest) out.biggest = { ...later.biggest, minMs: (later.biggest.bytes / NET_4G.downloadThroughput) * 1000 };
  356 | 
  357 |         if (screen.camera) {
  358 |             const start = page.getByRole('button', { name: /commencer le contr[ôo]le/i });
  359 |             if (await start.count() > 0 && await start.first().isVisible()) await start.first().click();
  360 |             const handle = await page.waitForFunction(
  361 |                 () => (Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2) ? performance.now() : false),
  362 |                 null, { timeout: 60_000 },
  363 |             ).catch((err: unknown) => {
  364 |                 throw new Error(`caméra simulée jamais en lecture en 60 s : ${err instanceof Error ? err.message.split('\n')[0] : String(err)}`);
  365 |             });
  366 |             out.cameraMs = Number(await handle.jsonValue());
  367 |             await page.waitForTimeout(3_000);
  368 |             out.jsCamera = (await snapshot(page, null)).js;
  369 |         }
  370 |     } catch (err) {
  371 |         out.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  372 |     } finally {
  373 |         await context.close();
  374 |     }
  375 |     return out;
  376 | }
  377 | 
  378 | const TSV_HEADER = 'ecran\tpassage\tfcp_ms\tlcp_ms\tutile_ms\tmarqueur\tjs_avant_utile_o\tjs_3s_o\tcss_o\ttotal_o\tjs_reseau_o\tcamera_ms\tjs_camera_o\tplus_gros_fichier\tfichier_o\tfichier_ms\tfichier_min_ms\terreur\tnote_fcp_lcp';
  379 | 
  380 | function num(v: number | null): string {
  381 |     return v === null ? '' : String(Math.round(v));
  382 | }
  383 | 
  384 | function row(screen: Screen, label: string, r: Omit<PassResult, 'pass'>): string {
  385 |     return [screen.id, label, num(r.fcp), num(r.lcp), num(r.useful), r.usefulBy ?? '', num(r.jsBeforeUseful), num(r.js3s), num(r.css), num(r.total),
  386 |         num(r.jsNetwork), num(r.cameraMs), num(r.jsCamera), r.biggest?.name ?? '', num(r.biggest?.bytes ?? null), num(r.biggest?.ms ?? null),
  387 |         num(r.biggest?.minMs ?? null), r.error ?? '', (r.note ?? '').replace(/\s+/g, ' ')].join('\t');
  388 | }
  389 | 
  390 | function aggregate(results: PassResult[], pick: (r: PassResult) => number | null): { med: number | null; max: number | null } {
  391 |     const values = results.map(pick).filter((v): v is number => v !== null);
  392 |     return { med: median(values), max: values.length ? Math.max(...values) : null };
  393 | }
  394 | 
  395 | for (const screen of SCREENS) {
  396 |     test(`${screen.libelle} : premier affichage utile et JavaScript chargé, 4G simulée et processeur ×4 (5 passages)`, async ({ browser }, testInfo) => {
  397 |         test.setTimeout(10 * 60_000);
  398 |         const budgets = readBudgets();
  399 |         const results: PassResult[] = [];
  400 |         for (let pass = 1; pass <= PASSES; pass++) {
  401 |             const r = await onePass(browser, testInfo, screen, pass);
  402 |             results.push(r);
  403 |             appendPerfFile('perf.tsv', TSV_HEADER, [row(screen, String(pass), r)]);
  404 |             console.log(`[PERF] ${screen.id} passage ${pass} : ${r.error ? `ÉCHEC ${r.error}` : `FCP ${fmtMs(r.fcp)} ms, LCP ${fmtMs(r.lcp)} ms, utile ${fmtMs(r.useful)} ms (${r.usefulBy}), JS (a) ${r.jsBeforeUseful} o, JS (b) ${r.js3s} o, CSS ${r.css} o, total ${r.total} o${screen.camera ? `, caméra ${fmtMs(r.cameraMs)} ms, JS caméra ${r.jsCamera} o` : ''}`}`);
  405 |         }
  406 |         const keys: Array<[keyof Omit<PassResult, 'pass' | 'usefulBy' | 'biggest' | 'error' | 'note'>, string]> = [
  407 |             ['fcp', 'fcp'], ['lcp', 'lcp'], ['useful', 'utile'], ['jsBeforeUseful', 'js (a)'], ['js3s', 'js (b)'], ['css', 'css'], ['total', 'total'],
  408 |             ['jsNetwork', 'js réseau'], ['cameraMs', 'caméra'], ['jsCamera', 'js caméra'],
  409 |         ];
  410 |         const med: Omit<PassResult, 'pass'> = { fcp: null, lcp: null, note: null, useful: null, usefulBy: null, jsBeforeUseful: null, js3s: null, css: null, total: null, jsNetwork: null, cameraMs: null, jsCamera: null, biggest: null, error: null };
  411 |         const max: Omit<PassResult, 'pass'> = { ...med };
  412 |         for (const [k] of keys) {
  413 |             const a = aggregate(results, (r) => r[k]);
  414 |             med[k] = a.med;
  415 |             max[k] = a.max;
  416 |         }
  417 |         appendPerfFile('perf.tsv', TSV_HEADER, [row(screen, 'mediane', med), row(screen, 'max', max)]);
  418 |         const ko = (v: number | null) => (v === null ? '—' : `${(v / 1000).toFixed(1).replace('.', ',')} Ko`);
  419 |         const budget = Object.prototype.hasOwnProperty.call(budgets, screen.budgetRoute) ? budgets[screen.budgetRoute] : null;
  420 |         const lines = [
  421 |             `${screen.libelle} (${screen.path()}, ${screen.role}) — ${PASSES} passages, ${NET_4G.nom}, processeur ×4`,
  422 |             `  premier affichage utile : médiane ${fmtMs(med.useful)} ms, max ${fmtMs(max.useful)} ms ; FCP médiane ${fmtMs(med.fcp)} ms ; LCP médiane ${fmtMs(med.lcp)} ms, max ${fmtMs(max.lcp)} ms`,
  423 |             `  JavaScript (a) avant le marqueur : médiane ${ko(med.jsBeforeUseful)}, max ${ko(max.jsBeforeUseful)} ; (b) à + 3 s : médiane ${ko(med.js3s)} ; CSS ${ko(med.css)} ; total ${ko(med.total)} ; recoupement réseau ${ko(med.jsNetwork)}`,
  424 |             ...(screen.camera ? [`  caméra en lecture : médiane ${fmtMs(med.cameraMs)} ms ; JavaScript à + 3 s caméra lancée : médiane ${ko(med.jsCamera)}, max ${ko(max.jsCamera)}`] : []),
  425 |             ...results.filter((r) => r.note).map((r) => `  passage ${r.pass} : ${r.note}`),
  426 |             `  budget post-build ${screen.budgetRoute} : ${budget === null ? 'aucun (mesure seule)' : `${ko(budget)} + ${ko(BUDGET_TOLERANCE)} de tolérance`}`,
  427 |         ];
  428 |         appendPerfFile('perf.txt', null, lines);
  429 |         console.log(lines.map((l) => `[PERF] ${l}`).join('\n'));
  430 |         if (med.useful !== null && med.useful > 3_000) console.log(`[PERF-AVERTISSEMENT] ${screen.id} : premier affichage utile médian ${fmtMs(med.useful)} ms > 3 000 ms`);
  431 |         if (med.lcp !== null && med.lcp > 4_000) console.log(`[PERF-AVERTISSEMENT] ${screen.id} : LCP médian ${fmtMs(med.lcp)} ms > 4 000 ms`);
  432 | 
  433 |         // Bloquant : chaque passage a abouti, avec un bridage effectivement appliqué
  434 |         for (const r of results) {
  435 |             expect.soft(r.error, `${screen.id} passage ${r.pass} : mesure complète`).toBeNull();
  436 |             if (r.error) continue;
  437 |             if (!screen.serverRendered) expect.soft(r.jsBeforeUseful ?? 0, `${screen.id} passage ${r.pass} : du JavaScript /_next/static/ arrivé avant le marqueur`).toBeGreaterThan(0);
  438 |             expect.soft(r.biggest, `${screen.id} passage ${r.pass} : au moins un fichier /_next/static/ mesuré`).not.toBeNull();
  439 |             if (r.biggest) {
  440 |                 expect.soft(r.biggest.ms >= r.biggest.minMs,
  441 |                     `${screen.id} passage ${r.pass} : bridage non appliqué (${r.biggest.name}, ${r.biggest.bytes} o en ${Math.round(r.biggest.ms)} ms < ${Math.round(r.biggest.minMs)} ms au débit simulé)`).toBe(true);
  442 |             }
  443 |         }
  444 |         if (budget !== null) {
  445 |             expect.soft((max.jsBeforeUseful ?? Number.POSITIVE_INFINITY) <= budget + BUDGET_TOLERANCE,
> 446 |                 `${screen.id} : JavaScript (a) maximal ${ko(max.jsBeforeUseful)} au-dessus du budget ${screen.budgetRoute} ${ko(budget)} + ${ko(BUDGET_TOLERANCE)}`).toBe(true);
      |                                                                                                                                                                      ^ Error: accueil : JavaScript (a) maximal — au-dessus du budget / 192,6 Ko + 20,0 Ko
  447 |         }
  448 |     });
  449 | }
  450 | 
```
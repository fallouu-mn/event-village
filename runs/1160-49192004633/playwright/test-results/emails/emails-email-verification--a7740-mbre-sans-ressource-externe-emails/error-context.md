# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: emails.spec.ts >> email verification-email : 390 et 600 px, clair et sombre, sans ressource externe
- Location: e2e/emails.spec.ts:173:9

# Error details

```
Error: contrôles bloquants de l’email verification-email

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 10

- Array []
+ Array [
+   "390 px clair : 1 élément(s) <img> (aucune image attendue : contrat 19.5)",
+   "390 px clair : requête(s) réseau émise(s) par l’email : image http://localhost:3000/icon-192x192.png",
+   "390 px sombre : 1 élément(s) <img> (aucune image attendue : contrat 19.5)",
+   "390 px sombre : requête(s) réseau émise(s) par l’email : image http://localhost:3000/icon-192x192.png",
+   "600 px clair : 1 élément(s) <img> (aucune image attendue : contrat 19.5)",
+   "600 px clair : requête(s) réseau émise(s) par l’email : image http://localhost:3000/icon-192x192.png",
+   "600 px sombre : 1 élément(s) <img> (aucune image attendue : contrat 19.5)",
+   "600 px sombre : requête(s) réseau émise(s) par l’email : image http://localhost:3000/icon-192x192.png",
+ ]
```

# Test source

```ts
  107 |         const style = getComputedStyle(parent);
  108 |         const size = parseFloat(style.fontSize);
  109 |         if (size < arg.minFont) small.push({ size, sample: t.slice(0, 60) });
  110 |         if (!seen.has(parent)) {
  111 |             seen.add(parent);
  112 |             pairs.push({ sample: t.slice(0, 60), fg: style.color, bg: background(parent) });
  113 |         }
  114 |     }
  115 |     return {
  116 |         scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
  117 |         viewportWidth: window.innerWidth,
  118 |         images: document.querySelectorAll('img').length,
  119 |         text: (document.body.innerText ?? '').replace(/[’]/g, '\''),
  120 |         small,
  121 |         lowContrast: [],
  122 |         pairs,
  123 |     };
  124 | }
  125 | 
  126 | async function checkEmail(page: Page, id: string): Promise<{ blocking: string[]; dom: EmailDom }> {
  127 |     await page.evaluate('window.__name = window.__name || function (f) { return f; };');
  128 |     const raw = await page.evaluate(inspectEmail, { minFont: MIN_FONT_PX });
  129 |     const lowContrast: EmailDom['lowContrast'] = [];
  130 |     for (const p of raw.pairs) {
  131 |         const fg = parseRgb(p.fg);
  132 |         const bg = parseRgb(p.bg);
  133 |         if (!fg || !bg) {
  134 |             lowContrast.push(p);
  135 |             continue;
  136 |         }
  137 |         if (contrastRatio(fg, bg) < MIN_CONTRAST) lowContrast.push({ ...p, fg: `${p.fg} (${contrastRatio(fg, bg).toFixed(2)}:1)` });
  138 |     }
  139 |     const dom: EmailDom = { ...raw, lowContrast };
  140 |     const text = dom.text.replace(/\s+/g, ' ');
  141 |     const blocking: string[] = [];
  142 |     if (dom.scrollWidth > dom.viewportWidth + 1) blocking.push(`défilement horizontal : largeur du document ${dom.scrollWidth} px pour ${dom.viewportWidth} px`);
  143 |     if (dom.small.length > 0) blocking.push(`${dom.small.length} texte(s) < ${MIN_FONT_PX} px : ${dom.small.slice(0, 5).map((s) => `${s.size} px « ${s.sample} »`).join(' ; ')}`);
  144 |     if (dom.lowContrast.length > 0) blocking.push(`${dom.lowContrast.length} texte(s) sous ${MIN_CONTRAST}:1 : ${dom.lowContrast.slice(0, 5).map((c) => `« ${c.sample} » ${c.fg} sur ${c.bg}`).join(' ; ')}`);
  145 |     if (TICKET_EMAIL_IDS.includes(id)) {
  146 |         if (!text.includes(P1)) blocking.push('phrase obligatoire P1 absente (« Votre billet s\'affiche dans l\'application… »)');
  147 |         if (!text.includes(P2)) blocking.push('phrase obligatoire P2 absente (« Ouvrez votre billet avec du réseau avant d\'arriver… »)');
  148 |     }
  149 |     for (const phrase of OTHER_EMAIL_PHRASES[id] ?? []) if (!text.includes(phrase)) blocking.push(`phrase attendue absente : « ${phrase} »`);
  150 |     if (id === 'verification-email') {
  151 |         const links = await page.getByRole('link', { name: /^vérifier mon adresse$/i }).evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''));
  152 |         if (links.length !== 1 || !VERIFY_LINK.test(links[0])) blocking.push(`bouton « Vérifier mon adresse » vers /verify-email?t=… attendu une fois, liens lus : ${JSON.stringify(links)}`);
  153 |     }
  154 |     if (dom.images > 0) blocking.push(`${dom.images} élément(s) <img> (aucune image attendue : contrat 19.5)`);
  155 |     return { blocking, dom };
  156 | }
  157 | 
  158 | const SUMMARY = path.join(CAPTURES_DIR, 'emails.txt');
  159 | let emails: RenderedEmail[] = [];
  160 | 
  161 | // Pas de mode « serial » : un email en échec n'empêche pas la capture des suivants. Le rendu est refait si le worker
  162 | // redémarre après un échec (même résultat : données fixes) ; l'en-tête du résumé n'est écrit qu'une fois par exécution
  163 | // (le dossier des captures est vidé au début de `npm run e2e`).
  164 | test.beforeAll(() => {
  165 |     emails = renderEmails();
  166 |     fs.mkdirSync(CAPTURES_DIR, { recursive: true });
  167 |     if (!fs.existsSync(SUMMARY)) fs.writeFileSync(SUMMARY, `EVENT VILLAGE — EMAILS DE CONFIRMATION (lot 7, tâche 7.9, contrat 19.9)\ngénéré le : ${new Date().toISOString()}\n`
  168 |         + 'rendu : scripts/e2e/render-emails.ts (catalogue réel, données d’exemple fictives) ; affichage : page.setContent, réseau refusé\n'
  169 |         + 'thème sombre : appliqué par les clients qui lisent @media (prefers-color-scheme: dark) (Apple Mail, iOS) ; Gmail web l’ignore (SUPPOSÉ)\n\n', 'utf8');
  170 | });
  171 | 
  172 | for (const id of EMAIL_IDS) {
  173 |     test(`email ${id} : 390 et 600 px, clair et sombre, sans ressource externe`, async ({ browser }, testInfo) => {
  174 |         const email = emails.find((e) => e.id === id);
  175 |         expect(email, `email ${id} rendu par ${RENDER_SCRIPT}`).toBeTruthy();
  176 |         const html = fs.readFileSync((email as RenderedEmail).html, 'utf8');
  177 |         const failures: string[] = [];
  178 |         const lines: string[] = [`${id} (${(email as RenderedEmail).type}) — objet « ${(email as RenderedEmail).subject} »`];
  179 |         for (const width of WIDTHS) {
  180 |             for (const theme of THEMES) {
  181 |                 const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2, ...FR_CONTEXT, colorScheme: theme.scheme });
  182 |                 const requests: string[] = [];
  183 |                 try {
  184 |                     await context.route('**/*', async (route) => {
  185 |                         requests.push(`${route.request().resourceType()} ${route.request().url().slice(0, 120)}`);
  186 |                         await route.abort('blockedbyclient');
  187 |                     });
  188 |                     const page = await context.newPage();
  189 |                     await page.emulateMedia({ colorScheme: theme.scheme });
  190 |                     await page.setContent(html, { waitUntil: 'load' });
  191 |                     const { blocking } = await checkEmail(page, id);
  192 |                     if (requests.length > 0) blocking.push(`requête(s) réseau émise(s) par l’email : ${requests.slice(0, 5).join(' ; ')}`);
  193 |                     const file = `email-${id}__${width}__${theme.key}.png`;
  194 |                     fs.mkdirSync(CAPTURES_DIR, { recursive: true });
  195 |                     const target = path.join(CAPTURES_DIR, file);
  196 |                     await page.screenshot({ path: target, fullPage: true, animations: 'disabled', caret: 'hide' });
  197 |                     await testInfo.attach(file, { path: target, contentType: 'image/png' });
  198 |                     lines.push(`  ${file} : ${blocking.length === 0 ? 'OK' : `ÉCHEC — ${blocking.join(' | ')}`}`);
  199 |                     failures.push(...blocking.map((b) => `${width} px ${theme.key} : ${b}`));
  200 |                 } finally {
  201 |                     await context.close();
  202 |                 }
  203 |             }
  204 |         }
  205 |         fs.appendFileSync(SUMMARY, `${lines.join('\n')}\n`, 'utf8');
  206 |         console.log(lines.map((l) => `[EMAILS] ${l}`).join('\n'));
> 207 |         expect(failures, `contrôles bloquants de l’email ${id}`).toEqual([]);
      |                                                                  ^ Error: contrôles bloquants de l’email verification-email
  208 |     });
  209 | }
  210 | 
```
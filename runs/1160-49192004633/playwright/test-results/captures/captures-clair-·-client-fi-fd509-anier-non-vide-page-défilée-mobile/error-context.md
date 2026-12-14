# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · client >> fiche-barre-achat — Fiche d’un événement — barre d’achat fixe, panier non vide, page défilée
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: bas de la barre au-dessus de la navigation, jamais recouvert — fiche de « ce soir », haut de page : {"scrollY":0,"scrollMax":4105,"top":651,"bottom":780,"left":0,"right":390,"innerWidth":390,"innerHeight":844,"navHeight":73}

expect(received).toBeGreaterThanOrEqual(expected)

Expected: >= 71
Received:    64
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
            - generic [aria-hidden] [ref=e19]: "13"
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode sombre
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e34]:
          - region [ref=e35]:
            - generic [ref=e37]:
              - link "Retour aux événements" [ref=e38] [cursor=pointer]:
                - /url: /explore
                - generic [aria-hidden] [ref=e41]: Retour
              - generic [ref=e42]:
                - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e43] [cursor=pointer]'
                - button "Partager l’événement" [ref=e46] [cursor=pointer]
            - generic [ref=e53]:
              - img "Affiche de l’événement Nuit du Sabar — édition d’automne" [ref=e55]
              - generic [ref=e56]:
                - generic [ref=e57]: Concerts & Musique
                - heading "Nuit du Sabar — édition d’automne" [level=1] [ref=e60]
                - paragraph [ref=e61]: Organisé par Baobab Scène
                - list "Date et lieu" [ref=e62]:
                  - listitem [ref=e63]:
                    - generic [ref=e66]:
                      - generic [ref=e67]: Lundi 14 décembre 2026 à 02:30
                      - generic [ref=e68]: Jusqu’à 07:30
                  - listitem [ref=e69]:
                    - generic [ref=e73]:
                      - generic [ref=e74]: Esplanade de la Corniche Ouest
                      - generic [ref=e75]: Esplanade de la Corniche Ouest, Dakar · Dakar
                - paragraph [ref=e77]:
                  - generic [aria-hidden] [ref=e81]: Commence dans 55 min 55 s
                  - generic [ref=e82]: Commence dans 56 minutes
          - generic [ref=e84]:
            - article [ref=e85]:
              - list "Infos de l’événement" [ref=e86]:
                - listitem [ref=e87]:
                  - generic [ref=e91]:
                    - paragraph [ref=e92]: Billet dans l’application
                    - paragraph [ref=e93]: Présentez son QR code à l’entrée, depuis Mes billets.
              - region [ref=e94]:
                - heading "À propos" [level=2] [ref=e95]
                - paragraph [ref=e96]: Une nuit entière de sabar avec quatre troupes de percussionnistes et danseurs, en plein air face à l’océan. Restauration sur place, accès aux personnes à mobilité réduite par l’entrée principale.
              - region [ref=e97]:
                - heading "Programme" [level=2] [ref=e98]
                - list [ref=e99]:
                  - listitem [ref=e100]:
                    - generic [ref=e102]:
                      - paragraph [ref=e103]: 19:30
                      - generic [ref=e104]: Activité
                    - paragraph [ref=e106]: Ouverture des portes
                  - listitem [ref=e107]:
                    - generic [ref=e109]:
                      - paragraph [ref=e110]: 20:30
                      - generic [ref=e111]: Artiste
                    - paragraph [ref=e113]: Première partie
                    - paragraph [ref=e114]: Troupe Kër Gëstu
                  - listitem [ref=e115]:
                    - generic [ref=e117]:
                      - paragraph [ref=e118]: 22:00
                      - generic [ref=e119]: Artiste
                    - paragraph [ref=e121]: Grand cercle de sabar
                    - paragraph [ref=e122]: Ensemble Ndawrabine des Parcelles
                  - listitem [ref=e123]:
                    - generic [ref=e125]:
                      - paragraph [ref=e126]: 23:30
                      - generic [ref=e127]: Activité
                    - paragraph [ref=e129]: Bœuf final avec le public
              - region [ref=e130]:
                - heading "Lieu et accès" [level=2] [ref=e131]
                - generic [ref=e132]:
                  - paragraph [ref=e133]: Esplanade de la Corniche Ouest
                  - paragraph [ref=e134]: Esplanade de la Corniche Ouest, Dakar · Dakar
                - generic [ref=e135]:
                  - img "Nuit du Sabar — édition d’automne, Esplanade de la Corniche Ouest" [ref=e142]:
                    - generic [ref=e143]: Nuit du Sabar — édition d’a…
                  - button "Afficher la carte" [ref=e147] [cursor=pointer]
                - link "Voir l’itinéraire" [ref=e152] [cursor=pointer]:
                  - /url: https://www.google.com/maps/dir/?api=1&destination=14.6833,-17.4676
                - generic [ref=e162]:
                  - generic [ref=e169]:
                    - paragraph [ref=e170]: Stationnement
                    - generic [ref=e171]: Stationnement surveillé à proximité.
                  - generic [ref=e177]:
                    - paragraph [ref=e178]: Paiement
                    - generic [ref=e179]: Wave ou Orange Money, en ligne. Les frais de service sont en plus du prix affiché et s’affichent avant le paiement.
                  - generic [ref=e185]:
                    - paragraph [ref=e186]: Règlement et consignes
                    - generic [ref=e187]: Billet présenté sur téléphone ; pièce d’identité pour les entrées à saisie manuelle.
              - region "Organisateur" [ref=e188]:
                - generic [ref=e190]:
                  - paragraph [ref=e191]: Organisateur
                  - paragraph [ref=e192]: Baobab Scène
                - 'link "Voir sa page : Baobab Scène" [ref=e193] [cursor=pointer]':
                  - /url: /p/baobab-scene
                  - text: Voir sa page
                  - generic [ref=e196]: ": Baobab Scène"
              - paragraph [ref=e197]:
                - text: Un problème avec cette fiche ?
                - link "Signaler" [ref=e198] [cursor=pointer]:
                  - /url: /signaler?type=EVENT&id=4d7fabea-cdfb-4c6e-b746-f27af7527a7c
            - complementary [ref=e199]:
              - generic [ref=e200]:
                - generic [ref=e201]:
                  - generic [ref=e202]:
                    - heading "Billetterie" [level=2] [ref=e203]
                    - paragraph [ref=e204]: "Choisissez vos billets : places mises à jour en direct."
                  - status [ref=e205]: En direct
                - list "Catégories de billets" [ref=e207]:
                  - listitem [ref=e208]:
                    - generic [ref=e210]:
                      - generic [ref=e211]:
                        - heading "VIP" [level=3] [ref=e212]
                        - paragraph [ref=e213]: 15 000 F CFA
                        - paragraph [ref=e214]: Frais de service en plus
                        - paragraph [ref=e215]: Disponible
                        - paragraph [ref=e216]: Carré assis, entrée dédiée, une boisson offerte.
                      - group "Quantité VIP" [ref=e217]:
                        - button "Retirer un billet VIP" [disabled] [ref=e218]
                        - status [ref=e221]: "0"
                        - button "Ajouter un billet VIP" [ref=e222] [cursor=pointer]
                  - listitem [ref=e225]:
                    - generic [ref=e227]:
                      - generic [ref=e228]:
                        - heading "Standard" [level=3] [ref=e229]
                        - paragraph [ref=e230]: 5 000 F CFA
                        - paragraph [ref=e231]: Frais de service en plus
                        - paragraph [ref=e232]: Disponible
                        - paragraph [ref=e233]: Accès à l’esplanade.
                      - group "Quantité Standard" [ref=e234]:
                        - button "Retirer un billet Standard" [ref=e235] [cursor=pointer]
                        - status [ref=e238]: "1"
                        - button "Ajouter un billet Standard" [active] [ref=e239] [cursor=pointer]
                    - paragraph [ref=e242]: "1 × 5 000 F CFA : 5 000 F CFA"
                - generic [ref=e243]:
                  - generic [ref=e244]:
                    - generic [ref=e245]:
                      - term [ref=e246]: Billets
                      - definition [ref=e247]: 5 000 F CFA
                    - generic [ref=e248]:
                      - term [ref=e249]: Frais de service
                      - definition [ref=e250]: 250 F CFA
                  - generic [ref=e251]:
                    - generic [ref=e252]: Total (1 billet)
                    - generic [ref=e253]: 5 250 F CFA
                  - button "Acheter 1 billet (5 250 F CFA)" [ref=e254] [cursor=pointer]
                  - paragraph [ref=e259]: Frais de service inclus dans le total, affiché avant le paiement.
                - generic [ref=e260]:
                  - paragraph [ref=e261]:
                    - generic [ref=e262]: Payer avec
                    - generic [ref=e263]: Wave
                    - generic [ref=e265]: ou
                    - generic [ref=e266]: Orange Money
                  - paragraph [ref=e268]: Billet avec QR code dans Mes billets, dès le paiement
                  - paragraph [ref=e272]:
                    - generic [ref=e276]: "Remboursement : Remboursé si l’événement est annulé, reporté de plus de 24 h ou déplacé dans une autre ville."
              - region "Achat des billets" [ref=e278]:
                - generic [ref=e279]:
                  - generic [ref=e280]:
                    - paragraph [ref=e281]: 1 × Standard
                    - paragraph [ref=e282]: 5 250 F CFA
                  - button "Acheter (1)" [ref=e283] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e285]:
        - link "Accueil" [ref=e286] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e291] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e296] [cursor=pointer]:
          - /url: /tickets
        - link "Favoris" [ref=e300] [cursor=pointer]:
          - /url: /profile/favoris
        - link "Portefeuille" [ref=e304] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e310]:
    - heading "Pied de page" [level=2] [ref=e311]
    - generic [ref=e312]:
      - generic [ref=e313]:
        - paragraph [ref=e314]: Event Village
        - paragraph [ref=e315]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e316]:
        - paragraph [ref=e317]: Sortir
        - list [ref=e318]:
          - listitem [ref=e319]:
            - link "Explorer les événements" [ref=e320] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e321]:
            - link "Aujourd’hui" [ref=e322] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e323]:
            - link "Ce week-end" [ref=e324] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e325]:
            - link "Événements gratuits" [ref=e326] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e327]:
        - paragraph [ref=e328]: Services
        - list [ref=e329]:
          - listitem [ref=e330]:
            - link "Billetterie" [ref=e331] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e332]:
            - link "Salles de fête" [ref=e333] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e334]:
            - link "Restaurants et tables" [ref=e335] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e336]:
        - paragraph [ref=e337]: Mon compte
        - list [ref=e338]:
          - listitem [ref=e339]:
            - link "Mes billets" [ref=e340] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e341]:
            - link "Mes commandes" [ref=e342] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e343]:
            - link "Notifications" [ref=e344] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e345]:
            - link "Mon profil" [ref=e346] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e347]:
        - paragraph [ref=e348]: Professionnels
        - list [ref=e349]:
          - listitem [ref=e350]:
            - link "Vendre mes billets" [ref=e351] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e352]:
            - link "Proposer ma salle ou mon restaurant" [ref=e353] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e354]:
        - paragraph [ref=e355]: Event Village
        - list [ref=e356]:
          - listitem [ref=e357]:
            - link "Aide et contact" [ref=e358] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e359]:
            - link "Conditions générales" [ref=e360] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e361]:
            - link "Confidentialité" [ref=e362] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e363]:
            - link "Mentions légales" [ref=e364] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e365]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e366]
```

# Test source

```ts
  457 |         .map((m) => ({ name: m.name, startTime: m.startTime })));
  458 | }
  459 | 
  460 | // ── Écran du contrôleur ────────────────────────────────────────────────────
  461 | 
  462 | function escapeRe(s: string): string {
  463 |     return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  464 | }
  465 | 
  466 | /**
  467 |  * Ouvre /controller/scanner sur l'écran « Commencer le contrôle » (ScannerStartScreen, D49, écran committé par
  468 |  * fix(7.2e)) : bouton radio de l'événement (nom accessible = titre, date, lieu), puis « Commencer le contrôle »,
  469 |  * mode caméra (aria-pressed), titre de l'événement dans la barre d'état, flux vidéo en lecture. Les replis du lot 6
  470 |  * (liste déroulante, bouton d'événement) sont retirés : l'écran réel est exigé.
  471 |  */
  472 | export async function openScanner(page: Page, eventTitle: string): Promise<void> {
  473 |     await page.goto('/controller/scanner');
  474 |     await expect(page.getByRole('heading', { level: 1, name: /^commencer le contr[ôo]le$/i }),
  475 |         'scanner : écran « Commencer le contrôle » (D49)').toBeVisible({ timeout: 45_000 });
  476 |     const radio = page.getByRole('radio', { name: new RegExp(escapeRe(eventTitle)) });
  477 |     await expect(radio, `scanner : l'événement « ${eventTitle} » est proposé sur l'écran de départ`).toHaveCount(1, { timeout: 45_000 });
  478 |     await radio.check();
  479 |     await expect(radio, `scanner : événement « ${eventTitle} » choisi`).toBeChecked();
  480 |     await page.getByRole('button', { name: /^commencer le contr[ôo]le$/i }).click();
  481 |     const camera = page.getByRole('button', { name: /^caméra$/i });
  482 |     await expect(camera, 'scanner : bascule « Caméra / Saisie manuelle » affichée après le départ').toBeVisible({ timeout: 30_000 });
  483 |     if ((await camera.getAttribute('aria-pressed')) !== 'true') await camera.click();
  484 |     await expect(camera, 'scanner : mode caméra').toHaveAttribute('aria-pressed', 'true');
  485 |     await expect(page.getByText(eventTitle).filter({ visible: true }).first(), `scanner : événement « ${eventTitle} » affiché`).toBeVisible();
  486 |     await page.waitForFunction(() => Array.from(document.querySelectorAll('video')).some((v) => v.readyState >= 2), null, { timeout: 30_000 })
  487 |         .catch((err: unknown) => {
  488 |             throw new Error(`scanner : aucun flux vidéo en lecture après le choix de l'événement (${err instanceof Error ? err.message.split('\n')[0] : String(err)})`);
  489 |         });
  490 | }
  491 | 
  492 | /** Payload du QR dynamique courant d'un billet, lu par la route du porteur depuis sa page (cookies de session). */
  493 | export async function livePayload(holderPage: Page, ticketId: string): Promise<string> {
  494 |     const out = await holderPage.evaluate(async (id) => {
  495 |         const res = await fetch(`/api/tickets/${id}/live-code`, { cache: 'no-store' });
  496 |         const text = await res.text();
  497 |         return { status: res.status, text };
  498 |     }, ticketId);
  499 |     if (out.status !== 200) throw new Error(`live-code du billet ${ticketId} : HTTP ${out.status} ${out.text.slice(0, 200)}`);
  500 |     let payload = '';
  501 |     try {
  502 |         payload = String((JSON.parse(out.text) as { payload?: unknown }).payload ?? '');
  503 |     } catch (err) {
  504 |         throw new Error(`live-code du billet ${ticketId} : réponse illisible (${err instanceof Error ? err.message : String(err)}) : ${out.text.slice(0, 200)}`);
  505 |     }
  506 |     if (!payload.includes(ticketId)) throw new Error(`live-code du billet ${ticketId} : payload inattendu « ${payload.slice(0, 120)} »`);
  507 |     return payload;
  508 | }
  509 | 
  510 | /** Payload dont le code ne se vérifie pas (même billet, même préfixe) : refus attendu (qr_expired / invalid). */
  511 | export function forgedPayload(payload: string): string {
  512 |     const m = /^(.*:)(\d{6})$/.exec(payload);
  513 |     if (!m) throw new Error(`payload sans code à 6 chiffres : « ${payload.slice(0, 120)} »`);
  514 |     const forged = String((Number(m[2]) + 500_001) % 1_000_000).padStart(6, '0');
  515 |     return `${m[1]}${forged}`;
  516 | }
  517 | 
  518 | // ── Barre d'achat de la fiche d'un événement (lot 8, 8.2 s) ────────────────
  519 | 
  520 | /** Décalage du bas de la barre dans app/events/[id]/page.tsx : `bottom-[calc(4.5rem+…)]`, soit 72 px sans zone sûre. */
  521 | const BUY_BAR_OFFSET_PX = 72;
  522 | const POSITION_TOLERANCE_PX = 2;
  523 | 
  524 | interface BarPosition { scrollY: number; scrollMax: number; top: number; bottom: number; left: number; right: number; innerWidth: number; innerHeight: number; navHeight: number }
  525 | 
  526 | /**
  527 |  * Barre d'achat posée sur l'écran, en haut de page puis à mi-page (panier non vide attendu). Bloc conteneur piégé par
  528 |  * `.ev-page-enter` (PROUVÉ, contrat 11.3) : elle défile avec la page, loin sous l'écran, et n'a pas la largeur de l'écran.
  529 |  * Exigé aux deux positions : largeur pleine ; bas de la barre au-dessus de la barre de navigation, jamais recouvert ; et
  530 |  * au plus 72 px du bas de l'écran. La borne haute est le décalage actuel de la page, pas la hauteur de la navigation
  531 |  * (53 px mesurés) : voir la réponse de l'agent e2e, l'égalité du contrat 15.4 resterait fausse après le correctif 11.3.
  532 |  * Finit à mi-page.
  533 |  */
  534 | export async function expectBuyBarAnchored(page: Page, what: string): Promise<void> {
  535 |     const button = page.getByRole('button', { name: /^acheter \(/i });
  536 |     await expect(button, `${what} : bouton de la barre d'achat, montant calculé`).toBeVisible({ timeout: 20_000 });
  537 |     const bar = page.locator('div.fixed').filter({ has: button });
  538 |     await expect(bar, `${what} : une seule barre d'achat fixe`).toHaveCount(1);
  539 |     const at = (fraction: number): Promise<BarPosition> => bar.evaluate((el, f) => {
  540 |         const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
  541 |         window.scrollTo({ top: Math.round(scrollMax * f), behavior: 'instant' });
  542 |         const r = el.getBoundingClientRect();
  543 |         const nav = document.querySelector('nav[aria-label="Navigation rapide"]');
  544 |         return {
  545 |             scrollY: window.scrollY, scrollMax, top: r.top, bottom: r.bottom, left: r.left, right: r.right,
  546 |             innerWidth: window.innerWidth, innerHeight: window.innerHeight, navHeight: nav ? nav.getBoundingClientRect().height : 0,
  547 |         };
  548 |     }, fraction);
  549 |     for (const [label, fraction] of [['haut de page', 0], ['mi-page', 0.5]] as const) {
  550 |         const p = await at(fraction);
  551 |         const seen = `${what}, ${label} : ${JSON.stringify(p)}`;
  552 |         expect(p.navHeight, `barre de navigation du bas présente — ${seen}`).toBeGreaterThan(0);
  553 |         if (fraction > 0) expect(p.scrollY, `page réellement défilée — ${seen}`).toBeGreaterThan(0);
  554 |         expect(Math.abs(p.left), `gauche de la barre au bord de l'écran — ${seen}`).toBeLessThanOrEqual(POSITION_TOLERANCE_PX);
  555 |         expect(Math.abs(p.right - p.innerWidth), `droite de la barre au bord de l'écran — ${seen}`).toBeLessThanOrEqual(POSITION_TOLERANCE_PX);
  556 |         const fromBottom = p.innerHeight - p.bottom;
> 557 |         expect(fromBottom, `bas de la barre au-dessus de la navigation, jamais recouvert — ${seen}`).toBeGreaterThanOrEqual(p.navHeight - POSITION_TOLERANCE_PX);
      |                                                                                                      ^ Error: bas de la barre au-dessus de la navigation, jamais recouvert — fiche de « ce soir », haut de page : {"scrollY":0,"scrollMax":4105,"top":651,"bottom":780,"left":0,"right":390,"innerWidth":390,"innerHeight":844,"navHeight":73}
  558 |         expect(fromBottom, `bas de la barre près du bas de l'écran — ${seen}`).toBeLessThanOrEqual(BUY_BAR_OFFSET_PX + POSITION_TOLERANCE_PX);
  559 |     }
  560 | }
  561 | 
  562 | // ── Statistiques et fichiers de mesure ─────────────────────────────────────
  563 | 
  564 | export function median(values: number[]): number | null {
  565 |     if (values.length === 0) return null;
  566 |     const s = [...values].sort((a, b) => a - b);
  567 |     const mid = Math.floor(s.length / 2);
  568 |     return s.length % 2 === 1 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  569 | }
  570 | 
  571 | /** Centile par rang (nearest-rank) : p95 de 10 valeurs = la plus grande. */
  572 | export function percentile(values: number[], p: number): number | null {
  573 |     if (values.length === 0) return null;
  574 |     const s = [...values].sort((a, b) => a - b);
  575 |     const rank = Math.max(1, Math.ceil((p / 100) * s.length));
  576 |     return s[rank - 1];
  577 | }
  578 | 
  579 | export function fmtMs(v: number | null): string {
  580 |     return v === null ? '—' : String(Math.round(v));
  581 | }
  582 | 
  583 | /** Écrit un TSV dans .e2e-captures/perf/ (remplace le fichier). */
  584 | export function writePerfFile(name: string, content: string): string {
  585 |     fs.mkdirSync(PERF_DIR, { recursive: true });
  586 |     const file = path.join(PERF_DIR, name);
  587 |     fs.writeFileSync(file, content.endsWith('\n') ? content : `${content}\n`, 'utf8');
  588 |     return file;
  589 | }
  590 | 
  591 | /** Ajoute des lignes à un fichier de .e2e-captures/perf/ ; l'en-tête n'est écrit qu'à la création. */
  592 | export function appendPerfFile(name: string, header: string | null, lines: string[]): string {
  593 |     fs.mkdirSync(PERF_DIR, { recursive: true });
  594 |     const file = path.join(PERF_DIR, name);
  595 |     const prefix = !fs.existsSync(file) && header ? `${header}\n` : '';
  596 |     fs.appendFileSync(file, `${prefix}${lines.join('\n')}\n`, 'utf8');
  597 |     return file;
  598 | }
  599 | 
```
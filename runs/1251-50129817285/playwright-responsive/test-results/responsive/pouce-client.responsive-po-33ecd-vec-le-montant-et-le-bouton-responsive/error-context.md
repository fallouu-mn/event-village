# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pouce-client.responsive.spec.ts >> pouce client · clair · client >> point 4 — réserver une salle, une table, payer ce qui reste : barre avec le montant et le bouton
- Location: e2e/pouce-client.responsive.spec.ts:165:13

# Error details

```
Error: réserver une table, sans heure : rien n'est caché sous la barre en fin de page

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "© Event Village (729 > 720)",
+   "2026 (729 > 720)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - banner [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
          - link "Event Village, accueil" [ref=e17] [cursor=pointer]:
            - /url: /
            - generic [ref=e18]: Event Village
        - generic [ref=e21]:
          - button "Ouvrir la recherche" [ref=e22] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e27] [cursor=pointer]':
            - generic [ref=e28]: "Mode d'affichage :"
            - generic [ref=e29]: passer en mode sombre
          - button "Notifications, 13 non lues" [ref=e36] [cursor=pointer]:
            - generic [aria-hidden] [ref=e40]: "13"
          - link "Mon profil (Fatou Mbaye)" [ref=e41] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e42]: FM
    - main [ref=e44]:
      - generic [ref=e46]:
        - link "Tous les établissements" [ref=e47] [cursor=pointer]:
          - /url: /tables
        - generic [ref=e52]:
          - article [ref=e53]:
            - region "Photos de La Terrasse du Plateau" [ref=e54]:
              - generic [ref=e55]:
                - generic [ref=e56]:
                  - button "Agrandir la photo 1 sur 2" [ref=e57]:
                    - img "Photo 1 sur 2 de La Terrasse du Plateau" [ref=e58]
                  - button "Agrandir la photo 2 sur 2" [ref=e59]
                - button "Photo précédente" [ref=e61] [cursor=pointer]
                - button "Photo suivante" [ref=e68] [cursor=pointer]
                - button "Voir les photos en plein écran" [ref=e77] [cursor=pointer]
                - generic [ref=e83]: Photo 1 sur 2
            - generic [ref=e84]:
              - generic [ref=e85]: Restaurant
              - heading "La Terrasse du Plateau" [level=1] [ref=e87]
              - paragraph [ref=e88]:
                - generic [ref=e92]: 8, rue Carnot, Dakar-Plateau, Dakar
              - paragraph [ref=e93]:
                - generic [ref=e94]: Proposé par
                - link "Baobab Scène" [ref=e95] [cursor=pointer]:
                  - /url: /p/baobab-scene
            - list "L’essentiel" [ref=e96]:
              - listitem [ref=e97]:
                - generic [ref=e102]:
                  - paragraph [ref=e103]: Acompte 5 000 F CFA par personne
                  - paragraph [ref=e104]: Payé en ligne pour garder la table, frais de service en plus
              - listitem [ref=e105]:
                - generic [ref=e109]:
                  - paragraph [ref=e110]: Confirmation immédiate
                  - paragraph [ref=e111]: Votre table est confirmée tout de suite
              - listitem [ref=e112]:
                - generic [ref=e119]:
                  - paragraph [ref=e120]: De 1 à 8 personnes
                  - paragraph [ref=e121]: Selon les tables de l’établissement
              - listitem [ref=e122]:
                - generic [ref=e127]:
                  - paragraph [ref=e128]: Table pour 2 h
                  - paragraph [ref=e129]: Durée prévue pour votre repas ou votre soirée
            - region [ref=e130]:
              - heading "À propos" [level=2] [ref=e131]
              - paragraph [ref=e132]: "Cuisine sénégalaise et grillades de la mer au cœur du Plateau : thiéboudiène le midi, poissons braisés le soir. Salle climatisée et terrasse ombragée ; menus de groupe sur demande."
            - region [ref=e133]:
              - heading "Horaires" [level=2] [ref=e134]
              - list [ref=e135]:
                - listitem [ref=e136]:
                  - generic [ref=e137]: Lundi
                  - generic [ref=e138]:
                    - generic [ref=e139]: 12 h à 15 h
                    - generic [ref=e140]: 19 h à 23 h 30
                - listitem [ref=e141]:
                  - generic [ref=e142]: Mardi
                  - generic [ref=e143]:
                    - generic [ref=e144]: 12 h à 15 h
                    - generic [ref=e145]: 19 h à 23 h 30
                - listitem [ref=e146]:
                  - generic [ref=e147]: Mercredi
                  - generic [ref=e148]:
                    - generic [ref=e149]: 12 h à 15 h
                    - generic [ref=e150]: 19 h à 23 h 30
                - listitem [ref=e151]:
                  - generic [ref=e152]: Jeudi · aujourd’hui
                  - generic [ref=e153]:
                    - generic [ref=e154]: 12 h à 15 h
                    - generic [ref=e155]: 19 h à 23 h 30
                - listitem [ref=e156]:
                  - generic [ref=e157]: Vendredi
                  - generic [ref=e158]:
                    - generic [ref=e159]: 12 h à 15 h
                    - generic [ref=e160]: 19 h à 23 h 30
                - listitem [ref=e161]:
                  - generic [ref=e162]: Samedi
                  - generic [ref=e163]:
                    - generic [ref=e164]: 12 h à 15 h
                    - generic [ref=e165]: 19 h à 23 h 30
                - listitem [ref=e166]:
                  - generic [ref=e167]: Dimanche
                  - generic [ref=e168]:
                    - generic [ref=e169]: 12 h à 15 h
                    - generic [ref=e170]: 19 h à 23 h 30
              - generic [ref=e171]:
                - heading "Fermetures exceptionnelles à venir" [level=3] [ref=e172]
                - list [ref=e177]:
                  - listitem [ref=e178]: Dimanche 27 décembre, toute la journée
            - region [ref=e179]:
              - heading "Adresse" [level=2] [ref=e180]
              - paragraph [ref=e181]: 8, rue Carnot, Dakar-Plateau, Dakar
              - generic [ref=e182]:
                - img "La Terrasse du Plateau, 8, rue Carnot, Dakar-Plateau, Dakar" [ref=e189]:
                  - generic [ref=e190]: La Terrasse du Plateau
                - button "Afficher la carte" [ref=e194] [cursor=pointer]
              - link "Voir l’itinéraire" [ref=e200] [cursor=pointer]:
                - /url: https://www.google.com/maps/dir/?api=1&destination=14.6681,-17.4335
            - region [ref=e210]:
              - heading "Bon à savoir" [level=2] [ref=e211]
              - list [ref=e212]:
                - listitem [ref=e213]:
                  - generic [ref=e218]:
                    - heading "Annulation" [level=3] [ref=e219]
                    - paragraph [ref=e220]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement."
                - listitem [ref=e221]:
                  - generic [ref=e226]:
                    - heading "Retard" [level=3] [ref=e227]
                    - paragraph [ref=e228]: Votre table est gardée 30 minutes après l’heure prévue. Au-delà, elle peut être donnée à d’autres clients.
                - listitem [ref=e229]:
                  - generic [ref=e234]:
                    - heading "Paiement de l’acompte" [level=3] [ref=e235]
                    - paragraph [ref=e236]: "Après la réservation, vous avez 15 minutes pour payer par Wave ou Orange Money ; sinon la table est libérée. Des frais de service s’ajoutent : leur montant exact s’affiche avant de réserver."
            - paragraph [ref=e237]:
              - text: Un problème avec cette fiche ?
              - link "Signaler" [ref=e238] [cursor=pointer]:
                - /url: /signaler?type=VENUE&id=339b66e1-bbf7-4e9b-a61a-cea5b08d1ac0
          - complementary [ref=e239]:
            - generic [ref=e240]:
              - generic [ref=e241]:
                - heading "Réserver une table" [level=2] [ref=e242]
                - list [ref=e243]:
                  - listitem [ref=e244]: Acompte 5 000 F CFA par personne
                  - listitem [ref=e248]: Confirmation immédiate
              - region [ref=e251]:
                - heading "Combien de personnes ?" [level=3] [ref=e253]:
                  - generic [aria-hidden] [ref=e254]: "1"
                  - text: Combien de personnes ?
                - generic [ref=e255]:
                  - generic [ref=e256]: Personnes
                  - generic [ref=e257]:
                    - button "Une personne de moins" [ref=e258] [cursor=pointer]
                    - generic [ref=e263]:
                      - textbox "Personnes" [ref=e264]: "4"
                      - generic [aria-hidden] [ref=e265]: personnes
                    - button "Une personne de plus" [ref=e266] [cursor=pointer]
                  - paragraph [ref=e271]: Tables de 1 à 8 personnes. Plus de 50 ? Contactez l’établissement.
              - region [ref=e272]:
                - heading "Quel jour ?" [level=3] [ref=e274]:
                  - generic [aria-hidden] [ref=e275]: "2"
                  - text: Quel jour ?
                - group "Jour" [ref=e276]:
                  - radiogroup "Choisir un jour" [ref=e278]:
                    - radio "jeu. 17 déc. 2026" [ref=e279] [cursor=pointer]:
                      - generic [ref=e280]: jeu.
                      - generic [ref=e281]: "17"
                      - generic [ref=e282]: déc.
                    - radio "ven. 18 déc. 2026" [ref=e283] [cursor=pointer]:
                      - generic [ref=e284]: ven.
                      - generic [ref=e285]: "18"
                      - generic [ref=e286]: déc.
                    - radio "sam. 19 déc. 2026" [ref=e287] [cursor=pointer]:
                      - generic [ref=e288]: sam.
                      - generic [ref=e289]: "19"
                      - generic [ref=e290]: déc.
                    - radio "dim. 20 déc. 2026" [checked] [ref=e291] [cursor=pointer]:
                      - generic [ref=e292]: dim.
                      - generic [ref=e293]: "20"
                      - generic [ref=e294]: déc.
                    - radio "lun. 21 déc. 2026" [ref=e295] [cursor=pointer]:
                      - generic [ref=e296]: lun.
                      - generic [ref=e297]: "21"
                      - generic [ref=e298]: déc.
                    - radio "mar. 22 déc. 2026" [ref=e299] [cursor=pointer]:
                      - generic [ref=e300]: mar.
                      - generic [ref=e301]: "22"
                      - generic [ref=e302]: déc.
                    - radio "mer. 23 déc. 2026" [ref=e303] [cursor=pointer]:
                      - generic [ref=e304]: mer.
                      - generic [ref=e305]: "23"
                      - generic [ref=e306]: déc.
                    - radio "jeu. 24 déc. 2026" [ref=e307] [cursor=pointer]:
                      - generic [ref=e308]: jeu.
                      - generic [ref=e309]: "24"
                      - generic [ref=e310]: déc.
                    - radio "ven. 25 déc. 2026" [ref=e311] [cursor=pointer]:
                      - generic [ref=e312]: ven.
                      - generic [ref=e313]: "25"
                      - generic [ref=e314]: déc.
                    - radio "sam. 26 déc. 2026" [ref=e315] [cursor=pointer]:
                      - generic [ref=e316]: sam.
                      - generic [ref=e317]: "26"
                      - generic [ref=e318]: déc.
                    - radio "dim. 27 déc. 2026" [ref=e319] [cursor=pointer]:
                      - generic [ref=e320]: dim.
                      - generic [ref=e321]: "27"
                      - generic [ref=e322]: déc.
                    - radio "lun. 28 déc. 2026" [ref=e323] [cursor=pointer]:
                      - generic [ref=e324]: lun.
                      - generic [ref=e325]: "28"
                      - generic [ref=e326]: déc.
                    - radio "mar. 29 déc. 2026" [ref=e327] [cursor=pointer]:
                      - generic [ref=e328]: mar.
                      - generic [ref=e329]: "29"
                      - generic [ref=e330]: déc.
                    - radio "mer. 30 déc. 2026" [ref=e331] [cursor=pointer]:
                      - generic [ref=e332]: mer.
                      - generic [ref=e333]: "30"
                      - generic [ref=e334]: déc.
                  - generic [ref=e335]:
                    - generic [ref=e336]: Autre jour…
                    - textbox "Autre jour…" [ref=e338]
                    - paragraph [ref=e339]: Jusqu’à 90 jours à l’avance.
              - region [ref=e340]:
                - generic [ref=e341]:
                  - heading "À quelle heure ?" [level=3] [ref=e342]:
                    - generic [aria-hidden] [ref=e343]: "3"
                    - text: À quelle heure ?
                  - paragraph [ref=e344]: Table pour 2 h
                - group "Zone (facultatif)" [ref=e345]:
                  - button "Toutes les zones" [pressed] [ref=e346] [cursor=pointer]
                  - button "Salle climatisée" [ref=e351] [cursor=pointer]
                  - button "Terrasse" [ref=e357] [cursor=pointer]
                - status [ref=e363]
                - generic [ref=e364]:
                  - generic [ref=e365]:
                    - heading "Midi" [level=4] [ref=e366]
                    - list [ref=e367]:
                      - listitem [ref=e368]:
                        - button "12 h" [ref=e369] [cursor=pointer]
                      - listitem [ref=e371]:
                        - button "12 h 30" [ref=e372] [cursor=pointer]
                      - listitem [ref=e374]:
                        - button "13 h" [ref=e375] [cursor=pointer]
                  - generic [ref=e377]:
                    - heading "Soir" [level=4] [ref=e378]
                    - list [ref=e379]:
                      - listitem [ref=e380]:
                        - button "19 h" [ref=e381] [cursor=pointer]
                      - listitem [ref=e383]:
                        - button "19 h 30" [ref=e384] [cursor=pointer]
                      - listitem [ref=e386]:
                        - button "20 h" [ref=e387] [cursor=pointer]
                      - listitem [ref=e389]:
                        - button "20 h 30" [ref=e390] [cursor=pointer]
                      - listitem [ref=e392]:
                        - button "21 h" [ref=e393] [cursor=pointer]
                      - listitem [ref=e395]:
                        - button "21 h 30" [ref=e396] [cursor=pointer]
              - region [ref=e398]:
                - heading "Une demande particulière ?" [level=3] [ref=e400]:
                  - generic [aria-hidden] [ref=e401]: "4"
                  - text: Une demande particulière ?
                - generic [ref=e402]:
                  - generic [ref=e403]:
                    - generic [ref=e404]: Demande particulière (facultatif)
                    - generic [ref=e405]: 0 / 500
                  - textbox "Demande particulière (facultatif)" [ref=e406]:
                    - /placeholder: "Par exemple : anniversaire, chaise haute, table au calme"
                  - paragraph [ref=e407]: Transmise à l’établissement avec votre réservation.
              - generic [ref=e408]:
                - paragraph [ref=e409]:
                  - generic [ref=e414]: Dimanche 20 décembre · 4 personnes · choisissez une heure
                - generic [ref=e415]:
                  - status [ref=e416]: "Total à payer : 21 000 F CFA."
                  - generic [ref=e417]:
                    - generic [ref=e418]:
                      - term [ref=e419]: Acompte (4 personnes)
                      - definition [ref=e420]: 20 000 F CFA
                    - generic [ref=e421]:
                      - term [ref=e422]: Frais de service
                      - definition [ref=e423]: 1 000 F CFA
                    - generic [ref=e424]:
                      - term [ref=e425]: Total à payer
                      - definition [ref=e426]: 21 000 F CFA
                - paragraph [ref=e427]: "Annulation gratuite jusqu’à 2 h avant l’heure : l’acompte vous est rendu en entier. Après, il est gardé par l’établissement. Cet acompte, frais de service compris, est le seul paiement demandé ici pour réserver."
              - generic [ref=e428]:
                - paragraph [ref=e429]: Choisissez une heure pour réserver.
                - paragraph [ref=e430]: Après la réservation, la table vous est gardée 15 minutes, le temps de payer l’acompte par Wave ou Orange Money.
              - region "Réservation de la table" [ref=e431]:
                - generic [ref=e432]:
                  - generic [ref=e433]:
                    - paragraph [ref=e434]: Dimanche 20 décembre · 4 personnes
                    - paragraph [ref=e435]: 21 000 F CFA
                    - paragraph [ref=e436]: Total à payer
                  - button "Choisir l’heure" [ref=e437] [cursor=pointer]
  - contentinfo [ref=e440]:
    - heading "Pied de page" [level=2] [ref=e441]
    - navigation "Aide" [ref=e443]:
      - list [ref=e444]:
        - listitem [ref=e445]:
          - link "Aide" [ref=e446] [cursor=pointer]:
            - /url: /aide
        - listitem [ref=e448]:
          - link "Conditions" [ref=e449] [cursor=pointer]:
            - /url: /conditions
        - listitem [ref=e450]:
          - link "Confidentialité" [ref=e451] [cursor=pointer]:
            - /url: /confidentialite
        - listitem [ref=e452]:
          - link "Mentions légales" [ref=e453] [cursor=pointer]:
            - /url: /mentions-legales
    - paragraph [ref=e454]:
      - generic [ref=e455]: © Event Village 2026
  - alert [ref=e456]
```

# Test source

```ts
  8   | function escapeRe(s: string): string {
  9   |     return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  10  | }
  11  | 
  12  | /** Ouvre le menu « Plus » (ou « Gérer ») de l'écran, ou celui de `about` quand il y en a un par carte ; rend sa feuille. */
  13  | export async function openMore(page: Page, opts: { label?: 'Plus' | 'Gérer'; about?: string; within?: Locator } = {}): Promise<Locator> {
  14  |     const label = opts.label ?? 'Plus';
  15  |     const name = opts.about ? new RegExp(`^${label}\\s*: ${escapeRe(opts.about)}`) : new RegExp(`^${label}\\s*: `);
  16  |     await (opts.within ?? page).getByRole('button', { name }).filter({ visible: true }).first().click();
  17  |     const sheet = page.getByRole('dialog', { name: label, exact: true });
  18  |     await expect(sheet, `menu « ${label} » ouvert`).toBeVisible();
  19  |     return sheet;
  20  | }
  21  | 
  22  | /** Ligne du menu : bouton ou lien. */
  23  | export function moreRow(sheet: Locator, action: RegExp): Locator {
  24  |     return sheet.getByRole('button', { name: action }).or(sheet.getByRole('link', { name: action })).first();
  25  | }
  26  | 
  27  | /** Ouvre le menu, touche une action ; la feuille se ferme d'elle-même. */
  28  | export async function chooseMore(page: Page, action: RegExp, opts: Parameters<typeof openMore>[1] = {}): Promise<void> {
  29  |     const sheet = await openMore(page, opts);
  30  |     await moreRow(sheet, action).click();
  31  | }
  32  | 
  33  | // ── Scanner ────────────────────────────────────────────────────────────────
  34  | 
  35  | /** Mode en cours du contrôle (caméra ou saisie), lu sur l'écran. */
  36  | export async function expectScanMode(page: Page, mode: 'camera' | 'manual', what = 'scanner'): Promise<void> {
  37  |     await expect(page.locator('[data-scan-mode]').first(), `${what} : mode ${mode === 'camera' ? 'caméra' : 'saisie manuelle'}`)
  38  |         .toHaveAttribute('data-scan-mode', mode, { timeout: 30_000 });
  39  | }
  40  | 
  41  | /** « Guichet » et « Caisse » s'ouvrent depuis « Plus » ; « Revenir au contrôle » ramène à la caméra. */
  42  | export async function openScannerArea(page: Page, area: 'guichet' | 'caisse' | 'contrôle'): Promise<void> {
  43  |     const back = page.getByRole('button', { name: /^revenir au contr[ôo]le$/i });
  44  |     if (area === 'contrôle') {
  45  |         if (await back.isVisible()) await back.click();
  46  |         await expectScanMode(page, 'camera', 'retour au contrôle');
  47  |         return;
  48  |     }
  49  |     await chooseMore(page, area === 'guichet' ? /^guichet/i : /^caisse/i);
  50  |     await expect(page.getByRole('heading', { level: 2, name: area === 'guichet' ? 'Guichet' : 'Caisse', exact: true }), `espace « ${area} »`).toBeVisible();
  51  | }
  52  | 
  53  | // ── Fiche d'un événement : cinq onglets, deux rubriques au plus par onglet ─────────────────────────────────
  54  | 
  55  | const PLACES: Readonly<Record<string, { tab: string; rubrique?: string }>> = {
  56  |     apercu: { tab: 'Aperçu', rubrique: 'Chiffres' },
  57  |     infos: { tab: 'Aperçu', rubrique: 'Infos' },
  58  |     ventes: { tab: 'Ventes' },
  59  |     tables: { tab: 'Ventes', rubrique: 'Tables' },
  60  |     invitations: { tab: 'Invitations' },
  61  |     entrees: { tab: 'Entrées', rubrique: 'Passages' },
  62  |     equipe: { tab: 'Entrées', rubrique: 'Équipe' },
  63  |     caisse: { tab: 'Caisse', rubrique: 'Caisses' },
  64  |     cloture: { tab: 'Caisse', rubrique: 'Clôture' },
  65  | };
  66  | 
  67  | export type Pilotage = 'apercu' | 'infos' | 'ventes' | 'tables' | 'invitations' | 'entrees' | 'equipe' | 'caisse' | 'cloture';
  68  | 
  69  | /** Rubrique affichée : son onglet est sélectionné, et son choix quand l'onglet en a deux. */
  70  | export async function expectPilotage(page: Page, where: Pilotage): Promise<void> {
  71  |     const place = PLACES[where];
  72  |     await expect(page.getByRole('tab', { name: place.tab, exact: true, selected: true })).toBeVisible({ timeout: 30_000 });
  73  |     if (place.rubrique) await expect(page.getByRole('radio', { name: place.rubrique, exact: true })).toHaveAttribute('aria-checked', 'true');
  74  | }
  75  | 
  76  | /** Ouvre une rubrique comme l'organisateur : l'onglet, puis le choix en tête. */
  77  | export async function openPilotage(page: Page, where: Pilotage): Promise<void> {
  78  |     const place = PLACES[where];
  79  |     await page.getByRole('tab', { name: place.tab, exact: true }).click();
  80  |     if (place.rubrique) await page.getByRole('radio', { name: place.rubrique, exact: true }).click();
  81  |     await expectPilotage(page, where);
  82  | }
  83  | 
  84  | // ── Côté client : barres fixes ─────────────────────────────────────────────
  85  | 
  86  | /** Fin de la page : tout ce qui se lit s'arrête au-dessus de la barre fixe, pied de page compris. */
  87  | export async function expectEndReadable(page: Page, bar: Locator, what: string): Promise<void> {
  88  |     await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  89  |     await page.waitForTimeout(300);
  90  |     const top = (await bar.boundingBox())?.y ?? 0;
  91  |     const hidden = await page.evaluate((limit) => {
  92  |         const under: string[] = [];
  93  |         const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  94  |         for (let n = walker.nextNode(); n; n = walker.nextNode()) {
  95  |             const text = (n.textContent ?? '').trim();
  96  |             const el = n.parentElement;
  97  |             if (!text || !el || el.closest('script, style, noscript, [aria-hidden="true"], .sr-only')) continue;
  98  |             let fixed = false;
  99  |             for (let p: HTMLElement | null = el; p; p = p.parentElement) if (['fixed', 'sticky'].includes(getComputedStyle(p).position)) fixed = true;
  100 |             if (fixed) continue;
  101 |             const range = document.createRange();
  102 |             range.selectNodeContents(n);
  103 |             const r = range.getBoundingClientRect();
  104 |             if (r.width > 1 && r.height > 1 && r.bottom > limit + 1) under.push(`${text.slice(0, 60)} (${Math.round(r.bottom)} > ${Math.round(limit)})`);
  105 |         }
  106 |         return under;
  107 |     }, top);
> 108 |     expect(hidden, `${what} : rien n'est caché sous la barre en fin de page`).toEqual([]);
      |                                                                               ^ Error: réserver une table, sans heure : rien n'est caché sous la barre en fin de page
  109 |     await page.evaluate(() => window.scrollTo(0, 0));
  110 | }
  111 | 
  112 | /**
  113 |  * Clavier du téléphone (320 px de haut) simulé : le navigateur réduit `visualViewport` sans réduire la page. L'action reste
  114 |  * au-dessus, le champ en cours de saisie aussi. Clavier refermé ensuite.
  115 |  */
  116 | export async function expectAboveKeyboard(page: Page, action: Locator, field: Locator, what: string): Promise<void> {
  117 |     const KEYBOARD = 320;
  118 |     const set = (covered: number): Promise<void> => page.evaluate((c) => {
  119 |         const view = window.visualViewport as VisualViewport;
  120 |         Object.defineProperty(view, 'height', { configurable: true, get: () => window.innerHeight - c });
  121 |         view.dispatchEvent(new Event('resize'));
  122 |     }, covered);
  123 |     await set(KEYBOARD);
  124 |     await page.waitForTimeout(300);
  125 |     const limit = (page.viewportSize()?.height ?? 0) - KEYBOARD;
  126 |     const [a, f] = [await action.boundingBox(), await field.boundingBox()];
  127 |     expect(a, `${what} : bouton affiché, clavier ouvert`).not.toBeNull();
  128 |     if (a) {
  129 |         expect(a.y + a.height, `${what} : bouton au-dessus du clavier`).toBeLessThanOrEqual(limit);
  130 |         expect(a.y, `${what} : bouton à l'écran`).toBeGreaterThanOrEqual(0);
  131 |         if (f) expect(f.y + f.height, `${what} : champ en cours de saisie au-dessus de la barre`).toBeLessThanOrEqual(a.y);
  132 |     }
  133 |     await set(0);
  134 |     await page.waitForTimeout(100);
  135 | }
  136 | 
```
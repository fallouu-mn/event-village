# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · fumee-superadmin >> adm-mise-en-avant — Mise en avant
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-mise-en-avant (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - complementary [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f2e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f2e16]:
        - generic [ref=f2e17]: Administration
        - link "Tableau de bord" [ref=f2e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f2e29]:
          - paragraph [ref=f2e30]: Gestion
          - generic [ref=f2e31]:
            - link "Événements" [ref=f2e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Partenaires" [ref=f2e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f2e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f2e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f2e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f2e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f2e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f2e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f2e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f2e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f2e83]:
          - paragraph [ref=f2e84]: Finances
          - generic [ref=f2e85]:
            - link "Finance" [ref=f2e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f2e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f2e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f2e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f2e104]:
          - paragraph [ref=f2e105]: Engagement
          - generic [ref=f2e106]:
            - link "Parrainage" [ref=f2e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f2e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f2e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f2e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f2e129]:
          - paragraph [ref=f2e130]: Système
          - generic [ref=f2e131]:
            - link "Réglages" [ref=f2e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f2e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f2e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f2e148] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f2e152] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f2e159] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f2e165] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e170]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f2e171] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e173]: ES
          - generic [ref=f2e174]:
            - generic [ref=f2e175]: Elhadji SuperAdmin
            - generic [ref=f2e176]: Super-administrateur
        - generic [ref=f2e177]:
          - button "Se déconnecter" [ref=f2e178] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e183] [cursor=pointer]':
            - generic [ref=f2e184]: "Mode d'affichage :"
            - generic [ref=f2e185]: passer en mode clair
    - generic [ref=f2e191]:
      - banner [ref=f2e192]:
        - generic [ref=f2e193]:
          - link "Rechercher un événement…" [ref=f2e195] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e200]:
            - button "Notifications, 65 non lues" [ref=f2e202] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e206]: "65"
            - button "Elhadji SuperAdmin" [ref=f2e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e209]: ES
      - main [ref=f2e211]:
        - generic [ref=f2e213]:
          - generic [ref=f2e216]:
            - heading "Mise en avant" [level=1] [ref=f2e217]
            - paragraph [ref=f2e218]: Forfaits, emplacements payants, mises en avant offertes ou prolongées, et planning.
          - region [ref=f2e219]:
            - heading "Forfaits" [level=2] [ref=f2e220]
            - list [ref=f2e221]:
              - listitem [ref=f2e222]:
                - generic [ref=f2e223]:
                  - heading "3 jours" [level=3] [ref=f2e224]
                  - generic [ref=f2e225]: Proposé
                - paragraph [ref=f2e227]: 5 000 F CFA
                - paragraph [ref=f2e228]: 3 jours
                - generic [ref=f2e229]:
                  - generic [ref=f2e230]:
                    - generic [ref=f2e232]:
                      - text: Nom*
                      - generic [ref=f2e233]: (obligatoire)
                    - textbox "Nom (obligatoire)" [ref=f2e234]: 3 jours
                    - paragraph [ref=f2e235]: Vu par les organisateurs, par exemple « Week-end ».
                  - generic [ref=f2e236]:
                    - generic [ref=f2e237]:
                      - generic [ref=f2e239]:
                        - text: Durée (jours, 1 à 30)*
                        - generic [ref=f2e240]: (obligatoire)
                      - textbox "Durée (jours, 1 à 30) (obligatoire)" [ref=f2e241]: "3"
                    - generic [ref=f2e242]:
                      - generic [ref=f2e244]:
                        - text: Prix (F CFA)*
                        - generic [ref=f2e245]: (obligatoire)
                      - textbox "Prix (F CFA) (obligatoire)" [ref=f2e246]: "5000"
                  - generic [ref=f2e248]:
                    - generic [ref=f2e249]: Proposé aux organisateurs
                    - generic [ref=f2e251]:
                      - generic [aria-hidden] [ref=f2e252]: Activé
                      - switch "Proposé aux organisateurs" [checked] [ref=f2e253] [cursor=pointer]
                  - generic [ref=f2e255]:
                    - generic [ref=f2e257]:
                      - text: Motif*
                      - generic [ref=f2e258]: (obligatoire)
                    - textbox "Motif (obligatoire)" [ref=f2e259]
                  - button "Enregistrer" [ref=f2e260] [cursor=pointer]
                - button "Retirer ce forfait" [ref=f2e262] [cursor=pointer]
              - listitem [ref=f2e268]:
                - generic [ref=f2e269]:
                  - heading "7 jours" [level=3] [ref=f2e270]
                  - generic [ref=f2e271]: Proposé
                - paragraph [ref=f2e273]: 10 000 F CFA
                - paragraph [ref=f2e274]: 7 jours
                - generic [ref=f2e275]:
                  - generic [ref=f2e276]:
                    - generic [ref=f2e278]:
                      - text: Nom*
                      - generic [ref=f2e279]: (obligatoire)
                    - textbox "Nom (obligatoire)" [ref=f2e280]: 7 jours
                    - paragraph [ref=f2e281]: Vu par les organisateurs, par exemple « Week-end ».
                  - generic [ref=f2e282]:
                    - generic [ref=f2e283]:
                      - generic [ref=f2e285]:
                        - text: Durée (jours, 1 à 30)*
                        - generic [ref=f2e286]: (obligatoire)
                      - textbox "Durée (jours, 1 à 30) (obligatoire)" [ref=f2e287]: "7"
                    - generic [ref=f2e288]:
                      - generic [ref=f2e290]:
                        - text: Prix (F CFA)*
                        - generic [ref=f2e291]: (obligatoire)
                      - textbox "Prix (F CFA) (obligatoire)" [ref=f2e292]: "10000"
                  - generic [ref=f2e294]:
                    - generic [ref=f2e295]: Proposé aux organisateurs
                    - generic [ref=f2e297]:
                      - generic [aria-hidden] [ref=f2e298]: Activé
                      - switch "Proposé aux organisateurs" [checked] [ref=f2e299] [cursor=pointer]
                  - generic [ref=f2e301]:
                    - generic [ref=f2e303]:
                      - text: Motif*
                      - generic [ref=f2e304]: (obligatoire)
                    - textbox "Motif (obligatoire)" [ref=f2e305]
                  - button "Enregistrer" [ref=f2e306] [cursor=pointer]
                - button "Retirer ce forfait" [ref=f2e308] [cursor=pointer]
              - listitem [ref=f2e314]:
                - generic [ref=f2e315]:
                  - heading "14 jours" [level=3] [ref=f2e316]
                  - generic [ref=f2e317]: Proposé
                - paragraph [ref=f2e319]: 18 000 F CFA
                - paragraph [ref=f2e320]: 14 jours
                - generic [ref=f2e321]:
                  - generic [ref=f2e322]:
                    - generic [ref=f2e324]:
                      - text: Nom*
                      - generic [ref=f2e325]: (obligatoire)
                    - textbox "Nom (obligatoire)" [ref=f2e326]: 14 jours
                    - paragraph [ref=f2e327]: Vu par les organisateurs, par exemple « Week-end ».
                  - generic [ref=f2e328]:
                    - generic [ref=f2e329]:
                      - generic [ref=f2e331]:
                        - text: Durée (jours, 1 à 30)*
                        - generic [ref=f2e332]: (obligatoire)
                      - textbox "Durée (jours, 1 à 30) (obligatoire)" [ref=f2e333]: "14"
                    - generic [ref=f2e334]:
                      - generic [ref=f2e336]:
                        - text: Prix (F CFA)*
                        - generic [ref=f2e337]: (obligatoire)
                      - textbox "Prix (F CFA) (obligatoire)" [ref=f2e338]: "18000"
                  - generic [ref=f2e340]:
                    - generic [ref=f2e341]: Proposé aux organisateurs
                    - generic [ref=f2e343]:
                      - generic [aria-hidden] [ref=f2e344]: Activé
                      - switch "Proposé aux organisateurs" [checked] [ref=f2e345] [cursor=pointer]
                  - generic [ref=f2e347]:
                    - generic [ref=f2e349]:
                      - text: Motif*
                      - generic [ref=f2e350]: (obligatoire)
                    - textbox "Motif (obligatoire)" [ref=f2e351]
                  - button "Enregistrer" [ref=f2e352] [cursor=pointer]
                - button "Retirer ce forfait" [ref=f2e354] [cursor=pointer]
              - listitem [ref=f2e360]:
                - heading "Ajouter un forfait" [level=3] [ref=f2e361]
                - generic [ref=f2e362]:
                  - generic [ref=f2e363]:
                    - generic [ref=f2e365]:
                      - text: Nom*
                      - generic [ref=f2e366]: (obligatoire)
                    - textbox "Nom (obligatoire)" [ref=f2e367]
                    - paragraph [ref=f2e368]: Vu par les organisateurs, par exemple « Week-end ».
                  - generic [ref=f2e369]:
                    - generic [ref=f2e370]:
                      - generic [ref=f2e372]:
                        - text: Durée (jours, 1 à 30)*
                        - generic [ref=f2e373]: (obligatoire)
                      - textbox "Durée (jours, 1 à 30) (obligatoire)" [ref=f2e374]
                    - generic [ref=f2e375]:
                      - generic [ref=f2e377]:
                        - text: Prix (F CFA)*
                        - generic [ref=f2e378]: (obligatoire)
                      - textbox "Prix (F CFA) (obligatoire)" [ref=f2e379]
                  - generic [ref=f2e381]:
                    - generic [ref=f2e382]: Proposé aux organisateurs
                    - generic [ref=f2e384]:
                      - generic [aria-hidden] [ref=f2e385]: Activé
                      - switch "Proposé aux organisateurs" [checked] [ref=f2e386] [cursor=pointer]
                  - generic [ref=f2e388]:
                    - generic [ref=f2e390]:
                      - text: Motif*
                      - generic [ref=f2e391]: (obligatoire)
                    - textbox "Motif (obligatoire)" [ref=f2e392]
                  - button "Ajouter" [ref=f2e393] [cursor=pointer]
            - paragraph [ref=f2e397]: "Six forfaits au plus, au moins un proposé. Un changement de nom, de durée ou de prix ne touche jamais une mise en avant déjà payée : sa durée et son prix sont figés."
          - region [ref=f2e398]:
            - heading "Emplacements payants" [level=2] [ref=f2e399]
            - generic [ref=f2e400]:
              - generic [ref=f2e401]:
                - generic [ref=f2e403]:
                  - text: Sorties le même jour (1 à 10)*
                  - generic [ref=f2e404]: (obligatoire)
                - textbox "Sorties le même jour (1 à 10) (obligatoire)" [ref=f2e405]: "5"
              - generic [ref=f2e406]:
                - generic [ref=f2e408]:
                  - text: Motif*
                  - generic [ref=f2e409]: (obligatoire)
                - textbox "Motif (obligatoire)" [ref=f2e410]
              - button "Enregistrer" [ref=f2e411] [cursor=pointer]
            - paragraph [ref=f2e413]: S’il y a au moins une sortie sponsorisée, le bandeau de l’accueil n’affiche qu’elles. Les jours déjà réservés restent acquis.
          - region [ref=f2e414]:
            - heading "Offrir une mise en avant" [level=2] [ref=f2e415]
            - generic [ref=f2e416]:
              - generic [ref=f2e417]:
                - generic [ref=f2e418]: Titre de l’événement
                - textbox "Titre de l’événement" [ref=f2e420]
              - button "Chercher" [ref=f2e421] [cursor=pointer]
          - region [ref=f2e427]:
            - heading "En cours et à venir" [level=2] [ref=f2e428]
            - paragraph [ref=f2e429]: Aucune mise en avant en cours ni à venir.
          - region [ref=f2e430]:
            - heading "Planning des 30 prochains jours" [level=2] [ref=f2e431]
            - list [ref=f2e432]:
              - listitem [ref=f2e433]:
                - generic [ref=f2e434]:
                  - generic [ref=f2e435]: mer. 16 déc. 2026
                  - generic [ref=f2e436]: 0 / 5
              - listitem [ref=f2e438]:
                - generic [ref=f2e439]:
                  - generic [ref=f2e440]: jeu. 17 déc. 2026
                  - generic [ref=f2e441]: 0 / 5
              - listitem [ref=f2e443]:
                - generic [ref=f2e444]:
                  - generic [ref=f2e445]: ven. 18 déc. 2026
                  - generic [ref=f2e446]: 0 / 5
              - listitem [ref=f2e448]:
                - generic [ref=f2e449]:
                  - generic [ref=f2e450]: sam. 19 déc. 2026
                  - generic [ref=f2e451]: 0 / 5
              - listitem [ref=f2e453]:
                - generic [ref=f2e454]:
                  - generic [ref=f2e455]: dim. 20 déc. 2026
                  - generic [ref=f2e456]: 0 / 5
              - listitem [ref=f2e458]:
                - generic [ref=f2e459]:
                  - generic [ref=f2e460]: lun. 21 déc. 2026
                  - generic [ref=f2e461]: 0 / 5
              - listitem [ref=f2e463]:
                - generic [ref=f2e464]:
                  - generic [ref=f2e465]: mar. 22 déc. 2026
                  - generic [ref=f2e466]: 0 / 5
              - listitem [ref=f2e468]:
                - generic [ref=f2e469]:
                  - generic [ref=f2e470]: mer. 23 déc. 2026
                  - generic [ref=f2e471]: 0 / 5
              - listitem [ref=f2e473]:
                - generic [ref=f2e474]:
                  - generic [ref=f2e475]: jeu. 24 déc. 2026
                  - generic [ref=f2e476]: 0 / 5
              - listitem [ref=f2e478]:
                - generic [ref=f2e479]:
                  - generic [ref=f2e480]: ven. 25 déc. 2026
                  - generic [ref=f2e481]: 0 / 5
              - listitem [ref=f2e483]:
                - generic [ref=f2e484]:
                  - generic [ref=f2e485]: sam. 26 déc. 2026
                  - generic [ref=f2e486]: 0 / 5
              - listitem [ref=f2e488]:
                - generic [ref=f2e489]:
                  - generic [ref=f2e490]: dim. 27 déc. 2026
                  - generic [ref=f2e491]: 0 / 5
              - listitem [ref=f2e493]:
                - generic [ref=f2e494]:
                  - generic [ref=f2e495]: lun. 28 déc. 2026
                  - generic [ref=f2e496]: 0 / 5
              - listitem [ref=f2e498]:
                - generic [ref=f2e499]:
                  - generic [ref=f2e500]: mar. 29 déc. 2026
                  - generic [ref=f2e501]: 0 / 5
              - listitem [ref=f2e503]:
                - generic [ref=f2e504]:
                  - generic [ref=f2e505]: mer. 30 déc. 2026
                  - generic [ref=f2e506]: 0 / 5
              - listitem [ref=f2e508]:
                - generic [ref=f2e509]:
                  - generic [ref=f2e510]: jeu. 31 déc. 2026
                  - generic [ref=f2e511]: 0 / 5
              - listitem [ref=f2e513]:
                - generic [ref=f2e514]:
                  - generic [ref=f2e515]: ven. 1 janv. 2027
                  - generic [ref=f2e516]: 0 / 5
              - listitem [ref=f2e518]:
                - generic [ref=f2e519]:
                  - generic [ref=f2e520]: sam. 2 janv. 2027
                  - generic [ref=f2e521]: 0 / 5
              - listitem [ref=f2e523]:
                - generic [ref=f2e524]:
                  - generic [ref=f2e525]: dim. 3 janv. 2027
                  - generic [ref=f2e526]: 0 / 5
              - listitem [ref=f2e528]:
                - generic [ref=f2e529]:
                  - generic [ref=f2e530]: lun. 4 janv. 2027
                  - generic [ref=f2e531]: 0 / 5
              - listitem [ref=f2e533]:
                - generic [ref=f2e534]:
                  - generic [ref=f2e535]: mar. 5 janv. 2027
                  - generic [ref=f2e536]: 0 / 5
              - listitem [ref=f2e538]:
                - generic [ref=f2e539]:
                  - generic [ref=f2e540]: mer. 6 janv. 2027
                  - generic [ref=f2e541]: 0 / 5
              - listitem [ref=f2e543]:
                - generic [ref=f2e544]:
                  - generic [ref=f2e545]: jeu. 7 janv. 2027
                  - generic [ref=f2e546]: 0 / 5
              - listitem [ref=f2e548]:
                - generic [ref=f2e549]:
                  - generic [ref=f2e550]: ven. 8 janv. 2027
                  - generic [ref=f2e551]: 0 / 5
              - listitem [ref=f2e553]:
                - generic [ref=f2e554]:
                  - generic [ref=f2e555]: sam. 9 janv. 2027
                  - generic [ref=f2e556]: 0 / 5
              - listitem [ref=f2e558]:
                - generic [ref=f2e559]:
                  - generic [ref=f2e560]: dim. 10 janv. 2027
                  - generic [ref=f2e561]: 0 / 5
              - listitem [ref=f2e563]:
                - generic [ref=f2e564]:
                  - generic [ref=f2e565]: lun. 11 janv. 2027
                  - generic [ref=f2e566]: 0 / 5
              - listitem [ref=f2e568]:
                - generic [ref=f2e569]:
                  - generic [ref=f2e570]: mar. 12 janv. 2027
                  - generic [ref=f2e571]: 0 / 5
              - listitem [ref=f2e573]:
                - generic [ref=f2e574]:
                  - generic [ref=f2e575]: mer. 13 janv. 2027
                  - generic [ref=f2e576]: 0 / 5
              - listitem [ref=f2e578]:
                - generic [ref=f2e579]:
                  - generic [ref=f2e580]: jeu. 14 janv. 2027
                  - generic [ref=f2e581]: 0 / 5
          - region [ref=f2e583]:
            - heading "Journal" [level=2] [ref=f2e584]
            - status [ref=f2e585]:
              - generic [ref=f2e590]:
                - paragraph [ref=f2e591]: Aucun geste pour le moment
                - generic [ref=f2e592]: Chaque changement apparaîtra ici avec son motif.
  - alert [ref=f2e593]
```

# Test source

```ts
  39  | ];
  40  | 
  41  | interface Size { width: number; height: number; paysage?: boolean }
  42  | 
  43  | function sizesFor(p: ResponsivePage, theme: ThemeKey): Size[] {
  44  |     const base: Size[] = RESPONSIVE_WIDTHS
  45  |         .filter((w) => theme === 'clair' || RESPONSIVE_CAPTURE_WIDTHS.includes(w.width))
  46  |         .map((w) => ({ width: w.width, height: w.height }));
  47  |     const land: Size[] = p.paysage ? RESPONSIVE_LANDSCAPE.map((w) => ({ width: w.width, height: w.height, paysage: true })) : [];
  48  |     return [...base, ...land];
  49  | }
  50  | 
  51  | /** Page stable : polices chargées, réseau au repos (plafond 3 s, noté sinon), deux images d'affichage. */
  52  | async function settle(page: Page, notes: string[], at: string): Promise<void> {
  53  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  54  |     await page.waitForLoadState('networkidle', { timeout: 3_000 }).catch(() => { notes.push(`${at} : réseau jamais au repos en 3 s (attente plafonnée)`); });
  55  |     await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete), undefined, { timeout: 5_000 })
  56  |         .catch(() => { notes.push(`${at} : images encore en chargement après 5 s`); });
  57  |     await page.evaluate(() => new Promise<void>((resolve) => { requestAnimationFrame(() => requestAnimationFrame(() => resolve())); }));
  58  | }
  59  | 
  60  | interface ResponsiveRecord {
  61  |     page: string;
  62  |     titre: string;
  63  |     groupe: string;
  64  |     role: CaptureRole;
  65  |     theme: ThemeKey;
  66  |     url: string | null;
  67  |     sizes: Array<{ size: string; blocking: string[]; warnings: string[]; capture: string | null }>;
  68  |     notes: string[];
  69  |     error: string | null;
  70  | }
  71  | 
  72  | for (const theme of THEMES) {
  73  |     const roles = Array.from(new Set(RESPONSIVE_PAGES.map((p) => p.role)));
  74  |     for (const role of roles) {
  75  |         test.describe(`${theme.key} · ${role}`, () => {
  76  |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  77  |             for (const p of RESPONSIVE_PAGES.filter((x) => x.role === role)) {
  78  |                 test(`${p.id} — ${p.titre}`, async ({ page, context, guard, servicesLock }) => {
  79  |                     test.setTimeout(240_000);
  80  |                     const record: ResponsiveRecord = { page: p.id, titre: p.titre, groupe: p.groupe, role, theme: theme.key, url: null, sizes: [], notes: [], error: null };
  81  |                     try {
  82  |                         // Lot 10b (lot 11b : salles et tables) : verrou des services avant tout chargement (attente ajoutée au délai du test)
  83  |                         await servicesLock.enter(p.services ? 'services' : 'autres');
  84  |                         if (servicesLock.waitedMs >= 1_000) record.notes.push(`attente du verrou des services : ${Math.round(servicesLock.waitedMs / 1000)} s`);
  85  |                         if (p.services) {
  86  |                             record.notes.push('page des services : interrupteurs features.halls_enabled et features.tables_enabled ouverts le temps du test (e2e/support/services-switch.ts)');
  87  |                             await keepHomeOutOfServicesWindow(page);
  88  |                         }
  89  |                         const demo: DemoIds | null = p.needsIds ? readDemoIds() : null;
  90  |                         record.url = p.path(demo);
  91  |                         guard.configure({ allowFailures: p.allowFailures ?? [], ignoreConsoleErrors: false });
  92  |                         if (p.fakeCamera) await context.addInitScript(installFakeCamera, { mode: fakeScanMode() });
  93  |                         // Lot stabilité (contrôle durable) : erreur d'hydratation de React (n° 418, 423, 425, « did not match ») =
  94  |                         // page en échec, avec son nom et la largeur (les autres erreurs de la page restent notées)
  95  |                         const hydration = watchHydration(page);
  96  |                         let hydrationSeen = 0;
  97  |                         // Sonde de diagnostic (e2e/support/hydration.ts) : endroit de l'écart, imprimé au journal en cas d'erreur
  98  |                         await installHydrationProbe(context);
  99  |                         for (const size of sizesFor(p, theme.key)) {
  100 |                             const at = size.paysage ? `${size.width}×${size.height} px (paysage)` : `${size.width} px`;
  101 |                             await page.setViewportSize({ width: size.width, height: size.height });
  102 |                             const response = await page.goto(record.url, { waitUntil: 'load' });
  103 |                             if (p.expectStatus !== undefined) expect(response?.status(), `statut HTTP de ${record.url}`).toBe(p.expectStatus);
  104 |                             if (p.ready) await p.ready(page);
  105 |                             else await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 30_000 });
  106 |                             if (p.actions) await p.actions(page);
  107 |                             await settle(page, record.notes, at);
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH, references: p.references });
  109 |                             const blocking = checks.blocking.map((b) => (size.paysage ? b.replace(`${size.width} px`, at) : b));
  110 |                             // Finition 5 (point 1) : thème demandé vraiment affiché (classe dark et fond lus sur la page), bloquant
  111 |                             const themeIssue = themeProblem(await readTheme(page), theme.key, at);
  112 |                             if (themeIssue) blocking.push(themeIssue);
  113 |                             for (const h of hydration.since(hydrationSeen)) blocking.push(`erreur d'hydratation sur ${p.id} à ${at} : ${h}`);
  114 |                             if (hydration.since(hydrationSeen).length > 0) console.log(`[hydratation] sonde · ${p.id} · ${theme.key} · ${at}
  115 | ${formatProbe(await readProbe(page))}`);
  116 |                             hydrationSeen = hydration.mark();
  117 |                             let capture: string | null = null;
  118 |                             if (size.paysage || RESPONSIVE_CAPTURE_WIDTHS.includes(size.width)) {
  119 |                                 fs.mkdirSync(SHOTS, { recursive: true });
  120 |                                 capture = `${p.id}__${size.paysage ? `${size.width}x${size.height}` : size.width}__${theme.key}.jpg`;
  121 |                                 await page.screenshot({ path: path.join(SHOTS, capture), type: 'jpeg', quality: 80, animations: 'disabled', caret: 'hide', scale: 'css' });
  122 |                             }
  123 |                             record.sizes.push({ size: at, blocking, warnings: checks.warnings, capture });
  124 |                         }
  125 |                         // Erreur d'hydratation arrivée après le relevé de la dernière largeur : rattachée à celle-ci
  126 |                         const late = hydration.since(hydrationSeen);
  127 |                         const last = record.sizes[record.sizes.length - 1];
  128 |                         if (last) for (const h of late) last.blocking.push(`erreur d'hydratation sur ${p.id} (après le relevé de ${last.size}) : ${h}`);
  129 |                     } catch (err) {
  130 |                         record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  131 |                         throw err;
  132 |                     } finally {
  133 |                         // Erreurs de la page (console, requêtes) : notées, déjà bloquantes dans les captures
  134 |                         record.notes.push(...guard.blockingIssues().map((i) => `erreur de la page : ${i}`));
  135 |                         fs.mkdirSync(RESULTS, { recursive: true });
  136 |                         fs.writeFileSync(path.join(RESULTS, `${p.id}__${theme.key}.json`), `${JSON.stringify(record, null, 1)}\n`, 'utf8');
  137 |                     }
  138 |                     const blocking = record.sizes.flatMap((s) => s.blocking);
> 139 |                     expect(blocking, `contrôles responsive de ${p.id} (${theme.key})`).toEqual([]);
      |                                                                                        ^ Error: contrôles responsive de adm-mise-en-avant (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
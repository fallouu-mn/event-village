# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · fumee-superadmin >> adm-mise-en-avant — Mise en avant
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de adm-mise-en-avant (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « ES » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e2]:
    - complementary [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f5e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f5e16]:
        - generic [ref=f5e17]: Administration
        - link "Tableau de bord" [ref=f5e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=f5e29]:
          - paragraph [ref=f5e30]: Gestion
          - generic [ref=f5e31]:
            - link "Événements" [ref=f5e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Partenaires" [ref=f5e36] [cursor=pointer]:
              - /url: /admin/partners
            - link "Support billets" [ref=f5e42] [cursor=pointer]:
              - /url: /admin/support
            - link "Comptes" [ref=f5e46] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=f5e53] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=f5e59] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=f5e65] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=f5e70] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=f5e75] [cursor=pointer]:
              - /url: /admin/signalements
            - link "Avis" [ref=f5e79] [cursor=pointer]:
              - /url: /admin/avis
        - generic [ref=f5e83]:
          - paragraph [ref=f5e84]: Finances
          - generic [ref=f5e85]:
            - link "Finance" [ref=f5e86] [cursor=pointer]:
              - /url: /admin/finance
            - link "Retraits" [ref=f5e90] [cursor=pointer]:
              - /url: /admin/retraits
            - link "Abonnements" [ref=f5e95] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=f5e99] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=f5e104]:
          - paragraph [ref=f5e105]: Engagement
          - generic [ref=f5e106]:
            - link "Parrainage" [ref=f5e107] [cursor=pointer]:
              - /url: /admin/referral
            - link "Commissions" [ref=f5e112] [cursor=pointer]:
              - /url: /admin/commissions
            - link "Campagnes" [ref=f5e120] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=f5e125] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=f5e129]:
          - paragraph [ref=f5e130]: Système
          - generic [ref=f5e131]:
            - link "Réglages" [ref=f5e132] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=f5e137] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=f5e143] [cursor=pointer]:
              - /url: /admin/audit
            - link "Erreurs" [ref=f5e148] [cursor=pointer]:
              - /url: /admin/erreurs
            - link "Notifications" [ref=f5e152] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Sécurité du compte" [ref=f5e159] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=f5e165] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e170]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=f5e171] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e173]: ES
          - generic [ref=f5e174]:
            - generic [ref=f5e175]: Elhadji SuperAdmin
            - generic [ref=f5e176]: Super-administrateur
        - generic [ref=f5e177]:
          - button "Se déconnecter" [ref=f5e178] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e183] [cursor=pointer]':
            - generic [ref=f5e184]: "Mode d'affichage :"
            - generic [ref=f5e185]: passer en mode sombre
    - generic [ref=f5e191]:
      - banner [ref=f5e192]:
        - generic [ref=f5e193]:
          - link "Rechercher un événement…" [ref=f5e195] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e200]:
            - button "Notifications, 65 non lues" [ref=f5e202] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e206]: "65"
            - button "Elhadji SuperAdmin" [ref=f5e208] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e209]: ES
      - main [ref=f5e211]:
        - generic [ref=f5e213]:
          - generic [ref=f5e216]:
            - heading "Mise en avant" [level=1] [ref=f5e217]
            - paragraph [ref=f5e218]: Forfaits, emplacements payants, mises en avant offertes ou prolongées, et planning.
          - region [ref=f5e219]:
            - heading "Forfaits" [level=2] [ref=f5e220]
            - list [ref=f5e221]:
              - listitem [ref=f5e222]:
                - generic [ref=f5e223]:
                  - heading "3 jours" [level=3] [ref=f5e224]
                  - generic [ref=f5e225]: Proposé
                - paragraph [ref=f5e227]: 5 000 F CFA
                - paragraph [ref=f5e228]: 3 jours
                - generic [ref=f5e229]:
                  - generic [ref=f5e230]:
                    - generic [ref=f5e232]:
                      - text: Nom*
                      - generic [ref=f5e233]: (obligatoire)
                    - textbox "Nom (obligatoire)" [ref=f5e234]: 3 jours
                    - paragraph [ref=f5e235]: Vu par les organisateurs, par exemple « Week-end ».
                  - generic [ref=f5e236]:
                    - generic [ref=f5e237]:
                      - generic [ref=f5e239]:
                        - text: Durée (jours, 1 à 30)*
                        - generic [ref=f5e240]: (obligatoire)
                      - textbox "Durée (jours, 1 à 30) (obligatoire)" [ref=f5e241]: "3"
                    - generic [ref=f5e242]:
                      - generic [ref=f5e244]:
                        - text: Prix (F CFA)*
                        - generic [ref=f5e245]: (obligatoire)
                      - textbox "Prix (F CFA) (obligatoire)" [ref=f5e246]: "5000"
                  - generic [ref=f5e248]:
                    - generic [ref=f5e249]: Proposé aux organisateurs
                    - generic [ref=f5e251]:
                      - generic [aria-hidden] [ref=f5e252]: Activé
                      - switch "Proposé aux organisateurs" [checked] [ref=f5e253] [cursor=pointer]
                  - generic [ref=f5e255]:
                    - generic [ref=f5e257]:
                      - text: Motif*
                      - generic [ref=f5e258]: (obligatoire)
                    - textbox "Motif (obligatoire)" [ref=f5e259]
                  - button "Enregistrer" [ref=f5e260] [cursor=pointer]
                - button "Retirer ce forfait" [ref=f5e262] [cursor=pointer]
              - listitem [ref=f5e268]:
                - generic [ref=f5e269]:
                  - heading "7 jours" [level=3] [ref=f5e270]
                  - generic [ref=f5e271]: Proposé
                - paragraph [ref=f5e273]: 10 000 F CFA
                - paragraph [ref=f5e274]: 7 jours
                - generic [ref=f5e275]:
                  - generic [ref=f5e276]:
                    - generic [ref=f5e278]:
                      - text: Nom*
                      - generic [ref=f5e279]: (obligatoire)
                    - textbox "Nom (obligatoire)" [ref=f5e280]: 7 jours
                    - paragraph [ref=f5e281]: Vu par les organisateurs, par exemple « Week-end ».
                  - generic [ref=f5e282]:
                    - generic [ref=f5e283]:
                      - generic [ref=f5e285]:
                        - text: Durée (jours, 1 à 30)*
                        - generic [ref=f5e286]: (obligatoire)
                      - textbox "Durée (jours, 1 à 30) (obligatoire)" [ref=f5e287]: "7"
                    - generic [ref=f5e288]:
                      - generic [ref=f5e290]:
                        - text: Prix (F CFA)*
                        - generic [ref=f5e291]: (obligatoire)
                      - textbox "Prix (F CFA) (obligatoire)" [ref=f5e292]: "10000"
                  - generic [ref=f5e294]:
                    - generic [ref=f5e295]: Proposé aux organisateurs
                    - generic [ref=f5e297]:
                      - generic [aria-hidden] [ref=f5e298]: Activé
                      - switch "Proposé aux organisateurs" [checked] [ref=f5e299] [cursor=pointer]
                  - generic [ref=f5e301]:
                    - generic [ref=f5e303]:
                      - text: Motif*
                      - generic [ref=f5e304]: (obligatoire)
                    - textbox "Motif (obligatoire)" [ref=f5e305]
                  - button "Enregistrer" [ref=f5e306] [cursor=pointer]
                - button "Retirer ce forfait" [ref=f5e308] [cursor=pointer]
              - listitem [ref=f5e314]:
                - generic [ref=f5e315]:
                  - heading "14 jours" [level=3] [ref=f5e316]
                  - generic [ref=f5e317]: Proposé
                - paragraph [ref=f5e319]: 18 000 F CFA
                - paragraph [ref=f5e320]: 14 jours
                - generic [ref=f5e321]:
                  - generic [ref=f5e322]:
                    - generic [ref=f5e324]:
                      - text: Nom*
                      - generic [ref=f5e325]: (obligatoire)
                    - textbox "Nom (obligatoire)" [ref=f5e326]: 14 jours
                    - paragraph [ref=f5e327]: Vu par les organisateurs, par exemple « Week-end ».
                  - generic [ref=f5e328]:
                    - generic [ref=f5e329]:
                      - generic [ref=f5e331]:
                        - text: Durée (jours, 1 à 30)*
                        - generic [ref=f5e332]: (obligatoire)
                      - textbox "Durée (jours, 1 à 30) (obligatoire)" [ref=f5e333]: "14"
                    - generic [ref=f5e334]:
                      - generic [ref=f5e336]:
                        - text: Prix (F CFA)*
                        - generic [ref=f5e337]: (obligatoire)
                      - textbox "Prix (F CFA) (obligatoire)" [ref=f5e338]: "18000"
                  - generic [ref=f5e340]:
                    - generic [ref=f5e341]: Proposé aux organisateurs
                    - generic [ref=f5e343]:
                      - generic [aria-hidden] [ref=f5e344]: Activé
                      - switch "Proposé aux organisateurs" [checked] [ref=f5e345] [cursor=pointer]
                  - generic [ref=f5e347]:
                    - generic [ref=f5e349]:
                      - text: Motif*
                      - generic [ref=f5e350]: (obligatoire)
                    - textbox "Motif (obligatoire)" [ref=f5e351]
                  - button "Enregistrer" [ref=f5e352] [cursor=pointer]
                - button "Retirer ce forfait" [ref=f5e354] [cursor=pointer]
              - listitem [ref=f5e360]:
                - heading "Ajouter un forfait" [level=3] [ref=f5e361]
                - generic [ref=f5e362]:
                  - generic [ref=f5e363]:
                    - generic [ref=f5e365]:
                      - text: Nom*
                      - generic [ref=f5e366]: (obligatoire)
                    - textbox "Nom (obligatoire)" [ref=f5e367]
                    - paragraph [ref=f5e368]: Vu par les organisateurs, par exemple « Week-end ».
                  - generic [ref=f5e369]:
                    - generic [ref=f5e370]:
                      - generic [ref=f5e372]:
                        - text: Durée (jours, 1 à 30)*
                        - generic [ref=f5e373]: (obligatoire)
                      - textbox "Durée (jours, 1 à 30) (obligatoire)" [ref=f5e374]
                    - generic [ref=f5e375]:
                      - generic [ref=f5e377]:
                        - text: Prix (F CFA)*
                        - generic [ref=f5e378]: (obligatoire)
                      - textbox "Prix (F CFA) (obligatoire)" [ref=f5e379]
                  - generic [ref=f5e381]:
                    - generic [ref=f5e382]: Proposé aux organisateurs
                    - generic [ref=f5e384]:
                      - generic [aria-hidden] [ref=f5e385]: Activé
                      - switch "Proposé aux organisateurs" [checked] [ref=f5e386] [cursor=pointer]
                  - generic [ref=f5e388]:
                    - generic [ref=f5e390]:
                      - text: Motif*
                      - generic [ref=f5e391]: (obligatoire)
                    - textbox "Motif (obligatoire)" [ref=f5e392]
                  - button "Ajouter" [ref=f5e393] [cursor=pointer]
            - paragraph [ref=f5e397]: "Six forfaits au plus, au moins un proposé. Un changement de nom, de durée ou de prix ne touche jamais une mise en avant déjà payée : sa durée et son prix sont figés."
          - region [ref=f5e398]:
            - heading "Emplacements payants" [level=2] [ref=f5e399]
            - generic [ref=f5e400]:
              - generic [ref=f5e401]:
                - generic [ref=f5e403]:
                  - text: Sorties le même jour (1 à 10)*
                  - generic [ref=f5e404]: (obligatoire)
                - textbox "Sorties le même jour (1 à 10) (obligatoire)" [ref=f5e405]: "5"
              - generic [ref=f5e406]:
                - generic [ref=f5e408]:
                  - text: Motif*
                  - generic [ref=f5e409]: (obligatoire)
                - textbox "Motif (obligatoire)" [ref=f5e410]
              - button "Enregistrer" [ref=f5e411] [cursor=pointer]
            - paragraph [ref=f5e413]: S’il y a au moins une sortie sponsorisée, le bandeau de l’accueil n’affiche qu’elles. Les jours déjà réservés restent acquis.
          - region [ref=f5e414]:
            - heading "Offrir une mise en avant" [level=2] [ref=f5e415]
            - generic [ref=f5e416]:
              - generic [ref=f5e417]:
                - generic [ref=f5e418]: Titre de l’événement
                - textbox "Titre de l’événement" [ref=f5e420]
              - button "Chercher" [ref=f5e421] [cursor=pointer]
          - region [ref=f5e427]:
            - heading "En cours et à venir" [level=2] [ref=f5e428]
            - paragraph [ref=f5e429]: Aucune mise en avant en cours ni à venir.
          - region [ref=f5e430]:
            - heading "Planning des 30 prochains jours" [level=2] [ref=f5e431]
            - list [ref=f5e432]:
              - listitem [ref=f5e433]:
                - generic [ref=f5e434]:
                  - generic [ref=f5e435]: mer. 16 déc. 2026
                  - generic [ref=f5e436]: 0 / 5
              - listitem [ref=f5e438]:
                - generic [ref=f5e439]:
                  - generic [ref=f5e440]: jeu. 17 déc. 2026
                  - generic [ref=f5e441]: 0 / 5
              - listitem [ref=f5e443]:
                - generic [ref=f5e444]:
                  - generic [ref=f5e445]: ven. 18 déc. 2026
                  - generic [ref=f5e446]: 0 / 5
              - listitem [ref=f5e448]:
                - generic [ref=f5e449]:
                  - generic [ref=f5e450]: sam. 19 déc. 2026
                  - generic [ref=f5e451]: 0 / 5
              - listitem [ref=f5e453]:
                - generic [ref=f5e454]:
                  - generic [ref=f5e455]: dim. 20 déc. 2026
                  - generic [ref=f5e456]: 0 / 5
              - listitem [ref=f5e458]:
                - generic [ref=f5e459]:
                  - generic [ref=f5e460]: lun. 21 déc. 2026
                  - generic [ref=f5e461]: 0 / 5
              - listitem [ref=f5e463]:
                - generic [ref=f5e464]:
                  - generic [ref=f5e465]: mar. 22 déc. 2026
                  - generic [ref=f5e466]: 0 / 5
              - listitem [ref=f5e468]:
                - generic [ref=f5e469]:
                  - generic [ref=f5e470]: mer. 23 déc. 2026
                  - generic [ref=f5e471]: 0 / 5
              - listitem [ref=f5e473]:
                - generic [ref=f5e474]:
                  - generic [ref=f5e475]: jeu. 24 déc. 2026
                  - generic [ref=f5e476]: 0 / 5
              - listitem [ref=f5e478]:
                - generic [ref=f5e479]:
                  - generic [ref=f5e480]: ven. 25 déc. 2026
                  - generic [ref=f5e481]: 0 / 5
              - listitem [ref=f5e483]:
                - generic [ref=f5e484]:
                  - generic [ref=f5e485]: sam. 26 déc. 2026
                  - generic [ref=f5e486]: 0 / 5
              - listitem [ref=f5e488]:
                - generic [ref=f5e489]:
                  - generic [ref=f5e490]: dim. 27 déc. 2026
                  - generic [ref=f5e491]: 0 / 5
              - listitem [ref=f5e493]:
                - generic [ref=f5e494]:
                  - generic [ref=f5e495]: lun. 28 déc. 2026
                  - generic [ref=f5e496]: 0 / 5
              - listitem [ref=f5e498]:
                - generic [ref=f5e499]:
                  - generic [ref=f5e500]: mar. 29 déc. 2026
                  - generic [ref=f5e501]: 0 / 5
              - listitem [ref=f5e503]:
                - generic [ref=f5e504]:
                  - generic [ref=f5e505]: mer. 30 déc. 2026
                  - generic [ref=f5e506]: 0 / 5
              - listitem [ref=f5e508]:
                - generic [ref=f5e509]:
                  - generic [ref=f5e510]: jeu. 31 déc. 2026
                  - generic [ref=f5e511]: 0 / 5
              - listitem [ref=f5e513]:
                - generic [ref=f5e514]:
                  - generic [ref=f5e515]: ven. 1 janv. 2027
                  - generic [ref=f5e516]: 0 / 5
              - listitem [ref=f5e518]:
                - generic [ref=f5e519]:
                  - generic [ref=f5e520]: sam. 2 janv. 2027
                  - generic [ref=f5e521]: 0 / 5
              - listitem [ref=f5e523]:
                - generic [ref=f5e524]:
                  - generic [ref=f5e525]: dim. 3 janv. 2027
                  - generic [ref=f5e526]: 0 / 5
              - listitem [ref=f5e528]:
                - generic [ref=f5e529]:
                  - generic [ref=f5e530]: lun. 4 janv. 2027
                  - generic [ref=f5e531]: 0 / 5
              - listitem [ref=f5e533]:
                - generic [ref=f5e534]:
                  - generic [ref=f5e535]: mar. 5 janv. 2027
                  - generic [ref=f5e536]: 0 / 5
              - listitem [ref=f5e538]:
                - generic [ref=f5e539]:
                  - generic [ref=f5e540]: mer. 6 janv. 2027
                  - generic [ref=f5e541]: 0 / 5
              - listitem [ref=f5e543]:
                - generic [ref=f5e544]:
                  - generic [ref=f5e545]: jeu. 7 janv. 2027
                  - generic [ref=f5e546]: 0 / 5
              - listitem [ref=f5e548]:
                - generic [ref=f5e549]:
                  - generic [ref=f5e550]: ven. 8 janv. 2027
                  - generic [ref=f5e551]: 0 / 5
              - listitem [ref=f5e553]:
                - generic [ref=f5e554]:
                  - generic [ref=f5e555]: sam. 9 janv. 2027
                  - generic [ref=f5e556]: 0 / 5
              - listitem [ref=f5e558]:
                - generic [ref=f5e559]:
                  - generic [ref=f5e560]: dim. 10 janv. 2027
                  - generic [ref=f5e561]: 0 / 5
              - listitem [ref=f5e563]:
                - generic [ref=f5e564]:
                  - generic [ref=f5e565]: lun. 11 janv. 2027
                  - generic [ref=f5e566]: 0 / 5
              - listitem [ref=f5e568]:
                - generic [ref=f5e569]:
                  - generic [ref=f5e570]: mar. 12 janv. 2027
                  - generic [ref=f5e571]: 0 / 5
              - listitem [ref=f5e573]:
                - generic [ref=f5e574]:
                  - generic [ref=f5e575]: mer. 13 janv. 2027
                  - generic [ref=f5e576]: 0 / 5
              - listitem [ref=f5e578]:
                - generic [ref=f5e579]:
                  - generic [ref=f5e580]: jeu. 14 janv. 2027
                  - generic [ref=f5e581]: 0 / 5
          - region [ref=f5e583]:
            - heading "Journal" [level=2] [ref=f5e584]
            - status [ref=f5e585]:
              - generic [ref=f5e590]:
                - paragraph [ref=f5e591]: Aucun geste pour le moment
                - generic [ref=f5e592]: Chaque changement apparaîtra ici avec son motif.
  - alert [ref=f5e593]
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
      |                                                                                        ^ Error: contrôles responsive de adm-mise-en-avant (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
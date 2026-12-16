# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · client >> notifications — Notifications
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de notifications (clair)

expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "1024 px : 1 cible(s) < 44 px : button « FM Mon compte » 42×44",
+   "1440 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « FM » (div.relative.hidden > button.flex.min-h-11 > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - generic [ref=f5e6]:
          - link "Event Village, accueil" [ref=f5e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f5e9]: Event Village
          - navigation "Rubriques" [ref=f5e14]:
            - link "Accueil" [ref=f5e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f5e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f5e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f5e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f5e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f5e24]: "Rechercher :"
          - generic [ref=f5e25]: Artiste, lieu, salle…
        - generic [ref=f5e26]:
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e28] [cursor=pointer]':
            - generic [ref=f5e29]: "Mode d'affichage :"
            - generic [ref=f5e30]: passer en mode sombre
          - button "Notifications, 13 non lues" [ref=f5e37] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e41]: "13"
          - button "Mon compte" [ref=f5e43] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e44]: FM
    - main [ref=f5e46]:
      - generic [ref=f5e48]:
        - generic [ref=f5e50]:
          - generic [ref=f5e51]:
            - heading "Notifications" [level=1] [ref=f5e52]
            - paragraph [ref=f5e53]: "Billets, rappels, paiements et changements d’événement : ce qui concerne votre compte, mis à jour en direct."
          - generic [ref=f5e54]:
            - button "Tout marquer comme lu" [ref=f5e55] [cursor=pointer]
            - link "Préférences" [ref=f5e61] [cursor=pointer]:
              - /url: /profile/notifications
        - tablist "Filtrer mes notifications" [ref=f5e69]:
          - tab "Toutes" [selected] [ref=f5e70] [cursor=pointer]
          - tab "Non lues , 13" [ref=f5e72] [cursor=pointer]:
            - generic [ref=f5e73]: Non lues
            - generic [ref=f5e74]:
              - generic [ref=f5e75]: ","
              - text: "13"
          - tab "Événements" [ref=f5e76] [cursor=pointer]
          - tab "Billets" [ref=f5e78] [cursor=pointer]
          - tab "Paiements et remboursements" [ref=f5e80] [cursor=pointer]
          - tab "Réservations et commandes" [ref=f5e82] [cursor=pointer]
          - tab "Compte" [ref=f5e84] [cursor=pointer]
          - tab "Alertes" [ref=f5e86] [cursor=pointer]
          - tab "Informations" [ref=f5e88] [cursor=pointer]
        - tabpanel "Toutes" [ref=f5e90]:
          - list [ref=f5e91]:
            - listitem [ref=f5e92]:
              - generic [ref=f5e100]:
                - generic [ref=f5e101]:
                  - heading "Demande envoyée" [level=2] [ref=f5e102]
                  - generic [ref=f5e103]: Non lue
                - generic [ref=f5e105]: Réservation de table
                - paragraph [ref=f5e107]: "Votre demande de table chez « Le Petit Jardin » le mer. 16 déc. 2026 à 18:45 pour 4 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                - paragraph [ref=f5e108]:
                  - time [ref=f5e109]: Il y a 10 min
              - generic [ref=f5e110]:
                - button "Marquer comme lue" [ref=f5e111] [cursor=pointer]
                - link "Voir le détail" [ref=f5e117] [cursor=pointer]:
                  - /url: /tables/reservations/e1e2cbac-b5e9-4809-88f1-f506ed8043fa
            - listitem [ref=f5e122]:
              - generic [ref=f5e130]:
                - generic [ref=f5e131]:
                  - heading "Demande envoyée" [level=2] [ref=f5e132]
                  - generic [ref=f5e133]: Non lue
                - generic [ref=f5e135]: Réservation de table
                - paragraph [ref=f5e137]: "Votre demande de table chez « Le Petit Jardin » le ven. 18 déc. 2026 à 19:30 pour 2 personnes est envoyée. L’établissement répond avant 16 h 44 : vous recevrez sa réponse ici. Sans réponse, la demande est annulée, vous n’avez rien à faire."
                - paragraph [ref=f5e138]:
                  - time [ref=f5e139]: Il y a 10 min
              - generic [ref=f5e140]:
                - button "Marquer comme lue" [ref=f5e141] [cursor=pointer]
                - link "Voir le détail" [ref=f5e147] [cursor=pointer]:
                  - /url: /tables/reservations/991235af-adb6-4b54-be92-b424cc8caf39
            - listitem [ref=f5e152]:
              - generic [ref=f5e159]:
                - generic [ref=f5e160]:
                  - heading "Réservation demandée" [level=2] [ref=f5e161]
                  - generic [ref=f5e162]: Non lue
                - generic [ref=f5e164]: Réservation de salle
                - paragraph [ref=f5e166]: "Votre demande pour « Salle des Fromagers » le sam. 9 janv. 2027 est enregistrée. Payez 189 000 F CFA avant 14:59 pour garder la date : sans paiement, elle sera libérée."
                - paragraph [ref=f5e167]:
                  - time [ref=f5e168]: Il y a 10 min
              - generic [ref=f5e169]:
                - button "Marquer comme lue" [ref=f5e170] [cursor=pointer]
                - link "Voir le détail" [ref=f5e176] [cursor=pointer]:
                  - /url: /halls/reservations/2a3b0a21-6e7d-49af-9939-2c1f0b4729a3
            - listitem [ref=f5e181]:
              - generic [ref=f5e189]:
                - generic [ref=f5e190]:
                  - heading "Table réservée" [level=2] [ref=f5e191]
                  - generic [ref=f5e192]: Non lue
                - generic [ref=f5e194]: Réservation de table
                - paragraph [ref=f5e196]: Votre table chez « Le Petit Jardin » est réservée le mer. 16 déc. 2026 à 18:45 pour 4 personnes. Elle vous est gardée jusqu’à 19 h 15. Un empêchement ? Annulez depuis votre réservation pour libérer la table.
                - paragraph [ref=f5e197]:
                  - time [ref=f5e198]: Il y a 10 min
              - generic [ref=f5e199]:
                - button "Marquer comme lue" [ref=f5e200] [cursor=pointer]
                - link "Voir le détail" [ref=f5e206] [cursor=pointer]:
                  - /url: /tables/reservations/e1e2cbac-b5e9-4809-88f1-f506ed8043fa
            - listitem [ref=f5e211]:
              - generic [ref=f5e216]:
                - generic [ref=f5e217]:
                  - heading "Bienvenue" [level=2] [ref=f5e218]
                  - generic [ref=f5e219]: Non lue
                - generic [ref=f5e221]: Entrée contrôlée
                - paragraph [ref=f5e223]: Bienvenue à « Brunch électro des Almadies » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                - paragraph [ref=f5e224]:
                  - time [ref=f5e225]: Il y a 10 min
              - generic [ref=f5e226]:
                - button "Marquer comme lue" [ref=f5e227] [cursor=pointer]
                - link "Voir le détail" [ref=f5e233] [cursor=pointer]:
                  - /url: /events/a2c9292f-fc2b-4da0-816a-b69899c78f6e
            - listitem [ref=f5e238]:
              - generic [ref=f5e245]:
                - generic [ref=f5e246]:
                  - heading "Événement annulé" [level=2] [ref=f5e247]
                  - generic [ref=f5e248]: Non lue
                - generic [ref=f5e250]: Statut de l’événement
                - paragraph [ref=f5e252]: « Croisière musicale vers Gorée » du mer. 16 déc. 2026 à 18:45 est annulé. La chaloupe prévue n’a pas obtenu son certificat de navigation à temps. Tous les billets payés en ligne sont remboursés automatiquement, sans démarche de votre part. Votre remboursement est en cours.
                - paragraph [ref=f5e253]:
                  - time [ref=f5e254]: Il y a 10 min
              - generic [ref=f5e255]:
                - button "Marquer comme lue" [ref=f5e256] [cursor=pointer]
                - link "Voir le détail" [ref=f5e262] [cursor=pointer]:
                  - /url: /tickets/6dfe8c38-ddae-49d6-961e-706762ebcce3
            - listitem [ref=f5e267]:
              - generic [ref=f5e272]:
                - generic [ref=f5e273]:
                  - heading "Bienvenue" [level=2] [ref=f5e274]
                  - generic [ref=f5e275]: Non lue
                - generic [ref=f5e277]: Entrée contrôlée
                - paragraph [ref=f5e279]: Bienvenue à « Nuit du Sabar — édition d’automne » ! Bonne soirée avec Baobab Scène. Votre entrée est validée.
                - paragraph [ref=f5e280]:
                  - time [ref=f5e281]: Il y a 10 min
              - generic [ref=f5e282]:
                - button "Marquer comme lue" [ref=f5e283] [cursor=pointer]
                - link "Voir le détail" [ref=f5e289] [cursor=pointer]:
                  - /url: /events/d5b8c873-b157-4218-9c4d-b94745f8e389
            - listitem [ref=f5e294]:
              - generic [ref=f5e300]:
                - generic [ref=f5e301]:
                  - heading "Remboursement versé" [level=2] [ref=f5e302]
                  - generic [ref=f5e303]: Non lue
                - paragraph [ref=f5e305]: 15 750 F CFA vous ont été remboursés sur votre compte Wave pour « Croisière musicale vers Gorée ».
                - paragraph [ref=f5e306]:
                  - time [ref=f5e307]: Il y a 10 min
              - generic [ref=f5e308]:
                - button "Marquer comme lue" [ref=f5e309] [cursor=pointer]
                - link "Voir le détail" [ref=f5e315] [cursor=pointer]:
                  - /url: /tickets/6dfe8c38-ddae-49d6-961e-706762ebcce3
            - listitem [ref=f5e320]:
              - generic [ref=f5e325]:
                - generic [ref=f5e326]:
                  - heading "Achat confirmé" [level=2] [ref=f5e327]
                  - generic [ref=f5e328]: Non lue
                - generic [ref=f5e330]: Billet
                - paragraph [ref=f5e332]: "1 billet pour « Concert des Lumières de Gorée » le jeu. 17 déc. 2026 à 10:45. Total payé : 6 300 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e333]:
                  - time [ref=f5e334]: Il y a 10 min
              - generic [ref=f5e335]:
                - button "Marquer comme lue" [ref=f5e336] [cursor=pointer]
                - link "Voir le détail" [ref=f5e342] [cursor=pointer]:
                  - /url: /tickets/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
            - listitem [ref=f5e347]:
              - generic [ref=f5e353]:
                - generic [ref=f5e354]:
                  - heading "Un billet vous est transféré" [level=2] [ref=f5e355]
                  - generic [ref=f5e356]: Non lue
                - generic [ref=f5e358]: Transfert de billet
                - paragraph [ref=f5e360]: Un billet pour « Festival Jazz sur le Fleuve » vous attend. Acceptez-le avant le ven. 18 déc. 2026 à 14:44.
                - paragraph [ref=f5e361]:
                  - time [ref=f5e362]: Il y a 10 min
              - generic [ref=f5e363]:
                - button "Marquer comme lue" [ref=f5e364] [cursor=pointer]
                - link "Voir le détail" [ref=f5e370] [cursor=pointer]:
                  - /url: /tickets?tab=recus#recu-eac2a857-deb9-47c1-95e3-0e0249282fa4
            - listitem [ref=f5e375]:
              - generic [ref=f5e382]:
                - generic [ref=f5e383]:
                  - heading "Invitation de Baobab Scène" [level=2] [ref=f5e384]
                  - generic [ref=f5e385]: Non lue
                - generic [ref=f5e387]: Contrôle d’accès
                - paragraph [ref=f5e389]: Baobab Scène vous invite à contrôler l'entrée de « Festival Jazz sur le Fleuve ». Répondez avant le sam. 19 déc. 2026 à 14:44.
                - paragraph [ref=f5e390]:
                  - time [ref=f5e391]: Il y a 10 min
              - generic [ref=f5e392]:
                - button "Marquer comme lue" [ref=f5e393] [cursor=pointer]
                - link "Voir le détail" [ref=f5e399] [cursor=pointer]:
                  - /url: /invitations#invitation-cba1c654-c8e6-45ee-988c-7f0327b9cc43
            - listitem [ref=f5e404]:
              - generic [ref=f5e409]:
                - generic [ref=f5e410]:
                  - heading "Achat confirmé" [level=2] [ref=f5e411]
                  - generic [ref=f5e412]: Non lue
                - generic [ref=f5e414]: Billet
                - paragraph [ref=f5e416]: "1 billet pour « Croisière musicale vers Gorée » le mer. 16 déc. 2026 à 18:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e417]:
                  - time [ref=f5e418]: Il y a 10 min
              - generic [ref=f5e419]:
                - button "Marquer comme lue" [ref=f5e420] [cursor=pointer]
                - link "Voir le détail" [ref=f5e426] [cursor=pointer]:
                  - /url: /tickets/6dfe8c38-ddae-49d6-961e-706762ebcce3
            - listitem [ref=f5e431]:
              - generic [ref=f5e436]:
                - generic [ref=f5e437]:
                  - heading "Achat confirmé" [level=2] [ref=f5e438]
                  - generic [ref=f5e439]: Non lue
                - generic [ref=f5e441]: Billet
                - paragraph [ref=f5e443]: "2 billets pour « Nuit du Sabar — édition d’automne » le mer. 16 déc. 2026 à 15:30. Total payé : 10 500 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e444]:
                  - time [ref=f5e445]: Il y a 10 min
              - generic [ref=f5e446]:
                - button "Marquer comme lue" [ref=f5e447] [cursor=pointer]
                - link "Voir le détail" [ref=f5e453] [cursor=pointer]:
                  - /url: /tickets/d5b8c873-b157-4218-9c4d-b94745f8e389
            - listitem [ref=f5e458]:
              - generic [ref=f5e463]:
                - heading "Achat confirmé" [level=2] [ref=f5e465]
                - generic [ref=f5e466]: Billet
                - paragraph [ref=f5e468]: "1 billet pour « Brunch électro des Almadies » le mer. 16 déc. 2026 à 15:45. Total payé : 15 750 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e469]:
                  - time [ref=f5e470]: Il y a 10 min
              - link "Voir le détail" [ref=f5e472] [cursor=pointer]:
                - /url: /tickets/a2c9292f-fc2b-4da0-816a-b69899c78f6e
            - listitem [ref=f5e477]:
              - generic [ref=f5e482]:
                - heading "Achat confirmé" [level=2] [ref=f5e484]
                - generic [ref=f5e485]: Billet
                - paragraph [ref=f5e487]: "1 billet pour « Festival Jazz sur le Fleuve » le lun. 28 déc. 2026 à 18:00. Total payé : 7 875 F CFA. Vos billets sont dans Mes billets."
                - paragraph [ref=f5e488]:
                  - time [ref=f5e489]: Il y a 10 min
              - link "Voir le détail" [ref=f5e491] [cursor=pointer]:
                - /url: /tickets/d5aed0c4-2a7e-4266-b162-c58c9a563be7
  - contentinfo [ref=f5e497]:
    - heading "Pied de page" [level=2] [ref=f5e498]
    - generic [ref=f5e499]:
      - generic [ref=f5e500]:
        - paragraph [ref=f5e501]: Event Village
        - paragraph [ref=f5e502]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e503]:
        - paragraph [ref=f5e504]: Sortir
        - list [ref=f5e505]:
          - listitem [ref=f5e506]:
            - link "Explorer" [ref=f5e507] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e508]:
            - link "Ce week-end" [ref=f5e509] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e510]:
            - link "Gratuits" [ref=f5e511] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e512]:
        - paragraph [ref=f5e513]: Réserver
        - list [ref=f5e514]:
          - listitem [ref=f5e515]:
            - link "Salles de fête" [ref=f5e516] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e517]:
            - link "Restaurants et tables" [ref=f5e518] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e519]:
        - paragraph [ref=f5e520]: Professionnels
        - list [ref=f5e521]:
          - listitem [ref=f5e522]:
            - link "Vendre mes billets" [ref=f5e523] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e524]:
            - link "Proposer ma salle" [ref=f5e525] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e526]:
        - paragraph [ref=f5e527]: Aide
        - list [ref=f5e528]:
          - listitem [ref=f5e529]:
            - link "Aide et contact" [ref=f5e530] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e532]:
            - link "Conditions" [ref=f5e533] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e534]:
            - link "Confidentialité" [ref=f5e535] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e536]:
            - link "Mentions légales" [ref=f5e537] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e538]:
      - generic [ref=f5e539]: © Event Village 2026
  - alert [ref=f5e540]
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
      |                                                                                        ^ Error: contrôles responsive de notifications (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
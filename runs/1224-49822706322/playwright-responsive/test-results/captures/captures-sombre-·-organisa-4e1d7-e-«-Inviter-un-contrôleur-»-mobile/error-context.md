# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> partenaire-equipe-inviter — Équipe — fenêtre « Inviter un contrôleur »
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de partenaire-equipe-inviter__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e46]:
            - heading "Équipe de contrôle" [level=1] [ref=e47]
            - paragraph [ref=e48]: "Les personnes qui scannent les billets à l’entrée de vos événements : leur état, leur porte et leurs espèces, événement par événement."
          - region [ref=e49]:
            - generic [ref=e50]:
              - generic [ref=e51]:
                - heading "Vos contrôleurs" [level=2] [ref=e52]
                - paragraph [ref=e53]: 4 contrôleurs · 4 prêts · 1 en attente
                - status [ref=e54]: Mis à jour à 15:14
              - generic [ref=e56]:
                - button "Actualiser" [ref=e57] [cursor=pointer]
                - button "Inviter un contrôleur" [ref=e65] [cursor=pointer]
            - status [ref=e71]:
              - generic [ref=e76]:
                - paragraph [ref=e77]: "« Grande soirée du Monument de la Renaissance » : porte sans contrôleur"
                - generic [ref=e78]: "Accès carré, Porte Sud : personne ne contrôle cette porte. Choisissez-la pour un contrôleur avec « Modifier »."
              - link "Modifier les portes et les couleurs" [ref=e80] [cursor=pointer]:
                - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787/edit?etape=controle
            - group [ref=e82]:
              - generic "Portes et couleurs" [ref=e83] [cursor=pointer]
            - generic [ref=e84]:
              - generic [ref=e85]:
                - generic [ref=e86]:
                  - generic [ref=e87]: Rechercher
                  - textbox "Rechercher" [ref=e93]:
                    - /placeholder: Nom ou numéro
                - generic [ref=e94]:
                  - generic [ref=e95]: Événement
                  - combobox "Événement" [ref=e98] [cursor=pointer]:
                    - option "Tous les événements" [selected]
                    - option "Brunch électro des Almadies · 12 déc. 2026 à 12:00 (passé)"
                    - option "Soirée en cours 7093cd43 · 16 déc. 2026 à 14:28"
                    - option "Soirée en cours b8751ee6 · 16 déc. 2026 à 14:28"
                    - option "Soirée en cours ea6ef567 · 16 déc. 2026 à 14:28"
                    - option "Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30"
                    - option "Croisière musicale vers Gorée · 16 déc. 2026 à 18:45 (passé)"
                    - option "Concert des Lumières de Gorée · 17 déc. 2026 à 10:45"
                    - option "Grande soirée du Monument de la Renaissance · 19 déc. 2026 à 20:00"
                    - option "Carte B arrêt de vente 85c226e2 · 22 déc. 2026 à 20:00"
                    - option "Carte B suspension f3422fa3 · 22 déc. 2026 à 20:00"
                    - option "Festival Jazz sur le Fleuve · 28 déc. 2026 à 18:00"
                    - option "Soirée Kora & Lumières · 2 janv. 2027 à 20:30"
                    - option "Matinée gospel et chorales · 9 janv. 2027 à 10:00"
                    - option "Concert acoustique au jardin · 25 janv. 2027 à 19:00"
              - group "Filtrer l’équipe" [ref=e99]:
                - button "Tous" [pressed] [ref=e100] [cursor=pointer]
                - button "Prêts" [ref=e101] [cursor=pointer]
                - button "En attente" [ref=e102] [cursor=pointer]
                - button "Sans porte" [ref=e103] [cursor=pointer]
                - button "À relancer" [ref=e104] [cursor=pointer]
            - generic [ref=e105]:
              - generic [ref=e106]:
                - paragraph [ref=e107]: Vous (organisatrice) — toutes les portes
                - paragraph [ref=e108]: Vous scannez vos événements dont le contrôle est ouvert, à toutes les portes ou à une porte choisie, et vous vendez au guichet.
              - link "Scanner les billets" [ref=e109] [cursor=pointer]:
                - /url: /partner/scan
            - list "Contrôleurs de l’équipe" [ref=e112]:
              - listitem [ref=e113]:
                - generic [ref=e114]:
                  - generic [ref=e115]:
                    - generic [ref=e116]:
                      - paragraph [ref=e117]: Ibrahima Gueye
                      - paragraph [ref=e118]: Actif depuis le 16 déc. 2026
                    - generic [ref=e119]: Prêt
                  - generic [ref=e121]:
                    - paragraph [ref=e122]: 70 000 01 06
                    - generic [ref=e123]:
                      - link "Appeler Ibrahima Gueye" [ref=e124] [cursor=pointer]:
                        - /url: tel:+221700000106
                        - generic [ref=e127]: Appeler
                      - link "Écrire à Ibrahima Gueye sur WhatsApp" [ref=e128] [cursor=pointer]:
                        - /url: https://wa.me/221700000106?text=Bonjour%20Ibrahima%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e131]: WhatsApp
                  - list "Événements de Ibrahima Gueye" [ref=e134]:
                    - listitem [ref=e135]:
                      - paragraph [ref=e136]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                      - paragraph [ref=e137]: "Point d’entrée : Entrée principale"
                      - paragraph [ref=e138]: "Laisse entrer : toutes les catégories"
                      - generic [ref=e139]:
                        - generic [ref=e140]: Espèces autorisées
                        - generic [ref=e142]:
                          - link "Caisse ouverte" [ref=e143] [cursor=pointer]:
                            - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=caisse
                          - link "32 entrées · dernier scan à 14:40" [ref=e144] [cursor=pointer]:
                            - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=entrees
                      - button "Modifier" [ref=e146] [cursor=pointer]
                  - button "Retirer de l’équipe" [ref=e149] [cursor=pointer]
              - listitem [ref=e151]:
                - generic [ref=e152]:
                  - generic [ref=e153]:
                    - generic [ref=e154]:
                      - paragraph [ref=e155]: Lamine Cissé
                      - paragraph [ref=e156]: Actif depuis le 16 déc. 2026
                    - generic [ref=e157]: Prêt
                  - generic [ref=e159]:
                    - paragraph [ref=e160]: 70 000 01 08
                    - generic [ref=e161]:
                      - link "Appeler Lamine Cissé" [ref=e162] [cursor=pointer]:
                        - /url: tel:+221700000108
                        - generic [ref=e165]: Appeler
                      - link "Écrire à Lamine Cissé sur WhatsApp" [ref=e166] [cursor=pointer]:
                        - /url: https://wa.me/221700000108?text=Bonjour%20Lamine%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20principale.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e169]: WhatsApp
                  - generic [ref=e171]:
                    - list "Événements de Lamine Cissé" [ref=e172]:
                      - listitem [ref=e173]:
                        - paragraph [ref=e174]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                        - paragraph [ref=e175]: "Point d’entrée : Entrée principale"
                        - paragraph [ref=e176]: "Laisse entrer : toutes les catégories"
                        - generic [ref=e177]:
                          - generic [ref=e178]: Espèces autorisées
                          - link "21 entrées · dernier scan à 14:36" [ref=e181] [cursor=pointer]:
                            - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=entrees
                        - button "Modifier" [ref=e183] [cursor=pointer]
                    - group [ref=e185]:
                      - generic "Événements passés" [ref=e186] [cursor=pointer]
                  - button "Retirer de l’équipe" [ref=e188] [cursor=pointer]
              - listitem [ref=e190]:
                - generic [ref=e191]:
                  - generic [ref=e192]:
                    - generic [ref=e193]:
                      - paragraph [ref=e194]: Mamadou Sall
                      - paragraph [ref=e195]: Actif depuis le 16 déc. 2026
                    - generic [ref=e196]: Prêt
                  - generic [ref=e198]:
                    - paragraph [ref=e199]: 70 000 01 10
                    - generic [ref=e200]:
                      - link "Appeler Mamadou Sall" [ref=e201] [cursor=pointer]:
                        - /url: tel:+221700000110
                        - generic [ref=e204]: Appeler
                      - link "Écrire à Mamadou Sall sur WhatsApp" [ref=e205] [cursor=pointer]:
                        - /url: https://wa.me/221700000110?text=Bonjour%20Mamadou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Grande%20soir%C3%A9e%20du%20Monument%20de%20la%20Renaissance%20%C2%BB%20le%2019%20d%C3%A9c.%202026%20%C3%A0%2020%3A00%2C%20porte%20Porte%20Nord.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e208]: WhatsApp
                  - list "Événements de Mamadou Sall" [ref=e211]:
                    - listitem [ref=e212]:
                      - paragraph [ref=e213]: Grande soirée du Monument de la Renaissance · 19 déc. 2026 à 20:00
                      - paragraph [ref=e214]: "Porte : Porte Nord · Entrée générale"
                      - generic [ref=e215]:
                        - generic [ref=e216]: "Laisse entrer :"
                        - generic [ref=e217]:
                          - generic [ref=e219]: SIMPLE
                          - generic [ref=e220]: ", pastille blanc"
                        - generic [ref=e221]:
                          - generic [ref=e223]: VIP
                          - generic [ref=e224]: ", pastille or"
                        - generic [ref=e225]:
                          - generic [ref=e227]: VVIP
                          - generic [ref=e228]: ", pastille violet"
                      - generic [ref=e229]:
                        - generic [ref=e230]: Sans espèces
                        - generic [ref=e232]: Aucune entrée
                      - button "Modifier" [ref=e235] [cursor=pointer]
                  - button "Retirer de l’équipe" [ref=e238] [cursor=pointer]
              - listitem [ref=e240]:
                - generic [ref=e241]:
                  - generic [ref=e242]:
                    - generic [ref=e243]:
                      - paragraph [ref=e244]: Seynabou Ba
                      - paragraph [ref=e245]: Actif depuis le 16 déc. 2026
                    - generic [ref=e246]: Prêt
                  - generic [ref=e248]:
                    - paragraph [ref=e249]: 70 000 01 07
                    - generic [ref=e250]:
                      - link "Appeler Seynabou Ba" [ref=e251] [cursor=pointer]:
                        - /url: tel:+221700000107
                        - generic [ref=e254]: Appeler
                      - link "Écrire à Seynabou Ba sur WhatsApp" [ref=e255] [cursor=pointer]:
                        - /url: https://wa.me/221700000107?text=Bonjour%20Seynabou%2C%20ici%20Baobab%20Sc%C3%A8ne.%20Vous%20contr%C3%B4lez%20l%E2%80%99entr%C3%A9e%20de%20%C2%AB%20Nuit%20du%20Sabar%20%E2%80%94%20%C3%A9dition%20d%E2%80%99automne%20%C2%BB%20le%2016%20d%C3%A9c.%202026%20%C3%A0%2015%3A30%2C%20Entr%C3%A9e%20VIP.%20Ouvrez%20le%20scanner%20%3A%20http%3A%2F%2Flocalhost%3A3000%2Fcontroller%2Fscanner
                        - generic [ref=e258]: WhatsApp
                  - list "Événements de Seynabou Ba" [ref=e261]:
                    - listitem [ref=e262]:
                      - paragraph [ref=e263]: Nuit du Sabar — édition d’automne · 16 déc. 2026 à 15:30
                      - paragraph [ref=e264]: "Point d’entrée : Entrée VIP"
                      - paragraph [ref=e265]: "Laisse entrer : toutes les catégories"
                      - generic [ref=e266]:
                        - generic [ref=e267]: Espèces autorisées
                        - link "10 entrées · dernier scan à 14:32" [ref=e270] [cursor=pointer]:
                          - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389?tab=entrees
                      - button "Modifier" [ref=e272] [cursor=pointer]
                  - button "Retirer de l’équipe" [ref=e275] [cursor=pointer]
            - region [ref=e277]:
              - heading "Invitations" [level=3] [ref=e278]
              - list "Invitations" [ref=e279]:
                - listitem [ref=e280]:
                  - generic [ref=e281]:
                    - generic [ref=e282]:
                      - paragraph [ref=e283]: Fa*** M***
                      - generic [ref=e284]: Invitation envoyée
                    - paragraph [ref=e286]: "Envoyée le mer. 16 déc. 2026 à 14:44. Fa*** M*** doit accepter avant le sam. 19 déc. 2026 à 14:44. Événements : « Festival Jazz sur le Fleuve »."
                  - generic [ref=e288]:
                    - button "Renvoyer l’invitation" [ref=e289] [cursor=pointer]
                    - button "Annuler l’invitation" [ref=e291] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e293]:
        - link "Accueil" [ref=e294] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e301] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e305] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e313] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e317] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e322]
  - dialog [ref=e325]:
    - generic [ref=e326]:
      - generic [ref=e332]:
        - heading "Inviter un contrôleur" [level=2] [ref=e333]
        - paragraph [ref=e334]: Il reçoit un SMS pour activer son accès au scanner.
      - button "Fermer" [ref=e335] [cursor=pointer]
    - generic [ref=e341]:
      - generic [ref=e342]:
        - generic [ref=e343]:
          - generic [ref=e344]: Prénom
          - textbox "Prénom" [active] [ref=e346]
        - generic [ref=e347]:
          - generic [ref=e348]: Nom
          - textbox "Nom" [ref=e350]
          - paragraph [ref=e351]: Facultatif
      - generic [ref=e352]:
        - generic [ref=e353]: Numéro de téléphone
        - textbox "Numéro de téléphone" [ref=e355]:
          - /placeholder: 77 123 45 67
      - group "Événements" [ref=e356]:
        - generic [ref=e358] [cursor=pointer]:
          - checkbox "Soirée en cours 7093cd43 16 déc. 2026 à 14:28" [ref=e359]
          - generic [ref=e360]: Soirée en cours 7093cd43
          - generic [ref=e361]: 16 déc. 2026 à 14:28
        - generic [ref=e362] [cursor=pointer]:
          - checkbox "Soirée en cours b8751ee6 16 déc. 2026 à 14:28" [ref=e363]
          - generic [ref=e364]: Soirée en cours b8751ee6
          - generic [ref=e365]: 16 déc. 2026 à 14:28
        - generic [ref=e366] [cursor=pointer]:
          - checkbox "Soirée en cours ea6ef567 16 déc. 2026 à 14:28" [ref=e367]
          - generic [ref=e368]: Soirée en cours ea6ef567
          - generic [ref=e369]: 16 déc. 2026 à 14:28
        - generic [ref=e370] [cursor=pointer]:
          - checkbox "Nuit du Sabar — édition d’automne 16 déc. 2026 à 15:30" [ref=e371]
          - generic [ref=e372]: Nuit du Sabar — édition d’automne
          - generic [ref=e373]: 16 déc. 2026 à 15:30
        - generic [ref=e374] [cursor=pointer]:
          - checkbox "Concert des Lumières de Gorée 17 déc. 2026 à 10:45" [ref=e375]
          - generic [ref=e376]: Concert des Lumières de Gorée
          - generic [ref=e377]: 17 déc. 2026 à 10:45
        - generic [ref=e378] [cursor=pointer]:
          - checkbox "Grande soirée du Monument de la Renaissance 19 déc. 2026 à 20:00" [ref=e379]
          - generic [ref=e380]: Grande soirée du Monument de la Renaissance
          - generic [ref=e381]: 19 déc. 2026 à 20:00
        - generic [ref=e382] [cursor=pointer]:
          - checkbox "Carte B arrêt de vente 85c226e2 22 déc. 2026 à 20:00" [ref=e383]
          - generic [ref=e384]: Carte B arrêt de vente 85c226e2
          - generic [ref=e385]: 22 déc. 2026 à 20:00
        - generic [ref=e386] [cursor=pointer]:
          - checkbox "Festival Jazz sur le Fleuve 28 déc. 2026 à 18:00" [ref=e387]
          - generic [ref=e388]: Festival Jazz sur le Fleuve
          - generic [ref=e389]: 28 déc. 2026 à 18:00
        - generic [ref=e390] [cursor=pointer]:
          - checkbox "Soirée Kora & Lumières 2 janv. 2027 à 20:30" [ref=e391]
          - generic [ref=e392]: Soirée Kora & Lumières
          - generic [ref=e393]: 2 janv. 2027 à 20:30
      - generic [ref=e395]:
        - generic [ref=e396]:
          - generic [ref=e397] [cursor=pointer]: Encaisser les espèces
          - paragraph [ref=e398]: Vend des billets au guichet de ces événements.
        - generic [ref=e399]:
          - generic [aria-hidden] [ref=e400]: Désactivé
          - switch "Encaisser les espèces" [ref=e401] [cursor=pointer]
    - generic [ref=e403]:
      - button "Fermer" [ref=e404] [cursor=pointer]
      - button "Inviter" [disabled] [ref=e406]
```

# Test source

```ts
  267 |                     }
  268 |                     // Retenue jusqu'à la fermeture de la page : ni réponse ni erreur (réseau lent, téléchargement en cours)
  269 |                     await new Promise<void>((resolve) => { page.once('close', () => resolve()); });
  270 |                 });
  271 |             }
  272 |             if (screen.fakePush) {
  273 |                 const subscription = screen.fakePush === 'granted' ? await fakePushSubscriber() : null;
  274 |                 record.notes.push(screen.fakePush === 'granted'
  275 |                     ? `push simulé (granted) : permission accordée au clic sans fenêtre, inscription du service worker et pushManager.subscribe remplacés ; abonnement du faux service push ${subscription?.endpoint ?? '?'} ; configuration VAPID, route d'inscription et base réelles`
  276 |                     : screen.fakePush === 'denied'
  277 |                         ? 'push simulé (denied) : Notification.permission = « denied », appels à requestPermission comptés'
  278 |                         : 'push simulé (unsupported) : window.PushManager et window.Notification supprimés');
  279 |                 await context.addInitScript(installFakePush, { mode: screen.fakePush, subscription });
  280 |             }
  281 |             if (screen.fakeCamera) {
  282 |                 const mode = screen.fakeCamera === 'barcode-detector' ? 'barcode-detector' : fakeScanMode();
  283 |                 record.notes.push(`caméra simulée (${mode})${mode === 'barcode-detector' ? ' : faux BarcodeDetector, payload posé par le test' : ''}`);
  284 |                 await context.addInitScript(installFakeCamera, { mode });
  285 |             }
  286 |             if (screen.offline === 'before-load') {
  287 |                 record.notes.push('connexion coupée avant le chargement (collecte d’erreurs arrêtée)');
  288 |                 guard.freeze();
  289 |                 await context.setOffline(true);
  290 |             }
  291 |             if (screen.beforeLoad) await screen.beforeLoad({ page, context });
  292 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  293 |             record.status = response ? response.status() : null;
  294 |             if (screen.expectStatus !== undefined) {
  295 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  296 |             }
  297 |             if (screen.offline === 'after-load') {
  298 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  299 |                 guard.freeze();
  300 |                 await context.setOffline(true);
  301 |             }
  302 |             const sc = { page, context, guard, ids: demo };
  303 |             if (screen.ready) await screen.ready(sc);
  304 |             await settle(page, guard, record.notes);
  305 |             if (screen.actions) {
  306 |                 await screen.actions(sc);
  307 |                 await settle(page, guard, record.notes);
  308 |             }
  309 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  310 |                 const problem = await markAllOnOneLine(page);
  311 |                 if (problem) record.blocking.push(problem);
  312 |             }
  313 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  314 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  315 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  316 |             // de l'écran (barre d'achat sur page défilée…).
  317 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  318 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  319 |             // Lot « Next 16 » (capture « pilotage — aperçu », axe document-title, intermittente depuis le run 810) : Next sert les
  320 |             // métadonnées en flux à un navigateur ordinaire (`serveStreamingMetadata`, next/dist/server/app-render/app-render.js) ;
  321 |             // le <title> peut arriver après le contenu, et axe le cherchait avant lui. Les contrôles attendent donc le vrai
  322 |             // titre du document (non vide), sans délai fixe ; un titre qui n'arrive jamais reste un échec, nommé.
  323 |             const titleWait = Date.now();
  324 |             await expect(page, `titre du document de ${file}`).toHaveTitle(/\S/, { timeout: 30_000 });
  325 |             const titleMs = Date.now() - titleWait;
  326 |             if (titleMs >= 200) record.notes.push(`titre du document arrivé ${titleMs} ms après la fin des actions (métadonnées en flux)`);
  327 |             record.themeLu = await readTheme(page);
  328 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  329 |             if (themeIssue) record.blocking.push(themeIssue);
  330 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  331 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  332 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  333 |             record.blocking.push(...checks.blocking);
  334 |             record.warnings.push(...checks.warnings);
  335 |             record.axeDetails = checks.axeDetails;
  336 |             record.smallTextDetails = checks.smallTextDetails;
  337 |             record.metrics = checks.metrics;
  338 |             const shot = await capture(page, screen, file);
  339 |             record.captured = true;
  340 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  341 |         } catch (err) {
  342 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  343 |             if (!record.captured && !page.isClosed()) {
  344 |                 await capture(page, screen, file).then(
  345 |                     async (shot) => {
  346 |                         record.captured = true;
  347 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  348 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  349 |                     },
  350 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  351 |                 );
  352 |             }
  353 |             throw err;
  354 |         } finally {
  355 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  356 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  357 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  358 |                 console.log(`[hydratation] sonde · ${file}
  359 | ${report}`);
  360 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  361 |             }
  362 |             record.blocking.push(...guard.blockingIssues());
  363 |             record.warnings.push(...guard.nonBlockingIssues());
  364 |             record.durationMs = Date.now() - started;
  365 |             writeCaptureRecord(record);
  366 |         }
> 367 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de partenaire-equipe-inviter__mobile__sombre.png
  368 |     });
  369 | }
  370 | 
  371 | for (const theme of THEMES) {
  372 |     for (const role of ROLE_ORDER) {
  373 |         const screens = SCREENS.filter((s) => s.role === role);
  374 |         if (screens.length === 0) continue;
  375 |         test.describe(`${theme.key} · ${role}`, () => {
  376 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  377 | 
  378 |             for (const screen of screens) {
  379 |                 if (screen.serviceWorkers === 'allow') {
  380 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  381 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  382 |                         test.use({ serviceWorkers: 'allow' });
  383 |                         defineCapture(screen, theme, role);
  384 |                     });
  385 |                 } else {
  386 |                     defineCapture(screen, theme, role);
  387 |                 }
  388 |             }
  389 |         });
  390 |     }
  391 | }
  392 | 
```
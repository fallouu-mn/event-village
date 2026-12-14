# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · organisateur >> org-evenements — Mes événements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-evenements (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Avis » 37×64",
+   "360 px : 1 cible(s) < 44 px : a « Avis » 42×64",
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
        - generic [ref=f5e17]:
          - paragraph [ref=f5e18]: Gestion
          - generic [ref=f5e19]:
            - link "Tableau de bord" [ref=f5e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f5e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f5e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f5e38]:
          - paragraph [ref=f5e39]: Outils
          - generic [ref=f5e40]:
            - link "Finances" [ref=f5e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f5e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f5e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f5e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f5e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f5e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f5e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f5e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f5e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f5e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f5e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f5e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f5e97]: MN
          - generic [ref=f5e98]:
            - generic [ref=f5e99]: Mariama Ndiaye
            - generic [ref=f5e100]: Partenaire
        - generic [ref=f5e101]:
          - button "Se déconnecter" [ref=f5e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e107] [cursor=pointer]':
            - generic [ref=f5e108]: "Mode d'affichage :"
            - generic [ref=f5e109]: passer en mode sombre
    - generic [ref=f5e115]:
      - banner [ref=f5e116]:
        - link "Rechercher un événement…" [ref=f5e118] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f5e123]:
          - button "Notifications, 37 non lues" [ref=f5e125] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e129]: "37"
          - button "Mariama Ndiaye" [ref=f5e131] [cursor=pointer]:
            - generic [aria-hidden] [ref=f5e132]: MN
      - main [ref=f5e134]:
        - generic [ref=f5e136]:
          - generic [ref=f5e138]:
            - generic [ref=f5e139]:
              - status [ref=f5e141]: Mis à jour à 02:51
              - heading "Mes événements" [level=1] [ref=f5e143]
              - paragraph [ref=f5e144]: Soumettez, publiez et pilotez vos événements. Les indicateurs portent sur tous vos événements.
            - generic [ref=f5e145]:
              - link "Mes mises en avant" [ref=f5e146] [cursor=pointer]:
                - /url: /partner/mise-en-avant
              - link "Créer un événement" [ref=f5e148] [cursor=pointer]:
                - /url: /partner/events/new
          - region "Indicateurs sur tous vos événements" [ref=f5e153]:
            - generic [ref=f5e154]:
              - paragraph [ref=f5e156]: Événements
              - paragraph [ref=f5e160]: "14"
              - paragraph [ref=f5e161]: Tous statuts confondus
            - generic [ref=f5e162]:
              - paragraph [ref=f5e164]: Billets vendus
              - paragraph [ref=f5e168]: "158"
              - paragraph [ref=f5e169]: Hors invitations
            - generic [ref=f5e170]:
              - paragraph [ref=f5e172]: Ventes en ligne (brut)
              - paragraph [ref=f5e177]:
                - generic [ref=f5e178]: 1 278 000 F CFA
              - paragraph [ref=f5e179]: Prix des billets vendus en ligne, avant remboursements.
            - generic [ref=f5e180]:
              - paragraph [ref=f5e182]: Recettes nettes
              - paragraph [ref=f5e186]:
                - generic [ref=f5e187]: 1 128 000 F CFA
              - paragraph [ref=f5e188]: Ventes en ligne moins 150 000 F CFA de remboursements.
            - generic [ref=f5e189]:
              - paragraph [ref=f5e191]: Ventes au guichet
              - paragraph [ref=f5e196]:
                - generic [ref=f5e197]: 138 000 F CFA
              - paragraph [ref=f5e198]: Espèces, Wave ou Orange Money reçus au guichet, hors solde
          - generic [ref=f5e199]:
            - tablist "Statut des événements" [ref=f5e202]:
              - tab "Tous , 14" [selected] [ref=f5e203] [cursor=pointer]:
                - generic [ref=f5e204]: Tous
                - generic [ref=f5e205]:
                  - generic [ref=f5e206]: ","
                  - text: "14"
              - tab "Brouillon , 1" [ref=f5e207] [cursor=pointer]:
                - generic [ref=f5e208]: Brouillon
                - generic [ref=f5e209]:
                  - generic [ref=f5e210]: ","
                  - text: "1"
              - tab "En attente de validation , 1" [ref=f5e211] [cursor=pointer]:
                - generic [ref=f5e212]: En attente de validation
                - generic [ref=f5e213]:
                  - generic [ref=f5e214]: ","
                  - text: "1"
              - tab "Validé , 1" [ref=f5e215] [cursor=pointer]:
                - generic [ref=f5e216]: Validé
                - generic [ref=f5e217]:
                  - generic [ref=f5e218]: ","
                  - text: "1"
              - tab "Publié , 8" [ref=f5e219] [cursor=pointer]:
                - generic [ref=f5e220]: Publié
                - generic [ref=f5e221]:
                  - generic [ref=f5e222]: ","
                  - text: "8"
              - tab "Suspendu , 1" [ref=f5e223] [cursor=pointer]:
                - generic [ref=f5e224]: Suspendu
                - generic [ref=f5e225]:
                  - generic [ref=f5e226]: ","
                  - text: "1"
              - tab "Terminé , 1" [ref=f5e227] [cursor=pointer]:
                - generic [ref=f5e228]: Terminé
                - generic [ref=f5e229]:
                  - generic [ref=f5e230]: ","
                  - text: "1"
              - tab "Annulé , 1" [ref=f5e231] [cursor=pointer]:
                - generic [ref=f5e232]: Annulé
                - generic [ref=f5e233]:
                  - generic [ref=f5e234]: ","
                  - text: "1"
            - search [ref=f5e235]:
              - generic [ref=f5e236]:
                - generic [ref=f5e237]: Rechercher un événement
                - searchbox "Rechercher un événement" [ref=f5e239]
              - button "Rechercher" [ref=f5e240] [cursor=pointer]
            - tabpanel "Tous , 14" [ref=f5e246]:
              - list "Événements" [ref=f5e247]:
                - listitem [ref=f5e248]:
                  - article [ref=f5e249]:
                    - generic [ref=f5e251]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e253]': Publié
                      - heading "Soirée en cours 1cbab24c" [level=2] [ref=f5e256]
                      - list [ref=f5e257]:
                        - listitem [ref=f5e258]:
                          - generic [ref=f5e261]: lun. 14 déc. 2026 à 02:22
                        - listitem [ref=f5e262]:
                          - generic [ref=f5e266]: Esplanade de test, Dakar
                      - generic [ref=f5e267]:
                        - link "Piloter" [ref=f5e268] [cursor=pointer]:
                          - /url: /partner/events/40c6e2f8-fdda-4891-b172-76a001a47ff2
                        - link "Mettre en avant" [ref=f5e274] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/40c6e2f8-fdda-4891-b172-76a001a47ff2
                        - link "Modifier" [ref=f5e280] [cursor=pointer]:
                          - /url: /partner/events/40c6e2f8-fdda-4891-b172-76a001a47ff2/edit
                        - button "Annuler l’événement" [ref=f5e286] [cursor=pointer]
                - listitem [ref=f5e292]:
                  - article [ref=f5e293]:
                    - generic [ref=f5e295]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e297]': Publié
                      - heading "Soirée en cours 03c0de16" [level=2] [ref=f5e300]
                      - list [ref=f5e301]:
                        - listitem [ref=f5e302]:
                          - generic [ref=f5e305]: lun. 14 déc. 2026 à 02:21
                        - listitem [ref=f5e306]:
                          - generic [ref=f5e310]: Esplanade de test, Dakar
                      - generic [ref=f5e311]:
                        - link "Piloter" [ref=f5e312] [cursor=pointer]:
                          - /url: /partner/events/1b894006-2cdb-4fa3-b5b4-f4df697f8df6
                        - link "Mettre en avant" [ref=f5e318] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/1b894006-2cdb-4fa3-b5b4-f4df697f8df6
                        - link "Modifier" [ref=f5e324] [cursor=pointer]:
                          - /url: /partner/events/1b894006-2cdb-4fa3-b5b4-f4df697f8df6/edit
                        - button "Annuler l’événement" [ref=f5e330] [cursor=pointer]
                - listitem [ref=f5e336]:
                  - article [ref=f5e337]:
                    - generic [ref=f5e339]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e341]': Publié
                      - heading "Soirée en cours c00b9bbf" [level=2] [ref=f5e344]
                      - list [ref=f5e345]:
                        - listitem [ref=f5e346]:
                          - generic [ref=f5e349]: lun. 14 déc. 2026 à 02:21
                        - listitem [ref=f5e350]:
                          - generic [ref=f5e354]: Esplanade de test, Dakar
                      - generic [ref=f5e355]:
                        - link "Piloter" [ref=f5e356] [cursor=pointer]:
                          - /url: /partner/events/fbb67cca-c7c6-467e-a6b2-7faf41cd89e8
                        - link "Mettre en avant" [ref=f5e362] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/fbb67cca-c7c6-467e-a6b2-7faf41cd89e8
                        - link "Modifier" [ref=f5e368] [cursor=pointer]:
                          - /url: /partner/events/fbb67cca-c7c6-467e-a6b2-7faf41cd89e8/edit
                        - button "Annuler l’événement" [ref=f5e374] [cursor=pointer]
                - listitem [ref=f5e380]:
                  - article [ref=f5e381]:
                    - generic [ref=f5e383]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e385]': Publié
                      - heading "Carte B arrêt de vente f573e043" [level=2] [ref=f5e388]
                      - list [ref=f5e389]:
                        - listitem [ref=f5e390]:
                          - generic [ref=f5e393]: dim. 20 déc. 2026 à 20:00
                        - listitem [ref=f5e394]:
                          - generic [ref=f5e398]: Esplanade de test, Dakar
                      - generic [ref=f5e399]:
                        - link "Piloter" [ref=f5e400] [cursor=pointer]:
                          - /url: /partner/events/b7169db3-8312-4bf7-b109-f459f6e4ea68
                        - link "Mettre en avant" [ref=f5e406] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/b7169db3-8312-4bf7-b109-f459f6e4ea68
                        - link "Modifier" [ref=f5e412] [cursor=pointer]:
                          - /url: /partner/events/b7169db3-8312-4bf7-b109-f459f6e4ea68/edit
                        - button "Annuler l’événement" [ref=f5e418] [cursor=pointer]
                - listitem [ref=f5e424]:
                  - article [ref=f5e425]:
                    - generic [ref=f5e427]:
                      - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f5e429]': Suspendu
                      - heading "Carte B suspension 2e42bbdc" [level=2] [ref=f5e432]
                      - list [ref=f5e433]:
                        - listitem [ref=f5e434]:
                          - generic [ref=f5e437]: dim. 20 déc. 2026 à 20:00
                        - listitem [ref=f5e438]:
                          - generic [ref=f5e442]: Esplanade de test, Dakar
                      - status [ref=f5e443]:
                        - generic [ref=f5e448]:
                          - paragraph [ref=f5e449]: Suspendu par l’équipe Event Village
                          - generic [ref=f5e450]:
                            - paragraph [ref=f5e451]: Contrôle du lot Carte B 2e42bbdc
                            - paragraph [ref=f5e452]:
                              - text: Le
                              - time [ref=f5e453]: lun. 14 déc. 2026 à 02:40
                      - generic [ref=f5e454]:
                        - link "Piloter" [ref=f5e455] [cursor=pointer]:
                          - /url: /partner/events/282873c9-dfc6-4a8d-bc50-caeb3ec9f9e7
                        - link "Modifier" [ref=f5e461] [cursor=pointer]:
                          - /url: /partner/events/282873c9-dfc6-4a8d-bc50-caeb3ec9f9e7/edit
                - listitem [ref=f5e467]:
                  - article [ref=f5e468]:
                    - generic [ref=f5e470]:
                      - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f5e472]': Validé
                      - heading "Grande soirée du Monument de la Renaissance" [level=2] [ref=f5e475]
                      - list [ref=f5e476]:
                        - listitem [ref=f5e477]:
                          - generic [ref=f5e480]: jeu. 17 déc. 2026 à 20:00
                        - listitem [ref=f5e481]:
                          - generic [ref=f5e485]: Esplanade du Monument de la Renaissance, Dakar
                      - generic [ref=f5e486]:
                        - button "Publier" [ref=f5e487] [cursor=pointer]
                        - link "Piloter" [ref=f5e493] [cursor=pointer]:
                          - /url: /partner/events/55c97743-15c3-4e25-bc39-c91a276c84ed
                        - link "Modifier" [ref=f5e499] [cursor=pointer]:
                          - /url: /partner/events/55c97743-15c3-4e25-bc39-c91a276c84ed/edit
                        - button "Annuler l’événement" [ref=f5e505] [cursor=pointer]
                - listitem [ref=f5e511]:
                  - article [ref=f5e512]:
                    - generic [ref=f5e514]:
                      - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=f5e516]: Brouillon
                      - heading "Concert acoustique au jardin" [level=2] [ref=f5e519]
                      - list [ref=f5e520]:
                        - listitem [ref=f5e521]:
                          - generic [ref=f5e524]: sam. 23 janv. 2027 à 19:00
                        - listitem [ref=f5e525]:
                          - generic [ref=f5e529]: Jardin de la Maison des Arts, Dakar
                      - generic [ref=f5e530]:
                        - button "Soumettre à la validation" [ref=f5e531] [cursor=pointer]
                        - link "Modifier" [ref=f5e537] [cursor=pointer]:
                          - /url: /partner/events/8415d8c7-991e-457a-b5c2-5fe5f4e474b1/edit
                        - button "Supprimer le brouillon" [ref=f5e543] [cursor=pointer]
                - listitem [ref=f5e549]:
                  - article [ref=f5e550]:
                    - generic [ref=f5e552]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e554]: En attente de validation
                      - heading "Matinée gospel et chorales" [level=2] [ref=f5e557]
                      - list [ref=f5e558]:
                        - listitem [ref=f5e559]:
                          - generic [ref=f5e562]: jeu. 7 janv. 2027 à 10:00
                        - listitem [ref=f5e563]:
                          - generic [ref=f5e567]: Théâtre de verdure de Sicap, Dakar
                      - button "Retirer de la validation" [ref=f5e569] [cursor=pointer]
                - listitem [ref=f5e575]:
                  - article [ref=f5e576]:
                    - generic [ref=f5e578]:
                      - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f5e580]': Terminé
                      - heading "Brunch électro des Almadies" [level=2] [ref=f5e583]
                      - list [ref=f5e584]:
                        - listitem [ref=f5e585]:
                          - generic [ref=f5e588]: jeu. 10 déc. 2026 à 12:00
                        - listitem [ref=f5e589]:
                          - generic [ref=f5e593]: Rooftop de la Pointe des Almadies, Dakar
                      - link "Piloter" [ref=f5e595] [cursor=pointer]:
                        - /url: /partner/events/717cbb06-ea9b-4e7e-8a1d-add20423d9c7
                - listitem [ref=f5e601]:
                  - article [ref=f5e602]:
                    - generic [ref=f5e604]:
                      - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f5e606]': Annulé
                      - heading "Croisière musicale vers Gorée" [level=2] [ref=f5e609]
                      - list [ref=f5e610]:
                        - listitem [ref=f5e611]:
                          - generic [ref=f5e614]: lun. 14 déc. 2026 à 06:45
                        - listitem [ref=f5e615]:
                          - generic [ref=f5e619]: Embarcadère du port de Dakar, Dakar
                      - link "Piloter" [ref=f5e621] [cursor=pointer]:
                        - /url: /partner/events/ffa877cc-f1d1-4053-92b4-5ddbde48741b
                - listitem [ref=f5e627]:
                  - article [ref=f5e628]:
                    - generic [ref=f5e630]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e632]': Publié
                      - heading "Soirée Kora & Lumières" [level=2] [ref=f5e635]
                      - list [ref=f5e636]:
                        - listitem [ref=f5e637]:
                          - generic [ref=f5e640]: jeu. 31 déc. 2026 à 20:30
                        - listitem [ref=f5e641]:
                          - generic [ref=f5e645]: Jardin de la Maison des Arts, Dakar
                      - generic [ref=f5e646]:
                        - link "Piloter" [ref=f5e647] [cursor=pointer]:
                          - /url: /partner/events/00479902-6aa4-4150-a22a-b3c2640ab4ce
                        - link "Mettre en avant" [ref=f5e653] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/00479902-6aa4-4150-a22a-b3c2640ab4ce
                        - link "Modifier" [ref=f5e659] [cursor=pointer]:
                          - /url: /partner/events/00479902-6aa4-4150-a22a-b3c2640ab4ce/edit
                        - button "Annuler l’événement" [ref=f5e665] [cursor=pointer]
                - listitem [ref=f5e671]:
                  - article [ref=f5e672]:
                    - generic [ref=f5e674]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e676]': Publié
                      - heading "Festival Jazz sur le Fleuve" [level=2] [ref=f5e679]
                      - list [ref=f5e680]:
                        - listitem [ref=f5e681]:
                          - generic [ref=f5e684]: sam. 26 déc. 2026 à 18:00
                        - listitem [ref=f5e685]:
                          - generic [ref=f5e689]: Quai des Pêcheurs, Saint-Louis
                      - generic [ref=f5e690]:
                        - link "Piloter" [ref=f5e691] [cursor=pointer]:
                          - /url: /partner/events/e3fd38be-a135-44a5-97e5-45614498f1b4
                        - link "Mettre en avant" [ref=f5e697] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/e3fd38be-a135-44a5-97e5-45614498f1b4
                        - link "Modifier" [ref=f5e703] [cursor=pointer]:
                          - /url: /partner/events/e3fd38be-a135-44a5-97e5-45614498f1b4/edit
                        - button "Annuler l’événement" [ref=f5e709] [cursor=pointer]
                - listitem [ref=f5e715]:
                  - article [ref=f5e716]:
                    - generic [ref=f5e718]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e720]': Publié
                      - heading "Concert des Lumières de Gorée" [level=2] [ref=f5e723]
                      - list [ref=f5e724]:
                        - listitem [ref=f5e725]:
                          - generic [ref=f5e728]: lun. 14 déc. 2026 à 22:45
                        - listitem [ref=f5e729]:
                          - generic [ref=f5e733]: Place du Gouvernement, Gorée
                      - generic [ref=f5e734]:
                        - link "Piloter" [ref=f5e735] [cursor=pointer]:
                          - /url: /partner/events/d8428f5d-d0d2-4a88-89a5-0cd974b78bbf
                        - link "Mettre en avant" [ref=f5e741] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/d8428f5d-d0d2-4a88-89a5-0cd974b78bbf
                        - link "Modifier" [ref=f5e747] [cursor=pointer]:
                          - /url: /partner/events/d8428f5d-d0d2-4a88-89a5-0cd974b78bbf/edit
                        - button "Annuler l’événement" [ref=f5e753] [cursor=pointer]
                - listitem [ref=f5e759]:
                  - article [ref=f5e760]:
                    - generic [ref=f5e762]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e764]': Publié
                      - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=f5e767]
                      - list [ref=f5e768]:
                        - listitem [ref=f5e769]:
                          - generic [ref=f5e772]: lun. 14 déc. 2026 à 03:30
                        - listitem [ref=f5e773]:
                          - generic [ref=f5e777]: Esplanade de la Corniche Ouest, Dakar
                      - generic [ref=f5e778]:
                        - link "Piloter" [ref=f5e779] [cursor=pointer]:
                          - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34
                        - link "Mettre en avant" [ref=f5e785] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/6ea02c56-67e3-4ffd-a121-67baf4491b34
                        - link "Modifier" [ref=f5e791] [cursor=pointer]:
                          - /url: /partner/events/6ea02c56-67e3-4ffd-a121-67baf4491b34/edit
                        - button "Annuler l’événement" [ref=f5e797] [cursor=pointer]
  - alert [ref=f5e803]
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
      |                                                                                        ^ Error: contrôles responsive de org-evenements (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
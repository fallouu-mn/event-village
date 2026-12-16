# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · organisateur >> org-evenements — Mes événements
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de org-evenements (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f2e17]:
          - paragraph [ref=f2e18]: Gestion
          - generic [ref=f2e19]:
            - link "Tableau de bord" [ref=f2e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f2e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Écrire à mes clients" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/campagnes
            - link "Scanner les billets" [ref=f2e54] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e62] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Ma page publique" [ref=f2e71] [cursor=pointer]:
              - /url: /partner/page-publique
            - link "Avis clients" [ref=f2e78] [cursor=pointer]:
              - /url: /partner/avis
            - link "Profil partenaire" [ref=f2e82] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e88] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e94]:
        - link "Mariama Ndiaye Partenaire" [ref=f2e95] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e97]: MN
          - generic [ref=f2e98]:
            - generic [ref=f2e99]: Mariama Ndiaye
            - generic [ref=f2e100]: Partenaire
        - generic [ref=f2e101]:
          - button "Se déconnecter" [ref=f2e102] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e107] [cursor=pointer]':
            - generic [ref=f2e108]: "Mode d'affichage :"
            - generic [ref=f2e109]: passer en mode clair
    - generic [ref=f2e115]:
      - banner [ref=f2e116]:
        - generic [ref=f2e117]:
          - link "Rechercher un événement…" [ref=f2e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f2e124]:
            - button "Notifications, 37 non lues" [ref=f2e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e130]: "37"
            - button "Mariama Ndiaye" [ref=f2e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f2e133]: MN
      - main [ref=f2e135]:
        - generic [ref=f2e137]:
          - generic [ref=f2e139]:
            - generic [ref=f2e140]:
              - status [ref=f2e142]: Mis à jour à 15:05
              - heading "Mes événements" [level=1] [ref=f2e144]
              - paragraph [ref=f2e145]: Soumettez, publiez et pilotez vos événements. Les indicateurs portent sur tous vos événements.
            - generic [ref=f2e146]:
              - link "Mes mises en avant" [ref=f2e147] [cursor=pointer]:
                - /url: /partner/mise-en-avant
              - link "Créer un événement" [ref=f2e149] [cursor=pointer]:
                - /url: /partner/events/new
          - region "Indicateurs sur tous vos événements" [ref=f2e154]:
            - generic [ref=f2e155]:
              - paragraph [ref=f2e157]: Événements
              - paragraph [ref=f2e161]: "14"
              - paragraph [ref=f2e162]: Tous statuts confondus
            - generic [ref=f2e163]:
              - paragraph [ref=f2e165]: Billets vendus
              - paragraph [ref=f2e169]: "158"
              - paragraph [ref=f2e170]: Hors invitations
            - generic [ref=f2e171]:
              - paragraph [ref=f2e173]: Ventes en ligne (brut)
              - paragraph [ref=f2e178]:
                - generic [ref=f2e179]: 1 278 000 F CFA
              - paragraph [ref=f2e180]: Prix des billets vendus en ligne, avant remboursements.
            - generic [ref=f2e181]:
              - paragraph [ref=f2e183]: Recettes nettes
              - paragraph [ref=f2e187]:
                - generic [ref=f2e188]: 1 128 000 F CFA
              - paragraph [ref=f2e189]: Ventes en ligne moins 150 000 F CFA de remboursements.
            - generic [ref=f2e190]:
              - paragraph [ref=f2e192]: Ventes au guichet
              - paragraph [ref=f2e197]:
                - generic [ref=f2e198]: 138 000 F CFA
              - paragraph [ref=f2e199]: Espèces, Wave ou Orange Money reçus au guichet, hors solde
          - generic [ref=f2e200]:
            - tablist "Statut des événements" [ref=f2e203]:
              - tab "Tous , 14" [selected] [ref=f2e204] [cursor=pointer]:
                - generic [ref=f2e205]: Tous
                - generic [ref=f2e206]:
                  - generic [ref=f2e207]: ","
                  - text: "14"
              - tab "Brouillon , 1" [ref=f2e208] [cursor=pointer]:
                - generic [ref=f2e209]: Brouillon
                - generic [ref=f2e210]:
                  - generic [ref=f2e211]: ","
                  - text: "1"
              - tab "En attente de validation , 1" [ref=f2e212] [cursor=pointer]:
                - generic [ref=f2e213]: En attente de validation
                - generic [ref=f2e214]:
                  - generic [ref=f2e215]: ","
                  - text: "1"
              - tab "Validé , 1" [ref=f2e216] [cursor=pointer]:
                - generic [ref=f2e217]: Validé
                - generic [ref=f2e218]:
                  - generic [ref=f2e219]: ","
                  - text: "1"
              - tab "Publié , 8" [ref=f2e220] [cursor=pointer]:
                - generic [ref=f2e221]: Publié
                - generic [ref=f2e222]:
                  - generic [ref=f2e223]: ","
                  - text: "8"
              - tab "Suspendu , 1" [ref=f2e224] [cursor=pointer]:
                - generic [ref=f2e225]: Suspendu
                - generic [ref=f2e226]:
                  - generic [ref=f2e227]: ","
                  - text: "1"
              - tab "Terminé , 1" [ref=f2e228] [cursor=pointer]:
                - generic [ref=f2e229]: Terminé
                - generic [ref=f2e230]:
                  - generic [ref=f2e231]: ","
                  - text: "1"
              - tab "Annulé , 1" [ref=f2e232] [cursor=pointer]:
                - generic [ref=f2e233]: Annulé
                - generic [ref=f2e234]:
                  - generic [ref=f2e235]: ","
                  - text: "1"
            - search [ref=f2e236]:
              - generic [ref=f2e237]:
                - generic [ref=f2e238]: Rechercher un événement
                - searchbox "Rechercher un événement" [ref=f2e240]
              - button "Rechercher" [ref=f2e241] [cursor=pointer]
            - tabpanel "Tous , 14" [ref=f2e247]:
              - list "Événements" [ref=f2e248]:
                - listitem [ref=f2e249]:
                  - article [ref=f2e250]:
                    - generic [ref=f2e253]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e255]': Publié
                      - heading "Soirée en cours b8751ee6" [level=2] [ref=f2e258]
                      - list [ref=f2e259]:
                        - listitem [ref=f2e260]:
                          - generic [ref=f2e263]: mer. 16 déc. 2026 à 14:28
                        - listitem [ref=f2e264]:
                          - generic [ref=f2e268]: Esplanade de test, Dakar
                      - generic [ref=f2e269]:
                        - link "Piloter" [ref=f2e270] [cursor=pointer]:
                          - /url: /partner/events/99f8b07c-f513-439c-9f9a-a49d745da267
                        - link "Mettre en avant" [ref=f2e276] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/99f8b07c-f513-439c-9f9a-a49d745da267
                        - link "Modifier" [ref=f2e282] [cursor=pointer]:
                          - /url: /partner/events/99f8b07c-f513-439c-9f9a-a49d745da267/edit
                        - button "Annuler l’événement" [ref=f2e288] [cursor=pointer]
                - listitem [ref=f2e294]:
                  - article [ref=f2e295]:
                    - generic [ref=f2e298]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e300]': Publié
                      - heading "Soirée en cours 7093cd43" [level=2] [ref=f2e303]
                      - list [ref=f2e304]:
                        - listitem [ref=f2e305]:
                          - generic [ref=f2e308]: mer. 16 déc. 2026 à 14:28
                        - listitem [ref=f2e309]:
                          - generic [ref=f2e313]: Esplanade de test, Dakar
                      - generic [ref=f2e314]:
                        - link "Piloter" [ref=f2e315] [cursor=pointer]:
                          - /url: /partner/events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                        - link "Mettre en avant" [ref=f2e321] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/e7bf384b-3623-4d3f-88db-a7b5334248fa
                        - link "Modifier" [ref=f2e327] [cursor=pointer]:
                          - /url: /partner/events/e7bf384b-3623-4d3f-88db-a7b5334248fa/edit
                        - button "Annuler l’événement" [ref=f2e333] [cursor=pointer]
                - listitem [ref=f2e339]:
                  - article [ref=f2e340]:
                    - generic [ref=f2e343]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e345]': Publié
                      - heading "Soirée en cours ea6ef567" [level=2] [ref=f2e348]
                      - list [ref=f2e349]:
                        - listitem [ref=f2e350]:
                          - generic [ref=f2e353]: mer. 16 déc. 2026 à 14:28
                        - listitem [ref=f2e354]:
                          - generic [ref=f2e358]: Esplanade de test, Dakar
                      - generic [ref=f2e359]:
                        - link "Piloter" [ref=f2e360] [cursor=pointer]:
                          - /url: /partner/events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                        - link "Mettre en avant" [ref=f2e366] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/3456c0ab-3b2d-44c6-933e-b60d717b892a
                        - link "Modifier" [ref=f2e372] [cursor=pointer]:
                          - /url: /partner/events/3456c0ab-3b2d-44c6-933e-b60d717b892a/edit
                        - button "Annuler l’événement" [ref=f2e378] [cursor=pointer]
                - listitem [ref=f2e384]:
                  - article [ref=f2e385]:
                    - generic [ref=f2e388]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e390]': Publié
                      - heading "Carte B arrêt de vente 85c226e2" [level=2] [ref=f2e393]
                      - list [ref=f2e394]:
                        - listitem [ref=f2e395]:
                          - generic [ref=f2e398]: mar. 22 déc. 2026 à 20:00
                        - listitem [ref=f2e399]:
                          - generic [ref=f2e403]: Esplanade de test, Dakar
                      - generic [ref=f2e404]:
                        - link "Piloter" [ref=f2e405] [cursor=pointer]:
                          - /url: /partner/events/1b228d00-1ba7-4225-8f4d-f80c402cbb5e
                        - link "Mettre en avant" [ref=f2e411] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/1b228d00-1ba7-4225-8f4d-f80c402cbb5e
                        - link "Modifier" [ref=f2e417] [cursor=pointer]:
                          - /url: /partner/events/1b228d00-1ba7-4225-8f4d-f80c402cbb5e/edit
                        - button "Annuler l’événement" [ref=f2e423] [cursor=pointer]
                - listitem [ref=f2e429]:
                  - article [ref=f2e430]:
                    - generic [ref=f2e433]:
                      - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f2e435]': Suspendu
                      - heading "Carte B suspension f3422fa3" [level=2] [ref=f2e438]
                      - list [ref=f2e439]:
                        - listitem [ref=f2e440]:
                          - generic [ref=f2e443]: mar. 22 déc. 2026 à 20:00
                        - listitem [ref=f2e444]:
                          - generic [ref=f2e448]: Esplanade de test, Dakar
                      - status [ref=f2e449]:
                        - generic [ref=f2e454]:
                          - paragraph [ref=f2e455]: Suspendu par l’équipe Event Village
                          - generic [ref=f2e456]:
                            - paragraph [ref=f2e457]: Contrôle du lot Carte B f3422fa3
                            - paragraph [ref=f2e458]:
                              - text: Le
                              - time [ref=f2e459]: mer. 16 déc. 2026 à 14:46
                      - generic [ref=f2e460]:
                        - link "Piloter" [ref=f2e461] [cursor=pointer]:
                          - /url: /partner/events/aba39bfd-7029-4bfb-b900-e7decbcde6de
                        - link "Modifier" [ref=f2e467] [cursor=pointer]:
                          - /url: /partner/events/aba39bfd-7029-4bfb-b900-e7decbcde6de/edit
                - listitem [ref=f2e473]:
                  - article [ref=f2e474]:
                    - generic [ref=f2e477]:
                      - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f2e479]': Validé
                      - heading "Grande soirée du Monument de la Renaissance" [level=2] [ref=f2e482]
                      - list [ref=f2e483]:
                        - listitem [ref=f2e484]:
                          - generic [ref=f2e487]: sam. 19 déc. 2026 à 20:00
                        - listitem [ref=f2e488]:
                          - generic [ref=f2e492]: Esplanade du Monument de la Renaissance, Dakar
                      - generic [ref=f2e493]:
                        - button "Publier" [ref=f2e494] [cursor=pointer]
                        - link "Piloter" [ref=f2e500] [cursor=pointer]:
                          - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787
                        - link "Modifier" [ref=f2e506] [cursor=pointer]:
                          - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787/edit
                        - button "Annuler l’événement" [ref=f2e512] [cursor=pointer]
                - listitem [ref=f2e518]:
                  - article [ref=f2e519]:
                    - generic [ref=f2e522]:
                      - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=f2e524]: Brouillon
                      - heading "Concert acoustique au jardin" [level=2] [ref=f2e527]
                      - list [ref=f2e528]:
                        - listitem [ref=f2e529]:
                          - generic [ref=f2e532]: lun. 25 janv. 2027 à 19:00
                        - listitem [ref=f2e533]:
                          - generic [ref=f2e537]: Jardin de la Maison des Arts, Dakar
                      - generic [ref=f2e538]:
                        - button "Soumettre à la validation" [ref=f2e539] [cursor=pointer]
                        - link "Modifier" [ref=f2e545] [cursor=pointer]:
                          - /url: /partner/events/934abb79-2357-4f3f-902c-7acdecbbd024/edit
                        - button "Supprimer le brouillon" [ref=f2e551] [cursor=pointer]
                - listitem [ref=f2e557]:
                  - article [ref=f2e558]:
                    - generic [ref=f2e561]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f2e563]: En attente de validation
                      - heading "Matinée gospel et chorales" [level=2] [ref=f2e566]
                      - list [ref=f2e567]:
                        - listitem [ref=f2e568]:
                          - generic [ref=f2e571]: sam. 9 janv. 2027 à 10:00
                        - listitem [ref=f2e572]:
                          - generic [ref=f2e576]: Théâtre de verdure de Sicap, Dakar
                      - button "Retirer de la validation" [ref=f2e578] [cursor=pointer]
                - listitem [ref=f2e584]:
                  - article [ref=f2e585]:
                    - generic [ref=f2e588]:
                      - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f2e590]': Terminé
                      - heading "Brunch électro des Almadies" [level=2] [ref=f2e593]
                      - list [ref=f2e594]:
                        - listitem [ref=f2e595]:
                          - generic [ref=f2e598]: sam. 12 déc. 2026 à 12:00
                        - listitem [ref=f2e599]:
                          - generic [ref=f2e603]: Rooftop de la Pointe des Almadies, Dakar
                      - link "Piloter" [ref=f2e605] [cursor=pointer]:
                        - /url: /partner/events/a2c9292f-fc2b-4da0-816a-b69899c78f6e
                - listitem [ref=f2e611]:
                  - article [ref=f2e612]:
                    - generic [ref=f2e615]:
                      - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f2e617]': Annulé
                      - heading "Croisière musicale vers Gorée" [level=2] [ref=f2e620]
                      - list [ref=f2e621]:
                        - listitem [ref=f2e622]:
                          - generic [ref=f2e625]: mer. 16 déc. 2026 à 18:45
                        - listitem [ref=f2e626]:
                          - generic [ref=f2e630]: Embarcadère du port de Dakar, Dakar
                      - link "Piloter" [ref=f2e632] [cursor=pointer]:
                        - /url: /partner/events/6dfe8c38-ddae-49d6-961e-706762ebcce3
                - listitem [ref=f2e638]:
                  - article [ref=f2e639]:
                    - generic [ref=f2e642]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e644]': Publié
                      - heading "Soirée Kora & Lumières" [level=2] [ref=f2e647]
                      - list [ref=f2e648]:
                        - listitem [ref=f2e649]:
                          - generic [ref=f2e652]: sam. 2 janv. 2027 à 20:30
                        - listitem [ref=f2e653]:
                          - generic [ref=f2e657]: Jardin de la Maison des Arts, Dakar
                      - generic [ref=f2e658]:
                        - link "Piloter" [ref=f2e659] [cursor=pointer]:
                          - /url: /partner/events/5ab8b822-1a1c-4c1f-8533-3683bd2a5307
                        - link "Mettre en avant" [ref=f2e665] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/5ab8b822-1a1c-4c1f-8533-3683bd2a5307
                        - link "Modifier" [ref=f2e671] [cursor=pointer]:
                          - /url: /partner/events/5ab8b822-1a1c-4c1f-8533-3683bd2a5307/edit
                        - button "Annuler l’événement" [ref=f2e677] [cursor=pointer]
                - listitem [ref=f2e683]:
                  - article [ref=f2e684]:
                    - generic [ref=f2e687]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e689]': Publié
                      - heading "Festival Jazz sur le Fleuve" [level=2] [ref=f2e692]
                      - list [ref=f2e693]:
                        - listitem [ref=f2e694]:
                          - generic [ref=f2e697]: lun. 28 déc. 2026 à 18:00
                        - listitem [ref=f2e698]:
                          - generic [ref=f2e702]: Quai des Pêcheurs, Saint-Louis
                      - generic [ref=f2e703]:
                        - link "Piloter" [ref=f2e704] [cursor=pointer]:
                          - /url: /partner/events/d5aed0c4-2a7e-4266-b162-c58c9a563be7
                        - link "Mettre en avant" [ref=f2e710] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/d5aed0c4-2a7e-4266-b162-c58c9a563be7
                        - link "Modifier" [ref=f2e716] [cursor=pointer]:
                          - /url: /partner/events/d5aed0c4-2a7e-4266-b162-c58c9a563be7/edit
                        - button "Annuler l’événement" [ref=f2e722] [cursor=pointer]
                - listitem [ref=f2e728]:
                  - article [ref=f2e729]:
                    - generic [ref=f2e732]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e734]': Publié
                      - heading "Concert des Lumières de Gorée" [level=2] [ref=f2e737]
                      - list [ref=f2e738]:
                        - listitem [ref=f2e739]:
                          - generic [ref=f2e742]: jeu. 17 déc. 2026 à 10:45
                        - listitem [ref=f2e743]:
                          - generic [ref=f2e747]: Place du Gouvernement, Gorée
                      - generic [ref=f2e748]:
                        - link "Piloter" [ref=f2e749] [cursor=pointer]:
                          - /url: /partner/events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                        - link "Mettre en avant" [ref=f2e755] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                        - link "Modifier" [ref=f2e761] [cursor=pointer]:
                          - /url: /partner/events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be/edit
                        - button "Annuler l’événement" [ref=f2e767] [cursor=pointer]
                - listitem [ref=f2e773]:
                  - article [ref=f2e774]:
                    - generic [ref=f2e777]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f2e779]': Publié
                      - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=f2e782]
                      - list [ref=f2e783]:
                        - listitem [ref=f2e784]:
                          - generic [ref=f2e787]: mer. 16 déc. 2026 à 15:30
                        - listitem [ref=f2e788]:
                          - generic [ref=f2e792]: Esplanade de la Corniche Ouest, Dakar
                      - generic [ref=f2e793]:
                        - link "Piloter" [ref=f2e794] [cursor=pointer]:
                          - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389
                        - link "Mettre en avant" [ref=f2e800] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/d5b8c873-b157-4218-9c4d-b94745f8e389
                        - link "Modifier" [ref=f2e806] [cursor=pointer]:
                          - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389/edit
                        - button "Annuler l’événement" [ref=f2e812] [cursor=pointer]
  - alert [ref=f2e818]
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
      |                                                                                        ^ Error: contrôles responsive de org-evenements (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
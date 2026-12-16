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
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "360 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "390 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+   "768 px : 1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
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
        - generic [ref=f5e117]:
          - link "Rechercher un événement…" [ref=f5e119] [cursor=pointer]:
            - /url: /explore
          - generic [ref=f5e124]:
            - button "Notifications, 37 non lues" [ref=f5e126] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e130]: "37"
            - button "Mariama Ndiaye" [ref=f5e132] [cursor=pointer]:
              - generic [aria-hidden] [ref=f5e133]: MN
      - main [ref=f5e135]:
        - generic [ref=f5e137]:
          - generic [ref=f5e139]:
            - generic [ref=f5e140]:
              - status [ref=f5e142]: Mis à jour à 14:56
              - heading "Mes événements" [level=1] [ref=f5e144]
              - paragraph [ref=f5e145]: Soumettez, publiez et pilotez vos événements. Les indicateurs portent sur tous vos événements.
            - generic [ref=f5e146]:
              - link "Mes mises en avant" [ref=f5e147] [cursor=pointer]:
                - /url: /partner/mise-en-avant
              - link "Créer un événement" [ref=f5e149] [cursor=pointer]:
                - /url: /partner/events/new
          - region "Indicateurs sur tous vos événements" [ref=f5e154]:
            - generic [ref=f5e155]:
              - paragraph [ref=f5e157]: Événements
              - paragraph [ref=f5e161]: "14"
              - paragraph [ref=f5e162]: Tous statuts confondus
            - generic [ref=f5e163]:
              - paragraph [ref=f5e165]: Billets vendus
              - paragraph [ref=f5e169]: "158"
              - paragraph [ref=f5e170]: Hors invitations
            - generic [ref=f5e171]:
              - paragraph [ref=f5e173]: Ventes en ligne (brut)
              - paragraph [ref=f5e178]:
                - generic [ref=f5e179]: 1 278 000 F CFA
              - paragraph [ref=f5e180]: Prix des billets vendus en ligne, avant remboursements.
            - generic [ref=f5e181]:
              - paragraph [ref=f5e183]: Recettes nettes
              - paragraph [ref=f5e187]:
                - generic [ref=f5e188]: 1 128 000 F CFA
              - paragraph [ref=f5e189]: Ventes en ligne moins 150 000 F CFA de remboursements.
            - generic [ref=f5e190]:
              - paragraph [ref=f5e192]: Ventes au guichet
              - paragraph [ref=f5e197]:
                - generic [ref=f5e198]: 138 000 F CFA
              - paragraph [ref=f5e199]: Espèces, Wave ou Orange Money reçus au guichet, hors solde
          - generic [ref=f5e200]:
            - tablist "Statut des événements" [ref=f5e203]:
              - tab "Tous , 14" [selected] [ref=f5e204] [cursor=pointer]:
                - generic [ref=f5e205]: Tous
                - generic [ref=f5e206]:
                  - generic [ref=f5e207]: ","
                  - text: "14"
              - tab "Brouillon , 1" [ref=f5e208] [cursor=pointer]:
                - generic [ref=f5e209]: Brouillon
                - generic [ref=f5e210]:
                  - generic [ref=f5e211]: ","
                  - text: "1"
              - tab "En attente de validation , 1" [ref=f5e212] [cursor=pointer]:
                - generic [ref=f5e213]: En attente de validation
                - generic [ref=f5e214]:
                  - generic [ref=f5e215]: ","
                  - text: "1"
              - tab "Validé , 1" [ref=f5e216] [cursor=pointer]:
                - generic [ref=f5e217]: Validé
                - generic [ref=f5e218]:
                  - generic [ref=f5e219]: ","
                  - text: "1"
              - tab "Publié , 8" [ref=f5e220] [cursor=pointer]:
                - generic [ref=f5e221]: Publié
                - generic [ref=f5e222]:
                  - generic [ref=f5e223]: ","
                  - text: "8"
              - tab "Suspendu , 1" [ref=f5e224] [cursor=pointer]:
                - generic [ref=f5e225]: Suspendu
                - generic [ref=f5e226]:
                  - generic [ref=f5e227]: ","
                  - text: "1"
              - tab "Terminé , 1" [ref=f5e228] [cursor=pointer]:
                - generic [ref=f5e229]: Terminé
                - generic [ref=f5e230]:
                  - generic [ref=f5e231]: ","
                  - text: "1"
              - tab "Annulé , 1" [ref=f5e232] [cursor=pointer]:
                - generic [ref=f5e233]: Annulé
                - generic [ref=f5e234]:
                  - generic [ref=f5e235]: ","
                  - text: "1"
            - search [ref=f5e236]:
              - generic [ref=f5e237]:
                - generic [ref=f5e238]: Rechercher un événement
                - searchbox "Rechercher un événement" [ref=f5e240]
              - button "Rechercher" [ref=f5e241] [cursor=pointer]
            - tabpanel "Tous , 14" [ref=f5e247]:
              - list "Événements" [ref=f5e248]:
                - listitem [ref=f5e249]:
                  - article [ref=f5e250]:
                    - generic [ref=f5e253]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e255]': Publié
                      - heading "Soirée en cours b8751ee6" [level=2] [ref=f5e258]
                      - list [ref=f5e259]:
                        - listitem [ref=f5e260]:
                          - generic [ref=f5e263]: mer. 16 déc. 2026 à 14:28
                        - listitem [ref=f5e264]:
                          - generic [ref=f5e268]: Esplanade de test, Dakar
                      - generic [ref=f5e269]:
                        - link "Piloter" [ref=f5e270] [cursor=pointer]:
                          - /url: /partner/events/99f8b07c-f513-439c-9f9a-a49d745da267
                        - link "Mettre en avant" [ref=f5e276] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/99f8b07c-f513-439c-9f9a-a49d745da267
                        - link "Modifier" [ref=f5e282] [cursor=pointer]:
                          - /url: /partner/events/99f8b07c-f513-439c-9f9a-a49d745da267/edit
                        - button "Annuler l’événement" [ref=f5e288] [cursor=pointer]
                - listitem [ref=f5e294]:
                  - article [ref=f5e295]:
                    - generic [ref=f5e298]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e300]': Publié
                      - heading "Soirée en cours 7093cd43" [level=2] [ref=f5e303]
                      - list [ref=f5e304]:
                        - listitem [ref=f5e305]:
                          - generic [ref=f5e308]: mer. 16 déc. 2026 à 14:28
                        - listitem [ref=f5e309]:
                          - generic [ref=f5e313]: Esplanade de test, Dakar
                      - generic [ref=f5e314]:
                        - link "Piloter" [ref=f5e315] [cursor=pointer]:
                          - /url: /partner/events/e7bf384b-3623-4d3f-88db-a7b5334248fa
                        - link "Mettre en avant" [ref=f5e321] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/e7bf384b-3623-4d3f-88db-a7b5334248fa
                        - link "Modifier" [ref=f5e327] [cursor=pointer]:
                          - /url: /partner/events/e7bf384b-3623-4d3f-88db-a7b5334248fa/edit
                        - button "Annuler l’événement" [ref=f5e333] [cursor=pointer]
                - listitem [ref=f5e339]:
                  - article [ref=f5e340]:
                    - generic [ref=f5e343]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e345]': Publié
                      - heading "Soirée en cours ea6ef567" [level=2] [ref=f5e348]
                      - list [ref=f5e349]:
                        - listitem [ref=f5e350]:
                          - generic [ref=f5e353]: mer. 16 déc. 2026 à 14:28
                        - listitem [ref=f5e354]:
                          - generic [ref=f5e358]: Esplanade de test, Dakar
                      - generic [ref=f5e359]:
                        - link "Piloter" [ref=f5e360] [cursor=pointer]:
                          - /url: /partner/events/3456c0ab-3b2d-44c6-933e-b60d717b892a
                        - link "Mettre en avant" [ref=f5e366] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/3456c0ab-3b2d-44c6-933e-b60d717b892a
                        - link "Modifier" [ref=f5e372] [cursor=pointer]:
                          - /url: /partner/events/3456c0ab-3b2d-44c6-933e-b60d717b892a/edit
                        - button "Annuler l’événement" [ref=f5e378] [cursor=pointer]
                - listitem [ref=f5e384]:
                  - article [ref=f5e385]:
                    - generic [ref=f5e388]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e390]': Publié
                      - heading "Carte B arrêt de vente 85c226e2" [level=2] [ref=f5e393]
                      - list [ref=f5e394]:
                        - listitem [ref=f5e395]:
                          - generic [ref=f5e398]: mar. 22 déc. 2026 à 20:00
                        - listitem [ref=f5e399]:
                          - generic [ref=f5e403]: Esplanade de test, Dakar
                      - generic [ref=f5e404]:
                        - link "Piloter" [ref=f5e405] [cursor=pointer]:
                          - /url: /partner/events/1b228d00-1ba7-4225-8f4d-f80c402cbb5e
                        - link "Mettre en avant" [ref=f5e411] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/1b228d00-1ba7-4225-8f4d-f80c402cbb5e
                        - link "Modifier" [ref=f5e417] [cursor=pointer]:
                          - /url: /partner/events/1b228d00-1ba7-4225-8f4d-f80c402cbb5e/edit
                        - button "Annuler l’événement" [ref=f5e423] [cursor=pointer]
                - listitem [ref=f5e429]:
                  - article [ref=f5e430]:
                    - generic [ref=f5e433]:
                      - 'generic "Mis en pause par l’équipe Event Village : la vente et le contrôle d’accès sont arrêtés." [ref=f5e435]': Suspendu
                      - heading "Carte B suspension f3422fa3" [level=2] [ref=f5e438]
                      - list [ref=f5e439]:
                        - listitem [ref=f5e440]:
                          - generic [ref=f5e443]: mar. 22 déc. 2026 à 20:00
                        - listitem [ref=f5e444]:
                          - generic [ref=f5e448]: Esplanade de test, Dakar
                      - status [ref=f5e449]:
                        - generic [ref=f5e454]:
                          - paragraph [ref=f5e455]: Suspendu par l’équipe Event Village
                          - generic [ref=f5e456]:
                            - paragraph [ref=f5e457]: Contrôle du lot Carte B f3422fa3
                            - paragraph [ref=f5e458]:
                              - text: Le
                              - time [ref=f5e459]: mer. 16 déc. 2026 à 14:46
                      - generic [ref=f5e460]:
                        - link "Piloter" [ref=f5e461] [cursor=pointer]:
                          - /url: /partner/events/aba39bfd-7029-4bfb-b900-e7decbcde6de
                        - link "Modifier" [ref=f5e467] [cursor=pointer]:
                          - /url: /partner/events/aba39bfd-7029-4bfb-b900-e7decbcde6de/edit
                - listitem [ref=f5e473]:
                  - article [ref=f5e474]:
                    - generic [ref=f5e477]:
                      - 'generic "Accepté par l’équipe Event Village : l’organisateur peut maintenant le publier." [ref=f5e479]': Validé
                      - heading "Grande soirée du Monument de la Renaissance" [level=2] [ref=f5e482]
                      - list [ref=f5e483]:
                        - listitem [ref=f5e484]:
                          - generic [ref=f5e487]: sam. 19 déc. 2026 à 20:00
                        - listitem [ref=f5e488]:
                          - generic [ref=f5e492]: Esplanade du Monument de la Renaissance, Dakar
                      - generic [ref=f5e493]:
                        - button "Publier" [ref=f5e494] [cursor=pointer]
                        - link "Piloter" [ref=f5e500] [cursor=pointer]:
                          - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787
                        - link "Modifier" [ref=f5e506] [cursor=pointer]:
                          - /url: /partner/events/55978636-588c-4136-bb24-a07cdbfc7787/edit
                        - button "Annuler l’événement" [ref=f5e512] [cursor=pointer]
                - listitem [ref=f5e518]:
                  - article [ref=f5e519]:
                    - generic [ref=f5e522]:
                      - generic "En cours de rédaction par l’organisateur, visible de lui seul." [ref=f5e524]: Brouillon
                      - heading "Concert acoustique au jardin" [level=2] [ref=f5e527]
                      - list [ref=f5e528]:
                        - listitem [ref=f5e529]:
                          - generic [ref=f5e532]: lun. 25 janv. 2027 à 19:00
                        - listitem [ref=f5e533]:
                          - generic [ref=f5e537]: Jardin de la Maison des Arts, Dakar
                      - generic [ref=f5e538]:
                        - button "Soumettre à la validation" [ref=f5e539] [cursor=pointer]
                        - link "Modifier" [ref=f5e545] [cursor=pointer]:
                          - /url: /partner/events/934abb79-2357-4f3f-902c-7acdecbbd024/edit
                        - button "Supprimer le brouillon" [ref=f5e551] [cursor=pointer]
                - listitem [ref=f5e557]:
                  - article [ref=f5e558]:
                    - generic [ref=f5e561]:
                      - generic "Soumis à l’équipe Event Village, qui vérifie la fiche avant validation." [ref=f5e563]: En attente de validation
                      - heading "Matinée gospel et chorales" [level=2] [ref=f5e566]
                      - list [ref=f5e567]:
                        - listitem [ref=f5e568]:
                          - generic [ref=f5e571]: sam. 9 janv. 2027 à 10:00
                        - listitem [ref=f5e572]:
                          - generic [ref=f5e576]: Théâtre de verdure de Sicap, Dakar
                      - button "Retirer de la validation" [ref=f5e578] [cursor=pointer]
                - listitem [ref=f5e584]:
                  - article [ref=f5e585]:
                    - generic [ref=f5e588]:
                      - 'generic "L’événement est passé : la vente est close, le bilan reste consultable." [ref=f5e590]': Terminé
                      - heading "Brunch électro des Almadies" [level=2] [ref=f5e593]
                      - list [ref=f5e594]:
                        - listitem [ref=f5e595]:
                          - generic [ref=f5e598]: sam. 12 déc. 2026 à 12:00
                        - listitem [ref=f5e599]:
                          - generic [ref=f5e603]: Rooftop de la Pointe des Almadies, Dakar
                      - link "Piloter" [ref=f5e605] [cursor=pointer]:
                        - /url: /partner/events/a2c9292f-fc2b-4da0-816a-b69899c78f6e
                - listitem [ref=f5e611]:
                  - article [ref=f5e612]:
                    - generic [ref=f5e615]:
                      - 'generic "Annulé : les participants sont prévenus et les billets payés sont remboursés." [ref=f5e617]': Annulé
                      - heading "Croisière musicale vers Gorée" [level=2] [ref=f5e620]
                      - list [ref=f5e621]:
                        - listitem [ref=f5e622]:
                          - generic [ref=f5e625]: mer. 16 déc. 2026 à 18:45
                        - listitem [ref=f5e626]:
                          - generic [ref=f5e630]: Embarcadère du port de Dakar, Dakar
                      - link "Piloter" [ref=f5e632] [cursor=pointer]:
                        - /url: /partner/events/6dfe8c38-ddae-49d6-961e-706762ebcce3
                - listitem [ref=f5e638]:
                  - article [ref=f5e639]:
                    - generic [ref=f5e642]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e644]': Publié
                      - heading "Soirée Kora & Lumières" [level=2] [ref=f5e647]
                      - list [ref=f5e648]:
                        - listitem [ref=f5e649]:
                          - generic [ref=f5e652]: sam. 2 janv. 2027 à 20:30
                        - listitem [ref=f5e653]:
                          - generic [ref=f5e657]: Jardin de la Maison des Arts, Dakar
                      - generic [ref=f5e658]:
                        - link "Piloter" [ref=f5e659] [cursor=pointer]:
                          - /url: /partner/events/5ab8b822-1a1c-4c1f-8533-3683bd2a5307
                        - link "Mettre en avant" [ref=f5e665] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/5ab8b822-1a1c-4c1f-8533-3683bd2a5307
                        - link "Modifier" [ref=f5e671] [cursor=pointer]:
                          - /url: /partner/events/5ab8b822-1a1c-4c1f-8533-3683bd2a5307/edit
                        - button "Annuler l’événement" [ref=f5e677] [cursor=pointer]
                - listitem [ref=f5e683]:
                  - article [ref=f5e684]:
                    - generic [ref=f5e687]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e689]': Publié
                      - heading "Festival Jazz sur le Fleuve" [level=2] [ref=f5e692]
                      - list [ref=f5e693]:
                        - listitem [ref=f5e694]:
                          - generic [ref=f5e697]: lun. 28 déc. 2026 à 18:00
                        - listitem [ref=f5e698]:
                          - generic [ref=f5e702]: Quai des Pêcheurs, Saint-Louis
                      - generic [ref=f5e703]:
                        - link "Piloter" [ref=f5e704] [cursor=pointer]:
                          - /url: /partner/events/d5aed0c4-2a7e-4266-b162-c58c9a563be7
                        - link "Mettre en avant" [ref=f5e710] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/d5aed0c4-2a7e-4266-b162-c58c9a563be7
                        - link "Modifier" [ref=f5e716] [cursor=pointer]:
                          - /url: /partner/events/d5aed0c4-2a7e-4266-b162-c58c9a563be7/edit
                        - button "Annuler l’événement" [ref=f5e722] [cursor=pointer]
                - listitem [ref=f5e728]:
                  - article [ref=f5e729]:
                    - generic [ref=f5e732]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e734]': Publié
                      - heading "Concert des Lumières de Gorée" [level=2] [ref=f5e737]
                      - list [ref=f5e738]:
                        - listitem [ref=f5e739]:
                          - generic [ref=f5e742]: jeu. 17 déc. 2026 à 10:45
                        - listitem [ref=f5e743]:
                          - generic [ref=f5e747]: Place du Gouvernement, Gorée
                      - generic [ref=f5e748]:
                        - link "Piloter" [ref=f5e749] [cursor=pointer]:
                          - /url: /partner/events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                        - link "Mettre en avant" [ref=f5e755] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/1eb5ed25-54a6-4d1a-a076-d2c7c01229be
                        - link "Modifier" [ref=f5e761] [cursor=pointer]:
                          - /url: /partner/events/1eb5ed25-54a6-4d1a-a076-d2c7c01229be/edit
                        - button "Annuler l’événement" [ref=f5e767] [cursor=pointer]
                - listitem [ref=f5e773]:
                  - article [ref=f5e774]:
                    - generic [ref=f5e777]:
                      - 'generic "En ligne : la page publique est visible et la billetterie est ouverte." [ref=f5e779]': Publié
                      - heading "Nuit du Sabar — édition d’automne" [level=2] [ref=f5e782]
                      - list [ref=f5e783]:
                        - listitem [ref=f5e784]:
                          - generic [ref=f5e787]: mer. 16 déc. 2026 à 15:30
                        - listitem [ref=f5e788]:
                          - generic [ref=f5e792]: Esplanade de la Corniche Ouest, Dakar
                      - generic [ref=f5e793]:
                        - link "Piloter" [ref=f5e794] [cursor=pointer]:
                          - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389
                        - link "Mettre en avant" [ref=f5e800] [cursor=pointer]:
                          - /url: /partner/mise-en-avant/d5b8c873-b157-4218-9c4d-b94745f8e389
                        - link "Modifier" [ref=f5e806] [cursor=pointer]:
                          - /url: /partner/events/d5b8c873-b157-4218-9c4d-b94745f8e389/edit
                        - button "Annuler l’événement" [ref=f5e812] [cursor=pointer]
  - alert [ref=f5e818]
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
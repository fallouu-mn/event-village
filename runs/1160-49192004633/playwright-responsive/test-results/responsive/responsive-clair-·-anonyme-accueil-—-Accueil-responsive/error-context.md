# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> accueil — Accueil
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de accueil (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "320 px : texte hors de l’écran : small.max-w-full.whitespace-nowrap « Portefeuille » de 255 à 322 px (fenêtre 320 px)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - link "Event Village, accueil" [ref=f5e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f5e8]: Event Village
        - navigation "Rubriques" [ref=f5e13]:
          - link "Accueil" [ref=f5e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f5e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f5e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=f5e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f5e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f5e24]:
        - button "Notifications" [ref=f5e26] [cursor=pointer]
        - button "Mon compte" [ref=f5e31] [cursor=pointer]
    - main [ref=f5e39]:
      - generic [ref=f5e41]:
        - generic [ref=f5e42]:
          - region [ref=f5e43]:
            - heading "Sorties à ne pas manquer" [level=2] [ref=f5e44]
            - article "1 sur 5" [ref=f5e46]:
              - generic [ref=f5e48]:
                - paragraph [ref=f5e49]: lun. 14 déc. · 02:30
                - heading [level=3] [ref=f5e50]:
                  - link "Nuit du Sabar — édition d’automne" [ref=f5e51] [cursor=pointer]:
                    - /url: /events/85188431-2563-4740-86d7-5c01ac19f3b8
                - paragraph [ref=f5e52]: Dakar · Esplanade de la Corniche Ouest
                - generic [ref=f5e54]:
                  - generic [ref=f5e55]: Dès
                  - generic [ref=f5e56]: 5 000 F CFA
                - generic [aria-hidden] [ref=f5e57]: Voir l’événement
            - group "Choisir une sortie" [ref=f5e61]:
              - 'button "Sortie 1 sur 5 : Nuit du Sabar — édition d’automne" [ref=f5e62] [cursor=pointer]'
              - 'button "Sortie 2 sur 5 : Nuit des tables e4a7d7" [ref=f5e65] [cursor=pointer]'
              - 'button "Sortie 3 sur 5 : Concert des Lumières de Gorée" [ref=f5e67] [cursor=pointer]'
              - 'button "Sortie 4 sur 5 : Combat de la barre C c858ea" [ref=f5e69] [cursor=pointer]'
              - 'button "Sortie 5 sur 5 : Combat de la barre A c858ea" [ref=f5e71] [cursor=pointer]'
          - navigation "Catégories de sorties" [ref=f5e73]:
            - list [ref=f5e74]:
              - listitem [ref=f5e75]:
                - link "Concerts & Musique 21" [ref=f5e76] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - text: Concerts & Musique
                  - generic [ref=f5e81]: "21"
              - listitem [ref=f5e82]:
                - link "Festivals 3" [ref=f5e83] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - text: Festivals
                  - generic [ref=f5e88]: "3"
              - listitem [ref=f5e89]:
                - link "Gastronomie & Tables 1" [ref=f5e90] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - text: Gastronomie & Tables
                  - generic [ref=f5e96]: "1"
              - listitem [ref=f5e97]:
                - link "Salles & Réceptions 2" [ref=f5e98] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - text: Salles & Réceptions
                  - generic [ref=f5e103]: "2"
          - region [ref=f5e104]:
            - heading "Vos prochaines sorties au Sénégal" [level=1] [ref=f5e105]
            - paragraph [ref=f5e106]: "Concerts, festivals, soirées et sorties en famille : choisissez votre place, payez avec Wave ou Orange Money et entrez avec le billet de votre téléphone."
            - search [ref=f5e107]:
              - generic [ref=f5e108]: Rechercher un événement ou un plat
              - searchbox "Rechercher un événement ou un plat" [ref=f5e110]
              - button "Rechercher" [ref=f5e111] [cursor=pointer]
          - generic [ref=f5e112]:
            - navigation "Services" [ref=f5e113]:
              - list [ref=f5e114]:
                - listitem [ref=f5e115]:
                  - link "Événements Concerts, festivals, soirées" [ref=f5e116] [cursor=pointer]:
                    - /url: /explore
                    - generic [ref=f5e120]:
                      - generic [ref=f5e121]: Événements
                      - generic [ref=f5e122]: Concerts, festivals, soirées
                - listitem [ref=f5e123]:
                  - link "Restaurants, 3 plats du jour aujourd’hui" [ref=f5e124] [cursor=pointer]:
                    - /url: /tables?plats=1
                    - generic [aria-hidden]: 3 plats du jour
                    - generic [ref=f5e131]:
                      - generic [ref=f5e132]: Restaurants
                      - generic [ref=f5e133]: Réservez votre table
                - listitem [ref=f5e134]:
                  - link "Salles de fête Mariages, baptêmes, anniversaires" [ref=f5e135] [cursor=pointer]:
                    - /url: /halls
                    - generic [ref=f5e143]:
                      - generic [ref=f5e144]: Salles de fête
                      - generic [ref=f5e145]: Mariages, baptêmes, anniversaires
            - navigation [ref=f5e146]:
              - heading "Quand sortez-vous ?" [level=2] [ref=f5e147]
              - list [ref=f5e148]:
                - listitem [ref=f5e149]:
                  - link "Ce soir 5 sorties" [ref=f5e150] [cursor=pointer]:
                    - /url: /explore?quand=soir
                    - generic [ref=f5e154]:
                      - generic [ref=f5e155]: Ce soir
                      - generic [ref=f5e157]: 5 sorties
                - listitem [ref=f5e160]:
                  - link "Ce week-end 6 sorties" [ref=f5e161] [cursor=pointer]:
                    - /url: /explore?quand=weekend
                    - generic [ref=f5e166]:
                      - generic [ref=f5e167]: Ce week-end
                      - generic [ref=f5e169]: 6 sorties
          - region [ref=f5e172]:
            - heading "Acheter en confiance" [level=2] [ref=f5e173]
            - list [ref=f5e174]:
              - listitem [ref=f5e175]:
                - generic [ref=f5e180]:
                  - generic [ref=f5e181]: Wave et Orange Money
                  - generic [ref=f5e182]: Payez depuis votre téléphone, sans carte bancaire.
              - listitem [ref=f5e183]:
                - generic [ref=f5e188]:
                  - generic [ref=f5e189]: Confirmation par SMS
                  - generic [ref=f5e190]: Et par e-mail si votre compte en a un ; vos billets sont dans « Mes billets ».
              - listitem [ref=f5e191]:
                - generic [ref=f5e197]:
                  - generic [ref=f5e198]: Remboursé si annulé
                  - generic [ref=f5e199]: Prix et frais compris, versés sur le compte qui a payé.
              - listitem [ref=f5e200]:
                - link "Aide et contact Une question ? Joignez l’équipe Event Village." [ref=f5e201] [cursor=pointer]:
                  - /url: /aide
                  - generic [ref=f5e210]:
                    - generic [ref=f5e211]: Aide et contact
                    - generic [ref=f5e212]: Une question ? Joignez l’équipe Event Village.
        - region [ref=f5e213]:
          - generic [ref=f5e215]:
            - heading "En ce moment" [level=2] [ref=f5e216]
            - paragraph [ref=f5e217]: Ces événements ont déjà commencé.
          - list [ref=f5e218]:
            - listitem [ref=f5e219]:
              - article [ref=f5e220]:
                - generic [ref=f5e221]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 4455a379" [ref=f5e222] [cursor=pointer]'
                - generic [ref=f5e225]:
                  - paragraph [ref=f5e226]: Concerts & Musique
                  - heading [level=3] [ref=f5e227]:
                    - link "Soirée en cours 4455a379" [ref=f5e228] [cursor=pointer]:
                      - /url: /events/2ded8313-9566-4639-9f99-a62a05310836
                  - paragraph [ref=f5e229]:
                    - generic [ref=f5e232]: lun. 14 déc. · 01:16
                  - paragraph [ref=f5e233]:
                    - generic [ref=f5e237]: Dakar · Esplanade de test
                  - paragraph [ref=f5e238]:
                    - generic [ref=f5e239]:
                      - generic [ref=f5e240]: Dès
                      - generic [ref=f5e241]: 5 000 F CFA
            - listitem [ref=f5e242]:
              - article [ref=f5e243]:
                - generic [ref=f5e244]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 1f41886c" [ref=f5e245] [cursor=pointer]'
                - generic [ref=f5e248]:
                  - paragraph [ref=f5e249]: Concerts & Musique
                  - heading [level=3] [ref=f5e250]:
                    - link "Soirée en cours 1f41886c" [ref=f5e251] [cursor=pointer]:
                      - /url: /events/79cb996c-5d9c-42c0-8504-eb2883725a52
                  - paragraph [ref=f5e252]:
                    - generic [ref=f5e255]: lun. 14 déc. · 01:16
                  - paragraph [ref=f5e256]:
                    - generic [ref=f5e260]: Dakar · Esplanade de test
                  - paragraph [ref=f5e261]:
                    - generic [ref=f5e262]:
                      - generic [ref=f5e263]: Dès
                      - generic [ref=f5e264]: 5 000 F CFA
            - listitem [ref=f5e265]:
              - article [ref=f5e266]:
                - generic [ref=f5e267]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours a322b4b2" [ref=f5e268] [cursor=pointer]'
                - generic [ref=f5e271]:
                  - paragraph [ref=f5e272]: Concerts & Musique
                  - heading [level=3] [ref=f5e273]:
                    - link "Soirée en cours a322b4b2" [ref=f5e274] [cursor=pointer]:
                      - /url: /events/e41692a4-2c41-4cda-beb8-180cfb73876b
                  - paragraph [ref=f5e275]:
                    - generic [ref=f5e278]: lun. 14 déc. · 01:16
                  - paragraph [ref=f5e279]:
                    - generic [ref=f5e283]: Dakar · Esplanade de test
                  - paragraph [ref=f5e284]:
                    - generic [ref=f5e285]:
                      - generic [ref=f5e286]: Dès
                      - generic [ref=f5e287]: 5 000 F CFA
        - region [ref=f5e288]:
          - generic [ref=f5e289]:
            - generic [ref=f5e290]:
              - heading "Populaires" [level=2] [ref=f5e291]
              - paragraph [ref=f5e292]: Les événements les plus demandés des 7 derniers jours.
            - link "Tout voir" [ref=f5e293] [cursor=pointer]:
              - /url: /explore
          - list [ref=f5e296]:
            - listitem [ref=f5e297]:
              - article [ref=f5e298]:
                - generic [ref=f5e299]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e300] [cursor=pointer]'
                - generic [ref=f5e303]:
                  - paragraph [ref=f5e304]: Concerts & Musique
                  - heading [level=3] [ref=f5e305]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e306] [cursor=pointer]:
                      - /url: /events/85188431-2563-4740-86d7-5c01ac19f3b8
                  - paragraph [ref=f5e307]:
                    - generic [ref=f5e310]: lun. 14 déc. · 02:30
                  - paragraph [ref=f5e311]: Commence dans 46 min
                  - paragraph [ref=f5e312]:
                    - generic [ref=f5e316]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f5e317]:
                    - generic [ref=f5e318]:
                      - generic [ref=f5e319]: Dès
                      - generic [ref=f5e320]: 5 000 F CFA
            - listitem [ref=f5e321]:
              - article [ref=f5e322]:
                - generic [ref=f5e323]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée des tables 527eb8" [ref=f5e324] [cursor=pointer]'
                - generic [ref=f5e327]:
                  - paragraph [ref=f5e328]: Concerts & Musique
                  - heading [level=3] [ref=f5e329]:
                    - link "Soirée des tables 527eb8" [ref=f5e330] [cursor=pointer]:
                      - /url: /events/a8bc2ccf-764f-41e3-964f-da91b8455792
                  - paragraph [ref=f5e331]:
                    - generic [ref=f5e334]: mar. 15 déc. · 03:40
                  - paragraph [ref=f5e335]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e336]:
                    - generic [ref=f5e340]: Dakar · Terrasse des Almadies
                  - paragraph [ref=f5e341]:
                    - generic [ref=f5e342]:
                      - generic [ref=f5e343]: Dès
                      - generic [ref=f5e344]: 5 000 F CFA
            - listitem [ref=f5e345]:
              - article [ref=f5e346]:
                - generic [ref=f5e347]:
                  - generic: En cours
                  - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f5e348] [cursor=pointer]'
                - generic [ref=f5e351]:
                  - paragraph [ref=f5e352]: Festivals
                  - heading [level=3] [ref=f5e353]:
                    - link "Festival Jazz sur le Fleuve" [ref=f5e354] [cursor=pointer]:
                      - /url: /events/659bedcb-90ae-4029-b56d-2f8e666cc395
                  - paragraph [ref=f5e355]:
                    - generic [ref=f5e358]: sam. 26 déc. · 18:00
                  - paragraph [ref=f5e359]:
                    - generic [ref=f5e363]: Saint-Louis · Quai des Pêcheurs
                  - paragraph [ref=f5e364]:
                    - generic [ref=f5e365]:
                      - generic [ref=f5e366]: Dès
                      - generic [ref=f5e367]: 7 500 F CFA
            - listitem [ref=f5e368]:
              - article [ref=f5e369]:
                - generic [ref=f5e370]:
                  - generic: En cours
                  - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f5e371] [cursor=pointer]'
                - generic [ref=f5e374]:
                  - paragraph [ref=f5e375]: Gastronomie & Tables
                  - heading [level=3] [ref=f5e376]:
                    - link "Marché gourmand de la Petite-Côte" [ref=f5e377] [cursor=pointer]:
                      - /url: /events/b6033a61-edc8-4e28-a756-48885d2453e2
                  - paragraph [ref=f5e378]:
                    - generic [ref=f5e381]: sam. 19 déc. · 10:00
                  - paragraph [ref=f5e382]: Commence dans 5 j 8 h
                  - paragraph [ref=f5e383]:
                    - generic [ref=f5e387]: Mbour · Place du Marché Central
                  - paragraph [ref=f5e388]:
                    - generic [ref=f5e389]:
                      - generic [ref=f5e390]: Dès
                      - generic [ref=f5e391]: 1 000 F CFA
            - listitem [ref=f5e392]:
              - article [ref=f5e393]:
                - generic [ref=f5e394]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=f5e395] [cursor=pointer]'
                - generic [ref=f5e398]:
                  - paragraph [ref=f5e399]: Concerts & Musique
                  - heading [level=3] [ref=f5e400]:
                    - link "Nuit du slam de Kaolack" [ref=f5e401] [cursor=pointer]:
                      - /url: /events/482fcafd-c65a-46bb-9cb8-2641446c88da
                  - paragraph [ref=f5e402]:
                    - generic [ref=f5e405]: mar. 15 déc. · 21:00
                  - paragraph [ref=f5e406]: Commence dans 1 j 19 h
                  - paragraph [ref=f5e407]:
                    - generic [ref=f5e411]: Kaolack · Centre culturel régional
                  - generic [ref=f5e412]: Dernières places
                  - paragraph [ref=f5e415]:
                    - generic [ref=f5e416]:
                      - generic [ref=f5e417]: Dès
                      - generic [ref=f5e418]: 3 000 F CFA
            - listitem [ref=f5e419]:
              - article [ref=f5e420]:
                - generic [ref=f5e421]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables e4a7d7" [ref=f5e422] [cursor=pointer]'
                - generic [ref=f5e425]:
                  - paragraph [ref=f5e426]: Concerts & Musique
                  - heading [level=3] [ref=f5e427]:
                    - link "Nuit des tables e4a7d7" [ref=f5e428] [cursor=pointer]:
                      - /url: /events/5373b98e-6ea0-4b19-b3c6-614de3dd0e8d
                  - paragraph [ref=f5e429]:
                    - generic [ref=f5e432]: lun. 14 déc. · 02:40
                  - paragraph [ref=f5e433]: Commence dans 56 min
                  - paragraph [ref=f5e434]:
                    - generic [ref=f5e438]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f5e439]:
                    - generic [ref=f5e440]:
                      - generic [ref=f5e441]: Dès
                      - generic [ref=f5e442]: 5 000 F CFA
            - listitem [ref=f5e443]:
              - article [ref=f5e444]:
                - generic [ref=f5e445]:
                  - generic: En cours
                  - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f5e446] [cursor=pointer]'
                - generic [ref=f5e449]:
                  - paragraph [ref=f5e450]: Salles & Réceptions
                  - heading [level=3] [ref=f5e451]:
                    - link "Gala des entrepreneurs du Saloum" [ref=f5e452] [cursor=pointer]:
                      - /url: /events/94b8ea51-0906-4025-9e57-613326e10ef5
                  - paragraph [ref=f5e453]:
                    - generic [ref=f5e456]: lun. 4 janv. · 19:30
                  - paragraph [ref=f5e457]:
                    - generic [ref=f5e461]: Kaolack · Salle des Palétuviers
                  - paragraph [ref=f5e462]:
                    - generic [ref=f5e463]:
                      - generic [ref=f5e464]: Dès
                      - generic [ref=f5e465]: 10 000 F CFA
            - listitem [ref=f5e466]:
              - article [ref=f5e467]:
                - generic [ref=f5e468]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f5e469] [cursor=pointer]'
                - generic [ref=f5e472]:
                  - paragraph [ref=f5e473]: Concerts & Musique
                  - heading [level=3] [ref=f5e474]:
                    - link "Concert des Lumières de Gorée" [ref=f5e475] [cursor=pointer]:
                      - /url: /events/2868b5ea-7078-408e-9e46-e20a0296c0e9
                  - paragraph [ref=f5e476]:
                    - generic [ref=f5e479]: lun. 14 déc. · 21:45
                  - paragraph [ref=f5e480]: Commence dans 20 h 01 min
                  - paragraph [ref=f5e481]:
                    - generic [ref=f5e485]: Gorée · Place du Gouvernement
                  - paragraph [ref=f5e486]:
                    - generic [ref=f5e487]:
                      - generic [ref=f5e488]: Dès
                      - generic [ref=f5e489]: 6 000 F CFA
            - listitem [ref=f5e490]:
              - article [ref=f5e491]:
                - generic [ref=f5e492]:
                  - generic: En cours
                  - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f5e493] [cursor=pointer]'
                - generic [ref=f5e496]:
                  - paragraph [ref=f5e497]: Salles & Réceptions
                  - heading [level=3] [ref=f5e498]:
                    - link "Dîner-spectacle au bord du Saloum" [ref=f5e499] [cursor=pointer]:
                      - /url: /events/90d836f6-69ae-441f-b4b0-88fd96b1e254
                  - paragraph [ref=f5e500]:
                    - generic [ref=f5e503]: mar. 22 déc. · 20:00
                  - paragraph [ref=f5e504]:
                    - generic [ref=f5e508]: Foundiougne · Terrasse des Pirogues
                  - paragraph [ref=f5e509]:
                    - generic [ref=f5e510]:
                      - generic [ref=f5e511]: Dès
                      - generic [ref=f5e512]: 25 000 F CFA
        - region [ref=f5e513]:
          - generic [ref=f5e514]:
            - generic [ref=f5e515]:
              - heading "Plats du jour" [level=2] [ref=f5e516]
              - paragraph [ref=f5e517]: Cuisinés aujourd’hui, tant qu’il en reste.
            - link "Tout voir" [ref=f5e518] [cursor=pointer]:
              - /url: /tables?plats=1
          - list [ref=f5e521]:
            - listitem [ref=f5e522]:
              - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou e2b050, Dakar 4 500 F CFA" [ref=f5e523] [cursor=pointer]':
                - /url: /restaurants/7ba07561-75da-4fd0-909a-15efc938f1b1/menu?plat=6c71427c-3b0a-4671-8294-a6b36629f9f7
                - generic [aria-hidden] [ref=f5e525]: Aujourd’hui
                - generic [ref=f5e526]:
                  - generic [ref=f5e527]: "Plat du jour :"
                  - generic [ref=f5e528]: Thiéboudienne du jour
                  - generic [ref=f5e529]: Chez Fatou e2b050, Dakar
                  - generic [ref=f5e530]: 4 500 F CFA
            - listitem [ref=f5e532]:
              - 'link "Plat du jour : Yassa du jour D259C8 Le Jardin D259C8, Dakar 3 500 F CFA Plus que 3 portions" [ref=f5e533] [cursor=pointer]':
                - /url: /restaurants/f4f12360-e696-4c01-a1b9-43aa09c62403/menu?plat=47b77bef-41da-4ecf-96e4-87d648382dab
                - generic [aria-hidden] [ref=f5e535]: Aujourd’hui
                - generic [ref=f5e536]:
                  - generic [ref=f5e537]: "Plat du jour :"
                  - generic [ref=f5e538]: Yassa du jour D259C8
                  - generic [ref=f5e539]: Le Jardin D259C8, Dakar
                  - generic [ref=f5e540]:
                    - generic [ref=f5e541]: 3 500 F CFA
                    - generic [ref=f5e542]: Plus que 3 portions
            - listitem [ref=f5e543]:
              - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou 39fd0b, Dakar 4 500 F CFA" [ref=f5e544] [cursor=pointer]':
                - /url: /restaurants/d7f8bee6-31f6-4d8e-bb24-e7c46b57df7b/menu?plat=d3f35d10-8768-453d-9e62-20fc0a8e8429
                - generic [aria-hidden] [ref=f5e547]: Aujourd’hui
                - generic [ref=f5e548]:
                  - generic [ref=f5e549]: "Plat du jour :"
                  - generic [ref=f5e550]: Thiéboudienne du jour
                  - generic [ref=f5e551]: Chez Fatou 39fd0b, Dakar
                  - generic [ref=f5e552]: 4 500 F CFA
        - region [ref=f5e554]:
          - generic [ref=f5e555]:
            - generic [ref=f5e556]:
              - heading "Cette semaine" [level=2] [ref=f5e557]
              - paragraph [ref=f5e558]: Aujourd’hui et les six prochains jours.
            - link "Tout voir (18)" [ref=f5e559] [cursor=pointer]:
              - /url: /explore?quand=semaine
          - list [ref=f5e562]:
            - listitem [ref=f5e563]:
              - article [ref=f5e564]:
                - generic [ref=f5e565]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 4455a379" [ref=f5e566] [cursor=pointer]'
                - generic [ref=f5e569]:
                  - paragraph [ref=f5e570]: Concerts & Musique
                  - heading [level=3] [ref=f5e571]:
                    - link "Soirée en cours 4455a379" [ref=f5e572] [cursor=pointer]:
                      - /url: /events/2ded8313-9566-4639-9f99-a62a05310836
                  - paragraph [ref=f5e573]:
                    - generic [ref=f5e576]: lun. 14 déc. · 01:16
                  - paragraph [ref=f5e577]:
                    - generic [ref=f5e581]: Dakar · Esplanade de test
                  - paragraph [ref=f5e582]:
                    - generic [ref=f5e583]:
                      - generic [ref=f5e584]: Dès
                      - generic [ref=f5e585]: 5 000 F CFA
            - listitem [ref=f5e586]:
              - article [ref=f5e587]:
                - generic [ref=f5e588]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 1f41886c" [ref=f5e589] [cursor=pointer]'
                - generic [ref=f5e592]:
                  - paragraph [ref=f5e593]: Concerts & Musique
                  - heading [level=3] [ref=f5e594]:
                    - link "Soirée en cours 1f41886c" [ref=f5e595] [cursor=pointer]:
                      - /url: /events/79cb996c-5d9c-42c0-8504-eb2883725a52
                  - paragraph [ref=f5e596]:
                    - generic [ref=f5e599]: lun. 14 déc. · 01:16
                  - paragraph [ref=f5e600]:
                    - generic [ref=f5e604]: Dakar · Esplanade de test
                  - paragraph [ref=f5e605]:
                    - generic [ref=f5e606]:
                      - generic [ref=f5e607]: Dès
                      - generic [ref=f5e608]: 5 000 F CFA
            - listitem [ref=f5e609]:
              - article [ref=f5e610]:
                - generic [ref=f5e611]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours a322b4b2" [ref=f5e612] [cursor=pointer]'
                - generic [ref=f5e615]:
                  - paragraph [ref=f5e616]: Concerts & Musique
                  - heading [level=3] [ref=f5e617]:
                    - link "Soirée en cours a322b4b2" [ref=f5e618] [cursor=pointer]:
                      - /url: /events/e41692a4-2c41-4cda-beb8-180cfb73876b
                  - paragraph [ref=f5e619]:
                    - generic [ref=f5e622]: lun. 14 déc. · 01:16
                  - paragraph [ref=f5e623]:
                    - generic [ref=f5e627]: Dakar · Esplanade de test
                  - paragraph [ref=f5e628]:
                    - generic [ref=f5e629]:
                      - generic [ref=f5e630]: Dès
                      - generic [ref=f5e631]: 5 000 F CFA
            - listitem [ref=f5e632]:
              - article [ref=f5e633]:
                - generic [ref=f5e634]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e635] [cursor=pointer]'
                - generic [ref=f5e638]:
                  - paragraph [ref=f5e639]: Concerts & Musique
                  - heading [level=3] [ref=f5e640]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e641] [cursor=pointer]:
                      - /url: /events/85188431-2563-4740-86d7-5c01ac19f3b8
                  - paragraph [ref=f5e642]:
                    - generic [ref=f5e645]: lun. 14 déc. · 02:30
                  - paragraph [ref=f5e646]: Commence dans 46 min
                  - paragraph [ref=f5e647]:
                    - generic [ref=f5e651]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f5e652]:
                    - generic [ref=f5e653]:
                      - generic [ref=f5e654]: Dès
                      - generic [ref=f5e655]: 5 000 F CFA
            - listitem [ref=f5e656]:
              - article [ref=f5e657]:
                - generic [ref=f5e658]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables e4a7d7" [ref=f5e659] [cursor=pointer]'
                - generic [ref=f5e662]:
                  - paragraph [ref=f5e663]: Concerts & Musique
                  - heading [level=3] [ref=f5e664]:
                    - link "Nuit des tables e4a7d7" [ref=f5e665] [cursor=pointer]:
                      - /url: /events/5373b98e-6ea0-4b19-b3c6-614de3dd0e8d
                  - paragraph [ref=f5e666]:
                    - generic [ref=f5e669]: lun. 14 déc. · 02:40
                  - paragraph [ref=f5e670]: Commence dans 56 min
                  - paragraph [ref=f5e671]:
                    - generic [ref=f5e675]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f5e676]:
                    - generic [ref=f5e677]:
                      - generic [ref=f5e678]: Dès
                      - generic [ref=f5e679]: 5 000 F CFA
            - listitem [ref=f5e680]:
              - article [ref=f5e681]:
                - generic [ref=f5e682]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f5e683] [cursor=pointer]'
                - generic [ref=f5e686]:
                  - paragraph [ref=f5e687]: Concerts & Musique
                  - heading [level=3] [ref=f5e688]:
                    - link "Concert des Lumières de Gorée" [ref=f5e689] [cursor=pointer]:
                      - /url: /events/2868b5ea-7078-408e-9e46-e20a0296c0e9
                  - paragraph [ref=f5e690]:
                    - generic [ref=f5e693]: lun. 14 déc. · 21:45
                  - paragraph [ref=f5e694]: Commence dans 20 h 01 min
                  - paragraph [ref=f5e695]:
                    - generic [ref=f5e699]: Gorée · Place du Gouvernement
                  - paragraph [ref=f5e700]:
                    - generic [ref=f5e701]:
                      - generic [ref=f5e702]: Dès
                      - generic [ref=f5e703]: 6 000 F CFA
        - region [ref=f5e704]:
          - generic [ref=f5e705]:
            - heading "Par catégorie" [level=2] [ref=f5e706]
            - list [ref=f5e707]:
              - listitem [ref=f5e708]:
                - link "Concerts & Musique 21" [ref=f5e709] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - text: Concerts & Musique
                  - generic [ref=f5e710]: "21"
              - listitem [ref=f5e711]:
                - link "Festivals 3" [ref=f5e712] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - text: Festivals
                  - generic [ref=f5e713]: "3"
              - listitem [ref=f5e714]:
                - link "Gastronomie & Tables 1" [ref=f5e715] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - text: Gastronomie & Tables
                  - generic [ref=f5e716]: "1"
              - listitem [ref=f5e717]:
                - link "Salles & Réceptions 2" [ref=f5e718] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - text: Salles & Réceptions
                  - generic [ref=f5e719]: "2"
          - generic [ref=f5e720]:
            - generic [ref=f5e721]:
              - heading "Concerts & Musique" [level=3] [ref=f5e722]
              - 'link "Tout voir : Concerts & Musique" [ref=f5e723] [cursor=pointer]':
                - /url: /explore?categorie=CONCERT
                - text: Tout voir
            - list [ref=f5e726]:
              - listitem [ref=f5e727]:
                - article [ref=f5e728]:
                  - generic [ref=f5e729]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 4455a379" [ref=f5e730] [cursor=pointer]'
                  - generic [ref=f5e733]:
                    - paragraph [ref=f5e734]: Concerts & Musique
                    - heading [level=3] [ref=f5e735]:
                      - link "Soirée en cours 4455a379" [ref=f5e736] [cursor=pointer]:
                        - /url: /events/2ded8313-9566-4639-9f99-a62a05310836
                    - paragraph [ref=f5e737]:
                      - generic [ref=f5e740]: lun. 14 déc. · 01:16
                    - paragraph [ref=f5e741]:
                      - generic [ref=f5e745]: Dakar · Esplanade de test
                    - paragraph [ref=f5e746]:
                      - generic [ref=f5e747]:
                        - generic [ref=f5e748]: Dès
                        - generic [ref=f5e749]: 5 000 F CFA
              - listitem [ref=f5e750]:
                - article [ref=f5e751]:
                  - generic [ref=f5e752]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 1f41886c" [ref=f5e753] [cursor=pointer]'
                  - generic [ref=f5e756]:
                    - paragraph [ref=f5e757]: Concerts & Musique
                    - heading [level=3] [ref=f5e758]:
                      - link "Soirée en cours 1f41886c" [ref=f5e759] [cursor=pointer]:
                        - /url: /events/79cb996c-5d9c-42c0-8504-eb2883725a52
                    - paragraph [ref=f5e760]:
                      - generic [ref=f5e763]: lun. 14 déc. · 01:16
                    - paragraph [ref=f5e764]:
                      - generic [ref=f5e768]: Dakar · Esplanade de test
                    - paragraph [ref=f5e769]:
                      - generic [ref=f5e770]:
                        - generic [ref=f5e771]: Dès
                        - generic [ref=f5e772]: 5 000 F CFA
              - listitem [ref=f5e773]:
                - article [ref=f5e774]:
                  - generic [ref=f5e775]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours a322b4b2" [ref=f5e776] [cursor=pointer]'
                  - generic [ref=f5e779]:
                    - paragraph [ref=f5e780]: Concerts & Musique
                    - heading [level=3] [ref=f5e781]:
                      - link "Soirée en cours a322b4b2" [ref=f5e782] [cursor=pointer]:
                        - /url: /events/e41692a4-2c41-4cda-beb8-180cfb73876b
                    - paragraph [ref=f5e783]:
                      - generic [ref=f5e786]: lun. 14 déc. · 01:16
                    - paragraph [ref=f5e787]:
                      - generic [ref=f5e791]: Dakar · Esplanade de test
                    - paragraph [ref=f5e792]:
                      - generic [ref=f5e793]:
                        - generic [ref=f5e794]: Dès
                        - generic [ref=f5e795]: 5 000 F CFA
              - listitem [ref=f5e796]:
                - article [ref=f5e797]:
                  - generic [ref=f5e798]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e799] [cursor=pointer]'
                  - generic [ref=f5e802]:
                    - paragraph [ref=f5e803]: Concerts & Musique
                    - heading [level=3] [ref=f5e804]:
                      - link "Nuit du Sabar — édition d’automne" [ref=f5e805] [cursor=pointer]:
                        - /url: /events/85188431-2563-4740-86d7-5c01ac19f3b8
                    - paragraph [ref=f5e806]:
                      - generic [ref=f5e809]: lun. 14 déc. · 02:30
                    - paragraph [ref=f5e810]: Commence dans 46 min
                    - paragraph [ref=f5e811]:
                      - generic [ref=f5e815]: Dakar · Esplanade de la Corniche Ouest
                    - paragraph [ref=f5e816]:
                      - generic [ref=f5e817]:
                        - generic [ref=f5e818]: Dès
                        - generic [ref=f5e819]: 5 000 F CFA
          - generic [ref=f5e820]:
            - generic [ref=f5e821]:
              - heading "Festivals" [level=3] [ref=f5e822]
              - 'link "Tout voir : Festivals" [ref=f5e823] [cursor=pointer]':
                - /url: /explore?categorie=FESTIVAL
                - text: Tout voir
            - list [ref=f5e826]:
              - listitem [ref=f5e827]:
                - article [ref=f5e828]:
                  - generic [ref=f5e829]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f5e830] [cursor=pointer]'
                  - generic [ref=f5e833]:
                    - paragraph [ref=f5e834]: Festivals
                    - heading [level=3] [ref=f5e835]:
                      - link "Festival Jazz sur le Fleuve" [ref=f5e836] [cursor=pointer]:
                        - /url: /events/659bedcb-90ae-4029-b56d-2f8e666cc395
                    - paragraph [ref=f5e837]:
                      - generic [ref=f5e840]: sam. 26 déc. · 18:00
                    - paragraph [ref=f5e841]:
                      - generic [ref=f5e845]: Saint-Louis · Quai des Pêcheurs
                    - paragraph [ref=f5e846]:
                      - generic [ref=f5e847]:
                        - generic [ref=f5e848]: Dès
                        - generic [ref=f5e849]: 7 500 F CFA
              - listitem [ref=f5e850]:
                - article [ref=f5e851]:
                  - generic [ref=f5e852]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival des rythmes de Casamance" [ref=f5e853] [cursor=pointer]'
                  - generic [ref=f5e856]:
                    - paragraph [ref=f5e857]: Festivals
                    - heading [level=3] [ref=f5e858]:
                      - link "Festival des rythmes de Casamance" [ref=f5e859] [cursor=pointer]:
                        - /url: /events/396e5d2f-eb67-4b3f-8b64-f65a79c3030d
                    - paragraph [ref=f5e860]:
                      - generic [ref=f5e863]: sam. 9 janv. · 17:00
                    - paragraph [ref=f5e864]:
                      - generic [ref=f5e868]: Ziguinchor · Esplanade du Port
                    - paragraph [ref=f5e869]:
                      - generic [ref=f5e870]:
                        - generic [ref=f5e871]: Dès
                        - generic [ref=f5e872]: 5 000 F CFA
              - listitem [ref=f5e873]:
                - article [ref=f5e874]:
                  - generic [ref=f5e875]:
                    - generic: En cours
                    - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=f5e876] [cursor=pointer]'
                  - generic [ref=f5e879]:
                    - paragraph [ref=f5e880]: Festivals
                    - heading [level=3] [ref=f5e881]:
                      - link "Carnaval des enfants de Saly" [ref=f5e882] [cursor=pointer]:
                        - /url: /events/ee9bd509-2306-4588-a926-d0e743f26799
                    - paragraph [ref=f5e883]:
                      - generic [ref=f5e886]: mer. 13 janv. · 15:00
                    - paragraph [ref=f5e887]:
                      - generic [ref=f5e891]: Saly · Promenade des Filaos
                    - paragraph [ref=f5e892]:
                      - generic [ref=f5e893]:
                        - generic [ref=f5e894]: Dès
                        - generic [ref=f5e895]: 2 000 F CFA
          - generic [ref=f5e896]:
            - generic [ref=f5e897]:
              - heading "Gastronomie & Tables" [level=3] [ref=f5e898]
              - 'link "Tout voir : Gastronomie & Tables" [ref=f5e899] [cursor=pointer]':
                - /url: /explore?categorie=FOOD
                - text: Tout voir
            - list [ref=f5e902]:
              - listitem [ref=f5e903]:
                - article [ref=f5e904]:
                  - generic [ref=f5e905]:
                    - generic: En cours
                    - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f5e906] [cursor=pointer]'
                  - generic [ref=f5e909]:
                    - paragraph [ref=f5e910]: Gastronomie & Tables
                    - heading [level=3] [ref=f5e911]:
                      - link "Marché gourmand de la Petite-Côte" [ref=f5e912] [cursor=pointer]:
                        - /url: /events/b6033a61-edc8-4e28-a756-48885d2453e2
                    - paragraph [ref=f5e913]:
                      - generic [ref=f5e916]: sam. 19 déc. · 10:00
                    - paragraph [ref=f5e917]: Commence dans 5 j 8 h
                    - paragraph [ref=f5e918]:
                      - generic [ref=f5e922]: Mbour · Place du Marché Central
                    - paragraph [ref=f5e923]:
                      - generic [ref=f5e924]:
                        - generic [ref=f5e925]: Dès
                        - generic [ref=f5e926]: 1 000 F CFA
          - generic [ref=f5e927]:
            - generic [ref=f5e928]:
              - heading "Salles & Réceptions" [level=3] [ref=f5e929]
              - 'link "Tout voir : Salles & Réceptions" [ref=f5e930] [cursor=pointer]':
                - /url: /explore?categorie=SALLE
                - text: Tout voir
            - list [ref=f5e933]:
              - listitem [ref=f5e934]:
                - article [ref=f5e935]:
                  - generic [ref=f5e936]:
                    - generic: En cours
                    - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f5e937] [cursor=pointer]'
                  - generic [ref=f5e940]:
                    - paragraph [ref=f5e941]: Salles & Réceptions
                    - heading [level=3] [ref=f5e942]:
                      - link "Dîner-spectacle au bord du Saloum" [ref=f5e943] [cursor=pointer]:
                        - /url: /events/90d836f6-69ae-441f-b4b0-88fd96b1e254
                    - paragraph [ref=f5e944]:
                      - generic [ref=f5e947]: mar. 22 déc. · 20:00
                    - paragraph [ref=f5e948]:
                      - generic [ref=f5e952]: Foundiougne · Terrasse des Pirogues
                    - paragraph [ref=f5e953]:
                      - generic [ref=f5e954]:
                        - generic [ref=f5e955]: Dès
                        - generic [ref=f5e956]: 25 000 F CFA
              - listitem [ref=f5e957]:
                - article [ref=f5e958]:
                  - generic [ref=f5e959]:
                    - generic: En cours
                    - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f5e960] [cursor=pointer]'
                  - generic [ref=f5e963]:
                    - paragraph [ref=f5e964]: Salles & Réceptions
                    - heading [level=3] [ref=f5e965]:
                      - link "Gala des entrepreneurs du Saloum" [ref=f5e966] [cursor=pointer]:
                        - /url: /events/94b8ea51-0906-4025-9e57-613326e10ef5
                    - paragraph [ref=f5e967]:
                      - generic [ref=f5e970]: lun. 4 janv. · 19:30
                    - paragraph [ref=f5e971]:
                      - generic [ref=f5e975]: Kaolack · Salle des Palétuviers
                    - paragraph [ref=f5e976]:
                      - generic [ref=f5e977]:
                        - generic [ref=f5e978]: Dès
                        - generic [ref=f5e979]: 10 000 F CFA
        - region [ref=f5e980]:
          - generic [ref=f5e981]:
            - generic [ref=f5e982]:
              - heading "Près de chez vous" [level=2] [ref=f5e983]
              - paragraph [ref=f5e984]: Les prochains événements dans votre ville.
            - generic [ref=f5e985]:
              - generic [ref=f5e986]: Votre ville
              - combobox "Votre ville" [ref=f5e989] [cursor=pointer]:
                - option "Choisir une ville" [disabled] [selected]
                - option "Dakar"
                - option "Foundiougne"
                - option "Gorée"
                - option "Kaolack"
                - option "Mbour"
                - option "Saint-Louis"
                - option "Saly"
                - option "Ziguinchor"
          - generic [ref=f5e990]:
            - heading "Choisissez votre ville" [level=3] [ref=f5e995]
            - paragraph [ref=f5e996]: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
        - region [ref=f5e997]:
          - generic [ref=f5e998]:
            - generic [ref=f5e999]:
              - heading "Partout au Sénégal" [level=2] [ref=f5e1000]
              - paragraph [ref=f5e1001]: Les événements à venir, sur la carte du Sénégal.
            - link "Ouvrir la carte" [ref=f5e1002] [cursor=pointer]:
              - /url: /explore?vue=carte
        - region [ref=f5e1008]:
          - heading "Comment ça marche" [level=2] [ref=f5e1009]
          - list [ref=f5e1010]:
            - listitem [ref=f5e1011]:
              - generic [aria-hidden] [ref=f5e1012]: "1"
              - generic [ref=f5e1013]:
                - paragraph [ref=f5e1014]:
                  - generic [ref=f5e1015]: "Étape 1 :"
                  - text: Choisissez
                - paragraph [ref=f5e1016]: Trouvez votre sortie, puis choisissez une catégorie et le nombre de billets.
            - listitem [ref=f5e1017]:
              - generic [aria-hidden] [ref=f5e1018]: "2"
              - generic [ref=f5e1019]:
                - paragraph [ref=f5e1020]:
                  - generic [ref=f5e1021]: "Étape 2 :"
                  - text: Payez
                - paragraph [ref=f5e1022]: Avec Wave ou Orange Money, depuis votre téléphone.
            - listitem [ref=f5e1023]:
              - generic [aria-hidden] [ref=f5e1024]: "3"
              - generic [ref=f5e1025]:
                - paragraph [ref=f5e1026]:
                  - generic [ref=f5e1027]: "Étape 3 :"
                  - text: Entrez
                - paragraph [ref=f5e1028]: "Montrez votre billet dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas."
          - link "Explorer les sorties" [ref=f5e1029] [cursor=pointer]:
            - /url: /explore
        - region [ref=f5e1034]:
          - generic [ref=f5e1041]:
            - heading "Invitez vos proches" [level=2] [ref=f5e1042]
            - paragraph [ref=f5e1043]:
              - text: "Partagez votre lien : vous recevez"
              - strong [ref=f5e1044]: 5 %
              - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
              - strong [ref=f5e1045]: 12 mois
              - text: ", et"
              - strong [ref=f5e1046]: 2 %
              - text: sur ceux des personnes qu’ils invitent.
          - link "Obtenir mon lien" [ref=f5e1047] [cursor=pointer]:
            - /url: /wallet
        - region [ref=f5e1052]:
          - generic [ref=f5e1053]:
            - paragraph [ref=f5e1054]: Organisateurs
            - heading "Vous organisez des événements ? Vendez vos billets avec Event Village." [level=2] [ref=f5e1055]
            - list [ref=f5e1056]:
              - listitem [ref=f5e1057]:
                - generic [ref=f5e1061]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
              - listitem [ref=f5e1062]:
                - generic [ref=f5e1066]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
              - listitem [ref=f5e1067]:
                - generic [ref=f5e1071]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
            - link "Vendre mes billets" [ref=f5e1073] [cursor=pointer]:
              - /url: /partner/register
          - generic [ref=f5e1078]:
            - generic [ref=f5e1079]:
              - heading "Une salle pour votre fête ?" [level=2] [ref=f5e1085]
              - paragraph [ref=f5e1086]: "Mariages, baptêmes, anniversaires, séminaires : comparez les salles et réservez en ligne."
            - link "Voir les salles" [ref=f5e1087] [cursor=pointer]:
              - /url: /halls
  - contentinfo [ref=f5e1093]:
    - heading "Pied de page" [level=2] [ref=f5e1094]
    - generic [ref=f5e1095]:
      - generic [ref=f5e1096]:
        - paragraph [ref=f5e1097]: Event Village
        - paragraph [ref=f5e1098]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e1099]:
        - paragraph [ref=f5e1100]: Sortir
        - list [ref=f5e1101]:
          - listitem [ref=f5e1102]:
            - link "Explorer les événements" [ref=f5e1103] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e1104]:
            - link "Aujourd’hui" [ref=f5e1105] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e1106]:
            - link "Ce week-end" [ref=f5e1107] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e1108]:
            - link "Événements gratuits" [ref=f5e1109] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e1110]:
        - paragraph [ref=f5e1111]: Services
        - list [ref=f5e1112]:
          - listitem [ref=f5e1113]:
            - link "Billetterie" [ref=f5e1114] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e1115]:
            - link "Salles de fête" [ref=f5e1116] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e1117]:
            - link "Restaurants et tables" [ref=f5e1118] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e1119]:
        - paragraph [ref=f5e1120]: Mon compte
        - list [ref=f5e1121]:
          - listitem [ref=f5e1122]:
            - link "Mes billets" [ref=f5e1123] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e1124]:
            - link "Mes commandes" [ref=f5e1125] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e1126]:
            - link "Notifications" [ref=f5e1127] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e1128]:
            - link "Mon profil" [ref=f5e1129] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e1130]:
        - paragraph [ref=f5e1131]: Professionnels
        - list [ref=f5e1132]:
          - listitem [ref=f5e1133]:
            - link "Vendre mes billets" [ref=f5e1134] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e1135]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e1136] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e1137]:
        - paragraph [ref=f5e1138]: Event Village
        - list [ref=f5e1139]:
          - listitem [ref=f5e1140]:
            - link "Aide et contact" [ref=f5e1141] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e1142]:
            - link "Conditions générales" [ref=f5e1143] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e1144]:
            - link "Confidentialité" [ref=f5e1145] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e1146]:
            - link "Mentions légales" [ref=f5e1147] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e1148]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e1149]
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
      |                                                                                        ^ Error: contrôles responsive de accueil (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
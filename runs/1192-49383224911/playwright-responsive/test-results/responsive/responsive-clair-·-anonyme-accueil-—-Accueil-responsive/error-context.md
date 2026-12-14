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
+   "320 px : textes qui se chevauchent : small.ev-dish-pill.pointer-events-none « 3 plats du jour » sur span.block.text-base « Restaurants et tables » (83×15 px)",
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
            - paragraph [ref=f5e44]: Dalal ak jàmm
            - heading "Vos prochaines sorties au Sénégal" [level=1] [ref=f5e45]
            - paragraph [ref=f5e46]: "Concerts, festivals, soirées : payez avec Wave ou Orange Money, entrez avec le billet de votre téléphone."
            - search [ref=f5e47]:
              - generic [ref=f5e48]: Rechercher un événement ou un plat
              - searchbox "Rechercher un événement ou un plat" [ref=f5e50]
              - button "Rechercher" [ref=f5e51] [cursor=pointer]
          - region [ref=f5e52]:
            - heading "Sorties à ne pas manquer" [level=2] [ref=f5e53]
            - article "1 sur 5" [ref=f5e55]:
              - generic [ref=f5e56]: Commence dans 43 min
              - generic [ref=f5e62]:
                - paragraph [ref=f5e63]: Ce soir · 21:15
                - heading [level=3] [ref=f5e64]:
                  - link "Nuit du Sabar — édition d’automne" [ref=f5e65] [cursor=pointer]:
                    - /url: /events/089464a8-e6bf-4fda-8473-bf3011de5c96
                - paragraph [ref=f5e66]: Dakar · Esplanade de la Corniche Ouest
                - generic [ref=f5e67]:
                  - generic [ref=f5e68]:
                    - generic [ref=f5e69]: Dès
                    - generic [ref=f5e70]: 5 000 F CFA
                  - generic [aria-hidden] [ref=f5e71]: Voir l’événement
            - group "Choisir une sortie" [ref=f5e75]:
              - 'button "Sortie 1 sur 5 : Nuit du Sabar — édition d’automne" [ref=f5e76] [cursor=pointer]'
              - 'button "Sortie 2 sur 5 : Nuit des tables bda107" [ref=f5e79] [cursor=pointer]'
              - 'button "Sortie 3 sur 5 : Concert des Lumières de Gorée" [ref=f5e81] [cursor=pointer]'
              - 'button "Sortie 4 sur 5 : Nuit du slam de Kaolack" [ref=f5e83] [cursor=pointer]'
              - 'button "Sortie 5 sur 5 : Combat de la barre B 09b3b7" [ref=f5e85] [cursor=pointer]'
            - paragraph [ref=f5e87]
          - region [ref=f5e88]:
            - heading "Acheter en confiance" [level=2] [ref=f5e89]
            - list [ref=f5e90]:
              - listitem [ref=f5e91]:
                - generic [ref=f5e95]: Wave et Orange Money
              - listitem [ref=f5e96]:
                - generic [ref=f5e104]: Billet QR sécurisé
              - listitem [ref=f5e105]:
                - generic [ref=f5e109]: Paiement en quelques secondes
          - navigation "Portes d’entrée" [ref=f5e110]:
            - list [ref=f5e111]:
              - listitem [ref=f5e112]:
                - link "Événements Concerts, festivals, soirées" [ref=f5e113] [cursor=pointer]:
                  - /url: /explore
                  - generic [ref=f5e114]:
                    - generic [ref=f5e115]: Événements
                    - generic [ref=f5e116]: Concerts, festivals, soirées
              - listitem [ref=f5e117]:
                - link "Salles de fête Mariages, baptêmes, anniversaires" [ref=f5e118] [cursor=pointer]:
                  - /url: /halls
                  - generic [ref=f5e119]:
                    - generic [ref=f5e120]: Salles de fête
                    - generic [ref=f5e121]: Mariages, baptêmes, anniversaires
              - listitem [ref=f5e122]:
                - link "Restaurants et tables, 3 plats du jour aujourd’hui" [ref=f5e123] [cursor=pointer]:
                  - /url: /tables?plats=1
                  - generic [aria-hidden]: 3 plats du jour
                  - generic [ref=f5e124]:
                    - generic [ref=f5e125]: Restaurants et tables
                    - generic [ref=f5e126]: Réservez votre table
        - region [ref=f5e127]:
          - generic [ref=f5e128]:
            - generic [ref=f5e129]:
              - heading "Populaires" [level=2] [ref=f5e130]
              - paragraph [ref=f5e131]: Les événements les plus demandés des 7 derniers jours.
            - link "Tout voir" [ref=f5e132] [cursor=pointer]:
              - /url: /explore
          - list [ref=f5e135]:
            - listitem [ref=f5e136]:
              - article [ref=f5e137]:
                - generic [ref=f5e138]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e139] [cursor=pointer]'
                - generic [ref=f5e142]:
                  - paragraph [ref=f5e143]: Concerts & Musique
                  - heading [level=3] [ref=f5e144]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e145] [cursor=pointer]:
                      - /url: /events/089464a8-e6bf-4fda-8473-bf3011de5c96
                  - paragraph [ref=f5e146]:
                    - generic [ref=f5e149]: Ce soir · 21:15
                  - paragraph [ref=f5e150]: Commence dans 43 min
                  - paragraph [ref=f5e151]:
                    - generic [ref=f5e155]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f5e156]:
                    - generic [ref=f5e157]:
                      - generic [ref=f5e158]: Dès
                      - generic [ref=f5e159]: 5 000 F CFA
            - listitem [ref=f5e160]:
              - article [ref=f5e161]:
                - generic [ref=f5e162]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée des tables b41d02" [ref=f5e163] [cursor=pointer]'
                - generic [ref=f5e166]:
                  - paragraph [ref=f5e167]: Concerts & Musique
                  - heading [level=3] [ref=f5e168]:
                    - link "Soirée des tables b41d02" [ref=f5e169] [cursor=pointer]:
                      - /url: /events/ed340adc-ddfd-4ea7-8c90-cdf999f8685c
                  - paragraph [ref=f5e170]:
                    - generic [ref=f5e173]: Demain · 22:28
                  - paragraph [ref=f5e174]: Commence dans 1 j 1 h
                  - paragraph [ref=f5e175]:
                    - generic [ref=f5e179]: Dakar · Terrasse des Almadies
                  - paragraph [ref=f5e180]:
                    - generic [ref=f5e181]:
                      - generic [ref=f5e182]: Dès
                      - generic [ref=f5e183]: 5 000 F CFA
            - listitem [ref=f5e184]:
              - article [ref=f5e185]:
                - generic [ref=f5e186]:
                  - generic: En cours
                  - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f5e187] [cursor=pointer]'
                - generic [ref=f5e190]:
                  - paragraph [ref=f5e191]: Festivals
                  - heading [level=3] [ref=f5e192]:
                    - link "Festival Jazz sur le Fleuve" [ref=f5e193] [cursor=pointer]:
                      - /url: /events/7055dc08-bf5b-420c-8065-1a65a0baad73
                  - paragraph [ref=f5e194]:
                    - generic [ref=f5e197]: sam. 26 déc. · 18:00
                  - paragraph [ref=f5e198]:
                    - generic [ref=f5e202]: Saint-Louis · Quai des Pêcheurs
                  - paragraph [ref=f5e203]:
                    - generic [ref=f5e204]:
                      - generic [ref=f5e205]: Dès
                      - generic [ref=f5e206]: 7 500 F CFA
            - listitem [ref=f5e207]:
              - article [ref=f5e208]:
                - generic [ref=f5e209]:
                  - generic: En cours
                  - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f5e210] [cursor=pointer]'
                - generic [ref=f5e213]:
                  - paragraph [ref=f5e214]: Gastronomie & Tables
                  - heading [level=3] [ref=f5e215]:
                    - link "Marché gourmand de la Petite-Côte" [ref=f5e216] [cursor=pointer]:
                      - /url: /events/33e9b6a4-e073-4d4f-bb52-32b5f72c6554
                  - paragraph [ref=f5e217]:
                    - generic [ref=f5e220]: sam. 19 déc. · 10:00
                  - paragraph [ref=f5e221]: Commence dans 4 j 13 h
                  - paragraph [ref=f5e222]:
                    - generic [ref=f5e226]: Mbour · Place du Marché Central
                  - paragraph [ref=f5e227]:
                    - generic [ref=f5e228]:
                      - generic [ref=f5e229]: Dès
                      - generic [ref=f5e230]: 1 000 F CFA
            - listitem [ref=f5e231]:
              - article [ref=f5e232]:
                - generic [ref=f5e233]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=f5e234] [cursor=pointer]'
                - generic [ref=f5e237]:
                  - paragraph [ref=f5e238]: Concerts & Musique
                  - heading [level=3] [ref=f5e239]:
                    - link "Nuit du slam de Kaolack" [ref=f5e240] [cursor=pointer]:
                      - /url: /events/e9427e82-8da9-4a86-b3eb-cfc7ee0cea4e
                  - paragraph [ref=f5e241]:
                    - generic [ref=f5e244]: Demain · 21:00
                  - paragraph [ref=f5e245]: Commence dans 1 j
                  - paragraph [ref=f5e246]:
                    - generic [ref=f5e250]: Kaolack · Centre culturel régional
                  - generic [ref=f5e251]: Dernières places
                  - paragraph [ref=f5e254]:
                    - generic [ref=f5e255]:
                      - generic [ref=f5e256]: Dès
                      - generic [ref=f5e257]: 3 000 F CFA
            - listitem [ref=f5e258]:
              - article [ref=f5e259]:
                - generic [ref=f5e260]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables bda107" [ref=f5e261] [cursor=pointer]'
                - generic [ref=f5e264]:
                  - paragraph [ref=f5e265]: Concerts & Musique
                  - heading [level=3] [ref=f5e266]:
                    - link "Nuit des tables bda107" [ref=f5e267] [cursor=pointer]:
                      - /url: /events/c3caffec-2f6f-4dda-b322-0b6a93ef099b
                  - paragraph [ref=f5e268]:
                    - generic [ref=f5e271]: Ce soir · 21:28
                  - paragraph [ref=f5e272]: Commence dans 56 min
                  - paragraph [ref=f5e273]:
                    - generic [ref=f5e277]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f5e278]:
                    - generic [ref=f5e279]:
                      - generic [ref=f5e280]: Dès
                      - generic [ref=f5e281]: 5 000 F CFA
            - listitem [ref=f5e282]:
              - article [ref=f5e283]:
                - generic [ref=f5e284]:
                  - generic: En cours
                  - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f5e285] [cursor=pointer]'
                - generic [ref=f5e288]:
                  - paragraph [ref=f5e289]: Salles & Réceptions
                  - heading [level=3] [ref=f5e290]:
                    - link "Gala des entrepreneurs du Saloum" [ref=f5e291] [cursor=pointer]:
                      - /url: /events/236fc9ad-618d-4edb-ba98-7aeee4dbf6a8
                  - paragraph [ref=f5e292]:
                    - generic [ref=f5e295]: lun. 4 janv. · 19:30
                  - paragraph [ref=f5e296]:
                    - generic [ref=f5e300]: Kaolack · Salle des Palétuviers
                  - paragraph [ref=f5e301]:
                    - generic [ref=f5e302]:
                      - generic [ref=f5e303]: Dès
                      - generic [ref=f5e304]: 10 000 F CFA
            - listitem [ref=f5e305]:
              - article [ref=f5e306]:
                - generic [ref=f5e307]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f5e308] [cursor=pointer]'
                - generic [ref=f5e311]:
                  - paragraph [ref=f5e312]: Concerts & Musique
                  - heading [level=3] [ref=f5e313]:
                    - link "Concert des Lumières de Gorée" [ref=f5e314] [cursor=pointer]:
                      - /url: /events/dfd3362c-4c99-4dc1-bb58-42af81546ea2
                  - paragraph [ref=f5e315]:
                    - generic [ref=f5e318]: Demain · 16:30
                  - paragraph [ref=f5e319]: Commence dans 19 h 58 min
                  - paragraph [ref=f5e320]:
                    - generic [ref=f5e324]: Gorée · Place du Gouvernement
                  - paragraph [ref=f5e325]:
                    - generic [ref=f5e326]:
                      - generic [ref=f5e327]: Dès
                      - generic [ref=f5e328]: 6 000 F CFA
            - listitem [ref=f5e329]:
              - article [ref=f5e330]:
                - generic [ref=f5e331]:
                  - generic: En cours
                  - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f5e332] [cursor=pointer]'
                - generic [ref=f5e335]:
                  - paragraph [ref=f5e336]: Salles & Réceptions
                  - heading [level=3] [ref=f5e337]:
                    - link "Dîner-spectacle au bord du Saloum" [ref=f5e338] [cursor=pointer]:
                      - /url: /events/e9e32cd0-01bb-48ae-aaed-dbfe2d47bcd2
                  - paragraph [ref=f5e339]:
                    - generic [ref=f5e342]: mar. 22 déc. · 20:00
                  - paragraph [ref=f5e343]:
                    - generic [ref=f5e347]: Foundiougne · Terrasse des Pirogues
                  - paragraph [ref=f5e348]:
                    - generic [ref=f5e349]:
                      - generic [ref=f5e350]: Dès
                      - generic [ref=f5e351]: 25 000 F CFA
        - region [ref=f5e352]:
          - generic [ref=f5e354]:
            - heading "En ce moment" [level=2] [ref=f5e355]
            - paragraph [ref=f5e356]: Ces événements ont déjà commencé.
          - list [ref=f5e357]:
            - listitem [ref=f5e358]:
              - article [ref=f5e359]:
                - generic [ref=f5e360]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours a495614f" [ref=f5e361] [cursor=pointer]'
                - generic [ref=f5e364]:
                  - paragraph [ref=f5e365]: Concerts & Musique
                  - heading [level=3] [ref=f5e366]:
                    - link "Soirée en cours a495614f" [ref=f5e367] [cursor=pointer]:
                      - /url: /events/60c0773a-917f-4fa2-8bea-41fe455a83c5
                  - paragraph [ref=f5e368]:
                    - generic [ref=f5e371]: Ce soir · 20:04
                  - paragraph [ref=f5e372]:
                    - generic [ref=f5e376]: Dakar · Esplanade de test
                  - paragraph [ref=f5e377]:
                    - generic [ref=f5e378]:
                      - generic [ref=f5e379]: Dès
                      - generic [ref=f5e380]: 5 000 F CFA
            - listitem [ref=f5e381]:
              - article [ref=f5e382]:
                - generic [ref=f5e383]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours b9490592" [ref=f5e384] [cursor=pointer]'
                - generic [ref=f5e387]:
                  - paragraph [ref=f5e388]: Concerts & Musique
                  - heading [level=3] [ref=f5e389]:
                    - link "Soirée en cours b9490592" [ref=f5e390] [cursor=pointer]:
                      - /url: /events/9114762e-e362-49a5-ac85-73fa5a00a9d5
                  - paragraph [ref=f5e391]:
                    - generic [ref=f5e394]: Ce soir · 20:04
                  - paragraph [ref=f5e395]:
                    - generic [ref=f5e399]: Dakar · Esplanade de test
                  - paragraph [ref=f5e400]:
                    - generic [ref=f5e401]:
                      - generic [ref=f5e402]: Dès
                      - generic [ref=f5e403]: 5 000 F CFA
            - listitem [ref=f5e404]:
              - article [ref=f5e405]:
                - generic [ref=f5e406]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 58700178" [ref=f5e407] [cursor=pointer]'
                - generic [ref=f5e410]:
                  - paragraph [ref=f5e411]: Concerts & Musique
                  - heading [level=3] [ref=f5e412]:
                    - link "Soirée en cours 58700178" [ref=f5e413] [cursor=pointer]:
                      - /url: /events/fea46968-74c5-4242-9f95-47016478386e
                  - paragraph [ref=f5e414]:
                    - generic [ref=f5e417]: Ce soir · 20:05
                  - paragraph [ref=f5e418]:
                    - generic [ref=f5e422]: Dakar · Esplanade de test
                  - paragraph [ref=f5e423]:
                    - generic [ref=f5e424]:
                      - generic [ref=f5e425]: Dès
                      - generic [ref=f5e426]: 5 000 F CFA
        - region [ref=f5e427]:
          - generic [ref=f5e428]:
            - heading "Ce soir" [level=2] [ref=f5e430]
            - link "Tout voir" [ref=f5e431] [cursor=pointer]:
              - /url: /explore?quand=soir
          - list [ref=f5e434]:
            - listitem [ref=f5e435]:
              - article [ref=f5e436]:
                - generic [ref=f5e437]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours a495614f" [ref=f5e438] [cursor=pointer]'
                - generic [ref=f5e441]:
                  - paragraph [ref=f5e442]: Concerts & Musique
                  - heading [level=3] [ref=f5e443]:
                    - link "Soirée en cours a495614f" [ref=f5e444] [cursor=pointer]:
                      - /url: /events/60c0773a-917f-4fa2-8bea-41fe455a83c5
                  - paragraph [ref=f5e445]:
                    - generic [ref=f5e448]: Ce soir · 20:04
                  - paragraph [ref=f5e449]:
                    - generic [ref=f5e453]: Dakar · Esplanade de test
                  - paragraph [ref=f5e454]:
                    - generic [ref=f5e455]:
                      - generic [ref=f5e456]: Dès
                      - generic [ref=f5e457]: 5 000 F CFA
            - listitem [ref=f5e458]:
              - article [ref=f5e459]:
                - generic [ref=f5e460]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours b9490592" [ref=f5e461] [cursor=pointer]'
                - generic [ref=f5e464]:
                  - paragraph [ref=f5e465]: Concerts & Musique
                  - heading [level=3] [ref=f5e466]:
                    - link "Soirée en cours b9490592" [ref=f5e467] [cursor=pointer]:
                      - /url: /events/9114762e-e362-49a5-ac85-73fa5a00a9d5
                  - paragraph [ref=f5e468]:
                    - generic [ref=f5e471]: Ce soir · 20:04
                  - paragraph [ref=f5e472]:
                    - generic [ref=f5e476]: Dakar · Esplanade de test
                  - paragraph [ref=f5e477]:
                    - generic [ref=f5e478]:
                      - generic [ref=f5e479]: Dès
                      - generic [ref=f5e480]: 5 000 F CFA
            - listitem [ref=f5e481]:
              - article [ref=f5e482]:
                - generic [ref=f5e483]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 58700178" [ref=f5e484] [cursor=pointer]'
                - generic [ref=f5e487]:
                  - paragraph [ref=f5e488]: Concerts & Musique
                  - heading [level=3] [ref=f5e489]:
                    - link "Soirée en cours 58700178" [ref=f5e490] [cursor=pointer]:
                      - /url: /events/fea46968-74c5-4242-9f95-47016478386e
                  - paragraph [ref=f5e491]:
                    - generic [ref=f5e494]: Ce soir · 20:05
                  - paragraph [ref=f5e495]:
                    - generic [ref=f5e499]: Dakar · Esplanade de test
                  - paragraph [ref=f5e500]:
                    - generic [ref=f5e501]:
                      - generic [ref=f5e502]: Dès
                      - generic [ref=f5e503]: 5 000 F CFA
            - listitem [ref=f5e504]:
              - article [ref=f5e505]:
                - generic [ref=f5e506]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e507] [cursor=pointer]'
                - generic [ref=f5e510]:
                  - paragraph [ref=f5e511]: Concerts & Musique
                  - heading [level=3] [ref=f5e512]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e513] [cursor=pointer]:
                      - /url: /events/089464a8-e6bf-4fda-8473-bf3011de5c96
                  - paragraph [ref=f5e514]:
                    - generic [ref=f5e517]: Ce soir · 21:15
                  - paragraph [ref=f5e518]: Commence dans 43 min
                  - paragraph [ref=f5e519]:
                    - generic [ref=f5e523]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f5e524]:
                    - generic [ref=f5e525]:
                      - generic [ref=f5e526]: Dès
                      - generic [ref=f5e527]: 5 000 F CFA
            - listitem [ref=f5e528]:
              - article [ref=f5e529]:
                - generic [ref=f5e530]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables bda107" [ref=f5e531] [cursor=pointer]'
                - generic [ref=f5e534]:
                  - paragraph [ref=f5e535]: Concerts & Musique
                  - heading [level=3] [ref=f5e536]:
                    - link "Nuit des tables bda107" [ref=f5e537] [cursor=pointer]:
                      - /url: /events/c3caffec-2f6f-4dda-b322-0b6a93ef099b
                  - paragraph [ref=f5e538]:
                    - generic [ref=f5e541]: Ce soir · 21:28
                  - paragraph [ref=f5e542]: Commence dans 56 min
                  - paragraph [ref=f5e543]:
                    - generic [ref=f5e547]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f5e548]:
                    - generic [ref=f5e549]:
                      - generic [ref=f5e550]: Dès
                      - generic [ref=f5e551]: 5 000 F CFA
        - region [ref=f5e552]:
          - generic [ref=f5e553]:
            - heading "Ce week-end" [level=2] [ref=f5e555]
            - link "Tout voir" [ref=f5e556] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - list [ref=f5e559]:
            - listitem [ref=f5e560]:
              - article [ref=f5e561]:
                - generic [ref=f5e562]:
                  - generic: En cours
                  - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f5e563] [cursor=pointer]'
                - generic [ref=f5e566]:
                  - paragraph [ref=f5e567]: Gastronomie & Tables
                  - heading [level=3] [ref=f5e568]:
                    - link "Marché gourmand de la Petite-Côte" [ref=f5e569] [cursor=pointer]:
                      - /url: /events/33e9b6a4-e073-4d4f-bb52-32b5f72c6554
                  - paragraph [ref=f5e570]:
                    - generic [ref=f5e573]: sam. 19 déc. · 10:00
                  - paragraph [ref=f5e574]: Commence dans 4 j 13 h
                  - paragraph [ref=f5e575]:
                    - generic [ref=f5e579]: Mbour · Place du Marché Central
                  - paragraph [ref=f5e580]:
                    - generic [ref=f5e581]:
                      - generic [ref=f5e582]: Dès
                      - generic [ref=f5e583]: 1 000 F CFA
            - listitem [ref=f5e584]:
              - article [ref=f5e585]:
                - generic [ref=f5e586]:
                  - generic: En cours
                  - 'button "Mettre en favori : CVCB nom cvcb72658e" [ref=f5e587] [cursor=pointer]'
                - generic [ref=f5e590]:
                  - paragraph [ref=f5e591]: Concerts & Musique
                  - heading [level=3] [ref=f5e592]:
                    - link "CVCB nom cvcb72658e" [ref=f5e593] [cursor=pointer]:
                      - /url: /events/9343b24b-29e7-4c10-be6f-ac4d02dc2b9f
                  - paragraph [ref=f5e594]:
                    - generic [ref=f5e597]: dim. 20 déc. · 20:00
                  - paragraph [ref=f5e598]: Commence dans 5 j 23 h
                  - paragraph [ref=f5e599]:
                    - generic [ref=f5e603]: Dakar · Esplanade de contre-vérification
                  - paragraph [ref=f5e604]:
                    - generic [ref=f5e605]:
                      - generic [ref=f5e606]: Dès
                      - generic [ref=f5e607]: 3 500 F CFA
            - listitem [ref=f5e608]:
              - article [ref=f5e609]:
                - generic [ref=f5e610]:
                  - generic: En cours
                  - 'button "Mettre en favori : CVCB position cvcb9da66fg2" [ref=f5e611] [cursor=pointer]'
                - generic [ref=f5e614]:
                  - paragraph [ref=f5e615]: Concerts & Musique
                  - heading [level=3] [ref=f5e616]:
                    - link "CVCB position cvcb9da66fg2" [ref=f5e617] [cursor=pointer]:
                      - /url: /events/d53152f8-a4de-444f-bd97-d2ba3f50e301
                  - paragraph [ref=f5e618]:
                    - generic [ref=f5e621]: dim. 20 déc. · 20:00
                  - paragraph [ref=f5e622]: Commence dans 5 j 23 h
                  - paragraph [ref=f5e623]:
                    - generic [ref=f5e627]: Dakar · Esplanade de contre-vérification
                  - paragraph [ref=f5e628]:
                    - generic [ref=f5e629]:
                      - generic [ref=f5e630]: Dès
                      - generic [ref=f5e631]: 3 500 F CFA
            - listitem [ref=f5e632]:
              - article [ref=f5e633]:
                - generic [ref=f5e634]:
                  - generic: En cours
                  - 'button "Mettre en favori : CVCB titre renommé cvcb9da66fg2" [ref=f5e635] [cursor=pointer]'
                - generic [ref=f5e638]:
                  - paragraph [ref=f5e639]: Concerts & Musique
                  - heading [level=3] [ref=f5e640]:
                    - link "CVCB titre renommé cvcb9da66fg2" [ref=f5e641] [cursor=pointer]:
                      - /url: /events/d7c05a92-f259-47f1-876f-b03e9f3aa4fa
                  - paragraph [ref=f5e642]:
                    - generic [ref=f5e645]: dim. 20 déc. · 20:00
                  - paragraph [ref=f5e646]: Commence dans 5 j 23 h
                  - paragraph [ref=f5e647]:
                    - generic [ref=f5e651]: Dakar · Esplanade de contre-vérification
                  - paragraph [ref=f5e652]:
                    - generic [ref=f5e653]:
                      - generic [ref=f5e654]: Dès
                      - generic [ref=f5e655]: 3 500 F CFA
            - listitem [ref=f5e656]:
              - article [ref=f5e657]:
                - generic [ref=f5e658]:
                  - generic: En cours
                  - 'button "Mettre en favori : CVCB affiche cvcb9da66fg2" [ref=f5e659] [cursor=pointer]'
                - generic [ref=f5e662]:
                  - paragraph [ref=f5e663]: Concerts & Musique
                  - heading [level=3] [ref=f5e664]:
                    - link "CVCB affiche cvcb9da66fg2" [ref=f5e665] [cursor=pointer]:
                      - /url: /events/d85ef707-1b6a-4235-bfb6-87609bde8530
                  - paragraph [ref=f5e666]:
                    - generic [ref=f5e669]: dim. 20 déc. · 20:00
                  - paragraph [ref=f5e670]: Commence dans 5 j 23 h
                  - paragraph [ref=f5e671]:
                    - generic [ref=f5e675]: Dakar · Esplanade de contre-vérification
                  - paragraph [ref=f5e676]:
                    - generic [ref=f5e677]:
                      - generic [ref=f5e678]: Dès
                      - generic [ref=f5e679]: 3 500 F CFA
            - listitem [ref=f5e680]:
              - article [ref=f5e681]:
                - generic [ref=f5e682]:
                  - generic: En cours
                  - 'button "Mettre en favori : Carte B arrêt de vente 0c08e005" [ref=f5e683] [cursor=pointer]'
                - generic [ref=f5e686]:
                  - paragraph [ref=f5e687]: Concerts & Musique
                  - heading [level=3] [ref=f5e688]:
                    - link "Carte B arrêt de vente 0c08e005" [ref=f5e689] [cursor=pointer]:
                      - /url: /events/d88e57b7-7863-492a-b729-c5843d00a67f
                  - paragraph [ref=f5e690]:
                    - generic [ref=f5e693]: dim. 20 déc. · 20:00
                  - paragraph [ref=f5e694]: Commence dans 5 j 23 h
                  - paragraph [ref=f5e695]:
                    - generic [ref=f5e699]: Dakar · Esplanade de test
                  - paragraph [ref=f5e700]:
                    - generic [ref=f5e701]:
                      - generic [ref=f5e702]: Billetterie
                      - generic [ref=f5e703]: Bientôt en vente
        - region [ref=f5e704]:
          - heading "Catégories" [level=2] [ref=f5e705]
          - list [ref=f5e706]:
            - listitem [ref=f5e707]:
              - link "Concerts & Musique 21 sorties" [ref=f5e708] [cursor=pointer]:
                - /url: /explore?categorie=CONCERT
                - generic [ref=f5e709]:
                  - generic [ref=f5e710]: Concerts & Musique
                  - generic [ref=f5e711]: 21 sorties
            - listitem [ref=f5e712]:
              - link "Festivals 3 sorties" [ref=f5e713] [cursor=pointer]:
                - /url: /explore?categorie=FESTIVAL
                - generic [ref=f5e714]:
                  - generic [ref=f5e715]: Festivals
                  - generic [ref=f5e716]: 3 sorties
            - listitem [ref=f5e717]:
              - link "Gastronomie & Tables 1 sortie" [ref=f5e718] [cursor=pointer]:
                - /url: /explore?categorie=FOOD
                - generic [ref=f5e719]:
                  - generic [ref=f5e720]: Gastronomie & Tables
                  - generic [ref=f5e721]: 1 sortie
            - listitem [ref=f5e722]:
              - link "Salles & Réceptions 2 sorties" [ref=f5e723] [cursor=pointer]:
                - /url: /explore?categorie=SALLE
                - generic [ref=f5e724]:
                  - generic [ref=f5e725]: Salles & Réceptions
                  - generic [ref=f5e726]: 2 sorties
        - region [ref=f5e727]:
          - generic [ref=f5e728]:
            - generic [ref=f5e729]:
              - heading "Plats du jour" [level=2] [ref=f5e730]
              - paragraph [ref=f5e731]: Cuisinés aujourd’hui, tant qu’il en reste.
            - link "Tout voir" [ref=f5e732] [cursor=pointer]:
              - /url: /tables?plats=1
          - list [ref=f5e735]:
            - listitem [ref=f5e736]:
              - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou d150c4, Dakar 4 500 F CFA" [ref=f5e737] [cursor=pointer]':
                - /url: /restaurants/f4f5834a-7a6e-49fd-9148-77a233f193cc/menu?plat=97c3511f-95fe-4c71-884a-fb102b2415ce
                - generic [aria-hidden] [ref=f5e740]: Aujourd’hui
                - generic [ref=f5e741]:
                  - generic [ref=f5e742]: "Plat du jour :"
                  - generic [ref=f5e743]: Thiéboudienne du jour
                  - generic [ref=f5e744]: Chez Fatou d150c4, Dakar
                  - generic [ref=f5e745]: 4 500 F CFA
            - listitem [ref=f5e747]:
              - 'link "Plat du jour : Yassa du jour 5D68CA Le Jardin 5D68CA, Dakar 3 500 F CFA Plus que 3 portions" [ref=f5e748] [cursor=pointer]':
                - /url: /restaurants/51cf49bf-4e00-4aea-92b5-756406c6c96d/menu?plat=c400008e-f5ad-4ab8-aab5-c2a48262516e
                - generic [aria-hidden] [ref=f5e751]: Aujourd’hui
                - generic [ref=f5e752]:
                  - generic [ref=f5e753]: "Plat du jour :"
                  - generic [ref=f5e754]: Yassa du jour 5D68CA
                  - generic [ref=f5e755]: Le Jardin 5D68CA, Dakar
                  - generic [ref=f5e756]:
                    - generic [ref=f5e757]: 3 500 F CFA
                    - generic [ref=f5e758]: Plus que 3 portions
            - listitem [ref=f5e759]:
              - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou 8150f2, Dakar 4 500 F CFA" [ref=f5e760] [cursor=pointer]':
                - /url: /restaurants/f86927b9-4622-4cd1-8009-9cf60433957a/menu?plat=d3cbdce7-aaa6-4aa3-bbac-fd92544ac0e9
                - generic [aria-hidden] [ref=f5e763]: Aujourd’hui
                - generic [ref=f5e764]:
                  - generic [ref=f5e765]: "Plat du jour :"
                  - generic [ref=f5e766]: Thiéboudienne du jour
                  - generic [ref=f5e767]: Chez Fatou 8150f2, Dakar
                  - generic [ref=f5e768]: 4 500 F CFA
        - region [ref=f5e770]:
          - generic [ref=f5e771]:
            - generic [ref=f5e772]:
              - heading "Près de chez vous" [level=2] [ref=f5e773]
              - paragraph [ref=f5e774]: Les prochains événements dans votre ville.
            - generic [ref=f5e775]:
              - generic [ref=f5e776]: Votre ville
              - combobox "Votre ville" [ref=f5e779] [cursor=pointer]:
                - option "Choisir une ville" [disabled] [selected]
                - option "Dakar"
                - option "Foundiougne"
                - option "Gorée"
                - option "Kaolack"
                - option "Mbour"
                - option "Saint-Louis"
                - option "Saly"
                - option "Ziguinchor"
          - generic [ref=f5e780]:
            - heading "Choisissez votre ville" [level=3] [ref=f5e785]
            - paragraph [ref=f5e786]: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
        - region [ref=f5e787]:
          - generic [ref=f5e788]:
            - generic [ref=f5e789]:
              - heading "Partout au Sénégal" [level=2] [ref=f5e790]
              - paragraph [ref=f5e791]: Les événements à venir, sur la carte du Sénégal.
            - link "Ouvrir la carte" [ref=f5e792] [cursor=pointer]:
              - /url: /explore?vue=carte
        - region [ref=f5e798]:
          - heading "Comment ça marche" [level=2] [ref=f5e799]
          - list [ref=f5e800]:
            - listitem [ref=f5e801]:
              - generic [ref=f5e806]: "1"
              - generic [ref=f5e807]:
                - paragraph [ref=f5e808]:
                  - generic [ref=f5e809]: "Étape 1 :"
                  - text: Choisissez
                - paragraph [ref=f5e810]: Trouvez votre sortie, puis choisissez une catégorie et le nombre de billets.
            - listitem [ref=f5e811]:
              - generic [ref=f5e815]: "2"
              - generic [ref=f5e816]:
                - paragraph [ref=f5e817]:
                  - generic [ref=f5e818]: "Étape 2 :"
                  - text: Payez par Wave ou Orange Money
                - paragraph [ref=f5e819]: Depuis votre téléphone, sans carte bancaire.
            - listitem [ref=f5e820]:
              - generic [ref=f5e828]: "3"
              - generic [ref=f5e829]:
                - paragraph [ref=f5e830]:
                  - generic [ref=f5e831]: "Étape 3 :"
                  - text: Présentez votre QR
                - paragraph [ref=f5e832]: "Votre billet est dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas."
          - link "Explorer les sorties" [ref=f5e833] [cursor=pointer]:
            - /url: /explore
        - region [ref=f5e838]:
          - generic [ref=f5e845]:
            - heading "Invitez vos proches" [level=2] [ref=f5e846]
            - paragraph [ref=f5e847]:
              - text: "Partagez votre lien : vous recevez"
              - strong [ref=f5e848]: 5 %
              - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
              - strong [ref=f5e849]: 12 mois
              - text: ", et"
              - strong [ref=f5e850]: 2 %
              - text: sur ceux des personnes qu’ils invitent.
          - link "Obtenir mon lien" [ref=f5e851] [cursor=pointer]:
            - /url: /wallet
        - region [ref=f5e856]:
          - generic [ref=f5e858]:
            - paragraph [ref=f5e859]: Organisateurs
            - heading "Vous organisez un événement ?" [level=2] [ref=f5e860]
            - paragraph [ref=f5e861]: Vendez vos billets avec Event Village.
            - list [ref=f5e862]:
              - listitem [ref=f5e863]:
                - generic [ref=f5e867]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
              - listitem [ref=f5e868]:
                - generic [ref=f5e872]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
              - listitem [ref=f5e873]:
                - generic [ref=f5e877]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
            - link "Vendre mes billets" [ref=f5e879] [cursor=pointer]:
              - /url: /partner/register
  - contentinfo [ref=f5e885]:
    - heading "Pied de page" [level=2] [ref=f5e886]
    - generic [ref=f5e887]:
      - generic [ref=f5e888]:
        - paragraph [ref=f5e889]: Event Village
        - paragraph [ref=f5e890]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e891]:
        - paragraph [ref=f5e892]: Sortir
        - list [ref=f5e893]:
          - listitem [ref=f5e894]:
            - link "Explorer les événements" [ref=f5e895] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e896]:
            - link "Aujourd’hui" [ref=f5e897] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e898]:
            - link "Ce week-end" [ref=f5e899] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e900]:
            - link "Événements gratuits" [ref=f5e901] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e902]:
        - paragraph [ref=f5e903]: Services
        - list [ref=f5e904]:
          - listitem [ref=f5e905]:
            - link "Billetterie" [ref=f5e906] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e907]:
            - link "Salles de fête" [ref=f5e908] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e909]:
            - link "Restaurants et tables" [ref=f5e910] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e911]:
        - paragraph [ref=f5e912]: Mon compte
        - list [ref=f5e913]:
          - listitem [ref=f5e914]:
            - link "Mes billets" [ref=f5e915] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e916]:
            - link "Mes commandes" [ref=f5e917] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e918]:
            - link "Notifications" [ref=f5e919] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e920]:
            - link "Mon profil" [ref=f5e921] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e922]:
        - paragraph [ref=f5e923]: Professionnels
        - list [ref=f5e924]:
          - listitem [ref=f5e925]:
            - link "Vendre mes billets" [ref=f5e926] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e927]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e928] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e929]:
        - paragraph [ref=f5e930]: Event Village
        - list [ref=f5e931]:
          - listitem [ref=f5e932]:
            - link "Aide et contact" [ref=f5e933] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e934]:
            - link "Conditions générales" [ref=f5e935] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e936]:
            - link "Confidentialité" [ref=f5e937] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e938]:
            - link "Mentions légales" [ref=f5e939] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e940]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e941]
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
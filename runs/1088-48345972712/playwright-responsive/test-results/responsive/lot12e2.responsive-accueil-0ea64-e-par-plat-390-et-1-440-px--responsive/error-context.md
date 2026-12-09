# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e2.responsive.spec.ts >> accueil · pastille « plats du jour », ondes finies, rangée, filtre au toucher, plat mis en avant, recherche par plat (390 et 1 440 px)
- Location: e2e/lot12e2.responsive.spec.ts:99:5

# Error details

```
Error: ondes à l’apparition

expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - button "Ouvrir le menu" [ref=e6] [cursor=pointer]
          - link "Event Village, accueil" [ref=e10] [cursor=pointer]:
            - /url: /
        - generic [ref=e13]:
          - button "Notifications" [ref=e15] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e20] [cursor=pointer]':
            - generic [ref=e21]: "Mode d'affichage :"
            - generic [ref=e22]: passer en mode sombre
          - link "Se connecter" [ref=e28] [cursor=pointer]:
            - /url: /login
      - main [ref=e32]:
        - generic [ref=e34]:
          - generic [ref=e35]:
            - region [ref=e36]:
              - heading "Sorties à ne pas manquer" [level=2] [ref=e37]
              - article "1 sur 5" [ref=e39]:
                - generic [ref=e41]:
                  - paragraph [ref=e42]: mer. 9 déc. · 17:00
                  - heading [level=3] [ref=e43]:
                    - link "Nuit du Sabar — édition d’automne" [ref=e44] [cursor=pointer]:
                      - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                  - paragraph [ref=e45]: Dakar · Esplanade de la Corniche Ouest
                  - generic [ref=e47]:
                    - generic [ref=e48]: Dès
                    - generic [ref=e49]: 5 000 F CFA
              - group "Choisir une sortie" [ref=e51]:
                - 'button "Sortie 1 sur 5 : Nuit du Sabar — édition d’automne" [ref=e52] [cursor=pointer]'
                - 'button "Sortie 2 sur 5 : Nuit des tables c49052" [ref=e55] [cursor=pointer]'
                - 'button "Sortie 3 sur 5 : Concert des Lumières de Gorée" [ref=e57] [cursor=pointer]'
                - 'button "Sortie 4 sur 5 : Combat de la barre B 075787" [ref=e59] [cursor=pointer]'
                - 'button "Sortie 5 sur 5 : Combat de la barre A 075787" [ref=e61] [cursor=pointer]'
            - region [ref=e63]:
              - heading "Vos prochaines sorties au Sénégal" [level=1] [ref=e64]
              - paragraph [ref=e65]: "Concerts, festivals, soirées et sorties en famille : choisissez votre place, payez avec Wave ou Orange Money et entrez avec le billet de votre téléphone."
              - search [ref=e66]:
                - generic [ref=e67]: Rechercher un événement ou un plat
                - searchbox "Rechercher un événement ou un plat" [ref=e69]
                - button "Rechercher" [ref=e70] [cursor=pointer]
            - generic [ref=e71]:
              - navigation "Services" [ref=e72]:
                - list [ref=e73]:
                  - listitem [ref=e74]:
                    - link "Événements" [ref=e75] [cursor=pointer]:
                      - /url: /explore
                  - listitem [ref=e81]:
                    - link "Restaurants, 3 plats du jour aujourd’hui" [ref=e82] [cursor=pointer]:
                      - /url: /tables?plats=1
                      - generic [aria-hidden]: 3 plats du jour
                      - generic [ref=e89]: Restaurants
                  - listitem [ref=e91]:
                    - link "Salles de fête" [ref=e92] [cursor=pointer]:
                      - /url: /halls
              - navigation [ref=e102]:
                - heading "Quand sortez-vous ?" [level=2] [ref=e103]
                - list [ref=e104]:
                  - listitem [ref=e105]:
                    - link "Ce soir 5 sorties" [ref=e106] [cursor=pointer]:
                      - /url: /explore?quand=soir
                      - generic [ref=e107]:
                        - generic [ref=e108]: Ce soir
                        - generic [ref=e112]: 5 sorties
                  - listitem [ref=e113]:
                    - link "Ce week-end Vendredi à dimanche" [ref=e114] [cursor=pointer]:
                      - /url: /explore?quand=weekend
                      - generic [ref=e115]:
                        - generic [ref=e116]: Ce week-end
                        - generic [ref=e121]: Vendredi à dimanche
            - region [ref=e122]:
              - heading "Acheter en confiance" [level=2] [ref=e123]
              - list [ref=e124]:
                - listitem [ref=e125]:
                  - generic [ref=e126]: Wave et Orange Money
                - listitem [ref=e132]:
                  - generic [ref=e133]: Confirmation par SMS
                - listitem [ref=e139]:
                  - generic [ref=e140]: Remboursé si annulé
                - listitem [ref=e147]:
                  - link "Aide et contact" [ref=e148] [cursor=pointer]:
                    - /url: /aide
          - region [ref=e159]:
            - generic [ref=e161]:
              - heading "En ce moment" [level=2] [ref=e162]
              - paragraph [ref=e163]: Ces événements ont déjà commencé.
            - list [ref=e164]:
              - listitem [ref=e165]:
                - article [ref=e166]:
                  - generic [ref=e167]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 5d02cb6b" [ref=e168] [cursor=pointer]'
                  - generic [ref=e171]:
                    - paragraph [ref=e172]: Concerts & Musique
                    - heading [level=3] [ref=e173]:
                      - link "Soirée en cours 5d02cb6b" [ref=e174] [cursor=pointer]:
                        - /url: /events/38814ba3-4875-4d2d-9e33-2f6d5f37a4c4
                    - paragraph [ref=e175]:
                      - generic [ref=e178]: mer. 9 déc. · 15:58
                    - paragraph [ref=e179]:
                      - generic [ref=e183]: Dakar · Esplanade de test
                    - paragraph [ref=e184]:
                      - generic [ref=e185]:
                        - generic [ref=e186]: Dès
                        - generic [ref=e187]: 5 000 F CFA
              - listitem [ref=e188]:
                - article [ref=e189]:
                  - generic [ref=e190]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 73612790" [ref=e191] [cursor=pointer]'
                  - generic [ref=e194]:
                    - paragraph [ref=e195]: Concerts & Musique
                    - heading [level=3] [ref=e196]:
                      - link "Soirée en cours 73612790" [ref=e197] [cursor=pointer]:
                        - /url: /events/6ff7531b-f78c-44b6-a0c3-986457fca1c0
                    - paragraph [ref=e198]:
                      - generic [ref=e201]: mer. 9 déc. · 15:58
                    - paragraph [ref=e202]:
                      - generic [ref=e206]: Dakar · Esplanade de test
                    - paragraph [ref=e207]:
                      - generic [ref=e208]:
                        - generic [ref=e209]: Dès
                        - generic [ref=e210]: 5 000 F CFA
              - listitem [ref=e211]:
                - article [ref=e212]:
                  - generic [ref=e213]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 39478dec" [ref=e214] [cursor=pointer]'
                  - generic [ref=e217]:
                    - paragraph [ref=e218]: Concerts & Musique
                    - heading [level=3] [ref=e219]:
                      - link "Soirée en cours 39478dec" [ref=e220] [cursor=pointer]:
                        - /url: /events/ef37ff6a-f6fb-4b85-8406-d758033c82d5
                    - paragraph [ref=e221]:
                      - generic [ref=e224]: mer. 9 déc. · 15:58
                    - paragraph [ref=e225]:
                      - generic [ref=e229]: Dakar · Esplanade de test
                    - paragraph [ref=e230]:
                      - generic [ref=e231]:
                        - generic [ref=e232]: Dès
                        - generic [ref=e233]: 5 000 F CFA
          - region [ref=e234]:
            - generic [ref=e235]:
              - generic [ref=e236]:
                - heading "Populaires" [level=2] [ref=e237]
                - paragraph [ref=e238]: Les événements les plus demandés des 7 derniers jours.
              - link "Tout voir" [ref=e239] [cursor=pointer]:
                - /url: /explore
            - list [ref=e242]:
              - listitem [ref=e243]:
                - article [ref=e244]:
                  - generic [ref=e245]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e246] [cursor=pointer]'
                  - generic [ref=e249]:
                    - paragraph [ref=e250]: Concerts & Musique
                    - heading [level=3] [ref=e251]:
                      - link "Nuit du Sabar — édition d’automne" [ref=e252] [cursor=pointer]:
                        - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                    - paragraph [ref=e253]:
                      - generic [ref=e256]: mer. 9 déc. · 17:00
                    - paragraph [ref=e257]:
                      - generic [ref=e261]: Dakar · Esplanade de la Corniche Ouest
                    - paragraph [ref=e262]:
                      - generic [ref=e263]:
                        - generic [ref=e264]: Dès
                        - generic [ref=e265]: 5 000 F CFA
              - listitem [ref=e266]:
                - article [ref=e267]:
                  - generic [ref=e268]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée des tables 57ec1e" [ref=e269] [cursor=pointer]'
                  - generic [ref=e272]:
                    - paragraph [ref=e273]: Concerts & Musique
                    - heading [level=3] [ref=e274]:
                      - link "Soirée des tables 57ec1e" [ref=e275] [cursor=pointer]:
                        - /url: /events/a49ce773-08f0-4cd1-9529-8dd3d827814d
                    - paragraph [ref=e276]:
                      - generic [ref=e279]: jeu. 10 déc. · 18:22
                    - paragraph [ref=e280]:
                      - generic [ref=e284]: Dakar · Terrasse des Almadies
                    - paragraph [ref=e285]:
                      - generic [ref=e286]:
                        - generic [ref=e287]: Dès
                        - generic [ref=e288]: 5 000 F CFA
              - listitem [ref=e289]:
                - article [ref=e290]:
                  - generic [ref=e291]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=e292] [cursor=pointer]'
                  - generic [ref=e295]:
                    - paragraph [ref=e296]: Festivals
                    - heading [level=3] [ref=e297]:
                      - link "Festival Jazz sur le Fleuve" [ref=e298] [cursor=pointer]:
                        - /url: /events/b3f5c4be-9971-44fb-bd7f-efeb35c916a8
                    - paragraph [ref=e299]:
                      - generic [ref=e302]: lun. 21 déc. · 18:00
                    - paragraph [ref=e303]:
                      - generic [ref=e307]: Saint-Louis · Quai des Pêcheurs
                    - paragraph [ref=e308]:
                      - generic [ref=e309]:
                        - generic [ref=e310]: Dès
                        - generic [ref=e311]: 7 500 F CFA
              - listitem [ref=e312]:
                - article [ref=e313]:
                  - generic [ref=e314]:
                    - generic: En cours
                    - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=e315] [cursor=pointer]'
                  - generic [ref=e318]:
                    - paragraph [ref=e319]: Gastronomie & Tables
                    - heading [level=3] [ref=e320]:
                      - link "Marché gourmand de la Petite-Côte" [ref=e321] [cursor=pointer]:
                        - /url: /events/0f28d948-820f-4e37-9e28-35a93f251a33
                    - paragraph [ref=e322]:
                      - generic [ref=e325]: lun. 14 déc. · 10:00
                    - paragraph [ref=e326]:
                      - generic [ref=e330]: Mbour · Place du Marché Central
                    - paragraph [ref=e331]:
                      - generic [ref=e332]:
                        - generic [ref=e333]: Dès
                        - generic [ref=e334]: 1 000 F CFA
              - listitem [ref=e335]:
                - article [ref=e336]:
                  - generic [ref=e337]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=e338] [cursor=pointer]'
                  - generic [ref=e341]:
                    - paragraph [ref=e342]: Concerts & Musique
                    - heading [level=3] [ref=e343]:
                      - link "Nuit du slam de Kaolack" [ref=e344] [cursor=pointer]:
                        - /url: /events/52230c31-a24d-4bca-a571-1b06ed26326c
                    - paragraph [ref=e345]:
                      - generic [ref=e348]: jeu. 10 déc. · 21:00
                    - paragraph [ref=e349]:
                      - generic [ref=e353]: Kaolack · Centre culturel régional
                    - generic [ref=e354]: Dernières places
                    - paragraph [ref=e357]:
                      - generic [ref=e358]:
                        - generic [ref=e359]: Dès
                        - generic [ref=e360]: 3 000 F CFA
              - listitem [ref=e361]:
                - article [ref=e362]:
                  - generic [ref=e363]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit des tables c49052" [ref=e364] [cursor=pointer]'
                  - generic [ref=e367]:
                    - paragraph [ref=e368]: Concerts & Musique
                    - heading [level=3] [ref=e369]:
                      - link "Nuit des tables c49052" [ref=e370] [cursor=pointer]:
                        - /url: /events/a9eae6e1-7864-483f-a57f-fff580b55c31
                    - paragraph [ref=e371]:
                      - generic [ref=e374]: mer. 9 déc. · 17:22
                    - paragraph [ref=e375]:
                      - generic [ref=e379]: Dakar · Terrasse de la Corniche
                    - paragraph [ref=e380]:
                      - generic [ref=e381]:
                        - generic [ref=e382]: Dès
                        - generic [ref=e383]: 5 000 F CFA
              - listitem [ref=e384]:
                - article [ref=e385]:
                  - generic [ref=e386]:
                    - generic: En cours
                    - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=e387] [cursor=pointer]'
                  - generic [ref=e390]:
                    - paragraph [ref=e391]: Salles & Réceptions
                    - heading [level=3] [ref=e392]:
                      - link "Gala des entrepreneurs du Saloum" [ref=e393] [cursor=pointer]:
                        - /url: /events/f5e2f1d5-0cb9-4832-bbe0-7ff9867df221
                    - paragraph [ref=e394]:
                      - generic [ref=e397]: mer. 30 déc. · 19:30
                    - paragraph [ref=e398]:
                      - generic [ref=e402]: Kaolack · Salle des Palétuviers
                    - paragraph [ref=e403]:
                      - generic [ref=e404]:
                        - generic [ref=e405]: Dès
                        - generic [ref=e406]: 10 000 F CFA
              - listitem [ref=e407]:
                - article [ref=e408]:
                  - generic [ref=e409]:
                    - generic: En cours
                    - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e410] [cursor=pointer]'
                  - generic [ref=e413]:
                    - paragraph [ref=e414]: Concerts & Musique
                    - heading [level=3] [ref=e415]:
                      - link "Concert des Lumières de Gorée" [ref=e416] [cursor=pointer]:
                        - /url: /events/dc881122-d316-45a8-b1dc-c830add7466f
                    - paragraph [ref=e417]:
                      - generic [ref=e420]: jeu. 10 déc. · 12:15
                    - paragraph [ref=e421]:
                      - generic [ref=e425]: Gorée · Place du Gouvernement
                    - paragraph [ref=e426]:
                      - generic [ref=e427]:
                        - generic [ref=e428]: Dès
                        - generic [ref=e429]: 6 000 F CFA
              - listitem [ref=e430]:
                - article [ref=e431]:
                  - generic [ref=e432]:
                    - generic: En cours
                    - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=e433] [cursor=pointer]'
                  - generic [ref=e436]:
                    - paragraph [ref=e437]: Salles & Réceptions
                    - heading [level=3] [ref=e438]:
                      - link "Dîner-spectacle au bord du Saloum" [ref=e439] [cursor=pointer]:
                        - /url: /events/504c1808-2327-4bf1-9adb-963935f2fc34
                    - paragraph [ref=e440]:
                      - generic [ref=e443]: jeu. 17 déc. · 20:00
                    - paragraph [ref=e444]:
                      - generic [ref=e448]: Foundiougne · Terrasse des Pirogues
                    - paragraph [ref=e449]:
                      - generic [ref=e450]:
                        - generic [ref=e451]: Dès
                        - generic [ref=e452]: 25 000 F CFA
              - listitem [ref=e453]:
                - article [ref=e454]:
                  - generic [ref=e455]:
                    - generic: En cours
                    - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=e456] [cursor=pointer]'
                  - generic [ref=e459]:
                    - paragraph [ref=e460]: Festivals
                    - heading [level=3] [ref=e461]:
                      - link "Carnaval des enfants de Saly" [ref=e462] [cursor=pointer]:
                        - /url: /events/f2b73198-ad5f-4d14-951f-6294407d3c6f
                    - paragraph [ref=e463]:
                      - generic [ref=e466]: ven. 8 janv. · 15:00
                    - paragraph [ref=e467]:
                      - generic [ref=e471]: Saly · Promenade des Filaos
                    - paragraph [ref=e472]:
                      - generic [ref=e473]:
                        - generic [ref=e474]: Dès
                        - generic [ref=e475]: 2 000 F CFA
          - region [ref=e476]:
            - generic [ref=e477]:
              - generic [ref=e478]:
                - heading "Plats du jour" [level=2] [ref=e479]
                - paragraph [ref=e480]: Cuisinés aujourd’hui, tant qu’il en reste.
              - link "Tout voir" [ref=e481] [cursor=pointer]:
                - /url: /tables?plats=1
            - list [ref=e484]:
              - listitem [ref=e485]:
                - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou c7cc5e, Dakar 4 500 F CFA" [ref=e486] [cursor=pointer]':
                  - /url: /restaurants/cfee187f-5f1a-42d3-a34a-66065fa181cd/menu?plat=0feab535-e37f-403a-8666-6b449fddf50e
                  - generic [aria-hidden] [ref=e488]: Aujourd’hui
                  - generic [ref=e489]:
                    - generic [ref=e490]: "Plat du jour :"
                    - generic [ref=e491]: Thiéboudienne du jour
                    - generic [ref=e492]: Chez Fatou c7cc5e, Dakar
                    - generic [ref=e493]: 4 500 F CFA
              - listitem [ref=e495]:
                - 'link "Plat du jour : Yassa du jour 01015E Le Jardin 01015E, Dakar 3 500 F CFA Plus que 3 portions" [ref=e496] [cursor=pointer]':
                  - /url: /restaurants/7e7e0d4c-3b19-4278-901c-3d231d1fbc93/menu?plat=d9ec3d73-7f9a-43f1-9124-d5a5b0094cde
                  - generic [aria-hidden] [ref=e498]: Aujourd’hui
                  - generic [ref=e499]:
                    - generic [ref=e500]: "Plat du jour :"
                    - generic [ref=e501]: Yassa du jour 01015E
                    - generic [ref=e502]: Le Jardin 01015E, Dakar
                    - generic [ref=e503]:
                      - generic [ref=e504]: 3 500 F CFA
                      - generic [ref=e505]: Plus que 3 portions
              - listitem [ref=e506]:
                - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou 31a55e, Dakar 4 500 F CFA" [ref=e507] [cursor=pointer]':
                  - /url: /restaurants/0f7a9868-e6c8-400f-bcc3-bd575d2c5548/menu?plat=abaa4aeb-9c5f-4c24-90c1-b8afff2202f6
                  - generic [aria-hidden] [ref=e510]: Aujourd’hui
                  - generic [ref=e511]:
                    - generic [ref=e512]: "Plat du jour :"
                    - generic [ref=e513]: Thiéboudienne du jour
                    - generic [ref=e514]: Chez Fatou 31a55e, Dakar
                    - generic [ref=e515]: 4 500 F CFA
          - region [ref=e517]:
            - generic [ref=e518]:
              - generic [ref=e519]:
                - heading "Cette semaine" [level=2] [ref=e520]
                - paragraph [ref=e521]: Aujourd’hui et les six prochains jours.
              - link "Tout voir (18)" [ref=e522] [cursor=pointer]:
                - /url: /explore?quand=semaine
            - list [ref=e525]:
              - listitem [ref=e526]:
                - article [ref=e527]:
                  - generic [ref=e528]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 5d02cb6b" [ref=e529] [cursor=pointer]'
                  - generic [ref=e532]:
                    - paragraph [ref=e533]: Concerts & Musique
                    - heading [level=3] [ref=e534]:
                      - link "Soirée en cours 5d02cb6b" [ref=e535] [cursor=pointer]:
                        - /url: /events/38814ba3-4875-4d2d-9e33-2f6d5f37a4c4
                    - paragraph [ref=e536]:
                      - generic [ref=e539]: mer. 9 déc. · 15:58
                    - paragraph [ref=e540]:
                      - generic [ref=e544]: Dakar · Esplanade de test
                    - paragraph [ref=e545]:
                      - generic [ref=e546]:
                        - generic [ref=e547]: Dès
                        - generic [ref=e548]: 5 000 F CFA
              - listitem [ref=e549]:
                - article [ref=e550]:
                  - generic [ref=e551]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 73612790" [ref=e552] [cursor=pointer]'
                  - generic [ref=e555]:
                    - paragraph [ref=e556]: Concerts & Musique
                    - heading [level=3] [ref=e557]:
                      - link "Soirée en cours 73612790" [ref=e558] [cursor=pointer]:
                        - /url: /events/6ff7531b-f78c-44b6-a0c3-986457fca1c0
                    - paragraph [ref=e559]:
                      - generic [ref=e562]: mer. 9 déc. · 15:58
                    - paragraph [ref=e563]:
                      - generic [ref=e567]: Dakar · Esplanade de test
                    - paragraph [ref=e568]:
                      - generic [ref=e569]:
                        - generic [ref=e570]: Dès
                        - generic [ref=e571]: 5 000 F CFA
              - listitem [ref=e572]:
                - article [ref=e573]:
                  - generic [ref=e574]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 39478dec" [ref=e575] [cursor=pointer]'
                  - generic [ref=e578]:
                    - paragraph [ref=e579]: Concerts & Musique
                    - heading [level=3] [ref=e580]:
                      - link "Soirée en cours 39478dec" [ref=e581] [cursor=pointer]:
                        - /url: /events/ef37ff6a-f6fb-4b85-8406-d758033c82d5
                    - paragraph [ref=e582]:
                      - generic [ref=e585]: mer. 9 déc. · 15:58
                    - paragraph [ref=e586]:
                      - generic [ref=e590]: Dakar · Esplanade de test
                    - paragraph [ref=e591]:
                      - generic [ref=e592]:
                        - generic [ref=e593]: Dès
                        - generic [ref=e594]: 5 000 F CFA
              - listitem [ref=e595]:
                - article [ref=e596]:
                  - generic [ref=e597]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e598] [cursor=pointer]'
                  - generic [ref=e601]:
                    - paragraph [ref=e602]: Concerts & Musique
                    - heading [level=3] [ref=e603]:
                      - link "Nuit du Sabar — édition d’automne" [ref=e604] [cursor=pointer]:
                        - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                    - paragraph [ref=e605]:
                      - generic [ref=e608]: mer. 9 déc. · 17:00
                    - paragraph [ref=e609]:
                      - generic [ref=e613]: Dakar · Esplanade de la Corniche Ouest
                    - paragraph [ref=e614]:
                      - generic [ref=e615]:
                        - generic [ref=e616]: Dès
                        - generic [ref=e617]: 5 000 F CFA
              - listitem [ref=e618]:
                - article [ref=e619]:
                  - generic [ref=e620]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit des tables c49052" [ref=e621] [cursor=pointer]'
                  - generic [ref=e624]:
                    - paragraph [ref=e625]: Concerts & Musique
                    - heading [level=3] [ref=e626]:
                      - link "Nuit des tables c49052" [ref=e627] [cursor=pointer]:
                        - /url: /events/a9eae6e1-7864-483f-a57f-fff580b55c31
                    - paragraph [ref=e628]:
                      - generic [ref=e631]: mer. 9 déc. · 17:22
                    - paragraph [ref=e632]:
                      - generic [ref=e636]: Dakar · Terrasse de la Corniche
                    - paragraph [ref=e637]:
                      - generic [ref=e638]:
                        - generic [ref=e639]: Dès
                        - generic [ref=e640]: 5 000 F CFA
              - listitem [ref=e641]:
                - article [ref=e642]:
                  - generic [ref=e643]:
                    - generic: En cours
                    - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e644] [cursor=pointer]'
                  - generic [ref=e647]:
                    - paragraph [ref=e648]: Concerts & Musique
                    - heading [level=3] [ref=e649]:
                      - link "Concert des Lumières de Gorée" [ref=e650] [cursor=pointer]:
                        - /url: /events/dc881122-d316-45a8-b1dc-c830add7466f
                    - paragraph [ref=e651]:
                      - generic [ref=e654]: jeu. 10 déc. · 12:15
                    - paragraph [ref=e655]:
                      - generic [ref=e659]: Gorée · Place du Gouvernement
                    - paragraph [ref=e660]:
                      - generic [ref=e661]:
                        - generic [ref=e662]: Dès
                        - generic [ref=e663]: 6 000 F CFA
          - region [ref=e664]:
            - generic [ref=e665]:
              - heading "Par catégorie" [level=2] [ref=e666]
              - list [ref=e667]:
                - listitem [ref=e668]:
                  - link "Concerts & Musique 21" [ref=e669] [cursor=pointer]:
                    - /url: /explore?categorie=CONCERT
                    - text: Concerts & Musique
                    - generic [ref=e670]: "21"
                - listitem [ref=e671]:
                  - link "Festivals 3" [ref=e672] [cursor=pointer]:
                    - /url: /explore?categorie=FESTIVAL
                    - text: Festivals
                    - generic [ref=e673]: "3"
                - listitem [ref=e674]:
                  - link "Gastronomie & Tables 1" [ref=e675] [cursor=pointer]:
                    - /url: /explore?categorie=FOOD
                    - text: Gastronomie & Tables
                    - generic [ref=e676]: "1"
                - listitem [ref=e677]:
                  - link "Salles & Réceptions 2" [ref=e678] [cursor=pointer]:
                    - /url: /explore?categorie=SALLE
                    - text: Salles & Réceptions
                    - generic [ref=e679]: "2"
            - generic [ref=e680]:
              - generic [ref=e681]:
                - heading "Concerts & Musique" [level=3] [ref=e682]
                - 'link "Tout voir : Concerts & Musique" [ref=e683] [cursor=pointer]':
                  - /url: /explore?categorie=CONCERT
                  - text: Tout voir
              - list [ref=e686]:
                - listitem [ref=e687]:
                  - article [ref=e688]:
                    - generic [ref=e689]:
                      - generic: En cours
                      - 'button "Mettre en favori : Soirée en cours 5d02cb6b" [ref=e690] [cursor=pointer]'
                    - generic [ref=e693]:
                      - paragraph [ref=e694]: Concerts & Musique
                      - heading [level=3] [ref=e695]:
                        - link "Soirée en cours 5d02cb6b" [ref=e696] [cursor=pointer]:
                          - /url: /events/38814ba3-4875-4d2d-9e33-2f6d5f37a4c4
                      - paragraph [ref=e697]:
                        - generic [ref=e700]: mer. 9 déc. · 15:58
                      - paragraph [ref=e701]:
                        - generic [ref=e705]: Dakar · Esplanade de test
                      - paragraph [ref=e706]:
                        - generic [ref=e707]:
                          - generic [ref=e708]: Dès
                          - generic [ref=e709]: 5 000 F CFA
                - listitem [ref=e710]:
                  - article [ref=e711]:
                    - generic [ref=e712]:
                      - generic: En cours
                      - 'button "Mettre en favori : Soirée en cours 73612790" [ref=e713] [cursor=pointer]'
                    - generic [ref=e716]:
                      - paragraph [ref=e717]: Concerts & Musique
                      - heading [level=3] [ref=e718]:
                        - link "Soirée en cours 73612790" [ref=e719] [cursor=pointer]:
                          - /url: /events/6ff7531b-f78c-44b6-a0c3-986457fca1c0
                      - paragraph [ref=e720]:
                        - generic [ref=e723]: mer. 9 déc. · 15:58
                      - paragraph [ref=e724]:
                        - generic [ref=e728]: Dakar · Esplanade de test
                      - paragraph [ref=e729]:
                        - generic [ref=e730]:
                          - generic [ref=e731]: Dès
                          - generic [ref=e732]: 5 000 F CFA
                - listitem [ref=e733]:
                  - article [ref=e734]:
                    - generic [ref=e735]:
                      - generic: En cours
                      - 'button "Mettre en favori : Soirée en cours 39478dec" [ref=e736] [cursor=pointer]'
                    - generic [ref=e739]:
                      - paragraph [ref=e740]: Concerts & Musique
                      - heading [level=3] [ref=e741]:
                        - link "Soirée en cours 39478dec" [ref=e742] [cursor=pointer]:
                          - /url: /events/ef37ff6a-f6fb-4b85-8406-d758033c82d5
                      - paragraph [ref=e743]:
                        - generic [ref=e746]: mer. 9 déc. · 15:58
                      - paragraph [ref=e747]:
                        - generic [ref=e751]: Dakar · Esplanade de test
                      - paragraph [ref=e752]:
                        - generic [ref=e753]:
                          - generic [ref=e754]: Dès
                          - generic [ref=e755]: 5 000 F CFA
                - listitem [ref=e756]:
                  - article [ref=e757]:
                    - generic [ref=e758]:
                      - generic: En cours
                      - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e759] [cursor=pointer]'
                    - generic [ref=e762]:
                      - paragraph [ref=e763]: Concerts & Musique
                      - heading [level=3] [ref=e764]:
                        - link "Nuit du Sabar — édition d’automne" [ref=e765] [cursor=pointer]:
                          - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                      - paragraph [ref=e766]:
                        - generic [ref=e769]: mer. 9 déc. · 17:00
                      - paragraph [ref=e770]:
                        - generic [ref=e774]: Dakar · Esplanade de la Corniche Ouest
                      - paragraph [ref=e775]:
                        - generic [ref=e776]:
                          - generic [ref=e777]: Dès
                          - generic [ref=e778]: 5 000 F CFA
            - generic [ref=e779]:
              - generic [ref=e780]:
                - heading "Festivals" [level=3] [ref=e781]
                - 'link "Tout voir : Festivals" [ref=e782] [cursor=pointer]':
                  - /url: /explore?categorie=FESTIVAL
                  - text: Tout voir
              - list [ref=e785]:
                - listitem [ref=e786]:
                  - article [ref=e787]:
                    - generic [ref=e788]:
                      - generic: En cours
                      - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=e789] [cursor=pointer]'
                    - generic [ref=e792]:
                      - paragraph [ref=e793]: Festivals
                      - heading [level=3] [ref=e794]:
                        - link "Festival Jazz sur le Fleuve" [ref=e795] [cursor=pointer]:
                          - /url: /events/b3f5c4be-9971-44fb-bd7f-efeb35c916a8
                      - paragraph [ref=e796]:
                        - generic [ref=e799]: lun. 21 déc. · 18:00
                      - paragraph [ref=e800]:
                        - generic [ref=e804]: Saint-Louis · Quai des Pêcheurs
                      - paragraph [ref=e805]:
                        - generic [ref=e806]:
                          - generic [ref=e807]: Dès
                          - generic [ref=e808]: 7 500 F CFA
                - listitem [ref=e809]:
                  - article [ref=e810]:
                    - generic [ref=e811]:
                      - generic: En cours
                      - 'button "Mettre en favori : Festival des rythmes de Casamance" [ref=e812] [cursor=pointer]'
                    - generic [ref=e815]:
                      - paragraph [ref=e816]: Festivals
                      - heading [level=3] [ref=e817]:
                        - link "Festival des rythmes de Casamance" [ref=e818] [cursor=pointer]:
                          - /url: /events/26c78ec8-04ab-42ba-b8c6-8fdde6cb6ced
                      - paragraph [ref=e819]:
                        - generic [ref=e822]: lun. 4 janv. · 17:00
                      - paragraph [ref=e823]:
                        - generic [ref=e827]: Ziguinchor · Esplanade du Port
                      - paragraph [ref=e828]:
                        - generic [ref=e829]:
                          - generic [ref=e830]: Dès
                          - generic [ref=e831]: 5 000 F CFA
                - listitem [ref=e832]:
                  - article [ref=e833]:
                    - generic [ref=e834]:
                      - generic: En cours
                      - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=e835] [cursor=pointer]'
                    - generic [ref=e838]:
                      - paragraph [ref=e839]: Festivals
                      - heading [level=3] [ref=e840]:
                        - link "Carnaval des enfants de Saly" [ref=e841] [cursor=pointer]:
                          - /url: /events/f2b73198-ad5f-4d14-951f-6294407d3c6f
                      - paragraph [ref=e842]:
                        - generic [ref=e845]: ven. 8 janv. · 15:00
                      - paragraph [ref=e846]:
                        - generic [ref=e850]: Saly · Promenade des Filaos
                      - paragraph [ref=e851]:
                        - generic [ref=e852]:
                          - generic [ref=e853]: Dès
                          - generic [ref=e854]: 2 000 F CFA
            - generic [ref=e855]:
              - generic [ref=e856]:
                - heading "Gastronomie & Tables" [level=3] [ref=e857]
                - 'link "Tout voir : Gastronomie & Tables" [ref=e858] [cursor=pointer]':
                  - /url: /explore?categorie=FOOD
                  - text: Tout voir
              - list [ref=e861]:
                - listitem [ref=e862]:
                  - article [ref=e863]:
                    - generic [ref=e864]:
                      - generic: En cours
                      - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=e865] [cursor=pointer]'
                    - generic [ref=e868]:
                      - paragraph [ref=e869]: Gastronomie & Tables
                      - heading [level=3] [ref=e870]:
                        - link "Marché gourmand de la Petite-Côte" [ref=e871] [cursor=pointer]:
                          - /url: /events/0f28d948-820f-4e37-9e28-35a93f251a33
                      - paragraph [ref=e872]:
                        - generic [ref=e875]: lun. 14 déc. · 10:00
                      - paragraph [ref=e876]:
                        - generic [ref=e880]: Mbour · Place du Marché Central
                      - paragraph [ref=e881]:
                        - generic [ref=e882]:
                          - generic [ref=e883]: Dès
                          - generic [ref=e884]: 1 000 F CFA
            - generic [ref=e885]:
              - generic [ref=e886]:
                - heading "Salles & Réceptions" [level=3] [ref=e887]
                - 'link "Tout voir : Salles & Réceptions" [ref=e888] [cursor=pointer]':
                  - /url: /explore?categorie=SALLE
                  - text: Tout voir
              - list [ref=e891]:
                - listitem [ref=e892]:
                  - article [ref=e893]:
                    - generic [ref=e894]:
                      - generic: En cours
                      - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=e895] [cursor=pointer]'
                    - generic [ref=e898]:
                      - paragraph [ref=e899]: Salles & Réceptions
                      - heading [level=3] [ref=e900]:
                        - link "Dîner-spectacle au bord du Saloum" [ref=e901] [cursor=pointer]:
                          - /url: /events/504c1808-2327-4bf1-9adb-963935f2fc34
                      - paragraph [ref=e902]:
                        - generic [ref=e905]: jeu. 17 déc. · 20:00
                      - paragraph [ref=e906]:
                        - generic [ref=e910]: Foundiougne · Terrasse des Pirogues
                      - paragraph [ref=e911]:
                        - generic [ref=e912]:
                          - generic [ref=e913]: Dès
                          - generic [ref=e914]: 25 000 F CFA
                - listitem [ref=e915]:
                  - article [ref=e916]:
                    - generic [ref=e917]:
                      - generic: En cours
                      - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=e918] [cursor=pointer]'
                    - generic [ref=e921]:
                      - paragraph [ref=e922]: Salles & Réceptions
                      - heading [level=3] [ref=e923]:
                        - link "Gala des entrepreneurs du Saloum" [ref=e924] [cursor=pointer]:
                          - /url: /events/f5e2f1d5-0cb9-4832-bbe0-7ff9867df221
                      - paragraph [ref=e925]:
                        - generic [ref=e928]: mer. 30 déc. · 19:30
                      - paragraph [ref=e929]:
                        - generic [ref=e933]: Kaolack · Salle des Palétuviers
                      - paragraph [ref=e934]:
                        - generic [ref=e935]:
                          - generic [ref=e936]: Dès
                          - generic [ref=e937]: 10 000 F CFA
          - region [ref=e938]:
            - generic [ref=e939]:
              - generic [ref=e940]:
                - heading "Près de chez vous" [level=2] [ref=e941]
                - paragraph [ref=e942]: Les prochains événements dans votre ville.
              - generic [ref=e943]:
                - generic [ref=e944]: Votre ville
                - combobox "Votre ville" [ref=e947] [cursor=pointer]:
                  - option "Choisir une ville" [disabled] [selected]
                  - option "Dakar"
                  - option "Foundiougne"
                  - option "Gorée"
                  - option "Kaolack"
                  - option "Mbour"
                  - option "Saint-Louis"
                  - option "Saly"
                  - option "Ziguinchor"
            - generic [ref=e948]:
              - heading "Choisissez votre ville" [level=3] [ref=e953]
              - paragraph [ref=e954]: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
          - region [ref=e955]:
            - generic [ref=e956]:
              - generic [ref=e957]:
                - heading "Partout au Sénégal" [level=2] [ref=e958]
                - paragraph [ref=e959]: Les événements à venir, sur la carte du Sénégal.
              - link "Ouvrir la carte" [ref=e960] [cursor=pointer]:
                - /url: /explore?vue=carte
          - region [ref=e966]:
            - heading "Comment ça marche" [level=2] [ref=e967]
            - list [ref=e968]:
              - listitem [ref=e969]:
                - generic [aria-hidden] [ref=e970]: "1"
                - generic [ref=e971]:
                  - paragraph [ref=e972]:
                    - generic [ref=e973]: "Étape 1 :"
                    - text: Choisissez
                  - paragraph [ref=e974]: Trouvez votre sortie, puis le nombre et le type de places.
              - listitem [ref=e975]:
                - generic [aria-hidden] [ref=e976]: "2"
                - generic [ref=e977]:
                  - paragraph [ref=e978]:
                    - generic [ref=e979]: "Étape 2 :"
                    - text: Payez
                  - paragraph [ref=e980]: Avec Wave ou Orange Money, depuis votre téléphone.
              - listitem [ref=e981]:
                - generic [aria-hidden] [ref=e982]: "3"
                - generic [ref=e983]:
                  - paragraph [ref=e984]:
                    - generic [ref=e985]: "Étape 3 :"
                    - text: Entrez
                  - paragraph [ref=e986]: "Montrez votre billet dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas."
            - link "Explorer les sorties" [ref=e987] [cursor=pointer]:
              - /url: /explore
          - region [ref=e992]:
            - generic [ref=e999]:
              - heading "Invitez vos proches" [level=2] [ref=e1000]
              - paragraph [ref=e1001]:
                - text: "Partagez votre lien : vous recevez"
                - strong [ref=e1002]: 5 %
                - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
                - strong [ref=e1003]: 12 mois
                - text: ", et"
                - strong [ref=e1004]: 2 %
                - text: sur ceux des personnes qu’ils invitent.
            - link "Obtenir mon lien" [ref=e1005] [cursor=pointer]:
              - /url: /wallet
          - region [ref=e1010]:
            - generic [ref=e1011]:
              - paragraph [ref=e1012]: Organisateurs
              - heading "Vous organisez des événements ? Vendez vos billets avec Event Village." [level=2] [ref=e1013]
              - list [ref=e1014]:
                - listitem [ref=e1015]:
                  - generic [ref=e1019]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
                - listitem [ref=e1020]:
                  - generic [ref=e1024]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
                - listitem [ref=e1025]:
                  - generic [ref=e1029]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
              - link "Vendre mes billets" [ref=e1031] [cursor=pointer]:
                - /url: /partner/register
            - generic [ref=e1036]:
              - generic [ref=e1037]:
                - heading "Une salle pour votre fête ?" [level=2] [ref=e1043]
                - paragraph [ref=e1044]: "Mariages, baptêmes, anniversaires, séminaires : comparez les salles et réservez en ligne."
              - link "Voir les salles" [ref=e1045] [cursor=pointer]:
                - /url: /halls
    - navigation "Navigation rapide":
      - generic [ref=e1050]:
        - link "Accueil" [ref=e1052] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e1058] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e1064] [cursor=pointer]:
          - /url: /tickets
        - link "Alertes" [ref=e1069] [cursor=pointer]:
          - /url: /notifications
        - link "Gains" [ref=e1075] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e1082]:
    - heading "Pied de page" [level=2] [ref=e1083]
    - generic [ref=e1084]:
      - generic [ref=e1085]:
        - paragraph [ref=e1086]: Event Village
        - paragraph [ref=e1087]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e1088]:
        - paragraph [ref=e1089]: Sortir
        - list [ref=e1090]:
          - listitem [ref=e1091]:
            - link "Explorer les événements" [ref=e1092] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e1093]:
            - link "Aujourd’hui" [ref=e1094] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e1095]:
            - link "Ce week-end" [ref=e1096] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e1097]:
            - link "Événements gratuits" [ref=e1098] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e1099]:
        - paragraph [ref=e1100]: Services
        - list [ref=e1101]:
          - listitem [ref=e1102]:
            - link "Billetterie" [ref=e1103] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e1104]:
            - link "Salles de fête" [ref=e1105] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e1106]:
            - link "Restaurants et tables" [ref=e1107] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e1108]:
        - paragraph [ref=e1109]: Mon compte
        - list [ref=e1110]:
          - listitem [ref=e1111]:
            - link "Mes billets" [ref=e1112] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e1113]:
            - link "Mes commandes" [ref=e1114] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e1115]:
            - link "Notifications" [ref=e1116] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e1117]:
            - link "Mon profil" [ref=e1118] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e1119]:
        - paragraph [ref=e1120]: Professionnels
        - list [ref=e1121]:
          - listitem [ref=e1122]:
            - link "Vendre mes billets" [ref=e1123] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e1124]:
            - link "Proposer ma salle ou mon restaurant" [ref=e1125] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e1126]:
        - paragraph [ref=e1127]: Event Village
        - list [ref=e1128]:
          - listitem [ref=e1129]:
            - link "Aide et contact" [ref=e1130] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e1131]:
            - link "Conditions générales" [ref=e1132] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e1133]:
            - link "Confidentialité" [ref=e1134] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e1135]:
            - link "Mentions légales" [ref=e1136] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e1137]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e1138]
```

# Test source

```ts
  20  | import { openOrdersService, releaseOrdersService } from './support/orders-service';
  21  | import { openTablesService, releaseTablesService } from './support/tables-service';
  22  | import { FIXTURE_USERS } from '../tests/helpers/fixture-data';
  23  | 
  24  | test.describe.configure({ mode: 'serial' });
  25  | 
  26  | const SHOTS = path.join(E2E_OUTPUT_DIR, 'captures-responsive');
  27  | const STAMP = randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  28  | const WHO = 'du lot 12e-2';
  29  | const ALWAYS_OPEN = [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00', closes_at: '24:00' }));
  30  | 
  31  | interface Seeded { venueId: string; venueName: string; dishId: string; dishName: string; pizzaName: string }
  32  | 
  33  | async function seed(superadmin: string): Promise<Seeded> {
  34  |     const owner = readDemoIds().accounts.organisateur3;
  35  |     const service = serviceClient();
  36  |     const { data: fiche, error: fErr } = await service.from('partners').select('id, status').eq('user_id', owner.userId).maybeSingle();
  37  |     if (fErr || !fiche) throw new Error(`[l12e2] fiche de organisateur3 : ${fErr?.message ?? 'absente'}`);
  38  |     const partnerId = String(fiche.id);
  39  |     const photo = await partnerPosterOf(owner.userId);
  40  |     const venueName = `Le Jardin ${STAMP}`;
  41  |     const { data: venue, error: vErr } = await service.from('venues').insert({
  42  |         partner_id: partnerId, kind: 'RESTAURANT', name: venueName, city: 'Dakar', address: 'Rue Carnot', photos: [photo],
  43  |         latitude: 14.6680, longitude: -17.4330,
  44  |     }).select('id').single();
  45  |     if (vErr || !venue) throw new Error(`[l12e2] établissement : ${vErr?.message}`);
  46  |     const venueId = String(venue.id);
  47  |     await rpcOk('venue_hours_set', { actor_id: owner.userId, venue_id: venueId, hours: ALWAYS_OPEN });
  48  |     await rpcOk('venue_validation_decide', { actor_id: superadmin, venue_id: venueId, decision: 'VALIDER', reason: null });
  49  |     await rpcOk('order_venue_settings_set', {
  50  |         actor_id: owner.userId, venue_id: venueId, orders_open: true, modes: ['RETRAIT', 'SUR_PLACE'],
  51  |         deposit_allowed: false, deposit_percent: null, pay_on_handover: false, prep_minutes: 20,
  52  |     });
  53  |     const dishName = `Yassa du jour ${STAMP}`;
  54  |     const pizzaName = `Pizza Margherita ${STAMP}`;
  55  |     const { data: dish, error: dErr } = await service.from('products').insert({
  56  |         partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: dishName, price: 3_500, is_daily_special: true, images: [photo],
  57  |     }).select('id').single();
  58  |     if (dErr || !dish) throw new Error(`[l12e2] plat du jour : ${dErr?.message}`);
  59  |     await rpcOk('order_daily_portions_set', { actor_id: owner.userId, product_id: String(dish.id), portions: 3 });
  60  |     const { error: pErr } = await service.from('products').insert({ partner_id: partnerId, venue_id: venueId, status: 'DISPONIBLE', name: pizzaName, price: 5_000 });
  61  |     if (pErr) throw new Error(`[l12e2] pizza : ${pErr.message}`);
  62  |     return { venueId, venueName, dishId: String(dish.id), dishName, pizzaName };
  63  | }
  64  | 
  65  | async function settle(page: Page): Promise<void> {
  66  |     await page.evaluate(() => document.fonts.ready.then(() => true));
  67  |     await page.evaluate(() => new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); }));
  68  |     await page.waitForTimeout(350);
  69  | }
  70  | 
  71  | async function shot(page: Page, name: string, width: number): Promise<void> {
  72  |     fs.mkdirSync(SHOTS, { recursive: true });
  73  |     await page.screenshot({ path: path.join(SHOTS, `l12e2-${name}__${width}__clair.jpg`), type: 'jpeg', quality: 80, caret: 'hide', scale: 'css', fullPage: false });
  74  | }
  75  | 
  76  | /** Ondes du point de la pastille (animations CSS du pseudo-élément), avec leur état. */
  77  | async function waves(page: Page): Promise<string[]> {
  78  |     return page.evaluate(() => document.getAnimations()
  79  |         .filter((a) => (a as CSSAnimation).animationName === 'evDishWave')
  80  |         .map((a) => a.playState));
  81  | }
  82  | 
  83  | /** Accueil relu jusqu'à voir la pastille (cache de 60 s de l'accueil et des interrupteurs). */
  84  | async function homeWithPill(page: Page): Promise<void> {
  85  |     const t0 = Date.now();
  86  |     for (;;) {
  87  |         await page.goto('/', { waitUntil: 'load' });
  88  |         if (await page.locator('[data-ev-dish-pill]').count() > 0 && await page.getByText(new RegExp(STAMP)).count() > 0) return;
  89  |         if (Date.now() - t0 > 180_000) throw new Error('[l12e2] pastille et plat absents de l’accueil après 3 min');
  90  |         await page.waitForTimeout(8_000);
  91  |     }
  92  | }
  93  | 
  94  | let seeded: Seeded | null = null;
  95  | let superadmin = '';
  96  | 
  97  | test.beforeEach(async ({ servicesLock }) => { await servicesLock.enter('services'); });
  98  | 
  99  | test('accueil · pastille « plats du jour », ondes finies, rangée, filtre au toucher, plat mis en avant, recherche par plat (390 et 1 440 px)', async ({ page, browser }, testInfo) => {
  100 |     test.setTimeout(600_000);
  101 |     superadmin ||= await userIdByEmail(FIXTURE_USERS.SUPERADMIN.email);
  102 |     await openOrdersService(WHO, superadmin);
  103 |     await openTablesService(WHO, superadmin);
  104 |     try {
  105 |         seeded ??= await seed(superadmin);
  106 |         const data = seeded;
  107 | 
  108 |         // 1. Accueil au téléphone : pastille, nombre exact, nom de la porte, ondes en cours puis arrêtées
  109 |         await page.setViewportSize({ width: 390, height: 844 });
  110 |         await homeWithPill(page);
  111 |         const pill = page.locator('[data-ev-dish-pill]');
  112 |         const pillText = (await pill.innerText()).trim();
  113 |         expect(pillText).toMatch(/^(1 plat du jour|\d+ plats du jour)$/);
  114 |         const count = Number(pillText.split(' ')[0]);
  115 |         const cards = await page.locator('#accueil-plats > li').count();
  116 |         expect(cards).toBe(Math.min(count, 12));
  117 |         const door = page.getByRole('link', { name: `Restaurants, ${pillText} aujourd’hui` });
  118 |         await expect(door).toBeVisible();
  119 |         expect(await door.getAttribute('href')).toBe('/tables?plats=1');
> 120 |         expect((await waves(page)).length, 'ondes à l’apparition').toBeGreaterThan(0);
      |                                                                    ^ Error: ondes à l’apparition
  121 |         await page.waitForTimeout(5_500); // 400 ms + 3 × 1,4 s
  122 |         expect(new Set(await waves(page)), 'ondes arrêtées après l’apparition').toEqual(new Set(['finished']));
  123 |         await settle(page);
  124 |         await shot(page, 'accueil-pastille', 390);
  125 | 
  126 |         // Rangée : carte du plat (photo, nom, restaurant, prix, « Plus que 3 portions »), mise en page à 390 et 1 440 px
  127 |         const card = page.getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) });
  128 |         for (const width of [390, 1440]) {
  129 |             await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
  130 |             await card.scrollIntoViewIfNeeded();
  131 |             await expect(card).toContainText(data.venueName);
  132 |             await expect(card).toContainText('Plus que 3 portions');
  133 |             await settle(page);
  134 |             const r = await runResponsiveChecks(page, { width, phone: width === 390 });
  135 |             expect(r.blocking, `accueil ${width} px\n${r.blocking.join('\n')}`).toEqual([]);
  136 |             await shot(page, 'accueil-plats', width);
  137 |         }
  138 | 
  139 |         // 2. Toucher la porte : liste filtrée « Plats du jour », plat en tête ; toucher le plat : carte, plat mis en avant
  140 |         await page.setViewportSize({ width: 390, height: 844 });
  141 |         await page.goto('/', { waitUntil: 'load' });
  142 |         await page.getByRole('link', { name: /^Restaurants, \d+ plats? du jour aujourd’hui$/ }).click();
  143 |         await expect(page).toHaveURL(/\/tables\?plats=1$/);
  144 |         await expect(page.getByRole('button', { name: /^Plats du jour/ })).toHaveAttribute('aria-pressed', 'true');
  145 |         await expect(page.getByRole('heading', { level: 2, name: 'Plats du jour' })).toBeVisible();
  146 |         await settle(page);
  147 |         const listCheck = await runResponsiveChecks(page, { width: 390, phone: true });
  148 |         expect(listCheck.blocking, `liste filtrée\n${listCheck.blocking.join('\n')}`).toEqual([]);
  149 |         await shot(page, 'liste-plats', 390);
  150 |         await page.locator('#tables-plats').getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) }).click();
  151 |         await expect(page).toHaveURL(new RegExp(`/restaurants/${data.venueId}/menu\\?plat=${data.dishId}$`));
  152 |         await expect(page.getByRole('button', { name: `Le plat que vous avez choisi, plat du jour : ${data.dishName}, Plus que 3 portions aujourd’hui` })).toBeVisible({ timeout: 30_000 });
  153 | 
  154 |         // 3. Recherche par plat (Explorer, sans accent ni majuscule) : le restaurant, le plat nommé dessous
  155 |         // (index de la recherche gardé 60 s : page relue jusqu'à voir le restaurant, 2 min au plus)
  156 |         const match = page.getByRole('link', { name: new RegExp(data.venueName) });
  157 |         const t0 = Date.now();
  158 |         for (;;) {
  159 |             await page.goto(`/explore?q=${encodeURIComponent(`pizza margherita ${STAMP.toLowerCase()}`)}`, { waitUntil: 'load' });
  160 |             if (await match.count() > 0 || Date.now() - t0 > 120_000) break;
  161 |             await page.waitForTimeout(8_000);
  162 |         }
  163 |         await expect(match).toBeVisible();
  164 |         await expect(match).toContainText(data.pizzaName);
  165 |         await settle(page);
  166 |         await shot(page, 'explorer-plat', 390);
  167 | 
  168 |         // 4. « Réduire les animations » : aucune onde
  169 |         const calm = await browser.newContext({ ...projectContextOptions(testInfo), reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  170 |         try {
  171 |             const p2 = await calm.newPage();
  172 |             await p2.goto('/', { waitUntil: 'load' });
  173 |             await expect(p2.locator('[data-ev-dish-pill]')).toBeVisible();
  174 |             expect(await waves(p2), 'aucune onde en mouvement réduit').toEqual([]);
  175 |         } finally {
  176 |             await calm.close();
  177 |         }
  178 |     } finally {
  179 |         await releaseTablesService(WHO, superadmin);
  180 |         await releaseOrdersService(WHO, superadmin);
  181 |     }
  182 | });
  183 | 
```
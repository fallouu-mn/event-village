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
+ Received  + 5

- Array []
+ Array [
+   "320 px : défilement horizontal (largeur du document 410 px, fenêtre 320 px)",
+   "360 px : défilement horizontal (largeur du document 460 px, fenêtre 360 px)",
+   "390 px : défilement horizontal (largeur du document 497 px, fenêtre 390 px)",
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
                - paragraph [ref=f5e49]: mer. 9 déc. · 17:00
                - heading [level=3] [ref=f5e50]:
                  - link "Nuit du Sabar — édition d’automne" [ref=f5e51] [cursor=pointer]:
                    - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                - paragraph [ref=f5e52]: Dakar · Esplanade de la Corniche Ouest
                - generic [ref=f5e54]:
                  - generic [ref=f5e55]: Dès
                  - generic [ref=f5e56]: 5 000 F CFA
                - generic [aria-hidden] [ref=f5e57]: Voir l’événement
            - group "Choisir une sortie" [ref=f5e61]:
              - 'button "Sortie 1 sur 5 : Nuit du Sabar — édition d’automne" [ref=f5e62] [cursor=pointer]'
              - 'button "Sortie 2 sur 5 : Nuit des tables c49052" [ref=f5e65] [cursor=pointer]'
              - 'button "Sortie 3 sur 5 : Concert des Lumières de Gorée" [ref=f5e67] [cursor=pointer]'
              - 'button "Sortie 4 sur 5 : Combat de la barre B 075787" [ref=f5e69] [cursor=pointer]'
              - 'button "Sortie 5 sur 5 : Combat de la barre A 075787" [ref=f5e71] [cursor=pointer]'
          - region [ref=f5e73]:
            - heading "Vos prochaines sorties au Sénégal" [level=1] [ref=f5e74]
            - paragraph [ref=f5e75]: "Concerts, festivals, soirées et sorties en famille : choisissez votre place, payez avec Wave ou Orange Money et entrez avec le billet de votre téléphone."
            - search [ref=f5e76]:
              - generic [ref=f5e77]: Rechercher un événement ou un plat
              - searchbox "Rechercher un événement ou un plat" [ref=f5e79]
              - button "Rechercher" [ref=f5e80] [cursor=pointer]
          - generic [ref=f5e81]:
            - navigation "Services" [ref=f5e82]:
              - list [ref=f5e83]:
                - listitem [ref=f5e84]:
                  - link "Événements Concerts, festivals, soirées" [ref=f5e85] [cursor=pointer]:
                    - /url: /explore
                    - generic [ref=f5e89]:
                      - generic [ref=f5e90]: Événements
                      - generic [ref=f5e91]: Concerts, festivals, soirées
                - listitem [ref=f5e92]:
                  - link "Restaurants, 3 plats du jour aujourd’hui" [ref=f5e93] [cursor=pointer]:
                    - /url: /tables?plats=1
                    - generic [aria-hidden]: 3 plats du jour
                    - generic [ref=f5e100]:
                      - generic [ref=f5e101]: Restaurants
                      - generic [ref=f5e102]: Réservez votre table
                - listitem [ref=f5e103]:
                  - link "Salles de fête Mariages, baptêmes, anniversaires" [ref=f5e104] [cursor=pointer]:
                    - /url: /halls
                    - generic [ref=f5e112]:
                      - generic [ref=f5e113]: Salles de fête
                      - generic [ref=f5e114]: Mariages, baptêmes, anniversaires
            - navigation [ref=f5e115]:
              - heading "Quand sortez-vous ?" [level=2] [ref=f5e116]
              - list [ref=f5e117]:
                - listitem [ref=f5e118]:
                  - link "Ce soir 5 sorties" [ref=f5e119] [cursor=pointer]:
                    - /url: /explore?quand=soir
                    - generic [ref=f5e123]:
                      - generic [ref=f5e124]: Ce soir
                      - generic [ref=f5e126]: 5 sorties
                - listitem [ref=f5e129]:
                  - link "Ce week-end Vendredi à dimanche" [ref=f5e130] [cursor=pointer]:
                    - /url: /explore?quand=weekend
                    - generic [ref=f5e135]:
                      - generic [ref=f5e136]: Ce week-end
                      - generic [ref=f5e138]: Vendredi à dimanche
          - region [ref=f5e141]:
            - heading "Acheter en confiance" [level=2] [ref=f5e142]
            - list [ref=f5e143]:
              - listitem [ref=f5e144]:
                - generic [ref=f5e149]:
                  - generic [ref=f5e150]: Wave et Orange Money
                  - generic [ref=f5e151]: Payez depuis votre téléphone, sans carte bancaire.
              - listitem [ref=f5e152]:
                - generic [ref=f5e157]:
                  - generic [ref=f5e158]: Confirmation par SMS
                  - generic [ref=f5e159]: Et par e-mail si votre compte en a un ; vos billets sont dans « Mes billets ».
              - listitem [ref=f5e160]:
                - generic [ref=f5e166]:
                  - generic [ref=f5e167]: Remboursé si annulé
                  - generic [ref=f5e168]: Prix et frais compris, versés sur le compte qui a payé.
              - listitem [ref=f5e169]:
                - link "Aide et contact Une question ? Joignez l’équipe Event Village." [ref=f5e170] [cursor=pointer]:
                  - /url: /aide
                  - generic [ref=f5e179]:
                    - generic [ref=f5e180]: Aide et contact
                    - generic [ref=f5e181]: Une question ? Joignez l’équipe Event Village.
        - region [ref=f5e182]:
          - generic [ref=f5e184]:
            - heading "En ce moment" [level=2] [ref=f5e185]
            - paragraph [ref=f5e186]: Ces événements ont déjà commencé.
          - list [ref=f5e187]:
            - listitem [ref=f5e188]:
              - article [ref=f5e189]:
                - generic [ref=f5e190]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 5d02cb6b" [ref=f5e191] [cursor=pointer]'
                - generic [ref=f5e194]:
                  - paragraph [ref=f5e195]: Concerts & Musique
                  - heading [level=3] [ref=f5e196]:
                    - link "Soirée en cours 5d02cb6b" [ref=f5e197] [cursor=pointer]:
                      - /url: /events/38814ba3-4875-4d2d-9e33-2f6d5f37a4c4
                  - paragraph [ref=f5e198]:
                    - generic [ref=f5e201]: mer. 9 déc. · 15:58
                  - paragraph [ref=f5e202]:
                    - generic [ref=f5e206]: Dakar · Esplanade de test
                  - paragraph [ref=f5e207]:
                    - generic [ref=f5e208]:
                      - generic [ref=f5e209]: Dès
                      - generic [ref=f5e210]: 5 000 F CFA
            - listitem [ref=f5e211]:
              - article [ref=f5e212]:
                - generic [ref=f5e213]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 73612790" [ref=f5e214] [cursor=pointer]'
                - generic [ref=f5e217]:
                  - paragraph [ref=f5e218]: Concerts & Musique
                  - heading [level=3] [ref=f5e219]:
                    - link "Soirée en cours 73612790" [ref=f5e220] [cursor=pointer]:
                      - /url: /events/6ff7531b-f78c-44b6-a0c3-986457fca1c0
                  - paragraph [ref=f5e221]:
                    - generic [ref=f5e224]: mer. 9 déc. · 15:58
                  - paragraph [ref=f5e225]:
                    - generic [ref=f5e229]: Dakar · Esplanade de test
                  - paragraph [ref=f5e230]:
                    - generic [ref=f5e231]:
                      - generic [ref=f5e232]: Dès
                      - generic [ref=f5e233]: 5 000 F CFA
            - listitem [ref=f5e234]:
              - article [ref=f5e235]:
                - generic [ref=f5e236]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 39478dec" [ref=f5e237] [cursor=pointer]'
                - generic [ref=f5e240]:
                  - paragraph [ref=f5e241]: Concerts & Musique
                  - heading [level=3] [ref=f5e242]:
                    - link "Soirée en cours 39478dec" [ref=f5e243] [cursor=pointer]:
                      - /url: /events/ef37ff6a-f6fb-4b85-8406-d758033c82d5
                  - paragraph [ref=f5e244]:
                    - generic [ref=f5e247]: mer. 9 déc. · 15:58
                  - paragraph [ref=f5e248]:
                    - generic [ref=f5e252]: Dakar · Esplanade de test
                  - paragraph [ref=f5e253]:
                    - generic [ref=f5e254]:
                      - generic [ref=f5e255]: Dès
                      - generic [ref=f5e256]: 5 000 F CFA
        - region [ref=f5e257]:
          - generic [ref=f5e258]:
            - generic [ref=f5e259]:
              - heading "Populaires" [level=2] [ref=f5e260]
              - paragraph [ref=f5e261]: Les événements les plus demandés des 7 derniers jours.
            - link "Tout voir" [ref=f5e262] [cursor=pointer]:
              - /url: /explore
          - list [ref=f5e265]:
            - listitem [ref=f5e266]:
              - article [ref=f5e267]:
                - generic [ref=f5e268]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e269] [cursor=pointer]'
                - generic [ref=f5e272]:
                  - paragraph [ref=f5e273]: Concerts & Musique
                  - heading [level=3] [ref=f5e274]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e275] [cursor=pointer]:
                      - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                  - paragraph [ref=f5e276]:
                    - generic [ref=f5e279]: mer. 9 déc. · 17:00
                  - paragraph [ref=f5e280]:
                    - generic [ref=f5e284]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f5e285]:
                    - generic [ref=f5e286]:
                      - generic [ref=f5e287]: Dès
                      - generic [ref=f5e288]: 5 000 F CFA
            - listitem [ref=f5e289]:
              - article [ref=f5e290]:
                - generic [ref=f5e291]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée des tables 57ec1e" [ref=f5e292] [cursor=pointer]'
                - generic [ref=f5e295]:
                  - paragraph [ref=f5e296]: Concerts & Musique
                  - heading [level=3] [ref=f5e297]:
                    - link "Soirée des tables 57ec1e" [ref=f5e298] [cursor=pointer]:
                      - /url: /events/a49ce773-08f0-4cd1-9529-8dd3d827814d
                  - paragraph [ref=f5e299]:
                    - generic [ref=f5e302]: jeu. 10 déc. · 18:22
                  - paragraph [ref=f5e303]:
                    - generic [ref=f5e307]: Dakar · Terrasse des Almadies
                  - paragraph [ref=f5e308]:
                    - generic [ref=f5e309]:
                      - generic [ref=f5e310]: Dès
                      - generic [ref=f5e311]: 5 000 F CFA
            - listitem [ref=f5e312]:
              - article [ref=f5e313]:
                - generic [ref=f5e314]:
                  - generic: En cours
                  - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f5e315] [cursor=pointer]'
                - generic [ref=f5e318]:
                  - paragraph [ref=f5e319]: Festivals
                  - heading [level=3] [ref=f5e320]:
                    - link "Festival Jazz sur le Fleuve" [ref=f5e321] [cursor=pointer]:
                      - /url: /events/b3f5c4be-9971-44fb-bd7f-efeb35c916a8
                  - paragraph [ref=f5e322]:
                    - generic [ref=f5e325]: lun. 21 déc. · 18:00
                  - paragraph [ref=f5e326]:
                    - generic [ref=f5e330]: Saint-Louis · Quai des Pêcheurs
                  - paragraph [ref=f5e331]:
                    - generic [ref=f5e332]:
                      - generic [ref=f5e333]: Dès
                      - generic [ref=f5e334]: 7 500 F CFA
            - listitem [ref=f5e335]:
              - article [ref=f5e336]:
                - generic [ref=f5e337]:
                  - generic: En cours
                  - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f5e338] [cursor=pointer]'
                - generic [ref=f5e341]:
                  - paragraph [ref=f5e342]: Gastronomie & Tables
                  - heading [level=3] [ref=f5e343]:
                    - link "Marché gourmand de la Petite-Côte" [ref=f5e344] [cursor=pointer]:
                      - /url: /events/0f28d948-820f-4e37-9e28-35a93f251a33
                  - paragraph [ref=f5e345]:
                    - generic [ref=f5e348]: lun. 14 déc. · 10:00
                  - paragraph [ref=f5e349]:
                    - generic [ref=f5e353]: Mbour · Place du Marché Central
                  - paragraph [ref=f5e354]:
                    - generic [ref=f5e355]:
                      - generic [ref=f5e356]: Dès
                      - generic [ref=f5e357]: 1 000 F CFA
            - listitem [ref=f5e358]:
              - article [ref=f5e359]:
                - generic [ref=f5e360]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=f5e361] [cursor=pointer]'
                - generic [ref=f5e364]:
                  - paragraph [ref=f5e365]: Concerts & Musique
                  - heading [level=3] [ref=f5e366]:
                    - link "Nuit du slam de Kaolack" [ref=f5e367] [cursor=pointer]:
                      - /url: /events/52230c31-a24d-4bca-a571-1b06ed26326c
                  - paragraph [ref=f5e368]:
                    - generic [ref=f5e371]: jeu. 10 déc. · 21:00
                  - paragraph [ref=f5e372]:
                    - generic [ref=f5e376]: Kaolack · Centre culturel régional
                  - generic [ref=f5e377]: Dernières places
                  - paragraph [ref=f5e380]:
                    - generic [ref=f5e381]:
                      - generic [ref=f5e382]: Dès
                      - generic [ref=f5e383]: 3 000 F CFA
            - listitem [ref=f5e384]:
              - article [ref=f5e385]:
                - generic [ref=f5e386]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables c49052" [ref=f5e387] [cursor=pointer]'
                - generic [ref=f5e390]:
                  - paragraph [ref=f5e391]: Concerts & Musique
                  - heading [level=3] [ref=f5e392]:
                    - link "Nuit des tables c49052" [ref=f5e393] [cursor=pointer]:
                      - /url: /events/a9eae6e1-7864-483f-a57f-fff580b55c31
                  - paragraph [ref=f5e394]:
                    - generic [ref=f5e397]: mer. 9 déc. · 17:22
                  - paragraph [ref=f5e398]:
                    - generic [ref=f5e402]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f5e403]:
                    - generic [ref=f5e404]:
                      - generic [ref=f5e405]: Dès
                      - generic [ref=f5e406]: 5 000 F CFA
            - listitem [ref=f5e407]:
              - article [ref=f5e408]:
                - generic [ref=f5e409]:
                  - generic: En cours
                  - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f5e410] [cursor=pointer]'
                - generic [ref=f5e413]:
                  - paragraph [ref=f5e414]: Salles & Réceptions
                  - heading [level=3] [ref=f5e415]:
                    - link "Gala des entrepreneurs du Saloum" [ref=f5e416] [cursor=pointer]:
                      - /url: /events/f5e2f1d5-0cb9-4832-bbe0-7ff9867df221
                  - paragraph [ref=f5e417]:
                    - generic [ref=f5e420]: mer. 30 déc. · 19:30
                  - paragraph [ref=f5e421]:
                    - generic [ref=f5e425]: Kaolack · Salle des Palétuviers
                  - paragraph [ref=f5e426]:
                    - generic [ref=f5e427]:
                      - generic [ref=f5e428]: Dès
                      - generic [ref=f5e429]: 10 000 F CFA
            - listitem [ref=f5e430]:
              - article [ref=f5e431]:
                - generic [ref=f5e432]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f5e433] [cursor=pointer]'
                - generic [ref=f5e436]:
                  - paragraph [ref=f5e437]: Concerts & Musique
                  - heading [level=3] [ref=f5e438]:
                    - link "Concert des Lumières de Gorée" [ref=f5e439] [cursor=pointer]:
                      - /url: /events/dc881122-d316-45a8-b1dc-c830add7466f
                  - paragraph [ref=f5e440]:
                    - generic [ref=f5e443]: jeu. 10 déc. · 12:15
                  - paragraph [ref=f5e444]:
                    - generic [ref=f5e448]: Gorée · Place du Gouvernement
                  - paragraph [ref=f5e449]:
                    - generic [ref=f5e450]:
                      - generic [ref=f5e451]: Dès
                      - generic [ref=f5e452]: 6 000 F CFA
            - listitem [ref=f5e453]:
              - article [ref=f5e454]:
                - generic [ref=f5e455]:
                  - generic: En cours
                  - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f5e456] [cursor=pointer]'
                - generic [ref=f5e459]:
                  - paragraph [ref=f5e460]: Salles & Réceptions
                  - heading [level=3] [ref=f5e461]:
                    - link "Dîner-spectacle au bord du Saloum" [ref=f5e462] [cursor=pointer]:
                      - /url: /events/504c1808-2327-4bf1-9adb-963935f2fc34
                  - paragraph [ref=f5e463]:
                    - generic [ref=f5e466]: jeu. 17 déc. · 20:00
                  - paragraph [ref=f5e467]:
                    - generic [ref=f5e471]: Foundiougne · Terrasse des Pirogues
                  - paragraph [ref=f5e472]:
                    - generic [ref=f5e473]:
                      - generic [ref=f5e474]: Dès
                      - generic [ref=f5e475]: 25 000 F CFA
        - region [ref=f5e476]:
          - generic [ref=f5e477]:
            - generic [ref=f5e478]:
              - heading "Plats du jour" [level=2] [ref=f5e479]
              - paragraph [ref=f5e480]: Cuisinés aujourd’hui, tant qu’il en reste.
            - link "Tout voir" [ref=f5e481] [cursor=pointer]:
              - /url: /tables?plats=1
          - list [ref=f5e484]:
            - listitem [ref=f5e485]:
              - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou c7cc5e, Dakar 4 500 F CFA" [ref=f5e486] [cursor=pointer]':
                - /url: /restaurants/cfee187f-5f1a-42d3-a34a-66065fa181cd/menu?plat=0feab535-e37f-403a-8666-6b449fddf50e
                - generic [aria-hidden] [ref=f5e488]: Aujourd’hui
                - generic [ref=f5e489]:
                  - generic [ref=f5e490]: "Plat du jour :"
                  - generic [ref=f5e491]: Thiéboudienne du jour
                  - generic [ref=f5e492]: Chez Fatou c7cc5e, Dakar
                  - generic [ref=f5e493]: 4 500 F CFA
            - listitem [ref=f5e495]:
              - 'link "Plat du jour : Yassa du jour 01015E Le Jardin 01015E, Dakar 3 500 F CFA Plus que 3 portions" [ref=f5e496] [cursor=pointer]':
                - /url: /restaurants/7e7e0d4c-3b19-4278-901c-3d231d1fbc93/menu?plat=d9ec3d73-7f9a-43f1-9124-d5a5b0094cde
                - generic [aria-hidden] [ref=f5e498]: Aujourd’hui
                - generic [ref=f5e499]:
                  - generic [ref=f5e500]: "Plat du jour :"
                  - generic [ref=f5e501]: Yassa du jour 01015E
                  - generic [ref=f5e502]: Le Jardin 01015E, Dakar
                  - generic [ref=f5e503]:
                    - generic [ref=f5e504]: 3 500 F CFA
                    - generic [ref=f5e505]: Plus que 3 portions
            - listitem [ref=f5e506]:
              - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou 31a55e, Dakar 4 500 F CFA" [ref=f5e507] [cursor=pointer]':
                - /url: /restaurants/0f7a9868-e6c8-400f-bcc3-bd575d2c5548/menu?plat=abaa4aeb-9c5f-4c24-90c1-b8afff2202f6
                - generic [aria-hidden] [ref=f5e510]: Aujourd’hui
                - generic [ref=f5e511]:
                  - generic [ref=f5e512]: "Plat du jour :"
                  - generic [ref=f5e513]: Thiéboudienne du jour
                  - generic [ref=f5e514]: Chez Fatou 31a55e, Dakar
                  - generic [ref=f5e515]: 4 500 F CFA
        - region [ref=f5e517]:
          - generic [ref=f5e518]:
            - generic [ref=f5e519]:
              - heading "Cette semaine" [level=2] [ref=f5e520]
              - paragraph [ref=f5e521]: Aujourd’hui et les six prochains jours.
            - link "Tout voir (18)" [ref=f5e522] [cursor=pointer]:
              - /url: /explore?quand=semaine
          - list [ref=f5e525]:
            - listitem [ref=f5e526]:
              - article [ref=f5e527]:
                - generic [ref=f5e528]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 5d02cb6b" [ref=f5e529] [cursor=pointer]'
                - generic [ref=f5e532]:
                  - paragraph [ref=f5e533]: Concerts & Musique
                  - heading [level=3] [ref=f5e534]:
                    - link "Soirée en cours 5d02cb6b" [ref=f5e535] [cursor=pointer]:
                      - /url: /events/38814ba3-4875-4d2d-9e33-2f6d5f37a4c4
                  - paragraph [ref=f5e536]:
                    - generic [ref=f5e539]: mer. 9 déc. · 15:58
                  - paragraph [ref=f5e540]:
                    - generic [ref=f5e544]: Dakar · Esplanade de test
                  - paragraph [ref=f5e545]:
                    - generic [ref=f5e546]:
                      - generic [ref=f5e547]: Dès
                      - generic [ref=f5e548]: 5 000 F CFA
            - listitem [ref=f5e549]:
              - article [ref=f5e550]:
                - generic [ref=f5e551]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 73612790" [ref=f5e552] [cursor=pointer]'
                - generic [ref=f5e555]:
                  - paragraph [ref=f5e556]: Concerts & Musique
                  - heading [level=3] [ref=f5e557]:
                    - link "Soirée en cours 73612790" [ref=f5e558] [cursor=pointer]:
                      - /url: /events/6ff7531b-f78c-44b6-a0c3-986457fca1c0
                  - paragraph [ref=f5e559]:
                    - generic [ref=f5e562]: mer. 9 déc. · 15:58
                  - paragraph [ref=f5e563]:
                    - generic [ref=f5e567]: Dakar · Esplanade de test
                  - paragraph [ref=f5e568]:
                    - generic [ref=f5e569]:
                      - generic [ref=f5e570]: Dès
                      - generic [ref=f5e571]: 5 000 F CFA
            - listitem [ref=f5e572]:
              - article [ref=f5e573]:
                - generic [ref=f5e574]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 39478dec" [ref=f5e575] [cursor=pointer]'
                - generic [ref=f5e578]:
                  - paragraph [ref=f5e579]: Concerts & Musique
                  - heading [level=3] [ref=f5e580]:
                    - link "Soirée en cours 39478dec" [ref=f5e581] [cursor=pointer]:
                      - /url: /events/ef37ff6a-f6fb-4b85-8406-d758033c82d5
                  - paragraph [ref=f5e582]:
                    - generic [ref=f5e585]: mer. 9 déc. · 15:58
                  - paragraph [ref=f5e586]:
                    - generic [ref=f5e590]: Dakar · Esplanade de test
                  - paragraph [ref=f5e591]:
                    - generic [ref=f5e592]:
                      - generic [ref=f5e593]: Dès
                      - generic [ref=f5e594]: 5 000 F CFA
            - listitem [ref=f5e595]:
              - article [ref=f5e596]:
                - generic [ref=f5e597]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e598] [cursor=pointer]'
                - generic [ref=f5e601]:
                  - paragraph [ref=f5e602]: Concerts & Musique
                  - heading [level=3] [ref=f5e603]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e604] [cursor=pointer]:
                      - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                  - paragraph [ref=f5e605]:
                    - generic [ref=f5e608]: mer. 9 déc. · 17:00
                  - paragraph [ref=f5e609]:
                    - generic [ref=f5e613]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f5e614]:
                    - generic [ref=f5e615]:
                      - generic [ref=f5e616]: Dès
                      - generic [ref=f5e617]: 5 000 F CFA
            - listitem [ref=f5e618]:
              - article [ref=f5e619]:
                - generic [ref=f5e620]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables c49052" [ref=f5e621] [cursor=pointer]'
                - generic [ref=f5e624]:
                  - paragraph [ref=f5e625]: Concerts & Musique
                  - heading [level=3] [ref=f5e626]:
                    - link "Nuit des tables c49052" [ref=f5e627] [cursor=pointer]:
                      - /url: /events/a9eae6e1-7864-483f-a57f-fff580b55c31
                  - paragraph [ref=f5e628]:
                    - generic [ref=f5e631]: mer. 9 déc. · 17:22
                  - paragraph [ref=f5e632]:
                    - generic [ref=f5e636]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f5e637]:
                    - generic [ref=f5e638]:
                      - generic [ref=f5e639]: Dès
                      - generic [ref=f5e640]: 5 000 F CFA
            - listitem [ref=f5e641]:
              - article [ref=f5e642]:
                - generic [ref=f5e643]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f5e644] [cursor=pointer]'
                - generic [ref=f5e647]:
                  - paragraph [ref=f5e648]: Concerts & Musique
                  - heading [level=3] [ref=f5e649]:
                    - link "Concert des Lumières de Gorée" [ref=f5e650] [cursor=pointer]:
                      - /url: /events/dc881122-d316-45a8-b1dc-c830add7466f
                  - paragraph [ref=f5e651]:
                    - generic [ref=f5e654]: jeu. 10 déc. · 12:15
                  - paragraph [ref=f5e655]:
                    - generic [ref=f5e659]: Gorée · Place du Gouvernement
                  - paragraph [ref=f5e660]:
                    - generic [ref=f5e661]:
                      - generic [ref=f5e662]: Dès
                      - generic [ref=f5e663]: 6 000 F CFA
        - region [ref=f5e664]:
          - generic [ref=f5e665]:
            - heading "Par catégorie" [level=2] [ref=f5e666]
            - list [ref=f5e667]:
              - listitem [ref=f5e668]:
                - link "Concerts & Musique 21" [ref=f5e669] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - text: Concerts & Musique
                  - generic [ref=f5e670]: "21"
              - listitem [ref=f5e671]:
                - link "Festivals 3" [ref=f5e672] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - text: Festivals
                  - generic [ref=f5e673]: "3"
              - listitem [ref=f5e674]:
                - link "Gastronomie & Tables 1" [ref=f5e675] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - text: Gastronomie & Tables
                  - generic [ref=f5e676]: "1"
              - listitem [ref=f5e677]:
                - link "Salles & Réceptions 2" [ref=f5e678] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - text: Salles & Réceptions
                  - generic [ref=f5e679]: "2"
          - generic [ref=f5e680]:
            - generic [ref=f5e681]:
              - heading "Concerts & Musique" [level=3] [ref=f5e682]
              - 'link "Tout voir : Concerts & Musique" [ref=f5e683] [cursor=pointer]':
                - /url: /explore?categorie=CONCERT
                - text: Tout voir
            - list [ref=f5e686]:
              - listitem [ref=f5e687]:
                - article [ref=f5e688]:
                  - generic [ref=f5e689]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 5d02cb6b" [ref=f5e690] [cursor=pointer]'
                  - generic [ref=f5e693]:
                    - paragraph [ref=f5e694]: Concerts & Musique
                    - heading [level=3] [ref=f5e695]:
                      - link "Soirée en cours 5d02cb6b" [ref=f5e696] [cursor=pointer]:
                        - /url: /events/38814ba3-4875-4d2d-9e33-2f6d5f37a4c4
                    - paragraph [ref=f5e697]:
                      - generic [ref=f5e700]: mer. 9 déc. · 15:58
                    - paragraph [ref=f5e701]:
                      - generic [ref=f5e705]: Dakar · Esplanade de test
                    - paragraph [ref=f5e706]:
                      - generic [ref=f5e707]:
                        - generic [ref=f5e708]: Dès
                        - generic [ref=f5e709]: 5 000 F CFA
              - listitem [ref=f5e710]:
                - article [ref=f5e711]:
                  - generic [ref=f5e712]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 73612790" [ref=f5e713] [cursor=pointer]'
                  - generic [ref=f5e716]:
                    - paragraph [ref=f5e717]: Concerts & Musique
                    - heading [level=3] [ref=f5e718]:
                      - link "Soirée en cours 73612790" [ref=f5e719] [cursor=pointer]:
                        - /url: /events/6ff7531b-f78c-44b6-a0c3-986457fca1c0
                    - paragraph [ref=f5e720]:
                      - generic [ref=f5e723]: mer. 9 déc. · 15:58
                    - paragraph [ref=f5e724]:
                      - generic [ref=f5e728]: Dakar · Esplanade de test
                    - paragraph [ref=f5e729]:
                      - generic [ref=f5e730]:
                        - generic [ref=f5e731]: Dès
                        - generic [ref=f5e732]: 5 000 F CFA
              - listitem [ref=f5e733]:
                - article [ref=f5e734]:
                  - generic [ref=f5e735]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 39478dec" [ref=f5e736] [cursor=pointer]'
                  - generic [ref=f5e739]:
                    - paragraph [ref=f5e740]: Concerts & Musique
                    - heading [level=3] [ref=f5e741]:
                      - link "Soirée en cours 39478dec" [ref=f5e742] [cursor=pointer]:
                        - /url: /events/ef37ff6a-f6fb-4b85-8406-d758033c82d5
                    - paragraph [ref=f5e743]:
                      - generic [ref=f5e746]: mer. 9 déc. · 15:58
                    - paragraph [ref=f5e747]:
                      - generic [ref=f5e751]: Dakar · Esplanade de test
                    - paragraph [ref=f5e752]:
                      - generic [ref=f5e753]:
                        - generic [ref=f5e754]: Dès
                        - generic [ref=f5e755]: 5 000 F CFA
              - listitem [ref=f5e756]:
                - article [ref=f5e757]:
                  - generic [ref=f5e758]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e759] [cursor=pointer]'
                  - generic [ref=f5e762]:
                    - paragraph [ref=f5e763]: Concerts & Musique
                    - heading [level=3] [ref=f5e764]:
                      - link "Nuit du Sabar — édition d’automne" [ref=f5e765] [cursor=pointer]:
                        - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                    - paragraph [ref=f5e766]:
                      - generic [ref=f5e769]: mer. 9 déc. · 17:00
                    - paragraph [ref=f5e770]:
                      - generic [ref=f5e774]: Dakar · Esplanade de la Corniche Ouest
                    - paragraph [ref=f5e775]:
                      - generic [ref=f5e776]:
                        - generic [ref=f5e777]: Dès
                        - generic [ref=f5e778]: 5 000 F CFA
          - generic [ref=f5e779]:
            - generic [ref=f5e780]:
              - heading "Festivals" [level=3] [ref=f5e781]
              - 'link "Tout voir : Festivals" [ref=f5e782] [cursor=pointer]':
                - /url: /explore?categorie=FESTIVAL
                - text: Tout voir
            - list [ref=f5e785]:
              - listitem [ref=f5e786]:
                - article [ref=f5e787]:
                  - generic [ref=f5e788]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f5e789] [cursor=pointer]'
                  - generic [ref=f5e792]:
                    - paragraph [ref=f5e793]: Festivals
                    - heading [level=3] [ref=f5e794]:
                      - link "Festival Jazz sur le Fleuve" [ref=f5e795] [cursor=pointer]:
                        - /url: /events/b3f5c4be-9971-44fb-bd7f-efeb35c916a8
                    - paragraph [ref=f5e796]:
                      - generic [ref=f5e799]: lun. 21 déc. · 18:00
                    - paragraph [ref=f5e800]:
                      - generic [ref=f5e804]: Saint-Louis · Quai des Pêcheurs
                    - paragraph [ref=f5e805]:
                      - generic [ref=f5e806]:
                        - generic [ref=f5e807]: Dès
                        - generic [ref=f5e808]: 7 500 F CFA
              - listitem [ref=f5e809]:
                - article [ref=f5e810]:
                  - generic [ref=f5e811]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival des rythmes de Casamance" [ref=f5e812] [cursor=pointer]'
                  - generic [ref=f5e815]:
                    - paragraph [ref=f5e816]: Festivals
                    - heading [level=3] [ref=f5e817]:
                      - link "Festival des rythmes de Casamance" [ref=f5e818] [cursor=pointer]:
                        - /url: /events/26c78ec8-04ab-42ba-b8c6-8fdde6cb6ced
                    - paragraph [ref=f5e819]:
                      - generic [ref=f5e822]: lun. 4 janv. · 17:00
                    - paragraph [ref=f5e823]:
                      - generic [ref=f5e827]: Ziguinchor · Esplanade du Port
                    - paragraph [ref=f5e828]:
                      - generic [ref=f5e829]:
                        - generic [ref=f5e830]: Dès
                        - generic [ref=f5e831]: 5 000 F CFA
              - listitem [ref=f5e832]:
                - article [ref=f5e833]:
                  - generic [ref=f5e834]:
                    - generic: En cours
                    - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=f5e835] [cursor=pointer]'
                  - generic [ref=f5e838]:
                    - paragraph [ref=f5e839]: Festivals
                    - heading [level=3] [ref=f5e840]:
                      - link "Carnaval des enfants de Saly" [ref=f5e841] [cursor=pointer]:
                        - /url: /events/f2b73198-ad5f-4d14-951f-6294407d3c6f
                    - paragraph [ref=f5e842]:
                      - generic [ref=f5e845]: ven. 8 janv. · 15:00
                    - paragraph [ref=f5e846]:
                      - generic [ref=f5e850]: Saly · Promenade des Filaos
                    - paragraph [ref=f5e851]:
                      - generic [ref=f5e852]:
                        - generic [ref=f5e853]: Dès
                        - generic [ref=f5e854]: 2 000 F CFA
          - generic [ref=f5e855]:
            - generic [ref=f5e856]:
              - heading "Gastronomie & Tables" [level=3] [ref=f5e857]
              - 'link "Tout voir : Gastronomie & Tables" [ref=f5e858] [cursor=pointer]':
                - /url: /explore?categorie=FOOD
                - text: Tout voir
            - list [ref=f5e861]:
              - listitem [ref=f5e862]:
                - article [ref=f5e863]:
                  - generic [ref=f5e864]:
                    - generic: En cours
                    - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f5e865] [cursor=pointer]'
                  - generic [ref=f5e868]:
                    - paragraph [ref=f5e869]: Gastronomie & Tables
                    - heading [level=3] [ref=f5e870]:
                      - link "Marché gourmand de la Petite-Côte" [ref=f5e871] [cursor=pointer]:
                        - /url: /events/0f28d948-820f-4e37-9e28-35a93f251a33
                    - paragraph [ref=f5e872]:
                      - generic [ref=f5e875]: lun. 14 déc. · 10:00
                    - paragraph [ref=f5e876]:
                      - generic [ref=f5e880]: Mbour · Place du Marché Central
                    - paragraph [ref=f5e881]:
                      - generic [ref=f5e882]:
                        - generic [ref=f5e883]: Dès
                        - generic [ref=f5e884]: 1 000 F CFA
          - generic [ref=f5e885]:
            - generic [ref=f5e886]:
              - heading "Salles & Réceptions" [level=3] [ref=f5e887]
              - 'link "Tout voir : Salles & Réceptions" [ref=f5e888] [cursor=pointer]':
                - /url: /explore?categorie=SALLE
                - text: Tout voir
            - list [ref=f5e891]:
              - listitem [ref=f5e892]:
                - article [ref=f5e893]:
                  - generic [ref=f5e894]:
                    - generic: En cours
                    - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f5e895] [cursor=pointer]'
                  - generic [ref=f5e898]:
                    - paragraph [ref=f5e899]: Salles & Réceptions
                    - heading [level=3] [ref=f5e900]:
                      - link "Dîner-spectacle au bord du Saloum" [ref=f5e901] [cursor=pointer]:
                        - /url: /events/504c1808-2327-4bf1-9adb-963935f2fc34
                    - paragraph [ref=f5e902]:
                      - generic [ref=f5e905]: jeu. 17 déc. · 20:00
                    - paragraph [ref=f5e906]:
                      - generic [ref=f5e910]: Foundiougne · Terrasse des Pirogues
                    - paragraph [ref=f5e911]:
                      - generic [ref=f5e912]:
                        - generic [ref=f5e913]: Dès
                        - generic [ref=f5e914]: 25 000 F CFA
              - listitem [ref=f5e915]:
                - article [ref=f5e916]:
                  - generic [ref=f5e917]:
                    - generic: En cours
                    - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f5e918] [cursor=pointer]'
                  - generic [ref=f5e921]:
                    - paragraph [ref=f5e922]: Salles & Réceptions
                    - heading [level=3] [ref=f5e923]:
                      - link "Gala des entrepreneurs du Saloum" [ref=f5e924] [cursor=pointer]:
                        - /url: /events/f5e2f1d5-0cb9-4832-bbe0-7ff9867df221
                    - paragraph [ref=f5e925]:
                      - generic [ref=f5e928]: mer. 30 déc. · 19:30
                    - paragraph [ref=f5e929]:
                      - generic [ref=f5e933]: Kaolack · Salle des Palétuviers
                    - paragraph [ref=f5e934]:
                      - generic [ref=f5e935]:
                        - generic [ref=f5e936]: Dès
                        - generic [ref=f5e937]: 10 000 F CFA
        - region [ref=f5e938]:
          - generic [ref=f5e939]:
            - generic [ref=f5e940]:
              - heading "Près de chez vous" [level=2] [ref=f5e941]
              - paragraph [ref=f5e942]: Les prochains événements dans votre ville.
            - generic [ref=f5e943]:
              - generic [ref=f5e944]: Votre ville
              - combobox "Votre ville" [ref=f5e947] [cursor=pointer]:
                - option "Choisir une ville" [disabled] [selected]
                - option "Dakar"
                - option "Foundiougne"
                - option "Gorée"
                - option "Kaolack"
                - option "Mbour"
                - option "Saint-Louis"
                - option "Saly"
                - option "Ziguinchor"
          - generic [ref=f5e948]:
            - heading "Choisissez votre ville" [level=3] [ref=f5e953]
            - paragraph [ref=f5e954]: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
        - region [ref=f5e955]:
          - generic [ref=f5e956]:
            - generic [ref=f5e957]:
              - heading "Partout au Sénégal" [level=2] [ref=f5e958]
              - paragraph [ref=f5e959]: Les événements à venir, sur la carte du Sénégal.
            - link "Ouvrir la carte" [ref=f5e960] [cursor=pointer]:
              - /url: /explore?vue=carte
        - region [ref=f5e966]:
          - heading "Comment ça marche" [level=2] [ref=f5e967]
          - list [ref=f5e968]:
            - listitem [ref=f5e969]:
              - generic [aria-hidden] [ref=f5e970]: "1"
              - generic [ref=f5e971]:
                - paragraph [ref=f5e972]:
                  - generic [ref=f5e973]: "Étape 1 :"
                  - text: Choisissez
                - paragraph [ref=f5e974]: Trouvez votre sortie, puis le nombre et le type de places.
            - listitem [ref=f5e975]:
              - generic [aria-hidden] [ref=f5e976]: "2"
              - generic [ref=f5e977]:
                - paragraph [ref=f5e978]:
                  - generic [ref=f5e979]: "Étape 2 :"
                  - text: Payez
                - paragraph [ref=f5e980]: Avec Wave ou Orange Money, depuis votre téléphone.
            - listitem [ref=f5e981]:
              - generic [aria-hidden] [ref=f5e982]: "3"
              - generic [ref=f5e983]:
                - paragraph [ref=f5e984]:
                  - generic [ref=f5e985]: "Étape 3 :"
                  - text: Entrez
                - paragraph [ref=f5e986]: "Montrez votre billet dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas."
          - link "Explorer les sorties" [ref=f5e987] [cursor=pointer]:
            - /url: /explore
        - region [ref=f5e992]:
          - generic [ref=f5e999]:
            - heading "Invitez vos proches" [level=2] [ref=f5e1000]
            - paragraph [ref=f5e1001]:
              - text: "Partagez votre lien : vous recevez"
              - strong [ref=f5e1002]: 5 %
              - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
              - strong [ref=f5e1003]: 12 mois
              - text: ", et"
              - strong [ref=f5e1004]: 2 %
              - text: sur ceux des personnes qu’ils invitent.
          - link "Obtenir mon lien" [ref=f5e1005] [cursor=pointer]:
            - /url: /wallet
        - region [ref=f5e1010]:
          - generic [ref=f5e1011]:
            - paragraph [ref=f5e1012]: Organisateurs
            - heading "Vous organisez des événements ? Vendez vos billets avec Event Village." [level=2] [ref=f5e1013]
            - list [ref=f5e1014]:
              - listitem [ref=f5e1015]:
                - generic [ref=f5e1019]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
              - listitem [ref=f5e1020]:
                - generic [ref=f5e1024]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
              - listitem [ref=f5e1025]:
                - generic [ref=f5e1029]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
            - link "Vendre mes billets" [ref=f5e1031] [cursor=pointer]:
              - /url: /partner/register
          - generic [ref=f5e1036]:
            - generic [ref=f5e1037]:
              - heading "Une salle pour votre fête ?" [level=2] [ref=f5e1043]
              - paragraph [ref=f5e1044]: "Mariages, baptêmes, anniversaires, séminaires : comparez les salles et réservez en ligne."
            - link "Voir les salles" [ref=f5e1045] [cursor=pointer]:
              - /url: /halls
  - contentinfo [ref=f5e1051]:
    - heading "Pied de page" [level=2] [ref=f5e1052]
    - generic [ref=f5e1053]:
      - generic [ref=f5e1054]:
        - paragraph [ref=f5e1055]: Event Village
        - paragraph [ref=f5e1056]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e1057]:
        - paragraph [ref=f5e1058]: Sortir
        - list [ref=f5e1059]:
          - listitem [ref=f5e1060]:
            - link "Explorer les événements" [ref=f5e1061] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e1062]:
            - link "Aujourd’hui" [ref=f5e1063] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e1064]:
            - link "Ce week-end" [ref=f5e1065] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e1066]:
            - link "Événements gratuits" [ref=f5e1067] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e1068]:
        - paragraph [ref=f5e1069]: Services
        - list [ref=f5e1070]:
          - listitem [ref=f5e1071]:
            - link "Billetterie" [ref=f5e1072] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e1073]:
            - link "Salles de fête" [ref=f5e1074] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e1075]:
            - link "Restaurants et tables" [ref=f5e1076] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e1077]:
        - paragraph [ref=f5e1078]: Mon compte
        - list [ref=f5e1079]:
          - listitem [ref=f5e1080]:
            - link "Mes billets" [ref=f5e1081] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e1082]:
            - link "Mes commandes" [ref=f5e1083] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e1084]:
            - link "Notifications" [ref=f5e1085] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e1086]:
            - link "Mon profil" [ref=f5e1087] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e1088]:
        - paragraph [ref=f5e1089]: Professionnels
        - list [ref=f5e1090]:
          - listitem [ref=f5e1091]:
            - link "Vendre mes billets" [ref=f5e1092] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e1093]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e1094] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e1095]:
        - paragraph [ref=f5e1096]: Event Village
        - list [ref=f5e1097]:
          - listitem [ref=f5e1098]:
            - link "Aide et contact" [ref=f5e1099] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e1100]:
            - link "Conditions générales" [ref=f5e1101] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e1102]:
            - link "Confidentialité" [ref=f5e1103] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e1104]:
            - link "Mentions légales" [ref=f5e1105] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e1106]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e1107]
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
  108 |                             const checks = await runResponsiveChecks(page, { width: size.width, phone: !size.paysage && size.width <= PHONE_MAX_WIDTH });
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
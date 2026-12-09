# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · anonyme >> accueil — Accueil
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de accueil (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "360 px : défilement horizontal (largeur du document 460 px, fenêtre 360 px)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - navigation "Rubriques" [ref=f2e13]:
          - link "Accueil" [ref=f2e14] [cursor=pointer]:
            - /url: /
          - link "Explorer" [ref=f2e15] [cursor=pointer]:
            - /url: /explore
          - link "Mes billets" [ref=f2e16] [cursor=pointer]:
            - /url: /tickets
          - link "Portefeuille" [ref=f2e17] [cursor=pointer]:
            - /url: /wallet
      - link "Rechercher un événement…" [ref=f2e19] [cursor=pointer]:
        - /url: /explore
      - generic [ref=f2e24]:
        - button "Notifications" [ref=f2e26] [cursor=pointer]
        - button "Mon compte" [ref=f2e31] [cursor=pointer]
    - main [ref=f2e39]:
      - generic [ref=f2e41]:
        - generic [ref=f2e42]:
          - region [ref=f2e43]:
            - heading "Sorties à ne pas manquer" [level=2] [ref=f2e44]
            - article "1 sur 5" [ref=f2e46]:
              - generic [ref=f2e48]:
                - paragraph [ref=f2e49]: mer. 9 déc. · 17:00
                - heading [level=3] [ref=f2e50]:
                  - link "Nuit du Sabar — édition d’automne" [ref=f2e51] [cursor=pointer]:
                    - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                - paragraph [ref=f2e52]: Dakar · Esplanade de la Corniche Ouest
                - generic [ref=f2e54]:
                  - generic [ref=f2e55]: Dès
                  - generic [ref=f2e56]: 5 000 F CFA
                - generic [aria-hidden] [ref=f2e57]: Voir l’événement
            - group "Choisir une sortie" [ref=f2e61]:
              - 'button "Sortie 1 sur 5 : Nuit du Sabar — édition d’automne" [ref=f2e62] [cursor=pointer]'
              - 'button "Sortie 2 sur 5 : Nuit des tables c49052" [ref=f2e65] [cursor=pointer]'
              - 'button "Sortie 3 sur 5 : Concert des Lumières de Gorée" [ref=f2e67] [cursor=pointer]'
              - 'button "Sortie 4 sur 5 : Combat de la barre B 075787" [ref=f2e69] [cursor=pointer]'
              - 'button "Sortie 5 sur 5 : Combat de la barre A 075787" [ref=f2e71] [cursor=pointer]'
          - region [ref=f2e73]:
            - heading "Vos prochaines sorties au Sénégal" [level=1] [ref=f2e74]
            - paragraph [ref=f2e75]: "Concerts, festivals, soirées et sorties en famille : choisissez votre place, payez avec Wave ou Orange Money et entrez avec le billet de votre téléphone."
            - search [ref=f2e76]:
              - generic [ref=f2e77]: Rechercher un événement
              - searchbox "Rechercher un événement" [ref=f2e79]
              - button "Rechercher" [ref=f2e80] [cursor=pointer]
          - generic [ref=f2e81]:
            - navigation "Services" [ref=f2e82]:
              - list [ref=f2e83]:
                - listitem [ref=f2e84]:
                  - link "Événements Concerts, festivals, soirées" [ref=f2e85] [cursor=pointer]:
                    - /url: /explore
                    - generic [ref=f2e89]:
                      - generic [ref=f2e90]: Événements
                      - generic [ref=f2e91]: Concerts, festivals, soirées
            - navigation [ref=f2e92]:
              - heading "Quand sortez-vous ?" [level=2] [ref=f2e93]
              - list [ref=f2e94]:
                - listitem [ref=f2e95]:
                  - link "Ce soir 5 sorties" [ref=f2e96] [cursor=pointer]:
                    - /url: /explore?quand=soir
                    - generic [ref=f2e100]:
                      - generic [ref=f2e101]: Ce soir
                      - generic [ref=f2e103]: 5 sorties
                - listitem [ref=f2e106]:
                  - link "Ce week-end Vendredi à dimanche" [ref=f2e107] [cursor=pointer]:
                    - /url: /explore?quand=weekend
                    - generic [ref=f2e112]:
                      - generic [ref=f2e113]: Ce week-end
                      - generic [ref=f2e115]: Vendredi à dimanche
          - region [ref=f2e118]:
            - heading "Acheter en confiance" [level=2] [ref=f2e119]
            - list [ref=f2e120]:
              - listitem [ref=f2e121]:
                - generic [ref=f2e126]:
                  - generic [ref=f2e127]: Wave et Orange Money
                  - generic [ref=f2e128]: Payez depuis votre téléphone, sans carte bancaire.
              - listitem [ref=f2e129]:
                - generic [ref=f2e134]:
                  - generic [ref=f2e135]: Confirmation par SMS
                  - generic [ref=f2e136]: Et par e-mail si votre compte en a un ; vos billets sont dans « Mes billets ».
              - listitem [ref=f2e137]:
                - generic [ref=f2e143]:
                  - generic [ref=f2e144]: Remboursé si annulé
                  - generic [ref=f2e145]: Prix et frais compris, versés sur le compte qui a payé.
              - listitem [ref=f2e146]:
                - link "Aide et contact Une question ? Joignez l’équipe Event Village." [ref=f2e147] [cursor=pointer]:
                  - /url: /aide
                  - generic [ref=f2e156]:
                    - generic [ref=f2e157]: Aide et contact
                    - generic [ref=f2e158]: Une question ? Joignez l’équipe Event Village.
        - region [ref=f2e159]:
          - generic [ref=f2e161]:
            - heading "En ce moment" [level=2] [ref=f2e162]
            - paragraph [ref=f2e163]: Ces événements ont déjà commencé.
          - list [ref=f2e164]:
            - listitem [ref=f2e165]:
              - article [ref=f2e166]:
                - generic [ref=f2e167]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 5d02cb6b" [ref=f2e168] [cursor=pointer]'
                - generic [ref=f2e171]:
                  - paragraph [ref=f2e172]: Concerts & Musique
                  - heading [level=3] [ref=f2e173]:
                    - link "Soirée en cours 5d02cb6b" [ref=f2e174] [cursor=pointer]:
                      - /url: /events/38814ba3-4875-4d2d-9e33-2f6d5f37a4c4
                  - paragraph [ref=f2e175]:
                    - generic [ref=f2e178]: mer. 9 déc. · 15:58
                  - paragraph [ref=f2e179]:
                    - generic [ref=f2e183]: Dakar · Esplanade de test
                  - paragraph [ref=f2e184]:
                    - generic [ref=f2e185]:
                      - generic [ref=f2e186]: Dès
                      - generic [ref=f2e187]: 5 000 F CFA
            - listitem [ref=f2e188]:
              - article [ref=f2e189]:
                - generic [ref=f2e190]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 73612790" [ref=f2e191] [cursor=pointer]'
                - generic [ref=f2e194]:
                  - paragraph [ref=f2e195]: Concerts & Musique
                  - heading [level=3] [ref=f2e196]:
                    - link "Soirée en cours 73612790" [ref=f2e197] [cursor=pointer]:
                      - /url: /events/6ff7531b-f78c-44b6-a0c3-986457fca1c0
                  - paragraph [ref=f2e198]:
                    - generic [ref=f2e201]: mer. 9 déc. · 15:58
                  - paragraph [ref=f2e202]:
                    - generic [ref=f2e206]: Dakar · Esplanade de test
                  - paragraph [ref=f2e207]:
                    - generic [ref=f2e208]:
                      - generic [ref=f2e209]: Dès
                      - generic [ref=f2e210]: 5 000 F CFA
            - listitem [ref=f2e211]:
              - article [ref=f2e212]:
                - generic [ref=f2e213]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 39478dec" [ref=f2e214] [cursor=pointer]'
                - generic [ref=f2e217]:
                  - paragraph [ref=f2e218]: Concerts & Musique
                  - heading [level=3] [ref=f2e219]:
                    - link "Soirée en cours 39478dec" [ref=f2e220] [cursor=pointer]:
                      - /url: /events/ef37ff6a-f6fb-4b85-8406-d758033c82d5
                  - paragraph [ref=f2e221]:
                    - generic [ref=f2e224]: mer. 9 déc. · 15:58
                  - paragraph [ref=f2e225]:
                    - generic [ref=f2e229]: Dakar · Esplanade de test
                  - paragraph [ref=f2e230]:
                    - generic [ref=f2e231]:
                      - generic [ref=f2e232]: Dès
                      - generic [ref=f2e233]: 5 000 F CFA
        - region [ref=f2e234]:
          - generic [ref=f2e235]:
            - generic [ref=f2e236]:
              - heading "Populaires" [level=2] [ref=f2e237]
              - paragraph [ref=f2e238]: Les événements les plus demandés des 7 derniers jours.
            - link "Tout voir" [ref=f2e239] [cursor=pointer]:
              - /url: /explore
          - list [ref=f2e242]:
            - listitem [ref=f2e243]:
              - article [ref=f2e244]:
                - generic [ref=f2e245]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f2e246] [cursor=pointer]'
                - generic [ref=f2e249]:
                  - paragraph [ref=f2e250]: Concerts & Musique
                  - heading [level=3] [ref=f2e251]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f2e252] [cursor=pointer]:
                      - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                  - paragraph [ref=f2e253]:
                    - generic [ref=f2e256]: mer. 9 déc. · 17:00
                  - paragraph [ref=f2e257]:
                    - generic [ref=f2e261]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f2e262]:
                    - generic [ref=f2e263]:
                      - generic [ref=f2e264]: Dès
                      - generic [ref=f2e265]: 5 000 F CFA
            - listitem [ref=f2e266]:
              - article [ref=f2e267]:
                - generic [ref=f2e268]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée des tables 57ec1e" [ref=f2e269] [cursor=pointer]'
                - generic [ref=f2e272]:
                  - paragraph [ref=f2e273]: Concerts & Musique
                  - heading [level=3] [ref=f2e274]:
                    - link "Soirée des tables 57ec1e" [ref=f2e275] [cursor=pointer]:
                      - /url: /events/a49ce773-08f0-4cd1-9529-8dd3d827814d
                  - paragraph [ref=f2e276]:
                    - generic [ref=f2e279]: jeu. 10 déc. · 18:22
                  - paragraph [ref=f2e280]:
                    - generic [ref=f2e284]: Dakar · Terrasse des Almadies
                  - paragraph [ref=f2e285]:
                    - generic [ref=f2e286]:
                      - generic [ref=f2e287]: Dès
                      - generic [ref=f2e288]: 5 000 F CFA
            - listitem [ref=f2e289]:
              - article [ref=f2e290]:
                - generic [ref=f2e291]:
                  - generic: En cours
                  - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f2e292] [cursor=pointer]'
                - generic [ref=f2e295]:
                  - paragraph [ref=f2e296]: Festivals
                  - heading [level=3] [ref=f2e297]:
                    - link "Festival Jazz sur le Fleuve" [ref=f2e298] [cursor=pointer]:
                      - /url: /events/b3f5c4be-9971-44fb-bd7f-efeb35c916a8
                  - paragraph [ref=f2e299]:
                    - generic [ref=f2e302]: lun. 21 déc. · 18:00
                  - paragraph [ref=f2e303]:
                    - generic [ref=f2e307]: Saint-Louis · Quai des Pêcheurs
                  - paragraph [ref=f2e308]:
                    - generic [ref=f2e309]:
                      - generic [ref=f2e310]: Dès
                      - generic [ref=f2e311]: 7 500 F CFA
            - listitem [ref=f2e312]:
              - article [ref=f2e313]:
                - generic [ref=f2e314]:
                  - generic: En cours
                  - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f2e315] [cursor=pointer]'
                - generic [ref=f2e318]:
                  - paragraph [ref=f2e319]: Gastronomie & Tables
                  - heading [level=3] [ref=f2e320]:
                    - link "Marché gourmand de la Petite-Côte" [ref=f2e321] [cursor=pointer]:
                      - /url: /events/0f28d948-820f-4e37-9e28-35a93f251a33
                  - paragraph [ref=f2e322]:
                    - generic [ref=f2e325]: lun. 14 déc. · 10:00
                  - paragraph [ref=f2e326]:
                    - generic [ref=f2e330]: Mbour · Place du Marché Central
                  - paragraph [ref=f2e331]:
                    - generic [ref=f2e332]:
                      - generic [ref=f2e333]: Dès
                      - generic [ref=f2e334]: 1 000 F CFA
            - listitem [ref=f2e335]:
              - article [ref=f2e336]:
                - generic [ref=f2e337]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=f2e338] [cursor=pointer]'
                - generic [ref=f2e341]:
                  - paragraph [ref=f2e342]: Concerts & Musique
                  - heading [level=3] [ref=f2e343]:
                    - link "Nuit du slam de Kaolack" [ref=f2e344] [cursor=pointer]:
                      - /url: /events/52230c31-a24d-4bca-a571-1b06ed26326c
                  - paragraph [ref=f2e345]:
                    - generic [ref=f2e348]: jeu. 10 déc. · 21:00
                  - paragraph [ref=f2e349]:
                    - generic [ref=f2e353]: Kaolack · Centre culturel régional
                  - generic [ref=f2e354]: Dernières places
                  - paragraph [ref=f2e357]:
                    - generic [ref=f2e358]:
                      - generic [ref=f2e359]: Dès
                      - generic [ref=f2e360]: 3 000 F CFA
            - listitem [ref=f2e361]:
              - article [ref=f2e362]:
                - generic [ref=f2e363]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables c49052" [ref=f2e364] [cursor=pointer]'
                - generic [ref=f2e367]:
                  - paragraph [ref=f2e368]: Concerts & Musique
                  - heading [level=3] [ref=f2e369]:
                    - link "Nuit des tables c49052" [ref=f2e370] [cursor=pointer]:
                      - /url: /events/a9eae6e1-7864-483f-a57f-fff580b55c31
                  - paragraph [ref=f2e371]:
                    - generic [ref=f2e374]: mer. 9 déc. · 17:22
                  - paragraph [ref=f2e375]:
                    - generic [ref=f2e379]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f2e380]:
                    - generic [ref=f2e381]:
                      - generic [ref=f2e382]: Dès
                      - generic [ref=f2e383]: 5 000 F CFA
            - listitem [ref=f2e384]:
              - article [ref=f2e385]:
                - generic [ref=f2e386]:
                  - generic: En cours
                  - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f2e387] [cursor=pointer]'
                - generic [ref=f2e390]:
                  - paragraph [ref=f2e391]: Salles & Réceptions
                  - heading [level=3] [ref=f2e392]:
                    - link "Gala des entrepreneurs du Saloum" [ref=f2e393] [cursor=pointer]:
                      - /url: /events/f5e2f1d5-0cb9-4832-bbe0-7ff9867df221
                  - paragraph [ref=f2e394]:
                    - generic [ref=f2e397]: mer. 30 déc. · 19:30
                  - paragraph [ref=f2e398]:
                    - generic [ref=f2e402]: Kaolack · Salle des Palétuviers
                  - paragraph [ref=f2e403]:
                    - generic [ref=f2e404]:
                      - generic [ref=f2e405]: Dès
                      - generic [ref=f2e406]: 10 000 F CFA
            - listitem [ref=f2e407]:
              - article [ref=f2e408]:
                - generic [ref=f2e409]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f2e410] [cursor=pointer]'
                - generic [ref=f2e413]:
                  - paragraph [ref=f2e414]: Concerts & Musique
                  - heading [level=3] [ref=f2e415]:
                    - link "Concert des Lumières de Gorée" [ref=f2e416] [cursor=pointer]:
                      - /url: /events/dc881122-d316-45a8-b1dc-c830add7466f
                  - paragraph [ref=f2e417]:
                    - generic [ref=f2e420]: jeu. 10 déc. · 12:15
                  - paragraph [ref=f2e421]:
                    - generic [ref=f2e425]: Gorée · Place du Gouvernement
                  - paragraph [ref=f2e426]:
                    - generic [ref=f2e427]:
                      - generic [ref=f2e428]: Dès
                      - generic [ref=f2e429]: 6 000 F CFA
            - listitem [ref=f2e430]:
              - article [ref=f2e431]:
                - generic [ref=f2e432]:
                  - generic: En cours
                  - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f2e433] [cursor=pointer]'
                - generic [ref=f2e436]:
                  - paragraph [ref=f2e437]: Salles & Réceptions
                  - heading [level=3] [ref=f2e438]:
                    - link "Dîner-spectacle au bord du Saloum" [ref=f2e439] [cursor=pointer]:
                      - /url: /events/504c1808-2327-4bf1-9adb-963935f2fc34
                  - paragraph [ref=f2e440]:
                    - generic [ref=f2e443]: jeu. 17 déc. · 20:00
                  - paragraph [ref=f2e444]:
                    - generic [ref=f2e448]: Foundiougne · Terrasse des Pirogues
                  - paragraph [ref=f2e449]:
                    - generic [ref=f2e450]:
                      - generic [ref=f2e451]: Dès
                      - generic [ref=f2e452]: 25 000 F CFA
        - region [ref=f2e453]:
          - generic [ref=f2e454]:
            - generic [ref=f2e455]:
              - heading "Cette semaine" [level=2] [ref=f2e456]
              - paragraph [ref=f2e457]: Aujourd’hui et les six prochains jours.
            - link "Tout voir (18)" [ref=f2e458] [cursor=pointer]:
              - /url: /explore?quand=semaine
          - list [ref=f2e461]:
            - listitem [ref=f2e462]:
              - article [ref=f2e463]:
                - generic [ref=f2e464]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 5d02cb6b" [ref=f2e465] [cursor=pointer]'
                - generic [ref=f2e468]:
                  - paragraph [ref=f2e469]: Concerts & Musique
                  - heading [level=3] [ref=f2e470]:
                    - link "Soirée en cours 5d02cb6b" [ref=f2e471] [cursor=pointer]:
                      - /url: /events/38814ba3-4875-4d2d-9e33-2f6d5f37a4c4
                  - paragraph [ref=f2e472]:
                    - generic [ref=f2e475]: mer. 9 déc. · 15:58
                  - paragraph [ref=f2e476]:
                    - generic [ref=f2e480]: Dakar · Esplanade de test
                  - paragraph [ref=f2e481]:
                    - generic [ref=f2e482]:
                      - generic [ref=f2e483]: Dès
                      - generic [ref=f2e484]: 5 000 F CFA
            - listitem [ref=f2e485]:
              - article [ref=f2e486]:
                - generic [ref=f2e487]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 73612790" [ref=f2e488] [cursor=pointer]'
                - generic [ref=f2e491]:
                  - paragraph [ref=f2e492]: Concerts & Musique
                  - heading [level=3] [ref=f2e493]:
                    - link "Soirée en cours 73612790" [ref=f2e494] [cursor=pointer]:
                      - /url: /events/6ff7531b-f78c-44b6-a0c3-986457fca1c0
                  - paragraph [ref=f2e495]:
                    - generic [ref=f2e498]: mer. 9 déc. · 15:58
                  - paragraph [ref=f2e499]:
                    - generic [ref=f2e503]: Dakar · Esplanade de test
                  - paragraph [ref=f2e504]:
                    - generic [ref=f2e505]:
                      - generic [ref=f2e506]: Dès
                      - generic [ref=f2e507]: 5 000 F CFA
            - listitem [ref=f2e508]:
              - article [ref=f2e509]:
                - generic [ref=f2e510]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 39478dec" [ref=f2e511] [cursor=pointer]'
                - generic [ref=f2e514]:
                  - paragraph [ref=f2e515]: Concerts & Musique
                  - heading [level=3] [ref=f2e516]:
                    - link "Soirée en cours 39478dec" [ref=f2e517] [cursor=pointer]:
                      - /url: /events/ef37ff6a-f6fb-4b85-8406-d758033c82d5
                  - paragraph [ref=f2e518]:
                    - generic [ref=f2e521]: mer. 9 déc. · 15:58
                  - paragraph [ref=f2e522]:
                    - generic [ref=f2e526]: Dakar · Esplanade de test
                  - paragraph [ref=f2e527]:
                    - generic [ref=f2e528]:
                      - generic [ref=f2e529]: Dès
                      - generic [ref=f2e530]: 5 000 F CFA
            - listitem [ref=f2e531]:
              - article [ref=f2e532]:
                - generic [ref=f2e533]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f2e534] [cursor=pointer]'
                - generic [ref=f2e537]:
                  - paragraph [ref=f2e538]: Concerts & Musique
                  - heading [level=3] [ref=f2e539]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f2e540] [cursor=pointer]:
                      - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                  - paragraph [ref=f2e541]:
                    - generic [ref=f2e544]: mer. 9 déc. · 17:00
                  - paragraph [ref=f2e545]:
                    - generic [ref=f2e549]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f2e550]:
                    - generic [ref=f2e551]:
                      - generic [ref=f2e552]: Dès
                      - generic [ref=f2e553]: 5 000 F CFA
            - listitem [ref=f2e554]:
              - article [ref=f2e555]:
                - generic [ref=f2e556]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables c49052" [ref=f2e557] [cursor=pointer]'
                - generic [ref=f2e560]:
                  - paragraph [ref=f2e561]: Concerts & Musique
                  - heading [level=3] [ref=f2e562]:
                    - link "Nuit des tables c49052" [ref=f2e563] [cursor=pointer]:
                      - /url: /events/a9eae6e1-7864-483f-a57f-fff580b55c31
                  - paragraph [ref=f2e564]:
                    - generic [ref=f2e567]: mer. 9 déc. · 17:22
                  - paragraph [ref=f2e568]:
                    - generic [ref=f2e572]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f2e573]:
                    - generic [ref=f2e574]:
                      - generic [ref=f2e575]: Dès
                      - generic [ref=f2e576]: 5 000 F CFA
            - listitem [ref=f2e577]:
              - article [ref=f2e578]:
                - generic [ref=f2e579]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f2e580] [cursor=pointer]'
                - generic [ref=f2e583]:
                  - paragraph [ref=f2e584]: Concerts & Musique
                  - heading [level=3] [ref=f2e585]:
                    - link "Concert des Lumières de Gorée" [ref=f2e586] [cursor=pointer]:
                      - /url: /events/dc881122-d316-45a8-b1dc-c830add7466f
                  - paragraph [ref=f2e587]:
                    - generic [ref=f2e590]: jeu. 10 déc. · 12:15
                  - paragraph [ref=f2e591]:
                    - generic [ref=f2e595]: Gorée · Place du Gouvernement
                  - paragraph [ref=f2e596]:
                    - generic [ref=f2e597]:
                      - generic [ref=f2e598]: Dès
                      - generic [ref=f2e599]: 6 000 F CFA
        - region [ref=f2e600]:
          - generic [ref=f2e601]:
            - heading "Par catégorie" [level=2] [ref=f2e602]
            - list [ref=f2e603]:
              - listitem [ref=f2e604]:
                - link "Concerts & Musique 21" [ref=f2e605] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - text: Concerts & Musique
                  - generic [ref=f2e606]: "21"
              - listitem [ref=f2e607]:
                - link "Festivals 3" [ref=f2e608] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - text: Festivals
                  - generic [ref=f2e609]: "3"
              - listitem [ref=f2e610]:
                - link "Gastronomie & Tables 1" [ref=f2e611] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - text: Gastronomie & Tables
                  - generic [ref=f2e612]: "1"
              - listitem [ref=f2e613]:
                - link "Salles & Réceptions 2" [ref=f2e614] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - text: Salles & Réceptions
                  - generic [ref=f2e615]: "2"
          - generic [ref=f2e616]:
            - generic [ref=f2e617]:
              - heading "Concerts & Musique" [level=3] [ref=f2e618]
              - 'link "Tout voir : Concerts & Musique" [ref=f2e619] [cursor=pointer]':
                - /url: /explore?categorie=CONCERT
                - text: Tout voir
            - list [ref=f2e622]:
              - listitem [ref=f2e623]:
                - article [ref=f2e624]:
                  - generic [ref=f2e625]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 5d02cb6b" [ref=f2e626] [cursor=pointer]'
                  - generic [ref=f2e629]:
                    - paragraph [ref=f2e630]: Concerts & Musique
                    - heading [level=3] [ref=f2e631]:
                      - link "Soirée en cours 5d02cb6b" [ref=f2e632] [cursor=pointer]:
                        - /url: /events/38814ba3-4875-4d2d-9e33-2f6d5f37a4c4
                    - paragraph [ref=f2e633]:
                      - generic [ref=f2e636]: mer. 9 déc. · 15:58
                    - paragraph [ref=f2e637]:
                      - generic [ref=f2e641]: Dakar · Esplanade de test
                    - paragraph [ref=f2e642]:
                      - generic [ref=f2e643]:
                        - generic [ref=f2e644]: Dès
                        - generic [ref=f2e645]: 5 000 F CFA
              - listitem [ref=f2e646]:
                - article [ref=f2e647]:
                  - generic [ref=f2e648]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 73612790" [ref=f2e649] [cursor=pointer]'
                  - generic [ref=f2e652]:
                    - paragraph [ref=f2e653]: Concerts & Musique
                    - heading [level=3] [ref=f2e654]:
                      - link "Soirée en cours 73612790" [ref=f2e655] [cursor=pointer]:
                        - /url: /events/6ff7531b-f78c-44b6-a0c3-986457fca1c0
                    - paragraph [ref=f2e656]:
                      - generic [ref=f2e659]: mer. 9 déc. · 15:58
                    - paragraph [ref=f2e660]:
                      - generic [ref=f2e664]: Dakar · Esplanade de test
                    - paragraph [ref=f2e665]:
                      - generic [ref=f2e666]:
                        - generic [ref=f2e667]: Dès
                        - generic [ref=f2e668]: 5 000 F CFA
              - listitem [ref=f2e669]:
                - article [ref=f2e670]:
                  - generic [ref=f2e671]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 39478dec" [ref=f2e672] [cursor=pointer]'
                  - generic [ref=f2e675]:
                    - paragraph [ref=f2e676]: Concerts & Musique
                    - heading [level=3] [ref=f2e677]:
                      - link "Soirée en cours 39478dec" [ref=f2e678] [cursor=pointer]:
                        - /url: /events/ef37ff6a-f6fb-4b85-8406-d758033c82d5
                    - paragraph [ref=f2e679]:
                      - generic [ref=f2e682]: mer. 9 déc. · 15:58
                    - paragraph [ref=f2e683]:
                      - generic [ref=f2e687]: Dakar · Esplanade de test
                    - paragraph [ref=f2e688]:
                      - generic [ref=f2e689]:
                        - generic [ref=f2e690]: Dès
                        - generic [ref=f2e691]: 5 000 F CFA
              - listitem [ref=f2e692]:
                - article [ref=f2e693]:
                  - generic [ref=f2e694]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f2e695] [cursor=pointer]'
                  - generic [ref=f2e698]:
                    - paragraph [ref=f2e699]: Concerts & Musique
                    - heading [level=3] [ref=f2e700]:
                      - link "Nuit du Sabar — édition d’automne" [ref=f2e701] [cursor=pointer]:
                        - /url: /events/4c202fca-6ef4-4362-9b38-e074a5d3185e
                    - paragraph [ref=f2e702]:
                      - generic [ref=f2e705]: mer. 9 déc. · 17:00
                    - paragraph [ref=f2e706]:
                      - generic [ref=f2e710]: Dakar · Esplanade de la Corniche Ouest
                    - paragraph [ref=f2e711]:
                      - generic [ref=f2e712]:
                        - generic [ref=f2e713]: Dès
                        - generic [ref=f2e714]: 5 000 F CFA
          - generic [ref=f2e715]:
            - generic [ref=f2e716]:
              - heading "Festivals" [level=3] [ref=f2e717]
              - 'link "Tout voir : Festivals" [ref=f2e718] [cursor=pointer]':
                - /url: /explore?categorie=FESTIVAL
                - text: Tout voir
            - list [ref=f2e721]:
              - listitem [ref=f2e722]:
                - article [ref=f2e723]:
                  - generic [ref=f2e724]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f2e725] [cursor=pointer]'
                  - generic [ref=f2e728]:
                    - paragraph [ref=f2e729]: Festivals
                    - heading [level=3] [ref=f2e730]:
                      - link "Festival Jazz sur le Fleuve" [ref=f2e731] [cursor=pointer]:
                        - /url: /events/b3f5c4be-9971-44fb-bd7f-efeb35c916a8
                    - paragraph [ref=f2e732]:
                      - generic [ref=f2e735]: lun. 21 déc. · 18:00
                    - paragraph [ref=f2e736]:
                      - generic [ref=f2e740]: Saint-Louis · Quai des Pêcheurs
                    - paragraph [ref=f2e741]:
                      - generic [ref=f2e742]:
                        - generic [ref=f2e743]: Dès
                        - generic [ref=f2e744]: 7 500 F CFA
              - listitem [ref=f2e745]:
                - article [ref=f2e746]:
                  - generic [ref=f2e747]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival des rythmes de Casamance" [ref=f2e748] [cursor=pointer]'
                  - generic [ref=f2e751]:
                    - paragraph [ref=f2e752]: Festivals
                    - heading [level=3] [ref=f2e753]:
                      - link "Festival des rythmes de Casamance" [ref=f2e754] [cursor=pointer]:
                        - /url: /events/26c78ec8-04ab-42ba-b8c6-8fdde6cb6ced
                    - paragraph [ref=f2e755]:
                      - generic [ref=f2e758]: lun. 4 janv. · 17:00
                    - paragraph [ref=f2e759]:
                      - generic [ref=f2e763]: Ziguinchor · Esplanade du Port
                    - paragraph [ref=f2e764]:
                      - generic [ref=f2e765]:
                        - generic [ref=f2e766]: Dès
                        - generic [ref=f2e767]: 5 000 F CFA
              - listitem [ref=f2e768]:
                - article [ref=f2e769]:
                  - generic [ref=f2e770]:
                    - generic: En cours
                    - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=f2e771] [cursor=pointer]'
                  - generic [ref=f2e774]:
                    - paragraph [ref=f2e775]: Festivals
                    - heading [level=3] [ref=f2e776]:
                      - link "Carnaval des enfants de Saly" [ref=f2e777] [cursor=pointer]:
                        - /url: /events/f2b73198-ad5f-4d14-951f-6294407d3c6f
                    - paragraph [ref=f2e778]:
                      - generic [ref=f2e781]: ven. 8 janv. · 15:00
                    - paragraph [ref=f2e782]:
                      - generic [ref=f2e786]: Saly · Promenade des Filaos
                    - paragraph [ref=f2e787]:
                      - generic [ref=f2e788]:
                        - generic [ref=f2e789]: Dès
                        - generic [ref=f2e790]: 2 000 F CFA
          - generic [ref=f2e791]:
            - generic [ref=f2e792]:
              - heading "Gastronomie & Tables" [level=3] [ref=f2e793]
              - 'link "Tout voir : Gastronomie & Tables" [ref=f2e794] [cursor=pointer]':
                - /url: /explore?categorie=FOOD
                - text: Tout voir
            - list [ref=f2e797]:
              - listitem [ref=f2e798]:
                - article [ref=f2e799]:
                  - generic [ref=f2e800]:
                    - generic: En cours
                    - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f2e801] [cursor=pointer]'
                  - generic [ref=f2e804]:
                    - paragraph [ref=f2e805]: Gastronomie & Tables
                    - heading [level=3] [ref=f2e806]:
                      - link "Marché gourmand de la Petite-Côte" [ref=f2e807] [cursor=pointer]:
                        - /url: /events/0f28d948-820f-4e37-9e28-35a93f251a33
                    - paragraph [ref=f2e808]:
                      - generic [ref=f2e811]: lun. 14 déc. · 10:00
                    - paragraph [ref=f2e812]:
                      - generic [ref=f2e816]: Mbour · Place du Marché Central
                    - paragraph [ref=f2e817]:
                      - generic [ref=f2e818]:
                        - generic [ref=f2e819]: Dès
                        - generic [ref=f2e820]: 1 000 F CFA
          - generic [ref=f2e821]:
            - generic [ref=f2e822]:
              - heading "Salles & Réceptions" [level=3] [ref=f2e823]
              - 'link "Tout voir : Salles & Réceptions" [ref=f2e824] [cursor=pointer]':
                - /url: /explore?categorie=SALLE
                - text: Tout voir
            - list [ref=f2e827]:
              - listitem [ref=f2e828]:
                - article [ref=f2e829]:
                  - generic [ref=f2e830]:
                    - generic: En cours
                    - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f2e831] [cursor=pointer]'
                  - generic [ref=f2e834]:
                    - paragraph [ref=f2e835]: Salles & Réceptions
                    - heading [level=3] [ref=f2e836]:
                      - link "Dîner-spectacle au bord du Saloum" [ref=f2e837] [cursor=pointer]:
                        - /url: /events/504c1808-2327-4bf1-9adb-963935f2fc34
                    - paragraph [ref=f2e838]:
                      - generic [ref=f2e841]: jeu. 17 déc. · 20:00
                    - paragraph [ref=f2e842]:
                      - generic [ref=f2e846]: Foundiougne · Terrasse des Pirogues
                    - paragraph [ref=f2e847]:
                      - generic [ref=f2e848]:
                        - generic [ref=f2e849]: Dès
                        - generic [ref=f2e850]: 25 000 F CFA
              - listitem [ref=f2e851]:
                - article [ref=f2e852]:
                  - generic [ref=f2e853]:
                    - generic: En cours
                    - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f2e854] [cursor=pointer]'
                  - generic [ref=f2e857]:
                    - paragraph [ref=f2e858]: Salles & Réceptions
                    - heading [level=3] [ref=f2e859]:
                      - link "Gala des entrepreneurs du Saloum" [ref=f2e860] [cursor=pointer]:
                        - /url: /events/f5e2f1d5-0cb9-4832-bbe0-7ff9867df221
                    - paragraph [ref=f2e861]:
                      - generic [ref=f2e864]: mer. 30 déc. · 19:30
                    - paragraph [ref=f2e865]:
                      - generic [ref=f2e869]: Kaolack · Salle des Palétuviers
                    - paragraph [ref=f2e870]:
                      - generic [ref=f2e871]:
                        - generic [ref=f2e872]: Dès
                        - generic [ref=f2e873]: 10 000 F CFA
        - region [ref=f2e874]:
          - generic [ref=f2e875]:
            - generic [ref=f2e876]:
              - heading "Près de chez vous" [level=2] [ref=f2e877]
              - paragraph [ref=f2e878]: Les prochains événements dans votre ville.
            - generic [ref=f2e879]:
              - generic [ref=f2e880]: Votre ville
              - combobox "Votre ville" [ref=f2e883] [cursor=pointer]:
                - option "Choisir une ville" [disabled] [selected]
                - option "Dakar"
                - option "Foundiougne"
                - option "Gorée"
                - option "Kaolack"
                - option "Mbour"
                - option "Saint-Louis"
                - option "Saly"
                - option "Ziguinchor"
          - generic [ref=f2e884]:
            - heading "Choisissez votre ville" [level=3] [ref=f2e889]
            - paragraph [ref=f2e890]: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
        - region [ref=f2e891]:
          - generic [ref=f2e892]:
            - generic [ref=f2e893]:
              - heading "Partout au Sénégal" [level=2] [ref=f2e894]
              - paragraph [ref=f2e895]: Les événements à venir, sur la carte du Sénégal.
            - link "Ouvrir la carte" [ref=f2e896] [cursor=pointer]:
              - /url: /explore?vue=carte
        - region [ref=f2e902]:
          - heading "Comment ça marche" [level=2] [ref=f2e903]
          - list [ref=f2e904]:
            - listitem [ref=f2e905]:
              - generic [aria-hidden] [ref=f2e906]: "1"
              - generic [ref=f2e907]:
                - paragraph [ref=f2e908]:
                  - generic [ref=f2e909]: "Étape 1 :"
                  - text: Choisissez
                - paragraph [ref=f2e910]: Trouvez votre sortie, puis le nombre et le type de places.
            - listitem [ref=f2e911]:
              - generic [aria-hidden] [ref=f2e912]: "2"
              - generic [ref=f2e913]:
                - paragraph [ref=f2e914]:
                  - generic [ref=f2e915]: "Étape 2 :"
                  - text: Payez
                - paragraph [ref=f2e916]: Avec Wave ou Orange Money, depuis votre téléphone.
            - listitem [ref=f2e917]:
              - generic [aria-hidden] [ref=f2e918]: "3"
              - generic [ref=f2e919]:
                - paragraph [ref=f2e920]:
                  - generic [ref=f2e921]: "Étape 3 :"
                  - text: Entrez
                - paragraph [ref=f2e922]: "Montrez votre billet dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas."
          - link "Explorer les sorties" [ref=f2e923] [cursor=pointer]:
            - /url: /explore
        - region [ref=f2e928]:
          - generic [ref=f2e935]:
            - heading "Invitez vos proches" [level=2] [ref=f2e936]
            - paragraph [ref=f2e937]:
              - text: "Partagez votre lien : vous recevez"
              - strong [ref=f2e938]: 5 %
              - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
              - strong [ref=f2e939]: 12 mois
              - text: ", et"
              - strong [ref=f2e940]: 2 %
              - text: sur ceux des personnes qu’ils invitent.
          - link "Obtenir mon lien" [ref=f2e941] [cursor=pointer]:
            - /url: /wallet
        - region [ref=f2e946]:
          - generic [ref=f2e947]:
            - paragraph [ref=f2e948]: Organisateurs
            - heading "Vous organisez des événements ? Vendez vos billets avec Event Village." [level=2] [ref=f2e949]
            - list [ref=f2e950]:
              - listitem [ref=f2e951]:
                - generic [ref=f2e955]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
              - listitem [ref=f2e956]:
                - generic [ref=f2e960]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
              - listitem [ref=f2e961]:
                - generic [ref=f2e965]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
            - link "Vendre mes billets" [ref=f2e967] [cursor=pointer]:
              - /url: /partner/register
  - contentinfo [ref=f2e973]:
    - heading "Pied de page" [level=2] [ref=f2e974]
    - generic [ref=f2e975]:
      - generic [ref=f2e976]:
        - paragraph [ref=f2e977]: Event Village
        - paragraph [ref=f2e978]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e979]:
        - paragraph [ref=f2e980]: Sortir
        - list [ref=f2e981]:
          - listitem [ref=f2e982]:
            - link "Explorer les événements" [ref=f2e983] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e984]:
            - link "Aujourd’hui" [ref=f2e985] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e986]:
            - link "Ce week-end" [ref=f2e987] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e988]:
            - link "Événements gratuits" [ref=f2e989] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e990]:
        - paragraph [ref=f2e991]: Services
        - list [ref=f2e992]:
          - listitem [ref=f2e993]:
            - link "Billetterie" [ref=f2e994] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e995]:
            - link "Salles de fête" [ref=f2e996] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e997]:
            - link "Restaurants et tables" [ref=f2e998] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e999]:
        - paragraph [ref=f2e1000]: Mon compte
        - list [ref=f2e1001]:
          - listitem [ref=f2e1002]:
            - link "Mes billets" [ref=f2e1003] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e1004]:
            - link "Mes commandes" [ref=f2e1005] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e1006]:
            - link "Notifications" [ref=f2e1007] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e1008]:
            - link "Mon profil" [ref=f2e1009] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e1010]:
        - paragraph [ref=f2e1011]: Professionnels
        - list [ref=f2e1012]:
          - listitem [ref=f2e1013]:
            - link "Vendre mes billets" [ref=f2e1014] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e1015]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e1016] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e1017]:
        - paragraph [ref=f2e1018]: Event Village
        - list [ref=f2e1019]:
          - listitem [ref=f2e1020]:
            - link "Aide et contact" [ref=f2e1021] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e1022]:
            - link "Conditions générales" [ref=f2e1023] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e1024]:
            - link "Confidentialité" [ref=f2e1025] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e1026]:
            - link "Mentions légales" [ref=f2e1027] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e1028]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f2e1029]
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
      |                                                                                        ^ Error: contrôles responsive de accueil (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
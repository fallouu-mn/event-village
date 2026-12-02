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
+ Received  + 5

- Array []
+ Array [
+   "360 px : texte hors de l’écran : p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » de 191 à 456 px (fenêtre 360 px)",
+   "360 px : texte tronqué sans le texte entier : h3.mt-1.line-clamp-2 « Nuit du Sabar — édition d’automne » (lignes limitées, texte entier absent) ; p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » (points de suspension, texte entier absent)",
+   "360 px : textes qui se chevauchent : a.rounded-sm « Nuit du Sabar — édition d’automne » sur p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » (96×18 px)",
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
            - generic [ref=f2e45]:
              - article "1 sur 5" [ref=f2e46]:
                - generic [ref=f2e48]:
                  - paragraph [ref=f2e49]: mer. 2 déc. · 14:00
                  - heading [level=3] [ref=f2e50]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f2e51] [cursor=pointer]:
                      - /url: /events/eb03e895-cf09-499e-8f25-2298d865fa50
                  - paragraph [ref=f2e52]: Dakar · Esplanade de la Corniche Ouest
                  - generic [ref=f2e54]:
                    - generic [ref=f2e55]: Dès
                    - generic [ref=f2e56]: 5 000 F CFA
                  - generic [aria-hidden] [ref=f2e57]: Voir l’événement
              - article [aria-hidden] [ref=f2e60]:
                - generic [ref=f2e62]:
                  - paragraph [ref=f2e63]: mer. 2 déc. · 14:14
                  - heading [level=3] [ref=f2e64]:
                    - link [ref=f2e65] [cursor=pointer]:
                      - /url: /events/4723ea3f-63e8-415c-8049-59f4f47e5346
                      - text: Nuit des tables 2eb666
                  - paragraph [ref=f2e66]: Dakar · Terrasse de la Corniche
                  - generic [ref=f2e68]:
                    - generic [ref=f2e69]: Dès
                    - generic [ref=f2e70]: 5 000 F CFA
                  - generic [aria-hidden] [ref=f2e71]: Voir l’événement
            - group "Choisir une sortie" [ref=f2e75]:
              - 'button "Sortie 1 sur 5 : Nuit du Sabar — édition d’automne" [ref=f2e76] [cursor=pointer]'
              - 'button "Sortie 2 sur 5 : Nuit des tables 2eb666" [ref=f2e79] [cursor=pointer]'
              - 'button "Sortie 3 sur 5 : Concert des Lumières de Gorée" [ref=f2e81] [cursor=pointer]'
              - 'button "Sortie 4 sur 5 : Soirée des tables 4edd3b" [ref=f2e83] [cursor=pointer]'
              - 'button "Sortie 5 sur 5 : Brunch des tables 4edd3b" [ref=f2e85] [cursor=pointer]'
          - region [ref=f2e87]:
            - heading "Vos prochaines sorties au Sénégal" [level=1] [ref=f2e88]
            - paragraph [ref=f2e89]: "Concerts, festivals, soirées et sorties en famille : choisissez votre place, payez avec Wave ou Orange Money et entrez avec le billet de votre téléphone."
            - search [ref=f2e90]:
              - generic [ref=f2e91]: Rechercher un événement
              - searchbox "Rechercher un événement" [ref=f2e93]
              - button "Rechercher" [ref=f2e94] [cursor=pointer]
          - generic [ref=f2e95]:
            - navigation "Services" [ref=f2e96]:
              - list [ref=f2e97]:
                - listitem [ref=f2e98]:
                  - link "Événements Concerts, festivals, soirées" [ref=f2e99] [cursor=pointer]:
                    - /url: /explore
                    - generic [ref=f2e103]:
                      - generic [ref=f2e104]: Événements
                      - generic [ref=f2e105]: Concerts, festivals, soirées
            - navigation [ref=f2e106]:
              - heading "Quand sortez-vous ?" [level=2] [ref=f2e107]
              - list [ref=f2e108]:
                - listitem [ref=f2e109]:
                  - link "Ce soir 5 sorties" [ref=f2e110] [cursor=pointer]:
                    - /url: /explore?quand=soir
                    - generic [ref=f2e114]:
                      - generic [ref=f2e115]: Ce soir
                      - generic [ref=f2e117]: 5 sorties
                - listitem [ref=f2e120]:
                  - link "Ce week-end Vendredi à dimanche" [ref=f2e121] [cursor=pointer]:
                    - /url: /explore?quand=weekend
                    - generic [ref=f2e126]:
                      - generic [ref=f2e127]: Ce week-end
                      - generic [ref=f2e129]: Vendredi à dimanche
          - region [ref=f2e132]:
            - heading "Acheter en confiance" [level=2] [ref=f2e133]
            - list [ref=f2e134]:
              - listitem [ref=f2e135]:
                - generic [ref=f2e140]:
                  - generic [ref=f2e141]: Wave et Orange Money
                  - generic [ref=f2e142]: Payez depuis votre téléphone, sans carte bancaire.
              - listitem [ref=f2e143]:
                - generic [ref=f2e148]:
                  - generic [ref=f2e149]: Confirmation par SMS
                  - generic [ref=f2e150]: Et par e-mail si votre compte en a un ; vos billets sont dans « Mes billets ».
              - listitem [ref=f2e151]:
                - generic [ref=f2e157]:
                  - generic [ref=f2e158]: Remboursé si annulé
                  - generic [ref=f2e159]: Prix et frais compris, versés sur le compte qui a payé.
              - listitem [ref=f2e160]:
                - link "Aide et contact Une question ? Joignez l’équipe Event Village." [ref=f2e161] [cursor=pointer]:
                  - /url: /aide
                  - generic [ref=f2e170]:
                    - generic [ref=f2e171]: Aide et contact
                    - generic [ref=f2e172]: Une question ? Joignez l’équipe Event Village.
        - region [ref=f2e173]:
          - generic [ref=f2e175]:
            - heading "En ce moment" [level=2] [ref=f2e176]
            - paragraph [ref=f2e177]: Ces événements ont déjà commencé.
          - list [ref=f2e178]:
            - listitem [ref=f2e179]:
              - article [ref=f2e180]:
                - generic [ref=f2e181]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 2ec6ecf2" [ref=f2e182] [cursor=pointer]'
                - generic [ref=f2e185]:
                  - paragraph [ref=f2e186]: Concerts & Musique
                  - heading [level=3] [ref=f2e187]:
                    - link "Soirée en cours 2ec6ecf2" [ref=f2e188] [cursor=pointer]:
                      - /url: /events/0a756e81-17c9-4b1b-afc6-b983f27a82a1
                  - paragraph [ref=f2e189]:
                    - generic [ref=f2e192]: mer. 2 déc. · 12:50
                  - paragraph [ref=f2e193]:
                    - generic [ref=f2e197]: Dakar · Esplanade de test
                  - paragraph [ref=f2e198]:
                    - generic [ref=f2e199]:
                      - generic [ref=f2e200]: Dès
                      - generic [ref=f2e201]: 5 000 F CFA
            - listitem [ref=f2e202]:
              - article [ref=f2e203]:
                - generic [ref=f2e204]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours f24bb219" [ref=f2e205] [cursor=pointer]'
                - generic [ref=f2e208]:
                  - paragraph [ref=f2e209]: Concerts & Musique
                  - heading [level=3] [ref=f2e210]:
                    - link "Soirée en cours f24bb219" [ref=f2e211] [cursor=pointer]:
                      - /url: /events/55b69f7e-707d-4e2e-a930-e00bb1ade88e
                  - paragraph [ref=f2e212]:
                    - generic [ref=f2e215]: mer. 2 déc. · 12:50
                  - paragraph [ref=f2e216]:
                    - generic [ref=f2e220]: Dakar · Esplanade de test
                  - paragraph [ref=f2e221]:
                    - generic [ref=f2e222]:
                      - generic [ref=f2e223]: Dès
                      - generic [ref=f2e224]: 5 000 F CFA
            - listitem [ref=f2e225]:
              - article [ref=f2e226]:
                - generic [ref=f2e227]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours ffb8e9e4" [ref=f2e228] [cursor=pointer]'
                - generic [ref=f2e231]:
                  - paragraph [ref=f2e232]: Concerts & Musique
                  - heading [level=3] [ref=f2e233]:
                    - link "Soirée en cours ffb8e9e4" [ref=f2e234] [cursor=pointer]:
                      - /url: /events/c99642de-c5aa-426c-a81c-33c1c5500d03
                  - paragraph [ref=f2e235]:
                    - generic [ref=f2e238]: mer. 2 déc. · 12:50
                  - paragraph [ref=f2e239]:
                    - generic [ref=f2e243]: Dakar · Esplanade de test
                  - paragraph [ref=f2e244]:
                    - generic [ref=f2e245]:
                      - generic [ref=f2e246]: Dès
                      - generic [ref=f2e247]: 5 000 F CFA
        - region [ref=f2e248]:
          - generic [ref=f2e249]:
            - generic [ref=f2e250]:
              - heading "Populaires" [level=2] [ref=f2e251]
              - paragraph [ref=f2e252]: Les événements les plus demandés des 7 derniers jours.
            - link "Tout voir" [ref=f2e253] [cursor=pointer]:
              - /url: /explore
          - list [ref=f2e256]:
            - listitem [ref=f2e257]:
              - article [ref=f2e258]:
                - generic [ref=f2e259]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f2e260] [cursor=pointer]'
                - generic [ref=f2e263]:
                  - paragraph [ref=f2e264]: Concerts & Musique
                  - heading [level=3] [ref=f2e265]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f2e266] [cursor=pointer]:
                      - /url: /events/eb03e895-cf09-499e-8f25-2298d865fa50
                  - paragraph [ref=f2e267]:
                    - generic [ref=f2e270]: mer. 2 déc. · 14:00
                  - paragraph [ref=f2e271]:
                    - generic [ref=f2e275]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f2e276]:
                    - generic [ref=f2e277]:
                      - generic [ref=f2e278]: Dès
                      - generic [ref=f2e279]: 5 000 F CFA
            - listitem [ref=f2e280]:
              - article [ref=f2e281]:
                - generic [ref=f2e282]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée des tables 4edd3b" [ref=f2e283] [cursor=pointer]'
                - generic [ref=f2e286]:
                  - paragraph [ref=f2e287]: Concerts & Musique
                  - heading [level=3] [ref=f2e288]:
                    - link "Soirée des tables 4edd3b" [ref=f2e289] [cursor=pointer]:
                      - /url: /events/9fc71b87-29e4-43b7-b1f3-22f0d7cd41d9
                  - paragraph [ref=f2e290]:
                    - generic [ref=f2e293]: jeu. 3 déc. · 15:14
                  - paragraph [ref=f2e294]:
                    - generic [ref=f2e298]: Dakar · Terrasse des Almadies
                  - paragraph [ref=f2e299]:
                    - generic [ref=f2e300]:
                      - generic [ref=f2e301]: Dès
                      - generic [ref=f2e302]: 5 000 F CFA
            - listitem [ref=f2e303]:
              - article [ref=f2e304]:
                - generic [ref=f2e305]:
                  - generic: En cours
                  - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f2e306] [cursor=pointer]'
                - generic [ref=f2e309]:
                  - paragraph [ref=f2e310]: Festivals
                  - heading [level=3] [ref=f2e311]:
                    - link "Festival Jazz sur le Fleuve" [ref=f2e312] [cursor=pointer]:
                      - /url: /events/899c7a40-1409-48a7-95a3-9ce8b45c947d
                  - paragraph [ref=f2e313]:
                    - generic [ref=f2e316]: lun. 14 déc. · 18:00
                  - paragraph [ref=f2e317]:
                    - generic [ref=f2e321]: Saint-Louis · Quai des Pêcheurs
                  - paragraph [ref=f2e322]:
                    - generic [ref=f2e323]:
                      - generic [ref=f2e324]: Dès
                      - generic [ref=f2e325]: 7 500 F CFA
            - listitem [ref=f2e326]:
              - article [ref=f2e327]:
                - generic [ref=f2e328]:
                  - generic: En cours
                  - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f2e329] [cursor=pointer]'
                - generic [ref=f2e332]:
                  - paragraph [ref=f2e333]: Gastronomie & Tables
                  - heading [level=3] [ref=f2e334]:
                    - link "Marché gourmand de la Petite-Côte" [ref=f2e335] [cursor=pointer]:
                      - /url: /events/4da480c0-3d7d-4975-ae13-1d17c0b186ba
                  - paragraph [ref=f2e336]:
                    - generic [ref=f2e339]: lun. 7 déc. · 10:00
                  - paragraph [ref=f2e340]:
                    - generic [ref=f2e344]: Mbour · Place du Marché Central
                  - paragraph [ref=f2e345]:
                    - generic [ref=f2e346]:
                      - generic [ref=f2e347]: Dès
                      - generic [ref=f2e348]: 1 000 F CFA
            - listitem [ref=f2e349]:
              - article [ref=f2e350]:
                - generic [ref=f2e351]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=f2e352] [cursor=pointer]'
                - generic [ref=f2e355]:
                  - paragraph [ref=f2e356]: Concerts & Musique
                  - heading [level=3] [ref=f2e357]:
                    - link "Nuit du slam de Kaolack" [ref=f2e358] [cursor=pointer]:
                      - /url: /events/1790b512-3a38-4675-8cb7-9bc30cdf7c86
                  - paragraph [ref=f2e359]:
                    - generic [ref=f2e362]: jeu. 3 déc. · 21:00
                  - paragraph [ref=f2e363]:
                    - generic [ref=f2e367]: Kaolack · Centre culturel régional
                  - generic [ref=f2e368]: Dernières places
                  - paragraph [ref=f2e371]:
                    - generic [ref=f2e372]:
                      - generic [ref=f2e373]: Dès
                      - generic [ref=f2e374]: 3 000 F CFA
            - listitem [ref=f2e375]:
              - article [ref=f2e376]:
                - generic [ref=f2e377]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables 2eb666" [ref=f2e378] [cursor=pointer]'
                - generic [ref=f2e381]:
                  - paragraph [ref=f2e382]: Concerts & Musique
                  - heading [level=3] [ref=f2e383]:
                    - link "Nuit des tables 2eb666" [ref=f2e384] [cursor=pointer]:
                      - /url: /events/4723ea3f-63e8-415c-8049-59f4f47e5346
                  - paragraph [ref=f2e385]:
                    - generic [ref=f2e388]: mer. 2 déc. · 14:14
                  - paragraph [ref=f2e389]:
                    - generic [ref=f2e393]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f2e394]:
                    - generic [ref=f2e395]:
                      - generic [ref=f2e396]: Dès
                      - generic [ref=f2e397]: 5 000 F CFA
            - listitem [ref=f2e398]:
              - article [ref=f2e399]:
                - generic [ref=f2e400]:
                  - generic: En cours
                  - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f2e401] [cursor=pointer]'
                - generic [ref=f2e404]:
                  - paragraph [ref=f2e405]: Salles & Réceptions
                  - heading [level=3] [ref=f2e406]:
                    - link "Gala des entrepreneurs du Saloum" [ref=f2e407] [cursor=pointer]:
                      - /url: /events/bc324d9b-2f5d-4d3c-a740-0e4a45c8fa52
                  - paragraph [ref=f2e408]:
                    - generic [ref=f2e411]: mer. 23 déc. · 19:30
                  - paragraph [ref=f2e412]:
                    - generic [ref=f2e416]: Kaolack · Salle des Palétuviers
                  - paragraph [ref=f2e417]:
                    - generic [ref=f2e418]:
                      - generic [ref=f2e419]: Dès
                      - generic [ref=f2e420]: 10 000 F CFA
            - listitem [ref=f2e421]:
              - article [ref=f2e422]:
                - generic [ref=f2e423]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f2e424] [cursor=pointer]'
                - generic [ref=f2e427]:
                  - paragraph [ref=f2e428]: Concerts & Musique
                  - heading [level=3] [ref=f2e429]:
                    - link "Concert des Lumières de Gorée" [ref=f2e430] [cursor=pointer]:
                      - /url: /events/f439c9c5-20d0-40c5-96ce-91bdf039db7f
                  - paragraph [ref=f2e431]:
                    - generic [ref=f2e434]: jeu. 3 déc. · 09:15
                  - paragraph [ref=f2e435]:
                    - generic [ref=f2e439]: Gorée · Place du Gouvernement
                  - paragraph [ref=f2e440]:
                    - generic [ref=f2e441]:
                      - generic [ref=f2e442]: Dès
                      - generic [ref=f2e443]: 6 000 F CFA
            - listitem [ref=f2e444]:
              - article [ref=f2e445]:
                - generic [ref=f2e446]:
                  - generic: En cours
                  - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f2e447] [cursor=pointer]'
                - generic [ref=f2e450]:
                  - paragraph [ref=f2e451]: Salles & Réceptions
                  - heading [level=3] [ref=f2e452]:
                    - link "Dîner-spectacle au bord du Saloum" [ref=f2e453] [cursor=pointer]:
                      - /url: /events/b1e6df1b-443e-4dfd-80c7-7d78785c202a
                  - paragraph [ref=f2e454]:
                    - generic [ref=f2e457]: jeu. 10 déc. · 20:00
                  - paragraph [ref=f2e458]:
                    - generic [ref=f2e462]: Foundiougne · Terrasse des Pirogues
                  - paragraph [ref=f2e463]:
                    - generic [ref=f2e464]:
                      - generic [ref=f2e465]: Dès
                      - generic [ref=f2e466]: 25 000 F CFA
        - region [ref=f2e467]:
          - generic [ref=f2e468]:
            - generic [ref=f2e469]:
              - heading "Cette semaine" [level=2] [ref=f2e470]
              - paragraph [ref=f2e471]: Aujourd’hui et les six prochains jours.
            - link "Tout voir (15)" [ref=f2e472] [cursor=pointer]:
              - /url: /explore?quand=semaine
          - list [ref=f2e475]:
            - listitem [ref=f2e476]:
              - article [ref=f2e477]:
                - generic [ref=f2e478]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 2ec6ecf2" [ref=f2e479] [cursor=pointer]'
                - generic [ref=f2e482]:
                  - paragraph [ref=f2e483]: Concerts & Musique
                  - heading [level=3] [ref=f2e484]:
                    - link "Soirée en cours 2ec6ecf2" [ref=f2e485] [cursor=pointer]:
                      - /url: /events/0a756e81-17c9-4b1b-afc6-b983f27a82a1
                  - paragraph [ref=f2e486]:
                    - generic [ref=f2e489]: mer. 2 déc. · 12:50
                  - paragraph [ref=f2e490]:
                    - generic [ref=f2e494]: Dakar · Esplanade de test
                  - paragraph [ref=f2e495]:
                    - generic [ref=f2e496]:
                      - generic [ref=f2e497]: Dès
                      - generic [ref=f2e498]: 5 000 F CFA
            - listitem [ref=f2e499]:
              - article [ref=f2e500]:
                - generic [ref=f2e501]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours f24bb219" [ref=f2e502] [cursor=pointer]'
                - generic [ref=f2e505]:
                  - paragraph [ref=f2e506]: Concerts & Musique
                  - heading [level=3] [ref=f2e507]:
                    - link "Soirée en cours f24bb219" [ref=f2e508] [cursor=pointer]:
                      - /url: /events/55b69f7e-707d-4e2e-a930-e00bb1ade88e
                  - paragraph [ref=f2e509]:
                    - generic [ref=f2e512]: mer. 2 déc. · 12:50
                  - paragraph [ref=f2e513]:
                    - generic [ref=f2e517]: Dakar · Esplanade de test
                  - paragraph [ref=f2e518]:
                    - generic [ref=f2e519]:
                      - generic [ref=f2e520]: Dès
                      - generic [ref=f2e521]: 5 000 F CFA
            - listitem [ref=f2e522]:
              - article [ref=f2e523]:
                - generic [ref=f2e524]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours ffb8e9e4" [ref=f2e525] [cursor=pointer]'
                - generic [ref=f2e528]:
                  - paragraph [ref=f2e529]: Concerts & Musique
                  - heading [level=3] [ref=f2e530]:
                    - link "Soirée en cours ffb8e9e4" [ref=f2e531] [cursor=pointer]:
                      - /url: /events/c99642de-c5aa-426c-a81c-33c1c5500d03
                  - paragraph [ref=f2e532]:
                    - generic [ref=f2e535]: mer. 2 déc. · 12:50
                  - paragraph [ref=f2e536]:
                    - generic [ref=f2e540]: Dakar · Esplanade de test
                  - paragraph [ref=f2e541]:
                    - generic [ref=f2e542]:
                      - generic [ref=f2e543]: Dès
                      - generic [ref=f2e544]: 5 000 F CFA
            - listitem [ref=f2e545]:
              - article [ref=f2e546]:
                - generic [ref=f2e547]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f2e548] [cursor=pointer]'
                - generic [ref=f2e551]:
                  - paragraph [ref=f2e552]: Concerts & Musique
                  - heading [level=3] [ref=f2e553]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f2e554] [cursor=pointer]:
                      - /url: /events/eb03e895-cf09-499e-8f25-2298d865fa50
                  - paragraph [ref=f2e555]:
                    - generic [ref=f2e558]: mer. 2 déc. · 14:00
                  - paragraph [ref=f2e559]:
                    - generic [ref=f2e563]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f2e564]:
                    - generic [ref=f2e565]:
                      - generic [ref=f2e566]: Dès
                      - generic [ref=f2e567]: 5 000 F CFA
            - listitem [ref=f2e568]:
              - article [ref=f2e569]:
                - generic [ref=f2e570]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables 2eb666" [ref=f2e571] [cursor=pointer]'
                - generic [ref=f2e574]:
                  - paragraph [ref=f2e575]: Concerts & Musique
                  - heading [level=3] [ref=f2e576]:
                    - link "Nuit des tables 2eb666" [ref=f2e577] [cursor=pointer]:
                      - /url: /events/4723ea3f-63e8-415c-8049-59f4f47e5346
                  - paragraph [ref=f2e578]:
                    - generic [ref=f2e581]: mer. 2 déc. · 14:14
                  - paragraph [ref=f2e582]:
                    - generic [ref=f2e586]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f2e587]:
                    - generic [ref=f2e588]:
                      - generic [ref=f2e589]: Dès
                      - generic [ref=f2e590]: 5 000 F CFA
            - listitem [ref=f2e591]:
              - article [ref=f2e592]:
                - generic [ref=f2e593]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f2e594] [cursor=pointer]'
                - generic [ref=f2e597]:
                  - paragraph [ref=f2e598]: Concerts & Musique
                  - heading [level=3] [ref=f2e599]:
                    - link "Concert des Lumières de Gorée" [ref=f2e600] [cursor=pointer]:
                      - /url: /events/f439c9c5-20d0-40c5-96ce-91bdf039db7f
                  - paragraph [ref=f2e601]:
                    - generic [ref=f2e604]: jeu. 3 déc. · 09:15
                  - paragraph [ref=f2e605]:
                    - generic [ref=f2e609]: Gorée · Place du Gouvernement
                  - paragraph [ref=f2e610]:
                    - generic [ref=f2e611]:
                      - generic [ref=f2e612]: Dès
                      - generic [ref=f2e613]: 6 000 F CFA
        - region [ref=f2e614]:
          - generic [ref=f2e615]:
            - heading "Par catégorie" [level=2] [ref=f2e616]
            - list [ref=f2e617]:
              - listitem [ref=f2e618]:
                - link "Concerts & Musique 18" [ref=f2e619] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - text: Concerts & Musique
                  - generic [ref=f2e620]: "18"
              - listitem [ref=f2e621]:
                - link "Festivals 3" [ref=f2e622] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - text: Festivals
                  - generic [ref=f2e623]: "3"
              - listitem [ref=f2e624]:
                - link "Gastronomie & Tables 1" [ref=f2e625] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - text: Gastronomie & Tables
                  - generic [ref=f2e626]: "1"
              - listitem [ref=f2e627]:
                - link "Salles & Réceptions 2" [ref=f2e628] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - text: Salles & Réceptions
                  - generic [ref=f2e629]: "2"
          - generic [ref=f2e630]:
            - generic [ref=f2e631]:
              - heading "Concerts & Musique" [level=3] [ref=f2e632]
              - 'link "Tout voir : Concerts & Musique" [ref=f2e633] [cursor=pointer]':
                - /url: /explore?categorie=CONCERT
                - text: Tout voir
            - list [ref=f2e636]:
              - listitem [ref=f2e637]:
                - article [ref=f2e638]:
                  - generic [ref=f2e639]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 2ec6ecf2" [ref=f2e640] [cursor=pointer]'
                  - generic [ref=f2e643]:
                    - paragraph [ref=f2e644]: Concerts & Musique
                    - heading [level=3] [ref=f2e645]:
                      - link "Soirée en cours 2ec6ecf2" [ref=f2e646] [cursor=pointer]:
                        - /url: /events/0a756e81-17c9-4b1b-afc6-b983f27a82a1
                    - paragraph [ref=f2e647]:
                      - generic [ref=f2e650]: mer. 2 déc. · 12:50
                    - paragraph [ref=f2e651]:
                      - generic [ref=f2e655]: Dakar · Esplanade de test
                    - paragraph [ref=f2e656]:
                      - generic [ref=f2e657]:
                        - generic [ref=f2e658]: Dès
                        - generic [ref=f2e659]: 5 000 F CFA
              - listitem [ref=f2e660]:
                - article [ref=f2e661]:
                  - generic [ref=f2e662]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours f24bb219" [ref=f2e663] [cursor=pointer]'
                  - generic [ref=f2e666]:
                    - paragraph [ref=f2e667]: Concerts & Musique
                    - heading [level=3] [ref=f2e668]:
                      - link "Soirée en cours f24bb219" [ref=f2e669] [cursor=pointer]:
                        - /url: /events/55b69f7e-707d-4e2e-a930-e00bb1ade88e
                    - paragraph [ref=f2e670]:
                      - generic [ref=f2e673]: mer. 2 déc. · 12:50
                    - paragraph [ref=f2e674]:
                      - generic [ref=f2e678]: Dakar · Esplanade de test
                    - paragraph [ref=f2e679]:
                      - generic [ref=f2e680]:
                        - generic [ref=f2e681]: Dès
                        - generic [ref=f2e682]: 5 000 F CFA
              - listitem [ref=f2e683]:
                - article [ref=f2e684]:
                  - generic [ref=f2e685]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours ffb8e9e4" [ref=f2e686] [cursor=pointer]'
                  - generic [ref=f2e689]:
                    - paragraph [ref=f2e690]: Concerts & Musique
                    - heading [level=3] [ref=f2e691]:
                      - link "Soirée en cours ffb8e9e4" [ref=f2e692] [cursor=pointer]:
                        - /url: /events/c99642de-c5aa-426c-a81c-33c1c5500d03
                    - paragraph [ref=f2e693]:
                      - generic [ref=f2e696]: mer. 2 déc. · 12:50
                    - paragraph [ref=f2e697]:
                      - generic [ref=f2e701]: Dakar · Esplanade de test
                    - paragraph [ref=f2e702]:
                      - generic [ref=f2e703]:
                        - generic [ref=f2e704]: Dès
                        - generic [ref=f2e705]: 5 000 F CFA
              - listitem [ref=f2e706]:
                - article [ref=f2e707]:
                  - generic [ref=f2e708]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f2e709] [cursor=pointer]'
                  - generic [ref=f2e712]:
                    - paragraph [ref=f2e713]: Concerts & Musique
                    - heading [level=3] [ref=f2e714]:
                      - link "Nuit du Sabar — édition d’automne" [ref=f2e715] [cursor=pointer]:
                        - /url: /events/eb03e895-cf09-499e-8f25-2298d865fa50
                    - paragraph [ref=f2e716]:
                      - generic [ref=f2e719]: mer. 2 déc. · 14:00
                    - paragraph [ref=f2e720]:
                      - generic [ref=f2e724]: Dakar · Esplanade de la Corniche Ouest
                    - paragraph [ref=f2e725]:
                      - generic [ref=f2e726]:
                        - generic [ref=f2e727]: Dès
                        - generic [ref=f2e728]: 5 000 F CFA
          - generic [ref=f2e729]:
            - generic [ref=f2e730]:
              - heading "Festivals" [level=3] [ref=f2e731]
              - 'link "Tout voir : Festivals" [ref=f2e732] [cursor=pointer]':
                - /url: /explore?categorie=FESTIVAL
                - text: Tout voir
            - list [ref=f2e735]:
              - listitem [ref=f2e736]:
                - article [ref=f2e737]:
                  - generic [ref=f2e738]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f2e739] [cursor=pointer]'
                  - generic [ref=f2e742]:
                    - paragraph [ref=f2e743]: Festivals
                    - heading [level=3] [ref=f2e744]:
                      - link "Festival Jazz sur le Fleuve" [ref=f2e745] [cursor=pointer]:
                        - /url: /events/899c7a40-1409-48a7-95a3-9ce8b45c947d
                    - paragraph [ref=f2e746]:
                      - generic [ref=f2e749]: lun. 14 déc. · 18:00
                    - paragraph [ref=f2e750]:
                      - generic [ref=f2e754]: Saint-Louis · Quai des Pêcheurs
                    - paragraph [ref=f2e755]:
                      - generic [ref=f2e756]:
                        - generic [ref=f2e757]: Dès
                        - generic [ref=f2e758]: 7 500 F CFA
              - listitem [ref=f2e759]:
                - article [ref=f2e760]:
                  - generic [ref=f2e761]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival des rythmes de Casamance" [ref=f2e762] [cursor=pointer]'
                  - generic [ref=f2e765]:
                    - paragraph [ref=f2e766]: Festivals
                    - heading [level=3] [ref=f2e767]:
                      - link "Festival des rythmes de Casamance" [ref=f2e768] [cursor=pointer]:
                        - /url: /events/00135e48-6871-4df1-9c41-8f06686997e4
                    - paragraph [ref=f2e769]:
                      - generic [ref=f2e772]: lun. 28 déc. · 17:00
                    - paragraph [ref=f2e773]:
                      - generic [ref=f2e777]: Ziguinchor · Esplanade du Port
                    - paragraph [ref=f2e778]:
                      - generic [ref=f2e779]:
                        - generic [ref=f2e780]: Dès
                        - generic [ref=f2e781]: 5 000 F CFA
              - listitem [ref=f2e782]:
                - article [ref=f2e783]:
                  - generic [ref=f2e784]:
                    - generic: En cours
                    - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=f2e785] [cursor=pointer]'
                  - generic [ref=f2e788]:
                    - paragraph [ref=f2e789]: Festivals
                    - heading [level=3] [ref=f2e790]:
                      - link "Carnaval des enfants de Saly" [ref=f2e791] [cursor=pointer]:
                        - /url: /events/3c238b0d-8c1a-4514-99a2-57e8341c48f4
                    - paragraph [ref=f2e792]:
                      - generic [ref=f2e795]: ven. 1 janv. · 15:00
                    - paragraph [ref=f2e796]:
                      - generic [ref=f2e800]: Saly · Promenade des Filaos
                    - paragraph [ref=f2e801]:
                      - generic [ref=f2e802]:
                        - generic [ref=f2e803]: Dès
                        - generic [ref=f2e804]: 2 000 F CFA
          - generic [ref=f2e805]:
            - generic [ref=f2e806]:
              - heading "Gastronomie & Tables" [level=3] [ref=f2e807]
              - 'link "Tout voir : Gastronomie & Tables" [ref=f2e808] [cursor=pointer]':
                - /url: /explore?categorie=FOOD
                - text: Tout voir
            - list [ref=f2e811]:
              - listitem [ref=f2e812]:
                - article [ref=f2e813]:
                  - generic [ref=f2e814]:
                    - generic: En cours
                    - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f2e815] [cursor=pointer]'
                  - generic [ref=f2e818]:
                    - paragraph [ref=f2e819]: Gastronomie & Tables
                    - heading [level=3] [ref=f2e820]:
                      - link "Marché gourmand de la Petite-Côte" [ref=f2e821] [cursor=pointer]:
                        - /url: /events/4da480c0-3d7d-4975-ae13-1d17c0b186ba
                    - paragraph [ref=f2e822]:
                      - generic [ref=f2e825]: lun. 7 déc. · 10:00
                    - paragraph [ref=f2e826]:
                      - generic [ref=f2e830]: Mbour · Place du Marché Central
                    - paragraph [ref=f2e831]:
                      - generic [ref=f2e832]:
                        - generic [ref=f2e833]: Dès
                        - generic [ref=f2e834]: 1 000 F CFA
          - generic [ref=f2e835]:
            - generic [ref=f2e836]:
              - heading "Salles & Réceptions" [level=3] [ref=f2e837]
              - 'link "Tout voir : Salles & Réceptions" [ref=f2e838] [cursor=pointer]':
                - /url: /explore?categorie=SALLE
                - text: Tout voir
            - list [ref=f2e841]:
              - listitem [ref=f2e842]:
                - article [ref=f2e843]:
                  - generic [ref=f2e844]:
                    - generic: En cours
                    - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f2e845] [cursor=pointer]'
                  - generic [ref=f2e848]:
                    - paragraph [ref=f2e849]: Salles & Réceptions
                    - heading [level=3] [ref=f2e850]:
                      - link "Dîner-spectacle au bord du Saloum" [ref=f2e851] [cursor=pointer]:
                        - /url: /events/b1e6df1b-443e-4dfd-80c7-7d78785c202a
                    - paragraph [ref=f2e852]:
                      - generic [ref=f2e855]: jeu. 10 déc. · 20:00
                    - paragraph [ref=f2e856]:
                      - generic [ref=f2e860]: Foundiougne · Terrasse des Pirogues
                    - paragraph [ref=f2e861]:
                      - generic [ref=f2e862]:
                        - generic [ref=f2e863]: Dès
                        - generic [ref=f2e864]: 25 000 F CFA
              - listitem [ref=f2e865]:
                - article [ref=f2e866]:
                  - generic [ref=f2e867]:
                    - generic: En cours
                    - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f2e868] [cursor=pointer]'
                  - generic [ref=f2e871]:
                    - paragraph [ref=f2e872]: Salles & Réceptions
                    - heading [level=3] [ref=f2e873]:
                      - link "Gala des entrepreneurs du Saloum" [ref=f2e874] [cursor=pointer]:
                        - /url: /events/bc324d9b-2f5d-4d3c-a740-0e4a45c8fa52
                    - paragraph [ref=f2e875]:
                      - generic [ref=f2e878]: mer. 23 déc. · 19:30
                    - paragraph [ref=f2e879]:
                      - generic [ref=f2e883]: Kaolack · Salle des Palétuviers
                    - paragraph [ref=f2e884]:
                      - generic [ref=f2e885]:
                        - generic [ref=f2e886]: Dès
                        - generic [ref=f2e887]: 10 000 F CFA
        - region [ref=f2e888]:
          - generic [ref=f2e889]:
            - generic [ref=f2e890]:
              - heading "Près de chez vous" [level=2] [ref=f2e891]
              - paragraph [ref=f2e892]: Les prochains événements dans votre ville.
            - generic [ref=f2e893]:
              - generic [ref=f2e894]: Votre ville
              - combobox "Votre ville" [ref=f2e897] [cursor=pointer]:
                - option "Choisir une ville" [disabled] [selected]
                - option "Dakar"
                - option "Foundiougne"
                - option "Gorée"
                - option "Kaolack"
                - option "Mbour"
                - option "Saint-Louis"
                - option "Saly"
                - option "Ziguinchor"
          - generic [ref=f2e898]:
            - heading "Choisissez votre ville" [level=3] [ref=f2e903]
            - paragraph [ref=f2e904]: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
        - region [ref=f2e905]:
          - generic [ref=f2e906]:
            - generic [ref=f2e907]:
              - heading "Partout au Sénégal" [level=2] [ref=f2e908]
              - paragraph [ref=f2e909]: Les événements à venir, sur la carte du Sénégal.
            - link "Ouvrir la carte" [ref=f2e910] [cursor=pointer]:
              - /url: /explore?vue=carte
        - region [ref=f2e916]:
          - heading "Comment ça marche" [level=2] [ref=f2e917]
          - list [ref=f2e918]:
            - listitem [ref=f2e919]:
              - generic [aria-hidden] [ref=f2e920]: "1"
              - generic [ref=f2e921]:
                - paragraph [ref=f2e922]:
                  - generic [ref=f2e923]: "Étape 1 :"
                  - text: Choisissez
                - paragraph [ref=f2e924]: Trouvez votre sortie, puis le nombre et le type de places.
            - listitem [ref=f2e925]:
              - generic [aria-hidden] [ref=f2e926]: "2"
              - generic [ref=f2e927]:
                - paragraph [ref=f2e928]:
                  - generic [ref=f2e929]: "Étape 2 :"
                  - text: Payez
                - paragraph [ref=f2e930]: Avec Wave ou Orange Money, depuis votre téléphone.
            - listitem [ref=f2e931]:
              - generic [aria-hidden] [ref=f2e932]: "3"
              - generic [ref=f2e933]:
                - paragraph [ref=f2e934]:
                  - generic [ref=f2e935]: "Étape 3 :"
                  - text: Entrez
                - paragraph [ref=f2e936]: "Montrez votre billet dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas."
          - link "Explorer les sorties" [ref=f2e937] [cursor=pointer]:
            - /url: /explore
        - region [ref=f2e942]:
          - generic [ref=f2e949]:
            - heading "Invitez vos proches" [level=2] [ref=f2e950]
            - paragraph [ref=f2e951]:
              - text: "Partagez votre lien : vous recevez"
              - strong [ref=f2e952]: 5 %
              - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
              - strong [ref=f2e953]: 12 mois
              - text: ", et"
              - strong [ref=f2e954]: 2 %
              - text: sur ceux des personnes qu’ils invitent.
          - link "Obtenir mon lien" [ref=f2e955] [cursor=pointer]:
            - /url: /wallet
        - region [ref=f2e960]:
          - generic [ref=f2e961]:
            - paragraph [ref=f2e962]: Organisateurs
            - heading "Vous organisez des événements ? Vendez vos billets avec Event Village." [level=2] [ref=f2e963]
            - list [ref=f2e964]:
              - listitem [ref=f2e965]:
                - generic [ref=f2e969]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
              - listitem [ref=f2e970]:
                - generic [ref=f2e974]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
              - listitem [ref=f2e975]:
                - generic [ref=f2e979]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
            - link "Vendre mes billets" [ref=f2e981] [cursor=pointer]:
              - /url: /partner/register
  - contentinfo [ref=f2e987]:
    - heading "Pied de page" [level=2] [ref=f2e988]
    - generic [ref=f2e989]:
      - generic [ref=f2e990]:
        - paragraph [ref=f2e991]: Event Village
        - paragraph [ref=f2e992]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f2e993]:
        - paragraph [ref=f2e994]: Sortir
        - list [ref=f2e995]:
          - listitem [ref=f2e996]:
            - link "Explorer les événements" [ref=f2e997] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e998]:
            - link "Aujourd’hui" [ref=f2e999] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f2e1000]:
            - link "Ce week-end" [ref=f2e1001] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e1002]:
            - link "Événements gratuits" [ref=f2e1003] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f2e1004]:
        - paragraph [ref=f2e1005]: Services
        - list [ref=f2e1006]:
          - listitem [ref=f2e1007]:
            - link "Billetterie" [ref=f2e1008] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e1009]:
            - link "Salles de fête" [ref=f2e1010] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e1011]:
            - link "Restaurants et tables" [ref=f2e1012] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f2e1013]:
        - paragraph [ref=f2e1014]: Mon compte
        - list [ref=f2e1015]:
          - listitem [ref=f2e1016]:
            - link "Mes billets" [ref=f2e1017] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f2e1018]:
            - link "Mes commandes" [ref=f2e1019] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f2e1020]:
            - link "Notifications" [ref=f2e1021] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f2e1022]:
            - link "Mon profil" [ref=f2e1023] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f2e1024]:
        - paragraph [ref=f2e1025]: Professionnels
        - list [ref=f2e1026]:
          - listitem [ref=f2e1027]:
            - link "Vendre mes billets" [ref=f2e1028] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e1029]:
            - link "Proposer ma salle ou mon restaurant" [ref=f2e1030] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f2e1031]:
        - paragraph [ref=f2e1032]: Event Village
        - list [ref=f2e1033]:
          - listitem [ref=f2e1034]:
            - link "Aide et contact" [ref=f2e1035] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e1036]:
            - link "Conditions générales" [ref=f2e1037] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e1038]:
            - link "Confidentialité" [ref=f2e1039] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e1040]:
            - link "Mentions légales" [ref=f2e1041] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e1042]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f2e1043]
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
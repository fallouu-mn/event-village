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

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "320 px : texte hors de l’écran : p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » de 191 à 456 px (fenêtre 320 px)",
+   "320 px : texte coupé : span.whitespace-nowrap.tabular-nums « 5 000 F CFA » dépasse de div.relative.h-52 «  »",
+   "320 px : texte tronqué sans le texte entier : h3.mt-1.line-clamp-2 « Nuit du Sabar — édition d’automne » (lignes limitées, texte entier absent) ; p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » (points de suspension, texte entier absent)",
+   "320 px : textes qui se chevauchent : a.rounded-sm « Nuit du Sabar — édition d’automne » sur p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » (61×18 px)",
+   "360 px : texte hors de l’écran : p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » de 191 à 456 px (fenêtre 360 px)",
+   "360 px : texte tronqué sans le texte entier : h3.mt-1.line-clamp-2 « Nuit du Sabar — édition d’automne » (lignes limitées, texte entier absent) ; p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » (points de suspension, texte entier absent)",
+   "360 px : textes qui se chevauchent : a.rounded-sm « Nuit du Sabar — édition d’automne » sur p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » (96×18 px)",
+   "390 px : texte hors de l’écran : p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » de 191 à 456 px (fenêtre 390 px)",
+   "390 px : texte tronqué sans le texte entier : p.mt-1.truncate « Dakar · Esplanade de la Corniche Ouest » (points de suspension, texte entier absent)",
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
            - generic [ref=f5e45]:
              - article "1 sur 5" [ref=f5e46]:
                - generic [ref=f5e48]:
                  - paragraph [ref=f5e49]: mer. 2 déc. · 14:00
                  - heading [level=3] [ref=f5e50]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e51] [cursor=pointer]:
                      - /url: /events/eb03e895-cf09-499e-8f25-2298d865fa50
                  - paragraph [ref=f5e52]: Dakar · Esplanade de la Corniche Ouest
                  - generic [ref=f5e54]:
                    - generic [ref=f5e55]: Dès
                    - generic [ref=f5e56]: 5 000 F CFA
                  - generic [aria-hidden] [ref=f5e57]: Voir l’événement
              - article [aria-hidden] [ref=f5e60]:
                - generic [ref=f5e62]:
                  - paragraph [ref=f5e63]: mer. 2 déc. · 14:14
                  - heading [level=3] [ref=f5e64]:
                    - link [ref=f5e65] [cursor=pointer]:
                      - /url: /events/4723ea3f-63e8-415c-8049-59f4f47e5346
                      - text: Nuit des tables 2eb666
                  - paragraph [ref=f5e66]: Dakar · Terrasse de la Corniche
                  - generic [ref=f5e68]:
                    - generic [ref=f5e69]: Dès
                    - generic [ref=f5e70]: 5 000 F CFA
                  - generic [aria-hidden] [ref=f5e71]: Voir l’événement
            - group "Choisir une sortie" [ref=f5e75]:
              - 'button "Sortie 1 sur 5 : Nuit du Sabar — édition d’automne" [ref=f5e76] [cursor=pointer]'
              - 'button "Sortie 2 sur 5 : Nuit des tables 2eb666" [ref=f5e79] [cursor=pointer]'
              - 'button "Sortie 3 sur 5 : Concert des Lumières de Gorée" [ref=f5e81] [cursor=pointer]'
              - 'button "Sortie 4 sur 5 : Soirée des tables 4edd3b" [ref=f5e83] [cursor=pointer]'
              - 'button "Sortie 5 sur 5 : Brunch des tables 4edd3b" [ref=f5e85] [cursor=pointer]'
          - region [ref=f5e87]:
            - heading "Vos prochaines sorties au Sénégal" [level=1] [ref=f5e88]
            - paragraph [ref=f5e89]: "Concerts, festivals, soirées et sorties en famille : choisissez votre place, payez avec Wave ou Orange Money et entrez avec le billet de votre téléphone."
            - search [ref=f5e90]:
              - generic [ref=f5e91]: Rechercher un événement
              - searchbox "Rechercher un événement" [ref=f5e93]
              - button "Rechercher" [ref=f5e94] [cursor=pointer]
          - generic [ref=f5e95]:
            - navigation "Services" [ref=f5e96]:
              - list [ref=f5e97]:
                - listitem [ref=f5e98]:
                  - link "Événements Concerts, festivals, soirées" [ref=f5e99] [cursor=pointer]:
                    - /url: /explore
                    - generic [ref=f5e103]:
                      - generic [ref=f5e104]: Événements
                      - generic [ref=f5e105]: Concerts, festivals, soirées
            - navigation [ref=f5e106]:
              - heading "Quand sortez-vous ?" [level=2] [ref=f5e107]
              - list [ref=f5e108]:
                - listitem [ref=f5e109]:
                  - link "Ce soir 5 sorties" [ref=f5e110] [cursor=pointer]:
                    - /url: /explore?quand=soir
                    - generic [ref=f5e114]:
                      - generic [ref=f5e115]: Ce soir
                      - generic [ref=f5e117]: 5 sorties
                - listitem [ref=f5e120]:
                  - link "Ce week-end Vendredi à dimanche" [ref=f5e121] [cursor=pointer]:
                    - /url: /explore?quand=weekend
                    - generic [ref=f5e126]:
                      - generic [ref=f5e127]: Ce week-end
                      - generic [ref=f5e129]: Vendredi à dimanche
          - region [ref=f5e132]:
            - heading "Acheter en confiance" [level=2] [ref=f5e133]
            - list [ref=f5e134]:
              - listitem [ref=f5e135]:
                - generic [ref=f5e140]:
                  - generic [ref=f5e141]: Wave et Orange Money
                  - generic [ref=f5e142]: Payez depuis votre téléphone, sans carte bancaire.
              - listitem [ref=f5e143]:
                - generic [ref=f5e148]:
                  - generic [ref=f5e149]: Confirmation par SMS
                  - generic [ref=f5e150]: Et par e-mail si votre compte en a un ; vos billets sont dans « Mes billets ».
              - listitem [ref=f5e151]:
                - generic [ref=f5e157]:
                  - generic [ref=f5e158]: Remboursé si annulé
                  - generic [ref=f5e159]: Prix et frais compris, versés sur le compte qui a payé.
              - listitem [ref=f5e160]:
                - link "Aide et contact Une question ? Joignez l’équipe Event Village." [ref=f5e161] [cursor=pointer]:
                  - /url: /aide
                  - generic [ref=f5e170]:
                    - generic [ref=f5e171]: Aide et contact
                    - generic [ref=f5e172]: Une question ? Joignez l’équipe Event Village.
        - region [ref=f5e173]:
          - generic [ref=f5e175]:
            - heading "En ce moment" [level=2] [ref=f5e176]
            - paragraph [ref=f5e177]: Ces événements ont déjà commencé.
          - list [ref=f5e178]:
            - listitem [ref=f5e179]:
              - article [ref=f5e180]:
                - generic [ref=f5e181]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 2ec6ecf2" [ref=f5e182] [cursor=pointer]'
                - generic [ref=f5e185]:
                  - paragraph [ref=f5e186]: Concerts & Musique
                  - heading [level=3] [ref=f5e187]:
                    - link "Soirée en cours 2ec6ecf2" [ref=f5e188] [cursor=pointer]:
                      - /url: /events/0a756e81-17c9-4b1b-afc6-b983f27a82a1
                  - paragraph [ref=f5e189]:
                    - generic [ref=f5e192]: mer. 2 déc. · 12:50
                  - paragraph [ref=f5e193]:
                    - generic [ref=f5e197]: Dakar · Esplanade de test
                  - paragraph [ref=f5e198]:
                    - generic [ref=f5e199]:
                      - generic [ref=f5e200]: Dès
                      - generic [ref=f5e201]: 5 000 F CFA
            - listitem [ref=f5e202]:
              - article [ref=f5e203]:
                - generic [ref=f5e204]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours f24bb219" [ref=f5e205] [cursor=pointer]'
                - generic [ref=f5e208]:
                  - paragraph [ref=f5e209]: Concerts & Musique
                  - heading [level=3] [ref=f5e210]:
                    - link "Soirée en cours f24bb219" [ref=f5e211] [cursor=pointer]:
                      - /url: /events/55b69f7e-707d-4e2e-a930-e00bb1ade88e
                  - paragraph [ref=f5e212]:
                    - generic [ref=f5e215]: mer. 2 déc. · 12:50
                  - paragraph [ref=f5e216]:
                    - generic [ref=f5e220]: Dakar · Esplanade de test
                  - paragraph [ref=f5e221]:
                    - generic [ref=f5e222]:
                      - generic [ref=f5e223]: Dès
                      - generic [ref=f5e224]: 5 000 F CFA
            - listitem [ref=f5e225]:
              - article [ref=f5e226]:
                - generic [ref=f5e227]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours ffb8e9e4" [ref=f5e228] [cursor=pointer]'
                - generic [ref=f5e231]:
                  - paragraph [ref=f5e232]: Concerts & Musique
                  - heading [level=3] [ref=f5e233]:
                    - link "Soirée en cours ffb8e9e4" [ref=f5e234] [cursor=pointer]:
                      - /url: /events/c99642de-c5aa-426c-a81c-33c1c5500d03
                  - paragraph [ref=f5e235]:
                    - generic [ref=f5e238]: mer. 2 déc. · 12:50
                  - paragraph [ref=f5e239]:
                    - generic [ref=f5e243]: Dakar · Esplanade de test
                  - paragraph [ref=f5e244]:
                    - generic [ref=f5e245]:
                      - generic [ref=f5e246]: Dès
                      - generic [ref=f5e247]: 5 000 F CFA
        - region [ref=f5e248]:
          - generic [ref=f5e249]:
            - generic [ref=f5e250]:
              - heading "Populaires" [level=2] [ref=f5e251]
              - paragraph [ref=f5e252]: Les événements les plus demandés des 7 derniers jours.
            - link "Tout voir" [ref=f5e253] [cursor=pointer]:
              - /url: /explore
          - list [ref=f5e256]:
            - listitem [ref=f5e257]:
              - article [ref=f5e258]:
                - generic [ref=f5e259]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e260] [cursor=pointer]'
                - generic [ref=f5e263]:
                  - paragraph [ref=f5e264]: Concerts & Musique
                  - heading [level=3] [ref=f5e265]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e266] [cursor=pointer]:
                      - /url: /events/eb03e895-cf09-499e-8f25-2298d865fa50
                  - paragraph [ref=f5e267]:
                    - generic [ref=f5e270]: mer. 2 déc. · 14:00
                  - paragraph [ref=f5e271]:
                    - generic [ref=f5e275]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f5e276]:
                    - generic [ref=f5e277]:
                      - generic [ref=f5e278]: Dès
                      - generic [ref=f5e279]: 5 000 F CFA
            - listitem [ref=f5e280]:
              - article [ref=f5e281]:
                - generic [ref=f5e282]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée des tables 4edd3b" [ref=f5e283] [cursor=pointer]'
                - generic [ref=f5e286]:
                  - paragraph [ref=f5e287]: Concerts & Musique
                  - heading [level=3] [ref=f5e288]:
                    - link "Soirée des tables 4edd3b" [ref=f5e289] [cursor=pointer]:
                      - /url: /events/9fc71b87-29e4-43b7-b1f3-22f0d7cd41d9
                  - paragraph [ref=f5e290]:
                    - generic [ref=f5e293]: jeu. 3 déc. · 15:14
                  - paragraph [ref=f5e294]:
                    - generic [ref=f5e298]: Dakar · Terrasse des Almadies
                  - paragraph [ref=f5e299]:
                    - generic [ref=f5e300]:
                      - generic [ref=f5e301]: Dès
                      - generic [ref=f5e302]: 5 000 F CFA
            - listitem [ref=f5e303]:
              - article [ref=f5e304]:
                - generic [ref=f5e305]:
                  - generic: En cours
                  - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f5e306] [cursor=pointer]'
                - generic [ref=f5e309]:
                  - paragraph [ref=f5e310]: Festivals
                  - heading [level=3] [ref=f5e311]:
                    - link "Festival Jazz sur le Fleuve" [ref=f5e312] [cursor=pointer]:
                      - /url: /events/899c7a40-1409-48a7-95a3-9ce8b45c947d
                  - paragraph [ref=f5e313]:
                    - generic [ref=f5e316]: lun. 14 déc. · 18:00
                  - paragraph [ref=f5e317]:
                    - generic [ref=f5e321]: Saint-Louis · Quai des Pêcheurs
                  - paragraph [ref=f5e322]:
                    - generic [ref=f5e323]:
                      - generic [ref=f5e324]: Dès
                      - generic [ref=f5e325]: 7 500 F CFA
            - listitem [ref=f5e326]:
              - article [ref=f5e327]:
                - generic [ref=f5e328]:
                  - generic: En cours
                  - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f5e329] [cursor=pointer]'
                - generic [ref=f5e332]:
                  - paragraph [ref=f5e333]: Gastronomie & Tables
                  - heading [level=3] [ref=f5e334]:
                    - link "Marché gourmand de la Petite-Côte" [ref=f5e335] [cursor=pointer]:
                      - /url: /events/4da480c0-3d7d-4975-ae13-1d17c0b186ba
                  - paragraph [ref=f5e336]:
                    - generic [ref=f5e339]: lun. 7 déc. · 10:00
                  - paragraph [ref=f5e340]:
                    - generic [ref=f5e344]: Mbour · Place du Marché Central
                  - paragraph [ref=f5e345]:
                    - generic [ref=f5e346]:
                      - generic [ref=f5e347]: Dès
                      - generic [ref=f5e348]: 1 000 F CFA
            - listitem [ref=f5e349]:
              - article [ref=f5e350]:
                - generic [ref=f5e351]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=f5e352] [cursor=pointer]'
                - generic [ref=f5e355]:
                  - paragraph [ref=f5e356]: Concerts & Musique
                  - heading [level=3] [ref=f5e357]:
                    - link "Nuit du slam de Kaolack" [ref=f5e358] [cursor=pointer]:
                      - /url: /events/1790b512-3a38-4675-8cb7-9bc30cdf7c86
                  - paragraph [ref=f5e359]:
                    - generic [ref=f5e362]: jeu. 3 déc. · 21:00
                  - paragraph [ref=f5e363]:
                    - generic [ref=f5e367]: Kaolack · Centre culturel régional
                  - generic [ref=f5e368]: Dernières places
                  - paragraph [ref=f5e371]:
                    - generic [ref=f5e372]:
                      - generic [ref=f5e373]: Dès
                      - generic [ref=f5e374]: 3 000 F CFA
            - listitem [ref=f5e375]:
              - article [ref=f5e376]:
                - generic [ref=f5e377]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables 2eb666" [ref=f5e378] [cursor=pointer]'
                - generic [ref=f5e381]:
                  - paragraph [ref=f5e382]: Concerts & Musique
                  - heading [level=3] [ref=f5e383]:
                    - link "Nuit des tables 2eb666" [ref=f5e384] [cursor=pointer]:
                      - /url: /events/4723ea3f-63e8-415c-8049-59f4f47e5346
                  - paragraph [ref=f5e385]:
                    - generic [ref=f5e388]: mer. 2 déc. · 14:14
                  - paragraph [ref=f5e389]:
                    - generic [ref=f5e393]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f5e394]:
                    - generic [ref=f5e395]:
                      - generic [ref=f5e396]: Dès
                      - generic [ref=f5e397]: 5 000 F CFA
            - listitem [ref=f5e398]:
              - article [ref=f5e399]:
                - generic [ref=f5e400]:
                  - generic: En cours
                  - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f5e401] [cursor=pointer]'
                - generic [ref=f5e404]:
                  - paragraph [ref=f5e405]: Salles & Réceptions
                  - heading [level=3] [ref=f5e406]:
                    - link "Gala des entrepreneurs du Saloum" [ref=f5e407] [cursor=pointer]:
                      - /url: /events/bc324d9b-2f5d-4d3c-a740-0e4a45c8fa52
                  - paragraph [ref=f5e408]:
                    - generic [ref=f5e411]: mer. 23 déc. · 19:30
                  - paragraph [ref=f5e412]:
                    - generic [ref=f5e416]: Kaolack · Salle des Palétuviers
                  - paragraph [ref=f5e417]:
                    - generic [ref=f5e418]:
                      - generic [ref=f5e419]: Dès
                      - generic [ref=f5e420]: 10 000 F CFA
            - listitem [ref=f5e421]:
              - article [ref=f5e422]:
                - generic [ref=f5e423]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f5e424] [cursor=pointer]'
                - generic [ref=f5e427]:
                  - paragraph [ref=f5e428]: Concerts & Musique
                  - heading [level=3] [ref=f5e429]:
                    - link "Concert des Lumières de Gorée" [ref=f5e430] [cursor=pointer]:
                      - /url: /events/f439c9c5-20d0-40c5-96ce-91bdf039db7f
                  - paragraph [ref=f5e431]:
                    - generic [ref=f5e434]: jeu. 3 déc. · 09:15
                  - paragraph [ref=f5e435]:
                    - generic [ref=f5e439]: Gorée · Place du Gouvernement
                  - paragraph [ref=f5e440]:
                    - generic [ref=f5e441]:
                      - generic [ref=f5e442]: Dès
                      - generic [ref=f5e443]: 6 000 F CFA
            - listitem [ref=f5e444]:
              - article [ref=f5e445]:
                - generic [ref=f5e446]:
                  - generic: En cours
                  - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f5e447] [cursor=pointer]'
                - generic [ref=f5e450]:
                  - paragraph [ref=f5e451]: Salles & Réceptions
                  - heading [level=3] [ref=f5e452]:
                    - link "Dîner-spectacle au bord du Saloum" [ref=f5e453] [cursor=pointer]:
                      - /url: /events/b1e6df1b-443e-4dfd-80c7-7d78785c202a
                  - paragraph [ref=f5e454]:
                    - generic [ref=f5e457]: jeu. 10 déc. · 20:00
                  - paragraph [ref=f5e458]:
                    - generic [ref=f5e462]: Foundiougne · Terrasse des Pirogues
                  - paragraph [ref=f5e463]:
                    - generic [ref=f5e464]:
                      - generic [ref=f5e465]: Dès
                      - generic [ref=f5e466]: 25 000 F CFA
        - region [ref=f5e467]:
          - generic [ref=f5e468]:
            - generic [ref=f5e469]:
              - heading "Cette semaine" [level=2] [ref=f5e470]
              - paragraph [ref=f5e471]: Aujourd’hui et les six prochains jours.
            - link "Tout voir (15)" [ref=f5e472] [cursor=pointer]:
              - /url: /explore?quand=semaine
          - list [ref=f5e475]:
            - listitem [ref=f5e476]:
              - article [ref=f5e477]:
                - generic [ref=f5e478]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours 2ec6ecf2" [ref=f5e479] [cursor=pointer]'
                - generic [ref=f5e482]:
                  - paragraph [ref=f5e483]: Concerts & Musique
                  - heading [level=3] [ref=f5e484]:
                    - link "Soirée en cours 2ec6ecf2" [ref=f5e485] [cursor=pointer]:
                      - /url: /events/0a756e81-17c9-4b1b-afc6-b983f27a82a1
                  - paragraph [ref=f5e486]:
                    - generic [ref=f5e489]: mer. 2 déc. · 12:50
                  - paragraph [ref=f5e490]:
                    - generic [ref=f5e494]: Dakar · Esplanade de test
                  - paragraph [ref=f5e495]:
                    - generic [ref=f5e496]:
                      - generic [ref=f5e497]: Dès
                      - generic [ref=f5e498]: 5 000 F CFA
            - listitem [ref=f5e499]:
              - article [ref=f5e500]:
                - generic [ref=f5e501]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours f24bb219" [ref=f5e502] [cursor=pointer]'
                - generic [ref=f5e505]:
                  - paragraph [ref=f5e506]: Concerts & Musique
                  - heading [level=3] [ref=f5e507]:
                    - link "Soirée en cours f24bb219" [ref=f5e508] [cursor=pointer]:
                      - /url: /events/55b69f7e-707d-4e2e-a930-e00bb1ade88e
                  - paragraph [ref=f5e509]:
                    - generic [ref=f5e512]: mer. 2 déc. · 12:50
                  - paragraph [ref=f5e513]:
                    - generic [ref=f5e517]: Dakar · Esplanade de test
                  - paragraph [ref=f5e518]:
                    - generic [ref=f5e519]:
                      - generic [ref=f5e520]: Dès
                      - generic [ref=f5e521]: 5 000 F CFA
            - listitem [ref=f5e522]:
              - article [ref=f5e523]:
                - generic [ref=f5e524]:
                  - generic: En cours
                  - 'button "Mettre en favori : Soirée en cours ffb8e9e4" [ref=f5e525] [cursor=pointer]'
                - generic [ref=f5e528]:
                  - paragraph [ref=f5e529]: Concerts & Musique
                  - heading [level=3] [ref=f5e530]:
                    - link "Soirée en cours ffb8e9e4" [ref=f5e531] [cursor=pointer]:
                      - /url: /events/c99642de-c5aa-426c-a81c-33c1c5500d03
                  - paragraph [ref=f5e532]:
                    - generic [ref=f5e535]: mer. 2 déc. · 12:50
                  - paragraph [ref=f5e536]:
                    - generic [ref=f5e540]: Dakar · Esplanade de test
                  - paragraph [ref=f5e541]:
                    - generic [ref=f5e542]:
                      - generic [ref=f5e543]: Dès
                      - generic [ref=f5e544]: 5 000 F CFA
            - listitem [ref=f5e545]:
              - article [ref=f5e546]:
                - generic [ref=f5e547]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e548] [cursor=pointer]'
                - generic [ref=f5e551]:
                  - paragraph [ref=f5e552]: Concerts & Musique
                  - heading [level=3] [ref=f5e553]:
                    - link "Nuit du Sabar — édition d’automne" [ref=f5e554] [cursor=pointer]:
                      - /url: /events/eb03e895-cf09-499e-8f25-2298d865fa50
                  - paragraph [ref=f5e555]:
                    - generic [ref=f5e558]: mer. 2 déc. · 14:00
                  - paragraph [ref=f5e559]:
                    - generic [ref=f5e563]: Dakar · Esplanade de la Corniche Ouest
                  - paragraph [ref=f5e564]:
                    - generic [ref=f5e565]:
                      - generic [ref=f5e566]: Dès
                      - generic [ref=f5e567]: 5 000 F CFA
            - listitem [ref=f5e568]:
              - article [ref=f5e569]:
                - generic [ref=f5e570]:
                  - generic: En cours
                  - 'button "Mettre en favori : Nuit des tables 2eb666" [ref=f5e571] [cursor=pointer]'
                - generic [ref=f5e574]:
                  - paragraph [ref=f5e575]: Concerts & Musique
                  - heading [level=3] [ref=f5e576]:
                    - link "Nuit des tables 2eb666" [ref=f5e577] [cursor=pointer]:
                      - /url: /events/4723ea3f-63e8-415c-8049-59f4f47e5346
                  - paragraph [ref=f5e578]:
                    - generic [ref=f5e581]: mer. 2 déc. · 14:14
                  - paragraph [ref=f5e582]:
                    - generic [ref=f5e586]: Dakar · Terrasse de la Corniche
                  - paragraph [ref=f5e587]:
                    - generic [ref=f5e588]:
                      - generic [ref=f5e589]: Dès
                      - generic [ref=f5e590]: 5 000 F CFA
            - listitem [ref=f5e591]:
              - article [ref=f5e592]:
                - generic [ref=f5e593]:
                  - generic: En cours
                  - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=f5e594] [cursor=pointer]'
                - generic [ref=f5e597]:
                  - paragraph [ref=f5e598]: Concerts & Musique
                  - heading [level=3] [ref=f5e599]:
                    - link "Concert des Lumières de Gorée" [ref=f5e600] [cursor=pointer]:
                      - /url: /events/f439c9c5-20d0-40c5-96ce-91bdf039db7f
                  - paragraph [ref=f5e601]:
                    - generic [ref=f5e604]: jeu. 3 déc. · 09:15
                  - paragraph [ref=f5e605]:
                    - generic [ref=f5e609]: Gorée · Place du Gouvernement
                  - paragraph [ref=f5e610]:
                    - generic [ref=f5e611]:
                      - generic [ref=f5e612]: Dès
                      - generic [ref=f5e613]: 6 000 F CFA
        - region [ref=f5e614]:
          - generic [ref=f5e615]:
            - heading "Par catégorie" [level=2] [ref=f5e616]
            - list [ref=f5e617]:
              - listitem [ref=f5e618]:
                - link "Concerts & Musique 18" [ref=f5e619] [cursor=pointer]:
                  - /url: /explore?categorie=CONCERT
                  - text: Concerts & Musique
                  - generic [ref=f5e620]: "18"
              - listitem [ref=f5e621]:
                - link "Festivals 3" [ref=f5e622] [cursor=pointer]:
                  - /url: /explore?categorie=FESTIVAL
                  - text: Festivals
                  - generic [ref=f5e623]: "3"
              - listitem [ref=f5e624]:
                - link "Gastronomie & Tables 1" [ref=f5e625] [cursor=pointer]:
                  - /url: /explore?categorie=FOOD
                  - text: Gastronomie & Tables
                  - generic [ref=f5e626]: "1"
              - listitem [ref=f5e627]:
                - link "Salles & Réceptions 2" [ref=f5e628] [cursor=pointer]:
                  - /url: /explore?categorie=SALLE
                  - text: Salles & Réceptions
                  - generic [ref=f5e629]: "2"
          - generic [ref=f5e630]:
            - generic [ref=f5e631]:
              - heading "Concerts & Musique" [level=3] [ref=f5e632]
              - 'link "Tout voir : Concerts & Musique" [ref=f5e633] [cursor=pointer]':
                - /url: /explore?categorie=CONCERT
                - text: Tout voir
            - list [ref=f5e636]:
              - listitem [ref=f5e637]:
                - article [ref=f5e638]:
                  - generic [ref=f5e639]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours 2ec6ecf2" [ref=f5e640] [cursor=pointer]'
                  - generic [ref=f5e643]:
                    - paragraph [ref=f5e644]: Concerts & Musique
                    - heading [level=3] [ref=f5e645]:
                      - link "Soirée en cours 2ec6ecf2" [ref=f5e646] [cursor=pointer]:
                        - /url: /events/0a756e81-17c9-4b1b-afc6-b983f27a82a1
                    - paragraph [ref=f5e647]:
                      - generic [ref=f5e650]: mer. 2 déc. · 12:50
                    - paragraph [ref=f5e651]:
                      - generic [ref=f5e655]: Dakar · Esplanade de test
                    - paragraph [ref=f5e656]:
                      - generic [ref=f5e657]:
                        - generic [ref=f5e658]: Dès
                        - generic [ref=f5e659]: 5 000 F CFA
              - listitem [ref=f5e660]:
                - article [ref=f5e661]:
                  - generic [ref=f5e662]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours f24bb219" [ref=f5e663] [cursor=pointer]'
                  - generic [ref=f5e666]:
                    - paragraph [ref=f5e667]: Concerts & Musique
                    - heading [level=3] [ref=f5e668]:
                      - link "Soirée en cours f24bb219" [ref=f5e669] [cursor=pointer]:
                        - /url: /events/55b69f7e-707d-4e2e-a930-e00bb1ade88e
                    - paragraph [ref=f5e670]:
                      - generic [ref=f5e673]: mer. 2 déc. · 12:50
                    - paragraph [ref=f5e674]:
                      - generic [ref=f5e678]: Dakar · Esplanade de test
                    - paragraph [ref=f5e679]:
                      - generic [ref=f5e680]:
                        - generic [ref=f5e681]: Dès
                        - generic [ref=f5e682]: 5 000 F CFA
              - listitem [ref=f5e683]:
                - article [ref=f5e684]:
                  - generic [ref=f5e685]:
                    - generic: En cours
                    - 'button "Mettre en favori : Soirée en cours ffb8e9e4" [ref=f5e686] [cursor=pointer]'
                  - generic [ref=f5e689]:
                    - paragraph [ref=f5e690]: Concerts & Musique
                    - heading [level=3] [ref=f5e691]:
                      - link "Soirée en cours ffb8e9e4" [ref=f5e692] [cursor=pointer]:
                        - /url: /events/c99642de-c5aa-426c-a81c-33c1c5500d03
                    - paragraph [ref=f5e693]:
                      - generic [ref=f5e696]: mer. 2 déc. · 12:50
                    - paragraph [ref=f5e697]:
                      - generic [ref=f5e701]: Dakar · Esplanade de test
                    - paragraph [ref=f5e702]:
                      - generic [ref=f5e703]:
                        - generic [ref=f5e704]: Dès
                        - generic [ref=f5e705]: 5 000 F CFA
              - listitem [ref=f5e706]:
                - article [ref=f5e707]:
                  - generic [ref=f5e708]:
                    - generic: En cours
                    - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=f5e709] [cursor=pointer]'
                  - generic [ref=f5e712]:
                    - paragraph [ref=f5e713]: Concerts & Musique
                    - heading [level=3] [ref=f5e714]:
                      - link "Nuit du Sabar — édition d’automne" [ref=f5e715] [cursor=pointer]:
                        - /url: /events/eb03e895-cf09-499e-8f25-2298d865fa50
                    - paragraph [ref=f5e716]:
                      - generic [ref=f5e719]: mer. 2 déc. · 14:00
                    - paragraph [ref=f5e720]:
                      - generic [ref=f5e724]: Dakar · Esplanade de la Corniche Ouest
                    - paragraph [ref=f5e725]:
                      - generic [ref=f5e726]:
                        - generic [ref=f5e727]: Dès
                        - generic [ref=f5e728]: 5 000 F CFA
          - generic [ref=f5e729]:
            - generic [ref=f5e730]:
              - heading "Festivals" [level=3] [ref=f5e731]
              - 'link "Tout voir : Festivals" [ref=f5e732] [cursor=pointer]':
                - /url: /explore?categorie=FESTIVAL
                - text: Tout voir
            - list [ref=f5e735]:
              - listitem [ref=f5e736]:
                - article [ref=f5e737]:
                  - generic [ref=f5e738]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [ref=f5e739] [cursor=pointer]'
                  - generic [ref=f5e742]:
                    - paragraph [ref=f5e743]: Festivals
                    - heading [level=3] [ref=f5e744]:
                      - link "Festival Jazz sur le Fleuve" [ref=f5e745] [cursor=pointer]:
                        - /url: /events/899c7a40-1409-48a7-95a3-9ce8b45c947d
                    - paragraph [ref=f5e746]:
                      - generic [ref=f5e749]: lun. 14 déc. · 18:00
                    - paragraph [ref=f5e750]:
                      - generic [ref=f5e754]: Saint-Louis · Quai des Pêcheurs
                    - paragraph [ref=f5e755]:
                      - generic [ref=f5e756]:
                        - generic [ref=f5e757]: Dès
                        - generic [ref=f5e758]: 7 500 F CFA
              - listitem [ref=f5e759]:
                - article [ref=f5e760]:
                  - generic [ref=f5e761]:
                    - generic: En cours
                    - 'button "Mettre en favori : Festival des rythmes de Casamance" [ref=f5e762] [cursor=pointer]'
                  - generic [ref=f5e765]:
                    - paragraph [ref=f5e766]: Festivals
                    - heading [level=3] [ref=f5e767]:
                      - link "Festival des rythmes de Casamance" [ref=f5e768] [cursor=pointer]:
                        - /url: /events/00135e48-6871-4df1-9c41-8f06686997e4
                    - paragraph [ref=f5e769]:
                      - generic [ref=f5e772]: lun. 28 déc. · 17:00
                    - paragraph [ref=f5e773]:
                      - generic [ref=f5e777]: Ziguinchor · Esplanade du Port
                    - paragraph [ref=f5e778]:
                      - generic [ref=f5e779]:
                        - generic [ref=f5e780]: Dès
                        - generic [ref=f5e781]: 5 000 F CFA
              - listitem [ref=f5e782]:
                - article [ref=f5e783]:
                  - generic [ref=f5e784]:
                    - generic: En cours
                    - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=f5e785] [cursor=pointer]'
                  - generic [ref=f5e788]:
                    - paragraph [ref=f5e789]: Festivals
                    - heading [level=3] [ref=f5e790]:
                      - link "Carnaval des enfants de Saly" [ref=f5e791] [cursor=pointer]:
                        - /url: /events/3c238b0d-8c1a-4514-99a2-57e8341c48f4
                    - paragraph [ref=f5e792]:
                      - generic [ref=f5e795]: ven. 1 janv. · 15:00
                    - paragraph [ref=f5e796]:
                      - generic [ref=f5e800]: Saly · Promenade des Filaos
                    - paragraph [ref=f5e801]:
                      - generic [ref=f5e802]:
                        - generic [ref=f5e803]: Dès
                        - generic [ref=f5e804]: 2 000 F CFA
          - generic [ref=f5e805]:
            - generic [ref=f5e806]:
              - heading "Gastronomie & Tables" [level=3] [ref=f5e807]
              - 'link "Tout voir : Gastronomie & Tables" [ref=f5e808] [cursor=pointer]':
                - /url: /explore?categorie=FOOD
                - text: Tout voir
            - list [ref=f5e811]:
              - listitem [ref=f5e812]:
                - article [ref=f5e813]:
                  - generic [ref=f5e814]:
                    - generic: En cours
                    - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=f5e815] [cursor=pointer]'
                  - generic [ref=f5e818]:
                    - paragraph [ref=f5e819]: Gastronomie & Tables
                    - heading [level=3] [ref=f5e820]:
                      - link "Marché gourmand de la Petite-Côte" [ref=f5e821] [cursor=pointer]:
                        - /url: /events/4da480c0-3d7d-4975-ae13-1d17c0b186ba
                    - paragraph [ref=f5e822]:
                      - generic [ref=f5e825]: lun. 7 déc. · 10:00
                    - paragraph [ref=f5e826]:
                      - generic [ref=f5e830]: Mbour · Place du Marché Central
                    - paragraph [ref=f5e831]:
                      - generic [ref=f5e832]:
                        - generic [ref=f5e833]: Dès
                        - generic [ref=f5e834]: 1 000 F CFA
          - generic [ref=f5e835]:
            - generic [ref=f5e836]:
              - heading "Salles & Réceptions" [level=3] [ref=f5e837]
              - 'link "Tout voir : Salles & Réceptions" [ref=f5e838] [cursor=pointer]':
                - /url: /explore?categorie=SALLE
                - text: Tout voir
            - list [ref=f5e841]:
              - listitem [ref=f5e842]:
                - article [ref=f5e843]:
                  - generic [ref=f5e844]:
                    - generic: En cours
                    - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=f5e845] [cursor=pointer]'
                  - generic [ref=f5e848]:
                    - paragraph [ref=f5e849]: Salles & Réceptions
                    - heading [level=3] [ref=f5e850]:
                      - link "Dîner-spectacle au bord du Saloum" [ref=f5e851] [cursor=pointer]:
                        - /url: /events/b1e6df1b-443e-4dfd-80c7-7d78785c202a
                    - paragraph [ref=f5e852]:
                      - generic [ref=f5e855]: jeu. 10 déc. · 20:00
                    - paragraph [ref=f5e856]:
                      - generic [ref=f5e860]: Foundiougne · Terrasse des Pirogues
                    - paragraph [ref=f5e861]:
                      - generic [ref=f5e862]:
                        - generic [ref=f5e863]: Dès
                        - generic [ref=f5e864]: 25 000 F CFA
              - listitem [ref=f5e865]:
                - article [ref=f5e866]:
                  - generic [ref=f5e867]:
                    - generic: En cours
                    - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=f5e868] [cursor=pointer]'
                  - generic [ref=f5e871]:
                    - paragraph [ref=f5e872]: Salles & Réceptions
                    - heading [level=3] [ref=f5e873]:
                      - link "Gala des entrepreneurs du Saloum" [ref=f5e874] [cursor=pointer]:
                        - /url: /events/bc324d9b-2f5d-4d3c-a740-0e4a45c8fa52
                    - paragraph [ref=f5e875]:
                      - generic [ref=f5e878]: mer. 23 déc. · 19:30
                    - paragraph [ref=f5e879]:
                      - generic [ref=f5e883]: Kaolack · Salle des Palétuviers
                    - paragraph [ref=f5e884]:
                      - generic [ref=f5e885]:
                        - generic [ref=f5e886]: Dès
                        - generic [ref=f5e887]: 10 000 F CFA
        - region [ref=f5e888]:
          - generic [ref=f5e889]:
            - generic [ref=f5e890]:
              - heading "Près de chez vous" [level=2] [ref=f5e891]
              - paragraph [ref=f5e892]: Les prochains événements dans votre ville.
            - generic [ref=f5e893]:
              - generic [ref=f5e894]: Votre ville
              - combobox "Votre ville" [ref=f5e897] [cursor=pointer]:
                - option "Choisir une ville" [disabled] [selected]
                - option "Dakar"
                - option "Foundiougne"
                - option "Gorée"
                - option "Kaolack"
                - option "Mbour"
                - option "Saint-Louis"
                - option "Saly"
                - option "Ziguinchor"
          - generic [ref=f5e898]:
            - heading "Choisissez votre ville" [level=3] [ref=f5e903]
            - paragraph [ref=f5e904]: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
        - region [ref=f5e905]:
          - generic [ref=f5e906]:
            - generic [ref=f5e907]:
              - heading "Partout au Sénégal" [level=2] [ref=f5e908]
              - paragraph [ref=f5e909]: Les événements à venir, sur la carte du Sénégal.
            - link "Ouvrir la carte" [ref=f5e910] [cursor=pointer]:
              - /url: /explore?vue=carte
        - region [ref=f5e916]:
          - heading "Comment ça marche" [level=2] [ref=f5e917]
          - list [ref=f5e918]:
            - listitem [ref=f5e919]:
              - generic [aria-hidden] [ref=f5e920]: "1"
              - generic [ref=f5e921]:
                - paragraph [ref=f5e922]:
                  - generic [ref=f5e923]: "Étape 1 :"
                  - text: Choisissez
                - paragraph [ref=f5e924]: Trouvez votre sortie, puis le nombre et le type de places.
            - listitem [ref=f5e925]:
              - generic [aria-hidden] [ref=f5e926]: "2"
              - generic [ref=f5e927]:
                - paragraph [ref=f5e928]:
                  - generic [ref=f5e929]: "Étape 2 :"
                  - text: Payez
                - paragraph [ref=f5e930]: Avec Wave ou Orange Money, depuis votre téléphone.
            - listitem [ref=f5e931]:
              - generic [aria-hidden] [ref=f5e932]: "3"
              - generic [ref=f5e933]:
                - paragraph [ref=f5e934]:
                  - generic [ref=f5e935]: "Étape 3 :"
                  - text: Entrez
                - paragraph [ref=f5e936]: "Montrez votre billet dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas."
          - link "Explorer les sorties" [ref=f5e937] [cursor=pointer]:
            - /url: /explore
        - region [ref=f5e942]:
          - generic [ref=f5e949]:
            - heading "Invitez vos proches" [level=2] [ref=f5e950]
            - paragraph [ref=f5e951]:
              - text: "Partagez votre lien : vous recevez"
              - strong [ref=f5e952]: 5 %
              - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
              - strong [ref=f5e953]: 12 mois
              - text: ", et"
              - strong [ref=f5e954]: 2 %
              - text: sur ceux des personnes qu’ils invitent.
          - link "Obtenir mon lien" [ref=f5e955] [cursor=pointer]:
            - /url: /wallet
        - region [ref=f5e960]:
          - generic [ref=f5e961]:
            - paragraph [ref=f5e962]: Organisateurs
            - heading "Vous organisez des événements ? Vendez vos billets avec Event Village." [level=2] [ref=f5e963]
            - list [ref=f5e964]:
              - listitem [ref=f5e965]:
                - generic [ref=f5e969]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
              - listitem [ref=f5e970]:
                - generic [ref=f5e974]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
              - listitem [ref=f5e975]:
                - generic [ref=f5e979]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
            - link "Vendre mes billets" [ref=f5e981] [cursor=pointer]:
              - /url: /partner/register
  - contentinfo [ref=f5e987]:
    - heading "Pied de page" [level=2] [ref=f5e988]
    - generic [ref=f5e989]:
      - generic [ref=f5e990]:
        - paragraph [ref=f5e991]: Event Village
        - paragraph [ref=f5e992]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=f5e993]:
        - paragraph [ref=f5e994]: Sortir
        - list [ref=f5e995]:
          - listitem [ref=f5e996]:
            - link "Explorer les événements" [ref=f5e997] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e998]:
            - link "Aujourd’hui" [ref=f5e999] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=f5e1000]:
            - link "Ce week-end" [ref=f5e1001] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e1002]:
            - link "Événements gratuits" [ref=f5e1003] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=f5e1004]:
        - paragraph [ref=f5e1005]: Services
        - list [ref=f5e1006]:
          - listitem [ref=f5e1007]:
            - link "Billetterie" [ref=f5e1008] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e1009]:
            - link "Salles de fête" [ref=f5e1010] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e1011]:
            - link "Restaurants et tables" [ref=f5e1012] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=f5e1013]:
        - paragraph [ref=f5e1014]: Mon compte
        - list [ref=f5e1015]:
          - listitem [ref=f5e1016]:
            - link "Mes billets" [ref=f5e1017] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=f5e1018]:
            - link "Mes commandes" [ref=f5e1019] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=f5e1020]:
            - link "Notifications" [ref=f5e1021] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=f5e1022]:
            - link "Mon profil" [ref=f5e1023] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=f5e1024]:
        - paragraph [ref=f5e1025]: Professionnels
        - list [ref=f5e1026]:
          - listitem [ref=f5e1027]:
            - link "Vendre mes billets" [ref=f5e1028] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e1029]:
            - link "Proposer ma salle ou mon restaurant" [ref=f5e1030] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=f5e1031]:
        - paragraph [ref=f5e1032]: Event Village
        - list [ref=f5e1033]:
          - listitem [ref=f5e1034]:
            - link "Aide et contact" [ref=f5e1035] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e1036]:
            - link "Conditions générales" [ref=f5e1037] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e1038]:
            - link "Confidentialité" [ref=f5e1039] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e1040]:
            - link "Mentions légales" [ref=f5e1041] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e1042]: Event Village, 2026. Tous droits réservés.
  - alert [ref=f5e1043]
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
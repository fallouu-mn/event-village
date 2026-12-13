# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · client >> accueil-acces-refuse — Accueil après un accès refusé (message de la redirection)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de accueil-acces-refuse__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 10 px « 13 » (a.relative.z-10 > span.relative.inline-flex > span.absolute.-right-2)",
+ ]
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
          - button "Notifications, 13 non lues" [ref=e15] [cursor=pointer]:
            - generic [ref=e19]: "13"
          - 'button "Mode d''affichage : passer en mode clair" [ref=e21] [cursor=pointer]':
            - generic [ref=e22]: "Mode d'affichage :"
            - generic [ref=e23]: passer en mode clair
          - link "Mon profil (Fatou Mbaye)" [ref=e29] [cursor=pointer]:
            - /url: /profile
            - generic [aria-hidden] [ref=e30]: FM
      - main [ref=e32]:
        - generic [ref=e33]:
          - alert [ref=e34]:
            - paragraph [ref=e40]: Cet espace est réservé aux administrateurs.
          - generic [ref=e41]:
            - generic [ref=e42]:
              - region [ref=e43]:
                - heading "Sorties à ne pas manquer" [level=2] [ref=e44]
                - article "1 sur 5" [ref=e46]:
                  - generic [ref=e48]:
                    - paragraph [ref=e49]: dim. 13 déc. · 17:45
                    - heading [level=3] [ref=e50]:
                      - link "Nuit du Sabar — édition d’automne" [ref=e51] [cursor=pointer]:
                        - /url: /events/3c15081d-7b39-4251-9855-06c007d25647
                    - paragraph [ref=e52]: Dakar · Esplanade de la Corniche Ouest
                    - generic [ref=e54]:
                      - generic [ref=e55]: Dès
                      - generic [ref=e56]: 5 000 F CFA
                - group "Choisir une sortie" [ref=e58]:
                  - 'button "Sortie 1 sur 5 : Nuit du Sabar — édition d’automne" [ref=e59] [cursor=pointer]'
                  - 'button "Sortie 2 sur 5 : Concert des Lumières de Gorée" [ref=e62] [cursor=pointer]'
                  - 'button "Sortie 3 sur 5 : Nuit du slam de Kaolack" [ref=e64] [cursor=pointer]'
                  - 'button "Sortie 4 sur 5 : Marché gourmand de la Petite-Côte" [ref=e66] [cursor=pointer]'
                  - 'button "Sortie 5 sur 5 : Dîner-spectacle au bord du Saloum" [ref=e68] [cursor=pointer]'
              - navigation "Catégories de sorties" [ref=e70]:
                - list [ref=e71]:
                  - listitem [ref=e72]:
                    - link "Concerts & Musique 6" [ref=e73] [cursor=pointer]:
                      - /url: /explore?categorie=CONCERT
                      - text: Concerts & Musique
                      - generic [ref=e78]: "6"
                  - listitem [ref=e79]:
                    - link "Festivals 3" [ref=e80] [cursor=pointer]:
                      - /url: /explore?categorie=FESTIVAL
                      - text: Festivals
                      - generic [ref=e85]: "3"
                  - listitem [ref=e86]:
                    - link "Gastronomie & Tables 1" [ref=e87] [cursor=pointer]:
                      - /url: /explore?categorie=FOOD
                      - text: Gastronomie & Tables
                      - generic [ref=e93]: "1"
                  - listitem [ref=e94]:
                    - link "Salles & Réceptions 2" [ref=e95] [cursor=pointer]:
                      - /url: /explore?categorie=SALLE
                      - text: Salles & Réceptions
                      - generic [ref=e100]: "2"
              - region [ref=e101]:
                - heading "Vos prochaines sorties au Sénégal" [level=1] [ref=e102]
                - paragraph [ref=e103]: "Concerts, festivals, soirées et sorties en famille : choisissez votre place, payez avec Wave ou Orange Money et entrez avec le billet de votre téléphone."
                - search [ref=e104]:
                  - generic [ref=e105]: Rechercher un événement
                  - searchbox "Rechercher un événement" [ref=e107]
                  - button "Rechercher" [ref=e108] [cursor=pointer]
              - generic [ref=e109]:
                - navigation "Services" [ref=e110]:
                  - list [ref=e111]:
                    - listitem [ref=e112]:
                      - link "Événements" [ref=e113] [cursor=pointer]:
                        - /url: /explore
                - navigation [ref=e119]:
                  - heading "Quand sortez-vous ?" [level=2] [ref=e120]
                  - list [ref=e121]:
                    - listitem [ref=e122]:
                      - link "Ce soir 1 sortie" [ref=e123] [cursor=pointer]:
                        - /url: /explore?quand=soir
                        - generic [ref=e124]:
                          - generic [ref=e125]: Ce soir
                          - generic [ref=e129]: 1 sortie
                    - listitem [ref=e130]:
                      - link "Ce week-end 1 sortie" [ref=e131] [cursor=pointer]:
                        - /url: /explore?quand=weekend
                        - generic [ref=e132]:
                          - generic [ref=e133]: Ce week-end
                          - generic [ref=e138]: 1 sortie
              - region [ref=e139]:
                - heading "Acheter en confiance" [level=2] [ref=e140]
                - list [ref=e141]:
                  - listitem [ref=e142]:
                    - generic [ref=e143]: Wave et Orange Money
                  - listitem [ref=e149]:
                    - generic [ref=e150]: Confirmation par SMS
                  - listitem [ref=e156]:
                    - generic [ref=e157]: Remboursé si annulé
                  - listitem [ref=e164]:
                    - link "Aide et contact" [ref=e165] [cursor=pointer]:
                      - /url: /aide
            - region [ref=e176]:
              - generic [ref=e177]:
                - generic [ref=e178]:
                  - heading "Populaires" [level=2] [ref=e179]
                  - paragraph [ref=e180]: Les événements les plus demandés des 7 derniers jours.
                - link "Tout voir" [ref=e181] [cursor=pointer]:
                  - /url: /explore
              - list [ref=e184]:
                - listitem [ref=e185]:
                  - article [ref=e186]:
                    - generic [ref=e187]:
                      - generic: En cours
                      - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e188] [cursor=pointer]'
                    - generic [ref=e191]:
                      - paragraph [ref=e192]: Concerts & Musique
                      - heading [level=3] [ref=e193]:
                        - link "Nuit du Sabar — édition d’automne" [ref=e194] [cursor=pointer]:
                          - /url: /events/3c15081d-7b39-4251-9855-06c007d25647
                      - paragraph [ref=e195]:
                        - generic [ref=e198]: dim. 13 déc. · 17:45
                      - paragraph [ref=e199]: Commence dans 40 min
                      - paragraph [ref=e200]:
                        - generic [ref=e204]: Dakar · Esplanade de la Corniche Ouest
                      - paragraph [ref=e205]:
                        - generic [ref=e206]:
                          - generic [ref=e207]: Dès
                          - generic [ref=e208]: 5 000 F CFA
                - listitem [ref=e209]:
                  - article [ref=e210]:
                    - generic [ref=e211]:
                      - generic: En cours
                      - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [pressed] [ref=e212] [cursor=pointer]'
                    - generic [ref=e215]:
                      - paragraph [ref=e216]: Festivals
                      - heading [level=3] [ref=e217]:
                        - link "Festival Jazz sur le Fleuve" [ref=e218] [cursor=pointer]:
                          - /url: /events/3dbe41d4-da48-492d-baf8-a5b3ae5bc8cc
                      - paragraph [ref=e219]:
                        - generic [ref=e222]: ven. 25 déc. · 18:00
                      - paragraph [ref=e223]:
                        - generic [ref=e227]: Saint-Louis · Quai des Pêcheurs
                      - paragraph [ref=e228]:
                        - generic [ref=e229]:
                          - generic [ref=e230]: Dès
                          - generic [ref=e231]: 7 500 F CFA
                - listitem [ref=e232]:
                  - article [ref=e233]:
                    - generic [ref=e234]:
                      - generic: En cours
                      - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=e235] [cursor=pointer]'
                    - generic [ref=e238]:
                      - paragraph [ref=e239]: Gastronomie & Tables
                      - heading [level=3] [ref=e240]:
                        - link "Marché gourmand de la Petite-Côte" [ref=e241] [cursor=pointer]:
                          - /url: /events/2d7a76c9-7c04-4fe5-ab42-0a4f6a47a3c0
                      - paragraph [ref=e242]:
                        - generic [ref=e245]: ven. 18 déc. · 10:00
                      - paragraph [ref=e246]: Commence dans 4 j 16 h
                      - paragraph [ref=e247]:
                        - generic [ref=e251]: Mbour · Place du Marché Central
                      - paragraph [ref=e252]:
                        - generic [ref=e253]:
                          - generic [ref=e254]: Dès
                          - generic [ref=e255]: 1 000 F CFA
                - listitem [ref=e256]:
                  - article [ref=e257]:
                    - generic [ref=e258]:
                      - generic: En cours
                      - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=e259] [cursor=pointer]'
                    - generic [ref=e262]:
                      - paragraph [ref=e263]: Concerts & Musique
                      - heading [level=3] [ref=e264]:
                        - link "Nuit du slam de Kaolack" [ref=e265] [cursor=pointer]:
                          - /url: /events/53dd24c3-d5e0-4db9-8697-c46026352633
                      - paragraph [ref=e266]:
                        - generic [ref=e269]: lun. 14 déc. · 21:00
                      - paragraph [ref=e270]: Commence dans 1 j 3 h
                      - paragraph [ref=e271]:
                        - generic [ref=e275]: Kaolack · Centre culturel régional
                      - generic [ref=e276]: Dernières places
                      - paragraph [ref=e279]:
                        - generic [ref=e280]:
                          - generic [ref=e281]: Dès
                          - generic [ref=e282]: 3 000 F CFA
                - listitem [ref=e283]:
                  - article [ref=e284]:
                    - generic [ref=e285]:
                      - generic: En cours
                      - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=e286] [cursor=pointer]'
                    - generic [ref=e289]:
                      - paragraph [ref=e290]: Salles & Réceptions
                      - heading [level=3] [ref=e291]:
                        - link "Gala des entrepreneurs du Saloum" [ref=e292] [cursor=pointer]:
                          - /url: /events/518316f8-5000-4551-a1c6-263576532a9d
                      - paragraph [ref=e293]:
                        - generic [ref=e296]: dim. 3 janv. · 19:30
                      - paragraph [ref=e297]:
                        - generic [ref=e301]: Kaolack · Salle des Palétuviers
                      - paragraph [ref=e302]:
                        - generic [ref=e303]:
                          - generic [ref=e304]: Dès
                          - generic [ref=e305]: 10 000 F CFA
                - listitem [ref=e306]:
                  - article [ref=e307]:
                    - generic [ref=e308]:
                      - generic: En cours
                      - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e309] [cursor=pointer]'
                    - generic [ref=e312]:
                      - paragraph [ref=e313]: Concerts & Musique
                      - heading [level=3] [ref=e314]:
                        - link "Concert des Lumières de Gorée" [ref=e315] [cursor=pointer]:
                          - /url: /events/ac532c8b-f133-4f13-8e8f-addbabfbeccd
                      - paragraph [ref=e316]:
                        - generic [ref=e319]: lun. 14 déc. · 13:00
                      - paragraph [ref=e320]: Commence dans 19 h 55 min
                      - paragraph [ref=e321]:
                        - generic [ref=e325]: Gorée · Place du Gouvernement
                      - paragraph [ref=e326]:
                        - generic [ref=e327]:
                          - generic [ref=e328]: Dès
                          - generic [ref=e329]: 6 000 F CFA
                - listitem [ref=e330]:
                  - article [ref=e331]:
                    - generic [ref=e332]:
                      - generic: En cours
                      - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=e333] [cursor=pointer]'
                    - generic [ref=e336]:
                      - paragraph [ref=e337]: Salles & Réceptions
                      - heading [level=3] [ref=e338]:
                        - link "Dîner-spectacle au bord du Saloum" [ref=e339] [cursor=pointer]:
                          - /url: /events/617de392-fff0-4f3d-8a91-5c601d263f2b
                      - paragraph [ref=e340]:
                        - generic [ref=e343]: lun. 21 déc. · 20:00
                      - paragraph [ref=e344]:
                        - generic [ref=e348]: Foundiougne · Terrasse des Pirogues
                      - paragraph [ref=e349]:
                        - generic [ref=e350]:
                          - generic [ref=e351]: Dès
                          - generic [ref=e352]: 25 000 F CFA
                - listitem [ref=e353]:
                  - article [ref=e354]:
                    - generic [ref=e355]:
                      - generic: En cours
                      - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=e356] [cursor=pointer]'
                    - generic [ref=e359]:
                      - paragraph [ref=e360]: Festivals
                      - heading [level=3] [ref=e361]:
                        - link "Carnaval des enfants de Saly" [ref=e362] [cursor=pointer]:
                          - /url: /events/2db22852-899a-4e31-bb47-69b91f20a757
                      - paragraph [ref=e363]:
                        - generic [ref=e366]: mar. 12 janv. · 15:00
                      - paragraph [ref=e367]:
                        - generic [ref=e371]: Saly · Promenade des Filaos
                      - paragraph [ref=e372]:
                        - generic [ref=e373]:
                          - generic [ref=e374]: Dès
                          - generic [ref=e375]: 2 000 F CFA
                - listitem [ref=e376]:
                  - article [ref=e377]:
                    - generic [ref=e378]:
                      - generic: En cours
                      - 'button "Mettre en favori : Festival des rythmes de Casamance" [ref=e379] [cursor=pointer]'
                    - generic [ref=e382]:
                      - paragraph [ref=e383]: Festivals
                      - heading [level=3] [ref=e384]:
                        - link "Festival des rythmes de Casamance" [ref=e385] [cursor=pointer]:
                          - /url: /events/670abae7-0978-41e2-baa2-9290e6b6e0be
                      - paragraph [ref=e386]:
                        - generic [ref=e389]: ven. 8 janv. · 17:00
                      - paragraph [ref=e390]:
                        - generic [ref=e394]: Ziguinchor · Esplanade du Port
                      - paragraph [ref=e395]:
                        - generic [ref=e396]:
                          - generic [ref=e397]: Dès
                          - generic [ref=e398]: 5 000 F CFA
                - listitem [ref=e399]:
                  - article [ref=e400]:
                    - generic [ref=e401]:
                      - generic: En cours
                      - 'button "Mettre en favori : Soirée Kora & Lumières" [ref=e402] [cursor=pointer]'
                    - generic [ref=e405]:
                      - paragraph [ref=e406]: Concerts & Musique
                      - heading [level=3] [ref=e407]:
                        - link "Soirée Kora & Lumières" [ref=e408] [cursor=pointer]:
                          - /url: /events/6bb1a89e-b3b0-4420-87dd-a3f2f1834fa9
                      - paragraph [ref=e409]:
                        - generic [ref=e412]: mer. 30 déc. · 20:30
                      - paragraph [ref=e413]:
                        - generic [ref=e417]: Dakar · Jardin de la Maison des Arts
                      - paragraph [ref=e418]:
                        - generic [ref=e419]:
                          - generic [ref=e420]: Dès
                          - generic [ref=e421]: 6 000 F CFA
            - region [ref=e422]:
              - generic [ref=e423]:
                - generic [ref=e424]:
                  - heading "Cette semaine" [level=2] [ref=e425]
                  - paragraph [ref=e426]: Aujourd’hui et les six prochains jours.
                - link "Tout voir (4)" [ref=e427] [cursor=pointer]:
                  - /url: /explore?quand=semaine
              - list [ref=e430]:
                - listitem [ref=e431]:
                  - article [ref=e432]:
                    - generic [ref=e433]:
                      - generic: En cours
                      - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e434] [cursor=pointer]'
                    - generic [ref=e437]:
                      - paragraph [ref=e438]: Concerts & Musique
                      - heading [level=3] [ref=e439]:
                        - link "Nuit du Sabar — édition d’automne" [ref=e440] [cursor=pointer]:
                          - /url: /events/3c15081d-7b39-4251-9855-06c007d25647
                      - paragraph [ref=e441]:
                        - generic [ref=e444]: dim. 13 déc. · 17:45
                      - paragraph [ref=e445]: Commence dans 40 min
                      - paragraph [ref=e446]:
                        - generic [ref=e450]: Dakar · Esplanade de la Corniche Ouest
                      - paragraph [ref=e451]:
                        - generic [ref=e452]:
                          - generic [ref=e453]: Dès
                          - generic [ref=e454]: 5 000 F CFA
                - listitem [ref=e455]:
                  - article [ref=e456]:
                    - generic [ref=e457]:
                      - generic: En cours
                      - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e458] [cursor=pointer]'
                    - generic [ref=e461]:
                      - paragraph [ref=e462]: Concerts & Musique
                      - heading [level=3] [ref=e463]:
                        - link "Concert des Lumières de Gorée" [ref=e464] [cursor=pointer]:
                          - /url: /events/ac532c8b-f133-4f13-8e8f-addbabfbeccd
                      - paragraph [ref=e465]:
                        - generic [ref=e468]: lun. 14 déc. · 13:00
                      - paragraph [ref=e469]: Commence dans 19 h 55 min
                      - paragraph [ref=e470]:
                        - generic [ref=e474]: Gorée · Place du Gouvernement
                      - paragraph [ref=e475]:
                        - generic [ref=e476]:
                          - generic [ref=e477]: Dès
                          - generic [ref=e478]: 6 000 F CFA
                - listitem [ref=e479]:
                  - article [ref=e480]:
                    - generic [ref=e481]:
                      - generic: En cours
                      - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=e482] [cursor=pointer]'
                    - generic [ref=e485]:
                      - paragraph [ref=e486]: Concerts & Musique
                      - heading [level=3] [ref=e487]:
                        - link "Nuit du slam de Kaolack" [ref=e488] [cursor=pointer]:
                          - /url: /events/53dd24c3-d5e0-4db9-8697-c46026352633
                      - paragraph [ref=e489]:
                        - generic [ref=e492]: lun. 14 déc. · 21:00
                      - paragraph [ref=e493]: Commence dans 1 j 3 h
                      - paragraph [ref=e494]:
                        - generic [ref=e498]: Kaolack · Centre culturel régional
                      - generic [ref=e499]: Dernières places
                      - paragraph [ref=e502]:
                        - generic [ref=e503]:
                          - generic [ref=e504]: Dès
                          - generic [ref=e505]: 3 000 F CFA
                - listitem [ref=e506]:
                  - article [ref=e507]:
                    - generic [ref=e508]:
                      - generic: En cours
                      - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=e509] [cursor=pointer]'
                    - generic [ref=e512]:
                      - paragraph [ref=e513]: Gastronomie & Tables
                      - heading [level=3] [ref=e514]:
                        - link "Marché gourmand de la Petite-Côte" [ref=e515] [cursor=pointer]:
                          - /url: /events/2d7a76c9-7c04-4fe5-ab42-0a4f6a47a3c0
                      - paragraph [ref=e516]:
                        - generic [ref=e519]: ven. 18 déc. · 10:00
                      - paragraph [ref=e520]: Commence dans 4 j 16 h
                      - paragraph [ref=e521]:
                        - generic [ref=e525]: Mbour · Place du Marché Central
                      - paragraph [ref=e526]:
                        - generic [ref=e527]:
                          - generic [ref=e528]: Dès
                          - generic [ref=e529]: 1 000 F CFA
            - region [ref=e530]:
              - generic [ref=e531]:
                - heading "Par catégorie" [level=2] [ref=e532]
                - list [ref=e533]:
                  - listitem [ref=e534]:
                    - link "Concerts & Musique 6" [ref=e535] [cursor=pointer]:
                      - /url: /explore?categorie=CONCERT
                      - text: Concerts & Musique
                      - generic [ref=e536]: "6"
                  - listitem [ref=e537]:
                    - link "Festivals 3" [ref=e538] [cursor=pointer]:
                      - /url: /explore?categorie=FESTIVAL
                      - text: Festivals
                      - generic [ref=e539]: "3"
                  - listitem [ref=e540]:
                    - link "Gastronomie & Tables 1" [ref=e541] [cursor=pointer]:
                      - /url: /explore?categorie=FOOD
                      - text: Gastronomie & Tables
                      - generic [ref=e542]: "1"
                  - listitem [ref=e543]:
                    - link "Salles & Réceptions 2" [ref=e544] [cursor=pointer]:
                      - /url: /explore?categorie=SALLE
                      - text: Salles & Réceptions
                      - generic [ref=e545]: "2"
              - generic [ref=e546]:
                - generic [ref=e547]:
                  - heading "Concerts & Musique" [level=3] [ref=e548]
                  - 'link "Tout voir : Concerts & Musique" [ref=e549] [cursor=pointer]':
                    - /url: /explore?categorie=CONCERT
                    - text: Tout voir
                - list [ref=e552]:
                  - listitem [ref=e553]:
                    - article [ref=e554]:
                      - generic [ref=e555]:
                        - generic: En cours
                        - 'button "Mettre en favori : Nuit du Sabar — édition d’automne" [ref=e556] [cursor=pointer]'
                      - generic [ref=e559]:
                        - paragraph [ref=e560]: Concerts & Musique
                        - heading [level=3] [ref=e561]:
                          - link "Nuit du Sabar — édition d’automne" [ref=e562] [cursor=pointer]:
                            - /url: /events/3c15081d-7b39-4251-9855-06c007d25647
                        - paragraph [ref=e563]:
                          - generic [ref=e566]: dim. 13 déc. · 17:45
                        - paragraph [ref=e567]: Commence dans 40 min
                        - paragraph [ref=e568]:
                          - generic [ref=e572]: Dakar · Esplanade de la Corniche Ouest
                        - paragraph [ref=e573]:
                          - generic [ref=e574]:
                            - generic [ref=e575]: Dès
                            - generic [ref=e576]: 5 000 F CFA
                  - listitem [ref=e577]:
                    - article [ref=e578]:
                      - generic [ref=e579]:
                        - generic: En cours
                        - 'button "Mettre en favori : Concert des Lumières de Gorée" [ref=e580] [cursor=pointer]'
                      - generic [ref=e583]:
                        - paragraph [ref=e584]: Concerts & Musique
                        - heading [level=3] [ref=e585]:
                          - link "Concert des Lumières de Gorée" [ref=e586] [cursor=pointer]:
                            - /url: /events/ac532c8b-f133-4f13-8e8f-addbabfbeccd
                        - paragraph [ref=e587]:
                          - generic [ref=e590]: lun. 14 déc. · 13:00
                        - paragraph [ref=e591]: Commence dans 19 h 55 min
                        - paragraph [ref=e592]:
                          - generic [ref=e596]: Gorée · Place du Gouvernement
                        - paragraph [ref=e597]:
                          - generic [ref=e598]:
                            - generic [ref=e599]: Dès
                            - generic [ref=e600]: 6 000 F CFA
                  - listitem [ref=e601]:
                    - article [ref=e602]:
                      - generic [ref=e603]:
                        - generic: En cours
                        - 'button "Mettre en favori : Nuit du slam de Kaolack" [ref=e604] [cursor=pointer]'
                      - generic [ref=e607]:
                        - paragraph [ref=e608]: Concerts & Musique
                        - heading [level=3] [ref=e609]:
                          - link "Nuit du slam de Kaolack" [ref=e610] [cursor=pointer]:
                            - /url: /events/53dd24c3-d5e0-4db9-8697-c46026352633
                        - paragraph [ref=e611]:
                          - generic [ref=e614]: lun. 14 déc. · 21:00
                        - paragraph [ref=e615]: Commence dans 1 j 3 h
                        - paragraph [ref=e616]:
                          - generic [ref=e620]: Kaolack · Centre culturel régional
                        - generic [ref=e621]: Dernières places
                        - paragraph [ref=e624]:
                          - generic [ref=e625]:
                            - generic [ref=e626]: Dès
                            - generic [ref=e627]: 3 000 F CFA
                  - listitem [ref=e628]:
                    - article [ref=e629]:
                      - generic [ref=e630]:
                        - generic: En cours
                        - 'button "Mettre en favori : Soirée Kora & Lumières" [ref=e631] [cursor=pointer]'
                      - generic [ref=e634]:
                        - paragraph [ref=e635]: Concerts & Musique
                        - heading [level=3] [ref=e636]:
                          - link "Soirée Kora & Lumières" [ref=e637] [cursor=pointer]:
                            - /url: /events/6bb1a89e-b3b0-4420-87dd-a3f2f1834fa9
                        - paragraph [ref=e638]:
                          - generic [ref=e641]: mer. 30 déc. · 20:30
                        - paragraph [ref=e642]:
                          - generic [ref=e646]: Dakar · Jardin de la Maison des Arts
                        - paragraph [ref=e647]:
                          - generic [ref=e648]:
                            - generic [ref=e649]: Dès
                            - generic [ref=e650]: 6 000 F CFA
              - generic [ref=e651]:
                - generic [ref=e652]:
                  - heading "Festivals" [level=3] [ref=e653]
                  - 'link "Tout voir : Festivals" [ref=e654] [cursor=pointer]':
                    - /url: /explore?categorie=FESTIVAL
                    - text: Tout voir
                - list [ref=e657]:
                  - listitem [ref=e658]:
                    - article [ref=e659]:
                      - generic [ref=e660]:
                        - generic: En cours
                        - 'button "Mettre en favori : Festival Jazz sur le Fleuve" [pressed] [ref=e661] [cursor=pointer]'
                      - generic [ref=e664]:
                        - paragraph [ref=e665]: Festivals
                        - heading [level=3] [ref=e666]:
                          - link "Festival Jazz sur le Fleuve" [ref=e667] [cursor=pointer]:
                            - /url: /events/3dbe41d4-da48-492d-baf8-a5b3ae5bc8cc
                        - paragraph [ref=e668]:
                          - generic [ref=e671]: ven. 25 déc. · 18:00
                        - paragraph [ref=e672]:
                          - generic [ref=e676]: Saint-Louis · Quai des Pêcheurs
                        - paragraph [ref=e677]:
                          - generic [ref=e678]:
                            - generic [ref=e679]: Dès
                            - generic [ref=e680]: 7 500 F CFA
                  - listitem [ref=e681]:
                    - article [ref=e682]:
                      - generic [ref=e683]:
                        - generic: En cours
                        - 'button "Mettre en favori : Festival des rythmes de Casamance" [ref=e684] [cursor=pointer]'
                      - generic [ref=e687]:
                        - paragraph [ref=e688]: Festivals
                        - heading [level=3] [ref=e689]:
                          - link "Festival des rythmes de Casamance" [ref=e690] [cursor=pointer]:
                            - /url: /events/670abae7-0978-41e2-baa2-9290e6b6e0be
                        - paragraph [ref=e691]:
                          - generic [ref=e694]: ven. 8 janv. · 17:00
                        - paragraph [ref=e695]:
                          - generic [ref=e699]: Ziguinchor · Esplanade du Port
                        - paragraph [ref=e700]:
                          - generic [ref=e701]:
                            - generic [ref=e702]: Dès
                            - generic [ref=e703]: 5 000 F CFA
                  - listitem [ref=e704]:
                    - article [ref=e705]:
                      - generic [ref=e706]:
                        - generic: En cours
                        - 'button "Mettre en favori : Carnaval des enfants de Saly" [ref=e707] [cursor=pointer]'
                      - generic [ref=e710]:
                        - paragraph [ref=e711]: Festivals
                        - heading [level=3] [ref=e712]:
                          - link "Carnaval des enfants de Saly" [ref=e713] [cursor=pointer]:
                            - /url: /events/2db22852-899a-4e31-bb47-69b91f20a757
                        - paragraph [ref=e714]:
                          - generic [ref=e717]: mar. 12 janv. · 15:00
                        - paragraph [ref=e718]:
                          - generic [ref=e722]: Saly · Promenade des Filaos
                        - paragraph [ref=e723]:
                          - generic [ref=e724]:
                            - generic [ref=e725]: Dès
                            - generic [ref=e726]: 2 000 F CFA
              - generic [ref=e727]:
                - generic [ref=e728]:
                  - heading "Gastronomie & Tables" [level=3] [ref=e729]
                  - 'link "Tout voir : Gastronomie & Tables" [ref=e730] [cursor=pointer]':
                    - /url: /explore?categorie=FOOD
                    - text: Tout voir
                - list [ref=e733]:
                  - listitem [ref=e734]:
                    - article [ref=e735]:
                      - generic [ref=e736]:
                        - generic: En cours
                        - 'button "Mettre en favori : Marché gourmand de la Petite-Côte" [ref=e737] [cursor=pointer]'
                      - generic [ref=e740]:
                        - paragraph [ref=e741]: Gastronomie & Tables
                        - heading [level=3] [ref=e742]:
                          - link "Marché gourmand de la Petite-Côte" [ref=e743] [cursor=pointer]:
                            - /url: /events/2d7a76c9-7c04-4fe5-ab42-0a4f6a47a3c0
                        - paragraph [ref=e744]:
                          - generic [ref=e747]: ven. 18 déc. · 10:00
                        - paragraph [ref=e748]: Commence dans 4 j 16 h
                        - paragraph [ref=e749]:
                          - generic [ref=e753]: Mbour · Place du Marché Central
                        - paragraph [ref=e754]:
                          - generic [ref=e755]:
                            - generic [ref=e756]: Dès
                            - generic [ref=e757]: 1 000 F CFA
              - generic [ref=e758]:
                - generic [ref=e759]:
                  - heading "Salles & Réceptions" [level=3] [ref=e760]
                  - 'link "Tout voir : Salles & Réceptions" [ref=e761] [cursor=pointer]':
                    - /url: /explore?categorie=SALLE
                    - text: Tout voir
                - list [ref=e764]:
                  - listitem [ref=e765]:
                    - article [ref=e766]:
                      - generic [ref=e767]:
                        - generic: En cours
                        - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum" [ref=e768] [cursor=pointer]'
                      - generic [ref=e771]:
                        - paragraph [ref=e772]: Salles & Réceptions
                        - heading [level=3] [ref=e773]:
                          - link "Dîner-spectacle au bord du Saloum" [ref=e774] [cursor=pointer]:
                            - /url: /events/617de392-fff0-4f3d-8a91-5c601d263f2b
                        - paragraph [ref=e775]:
                          - generic [ref=e778]: lun. 21 déc. · 20:00
                        - paragraph [ref=e779]:
                          - generic [ref=e783]: Foundiougne · Terrasse des Pirogues
                        - paragraph [ref=e784]:
                          - generic [ref=e785]:
                            - generic [ref=e786]: Dès
                            - generic [ref=e787]: 25 000 F CFA
                  - listitem [ref=e788]:
                    - article [ref=e789]:
                      - generic [ref=e790]:
                        - generic: En cours
                        - 'button "Mettre en favori : Gala des entrepreneurs du Saloum" [ref=e791] [cursor=pointer]'
                      - generic [ref=e794]:
                        - paragraph [ref=e795]: Salles & Réceptions
                        - heading [level=3] [ref=e796]:
                          - link "Gala des entrepreneurs du Saloum" [ref=e797] [cursor=pointer]:
                            - /url: /events/518316f8-5000-4551-a1c6-263576532a9d
                        - paragraph [ref=e798]:
                          - generic [ref=e801]: dim. 3 janv. · 19:30
                        - paragraph [ref=e802]:
                          - generic [ref=e806]: Kaolack · Salle des Palétuviers
                        - paragraph [ref=e807]:
                          - generic [ref=e808]:
                            - generic [ref=e809]: Dès
                            - generic [ref=e810]: 10 000 F CFA
            - region [ref=e811]:
              - generic [ref=e812]:
                - generic [ref=e813]:
                  - heading "Près de chez vous" [level=2] [ref=e814]
                  - paragraph [ref=e815]: Les prochains événements dans votre ville.
                - generic [ref=e816]:
                  - generic [ref=e817]: Votre ville
                  - combobox "Votre ville" [ref=e820] [cursor=pointer]:
                    - option "Choisir une ville" [disabled] [selected]
                    - option "Dakar"
                    - option "Foundiougne"
                    - option "Gorée"
                    - option "Kaolack"
                    - option "Mbour"
                    - option "Saint-Louis"
                    - option "Saly"
                    - option "Ziguinchor"
              - generic [ref=e821]:
                - heading "Choisissez votre ville" [level=3] [ref=e826]
                - paragraph [ref=e827]: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
            - region [ref=e828]:
              - generic [ref=e829]:
                - generic [ref=e830]:
                  - heading "Partout au Sénégal" [level=2] [ref=e831]
                  - paragraph [ref=e832]: Les événements à venir, sur la carte du Sénégal.
                - link "Ouvrir la carte" [ref=e833] [cursor=pointer]:
                  - /url: /explore?vue=carte
            - region [ref=e839]:
              - heading "Comment ça marche" [level=2] [ref=e840]
              - list [ref=e841]:
                - listitem [ref=e842]:
                  - generic [aria-hidden] [ref=e843]: "1"
                  - generic [ref=e844]:
                    - paragraph [ref=e845]:
                      - generic [ref=e846]: "Étape 1 :"
                      - text: Choisissez
                    - paragraph [ref=e847]: Trouvez votre sortie, puis choisissez une catégorie et le nombre de billets.
                - listitem [ref=e848]:
                  - generic [aria-hidden] [ref=e849]: "2"
                  - generic [ref=e850]:
                    - paragraph [ref=e851]:
                      - generic [ref=e852]: "Étape 2 :"
                      - text: Payez
                    - paragraph [ref=e853]: Avec Wave ou Orange Money, depuis votre téléphone.
                - listitem [ref=e854]:
                  - generic [aria-hidden] [ref=e855]: "3"
                  - generic [ref=e856]:
                    - paragraph [ref=e857]:
                      - generic [ref=e858]: "Étape 3 :"
                      - text: Entrez
                    - paragraph [ref=e859]: "Montrez votre billet dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas."
              - link "Explorer les sorties" [ref=e860] [cursor=pointer]:
                - /url: /explore
            - region [ref=e865]:
              - generic [ref=e872]:
                - heading "Invitez vos proches" [level=2] [ref=e873]
                - paragraph [ref=e874]:
                  - text: "Partagez votre lien : vous recevez"
                  - strong [ref=e875]: 5 %
                  - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
                  - strong [ref=e876]: 12 mois
                  - text: ", et"
                  - strong [ref=e877]: 2 %
                  - text: sur ceux des personnes qu’ils invitent.
              - link "Obtenir mon lien" [ref=e878] [cursor=pointer]:
                - /url: /wallet
            - region [ref=e883]:
              - generic [ref=e884]:
                - paragraph [ref=e885]: Organisateurs
                - heading "Vous organisez des événements ? Vendez vos billets avec Event Village." [level=2] [ref=e886]
                - list [ref=e887]:
                  - listitem [ref=e888]:
                    - generic [ref=e892]: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
                  - listitem [ref=e893]:
                    - generic [ref=e897]: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
                  - listitem [ref=e898]:
                    - generic [ref=e902]: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
                - link "Vendre mes billets" [ref=e904] [cursor=pointer]:
                  - /url: /partner/register
    - navigation "Navigation rapide":
      - generic [ref=e909]:
        - link "Accueil" [ref=e911] [cursor=pointer]:
          - /url: /
        - link "Explorer" [ref=e917] [cursor=pointer]:
          - /url: /explore
        - link "Billets" [ref=e923] [cursor=pointer]:
          - /url: /tickets
        - link "Notifications (13 nouvelles notifications)" [ref=e928] [cursor=pointer]:
          - /url: /notifications
          - generic [aria-hidden] [ref=e933]: "13"
          - generic [ref=e934]:
            - text: Notifications
            - generic [ref=e935]: (13 nouvelles notifications)
        - link "Portefeuille" [ref=e936] [cursor=pointer]:
          - /url: /wallet
  - contentinfo [ref=e943]:
    - heading "Pied de page" [level=2] [ref=e944]
    - generic [ref=e945]:
      - generic [ref=e946]:
        - paragraph [ref=e947]: Event Village
        - paragraph [ref=e948]: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
      - navigation "Sortir" [ref=e949]:
        - paragraph [ref=e950]: Sortir
        - list [ref=e951]:
          - listitem [ref=e952]:
            - link "Explorer les événements" [ref=e953] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e954]:
            - link "Aujourd’hui" [ref=e955] [cursor=pointer]:
              - /url: /explore?quand=aujourdhui
          - listitem [ref=e956]:
            - link "Ce week-end" [ref=e957] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=e958]:
            - link "Événements gratuits" [ref=e959] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Services" [ref=e960]:
        - paragraph [ref=e961]: Services
        - list [ref=e962]:
          - listitem [ref=e963]:
            - link "Billetterie" [ref=e964] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=e965]:
            - link "Salles de fête" [ref=e966] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=e967]:
            - link "Restaurants et tables" [ref=e968] [cursor=pointer]:
              - /url: /tables
      - navigation "Mon compte" [ref=e969]:
        - paragraph [ref=e970]: Mon compte
        - list [ref=e971]:
          - listitem [ref=e972]:
            - link "Mes billets" [ref=e973] [cursor=pointer]:
              - /url: /tickets
          - listitem [ref=e974]:
            - link "Mes commandes" [ref=e975] [cursor=pointer]:
              - /url: /orders
          - listitem [ref=e976]:
            - link "Notifications" [ref=e977] [cursor=pointer]:
              - /url: /notifications
          - listitem [ref=e978]:
            - link "Mon profil" [ref=e979] [cursor=pointer]:
              - /url: /profile
      - navigation "Professionnels" [ref=e980]:
        - paragraph [ref=e981]: Professionnels
        - list [ref=e982]:
          - listitem [ref=e983]:
            - link "Vendre mes billets" [ref=e984] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=e985]:
            - link "Proposer ma salle ou mon restaurant" [ref=e986] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Event Village" [ref=e987]:
        - paragraph [ref=e988]: Event Village
        - list [ref=e989]:
          - listitem [ref=e990]:
            - link "Aide et contact" [ref=e991] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=e992]:
            - link "Conditions générales" [ref=e993] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=e994]:
            - link "Confidentialité" [ref=e995] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=e996]:
            - link "Mentions légales" [ref=e997] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=e998]: Event Village, 2026. Tous droits réservés.
  - alert [ref=e999]
```

# Test source

```ts
  267 |                     }
  268 |                     // Retenue jusqu'à la fermeture de la page : ni réponse ni erreur (réseau lent, téléchargement en cours)
  269 |                     await new Promise<void>((resolve) => { page.once('close', () => resolve()); });
  270 |                 });
  271 |             }
  272 |             if (screen.fakePush) {
  273 |                 const subscription = screen.fakePush === 'granted' ? await fakePushSubscriber() : null;
  274 |                 record.notes.push(screen.fakePush === 'granted'
  275 |                     ? `push simulé (granted) : permission accordée au clic sans fenêtre, inscription du service worker et pushManager.subscribe remplacés ; abonnement du faux service push ${subscription?.endpoint ?? '?'} ; configuration VAPID, route d'inscription et base réelles`
  276 |                     : screen.fakePush === 'denied'
  277 |                         ? 'push simulé (denied) : Notification.permission = « denied », appels à requestPermission comptés'
  278 |                         : 'push simulé (unsupported) : window.PushManager et window.Notification supprimés');
  279 |                 await context.addInitScript(installFakePush, { mode: screen.fakePush, subscription });
  280 |             }
  281 |             if (screen.fakeCamera) {
  282 |                 const mode = screen.fakeCamera === 'barcode-detector' ? 'barcode-detector' : fakeScanMode();
  283 |                 record.notes.push(`caméra simulée (${mode})${mode === 'barcode-detector' ? ' : faux BarcodeDetector, payload posé par le test' : ''}`);
  284 |                 await context.addInitScript(installFakeCamera, { mode });
  285 |             }
  286 |             if (screen.offline === 'before-load') {
  287 |                 record.notes.push('connexion coupée avant le chargement (collecte d’erreurs arrêtée)');
  288 |                 guard.freeze();
  289 |                 await context.setOffline(true);
  290 |             }
  291 |             if (screen.beforeLoad) await screen.beforeLoad({ page, context });
  292 |             const response = await page.goto(record.url, { waitUntil: 'load' });
  293 |             record.status = response ? response.status() : null;
  294 |             if (screen.expectStatus !== undefined) {
  295 |                 expect(record.status, `statut HTTP du document ${record.url}`).toBe(screen.expectStatus);
  296 |             }
  297 |             if (screen.offline === 'after-load') {
  298 |                 record.notes.push('connexion coupée après le chargement (collecte d’erreurs arrêtée)');
  299 |                 guard.freeze();
  300 |                 await context.setOffline(true);
  301 |             }
  302 |             const sc = { page, context, guard, ids: demo };
  303 |             if (screen.ready) await screen.ready(sc);
  304 |             await settle(page, guard, record.notes);
  305 |             if (screen.actions) {
  306 |                 await screen.actions(sc);
  307 |                 await settle(page, guard, record.notes);
  308 |             }
  309 |             if (screen.id === 'cloche-ouverte' && vue === 'mobile') {
  310 |                 const problem = await markAllOnOneLine(page);
  311 |                 if (problem) record.blocking.push(problem);
  312 |             }
  313 |             // Design 1e (décision du 21/11, modification signalée) : contrôles toujours faits page en HAUT (position fixe) :
  314 |             // selon le défilement laissé par l'écran, une cible pouvait se trouver à moitié sous l'en-tête collant et le
  315 |             // verdict d'axe changeait d'un run à l'autre. Aucune règle d'axe changée ; la capture garde ensuite la position
  316 |             // de l'écran (barre d'achat sur page défilée…).
  317 |             // Finition 5 (point 1) : la page capturée est-elle vraiment dans le thème demandé ? (classe dark et fond lus sur la
  318 |             // page ; bloquant : depuis le design 1a, les captures « sombre » des comptes connectés sortaient en clair)
  319 |             // Lot « Next 16 » (capture « pilotage — aperçu », axe document-title, intermittente depuis le run 810) : Next sert les
  320 |             // métadonnées en flux à un navigateur ordinaire (`serveStreamingMetadata`, next/dist/server/app-render/app-render.js) ;
  321 |             // le <title> peut arriver après le contenu, et axe le cherchait avant lui. Les contrôles attendent donc le vrai
  322 |             // titre du document (non vide), sans délai fixe ; un titre qui n'arrive jamais reste un échec, nommé.
  323 |             const titleWait = Date.now();
  324 |             await expect(page, `titre du document de ${file}`).toHaveTitle(/\S/, { timeout: 30_000 });
  325 |             const titleMs = Date.now() - titleWait;
  326 |             if (titleMs >= 200) record.notes.push(`titre du document arrivé ${titleMs} ms après la fin des actions (métadonnées en flux)`);
  327 |             record.themeLu = await readTheme(page);
  328 |             const themeIssue = themeProblem(record.themeLu, theme.key);
  329 |             if (themeIssue) record.blocking.push(themeIssue);
  330 |             const scrolledTo = await page.evaluate(() => { const y = window.scrollY; window.scrollTo({ top: 0, behavior: 'instant' }); return y; });
  331 |             const checks = await runPageChecks(page, { mobile: vue === 'mobile', axe: true, references: screen.references });
  332 |             if (scrolledTo > 0) await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrolledTo);
  333 |             record.blocking.push(...checks.blocking);
  334 |             record.warnings.push(...checks.warnings);
  335 |             record.axeDetails = checks.axeDetails;
  336 |             record.smallTextDetails = checks.smallTextDetails;
  337 |             record.metrics = checks.metrics;
  338 |             const shot = await capture(page, screen, file);
  339 |             record.captured = true;
  340 |             await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  341 |         } catch (err) {
  342 |             record.error = err instanceof Error ? err.message.split('\n')[0] : String(err);
  343 |             if (!record.captured && !page.isClosed()) {
  344 |                 await capture(page, screen, file).then(
  345 |                     async (shot) => {
  346 |                         record.captured = true;
  347 |                         record.notes.push('capture prise après l’erreur (état de la page au moment de l’échec)');
  348 |                         await testInfo.attach(file, { path: shot, contentType: 'image/png' });
  349 |                     },
  350 |                     (shotErr: Error) => { record.notes.push(`capture impossible après l’erreur : ${shotErr.message.split('\n')[0]}`); },
  351 |                 );
  352 |             }
  353 |             throw err;
  354 |         } finally {
  355 |             record.blocking.push(...hydration.errors.map((h) => `erreur d'hydratation sur ${screen.id} (${vue}, ${theme.key}) : ${h}`));
  356 |             if (hydration.errors.length > 0 && !page.isClosed()) {
  357 |                 const report = formatProbe(await readProbe(page).catch((err: unknown) => ({ mismatches: [{ erreurSonde: String(err) }], writes: [] })));
  358 |                 console.log(`[hydratation] sonde · ${file}
  359 | ${report}`);
  360 |                 record.notes.push(`sonde d'hydratation : ${report.slice(0, 4000)}`);
  361 |             }
  362 |             record.blocking.push(...guard.blockingIssues());
  363 |             record.warnings.push(...guard.nonBlockingIssues());
  364 |             record.durationMs = Date.now() - started;
  365 |             writeCaptureRecord(record);
  366 |         }
> 367 |         expect(record.blocking, `contrôles bloquants de ${file}`).toEqual([]);
      |                                                                   ^ Error: contrôles bloquants de accueil-acces-refuse__mobile__sombre.png
  368 |     });
  369 | }
  370 | 
  371 | for (const theme of THEMES) {
  372 |     for (const role of ROLE_ORDER) {
  373 |         const screens = SCREENS.filter((s) => s.role === role);
  374 |         if (screens.length === 0) continue;
  375 |         test.describe(`${theme.key} · ${role}`, () => {
  376 |             test.use({ colorScheme: theme.colorScheme, evTheme: theme.key, evRole: role });
  377 | 
  378 |             for (const screen of screens) {
  379 |                 if (screen.serviceWorkers === 'allow') {
  380 |                     // Lot 7 (D7) : service worker autorisé seulement dans le contexte de cet écran
  381 |                     test.describe(`${screen.id} (service worker autorisé)`, () => {
  382 |                         test.use({ serviceWorkers: 'allow' });
  383 |                         defineCapture(screen, theme, role);
  384 |                     });
  385 |                 } else {
  386 |                     defineCapture(screen, theme, role);
  387 |                 }
  388 |             }
  389 |         });
  390 |     }
  391 | }
  392 | 
```
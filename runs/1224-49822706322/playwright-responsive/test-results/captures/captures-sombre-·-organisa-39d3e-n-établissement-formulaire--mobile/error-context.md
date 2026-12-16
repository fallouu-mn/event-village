# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · organisateur >> org-tables-creation — Établissement — création d’un établissement (formulaire)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: contrôles bloquants de org-tables-creation__mobile__sombre.png

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "1 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 12 px « MN » (div.flex.flex-shrink-0 > a.ev-entete-compte.flex > span.flex.flex-shrink-0)",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - banner [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]:
            - button "Ouvrir le menu" [ref=e7] [cursor=pointer]
            - link "Event Village, accueil" [ref=e15] [cursor=pointer]:
              - /url: /
          - generic [ref=e18]:
            - button "Ouvrir la recherche" [ref=e19] [cursor=pointer]
            - 'button "Mode d''affichage : passer en mode clair" [ref=e24] [cursor=pointer]':
              - generic [ref=e25]: "Mode d'affichage :"
              - generic [ref=e26]: passer en mode clair
            - button "Notifications, 37 non lues" [ref=e33] [cursor=pointer]:
              - generic [aria-hidden] [ref=e37]: "37"
            - link "Mon profil (Mariama Ndiaye)" [ref=e38] [cursor=pointer]:
              - /url: /profile
              - generic [aria-hidden] [ref=e39]: MN
      - main [ref=e41]:
        - generic [ref=e43]:
          - generic [ref=e44]:
            - link "Mes établissements" [ref=e46] [cursor=pointer]:
              - /url: /partner/tables
            - generic [ref=e52]:
              - heading "Ajouter un établissement" [level=1] [ref=e53]
              - paragraph [ref=e54]: "Décrivez le lieu, ses horaires et ses tables : vos clients réservent en quelques secondes."
          - generic [ref=e55]:
            - status [ref=e56]:
              - generic [ref=e61]:
                - paragraph [ref=e62]: L’établissement sera vérifié par l’équipe d’Event Village avant d’être visible.
                - generic [ref=e63]: Vous recevrez un message dès qu’il aura été examiné. Votre saisie est gardée sur cet appareil si vous quittez la page.
            - region [ref=e64]:
              - generic [ref=e66]:
                - generic [aria-hidden] [ref=e67]: "1"
                - generic [ref=e68]:
                  - heading "L’établissement" [level=2] [ref=e69]
                  - paragraph [ref=e70]: Ce que les clients voient en premier.
              - group "Genre" [ref=e71]:
                - generic [ref=e73]:
                  - generic [ref=e74] [cursor=pointer]:
                    - radio "Restaurant Repas assis, déjeuner ou dîner." [checked] [ref=e75]
                    - generic [ref=e76]:
                      - generic [ref=e77]: Restaurant
                      - generic [ref=e84]: Repas assis, déjeuner ou dîner.
                  - generic [ref=e85] [cursor=pointer]:
                    - radio "Bar Lounge, bar, rooftop, club." [ref=e86]
                    - generic [ref=e87]:
                      - generic [ref=e88]: Bar
                      - generic [ref=e92]: Lounge, bar, rooftop, club.
                  - generic [ref=e93] [cursor=pointer]:
                    - radio "Espace Terrasse, plage, espace privatisable." [ref=e94]
                    - generic [ref=e95]:
                      - generic [ref=e96]: Espace
                      - generic [ref=e101]: Terrasse, plage, espace privatisable.
              - generic [ref=e102]:
                - generic [ref=e104]:
                  - text: Nom*
                  - generic [ref=e105]: (obligatoire)
                - textbox "Nom (obligatoire)" [ref=e106]:
                  - /placeholder: "Par exemple : Le Lagon 1"
              - generic [ref=e107]:
                - generic [ref=e108]:
                  - generic [ref=e109]: Description
                  - generic [ref=e110]: 0 / 2000
                - textbox "Description" [ref=e111]:
                  - /placeholder: Cuisine, ambiance, musique, tenue, ce qui vous rend unique…
            - region [ref=e112]:
              - generic [ref=e114]:
                - generic [aria-hidden] [ref=e115]: "2"
                - generic [ref=e116]:
                  - heading "Adresse et position" [level=2] [ref=e117]
                  - paragraph [ref=e118]: Pour que les clients vous trouvent.
              - generic [ref=e119]:
                - generic [ref=e120]:
                  - generic [ref=e122]:
                    - text: Adresse*
                    - generic [ref=e123]: (obligatoire)
                  - textbox "Adresse (obligatoire)" [ref=e124]:
                    - /placeholder: Rue, quartier, point de repère
                  - paragraph [ref=e125]: L’adresse et la position de votre lieu seront visibles par tous sur la carte et sur sa fiche.
                - generic [ref=e126]:
                  - generic [ref=e128]:
                    - text: Ville*
                    - generic [ref=e129]: (obligatoire)
                  - combobox "Ville (obligatoire)" [ref=e131] [cursor=pointer]:
                    - option "Choisir la ville" [disabled] [selected]
                    - option "Cap Skirring"
                    - option "Dakar"
                    - option "Diamniadio"
                    - option "Diourbel"
                    - option "Fatick"
                    - option "Guédiawaye"
                    - option "Joal-Fadiouth"
                    - option "Kaffrine"
                    - option "Kaolack"
                    - option "Kédougou"
                    - option "Kolda"
                    - option "Louga"
                    - option "Matam"
                    - option "Mbacké"
                    - option "Mbour"
                    - option "Pikine"
                    - option "Richard-Toll"
                    - option "Rufisque"
                    - option "Saint-Louis"
                    - option "Saly"
                    - option "Sédhiou"
                    - option "Tambacounda"
                    - option "Thiès"
                    - option "Tivaouane"
                    - option "Touba"
                    - option "Ziguinchor"
                    - option "Autre ville"
              - group "Position sur la carte (obligatoire)" [ref=e132]:
                - generic [ref=e133]:
                  - text: Position sur la carte*
                  - generic [ref=e134]: (obligatoire)
                - paragraph [ref=e135]: "Placez le repère sur l’entrée : la carte s’affiche sur votre fiche."
                - generic [ref=e136]:
                  - search "Rechercher un lieu" [ref=e137]:
                    - generic [ref=e138]:
                      - generic [ref=e139]:
                        - generic [ref=e140]: Rechercher un lieu
                        - textbox "Rechercher un lieu" [ref=e142]:
                          - /placeholder: "Par exemple : Grand Théâtre, Dakar"
                      - button "Rechercher" [ref=e143] [cursor=pointer]
                    - generic [ref=e149]: "Lieux : © contributeurs OpenStreetMap"
                  - generic [ref=e151]:
                    - paragraph [ref=e152]: Touchez la carte pour placer le repère à l’entrée du lieu. Un doigt fait défiler la page ; deux doigts, ou « Déplacer la carte », déplacent la carte.
                    - button "Ma position" [ref=e153] [cursor=pointer]
                  - generic [ref=e159]:
                    - region "Carte du lieu" [ref=e160]:
                      - generic:
                        - generic [ref=e161]:
                          - button "Zoom avant" [ref=e162] [cursor=pointer]: +
                          - button "Zoom arrière" [ref=e163] [cursor=pointer]: −
                        - generic [ref=e164]:
                          - text: ©
                          - link "Stadia Maps" [ref=e165] [cursor=pointer]:
                            - /url: https://stadiamaps.com/
                          - text: ©
                          - link "OpenMapTiles" [ref=e166] [cursor=pointer]:
                            - /url: https://openmaptiles.org/
                          - text: ©
                          - link "contributeurs OpenStreetMap" [ref=e167] [cursor=pointer]:
                            - /url: https://www.openstreetmap.org/copyright
                    - button "Déplacer la carte" [ref=e168] [cursor=pointer]
                  - generic [ref=e176]:
                    - generic [ref=e177]:
                      - generic [ref=e178]: Latitude
                      - textbox "Latitude" [ref=e180]:
                        - /placeholder: "Par exemple : 14.6937"
                    - generic [ref=e181]:
                      - generic [ref=e182]: Longitude
                      - textbox "Longitude" [ref=e184]:
                        - /placeholder: "Par exemple : -17.4441"
            - region [ref=e185]:
              - generic [ref=e187]:
                - generic [aria-hidden] [ref=e188]: "3"
                - generic [ref=e189]:
                  - heading "Photos" [level=2] [ref=e190]
                  - paragraph [ref=e191]: "De 1 à 12 photos. La première est la couverture, montrée dans la recherche. Photos : 0 sur 12."
              - generic [ref=e192]:
                - paragraph [ref=e193]
                - generic [ref=e194]:
                  - generic [ref=e195]:
                    - text: Ajouter une photo*
                    - generic [ref=e196]: (obligatoire)
                  - button "Ajouter une photo (obligatoire)" [ref=e197]
                  - generic [ref=e198] [cursor=pointer]: Choisir une image ou la déposer ici
                  - paragraph [ref=e205]: JPEG, PNG ou WebP, 5 Mo au plus. Une photo à la fois ; la salle, la terrasse, une table dressée, un plat.
            - region [ref=e206]:
              - generic [ref=e208]:
                - generic [aria-hidden] [ref=e209]: "4"
                - generic [ref=e210]:
                  - heading "Horaires" [level=2] [ref=e211]
                  - paragraph [ref=e212]: "Jour par jour, jusqu’à 4 plages. Une plage peut finir après minuit : le client réserve jusqu’à la fermeture moins la durée d’une réservation."
              - list [ref=e215]:
                - listitem [ref=e216]:
                  - generic [ref=e218]:
                    - generic [ref=e219]:
                      - generic [ref=e220] [cursor=pointer]: Lundi
                      - paragraph [ref=e221]: 12 h à 23 h
                    - generic [ref=e222]:
                      - generic [aria-hidden] [ref=e223]: Activé
                      - switch "Lundi" [checked] [ref=e224] [cursor=pointer]
                  - generic [ref=e226]:
                    - generic [ref=e228]:
                      - generic [ref=e229]:
                        - generic [ref=e230]: Ouvre à
                        - textbox "Ouvre à" [ref=e232]: 12:00
                      - generic [ref=e233]:
                        - generic [ref=e234]: Ferme à
                        - textbox "Ferme à" [ref=e236]: 23:00
                      - button "Retirer la plage 1 du lundi" [ref=e237] [cursor=pointer]
                    - generic [ref=e242]:
                      - button "Ajouter une plage" [ref=e243] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du lundi" [ref=e247] [cursor=pointer]:
                        - generic [ref=e252]: Copier sur tous les jours
                - listitem [ref=e253]:
                  - generic [ref=e255]:
                    - generic [ref=e256]:
                      - generic [ref=e257] [cursor=pointer]: Mardi
                      - paragraph [ref=e258]: 12 h à 23 h
                    - generic [ref=e259]:
                      - generic [aria-hidden] [ref=e260]: Activé
                      - switch "Mardi" [checked] [ref=e261] [cursor=pointer]
                  - generic [ref=e263]:
                    - generic [ref=e265]:
                      - generic [ref=e266]:
                        - generic [ref=e267]: Ouvre à
                        - textbox "Ouvre à" [ref=e269]: 12:00
                      - generic [ref=e270]:
                        - generic [ref=e271]: Ferme à
                        - textbox "Ferme à" [ref=e273]: 23:00
                      - button "Retirer la plage 1 du mardi" [ref=e274] [cursor=pointer]
                    - generic [ref=e279]:
                      - button "Ajouter une plage" [ref=e280] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du mardi" [ref=e284] [cursor=pointer]:
                        - generic [ref=e289]: Copier sur tous les jours
                - listitem [ref=e290]:
                  - generic [ref=e292]:
                    - generic [ref=e293]:
                      - generic [ref=e294] [cursor=pointer]: Mercredi
                      - paragraph [ref=e295]: 12 h à 23 h
                    - generic [ref=e296]:
                      - generic [aria-hidden] [ref=e297]: Activé
                      - switch "Mercredi" [checked] [ref=e298] [cursor=pointer]
                  - generic [ref=e300]:
                    - generic [ref=e302]:
                      - generic [ref=e303]:
                        - generic [ref=e304]: Ouvre à
                        - textbox "Ouvre à" [ref=e306]: 12:00
                      - generic [ref=e307]:
                        - generic [ref=e308]: Ferme à
                        - textbox "Ferme à" [ref=e310]: 23:00
                      - button "Retirer la plage 1 du mercredi" [ref=e311] [cursor=pointer]
                    - generic [ref=e316]:
                      - button "Ajouter une plage" [ref=e317] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du mercredi" [ref=e321] [cursor=pointer]:
                        - generic [ref=e326]: Copier sur tous les jours
                - listitem [ref=e327]:
                  - generic [ref=e329]:
                    - generic [ref=e330]:
                      - generic [ref=e331] [cursor=pointer]: Jeudi
                      - paragraph [ref=e332]: 12 h à 23 h
                    - generic [ref=e333]:
                      - generic [aria-hidden] [ref=e334]: Activé
                      - switch "Jeudi" [checked] [ref=e335] [cursor=pointer]
                  - generic [ref=e337]:
                    - generic [ref=e339]:
                      - generic [ref=e340]:
                        - generic [ref=e341]: Ouvre à
                        - textbox "Ouvre à" [ref=e343]: 12:00
                      - generic [ref=e344]:
                        - generic [ref=e345]: Ferme à
                        - textbox "Ferme à" [ref=e347]: 23:00
                      - button "Retirer la plage 1 du jeudi" [ref=e348] [cursor=pointer]
                    - generic [ref=e353]:
                      - button "Ajouter une plage" [ref=e354] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du jeudi" [ref=e358] [cursor=pointer]:
                        - generic [ref=e363]: Copier sur tous les jours
                - listitem [ref=e364]:
                  - generic [ref=e366]:
                    - generic [ref=e367]:
                      - generic [ref=e368] [cursor=pointer]: Vendredi
                      - paragraph [ref=e369]: 12 h à 23 h
                    - generic [ref=e370]:
                      - generic [aria-hidden] [ref=e371]: Activé
                      - switch "Vendredi" [checked] [ref=e372] [cursor=pointer]
                  - generic [ref=e374]:
                    - generic [ref=e376]:
                      - generic [ref=e377]:
                        - generic [ref=e378]: Ouvre à
                        - textbox "Ouvre à" [ref=e380]: 12:00
                      - generic [ref=e381]:
                        - generic [ref=e382]: Ferme à
                        - textbox "Ferme à" [ref=e384]: 23:00
                      - button "Retirer la plage 1 du vendredi" [ref=e385] [cursor=pointer]
                    - generic [ref=e390]:
                      - button "Ajouter une plage" [ref=e391] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du vendredi" [ref=e395] [cursor=pointer]:
                        - generic [ref=e400]: Copier sur tous les jours
                - listitem [ref=e401]:
                  - generic [ref=e403]:
                    - generic [ref=e404]:
                      - generic [ref=e405] [cursor=pointer]: Samedi
                      - paragraph [ref=e406]: 12 h à 23 h
                    - generic [ref=e407]:
                      - generic [aria-hidden] [ref=e408]: Activé
                      - switch "Samedi" [checked] [ref=e409] [cursor=pointer]
                  - generic [ref=e411]:
                    - generic [ref=e413]:
                      - generic [ref=e414]:
                        - generic [ref=e415]: Ouvre à
                        - textbox "Ouvre à" [ref=e417]: 12:00
                      - generic [ref=e418]:
                        - generic [ref=e419]: Ferme à
                        - textbox "Ferme à" [ref=e421]: 23:00
                      - button "Retirer la plage 1 du samedi" [ref=e422] [cursor=pointer]
                    - generic [ref=e427]:
                      - button "Ajouter une plage" [ref=e428] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du samedi" [ref=e432] [cursor=pointer]:
                        - generic [ref=e437]: Copier sur tous les jours
                - listitem [ref=e438]:
                  - generic [ref=e440]:
                    - generic [ref=e441]:
                      - generic [ref=e442] [cursor=pointer]: Dimanche
                      - paragraph [ref=e443]: 12 h à 23 h
                    - generic [ref=e444]:
                      - generic [aria-hidden] [ref=e445]: Activé
                      - switch "Dimanche" [checked] [ref=e446] [cursor=pointer]
                  - generic [ref=e448]:
                    - generic [ref=e450]:
                      - generic [ref=e451]:
                        - generic [ref=e452]: Ouvre à
                        - textbox "Ouvre à" [ref=e454]: 12:00
                      - generic [ref=e455]:
                        - generic [ref=e456]: Ferme à
                        - textbox "Ferme à" [ref=e458]: 23:00
                      - button "Retirer la plage 1 du dimanche" [ref=e459] [cursor=pointer]
                    - generic [ref=e464]:
                      - button "Ajouter une plage" [ref=e465] [cursor=pointer]
                      - button "Copier sur tous les jours les horaires du dimanche" [ref=e469] [cursor=pointer]:
                        - generic [ref=e474]: Copier sur tous les jours
            - region [ref=e475]:
              - generic [ref=e477]:
                - generic [aria-hidden] [ref=e478]: "5"
                - generic [ref=e479]:
                  - heading "Zones et tables" [level=2] [ref=e480]
                  - paragraph [ref=e481]: Les tables que vos clients peuvent réserver, avec leur nombre de places.
              - generic [ref=e483]:
                - generic [ref=e484]:
                  - generic [ref=e485]:
                    - heading "Zones (facultatif)" [level=3] [ref=e486]
                    - paragraph [ref=e487]: "Terrasse, salle, étage, coin VIP : le client peut choisir où s’asseoir."
                  - button "Ajouter une zone" [ref=e489] [cursor=pointer]
                - generic [ref=e493]:
                  - heading "Ajout rapide" [level=3] [ref=e494]
                  - paragraph [ref=e500]: Ajoutez plusieurs tables identiques d’un coup, numérotées à la suite.
                  - generic [ref=e501]:
                    - generic [ref=e502]:
                      - generic [ref=e503]: Tables
                      - textbox "Tables" [ref=e505]: "5"
                    - generic [ref=e506]:
                      - generic [ref=e507]: Places chacune
                      - textbox "Places chacune" [ref=e509]: "4"
                    - button "Ajouter 5 tables de 4" [ref=e510] [cursor=pointer]
                - generic [ref=e514]:
                  - generic [ref=e515]:
                    - heading "Tables" [level=3] [ref=e516]
                    - paragraph [ref=e517]: 1 table · 4 places
                  - list [ref=e523]:
                    - listitem [ref=e524]:
                      - generic [ref=e525]:
                        - generic [ref=e526]:
                          - generic [ref=e527]: Numéro
                          - textbox "Numéro" [ref=e529]: "1"
                        - generic [ref=e530]:
                          - generic [ref=e531]: Places
                          - textbox "Places" [ref=e533]: "4"
                        - generic [ref=e534]:
                          - generic [ref=e535]: Minimum
                          - textbox "Minimum" [ref=e537]:
                            - /placeholder: "1"
                        - button "Retirer la table 1" [ref=e539] [cursor=pointer]
                  - button "Ajouter une table" [ref=e545] [cursor=pointer]
                  - paragraph [ref=e549]: "« Minimum » : le plus petit groupe accepté à cette table (laissez vide pour 1). Vous pourrez placer les tables sur un plan de salle après la validation."
                - paragraph [ref=e550]
            - region [ref=e551]:
              - generic [ref=e553]:
                - generic [aria-hidden] [ref=e554]: "6"
                - generic [ref=e555]:
                  - heading "Réglages des réservations" [level=2] [ref=e556]
                  - paragraph [ref=e557]: Comment une demande devient une table gardée.
              - group "Confirmation" [ref=e558]:
                - generic [ref=e560]:
                  - generic [ref=e561] [cursor=pointer]:
                    - radio "Confirmation immédiate La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté." [checked] [ref=e562]
                    - generic [ref=e563]:
                      - generic [ref=e564]: Confirmation immédiate
                      - generic [ref=e569]: La table est gardée dès que le client réserve (et paie l’acompte s’il y en a un). Rien à faire de votre côté.
                  - generic [ref=e570] [cursor=pointer]:
                    - radio "J’accepte chaque demande Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client." [ref=e571]
                    - generic [ref=e572]:
                      - generic [ref=e573]: J’accepte chaque demande
                      - generic [ref=e580]: Vous avez 2 heures pour répondre à chaque demande. Sans réponse, elle est annulée et l’acompte rendu au client.
              - generic [ref=e581]:
                - generic [ref=e582]:
                  - generic [ref=e583]: Acompte par personne (F CFA)
                  - textbox "Acompte par personne (F CFA)" [ref=e585]:
                    - /placeholder: Vide = réservation gratuite
                  - paragraph [ref=e586]: Facultatif, de 100 à 1 000 000 F CFA. Des frais de service de 5 % sont payés par le client en plus.
                - generic [ref=e587]:
                  - generic [ref=e588]: Durée d’une réservation
                  - combobox "Durée d’une réservation" [ref=e591] [cursor=pointer]:
                    - 'option "Durée habituelle d’Event Village : 2 h" [selected]'
                    - option "30 min"
                    - option "45 min"
                    - option "1 h"
                    - option "1 h 15"
                    - option "1 h 30"
                    - option "1 h 45"
                    - option "2 h"
                    - option "2 h 15"
                    - option "2 h 30"
                    - option "2 h 45"
                    - option "3 h"
                    - option "3 h 15"
                    - option "3 h 30"
                    - option "3 h 45"
                    - option "4 h"
                    - option "4 h 15"
                    - option "4 h 30"
                    - option "4 h 45"
                    - option "5 h"
                    - option "5 h 15"
                    - option "5 h 30"
                    - option "5 h 45"
                    - option "6 h"
                  - paragraph [ref=e592]: Le temps pendant lequel la table est gardée pour un groupe.
              - paragraph [ref=e593]:
                - generic [ref=e597]: "Sans acompte, la réservation est gratuite pour le client. Un client en retard de plus de 30 minutes peut être noté absent : la table est libérée."
            - generic [ref=e598]:
              - link "Annuler" [ref=e599] [cursor=pointer]:
                - /url: /partner/tables
              - button "Envoyer en validation" [ref=e601] [cursor=pointer]
    - navigation "Navigation rapide":
      - generic [ref=e607]:
        - link "Accueil" [ref=e608] [cursor=pointer]:
          - /url: /partner/dashboard
        - link "Billetterie" [ref=e615] [cursor=pointer]:
          - /url: /partner/events
        - link "Scanner" [ref=e619] [cursor=pointer]:
          - /url: /partner/scan
        - link "Finances" [ref=e627] [cursor=pointer]:
          - /url: /partner/finance
        - link "Profil" [ref=e631] [cursor=pointer]:
          - /url: /partner/profile
  - alert [ref=e636]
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
      |                                                                   ^ Error: contrôles bloquants de org-tables-creation__mobile__sombre.png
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
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: lot12e2.responsive.spec.ts >> accueil · pastille « plats du jour », ondes finies, rangée, filtre au toucher, plat mis en avant, recherche par plat (390 et 1 440 px)
- Location: e2e/lot12e2.responsive.spec.ts:99:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('link', { name: 'Restaurants, 3 plats du jour aujourd’hui' })
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('link', { name: 'Restaurants, 3 plats du jour aujourd’hui' }) with timeout 15000ms
  - waiting for getByRole('link', { name: 'Restaurants, 3 plats du jour aujourd’hui' })

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Notifications"
  - 'button "Mode d''affichage : passer en mode sombre"'
  - link "Se connecter":
    - /url: /login
- main:
  - region "Vos prochaines sorties au Sénégal":
    - paragraph: Dalal ak jàmm
    - heading "Vos prochaines sorties au Sénégal" [level=1]
    - paragraph: "Concerts, festivals, soirées : payez avec Wave ou Orange Money, entrez avec le billet de votre téléphone."
    - search:
      - text: Rechercher un événement ou un plat
      - searchbox "Rechercher un événement ou un plat"
      - button "Rechercher"
  - region "Sorties à ne pas manquer":
    - heading "Sorties à ne pas manquer" [level=2]
    - article "1 sur 5":
      - text: Commence dans 44 min
      - paragraph: Ce soir · 21:15
      - heading "Nuit du Sabar — édition d’automne" [level=3]:
        - link "Nuit du Sabar — édition d’automne":
          - /url: /events/089464a8-e6bf-4fda-8473-bf3011de5c96
      - paragraph: Dakar · Esplanade de la Corniche Ouest
      - text: Dès 5 000 F CFA
    - group "Choisir une sortie":
      - 'button "Sortie 1 sur 5 : Nuit du Sabar — édition d’automne"'
      - 'button "Sortie 2 sur 5 : Nuit des tables bda107"'
      - 'button "Sortie 3 sur 5 : Concert des Lumières de Gorée"'
      - 'button "Sortie 4 sur 5 : Nuit du slam de Kaolack"'
      - 'button "Sortie 5 sur 5 : Combat de la barre B 09b3b7"'
    - paragraph
  - region "Acheter en confiance":
    - heading "Acheter en confiance" [level=2]
    - list:
      - listitem: Wave et Orange Money
      - listitem: Billet QR sécurisé
      - listitem: Paiement en quelques secondes
  - navigation "Portes d’entrée":
    - list:
      - listitem:
        - link "Événements Concerts, festivals, soirées":
          - /url: /explore
      - listitem:
        - link "Salles de fête Mariages, baptêmes, anniversaires":
          - /url: /halls
      - listitem:
        - link "Restaurants et tables, 3 plats du jour aujourd’hui":
          - /url: /tables?plats=1
          - text: Restaurants et tables Réservez votre table
  - region "Populaires":
    - heading "Populaires" [level=2]
    - paragraph: Les événements les plus demandés des 7 derniers jours.
    - link "Tout voir":
      - /url: /explore
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/089464a8-e6bf-4fda-8473-bf3011de5c96
          - paragraph: Ce soir · 21:15
          - paragraph: Commence dans 44 min
          - paragraph: Dakar · Esplanade de la Corniche Ouest
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée des tables b41d02"'
          - paragraph: Concerts & Musique
          - heading "Soirée des tables b41d02" [level=3]:
            - link "Soirée des tables b41d02":
              - /url: /events/ed340adc-ddfd-4ea7-8c90-cdf999f8685c
          - paragraph: Demain · 22:28
          - paragraph: Commence dans 1 j 1 h
          - paragraph: Dakar · Terrasse des Almadies
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Festival Jazz sur le Fleuve"'
          - paragraph: Festivals
          - heading "Festival Jazz sur le Fleuve" [level=3]:
            - link "Festival Jazz sur le Fleuve":
              - /url: /events/7055dc08-bf5b-420c-8065-1a65a0baad73
          - paragraph: sam. 26 déc. · 18:00
          - paragraph: Saint-Louis · Quai des Pêcheurs
          - paragraph: Dès 7 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Marché gourmand de la Petite-Côte"'
          - paragraph: Gastronomie & Tables
          - heading "Marché gourmand de la Petite-Côte" [level=3]:
            - link "Marché gourmand de la Petite-Côte":
              - /url: /events/33e9b6a4-e073-4d4f-bb52-32b5f72c6554
          - paragraph: sam. 19 déc. · 10:00
          - paragraph: Commence dans 4 j 13 h
          - paragraph: Mbour · Place du Marché Central
          - paragraph: Dès 1 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du slam de Kaolack"'
          - paragraph: Concerts & Musique
          - heading "Nuit du slam de Kaolack" [level=3]:
            - link "Nuit du slam de Kaolack":
              - /url: /events/e9427e82-8da9-4a86-b3eb-cfc7ee0cea4e
          - paragraph: Demain · 21:00
          - paragraph: Commence dans 1 j
          - paragraph: Kaolack · Centre culturel régional
          - text: Dernières places
          - paragraph: Dès 3 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit des tables bda107"'
          - paragraph: Concerts & Musique
          - heading "Nuit des tables bda107" [level=3]:
            - link "Nuit des tables bda107":
              - /url: /events/c3caffec-2f6f-4dda-b322-0b6a93ef099b
          - paragraph: Ce soir · 21:28
          - paragraph: Commence dans 57 min
          - paragraph: Dakar · Terrasse de la Corniche
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Gala des entrepreneurs du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Gala des entrepreneurs du Saloum" [level=3]:
            - link "Gala des entrepreneurs du Saloum":
              - /url: /events/236fc9ad-618d-4edb-ba98-7aeee4dbf6a8
          - paragraph: lun. 4 janv. · 19:30
          - paragraph: Kaolack · Salle des Palétuviers
          - paragraph: Dès 10 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Concert des Lumières de Gorée"'
          - paragraph: Concerts & Musique
          - heading "Concert des Lumières de Gorée" [level=3]:
            - link "Concert des Lumières de Gorée":
              - /url: /events/dfd3362c-4c99-4dc1-bb58-42af81546ea2
          - paragraph: Demain · 16:30
          - paragraph: Commence dans 19 h 59 min
          - paragraph: Gorée · Place du Gouvernement
          - paragraph: Dès 6 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Dîner-spectacle au bord du Saloum"'
          - paragraph: Salles & Réceptions
          - heading "Dîner-spectacle au bord du Saloum" [level=3]:
            - link "Dîner-spectacle au bord du Saloum":
              - /url: /events/e9e32cd0-01bb-48ae-aaed-dbfe2d47bcd2
          - paragraph: mar. 22 déc. · 20:00
          - paragraph: Foundiougne · Terrasse des Pirogues
          - paragraph: Dès 25 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Carnaval des enfants de Saly"'
          - paragraph: Festivals
          - heading "Carnaval des enfants de Saly" [level=3]:
            - link "Carnaval des enfants de Saly":
              - /url: /events/2b9ac37e-c286-4b8d-ab09-81493896b487
          - paragraph: mer. 13 janv. · 15:00
          - paragraph: Saly · Promenade des Filaos
          - paragraph: Dès 2 000 F CFA
  - region "En ce moment":
    - heading "En ce moment" [level=2]
    - paragraph: Ces événements ont déjà commencé.
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours a495614f"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours a495614f" [level=3]:
            - link "Soirée en cours a495614f":
              - /url: /events/60c0773a-917f-4fa2-8bea-41fe455a83c5
          - paragraph: Ce soir · 20:04
          - paragraph: Dakar · Esplanade de test
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours b9490592"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours b9490592" [level=3]:
            - link "Soirée en cours b9490592":
              - /url: /events/9114762e-e362-49a5-ac85-73fa5a00a9d5
          - paragraph: Ce soir · 20:04
          - paragraph: Dakar · Esplanade de test
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 58700178"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 58700178" [level=3]:
            - link "Soirée en cours 58700178":
              - /url: /events/fea46968-74c5-4242-9f95-47016478386e
          - paragraph: Ce soir · 20:05
          - paragraph: Dakar · Esplanade de test
          - paragraph: Dès 5 000 F CFA
  - region "Ce soir":
    - heading "Ce soir" [level=2]
    - link "Tout voir":
      - /url: /explore?quand=soir
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours a495614f"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours a495614f" [level=3]:
            - link "Soirée en cours a495614f":
              - /url: /events/60c0773a-917f-4fa2-8bea-41fe455a83c5
          - paragraph: Ce soir · 20:04
          - paragraph: Dakar · Esplanade de test
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours b9490592"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours b9490592" [level=3]:
            - link "Soirée en cours b9490592":
              - /url: /events/9114762e-e362-49a5-ac85-73fa5a00a9d5
          - paragraph: Ce soir · 20:04
          - paragraph: Dakar · Esplanade de test
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Soirée en cours 58700178"'
          - paragraph: Concerts & Musique
          - heading "Soirée en cours 58700178" [level=3]:
            - link "Soirée en cours 58700178":
              - /url: /events/fea46968-74c5-4242-9f95-47016478386e
          - paragraph: Ce soir · 20:05
          - paragraph: Dakar · Esplanade de test
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit du Sabar — édition d’automne"'
          - paragraph: Concerts & Musique
          - heading "Nuit du Sabar — édition d’automne" [level=3]:
            - link "Nuit du Sabar — édition d’automne":
              - /url: /events/089464a8-e6bf-4fda-8473-bf3011de5c96
          - paragraph: Ce soir · 21:15
          - paragraph: Commence dans 44 min
          - paragraph: Dakar · Esplanade de la Corniche Ouest
          - paragraph: Dès 5 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Nuit des tables bda107"'
          - paragraph: Concerts & Musique
          - heading "Nuit des tables bda107" [level=3]:
            - link "Nuit des tables bda107":
              - /url: /events/c3caffec-2f6f-4dda-b322-0b6a93ef099b
          - paragraph: Ce soir · 21:28
          - paragraph: Commence dans 57 min
          - paragraph: Dakar · Terrasse de la Corniche
          - paragraph: Dès 5 000 F CFA
  - region "Ce week-end":
    - heading "Ce week-end" [level=2]
    - link "Tout voir":
      - /url: /explore?quand=weekend
    - list:
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Marché gourmand de la Petite-Côte"'
          - paragraph: Gastronomie & Tables
          - heading "Marché gourmand de la Petite-Côte" [level=3]:
            - link "Marché gourmand de la Petite-Côte":
              - /url: /events/33e9b6a4-e073-4d4f-bb52-32b5f72c6554
          - paragraph: sam. 19 déc. · 10:00
          - paragraph: Commence dans 4 j 13 h
          - paragraph: Mbour · Place du Marché Central
          - paragraph: Dès 1 000 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : CVCB nom cvcb72658e"'
          - paragraph: Concerts & Musique
          - heading "CVCB nom cvcb72658e" [level=3]:
            - link "CVCB nom cvcb72658e":
              - /url: /events/9343b24b-29e7-4c10-be6f-ac4d02dc2b9f
          - paragraph: dim. 20 déc. · 20:00
          - paragraph: Commence dans 5 j 23 h
          - paragraph: Dakar · Esplanade de contre-vérification
          - paragraph: Dès 3 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : CVCB position cvcb9da66fg2"'
          - paragraph: Concerts & Musique
          - heading "CVCB position cvcb9da66fg2" [level=3]:
            - link "CVCB position cvcb9da66fg2":
              - /url: /events/d53152f8-a4de-444f-bd97-d2ba3f50e301
          - paragraph: dim. 20 déc. · 20:00
          - paragraph: Commence dans 5 j 23 h
          - paragraph: Dakar · Esplanade de contre-vérification
          - paragraph: Dès 3 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : CVCB titre renommé cvcb9da66fg2"'
          - paragraph: Concerts & Musique
          - heading "CVCB titre renommé cvcb9da66fg2" [level=3]:
            - link "CVCB titre renommé cvcb9da66fg2":
              - /url: /events/d7c05a92-f259-47f1-876f-b03e9f3aa4fa
          - paragraph: dim. 20 déc. · 20:00
          - paragraph: Commence dans 5 j 23 h
          - paragraph: Dakar · Esplanade de contre-vérification
          - paragraph: Dès 3 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : CVCB affiche cvcb9da66fg2"'
          - paragraph: Concerts & Musique
          - heading "CVCB affiche cvcb9da66fg2" [level=3]:
            - link "CVCB affiche cvcb9da66fg2":
              - /url: /events/d85ef707-1b6a-4235-bfb6-87609bde8530
          - paragraph: dim. 20 déc. · 20:00
          - paragraph: Commence dans 5 j 23 h
          - paragraph: Dakar · Esplanade de contre-vérification
          - paragraph: Dès 3 500 F CFA
      - listitem:
        - article:
          - text: En cours
          - 'button "Mettre en favori : Carte B arrêt de vente 0c08e005"'
          - paragraph: Concerts & Musique
          - heading "Carte B arrêt de vente 0c08e005" [level=3]:
            - link "Carte B arrêt de vente 0c08e005":
              - /url: /events/d88e57b7-7863-492a-b729-c5843d00a67f
          - paragraph: dim. 20 déc. · 20:00
          - paragraph: Commence dans 5 j 23 h
          - paragraph: Dakar · Esplanade de test
          - paragraph: Billetterie Bientôt en vente
  - region "Catégories":
    - heading "Catégories" [level=2]
    - list:
      - listitem:
        - link "Concerts & Musique 21 sorties":
          - /url: /explore?categorie=CONCERT
      - listitem:
        - link "Festivals 3 sorties":
          - /url: /explore?categorie=FESTIVAL
      - listitem:
        - link "Gastronomie & Tables 1 sortie":
          - /url: /explore?categorie=FOOD
      - listitem:
        - link "Salles & Réceptions 2 sorties":
          - /url: /explore?categorie=SALLE
  - region "Plats du jour":
    - heading "Plats du jour" [level=2]
    - paragraph: Cuisinés aujourd’hui, tant qu’il en reste.
    - link "Tout voir":
      - /url: /tables?plats=1
    - list:
      - listitem:
        - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou d150c4, Dakar 4 500 F CFA"':
          - /url: /restaurants/f4f5834a-7a6e-49fd-9148-77a233f193cc/menu?plat=97c3511f-95fe-4c71-884a-fb102b2415ce
      - listitem:
        - 'link "Plat du jour : Yassa du jour 5D68CA Le Jardin 5D68CA, Dakar 3 500 F CFA Plus que 3 portions"':
          - /url: /restaurants/51cf49bf-4e00-4aea-92b5-756406c6c96d/menu?plat=c400008e-f5ad-4ab8-aab5-c2a48262516e
      - listitem:
        - 'link "Plat du jour : Thiéboudienne du jour Chez Fatou 8150f2, Dakar 4 500 F CFA"':
          - /url: /restaurants/f86927b9-4622-4cd1-8009-9cf60433957a/menu?plat=d3cbdce7-aaa6-4aa3-bbac-fd92544ac0e9
  - region "Près de chez vous":
    - heading "Près de chez vous" [level=2]
    - paragraph: Les prochains événements dans votre ville.
    - text: Votre ville
    - combobox "Votre ville":
      - option "Choisir une ville" [disabled] [selected]
      - option "Dakar"
      - option "Foundiougne"
      - option "Gorée"
      - option "Kaolack"
      - option "Mbour"
      - option "Saint-Louis"
      - option "Saly"
      - option "Ziguinchor"
    - heading "Choisissez votre ville" [level=3]
    - paragraph: Les événements proches de chez vous apparaîtront ici. Votre choix est gardé pour vos prochaines visites.
  - region "Partout au Sénégal":
    - heading "Partout au Sénégal" [level=2]
    - paragraph: Les événements à venir, sur la carte du Sénégal.
    - link "Ouvrir la carte":
      - /url: /explore?vue=carte
  - region "Comment ça marche":
    - heading "Comment ça marche" [level=2]
    - list:
      - listitem:
        - paragraph: "Étape 1 : Choisissez"
        - paragraph: Trouvez votre sortie, puis choisissez une catégorie et le nombre de billets.
      - listitem:
        - paragraph: "Étape 2 : Payez par Wave ou Orange Money"
        - paragraph: Depuis votre téléphone, sans carte bancaire.
      - listitem:
        - paragraph: "Étape 3 : Présentez votre QR"
        - paragraph: "Votre billet est dans « Mes billets » : son code change toutes les 20 secondes, une capture d’écran ne passe pas."
    - link "Explorer les sorties":
      - /url: /explore
  - region "Invitez vos proches":
    - heading "Invitez vos proches" [level=2]
    - paragraph:
      - text: "Partagez votre lien : vous recevez"
      - strong: 5 %
      - text: de ce que gagne Event Village sur chaque achat en ligne de vos filleuls, pendant
      - strong: 12 mois
      - text: ", et"
      - strong: 2 %
      - text: sur ceux des personnes qu’ils invitent.
    - link "Obtenir mon lien":
      - /url: /wallet
  - region "Vous organisez un événement ?":
    - paragraph: Organisateurs
    - heading "Vous organisez un événement ?" [level=2]
    - paragraph: Vendez vos billets avec Event Village.
    - list:
      - listitem: "Publiez vos événements : notre équipe les vérifie avant leur mise en ligne"
      - listitem: Vendez en ligne et au guichet, contrôlez les entrées avec votre équipe
      - listitem: Retirez vos recettes sur Wave ou Orange Money dès qu’elles sont disponibles
    - link "Vendre mes billets":
      - /url: /partner/register
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /
  - link "Explorer":
    - /url: /explore
  - link "Billets":
    - /url: /tickets
  - link "Favoris":
    - /url: /profile/favoris
  - link "Portefeuille":
    - /url: /wallet
- contentinfo "Pied de page":
  - heading "Pied de page" [level=2]
  - paragraph: Event Village
  - paragraph: Billets de sorties, salles de fête et restaurants au Sénégal. Vous payez avec Wave ou Orange Money.
  - navigation "Sortir":
    - paragraph: Sortir
    - list:
      - listitem:
        - link "Explorer les événements":
          - /url: /explore
      - listitem:
        - link "Aujourd’hui":
          - /url: /explore?quand=aujourdhui
      - listitem:
        - link "Ce week-end":
          - /url: /explore?quand=weekend
      - listitem:
        - link "Événements gratuits":
          - /url: /explore?gratuit=1
  - navigation "Services":
    - paragraph: Services
    - list:
      - listitem:
        - link "Billetterie":
          - /url: /explore
      - listitem:
        - link "Salles de fête":
          - /url: /halls
      - listitem:
        - link "Restaurants et tables":
          - /url: /tables
  - navigation "Mon compte":
    - paragraph: Mon compte
    - list:
      - listitem:
        - link "Mes billets":
          - /url: /tickets
      - listitem:
        - link "Mes commandes":
          - /url: /orders
      - listitem:
        - link "Notifications":
          - /url: /notifications
      - listitem:
        - link "Mon profil":
          - /url: /profile
  - navigation "Professionnels":
    - paragraph: Professionnels
    - list:
      - listitem:
        - link "Vendre mes billets":
          - /url: /partner/register
      - listitem:
        - link "Proposer ma salle ou mon restaurant":
          - /url: /partner/register
  - navigation "Event Village":
    - paragraph: Event Village
    - list:
      - listitem:
        - link "Aide et contact":
          - /url: /aide
      - listitem:
        - link "Conditions générales":
          - /url: /conditions
      - listitem:
        - link "Confidentialité":
          - /url: /confidentialite
      - listitem:
        - link "Mentions légales":
          - /url: /mentions-legales
  - paragraph: Event Village, 2026. Tous droits réservés.
- alert
```

# Test source

```ts
  18  | import { partnerPosterOf, rpcOk, serviceClient, userIdByEmail } from './support/service';
  19  | import { runResponsiveChecks } from './support/responsive-checks';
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
  99  | test('accueil · pastille « plats du jour », ondes finies, rangée, filtre au toucher, plat mis en avant, recherche par plat (390 et 1 440 px)', async ({ page }) => {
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
> 118 |         await expect(door).toBeVisible();
      |                            ^ Error: expect(locator).toBeVisible() failed
  119 |         expect(await door.getAttribute('href')).toBe('/tables?plats=1');
  120 |         // Projet e2e en « réduire les animations » (playwright.config.ts) : aucune onde
  121 |         expect(await waves(page), 'aucune onde en mouvement réduit').toEqual([]);
  122 |         // Animations permises : ondes à l'apparition, puis toutes arrêtées
  123 |         await page.emulateMedia({ reducedMotion: 'no-preference' });
  124 |         await page.goto('/', { waitUntil: 'domcontentloaded' });
  125 |         await expect(page.locator('[data-ev-dish-pill]')).toBeVisible();
  126 |         expect((await waves(page)).length, 'ondes à l’apparition').toBeGreaterThan(0);
  127 |         await page.waitForTimeout(5_500); // 400 ms + 3 × 1,4 s
  128 |         expect(new Set(await waves(page)), 'ondes arrêtées après l’apparition').toEqual(new Set(['finished']));
  129 |         await page.emulateMedia({ reducedMotion: 'reduce' });
  130 |         await settle(page);
  131 |         await shot(page, 'accueil-pastille', 390);
  132 | 
  133 |         // Rangée : carte du plat (photo, nom, restaurant, prix, « Plus que 3 portions »), mise en page à 390 et 1 440 px
  134 |         const card = page.getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) });
  135 |         for (const width of [390, 1440]) {
  136 |             await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
  137 |             await card.scrollIntoViewIfNeeded();
  138 |             await expect(card).toContainText(data.venueName);
  139 |             await expect(card).toContainText('Plus que 3 portions');
  140 |             await settle(page);
  141 |             const r = await runResponsiveChecks(page, { width, phone: width === 390 });
  142 |             expect(r.blocking, `accueil ${width} px\n${r.blocking.join('\n')}`).toEqual([]);
  143 |             await shot(page, 'accueil-plats', width);
  144 |         }
  145 | 
  146 |         // 2. Toucher la porte : liste filtrée « Plats du jour », plat en tête ; toucher le plat : carte, plat mis en avant
  147 |         await page.setViewportSize({ width: 390, height: 844 });
  148 |         await page.goto('/', { waitUntil: 'load' });
  149 |         await page.getByRole('link', { name: /^Restaurants, \d+ plats? du jour aujourd’hui$/ }).click();
  150 |         await expect(page).toHaveURL(/\/tables\?plats=1$/);
  151 |         await expect(page.getByRole('button', { name: /^Plats du jour/ })).toHaveAttribute('aria-pressed', 'true');
  152 |         await expect(page.getByRole('heading', { level: 2, name: 'Plats du jour' })).toBeVisible();
  153 |         await settle(page);
  154 |         const listCheck = await runResponsiveChecks(page, { width: 390, phone: true });
  155 |         expect(listCheck.blocking, `liste filtrée\n${listCheck.blocking.join('\n')}`).toEqual([]);
  156 |         await shot(page, 'liste-plats', 390);
  157 |         await page.locator('#tables-plats').getByRole('link', { name: new RegExp(`Plat du jour : ${data.dishName}`) }).click();
  158 |         await expect(page).toHaveURL(new RegExp(`/restaurants/${data.venueId}/menu\\?plat=${data.dishId}$`));
  159 |         await expect(page.getByRole('button', { name: `Le plat que vous avez choisi, plat du jour : ${data.dishName}, Plus que 3 portions aujourd’hui` })).toBeVisible({ timeout: 30_000 });
  160 | 
  161 |         // 3. Recherche par plat (Explorer, sans accent ni majuscule) : le restaurant, le plat nommé dessous
  162 |         // (index de la recherche gardé 60 s : page relue jusqu'à voir le restaurant, 2 min au plus)
  163 |         const match = page.getByRole('link', { name: new RegExp(data.venueName) });
  164 |         const t0 = Date.now();
  165 |         for (;;) {
  166 |             await page.goto(`/explore?q=${encodeURIComponent(`pizza margherita ${STAMP.toLowerCase()}`)}`, { waitUntil: 'load' });
  167 |             if (await match.count() > 0 || Date.now() - t0 > 120_000) break;
  168 |             await page.waitForTimeout(8_000);
  169 |         }
  170 |         await expect(match).toBeVisible();
  171 |         await expect(match).toContainText(data.pizzaName);
  172 |         await settle(page);
  173 |         await shot(page, 'explorer-plat', 390);
  174 |     } finally {
  175 |         await releaseTablesService(WHO, superadmin);
  176 |         await releaseOrdersService(WHO, superadmin);
  177 |     }
  178 | });
  179 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · anonyme >> confidentialite — Politique de confidentialité
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de confidentialite (sombre)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - banner [ref=f2e4]:
      - generic [ref=f2e5]:
        - generic [ref=f2e6]:
          - link "Event Village, accueil" [ref=f2e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f2e9]: Event Village
          - navigation "Rubriques" [ref=f2e14]:
            - link "Accueil" [ref=f2e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f2e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f2e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f2e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f2e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f2e24]: "Rechercher :"
          - generic [ref=f2e25]: Artiste, lieu, salle…
        - generic [ref=f2e26]:
          - 'button "Mode d''affichage : passer en mode clair" [ref=f2e28] [cursor=pointer]':
            - generic [ref=f2e29]: "Mode d'affichage :"
            - generic [ref=f2e30]: passer en mode clair
          - button "Notifications" [ref=f2e37] [cursor=pointer]
          - button "Mon compte" [ref=f2e42] [cursor=pointer]
    - main [ref=f2e48]:
      - generic [ref=f2e50]:
        - generic [ref=f2e51]:
          - paragraph [ref=f2e52]: Event Village
          - heading "Politique de confidentialité" [level=1] [ref=f2e53]
          - paragraph [ref=f2e54]: Version 1.1 du 20/12/2026 — version en vigueur.
          - generic [ref=f2e55]:
            - link "Toutes les versions" [ref=f2e56] [cursor=pointer]:
              - /url: /confidentialite/versions
            - link "Télécharger" [ref=f2e61] [cursor=pointer]:
              - /url: /api/legal/confidentialite/1.1
        - generic [ref=f2e65]:
          - complementary "Sommaire" [ref=f2e66]:
            - generic [ref=f2e67]:
              - paragraph [ref=f2e68]: Sommaire
              - list [ref=f2e72]:
                - listitem [ref=f2e73]:
                  - link "L'essentiel en 6 points" [ref=f2e74] [cursor=pointer]:
                    - /url: "#lessentiel-en-6-points"
                - listitem [ref=f2e75]:
                  - link "1. Qui est responsable de vos données" [ref=f2e76] [cursor=pointer]:
                    - /url: "#1-qui-est-responsable-de-vos-donnees"
                - listitem [ref=f2e77]:
                  - link "2. Les données que nous recueillons" [ref=f2e78] [cursor=pointer]:
                    - /url: "#2-les-donnees-que-nous-recueillons"
                - listitem [ref=f2e79]:
                  - link "3. Pourquoi nous les utilisons" [ref=f2e80] [cursor=pointer]:
                    - /url: "#3-pourquoi-nous-les-utilisons"
                - listitem [ref=f2e81]:
                  - link "4. Qui voit vos données" [ref=f2e82] [cursor=pointer]:
                    - /url: "#4-qui-voit-vos-donnees"
                - listitem [ref=f2e83]:
                  - link "5. Nos prestataires et les pays où vont vos données" [ref=f2e84] [cursor=pointer]:
                    - /url: "#5-nos-prestataires-et-les-pays-ou-vont-vos-donnees"
                - listitem [ref=f2e85]:
                  - link "6. Combien de temps nous les gardons" [ref=f2e86] [cursor=pointer]:
                    - /url: "#6-combien-de-temps-nous-les-gardons"
                - listitem [ref=f2e87]:
                  - link "7. Supprimer votre compte" [ref=f2e88] [cursor=pointer]:
                    - /url: "#7-supprimer-votre-compte"
                - listitem [ref=f2e89]:
                  - link "8. Vos droits" [ref=f2e90] [cursor=pointer]:
                    - /url: "#8-vos-droits"
                - listitem [ref=f2e91]:
                  - link "9. Sécurité" [ref=f2e92] [cursor=pointer]:
                    - /url: "#9-securite"
                - listitem [ref=f2e93]:
                  - link "10. Les mineurs" [ref=f2e94] [cursor=pointer]:
                    - /url: "#10-les-mineurs"
                - listitem [ref=f2e95]:
                  - link "11. Cookies et stockage sur votre appareil" [ref=f2e96] [cursor=pointer]:
                    - /url: "#11-cookies-et-stockage-sur-votre-appareil"
                - listitem [ref=f2e97]:
                  - link "12. Les avis et la prospection" [ref=f2e98] [cursor=pointer]:
                    - /url: "#12-les-avis-et-la-prospection"
                - listitem [ref=f2e99]:
                  - link "13. Les changements de cette politique" [ref=f2e100] [cursor=pointer]:
                    - /url: "#13-les-changements-de-cette-politique"
          - generic [ref=f2e101]:
            - generic [ref=f2e103]:
              - generic [ref=f2e104]:
                - generic [ref=f2e105]:
                  - generic [ref=f2e106]: Chercher dans la page
                  - searchbox "Chercher dans la page" [ref=f2e107]
                - button "Imprimer" [ref=f2e108] [cursor=pointer]
              - paragraph [ref=f2e114]
            - article [ref=f2e115]:
              - generic [ref=f2e116]:
                - generic [ref=f2e117]:
                  - heading "L'essentiel en 6 points" [level=3] [ref=f2e118]
                  - list [ref=f2e119]:
                    - listitem [ref=f2e120]:
                      - strong [ref=f2e121]: Nous recueillons peu de choses
                      - text: ": votre numéro, votre nom, vos achats. L'email est facultatif. Pas de carte bancaire, pas de date de naissance."
                    - listitem [ref=f2e122]:
                      - strong [ref=f2e123]: Nous utilisons vos données pour vous servir
                      - text: ": votre compte, vos billets, vos paiements, vos remboursements, vos avis."
                      - strong [ref=f2e124]: Jamais pour de la publicité, et nous ne les vendons pas.
                    - listitem [ref=f2e125]:
                      - strong [ref=f2e126]: Le partenaire chez qui vous achetez voit ce qu'il lui faut
                      - text: "pour vous servir : votre nom à l'entrée, votre adresse pour la livraison."
                    - listitem [ref=f2e127]:
                      - strong [ref=f2e128]: Certains de nos prestataires sont hors du Sénégal
                      - text: ", dont notre base de données, dans l'Union européenne."
                    - listitem [ref=f2e129]:
                      - strong [ref=f2e130]: Vous pouvez voir, corriger ou faire effacer vos données, et supprimer votre compte depuis votre profil par code SMS.
                      - text: Écrivez sinon à donnees@eventvillage.sn. Réponse sous un mois.
                    - listitem [ref=f2e131]:
                      - strong [ref=f2e132]: Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.
                      - text: Seulement ceux qui font marcher le service.
                - generic [ref=f2e133]:
                  - heading "1. Qui est responsable de vos données" [level=3] [ref=f2e134]
                  - paragraph [ref=f2e135]: "[à compléter], [à compléter], [à compléter], RCCM [à compléter], NINEA [à compléter], qui exploite Event Village."
                  - list [ref=f2e136]:
                    - listitem [ref=f2e137]: "Contact pour vos données : donnees@eventvillage.sn, [à compléter]."
                    - listitem [ref=f2e138]: Event Village a obtenu l'autorisation de la Commission de protection des données personnelles (CDP) pour ces traitements.
                  - paragraph [ref=f2e139]: Cette politique applique la loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel et son décret n° 2008-721.
                - generic [ref=f2e140]:
                  - heading "2. Les données que nous recueillons" [level=3] [ref=f2e141]
                  - heading "Quand vous créez votre compte" [level=4] [ref=f2e142]
                  - region "Donnée" [ref=f2e144]:
                    - table [ref=f2e145]:
                      - caption [ref=f2e146]: Donnée
                      - rowgroup [ref=f2e147]:
                        - row [ref=f2e148]:
                          - columnheader "Donnée" [ref=f2e149]
                          - columnheader "Obligatoire ?" [ref=f2e150]
                          - columnheader "Pourquoi" [ref=f2e151]
                      - rowgroup [ref=f2e152]:
                        - row [ref=f2e153]:
                          - cell "Numéro de mobile sénégalais" [ref=f2e154]
                          - cell "Oui" [ref=f2e155]
                          - cell "Vous identifier, vous envoyer vos codes et vos billets. Il est vérifié par un code SMS." [ref=f2e156]
                        - row [ref=f2e157]:
                          - cell "Prénom et nom" [ref=f2e158]
                          - cell "Oui" [ref=f2e159]
                          - cell "Mettre votre nom sur vos billets et vérifier votre identité à l'entrée." [ref=f2e160]
                        - row [ref=f2e161]:
                          - cell "Mot de passe" [ref=f2e162]
                          - cell "Oui" [ref=f2e163]
                          - cell "Protéger votre compte. Nous ne pouvons pas le lire." [ref=f2e164]
                        - row [ref=f2e165]:
                          - cell "Confirmation d'avoir 18 ans ou plus, et acceptation des conditions" [ref=f2e166]
                          - cell "Oui" [ref=f2e167]
                          - cell "Prouver que vous avez accepté les conditions générales, dans quelle version et quand." [ref=f2e168]
                        - row [ref=f2e170]:
                          - cell "Adresse email" [ref=f2e171]
                          - cell "Non" [ref=f2e172]
                          - cell "Vous envoyer vos confirmations par email, une fois l'adresse vérifiée." [ref=f2e173]
                        - row [ref=f2e174]:
                          - cell "Code de parrainage reçu" [ref=f2e175]
                          - cell "Non" [ref=f2e176]
                          - cell "Rattacher votre compte à votre parrain." [ref=f2e177]
                        - row [ref=f2e178]:
                          - cell "Photo de profil" [ref=f2e179]
                          - cell "Non" [ref=f2e180]
                          - cell "L'afficher sur votre profil." [ref=f2e181]
                        - row [ref=f2e182]:
                          - cell "Ville" [ref=f2e183]
                          - cell "Non" [ref=f2e184]
                          - cell "Vous montrer les événements près de chez vous." [ref=f2e185]
                  - paragraph [ref=f2e186]: Si vous ne donnez pas une donnée obligatoire, vous ne pouvez pas créer de compte.
                  - heading "Quand vous achetez ou réservez" [level=4] [ref=f2e187]
                  - list [ref=f2e188]:
                    - listitem [ref=f2e189]: Vos billets, vos réservations, vos commandes et leur historique.
                    - listitem [ref=f2e190]:
                      - strong [ref=f2e191]: Le numéro Wave ou Orange Money qui paie
                      - text: et l'opérateur, le montant, la date. Ce numéro sert aussi aux remboursements.
                    - listitem [ref=f2e192]: La version des conditions générales que vous acceptez au paiement, avec la date ; pour un billet ou une table, votre accord sur l'absence de rétractation ; pour une salle, votre lecture des conditions d'annulation.
                    - listitem [ref=f2e193]: "Pour un remboursement : ce numéro, avec votre prénom et votre nom, demandés par notre prestataire de paiement."
                    - listitem [ref=f2e194]: "Pour un transfert de billet : le numéro de la personne à qui vous l'envoyez."
                    - listitem [ref=f2e195]: "Pour une commande livrée : l'adresse, le téléphone et les consignes que vous saisissez."
                    - listitem [ref=f2e196]: "Pour une salle ou une table : vos notes ou votre demande particulière."
                    - listitem [ref=f2e197]: Vos événements favoris.
                  - heading "À l'entrée d'un événement" [level=4] [ref=f2e198]
                  - paragraph [ref=f2e199]: L'heure, la porte, le résultat du contrôle, et si une pièce d'identité a été vérifiée.
                  - heading "Si vous signalez un contenu" [level=4] [ref=f2e200]
                  - paragraph [ref=f2e201]: La page signalée, le motif choisi, votre message, la date, et la suite donnée par l'équipe.
                  - heading "Si vous êtes partenaire" [level=4] [ref=f2e202]
                  - list [ref=f2e203]:
                    - listitem [ref=f2e204]: "Votre dossier : raison sociale, nom commercial, adresse, ville, activités, prénom et nom du gérant, téléphone, email, NINEA et RCCM si vous les donnez."
                    - listitem [ref=f2e205]:
                      - strong [ref=f2e206]: La pièce d'identité du gérant et un document de l'entreprise.
                      - text: Ils sont rangés dans un espace privé. Seuls vous et les membres autorisés de l'équipe Event Village peuvent les ouvrir.
                    - listitem [ref=f2e207]: La position de votre établissement, si vous la choisissez sur la carte.
                    - listitem [ref=f2e208]: L'adresse internet (IP) de l'appareil utilisé pour l'inscription.
                    - listitem [ref=f2e209]: Le numéro Wave ou Orange Money de vos retraits.
                  - heading "Si vous êtes contrôleur ou livreur" [level=4] [ref=f2e210]
                  - paragraph [ref=f2e211]: "Votre numéro et votre prénom, donnés par le partenaire qui vous invite. Votre activité : billets scannés, caisse, livraisons, appels au client."
                  - heading "Pour la sécurité du service" [level=4] [ref=f2e212]
                  - list [ref=f2e213]:
                    - listitem [ref=f2e214]:
                      - strong [ref=f2e215]: Les tentatives de connexion
                      - text: ", sous une forme qui ne permet pas de relire l'identifiant saisi."
                    - listitem [ref=f2e216]:
                      - strong [ref=f2e217]: L'adresse internet (IP) et le numéro
                      - text: utilisés pour demander un code SMS, pour limiter les abus. Effacés après environ 2 jours.
                    - listitem [ref=f2e218]:
                      - strong [ref=f2e219]: Le journal des actions sensibles
                      - text: ": changements de compte, actions de l'équipe, mouvements d'argent."
                    - listitem [ref=f2e220]:
                      - strong [ref=f2e221]: Pour les notifications du navigateur
                      - text: ": l'adresse technique d'envoi et le type de navigateur."
                    - listitem [ref=f2e222]: Notre prestataire de base de données enregistre aussi l'adresse internet et le navigateur des connexions.
                  - heading "Ce que nous ne recueillons pas" [level=4] [ref=f2e223]
                  - paragraph [ref=f2e224]:
                    - text: Pas de carte bancaire, pas de coordonnées bancaires, pas de date de naissance.
                    - strong [ref=f2e225]: Pas de suivi de votre position
                    - text: ": le bouton « Autour de moi » centre seulement la carte sur votre téléphone. Votre position n'est ni envoyée ni gardée."
                - generic [ref=f2e226]:
                  - heading "3. Pourquoi nous les utilisons" [level=3] [ref=f2e227]
                  - region "Ce que nous faisons" [ref=f2e229]:
                    - table [ref=f2e230]:
                      - caption [ref=f2e231]: Ce que nous faisons
                      - rowgroup [ref=f2e232]:
                        - row [ref=f2e233]:
                          - columnheader "Ce que nous faisons" [ref=f2e234]
                          - columnheader "Base légale (loi n° 2008-12, art. 33)" [ref=f2e235]
                      - rowgroup [ref=f2e236]:
                        - row [ref=f2e237]:
                          - cell "Créer et gérer votre compte" [ref=f2e238]
                          - cell "Exécution du contrat" [ref=f2e239]
                        - row [ref=f2e240]:
                          - cell "Vendre vos billets, prendre vos réservations et commandes" [ref=f2e241]
                          - cell "Exécution du contrat" [ref=f2e242]
                        - row [ref=f2e243]:
                          - cell "Encaisser, rembourser, verser aux partenaires" [ref=f2e244]
                          - cell "Exécution du contrat" [ref=f2e245]
                        - row [ref=f2e246]:
                          - cell "Vous laisser entrer à un événement" [ref=f2e247]
                          - cell "Exécution du contrat" [ref=f2e248]
                        - row [ref=f2e249]:
                          - cell "Envoyer les avis indispensables (codes, confirmations, annulations, remboursements)" [ref=f2e250]
                          - cell "Exécution du contrat" [ref=f2e251]
                        - row [ref=f2e252]:
                          - cell "Envoyer les avis facultatifs (rappels, nouvelles, message après l'événement)" [ref=f2e253]
                          - cell "Votre consentement" [ref=f2e254]
                        - row [ref=f2e255]:
                          - cell "Calculer et verser les commissions de parrainage" [ref=f2e256]
                          - cell "Exécution du contrat" [ref=f2e257]
                        - row [ref=f2e258]:
                          - cell "Traiter un signalement de contenu" [ref=f2e259]
                          - cell "Obligation légale (loi n° 2008-08, art. 3)" [ref=f2e260]
                        - row [ref=f2e261]:
                          - cell "Prévenir la fraude et protéger les comptes" [ref=f2e262]
                          - cell "Exécution du contrat et obligation de sécurité" [ref=f2e263]
                        - row [ref=f2e264]:
                          - cell "Garder la trace des paiements, des contrats et des conditions acceptées" [ref=f2e265]
                          - cell "Obligation légale (loi n° 2008-08, art. 33 et 37)" [ref=f2e266]
                        - row [ref=f2e267]:
                          - cell "Répondre à une demande d'une autorité" [ref=f2e268]
                          - cell "Obligation légale" [ref=f2e269]
                  - paragraph [ref=f2e270]:
                    - text: Nous ne prenons
                    - strong [ref=f2e271]: aucune décision automatique
                    - text: qui vous affecte gravement sans intervention humaine. Une suspension de compte est décidée par une personne de l'équipe.
                - generic [ref=f2e272]:
                  - heading "4. Qui voit vos données" [level=3] [ref=f2e273]
                  - paragraph [ref=f2e274]:
                    - strong [ref=f2e275]: Vous.
                    - text: Dans votre profil, « Mes billets » et l'historique de vos paiements.
                  - paragraph [ref=f2e276]:
                    - strong [ref=f2e277]: Le partenaire chez qui vous achetez
                    - text: ", seulement ce qu'il lui faut :"
                  - region "Partenaire" [ref=f2e279]:
                    - table [ref=f2e280]:
                      - caption [ref=f2e281]: Partenaire
                      - rowgroup [ref=f2e282]:
                        - row [ref=f2e283]:
                          - columnheader "Partenaire" [ref=f2e284]
                          - columnheader "Ce qu'il voit" [ref=f2e285]
                          - columnheader "Quand" [ref=f2e286]
                      - rowgroup [ref=f2e287]:
                        - row [ref=f2e288]:
                          - cell "Organisateur" [ref=f2e289]
                          - cell "Votre nom, votre catégorie, votre statut, votre heure d'entrée. Votre téléphone et votre email seulement pour une information urgente ou pour la sécurité et l'accueil." [ref=f2e290]
                          - cell "Pour son événement" [ref=f2e291]
                        - row [ref=f2e292]:
                          - cell "Contrôleur à l'entrée" [ref=f2e293]
                          - cell "Votre nom, le numéro, la catégorie et le prix du billet" [ref=f2e294]
                          - cell "Au scan" [ref=f2e295]
                        - row [ref=f2e296]:
                          - cell "Salle" [ref=f2e297]
                          - cell "Votre nom, votre téléphone, vos notes" [ref=f2e298]
                          - cell "Après le paiement de l'acompte" [ref=f2e299]
                        - row [ref=f2e300]:
                          - cell "Restaurant (table)" [ref=f2e301]
                          - cell "Votre prénom et l'initiale de votre nom, votre téléphone, votre demande" [ref=f2e302]
                          - cell "Pendant la réservation" [ref=f2e303]
                        - row [ref=f2e304]:
                          - cell "Restaurant (commande)" [ref=f2e305]
                          - cell "Votre adresse, votre téléphone, vos consignes, le contenu. Pas votre nom." [ref=f2e306]
                          - cell "Tant que la commande est ouverte" [ref=f2e307]
                        - row [ref=f2e308]:
                          - cell "Livreur" [ref=f2e309]
                          - cell "Votre adresse, votre téléphone, vos consignes. Pas votre nom." [ref=f2e310]
                          - cell "Pendant la livraison seulement" [ref=f2e311]
                  - paragraph [ref=f2e312]: Chaque partenaire s'engage à n'utiliser ces données que pour vous servir.
                  - paragraph [ref=f2e313]:
                    - strong [ref=f2e314]: L'équipe Event Village
                    - text: ", selon les permissions de chacun : support, contrôle des partenaires, remboursements, signalements. Chaque membre est tenu à la confidentialité. Le journal des actions sensibles n'est lisible que par le super-administrateur."
                  - paragraph [ref=f2e315]:
                    - strong [ref=f2e316]: Nos prestataires
                    - text: (partie 5), seulement pour le service qu'ils nous rendent.
                  - paragraph [ref=f2e317]:
                    - strong [ref=f2e318]: Les autorités
                    - text: ", sur demande légale."
                  - paragraph [ref=f2e319]:
                    - strong [ref=f2e320]: Nous ne vendons ni ne louons vos données.
                - generic [ref=f2e321]:
                  - heading "5. Nos prestataires et les pays où vont vos données" [level=3] [ref=f2e322]
                  - region "Prestataire" [ref=f2e324]:
                    - table [ref=f2e325]:
                      - caption [ref=f2e326]: Prestataire
                      - rowgroup [ref=f2e327]:
                        - row [ref=f2e328]:
                          - columnheader "Prestataire" [ref=f2e329]
                          - columnheader "Ce qu'il fait" [ref=f2e330]
                          - columnheader "Données reçues" [ref=f2e331]
                          - columnheader "Pays" [ref=f2e332]
                      - rowgroup [ref=f2e333]:
                        - row [ref=f2e334]:
                          - cell "SamirPay" [ref=f2e335]
                          - cell "Paiements et versements, établissement agréé par la BCEAO" [ref=f2e336]
                          - cell "Montant, numéro payeur, opérateur, objet de l'achat ; pour un versement, prénom et nom" [ref=f2e337]
                          - cell "Sénégal" [ref=f2e338]
                        - row [ref=f2e339]:
                          - cell "Wave, Orange Money" [ref=f2e340]
                          - cell "Opérateurs de paiement" [ref=f2e341]
                          - cell "Ce que vous leur donnez en payant" [ref=f2e342]
                          - cell "Sénégal" [ref=f2e343]
                        - row [ref=f2e344]:
                          - cell "Supabase" [ref=f2e345]
                          - cell "Base de données, connexion, fichiers" [ref=f2e346]
                          - cell "Toutes les données du service" [ref=f2e347]
                          - cell "Union européenne ([à compléter])" [ref=f2e348]
                        - row [ref=f2e349]:
                          - cell "[à compléter]" [ref=f2e350]
                          - cell "Hébergement de l'application" [ref=f2e351]
                          - cell "Données qui passent par l'application" [ref=f2e352]
                          - cell "[à compléter]" [ref=f2e353]
                        - row [ref=f2e354]:
                          - cell "MTarget" [ref=f2e355]
                          - cell "Envoi des SMS" [ref=f2e356]
                          - cell "Numéro et texte du message" [ref=f2e357]
                          - cell "France" [ref=f2e358]
                        - row [ref=f2e359]:
                          - cell "Resend" [ref=f2e360]
                          - cell "Envoi des emails" [ref=f2e361]
                          - cell "Adresse email et contenu du message" [ref=f2e362]
                          - cell "États-Unis" [ref=f2e363]
                        - row [ref=f2e364]:
                          - cell "Stadia Maps" [ref=f2e365]
                          - cell "Fonds de carte" [ref=f2e366]
                          - cell "Adresse internet et zone de carte affichée" [ref=f2e367]
                          - cell "États-Unis" [ref=f2e368]
                        - row [ref=f2e369]:
                          - cell "Fondation OpenStreetMap" [ref=f2e370]
                          - cell "Recherche d'adresse pour les partenaires" [ref=f2e371]
                          - cell "Texte de l'adresse cherchée (aucune donnée de client)" [ref=f2e372]
                          - cell "Royaume-Uni" [ref=f2e373]
                        - row [ref=f2e374]:
                          - cell "Google, Mozilla, Apple" [ref=f2e375]
                          - cell "Notifications du navigateur, si vous les activez" [ref=f2e376]
                          - cell "Message chiffré, illisible par eux" [ref=f2e377]
                          - cell "États-Unis" [ref=f2e378]
                  - paragraph [ref=f2e379]:
                    - strong [ref=f2e380]: Transferts hors du Sénégal.
                    - text: Ces envois sont nécessaires au service. Ils sont couverts par l'autorisation de la CDP. Notre base de données est dans l'Union européenne, que la CDP considère comme offrant une protection suffisante. Nous choisissons des prestataires qui s'engagent par contrat à protéger vos données.
                  - paragraph [ref=f2e381]:
                    - strong [ref=f2e382]: Les liens que vous ouvrez vous-même
                    - text: "(itinéraire Google Maps, agenda Google, partage WhatsApp) vous font quitter Event Village : ces services appliquent leurs propres règles."
                - generic [ref=f2e383]:
                  - heading "6. Combien de temps nous les gardons" [level=3] [ref=f2e384]
                  - region "Donnée" [ref=f2e386]:
                    - table [ref=f2e387]:
                      - caption [ref=f2e388]: Donnée
                      - rowgroup [ref=f2e389]:
                        - row [ref=f2e390]:
                          - columnheader "Donnée" [ref=f2e391]
                          - columnheader "Durée" [ref=f2e392]
                      - rowgroup [ref=f2e393]:
                        - row [ref=f2e394]:
                          - cell "Compte" [ref=f2e395]
                          - cell "Tant que votre compte existe" [ref=f2e396]
                        - row [ref=f2e397]:
                          - cell "Adresse, téléphone et consignes d'une commande" [ref=f2e398]
                          - cell "7 jours après la remise ; tout de suite si la commande n'est jamais transmise" [ref=f2e399]
                        - row [ref=f2e400]:
                          - cell "IP et numéro des demandes de code (anti-abus)" [ref=f2e401]
                          - cell "Environ 2 jours" [ref=f2e402]
                        - row [ref=f2e403]:
                          - cell "Tentatives de connexion" [ref=f2e404]
                          - cell "1 jour" [ref=f2e405]
                        - row [ref=f2e406]:
                          - cell "Recherches d'adresse des partenaires" [ref=f2e407]
                          - cell "30 jours" [ref=f2e408]
                        - row [ref=f2e409]:
                          - cell "Pièces d'un dossier de partenaire jamais terminé" [ref=f2e410]
                          - cell "24 heures" [ref=f2e412]
                        - row [ref=f2e413]:
                          - cell "Codes à usage unique (sous forme illisible)" [ref=f2e414]
                          - cell "24 heures" [ref=f2e415]
                        - row [ref=f2e416]:
                          - cell "Paiements, remboursements, retraits, billets, réservations, commandes (sans l'adresse)" [ref=f2e417]
                          - cell "10 ans après l'événement ou la commande" [ref=f2e418]
                        - row [ref=f2e419]:
                          - cell "Conditions acceptées (version, date, moment)" [ref=f2e420]
                          - cell "10 ans après le paiement ou l'inscription" [ref=f2e421]
                        - row [ref=f2e422]:
                          - cell "Pièces d'identité et documents d'un partenaire" [ref=f2e423]
                          - cell "Durée du partenariat, puis 1 an" [ref=f2e424]
                        - row [ref=f2e425]:
                          - cell "Téléphone et notes d'une réservation de salle ou de table" [ref=f2e426]
                          - cell "3 mois après la date" [ref=f2e427]
                        - row [ref=f2e428]:
                          - cell "Numéro du destinataire d'un transfert" [ref=f2e429]
                          - cell "12 mois après l'événement" [ref=f2e430]
                        - row [ref=f2e431]:
                          - cell "Journal du contrôle à l'entrée" [ref=f2e432]
                          - cell "12 mois après l'événement" [ref=f2e433]
                        - row [ref=f2e434]:
                          - cell "Avis reçus (cloche, file d'envoi des SMS et emails)" [ref=f2e435]
                          - cell "12 mois" [ref=f2e436]
                        - row [ref=f2e437]:
                          - cell "Signalements de contenu" [ref=f2e438]
                          - cell "12 mois après leur traitement" [ref=f2e439]
                        - row [ref=f2e440]:
                          - cell "Journal des actions sensibles" [ref=f2e441]
                          - cell "12 mois, 10 ans pour ce qui touche l'argent" [ref=f2e442]
                        - row [ref=f2e443]:
                          - cell "Inscription aux notifications du navigateur" [ref=f2e444]
                          - cell "Jusqu'à la désactivation, ou 6 mois sans usage" [ref=f2e445]
                  - paragraph [ref=f2e446]: À la fin de la durée, la donnée est effacée ou rendue anonyme.
                - generic [ref=f2e447]:
                  - heading "7. Supprimer votre compte" [level=3] [ref=f2e448]
                  - paragraph [ref=f2e449]:
                    - strong [ref=f2e450]: Depuis votre profil.
                    - text: "Dans votre profil, rubrique « Sécurité », le bouton « Supprimer mon compte » lance la suppression : nous envoyons un code par SMS au numéro de votre compte. La suppression est immédiate une fois le code confirmé ; elle est définitive et ferme vos sessions sur tous vos appareils."
                  - paragraph [ref=f2e451]:
                    - strong [ref=f2e452]: Conditions.
                    - text: "La suppression est refusée tant qu'il reste de l'argent retirable sur votre compte, tant qu'un retrait est en cours, tant que votre compte doit de l'argent à Event Village, ou tant que vous organisez un événement à venir. La fenêtre de suppression vous dit précisément quoi régler avant. Si vous avez encore des billets à venir, nous vous prévenons clairement : après la suppression, vous ne pourrez plus les utiliser depuis ce compte."
                  - paragraph [ref=f2e453]:
                    - strong [ref=f2e454]: Sans le profil.
                    - text: Vous pouvez aussi écrire au support depuis le numéro de votre compte, ou à donnees@eventvillage.sn ; nous vous envoyons alors un code par SMS pour vérifier la demande.
                  - paragraph [ref=f2e455]:
                    - strong [ref=f2e456]: Ce qui est effacé.
                    - text: Votre nom, votre numéro, votre email, votre photo, votre ville, votre code de parrainage. Votre compte ne peut plus être utilisé. Vos sessions sont fermées.
                  - paragraph [ref=f2e457]:
                    - strong [ref=f2e458]: Ce qui est gardé.
                    - text: La trace de vos paiements, billets, réservations et commandes, pour la durée imposée par la loi (partie 6), sans votre nom quand c'est possible.
                  - paragraph [ref=f2e459]:
                    - strong [ref=f2e460]: Délai.
                    - text: "Depuis le profil : immédiat après confirmation du code. Par le support : un mois au plus après votre demande."
                - generic [ref=f2e461]:
                  - heading "8. Vos droits" [level=3] [ref=f2e462]
                  - paragraph [ref=f2e463]: "La loi vous donne le droit :"
                  - list [ref=f2e464]:
                    - listitem [ref=f2e465]:
                      - text: de
                      - strong [ref=f2e466]: savoir
                      - text: quelles données nous avons sur vous et d'en recevoir une copie ;
                    - listitem [ref=f2e467]:
                      - text: de les
                      - strong [ref=f2e468]: faire corriger
                      - text: ou compléter ;
                    - listitem [ref=f2e469]:
                      - text: de
                      - strong [ref=f2e470]: vous opposer
                      - text: à leur utilisation pour un motif légitime, et
                      - strong [ref=f2e471]: sans motif
                      - text: pour toute prospection ;
                    - listitem [ref=f2e472]:
                      - text: de les
                      - strong [ref=f2e473]: faire effacer
                      - text: ", et de demander à ne plus figurer dans nos fichiers."
                  - paragraph [ref=f2e474]:
                    - strong [ref=f2e475]: Comment.
                    - text: Écrivez à donnees@eventvillage.sn ou au support, depuis le numéro de votre compte si possible. Pour vérifier que la demande vient bien de vous, nous pouvons vous envoyer un code par SMS.
                  - paragraph [ref=f2e476]:
                    - strong [ref=f2e477]: Délai.
                    - text: Nous répondons par écrit sous
                    - strong [ref=f2e478]: un mois
                    - text: . C'est gratuit.
                  - paragraph [ref=f2e479]:
                    - strong [ref=f2e480]: Corriger vous-même.
                    - text: Votre nom, votre email et votre photo se changent dans votre profil.
                  - paragraph [ref=f2e481]:
                    - strong [ref=f2e482]: Couper les avis facultatifs.
                    - text: Dans « Profil », « Notifications ». Chaque email facultatif contient aussi un lien pour se désabonner.
                  - paragraph [ref=f2e483]:
                    - strong [ref=f2e484]: Réclamer auprès de la CDP.
                    - text: "Si notre réponse ne vous satisfait pas : Commission de protection des données personnelles, www.cdp.sn."
                - generic [ref=f2e485]:
                  - heading "9. Sécurité" [level=3] [ref=f2e486]
                  - list [ref=f2e487]:
                    - listitem [ref=f2e488]: Les échanges avec l'application sont chiffrés.
                    - listitem [ref=f2e489]: Les mots de passe et les codes reçus par SMS sont gardés sous une forme illisible.
                    - listitem [ref=f2e490]: Chacun n'accède qu'à ce que son rôle lui ouvre. Les pièces des partenaires ne s'ouvrent que par un lien valable 5 minutes.
                    - listitem [ref=f2e491]: Les membres de l'équipe confirment leur identité par un code SMS sur chaque nouvel appareil.
                    - listitem [ref=f2e492]: Vous pouvez fermer toutes vos sessions avec « Se déconnecter partout ».
                  - paragraph [ref=f2e493]:
                    - strong [ref=f2e494]: Sur votre téléphone.
                    - text: L'application garde quelques données pour fonctionner sans réseau (partie 11). Elles sont effacées quand vous vous déconnectez. Sur un téléphone partagé, déconnectez-vous après usage.
                - generic [ref=f2e495]:
                  - heading "10. Les mineurs" [level=3] [ref=f2e496]
                  - paragraph [ref=f2e497]:
                    - text: Event Village est réservé aux personnes de
                    - strong [ref=f2e498]: 18 ans ou plus
                    - text: ", qui le confirment en cochant une case à l'inscription. Si nous apprenons qu'un mineur a créé un compte sans l'accord de ses parents, nous le supprimons."
                - generic [ref=f2e499]:
                  - heading "11. Cookies et stockage sur votre appareil" [level=3] [ref=f2e500]
                  - paragraph [ref=f2e501]:
                    - strong [ref=f2e502]: Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.
                    - text: Tout ce qui suit sert au fonctionnement du service. Vous pouvez l'effacer à tout moment dans les réglages de votre navigateur ; certaines fonctions ne marcheront plus, comme rester connecté ou ouvrir son billet sans réseau.
                  - heading "Cookies" [level=4] [ref=f2e503]
                  - region "Nom" [ref=f2e505]:
                    - table [ref=f2e506]:
                      - caption [ref=f2e507]: Nom
                      - rowgroup [ref=f2e508]:
                        - row [ref=f2e509]:
                          - columnheader "Nom" [ref=f2e510]
                          - columnheader "À quoi il sert" [ref=f2e511]
                          - columnheader "Durée" [ref=f2e512]
                      - rowgroup [ref=f2e513]:
                        - row [ref=f2e514]:
                          - cell [ref=f2e515]:
                            - generic [ref=f2e516]:
                              - text: Cookie de connexion (
                              - code [ref=f2e517]: sb-…
                              - text: )
                          - cell "Vous garder connecté" [ref=f2e518]
                          - cell "Jusqu'à la déconnexion, au plus 400 jours" [ref=f2e519]
                        - row [ref=f2e520]:
                          - cell [ref=f2e521]:
                            - code [ref=f2e523]: ev-theme
                          - cell "Retenir le thème clair ou sombre" [ref=f2e524]
                          - cell "1 an" [ref=f2e525]
                        - row [ref=f2e526]:
                          - cell [ref=f2e527]:
                            - code [ref=f2e529]: ev-session-close
                          - cell "Effacer vos données de l'appareil à la déconnexion" [ref=f2e530]
                          - cell "5 minutes" [ref=f2e531]
                        - row [ref=f2e532]:
                          - cell [ref=f2e533]:
                            - code [ref=f2e535]: ev_admin_device
                          - cell "Reconnaître l'appareil d'un membre de l'équipe" [ref=f2e536]
                          - cell "1 an" [ref=f2e537]
                  - heading "Mémoire de l'application sur l'appareil" [level=4] [ref=f2e538]
                  - region "Ce qui est gardé" [ref=f2e540]:
                    - table [ref=f2e541]:
                      - caption [ref=f2e542]: Ce qui est gardé
                      - rowgroup [ref=f2e543]:
                        - row [ref=f2e544]:
                          - columnheader "Ce qui est gardé" [ref=f2e545]
                          - columnheader "À quoi ça sert" [ref=f2e546]
                          - columnheader "Effacé" [ref=f2e547]
                      - rowgroup [ref=f2e548]:
                        - row [ref=f2e549]:
                          - cell "Vos billets hors ligne (codes d'entrée, numéro, catégorie, nom et date de l'événement)" [ref=f2e550]
                          - cell "Entrer sans réseau" [ref=f2e551]
                          - cell "À la déconnexion, au transfert, à l'expiration (48 heures au plus)" [ref=f2e552]
                        - row [ref=f2e553]:
                          - cell "Votre dernier opérateur et numéro de paiement" [ref=f2e554]
                          - cell "Préremplir le paiement" [ref=f2e555]
                          - cell "À la déconnexion" [ref=f2e556]
                        - row [ref=f2e557]:
                          - cell "Votre panier, vos recherches récentes, votre table choisie, vos demandes de table" [ref=f2e558]
                          - cell "Reprendre où vous en étiez" [ref=f2e559]
                          - cell "À la déconnexion, ou à la fermeture de l'onglet" [ref=f2e560]
                        - row [ref=f2e561]:
                          - cell "Le brouillon d'un événement (partenaires)" [ref=f2e562]
                          - cell "Ne pas perdre la saisie" [ref=f2e563]
                          - cell "7 jours, ou à la déconnexion" [ref=f2e564]
                        - row [ref=f2e565]:
                          - cell "Votre ville, vos choix d'affichage, le refus des notifications sur cet appareil" [ref=f2e566]
                          - cell "Retenir vos préférences" [ref=f2e567]
                          - cell "Quand vous les changez" [ref=f2e568]
                        - row [ref=f2e569]:
                          - cell "Le nombre d'essais de connexion" [ref=f2e570]
                          - cell "Bloquer les essais en série" [ref=f2e571]
                          - cell "Après le délai de blocage" [ref=f2e572]
                        - row [ref=f2e573]:
                          - cell "La mémoire du contrôle à l'entrée (contrôleurs), sans nom ni téléphone" [ref=f2e574]
                          - cell "Reprendre le contrôle sans réseau" [ref=f2e575]
                          - cell "24 heures" [ref=f2e576]
                        - row [ref=f2e577]:
                          - cell "La page « billet hors ligne » et les fichiers de l'application" [ref=f2e578]
                          - cell "Ouvrir l'application sans réseau" [ref=f2e579]
                          - cell "À la mise à jour de l'application" [ref=f2e580]
                  - heading "Ce que l'application peut vous demander" [level=4] [ref=f2e581]
                  - list [ref=f2e582]:
                    - listitem [ref=f2e583]:
                      - strong [ref=f2e584]: La position
                      - text: ": pour centrer la carte (« Autour de moi »), jamais envoyée. Pour un partenaire, « Utiliser ma position » enregistre l'adresse de son lieu."
                    - listitem [ref=f2e585]:
                      - strong [ref=f2e586]: La caméra
                      - text: ": pour scanner les billets à l'entrée. Aucune image n'est envoyée."
                    - listitem [ref=f2e587]:
                      - strong [ref=f2e588]: Les notifications
                      - text: ": seulement si vous appuyez sur « Activer les notifications »."
                  - paragraph [ref=f2e589]: Vous pouvez retirer ces autorisations dans les réglages de votre téléphone ou de votre navigateur.
                  - heading "Les cartes" [level=4] [ref=f2e590]
                  - paragraph [ref=f2e591]: Les fonds de carte viennent de Stadia Maps, qui reçoit l'adresse internet de votre appareil et la zone affichée. © Stadia Maps, © OpenMapTiles, © contributeurs OpenStreetMap.
                - generic [ref=f2e592]:
                  - heading "12. Les avis et la prospection" [level=3] [ref=f2e593]
                  - list [ref=f2e594]:
                    - listitem [ref=f2e595]:
                      - text: Les
                      - strong [ref=f2e596]: avis indispensables
                      - text: accompagnent ce que vous avez acheté ou demandé. Ils ne se coupent pas.
                    - listitem [ref=f2e597]:
                      - text: Les
                      - strong [ref=f2e598]: avis facultatifs
                      - text: se coupent à tout moment dans votre profil.
                    - listitem [ref=f2e599]:
                      - strong [ref=f2e600]: Nous n'envoyons aucune publicité par SMS, email ou notification.
                      - text: Si nous le faisons un jour, ce sera seulement avec votre accord préalable, et chaque message permettra de l'arrêter.
                - generic [ref=f2e601]:
                  - heading "13. Les changements de cette politique" [level=3] [ref=f2e602]
                  - paragraph [ref=f2e603]: La version en vigueur est datée et toujours accessible dans l'application. Pour un changement important, nous vous prévenons dans l'application avant qu'il s'applique.
            - paragraph [ref=f2e604]: Version 1.1 du 20/12/2026.
  - contentinfo [ref=f2e606]:
    - heading "Pied de page" [level=2] [ref=f2e607]
    - generic [ref=f2e608]:
      - generic [ref=f2e609]:
        - paragraph [ref=f2e610]: Event Village
        - paragraph [ref=f2e611]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e612]:
        - paragraph [ref=f2e613]: Sortir
        - list [ref=f2e614]:
          - listitem [ref=f2e615]:
            - link "Explorer" [ref=f2e616] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e617]:
            - link "Ce week-end" [ref=f2e618] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e619]:
            - link "Gratuits" [ref=f2e620] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e621]:
        - paragraph [ref=f2e622]: Réserver
        - list [ref=f2e623]:
          - listitem [ref=f2e624]:
            - link "Salles de fête" [ref=f2e625] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e626]:
            - link "Restaurants et tables" [ref=f2e627] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e628]:
        - paragraph [ref=f2e629]: Professionnels
        - list [ref=f2e630]:
          - listitem [ref=f2e631]:
            - link "Vendre mes billets" [ref=f2e632] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e633]:
            - link "Proposer ma salle" [ref=f2e634] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e635]:
        - paragraph [ref=f2e636]: Aide
        - list [ref=f2e637]:
          - listitem [ref=f2e638]:
            - link "Aide et contact" [ref=f2e639] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e641]:
            - link "Conditions" [ref=f2e642] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e643]:
            - link "Confidentialité" [ref=f2e644] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e645]:
            - link "Mentions légales" [ref=f2e646] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e647]:
      - generic [ref=f2e648]: © Event Village 2026
  - alert [ref=f2e649]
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
      |                                                                                        ^ Error: contrôles responsive de confidentialite (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
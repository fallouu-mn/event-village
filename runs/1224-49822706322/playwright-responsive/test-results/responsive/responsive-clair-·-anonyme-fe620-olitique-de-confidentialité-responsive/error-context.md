# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> confidentialite — Politique de confidentialité
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de confidentialite (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "320 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "360 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "390 px : 1 cible(s) < 44 px : a « Aide » 30×44",
+   "1024 px : 1 cible(s) < 44 px : button « Mon compte » 38×44",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f5e1]:
  - generic [ref=f5e3]:
    - banner [ref=f5e4]:
      - generic [ref=f5e5]:
        - generic [ref=f5e6]:
          - link "Event Village, accueil" [ref=f5e8] [cursor=pointer]:
            - /url: /
            - generic [ref=f5e9]: Event Village
          - navigation "Rubriques" [ref=f5e14]:
            - link "Accueil" [ref=f5e15] [cursor=pointer]:
              - /url: /
            - link "Explorer" [ref=f5e16] [cursor=pointer]:
              - /url: /explore
            - link "Mes billets" [ref=f5e17] [cursor=pointer]:
              - /url: /tickets
            - link "Portefeuille" [ref=f5e18] [cursor=pointer]:
              - /url: /wallet
        - 'link "Rechercher : Artiste, lieu, salle…" [ref=f5e20] [cursor=pointer]':
          - /url: /explore
          - generic [ref=f5e24]: "Rechercher :"
          - generic [ref=f5e25]: Artiste, lieu, salle…
        - generic [ref=f5e26]:
          - 'button "Mode d''affichage : passer en mode sombre" [ref=f5e28] [cursor=pointer]':
            - generic [ref=f5e29]: "Mode d'affichage :"
            - generic [ref=f5e30]: passer en mode sombre
          - button "Notifications" [ref=f5e37] [cursor=pointer]
          - button "Mon compte" [ref=f5e42] [cursor=pointer]
    - main [ref=f5e48]:
      - generic [ref=f5e50]:
        - generic [ref=f5e51]:
          - paragraph [ref=f5e52]: Event Village
          - heading "Politique de confidentialité" [level=1] [ref=f5e53]
          - paragraph [ref=f5e54]: Version 1.1 du 20/12/2026 — version en vigueur.
          - generic [ref=f5e55]:
            - link "Toutes les versions" [ref=f5e56] [cursor=pointer]:
              - /url: /confidentialite/versions
            - link "Télécharger" [ref=f5e61] [cursor=pointer]:
              - /url: /api/legal/confidentialite/1.1
        - generic [ref=f5e65]:
          - complementary "Sommaire" [ref=f5e66]:
            - generic [ref=f5e67]:
              - paragraph [ref=f5e68]: Sommaire
              - list [ref=f5e72]:
                - listitem [ref=f5e73]:
                  - link "L'essentiel en 6 points" [ref=f5e74] [cursor=pointer]:
                    - /url: "#lessentiel-en-6-points"
                - listitem [ref=f5e75]:
                  - link "1. Qui est responsable de vos données" [ref=f5e76] [cursor=pointer]:
                    - /url: "#1-qui-est-responsable-de-vos-donnees"
                - listitem [ref=f5e77]:
                  - link "2. Les données que nous recueillons" [ref=f5e78] [cursor=pointer]:
                    - /url: "#2-les-donnees-que-nous-recueillons"
                - listitem [ref=f5e79]:
                  - link "3. Pourquoi nous les utilisons" [ref=f5e80] [cursor=pointer]:
                    - /url: "#3-pourquoi-nous-les-utilisons"
                - listitem [ref=f5e81]:
                  - link "4. Qui voit vos données" [ref=f5e82] [cursor=pointer]:
                    - /url: "#4-qui-voit-vos-donnees"
                - listitem [ref=f5e83]:
                  - link "5. Nos prestataires et les pays où vont vos données" [ref=f5e84] [cursor=pointer]:
                    - /url: "#5-nos-prestataires-et-les-pays-ou-vont-vos-donnees"
                - listitem [ref=f5e85]:
                  - link "6. Combien de temps nous les gardons" [ref=f5e86] [cursor=pointer]:
                    - /url: "#6-combien-de-temps-nous-les-gardons"
                - listitem [ref=f5e87]:
                  - link "7. Supprimer votre compte" [ref=f5e88] [cursor=pointer]:
                    - /url: "#7-supprimer-votre-compte"
                - listitem [ref=f5e89]:
                  - link "8. Vos droits" [ref=f5e90] [cursor=pointer]:
                    - /url: "#8-vos-droits"
                - listitem [ref=f5e91]:
                  - link "9. Sécurité" [ref=f5e92] [cursor=pointer]:
                    - /url: "#9-securite"
                - listitem [ref=f5e93]:
                  - link "10. Les mineurs" [ref=f5e94] [cursor=pointer]:
                    - /url: "#10-les-mineurs"
                - listitem [ref=f5e95]:
                  - link "11. Cookies et stockage sur votre appareil" [ref=f5e96] [cursor=pointer]:
                    - /url: "#11-cookies-et-stockage-sur-votre-appareil"
                - listitem [ref=f5e97]:
                  - link "12. Les avis et la prospection" [ref=f5e98] [cursor=pointer]:
                    - /url: "#12-les-avis-et-la-prospection"
                - listitem [ref=f5e99]:
                  - link "13. Les changements de cette politique" [ref=f5e100] [cursor=pointer]:
                    - /url: "#13-les-changements-de-cette-politique"
          - generic [ref=f5e101]:
            - generic [ref=f5e103]:
              - generic [ref=f5e104]:
                - generic [ref=f5e105]:
                  - generic [ref=f5e106]: Chercher dans la page
                  - searchbox "Chercher dans la page" [ref=f5e107]
                - button "Imprimer" [ref=f5e108] [cursor=pointer]
              - paragraph [ref=f5e114]
            - article [ref=f5e115]:
              - generic [ref=f5e116]:
                - generic [ref=f5e117]:
                  - heading "L'essentiel en 6 points" [level=3] [ref=f5e118]
                  - list [ref=f5e119]:
                    - listitem [ref=f5e120]:
                      - strong [ref=f5e121]: Nous recueillons peu de choses
                      - text: ": votre numéro, votre nom, vos achats. L'email est facultatif. Pas de carte bancaire, pas de date de naissance."
                    - listitem [ref=f5e122]:
                      - strong [ref=f5e123]: Nous utilisons vos données pour vous servir
                      - text: ": votre compte, vos billets, vos paiements, vos remboursements, vos avis."
                      - strong [ref=f5e124]: Jamais pour de la publicité, et nous ne les vendons pas.
                    - listitem [ref=f5e125]:
                      - strong [ref=f5e126]: Le partenaire chez qui vous achetez voit ce qu'il lui faut
                      - text: "pour vous servir : votre nom à l'entrée, votre adresse pour la livraison."
                    - listitem [ref=f5e127]:
                      - strong [ref=f5e128]: Certains de nos prestataires sont hors du Sénégal
                      - text: ", dont notre base de données, dans l'Union européenne."
                    - listitem [ref=f5e129]:
                      - strong [ref=f5e130]: Vous pouvez voir, corriger ou faire effacer vos données, et supprimer votre compte depuis votre profil par code SMS.
                      - text: Écrivez sinon à donnees@eventvillage.sn. Réponse sous un mois.
                    - listitem [ref=f5e131]:
                      - strong [ref=f5e132]: Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.
                      - text: Seulement ceux qui font marcher le service.
                - generic [ref=f5e133]:
                  - heading "1. Qui est responsable de vos données" [level=3] [ref=f5e134]
                  - paragraph [ref=f5e135]: "[à compléter], [à compléter], [à compléter], RCCM [à compléter], NINEA [à compléter], qui exploite Event Village."
                  - list [ref=f5e136]:
                    - listitem [ref=f5e137]: "Contact pour vos données : donnees@eventvillage.sn, [à compléter]."
                    - listitem [ref=f5e138]: Event Village a obtenu l'autorisation de la Commission de protection des données personnelles (CDP) pour ces traitements.
                  - paragraph [ref=f5e139]: Cette politique applique la loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel et son décret n° 2008-721.
                - generic [ref=f5e140]:
                  - heading "2. Les données que nous recueillons" [level=3] [ref=f5e141]
                  - heading "Quand vous créez votre compte" [level=4] [ref=f5e142]
                  - region "Donnée" [ref=f5e144]:
                    - table [ref=f5e145]:
                      - caption [ref=f5e146]: Donnée
                      - rowgroup [ref=f5e147]:
                        - row [ref=f5e148]:
                          - columnheader "Donnée" [ref=f5e149]
                          - columnheader "Obligatoire ?" [ref=f5e150]
                          - columnheader "Pourquoi" [ref=f5e151]
                      - rowgroup [ref=f5e152]:
                        - row [ref=f5e153]:
                          - cell "Numéro de mobile sénégalais" [ref=f5e154]
                          - cell "Oui" [ref=f5e155]
                          - cell "Vous identifier, vous envoyer vos codes et vos billets. Il est vérifié par un code SMS." [ref=f5e156]
                        - row [ref=f5e157]:
                          - cell "Prénom et nom" [ref=f5e158]
                          - cell "Oui" [ref=f5e159]
                          - cell "Mettre votre nom sur vos billets et vérifier votre identité à l'entrée." [ref=f5e160]
                        - row [ref=f5e161]:
                          - cell "Mot de passe" [ref=f5e162]
                          - cell "Oui" [ref=f5e163]
                          - cell "Protéger votre compte. Nous ne pouvons pas le lire." [ref=f5e164]
                        - row [ref=f5e165]:
                          - cell "Confirmation d'avoir 18 ans ou plus, et acceptation des conditions" [ref=f5e166]
                          - cell "Oui" [ref=f5e167]
                          - cell "Prouver que vous avez accepté les conditions générales, dans quelle version et quand." [ref=f5e168]
                        - row [ref=f5e170]:
                          - cell "Adresse email" [ref=f5e171]
                          - cell "Non" [ref=f5e172]
                          - cell "Vous envoyer vos confirmations par email, une fois l'adresse vérifiée." [ref=f5e173]
                        - row [ref=f5e174]:
                          - cell "Code de parrainage reçu" [ref=f5e175]
                          - cell "Non" [ref=f5e176]
                          - cell "Rattacher votre compte à votre parrain." [ref=f5e177]
                        - row [ref=f5e178]:
                          - cell "Photo de profil" [ref=f5e179]
                          - cell "Non" [ref=f5e180]
                          - cell "L'afficher sur votre profil." [ref=f5e181]
                        - row [ref=f5e182]:
                          - cell "Ville" [ref=f5e183]
                          - cell "Non" [ref=f5e184]
                          - cell "Vous montrer les événements près de chez vous." [ref=f5e185]
                  - paragraph [ref=f5e186]: Si vous ne donnez pas une donnée obligatoire, vous ne pouvez pas créer de compte.
                  - heading "Quand vous achetez ou réservez" [level=4] [ref=f5e187]
                  - list [ref=f5e188]:
                    - listitem [ref=f5e189]: Vos billets, vos réservations, vos commandes et leur historique.
                    - listitem [ref=f5e190]:
                      - strong [ref=f5e191]: Le numéro Wave ou Orange Money qui paie
                      - text: et l'opérateur, le montant, la date. Ce numéro sert aussi aux remboursements.
                    - listitem [ref=f5e192]: La version des conditions générales que vous acceptez au paiement, avec la date ; pour un billet ou une table, votre accord sur l'absence de rétractation ; pour une salle, votre lecture des conditions d'annulation.
                    - listitem [ref=f5e193]: "Pour un remboursement : ce numéro, avec votre prénom et votre nom, demandés par notre prestataire de paiement."
                    - listitem [ref=f5e194]: "Pour un transfert de billet : le numéro de la personne à qui vous l'envoyez."
                    - listitem [ref=f5e195]: "Pour une commande livrée : l'adresse, le téléphone et les consignes que vous saisissez."
                    - listitem [ref=f5e196]: "Pour une salle ou une table : vos notes ou votre demande particulière."
                    - listitem [ref=f5e197]: Vos événements favoris.
                  - heading "À l'entrée d'un événement" [level=4] [ref=f5e198]
                  - paragraph [ref=f5e199]: L'heure, la porte, le résultat du contrôle, et si une pièce d'identité a été vérifiée.
                  - heading "Si vous signalez un contenu" [level=4] [ref=f5e200]
                  - paragraph [ref=f5e201]: La page signalée, le motif choisi, votre message, la date, et la suite donnée par l'équipe.
                  - heading "Si vous êtes partenaire" [level=4] [ref=f5e202]
                  - list [ref=f5e203]:
                    - listitem [ref=f5e204]: "Votre dossier : raison sociale, nom commercial, adresse, ville, activités, prénom et nom du gérant, téléphone, email, NINEA et RCCM si vous les donnez."
                    - listitem [ref=f5e205]:
                      - strong [ref=f5e206]: La pièce d'identité du gérant et un document de l'entreprise.
                      - text: Ils sont rangés dans un espace privé. Seuls vous et les membres autorisés de l'équipe Event Village peuvent les ouvrir.
                    - listitem [ref=f5e207]: La position de votre établissement, si vous la choisissez sur la carte.
                    - listitem [ref=f5e208]: L'adresse internet (IP) de l'appareil utilisé pour l'inscription.
                    - listitem [ref=f5e209]: Le numéro Wave ou Orange Money de vos retraits.
                  - heading "Si vous êtes contrôleur ou livreur" [level=4] [ref=f5e210]
                  - paragraph [ref=f5e211]: "Votre numéro et votre prénom, donnés par le partenaire qui vous invite. Votre activité : billets scannés, caisse, livraisons, appels au client."
                  - heading "Pour la sécurité du service" [level=4] [ref=f5e212]
                  - list [ref=f5e213]:
                    - listitem [ref=f5e214]:
                      - strong [ref=f5e215]: Les tentatives de connexion
                      - text: ", sous une forme qui ne permet pas de relire l'identifiant saisi."
                    - listitem [ref=f5e216]:
                      - strong [ref=f5e217]: L'adresse internet (IP) et le numéro
                      - text: utilisés pour demander un code SMS, pour limiter les abus. Effacés après environ 2 jours.
                    - listitem [ref=f5e218]:
                      - strong [ref=f5e219]: Le journal des actions sensibles
                      - text: ": changements de compte, actions de l'équipe, mouvements d'argent."
                    - listitem [ref=f5e220]:
                      - strong [ref=f5e221]: Pour les notifications du navigateur
                      - text: ": l'adresse technique d'envoi et le type de navigateur."
                    - listitem [ref=f5e222]: Notre prestataire de base de données enregistre aussi l'adresse internet et le navigateur des connexions.
                  - heading "Ce que nous ne recueillons pas" [level=4] [ref=f5e223]
                  - paragraph [ref=f5e224]:
                    - text: Pas de carte bancaire, pas de coordonnées bancaires, pas de date de naissance.
                    - strong [ref=f5e225]: Pas de suivi de votre position
                    - text: ": le bouton « Autour de moi » centre seulement la carte sur votre téléphone. Votre position n'est ni envoyée ni gardée."
                - generic [ref=f5e226]:
                  - heading "3. Pourquoi nous les utilisons" [level=3] [ref=f5e227]
                  - region "Ce que nous faisons" [ref=f5e229]:
                    - table [ref=f5e230]:
                      - caption [ref=f5e231]: Ce que nous faisons
                      - rowgroup [ref=f5e232]:
                        - row [ref=f5e233]:
                          - columnheader "Ce que nous faisons" [ref=f5e234]
                          - columnheader "Base légale (loi n° 2008-12, art. 33)" [ref=f5e235]
                      - rowgroup [ref=f5e236]:
                        - row [ref=f5e237]:
                          - cell "Créer et gérer votre compte" [ref=f5e238]
                          - cell "Exécution du contrat" [ref=f5e239]
                        - row [ref=f5e240]:
                          - cell "Vendre vos billets, prendre vos réservations et commandes" [ref=f5e241]
                          - cell "Exécution du contrat" [ref=f5e242]
                        - row [ref=f5e243]:
                          - cell "Encaisser, rembourser, verser aux partenaires" [ref=f5e244]
                          - cell "Exécution du contrat" [ref=f5e245]
                        - row [ref=f5e246]:
                          - cell "Vous laisser entrer à un événement" [ref=f5e247]
                          - cell "Exécution du contrat" [ref=f5e248]
                        - row [ref=f5e249]:
                          - cell "Envoyer les avis indispensables (codes, confirmations, annulations, remboursements)" [ref=f5e250]
                          - cell "Exécution du contrat" [ref=f5e251]
                        - row [ref=f5e252]:
                          - cell "Envoyer les avis facultatifs (rappels, nouvelles, message après l'événement)" [ref=f5e253]
                          - cell "Votre consentement" [ref=f5e254]
                        - row [ref=f5e255]:
                          - cell "Calculer et verser les commissions de parrainage" [ref=f5e256]
                          - cell "Exécution du contrat" [ref=f5e257]
                        - row [ref=f5e258]:
                          - cell "Traiter un signalement de contenu" [ref=f5e259]
                          - cell "Obligation légale (loi n° 2008-08, art. 3)" [ref=f5e260]
                        - row [ref=f5e261]:
                          - cell "Prévenir la fraude et protéger les comptes" [ref=f5e262]
                          - cell "Exécution du contrat et obligation de sécurité" [ref=f5e263]
                        - row [ref=f5e264]:
                          - cell "Garder la trace des paiements, des contrats et des conditions acceptées" [ref=f5e265]
                          - cell "Obligation légale (loi n° 2008-08, art. 33 et 37)" [ref=f5e266]
                        - row [ref=f5e267]:
                          - cell "Répondre à une demande d'une autorité" [ref=f5e268]
                          - cell "Obligation légale" [ref=f5e269]
                  - paragraph [ref=f5e270]:
                    - text: Nous ne prenons
                    - strong [ref=f5e271]: aucune décision automatique
                    - text: qui vous affecte gravement sans intervention humaine. Une suspension de compte est décidée par une personne de l'équipe.
                - generic [ref=f5e272]:
                  - heading "4. Qui voit vos données" [level=3] [ref=f5e273]
                  - paragraph [ref=f5e274]:
                    - strong [ref=f5e275]: Vous.
                    - text: Dans votre profil, « Mes billets » et l'historique de vos paiements.
                  - paragraph [ref=f5e276]:
                    - strong [ref=f5e277]: Le partenaire chez qui vous achetez
                    - text: ", seulement ce qu'il lui faut :"
                  - region "Partenaire" [ref=f5e279]:
                    - table [ref=f5e280]:
                      - caption [ref=f5e281]: Partenaire
                      - rowgroup [ref=f5e282]:
                        - row [ref=f5e283]:
                          - columnheader "Partenaire" [ref=f5e284]
                          - columnheader "Ce qu'il voit" [ref=f5e285]
                          - columnheader "Quand" [ref=f5e286]
                      - rowgroup [ref=f5e287]:
                        - row [ref=f5e288]:
                          - cell "Organisateur" [ref=f5e289]
                          - cell "Votre nom, votre catégorie, votre statut, votre heure d'entrée. Votre téléphone et votre email seulement pour une information urgente ou pour la sécurité et l'accueil." [ref=f5e290]
                          - cell "Pour son événement" [ref=f5e291]
                        - row [ref=f5e292]:
                          - cell "Contrôleur à l'entrée" [ref=f5e293]
                          - cell "Votre nom, le numéro, la catégorie et le prix du billet" [ref=f5e294]
                          - cell "Au scan" [ref=f5e295]
                        - row [ref=f5e296]:
                          - cell "Salle" [ref=f5e297]
                          - cell "Votre nom, votre téléphone, vos notes" [ref=f5e298]
                          - cell "Après le paiement de l'acompte" [ref=f5e299]
                        - row [ref=f5e300]:
                          - cell "Restaurant (table)" [ref=f5e301]
                          - cell "Votre prénom et l'initiale de votre nom, votre téléphone, votre demande" [ref=f5e302]
                          - cell "Pendant la réservation" [ref=f5e303]
                        - row [ref=f5e304]:
                          - cell "Restaurant (commande)" [ref=f5e305]
                          - cell "Votre adresse, votre téléphone, vos consignes, le contenu. Pas votre nom." [ref=f5e306]
                          - cell "Tant que la commande est ouverte" [ref=f5e307]
                        - row [ref=f5e308]:
                          - cell "Livreur" [ref=f5e309]
                          - cell "Votre adresse, votre téléphone, vos consignes. Pas votre nom." [ref=f5e310]
                          - cell "Pendant la livraison seulement" [ref=f5e311]
                  - paragraph [ref=f5e312]: Chaque partenaire s'engage à n'utiliser ces données que pour vous servir.
                  - paragraph [ref=f5e313]:
                    - strong [ref=f5e314]: L'équipe Event Village
                    - text: ", selon les permissions de chacun : support, contrôle des partenaires, remboursements, signalements. Chaque membre est tenu à la confidentialité. Le journal des actions sensibles n'est lisible que par le super-administrateur."
                  - paragraph [ref=f5e315]:
                    - strong [ref=f5e316]: Nos prestataires
                    - text: (partie 5), seulement pour le service qu'ils nous rendent.
                  - paragraph [ref=f5e317]:
                    - strong [ref=f5e318]: Les autorités
                    - text: ", sur demande légale."
                  - paragraph [ref=f5e319]:
                    - strong [ref=f5e320]: Nous ne vendons ni ne louons vos données.
                - generic [ref=f5e321]:
                  - heading "5. Nos prestataires et les pays où vont vos données" [level=3] [ref=f5e322]
                  - region "Prestataire" [ref=f5e324]:
                    - table [ref=f5e325]:
                      - caption [ref=f5e326]: Prestataire
                      - rowgroup [ref=f5e327]:
                        - row [ref=f5e328]:
                          - columnheader "Prestataire" [ref=f5e329]
                          - columnheader "Ce qu'il fait" [ref=f5e330]
                          - columnheader "Données reçues" [ref=f5e331]
                          - columnheader "Pays" [ref=f5e332]
                      - rowgroup [ref=f5e333]:
                        - row [ref=f5e334]:
                          - cell "SamirPay" [ref=f5e335]
                          - cell "Paiements et versements, établissement agréé par la BCEAO" [ref=f5e336]
                          - cell "Montant, numéro payeur, opérateur, objet de l'achat ; pour un versement, prénom et nom" [ref=f5e337]
                          - cell "Sénégal" [ref=f5e338]
                        - row [ref=f5e339]:
                          - cell "Wave, Orange Money" [ref=f5e340]
                          - cell "Opérateurs de paiement" [ref=f5e341]
                          - cell "Ce que vous leur donnez en payant" [ref=f5e342]
                          - cell "Sénégal" [ref=f5e343]
                        - row [ref=f5e344]:
                          - cell "Supabase" [ref=f5e345]
                          - cell "Base de données, connexion, fichiers" [ref=f5e346]
                          - cell "Toutes les données du service" [ref=f5e347]
                          - cell "Union européenne ([à compléter])" [ref=f5e348]
                        - row [ref=f5e349]:
                          - cell "[à compléter]" [ref=f5e350]
                          - cell "Hébergement de l'application" [ref=f5e351]
                          - cell "Données qui passent par l'application" [ref=f5e352]
                          - cell "[à compléter]" [ref=f5e353]
                        - row [ref=f5e354]:
                          - cell "MTarget" [ref=f5e355]
                          - cell "Envoi des SMS" [ref=f5e356]
                          - cell "Numéro et texte du message" [ref=f5e357]
                          - cell "France" [ref=f5e358]
                        - row [ref=f5e359]:
                          - cell "Resend" [ref=f5e360]
                          - cell "Envoi des emails" [ref=f5e361]
                          - cell "Adresse email et contenu du message" [ref=f5e362]
                          - cell "États-Unis" [ref=f5e363]
                        - row [ref=f5e364]:
                          - cell "Stadia Maps" [ref=f5e365]
                          - cell "Fonds de carte" [ref=f5e366]
                          - cell "Adresse internet et zone de carte affichée" [ref=f5e367]
                          - cell "États-Unis" [ref=f5e368]
                        - row [ref=f5e369]:
                          - cell "Fondation OpenStreetMap" [ref=f5e370]
                          - cell "Recherche d'adresse pour les partenaires" [ref=f5e371]
                          - cell "Texte de l'adresse cherchée (aucune donnée de client)" [ref=f5e372]
                          - cell "Royaume-Uni" [ref=f5e373]
                        - row [ref=f5e374]:
                          - cell "Google, Mozilla, Apple" [ref=f5e375]
                          - cell "Notifications du navigateur, si vous les activez" [ref=f5e376]
                          - cell "Message chiffré, illisible par eux" [ref=f5e377]
                          - cell "États-Unis" [ref=f5e378]
                  - paragraph [ref=f5e379]:
                    - strong [ref=f5e380]: Transferts hors du Sénégal.
                    - text: Ces envois sont nécessaires au service. Ils sont couverts par l'autorisation de la CDP. Notre base de données est dans l'Union européenne, que la CDP considère comme offrant une protection suffisante. Nous choisissons des prestataires qui s'engagent par contrat à protéger vos données.
                  - paragraph [ref=f5e381]:
                    - strong [ref=f5e382]: Les liens que vous ouvrez vous-même
                    - text: "(itinéraire Google Maps, agenda Google, partage WhatsApp) vous font quitter Event Village : ces services appliquent leurs propres règles."
                - generic [ref=f5e383]:
                  - heading "6. Combien de temps nous les gardons" [level=3] [ref=f5e384]
                  - region "Donnée" [ref=f5e386]:
                    - table [ref=f5e387]:
                      - caption [ref=f5e388]: Donnée
                      - rowgroup [ref=f5e389]:
                        - row [ref=f5e390]:
                          - columnheader "Donnée" [ref=f5e391]
                          - columnheader "Durée" [ref=f5e392]
                      - rowgroup [ref=f5e393]:
                        - row [ref=f5e394]:
                          - cell "Compte" [ref=f5e395]
                          - cell "Tant que votre compte existe" [ref=f5e396]
                        - row [ref=f5e397]:
                          - cell "Adresse, téléphone et consignes d'une commande" [ref=f5e398]
                          - cell "7 jours après la remise ; tout de suite si la commande n'est jamais transmise" [ref=f5e399]
                        - row [ref=f5e400]:
                          - cell "IP et numéro des demandes de code (anti-abus)" [ref=f5e401]
                          - cell "Environ 2 jours" [ref=f5e402]
                        - row [ref=f5e403]:
                          - cell "Tentatives de connexion" [ref=f5e404]
                          - cell "1 jour" [ref=f5e405]
                        - row [ref=f5e406]:
                          - cell "Recherches d'adresse des partenaires" [ref=f5e407]
                          - cell "30 jours" [ref=f5e408]
                        - row [ref=f5e409]:
                          - cell "Pièces d'un dossier de partenaire jamais terminé" [ref=f5e410]
                          - cell "24 heures" [ref=f5e412]
                        - row [ref=f5e413]:
                          - cell "Codes à usage unique (sous forme illisible)" [ref=f5e414]
                          - cell "24 heures" [ref=f5e415]
                        - row [ref=f5e416]:
                          - cell "Paiements, remboursements, retraits, billets, réservations, commandes (sans l'adresse)" [ref=f5e417]
                          - cell "10 ans après l'événement ou la commande" [ref=f5e418]
                        - row [ref=f5e419]:
                          - cell "Conditions acceptées (version, date, moment)" [ref=f5e420]
                          - cell "10 ans après le paiement ou l'inscription" [ref=f5e421]
                        - row [ref=f5e422]:
                          - cell "Pièces d'identité et documents d'un partenaire" [ref=f5e423]
                          - cell "Durée du partenariat, puis 1 an" [ref=f5e424]
                        - row [ref=f5e425]:
                          - cell "Téléphone et notes d'une réservation de salle ou de table" [ref=f5e426]
                          - cell "3 mois après la date" [ref=f5e427]
                        - row [ref=f5e428]:
                          - cell "Numéro du destinataire d'un transfert" [ref=f5e429]
                          - cell "12 mois après l'événement" [ref=f5e430]
                        - row [ref=f5e431]:
                          - cell "Journal du contrôle à l'entrée" [ref=f5e432]
                          - cell "12 mois après l'événement" [ref=f5e433]
                        - row [ref=f5e434]:
                          - cell "Avis reçus (cloche, file d'envoi des SMS et emails)" [ref=f5e435]
                          - cell "12 mois" [ref=f5e436]
                        - row [ref=f5e437]:
                          - cell "Signalements de contenu" [ref=f5e438]
                          - cell "12 mois après leur traitement" [ref=f5e439]
                        - row [ref=f5e440]:
                          - cell "Journal des actions sensibles" [ref=f5e441]
                          - cell "12 mois, 10 ans pour ce qui touche l'argent" [ref=f5e442]
                        - row [ref=f5e443]:
                          - cell "Inscription aux notifications du navigateur" [ref=f5e444]
                          - cell "Jusqu'à la désactivation, ou 6 mois sans usage" [ref=f5e445]
                  - paragraph [ref=f5e446]: À la fin de la durée, la donnée est effacée ou rendue anonyme.
                - generic [ref=f5e447]:
                  - heading "7. Supprimer votre compte" [level=3] [ref=f5e448]
                  - paragraph [ref=f5e449]:
                    - strong [ref=f5e450]: Depuis votre profil.
                    - text: "Dans votre profil, rubrique « Sécurité », le bouton « Supprimer mon compte » lance la suppression : nous envoyons un code par SMS au numéro de votre compte. La suppression est immédiate une fois le code confirmé ; elle est définitive et ferme vos sessions sur tous vos appareils."
                  - paragraph [ref=f5e451]:
                    - strong [ref=f5e452]: Conditions.
                    - text: "La suppression est refusée tant qu'il reste de l'argent retirable sur votre compte, tant qu'un retrait est en cours, tant que votre compte doit de l'argent à Event Village, ou tant que vous organisez un événement à venir. La fenêtre de suppression vous dit précisément quoi régler avant. Si vous avez encore des billets à venir, nous vous prévenons clairement : après la suppression, vous ne pourrez plus les utiliser depuis ce compte."
                  - paragraph [ref=f5e453]:
                    - strong [ref=f5e454]: Sans le profil.
                    - text: Vous pouvez aussi écrire au support depuis le numéro de votre compte, ou à donnees@eventvillage.sn ; nous vous envoyons alors un code par SMS pour vérifier la demande.
                  - paragraph [ref=f5e455]:
                    - strong [ref=f5e456]: Ce qui est effacé.
                    - text: Votre nom, votre numéro, votre email, votre photo, votre ville, votre code de parrainage. Votre compte ne peut plus être utilisé. Vos sessions sont fermées.
                  - paragraph [ref=f5e457]:
                    - strong [ref=f5e458]: Ce qui est gardé.
                    - text: La trace de vos paiements, billets, réservations et commandes, pour la durée imposée par la loi (partie 6), sans votre nom quand c'est possible.
                  - paragraph [ref=f5e459]:
                    - strong [ref=f5e460]: Délai.
                    - text: "Depuis le profil : immédiat après confirmation du code. Par le support : un mois au plus après votre demande."
                - generic [ref=f5e461]:
                  - heading "8. Vos droits" [level=3] [ref=f5e462]
                  - paragraph [ref=f5e463]: "La loi vous donne le droit :"
                  - list [ref=f5e464]:
                    - listitem [ref=f5e465]:
                      - text: de
                      - strong [ref=f5e466]: savoir
                      - text: quelles données nous avons sur vous et d'en recevoir une copie ;
                    - listitem [ref=f5e467]:
                      - text: de les
                      - strong [ref=f5e468]: faire corriger
                      - text: ou compléter ;
                    - listitem [ref=f5e469]:
                      - text: de
                      - strong [ref=f5e470]: vous opposer
                      - text: à leur utilisation pour un motif légitime, et
                      - strong [ref=f5e471]: sans motif
                      - text: pour toute prospection ;
                    - listitem [ref=f5e472]:
                      - text: de les
                      - strong [ref=f5e473]: faire effacer
                      - text: ", et de demander à ne plus figurer dans nos fichiers."
                  - paragraph [ref=f5e474]:
                    - strong [ref=f5e475]: Comment.
                    - text: Écrivez à donnees@eventvillage.sn ou au support, depuis le numéro de votre compte si possible. Pour vérifier que la demande vient bien de vous, nous pouvons vous envoyer un code par SMS.
                  - paragraph [ref=f5e476]:
                    - strong [ref=f5e477]: Délai.
                    - text: Nous répondons par écrit sous
                    - strong [ref=f5e478]: un mois
                    - text: . C'est gratuit.
                  - paragraph [ref=f5e479]:
                    - strong [ref=f5e480]: Corriger vous-même.
                    - text: Votre nom, votre email et votre photo se changent dans votre profil.
                  - paragraph [ref=f5e481]:
                    - strong [ref=f5e482]: Couper les avis facultatifs.
                    - text: Dans « Profil », « Notifications ». Chaque email facultatif contient aussi un lien pour se désabonner.
                  - paragraph [ref=f5e483]:
                    - strong [ref=f5e484]: Réclamer auprès de la CDP.
                    - text: "Si notre réponse ne vous satisfait pas : Commission de protection des données personnelles, www.cdp.sn."
                - generic [ref=f5e485]:
                  - heading "9. Sécurité" [level=3] [ref=f5e486]
                  - list [ref=f5e487]:
                    - listitem [ref=f5e488]: Les échanges avec l'application sont chiffrés.
                    - listitem [ref=f5e489]: Les mots de passe et les codes reçus par SMS sont gardés sous une forme illisible.
                    - listitem [ref=f5e490]: Chacun n'accède qu'à ce que son rôle lui ouvre. Les pièces des partenaires ne s'ouvrent que par un lien valable 5 minutes.
                    - listitem [ref=f5e491]: Les membres de l'équipe confirment leur identité par un code SMS sur chaque nouvel appareil.
                    - listitem [ref=f5e492]: Vous pouvez fermer toutes vos sessions avec « Se déconnecter partout ».
                  - paragraph [ref=f5e493]:
                    - strong [ref=f5e494]: Sur votre téléphone.
                    - text: L'application garde quelques données pour fonctionner sans réseau (partie 11). Elles sont effacées quand vous vous déconnectez. Sur un téléphone partagé, déconnectez-vous après usage.
                - generic [ref=f5e495]:
                  - heading "10. Les mineurs" [level=3] [ref=f5e496]
                  - paragraph [ref=f5e497]:
                    - text: Event Village est réservé aux personnes de
                    - strong [ref=f5e498]: 18 ans ou plus
                    - text: ", qui le confirment en cochant une case à l'inscription. Si nous apprenons qu'un mineur a créé un compte sans l'accord de ses parents, nous le supprimons."
                - generic [ref=f5e499]:
                  - heading "11. Cookies et stockage sur votre appareil" [level=3] [ref=f5e500]
                  - paragraph [ref=f5e501]:
                    - strong [ref=f5e502]: Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.
                    - text: Tout ce qui suit sert au fonctionnement du service. Vous pouvez l'effacer à tout moment dans les réglages de votre navigateur ; certaines fonctions ne marcheront plus, comme rester connecté ou ouvrir son billet sans réseau.
                  - heading "Cookies" [level=4] [ref=f5e503]
                  - region "Nom" [ref=f5e505]:
                    - table [ref=f5e506]:
                      - caption [ref=f5e507]: Nom
                      - rowgroup [ref=f5e508]:
                        - row [ref=f5e509]:
                          - columnheader "Nom" [ref=f5e510]
                          - columnheader "À quoi il sert" [ref=f5e511]
                          - columnheader "Durée" [ref=f5e512]
                      - rowgroup [ref=f5e513]:
                        - row [ref=f5e514]:
                          - cell [ref=f5e515]:
                            - generic [ref=f5e516]:
                              - text: Cookie de connexion (
                              - code [ref=f5e517]: sb-…
                              - text: )
                          - cell "Vous garder connecté" [ref=f5e518]
                          - cell "Jusqu'à la déconnexion, au plus 400 jours" [ref=f5e519]
                        - row [ref=f5e520]:
                          - cell [ref=f5e521]:
                            - code [ref=f5e523]: ev-theme
                          - cell "Retenir le thème clair ou sombre" [ref=f5e524]
                          - cell "1 an" [ref=f5e525]
                        - row [ref=f5e526]:
                          - cell [ref=f5e527]:
                            - code [ref=f5e529]: ev-session-close
                          - cell "Effacer vos données de l'appareil à la déconnexion" [ref=f5e530]
                          - cell "5 minutes" [ref=f5e531]
                        - row [ref=f5e532]:
                          - cell [ref=f5e533]:
                            - code [ref=f5e535]: ev_admin_device
                          - cell "Reconnaître l'appareil d'un membre de l'équipe" [ref=f5e536]
                          - cell "1 an" [ref=f5e537]
                  - heading "Mémoire de l'application sur l'appareil" [level=4] [ref=f5e538]
                  - region "Ce qui est gardé" [ref=f5e540]:
                    - table [ref=f5e541]:
                      - caption [ref=f5e542]: Ce qui est gardé
                      - rowgroup [ref=f5e543]:
                        - row [ref=f5e544]:
                          - columnheader "Ce qui est gardé" [ref=f5e545]
                          - columnheader "À quoi ça sert" [ref=f5e546]
                          - columnheader "Effacé" [ref=f5e547]
                      - rowgroup [ref=f5e548]:
                        - row [ref=f5e549]:
                          - cell "Vos billets hors ligne (codes d'entrée, numéro, catégorie, nom et date de l'événement)" [ref=f5e550]
                          - cell "Entrer sans réseau" [ref=f5e551]
                          - cell "À la déconnexion, au transfert, à l'expiration (48 heures au plus)" [ref=f5e552]
                        - row [ref=f5e553]:
                          - cell "Votre dernier opérateur et numéro de paiement" [ref=f5e554]
                          - cell "Préremplir le paiement" [ref=f5e555]
                          - cell "À la déconnexion" [ref=f5e556]
                        - row [ref=f5e557]:
                          - cell "Votre panier, vos recherches récentes, votre table choisie, vos demandes de table" [ref=f5e558]
                          - cell "Reprendre où vous en étiez" [ref=f5e559]
                          - cell "À la déconnexion, ou à la fermeture de l'onglet" [ref=f5e560]
                        - row [ref=f5e561]:
                          - cell "Le brouillon d'un événement (partenaires)" [ref=f5e562]
                          - cell "Ne pas perdre la saisie" [ref=f5e563]
                          - cell "7 jours, ou à la déconnexion" [ref=f5e564]
                        - row [ref=f5e565]:
                          - cell "Votre ville, vos choix d'affichage, le refus des notifications sur cet appareil" [ref=f5e566]
                          - cell "Retenir vos préférences" [ref=f5e567]
                          - cell "Quand vous les changez" [ref=f5e568]
                        - row [ref=f5e569]:
                          - cell "Le nombre d'essais de connexion" [ref=f5e570]
                          - cell "Bloquer les essais en série" [ref=f5e571]
                          - cell "Après le délai de blocage" [ref=f5e572]
                        - row [ref=f5e573]:
                          - cell "La mémoire du contrôle à l'entrée (contrôleurs), sans nom ni téléphone" [ref=f5e574]
                          - cell "Reprendre le contrôle sans réseau" [ref=f5e575]
                          - cell "24 heures" [ref=f5e576]
                        - row [ref=f5e577]:
                          - cell "La page « billet hors ligne » et les fichiers de l'application" [ref=f5e578]
                          - cell "Ouvrir l'application sans réseau" [ref=f5e579]
                          - cell "À la mise à jour de l'application" [ref=f5e580]
                  - heading "Ce que l'application peut vous demander" [level=4] [ref=f5e581]
                  - list [ref=f5e582]:
                    - listitem [ref=f5e583]:
                      - strong [ref=f5e584]: La position
                      - text: ": pour centrer la carte (« Autour de moi »), jamais envoyée. Pour un partenaire, « Utiliser ma position » enregistre l'adresse de son lieu."
                    - listitem [ref=f5e585]:
                      - strong [ref=f5e586]: La caméra
                      - text: ": pour scanner les billets à l'entrée. Aucune image n'est envoyée."
                    - listitem [ref=f5e587]:
                      - strong [ref=f5e588]: Les notifications
                      - text: ": seulement si vous appuyez sur « Activer les notifications »."
                  - paragraph [ref=f5e589]: Vous pouvez retirer ces autorisations dans les réglages de votre téléphone ou de votre navigateur.
                  - heading "Les cartes" [level=4] [ref=f5e590]
                  - paragraph [ref=f5e591]: Les fonds de carte viennent de Stadia Maps, qui reçoit l'adresse internet de votre appareil et la zone affichée. © Stadia Maps, © OpenMapTiles, © contributeurs OpenStreetMap.
                - generic [ref=f5e592]:
                  - heading "12. Les avis et la prospection" [level=3] [ref=f5e593]
                  - list [ref=f5e594]:
                    - listitem [ref=f5e595]:
                      - text: Les
                      - strong [ref=f5e596]: avis indispensables
                      - text: accompagnent ce que vous avez acheté ou demandé. Ils ne se coupent pas.
                    - listitem [ref=f5e597]:
                      - text: Les
                      - strong [ref=f5e598]: avis facultatifs
                      - text: se coupent à tout moment dans votre profil.
                    - listitem [ref=f5e599]:
                      - strong [ref=f5e600]: Nous n'envoyons aucune publicité par SMS, email ou notification.
                      - text: Si nous le faisons un jour, ce sera seulement avec votre accord préalable, et chaque message permettra de l'arrêter.
                - generic [ref=f5e601]:
                  - heading "13. Les changements de cette politique" [level=3] [ref=f5e602]
                  - paragraph [ref=f5e603]: La version en vigueur est datée et toujours accessible dans l'application. Pour un changement important, nous vous prévenons dans l'application avant qu'il s'applique.
            - paragraph [ref=f5e604]: Version 1.1 du 20/12/2026.
  - contentinfo [ref=f5e606]:
    - heading "Pied de page" [level=2] [ref=f5e607]
    - generic [ref=f5e608]:
      - generic [ref=f5e609]:
        - paragraph [ref=f5e610]: Event Village
        - paragraph [ref=f5e611]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f5e612]:
        - paragraph [ref=f5e613]: Sortir
        - list [ref=f5e614]:
          - listitem [ref=f5e615]:
            - link "Explorer" [ref=f5e616] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f5e617]:
            - link "Ce week-end" [ref=f5e618] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f5e619]:
            - link "Gratuits" [ref=f5e620] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f5e621]:
        - paragraph [ref=f5e622]: Réserver
        - list [ref=f5e623]:
          - listitem [ref=f5e624]:
            - link "Salles de fête" [ref=f5e625] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f5e626]:
            - link "Restaurants et tables" [ref=f5e627] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f5e628]:
        - paragraph [ref=f5e629]: Professionnels
        - list [ref=f5e630]:
          - listitem [ref=f5e631]:
            - link "Vendre mes billets" [ref=f5e632] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f5e633]:
            - link "Proposer ma salle" [ref=f5e634] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f5e635]:
        - paragraph [ref=f5e636]: Aide
        - list [ref=f5e637]:
          - listitem [ref=f5e638]:
            - link "Aide et contact" [ref=f5e639] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f5e641]:
            - link "Conditions" [ref=f5e642] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f5e643]:
            - link "Confidentialité" [ref=f5e644] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f5e645]:
            - link "Mentions légales" [ref=f5e646] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f5e647]:
      - generic [ref=f5e648]: © Event Village 2026
  - alert [ref=f5e649]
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
      |                                                                                        ^ Error: contrôles responsive de confidentialite (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
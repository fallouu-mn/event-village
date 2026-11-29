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

- Expected  -  1
+ Received  + 10

- Array []
+ Array [
+   "360 px : tableau sur téléphone (cartes attendues) : tableau « sans légende » (512 px) ; tableau « sans légende » (512 px) ; tableau « sans légende » (512 px) ; tableau « sans légende » (512 px) ; tableau « sans légende » (512 px) ; tableau « sans légende » (512 px) ; tableau « sans légende » (512 px)",
+   "360 px : valeur technique affichée : token — ex. texte : « sb-…-auth-token »",
+   "360 px : 4 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 11.9 px « sb-…-auth-token » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted) ; 11.9 px « ev-theme » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted) ; 11.9 px « ev-session-close » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted) ; 11.9 px « ev_admin_device » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted)",
+   "768 px : valeur technique affichée : token — ex. texte : « sb-…-auth-token »",
+   "768 px : 4 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 11.9 px « sb-…-auth-token » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted) ; 11.9 px « ev-theme » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted) ; 11.9 px « ev-session-close » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted) ; 11.9 px « ev_admin_device » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted)",
+   "1440 px : valeur technique affichée : token — ex. texte : « sb-…-auth-token »",
+   "1440 px : 8 cible(s) < 44 px : a « L'essentiel en 6 points » 226×31 ; a « 3. Pourquoi nous les utilisons » 226×31 ; a « 4. Qui voit vos données » 226×31 ; a « 7. Supprimer votre compte » 226×31 ; a « 8. Vos droits » 226×31 ; a « 9. Sécurité » 226×31 ; a « 10. Les mineurs » 226×31 ; a « 12. Les avis et la prospection » 226×31",
+   "1440 px : 4 texte(s) < 14 px hors exemption (mentions et légendes admises exclues) : 11.9 px « sb-…-auth-token » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted) ; 11.9 px « ev-theme » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted) ; 11.9 px « ev-session-close » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted) ; 11.9 px « ev_admin_device » (tr.border-t.border-border > td.px-3.py-2 > code.rounded.bg-muted)",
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
          - paragraph [ref=f2e43]: Event Village
          - heading "Politique de confidentialité" [level=1] [ref=f2e44]
          - paragraph [ref=f2e45]: Version 1.0 du 29/11/2026 — version en vigueur.
          - generic [ref=f2e46]:
            - link "Toutes les versions" [ref=f2e47] [cursor=pointer]:
              - /url: /confidentialite/versions
            - link "Télécharger" [ref=f2e52] [cursor=pointer]:
              - /url: /api/legal/confidentialite/1.0
        - generic [ref=f2e56]:
          - complementary "Sommaire" [ref=f2e57]:
            - generic [ref=f2e58]:
              - paragraph [ref=f2e59]: Sommaire
              - list [ref=f2e63]:
                - listitem [ref=f2e64]:
                  - link "L'essentiel en 6 points" [ref=f2e65] [cursor=pointer]:
                    - /url: "#lessentiel-en-6-points"
                - listitem [ref=f2e66]:
                  - link "1. Qui est responsable de vos données" [ref=f2e67] [cursor=pointer]:
                    - /url: "#1-qui-est-responsable-de-vos-donnees"
                - listitem [ref=f2e68]:
                  - link "2. Les données que nous recueillons" [ref=f2e69] [cursor=pointer]:
                    - /url: "#2-les-donnees-que-nous-recueillons"
                - listitem [ref=f2e70]:
                  - link "3. Pourquoi nous les utilisons" [ref=f2e71] [cursor=pointer]:
                    - /url: "#3-pourquoi-nous-les-utilisons"
                - listitem [ref=f2e72]:
                  - link "4. Qui voit vos données" [ref=f2e73] [cursor=pointer]:
                    - /url: "#4-qui-voit-vos-donnees"
                - listitem [ref=f2e74]:
                  - link "5. Nos prestataires et les pays où vont vos données" [ref=f2e75] [cursor=pointer]:
                    - /url: "#5-nos-prestataires-et-les-pays-ou-vont-vos-donnees"
                - listitem [ref=f2e76]:
                  - link "6. Combien de temps nous les gardons" [ref=f2e77] [cursor=pointer]:
                    - /url: "#6-combien-de-temps-nous-les-gardons"
                - listitem [ref=f2e78]:
                  - link "7. Supprimer votre compte" [ref=f2e79] [cursor=pointer]:
                    - /url: "#7-supprimer-votre-compte"
                - listitem [ref=f2e80]:
                  - link "8. Vos droits" [ref=f2e81] [cursor=pointer]:
                    - /url: "#8-vos-droits"
                - listitem [ref=f2e82]:
                  - link "9. Sécurité" [ref=f2e83] [cursor=pointer]:
                    - /url: "#9-securite"
                - listitem [ref=f2e84]:
                  - link "10. Les mineurs" [ref=f2e85] [cursor=pointer]:
                    - /url: "#10-les-mineurs"
                - listitem [ref=f2e86]:
                  - link "11. Cookies et stockage sur votre appareil" [ref=f2e87] [cursor=pointer]:
                    - /url: "#11-cookies-et-stockage-sur-votre-appareil"
                - listitem [ref=f2e88]:
                  - link "12. Les avis et la prospection" [ref=f2e89] [cursor=pointer]:
                    - /url: "#12-les-avis-et-la-prospection"
                - listitem [ref=f2e90]:
                  - link "13. Les changements de cette politique" [ref=f2e91] [cursor=pointer]:
                    - /url: "#13-les-changements-de-cette-politique"
          - generic [ref=f2e92]:
            - generic [ref=f2e94]:
              - generic [ref=f2e95]:
                - generic [ref=f2e96]:
                  - generic [ref=f2e97]: Chercher dans la page
                  - searchbox "Chercher dans la page" [ref=f2e98]
                - button "Imprimer" [ref=f2e99] [cursor=pointer]
              - paragraph [ref=f2e105]
            - article [ref=f2e106]:
              - generic [ref=f2e107]:
                - generic [ref=f2e108]:
                  - heading "L'essentiel en 6 points" [level=3] [ref=f2e109]
                  - list [ref=f2e110]:
                    - listitem [ref=f2e111]:
                      - strong [ref=f2e112]: Nous recueillons peu de choses
                      - text: ": votre numéro, votre nom, vos achats. L'email est facultatif. Pas de carte bancaire, pas de date de naissance."
                    - listitem [ref=f2e113]:
                      - strong [ref=f2e114]: Nous utilisons vos données pour vous servir
                      - text: ": votre compte, vos billets, vos paiements, vos remboursements, vos avis."
                      - strong [ref=f2e115]: Jamais pour de la publicité, et nous ne les vendons pas.
                    - listitem [ref=f2e116]:
                      - strong [ref=f2e117]: Le partenaire chez qui vous achetez voit ce qu'il lui faut
                      - text: "pour vous servir : votre nom à l'entrée, votre adresse pour la livraison."
                    - listitem [ref=f2e118]:
                      - strong [ref=f2e119]: Certains de nos prestataires sont hors du Sénégal
                      - text: ", dont notre base de données, dans l'Union européenne."
                    - listitem [ref=f2e120]:
                      - strong [ref=f2e121]: Vous pouvez voir, corriger ou faire effacer vos données.
                      - text: Écrivez à donnees@eventvillage.sn. Réponse sous un mois.
                    - listitem [ref=f2e122]:
                      - strong [ref=f2e123]: Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.
                      - text: Seulement ceux qui font marcher le service.
                - generic [ref=f2e124]:
                  - heading "1. Qui est responsable de vos données" [level=3] [ref=f2e125]
                  - paragraph [ref=f2e126]: "[à compléter], [à compléter], [à compléter], RCCM [à compléter], NINEA [à compléter], qui exploite Event Village."
                  - list [ref=f2e127]:
                    - listitem [ref=f2e128]: "Contact pour vos données : donnees@eventvillage.sn, [à compléter]."
                    - listitem [ref=f2e129]: Event Village a obtenu l'autorisation de la Commission de protection des données personnelles (CDP) pour ces traitements.
                  - paragraph [ref=f2e130]: Cette politique applique la loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel et son décret n° 2008-721.
                - generic [ref=f2e131]:
                  - heading "2. Les données que nous recueillons" [level=3] [ref=f2e132]
                  - heading "Quand vous créez votre compte" [level=4] [ref=f2e133]
                  - table [ref=f2e135]:
                    - rowgroup [ref=f2e136]:
                      - row [ref=f2e137]:
                        - columnheader "Donnée" [ref=f2e138]
                        - columnheader "Obligatoire ?" [ref=f2e139]
                        - columnheader "Pourquoi" [ref=f2e140]
                    - rowgroup [ref=f2e141]:
                      - row [ref=f2e142]:
                        - cell "Numéro de mobile sénégalais" [ref=f2e143]
                        - cell "Oui" [ref=f2e144]
                        - cell "Vous identifier, vous envoyer vos codes et vos billets. Il est vérifié par un code SMS." [ref=f2e145]
                      - row [ref=f2e146]:
                        - cell "Prénom et nom" [ref=f2e147]
                        - cell "Oui" [ref=f2e148]
                        - cell "Mettre votre nom sur vos billets et vérifier votre identité à l'entrée." [ref=f2e149]
                      - row [ref=f2e150]:
                        - cell "Mot de passe" [ref=f2e151]
                        - cell "Oui" [ref=f2e152]
                        - cell "Protéger votre compte. Nous ne pouvons pas le lire." [ref=f2e153]
                      - row [ref=f2e154]:
                        - cell "Confirmation d'avoir 18 ans ou plus, et acceptation des conditions" [ref=f2e155]
                        - cell "Oui" [ref=f2e156]
                        - cell "Prouver que vous avez accepté les conditions générales, dans quelle version et quand." [ref=f2e157]
                      - row [ref=f2e158]:
                        - cell "Adresse email" [ref=f2e159]
                        - cell "Non" [ref=f2e160]
                        - cell "Vous envoyer vos confirmations par email, une fois l'adresse vérifiée." [ref=f2e161]
                      - row [ref=f2e162]:
                        - cell "Code de parrainage reçu" [ref=f2e163]
                        - cell "Non" [ref=f2e164]
                        - cell "Rattacher votre compte à votre parrain." [ref=f2e165]
                      - row [ref=f2e166]:
                        - cell "Photo de profil" [ref=f2e167]
                        - cell "Non" [ref=f2e168]
                        - cell "L'afficher sur votre profil." [ref=f2e169]
                      - row [ref=f2e170]:
                        - cell "Ville" [ref=f2e171]
                        - cell "Non" [ref=f2e172]
                        - cell "Vous montrer les événements près de chez vous." [ref=f2e173]
                  - paragraph [ref=f2e174]: Si vous ne donnez pas une donnée obligatoire, vous ne pouvez pas créer de compte.
                  - heading "Quand vous achetez ou réservez" [level=4] [ref=f2e175]
                  - list [ref=f2e176]:
                    - listitem [ref=f2e177]: Vos billets, vos réservations, vos commandes et leur historique.
                    - listitem [ref=f2e178]:
                      - strong [ref=f2e179]: Le numéro Wave ou Orange Money qui paie
                      - text: et l'opérateur, le montant, la date. Ce numéro sert aussi aux remboursements.
                    - listitem [ref=f2e180]: La version des conditions générales que vous acceptez au paiement, avec la date ; pour un billet ou une table, votre accord sur l'absence de rétractation ; pour une salle, votre lecture des conditions d'annulation.
                    - listitem [ref=f2e181]: "Pour un remboursement : ce numéro, avec votre prénom et votre nom, demandés par notre prestataire de paiement."
                    - listitem [ref=f2e182]: "Pour un transfert de billet : le numéro de la personne à qui vous l'envoyez."
                    - listitem [ref=f2e183]: "Pour une commande livrée : l'adresse, le téléphone et les consignes que vous saisissez."
                    - listitem [ref=f2e184]: "Pour une salle ou une table : vos notes ou votre demande particulière."
                    - listitem [ref=f2e185]: Vos événements favoris.
                  - heading "À l'entrée d'un événement" [level=4] [ref=f2e186]
                  - paragraph [ref=f2e187]: L'heure, la porte, le résultat du contrôle, et si une pièce d'identité a été vérifiée.
                  - heading "Si vous signalez un contenu" [level=4] [ref=f2e188]
                  - paragraph [ref=f2e189]: La page signalée, le motif choisi, votre message, la date, et la suite donnée par l'équipe.
                  - heading "Si vous êtes partenaire" [level=4] [ref=f2e190]
                  - list [ref=f2e191]:
                    - listitem [ref=f2e192]: "Votre dossier : raison sociale, nom commercial, adresse, ville, activités, prénom et nom du gérant, téléphone, email, NINEA et RCCM si vous les donnez."
                    - listitem [ref=f2e193]:
                      - strong [ref=f2e194]: La pièce d'identité du gérant et un document de l'entreprise.
                      - text: Ils sont rangés dans un espace privé. Seuls vous et les membres autorisés de l'équipe Event Village peuvent les ouvrir.
                    - listitem [ref=f2e195]: La position de votre établissement, si vous la choisissez sur la carte.
                    - listitem [ref=f2e196]: L'adresse internet (IP) de l'appareil utilisé pour l'inscription.
                    - listitem [ref=f2e197]: Le numéro Wave ou Orange Money de vos retraits.
                  - heading "Si vous êtes contrôleur ou livreur" [level=4] [ref=f2e198]
                  - paragraph [ref=f2e199]: "Votre numéro et votre prénom, donnés par le partenaire qui vous invite. Votre activité : billets scannés, caisse, livraisons, appels au client."
                  - heading "Pour la sécurité du service" [level=4] [ref=f2e200]
                  - list [ref=f2e201]:
                    - listitem [ref=f2e202]:
                      - strong [ref=f2e203]: Les tentatives de connexion
                      - text: ", sous une forme qui ne permet pas de relire l'identifiant saisi."
                    - listitem [ref=f2e204]:
                      - strong [ref=f2e205]: L'adresse internet (IP) et le numéro
                      - text: utilisés pour demander un code SMS, pour limiter les abus. Effacés après environ 2 jours.
                    - listitem [ref=f2e206]:
                      - strong [ref=f2e207]: Le journal des actions sensibles
                      - text: ": changements de compte, actions de l'équipe, mouvements d'argent."
                    - listitem [ref=f2e208]:
                      - strong [ref=f2e209]: Pour les notifications du navigateur
                      - text: ": l'adresse technique d'envoi et le type de navigateur."
                    - listitem [ref=f2e210]: Notre prestataire de base de données enregistre aussi l'adresse internet et le navigateur des connexions.
                  - heading "Ce que nous ne recueillons pas" [level=4] [ref=f2e211]
                  - paragraph [ref=f2e212]:
                    - text: Pas de carte bancaire, pas de coordonnées bancaires, pas de date de naissance.
                    - strong [ref=f2e213]: Pas de suivi de votre position
                    - text: ": le bouton « Autour de moi » centre seulement la carte sur votre téléphone. Votre position n'est ni envoyée ni gardée."
                - generic [ref=f2e214]:
                  - heading "3. Pourquoi nous les utilisons" [level=3] [ref=f2e215]
                  - table [ref=f2e217]:
                    - rowgroup [ref=f2e218]:
                      - row [ref=f2e219]:
                        - columnheader "Ce que nous faisons" [ref=f2e220]
                        - columnheader "Base légale (loi n° 2008-12, art. 33)" [ref=f2e221]
                    - rowgroup [ref=f2e222]:
                      - row [ref=f2e223]:
                        - cell "Créer et gérer votre compte" [ref=f2e224]
                        - cell "Exécution du contrat" [ref=f2e225]
                      - row [ref=f2e226]:
                        - cell "Vendre vos billets, prendre vos réservations et commandes" [ref=f2e227]
                        - cell "Exécution du contrat" [ref=f2e228]
                      - row [ref=f2e229]:
                        - cell "Encaisser, rembourser, verser aux partenaires" [ref=f2e230]
                        - cell "Exécution du contrat" [ref=f2e231]
                      - row [ref=f2e232]:
                        - cell "Vous laisser entrer à un événement" [ref=f2e233]
                        - cell "Exécution du contrat" [ref=f2e234]
                      - row [ref=f2e235]:
                        - cell "Envoyer les avis indispensables (codes, confirmations, annulations, remboursements)" [ref=f2e236]
                        - cell "Exécution du contrat" [ref=f2e237]
                      - row [ref=f2e238]:
                        - cell "Envoyer les avis facultatifs (rappels, nouvelles, message après l'événement)" [ref=f2e239]
                        - cell "Votre consentement" [ref=f2e240]
                      - row [ref=f2e241]:
                        - cell "Calculer et verser les commissions de parrainage" [ref=f2e242]
                        - cell "Exécution du contrat" [ref=f2e243]
                      - row [ref=f2e244]:
                        - cell "Traiter un signalement de contenu" [ref=f2e245]
                        - cell "Obligation légale (loi n° 2008-08, art. 3)" [ref=f2e246]
                      - row [ref=f2e247]:
                        - cell "Prévenir la fraude et protéger les comptes" [ref=f2e248]
                        - cell "Exécution du contrat et obligation de sécurité" [ref=f2e249]
                      - row [ref=f2e250]:
                        - cell "Garder la trace des paiements, des contrats et des conditions acceptées" [ref=f2e251]
                        - cell "Obligation légale (loi n° 2008-08, art. 33 et 37)" [ref=f2e252]
                      - row [ref=f2e253]:
                        - cell "Répondre à une demande d'une autorité" [ref=f2e254]
                        - cell "Obligation légale" [ref=f2e255]
                  - paragraph [ref=f2e256]:
                    - text: Nous ne prenons
                    - strong [ref=f2e257]: aucune décision automatique
                    - text: qui vous affecte gravement sans intervention humaine. Une suspension de compte est décidée par une personne de l'équipe.
                - generic [ref=f2e258]:
                  - heading "4. Qui voit vos données" [level=3] [ref=f2e259]
                  - paragraph [ref=f2e260]:
                    - strong [ref=f2e261]: Vous.
                    - text: Dans votre profil, « Mes billets » et l'historique de vos paiements.
                  - paragraph [ref=f2e262]:
                    - strong [ref=f2e263]: Le partenaire chez qui vous achetez
                    - text: ", seulement ce qu'il lui faut :"
                  - table [ref=f2e265]:
                    - rowgroup [ref=f2e266]:
                      - row [ref=f2e267]:
                        - columnheader "Partenaire" [ref=f2e268]
                        - columnheader "Ce qu'il voit" [ref=f2e269]
                        - columnheader "Quand" [ref=f2e270]
                    - rowgroup [ref=f2e271]:
                      - row [ref=f2e272]:
                        - cell "Organisateur" [ref=f2e273]
                        - cell "Votre nom, votre catégorie, votre statut, votre heure d'entrée. Votre téléphone et votre email seulement pour une information urgente ou pour la sécurité et l'accueil." [ref=f2e274]
                        - cell "Pour son événement" [ref=f2e275]
                      - row [ref=f2e276]:
                        - cell "Contrôleur à l'entrée" [ref=f2e277]
                        - cell "Votre nom, le numéro, la catégorie et le prix du billet" [ref=f2e278]
                        - cell "Au scan" [ref=f2e279]
                      - row [ref=f2e280]:
                        - cell "Salle" [ref=f2e281]
                        - cell "Votre nom, votre téléphone, vos notes" [ref=f2e282]
                        - cell "Après le paiement de l'acompte" [ref=f2e283]
                      - row [ref=f2e284]:
                        - cell "Restaurant (table)" [ref=f2e285]
                        - cell "Votre prénom et l'initiale de votre nom, votre téléphone, votre demande" [ref=f2e286]
                        - cell "Pendant la réservation" [ref=f2e287]
                      - row [ref=f2e288]:
                        - cell "Restaurant (commande)" [ref=f2e289]
                        - cell "Votre adresse, votre téléphone, vos consignes, le contenu. Pas votre nom." [ref=f2e290]
                        - cell "Tant que la commande est ouverte" [ref=f2e291]
                      - row [ref=f2e292]:
                        - cell "Livreur" [ref=f2e293]
                        - cell "Votre adresse, votre téléphone, vos consignes. Pas votre nom." [ref=f2e294]
                        - cell "Pendant la livraison seulement" [ref=f2e295]
                  - paragraph [ref=f2e296]: Chaque partenaire s'engage à n'utiliser ces données que pour vous servir.
                  - paragraph [ref=f2e297]:
                    - strong [ref=f2e298]: L'équipe Event Village
                    - text: ", selon les permissions de chacun : support, contrôle des partenaires, remboursements, signalements. Chaque membre est tenu à la confidentialité. Le journal des actions sensibles n'est lisible que par le super-administrateur."
                  - paragraph [ref=f2e299]:
                    - strong [ref=f2e300]: Nos prestataires
                    - text: (partie 5), seulement pour le service qu'ils nous rendent.
                  - paragraph [ref=f2e301]:
                    - strong [ref=f2e302]: Les autorités
                    - text: ", sur demande légale."
                  - paragraph [ref=f2e303]:
                    - strong [ref=f2e304]: Nous ne vendons ni ne louons vos données.
                - generic [ref=f2e305]:
                  - heading "5. Nos prestataires et les pays où vont vos données" [level=3] [ref=f2e306]
                  - table [ref=f2e308]:
                    - rowgroup [ref=f2e309]:
                      - row [ref=f2e310]:
                        - columnheader "Prestataire" [ref=f2e311]
                        - columnheader "Ce qu'il fait" [ref=f2e312]
                        - columnheader "Données reçues" [ref=f2e313]
                        - columnheader "Pays" [ref=f2e314]
                    - rowgroup [ref=f2e315]:
                      - row [ref=f2e316]:
                        - cell "SamirPay" [ref=f2e317]
                        - cell "Paiements et versements, établissement agréé par la BCEAO" [ref=f2e318]
                        - cell "Montant, numéro payeur, opérateur, objet de l'achat ; pour un versement, prénom et nom" [ref=f2e319]
                        - cell "Sénégal" [ref=f2e320]
                      - row [ref=f2e321]:
                        - cell "Wave, Orange Money" [ref=f2e322]
                        - cell "Opérateurs de paiement" [ref=f2e323]
                        - cell "Ce que vous leur donnez en payant" [ref=f2e324]
                        - cell "Sénégal" [ref=f2e325]
                      - row [ref=f2e326]:
                        - cell "Supabase" [ref=f2e327]
                        - cell "Base de données, connexion, fichiers" [ref=f2e328]
                        - cell "Toutes les données du service" [ref=f2e329]
                        - cell "Union européenne ([à compléter])" [ref=f2e330]
                      - row [ref=f2e331]:
                        - cell "[à compléter]" [ref=f2e332]
                        - cell "Hébergement de l'application" [ref=f2e333]
                        - cell "Données qui passent par l'application" [ref=f2e334]
                        - cell "[à compléter]" [ref=f2e335]
                      - row [ref=f2e336]:
                        - cell "MTarget" [ref=f2e337]
                        - cell "Envoi des SMS" [ref=f2e338]
                        - cell "Numéro et texte du message" [ref=f2e339]
                        - cell "France" [ref=f2e340]
                      - row [ref=f2e341]:
                        - cell "Resend" [ref=f2e342]
                        - cell "Envoi des emails" [ref=f2e343]
                        - cell "Adresse email et contenu du message" [ref=f2e344]
                        - cell "États-Unis" [ref=f2e345]
                      - row [ref=f2e346]:
                        - cell "Stadia Maps" [ref=f2e347]
                        - cell "Fonds de carte" [ref=f2e348]
                        - cell "Adresse internet et zone de carte affichée" [ref=f2e349]
                        - cell "États-Unis" [ref=f2e350]
                      - row [ref=f2e351]:
                        - cell "Fondation OpenStreetMap" [ref=f2e352]
                        - cell "Recherche d'adresse pour les partenaires" [ref=f2e353]
                        - cell "Texte de l'adresse cherchée (aucune donnée de client)" [ref=f2e354]
                        - cell "Royaume-Uni" [ref=f2e355]
                      - row [ref=f2e356]:
                        - cell "Google, Mozilla, Apple" [ref=f2e357]
                        - cell "Notifications du navigateur, si vous les activez" [ref=f2e358]
                        - cell "Message chiffré, illisible par eux" [ref=f2e359]
                        - cell "États-Unis" [ref=f2e360]
                  - paragraph [ref=f2e361]:
                    - strong [ref=f2e362]: Transferts hors du Sénégal.
                    - text: Ces envois sont nécessaires au service. Ils sont couverts par l'autorisation de la CDP. Notre base de données est dans l'Union européenne, que la CDP considère comme offrant une protection suffisante. Nous choisissons des prestataires qui s'engagent par contrat à protéger vos données.
                  - paragraph [ref=f2e363]:
                    - strong [ref=f2e364]: Les liens que vous ouvrez vous-même
                    - text: "(itinéraire Google Maps, agenda Google, partage WhatsApp) vous font quitter Event Village : ces services appliquent leurs propres règles."
                - generic [ref=f2e365]:
                  - heading "6. Combien de temps nous les gardons" [level=3] [ref=f2e366]
                  - table [ref=f2e368]:
                    - rowgroup [ref=f2e369]:
                      - row [ref=f2e370]:
                        - columnheader "Donnée" [ref=f2e371]
                        - columnheader "Durée" [ref=f2e372]
                    - rowgroup [ref=f2e373]:
                      - row [ref=f2e374]:
                        - cell "Compte" [ref=f2e375]
                        - cell "Tant que votre compte existe" [ref=f2e376]
                      - row [ref=f2e377]:
                        - cell "Adresse, téléphone et consignes d'une commande" [ref=f2e378]
                        - cell "7 jours après la remise ; tout de suite si la commande n'est jamais transmise" [ref=f2e379]
                      - row [ref=f2e380]:
                        - cell "IP et numéro des demandes de code (anti-abus)" [ref=f2e381]
                        - cell "Environ 2 jours" [ref=f2e382]
                      - row [ref=f2e383]:
                        - cell "Tentatives de connexion" [ref=f2e384]
                        - cell "1 jour" [ref=f2e385]
                      - row [ref=f2e386]:
                        - cell "Recherches d'adresse des partenaires" [ref=f2e387]
                        - cell "30 jours" [ref=f2e388]
                      - row [ref=f2e389]:
                        - cell "Pièces d'un dossier de partenaire jamais terminé" [ref=f2e390]
                        - cell "24 heures" [ref=f2e391]
                      - row [ref=f2e392]:
                        - cell "Codes à usage unique (sous forme illisible)" [ref=f2e393]
                        - cell "24 heures" [ref=f2e394]
                      - row [ref=f2e395]:
                        - cell "Paiements, remboursements, retraits, billets, réservations, commandes (sans l'adresse)" [ref=f2e396]
                        - cell "10 ans après l'événement ou la commande" [ref=f2e397]
                      - row [ref=f2e398]:
                        - cell "Conditions acceptées (version, date, moment)" [ref=f2e399]
                        - cell "10 ans après le paiement ou l'inscription" [ref=f2e400]
                      - row [ref=f2e401]:
                        - cell "Pièces d'identité et documents d'un partenaire" [ref=f2e402]
                        - cell "Durée du partenariat, puis 1 an" [ref=f2e403]
                      - row [ref=f2e404]:
                        - cell "Téléphone et notes d'une réservation de salle ou de table" [ref=f2e405]
                        - cell "3 mois après la date" [ref=f2e406]
                      - row [ref=f2e407]:
                        - cell "Numéro du destinataire d'un transfert" [ref=f2e408]
                        - cell "12 mois après l'événement" [ref=f2e409]
                      - row [ref=f2e410]:
                        - cell "Journal du contrôle à l'entrée" [ref=f2e411]
                        - cell "12 mois après l'événement" [ref=f2e412]
                      - row [ref=f2e413]:
                        - cell "Avis reçus (cloche, file d'envoi des SMS et emails)" [ref=f2e414]
                        - cell "12 mois" [ref=f2e415]
                      - row [ref=f2e416]:
                        - cell "Signalements de contenu" [ref=f2e417]
                        - cell "12 mois après leur traitement" [ref=f2e418]
                      - row [ref=f2e419]:
                        - cell "Journal des actions sensibles" [ref=f2e420]
                        - cell "12 mois, 10 ans pour ce qui touche l'argent" [ref=f2e421]
                      - row [ref=f2e422]:
                        - cell "Inscription aux notifications du navigateur" [ref=f2e423]
                        - cell "Jusqu'à la désactivation, ou 6 mois sans usage" [ref=f2e424]
                  - paragraph [ref=f2e425]: À la fin de la durée, la donnée est effacée ou rendue anonyme.
                - generic [ref=f2e426]:
                  - heading "7. Supprimer votre compte" [level=3] [ref=f2e427]
                  - paragraph [ref=f2e428]:
                    - strong [ref=f2e429]: Comment.
                    - text: Écrivez au support depuis le numéro de votre compte, ou à donnees@eventvillage.sn.
                  - paragraph [ref=f2e430]:
                    - strong [ref=f2e431]: Ce qui est effacé.
                    - text: Votre nom, votre numéro, votre email, votre photo, votre ville, votre code de parrainage. Votre compte ne peut plus être utilisé. Vos sessions sont fermées.
                  - paragraph [ref=f2e432]:
                    - strong [ref=f2e433]: Ce qui est gardé.
                    - text: La trace de vos paiements, billets, réservations et commandes, pour la durée imposée par la loi (partie 6), sans votre nom quand c'est possible.
                  - paragraph [ref=f2e434]:
                    - strong [ref=f2e435]: Délai.
                    - text: Un mois au plus après votre demande.
                - generic [ref=f2e436]:
                  - heading "8. Vos droits" [level=3] [ref=f2e437]
                  - paragraph [ref=f2e438]: "La loi vous donne le droit :"
                  - list [ref=f2e439]:
                    - listitem [ref=f2e440]:
                      - text: de
                      - strong [ref=f2e441]: savoir
                      - text: quelles données nous avons sur vous et d'en recevoir une copie ;
                    - listitem [ref=f2e442]:
                      - text: de les
                      - strong [ref=f2e443]: faire corriger
                      - text: ou compléter ;
                    - listitem [ref=f2e444]:
                      - text: de
                      - strong [ref=f2e445]: vous opposer
                      - text: à leur utilisation pour un motif légitime, et
                      - strong [ref=f2e446]: sans motif
                      - text: pour toute prospection ;
                    - listitem [ref=f2e447]:
                      - text: de les
                      - strong [ref=f2e448]: faire effacer
                      - text: ", et de demander à ne plus figurer dans nos fichiers."
                  - paragraph [ref=f2e449]:
                    - strong [ref=f2e450]: Comment.
                    - text: Écrivez à donnees@eventvillage.sn ou au support, depuis le numéro de votre compte si possible. Pour vérifier que la demande vient bien de vous, nous pouvons vous envoyer un code par SMS.
                  - paragraph [ref=f2e451]:
                    - strong [ref=f2e452]: Délai.
                    - text: Nous répondons par écrit sous
                    - strong [ref=f2e453]: un mois
                    - text: . C'est gratuit.
                  - paragraph [ref=f2e454]:
                    - strong [ref=f2e455]: Corriger vous-même.
                    - text: Votre nom, votre email et votre photo se changent dans votre profil.
                  - paragraph [ref=f2e456]:
                    - strong [ref=f2e457]: Couper les avis facultatifs.
                    - text: Dans « Profil », « Notifications ». Chaque email facultatif contient aussi un lien pour se désabonner.
                  - paragraph [ref=f2e458]:
                    - strong [ref=f2e459]: Réclamer auprès de la CDP.
                    - text: "Si notre réponse ne vous satisfait pas : Commission de protection des données personnelles, www.cdp.sn."
                - generic [ref=f2e460]:
                  - heading "9. Sécurité" [level=3] [ref=f2e461]
                  - list [ref=f2e462]:
                    - listitem [ref=f2e463]: Les échanges avec l'application sont chiffrés.
                    - listitem [ref=f2e464]: Les mots de passe et les codes reçus par SMS sont gardés sous une forme illisible.
                    - listitem [ref=f2e465]: Chacun n'accède qu'à ce que son rôle lui ouvre. Les pièces des partenaires ne s'ouvrent que par un lien valable 5 minutes.
                    - listitem [ref=f2e466]: Les membres de l'équipe confirment leur identité par un code SMS sur chaque nouvel appareil.
                    - listitem [ref=f2e467]: Vous pouvez fermer toutes vos sessions avec « Se déconnecter partout ».
                  - paragraph [ref=f2e468]:
                    - strong [ref=f2e469]: Sur votre téléphone.
                    - text: L'application garde quelques données pour fonctionner sans réseau (partie 11). Elles sont effacées quand vous vous déconnectez. Sur un téléphone partagé, déconnectez-vous après usage.
                - generic [ref=f2e470]:
                  - heading "10. Les mineurs" [level=3] [ref=f2e471]
                  - paragraph [ref=f2e472]:
                    - text: Event Village est réservé aux personnes de
                    - strong [ref=f2e473]: 18 ans ou plus
                    - text: ", qui le confirment en cochant une case à l'inscription. Si nous apprenons qu'un mineur a créé un compte sans l'accord de ses parents, nous le supprimons."
                - generic [ref=f2e474]:
                  - heading "11. Cookies et stockage sur votre appareil" [level=3] [ref=f2e475]
                  - paragraph [ref=f2e476]:
                    - strong [ref=f2e477]: Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.
                    - text: Tout ce qui suit sert au fonctionnement du service. Vous pouvez l'effacer à tout moment dans les réglages de votre navigateur ; certaines fonctions ne marcheront plus, comme rester connecté ou ouvrir son billet sans réseau.
                  - heading "Cookies" [level=4] [ref=f2e478]
                  - table [ref=f2e480]:
                    - rowgroup [ref=f2e481]:
                      - row [ref=f2e482]:
                        - columnheader "Nom" [ref=f2e483]
                        - columnheader "À quoi il sert" [ref=f2e484]
                        - columnheader "Durée" [ref=f2e485]
                    - rowgroup [ref=f2e486]:
                      - row [ref=f2e487]:
                        - cell [ref=f2e488]:
                          - code [ref=f2e489]: sb-…-auth-token
                        - cell "Vous garder connecté" [ref=f2e490]
                        - cell "Jusqu'à la déconnexion, au plus 400 jours" [ref=f2e491]
                      - row [ref=f2e492]:
                        - cell [ref=f2e493]:
                          - code [ref=f2e494]: ev-theme
                        - cell "Retenir le thème clair ou sombre" [ref=f2e495]
                        - cell "1 an" [ref=f2e496]
                      - row [ref=f2e497]:
                        - cell [ref=f2e498]:
                          - code [ref=f2e499]: ev-session-close
                        - cell "Effacer vos données de l'appareil à la déconnexion" [ref=f2e500]
                        - cell "5 minutes" [ref=f2e501]
                      - row [ref=f2e502]:
                        - cell [ref=f2e503]:
                          - code [ref=f2e504]: ev_admin_device
                        - cell "Reconnaître l'appareil d'un membre de l'équipe" [ref=f2e505]
                        - cell "1 an" [ref=f2e506]
                  - heading "Mémoire de l'application sur l'appareil" [level=4] [ref=f2e507]
                  - table [ref=f2e509]:
                    - rowgroup [ref=f2e510]:
                      - row [ref=f2e511]:
                        - columnheader "Ce qui est gardé" [ref=f2e512]
                        - columnheader "À quoi ça sert" [ref=f2e513]
                        - columnheader "Effacé" [ref=f2e514]
                    - rowgroup [ref=f2e515]:
                      - row [ref=f2e516]:
                        - cell "Vos billets hors ligne (codes d'entrée, numéro, catégorie, nom et date de l'événement)" [ref=f2e517]
                        - cell "Entrer sans réseau" [ref=f2e518]
                        - cell "À la déconnexion, au transfert, à l'expiration (48 heures au plus)" [ref=f2e519]
                      - row [ref=f2e520]:
                        - cell "Votre dernier opérateur et numéro de paiement" [ref=f2e521]
                        - cell "Préremplir le paiement" [ref=f2e522]
                        - cell "À la déconnexion" [ref=f2e523]
                      - row [ref=f2e524]:
                        - cell "Votre panier, vos recherches récentes, votre table choisie, vos demandes de table" [ref=f2e525]
                        - cell "Reprendre où vous en étiez" [ref=f2e526]
                        - cell "À la déconnexion, ou à la fermeture de l'onglet" [ref=f2e527]
                      - row [ref=f2e528]:
                        - cell "Le brouillon d'un événement (partenaires)" [ref=f2e529]
                        - cell "Ne pas perdre la saisie" [ref=f2e530]
                        - cell "7 jours, ou à la déconnexion" [ref=f2e531]
                      - row [ref=f2e532]:
                        - cell "Votre ville, vos choix d'affichage, le refus des notifications sur cet appareil" [ref=f2e533]
                        - cell "Retenir vos préférences" [ref=f2e534]
                        - cell "Quand vous les changez" [ref=f2e535]
                      - row [ref=f2e536]:
                        - cell "Le nombre d'essais de connexion" [ref=f2e537]
                        - cell "Bloquer les essais en série" [ref=f2e538]
                        - cell "Après le délai de blocage" [ref=f2e539]
                      - row [ref=f2e540]:
                        - cell "La mémoire du contrôle à l'entrée (contrôleurs), sans nom ni téléphone" [ref=f2e541]
                        - cell "Reprendre le contrôle sans réseau" [ref=f2e542]
                        - cell "24 heures" [ref=f2e543]
                      - row [ref=f2e544]:
                        - cell "La page « billet hors ligne » et les fichiers de l'application" [ref=f2e545]
                        - cell "Ouvrir l'application sans réseau" [ref=f2e546]
                        - cell "À la mise à jour de l'application" [ref=f2e547]
                  - heading "Ce que l'application peut vous demander" [level=4] [ref=f2e548]
                  - list [ref=f2e549]:
                    - listitem [ref=f2e550]:
                      - strong [ref=f2e551]: La position
                      - text: ": pour centrer la carte (« Autour de moi »), jamais envoyée. Pour un partenaire, « Utiliser ma position » enregistre l'adresse de son lieu."
                    - listitem [ref=f2e552]:
                      - strong [ref=f2e553]: La caméra
                      - text: ": pour scanner les billets à l'entrée. Aucune image n'est envoyée."
                    - listitem [ref=f2e554]:
                      - strong [ref=f2e555]: Les notifications
                      - text: ": seulement si vous appuyez sur « Activer les notifications »."
                  - paragraph [ref=f2e556]: Vous pouvez retirer ces autorisations dans les réglages de votre téléphone ou de votre navigateur.
                  - heading "Les cartes" [level=4] [ref=f2e557]
                  - paragraph [ref=f2e558]: Les fonds de carte viennent de Stadia Maps, qui reçoit l'adresse internet de votre appareil et la zone affichée. © Stadia Maps, © OpenMapTiles, © contributeurs OpenStreetMap.
                - generic [ref=f2e559]:
                  - heading "12. Les avis et la prospection" [level=3] [ref=f2e560]
                  - list [ref=f2e561]:
                    - listitem [ref=f2e562]:
                      - text: Les
                      - strong [ref=f2e563]: avis indispensables
                      - text: accompagnent ce que vous avez acheté ou demandé. Ils ne se coupent pas.
                    - listitem [ref=f2e564]:
                      - text: Les
                      - strong [ref=f2e565]: avis facultatifs
                      - text: se coupent à tout moment dans votre profil.
                    - listitem [ref=f2e566]:
                      - strong [ref=f2e567]: Nous n'envoyons aucune publicité par SMS, email ou notification.
                      - text: Si nous le faisons un jour, ce sera seulement avec votre accord préalable, et chaque message permettra de l'arrêter.
                - generic [ref=f2e568]:
                  - heading "13. Les changements de cette politique" [level=3] [ref=f2e569]
                  - paragraph [ref=f2e570]: La version en vigueur est datée et toujours accessible dans l'application. Pour un changement important, nous vous prévenons dans l'application avant qu'il s'applique.
            - paragraph [ref=f2e571]: Version 1.0 du 29/11/2026.
      - generic [ref=f2e572]:
        - heading "Pied de page" [level=2] [ref=f2e573]
        - generic [ref=f2e574]:
          - navigation "Sortir" [ref=f2e575]:
            - paragraph [ref=f2e576]: Sortir
            - list [ref=f2e577]:
              - listitem [ref=f2e578]:
                - link "Explorer les événements" [ref=f2e579] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f2e580]:
                - link "Aujourd’hui" [ref=f2e581] [cursor=pointer]:
                  - /url: /explore?quand=aujourdhui
              - listitem [ref=f2e582]:
                - link "Ce week-end" [ref=f2e583] [cursor=pointer]:
                  - /url: /explore?quand=weekend
              - listitem [ref=f2e584]:
                - link "Événements gratuits" [ref=f2e585] [cursor=pointer]:
                  - /url: /explore?gratuit=1
          - navigation "Services" [ref=f2e586]:
            - paragraph [ref=f2e587]: Services
            - list [ref=f2e588]:
              - listitem [ref=f2e589]:
                - link "Billetterie" [ref=f2e590] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f2e591]:
                - link "Salles de fête" [ref=f2e592] [cursor=pointer]:
                  - /url: /halls
              - listitem [ref=f2e593]:
                - link "Restaurants et tables" [ref=f2e594] [cursor=pointer]:
                  - /url: /tables
          - navigation "Mon compte" [ref=f2e595]:
            - paragraph [ref=f2e596]: Mon compte
            - list [ref=f2e597]:
              - listitem [ref=f2e598]:
                - link "Mes billets" [ref=f2e599] [cursor=pointer]:
                  - /url: /tickets
              - listitem [ref=f2e600]:
                - link "Mes commandes" [ref=f2e601] [cursor=pointer]:
                  - /url: /orders
              - listitem [ref=f2e602]:
                - link "Notifications" [ref=f2e603] [cursor=pointer]:
                  - /url: /notifications
              - listitem [ref=f2e604]:
                - link "Mon profil" [ref=f2e605] [cursor=pointer]:
                  - /url: /profile
          - navigation "Event Village" [ref=f2e606]:
            - paragraph [ref=f2e607]: Event Village
            - list [ref=f2e608]:
              - listitem [ref=f2e609]:
                - link "Aide et contact" [ref=f2e610] [cursor=pointer]:
                  - /url: /aide
              - listitem [ref=f2e611]:
                - link "Conditions générales" [ref=f2e612] [cursor=pointer]:
                  - /url: /conditions
              - listitem [ref=f2e613]:
                - link "Confidentialité" [ref=f2e614] [cursor=pointer]:
                  - /url: /confidentialite
              - listitem [ref=f2e615]:
                - link "Mentions légales" [ref=f2e616] [cursor=pointer]:
                  - /url: /mentions-legales
              - listitem [ref=f2e617]:
                - link "Vendre mes billets" [ref=f2e618] [cursor=pointer]:
                  - /url: /partner/register
        - paragraph [ref=f2e619]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=f2e620]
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
      |                                                                                        ^ Error: contrôles responsive de confidentialite (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> clair · anonyme >> conditions — Conditions générales
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de conditions (clair)

expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 8

- Array []
+ Array [
+   "320 px : tableau sur téléphone (cartes attendues) : tableau « sans légende » (512 px) ; tableau « sans légende » (512 px) ; tableau « sans légende » (512 px)",
+   "360 px : tableau sur téléphone (cartes attendues) : tableau « sans légende » (512 px) ; tableau « sans légende » (512 px) ; tableau « sans légende » (512 px)",
+   "390 px : tableau sur téléphone (cartes attendues) : tableau « sans légende » (512 px) ; tableau « sans légende » (512 px) ; tableau « sans légende » (512 px)",
+   "erreur d'hydratation sur conditions à 390 px : exception sur /conditions : Error: Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "1024 px : 30 cible(s) < 44 px : a « L'essentiel en 6 points » 226×31 ; a « Partie 1. Pour tout le monde » 238×31 ; a « 1.1 Qui nous sommes » 226×31 ; a « 1.3 Ce que fait Event Village » 226×31 ; a « 1.4 Les services proposés » 226×31 ; a « 1.5 Votre compte » 226×31 ; a « 1.6 Payer » 226×31 ; a « 1.10 Les règles de conduite » 226×31",
+   "1440 px : 30 cible(s) < 44 px : a « L'essentiel en 6 points » 226×31 ; a « Partie 1. Pour tout le monde » 238×31 ; a « 1.1 Qui nous sommes » 226×31 ; a « 1.3 Ce que fait Event Village » 226×31 ; a « 1.4 Les services proposés » 226×31 ; a « 1.5 Votre compte » 226×31 ; a « 1.6 Payer » 226×31 ; a « 1.10 Les règles de conduite » 226×31",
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
          - paragraph [ref=f5e43]: Event Village
          - heading "Conditions générales d’utilisation et de vente" [level=1] [ref=f5e44]
          - paragraph [ref=f5e45]: Version 1.0 du 29/11/2026 — version en vigueur.
          - generic [ref=f5e46]:
            - link "Toutes les versions" [ref=f5e47] [cursor=pointer]:
              - /url: /conditions/versions
            - link "Télécharger" [ref=f5e52] [cursor=pointer]:
              - /url: /api/legal/conditions-generales/1.0
        - generic [ref=f5e56]:
          - complementary "Sommaire" [ref=f5e57]:
            - generic [ref=f5e58]:
              - paragraph [ref=f5e59]: Sommaire
              - list [ref=f5e63]:
                - listitem [ref=f5e64]:
                  - link "L'essentiel en 6 points" [ref=f5e65] [cursor=pointer]:
                    - /url: "#lessentiel-en-6-points"
                - listitem [ref=f5e66]:
                  - link "Partie 1. Pour tout le monde" [ref=f5e67] [cursor=pointer]:
                    - /url: "#partie-1-pour-tout-le-monde"
                - listitem [ref=f5e68]:
                  - link "1.1 Qui nous sommes" [ref=f5e69] [cursor=pointer]:
                    - /url: "#1-1-qui-nous-sommes"
                - listitem [ref=f5e70]:
                  - link "1.2 À quoi servent ces conditions" [ref=f5e71] [cursor=pointer]:
                    - /url: "#1-2-a-quoi-servent-ces-conditions"
                - listitem [ref=f5e72]:
                  - link "1.3 Ce que fait Event Village" [ref=f5e73] [cursor=pointer]:
                    - /url: "#1-3-ce-que-fait-event-village"
                - listitem [ref=f5e74]:
                  - link "1.4 Les services proposés" [ref=f5e75] [cursor=pointer]:
                    - /url: "#1-4-les-services-proposes"
                - listitem [ref=f5e76]:
                  - link "1.5 Votre compte" [ref=f5e77] [cursor=pointer]:
                    - /url: "#1-5-votre-compte"
                - listitem [ref=f5e78]:
                  - link "1.6 Payer" [ref=f5e79] [cursor=pointer]:
                    - /url: "#1-6-payer"
                - listitem [ref=f5e80]:
                  - 'link "1.7 Les remboursements : règles communes" [ref=f5e81] [cursor=pointer]':
                    - /url: "#1-7-les-remboursements-regles-communes"
                - listitem [ref=f5e82]:
                  - link "1.8 Les montants qui peuvent changer" [ref=f5e83] [cursor=pointer]:
                    - /url: "#1-8-les-montants-qui-peuvent-changer"
                - listitem [ref=f5e84]:
                  - link "1.9 Les messages que nous envoyons" [ref=f5e85] [cursor=pointer]:
                    - /url: "#1-9-les-messages-que-nous-envoyons"
                - listitem [ref=f5e86]:
                  - link "1.10 Les règles de conduite" [ref=f5e87] [cursor=pointer]:
                    - /url: "#1-10-les-regles-de-conduite"
                - listitem [ref=f5e88]:
                  - link "1.11 Notre responsabilité" [ref=f5e89] [cursor=pointer]:
                    - /url: "#1-11-notre-responsabilite"
                - listitem [ref=f5e90]:
                  - link "1.12 Les changements de ces conditions" [ref=f5e91] [cursor=pointer]:
                    - /url: "#1-12-les-changements-de-ces-conditions"
                - listitem [ref=f5e92]:
                  - link "1.13 Réclamations et litiges" [ref=f5e93] [cursor=pointer]:
                    - /url: "#1-13-reclamations-et-litiges"
                - listitem [ref=f5e94]:
                  - link "Partie 2. Pour les clients" [ref=f5e95] [cursor=pointer]:
                    - /url: "#partie-2-pour-les-clients"
                - listitem [ref=f5e96]:
                  - link "2.1 Les billets" [ref=f5e97] [cursor=pointer]:
                    - /url: "#2-1-les-billets"
                - listitem [ref=f5e98]:
                  - link "2.2 Les tables d'un événement" [ref=f5e99] [cursor=pointer]:
                    - /url: "#2-2-les-tables-dun-evenement"
                - listitem [ref=f5e100]:
                  - link "2.3 Les salles de fête" [ref=f5e101] [cursor=pointer]:
                    - /url: "#2-3-les-salles-de-fete"
                - listitem [ref=f5e102]:
                  - link "2.4 Les tables de restaurant" [ref=f5e103] [cursor=pointer]:
                    - /url: "#2-4-les-tables-de-restaurant"
                - listitem [ref=f5e104]:
                  - link "2.5 Les commandes de repas" [ref=f5e105] [cursor=pointer]:
                    - /url: "#2-5-les-commandes-de-repas"
                - listitem [ref=f5e106]:
                  - link "Partie 3. Pour les partenaires et leurs équipes" [ref=f5e107] [cursor=pointer]:
                    - /url: "#partie-3-pour-les-partenaires-et-leurs-equipes"
                - listitem [ref=f5e108]:
                  - link "3.1 Devenir partenaire" [ref=f5e109] [cursor=pointer]:
                    - /url: "#3-1-devenir-partenaire"
                - listitem [ref=f5e110]:
                  - link "3.2 Organisateurs d'événements" [ref=f5e111] [cursor=pointer]:
                    - /url: "#3-2-organisateurs-devenements"
                - listitem [ref=f5e112]:
                  - link "3.3 Salles de fête" [ref=f5e113] [cursor=pointer]:
                    - /url: "#3-3-salles-de-fete"
                - listitem [ref=f5e114]:
                  - link "3.4 Restaurants" [ref=f5e115] [cursor=pointer]:
                    - /url: "#3-4-restaurants"
                - listitem [ref=f5e116]:
                  - link "3.5 Livreurs" [ref=f5e117] [cursor=pointer]:
                    - /url: "#3-5-livreurs"
                - listitem [ref=f5e118]:
                  - link "3.6 L'argent des partenaires" [ref=f5e119] [cursor=pointer]:
                    - /url: "#3-6-largent-des-partenaires"
                - listitem [ref=f5e120]:
                  - link "3.7 Contrôleurs" [ref=f5e121] [cursor=pointer]:
                    - /url: "#3-7-controleurs"
                - listitem [ref=f5e122]:
                  - link "Partie 4. Le parrainage" [ref=f5e123] [cursor=pointer]:
                    - /url: "#partie-4-le-parrainage"
                - listitem [ref=f5e124]:
                  - link "4.1 Le principe" [ref=f5e125] [cursor=pointer]:
                    - /url: "#4-1-le-principe"
                - listitem [ref=f5e126]:
                  - link "4.2 Combien" [ref=f5e127] [cursor=pointer]:
                    - /url: "#4-2-combien"
                - listitem [ref=f5e128]:
                  - link "4.3 Quand vous pouvez la retirer" [ref=f5e129] [cursor=pointer]:
                    - /url: "#4-3-quand-vous-pouvez-la-retirer"
                - listitem [ref=f5e130]:
                  - link "4.4 Pas de commission" [ref=f5e131] [cursor=pointer]:
                    - /url: "#4-4-pas-de-commission"
                - listitem [ref=f5e132]:
                  - link "4.5 Remboursement et fraude" [ref=f5e133] [cursor=pointer]:
                    - /url: "#4-5-remboursement-et-fraude"
                - listitem [ref=f5e134]:
                  - link "Partie 5. L'essai gratuit, les abonnements et la mise en avant" [ref=f5e135] [cursor=pointer]:
                    - /url: "#partie-5-lessai-gratuit-les-abonnements-et-la-mise-en-avant"
                - listitem [ref=f5e136]:
                  - link "5.1 L'essai gratuit" [ref=f5e137] [cursor=pointer]:
                    - /url: "#5-1-lessai-gratuit"
                - listitem [ref=f5e138]:
                  - link "5.2 Les abonnements" [ref=f5e139] [cursor=pointer]:
                    - /url: "#5-2-les-abonnements"
                - listitem [ref=f5e140]:
                  - link "5.3 La mise en avant" [ref=f5e141] [cursor=pointer]:
                    - /url: "#5-3-la-mise-en-avant"
          - generic [ref=f5e142]:
            - generic [ref=f5e144]:
              - generic [ref=f5e145]:
                - generic [ref=f5e146]:
                  - generic [ref=f5e147]: Chercher dans la page
                  - searchbox "Chercher dans la page" [ref=f5e148]
                - button "Imprimer" [ref=f5e149] [cursor=pointer]
              - paragraph [ref=f5e155]
            - article [ref=f5e156]:
              - generic [ref=f5e157]:
                - generic [ref=f5e158]:
                  - heading "L'essentiel en 6 points" [level=3] [ref=f5e159]
                  - list [ref=f5e160]:
                    - listitem [ref=f5e161]:
                      - strong [ref=f5e162]: Event Village met en relation
                      - text: "des clients et des partenaires : organisateurs d'événements, salles, restaurants. Le partenaire fournit l'événement, la salle ou le repas. Event Village encaisse le paiement et le reverse au partenaire."
                    - listitem [ref=f5e163]:
                      - strong [ref=f5e164]: Vous payez avec Wave ou Orange Money.
                      - text: Le prix total, frais de service compris, est affiché avant de payer.
                    - listitem [ref=f5e165]:
                      - strong [ref=f5e166]: Un billet n'est pas remboursé si vous ne venez pas.
                      - text: Il est remboursé automatiquement si l'événement est annulé, et à votre demande s'il est reporté de plus de 24 heures ou déplacé dans une autre ville.
                    - listitem [ref=f5e167]:
                      - strong [ref=f5e168]: L'argent rendu revient toujours sur le compte Wave ou Orange Money qui a payé
                      - text: ", au plus tard 15 jours après la décision de rembourser."
                    - listitem [ref=f5e169]:
                      - strong [ref=f5e170]: Votre billet est dans l'application.
                      - text: Son QR code change toutes les 20 secondes. Une capture d'écran ne suffit pas pour entrer.
                    - listitem [ref=f5e171]:
                      - strong [ref=f5e172]: Une question, un problème ?
                      - text: "Écrivez au support : [à compléter], [à compléter]."
                - heading "Partie 1. Pour tout le monde" [level=2] [ref=f5e174]
                - generic [ref=f5e175]:
                  - heading "1.1 Qui nous sommes" [level=3] [ref=f5e176]
                  - paragraph [ref=f5e177]: Event Village est un service de [à compléter], [à compléter], au capital de [à compléter] F CFA.
                  - list [ref=f5e178]:
                    - listitem [ref=f5e179]: "Siège : [à compléter]."
                    - listitem [ref=f5e180]: "RCCM : [à compléter]. NINEA : [à compléter]."
                    - listitem [ref=f5e181]: "Représentant légal : [à compléter]."
                    - listitem [ref=f5e182]: "Contact : [à compléter], [à compléter]."
                  - paragraph [ref=f5e183]:
                    - text: Les autres informations légales sont dans les
                    - strong [ref=f5e184]: Mentions légales
                    - text: .
                - generic [ref=f5e185]:
                  - heading "1.2 À quoi servent ces conditions" [level=3] [ref=f5e186]
                  - paragraph [ref=f5e187]: Elles fixent les règles entre vous et Event Village quand vous utilisez l'application ou le site.
                  - list [ref=f5e188]:
                    - listitem [ref=f5e189]:
                      - text: La
                      - strong [ref=f5e190]: partie 1
                      - text: vaut pour tout le monde.
                    - listitem [ref=f5e191]:
                      - text: La
                      - strong [ref=f5e192]: partie 2
                      - text: vaut pour les clients.
                    - listitem [ref=f5e193]:
                      - text: La
                      - strong [ref=f5e194]: partie 3
                      - text: vaut pour les partenaires et leurs équipes.
                    - listitem [ref=f5e195]:
                      - text: Les
                      - strong [ref=f5e196]: parties 4 et 5
                      - text: valent pour ceux qui parrainent, et pour les partenaires qui prennent un essai ou une offre.
                  - paragraph [ref=f5e197]: La politique de confidentialité explique ce que nous faisons de vos données. Elle fait partie de ces conditions.
                  - paragraph [ref=f5e198]:
                    - strong [ref=f5e199]: Vous acceptez ces conditions
                    - text: "en créant votre compte. Quand une nouvelle version paraît, nous vous demandons de l'accepter avant votre paiement suivant. Nous gardons la version acceptée, sa date, et le moment où vous l'avez acceptée : inscription ou paiement."
                - generic [ref=f5e200]:
                  - heading "1.3 Ce que fait Event Village" [level=3] [ref=f5e201]
                  - paragraph [ref=f5e202]:
                    - text: Event Village est une plateforme.
                    - strong [ref=f5e203]: Nous ne sommes ni l'organisateur des événements, ni le propriétaire des salles, ni le restaurant.
                    - text: "Nous :"
                  - list [ref=f5e204]:
                    - listitem [ref=f5e205]: publions les offres des partenaires ;
                    - listitem [ref=f5e206]: prenons vos commandes et vos réservations ;
                    - listitem [ref=f5e207]: encaissons votre paiement par notre prestataire de paiement, puis reversons sa part au partenaire ;
                    - listitem [ref=f5e208]: vous envoyons vos billets, vos confirmations et vos avis ;
                    - listitem [ref=f5e209]: organisons les remboursements prévus par ces conditions.
                  - paragraph [ref=f5e210]:
                    - text: Nous vendons les billets et prenons les réservations
                    - strong [ref=f5e211]: au nom et pour le compte du partenaire
                    - text: ". Le partenaire est responsable de ce qu'il fournit : l'événement, la salle, le repas."
                  - paragraph [ref=f5e212]:
                    - text: Nous vendons
                    - strong [ref=f5e213]: en notre nom
                    - text: nos frais de service, nos abonnements et nos mises en avant.
                  - paragraph [ref=f5e214]: "Avant de payer, et sur votre reçu, vous voyez qui vend : le nom du partenaire et, s'ils sont connus, sa raison sociale et son NINEA."
                - generic [ref=f5e215]:
                  - heading "1.4 Les services proposés" [level=3] [ref=f5e216]
                  - paragraph [ref=f5e217]: "Event Village propose :"
                  - list [ref=f5e218]:
                    - listitem [ref=f5e219]:
                      - text: des
                      - strong [ref=f5e220]: billets
                      - text: d'événements ;
                    - listitem [ref=f5e221]:
                      - text: des
                      - strong [ref=f5e222]: tables d'un événement
                      - text: ;
                    - listitem [ref=f5e223]:
                      - text: des
                      - strong [ref=f5e224]: salles de fête
                      - text: ;
                    - listitem [ref=f5e225]:
                      - text: des
                      - strong [ref=f5e226]: tables de restaurant
                      - text: ;
                    - listitem [ref=f5e227]:
                      - text: des
                      - strong [ref=f5e228]: commandes de repas
                      - text: .
                  - paragraph [ref=f5e229]: Un service peut être momentanément indisponible. Il n'apparaît alors pas dans l'application.
                - generic [ref=f5e230]:
                  - heading "1.5 Votre compte" [level=3] [ref=f5e231]
                  - paragraph [ref=f5e232]:
                    - strong [ref=f5e233]: Qui peut ouvrir un compte.
                    - text: Toute personne de
                    - strong [ref=f5e234]: 18 ans ou plus
                    - text: . Vous le confirmez en cochant une case à l'inscription. Un mineur passe par un parent ou un tuteur.
                  - paragraph [ref=f5e235]:
                    - strong [ref=f5e236]: Ce qu'il faut pour l'ouvrir.
                  - list [ref=f5e237]:
                    - listitem [ref=f5e238]: Un numéro de mobile sénégalais. Nous le vérifions par un code envoyé par SMS, valable 10 minutes.
                    - listitem [ref=f5e239]: Votre prénom, votre nom et un mot de passe.
                    - listitem [ref=f5e240]: Une adresse email, si vous le souhaitez. Elle ne reçoit des messages qu'après sa vérification par un lien.
                  - paragraph [ref=f5e241]:
                    - strong [ref=f5e242]: Un compte par personne.
                    - text: "Les informations doivent être exactes. Votre compte est personnel : ne donnez votre mot de passe et vos codes à personne. L'équipe Event Village ne vous les demandera jamais."
                  - paragraph [ref=f5e243]:
                    - strong [ref=f5e244]: Sécurité.
                    - text: Si vous pensez qu'une autre personne utilise votre compte, changez votre mot de passe et choisissez « Se déconnecter partout ».
                  - paragraph [ref=f5e245]:
                    - strong [ref=f5e246]: Suspension.
                    - text: Nous pouvons suspendre un compte en cas de fraude, de fausse information, d'abus ou de non-respect de ces conditions. Le motif vous est envoyé par SMS. Vous pouvez contester en écrivant au support.
                  - paragraph [ref=f5e247]:
                    - strong [ref=f5e248]: Supprimer votre compte.
                    - text: "Demandez-le au support. Nous effaçons vos informations personnelles. Nous gardons seulement ce que la loi nous oblige à garder, comme la trace des paiements : voir la politique de confidentialité."
                - generic [ref=f5e249]:
                  - heading "1.6 Payer" [level=3] [ref=f5e250]
                  - paragraph [ref=f5e251]:
                    - strong [ref=f5e252]: Moyens de paiement.
                    - text: Wave ou Orange Money, par notre prestataire de paiement SamirPay, établissement agréé par la BCEAO. Aucune carte bancaire. Les prix sont en francs CFA, toutes taxes comprises.
                  - paragraph [ref=f5e253]:
                    - strong [ref=f5e254]: Le numéro qui paie.
                    - text: Vous pouvez payer avec un autre numéro que celui de votre compte. C'est
                    - strong [ref=f5e255]: ce numéro
                    - text: qui recevra un éventuel remboursement.
                  - paragraph [ref=f5e256]:
                    - strong [ref=f5e257]: Le prix.
                    - text: "Avant de payer, vous voyez :"
                  - list [ref=f5e258]:
                    - listitem [ref=f5e259]: le prix de ce que vous achetez ;
                    - listitem [ref=f5e260]:
                      - text: les
                      - strong [ref=f5e261]: frais de service
                      - text: et leur taux ;
                    - listitem [ref=f5e262]:
                      - text: le
                      - strong [ref=f5e263]: total à payer
                      - text: ;
                    - listitem [ref=f5e264]: qui vend, et les règles d'annulation et de remboursement de ce que vous achetez.
                  - paragraph [ref=f5e265]: Les frais de service rémunèrent Event Village. Ils sont payés par le client, en plus du prix.
                  - paragraph [ref=f5e266]:
                    - strong [ref=f5e267]: Le délai pour payer.
                    - text: Pendant le paiement, vos places sont gardées
                    - strong [ref=f5e268]: 10 minutes
                    - text: pour les billets,
                    - strong [ref=f5e269]: 15 minutes
                    - text: "pour une salle, une table de restaurant ou une commande de repas. Le paiement reste valable une heure chez l'opérateur. Si votre paiement arrive après ce délai :"
                  - list [ref=f5e270]:
                    - listitem [ref=f5e271]: l'achat est validé s'il reste de la place ;
                    - listitem [ref=f5e272]:
                      - text: sinon, vous êtes
                      - strong [ref=f5e273]: remboursé en entier
                      - text: ", frais de service compris."
                  - paragraph [ref=f5e274]:
                    - strong [ref=f5e275]: Un même panier payé deux fois.
                    - text: Le paiement en trop est remboursé. À partir du troisième paiement en double remboursé au même compte en 30 jours, les frais de l'opérateur de paiement sont retenus. Vous en êtes prévenu au moment du paiement en double.
                  - paragraph [ref=f5e276]:
                    - strong [ref=f5e277]: La confirmation.
                    - text: Un paiement est confirmé seulement quand l'opérateur l'a validé. Vous recevez alors un message « Achat confirmé » par SMS, dans l'application, et par email si votre adresse est vérifiée. Il rappelle le montant payé et les frais de service.
                  - paragraph [ref=f5e278]:
                    - strong [ref=f5e279]: Les justificatifs.
                    - text: Pour chaque paiement, un
                    - strong [ref=f5e280]: reçu
                    - text: est disponible dans l'application, à l'écran et en PDF. Il indique qui vend, le détail, les frais de service, le total, le moyen de paiement, le numéro de commande et la date.
                - generic [ref=f5e281]:
                  - 'heading "1.7 Les remboursements : règles communes" [level=3] [ref=f5e282]'
                  - paragraph [ref=f5e283]: "Les cas de remboursement sont propres à chaque service (partie 2). Ces règles valent partout :"
                  - list [ref=f5e284]:
                    - listitem [ref=f5e285]:
                      - strong [ref=f5e286]: L'argent revient sur le compte Wave ou Orange Money qui a payé.
                      - text: Jamais sur un autre numéro.
                    - listitem [ref=f5e287]:
                      - strong [ref=f5e288]: Quand le remboursement est total, les frais de service sont rendus.
                    - listitem [ref=f5e289]:
                      - strong [ref=f5e290]: Les frais de l'opérateur de paiement restent à la charge d'Event Village
                      - text: ", sauf dans le cas du paiement en double (1.6)."
                    - listitem [ref=f5e291]:
                      - strong [ref=f5e292]: Le délai.
                      - text: Le remboursement part tout de suite. Vous le suivez dans « Mes billets », onglet Historique. S'il est bloqué, vous voyez « Remboursement retardé » et l'équipe s'en occupe. Il arrive au plus tard
                      - strong [ref=f5e293]: 15 jours
                      - text: après la décision.
                    - listitem [ref=f5e294]:
                      - strong [ref=f5e295]: Un billet transféré
                      - text: est remboursé à la personne qui l'a acheté, pas à celle qui le détient.
                - generic [ref=f5e296]:
                  - heading "1.8 Les montants qui peuvent changer" [level=3] [ref=f5e297]
                  - paragraph [ref=f5e298]:
                    - text: Les frais de service, les délais de garde et les autres réglages peuvent changer.
                    - strong [ref=f5e299]: Un changement ne s'applique jamais à un achat déjà payé.
                    - text: Le montant exact est toujours celui affiché avant de payer.
                - generic [ref=f5e300]:
                  - heading "1.9 Les messages que nous envoyons" [level=3] [ref=f5e301]
                  - paragraph [ref=f5e302]:
                    - text: Nous envoyons des
                    - strong [ref=f5e303]: avis
                    - text: par SMS, par email, dans l'application (la cloche) et en notification du navigateur.
                  - list [ref=f5e304]:
                    - listitem [ref=f5e305]:
                      - strong [ref=f5e306]: Avis indispensables
                      - text: ": codes de connexion, confirmations d'achat, billets transférés, annulations, remboursements, sécurité du compte, changements de date ou de lieu, suspension d'un événement, accueil à l'entrée. Ils partent toujours."
                    - listitem [ref=f5e307]:
                      - strong [ref=f5e308]: Avis facultatifs
                      - text: ": rappels avant l'événement, nouvelles d'un événement, résumés pour les partenaires, message après l'événement. Vous pouvez les couper canal par canal dans « Profil », « Notifications »."
                    - listitem [ref=f5e309]:
                      - strong [ref=f5e310]: La nuit
                      - text: ", de 1 h à 7 h (heure de Dakar), les SMS et notifications facultatifs attendent 7 h. Sauf si l'événement commence dans moins de 12 heures."
                  - paragraph [ref=f5e311]: Nous n'envoyons pas de publicité.
                - generic [ref=f5e312]:
                  - heading "1.10 Les règles de conduite" [level=3] [ref=f5e313]
                  - paragraph [ref=f5e314]: "Il est interdit :"
                  - list [ref=f5e315]:
                    - listitem [ref=f5e316]: "de frauder : faux paiement, billet copié, compte d'une autre personne, faux parrainage ;"
                    - listitem [ref=f5e317]: de revendre un billet hors de l'application à un prix supérieur à celui que vous avez payé. Pour donner un billet, utilisez le transfert gratuit de l'application ;
                    - listitem [ref=f5e318]: de publier un contenu faux, illégal, haineux, violent, ou qui porte atteinte aux droits d'une autre personne ;
                    - listitem [ref=f5e319]: "de gêner le fonctionnement du service : envois en masse, robots, tentatives d'intrusion."
                  - paragraph [ref=f5e320]:
                    - strong [ref=f5e321]: Signaler un contenu illégal.
                    - text: Utilisez le lien « Signaler » de la page concernée, ou écrivez au support en indiquant la page. Vous recevez un accusé de réception. Nous retirons rapidement un contenu manifestement illégal.
                  - paragraph [ref=f5e322]: En cas de manquement, nous pouvons retirer le contenu, annuler l'avantage obtenu ou suspendre le compte.
                - generic [ref=f5e323]:
                  - heading "1.11 Notre responsabilité" [level=3] [ref=f5e324]
                  - paragraph [ref=f5e325]:
                    - strong [ref=f5e326]: Ce dont nous répondons.
                    - text: "Le bon fonctionnement de la plateforme : prise de commande, paiement, remise du billet, remboursements prévus par ces conditions."
                  - paragraph [ref=f5e327]:
                    - strong [ref=f5e328]: Ce dont répond le partenaire.
                    - text: "L'événement, la salle, le repas et la livraison : leur déroulement, leur qualité, leur sécurité, leur conformité aux règles qui les concernent."
                  - paragraph [ref=f5e329]:
                    - strong [ref=f5e330]: Les limites.
                    - text: Nous ne répondons pas d'une panne d'un opérateur de téléphonie ou de paiement, ni d'un cas de force majeure. Ces limites ne s'appliquent jamais en cas de dommage à une personne, de faute grave ou de tromperie de notre part.
                - generic [ref=f5e331]:
                  - heading "1.12 Les changements de ces conditions" [level=3] [ref=f5e332]
                  - paragraph [ref=f5e333]: Nous pouvons modifier ces conditions. La version en vigueur est datée et toujours accessible dans l'application. Les versions précédentes restent consultables et téléchargeables.
                  - list [ref=f5e334]:
                    - listitem [ref=f5e335]:
                      - strong [ref=f5e336]: Pour un client
                      - text: ": la nouvelle version s'applique aux achats faits après sa publication. Elle vous est présentée avant votre paiement suivant."
                    - listitem [ref=f5e337]:
                      - strong [ref=f5e338]: Pour un partenaire
                      - text: ": il est prévenu au moins"
                      - strong [ref=f5e339]: 30 jours
                      - text: avant, par email et dans l'application. Il peut arrêter son partenariat avant cette date.
                - generic [ref=f5e340]:
                  - heading "1.13 Réclamations et litiges" [level=3] [ref=f5e341]
                  - list [ref=f5e342]:
                    - listitem [ref=f5e343]:
                      - strong [ref=f5e344]: Écrivez d'abord au support
                      - text: ": [à compléter], [à compléter], ou par les moyens affichés sur la page « Aide ». Nous répondons sous"
                      - strong [ref=f5e345]: 7 jours ouvrables
                      - text: .
                    - listitem [ref=f5e346]:
                      - strong [ref=f5e347]: Pour un problème de paiement
                      - text: ", vous pouvez aussi saisir l'Observatoire de la qualité des services financiers."
                    - listitem [ref=f5e348]:
                      - strong [ref=f5e349]: Le droit sénégalais s'applique.
                      - text: Faute d'accord amiable, le litige va devant les tribunaux compétents du Sénégal.
                    - listitem [ref=f5e350]:
                      - strong [ref=f5e351]: Entre Event Village et un partenaire
                      - text: ", le tribunal de commerce de Dakar est compétent."
                - heading "Partie 2. Pour les clients" [level=2] [ref=f5e353]
                - generic [ref=f5e354]:
                  - heading "2.1 Les billets" [level=3] [ref=f5e355]
                  - heading "Acheter" [level=4] [ref=f5e356]
                  - list [ref=f5e357]:
                    - listitem [ref=f5e358]: Il faut un compte actif et un numéro vérifié par SMS. C'est aussi vrai pour un billet gratuit.
                    - listitem [ref=f5e359]: Un billet s'achète en ligne pendant la période de vente de sa catégorie. La vente peut continuer après le début de l'événement, jusqu'à sa fin.
                    - listitem [ref=f5e360]:
                      - strong [ref=f5e361]: Nombre de billets
                      - text: ": 10 au plus par commande, sauf autre limite fixée par l'organisateur (de 1 à 50)."
                    - listitem [ref=f5e362]:
                      - strong [ref=f5e363]: Billet gratuit
                      - text: ": la limite fixée par l'organisateur vaut pour tout votre compte. Il n'y a pas de frais de service."
                    - listitem [ref=f5e364]:
                      - strong [ref=f5e365]: Frais de service
                      - text: ": 5 % du prix de chaque billet, arrondis au franc supérieur."
                    - listitem [ref=f5e366]: Un billet payant coûte au moins 100 F CFA.
                  - heading "Votre billet" [level=4] [ref=f5e367]
                  - list [ref=f5e368]:
                    - listitem [ref=f5e369]:
                      - strong [ref=f5e370]: Il est dans « Mes billets ».
                      - text: Son QR code change toutes les 20 secondes. Une capture d'écran ne passe pas.
                    - listitem [ref=f5e371]:
                      - strong [ref=f5e372]: Sans réseau.
                      - text: Ouvrez votre billet avec du réseau avant d'arriver. De 24 heures avant le début jusqu'à la fin du contrôle des entrées, l'application garde des codes sur votre téléphone. Ils sont effacés quand vous vous déconnectez, quand vous transférez le billet, et quand ils expirent.
                    - listitem [ref=f5e373]:
                      - strong [ref=f5e374]: Le PDF
                      - text: "porte le numéro du billet et votre nom, sans QR code. Il ne suffit pas pour entrer seul : il faut aussi une pièce d'identité au nom du titulaire."
                    - listitem [ref=f5e375]:
                      - strong [ref=f5e376]: Un billet = une entrée.
                      - text: Une fois validé à l'entrée, il est « Utilisé ».
                  - heading "L'entrée" [level=4] [ref=f5e377]
                  - list [ref=f5e378]:
                    - listitem [ref=f5e379]: Présentez le QR code de l'application. S'il ne passe pas, donnez le numéro du billet et une pièce d'identité.
                    - listitem [ref=f5e380]: Le contrôleur voit votre nom, la catégorie et le prix du billet.
                    - listitem [ref=f5e381]: L'entrée peut être refusée pour un billet déjà utilisé, annulé, remboursé, d'un autre événement, d'une autre zone, ou en cours de transfert.
                    - listitem [ref=f5e382]: "L'organisateur fixe ses propres règles d'accès : âge, tenue, objets interdits. Elles sont dans les informations pratiques de l'événement."
                  - heading "Transférer un billet" [level=4] [ref=f5e383]
                  - list [ref=f5e384]:
                    - listitem [ref=f5e385]:
                      - text: Vous pouvez envoyer un billet
                      - strong [ref=f5e386]: gratuitement
                      - text: à un autre numéro.
                    - listitem [ref=f5e387]:
                      - text: La personne a
                      - strong [ref=f5e388]: 48 heures
                      - text: pour l'accepter. Il lui faut un compte avec un numéro vérifié.
                    - listitem [ref=f5e389]: Pendant ce temps, le billet est « Transfert en cours » et ne passe pas à l'entrée.
                    - listitem [ref=f5e390]: Impossible de transférer un billet déjà utilisé, ou d'en transférer un vers son propre numéro.
                    - listitem [ref=f5e391]:
                      - text: En cas de remboursement,
                      - strong [ref=f5e392]: l'argent revient à l'acheteur d'origine
                      - text: ", pas au détenteur."
                  - heading "Les invitations" [level=4] [ref=f5e393]
                  - paragraph [ref=f5e394]: L'organisateur peut vous offrir un billet en l'envoyant à votre numéro. Vous le trouvez dans « Mes billets », onglet « Reçus ».
                  - heading "Annulation, report, changement" [level=4] [ref=f5e395]
                  - table [ref=f5e397]:
                    - rowgroup [ref=f5e398]:
                      - row [ref=f5e399]:
                        - columnheader "Ce qui arrive" [ref=f5e400]
                        - columnheader "Ce que vous obtenez" [ref=f5e401]
                    - rowgroup [ref=f5e402]:
                      - row [ref=f5e403]:
                        - cell [ref=f5e404]:
                          - strong [ref=f5e405]: L'événement est annulé
                        - cell [ref=f5e406]:
                          - text: Remboursement
                          - strong [ref=f5e407]: automatique et total
                          - text: ", frais de service compris, sur le compte qui a payé. Vous êtes prévenu par SMS."
                      - row [ref=f5e408]:
                        - cell [ref=f5e409]:
                          - strong [ref=f5e410]: L'événement est reporté de plus de 24 heures
                        - cell [ref=f5e411]:
                          - text: Vous pouvez demander le remboursement total dans « Mes billets »,
                          - strong [ref=f5e412]: jusqu'au nouveau début
                          - text: . Sinon, votre billet reste valable à la nouvelle date.
                      - row [ref=f5e413]:
                        - cell [ref=f5e414]:
                          - strong [ref=f5e415]: L'événement est déplacé dans une autre ville
                        - cell [ref=f5e416]:
                          - text: "Même règle : remboursement total à votre demande dans « Mes billets »,"
                          - strong [ref=f5e417]: jusqu'au début
                          - text: . Sinon, votre billet reste valable.
                      - row [ref=f5e418]:
                        - cell "Report de 24 heures ou moins, date avancée, changement de lieu dans la même ville" [ref=f5e419]
                        - cell "Votre billet reste valable. Vous êtes prévenu. Pas de remboursement." [ref=f5e420]
                      - row [ref=f5e421]:
                        - cell [ref=f5e422]:
                          - strong [ref=f5e423]: L'événement est suspendu
                          - text: par Event Village
                        - 'cell "La vente s''arrête et le QR code n''est plus affiché. Vous êtes prévenu de la suite : reprise ou annulation." [ref=f5e424]'
                      - row [ref=f5e425]:
                        - cell [ref=f5e426]:
                          - strong [ref=f5e427]: Vous ne venez pas
                        - cell "Pas de remboursement." [ref=f5e428]
                      - row [ref=f5e429]:
                        - cell [ref=f5e430]:
                          - strong [ref=f5e431]: Vous changez d'avis
                        - cell "Pas de remboursement, sauf décision de l'organisateur." [ref=f5e432]
                  - list [ref=f5e433]:
                    - listitem [ref=f5e434]:
                      - strong [ref=f5e435]: Billet acheté au guichet, en espèces
                      - text: ": c'est l'organisateur qui vous rembourse, pas Event Village."
                    - listitem [ref=f5e436]:
                      - strong [ref=f5e437]: Billet gratuit ou invitation
                      - text: ": il est annulé, sans compensation."
                    - listitem [ref=f5e438]:
                      - strong [ref=f5e439]: L'organisateur
                      - text: peut rembourser un billet jusqu'à la fin de l'événement. Ensuite, seule l'équipe Event Village le peut.
                  - paragraph [ref=f5e440]:
                    - strong [ref=f5e441]: Pas de droit de rétractation.
                    - text: "Un billet est lié à une date : vous ne pouvez pas vous rétracter après l'achat. Avant de payer, vous le confirmez en cochant la case « Je comprends qu'il n'y a pas de droit de rétractation »."
                - generic [ref=f5e442]:
                  - heading "2.2 Les tables d'un événement" [level=3] [ref=f5e443]
                  - list [ref=f5e444]:
                    - listitem [ref=f5e445]: Une table est un lot de 2 à 20 places, vendu en une fois à un prix total.
                    - listitem [ref=f5e446]:
                      - strong [ref=f5e447]: Elle se paie en entier
                      - text: ", plus 5 % de frais de service."
                    - listitem [ref=f5e448]: 2 tables au plus par compte et par événement.
                    - listitem [ref=f5e449]: L'achat crée un billet par place, à votre nom. Vous envoyez ensuite les places à vos invités par transfert.
                    - listitem [ref=f5e450]: Le « minimum sur place » éventuel est une information de l'organisateur. Il n'est pas payé dans l'application.
                    - listitem [ref=f5e451]:
                      - strong [ref=f5e452]: Vous ne pouvez pas annuler.
                      - text: Toute la table est remboursée si la soirée est annulée, ou si elle est reportée de plus de 24 heures ou déplacée dans une autre ville et que vous le demandez avant le début, sans qu'aucune place ait servi.
                    - listitem [ref=f5e453]: Une place seule ne se rembourse jamais.
                    - listitem [ref=f5e454]:
                      - strong [ref=f5e455]: Pas de droit de rétractation
                      - text: ", comme pour les billets. Avant de payer, vous le confirmez en cochant une case."
                - generic [ref=f5e456]:
                  - heading "2.3 Les salles de fête" [level=3] [ref=f5e457]
                  - heading "Réserver" [level=4] [ref=f5e458]
                  - list [ref=f5e459]:
                    - listitem [ref=f5e460]: Il faut un compte actif. 3 réservations en attente de paiement au plus.
                    - listitem [ref=f5e461]: "Durée : de 1 à 30 jours, ou de 1 à 24 heures dans la même journée. Date dans les 18 mois."
                    - listitem [ref=f5e462]:
                      - strong [ref=f5e463]: Prix
                      - text: ": prix de la salle × durée, plus"
                      - strong [ref=f5e464]: 5 % de frais de service
                      - text: .
                    - listitem [ref=f5e465]:
                      - strong [ref=f5e466]: Acompte
                      - text: ": 30 % du prix, sauf autre règle de la salle. Les frais de service sont payés au prorata."
                    - listitem [ref=f5e467]:
                      - strong [ref=f5e468]: Solde
                      - text: ": dû"
                      - strong [ref=f5e469]: 7 jours avant
                      - text: la date. Si cette date tombe dans moins de 24 heures, vous payez tout en une fois. Vous pouvez toujours tout payer tout de suite. Vous recevez un rappel 3 jours et 1 jour avant l'échéance.
                    - listitem [ref=f5e470]:
                      - strong [ref=f5e471]: La réservation est confirmée dès le paiement
                      - text: de l'acompte ou du total.
                  - heading "Le solde non payé" [level=4] [ref=f5e472]
                  - paragraph [ref=f5e473]: Si le solde n'est pas payé à l'échéance, la réservation est annulée. Le remboursement suit la règle d'annulation de la salle, calculée au jour de l'échéance.
                  - heading "Le droit de rétractation" [level=4] [ref=f5e474]
                  - paragraph [ref=f5e475]:
                    - text: Pendant
                    - strong [ref=f5e476]: 7 jours ouvrables
                    - text: après votre réservation, vous pouvez l'annuler et être
                    - strong [ref=f5e477]: remboursé en entier
                    - text: ", frais de service compris, tant que le début est à plus de 7 jours ouvrables. Ensuite, la règle d'annulation de la salle s'applique. Les jours ouvrables vont du lundi au samedi."
                  - heading "Annuler" [level=4] [ref=f5e478]
                  - paragraph [ref=f5e479]:
                    - text: Chaque salle choisit l'une de ces trois règles.
                    - strong [ref=f5e480]: Elle est affichée avant de payer
                    - text: et ne change plus pour votre réservation.
                  - table [ref=f5e482]:
                    - rowgroup [ref=f5e483]:
                      - row [ref=f5e484]:
                        - columnheader "Règle" [ref=f5e485]
                        - columnheader "100 % rendu si vous annulez au moins…" [ref=f5e486]
                        - columnheader "50 % rendu si vous annulez au moins…" [ref=f5e487]
                        - columnheader "Ensuite" [ref=f5e488]
                    - rowgroup [ref=f5e489]:
                      - row [ref=f5e490]:
                        - cell "Souple" [ref=f5e491]
                        - cell "7 jours avant" [ref=f5e492]
                        - cell "à tout moment avant le début" [ref=f5e493]
                        - cell "—" [ref=f5e494]
                      - row [ref=f5e495]:
                        - cell "Modérée" [ref=f5e496]
                        - cell "30 jours avant" [ref=f5e497]
                        - cell "7 jours avant" [ref=f5e498]
                        - cell "rien" [ref=f5e499]
                      - row [ref=f5e500]:
                        - cell "Stricte" [ref=f5e501]
                        - cell "—" [ref=f5e502]
                        - cell "30 jours avant" [ref=f5e503]
                        - cell "rien" [ref=f5e504]
                  - list [ref=f5e505]:
                    - listitem [ref=f5e506]: « 7 jours avant » veut dire 7 × 24 heures avant l'heure de début.
                    - listitem [ref=f5e507]:
                      - text: Le pourcentage s'applique à
                      - strong [ref=f5e508]: tout ce que vous avez payé
                      - text: ", frais de service compris."
                    - listitem [ref=f5e509]: Après le début, l'annulation passe par le support.
                    - listitem [ref=f5e510]:
                      - strong [ref=f5e511]: Si la salle ou Event Village annule
                      - text: ": remboursement de 100 %, avec le motif."
                    - listitem [ref=f5e512]:
                      - strong [ref=f5e513]: Paiement arrivé alors que la date n'est plus libre
                      - text: ": remboursement total."
                  - paragraph [ref=f5e514]: Une case « J'ai lu les conditions d'annulation » est à cocher avant de payer. Votre réponse est gardée avec la réservation.
                - generic [ref=f5e515]:
                  - heading "2.4 Les tables de restaurant" [level=3] [ref=f5e516]
                  - list [ref=f5e517]:
                    - listitem [ref=f5e518]: Réservation de 1 à 50 personnes, dans les 90 jours. Un créneau dure 2 heures, sauf autre règle de l'établissement.
                    - listitem [ref=f5e519]:
                      - strong [ref=f5e520]: Acompte
                      - text: ": seulement si l'établissement en demande un, par personne, plus 5 % de frais de service sur l'acompte."
                    - listitem [ref=f5e521]:
                      - strong [ref=f5e522]: Confirmation
                      - text: ": automatique, ou par l'établissement sous 2 heures. S'il refuse ou ne répond pas : 100 % rendu."
                    - listitem [ref=f5e523]:
                      - strong [ref=f5e524]: Vous annulez au moins 2 heures avant
                      - text: ": acompte et frais rendus."
                      - strong [ref=f5e525]: Moins de 2 heures avant
                      - text: ": rien n'est rendu."
                    - listitem [ref=f5e526]:
                      - strong [ref=f5e527]: L'établissement ou Event Village annule
                      - text: ": 100 % rendu."
                    - listitem [ref=f5e528]:
                      - strong [ref=f5e529]: Vous êtes en retard ou absent
                      - text: ": la table est gardée 30 minutes. Ensuite, la réservation est close comme « absent » et"
                      - strong [ref=f5e530]: l'acompte n'est pas rendu
                      - text: . Si vous êtes bien venu, signalez-le au support.
                - generic [ref=f5e531]:
                  - heading "2.5 Les commandes de repas" [level=3] [ref=f5e532]
                  - heading "Commander" [level=4] [ref=f5e533]
                  - list [ref=f5e534]:
                    - listitem [ref=f5e535]: Il faut un compte actif.
                    - listitem [ref=f5e536]:
                      - text: "Selon le restaurant :"
                      - strong [ref=f5e537]: livraison
                      - text: ","
                      - strong [ref=f5e538]: retrait sur place
                      - text: ou
                      - strong [ref=f5e539]: repas servi sur place
                      - text: .
                    - listitem [ref=f5e540]: En livraison, le restaurant fixe ses zones, ses frais de livraison et un minimum de commande. Votre adresse et votre téléphone sont obligatoires.
                    - listitem [ref=f5e541]:
                      - strong [ref=f5e542]: Frais de service
                      - text: ": 5 % de ce que vous payez en ligne, livraison comprise."
                    - listitem [ref=f5e543]:
                      - strong [ref=f5e544]: Paiement
                      - text: ", selon le restaurant : tout en ligne, un acompte en ligne (30 % en général), ou tout à la remise. Si vous payez plus tard le reste en ligne, ce reste porte aussi des frais de service : leur montant est affiché avant de commander."
                    - listitem [ref=f5e545]: Alcool et tabac ne se commandent pas en ligne.
                    - listitem [ref=f5e546]:
                      - strong [ref=f5e547]: Si un prix change avant le paiement
                      - text: ", rien n'est commandé : vous vérifiez d'abord."
                    - listitem [ref=f5e548]:
                      - strong [ref=f5e549]: Allergènes
                      - text: ": le restaurant les indique s'il le souhaite. Sinon, la fiche affiche « Allergènes non indiqués : demandez au restaurant ». En cas d'allergie, appelez-le avant de commander."
                  - heading "Le restaurant répond" [level=4] [ref=f5e550]
                  - list [ref=f5e551]:
                    - listitem [ref=f5e552]:
                      - text: La commande part au restaurant
                      - strong [ref=f5e553]: une fois payée
                      - text: (tout de suite si vous payez à la remise). Non payée en 15 minutes, elle est annulée sans frais.
                    - listitem [ref=f5e554]:
                      - text: Le restaurant a
                      - strong [ref=f5e555]: 15 minutes
                      - text: "pour accepter. S'il refuse ou ne répond pas :"
                      - strong [ref=f5e556]: 100 % rendu
                      - text: .
                    - listitem [ref=f5e557]: "S'il manque un produit, le restaurant ne peut pas changer la commande : il la refuse ou l'annule en entier, et vous êtes remboursé."
                  - heading "Annuler" [level=4] [ref=f5e558]
                  - list [ref=f5e559]:
                    - listitem [ref=f5e560]:
                      - strong [ref=f5e561]: Vous
                      - text: "pouvez annuler gratuitement tant que la préparation n'a pas commencé : 100 % rendu, frais compris. Ensuite, ce n'est plus possible."
                    - listitem [ref=f5e562]:
                      - strong [ref=f5e563]: Le restaurant ou Event Village
                      - text: "peut annuler avec un motif : 100 % rendu."
                  - heading "Recevoir" [level=4] [ref=f5e564]
                  - list [ref=f5e565]:
                    - listitem [ref=f5e566]:
                      - text: La remise se fait contre un
                      - strong [ref=f5e567]: code à 4 chiffres
                      - text: envoyé par SMS au numéro de votre compte. Ne le donnez qu'au moment de recevoir votre commande.
                    - listitem [ref=f5e568]: Le livreur voit votre adresse, votre téléphone et vos consignes seulement quand la commande est en route. Il ne voit pas votre nom.
                    - listitem [ref=f5e569]: Un reste à payer se règle à la remise.
                    - listitem [ref=f5e570]:
                      - strong [ref=f5e571]: Retrait sur place
                      - text: ": vous êtes prévenu quand c'est prêt, puis 2 heures avant la fin du délai."
                      - strong [ref=f5e572]: Une commande non retirée 24 heures après l'heure prévue est close sans remboursement.
                    - listitem [ref=f5e573]:
                      - strong [ref=f5e574]: Vous êtes absent à la livraison
                      - text: ": le livreur vous appelle deux fois et attend 30 minutes. Ensuite, l'équipe Event Village décide de ce qui vous est rendu : tout, une partie ou rien. Vous recevez sa décision et son motif."
                  - heading "Un problème avec la commande" [level=4] [ref=f5e575]
                  - paragraph [ref=f5e576]: "Retard, commande incomplète, erreur : signalez-le dans la page de la commande, jusqu'à 48 heures après la remise. L'équipe vous répond par écrit."
                  - paragraph [ref=f5e577]:
                    - strong [ref=f5e578]: Droit de rétractation.
                    - text: "Un repas se gâte vite : il n'ouvre pas de droit de rétractation."
                - heading "Partie 3. Pour les partenaires et leurs équipes" [level=2] [ref=f5e580]
                - generic [ref=f5e581]:
                  - heading "3.1 Devenir partenaire" [level=3] [ref=f5e582]
                  - list [ref=f5e583]:
                    - listitem [ref=f5e584]:
                      - text: "Le dossier demande : raison sociale, nom commercial, description, adresse, ville, activités, prénom et nom du gérant, téléphone, email, mot de passe,"
                      - strong [ref=f5e585]: pièce d'identité du gérant
                      - text: et
                      - strong [ref=f5e586]: document de l'entreprise
                      - text: . Le NINEA et le RCCM sont facultatifs.
                    - listitem [ref=f5e587]: Le gérant confirme avoir 18 ans ou plus et accepte ces conditions en cochant deux cases.
                    - listitem [ref=f5e588]:
                      - text: L'équipe Event Village examine le dossier. Elle peut le
                      - strong [ref=f5e589]: valider
                      - text: ou le
                      - strong [ref=f5e590]: refuser
                      - text: avec un motif.
                    - listitem [ref=f5e591]: Seul un partenaire validé peut créer un événement et retirer de l'argent. Une salle n'est visible qu'après validation de sa fiche par l'équipe.
                  - paragraph [ref=f5e592]:
                    - strong [ref=f5e593]: Vos engagements.
                  - list [ref=f5e594]:
                    - listitem [ref=f5e595]: Donner des informations exactes et les tenir à jour.
                    - listitem [ref=f5e596]: "Détenir les autorisations nécessaires à votre activité : salle, sécurité, licences, hygiène."
                    - listitem [ref=f5e597]: Honorer chaque vente et chaque réservation faites par l'application.
                    - listitem [ref=f5e598]: Publier des textes et des images dont vous avez les droits. Vous autorisez Event Village à les afficher et à les diffuser pour promouvoir votre offre, pendant le partenariat.
                    - listitem [ref=f5e599]:
                      - text: Utiliser les données des clients
                      - strong [ref=f5e600]: seulement
                      - text: pour servir leur commande, et les protéger.
                  - paragraph [ref=f5e601]:
                    - strong [ref=f5e602]: Suspension.
                    - text: L'équipe peut suspendre un partenaire en cas de fraude, de plainte grave, de manquement à ces conditions ou de défaut d'autorisation. Ses événements publiés sont alors suspendus et il ne peut plus les modifier ni les annuler.
                - generic [ref=f5e603]:
                  - heading "3.2 Organisateurs d'événements" [level=3] [ref=f5e604]
                  - heading "Créer et publier" [level=4] [ref=f5e605]
                  - list [ref=f5e606]:
                    - listitem [ref=f5e607]:
                      - text: "Un événement passe par ces étapes :"
                      - strong [ref=f5e608]: Brouillon
                      - text: ","
                      - strong [ref=f5e609]: En attente de validation
                      - text: ","
                      - strong [ref=f5e610]: Validé
                      - text: (par l'équipe),
                      - strong [ref=f5e611]: Publié
                      - text: . L'équipe peut le refuser avec un motif.
                    - listitem [ref=f5e612]: Vous fixez les catégories, leurs prix, leurs quantités et leurs limites par commande.
                    - listitem [ref=f5e613]:
                      - text: Après publication, vous pouvez changer le titre, la date, l'heure et le lieu. Les détenteurs de billets sont prévenus.
                      - strong [ref=f5e614]: Un report de plus de 24 heures, ou un déplacement dans une autre ville, leur ouvre le droit au remboursement
                      - text: (2.1).
                  - heading "Annuler un événement" [level=4] [ref=f5e615]
                  - list [ref=f5e616]:
                    - listitem [ref=f5e617]: Vous pouvez annuler un événement validé ou publié. Vous écrivez un avis public pour les clients et un motif.
                    - listitem [ref=f5e618]:
                      - strong [ref=f5e619]: Tous les billets payés en ligne sont remboursés automatiquement
                      - text: ", frais de service compris."
                    - listitem [ref=f5e620]:
                      - strong [ref=f5e621]: Les billets vendus en espèces au guichet, c'est vous qui les remboursez.
                    - listitem [ref=f5e622]: Les sommes rendues sont reprises sur votre solde (3.6).
                    - listitem [ref=f5e623]:
                      - text: Quand l'annulation vient de vous,
                      - strong [ref=f5e624]: les frais réels d'envoi des remboursements
                      - text: facturés par le prestataire de paiement sont à votre charge.
                  - heading "Rembourser un billet" [level=4] [ref=f5e625]
                  - paragraph [ref=f5e626]: Vous pouvez rembourser un billet jusqu'à la fin de l'événement. Ensuite, seule l'équipe Event Village le peut.
                  - heading "Votre équipe et vos invités" [level=4] [ref=f5e627]
                  - list [ref=f5e628]:
                    - listitem [ref=f5e629]:
                      - text: Vous pouvez inviter des
                      - strong [ref=f5e630]: contrôleurs
                      - text: par leur numéro. Ils acceptent avant de rejoindre votre équipe.
                    - listitem [ref=f5e631]:
                      - text: Vous pouvez envoyer des
                      - strong [ref=f5e632]: invitations
                      - text: (billets offerts) à des numéros.
                    - listitem [ref=f5e633]:
                      - strong [ref=f5e634]: Vente au guichet
                      - text: ": un contrôleur de votre équipe, avec une caisse ouverte, vend en espèces au prix du billet. Cet argent ne passe pas par Event Village."
                  - heading "La liste des participants" [level=4] [ref=f5e635]
                  - paragraph [ref=f5e636]:
                    - text: "Vous voyez le nom, la catégorie, le statut et l'heure d'entrée de vos participants. Leur téléphone et leur email ne sont exportés que si vous choisissez une raison : information urgente, ou sécurité et accueil. Chaque export est enregistré."
                    - strong [ref=f5e637]: N'utilisez jamais ces données pour de la publicité.
                  - heading "Ce que vous recevez" [level=4] [ref=f5e638]
                  - list [ref=f5e639]:
                    - listitem [ref=f5e640]:
                      - strong [ref=f5e641]: Vous recevez le prix de vos billets.
                      - text: Event Village ne prend pas de commission sur les billets.
                    - listitem [ref=f5e642]: Les frais de service sont payés par l'acheteur et reviennent à Event Village.
                - generic [ref=f5e643]:
                  - heading "3.3 Salles de fête" [level=3] [ref=f5e644]
                  - list [ref=f5e645]:
                    - listitem [ref=f5e646]: L'équipe valide la fiche de la salle avant qu'elle soit visible.
                    - listitem [ref=f5e647]: "Vous fixez le prix (par jour ou par heure), l'acompte (pourcentage ou montant), et la règle d'annulation : Souple, Modérée ou Stricte (2.3)."
                    - listitem [ref=f5e648]:
                      - strong [ref=f5e649]: La réservation est confirmée dès le paiement
                      - text: ", sans votre accord. Tenez votre calendrier à jour."
                    - listitem [ref=f5e650]: "Le client dispose de 7 jours ouvrables de rétractation (2.3) : il est alors remboursé en entier."
                    - listitem [ref=f5e651]: Vous voyez le nom, le téléphone et les notes du client une fois l'acompte payé.
                    - listitem [ref=f5e652]:
                      - strong [ref=f5e653]: Si vous annulez
                      - text: ", le client est remboursé à 100 % et reçoit votre motif. Une fiche suspendue ne peut plus annuler : l'annulation passe par l'équipe."
                    - listitem [ref=f5e654]:
                      - text: "Commission d'Event Village :"
                      - strong [ref=f5e655]: 0 %
                      - text: à ce jour.
                - generic [ref=f5e656]:
                  - heading "3.4 Restaurants" [level=3] [ref=f5e657]
                  - list [ref=f5e658]:
                    - listitem [ref=f5e659]: Vous fixez votre carte, vos prix, vos modes de remise, vos zones de livraison, vos frais et minimums, vos règles de paiement.
                    - listitem [ref=f5e660]:
                      - strong [ref=f5e661]: Indiquez les allergènes
                      - text: de vos plats.
                    - listitem [ref=f5e662]:
                      - strong [ref=f5e663]: N'inscrivez jamais d'alcool ni de tabac
                      - text: à la vente en ligne.
                    - listitem [ref=f5e664]:
                      - text: Vous avez
                      - strong [ref=f5e665]: 15 minutes
                      - text: pour accepter une commande. Un refus ou une annulation doit être motivé ; le client est remboursé à 100 %.
                    - listitem [ref=f5e666]: La remise se fait contre le code du client.
                    - listitem [ref=f5e667]: Vous voyez l'adresse, le téléphone et les consignes du client tant que la commande est ouverte. Ils sont effacés 7 jours après la remise.
                    - listitem [ref=f5e668]:
                      - text: "Commission d'Event Village :"
                      - strong [ref=f5e669]: 0 %
                      - text: à ce jour.
                  - paragraph [ref=f5e670]:
                    - strong [ref=f5e671]: Tables de restaurant.
                    - text: Vous choisissez la confirmation automatique ou manuelle (réponse sous 2 heures), et l'acompte éventuel. Vous marquez l'arrivée du client. Sans arrivée marquée 30 minutes après l'heure, la réservation est close « absent » et l'acompte vous revient.
                - generic [ref=f5e672]:
                  - heading "3.5 Livreurs" [level=3] [ref=f5e673]
                  - list [ref=f5e674]:
                    - listitem [ref=f5e675]: Un livreur est une personne qui a déjà un compte et que le restaurant invite dans son équipe.
                    - listitem [ref=f5e676]:
                      - strong [ref=f5e677]: Event Village n'emploie pas les livreurs et ne les paie pas.
                      - text: "Le livreur dépend du restaurant, comme salarié ou comme indépendant : leur relation de travail ne concerne qu'eux."
                    - listitem [ref=f5e678]: Le livreur voit l'adresse, le téléphone et les consignes du client seulement pendant la livraison. Il ne les garde pas et ne les utilise pour rien d'autre.
                    - listitem [ref=f5e679]: Il remet la commande contre le code du client. Il encaisse le reste à payer en espèces et le remet au restaurant.
                    - listitem [ref=f5e680]: "Client absent : deux appels, puis 30 minutes d'attente avant de le signaler."
                - generic [ref=f5e681]:
                  - heading "3.6 L'argent des partenaires" [level=3] [ref=f5e682]
                  - paragraph [ref=f5e683]:
                    - strong [ref=f5e684]: Le circuit.
                    - text: Le client paie Event Village par SamirPay, établissement de paiement agréé par la BCEAO. Votre part est inscrite à votre
                    - strong [ref=f5e685]: solde
                    - text: . Elle reste chez le prestataire de paiement jusqu'à votre retrait. Un solde ne sert jamais à payer un achat.
                  - paragraph [ref=f5e686]:
                    - strong [ref=f5e687]: Quand l'argent est disponible.
                    - strong [ref=f5e688]: 48 heures après la fin
                    - text: de l'événement, de la réservation, ou de l'heure de remise prévue d'une commande.
                  - paragraph [ref=f5e689]:
                    - strong [ref=f5e690]: Retirer.
                  - list [ref=f5e691]:
                    - listitem [ref=f5e692]: Vers un numéro Wave ou Orange Money que vous saisissez. Un code SMS est envoyé au téléphone de votre compte pour confirmer.
                    - listitem [ref=f5e693]:
                      - strong [ref=f5e694]: "Minimum : 5 000 F CFA. Frais : 1 % du montant"
                      - text: ", arrondis au franc supérieur."
                    - listitem [ref=f5e695]:
                      - strong [ref=f5e696]: Vérifiez le numéro
                      - text: ": l'argent part tout de suite. Event Village ne répond pas d'un envoi vers un numéro mal saisi."
                    - listitem [ref=f5e697]: Un retrait refusé par l'opérateur revient à votre solde.
                  - paragraph [ref=f5e698]:
                    - strong [ref=f5e699]: Ce qui bloque un retrait.
                  - list [ref=f5e700]:
                    - listitem [ref=f5e701]: Un compte non actif ou un dossier non validé.
                    - listitem [ref=f5e702]: "Un événement suspendu : son argent est gelé."
                    - listitem [ref=f5e703]: "Un changement de numéro de téléphone : 24 heures d'attente."
                  - paragraph [ref=f5e704]:
                    - strong [ref=f5e705]: Les remboursements et la dette.
                    - text: Un remboursement reprend votre part sur votre solde. Si votre solde ne suffit pas, la différence devient une
                    - strong [ref=f5e706]: dette
                    - text: ", déduite de vos ventes suivantes."
                  - paragraph [ref=f5e707]:
                    - strong [ref=f5e708]: Vos documents.
                    - text: Un rapport de clôture par événement et un export comptable. Le client reçoit, pour chaque paiement, un reçu qui indique que la vente est faite en votre nom et pour votre compte.
                  - paragraph [ref=f5e709]:
                    - strong [ref=f5e710]: Les réglages.
                    - text: Les taux et délais de cette partie peuvent changer. Un changement ne s'applique jamais à une vente déjà faite. Vous êtes prévenu
                    - strong [ref=f5e711]: 30 jours
                    - text: avant.
                - generic [ref=f5e712]:
                  - heading "3.7 Contrôleurs" [level=3] [ref=f5e713]
                  - list [ref=f5e714]:
                    - listitem [ref=f5e715]: Un contrôleur rejoint l'équipe d'un organisateur après avoir accepté.
                    - listitem [ref=f5e716]: Il scanne les billets à la porte qui lui est confiée. Il voit le nom du titulaire, la catégorie et le prix.
                    - listitem [ref=f5e717]: Une entrée saisie à la main exige une pièce d'identité vérifiée.
                    - listitem [ref=f5e718]: Au guichet, il tient une caisse avec un code PIN et la clôture en fin de service.
                    - listitem [ref=f5e719]: Il garde pour lui les informations vues au contrôle.
                - heading "Partie 4. Le parrainage" [level=2] [ref=f5e721]
                - generic [ref=f5e722]:
                  - heading "4.1 Le principe" [level=3] [ref=f5e723]
                  - paragraph [ref=f5e724]:
                    - text: Chaque compte a un
                    - strong [ref=f5e725]: code de parrainage
                    - text: . Quand une personne s'inscrit avec votre code, elle devient votre
                    - strong [ref=f5e726]: filleul
                    - text: . Vous gagnez alors une
                    - strong [ref=f5e727]: commission
                    - text: sur ses achats en ligne, payée par Event Village.
                  - list [ref=f5e728]:
                    - listitem [ref=f5e729]: "Tout compte actif peut parrainer : client ou partenaire."
                    - listitem [ref=f5e730]: Un filleul n'a qu'un parrain. On ne peut pas se parrainer soi-même.
                    - listitem [ref=f5e731]:
                      - text: Le code se donne
                      - strong [ref=f5e732]: à l'inscription
                      - text: . Il ne s'ajoute pas après.
                - generic [ref=f5e733]:
                  - heading "4.2 Combien" [level=3] [ref=f5e734]
                  - paragraph [ref=f5e735]:
                    - strong [ref=f5e736]: La commission n'est pas calculée sur le prix payé par le filleul.
                    - text: Elle est calculée sur
                    - strong [ref=f5e737]: ce que gagne Event Village
                    - text: "sur l'achat : les frais de service, moins les frais de l'opérateur de paiement, plus la commission éventuelle du partenaire."
                  - table [ref=f5e739]:
                    - rowgroup [ref=f5e740]:
                      - row [ref=f5e741]:
                        - columnheader "Vous êtes…" [ref=f5e742]
                        - columnheader "Votre filleul est…" [ref=f5e743]
                        - columnheader "Votre commission" [ref=f5e744]
                        - columnheader "Pendant" [ref=f5e745]
                    - rowgroup [ref=f5e746]:
                      - row [ref=f5e747]:
                        - cell "Parrain" [ref=f5e748]
                        - cell "un client" [ref=f5e749]
                        - cell "5 %" [ref=f5e750]
                        - cell "12 mois" [ref=f5e751]
                      - row [ref=f5e752]:
                        - cell "Parrain" [ref=f5e753]
                        - cell "un partenaire" [ref=f5e754]
                        - cell "7 %" [ref=f5e755]
                        - cell "24 mois" [ref=f5e756]
                      - row [ref=f5e757]:
                        - cell "Ambassadeur" [ref=f5e758]
                        - cell "un client" [ref=f5e759]
                        - cell "7 %" [ref=f5e760]
                        - cell "24 mois" [ref=f5e761]
                      - row [ref=f5e762]:
                        - cell "Ambassadeur" [ref=f5e763]
                        - cell "un partenaire" [ref=f5e764]
                        - cell "10 %" [ref=f5e765]
                        - cell "36 mois" [ref=f5e766]
                  - list [ref=f5e767]:
                    - listitem [ref=f5e768]:
                      - strong [ref=f5e769]: Le parrain de votre parrain
                      - text: reçoit aussi 2 % (3 % d'un ambassadeur vers un partenaire).
                    - listitem [ref=f5e770]:
                      - strong [ref=f5e771]: Filleul partenaire
                      - text: "(inscrit avec votre code comme partenaire) : la commission porte sur ses ventes en ligne, en plus de ses propres achats."
                    - listitem [ref=f5e772]:
                      - text: La durée court
                      - strong [ref=f5e773]: depuis l'inscription du filleul
                      - text: . Les taux et la durée sont fixés ce jour-là.
                    - listitem [ref=f5e774]: Sur un même achat, le total des commissions ne dépasse jamais ce que gagne Event Village.
                    - listitem [ref=f5e775]:
                      - text: Le statut
                      - strong [ref=f5e776]: Ambassadeur
                      - text: est donné par Event Village.
                - generic [ref=f5e777]:
                  - heading "4.3 Quand vous pouvez la retirer" [level=3] [ref=f5e778]
                  - list [ref=f5e779]:
                    - listitem [ref=f5e780]:
                      - text: La commission devient disponible
                      - strong [ref=f5e781]: 7 jours après la fin
                      - text: de l'événement, de la réservation ou de la commande.
                    - listitem [ref=f5e782]:
                      - text: "Elle se retire comme l'argent des partenaires :"
                      - strong [ref=f5e783]: minimum 5 000 F CFA, frais de 1 %
                      - text: ", vers Wave ou Orange Money, avec un code SMS."
                    - listitem [ref=f5e784]: Les commissions d'un événement suspendu sont gelées.
                - generic [ref=f5e785]:
                  - heading "4.4 Pas de commission" [level=3] [ref=f5e786]
                  - list [ref=f5e787]:
                    - listitem [ref=f5e788]: Sur un achat payé avec votre propre numéro, ou un numéro que vous avez déjà utilisé.
                    - listitem [ref=f5e789]: Sur un achat fait chez vous ou par votre équipe.
                    - listitem [ref=f5e790]: Entre comptes liés par un même numéro.
                    - listitem [ref=f5e791]: Sur un achat payé au guichet en espèces.
                - generic [ref=f5e792]:
                  - heading "4.5 Remboursement et fraude" [level=3] [ref=f5e793]
                  - list [ref=f5e794]:
                    - listitem [ref=f5e795]:
                      - strong [ref=f5e796]: Si l'achat du filleul est remboursé
                      - text: ", la commission est annulée, ou réduite si le remboursement est partiel. Si elle était déjà versée, elle est déduite de vos commissions suivantes."
                    - listitem [ref=f5e797]:
                      - strong [ref=f5e798]: En cas de fraude
                      - text: (faux comptes, achats fictifs), Event Village peut annuler les commissions concernées et suspendre le compte. L'annulation est décidée par le super-administrateur, avec un motif, et le parrain en est prévenu.
                - heading "Partie 5. L'essai gratuit, les abonnements et la mise en avant" [level=2] [ref=f5e800]
                - generic [ref=f5e801]:
                  - heading "5.1 L'essai gratuit" [level=3] [ref=f5e802]
                  - list [ref=f5e803]:
                    - listitem [ref=f5e804]:
                      - text: Un partenaire validé peut démarrer
                      - strong [ref=f5e805]: une seule fois
                      - text: un essai gratuit de
                      - strong [ref=f5e806]: 60 jours
                      - text: (90 jours pour un partenaire « fondateur »).
                    - listitem [ref=f5e807]: Il ne prélève rien et ne se transforme pas tout seul en offre payante.
                    - listitem [ref=f5e808]: "À la fin de l'essai, le partenaire ne perd rien d'essentiel : ses événements, ses ventes, son solde et ses retraits continuent."
                - generic [ref=f5e809]:
                  - heading "5.2 Les abonnements" [level=3] [ref=f5e810]
                  - paragraph [ref=f5e811]:
                    - strong [ref=f5e812]: Aucune offre payante ne se souscrit aujourd'hui dans l'application.
                    - text: Pour changer d'offre, le partenaire contacte l'équipe.
                - generic [ref=f5e813]:
                  - heading "5.3 La mise en avant" [level=3] [ref=f5e814]
                  - list [ref=f5e815]:
                    - listitem [ref=f5e816]:
                      - strong [ref=f5e817]: La mise en avant payante n'est pas proposée.
                    - listitem [ref=f5e818]:
                      - text: Les événements
                      - strong [ref=f5e819]: « À la une »
                      - text: sont choisis par l'équipe Event Village, gratuitement, pour leur intérêt. Personne ne paie pour y figurer.
            - paragraph [ref=f5e820]: Version 1.0 du 29/11/2026.
      - generic [ref=f5e821]:
        - heading "Pied de page" [level=2] [ref=f5e822]
        - generic [ref=f5e823]:
          - navigation "Sortir" [ref=f5e824]:
            - paragraph [ref=f5e825]: Sortir
            - list [ref=f5e826]:
              - listitem [ref=f5e827]:
                - link "Explorer les événements" [ref=f5e828] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f5e829]:
                - link "Aujourd’hui" [ref=f5e830] [cursor=pointer]:
                  - /url: /explore?quand=aujourdhui
              - listitem [ref=f5e831]:
                - link "Ce week-end" [ref=f5e832] [cursor=pointer]:
                  - /url: /explore?quand=weekend
              - listitem [ref=f5e833]:
                - link "Événements gratuits" [ref=f5e834] [cursor=pointer]:
                  - /url: /explore?gratuit=1
          - navigation "Services" [ref=f5e835]:
            - paragraph [ref=f5e836]: Services
            - list [ref=f5e837]:
              - listitem [ref=f5e838]:
                - link "Billetterie" [ref=f5e839] [cursor=pointer]:
                  - /url: /explore
              - listitem [ref=f5e840]:
                - link "Salles de fête" [ref=f5e841] [cursor=pointer]:
                  - /url: /halls
              - listitem [ref=f5e842]:
                - link "Restaurants et tables" [ref=f5e843] [cursor=pointer]:
                  - /url: /tables
          - navigation "Mon compte" [ref=f5e844]:
            - paragraph [ref=f5e845]: Mon compte
            - list [ref=f5e846]:
              - listitem [ref=f5e847]:
                - link "Mes billets" [ref=f5e848] [cursor=pointer]:
                  - /url: /tickets
              - listitem [ref=f5e849]:
                - link "Mes commandes" [ref=f5e850] [cursor=pointer]:
                  - /url: /orders
              - listitem [ref=f5e851]:
                - link "Notifications" [ref=f5e852] [cursor=pointer]:
                  - /url: /notifications
              - listitem [ref=f5e853]:
                - link "Mon profil" [ref=f5e854] [cursor=pointer]:
                  - /url: /profile
          - navigation "Event Village" [ref=f5e855]:
            - paragraph [ref=f5e856]: Event Village
            - list [ref=f5e857]:
              - listitem [ref=f5e858]:
                - link "Aide et contact" [ref=f5e859] [cursor=pointer]:
                  - /url: /aide
              - listitem [ref=f5e860]:
                - link "Conditions générales" [ref=f5e861] [cursor=pointer]:
                  - /url: /conditions
              - listitem [ref=f5e862]:
                - link "Confidentialité" [ref=f5e863] [cursor=pointer]:
                  - /url: /confidentialite
              - listitem [ref=f5e864]:
                - link "Mentions légales" [ref=f5e865] [cursor=pointer]:
                  - /url: /mentions-legales
              - listitem [ref=f5e866]:
                - link "Vendre mes billets" [ref=f5e867] [cursor=pointer]:
                  - /url: /partner/register
        - paragraph [ref=f5e868]: Event Village, 2026. Billetterie, salles et restaurants au Sénégal. Tous droits réservés.
  - alert [ref=f5e869]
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
      |                                                                                        ^ Error: contrôles responsive de conditions (clair)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
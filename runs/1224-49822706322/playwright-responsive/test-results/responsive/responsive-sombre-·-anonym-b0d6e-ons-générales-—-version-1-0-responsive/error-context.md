# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: responsive.spec.ts >> sombre · anonyme >> conditions-version — Conditions générales — version 1.0
- Location: e2e/responsive.spec.ts:78:21

# Error details

```
Error: contrôles responsive de conditions-version (sombre)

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
          - heading "Conditions générales d’utilisation et de vente" [level=1] [ref=f2e53]
          - paragraph [ref=f2e54]: Version 1.0 du 29/11/2026 — version en vigueur.
          - generic [ref=f2e55]:
            - link "Toutes les versions" [ref=f2e56] [cursor=pointer]:
              - /url: /conditions/versions
            - link "Télécharger" [ref=f2e61] [cursor=pointer]:
              - /url: /api/legal/conditions-generales/1.0
        - generic [ref=f2e65]:
          - complementary "Sommaire" [ref=f2e66]:
            - generic [ref=f2e67]:
              - paragraph [ref=f2e68]: Sommaire
              - list [ref=f2e72]:
                - listitem [ref=f2e73]:
                  - link "L'essentiel en 6 points" [ref=f2e74] [cursor=pointer]:
                    - /url: "#lessentiel-en-6-points"
                - listitem [ref=f2e75]:
                  - link "Partie 1. Pour tout le monde" [ref=f2e76] [cursor=pointer]:
                    - /url: "#partie-1-pour-tout-le-monde"
                - listitem [ref=f2e77]:
                  - link "1.1 Qui nous sommes" [ref=f2e78] [cursor=pointer]:
                    - /url: "#1-1-qui-nous-sommes"
                - listitem [ref=f2e79]:
                  - link "1.2 À quoi servent ces conditions" [ref=f2e80] [cursor=pointer]:
                    - /url: "#1-2-a-quoi-servent-ces-conditions"
                - listitem [ref=f2e81]:
                  - link "1.3 Ce que fait Event Village" [ref=f2e82] [cursor=pointer]:
                    - /url: "#1-3-ce-que-fait-event-village"
                - listitem [ref=f2e83]:
                  - link "1.4 Les services proposés" [ref=f2e84] [cursor=pointer]:
                    - /url: "#1-4-les-services-proposes"
                - listitem [ref=f2e85]:
                  - link "1.5 Votre compte" [ref=f2e86] [cursor=pointer]:
                    - /url: "#1-5-votre-compte"
                - listitem [ref=f2e87]:
                  - link "1.6 Payer" [ref=f2e88] [cursor=pointer]:
                    - /url: "#1-6-payer"
                - listitem [ref=f2e89]:
                  - 'link "1.7 Les remboursements : règles communes" [ref=f2e90] [cursor=pointer]':
                    - /url: "#1-7-les-remboursements-regles-communes"
                - listitem [ref=f2e91]:
                  - link "1.8 Les montants qui peuvent changer" [ref=f2e92] [cursor=pointer]:
                    - /url: "#1-8-les-montants-qui-peuvent-changer"
                - listitem [ref=f2e93]:
                  - link "1.9 Les messages que nous envoyons" [ref=f2e94] [cursor=pointer]:
                    - /url: "#1-9-les-messages-que-nous-envoyons"
                - listitem [ref=f2e95]:
                  - link "1.10 Les règles de conduite" [ref=f2e96] [cursor=pointer]:
                    - /url: "#1-10-les-regles-de-conduite"
                - listitem [ref=f2e97]:
                  - link "1.11 Notre responsabilité" [ref=f2e98] [cursor=pointer]:
                    - /url: "#1-11-notre-responsabilite"
                - listitem [ref=f2e99]:
                  - link "1.12 Les changements de ces conditions" [ref=f2e100] [cursor=pointer]:
                    - /url: "#1-12-les-changements-de-ces-conditions"
                - listitem [ref=f2e101]:
                  - link "1.13 Réclamations et litiges" [ref=f2e102] [cursor=pointer]:
                    - /url: "#1-13-reclamations-et-litiges"
                - listitem [ref=f2e103]:
                  - link "Partie 2. Pour les clients" [ref=f2e104] [cursor=pointer]:
                    - /url: "#partie-2-pour-les-clients"
                - listitem [ref=f2e105]:
                  - link "2.1 Les billets" [ref=f2e106] [cursor=pointer]:
                    - /url: "#2-1-les-billets"
                - listitem [ref=f2e107]:
                  - link "2.2 Les tables d'un événement" [ref=f2e108] [cursor=pointer]:
                    - /url: "#2-2-les-tables-dun-evenement"
                - listitem [ref=f2e109]:
                  - link "2.3 Les salles de fête" [ref=f2e110] [cursor=pointer]:
                    - /url: "#2-3-les-salles-de-fete"
                - listitem [ref=f2e111]:
                  - link "2.4 Les tables de restaurant" [ref=f2e112] [cursor=pointer]:
                    - /url: "#2-4-les-tables-de-restaurant"
                - listitem [ref=f2e113]:
                  - link "2.5 Les commandes de repas" [ref=f2e114] [cursor=pointer]:
                    - /url: "#2-5-les-commandes-de-repas"
                - listitem [ref=f2e115]:
                  - link "Partie 3. Pour les partenaires et leurs équipes" [ref=f2e116] [cursor=pointer]:
                    - /url: "#partie-3-pour-les-partenaires-et-leurs-equipes"
                - listitem [ref=f2e117]:
                  - link "3.1 Devenir partenaire" [ref=f2e118] [cursor=pointer]:
                    - /url: "#3-1-devenir-partenaire"
                - listitem [ref=f2e119]:
                  - link "3.2 Organisateurs d'événements" [ref=f2e120] [cursor=pointer]:
                    - /url: "#3-2-organisateurs-devenements"
                - listitem [ref=f2e121]:
                  - link "3.3 Salles de fête" [ref=f2e122] [cursor=pointer]:
                    - /url: "#3-3-salles-de-fete"
                - listitem [ref=f2e123]:
                  - link "3.4 Restaurants" [ref=f2e124] [cursor=pointer]:
                    - /url: "#3-4-restaurants"
                - listitem [ref=f2e125]:
                  - link "3.5 Livreurs" [ref=f2e126] [cursor=pointer]:
                    - /url: "#3-5-livreurs"
                - listitem [ref=f2e127]:
                  - link "3.6 L'argent des partenaires" [ref=f2e128] [cursor=pointer]:
                    - /url: "#3-6-largent-des-partenaires"
                - listitem [ref=f2e129]:
                  - link "3.7 Contrôleurs" [ref=f2e130] [cursor=pointer]:
                    - /url: "#3-7-controleurs"
                - listitem [ref=f2e131]:
                  - link "Partie 4. Le parrainage" [ref=f2e132] [cursor=pointer]:
                    - /url: "#partie-4-le-parrainage"
                - listitem [ref=f2e133]:
                  - link "4.1 Le principe" [ref=f2e134] [cursor=pointer]:
                    - /url: "#4-1-le-principe"
                - listitem [ref=f2e135]:
                  - link "4.2 Combien" [ref=f2e136] [cursor=pointer]:
                    - /url: "#4-2-combien"
                - listitem [ref=f2e137]:
                  - link "4.3 Quand vous pouvez la retirer" [ref=f2e138] [cursor=pointer]:
                    - /url: "#4-3-quand-vous-pouvez-la-retirer"
                - listitem [ref=f2e139]:
                  - link "4.4 Pas de commission" [ref=f2e140] [cursor=pointer]:
                    - /url: "#4-4-pas-de-commission"
                - listitem [ref=f2e141]:
                  - link "4.5 Remboursement et fraude" [ref=f2e142] [cursor=pointer]:
                    - /url: "#4-5-remboursement-et-fraude"
                - listitem [ref=f2e143]:
                  - link "Partie 5. L'essai gratuit, les abonnements et la mise en avant" [ref=f2e144] [cursor=pointer]:
                    - /url: "#partie-5-lessai-gratuit-les-abonnements-et-la-mise-en-avant"
                - listitem [ref=f2e145]:
                  - link "5.1 L'essai gratuit" [ref=f2e146] [cursor=pointer]:
                    - /url: "#5-1-lessai-gratuit"
                - listitem [ref=f2e147]:
                  - link "5.2 Les abonnements" [ref=f2e148] [cursor=pointer]:
                    - /url: "#5-2-les-abonnements"
                - listitem [ref=f2e149]:
                  - link "5.3 La mise en avant" [ref=f2e150] [cursor=pointer]:
                    - /url: "#5-3-la-mise-en-avant"
          - generic [ref=f2e151]:
            - generic [ref=f2e153]:
              - generic [ref=f2e154]:
                - generic [ref=f2e155]:
                  - generic [ref=f2e156]: Chercher dans la page
                  - searchbox "Chercher dans la page" [ref=f2e157]
                - button "Imprimer" [ref=f2e158] [cursor=pointer]
              - paragraph [ref=f2e164]
            - article [ref=f2e165]:
              - generic [ref=f2e166]:
                - generic [ref=f2e167]:
                  - heading "L'essentiel en 6 points" [level=3] [ref=f2e168]
                  - list [ref=f2e169]:
                    - listitem [ref=f2e170]:
                      - strong [ref=f2e171]: Event Village met en relation
                      - text: "des clients et des partenaires : organisateurs d'événements, salles, restaurants. Le partenaire fournit l'événement, la salle ou le repas. Event Village encaisse le paiement et le reverse au partenaire."
                    - listitem [ref=f2e172]:
                      - strong [ref=f2e173]: Vous payez avec Wave ou Orange Money.
                      - text: Le prix total, frais de service compris, est affiché avant de payer.
                    - listitem [ref=f2e174]:
                      - strong [ref=f2e175]: Un billet n'est pas remboursé si vous ne venez pas.
                      - text: Il est remboursé automatiquement si l'événement est annulé, et à votre demande s'il est reporté de plus de 24 heures ou déplacé dans une autre ville.
                    - listitem [ref=f2e176]:
                      - strong [ref=f2e177]: L'argent rendu revient toujours sur le compte Wave ou Orange Money qui a payé
                      - text: ", au plus tard 15 jours après la décision de rembourser."
                    - listitem [ref=f2e178]:
                      - strong [ref=f2e179]: Votre billet est dans l'application.
                      - text: Son QR code change toutes les 20 secondes. Une capture d'écran ne suffit pas pour entrer.
                    - listitem [ref=f2e180]:
                      - strong [ref=f2e181]: Une question, un problème ?
                      - text: "Écrivez au support : [à compléter], [à compléter]."
                - heading "Partie 1. Pour tout le monde" [level=2] [ref=f2e183]
                - generic [ref=f2e184]:
                  - heading "1.1 Qui nous sommes" [level=3] [ref=f2e185]
                  - paragraph [ref=f2e186]: Event Village est un service de [à compléter], [à compléter], au capital de [à compléter] F CFA.
                  - list [ref=f2e187]:
                    - listitem [ref=f2e188]: "Siège : [à compléter]."
                    - listitem [ref=f2e189]: "RCCM : [à compléter]. NINEA : [à compléter]."
                    - listitem [ref=f2e190]: "Représentant légal : [à compléter]."
                    - listitem [ref=f2e191]: "Contact : [à compléter], [à compléter]."
                  - paragraph [ref=f2e192]:
                    - text: Les autres informations légales sont dans les
                    - strong [ref=f2e193]: Mentions légales
                    - text: .
                - generic [ref=f2e194]:
                  - heading "1.2 À quoi servent ces conditions" [level=3] [ref=f2e195]
                  - paragraph [ref=f2e196]: Elles fixent les règles entre vous et Event Village quand vous utilisez l'application ou le site.
                  - list [ref=f2e197]:
                    - listitem [ref=f2e198]:
                      - text: La
                      - strong [ref=f2e199]: partie 1
                      - text: vaut pour tout le monde.
                    - listitem [ref=f2e200]:
                      - text: La
                      - strong [ref=f2e201]: partie 2
                      - text: vaut pour les clients.
                    - listitem [ref=f2e202]:
                      - text: La
                      - strong [ref=f2e203]: partie 3
                      - text: vaut pour les partenaires et leurs équipes.
                    - listitem [ref=f2e204]:
                      - text: Les
                      - strong [ref=f2e205]: parties 4 et 5
                      - text: valent pour ceux qui parrainent, et pour les partenaires qui prennent un essai ou une offre.
                  - paragraph [ref=f2e206]: La politique de confidentialité explique ce que nous faisons de vos données. Elle fait partie de ces conditions.
                  - paragraph [ref=f2e207]:
                    - strong [ref=f2e208]: Vous acceptez ces conditions
                    - text: "en créant votre compte. Quand une nouvelle version paraît, nous vous demandons de l'accepter avant votre paiement suivant. Nous gardons la version acceptée, sa date, et le moment où vous l'avez acceptée : inscription ou paiement."
                - generic [ref=f2e209]:
                  - heading "1.3 Ce que fait Event Village" [level=3] [ref=f2e210]
                  - paragraph [ref=f2e211]:
                    - text: Event Village est une plateforme.
                    - strong [ref=f2e212]: Nous ne sommes ni l'organisateur des événements, ni le propriétaire des salles, ni le restaurant.
                    - text: "Nous :"
                  - list [ref=f2e213]:
                    - listitem [ref=f2e214]: publions les offres des partenaires ;
                    - listitem [ref=f2e215]: prenons vos commandes et vos réservations ;
                    - listitem [ref=f2e216]: encaissons votre paiement par notre prestataire de paiement, puis reversons sa part au partenaire ;
                    - listitem [ref=f2e217]: vous envoyons vos billets, vos confirmations et vos avis ;
                    - listitem [ref=f2e218]: organisons les remboursements prévus par ces conditions.
                  - paragraph [ref=f2e219]:
                    - text: Nous vendons les billets et prenons les réservations
                    - strong [ref=f2e220]: au nom et pour le compte du partenaire
                    - text: ". Le partenaire est responsable de ce qu'il fournit : l'événement, la salle, le repas."
                  - paragraph [ref=f2e221]:
                    - text: Nous vendons
                    - strong [ref=f2e222]: en notre nom
                    - text: nos frais de service, nos abonnements et nos mises en avant.
                  - paragraph [ref=f2e223]: "Avant de payer, et sur votre reçu, vous voyez qui vend : le nom du partenaire et, s'ils sont connus, sa raison sociale et son NINEA."
                - generic [ref=f2e224]:
                  - heading "1.4 Les services proposés" [level=3] [ref=f2e225]
                  - paragraph [ref=f2e226]: "Event Village propose :"
                  - list [ref=f2e227]:
                    - listitem [ref=f2e228]:
                      - text: des
                      - strong [ref=f2e229]: billets
                      - text: d'événements ;
                    - listitem [ref=f2e230]:
                      - text: des
                      - strong [ref=f2e231]: tables d'un événement
                      - text: ;
                    - listitem [ref=f2e232]:
                      - text: des
                      - strong [ref=f2e233]: salles de fête
                      - text: ;
                    - listitem [ref=f2e234]:
                      - text: des
                      - strong [ref=f2e235]: tables de restaurant
                      - text: ;
                    - listitem [ref=f2e236]:
                      - text: des
                      - strong [ref=f2e237]: commandes de repas
                      - text: .
                  - paragraph [ref=f2e238]: Un service peut être momentanément indisponible. Il n'apparaît alors pas dans l'application.
                - generic [ref=f2e239]:
                  - heading "1.5 Votre compte" [level=3] [ref=f2e240]
                  - paragraph [ref=f2e241]:
                    - strong [ref=f2e242]: Qui peut ouvrir un compte.
                    - text: Toute personne de
                    - strong [ref=f2e243]: 18 ans ou plus
                    - text: . Vous le confirmez en cochant une case à l'inscription. Un mineur passe par un parent ou un tuteur.
                  - paragraph [ref=f2e244]:
                    - strong [ref=f2e245]: Ce qu'il faut pour l'ouvrir.
                  - list [ref=f2e246]:
                    - listitem [ref=f2e247]: Un numéro de mobile sénégalais. Nous le vérifions par un code envoyé par SMS, valable 10 minutes.
                    - listitem [ref=f2e248]: Votre prénom, votre nom et un mot de passe.
                    - listitem [ref=f2e249]: Une adresse email, si vous le souhaitez. Elle ne reçoit des messages qu'après sa vérification par un lien.
                  - paragraph [ref=f2e250]:
                    - strong [ref=f2e251]: Un compte par personne.
                    - text: "Les informations doivent être exactes. Votre compte est personnel : ne donnez votre mot de passe et vos codes à personne. L'équipe Event Village ne vous les demandera jamais."
                  - paragraph [ref=f2e252]:
                    - strong [ref=f2e253]: Sécurité.
                    - text: Si vous pensez qu'une autre personne utilise votre compte, changez votre mot de passe et choisissez « Se déconnecter partout ».
                  - paragraph [ref=f2e254]:
                    - strong [ref=f2e255]: Suspension.
                    - text: Nous pouvons suspendre un compte en cas de fraude, de fausse information, d'abus ou de non-respect de ces conditions. Le motif vous est envoyé par SMS. Vous pouvez contester en écrivant au support.
                  - paragraph [ref=f2e256]:
                    - strong [ref=f2e257]: Supprimer votre compte.
                    - text: "Demandez-le au support. Nous effaçons vos informations personnelles. Nous gardons seulement ce que la loi nous oblige à garder, comme la trace des paiements : voir la politique de confidentialité."
                - generic [ref=f2e258]:
                  - heading "1.6 Payer" [level=3] [ref=f2e259]
                  - paragraph [ref=f2e260]:
                    - strong [ref=f2e261]: Moyens de paiement.
                    - text: Wave ou Orange Money, par notre prestataire de paiement SamirPay, établissement agréé par la BCEAO. Aucune carte bancaire. Les prix sont en francs CFA, toutes taxes comprises.
                  - paragraph [ref=f2e262]:
                    - strong [ref=f2e263]: Le numéro qui paie.
                    - text: Vous pouvez payer avec un autre numéro que celui de votre compte. C'est
                    - strong [ref=f2e264]: ce numéro
                    - text: qui recevra un éventuel remboursement.
                  - paragraph [ref=f2e265]:
                    - strong [ref=f2e266]: Le prix.
                    - text: "Avant de payer, vous voyez :"
                  - list [ref=f2e267]:
                    - listitem [ref=f2e268]: le prix de ce que vous achetez ;
                    - listitem [ref=f2e269]:
                      - text: les
                      - strong [ref=f2e270]: frais de service
                      - text: et leur taux ;
                    - listitem [ref=f2e271]:
                      - text: le
                      - strong [ref=f2e272]: total à payer
                      - text: ;
                    - listitem [ref=f2e273]: qui vend, et les règles d'annulation et de remboursement de ce que vous achetez.
                  - paragraph [ref=f2e274]: Les frais de service rémunèrent Event Village. Ils sont payés par le client, en plus du prix.
                  - paragraph [ref=f2e275]:
                    - strong [ref=f2e276]: Le délai pour payer.
                    - text: Pendant le paiement, vos places sont gardées
                    - strong [ref=f2e277]: 10 minutes
                    - text: pour les billets,
                    - strong [ref=f2e278]: 15 minutes
                    - text: "pour une salle, une table de restaurant ou une commande de repas. Le paiement reste valable une heure chez l'opérateur. Si votre paiement arrive après ce délai :"
                  - list [ref=f2e279]:
                    - listitem [ref=f2e280]: l'achat est validé s'il reste de la place ;
                    - listitem [ref=f2e281]:
                      - text: sinon, vous êtes
                      - strong [ref=f2e282]: remboursé en entier
                      - text: ", frais de service compris."
                  - paragraph [ref=f2e283]:
                    - strong [ref=f2e284]: Un même panier payé deux fois.
                    - text: Le paiement en trop est remboursé. À partir du troisième paiement en double remboursé au même compte en 30 jours, les frais de l'opérateur de paiement sont retenus. Vous en êtes prévenu au moment du paiement en double.
                  - paragraph [ref=f2e285]:
                    - strong [ref=f2e286]: La confirmation.
                    - text: Un paiement est confirmé seulement quand l'opérateur l'a validé. Vous recevez alors un message « Achat confirmé » par SMS, dans l'application, et par email si votre adresse est vérifiée. Il rappelle le montant payé et les frais de service.
                  - paragraph [ref=f2e287]:
                    - strong [ref=f2e288]: Les justificatifs.
                    - text: Pour chaque paiement, un
                    - strong [ref=f2e289]: reçu
                    - text: est disponible dans l'application, à l'écran et en PDF. Il indique qui vend, le détail, les frais de service, le total, le moyen de paiement, le numéro de commande et la date.
                - generic [ref=f2e290]:
                  - 'heading "1.7 Les remboursements : règles communes" [level=3] [ref=f2e291]'
                  - paragraph [ref=f2e292]: "Les cas de remboursement sont propres à chaque service (partie 2). Ces règles valent partout :"
                  - list [ref=f2e293]:
                    - listitem [ref=f2e294]:
                      - strong [ref=f2e295]: L'argent revient sur le compte Wave ou Orange Money qui a payé.
                      - text: Jamais sur un autre numéro.
                    - listitem [ref=f2e296]:
                      - strong [ref=f2e297]: Quand le remboursement est total, les frais de service sont rendus.
                    - listitem [ref=f2e298]:
                      - strong [ref=f2e299]: Les frais de l'opérateur de paiement restent à la charge d'Event Village
                      - text: ", sauf dans le cas du paiement en double (1.6)."
                    - listitem [ref=f2e300]:
                      - strong [ref=f2e301]: Le délai.
                      - text: Le remboursement part tout de suite. Vous le suivez dans « Mes billets », onglet Historique. S'il est bloqué, vous voyez « Remboursement retardé » et l'équipe s'en occupe. Il arrive au plus tard
                      - strong [ref=f2e302]: 15 jours
                      - text: après la décision.
                    - listitem [ref=f2e303]:
                      - strong [ref=f2e304]: Un billet transféré
                      - text: est remboursé à la personne qui l'a acheté, pas à celle qui le détient.
                - generic [ref=f2e305]:
                  - heading "1.8 Les montants qui peuvent changer" [level=3] [ref=f2e306]
                  - paragraph [ref=f2e307]:
                    - text: Les frais de service, les délais de garde et les autres réglages peuvent changer.
                    - strong [ref=f2e308]: Un changement ne s'applique jamais à un achat déjà payé.
                    - text: Le montant exact est toujours celui affiché avant de payer.
                - generic [ref=f2e309]:
                  - heading "1.9 Les messages que nous envoyons" [level=3] [ref=f2e310]
                  - paragraph [ref=f2e311]:
                    - text: Nous envoyons des
                    - strong [ref=f2e312]: avis
                    - text: par SMS, par email, dans l'application (la cloche) et en notification du navigateur.
                  - list [ref=f2e313]:
                    - listitem [ref=f2e314]:
                      - strong [ref=f2e315]: Avis indispensables
                      - text: ": codes de connexion, confirmations d'achat, billets transférés, annulations, remboursements, sécurité du compte, changements de date ou de lieu, suspension d'un événement, accueil à l'entrée. Ils partent toujours."
                    - listitem [ref=f2e316]:
                      - strong [ref=f2e317]: Avis facultatifs
                      - text: ": rappels avant l'événement, nouvelles d'un événement, résumés pour les partenaires, message après l'événement. Vous pouvez les couper canal par canal dans « Profil », « Notifications »."
                    - listitem [ref=f2e318]:
                      - strong [ref=f2e319]: La nuit
                      - text: ", de 1 h à 7 h (heure de Dakar), les SMS et notifications facultatifs attendent 7 h. Sauf si l'événement commence dans moins de 12 heures."
                  - paragraph [ref=f2e320]: Nous n'envoyons pas de publicité.
                - generic [ref=f2e321]:
                  - heading "1.10 Les règles de conduite" [level=3] [ref=f2e322]
                  - paragraph [ref=f2e323]: "Il est interdit :"
                  - list [ref=f2e324]:
                    - listitem [ref=f2e325]: "de frauder : faux paiement, billet copié, compte d'une autre personne, faux parrainage ;"
                    - listitem [ref=f2e326]: de revendre un billet hors de l'application à un prix supérieur à celui que vous avez payé. Pour donner un billet, utilisez le transfert gratuit de l'application ;
                    - listitem [ref=f2e327]: de publier un contenu faux, illégal, haineux, violent, ou qui porte atteinte aux droits d'une autre personne ;
                    - listitem [ref=f2e328]: "de gêner le fonctionnement du service : envois en masse, robots, tentatives d'intrusion."
                  - paragraph [ref=f2e329]:
                    - strong [ref=f2e330]: Signaler un contenu illégal.
                    - text: Utilisez le lien « Signaler » de la page concernée, ou écrivez au support en indiquant la page. Vous recevez un accusé de réception. Nous retirons rapidement un contenu manifestement illégal.
                  - paragraph [ref=f2e331]: En cas de manquement, nous pouvons retirer le contenu, annuler l'avantage obtenu ou suspendre le compte.
                - generic [ref=f2e332]:
                  - heading "1.11 Notre responsabilité" [level=3] [ref=f2e333]
                  - paragraph [ref=f2e334]:
                    - strong [ref=f2e335]: Ce dont nous répondons.
                    - text: "Le bon fonctionnement de la plateforme : prise de commande, paiement, remise du billet, remboursements prévus par ces conditions."
                  - paragraph [ref=f2e336]:
                    - strong [ref=f2e337]: Ce dont répond le partenaire.
                    - text: "L'événement, la salle, le repas et la livraison : leur déroulement, leur qualité, leur sécurité, leur conformité aux règles qui les concernent."
                  - paragraph [ref=f2e338]:
                    - strong [ref=f2e339]: Les limites.
                    - text: Nous ne répondons pas d'une panne d'un opérateur de téléphonie ou de paiement, ni d'un cas de force majeure. Ces limites ne s'appliquent jamais en cas de dommage à une personne, de faute grave ou de tromperie de notre part.
                - generic [ref=f2e340]:
                  - heading "1.12 Les changements de ces conditions" [level=3] [ref=f2e341]
                  - paragraph [ref=f2e342]: Nous pouvons modifier ces conditions. La version en vigueur est datée et toujours accessible dans l'application. Les versions précédentes restent consultables et téléchargeables.
                  - list [ref=f2e343]:
                    - listitem [ref=f2e344]:
                      - strong [ref=f2e345]: Pour un client
                      - text: ": la nouvelle version s'applique aux achats faits après sa publication. Elle vous est présentée avant votre paiement suivant."
                    - listitem [ref=f2e346]:
                      - strong [ref=f2e347]: Pour un partenaire
                      - text: ": il est prévenu au moins"
                      - strong [ref=f2e348]: 30 jours
                      - text: avant, par email et dans l'application. Il peut arrêter son partenariat avant cette date.
                - generic [ref=f2e349]:
                  - heading "1.13 Réclamations et litiges" [level=3] [ref=f2e350]
                  - list [ref=f2e351]:
                    - listitem [ref=f2e352]:
                      - strong [ref=f2e353]: Écrivez d'abord au support
                      - text: ": [à compléter], [à compléter], ou par les moyens affichés sur la page « Aide ». Nous répondons sous"
                      - strong [ref=f2e354]: 7 jours ouvrables
                      - text: .
                    - listitem [ref=f2e355]:
                      - strong [ref=f2e356]: Pour un problème de paiement
                      - text: ", vous pouvez aussi saisir l'Observatoire de la qualité des services financiers."
                    - listitem [ref=f2e357]:
                      - strong [ref=f2e358]: Le droit sénégalais s'applique.
                      - text: Faute d'accord amiable, le litige va devant les tribunaux compétents du Sénégal.
                    - listitem [ref=f2e359]:
                      - strong [ref=f2e360]: Entre Event Village et un partenaire
                      - text: ", le tribunal de commerce de Dakar est compétent."
                - heading "Partie 2. Pour les clients" [level=2] [ref=f2e362]
                - generic [ref=f2e363]:
                  - heading "2.1 Les billets" [level=3] [ref=f2e364]
                  - heading "Acheter" [level=4] [ref=f2e365]
                  - list [ref=f2e366]:
                    - listitem [ref=f2e367]: Il faut un compte actif et un numéro vérifié par SMS. C'est aussi vrai pour un billet gratuit.
                    - listitem [ref=f2e368]: Un billet s'achète en ligne pendant la période de vente de sa catégorie. La vente peut continuer après le début de l'événement, jusqu'à sa fin.
                    - listitem [ref=f2e369]:
                      - strong [ref=f2e370]: Nombre de billets
                      - text: ": 10 au plus par commande, sauf autre limite fixée par l'organisateur (de 1 à 50)."
                    - listitem [ref=f2e371]:
                      - strong [ref=f2e372]: Billet gratuit
                      - text: ": la limite fixée par l'organisateur vaut pour tout votre compte. Il n'y a pas de frais de service."
                    - listitem [ref=f2e373]:
                      - strong [ref=f2e374]: Frais de service
                      - text: ": 5 % du prix de chaque billet, arrondis au franc supérieur."
                    - listitem [ref=f2e375]: Un billet payant coûte au moins 100 F CFA.
                  - heading "Votre billet" [level=4] [ref=f2e376]
                  - list [ref=f2e377]:
                    - listitem [ref=f2e378]:
                      - strong [ref=f2e379]: Il est dans « Mes billets ».
                      - text: Son QR code change toutes les 20 secondes. Une capture d'écran ne passe pas.
                    - listitem [ref=f2e380]:
                      - strong [ref=f2e381]: Sans réseau.
                      - text: Ouvrez votre billet avec du réseau avant d'arriver. De 24 heures avant le début jusqu'à la fin du contrôle des entrées, l'application garde des codes sur votre téléphone. Ils sont effacés quand vous vous déconnectez, quand vous transférez le billet, et quand ils expirent.
                    - listitem [ref=f2e382]:
                      - strong [ref=f2e383]: Le PDF
                      - text: "porte le numéro du billet et votre nom, sans QR code. Il ne suffit pas pour entrer seul : il faut aussi une pièce d'identité au nom du titulaire."
                    - listitem [ref=f2e384]:
                      - strong [ref=f2e385]: Un billet = une entrée.
                      - text: Une fois validé à l'entrée, il est « Utilisé ».
                  - heading "L'entrée" [level=4] [ref=f2e386]
                  - list [ref=f2e387]:
                    - listitem [ref=f2e388]: Présentez le QR code de l'application. S'il ne passe pas, donnez le numéro du billet et une pièce d'identité.
                    - listitem [ref=f2e389]: Le contrôleur voit votre nom, la catégorie et le prix du billet.
                    - listitem [ref=f2e390]: L'entrée peut être refusée pour un billet déjà utilisé, annulé, remboursé, d'un autre événement, d'une autre zone, ou en cours de transfert.
                    - listitem [ref=f2e391]: "L'organisateur fixe ses propres règles d'accès : âge, tenue, objets interdits. Elles sont dans les informations pratiques de l'événement."
                  - heading "Transférer un billet" [level=4] [ref=f2e392]
                  - list [ref=f2e393]:
                    - listitem [ref=f2e394]:
                      - text: Vous pouvez envoyer un billet
                      - strong [ref=f2e395]: gratuitement
                      - text: à un autre numéro.
                    - listitem [ref=f2e396]:
                      - text: La personne a
                      - strong [ref=f2e397]: 48 heures
                      - text: pour l'accepter. Il lui faut un compte avec un numéro vérifié.
                    - listitem [ref=f2e398]: Pendant ce temps, le billet est « Transfert en cours » et ne passe pas à l'entrée.
                    - listitem [ref=f2e399]: Impossible de transférer un billet déjà utilisé, ou d'en transférer un vers son propre numéro.
                    - listitem [ref=f2e400]:
                      - text: En cas de remboursement,
                      - strong [ref=f2e401]: l'argent revient à l'acheteur d'origine
                      - text: ", pas au détenteur."
                  - heading "Les invitations" [level=4] [ref=f2e402]
                  - paragraph [ref=f2e403]: L'organisateur peut vous offrir un billet en l'envoyant à votre numéro. Vous le trouvez dans « Mes billets », onglet « Reçus ».
                  - heading "Annulation, report, changement" [level=4] [ref=f2e404]
                  - region "Ce qui arrive" [ref=f2e406]:
                    - table [ref=f2e407]:
                      - caption [ref=f2e408]: Ce qui arrive
                      - rowgroup [ref=f2e409]:
                        - row [ref=f2e410]:
                          - columnheader "Ce qui arrive" [ref=f2e411]
                          - columnheader "Ce que vous obtenez" [ref=f2e412]
                      - rowgroup [ref=f2e413]:
                        - row [ref=f2e414]:
                          - cell [ref=f2e415]:
                            - strong [ref=f2e417]: L'événement est annulé
                          - cell [ref=f2e418]:
                            - generic [ref=f2e419]:
                              - text: Remboursement
                              - strong [ref=f2e420]: automatique et total
                              - text: ", frais de service compris, sur le compte qui a payé. Vous êtes prévenu par SMS."
                        - row [ref=f2e421]:
                          - cell [ref=f2e422]:
                            - strong [ref=f2e424]: L'événement est reporté de plus de 24 heures
                          - cell [ref=f2e425]:
                            - generic [ref=f2e426]:
                              - text: Vous pouvez demander le remboursement total dans « Mes billets »,
                              - strong [ref=f2e427]: jusqu'au nouveau début
                              - text: . Sinon, votre billet reste valable à la nouvelle date.
                        - row [ref=f2e428]:
                          - cell [ref=f2e429]:
                            - strong [ref=f2e431]: L'événement est déplacé dans une autre ville
                          - cell [ref=f2e432]:
                            - generic [ref=f2e433]:
                              - text: "Même règle : remboursement total à votre demande dans « Mes billets »,"
                              - strong [ref=f2e434]: jusqu'au début
                              - text: . Sinon, votre billet reste valable.
                        - row [ref=f2e435]:
                          - cell "Report de 24 heures ou moins, date avancée, changement de lieu dans la même ville" [ref=f2e436]
                          - cell "Votre billet reste valable. Vous êtes prévenu. Pas de remboursement." [ref=f2e437]
                        - row [ref=f2e438]:
                          - cell [ref=f2e439]:
                            - generic [ref=f2e440]:
                              - strong [ref=f2e441]: L'événement est suspendu
                              - text: par Event Village
                          - 'cell "La vente s''arrête et le QR code n''est plus affiché. Vous êtes prévenu de la suite : reprise ou annulation." [ref=f2e442]'
                        - row [ref=f2e443]:
                          - cell [ref=f2e444]:
                            - strong [ref=f2e446]: Vous ne venez pas
                          - cell "Pas de remboursement." [ref=f2e447]
                        - row [ref=f2e448]:
                          - cell [ref=f2e449]:
                            - strong [ref=f2e451]: Vous changez d'avis
                          - cell "Pas de remboursement, sauf décision de l'organisateur." [ref=f2e452]
                  - list [ref=f2e453]:
                    - listitem [ref=f2e454]:
                      - strong [ref=f2e455]: Billet acheté au guichet, en espèces
                      - text: ": c'est l'organisateur qui vous rembourse, pas Event Village."
                    - listitem [ref=f2e456]:
                      - strong [ref=f2e457]: Billet gratuit ou invitation
                      - text: ": il est annulé, sans compensation."
                    - listitem [ref=f2e458]:
                      - strong [ref=f2e459]: L'organisateur
                      - text: peut rembourser un billet jusqu'à la fin de l'événement. Ensuite, seule l'équipe Event Village le peut.
                  - paragraph [ref=f2e460]:
                    - strong [ref=f2e461]: Pas de droit de rétractation.
                    - text: "Un billet est lié à une date : vous ne pouvez pas vous rétracter après l'achat. Avant de payer, vous le confirmez en cochant la case « Je comprends qu'il n'y a pas de droit de rétractation »."
                - generic [ref=f2e462]:
                  - heading "2.2 Les tables d'un événement" [level=3] [ref=f2e463]
                  - list [ref=f2e464]:
                    - listitem [ref=f2e465]: Une table est un lot de 2 à 20 places, vendu en une fois à un prix total.
                    - listitem [ref=f2e466]:
                      - strong [ref=f2e467]: Elle se paie en entier
                      - text: ", plus 5 % de frais de service."
                    - listitem [ref=f2e468]: 2 tables au plus par compte et par événement.
                    - listitem [ref=f2e469]: L'achat crée un billet par place, à votre nom. Vous envoyez ensuite les places à vos invités par transfert.
                    - listitem [ref=f2e470]: Le « minimum sur place » éventuel est une information de l'organisateur. Il n'est pas payé dans l'application.
                    - listitem [ref=f2e471]:
                      - strong [ref=f2e472]: Vous ne pouvez pas annuler.
                      - text: Toute la table est remboursée si la soirée est annulée, ou si elle est reportée de plus de 24 heures ou déplacée dans une autre ville et que vous le demandez avant le début, sans qu'aucune place ait servi.
                    - listitem [ref=f2e473]: Une place seule ne se rembourse jamais.
                    - listitem [ref=f2e474]:
                      - strong [ref=f2e475]: Pas de droit de rétractation
                      - text: ", comme pour les billets. Avant de payer, vous le confirmez en cochant une case."
                - generic [ref=f2e476]:
                  - heading "2.3 Les salles de fête" [level=3] [ref=f2e477]
                  - heading "Réserver" [level=4] [ref=f2e478]
                  - list [ref=f2e479]:
                    - listitem [ref=f2e480]: Il faut un compte actif. 3 réservations en attente de paiement au plus.
                    - listitem [ref=f2e481]: "Durée : de 1 à 30 jours, ou de 1 à 24 heures dans la même journée. Date dans les 18 mois."
                    - listitem [ref=f2e482]:
                      - strong [ref=f2e483]: Prix
                      - text: ": prix de la salle × durée, plus"
                      - strong [ref=f2e484]: 5 % de frais de service
                      - text: .
                    - listitem [ref=f2e485]:
                      - strong [ref=f2e486]: Acompte
                      - text: ": 30 % du prix, sauf autre règle de la salle. Les frais de service sont payés au prorata."
                    - listitem [ref=f2e487]:
                      - strong [ref=f2e488]: Solde
                      - text: ": dû"
                      - strong [ref=f2e489]: 7 jours avant
                      - text: la date. Si cette date tombe dans moins de 24 heures, vous payez tout en une fois. Vous pouvez toujours tout payer tout de suite. Vous recevez un rappel 3 jours et 1 jour avant l'échéance.
                    - listitem [ref=f2e490]:
                      - strong [ref=f2e491]: La réservation est confirmée dès le paiement
                      - text: de l'acompte ou du total.
                  - heading "Le solde non payé" [level=4] [ref=f2e492]
                  - paragraph [ref=f2e493]: Si le solde n'est pas payé à l'échéance, la réservation est annulée. Le remboursement suit la règle d'annulation de la salle, calculée au jour de l'échéance.
                  - heading "Le droit de rétractation" [level=4] [ref=f2e494]
                  - paragraph [ref=f2e495]:
                    - text: Pendant
                    - strong [ref=f2e496]: 7 jours ouvrables
                    - text: après votre réservation, vous pouvez l'annuler et être
                    - strong [ref=f2e497]: remboursé en entier
                    - text: ", frais de service compris, tant que le début est à plus de 7 jours ouvrables. Ensuite, la règle d'annulation de la salle s'applique. Les jours ouvrables vont du lundi au samedi."
                  - heading "Annuler" [level=4] [ref=f2e498]
                  - paragraph [ref=f2e499]:
                    - text: Chaque salle choisit l'une de ces trois règles.
                    - strong [ref=f2e500]: Elle est affichée avant de payer
                    - text: et ne change plus pour votre réservation.
                  - region "Règle" [ref=f2e502]:
                    - table [ref=f2e503]:
                      - caption [ref=f2e504]: Règle
                      - rowgroup [ref=f2e505]:
                        - row [ref=f2e506]:
                          - columnheader "Règle" [ref=f2e507]
                          - columnheader "100 % rendu si vous annulez au moins…" [ref=f2e508]
                          - columnheader "50 % rendu si vous annulez au moins…" [ref=f2e509]
                          - columnheader "Ensuite" [ref=f2e510]
                      - rowgroup [ref=f2e511]:
                        - row [ref=f2e512]:
                          - cell "Souple" [ref=f2e513]
                          - cell "7 jours avant" [ref=f2e514]
                          - cell "à tout moment avant le début" [ref=f2e515]
                          - cell "—" [ref=f2e516]
                        - row [ref=f2e517]:
                          - cell "Modérée" [ref=f2e518]
                          - cell "30 jours avant" [ref=f2e519]
                          - cell "7 jours avant" [ref=f2e520]
                          - cell "rien" [ref=f2e521]
                        - row [ref=f2e522]:
                          - cell "Stricte" [ref=f2e523]
                          - cell "—" [ref=f2e524]
                          - cell "30 jours avant" [ref=f2e525]
                          - cell "rien" [ref=f2e526]
                  - list [ref=f2e527]:
                    - listitem [ref=f2e528]: « 7 jours avant » veut dire 7 × 24 heures avant l'heure de début.
                    - listitem [ref=f2e529]:
                      - text: Le pourcentage s'applique à
                      - strong [ref=f2e530]: tout ce que vous avez payé
                      - text: ", frais de service compris."
                    - listitem [ref=f2e531]: Après le début, l'annulation passe par le support.
                    - listitem [ref=f2e532]:
                      - strong [ref=f2e533]: Si la salle ou Event Village annule
                      - text: ": remboursement de 100 %, avec le motif."
                    - listitem [ref=f2e534]:
                      - strong [ref=f2e535]: Paiement arrivé alors que la date n'est plus libre
                      - text: ": remboursement total."
                  - paragraph [ref=f2e536]: Une case « J'ai lu les conditions d'annulation » est à cocher avant de payer. Votre réponse est gardée avec la réservation.
                - generic [ref=f2e537]:
                  - heading "2.4 Les tables de restaurant" [level=3] [ref=f2e538]
                  - list [ref=f2e539]:
                    - listitem [ref=f2e540]: Réservation de 1 à 50 personnes, dans les 90 jours. Un créneau dure 2 heures, sauf autre règle de l'établissement.
                    - listitem [ref=f2e541]:
                      - strong [ref=f2e542]: Acompte
                      - text: ": seulement si l'établissement en demande un, par personne, plus 5 % de frais de service sur l'acompte."
                    - listitem [ref=f2e543]:
                      - strong [ref=f2e544]: Confirmation
                      - text: ": automatique, ou par l'établissement sous 2 heures. S'il refuse ou ne répond pas : 100 % rendu."
                    - listitem [ref=f2e545]:
                      - strong [ref=f2e546]: Vous annulez au moins 2 heures avant
                      - text: ": acompte et frais rendus."
                      - strong [ref=f2e547]: Moins de 2 heures avant
                      - text: ": rien n'est rendu."
                    - listitem [ref=f2e548]:
                      - strong [ref=f2e549]: L'établissement ou Event Village annule
                      - text: ": 100 % rendu."
                    - listitem [ref=f2e550]:
                      - strong [ref=f2e551]: Vous êtes en retard ou absent
                      - text: ": la table est gardée 30 minutes. Ensuite, la réservation est close comme « absent » et"
                      - strong [ref=f2e552]: l'acompte n'est pas rendu
                      - text: . Si vous êtes bien venu, signalez-le au support.
                - generic [ref=f2e553]:
                  - heading "2.5 Les commandes de repas" [level=3] [ref=f2e554]
                  - heading "Commander" [level=4] [ref=f2e555]
                  - list [ref=f2e556]:
                    - listitem [ref=f2e557]: Il faut un compte actif.
                    - listitem [ref=f2e558]:
                      - text: "Selon le restaurant :"
                      - strong [ref=f2e559]: livraison
                      - text: ","
                      - strong [ref=f2e560]: retrait sur place
                      - text: ou
                      - strong [ref=f2e561]: repas servi sur place
                      - text: .
                    - listitem [ref=f2e562]: En livraison, le restaurant fixe ses zones, ses frais de livraison et un minimum de commande. Votre adresse et votre téléphone sont obligatoires.
                    - listitem [ref=f2e563]:
                      - strong [ref=f2e564]: Frais de service
                      - text: ": 5 % de ce que vous payez en ligne, livraison comprise."
                    - listitem [ref=f2e565]:
                      - strong [ref=f2e566]: Paiement
                      - text: ", selon le restaurant : tout en ligne, un acompte en ligne (30 % en général), ou tout à la remise. Si vous payez plus tard le reste en ligne, ce reste porte aussi des frais de service : leur montant est affiché avant de commander."
                    - listitem [ref=f2e567]: Alcool et tabac ne se commandent pas en ligne.
                    - listitem [ref=f2e568]:
                      - strong [ref=f2e569]: Si un prix change avant le paiement
                      - text: ", rien n'est commandé : vous vérifiez d'abord."
                    - listitem [ref=f2e570]:
                      - strong [ref=f2e571]: Allergènes
                      - text: ": le restaurant les indique s'il le souhaite. Sinon, la fiche affiche « Allergènes non indiqués : demandez au restaurant ». En cas d'allergie, appelez-le avant de commander."
                  - heading "Le restaurant répond" [level=4] [ref=f2e572]
                  - list [ref=f2e573]:
                    - listitem [ref=f2e574]:
                      - text: La commande part au restaurant
                      - strong [ref=f2e575]: une fois payée
                      - text: (tout de suite si vous payez à la remise). Non payée en 15 minutes, elle est annulée sans frais.
                    - listitem [ref=f2e576]:
                      - text: Le restaurant a
                      - strong [ref=f2e577]: 15 minutes
                      - text: "pour accepter. S'il refuse ou ne répond pas :"
                      - strong [ref=f2e578]: 100 % rendu
                      - text: .
                    - listitem [ref=f2e579]: "S'il manque un produit, le restaurant ne peut pas changer la commande : il la refuse ou l'annule en entier, et vous êtes remboursé."
                  - heading "Annuler" [level=4] [ref=f2e580]
                  - list [ref=f2e581]:
                    - listitem [ref=f2e582]:
                      - strong [ref=f2e583]: Vous
                      - text: "pouvez annuler gratuitement tant que la préparation n'a pas commencé : 100 % rendu, frais compris. Ensuite, ce n'est plus possible."
                    - listitem [ref=f2e584]:
                      - strong [ref=f2e585]: Le restaurant ou Event Village
                      - text: "peut annuler avec un motif : 100 % rendu."
                  - heading "Recevoir" [level=4] [ref=f2e586]
                  - list [ref=f2e587]:
                    - listitem [ref=f2e588]:
                      - text: La remise se fait contre un
                      - strong [ref=f2e589]: code à 4 chiffres
                      - text: envoyé par SMS au numéro de votre compte. Ne le donnez qu'au moment de recevoir votre commande.
                    - listitem [ref=f2e590]: Le livreur voit votre adresse, votre téléphone et vos consignes seulement quand la commande est en route. Il ne voit pas votre nom.
                    - listitem [ref=f2e591]: Un reste à payer se règle à la remise.
                    - listitem [ref=f2e592]:
                      - strong [ref=f2e593]: Retrait sur place
                      - text: ": vous êtes prévenu quand c'est prêt, puis 2 heures avant la fin du délai."
                      - strong [ref=f2e594]: Une commande non retirée 24 heures après l'heure prévue est close sans remboursement.
                    - listitem [ref=f2e595]:
                      - strong [ref=f2e596]: Vous êtes absent à la livraison
                      - text: ": le livreur vous appelle deux fois et attend 30 minutes. Ensuite, l'équipe Event Village décide de ce qui vous est rendu : tout, une partie ou rien. Vous recevez sa décision et son motif."
                  - heading "Un problème avec la commande" [level=4] [ref=f2e597]
                  - paragraph [ref=f2e598]: "Retard, commande incomplète, erreur : signalez-le dans la page de la commande, jusqu'à 48 heures après la remise. L'équipe vous répond par écrit."
                  - paragraph [ref=f2e599]:
                    - strong [ref=f2e600]: Droit de rétractation.
                    - text: "Un repas se gâte vite : il n'ouvre pas de droit de rétractation."
                - heading "Partie 3. Pour les partenaires et leurs équipes" [level=2] [ref=f2e602]
                - generic [ref=f2e603]:
                  - heading "3.1 Devenir partenaire" [level=3] [ref=f2e604]
                  - list [ref=f2e605]:
                    - listitem [ref=f2e606]:
                      - text: "Le dossier demande : raison sociale, nom commercial, description, adresse, ville, activités, prénom et nom du gérant, téléphone, email, mot de passe,"
                      - strong [ref=f2e607]: pièce d'identité du gérant
                      - text: et
                      - strong [ref=f2e608]: document de l'entreprise
                      - text: . Le NINEA et le RCCM sont facultatifs.
                    - listitem [ref=f2e609]: Le gérant confirme avoir 18 ans ou plus et accepte ces conditions en cochant deux cases.
                    - listitem [ref=f2e610]:
                      - text: L'équipe Event Village examine le dossier. Elle peut le
                      - strong [ref=f2e611]: valider
                      - text: ou le
                      - strong [ref=f2e612]: refuser
                      - text: avec un motif.
                    - listitem [ref=f2e613]: Seul un partenaire validé peut créer un événement et retirer de l'argent. Une salle n'est visible qu'après validation de sa fiche par l'équipe.
                  - paragraph [ref=f2e614]:
                    - strong [ref=f2e615]: Vos engagements.
                  - list [ref=f2e616]:
                    - listitem [ref=f2e617]: Donner des informations exactes et les tenir à jour.
                    - listitem [ref=f2e618]: "Détenir les autorisations nécessaires à votre activité : salle, sécurité, licences, hygiène."
                    - listitem [ref=f2e619]: Honorer chaque vente et chaque réservation faites par l'application.
                    - listitem [ref=f2e620]: Publier des textes et des images dont vous avez les droits. Vous autorisez Event Village à les afficher et à les diffuser pour promouvoir votre offre, pendant le partenariat.
                    - listitem [ref=f2e621]:
                      - text: Utiliser les données des clients
                      - strong [ref=f2e622]: seulement
                      - text: pour servir leur commande, et les protéger.
                  - paragraph [ref=f2e623]:
                    - strong [ref=f2e624]: Suspension.
                    - text: L'équipe peut suspendre un partenaire en cas de fraude, de plainte grave, de manquement à ces conditions ou de défaut d'autorisation. Ses événements publiés sont alors suspendus et il ne peut plus les modifier ni les annuler.
                - generic [ref=f2e625]:
                  - heading "3.2 Organisateurs d'événements" [level=3] [ref=f2e626]
                  - heading "Créer et publier" [level=4] [ref=f2e627]
                  - list [ref=f2e628]:
                    - listitem [ref=f2e629]:
                      - text: "Un événement passe par ces étapes :"
                      - strong [ref=f2e630]: Brouillon
                      - text: ","
                      - strong [ref=f2e631]: En attente de validation
                      - text: ","
                      - strong [ref=f2e632]: Validé
                      - text: (par l'équipe),
                      - strong [ref=f2e633]: Publié
                      - text: . L'équipe peut le refuser avec un motif.
                    - listitem [ref=f2e634]: Vous fixez les catégories, leurs prix, leurs quantités et leurs limites par commande.
                    - listitem [ref=f2e635]:
                      - text: Après publication, vous pouvez changer le titre, la date, l'heure et le lieu. Les détenteurs de billets sont prévenus.
                      - strong [ref=f2e636]: Un report de plus de 24 heures, ou un déplacement dans une autre ville, leur ouvre le droit au remboursement
                      - text: (2.1).
                  - heading "Annuler un événement" [level=4] [ref=f2e637]
                  - list [ref=f2e638]:
                    - listitem [ref=f2e639]: Vous pouvez annuler un événement validé ou publié. Vous écrivez un avis public pour les clients et un motif.
                    - listitem [ref=f2e640]:
                      - strong [ref=f2e641]: Tous les billets payés en ligne sont remboursés automatiquement
                      - text: ", frais de service compris."
                    - listitem [ref=f2e642]:
                      - strong [ref=f2e643]: Les billets vendus en espèces au guichet, c'est vous qui les remboursez.
                    - listitem [ref=f2e644]: Les sommes rendues sont reprises sur votre solde (3.6).
                    - listitem [ref=f2e645]:
                      - text: Quand l'annulation vient de vous,
                      - strong [ref=f2e646]: les frais réels d'envoi des remboursements
                      - text: facturés par le prestataire de paiement sont à votre charge.
                  - heading "Rembourser un billet" [level=4] [ref=f2e647]
                  - paragraph [ref=f2e648]: Vous pouvez rembourser un billet jusqu'à la fin de l'événement. Ensuite, seule l'équipe Event Village le peut.
                  - heading "Votre équipe et vos invités" [level=4] [ref=f2e649]
                  - list [ref=f2e650]:
                    - listitem [ref=f2e651]:
                      - text: Vous pouvez inviter des
                      - strong [ref=f2e652]: contrôleurs
                      - text: par leur numéro. Ils acceptent avant de rejoindre votre équipe.
                    - listitem [ref=f2e653]:
                      - text: Vous pouvez envoyer des
                      - strong [ref=f2e654]: invitations
                      - text: (billets offerts) à des numéros.
                    - listitem [ref=f2e655]:
                      - strong [ref=f2e656]: Vente au guichet
                      - text: ": un contrôleur de votre équipe, avec une caisse ouverte, vend en espèces au prix du billet. Cet argent ne passe pas par Event Village."
                  - heading "La liste des participants" [level=4] [ref=f2e657]
                  - paragraph [ref=f2e658]:
                    - text: "Vous voyez le nom, la catégorie, le statut et l'heure d'entrée de vos participants. Leur téléphone et leur email ne sont exportés que si vous choisissez une raison : information urgente, ou sécurité et accueil. Chaque export est enregistré."
                    - strong [ref=f2e659]: N'utilisez jamais ces données pour de la publicité.
                  - heading "Ce que vous recevez" [level=4] [ref=f2e660]
                  - list [ref=f2e661]:
                    - listitem [ref=f2e662]:
                      - strong [ref=f2e663]: Vous recevez le prix de vos billets.
                      - text: Event Village ne prend pas de commission sur les billets.
                    - listitem [ref=f2e664]: Les frais de service sont payés par l'acheteur et reviennent à Event Village.
                - generic [ref=f2e665]:
                  - heading "3.3 Salles de fête" [level=3] [ref=f2e666]
                  - list [ref=f2e667]:
                    - listitem [ref=f2e668]: L'équipe valide la fiche de la salle avant qu'elle soit visible.
                    - listitem [ref=f2e669]: "Vous fixez le prix (par jour ou par heure), l'acompte (pourcentage ou montant), et la règle d'annulation : Souple, Modérée ou Stricte (2.3)."
                    - listitem [ref=f2e670]:
                      - strong [ref=f2e671]: La réservation est confirmée dès le paiement
                      - text: ", sans votre accord. Tenez votre calendrier à jour."
                    - listitem [ref=f2e672]: "Le client dispose de 7 jours ouvrables de rétractation (2.3) : il est alors remboursé en entier."
                    - listitem [ref=f2e673]: Vous voyez le nom, le téléphone et les notes du client une fois l'acompte payé.
                    - listitem [ref=f2e674]:
                      - strong [ref=f2e675]: Si vous annulez
                      - text: ", le client est remboursé à 100 % et reçoit votre motif. Une fiche suspendue ne peut plus annuler : l'annulation passe par l'équipe."
                    - listitem [ref=f2e676]:
                      - text: "Commission d'Event Village :"
                      - strong [ref=f2e677]: 0 %
                      - text: à ce jour.
                - generic [ref=f2e678]:
                  - heading "3.4 Restaurants" [level=3] [ref=f2e679]
                  - list [ref=f2e680]:
                    - listitem [ref=f2e681]: Vous fixez votre carte, vos prix, vos modes de remise, vos zones de livraison, vos frais et minimums, vos règles de paiement.
                    - listitem [ref=f2e682]:
                      - strong [ref=f2e683]: Indiquez les allergènes
                      - text: de vos plats.
                    - listitem [ref=f2e684]:
                      - strong [ref=f2e685]: N'inscrivez jamais d'alcool ni de tabac
                      - text: à la vente en ligne.
                    - listitem [ref=f2e686]:
                      - text: Vous avez
                      - strong [ref=f2e687]: 15 minutes
                      - text: pour accepter une commande. Un refus ou une annulation doit être motivé ; le client est remboursé à 100 %.
                    - listitem [ref=f2e688]: La remise se fait contre le code du client.
                    - listitem [ref=f2e689]: Vous voyez l'adresse, le téléphone et les consignes du client tant que la commande est ouverte. Ils sont effacés 7 jours après la remise.
                    - listitem [ref=f2e690]:
                      - text: "Commission d'Event Village :"
                      - strong [ref=f2e691]: 0 %
                      - text: à ce jour.
                  - paragraph [ref=f2e692]:
                    - strong [ref=f2e693]: Tables de restaurant.
                    - text: Vous choisissez la confirmation automatique ou manuelle (réponse sous 2 heures), et l'acompte éventuel. Vous marquez l'arrivée du client. Sans arrivée marquée 30 minutes après l'heure, la réservation est close « absent » et l'acompte vous revient.
                - generic [ref=f2e694]:
                  - heading "3.5 Livreurs" [level=3] [ref=f2e695]
                  - list [ref=f2e696]:
                    - listitem [ref=f2e697]: Un livreur est une personne qui a déjà un compte et que le restaurant invite dans son équipe.
                    - listitem [ref=f2e698]:
                      - strong [ref=f2e699]: Event Village n'emploie pas les livreurs et ne les paie pas.
                      - text: "Le livreur dépend du restaurant, comme salarié ou comme indépendant : leur relation de travail ne concerne qu'eux."
                    - listitem [ref=f2e700]: Le livreur voit l'adresse, le téléphone et les consignes du client seulement pendant la livraison. Il ne les garde pas et ne les utilise pour rien d'autre.
                    - listitem [ref=f2e701]: Il remet la commande contre le code du client. Il encaisse le reste à payer en espèces et le remet au restaurant.
                    - listitem [ref=f2e702]: "Client absent : deux appels, puis 30 minutes d'attente avant de le signaler."
                - generic [ref=f2e703]:
                  - heading "3.6 L'argent des partenaires" [level=3] [ref=f2e704]
                  - paragraph [ref=f2e705]:
                    - strong [ref=f2e706]: Le circuit.
                    - text: Le client paie Event Village par SamirPay, établissement de paiement agréé par la BCEAO. Votre part est inscrite à votre
                    - strong [ref=f2e707]: solde
                    - text: . Elle reste chez le prestataire de paiement jusqu'à votre retrait. Un solde ne sert jamais à payer un achat.
                  - paragraph [ref=f2e708]:
                    - strong [ref=f2e709]: Quand l'argent est disponible.
                    - strong [ref=f2e710]: 48 heures après la fin
                    - text: de l'événement, de la réservation, ou de l'heure de remise prévue d'une commande.
                  - paragraph [ref=f2e711]:
                    - strong [ref=f2e712]: Retirer.
                  - list [ref=f2e713]:
                    - listitem [ref=f2e714]: Vers un numéro Wave ou Orange Money que vous saisissez. Un code SMS est envoyé au téléphone de votre compte pour confirmer.
                    - listitem [ref=f2e715]:
                      - strong [ref=f2e716]: "Minimum : 5 000 F CFA. Frais : 1 % du montant"
                      - text: ", arrondis au franc supérieur."
                    - listitem [ref=f2e717]:
                      - strong [ref=f2e718]: Vérifiez le numéro
                      - text: ": l'argent part tout de suite. Event Village ne répond pas d'un envoi vers un numéro mal saisi."
                    - listitem [ref=f2e719]: Un retrait refusé par l'opérateur revient à votre solde.
                  - paragraph [ref=f2e720]:
                    - strong [ref=f2e721]: Ce qui bloque un retrait.
                  - list [ref=f2e722]:
                    - listitem [ref=f2e723]: Un compte non actif ou un dossier non validé.
                    - listitem [ref=f2e724]: "Un événement suspendu : son argent est gelé."
                    - listitem [ref=f2e725]: "Un changement de numéro de téléphone : 24 heures d'attente."
                  - paragraph [ref=f2e726]:
                    - strong [ref=f2e727]: Les remboursements et la dette.
                    - text: Un remboursement reprend votre part sur votre solde. Si votre solde ne suffit pas, la différence devient une
                    - strong [ref=f2e728]: dette
                    - text: ", déduite de vos ventes suivantes."
                  - paragraph [ref=f2e729]:
                    - strong [ref=f2e730]: Vos documents.
                    - text: Un rapport de clôture par événement et un export comptable. Le client reçoit, pour chaque paiement, un reçu qui indique que la vente est faite en votre nom et pour votre compte.
                  - paragraph [ref=f2e731]:
                    - strong [ref=f2e732]: Les réglages.
                    - text: Les taux et délais de cette partie peuvent changer. Un changement ne s'applique jamais à une vente déjà faite. Vous êtes prévenu
                    - strong [ref=f2e733]: 30 jours
                    - text: avant.
                - generic [ref=f2e734]:
                  - heading "3.7 Contrôleurs" [level=3] [ref=f2e735]
                  - list [ref=f2e736]:
                    - listitem [ref=f2e737]: Un contrôleur rejoint l'équipe d'un organisateur après avoir accepté.
                    - listitem [ref=f2e738]: Il scanne les billets à la porte qui lui est confiée. Il voit le nom du titulaire, la catégorie et le prix.
                    - listitem [ref=f2e739]: Une entrée saisie à la main exige une pièce d'identité vérifiée.
                    - listitem [ref=f2e740]: Au guichet, il tient une caisse avec un code PIN et la clôture en fin de service.
                    - listitem [ref=f2e741]: Il garde pour lui les informations vues au contrôle.
                - heading "Partie 4. Le parrainage" [level=2] [ref=f2e743]
                - generic [ref=f2e744]:
                  - heading "4.1 Le principe" [level=3] [ref=f2e745]
                  - paragraph [ref=f2e746]:
                    - text: Chaque compte a un
                    - strong [ref=f2e747]: code de parrainage
                    - text: . Quand une personne s'inscrit avec votre code, elle devient votre
                    - strong [ref=f2e748]: filleul
                    - text: . Vous gagnez alors une
                    - strong [ref=f2e749]: commission
                    - text: sur ses achats en ligne, payée par Event Village.
                  - list [ref=f2e750]:
                    - listitem [ref=f2e751]: "Tout compte actif peut parrainer : client ou partenaire."
                    - listitem [ref=f2e752]: Un filleul n'a qu'un parrain. On ne peut pas se parrainer soi-même.
                    - listitem [ref=f2e753]:
                      - text: Le code se donne
                      - strong [ref=f2e754]: à l'inscription
                      - text: . Il ne s'ajoute pas après.
                - generic [ref=f2e755]:
                  - heading "4.2 Combien" [level=3] [ref=f2e756]
                  - paragraph [ref=f2e757]:
                    - strong [ref=f2e758]: La commission n'est pas calculée sur le prix payé par le filleul.
                    - text: Elle est calculée sur
                    - strong [ref=f2e759]: ce que gagne Event Village
                    - text: "sur l'achat : les frais de service, moins les frais de l'opérateur de paiement, plus la commission éventuelle du partenaire."
                  - region "Vous êtes…" [ref=f2e761]:
                    - table [ref=f2e762]:
                      - caption [ref=f2e763]: Vous êtes…
                      - rowgroup [ref=f2e764]:
                        - row [ref=f2e765]:
                          - columnheader "Vous êtes…" [ref=f2e766]
                          - columnheader "Votre filleul est…" [ref=f2e767]
                          - columnheader "Votre commission" [ref=f2e768]
                          - columnheader "Pendant" [ref=f2e769]
                      - rowgroup [ref=f2e770]:
                        - row [ref=f2e771]:
                          - cell "Parrain" [ref=f2e772]
                          - cell "un client" [ref=f2e773]
                          - cell "5 %" [ref=f2e774]
                          - cell "12 mois" [ref=f2e775]
                        - row [ref=f2e776]:
                          - cell "Parrain" [ref=f2e777]
                          - cell "un partenaire" [ref=f2e778]
                          - cell "7 %" [ref=f2e779]
                          - cell "24 mois" [ref=f2e780]
                        - row [ref=f2e781]:
                          - cell "Ambassadeur" [ref=f2e782]
                          - cell "un client" [ref=f2e784]
                          - cell "7 %" [ref=f2e785]
                          - cell "24 mois" [ref=f2e786]
                        - row [ref=f2e787]:
                          - cell "Ambassadeur" [ref=f2e788]
                          - cell "un partenaire" [ref=f2e789]
                          - cell "10 %" [ref=f2e790]
                          - cell "36 mois" [ref=f2e791]
                  - list [ref=f2e792]:
                    - listitem [ref=f2e793]:
                      - strong [ref=f2e794]: Le parrain de votre parrain
                      - text: reçoit aussi 2 % (3 % d'un ambassadeur vers un partenaire).
                    - listitem [ref=f2e795]:
                      - strong [ref=f2e796]: Filleul partenaire
                      - text: "(inscrit avec votre code comme partenaire) : la commission porte sur ses ventes en ligne, en plus de ses propres achats."
                    - listitem [ref=f2e797]:
                      - text: La durée court
                      - strong [ref=f2e798]: depuis l'inscription du filleul
                      - text: . Les taux et la durée sont fixés ce jour-là.
                    - listitem [ref=f2e799]: Sur un même achat, le total des commissions ne dépasse jamais ce que gagne Event Village.
                    - listitem [ref=f2e800]:
                      - text: Le statut
                      - strong [ref=f2e801]: Ambassadeur
                      - text: est donné par Event Village.
                - generic [ref=f2e802]:
                  - heading "4.3 Quand vous pouvez la retirer" [level=3] [ref=f2e803]
                  - list [ref=f2e804]:
                    - listitem [ref=f2e805]:
                      - text: La commission devient disponible
                      - strong [ref=f2e806]: 7 jours après la fin
                      - text: de l'événement, de la réservation ou de la commande.
                    - listitem [ref=f2e807]:
                      - text: "Elle se retire comme l'argent des partenaires :"
                      - strong [ref=f2e808]: minimum 5 000 F CFA, frais de 1 %
                      - text: ", vers Wave ou Orange Money, avec un code SMS."
                    - listitem [ref=f2e809]: Les commissions d'un événement suspendu sont gelées.
                - generic [ref=f2e810]:
                  - heading "4.4 Pas de commission" [level=3] [ref=f2e811]
                  - list [ref=f2e812]:
                    - listitem [ref=f2e813]: Sur un achat payé avec votre propre numéro, ou un numéro que vous avez déjà utilisé.
                    - listitem [ref=f2e814]: Sur un achat fait chez vous ou par votre équipe.
                    - listitem [ref=f2e815]: Entre comptes liés par un même numéro.
                    - listitem [ref=f2e816]: Sur un achat payé au guichet en espèces.
                - generic [ref=f2e817]:
                  - heading "4.5 Remboursement et fraude" [level=3] [ref=f2e818]
                  - list [ref=f2e819]:
                    - listitem [ref=f2e820]:
                      - strong [ref=f2e821]: Si l'achat du filleul est remboursé
                      - text: ", la commission est annulée, ou réduite si le remboursement est partiel. Si elle était déjà versée, elle est déduite de vos commissions suivantes."
                    - listitem [ref=f2e822]:
                      - strong [ref=f2e823]: En cas de fraude
                      - text: (faux comptes, achats fictifs), Event Village peut annuler les commissions concernées et suspendre le compte. L'annulation est décidée par le super-administrateur, avec un motif, et le parrain en est prévenu.
                - heading "Partie 5. L'essai gratuit, les abonnements et la mise en avant" [level=2] [ref=f2e825]
                - generic [ref=f2e826]:
                  - heading "5.1 L'essai gratuit" [level=3] [ref=f2e827]
                  - list [ref=f2e828]:
                    - listitem [ref=f2e829]:
                      - text: Un partenaire validé peut démarrer
                      - strong [ref=f2e830]: une seule fois
                      - text: un essai gratuit de
                      - strong [ref=f2e831]: 60 jours
                      - text: (90 jours pour un partenaire « fondateur »).
                    - listitem [ref=f2e832]: Il ne prélève rien et ne se transforme pas tout seul en offre payante.
                    - listitem [ref=f2e833]: "À la fin de l'essai, le partenaire ne perd rien d'essentiel : ses événements, ses ventes, son solde et ses retraits continuent."
                - generic [ref=f2e834]:
                  - heading "5.2 Les abonnements" [level=3] [ref=f2e835]
                  - paragraph [ref=f2e836]:
                    - strong [ref=f2e837]: Aucune offre payante ne se souscrit aujourd'hui dans l'application.
                    - text: Pour changer d'offre, le partenaire contacte l'équipe.
                - generic [ref=f2e838]:
                  - heading "5.3 La mise en avant" [level=3] [ref=f2e839]
                  - list [ref=f2e840]:
                    - listitem [ref=f2e841]:
                      - strong [ref=f2e842]: La mise en avant payante n'est pas proposée.
                    - listitem [ref=f2e843]:
                      - text: Les événements
                      - strong [ref=f2e844]: « À la une »
                      - text: sont choisis par l'équipe Event Village, gratuitement, pour leur intérêt. Personne ne paie pour y figurer.
            - paragraph [ref=f2e845]: Version 1.0 du 29/11/2026.
  - contentinfo [ref=f2e847]:
    - heading "Pied de page" [level=2] [ref=f2e848]
    - generic [ref=f2e849]:
      - generic [ref=f2e850]:
        - paragraph [ref=f2e851]: Event Village
        - paragraph [ref=f2e852]: Billets, salles et tables au Sénégal.
      - navigation "Sortir" [ref=f2e853]:
        - paragraph [ref=f2e854]: Sortir
        - list [ref=f2e855]:
          - listitem [ref=f2e856]:
            - link "Explorer" [ref=f2e857] [cursor=pointer]:
              - /url: /explore
          - listitem [ref=f2e858]:
            - link "Ce week-end" [ref=f2e859] [cursor=pointer]:
              - /url: /explore?quand=weekend
          - listitem [ref=f2e860]:
            - link "Gratuits" [ref=f2e861] [cursor=pointer]:
              - /url: /explore?gratuit=1
      - navigation "Réserver" [ref=f2e862]:
        - paragraph [ref=f2e863]: Réserver
        - list [ref=f2e864]:
          - listitem [ref=f2e865]:
            - link "Salles de fête" [ref=f2e866] [cursor=pointer]:
              - /url: /halls
          - listitem [ref=f2e867]:
            - link "Restaurants et tables" [ref=f2e868] [cursor=pointer]:
              - /url: /tables
      - navigation "Professionnels" [ref=f2e869]:
        - paragraph [ref=f2e870]: Professionnels
        - list [ref=f2e871]:
          - listitem [ref=f2e872]:
            - link "Vendre mes billets" [ref=f2e873] [cursor=pointer]:
              - /url: /partner/register
          - listitem [ref=f2e874]:
            - link "Proposer ma salle" [ref=f2e875] [cursor=pointer]:
              - /url: /partner/register
      - navigation "Aide" [ref=f2e876]:
        - paragraph [ref=f2e877]: Aide
        - list [ref=f2e878]:
          - listitem [ref=f2e879]:
            - link "Aide et contact" [ref=f2e880] [cursor=pointer]:
              - /url: /aide
          - listitem [ref=f2e882]:
            - link "Conditions" [ref=f2e883] [cursor=pointer]:
              - /url: /conditions
          - listitem [ref=f2e884]:
            - link "Confidentialité" [ref=f2e885] [cursor=pointer]:
              - /url: /confidentialite
          - listitem [ref=f2e886]:
            - link "Mentions légales" [ref=f2e887] [cursor=pointer]:
              - /url: /mentions-legales
    - paragraph [ref=f2e888]:
      - generic [ref=f2e889]: © Event Village 2026
  - alert [ref=f2e890]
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
      |                                                                                        ^ Error: contrôles responsive de conditions-version (sombre)
  140 |                 });
  141 |             }
  142 |         });
  143 |     }
  144 | }
  145 | 
```
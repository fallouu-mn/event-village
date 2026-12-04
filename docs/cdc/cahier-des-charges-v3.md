**CAHIER DES CHARGES FONCTIONNEL ET FONCTIONNELLE**

**EVENT VILLAGE**

**Plateforme digitale de découverte, réservation, commande, vente et
animation de l'écosystème événementiel**

**VERSION 3.0 — AOÛT 2026**

**Document consolidé**

**HISTORIQUE DES VERSIONS**

| **Version** | **Date**      | **Objet**                                                                                    |
|-------------|---------------|----------------------------------------------------------------------------------------------|
| V1.0        | 11 août 2026  | Cahier des charges initial                                                                   |
| V2.0        | 12 août 2026  | Ajout Commande & Vente, premiers ajustements économiques                                     |
| V2.5        | 13 août 2026  | Refonte du parrainage et du modèle économique                                                |
| **V3.0**    | **Août 2026** | **Version consolidée : services, finance, parrainage, Ambassadeurs, tarifs et chronogramme** |

**SOMMAIRE**

**PARTIE I — VISION ET PÉRIMÈTRE**

1.  Présentation générale

2.  Problématique

3.  Vision

4.  Objectifs

5.  Périmètre

6.  Principes fondamentaux

**PARTIE II — UTILISATEURS ET RÔLES**

7.  Types d'utilisateurs

8.  Client

9.  Partenaire Business

10. Administrateur

11. Contrôleur

12. Superadministrateur

13. Ambassadeur / Influenceur

**PARTIE III — COMPTE CLIENT**

14. Création du compte

15. Profil Client

16. Recherche

17. Découverte

18. Réservations

19. Commandes

20. Tickets

21. Historique

22. Notifications

**PARTIE IV — ESPACE PARTENAIRE**

23. Inscription

24. Validation

25. Période d'essai

26. Packs

27. Tarification

28. Page professionnelle

29. Tableau de bord

**PARTIE V — ÉVÉNEMENTS**

30. Création

31. Publication

32. Programme

33. Informations pratiques

34. Services associés

**PARTIE VI — TICKETING**

35. Création des tickets

36. Vente

37. Frais de service

38. Paiement

39. QR Code

40. Contrôle

41. Remboursement

**PARTIE VII — RÉSERVATION DE SALLES**

42. Catalogue

43. Disponibilités

44. Réservation

45. Paiement

46. Acompte

47. Moratoire

48. Annulation

**PARTIE VIII — RÉSERVATION DE TABLES**

49. Principe

50. Restaurant

51. Événement

52. Disponibilité

53. Réservation

54. Acompte

55. Paiement hors plateforme

**PARTIE IX — COMMANDE ET VENTE**

56. Présentation

57. Partenaires concernés

58. Catalogue

59. Plat du jour

60. Prix

61. Disponibilité

62. Panier

63. Commande

64. Paiement intégral

65. Acompte

66. Paiement différé

67. Livraison

68. Retrait

69. Sur place

70. Notifications

71. Produits interdits

72. Annulation

73. Statistiques

**PARTIE X — PAIEMENTS ET FINANCES**

74. Principes

75. Paiement Event Village

76. Paiement hors plateforme

77. Frais agrégateur

78. Modèle financier des services Event Village

79. Modèle financier du ticketing

80. Revenu net Event Village

81. Soldes

82. Remboursements

83. Retraits

84. Rapprochement financier

**PARTIE XI — PARRAINAGE**

85. Principe

86. Parrainage Client

87. Parrainage Prestataire

88. Deux liens distincts

89. Attribution

90. Génération 1

91. Génération 2

92. Base de calcul

93. Exemple abonnement

94. Exemple ticketing

95. Taux Client standard

96. Taux Prestataire

97. Ambassadeur / Influenceur

98. Personnalisation par Superadmin

99. Durée

100. Transactions éligibles

101. Transactions exclues

102. Commissions en attente

103. Remboursement

104. Anti-fraude

105. Retrait

106. Historique

**PARTIE XII — MODÈLE ÉCONOMIQUE**

107. Principes

108. Services gratuits

109. Services transactionnels

110. Abonnements

111. Ticketing

112. Réservation de tables

113. Réservation de salles

114. Commandes

115. Produits exposés uniquement

116. Promotion

117. Communication

118. Retraits

119. Coût du parrainage

**PARTIE XIII — COMMUNICATION**

120. Animation

121. Profils d'animation

122. Création

123. Destinataires

124. Canaux

125. Contrôle

126. Tarification

**PARTIE XIV — ADMINISTRATION**

127. Back-office

128. Gestion des utilisateurs

129. Gestion des partenaires

130. Gestion des services

131. Gestion financière

132. Gestion du parrainage

133. Gestion des Ambassadeurs

134. Journal d'activité

**PARTIE XV — DONNÉES ET API**

135. Données Client

136. Données Partenaire

137. Données Événement

138. Données Ticket

139. Données Réservation

140. Données Produit

141. Données Commande

142. Données financières

143. Données Parrainage

144. API

**PARTIE XVI — AUTOMATISATION**

145. Comptes

146. Réservations

147. Commandes

148. Paiements

149. Parrainage

150. Communications

**PARTIE XVII — SÉCURITÉ**

151. Authentification

152. Permissions

153. OTP

154. QR Code

155. Protection des données

156. Traçabilité

**PARTIE XVIII — STATISTIQUES**

157. Client

158. Partenaire

159. Commandes

160. Événements

161. Finance

162. Parrainage

163. Superadministrateur

**PARTIE XIX — CHRONOGRAMME**

164. Principe

165. Phase 0

166. Phase 1

167. Phase 2

168. Phase 3

169. Phase 4

170. Phase 5

171. Phase 6

172. Phase 7

173. Phase 8

174. Phase 9

175. Phase 10

176. Phase 11

177. Phase 12

**PARTIE XX — ARCHITECTURE GLOBALE**

178. Architecture fonctionnelle

179. Parcours Client

180. Parcours Partenaire

181. Parcours financier

182. Parcours parrainage

**PARTIE XXI — RÈGLES MÉTIER**

183. Règles générales

184. Règles financières

185. Règles de parrainage

186. Règles de commande

187. Règles de réservation

**PARTIE XXII — LIVRABLES**

188. Livrables techniques

189. Livrables fonctionnels

190. Tests

191. Déploiement

**PARTIE XXIII — VISION FINALE**

192. Vision Event Village

**PARTIE I — VISION ET PÉRIMÈTRE**

**1. PRÉSENTATION GÉNÉRALE**

Event Village est une plateforme digitale Web et Mobile destinée à
centraliser l'écosystème événementiel et les services associés.

Elle permet notamment :

- de découvrir des événements ;

- rechercher des restaurants ;

- rechercher des salles ;

- découvrir des prestataires ;

- réserver ;

- acheter des tickets ;

- réserver des tables ;

- commander des produits ;

- payer ;

- gérer les livraisons ;

- communiquer ;

- promouvoir ;

- parrainer.

Le principe fondamental est :

**UN COMPTE → PLUSIEURS SERVICES**

Un Partenaire n'a pas besoin de créer plusieurs comptes pour exercer
plusieurs activités. Le document source prévoit déjà cette logique de
plateforme unique et modulaire.

**2. PROBLÉMATIQUE**

**Côté Client**

Le Client rencontre notamment :

- difficulté à identifier les prestataires ;

- informations dispersées ;

- manque de visibilité sur les prix ;

- difficulté à connaître les disponibilités ;

- difficulté à réserver ;

- difficulté à commander ;

- moyens de paiement dispersés.

**Côté Partenaire**

Le Partenaire rencontre :

- manque de visibilité ;

- gestion manuelle ;

- difficulté à vendre en ligne ;

- difficulté à gérer les réservations ;

- difficulté à communiquer ;

- absence d'outils statistiques.

**3. VISION**

Event Village ambitionne de devenir :

**Une plateforme de référence permettant de découvrir, réserver,
acheter, commander et gérer les services liés à l'événementiel et aux
loisirs.**

**4. OBJECTIFS**

La plateforme doit permettre :

1.  La découverte.

2.  La recherche.

3.  La réservation.

4.  La billetterie.

5.  La commande.

6.  Le paiement.

7.  La livraison.

8.  Le contrôle.

9.  La communication.

10. La promotion.

11. Le parrainage.

12. La monétisation.

13. Le reporting.

**5. PÉRIMÈTRE**

Event Village comprend :

- événements ;

- tickets ;

- salles ;

- tables ;

- restaurants ;

- produits ;

- commandes ;

- livraison ;

- paiement ;

- communication ;

- parrainage ;

- administration ;

- statistiques.

**6. PRINCIPES FONDAMENTAUX**

**Principe 1**

**Un Client = un compte.**

**Principe 2**

**Un Partenaire = un compte pouvant gérer plusieurs activités.**

**Principe 3**

**Le Parrainage est une fonctionnalité du Client.**

**Principe 4**

**L'Ambassadeur est un Client et non un profil séparé.**

**Principe 5**

**Les paiements Event Village sont distincts des paiements hors
plateforme.**

**Principe 6**

**Le calcul du parrainage est basé sur le revenu net éligible d'Event
Village.**

**PARTIE II — UTILISATEURS ET RÔLES**

**7. TYPES D'UTILISATEURS**

Event Village comprend :

- Client ;

- Partenaire Business ;

- Administrateur ;

- Contrôleur ;

- Superadministrateur.

**8. CLIENT**

Le Client peut :

- rechercher ;

- réserver ;

- acheter ;

- commander ;

- payer ;

- recevoir ;

- consulter son historique ;

- parrainer ;

- recevoir des commissions.

**9. PARTENAIRE BUSINESS**

Le Partenaire peut être :

- restaurant ;

- traiteur ;

- salle ;

- organisateur ;

- prestataire ;

- pâtisserie ;

- établissement alimentaire ;

- autre activité autorisée.

Un même Partenaire peut cumuler plusieurs activités.

Le module Commande & Vente du document source prévoit notamment les
restaurants, traiteurs, pâtisseries, établissements alimentaires et
autres prestataires autorisés.

**10. ADMINISTRATEUR**

L'Administrateur gère uniquement les fonctionnalités qui lui sont
attribuées.

**11. CONTRÔLEUR**

Le Contrôleur peut notamment :

- scanner les QR Codes ;

- vérifier les tickets ;

- vérifier les réservations ;

- enregistrer certaines opérations ;

- confirmer certaines arrivées ;

- enregistrer un paiement hors plateforme selon permission.

**12. SUPERADMINISTRATEUR**

Le Superadministrateur dispose de tous les droits.

Il peut notamment :

- gérer les utilisateurs ;

- gérer les partenaires ;

- créer des Administrateurs ;

- créer d'autres Superadministrateurs ;

- gérer les permissions ;

- gérer les services ;

- gérer les paiements ;

- gérer les tarifs ;

- gérer les commissions ;

- gérer le parrainage ;

- désigner des Ambassadeurs ;

- personnaliser les taux ;

- personnaliser les durées ;

- consulter les statistiques.

**13. AMBASSADEUR / INFLUENCEUR**

**RÈGLE FONDAMENTALE**

**L'Ambassadeur est un CLIENT.**

Il ne constitue :

- ni un nouveau rôle ;

- ni un nouveau profil ;

- ni un nouveau type de compte ;

- ni un nouveau parcours utilisateur.

Le Client devient éventuellement **Ambassadeur** uniquement parce que le
Superadministrateur lui attribue des conditions de parrainage
particulières.

**Exemple**

RÔLE TECHNIQUE

CLIENT

STATUT DE PARRAINAGE

AMBASSADEUR

L'Ambassadeur conserve **exactement les mêmes fonctionnalités qu'un
Client classique**.

Il peut :

- acheter un ticket ;

- réserver ;

- commander ;

- payer ;

- consulter ses historiques ;

- parrainer ;

- recevoir des commissions.

La seule différence concerne les **conditions de rémunération du
parrainage**.

**PARTIE III — COMPTE CLIENT**

**14. CRÉATION**

Le Client peut créer son compte avec :

- prénom ;

- nom ;

- téléphone ;

- email ;

- mot de passe ;

- OTP.

**15. PROFIL**

Le Client peut modifier :

- photo ;

- nom ;

- téléphone ;

- email ;

- préférences.

**16. RECHERCHE**

Recherche par :

- événement ;

- restaurant ;

- salle ;

- prestataire ;

- produit ;

- table ;

- localisation.

**17. DÉCOUVERTE**

Le Client peut découvrir :

- événements populaires ;

- événements proches ;

- restaurants ;

- offres ;

- plats du jour ;

- salles ;

- prestataires.

**18. RÉSERVATIONS**

Le Client peut consulter :

- réservations futures ;

- réservations passées ;

- réservations annulées ;

- paiements ;

- soldes.

**19. COMMANDES**

Le Client peut consulter :

- commande ;

- produits ;

- quantité ;

- montant ;

- montant payé ;

- solde ;

- livraison ;

- statut.

**20. TICKETS**

Le Client peut consulter :

- événement ;

- ticket ;

- catégorie ;

- prix ;

- QR Code ;

- statut.

**21. HISTORIQUE**

L'historique comprend :

- tickets ;

- commandes ;

- réservations ;

- paiements ;

- commissions ;

- parrainage.

**22. NOTIFICATIONS**

Le Client reçoit selon les cas :

- SMS ;

- WhatsApp ;

- Email ;

- Push.

**PARTIE IV — ESPACE PARTENAIRE**

**23. INSCRIPTION**

Le Partenaire fournit les informations nécessaires à sa validation.

Le document actuel prévoit notamment les pièces d'identification et,
lorsque disponibles, les documents professionnels.

**24. VALIDATION**

Statuts :

- En attente ;

- Validé ;

- Refusé ;

- Suspendu.

**25. PÉRIODE D'ESSAI**

**Proposition retenue**

**60 jours d'essai standard.**

Pour les premiers partenaires :

**Offre Founders : jusqu'à 90 jours.**

Objectif :

faciliter l'acquisition initiale des prestataires.

**26. PACKS**

**STARTER**

**2 500 FCFA / mois**

ou

**7 500 FCFA / trimestre**

**BUSINESS**

**5 000 FCFA / mois**

ou

**15 000 FCFA / trimestre**

**PREMIUM**

**10 000 FCFA / mois**

ou

**30 000 FCFA / trimestre**

**27. TARIFICATION**

**STARTER**

- page professionnelle ;

- informations ;

- photos limitées ;

- catalogue simple ;

- statistiques de base.

**BUSINESS**

- fonctionnalités Starter ;

- catalogue avancé ;

- vidéos ;

- statistiques ;

- outils de gestion.

**PREMIUM**

- fonctionnalités Business ;

- visibilité renforcée ;

- promotion ;

- statistiques avancées ;

- outils marketing.

**28. PAGE PROFESSIONNELLE**

La page comprend :

- nom ;

- activité ;

- description ;

- téléphone ;

- adresse ;

- localisation ;

- photos ;

- vidéos ;

- produits ;

- événements ;

- services ;

- réservations.

**29. TABLEAU DE BORD**

Le Partenaire voit :

- ventes ;

- réservations ;

- commandes ;

- tickets ;

- revenus ;

- paiements ;

- statistiques ;

- abonnement.

**PARTIE V — ÉVÉNEMENTS**

**30. CRÉATION**

Le Partenaire renseigne :

- titre ;

- description ;

- date ;

- heure ;

- lieu ;

- image ;

- programme.

**31. PUBLICATION**

Statuts :

- Brouillon ;

- En attente ;

- Validé ;

- Publié ;

- Suspendu ;

- Terminé.

**32. PROGRAMME**

Possibilité d'ajouter :

- artistes ;

- horaires ;

- activités ;

- intervenants.

**33. INFORMATIONS PRATIQUES**

- adresse ;

- accès ;

- parking ;

- contact ;

- règles.

**34. SERVICES ASSOCIÉS**

Un événement peut proposer :

- ticketing ;

- tables ;

- communication ;

- promotion.

**PARTIE VI — TICKETING**

**35. CRÉATION**

Le Partenaire définit :

- catégorie ;

- prix ;

- quantité ;

- date de début ;

- date de fin.

**36. VENTE**

Le Client :

1.  choisit ;

2.  commande ;

3.  paie ;

4.  reçoit son ticket.

**37. FRAIS DE SERVICE**

Le ticketing peut utiliser le modèle :

**Prix du ticket + frais de service**

Exemple :

Ticket :

**1 000 FCFA**

Frais :

**5 % = 50 FCFA**

Total :

**1 050 FCFA**

**38. PAIEMENT**

Le paiement peut être effectué via les moyens intégrés.

**39. QR CODE**

Chaque ticket possède un QR Code unique.

**40. CONTRÔLE**

Le Contrôleur scanne le QR Code.

Résultat :

🟢 VALIDE

ou

🔴 INVALIDE / DÉJÀ UTILISÉ

**41. REMBOURSEMENT**

Le système doit gérer :

- annulation ;

- remboursement ;

- régularisation financière ;

- régularisation des commissions de parrainage.

**PARTIE VII — RÉSERVATION DE SALLES**

**42. CATALOGUE**

Recherche par :

- localisation ;

- date ;

- prix ;

- capacité ;

- disponibilité.

**43. DISPONIBILITÉS**

Une salle peut être :

- disponible ;

- réservée ;

- bloquée ;

- indisponible.

**44. RÉSERVATION**

Recherche

↓

Consultation

↓

Disponibilité

↓

Réservation

↓

Paiement

↓

Confirmation

**45. PAIEMENT**

Le Partenaire peut autoriser :

- paiement intégral ;

- acompte ;

- paiement différé.

**46. ACOMPTE**

Le Partenaire définit :

- pourcentage ;

- montant fixe.

**47. MORATOIRE**

Une réservation peut être maintenue pendant une durée définie.

À expiration :

**MORATOIRE EXPIRÉ**

**48. ANNULATION**

Le système applique les conditions définies par le Partenaire et les
règles générales Event Village.

**PARTIE VIII — RÉSERVATION DE TABLES**

**49. PRINCIPE**

Le service peut être utilisé par :

- restaurants ;

- bars autorisés ;

- espaces événementiels ;

- organisateurs.

**50. RESTAURANT**

Le restaurant définit :

- zones ;

- tables ;

- capacité ;

- horaires ;

- disponibilité ;

- conditions.

**51. ÉVÉNEMENT**

L'organisateur peut définir :

- zones ;

- catégories ;

- tables ;

- capacité ;

- prix ;

- conditions.

**52. DISPONIBILITÉ**

Statuts :

- disponible ;

- en attente ;

- réservé ;

- acompte payé ;

- moratoire ;

- payé ;

- annulé ;

- occupé.

**53. RÉSERVATION**

Le Client sélectionne :

- date ;

- heure ;

- personnes ;

- zone ;

- table.

**54. ACOMPTE**

Le Partenaire peut exiger :

- paiement intégral ;

- acompte ;

- aucun paiement immédiat.

**55. PAIEMENT HORS PLATEFORME**

Le Client peut payer directement au Partenaire lorsque cette option est
autorisée.

Le système enregistre l'information mais ne comptabilise pas ce paiement
comme un encaissement Event Village. Le document source établit
explicitement cette distinction.

**PARTIE IX — COMMANDE ET VENTE**

**56. PRÉSENTATION**

Le module permet notamment aux restaurants et autres prestataires
autorisés de :

- présenter ;

- publier ;

- vendre leurs produits.

Le document source prévoit notamment les plats du jour, menus, formules,
desserts et produits alimentaires autorisés.

**57. PARTENAIRES CONCERNÉS**

- restaurants ;

- traiteurs ;

- pâtisseries ;

- établissements alimentaires ;

- prestataires autorisés ;

- organisateurs.

**58. CATALOGUE**

Le Partenaire peut :

- créer ;

- modifier ;

- publier ;

- désactiver ;

- supprimer ;

- fixer le prix ;

- gérer les quantités.

**59. PLAT DU JOUR**

Exemple :

**THIÉBOUDIENNE**

Prix :

**4 500 FCFA**

Disponibilité :

**50 portions**

Date :

**Aujourd'hui**

**60. PRIX**

Le Partenaire fixe librement le prix dans les limites des règles Event
Village.

**61. DISPONIBILITÉ**

Le produit peut être :

- disponible ;

- indisponible ;

- épuisé ;

- temporairement suspendu.

**62. PANIER**

Le Client voit :

- produit ;

- quantité ;

- prix ;

- livraison ;

- total ;

- montant à payer ;

- solde éventuel.

**63. COMMANDE**

Informations :

- prénom ;

- nom ;

- téléphone ;

- email ;

- adresse ;

- commentaire.

**64. PAIEMENT INTÉGRAL**

Le Client paie :

**100 %**

à la commande.

**65. ACOMPTE**

Le Partenaire peut demander :

- pourcentage ;

- montant fixe.

**66. PAIEMENT DIFFÉRÉ**

Le Partenaire peut autoriser une commande sans paiement immédiat.

Le système calcule automatiquement :

**Total – Montant payé = Solde**

**67. LIVRAISON**

Statuts :

Commande confirmée

↓

Préparation

↓

Prête

↓

En livraison

↓

Livrée

**68. RETRAIT**

Pour « À emporter » :

Commande prête

↓

Client arrive

↓

Commande remise

↓

Commande retirée

**69. SUR PLACE**

Le Client peut commander pour :

**CONSOMMATION SUR PLACE**

Le système peut associer la commande à :

- une table ;

- une zone ;

- un emplacement.

**70. NOTIFICATIONS**

Le Partenaire peut recevoir :

- SMS ;

- WhatsApp ;

- notification ;

- Email.

Les informations comprennent notamment produit, montant, client,
téléphone et adresse de livraison. Le document source prévoit déjà ce
parcours.

**71. PRODUITS INTERDITS**

Pour certaines catégories interdites à la vente en ligne, notamment
l'alcool :

Le Partenaire peut :

✅ exposer ;

✅ présenter ;

✅ afficher le prix ;

mais :

❌ ne peut pas vendre via Event Village ;

❌ ne peut pas accepter le paiement en ligne ;

❌ ne peut pas demander une livraison Event Village.

**72. ANNULATION**

Gestion :

- demande ;

- validation ;

- annulation ;

- remboursement ;

- ajustement financier.

**73. STATISTIQUES**

Le Partenaire voit :

- commandes ;

- ventes ;

- panier moyen ;

- produits populaires ;

- livraisons ;

- annulations ;

- paiements.

**PARTIE X — PAIEMENTS ET FINANCES**

**74. PRINCIPES**

Deux systèmes doivent être distingués :

**Paiement Event Village**

L'argent passe par la plateforme.

**Paiement hors plateforme**

L'argent est payé directement au Partenaire.

**75. PAIEMENT EVENT VILLAGE**

Le système enregistre :

- transaction ;

- montant ;

- client ;

- partenaire ;

- frais ;

- agrégateur ;

- revenu Event Village ;

- statut.

**76. PAIEMENT HORS PLATEFORME**

Le paiement peut être :

- espèces ;

- Wave direct ;

- Orange Money direct ;

- autre moyen.

Il ne doit pas alimenter le solde financier Event Village.

**77. FRAIS AGRÉGATEUR**

Le système doit permettre de configurer les frais par moyen de paiement.

Exemple de référence :

**1,5 %**

Le taux doit être configurable afin de pouvoir évoluer.

**78. MODÈLE FINANCIER DES SERVICES EVENT VILLAGE**

Lorsqu'Event Village vend directement un service à 1 000 FCFA :

**Prix du service**

1 000 F

**Débit Client**

1 000 F

**Frais agrégateur**

1,5 % × 1 000

= 15 F

**Revenu net Event Village**

**985 F**

Le client n'est donc pas débité de 1 015 F.

Event Village prend à sa charge le coût du paiement.

**79. MODÈLE FINANCIER DU TICKETING**

Ticket :

1 000 F

Frais de service :

50 F

Total :

1 050 F

Frais agrégateur :

1,5 % × 1 050

= 15,75 F

Organisateur :

1 000 F

Event Village :

50 - 15,75

= **34,25 F**

**80. REVENU NET EVENT VILLAGE**

Le système doit déterminer :

**REVENU NET EVENT VILLAGE ÉLIGIBLE**

Ce montant constitue la base de calcul du parrainage lorsque la
transaction est éligible.

**81. SOLDES**

Le système distingue :

- montant total ;

- montant payé ;

- solde ;

- revenu Event Village ;

- commission ;

- retrait.

**82. REMBOURSEMENTS**

En cas de remboursement :

- transaction corrigée ;

- revenu Event Village corrigé ;

- commission de parrainage corrigée ;

- historique conservé.

**83. RETRAITS**

Moyens :

- Mobile Money ;

- banque.

**Frais recommandé**

**1 %**

**Seuil recommandé**

**5 000 FCFA**

**84. RAPPROCHEMENT FINANCIER**

Le Superadmin doit pouvoir rapprocher :

- paiements ;

- frais ;

- agrégateurs ;

- revenus ;

- commissions ;

- retraits.

**PARTIE XI — PARRAINAGE**

**85. PRINCIPE**

Le programme de parrainage est intégré au compte Client.

Il ne crée aucun profil spécifique.

**86. PARRAINAGE CLIENT**

Le Client peut envoyer un lien à une personne afin qu'elle devienne
Client Event Village.

**87. PARRAINAGE PRESTATAIRE**

Le Client peut envoyer un lien à un professionnel afin qu'il devienne
Partenaire Business.

**88. DEUX LIENS DISTINCTS**

Le Client dispose de deux boutons :

**INVITER UN CLIENT**

et

**INVITER UN PRESTATAIRE**

Le système doit conserver la nature du lien utilisé.

**89. ATTRIBUTION**

Lorsqu'une personne s'inscrit avec le lien :

Client A

↓

Filleul B

La relation est enregistrée.

Elle ne doit pas être modifiable arbitrairement.

**90. GÉNÉRATION 1**

Le parrain direct reçoit un pourcentage du revenu net Event Village
éligible.

**91. GÉNÉRATION 2**

Le parrain du parrain reçoit un pourcentage du même revenu net éligible.

Exemple :

Client A

↓

Client B

↓

Client C

Si C génère un revenu :

- B = niveau 1 ;

- A = niveau 2.

**92. BASE DE CALCUL**

**Règle officielle**

**Les commissions de parrainage sont calculées sur le revenu net
effectivement conservé par Event Village pour la transaction ou le
service concerné, après prise en compte du modèle de facturation
applicable et des frais de paiement supportés par Event Village.**

Le parrainage n'est donc pas calculé automatiquement sur le montant brut
payé.

**93. EXEMPLE — ABONNEMENT À 1 000 FCFA**

| **Élément**              | **Montant** |
|--------------------------|-------------|
| Abonnement               | 1 000 F     |
| Débit Client             | 1 000 F     |
| Agrégateur               | 15 F        |
| Revenu net Event Village | **985 F**   |

Pour un Client standard :

**Parrain N1**

5 % × 985

= **49,25 F**

**Parrain N2**

2 % × 985

= **19,70 F**

**Event Village**

985 - 49,25 - 19,70

= **916,05 F**

**94. EXEMPLE — TICKETING À 1 000 FCFA**

| **Élément**              | **Montant** |
|--------------------------|-------------|
| Ticket                   | 1 000 F     |
| Frais Event Village      | 50 F        |
| Total payé               | 1 050 F     |
| Agrégateur               | 15,75 F     |
| Organisateur             | 1 000 F     |
| Revenu net Event Village | **34,25 F** |

Client standard :

**Niveau 1**

5 % × 34,25

= **1,7125 F**

**Niveau 2**

2 % × 34,25

= **0,685 F**

Event Village conserve :

**31,8525 F**, soit environ **31,85 F**.

**95. TAUX CLIENT STANDARD**

**Parrainage d'un Client**

**5 % — Niveau 1**

**2 % — Niveau 2**

**Durée recommandée**

**12 mois**

**96. TAUX POUR PARRAINAGE D'UN PRESTATAIRE**

Lorsqu'un Client fait venir un Prestataire :

**Niveau 1**

**7 %**

**Niveau 2**

**2 %**

**Durée recommandée**

**24 mois**

Cette différence est volontaire.

Le recrutement d'un Prestataire est considéré comme une acquisition plus
stratégique, car celui-ci peut générer des revenus Event Village sur une
période beaucoup plus longue.

**97. AMBASSADEUR / INFLUENCEUR**

**RÈGLE ABSOLUE**

**L'Ambassadeur est un Client.**

Il utilise exactement les mêmes fonctionnalités qu'un Client.

Il ne possède pas :

- d'espace séparé ;

- de rôle séparé ;

- de compte spécial ;

- de fonctionnalité métier supplémentaire obligatoire.

**Désignation**

Le Superadministrateur peut sélectionner un Client et lui attribuer :

**STATUT : AMBASSADEUR**

Ce statut est uniquement lié aux **conditions de parrainage**.

**Conditions recommandées**

**Parrainage Client**

**7 % niveau 1**

**2 % niveau 2**

**Parrainage Prestataire**

**10 % niveau 1**

**3 % niveau 2**

**Durée**

Client :

**24 mois**

Prestataire :

**36 mois**

**98. PERSONNALISATION PAR LE SUPERADMINISTRATEUR**

Le Superadministrateur peut modifier pour **un Client précis** :

- taux Client niveau 1 ;

- taux Client niveau 2 ;

- taux Prestataire niveau 1 ;

- taux Prestataire niveau 2 ;

- durée Client ;

- durée Prestataire ;

- statut Ambassadeur ;

- date de début ;

- date de fin.

**Exemple**

Client :

**Mamadou X**

Statut :

**AMBASSADEUR**

Conditions :

| **Type**    | **N1** | **N2** | **Durée** |
|-------------|--------|--------|-----------|
| Client      | 7 %    | 2 %    | 24 mois   |
| Prestataire | 10 %   | 3 %    | 36 mois   |

**RÈGLE DE PROTECTION**

Une modification du Superadmin ne doit **jamais modifier rétroactivement
les commissions déjà acquises**.

Le nouveau taux s'applique :

**aux nouvelles transactions à compter de la date d'activation du
nouveau paramètre.**

Toutes les modifications sont historisées.

**99. DURÉE**

**Client standard**

**12 mois**

**Parrainage Prestataire standard**

**24 mois**

**Ambassadeur**

**24 mois pour les Clients**

**36 mois pour les Prestataires**

Ces durées sont des paramètres configurables.

**100. TRANSACTIONS ÉLIGIBLES**

Peuvent être éligibles :

- abonnements ;

- ticketing ;

- réservation de salles ;

- réservation de tables ;

- commande en ligne ;

- promotion ;

- services payants ;

- communication payante ;

- autres services générant un revenu net Event Village.

**101. TRANSACTIONS NON ÉLIGIBLES**

Pas de commission sur :

- paiement hors plateforme ;

- transaction annulée ;

- transaction remboursée ;

- fraude ;

- chargeback ;

- transaction sans revenu Event Village ;

- simple exposition gratuite d'un produit.

**102. COMMISSIONS EN ATTENTE**

Après une transaction :

**Commission générée**

puis :

**Commission en attente**

puis :

**Commission disponible**

Délai recommandé :

**7 à 14 jours.**

**103. REMBOURSEMENT**

Si la transaction est remboursée :

- commission annulée ;

- ou déduite du solde futur ;

- journalisation obligatoire.

**104. ANTI-FRAUDE**

Interdire :

- auto-parrainage ;

- faux comptes ;

- comptes multiples ;

- boucles ;

- modification frauduleuse ;

- transactions artificielles.

**105. RETRAIT**

Minimum recommandé :

**5 000 FCFA**

Frais :

**1 %**

Moyens :

- Mobile Money ;

- banque.

**106. HISTORIQUE**

Le système conserve :

- parrain ;

- filleul ;

- type de filleul ;

- génération ;

- transaction ;

- base de calcul ;

- taux ;

- commission ;

- statut ;

- date ;

- paiement.

**PARTIE XII — MODÈLE ÉCONOMIQUE**

**107. PRINCIPES**

Event Village doit avoir plusieurs sources de revenus :

1.  abonnements ;

2.  commissions transactionnelles ;

3.  promotion ;

4.  communication ;

5.  services Premium.

**108. SERVICES GRATUITS**

Pour favoriser l'acquisition :

**Client**

Compte gratuit.

**Partenaire**

Compte de base gratuit.

**Page de base**

Gratuite.

**Exposition simple**

Gratuite selon les règles.

**Plat du jour**

Possibilité d'exposition gratuite.

**109. SERVICES TRANSACTIONNELS**

Event Village gagne lorsque la plateforme intervient dans la
transaction.

Exemples :

- ticketing ;

- réservation ;

- commande ;

- services payants.

**110. ABONNEMENTS**

**STARTER**

2 500 F/mois.

**BUSINESS**

5 000 F/mois.

**PREMIUM**

10 000 F/mois.

**111. TICKETING**

Pas d'abonnement obligatoire au lancement.

Event Village peut appliquer :

frais de service sur le Client.

**112. RÉSERVATION DE TABLES**

Recommandation :

**Gratuit pour le Partenaire au lancement.**

Event Village peut gagner :

- commission ;

- promotion ;

- services Premium.

**113. RÉSERVATION DE SALLES**

Même logique :

**Pas d'abonnement obligatoire au lancement.**

Monétisation par :

- commission ;

- frais de service ;

- promotion.

**114. COMMANDES**

La commande en ligne peut être gratuite d'accès pour le Partenaire.

Event Village peut gagner :

- commission transactionnelle ;

- abonnement Premium ;

- services additionnels.

**115. PRODUITS EXPOSÉS UNIQUEMENT**

Si le Partenaire utilise Event Village uniquement comme catalogue :

Produit

↓

Prix

↓

Téléphone

↓

Client appelle directement

Event Village ne touche aucune commission sur la vente réalisée hors
plateforme.

La monétisation peut venir :

- abonnement ;

- mise en avant ;

- visibilité.

**116. PROMOTION**

Services :

- Homepage ;

- mise en avant ;

- position prioritaire ;

- notification ;

- campagne ;

- contenu sponsorisé.

**117. COMMUNICATION**

Peuvent être facturés :

- SMS ;

- WhatsApp ;

- Email ;

- autres services.

Le Superadmin configure les tarifs, coûts et marges.

**118. RETRAITS**

Recommandation :

**1 %**

Minimum :

**5 000 F.**

**119. COÛT DU PARRAINAGE**

Le Superadmin doit pouvoir mesurer :

**revenus générés par les filleuls**

versus

**commissions reversées**

Le KPI principal devient :

**ROI DU PARRAINAGE**

**PARTIE XIII — COMMUNICATION**

**120. ANIMATION**

Event Village peut communiquer auprès :

- des Clients ;

- des Partenaires ;

- des deux.

**121. PROFILS D'ANIMATION**

Exemples :

- Event Village Info ;

- Event Village Sénégal ;

- Event Village Actualités ;

- Event Village Promotion.

Ces profils sont internes et ne constituent pas de nouveaux profils
métier publics, conformément au principe déjà présent dans le document.

**122. CRÉATION**

- titre ;

- message ;

- pièces jointes.

**123. DESTINATAIRES**

- Clients ;

- Partenaires ;

- segmentation.

**124. CANAUX**

- SMS ;

- WhatsApp ;

- Email ;

- Push.

**125. CONTRÔLE**

Le système peut rechercher :

- insultes ;

- propos offensants ;

- contenu interdit ;

- contenu inapproprié.

**126. TARIFICATION**

Le Superadmin peut configurer :

- coût ;

- tarif ;

- marge ;

- canal.

**PARTIE XIV — ADMINISTRATION**

**127. BACK-OFFICE**

Le Superadmin dispose d'une vue globale.

**128. UTILISATEURS**

Gestion :

- Clients ;

- Partenaires ;

- Administrateurs ;

- Contrôleurs.

**129. PARTENAIRES**

Gestion :

- validation ;

- suspension ;

- abonnement ;

- activités ;

- statistiques.

**130. SERVICES**

Gestion :

- événements ;

- tickets ;

- tables ;

- salles ;

- produits ;

- commandes.

**131. FINANCE**

Gestion :

- transactions ;

- frais ;

- revenus ;

- commissions ;

- retraits ;

- remboursements.

**132. PARRAINAGE**

Gestion :

- filleuls ;

- taux ;

- durées ;

- commissions ;

- retraits ;

- statistiques.

**133. AMBASSADEURS**

Le Superadmin dispose d'un écran :

**CLIENTS / AMBASSADEURS**

Il peut :

- rechercher un Client ;

- activer le statut Ambassadeur ;

- désactiver le statut ;

- modifier les taux ;

- modifier les durées ;

- consulter les revenus générés ;

- consulter les commissions ;

- consulter le ROI.

**Important**

La fiche conserve :

**Rôle : CLIENT**

et :

**Statut parrainage : AMBASSADEUR**

**134. JOURNAL D'ACTIVITÉ**

Toute action sensible est enregistrée :

- utilisateur ;

- rôle ;

- date ;

- heure ;

- action ;

- objet ;

- ancienne valeur ;

- nouvelle valeur ;

- statut.

**PARTIE XV — DONNÉES ET API**

**135. DONNÉES CLIENT**

- user_id ;

- prénom ;

- nom ;

- téléphone ;

- email ;

- rôle ;

- statut ;

- statut parrainage ;

- date inscription.

**136. DONNÉES PARTENAIRE**

- partenaire_id ;

- activité ;

- pack ;

- essai ;

- date fin ;

- statut.

**137. DONNÉES ÉVÉNEMENT**

- event_id ;

- partenaire ;

- date ;

- heure ;

- lieu ;

- statut.

**138. DONNÉES TICKET**

- ticket_id ;

- événement ;

- catégorie ;

- prix ;

- QR ;

- statut.

**139. DONNÉES RÉSERVATION**

- reservation_id ;

- client ;

- partenaire ;

- date ;

- heure ;

- montant ;

- acompte ;

- solde ;

- paiement ;

- statut.

**140. DONNÉES PRODUIT**

- produit_id ;

- partenaire ;

- nom ;

- catégorie ;

- prix ;

- stock ;

- disponibilité ;

- statut.

**141. DONNÉES COMMANDE**

- commande_id ;

- client ;

- partenaire ;

- produits ;

- quantité ;

- total ;

- payé ;

- solde ;

- livraison ;

- statut.

**142. DONNÉES FINANCIÈRES**

Chaque transaction doit contenir notamment :

- montant brut ;

- frais de service ;

- frais agrégateur ;

- montant reversé ;

- revenu brut Event Village ;

- revenu net Event Village ;

- commission N1 ;

- commission N2 ;

- revenu final.

**143. DONNÉES PARRAINAGE**

Prévoir :

- parrain_id ;

- filleul_id ;

- type filleul ;

- génération ;

- taux ;

- durée ;

- date début ;

- date fin ;

- transaction ;

- revenu net ;

- commission ;

- statut.

**144. API**

Prévoir les intégrations :

- agrégateurs ;

- Mobile Money ;

- SMS ;

- WhatsApp ;

- Email ;

- autres partenaires.

**PARTIE XVI — AUTOMATISATION**

**145. COMPTES**

- inscription ;

- OTP ;

- validation ;

- notifications.

**146. RÉSERVATIONS**

- confirmation ;

- rappel ;

- moratoire ;

- expiration.

**147. COMMANDES**

- nouvelle commande ;

- confirmation ;

- préparation ;

- livraison ;

- retrait ;

- clôture.

**148. PAIEMENTS**

- confirmation ;

- calcul frais ;

- calcul revenu ;

- remboursement ;

- retrait.

**149. PARRAINAGE**

TRANSACTION

↓

Identifier le filleul

↓

Identifier le parrain

↓

Identifier la génération

↓

Vérifier la période

↓

Calculer le revenu net Event Village

↓

Appliquer le taux

↓

Créer commission

↓

Mettre en attente

↓

Valider

↓

Rendre disponible

**150. COMMUNICATIONS**

Automatisation :

- confirmation ;

- rappel ;

- campagne ;

- expiration ;

- notification.

**PARTIE XVII — SÉCURITÉ**

**151. AUTHENTIFICATION**

- mot de passe ;

- OTP ;

- récupération.

**152. PERMISSIONS**

Chaque rôle dispose uniquement des droits nécessaires.

**153. OTP**

Obligatoire notamment pour les opérations sensibles.

**154. QR CODE**

QR Code :

- unique ;

- sécurisé ;

- vérifiable ;

- historisé.

**155. PROTECTION DES DONNÉES**

Protection :

- données personnelles ;

- données financières ;

- données de paiement ;

- données de retrait ;

- données de parrainage.

**156. TRAÇABILITÉ**

Toute modification sensible doit être enregistrée.

**PARTIE XVIII — STATISTIQUES**

**157. CLIENT**

Le Client peut consulter :

- tickets ;

- réservations ;

- commandes ;

- paiements ;

- parrainage ;

- commissions.

**158. PARTENAIRE**

Le Partenaire voit :

- événements ;

- tickets ;

- réservations ;

- commandes ;

- produits ;

- chiffre d'affaires ;

- paiements.

**159. COMMANDES**

Indicateurs :

- nombre ;

- ventes ;

- panier moyen ;

- produits populaires ;

- livraisons ;

- annulations.

**160. ÉVÉNEMENTS**

- événements ;

- tickets ;

- participants ;

- réservations ;

- taux de présence.

**161. FINANCE**

Le Superadmin voit :

- volume ;

- frais ;

- revenu brut ;

- revenu net ;

- commissions ;

- retraits.

**162. PARRAINAGE**

Indicateurs :

- nombre de parrains ;

- nombre de filleuls ;

- Clients apportés ;

- Prestataires apportés ;

- transactions ;

- revenus générés ;

- commissions ;

- commissions en attente ;

- commissions payées ;

- ROI.

Le document source prévoit déjà le suivi des filleuls, transactions,
commissions payées/en attente et meilleurs apporteurs.

**163. SUPERADMINISTRATEUR**

Dashboard global :

**UTILISATEURS**

**PARTENAIRES**

**ÉVÉNEMENTS**

**TICKETS**

**RÉSERVATIONS**

**COMMANDES**

**FINANCE**

**PARRAINAGE**

**COMMUNICATION**

**PARTIE XIX — CHRONOGRAMME DE DÉVELOPPEMENT**

**164. PRINCIPE**

La roadmap précédente plaçait déjà le socle, recherche, événements,
ticketing, tables, salles, commandes, finance, communication,
parrainage, API et analytics dans cet ordre général.

La V3 améliore cet ordre pour respecter les **dépendances fonctionnelles
et financières**.

**165. PHASE 0 — CADRAGE ET UX**

**Durée : 1 à 2 semaines**

Développer :

- architecture ;

- parcours ;

- maquettes ;

- modèle de données ;

- modèle financier ;

- règles de parrainage ;

- spécifications API.

**LIVRABLE**

**Prototype + spécifications validées.**

**166. PHASE 1 — SOCLE**

**Durée : 3 à 4 semaines**

- comptes ;

- authentification ;

- OTP ;

- rôles ;

- permissions ;

- Clients ;

- Partenaires ;

- Administrateurs ;

- Contrôleurs ;

- Superadmin ;

- Back-office.

**167. PHASE 2 — MARKETPLACE**

**Durée : 2 à 3 semaines**

- recherche ;

- catégories ;

- filtres ;

- pages professionnelles ;

- découverte.

**168. PHASE 3 — ÉVÉNEMENTS ET TICKETING**

**Durée : 3 à 4 semaines**

- événements ;

- tickets ;

- paiement ;

- QR ;

- contrôle ;

- reporting.

**169. PHASE 4 — RÉSERVATIONS**

**Durée : 3 à 4 semaines**

Développer ensemble :

- réservation de salles ;

- réservation de tables ;

- disponibilités ;

- calendrier ;

- acomptes ;

- moratoire ;

- paiement.

**170. PHASE 5 — COMMANDE ET VENTE**

**Durée : 4 à 5 semaines**

- catalogue ;

- plat du jour ;

- panier ;

- commande ;

- paiement ;

- acompte ;

- paiement différé ;

- livraison ;

- retrait ;

- sur place ;

- SMS ;

- WhatsApp ;

- produits interdits ;

- statistiques.

Le document source prévoit déjà une phase spécifique Commande & Vente
avec ces fonctionnalités.

**171. PHASE 6 — FINANCE**

**Durée : 3 à 4 semaines**

Cette phase est essentielle avant le parrainage.

Développer :

- agrégateurs ;

- Mobile Money ;

- paiements ;

- frais ;

- revenus ;

- soldes ;

- retraits ;

- remboursements ;

- rapprochement.

**172. PHASE 7 — COMMUNICATION**

**Durée : 2 à 3 semaines**

- SMS ;

- WhatsApp ;

- Email ;

- Push ;

- segmentation ;

- campagnes.

**173. PHASE 8 — PARRAINAGE**

**Durée : 2 à 3 semaines**

Développer :

- lien Client ;

- lien Prestataire ;

- attribution ;

- génération 1 ;

- génération 2 ;

- taux ;

- durées ;

- calcul revenu net ;

- commissions ;

- Ambassadeurs ;

- taux personnalisés ;

- retraits ;

- anti-fraude.

**Pourquoi après Finance ?**

Parce que le moteur de parrainage doit connaître précisément :

**le revenu net Event Village généré par chaque transaction.**

**174. PHASE 9 — MONÉTISATION**

**Durée : 2 semaines**

- Starter ;

- Business ;

- Premium ;

- essai ;

- renouvellement ;

- promotion ;

- mise en avant.

**175. PHASE 10 — API ET INTÉGRATIONS**

**Durée : 2 à 4 semaines**

- paiement ;

- SMS ;

- WhatsApp ;

- Email ;

- partenaires externes ;

- synchronisation.

**176. PHASE 11 — ANALYTICS**

**Durée : 2 semaines**

- KPI ;

- revenus ;

- commandes ;

- tickets ;

- réservations ;

- parrainage ;

- ROI.

**177. PHASE 12 — TESTS ET LANCEMENT**

**Durée : 3 à 4 semaines**

Tests :

- fonctionnels ;

- sécurité ;

- paiement ;

- QR ;

- charge ;

- mobile ;

- web.

Puis :

**PILOTE**

avec :

- restaurants ;

- organisateurs ;

- salles ;

- prestataires ;

- Clients.

Puis :

**LANCEMENT DAKAR**

**CHRONOGRAMME GLOBAL**

| **Phase** | **Module**             | **Durée** |
|-----------|------------------------|-----------|
| 0         | Cadrage / UX           | 1-2 sem.  |
| 1         | Socle                  | 3-4 sem.  |
| 2         | Marketplace            | 2-3 sem.  |
| 3         | Événements / Ticketing | 3-4 sem.  |
| 4         | Réservations           | 3-4 sem.  |
| 5         | Commande / Vente       | 4-5 sem.  |
| 6         | Finance                | 3-4 sem.  |
| 7         | Communication          | 2-3 sem.  |
| 8         | Parrainage             | 2-3 sem.  |
| 9         | Monétisation           | 2 sem.    |
| 10        | API                    | 2-4 sem.  |
| 11        | Analytics              | 2 sem.    |
| 12        | Tests / Pilote         | 3-4 sem.  |

**Durée globale indicative**

**8 À 10 MOIS**

Cette durée peut être réduite si certaines phases sont développées en
parallèle par plusieurs équipes.

**PARTIE XX — ARCHITECTURE GLOBALE**

**178. ARCHITECTURE**

EVENT VILLAGE

│

┌─────────────────────┼─────────────────────┐

│ │ │

CLIENT PARTENAIRE ADMINISTRATION

│ │ │

├── Événements ├── Événements ├── Utilisateurs

├── Tickets ├── Tickets ├── Partenaires

├── Salles ├── Tables ├── Finance

├── Tables ├── Salles ├── Commandes

├── Produits ├── Produits ├── Parrainage

├── Commandes ├── Commandes ├── Communication

└── Parrainage └── Statistiques └── Analytics

**179. PARCOURS CLIENT**

CRÉER COMPTE

↓

DÉCOUVRIR

↓

CHOISIR

↓

RÉSERVER / ACHETER / COMMANDER

↓

PAYER

↓

RECEVOIR CONFIRMATION

↓

RECEVOIR QR / REÇU

↓

UTILISER / RECEVOIR

↓

HISTORIQUE

↓

PARRAINER

**180. PARCOURS PARTENAIRE**

INSCRIPTION

↓

VALIDATION

↓

ESSAI

↓

PAGE PROFESSIONNELLE

↓

ACTIVER SERVICES

↓

PUBLIER

↓

RECEVOIR RÉSERVATIONS / COMMANDES / VENTES

↓

GÉRER

↓

RECEVOIR / LIVRER

↓

STATISTIQUES

**181. PARCOURS FINANCIER**

TRANSACTION

↓

MONTANT PAYÉ

↓

FRAIS AGRÉGATEUR

↓

RÉPARTITION

↓

REVENU EVENT VILLAGE

↓

REVENU NET ÉLIGIBLE

↓

PARRAINAGE

↓

REVENU FINAL EVENT VILLAGE

**182. PARCOURS PARRAINAGE**

CLIENT

↓

LIEN CLIENT OU LIEN PRESTATAIRE

↓

FILLEUL

↓

INSCRIPTION

↓

TRANSACTION

↓

REVENU NET EVENT VILLAGE

↓

TAUX APPLICABLE

↓

NIVEAU 1

↓

NIVEAU 2

↓

COMMISSION EN ATTENTE

↓

COMMISSION DISPONIBLE

↓

RETRAIT

**PARTIE XXI — RÈGLES MÉTIER**

**183. RÈGLES GÉNÉRALES**

1.  Un Client possède un compte unique.

2.  Un Partenaire peut exercer plusieurs activités.

3.  Le Parrainage n'est pas un profil.

4.  L'Ambassadeur est un Client.

5.  Le statut Ambassadeur est attribué par le Superadmin.

6.  Les fonctionnalités Client restent identiques pour l'Ambassadeur.

**184. RÈGLES FINANCIÈRES**

1.  Un paiement Event Village est distinct d'un paiement hors
    plateforme.

2.  Les frais agrégateur sont calculés selon le moyen de paiement.

3.  Le système doit déterminer le revenu net Event Village.

4.  Le revenu net éligible constitue la base du parrainage.

5.  Un remboursement entraîne une régularisation.

**185. RÈGLES DE PARRAINAGE**

**CLIENT STANDARD**

**Client → Client**

5 % / 2 %

12 mois.

**PRESTATAIRE**

**Client → Prestataire**

7 % / 2 %

24 mois.

**AMBASSADEUR**

**Client → Client**

7 % / 2 %

24 mois.

**Client → Prestataire**

10 % / 3 %

36 mois.

**Règle fondamentale**

Les taux sont appliqués au :

**revenu net Event Village éligible**

et non au montant brut de la transaction.

**186. RÈGLES DE COMMANDE**

Le Partenaire peut choisir :

- paiement intégral ;

- acompte ;

- paiement différé ;

- livraison ;

- retrait ;

- sur place.

**187. RÈGLES DE RÉSERVATION**

Une réservation peut être :

- payée ;

- partiellement payée ;

- non payée si autorisé ;

- annulée ;

- en moratoire.

**PARTIE XXII — LIVRABLES**

**188. LIVRABLES TECHNIQUES**

Le prestataire devra fournir :

- application Web ;

- application Mobile ;

- Back-office ;

- API ;

- base de données ;

- infrastructure ;

- documentation technique.

**189. LIVRABLES FONCTIONNELS**

- cahier fonctionnel ;

- parcours ;

- règles métier ;

- documentation utilisateur ;

- documentation administration.

**190. TESTS**

Tests :

- fonctionnels ;

- sécurité ;

- paiement ;

- QR ;

- charge ;

- compatibilité ;

- mobile ;

- web.

**191. DÉPLOIEMENT**

Prévoir :

1.  Développement.

2.  Environnement de test.

3.  Préproduction.

4.  Pilote.

5.  Production.

6.  Monitoring.

7.  Maintenance.

**PARTIE XXIII — VISION FINALE**

**192. EVENT VILLAGE — VISION GLOBALE**

Event Village doit être conçu comme une **plateforme unique et
modulaire**, et non comme une juxtaposition d'applications.

Le principe central est :

**UN COMPTE → PLUSIEURS SERVICES**

Pour le Client :

**CHERCHER → DÉCOUVRIR → RÉSERVER → COMMANDER → PAYER → RECEVOIR →
PARTICIPER**

Pour le Partenaire :

**S'INSCRIRE → PUBLIER → VENDRE → RÉSERVER → GÉRER → COMMUNIQUER →
ANALYSER**

Pour le Client Parrain :

**PARTAGER → ACQUÉRIR → GÉNÉRER DES TRANSACTIONS → RECEVOIR UNE
COMMISSION**

Pour l'Ambassadeur :

**ÊTRE CLIENT → PARTAGER DAVANTAGE → ACQUÉRIR DES CLIENTS ET
PRESTATAIRES → BÉNÉFICIER DE CONDITIONS DE PARRAINAGE RENFORCÉES**

Pour Event Village :

**ACQUÉRIR → CONNECTER → TRANSACTER → MONÉTISER → REDISTRIBUER UNE
PARTIE → RÉINVESTIR → GRANDIR**

**ANNEXE A — GRILLE FINALE DU PARRAINAGE**

| **Profil**      | **Filleul** | **N1**   | **N2**  | **Durée** |
|-----------------|-------------|----------|---------|-----------|
| Client standard | Client      | **5 %**  | **2 %** | 12 mois   |
| Client standard | Prestataire | **7 %**  | **2 %** | 24 mois   |
| Ambassadeur     | Client      | **7 %**  | **2 %** | 24 mois   |
| Ambassadeur     | Prestataire | **10 %** | **3 %** | 36 mois   |

**Base dans tous les cas :**

**Revenu net Event Village éligible.**

**ANNEXE B — EXEMPLE ABONNEMENT**

**Service : 1 000 FCFA**

Client paie :

**1 000 F**

Agrégateur :

**15 F**

Event Village :

**985 F**

**Client standard**

N1 :

**49,25 F**

N2 :

**19,70 F**

Event Village :

**916,05 F**

**Ambassadeur**

N1 :

**68,95 F**

N2 :

**19,70 F**

Event Village :

**896,35 F**

**ANNEXE C — EXEMPLE TICKETING**

Ticket :

**1 000 F**

Frais :

**50 F**

Total :

**1 050 F**

Agrégateur :

**15,75 F**

Organisateur :

**1 000 F**

Revenu net Event Village :

**34,25 F**

**Client standard**

N1 5 % :

**1,71 F**

N2 2 % :

**0,69 F**

**Ambassadeur**

N1 7 % :

**2,40 F**

N2 3 % :

**1,03 F**

**ANNEXE D — TARIFS PARTENAIRES**

| **Offre** | **Mensuel** | **Trimestriel** | **Essai**    |
|-----------|-------------|-----------------|--------------|
| Starter   | 2 500 F     | 7 500 F         | 60 jours     |
| Business  | 5 000 F     | 15 000 F        | 60 jours     |
| Premium   | 10 000 F    | 30 000 F        | 60 jours     |
| Founders  | Selon offre | Selon offre     | **90 jours** |

**ANNEXE E — SERVICES GRATUITS / PAYANTS**

| **Service**        | **Partenaire**       | **Modèle recommandé** |
|--------------------|----------------------|-----------------------|
| Compte             | Gratuit              | Acquisition           |
| Page de base       | Gratuit              | Acquisition           |
| Exposition produit | Gratuit              | Acquisition           |
| Plat du jour       | Gratuit / inclus     | Acquisition           |
| Ticketing          | Gratuit à l'entrée   | Commission            |
| Réservation table  | Gratuit au lancement | Commission            |
| Réservation salle  | Gratuit au lancement | Commission            |
| Commande en ligne  | Gratuit au lancement | Commission            |
| Starter            | 2 500 F              | Abonnement            |
| Business           | 5 000 F              | Abonnement            |
| Premium            | 10 000 F             | Abonnement            |
| Mise en avant      | Payant               | Promotion             |
| Homepage           | Payant               | Promotion             |
| Communication      | Payant               | Communication         |

**ANNEXE F — RÈGLE FINANCIÈRE ESSENTIELLE**

**SERVICE DIRECT EVENT VILLAGE**

Prix service

↓

Montant payé par le Client

↓

Frais agrégateur supportés par Event Village

↓

Revenu net Event Village

↓

Parrainage

**Exemple**

1 000 F

→ agrégateur 15 F

→ Event Village 985 F

→ parrainage sur 985 F.

**TICKETING**

Prix ticket

\+

Frais service

↓

Montant payé par le Client

↓

Frais agrégateur

↓

Montant organisateur

↓

Revenu net Event Village

↓

Parrainage

**Exemple**

1 000 F + 50 F

→ Client paie 1 050 F

→ agrégateur 15,75 F

→ organisateur 1 000 F

→ Event Village 34,25 F

→ parrainage sur 34,25 F.

**ANNEXE G — RÈGLE AMBASSADEUR**

**À NE PAS OUBLIER DANS LE DÉVELOPPEMENT**

**L'Ambassadeur n'est PAS un rôle.**

Dans le système :

**role = CLIENT**

et :

**referral_status = STANDARD ou AMBASSADEUR**

Le Superadministrateur peut donc transformer :

**Client standard → Client Ambassadeur**

sans créer un nouveau type de compte.

L'Ambassadeur conserve toutes les fonctionnalités du Client.

Seules ses **conditions de rémunération de parrainage** sont
différentes.

**ANNEXE H — ORDRE DE DÉVELOPPEMENT FINAL**

1\. CADRAGE / UX

↓

2\. SOCLE

↓

3\. MARKETPLACE

↓

4\. ÉVÉNEMENTS + TICKETING

↓

5\. RÉSERVATION TABLES + SALLES

↓

6\. COMMANDE & VENTE

↓

7\. FINANCE

↓

8\. COMMUNICATION

↓

9\. PARRAINAGE

↓

10\. MONÉTISATION

↓

11\. API

↓

12\. ANALYTICS

↓

13\. TESTS

↓

14\. PILOTE

↓

15\. LANCEMENT

**Pourquoi cet ordre ?**

Parce que **le parrainage dépend de la finance**.

Le moteur doit d'abord savoir calculer correctement :

transaction → frais → revenu Event Village → revenu net

avant de calculer :

revenu net → commission N1 → commission N2.

C'est donc une dépendance technique importante.

**VERSION À CONSIDÉRER COMME RÉFÉRENCE**

Cette **Version 3.0** doit désormais être considérée comme la version de
référence du cahier des charges Event Village pour la suite du projet.

Elle intègre les éléments déjà présents dans le document source,
notamment la distinction paiement plateforme/hors plateforme, le module
Commande & Vente, les tables, les salles, la communication, les
statistiques et la roadmap, tout en remplaçant l'ancien modèle de
parrainage par le modèle désormais validé.

**Point particulièrement important : l'ancien document indiquait encore
10 % de la marge du promoteur pendant un an puis 3 % en deuxième
génération. Cette règle est désormais remplacée par la grille V3
ci-dessus : 5/2 %, 7/2 % et les conditions renforcées pour les Clients
désignés Ambassadeurs.**
# Textes légaux d'Event Village : points à vérifier

> Document de travail du 29/11/2026, pour le juriste et le client. Il accompagne trois brouillons :
> `conditions-generales.md`, `confidentialite.md` et `mentions-legales.md`.
>
> - **Partie A** : les points de droit à trancher (J1 à J26). Pour chacun : la source, le risque, notre proposition.
> - **Partie B** : les écarts entre l'application et ce qu'il serait prudent de faire (G1 à G30). Ce sont des
>   corrections pour les lots suivants.
> - **Partie C** : les décisions du 29/11/2026 qui remplacent les questions au client (Q1 à Q22).
> - **Partie D** : l'annexe des preuves. Chaque règle écrite dans les brouillons y est rattachée au fichier ou à la
>   fonction du code qui la prouve.
> - **Partie E** : les sources juridiques consultées, avec leur niveau de certitude.
>
> **État du code relu** : branche `main` au commit `656d5e33c` (29/11/2026), en lecture seule. Pour une fonction SQL,
> la définition prise est celle du dernier fichier de `supabase/migrations` qui la définit. Les migrations du lot 12e-1
> et du lot 13c-1 sont dans `main` mais pas encore appliquées sur la base de démonstration : les textes décrivent `main`.
>
> **Niveaux de certitude des sources** : **[JO]** lu au Journal officiel ou sur le site de l'autorité ; **[COPIE]** lu
> en texte intégral dans une reproduction (CDP, WIPO Lex, Droit-Afrique, compilation privée), à comparer au JO ;
> **[SECONDAIRE]** presse ou commentaire ; **[NON LU]** texte cité mais pas lu. **Aucun article n'a été inventé** : un
> texte non lu est signalé comme tel.

---

## Partie A. Les points que le juriste doit trancher

### J1. Le rôle d'Event Village et sa responsabilité envers le client

- **Source.** Loi n° 2008-08, art. 11 [COPIE] : le vendeur en ligne est « responsable de plein droit à l'égard de son
  cocontractant de la bonne exécution des obligations résultant du contrat, que ces obligations soient à exécuter par
  elle-même ou par d'autres prestataires de services », sauf recours contre eux. Décret n° 2008-718, art. 25 [COPIE] :
  « obligation de résultat ». Acte uniforme OHADA relatif au droit commercial général (AUDCG), art. 169-170, 175, 192,
  208-212, 216 [COPIE] : intermédiaire, commissionnaire (« en son propre nom »), courtier (« indépendant des parties »,
  art. 209), agent commercial (« au nom et pour le compte »).
- **Ce que fait l'application.** Event Village encaisse sur son compte SamirPay et reverse la part du partenaire
  (annexe A5, A7). L'écran du client montre seulement « Organisé par {nom} » (annexe B32).
- **Risque.** Event Village peut être tenu pour responsable d'un événement annulé, d'une salle indisponible, d'un repas
  mal livré. La qualification de courtier se heurte à l'art. 209 si Event Village vend un jour de la mise en avant.
- **Proposition.** Écrire que les ventes se font « au nom et pour le compte du partenaire » (mandat, AUDCG art. 216 et
  175), comme dans `conditions-generales.md` § 1.3. Accepter envers le consommateur la responsabilité que la loi impose,
  avec un recours contre le partenaire (§ 3.1). Afficher l'identité légale du partenaire (écart G5).

### J2. L'encaissement pour le compte des partenaires — réglé

- **Décision du 29/11/2026.** Le client a confirmé que SamirPay est un établissement de paiement agréé par la BCEAO. Les
  textes le disent sans numéro (`conditions-generales.md` § 1.6 et § 3.6, `mentions-legales.md`). Point retiré des
  vérifications.
- **Reste vrai dans l'application** (vérifié par le lot « Légal A », test `tests/parcours/llegala-solde.test.ts`) : aucun
  solde ne sert à payer un achat ; seuls Wave et Orange Money sont acceptés.

### J3. Le droit de rétractation pour les billets et les réservations

- **Source.** Décret n° 2008-718 [COPIE] : art. 12 (« sept jours ouvrables pour se rétracter, sans indication de motif
  et sans pénalités ») ; art. 13 (trois mois si l'information de l'art. 10 de la loi manque) ; art. 14 (pour un service,
  le délai court « à compter du jour de la conclusion du contrat ») ; art. 15 al. 2 (formule ambiguë sur les services
  exécutés « en une seule fois ») ; art. 16 (exceptions introduites par « Sauf convention contraire », dont 1° « services
  dont l'exécution a commencé avec son consentement avant la fin du délai ») ; art. 18 (modalités « impérativement »
  dans les conditions générales) ; art. 21-22 (remboursement sous quinze jours, sans frais). Loi n° 2021-25, art. 21-22
  [JO] : renvoi à la législation sur le commerce électronique ; pas de rétractation générale propre. **Aucune exception
  pour un service de loisirs à date fixe n'a été trouvée.**
- **Ce que fait l'application.** Aucune rétractation. Un billet n'est remboursé qu'en cas d'annulation ou de report de
  plus de 24 heures (annexe B24). Une table d'événement jamais (TE7). Une salle selon sa règle d'annulation (S7). Une
  table de restaurant jusqu'à 2 heures avant (TR4).
- **Risque.** Faute d'information, le délai passe à trois mois (art. 13). Une clause qui supprime la rétractation peut
  être écartée.
- **Proposition.** Trois voies, au choix du client après avis : (a) accorder 7 jours ouvrables tant que l'événement ou
  la réservation n'a pas commencé : sûr mais coûteux ; (b) demander au paiement un accord exprès à l'exécution immédiate,
  avec renonciation (art. 16-1°) : fondement fragile, puisque l'événement a lieu plus tard ; (c) assumer l'absence de
  rétractation, clairement annoncée avant le paiement. Notre conseil : (a) pour les salles, souvent réservées des mois
  à l'avance ; (c) avec annonce claire (écart G4) pour les billets et les tables, après avis du juriste. Le délai de
  15 jours de l'art. 22 sert de modèle au délai de remboursement promis (écart G6).

### J4. Le droit de rétractation pour les repas

- **Source.** Décret n° 2008-718, art. 16-2° [COPIE] : produits qui « ne peuvent pas être réexpédiés parce que
  susceptibles de se détériorer ou de se périmer rapidement ».
- **Proposition.** Exclure la rétractation pour les repas, comme dans `conditions-generales.md` § 2.5. Fondement assez
  solide à confirmer.

### J5. Les clauses qui retiennent l'argent du client, et les changements après la vente

- **Source.** Loi n° 2021-25 [JO] : art. 15 (déséquilibre significatif, y compris sur les « billets ou tickets »), art. 17,
  art. 18 (liste : 6° garder les sommes quand le consommateur renonce sans réciprocité ; 12° modification unilatérale
  « sans raison valable et spécifiée »), art. 19 (« nulles et réputées non écrites »), art. 20 (ordre public).
- **Ce que fait l'application.**
  - Table de restaurant : acompte perdu si le client n'est pas marqué arrivé 30 minutes après l'heure, même si
    l'établissement a oublié de le marquer (annexe TR5).
  - Commande non retirée 24 heures après l'heure prévue : close sans remboursement (C11).
  - Salle en règle Stricte : rien n'est rendu à moins de 30 jours (S7).
  - Billet : changement de lieu, date avancée ou report de 24 heures ou moins, sans droit au remboursement ni nouvelle
    validation par l'équipe (B28).
  - Retenue des frais de l'opérateur au 3e paiement en double (B15).
- **Risque.** Clauses réputées non écrites, surtout si elles ne sont pas annoncées avant le paiement.
- **Proposition.** Garder les règles d'annulation : elles sont réciproques (le partenaire qui annule rend 100 %) et
  peuvent être affichées avant le paiement (écart G4). Ouvrir le remboursement en cas de **changement de lieu** vers
  une autre ville (question Q8). Prévoir un recours pour une clôture « absent » contestée (fait au § 2.4).

### J6. Les limites de responsabilité

- **Source.** Code des obligations civiles et commerciales (COCC) [COPIE, compilation privée] : art. 151 (limitation
  valable si elle ne fait pas « disparaître totalement » la responsabilité), art. 152 (jamais pour un dommage à la
  personne, le dol ou la faute lourde), art. 155. Loi n° 2021-25, art. 18-3° [JO]. Loi n° 2008-08, art. 11.
- **Proposition.** Clause du § 1.11 telle qu'écrite : pas de plafond chiffré envers les consommateurs. Un plafond est
  possible envers les partenaires, entre professionnels.

### J7. Les changements des conditions et des montants

- **Source.** Loi n° 2021-25, art. 18-12° [JO] et art. 8.
- **Ce que fait l'application.** Le super-administrateur change les taux et délais à tout moment. Chaque changement est
  historisé et ne touche jamais une vente déjà faite (annexe A1, A2).
- **Proposition.** Pour les clients : le montant affiché avant le paiement fait foi (§ 1.8). Pour les partenaires :
  préavis de 30 jours pour les réglages qui touchent leur argent (frais de retrait, minimum, délai de disponibilité,
  commission, taux de parrainage), § 1.12 et § 3.6. Liste à valider (question Q12).

### J8. La conclusion du contrat en ligne et la preuve de l'acceptation

- **Source.** Loi n° 2008-08 [COPIE] : art. 24 (conditions « conservables et reproductibles », étapes, correction des
  erreurs, langues, archivage) ; art. 25 (vérifier « le détail de sa commande et son prix total » avant de confirmer ;
  accusé de réception « sans délai injustifié ») ; art. 26 (entre professionnels, dérogation au seul art. 24). Décret
  n° 2008-718 [COPIE] : art. 8 (16 informations accessibles « à partir de la page d'accueil »), art. 9, 10, art. 11 (la
  preuve « incombe au fournisseur »), art. 36 (conditions « datées et compréhensibles »).
- **Ce que fait l'application.** Le récapitulatif avant paiement existe (annexe B11, C18). L'accusé de réception « Achat
  confirmé » existe (A11). Aucune acceptation n'est demandée ni enregistrée (écart G2). Aucun lien vers des conditions
  (G1).
- **Proposition.** Case « J'accepte les conditions générales » à l'inscription et à chaque paiement, avec la version
  enregistrée. Conditions datées, versions archivées, téléchargeables.

### J9. La durée de conservation des preuves de paiement

- **Source.** Loi n° 2008-08, art. 33 (contrats d'au moins 20 000 F) et art. 37 (« dix (10) ans ») [COPIE]. Décret
  n° 2008-718, art. 39 (point de départ : la conclusion, ou l'exécution si elle est différée) [COPIE]. Loi n° 2008-12,
  art. 35 et 72 [COPIE CDP]. Loi n° 2021-25, art. 14 (factures : trois ans au moins) [JO]. Durées comptables OHADA et
  fiscales [NON LU].
- **Proposition.** 10 ans à partir de l'événement ou de la commande pour les paiements, billets, réservations,
  commandes, remboursements et retraits, sans les données inutiles (l'adresse de livraison est déjà effacée après
  7 jours). Le juriste valide le point de départ et l'application aux montants de moins de 20 000 F.

### J10. Factures, TVA et retenue à la source

- **Source.** Code général des impôts (loi n° 2012-31) [COPIE, version consolidée non datée] : art. 369 (TVA à 18 %),
  art. 200 (retenue de 5 % sur les prestations payées à des personnes physiques résidentes, à partir de 25 000 F),
  art. 202. Loi n° 2021-25, art. 12-14 (factures entre professionnels : en français, mentions, conservation 3 ans) [JO].
  Loi n° 2008-08, art. 10-4 (NINEA si assujetti) ; décret n° 2008-718, art. 8-6 (prix toutes taxes comprises).
- **Ce que fait l'application.** Aucune mention de TVA, aucune facture (annexe F1, F2).
- **Proposition.** Le fiscaliste confirme : frais de service et abonnements toutes taxes comprises ? qui facture quoi
  (Event Village ses frais et ses offres ; le partenaire ses ventes) ? retenue sur les commissions de parrainage versées
  à des particuliers ? Puis corriger les écrans (écart G5).

### J11. Le parrainage

- **Source.** Loi n° 2021-25 [JO] : art. 73 (interdit de faire « espérer des gains financiers résultant d'une progression
  géométrique du nombre des personnes recrutées », et le droit d'entrée versé à d'autres adhérents) ; art. 66-67 (vente
  avec prime) ; art. 3, 35-39 (loteries publicitaires). Aucun texte OHADA trouvé.
- **Ce que fait l'application.** Deux niveaux (le parrain, et le parrain du parrain). Commission calculée sur ce que gagne
  Event Village sur des achats réels. Aucun droit d'entrée. Total plafonné à ce que gagne Event Village sur l'achat
  (annexe PA3 à PA8).
- **Risque.** Le niveau 2 rémunère un recrutement indirect.
- **Proposition.** Probablement hors de l'art. 73 (pas de droit d'entrée, rémunération sur des ventes réelles, deux
  niveaux plafonnés). À confirmer ; sinon, supprimer le niveau 2. Ajouter l'outil d'annulation pour fraude (écart G24).
  Voir J10 pour la retenue à la source.

### J12. La publicité et la mise en avant

- **Source.** Loi n° 2008-08, art. 13 (publicité « clairement identifiée comme telle », annonceur identifiable) [COPIE].
  Décret n° 2008-718, chapitre VI [COPIE ; numérotation incertaine dans la reproduction]. Loi n° 83-20 du 28/01/1983
  relative à la publicité [COPIE] : art. 8, 9, 11 (« clairement distinguée comme telle »), art. 4 (autorisation pour
  la « profession de publicitaire »), art. 15. Projet de Code de la publicité adopté en Conseil des ministres en
  novembre 2025 [SECONDAIRE] : aucune promulgation trouvée.
- **Ce que fait l'application.** Aucune mise en avant payante ; « À la une » est un choix gratuit de l'équipe ;
  l'étiquette « Sponsorisé » est prévue mais fermée (annexe M1 à M3).
- **Proposition.** Texte actuel (§ 5.3). Avant toute ouverture : mention « Sponsorisé » et nom de l'annonceur, et
  vérifier si l'art. 4 de la loi n° 83-20 s'applique.

### J13. La prospection et les avis facultatifs

- **Source.** Loi n° 2008-12 [COPIE CDP] : art. 47 (pas de prospection « à l'aide de tout moyen de communication » sans
  consentement préalable), art. 68 et décret n° 2008-721, art. 58-61 (opposition gratuite, offerte dès la collecte).
  Loi n° 2008-08, art. 16 (exception pour les clients, limitée au « courrier électronique ») et art. 2-2 [COPIE].
  Loi n° 2021-25, art. 46 (publicité par courrier électronique : consentement « préalable, libre, avisé et exprès » ;
  preuve à la charge du fournisseur) et art. 90 [JO]. Code des communications électroniques (loi n° 2018-28), art. 196
  (délit, vise « quiconque ») [COPIE ARTP].
- **Ce que fait l'application.** Avis facultatifs activés par défaut, SMS compris (annexe N6). « Merci du lendemain »
  avec un lien vers l'événement (N7). « Bienvenue à l'entrée » est indispensable et nomme l'organisateur (N7). Pas de
  « STOP » dans les SMS (N8). Campagnes en brouillon seulement (N11).
- **Risque.** Un avis jugé publicitaire sans accord préalable relève du délit (art. 196).
- **Proposition.** Les rappels d'un billet acheté sont une information liée au contrat. Tout message qui pousse à
  acheter de nouveau demande un accord préalable : case non cochée d'avance. Le juriste dit si « Merci du lendemain » et
  « Bienvenue à l'entrée » en font partie. Campagnes : seulement avec accord et moyen d'arrêt (écarts G16, G17).

### J14. Les bases légales, sans « intérêt légitime »

- **Source.** Loi n° 2008-12, art. 33 [COPIE CDP] : consentement, ou nécessité pour une obligation légale, une mission
  d'intérêt public, l'exécution d'un contrat, la sauvegarde des intérêts de la personne. **Pas d'intérêt légitime du
  responsable.** Art. 4-4 (consentement « exprès, non équivoque, libre, spécifique et informé »). Décret n° 2008-721,
  art. 32 : exige le consentement sans reprendre les exceptions : contradiction apparente.
- **Proposition.** Rattacher la sécurité et la lutte contre la fraude (quotas, journal, vérifications du parrainage) à
  l'exécution du contrat et à l'obligation de sécurité de l'art. 71. Consentement pour tout ce qui est facultatif.
  Le juriste tranche la contradiction entre le décret et la loi.

### J15. Les transferts de données hors du Sénégal

- **Source.** Loi n° 2008-12 [COPIE CDP] : art. 49 (pays assurant « un niveau de protection suffisant » ; « informer la
  Commission » avant tout transfert), art. 50 (dérogations : contrat, consentement exprès pour un transfert « ponctuel,
  non massif »), art. 51 (autorisation si le pays n'offre pas de protection suffisante). Décret n° 2008-721, art. 42-44.
  Pratique de la CDP [COPIE] : le questionnaire de cdp.sn envoie tout transfert vers la demande d'autorisation ; l'avis
  trimestriel n° 04-2017 : « si les données sont stockées à l'étranger … la procédure de demande d'autorisation
  s'applique », « l'Union Européenne dispose d'un niveau adéquat de protection » et « La CDP n'a pas établi une liste ».
  Convention 108 : le Sénégal y est partie depuis le 01/12/2016 [SECONDAIRE]. Convention de Malabo, art. 14-6 [COPIE] :
  ne vise que les États de l'Union africaine.
- **Ce que fait l'application.** Données envoyées à Supabase (région non écrite dans le dépôt ; Irlande selon le
  client), MTarget, Resend, Stadia Maps, OpenStreetMap, services de notification de Google, Mozilla et Apple (annexe P1 à
  P10). Pays à confirmer pour chacun.
- **Risque.** Transfert sans autorisation : sanctions administratives (loi, art. 29-30 : jusqu'à 100 millions F CFA) et
  pénales.
- **Proposition.** Demande d'autorisation à la CDP avec l'annexe « transfert » listant chaque prestataire, son pays et
  son contrat. Contrats de traitement avec chacun. Pour les États-Unis, garanties contractuelles ; choisir la région
  européenne quand elle existe.

### J16. Les formalités auprès de la CDP — réglé

- **Décision du 29/11/2026.** Le client a obtenu l'autorisation de la CDP. Les textes le disent ; le numéro de récépissé
  est un réglage facultatif, affiché seulement s'il est renseigné (aucun texte lu n'impose de l'afficher, J22).
  Point retiré des vérifications. Toute nouvelle finalité ou tout nouveau prestataire devra être signalé à la CDP
  (décret n° 2008-721, art. 31 : modification à déclarer sous quinze jours ouvrables).

### J17. Les cookies

- **Source.** Loi n° 2008-12, art. 61 [COPIE CDP] : information « claire et complète » sur la finalité et sur les
  « moyens dont elle dispose pour s'y opposer » ; exemption pour ce qui est « strictement nécessaire ». Aucune
  délibération de la CDP sur les cookies trouvée.
- **Ce que fait l'application.** Seulement des cookies et un stockage nécessaires au service ; aucun traceur (annexe
  K1 à K13).
- **Proposition.** L'information de la partie 11 suffit, sans bandeau. Si une mesure d'audience est ajoutée un jour :
  bandeau avec moyen de s'opposer.

### J18. Les mineurs

- **Source.** Code de la famille, art. 276 (mineur : moins de 18 ans accomplis) et art. 340 (majorité à 18 ans)
  [COPIE vie-publique.sn]. Loi n° 2008-12, art. 4-4 (consentement donné par la personne « ou son représentant légal »).
  Aucun texte sur l'âge du consentement numérique.
- **Ce que fait l'application.** Aucun âge demandé (annexe D4).
- **Proposition.** Compte et paiement réservés aux 18 ans et plus, avec une déclaration à l'inscription (écart G19). Un
  mineur va à un événement avec un billet acheté par un parent. Les règles d'âge d'un événement sont celles de
  l'organisateur.

### J19. Les demandes d'accès, de correction et d'effacement

- **Source.** Loi n° 2008-12 [COPIE CDP] : art. 62-63 (accès, copie au coût de reproduction au plus), art. 66 (demandes
  abusives), art. 68 (opposition), art. 69 (correction et suppression : justifier l'avoir fait « dans un délai d'un (1)
  mois », sans frais, et prévenir les tiers destinataires). Décret n° 2008-721, art. 48-50 (demande « signée et datée »
  avec la copie d'une pièce d'identité ; réponse écrite), art. 61-62. **Aucun délai fixé pour répondre à une demande
  d'accès.**
- **Proposition.** Un mois pour toutes les demandes. Vérifier l'identité par un code SMS au numéro du compte plutôt que
  par la copie d'une pièce : moins de données. Le juriste dit si cela respecte l'art. 48 du décret.

### J20. La place des partenaires dans le traitement des données des clients

- **Source.** Loi n° 2008-12, art. 39 (sous-traitant : « contrat ou acte juridique consigné par écrit », instructions du
  responsable), art. 38 et 70 (confidentialité, engagement écrit des personnes qui traitent les données), art. 71
  [COPIE CDP].
- **Ce que fait l'application.** Organisateurs, salles, restaurants, contrôleurs et livreurs voient des données de
  clients ; l'organisateur peut exporter des téléphones pour une raison choisie, et chaque export est enregistré
  (annexe D17, D18, S14, TR7, C19, L2).
- **Proposition.** Le partenaire reçoit les données pour servir sa prestation et s'engage à ne pas les utiliser
  autrement (§ 3.1 et § 3.2). Contrôleurs et livreurs agissent sous son autorité. Engagement écrit de confidentialité
  pour l'équipe Event Village. Le juriste dit si le partenaire est un responsable distinct ou un sous-traitant.

### J21. Les contenus publiés par les partenaires

- **Source.** Loi n° 2008-08 [COPIE] : art. 3-2 et 3-3 (hébergeur non responsable s'il ignorait le caractère illicite ou
  a agi « promptement »), art. 3-4 (notification), art. 3-5 (« dispositif facilement accessible et visible » de
  signalement pour l'apologie des crimes contre l'humanité, l'incitation à la haine raciale et la pédopornographie),
  art. 4 (conserver les données d'identification des auteurs ; durée fixée par décret). Décret n° 2008-719, art. 11-13
  [COPIE CDP] : aucune durée fixée.
- **Ce que fait l'application.** Aucun moyen de signaler un contenu (écart G28) ; aucune charte de contenu (annexe O4).
- **Proposition.** Adresse et bouton de signalement ; règles de contenu au § 1.10. Garder l'identification de l'auteur
  d'un contenu retiré pendant [1 an] : durée à fixer par le juriste.

### J22. Les mentions légales

- **Source.** Loi n° 2008-08, art. 5-1 (dénomination, siège, téléphone, RCCM, capital ; directeur de la publication ;
  hébergeur) et art. 10 (raison sociale, adresse, email, téléphone, RCCM, capital, siège, NINEA si assujetti à la TVA,
  autorité ayant délivré une autorisation) [COPIE]. Décret n° 2008-718, art. 8-1 à 8-4. Acte uniforme OHADA sur les
  sociétés commerciales, art. 17 ; AUDCG, art. 59 [COPIE]. **Aucun texte lu n'impose d'afficher le numéro de
  déclaration CDP** : c'est un usage.
- **Proposition.** `mentions-legales.md` tel qu'écrit, une fois les informations fournies (question Q1).

### J23. La loi applicable, le tribunal et le règlement amiable

- **Source.** Loi n° 2008-08, art. 12 [COPIE] : loi de l'État du vendeur, sans priver le consommateur résident des
  protections impératives sénégalaises. Loi n° 2021-25, art. 18-18° (entraver les actions en justice) et art. 142-145
  (associations de consommateurs) [JO]. Instruction BCEAO n° 001-01-2024, art. 51 (Observatoire de la qualité des
  services financiers, pour les clients d'un prestataire de paiement) [JO]. **Aucun médiateur de la consommation
  trouvé.** Décret n° 2014-1653 sur la médiation et Code de procédure civile [NON LU].
- **Proposition.** Aucune clause de tribunal imposée aux consommateurs. Tribunal de commerce de Dakar pour les
  partenaires. Réclamation au support d'abord. Le juriste dit si l'Observatoire peut être cité pour un client de la
  plateforme (§ 1.13).

### J24. Les dettes des partenaires et les frais à leur charge

- **Source.** COCC, règles de la compensation [NON LU : articles à citer par le juriste].
- **Ce que fait l'application.** Un remboursement reprend la part du partenaire ; si son solde ne suffit pas, une dette
  est déduite de ses ventes suivantes (annexe A16). Les frais réels d'envoi des remboursements sont imputés au
  partenaire quand il annule lui-même son événement (A12).
- **Proposition.** Clauses expresses de compensation et d'imputation (§ 3.2 et § 3.6), avec un relevé lisible.

### J25. Les livreurs

- **Source.** Code du travail [NON LU].
- **Ce que fait l'application.** Le livreur a un compte, il est invité par un restaurant, l'application ne le paie pas ;
  il remet les espèces au restaurant (annexe L1, L3).
- **Proposition.** La relation de travail est entre le restaurant et le livreur (§ 3.5). Le restaurant répond de la
  livraison ; Event Village garde son recours (J1). Le juriste vérifie le risque de requalification.

### J26. Les textes à comparer au Journal officiel, et ceux qui n'ont pas été lus

- Décret n° 2008-718 : la reproduction lue (osiris.sn) n'a pas d'art. 23 et 24, et l'article qui ouvre le chapitre VI
  n'a pas de numéro. À comparer au JO n° 6440 du 29/11/2008, p. 1139 (scan sans texte).
- Loi n° 2008-08 : lue sur WIPO Lex et en copie CDP ; à comparer au JO n° 6404 du 26/04/2008.
- Loi n° 2008-12 et décret n° 2008-721 : copies publiées par la CDP (le décret est un scan du JO n° 6443).
- COCC : compilation privée. CGI : version consolidée non datée, à mettre à jour avec les lois de finances 2025 et 2026.
- Code pénal : numérotation des art. 431-17 et suivants après les lois n° 2016-29 et 2016-30.
- Code des communications électroniques : modifications après 2018.
- Non lus : partie encore en vigueur de la loi n° 94-63 ; décrets d'application de la loi n° 2021-25 (dont le
  n° 2022-89) ; délibération CDP n° 201600238 (vidéosurveillance) ; décision CDP du 15/03/2019 ; statut du Sénégal pour
  la Convention 108+ ; règlement n° 15/2002/CM/UEMOA ; instruction BCEAO n° 020 du 08/10/2026 (plafonds).
- **Réformes en cours** : projet de loi sur les données personnelles (autorité APDP), non adopté en octobre 2026
  [SECONDAIRE] ; loi n° 25/2026 sur les infrastructures d'information critiques, votée le 20/08/2026 [SECONDAIRE],
  promulgation et portée non vérifiées ; projet de Code de la publicité (2025). Les textes devront être revus si ces
  réformes aboutissent.

---

## Partie B. Les écarts dans l'application

Priorité : **Lancement** = à corriger avant d'encaisser de l'argent. **Publication** = à corriger avant de publier
la phrase concernée. **Ensuite** = lot suivant.

| N° | Écart | Base | Correction proposée | Priorité | Preuve |
|---|---|---|---|---|---|
| G1 | Aucune page légale ni lien : pied de page, inscription, paiement, aide. | Loi 2008-08 art. 5, 10 ; décret 2008-718 art. 8, 10 | Pages des trois textes (lot Accueil A) ; liens dans le pied de page, à l'inscription, au paiement, sur `/aide`. | Lancement | X1 à X5 |
| G2 | Aucune acceptation des conditions, à l'inscription (client et partenaire) ni au paiement ; aucune version enregistrée. | Loi 2008-08 art. 24-25 ; décret art. 11, 36 | Case à cocher et version acceptée enregistrée (compte et paiement). | Lancement | X3, D1, D6 |
| G3 | La case « J'ai lu les conditions d'annulation » d'une salle n'est ni envoyée ni gardée. | Décret art. 11 | L'envoyer et l'enregistrer avec la réservation. | Lancement (si salles ouvertes) | S13 |
| G4 | Les conditions de remboursement ne sont pas affichées avant le paiement : billets (seulement annulation et report de plus de 24 h), commandes (annulation impossible après le début de la préparation ; retrait non récupéré perdu), tables de restaurant (acompte perdu si absent). Aucune mention sur la rétractation. | Décret art. 8-11°, 13, 18 ; loi 2021-25 art. 8 | Un encadré court au récapitulatif de chaque paiement, avec un lien vers les conditions. | Lancement | B11, C18, TR6 |
| G5 | L'identité légale d'Event Village et du partenaire (raison sociale, NINEA) n'apparaît ni à l'écran ni sur les justificatifs ; aucune facture ; aucune mention de TVA. | Loi 2008-08 art. 10 ; loi 2021-25 art. 12-13 ; CGI art. 369 | Reçu de paiement avec ces mentions ; factures aux partenaires selon J10. | Lancement | F1, F2, B32 |
| G6 | Aucun délai de remboursement promis ; un versement peut rester bloqué sans échéance. | Décret art. 22 (15 jours) | Promettre un délai, alerter l'équipe avant son terme. | Lancement | A14, A15 |
| G7 | La retenue des frais de l'opérateur au 3e paiement en double n'est annoncée nulle part. | Loi 2021-25 art. 8 | L'annoncer dans les conditions et au moment du doublon, ou la supprimer. | Publication | B15 |
| G8 | L'anonymisation réécrit dans le journal, en clair, l'ancien nom et l'ancien téléphone, juste après les avoir effacés. | Loi 2008-12 art. 69 | Ne garder dans `oldValue` que l'identifiant et le statut. | Publication (avant de promettre l'effacement) | E5 |
| G9 | L'anonymisation laisse la photo (espace public), la ville, le code de parrainage et son ancien alias tiré du numéro, le contenu des avis. | Loi 2008-12 art. 35, 69 | Les effacer aussi ; garder les données de paiement pour la durée légale (J9). | Publication | E7 |
| G10 | Aucune suppression du compte ni copie des données en libre-service : tout passe par un administrateur. | Loi 2008-12 art. 62, 69 | La procédure par le support suffit au lancement ; bouton « Supprimer mon compte » et copie des données ensuite. | Ensuite | E1, E8 |
| G11 | Aucune durée de conservation appliquée pour : codes, cloche, file d'envoi, journal, scans, transferts, paiements, remboursements, retraits, abonnements aux notifications, données des salles et des tables. | Loi 2008-12 art. 35, 72 ; décret art. 66 | Purges selon le tableau de la partie 6 de la politique, après validation (Q10). | Publication | R6 |
| G12 | Les purges planifiées existantes dépendent d'un script lancé à la main avec des secrets Vault ; rien ne prouve qu'il tourne en production. | Loi 2008-12 art. 35 | Vérifier en production ; contrôle dans la vérification de déploiement. | Lancement | R7 |
| G13 | Les pièces d'identité et documents des partenaires sont gardés sans limite, même remplacés ou après anonymisation. | Loi 2008-12 art. 35 ; art. 20 (numéro national) | Effacer l'ancienne pièce au remplacement ; durée après la fin du partenariat. | Publication | R6, E7, D7 |
| G14 | Les photos de profil sont dans un espace public, lisibles par quiconque a l'adresse. | Loi 2008-12 art. 71 | Espace privé et liens signés, ou avertir à l'envoi. | Ensuite | D5 |
| G15 | L'adresse IP de l'inscription partenaire est gardée sans limite dans le journal. | Loi 2008-12 art. 35 | Durée courte, ou ne pas la garder. | Ensuite | D8 |
| G16 | Avis facultatifs activés par défaut, SMS compris ; aucun moyen d'arrêter un SMS facultatif depuis le message ; « Merci du lendemain » facultatif mais activé ; « Bienvenue à l'entrée » indispensable alors qu'il nomme l'organisateur. | J13 | Facultatifs coupés jusqu'à l'accord ; lien d'arrêt ; reclasser selon J13. | Lancement | N6 à N8 |
| G17 | L'écran « Communications » rassemble les numéros de tous les comptes, sans accord ni désabonnement (envoi coupé). | J13 | Garder l'envoi coupé ; ne compter que les comptes qui ont accepté. | Ensuite | N11 |
| G18 | La demande d'autorisation des notifications du navigateur n'est précédée d'aucune information. | Loi 2008-12 art. 58 | Une phrase avant la demande : ce qui sera envoyé, par quels services. | Ensuite | N15, P10 |
| G19 | L'âge n'est ni demandé ni déclaré. | J18 | Déclaration « J'ai 18 ans ou plus » avec la case G2. | Lancement | D4 |
| G20 | Allergènes facultatifs : rien n'est affiché s'ils ne sont pas renseignés. | Information du consommateur | Afficher « Allergènes non indiqués : demandez au restaurant ». | Lancement (si repas ouverts) | C17 |
| G21 | Commandes : le reste payé plus tard en ligne porte des frais non affichés au départ ; aucune limite de durée pour une livraison « en route » ; aucun remboursement possible après la remise (le signalement n'apporte qu'une réponse écrite). | Loi 2008-08 art. 11 ; décret art. 8-6 | Afficher ces frais ; délai maximal de livraison ; geste ou remboursement après signalement fondé. | Lancement (si repas ouverts) | C3, C14 |
| G22 | Salles : aucune règle pour un client absent ni pour un litige. Tables d'un événement : aucune annulation d'une seule table par l'organisateur ; origine de remboursement prévue mais jamais posée. | Loi 2008-08 art. 11 | Règles à écrire puis à coder. | Ensuite | S15, TE10 |
| G23 | Textes contradictoires : le bandeau d'un événement suspendu dit « fermée par l'organisation » et « billets valables », alors que seule l'équipe suspend et que le QR est coupé ; un client suspendu lit « billets valables », mais son QR est coupé et seule l'entrée par pièce d'identité lui reste. | Loi 2021-25 art. 8 | Aligner les textes. | Publication | B29, O6 |
| G24 | Parrainage : aucun outil pour annuler une commission frauduleuse ; conditions complètes absentes de l'écran ; la grille ne se change qu'en base. | J11 | Outil d'annulation motivé ; lien vers la partie 4 ; écran de la grille. | Publication (§ 4.5) | PA13, PA15, PA5 |
| G25 | Abonnements : l'essai n'a aucun effet, les limites affichées (« Jusqu'à 2 événements ») ne sont pas appliquées, les offres viennent des données de démonstration. | Loi 2021-25 art. 8 | Fixer les offres (Q13) avant toute vente ; retirer les limites non appliquées de l'écran. | Avant toute vente d'offre | AB1 à AB5 |
| G26 | Le grand livre n'a pas de verrou contre la suppression par le compte de service ; aucune durée de conservation. | J9 | Déclencheur qui interdit modification et suppression ; durée de 10 ans. | Ensuite | F3 |
| G27 | Sur l'appareil : cookie de session de 400 jours lisible par le script de la page ; numéro de paiement gardé en clair ; billets hors ligne non chiffrés. Tout est effacé à la déconnexion. | Loi 2008-12 art. 71 | Décrit dans la politique (§ 9, § 11) ; réduire la durée de session. | Ensuite | K1, K5, K11 |
| G28 | Aucun moyen de signaler un contenu illicite. | Loi 2008-08 art. 3-5 | Lien « Signaler » sur les fiches et adresse dédiée. | Lancement | O4 |
| G29 | Les images Unsplash restent autorisées pour la démonstration. | — | Retirer de `next.config.mjs` avant le lancement. | Lancement | P13 |
| G30 | La région de la base de données et l'hébergeur de l'application ne sont écrits nulle part dans le dépôt. | Loi 2008-12 art. 49, 58 ; loi 2008-08 art. 5 | Les documenter dans `docs/deploiement-projet-neuf.md` (Q2, Q3). | Lancement | P6, P7 |


### Statut des écarts après le lot « Légal A » (29/11/2026, branche `legal/integration`, non fusionnée)

Détail et preuves : `docs/legal-a-rapport.md`. « Légal B » : lot suivant, déjà commandé (branche `legal/donnees`).

| N° | Statut | Ce qui est fait, ou ce qui reste |
|---|---|---|
| G1 | Corrigé | Pages `/conditions`, `/confidentialite`, `/mentions-legales` (versions publiées, téléchargement), pied de page commun, liens à l'inscription, avant chaque paiement et dans l'aide. |
| G2 | Corrigé | Cases « J'accepte les conditions générales » à l'inscription (client et partenaire) et avant chaque paiement (une fois par version) ; version, date, canal et paiement enregistrés (`legal_acceptances`). |
| G3 | Corrigé | Case des conditions d'annulation d'une salle envoyée, exigée et enregistrée avec la réservation. |
| G4 | Corrigé | Encadré avant chaque paiement : billets, tables d'un événement, salles, tables de restaurant, repas ; accord exprès « pas de droit de rétractation » pour les billets et les tables d'un événement. |
| G5 | Corrigé | Reçu de chaque paiement (page et PDF) : vendeur pour son compte (nom, raison sociale et NINEA s'ils sont renseignés), Event Village pour les frais, identité légale, TVA selon le réglage. Limite : la ligne « Reçu » de l'email n'est pas un lien (gabarit des emails). |
| G6 | Corrigé | Délai de 15 jours promis (textes et encadrés) ; alerte de l'équipe à 10 jours (`refund_overdue_alert`, tâche de rapprochement des paiements). |
| G7 | Corrigé | Retenue annoncée dans les conditions et dès le premier remboursement d'un doublon. |
| G8, G9 | Lot « Légal B » | Anonymisation sans copie de l'ancien profil au journal ; effacements complémentaires. |
| G10, G14 | Lot « Légal B » | Avis chiffré demandé par la consigne du lot B. |
| G11, G12 | Lot « Légal B » | Purges réelles et contrôle de leur planification (ajouté à la garde de mise en ligne). |
| G13, G15 | Ouvert | Non traités par le lot A ; à rattacher aux purges du lot B ou au lot suivant. |
| G16, G17, G18 | Lot « Légal B » | Avis facultatifs coupés par défaut, moyen d'arrêt, campagnes réservées aux comptes qui ont accepté, phrase avant les notifications. |
| G19 | Corrigé | « J'ai 18 ans ou plus » exigé à l'inscription (client et partenaire) et enregistré. |
| G20 | Corrigé | « Allergènes non indiqués : demandez au restaurant » affiché quand rien n'est renseigné. |
| G21 | Partiel | Frais du reste payé plus tard annoncés dans l'encadré ; durée limite d'une livraison « en route » et remboursement après la remise : non traités (lot suivant). |
| G22 | Ouvert | Client absent ou litige d'une salle, annulation d'une seule table par l'organisateur : non traités par le lot A. |
| G23 | Corrigé | Textes de la suspension alignés (bandeau de l'événement, compte suspendu). |
| G24 | Ouvert | Outil d'annulation d'une commission pour fraude (décision Q12) : à faire. |
| G25 | Partiel | Offres et mise en avant masquées dans les textes par un réglage tant qu'elles ne sont pas livrées (Q13, Q14) ; application des limites des offres : lot suivant. |
| G26 | Lot « Légal B » | Grand livre en lecture seule hors du moteur. |
| G27 | Lot « Légal B » | Session de 30 jours au plus. |
| G28 | Corrigé | Lien « Signaler » sur les fiches, page de signalement (quota), traitement par l'équipe, accusé de réception. |
| G29 | **Non fait** | Bloqué : le test d'audit `cvcb-2-gardes` exige qu'Unsplash reste autorisé ; décision à prendre (voir le rapport). |
| G30 | Corrigé | Région de la base dans l'Union européenne (Irlande conseillée) écrite dans `docs/deploiement-projet-neuf.md` ; hébergeur, son adresse, son téléphone et son pays en réglages (à choisir). |

---

## Partie C. Les questions au client — remplacées par les décisions du 29/11/2026

Le client a confié les décisions au chef de projet. Elles s'imposent aux textes et à l'application (lots « Légal A » et
« Légal B ») :

| Question | Décision |
|---|---|
| Q1, Q2, Q5, Q20 | Informations de la société, hébergeur, numéro CDP, adresse « données personnelles » : réglages « Informations légales » du super-administrateur, historisés ; adresse « données » par défaut donnees@eventvillage.sn. La mise en ligne est refusée tant que l'identité de l'exploitant n'est pas complète et que les textes ne sont pas validés par le juriste. Le récépissé CDP est facultatif. |
| Q3 | Base de production dans une région de l'Union européenne. |
| Q4 | SamirPay agréé par la BCEAO (confirmé par le client). Jamais de paiement avec un solde. |
| Q6 | Vente « au nom et pour le compte » du partenaire ; Event Village vend en son nom ses frais de service, abonnements et mises en avant. Vendeur affiché avant paiement et sur le reçu. |
| Q7 | Comptes et paiements réservés aux 18 ans et plus (case à l'inscription). |
| Q8 | Changement de ville = droit au remboursement, comme un report de plus de 24 h. Salles : 7 jours ouvrables de rétractation. Billets et tables d'un événement : pas de rétractation, case d'accord exprès. Repas : pas de rétractation. |
| Q9 | Remboursement en 15 jours au plus ; alerte de l'équipe à 10 jours. |
| Q10 | Durées de la politique (partie 6) adoptées (lot « Légal B »). |
| Q11 | Revente hors application à un prix supérieur interdite ; transfert gratuit prévu. |
| Q12 | Valeurs du lancement confirmées ; préavis de 30 jours aux partenaires. |
| Q13 | Offres Starter 2 500 / 7 500 F, Business 5 000 / 15 000 F, Premium 10 000 / 30 000 F (mois / trimestre) ; rien d'essentiel perdu à la fin de l'essai. Paragraphe masqué tant que les offres ne sont pas ouvertes. |
| Q14 | Mise en avant payante (3, 7, 14 jours), « Sponsorisé » et nom de l'annonceur. Paragraphe masqué tant qu'elle n'est pas ouverte. |
| Q15 | Second niveau du parrainage gardé (**à confirmer par le juriste**, J11) ; annulation pour fraude par le super-administrateur, motif obligatoire, parrain prévenu. |
| Q16 | Réglages « Assujettie à la TVA » (non par défaut) et « taux » (18 %) ; le reçu montre la TVA seulement si le réglage est activé. Retenue sur les commissions : **pour le fiscaliste** (J10), pas codée. |
| Q17 | Les livreurs dépendent du restaurant, jamais d'Event Village. |
| Q18 | Tous les services ouverts au lancement. |
| Q19 | Accord pour les avis facultatifs : lot « Légal B ». |
| Q21 | Français seulement. |
| Q22 | Tribunal de commerce de Dakar avec les partenaires ; aucune clause de tribunal pour les consommateurs. |

Le détail des changements de texte qui en découlent est dans `changements-apres-relecture.md`.

---

## Partie D. L'annexe des preuves dans le code

Chemins relatifs au dépôt. `M/` = `supabase/migrations/`. Chaque ligne a été relevée dans `main` à `656d5e33c` ; les
règles les plus engageantes ont été relues une seconde fois (remboursement d'un billet, montants rendus, grille et base
du parrainage, retraits, salles, tables, retrait d'une commande, mise en avant, anonymisation).

### X. Les textes légaux dans l'application

| N° | Règle | Preuve |
|---|---|---|
| X1 | Aucune route de conditions, de confidentialité, de mentions légales ou de cookies sous `app/`. | liste de `app/` ; recherche « confidentialit », « CGU », « CGV », « conditions générales », « mentions légales » : rien |
| X2 | Pied de page de l'accueil : Explorer, Mes billets, Salles, Devenir partenaire, « Tous droits réservés » ; aucun lien légal ni vers `/aide`. | `app/page.tsx:349-377` |
| X3 | Inscription client et partenaire : aucune case ni aucun lien vers des conditions. | `app/register/page.tsx:450-611` ; `app/partner/register/page.tsx` ; `lib/validations/auth.ts:146-158, 216-246` (aucun champ d'acceptation) |
| X4 | Écran de paiement : aucun texte légal. | `components/payment/PaymentModal.tsx` |
| X5 | Page `/aide` : billet, remboursement, mot de passe, compte suspendu, devenir organisateur ; rien sur les données. | `app/aide/page.tsx:21-75` |
| X6 | Contacts du support : trois réglages vides par défaut ; adresse de repli `support@eventvillage.net`. | `lib/support-contact.ts:14-21` ; `lib/support.ts:8` |

### N. Avis (notifications)

| N° | Règle | Preuve |
|---|---|---|
| N1 | Quatre canaux : cloche de l'application, SMS, email, notification du navigateur. | `lib/notifications/catalog-types.ts:41` (`Channel = 'IN_APP' \| 'SMS' \| 'EMAIL' \| 'PUSH'`) |
| N2 | Le SMS (MTarget) est le canal essentiel ; l'email (Resend) et le push sont coupés sans clé. | `lib/notifications/channels.ts:4-8` ; `lib/env.ts:50-53` |
| N3 | Les adresses techniques (`@eventvillage.sn`, `.invalid`) ne reçoivent jamais d'email ; seule une adresse vérifiée en reçoit. | `lib/notifications/channels.ts:40` ; `docs/glossaire.md` § 4 |
| N4 | Chaque avis est « indispensable » (ESSENTIAL) ou « facultatif » (OPTIONAL) ; les facultatifs sont rangés en 5 sujets. | `lib/notifications/catalog-types.ts:44-46` |
| N5 | Indispensables, impossibles à couper : codes de connexion, confirmations d'achat et reçus, billets transférés, annulations, remboursements, sécurité du compte, changements de date ou de lieu, suspension d'un événement. | `app/api/notifications/preferences/route.ts:67-77` |
| N6 | Facultatifs réglables canal par canal ; sans réglage enregistré, tout est activé. | `app/api/notifications/preferences/route.ts:12-14, 28, 32` |
| N7 | « Bienvenue à l'entrée » est indispensable sur les 4 canaux et nomme l'organisateur ; « Merci du lendemain » est facultatif (sujet AFTER_EVENT). | `supabase/migrations/20261125000001_f4_registre.sql:51-53` ; `lib/notifications/catalog.ts:3278` |
| N8 | Désabonnement des emails facultatifs (pied de page, en-tête List-Unsubscribe) ; aucun « STOP » dans les SMS. | `lib/notifications/email-layout.ts:18-19, 43-45` |
| N9 | Heures de nuit : 01 h à 07 h (heure de Dakar), réglables par le super-administrateur. | `20261125000001_f4_registre.sql:134-139` (`notif.sms_quiet_start` = 1, `notif.sms_quiet_end` = 7) |
| N10 | La nuit, seuls le SMS et le push non urgents sont reportés à 7 h ; l'email et la cloche partent tout de suite ; un avis lié à un événement qui commence dans moins de 12 h part tout de suite. | `notification_outbox_claim`, `20261230000001_avis_titulaires_table.sql:1019-1036` |
| N11 | Écran « Communications » (campagnes) : envoi désactivé, brouillons seulement ; il compte pourtant les numéros de tous les comptes. | `app/api/admin/communications/route.ts:79-83, 92-94, 133` ; `app/admin/communications/page.tsx:219` |
| N12 | SMS préfixés « Event Village : » ; contiennent titre, date, lieu, montants, liens, codes à usage unique (valables 10 min). | `lib/notifications/catalog.ts:16-19, 800, 998, 3844-3870` |
| N13 | Le code à usage unique n'est jamais gardé dans le journal des envois. | `lib/notifications/sync-log.ts:1-5` |
| N14 | Aucune purge de la file d'envoi, de la cloche ni du journal des envois. Seule l'anonymisation vide numéro et adresse dans la file. | recherche `DELETE FROM public.notification_outbox` / `notifications` : introuvable ; `notification_outbox_anonymize`, `20261230000007_avis_cv_anonymisation.sql:66-95` |
| N15 | La permission « notifications » du navigateur n'est demandée qu'au clic sur « Activer les notifications ». | `lib/push/client.ts:3-6, 174-176` |

### P. Prestataires et données envoyées

| N° | Prestataire | Données envoyées | Preuve |
|---|---|---|---|
| P1 | SamirPay (encaissement) | montant, n° de commande, adresse de retour, opérateur (Wave / Orange Money), téléphone du payeur, description (titre de l'événement ou nom de l'offre) | `lib/samirpay/http-client.ts:225-236` ; `lib/payments/checkout.service.ts:327` ; `lib/payments/payment.service.ts:93` |
| P2 | SamirPay (versements : remboursements, retraits) | téléphone, opérateur, montant, prénom, nom | `lib/samirpay/http-client.ts:302-308` |
| P3 | MTarget (SMS) | numéro, texte, expéditeur `EV-Village` | `lib/sms/mtarget-http.adapter.ts:128-147` (`https://api-public-2.mtarget.fr/messages`) |
| P4 | Resend (email) | adresse, objet, contenu (jusqu'à 10 numéros de billets) ; expéditeur `notifications@eventvillage.net` | `lib/email/resend-http.adapter.ts:44, 70-78` ; `lib/notifications/catalog-types.ts:91-96` |
| P5 | Supabase (base, connexion, fichiers, temps réel) | toutes les données de l'application | `lib/env.ts:31-34` ; `next.config.mjs:84` |
| P6 | Région Supabase | **introuvable dans le dépôt** (« région la plus proche de Dakar ») — le brief du client indique Irlande | `docs/deploiement-projet-neuf.md:20` ; `supabase/config.toml` (lignes de région en commentaire) |
| P7 | Hébergeur de l'application | **pas choisi** | `docs/deploiement-projet-neuf.md:873, 978` |
| P8 | Stadia Maps (fonds de carte) | le navigateur demande les images de la zone affichée (adresse IP, zone) ; aucune clé, authentification par domaine | `lib/map/tiles.ts:5-7, 17-18` |
| P9 | OpenStreetMap Nominatim (recherche d'adresse, par le serveur, pour l'organisateur) | texte cherché ; résultats gardés 30 jours | `lib/places/place-search.ts:1-15` ; `lib/env.ts:88-89` |
| P10 | Services push des navigateurs (Google FCM, Mozilla, Apple) | message chiffré (aes128gcm) ; l'abonnement garde l'adresse du service, les clés et l'agent utilisateur (200 caractères) | `lib/push/endpoints.ts:20-22` ; `lib/push/web-push.adapter.ts:60-68` ; `20261103000002_lot6_outbox.sql:290-302` |
| P11 | Polices | auto-hébergées, rien chez Google | `app/layout.tsx:2, 16-18` ; `next.config.mjs:83` |
| P12 | Mesure d'audience, pixels, Sentry | **aucun** | recherche gtag, googletagmanager, sentry, posthog, plausible, mixpanel, hotjar, clarity, fbq, @vercel : introuvable |
| P13 | Unsplash | autorisé pour des images de démonstration, « à retirer » | `next.config.mjs:76, 167-170` |
| P14 | Google Maps, Google Agenda, WhatsApp | ouverts seulement au clic de l'utilisateur ; le livreur ouvre l'adresse du client dans Google Maps | `lib/events/directions.ts:6` ; `lib/events/calendar-links.ts:113` ; `components/tickets/transfer-whatsapp.ts:46` ; `components/orders/courier/courier-view.ts:253` |
| P15 | QR et PDF | produits sur place, sans service extérieur | `package.json` (qrcode.react, jsqr, @zxing) |

### K. Stockage sur l'appareil

| N° | Nom | Rôle, durée | Preuve |
|---|---|---|---|
| K1 | cookie `sb-<projet>-auth-token` (parfois `.0`, `.1`) | session ; SameSite=Lax, Secure en https, non HttpOnly ; 400 jours selon l'audit d'authentification (non vérifiable sans node_modules) | `lib/supabase/cookie-options.ts:6, 15-16` ; `docs/audit-authentification.md:17, 178` |
| K2 | cookie `ev_admin_device` | appareil d'un administrateur (double vérification), 1 an, httpOnly, SameSite=Strict | `lib/admin/step-up.ts:28-29, 78-85` |
| K3 | cookie `ev-theme` | thème clair/sombre, 1 an | `lib/theme.ts:4-5, 14-15, 28` |
| K4 | cookie `ev-session-close` | signal de fin de session, 5 minutes | `middleware.ts:228` ; `lib/auth/session-signal.ts:8-10` |
| K5 | localStorage `event-village:appareil:*` | dernier opérateur et numéro de paiement, recherches récentes, demandes de table, prénoms d'invités, panier, table choisie ; effacé à la déconnexion | `lib/device/device-prefs-purge.ts:1-34` ; `lib/device/device-prefs.ts:1-9` |
| K6 | localStorage `ev-brouillon:v1:*` | brouillon d'événement, 7 jours, effacé à la déconnexion | `lib/events/local-draft.ts:1-20` |
| K7 | localStorage `ev-city`, `ev-push-appareil`, `ev-barre-laterale`, `ev_scanner_auto_return_ms` | ville d'un visiteur, push coupé sur l'appareil, barre repliée, réglage du scanner | `lib/events/city-preference.ts:6` ; `lib/push/client.ts:31` ; `components/layout/sidebar-state.ts:7` ; `app/controller/scanner/page.tsx:199` |
| K8 | localStorage `ev-scan-session:v1:*`, `ev-scan-pending:v1:*` | mémoire du contrôle, sans nom ni téléphone, 24 h | `lib/scan/scan-memory.ts:7-8` ; `lib/scan/scan-session.ts:5-9` |
| K9 | localStorage `ev_login_*`, `ev_recovery_*`, `ev_reset_*` | compteurs d'échecs et blocages de connexion | `components/auth/LoginForm.tsx:64-65` ; `app/forgot-password/page.tsx:53-54` |
| K10 | sessionStorage `event-village:paiement:*`, `ev-cart:*`, `ev_login_prefill_phone`, `ev_recovery_*` | lien de paiement, panier, numéro reporté de l'inscription à la connexion | `lib/payments/payment-handoff-purge.ts:2, 11` ; `components/event-page/EventTicketing.tsx:82` ; `components/auth/LoginForm.tsx:137` |
| K11 | IndexedDB `event-village-offline` | billets hors ligne (codes d'entrée, n° de billet, catégorie, titre, date, lieu) ; non chiffré ; effacé à la déconnexion, au changement de compte, au transfert, à l'expiration | `lib/tickets/offline-store.ts:1-15` ; `lib/tickets/offline-clock.ts:23-49` |
| K12 | Cache Storage `ev-hors-ligne-lot7-1` | page publique `/billet/hors-ligne` et fichiers statiques, sans donnée personnelle ; jamais `/api/` | `public/sw.js:5-11, 29-34, 46-49` |
| K13 | aucun bandeau, aucun traceur publicitaire ni de mesure d'audience | — | voir P12 |
| K14 | Permissions : position (« Autour de moi » : centre la carte, jamais envoyée ; organisateur : « Utiliser ma position » devient l'adresse du lieu), caméra (scan, aucune image envoyée), notifications | `components/explore/ExploreMap.tsx:384, 391` ; `components/ui/MapPicker.tsx:241-258` ; `components/scan/CameraQrScanner.tsx:362` ; `next.config.mjs:217` |

### D. Données des comptes

| N° | Règle | Preuve |
|---|---|---|
| D1 | Client : téléphone sénégalais, prénom, nom, mot de passe, email facultatif, code de parrainage facultatif. | `lib/validations/auth.ts:146-158` |
| D2 | Le téléphone est vérifié par un code SMS de 6 chiffres valable 10 min avant toute création de compte. | `app/api/auth/register/start/route.ts:14, 56-57` ; `app/api/auth/register/route.ts:167, 209` |
| D3 | L'email reste « en attente » jusqu'au lien de vérification ; le compte a une adresse technique. | `app/api/auth/register/route.ts:130, 204-205` |
| D4 | Ni date de naissance ni âge demandés, aucun contrôle d'âge. | recherche birth, naissance, min_age, majeur : introuvable |
| D5 | Photo de profil facultative (webp, 2 Mo) dans un espace de fichiers **public**. | `20261108000004_lot9_compte.sql:39` ; `app/api/account/avatar/route.ts:16` |
| D6 | Partenaire : raison sociale, nom commercial, description, adresse, ville, activités, prénom et nom du gérant, téléphone, email obligatoire, mot de passe ; NINEA et RCCM facultatifs ; pièce d'identité du gérant et document d'entreprise obligatoires. | `lib/validations/auth.ts:216-246` ; `app/partner/register/page.tsx:234-235` |
| D7 | Pièces des partenaires dans un espace **privé**, servies par lien signé de 5 min au titulaire ou à un administrateur autorisé. | `0005_storage_and_auth.sql:31-37` ; `app/api/partner/documents/signed-url/route.ts:16, 26-31` |
| D8 | Adresse IP de l'inscrit gardée dans le journal à l'inscription partenaire. | `partner_register_finalize`, `20270110000002_l13c1_inscription.sql:149-152` |
| D9 | Paiement : numéro payeur Wave/Orange Money et opérateur gardés sur chaque paiement ; réponse brute du prestataire gardée. | `20261031000013_lot2_reservations.sql:19-20` ; `0001_initial_schema.sql:512-543` |
| D10 | Remboursements : opérateur, numéro, prénom, nom (table `cashouts`). Retraits : opérateur, numéro. Aucune coordonnée bancaire (retrait par virement fermé). | `20261031000017_lot2_remboursements.sql` ; `20261101000007_lot3_retraits.sql:19-20` ; `20261101000002_lot3_reglages.sql:71` |
| D11 | Aucune carte bancaire. | `lib/samirpay/*` (Wave, Orange Money seulement) |
| D12 | Contrôleur : invité par numéro avec prénom facultatif ; son accord est demandé avant de rejoindre une équipe. | `app/api/partner/team/invite/route.ts:72-89` ; `app/api/partner/team/assignments/route.ts:60, 297-324` |
| D13 | Scans à l'entrée : billet, événement, contrôleur, résultat, méthode, identité vérifiée, date. | `20261101000010_lot4_scan.sql:29` |
| D14 | Transfert de billet : numéro ou email du destinataire gardé. | `20260908000001_ticket_transfers_p2p.sql:37` |
| D15 | Quotas anti-abus : IP et numéro en clair, effacés environ 2 jours après (au hasard d'un appel sur cent). Tentatives de connexion : empreinte seulement, effacées après 1 jour. | `lib/sms/sms-guard.ts:100-106` ; `quota_reserve`, `20261031000011_lot1c9_quotas.sql:85-87` ; `20261112000002_lot9quinquies_connexion.sql:22-34` |
| D16 | Journal d'audit (`audit_logs`), lisible par le seul super-administrateur. | `0001_initial_schema.sql:665-678` ; `20261108000001_lot9_securite.sql:711-712` |
| D17 | Exports de participants journalisés ; téléphone et email exportés seulement pour une finalité choisie (information urgente, sécurité et accueil). | `participants_export`, `20261110000010_lot9ter_pilotage.sql` (≈ l. 963-1033) ; `app/api/partner/events/[id]/participants-export/route.ts:16-22` |
| D18 | Contrôleur : voit au scan le nom complet du porteur, le n° du billet, la catégorie, le prix. | `ticket_scan`, `20261115000009_cvf1_verdict_hors_plage.sql:271, 377` |
| D19 | Une ligne `users` n'est lisible que par son titulaire ou un administrateur. | `20261110000001_lot9ter_rls.sql:180-182` |
| D20 | Sécurité : mots de passe chez Supabase Auth ; codes hachés (HMAC-SHA256), 5 essais ; sessions révocables (« Se déconnecter partout ») ; double vérification des administrateurs ; HSTS. | `lib/auth/otp-store.ts:8-10, 25` ; `lib/auth/sessions.ts:15-17` ; `app/api/auth/sign-out-global/route.ts` ; `20261112000007_lot9quinquies_admin_step_up.sql:4-8` ; `next.config.mjs:216` |

### R. Conservation

| N° | Donnée | Durée réelle | Preuve |
|---|---|---|---|
| R1 | Pièces de partenaire jamais rattachées à un dossier | 24 h | `lib/partners/documents.ts:151, 159-176` ; `app/api/cron/stock-reservations/route.ts:32` |
| R2 | Adresse, téléphone, consignes d'une commande | 7 jours après la remise (réglable 1 à 90 j) ; tout de suite si la commande n'est jamais transmise | `order_tick`, `20261130000006_l12a_etapes.sql:1045-1053` ; `20261130000001_l12a_reglages.sql:28` ; `private.order_close_apply` |
| R3 | Quotas (IP, numéro) / tentatives de connexion | ≈ 2 jours / 1 jour | voir D15 |
| R4 | Résultats de recherche d'adresse | 30 jours | `lib/places/place-search.ts:1-15` |
| R5 | Brouillon d'événement sur l'appareil | 7 jours | `lib/events/local-draft.ts` |
| R6 | **Sans limite** : codes à usage unique (empreintes), cloche, file d'envoi, vérifications d'email, liens de réinitialisation, journal d'audit, scans, téléchargements hors ligne, exports, pièces rattachées (même remplacées), paiements (numéro payeur), remboursements, retraits, transferts, abonnements push, données des salles et des tables | recherche `DELETE FROM` / `.delete()` : aucune purge |
| R7 | Les purges planifiées (R1, R2, affiches) dépendent d'un script lancé à la main avec des secrets Vault ; aucun `cron.schedule` dans les migrations | `supabase/ops/schedule-crons.sql:4-5, 46-66` |

### E. Suppression et anonymisation

| N° | Règle | Preuve |
|---|---|---|
| E1 | Aucune suppression du compte par l'utilisateur ; seule la photo se supprime. | `app/api/account/avatar/route.ts:148` ; aucune route DELETE sous `app/api/account`, `app/api/auth` |
| E2 | Anonymisation par un administrateur (permission `users.write` ; super-administrateur pour un administrateur ou un partenaire), immédiate. | `app/api/admin/users/[id]/anonymize/route.ts:17` ; `lib/admin/admin.service.ts:401-403` |
| E3 | Effacé : prénom et nom → « Utilisateur Supprimé », email technique, téléphone 000000000, statut SUPPRIME, connexion bannie, sessions révoquées, rôles et affectations retirés, codes effacés, file d'envoi vidée. | `lib/admin/admin.service.ts:422-452, 463-477, 525-536` |
| E4 | Journal d'audit pseudonymisé (téléphone, nom, email → « [anonymisé] », IP et navigateur vidés). | `audit_logs_pseudonymize`, `20261111000003_lot9quater_droits.sql:172-226` |
| E5 | **Défaut** : juste après, la ligne `ANONYMIZE_USER` réécrit l'ancien profil en clair (`oldValue: targetUser`). | `lib/admin/admin.service.ts:383-386, 560-567` |
| E6 | Gardé exprès : commandes, billets, caisses, historique financier. | `lib/admin/admin.service.ts:579-583` |
| E7 | Non touché : photo (espace public), ville, code de parrainage et son ancien alias tiré du numéro, fiche partenaire et pièces, numéros payeurs, noms des remboursements, numéros des retraits, transferts, cloche, contenu de la file d'envoi. | `lib/admin/admin.service.ts:463-477` ; `20270110000001_l13c1_codes.sql:58-68` |
| E8 | Aucun export de ses données. | introuvable ; seules les listes à l'écran (`app/api/account/payments/route.ts:119`) |

### S. Salles (service fermé par défaut)

| N° | Règle | Preuve |
|---|---|---|
| S0 | Salles, tables de restaurant et commandes de repas sont fermées à l'installation ; seul le super-administrateur les ouvre. | `lib/features/flags.ts:1-19` ; `20261105000001_lot7_reglages.sql:34-38` |
| S1 | Compte actif obligatoire ; au plus 3 réservations en attente de paiement ; pas sa propre salle ; 1 à 30 jours ou 1 à 24 h ; dans les 18 mois. | `hall_reserve`, `20261126000003_l10b_avis.sql:122-139` ; `hall_quote`, `20261126000004_l10b_cv_correctifs.sql:214-245` |
| S2 | Confirmée dès le paiement (acompte ou totalité), sans validation par la salle ; la fiche de la salle est validée par Event Village. | `hall_payment_confirm`, `20261122000008_l10a_cv_paiement_tardif.sql:116-138` ; `20261122000001_l10a_reglages.sql:21` |
| S3 | Date gardée 15 min pendant le paiement (réglage 5 à 60), puis « Non payée à temps ». | `20261122000001_l10a_reglages.sql:20` ; `hall_reservations_tick`, `20261126000007_l10b_cv_nuit.sql:40-42` |
| S4 | Frais de service 5 % (0 à 50 %), arrondis au franc supérieur ; commission 0 % par défaut. | `hall_quote` l. 248-251 ; `20261122000001_l10a_reglages.sql:16-17` |
| S5 | Acompte : 30 % par défaut ou valeur fixée par la salle ; frais de service au prorata. Solde dû 7 jours avant ; paiement en une fois si l'échéance est à moins de 24 h. | `hall_quote` l. 254-263 ; `20261122000002_l10a_salles_schema.sql:31-32` |
| S6 | Solde non payé à l'échéance : annulation « Délai de paiement dépassé » avec la règle d'annulation à cet instant ; rappels J-3 et J-1. | `hall_reservations_tick` l. 45-79 |
| S7 | Règles Souple / Modérée (défaut) / Stricte, figées sur la réservation : Souple 100 % ≥ 7 j, 50 % ensuite ; Modérée 100 % ≥ 30 j, 50 % ≥ 7 j, 0 ensuite ; Stricte 50 % ≥ 30 j, 0 ensuite ; un jour = 24 h avant le début. | `hall_cancel_terms`, `hall_cancel_percent`, `20261122000003_l10a_reserver.sql:19-64` ; `20261122000002_l10a_salles_schema.sql:33` |
| S8 | Le pourcentage s'applique au montant payé, frais de service compris ; frais de l'opérateur à la charge d'Event Village. | `hall_refund_payment`, `20261122000005_l10a_annulation.sql:55-57` |
| S9 | Après le début, plus d'annulation dans l'application (« Contactez le support »). | `hall_reservation_cancel`, `20261126000004_l10b_cv_correctifs.sql:139-140` |
| S10 | Annulation par la salle (jusqu'au début) ou par Event Village (jusqu'à la fin) : 100 %, motif obligatoire. | `hall_reservation_cancel` l. 120-149 |
| S11 | Remboursement versé au numéro et à l'opérateur qui ont payé ; aucun délai promis. | `hall_refund_payment` l. 63-76 ; `lib/halls/refunds.ts:247-255` |
| S12 | Paiement arrivé quand la réservation n'est plus possible : rendu en entier. | `hall_payment_confirm` l. 66-107 |
| S13 | Case « J'ai lu les conditions d'annulation » à cocher, **ni envoyée ni gardée**. | `components/halls/client/HallBookingPanel.tsx:151-159, 399` ; `app/api/halls/reserve/route.ts:47-56` |
| S14 | Salle : voit nom complet, téléphone du compte et notes après paiement ; avant, le prénom seul. | `lib/halls/queries.ts:416-426` |
| S15 | Client absent, litige : aucune règle. | introuvable |

### C. Commandes de repas (service fermé par défaut)

| N° | Règle | Preuve |
|---|---|---|
| C1 | Compte actif obligatoire ; livraison, retrait ou service sur place, selon l'établissement. | `order_create`, `20261130000004_l12a_devis_commande.sql:509-510` ; `order_quote_compute`, `20261224000003_l12c_devis.sql:75-76` |
| C2 | Zones de livraison avec frais et minimum fixés par l'établissement ; adresse et téléphone obligatoires. | `order_delivery_zone_set`, `20261224000002_l12c_zones_supplements.sql:85-89` ; `order_quote_compute` l. 196-223 |
| C3 | Frais de service 5 % sur la part payée en ligne (livraison comprise), arrondis au franc supérieur ; un solde payé en ligne plus tard porte aussi des frais. | `order_quote_compute` l. 281-284 ; `20261130000001_l12a_reglages.sql:18` ; `order_payment_create`, `20261130000005_l12a_paiement.sql:205-206` |
| C4 | Paiement : tout en ligne, acompte (30 % par défaut, 10 à 90 %), ou tout à la remise, selon l'établissement. | `order_quote_compute` l. 78-86 ; `order_venue_settings_set`, `20261130000002_l12a_catalogue.sql:291-292` |
| C5 | Commande transmise au restaurant une fois payée (sauf paiement à la remise) ; non payée : gardée 15 min puis annulée sans frais. | `order_create` l. 582-588 ; `order_expire_hold`, `20261130000005_l12a_paiement.sql:104-115` |
| C6 | Alcool et tabac jamais commandés en ligne. | `order_quote_compute` l. 115-119 |
| C7 | Le restaurant a 15 min pour accepter ; refus (motif obligatoire) ou silence : remboursement à 100 %. | `20261130000001_l12a_reglages.sql:22` ; `order_partner_action`, `20261130000006_l12a_etapes.sql:543-547` ; `order_tick` l. 1007-1016 |
| C8 | Le client annule gratuitement (100 %, frais compris) tant que la préparation n'a pas commencé ; ensuite, non. | `order_cancel`, `20261130000006_l12a_etapes.sql:261-273` ; `private.order_refund_payment`, `20261228000003_l12d_absence_signalement.sql:378` |
| C9 | Annulation par le restaurant ou par Event Village : 100 %, motif obligatoire. | `order_cancel` l. 255-273 ; `order_admin_cancel`, `20261228000007_l12d_cv_correctifs.sql:46-53` |
| C10 | Pas de modification partielle : un produit manquant entraîne refus ou annulation de toute la commande. | aucune fonction de retrait de ligne |
| C11 | Retrait : code envoyé par SMS ; non retiré 24 h après l'heure prévue → clos **sans remboursement** (avertissement 2 h avant). | `order_tick` l. 1019-1042 ; `20261130000001_l12a_reglages.sql:26-27` |
| C12 | Remise contre un code à 4 chiffres (5 essais, 3 nouveaux codes) ; solde encaissé sur place. | `private.order_handover_apply`, `20261130000006_l12a_etapes.sql:391-417` |
| C13 | Client absent à la livraison : deux appels, 30 min d'attente (écrit en dur), puis un administrateur décide : 100 %, une part ou rien, motif obligatoire. | `order_delivery_step`, `20261228000003_l12d_absence_signalement.sql:88, 158-169` ; `order_absence_decide` l. 263-335 |
| C14 | Signalement (retard, incomplet, erreur, autre) jusqu'à 48 h après la remise, 3 au plus ; réponse écrite seulement, aucun remboursement après la remise. | `order_issue_report` l. 558-579 ; `order_issue_close` l. 620-626 |
| C15 | Remboursement versé au numéro et à l'opérateur qui ont payé ; aucun délai promis ; paiement arrivé trop tard rendu en entier. | `private.order_refund_payment` l. 378-405 ; `order_payment_confirm`, `20261130000005_l12a_paiement.sql:322-335` |
| C16 | Prix changé entre l'affichage et le paiement : rien n'est commandé. | `order_create_checked`, `20261228000005_l12d_fermetures_pause.sql:386-400` |
| C17 | Allergènes facultatifs ; rien n'est affiché s'ils ne sont pas renseignés. | `order_product_details_set`, `20261228000005_l12d_fermetures_pause.sql:599-606` ; `components/orders/client/menu/DishFacts.tsx:31-35, 59` |
| C18 | Récapitulatif avant de commander (sous-total, livraison, frais, total, à payer maintenant, reste) ; aucune condition d'annulation ni renvoi aux conditions. | `components/orders/client/menu/CartPanel.tsx:77-91, 325-341` |
| C19 | Restaurant : adresse, téléphone saisi, consignes et contenu, sans nom, pendant la commande ouverte. | `order_view`, `20261228000002_l12d_livreur.sql:113-116` |

### L. Livreurs

| N° | Règle | Preuve |
|---|---|---|
| L1 | Comptes existants invités par un établissement (10 invitations par jour au plus) ; le restaurant peut livrer lui-même. | `order_courier_invite`, `20261130000006_l12a_etapes.sql:733-751` |
| L2 | Voit adresse, téléphone et consignes seulement quand la commande est « en route », jamais le nom du client ; le client voit le prénom du livreur. | `order_view`, `20261228000002_l12d_livreur.sql:113-119` |
| L3 | Aucune rémunération du livreur par l'application ; il remet les espèces au restaurant. | `order_cash_remit`, `20261228000007_l12d_cv_correctifs.sql:133-147` |
| L4 | Aucune géolocalisation du livreur ni du client. | `navigator.geolocation` seulement dans `ExploreMap.tsx:391` et `MapPicker.tsx:248` |

### TR. Tables de restaurant (service fermé par défaut)

| N° | Règle | Preuve |
|---|---|---|
| TR1 | Compte actif ; 1 à 50 personnes ; dans les 90 jours ; créneau de 120 min par défaut ; 3 réservations non payées au plus. | `table_reserve`, `20261129000002_l11b_fermetures_disponibilites.sql:616-666` |
| TR2 | Acompte facultatif par personne, frais de service 5 % ; table gardée 15 min pendant le paiement. | `table_reserve` l. 731-735 ; `20261123000101_l11a_reglages.sql:17` |
| TR3 | Confirmation automatique ou manuelle ; en manuel, réponse sous 120 min ; refus ou silence : 100 %. | `table_payment_confirm`, `20261123000105_l11a_paiement.sql:273-279` ; `table_reservations_tick`, `20261123000106_l11a_annulation.sql:445-452` |
| TR4 | Client : 100 % (frais compris) jusqu'à 2 h avant l'heure (réglage 0 à 72 h), rien ensuite ; demande pas encore acceptée : 100 %. Établissement ou Event Village : 100 %, motif obligatoire. | `table_client_refund_percent`, `20261123000104*:87` ; `table_reservation_cancel`, `20261129000007*:128-145` |
| TR5 | Absence : table gardée 30 min, puis clôture « Client absent » à 0 % automatique si l'arrivée n'est pas marquée. | `table_reservations_tick`, `20261123000106_l11a_annulation.sql:457-464` |
| TR6 | Affiché avant : « Annulation gratuite jusqu'à X h avant l'heure… » et « Votre table est gardée X après l'heure prévue » ; la perte de l'acompte en cas d'absence n'est pas écrite ; aucune case. | `app/tables/(catalogue)/[id]/page.tsx:245-255` |
| TR7 | Établissement : prénom + initiale, téléphone, demande particulière. | `lib/tables/queries.ts:491-506` |

### B. Billets

| N° | Règle | Preuve |
|---|---|---|
| B1 | Compte actif et numéro vérifié par SMS, même pour un billet gratuit. | `app/api/checkout/route.ts:15-19` ; `app/api/tickets/claim-free/route.ts:28` ; `lib/auth/session.ts:29-31` |
| B2 | Visiteur non connecté : renvoyé à la connexion, panier gardé 30 minutes. | `components/event-page/EventTicketing.tsx:83, 458-464` |
| B3 | Wave ou Orange Money ; numéro payeur mobile sénégalais de 9 chiffres. | `lib/samirpay/types.ts:7-8` ; `lib/payments/checkout.service.ts:250-257` |
| B4 | Seules les catégories actives, vendues en ligne et dans leur fenêtre de vente s'achètent dans l'application. | `ticket_sale_problems`, `M/20261106000001_lot8_canaux.sql:256-267` |
| B5 | Vente au guichet en espèces par un contrôleur affecté, avec caisse ouverte, au prix du billet ; ouverte par défaut. | `M/20261101000009_lot4_reglages_acces.sql:16` |
| B6 | Prix minimum d'un billet payant : 100 F (réglage 1 à 100 000). | `M/20261109000001_lot9bis_reglages.sql:34-35` ; `M/20261109000005_lot9bis_samirpay.sql:256-260` |
| B7 | 10 billets par commande par défaut, réglable par catégorie de 1 à 50 ; 20 lignes par panier. | `M/20260903000002_ticket_categories_enrich.sql:6` ; `M/20261031000014_lot2_controles_avant_debit.sql:14` ; `lib/payments/checkout.service.ts:34-41` |
| B8 | Un paiement en attente par compte et par événement ; 3 par numéro payeur et par heure ; 10 achats par 15 minutes et 50 par jour par compte. | `checkout_create_payment`, `M/20261201000004_l11c_vente.sql:511-533` ; `lib/env.ts:96-97` |
| B9 | Billet gratuit : plafond par compte égal à la limite par commande, cumulé ; émis sans paiement, sans frais. | `free_tickets_claim`, `M/20261111000005_lot9quater_argent.sql:820-822` ; `lib/payments/checkout.service.ts:238-247` |
| B10 | Frais de service : 5 % par billet, arrondis au franc supérieur, payés par l'acheteur (réglage 0 à 50 %). | `finance_compute`, `M/20261101000003_lot3_moteur.sql:74, 88, 100` ; `M/20261101000002_lot3_reglages.sql:61-63` |
| B11 | Récapitulatif avant paiement : prix des billets, frais de service avec leur taux, total. | `components/event-page/EventTicketing.tsx:706-715, 774` ; `components/payment/PaymentModal.tsx:741-762` |
| B12 | Places gardées 10 minutes (réglage 5 à 60) ; paiement valable une heure. | `M/20261109000001_lot9bis_reglages.sql:32-33` ; `lib/payments/checkout.service.ts:101-110` ; `lib/env.ts:101` |
| B13 | Paiement en échec au lancement : places libérées. | `lib/payments/checkout.service.ts:346-354` |
| B14 | Paiement arrivé en retard : vente honorée s'il reste de la place, sinon remboursement total ; succès tardifs cherchés pendant 48 heures. | `payment_confirm`, `M/20261201000004_l11c_vente.sql:776-831` ; `lib/env.ts:102` |
| B15 | Paiement en double remboursé ; frais de l'opérateur retenus à partir du 3e doublon remboursé au même compte en 30 jours. | `M/20261201000004_l11c_vente.sql:833-850` |
| B16 | Vente possible jusqu'à la fin de l'événement ; sans heure de fin, fin = début + 6 heures. | `M/20261106000001_lot8_canaux.sql:239-241` ; `M/20261109000008_lot9bis_cycle.sql:457-468` |
| B17 | QR dynamique : code renouvelé toutes les 20 secondes, servi au seul porteur, jamais pour un événement suspendu ou annulé ni un billet en transfert. | `lib/security/totp.ts:14` ; `app/api/tickets/[id]/live-code/route.ts:13-20` |
| B18 | Codes hors ligne : de 24 heures avant le début à la fin du contrôle des entrées ; 48 heures au plus par lot. | `ticket_offline_window`, `ticket_offline_grant`, `M/20261105000004_lot7_billet_hors_ligne.sql:259, 370, 374-376` |
| B19 | Codes hors ligne effacés à la déconnexion, au changement de compte, au transfert, à l'expiration. | `lib/tickets/offline-store.ts:13-15` ; `components/providers/AuthProvider.tsx:205-206` |
| B20 | PDF : numéro du billet et nom du titulaire, sans QR ; « Billet nominatif : QR dynamique de l'application ou pièce d'identité du titulaire au contrôle ». | `app/api/tickets/[id]/pdf/route.ts:18-23` ; `lib/tickets/ticket-pdf.service.ts:185-193, 207` |
| B21 | Transfert gratuit vers un numéro ; 48 heures pour accepter ; pas vers soi ; pas un billet utilisé ; un transfert en attente à la fois ; destinataire avec numéro vérifié. | `lib/tickets/ticket-transfer.service.ts:190` ; `ticket_transfer_initiate`, `M/20261109000008_lot9bis_cycle.sql:1434-1467` ; `ticket_transfer_accept`, `M/20261110000008_lot9ter_invites.sql:567` |
| B22 | Billet transféré puis remboursé : l'argent va à l'acheteur d'origine. | `app/api/tickets/[id]/refund/route.ts:37-41` ; `components/tickets/TicketCard.tsx:916` |
| B23 | Invitations : billets offerts à des numéros, nom de l'invité facultatif, quotas. | `ticket_invitation_create`, `M/20261116000001_f2a_fiche_suspendue.sql:1302-1361` |
| B24 | Le porteur ne se fait rembourser que si l'événement a été reporté de plus de 24 heures depuis son achat, avant le nouveau début. | `ticket_refund_request`, `M/20261201000005_l11c_remboursement.sql:120-130` ; `ticket_postponement_refund_open`, même fichier `:331-346` |
| B25 | Montant rendu : prix et frais de service du billet. | `M/20261201000005_l11c_remboursement.sql:159` |
| B26 | L'organisateur rembourse jusqu'à la fin de l'événement ; ensuite seul un administrateur habilité (`refunds.manage`). Billet gratuit : annulé. Billet en espèces : remboursé par l'organisateur. | `M/20261201000005_l11c_remboursement.sql:110-119, 140-147` |
| B27 | Annulation de l'événement (organisateur : Validé ou Publié ; administrateur : aussi Suspendu ; titre exact, avis public, motif) : paiements en ligne remboursés en entier au payeur, transferts annulés, gratuits et invitations annulés, espèces à rembourser par l'organisateur. | `event_cancel`, `M/20261116000001_f2a_fiche_suspendue.sql:1050, 1109-1193` ; `refund_request`, `M/20261101000005_lot3_remboursements.sql:221-249` ; `lib/events/event-detail.ts:119-121` |
| B28 | Après publication, l'organisateur change titre, date, heure et lieu sans nouvelle validation ; les détenteurs sont prévenus ; un changement de lieu n'ouvre aucun remboursement. | `event_update`, `M/20261201000007_l11c_cv_correctifs.sql:476-479, 605, 677-700` |
| B29 | Suspension par un administrateur seul : vente fermée, QR non servi, scan refusé, paiement confirmé pendant la suspension remboursé ; avis « Vos billets restent valables ». | `M/20261102000003_lot5_cycle.sql:56-57` ; `scan_event_problem`, `M/20261110000007_lot9ter_evenements.sql:137` ; `lib/notifications/catalog.ts:968` ; `lib/events/event-detail.server.ts:55` |
| B30 | Client absent : aucun remboursement ; un billet utilisé n'est plus remboursable. | `M/20261201000005_l11c_remboursement.sql:120-136` |
| B31 | Page d'aide : « Un événement annulé est remboursé automatiquement sur le compte Wave ou Orange Money qui a payé ». | `app/aide/page.tsx:35-45` |
| B32 | La fiche montre « Organisé par {nom} » ; aucune raison sociale. | `app/events/[id]/page.tsx:248` |

### TE. Tables d'un événement (service fermé par défaut)

| N° | Règle | Preuve |
|---|---|---|
| TE1 | Fermé à l'installation (`features.event_tables_enabled` = false). | `M/20261201000001_l11c_reglages.sql:21-22` |
| TE2 | Lot de 2 à 20 places, prix total positif, jamais vendu comme billet ni au guichet ; « minimum sur place » = simple texte. | `M/20261201000002_l11c_schema.sql:9, 44-48` |
| TE3 | Payée en entier, plus les frais de service des billets. | `M/20261201000003_l11c_configuration.sql:205` ; `M/20261201000004_l11c_vente.sql:5-6` |
| TE4 | La vente émet un billet par place au titulaire ; prix et frais répartis. | `event_table_issue`, `M/20261201000004_l11c_vente.sql:614-616` |
| TE5 | 2 tables par compte et par événement (réglage 1 à 10). | `M/20261201000001_l11c_reglages.sql:24, 43-46` |
| TE6 | Paiement tardif d'une table : rendu en entier. | `M/20261201000004_l11c_vente.sql:791-800` |
| TE7 | Affiché avant paiement : « Payée en entier. Pas d'annulation de votre part ; toute la table est remboursée si la soirée est annulée ou reportée de plus de 24 h. » | `components/event-tables/client/TablesOffer.tsx:489-497` |
| TE8 | Report de plus de 24 heures : remboursement de la table entière à la demande du titulaire, avant le nouveau début, si aucune place n'a servi ; une place seule jamais. | `event_table_postponement_refund`, `M/20261201000007_l11c_cv_correctifs.sql:932-965` ; `M/20261201000005_l11c_remboursement.sql:82-84` |
| TE9 | Annulation de la soirée : ventes de tables remboursées. | `M/20261201000005_l11c_remboursement.sql:465-478` |
| TE10 | Aucune règle d'absence, aucune annulation d'une seule table par l'organisateur ; origine `PAYMENT_REFUND` jamais posée. | `M/20261201000002_l11c_schema.sql:137` |

### CT. Contrôle à l'entrée

| N° | Règle | Preuve |
|---|---|---|
| CT1 | Scan possible de 6 heures avant le début à 6 heures après la fin (réglage 0 à 48 h) ; refusé si l'événement est annulé ou suspendu. | `M/20261101000009_lot4_reglages_acces.sql:14-15` ; `M/20261110000007_lot9ter_evenements.sql:136-142` |
| CT2 | Le contrôleur voit numéro, catégorie, prix, origine, nom du titulaire, zone, porte. | `ticket_scan`, `M/20261115000009_cvf1_verdict_hors_plage.sql:375-382` |
| CT3 | Saisie manuelle : pièce d'identité vérifiée, par un contrôleur affecté. | `M/20261101000009_lot4_reglages_acces.sql:13` ; `M/20261115000009_cvf1_verdict_hors_plage.sql:335-341` |
| CT4 | Motifs de refus : invalide, déjà utilisé, annulé, remboursé, autre événement, événement fermé, QR expiré, mauvaise zone, transfert en attente. | `M/20261101000010_lot4_scan.sql:34-37` |
| CT5 | Journal des scans sans purge. | `M/20261101000010_lot4_scan.sql:29-46` |
| CT6 | Liste de la porte des tables : numéro, type, zone, titulaire, invités, places entrées. | `event_table_door_list`, `M/20261215000002_l11cc_cv_correctifs.sql:224-228` |

### O. Organisateurs et comptes

| N° | Règle | Preuve |
|---|---|---|
| O1 | Créer un événement exige un profil partenaire validé et un compte actif. | `event_create`, `M/20261119000005_f2b_zones_creation.sql:452-453` |
| O2 | Cycle : Brouillon, En attente, Validé (par un administrateur), Publié ; refus motivé. | `M/20261102000003_lot5_cycle.sql:50-55` |
| O3 | Seul l'organisateur modifie son événement ; l'administration agit par les statuts. | `M/20261201000007_l11c_cv_correctifs.sql:460` |
| O4 | Charte de contenu, contenu interdit, signalement : introuvables. | recherche dans `app/`, `lib/`, `components/` |
| O5 | Partenaire suspendu : ses événements publiés passent à Suspendu ; il ne peut plus les modifier ni les annuler. | `partner_status_set`, `M/20261117000001_f3a_securite.sql:131-135` ; `M/20261116000001_f2a_fiche_suspendue.sql:1076-1078` |
| O6 | Client suspendu : l'avis dit « billets valables », mais le QR exige une session active. | `lib/notifications/catalog.ts:2986` ; `app/api/tickets/[id]/live-code/route.ts:23` |
| O7 | Page d'aide : « Votre demande est examinée sous 48 heures ». | `app/aide/page.tsx:66-75` |

### A. Argent

| N° | Règle | Preuve |
|---|---|---|
| A1 | Seul un super-administrateur actif change les réglages ; chaque changement est historisé ; jamais rétroactif (taux recopiés sur chaque ligne). | `finance_setting_set`, `M/20261130000001_l12a_reglages.sql:79-84` ; `M/20261101000002_lot3_reglages.sql:8-9, 14-55` |
| A2 | Valeurs par défaut : frais de service 5 % ; frais d'opérateur estimés 1,5 % (Wave, Orange Money) ; frais perdus à la charge d'Event Village ; fonds bloqués 48 h après la fin ; frais de retrait 1 % ; retrait minimum 5 000 F ; virement fermé ; commission de parrainage disponible après 7 jours (7 à 14) ; garde 10 min ; prix minimum 100 F. | `M/20261101000002_lot3_reglages.sql:61-72` ; `M/20261109000001_lot9bis_reglages.sql:33-35` ; bornes `lib/settings/catalog.ts:44-99` |
| A3 | Anciennes clés sans effet (commission 6,5 %, offres, frais Free Money et carte) : aucun calcul ne les lit. | `M/0012_platform_financial_settings.sql:5-26` ; `M/0007_superadmin_complete.sql:30-42` |
| A4 | Deux moyens seulement : Wave et Orange Money. | `lib/samirpay/types.ts:7-8` ; `M/20261101000003_lot3_moteur.sql:76` |
| A5 | Event Village encaisse sur son compte SamirPay ; la part des partenaires y reste jusqu'au retrait. | `app/admin/finance/page.tsx:273` ; `is_platform_payment = TRUE` (`M/20261122000010_l10a_cv_paiement_en_une_fois.sql:472`) |
| A6 | Devise : franc CFA (XOF). | `M/20261201000004_l11c_vente.sql:584` |
| A7 | Billets et tables d'un événement : aucune commission ; le partenaire reçoit le prix ; Event Village garde les frais de service moins les frais de l'opérateur. | `M/20261101000003_lot3_moteur.sql:115-117` ; `app/api/partner/subscription/route.ts:32-33` ; `M/20261201000004_l11c_vente.sql:5-6` |
| A8 | Salles, tables de restaurant, commandes : commission 0 % par défaut, figée sur chaque paiement. | `hall_payment_create`, `M/20261122000010_l10a_cv_paiement_en_une_fois.sql:463` ; `table_payment_create`, `M/20261123000111_l11a_cv_limite_client.sql:371` ; `order_payment_create`, `M/20261130000005_l12a_paiement.sql:224` ; réglages `M/20261122000001_l10a_reglages.sql`, `M/20261123000101_l11a_reglages.sql`, `M/20261130000001_l12a_reglages.sql:17-31` |
| A9 | Abonnement : ni frais de service, ni part de partenaire. | `M/20261101000003_lot3_moteur.sql:73-74` |
| A10 | Confirmation seulement sur statut SUCCESS vérifié chez SamirPay. | `lib/payments/webhook.service.ts:16-17` ; `payment_confirm`, `M/20261201000004_l11c_vente.sql:707` |
| A11 | Avis « Achat confirmé » avec frais de service et total payé. | `M/20261201000004_l11c_vente.sql:907` ; `lib/notifications/catalog.ts:791-805` |
| A12 | Frais de l'opérateur perdus lors d'un remboursement : Event Village par défaut ; frais réels d'envoi imputés au partenaire seulement s'il a annulé son événement. | `M/20261201000005_l11c_remboursement.sql:274` ; `M/20261101000005_lot3_remboursements.sql:230` ; `M/20261109000005_lot9bis_samirpay.sql` (en-tête, point 2) |
| A13 | Remboursement envoyé à l'opérateur et au numéro qui ont payé. | `M/20261201000005_l11c_remboursement.sql:289-291` |
| A14 | Aucun délai promis : envoi immédiat, reprise par une tâche planifiée. | `lib/payments/cashout.service.ts:24-25` |
| A15 | Envoi incertain jamais relancé seul ; refus → remboursement « FAILED » ; décision humaine (« Renvoyer », « Marquer versé ») ; numéro ou nom inconnu → bloqué et alerte. | `lib/payments/cashout.service.ts:9-14` ; `cashout_finalize`, `M/20261111000005_lot9quater_argent.sql:1238` ; `cashout_admin_decide`, `M/20261109000007_lot9bis_versements.sql:155` |
| A16 | Remboursement repris sur le solde du partenaire ; le reste devient une dette compensée sur ses ventes suivantes. | `M/20261101000004_lot3_grand_livre.sql:9-11, 205, 221` ; `fin_refund_apply`, `M/20261101000005_lot3_remboursements.sql` |
| A17 | Retrait : minimum 5 000 F, frais 1 % arrondis au franc supérieur, montant entier, 10 demandes par heure. | `fin_withdrawal_check`, `M/20261110000005_lot9ter_argent.sql:318-407` ; `lib/env.ts:117` |
| A18 | Fonds disponibles 48 heures après la fin de l'événement, de la réservation ou de l'heure de remise prévue. | `fin_payout_available_at`, `M/20261130000005_l12a_paiement.sql:389` |
| A19 | Retrait vers un numéro saisi, Wave ou Orange Money ; code SMS au téléphone du compte ; numéro du compte vérifié ; virement fermé. | `withdrawal_request`, `M/20261109000006_lot9bis_argent.sql:649` ; `app/api/withdrawals/request/route.ts:14-21` |
| A20 | Aucune validation humaine pour un retrait Mobile Money : envoi immédiat. | `lib/payments/withdrawal.service.ts:69` |
| A21 | Blocages : compte non actif, dossier non validé, fonds d'un événement suspendu gelés, 24 heures après un changement de numéro ; envoi refusé → solde rendu. | `M/20261110000005_lot9ter_argent.sql:377, 389` ; `cashout_finalize` (`RETRAIT_ANNULE`) |

### PA. Parrainage

| N° | Règle | Preuve |
|---|---|---|
| PA1 | Tout compte actif parraine (code refusé si suspendu ou supprimé) ; filleul client à l'inscription client, filleul partenaire à l'inscription partenaire. | `referral_code_resolve`, `M/20270110000001_l13c1_codes.sql:170-205` ; `app/api/auth/register/route.ts:28-63` ; `partner_register_finalize`, `M/20270110000002_l13c1_inscription.sql:111-143` |
| PA2 | Le code ne s'ajoute pas après l'inscription : la route du code ne fait que lire. | `app/api/referrals/code/route.ts:23` (GET seul) |
| PA3 | Base : revenu net d'Event Village sur le paiement, jamais le prix. | `calculate_referral_commissions`, `M/20270110000003_l13c1_commissions.sql:127` ; `components/referral/ReferralInvite.tsx:199` |
| PA4 | Grille : Standard → client 5 % / 2 % / 12 mois ; Standard → prestataire 7 % / 2 % / 24 mois ; Ambassadeur → client 7 % / 2 % / 24 mois ; Ambassadeur → prestataire 10 % / 3 % / 36 mois. | `M/20261101000006_lot3_commissions.sql:48-55` |
| PA5 | Taux et durée figés à l'inscription ; Ambassadeur donné par le super-administrateur ; grille modifiable seulement en base. | `app/api/admin/users/route.ts:349-358` ; `M/20261110000001_lot9ter_rls.sql:49` ; `app/api/admin/referral/config/route.ts` |
| PA6 | Commission due seulement si la relation est active et non expirée. | `M/20270110000003_l13c1_commissions.sql:122-123` |
| PA7 | Niveau 2 : le parrain du parrain, si sa propre relation est active, au taux N2 de la relation de niveau 1. | `M/20270110000003_l13c1_commissions.sql:153-159` |
| PA8 | Côté vendeur pour un filleul partenaire ; total plafonné au revenu net, servi dans l'ordre acheteur N1, acheteur N2, vendeur N1, vendeur N2. | `M/20270110000003_l13c1_commissions.sql:93-94, 184-236` |
| PA9 | Disponible 7 jours (7 à 14) après la fin de l'événement, de la réservation ou de la commande. | `M/20270110000003_l13c1_commissions.sql:97-117` ; `referral_commissions_release`, `M/20261101000006_lot3_commissions.sql` |
| PA10 | Seulement sur un paiement en ligne réussi (pas le guichet). | `M/20270110000003_l13c1_commissions.sql:80-81` |
| PA11 | Remboursement : commission annulée ou réduite ; déjà versée → régularisation déduite des gains futurs. | `fin_referral_on_refund`, `M/20270110000003_l13c1_commissions.sql:268-341` |
| PA12 | Exclusions : pas d'auto-parrainage, un parrain par filleul, pas de commission si le payeur est le parrain ou un numéro qu'il a utilisé, ni pour un achat chez soi ou par son équipe, ni entre comptes liés par un numéro. | `M/0001_initial_schema.sql:593-594` ; `referral_self_payer` (`M/20270110000003_l13c1_commissions.sql:131, 161`) ; `private.referral_own_purchase`, `M/20270110000004_l13c1_comptes_lies.sql:32` ; `private.referral_links`, même fichier `:202-212` |
| PA13 | Aucune fonction ni route pour annuler une commission frauduleuse ou désactiver une relation. | recherche dans `app/api` et `lib` |
| PA14 | Retrait du compte de parrainage aux mêmes règles (5 000 F, 1 %) ; gel si événement suspendu. | `withdrawal_request` (`v_kind 'PARRAINAGE'`) ; `M/20261110000005_lot9ter_argent.sql:377` |
| PA15 | Seul un résumé est affiché (accueil, portefeuille). | `app/page.tsx:282-303` ; `components/referral/ReferralInvite.tsx:144-145` |

### AB. Essai et abonnements

| N° | Règle | Preuve |
|---|---|---|
| AB1 | Essai : 60 jours, 90 pour une fiche « fondateur », démarré une fois. | `activate_partner_trial`, `M/20261103000006_lot6_pros_admin.sql:826, 835, 858` ; `app/api/partner/activation/route.ts:68` |
| AB2 | Fin de l'essai sans effet ; limites des offres affichées seulement. | `M/20261103000006_lot6_pros_admin.sql:793-801` ; `app/api/partner/subscription/route.ts:54-56, 123-126` |
| AB3 | Offres présentes seulement dans les données de démonstration (0, 25 000, 50 000 F par mois). | `supabase/seed.sql:9-39` |
| AB4 | Aucun écran de souscription : « Le changement d'offre se fait avec l'équipe Event Village ». | `app/partner/subscription/page.tsx:231` ; `lib/payments/payment.service.ts:67-97` |
| AB5 | Un paiement pose une échéance à +30 jours (+365 pour une offre annuelle) ; aucun prélèvement automatique. | `lib/payments/confirmation.service.ts:133-137` |

### M. Mise en avant

| N° | Règle | Preuve |
|---|---|---|
| M1 | Toute demande de mise en avant payante est refusée. | `app/api/partner/events/[id]/promotion/route.ts:13-19` |
| M2 | « À la une » : choix gratuit du super-administrateur ; étiquette « Sponsorisé » refusée à la saisie. | `M/20261123000001_d1b_a_la_une.sql:10-12, 315-316` |
| M3 | L'ancien champ `is_featured` n'est lu par aucune page publique. | `app/api/admin/promotions` ; `lib/validations/event.ts` |

### F. Justificatifs et grand livre

| N° | Règle | Preuve |
|---|---|---|
| F1 | Justificatifs : avis « Achat confirmé », billet PDF avec prix, frais et total ; partenaires : rapport de clôture `CLOTURE-…` et export comptable. Aucune facture. | `app/api/tickets/[id]/pdf/route.ts:117-120` ; `lib/partner/partner-dashboard.service.ts:847` ; `app/api/partner/reports/accounting/route.ts:22` |
| F2 | Aucune mention de TVA, HT ou TTC dans le code. | recherche « TVA », « HT », « TTC » dans `supabase/migrations`, `lib`, `app` |
| F3 | Grand livre : aucun déclencheur contre la modification ou la suppression par le compte de service ; commissions jamais supprimées. | `M/20261101000004_lot3_grand_livre.sql:33-64` ; `M/20261101000006_lot3_commissions.sql:12` |
| F4 | Numéros : billet `TCK-AAAAMMJJ-…`, commande de paiement `ORD-EV-…`. | `M/20261201000004_l11c_vente.sql:647` ; `lib/payments/payment.service.ts:118` |

---

## Partie E. Les sources juridiques consultées

| Texte | Où il a été lu | Certitude |
|---|---|---|
| Loi n° 2008-12 du 25/01/2008 (données personnelles) | Copie publiée par la CDP (cdp.sn, rubrique textes juridiques) ; aussi WIPO Lex : https://www.wipo.int/wipolex/zh/legislation/details/6229 | COPIE |
| Décret n° 2008-721 du 30/06/2008 | Scan du JO n° 6443 du 20/12/2008, publié par la CDP | COPIE (scan du JO) |
| Avis trimestriel CDP n° 04-2017 (transferts, UE) | https://sppsyrftszniuaicadvk.supabase.co/storage/v1/object/public/public_docs/avis-trimestriels/avis-trimestriel-1738681524354.pdf | COPIE (CDP) |
| Formulaires CDP (déclaration site internet, autorisation avec annexe transfert, questionnaire d'orientation) | cdp.sn | COPIE (CDP) |
| Loi n° 2008-08 du 25/01/2008 (transactions électroniques) | WIPO Lex : https://www.wipo.int/wipolex/en/legislation/details/10283 ; copie CDP | COPIE |
| Décret n° 2008-718 du 30/06/2008 (commerce électronique) | https://osiris.sn/Decret-no-2008-718-du-30-juin-2008.html (lacunes : art. 23-24) | COPIE, à comparer au JO n° 6440 |
| Décret n° 2008-719 | Copie CDP (impression de jo.gouv.sn) | COPIE |
| Loi n° 2008-11 (cybercriminalité) | Copie CDP | COPIE |
| Loi n° 2021-25 du 12/04/2021 (prix et protection du consommateur) | JO n° 7438 du 10/07/2021 : https://www.vie-publique.sn/docs/078ef41b-ea43-466b-85f5-6244700fd424/JO-7438-du-10-juillet-2021.pdf | JO |
| Code des communications électroniques (loi n° 2018-28) | Version ARTP : https://www.vie-publique.sn/docs/6167edbd-cd75-471d-afbd-e15f7db44b02/code-des-communications-electroniques-artp.pdf | COPIE |
| Code de la famille | https://www.vie-publique.sn/docs/7f39d071-c466-43bd-89f1-5eea50285d23/code-famille-senegal.pdf | COPIE |
| Loi n° 83-20 du 28/01/1983 (publicité) | PDF hébergé par un site de presse ; fiche officielle https://www.vie-publique.sn/documents/6798/loi-n-1983-20-du-28-janvier-1983-relative-a-la-publicite-6798 | COPIE |
| COCC | Compilation privée ; fiche officielle https://www.vie-publique.sn/documents/445/code-des-obligations-civiles-et-commerciales | COPIE |
| AUDCG (OHADA, 15/12/2010) | https://faolex.fao.org/docs/pdf/oha195620.pdf (reproduction Droit-Afrique) | COPIE |
| AUSCGIE (OHADA, 30/01/2014) | Reproduction Droit-Afrique | COPIE |
| Code général des impôts (loi n° 2012-31) | Version consolidée non datée : https://extranet.who.int/fctcapps/sites/default/files/2023-04/senegal_annex2_tax_code_2012.pdf | COPIE, à mettre à jour |
| Instruction BCEAO n° 001-01-2024 (services de paiement) | https://www.bceao.int/sites/default/files/inline-files/Instruction-No001-01-2024_relative_aux_services_de_paiement_dans_l-UMOA.pdf | JO (site de l'autorité) |
| Instruction BCEAO n° 008-05-2015 (monnaie électronique) | https://www.bceao.int/sites/default/files/2017-11/instruction_no008_05_2015_intranet.pdf | JO (site de l'autorité) |
| Convention de Malabo (Union africaine) | Texte et liste des ratifications sur au.int | COPIE |
| Convention 108 (Conseil de l'Europe) | Site du Conseil de l'Europe inaccessible (refus des accès automatisés) | SECONDAIRE |
| Statut de la réforme de la loi n° 2008-12 | Presse (AllAfrica, 24/11/2026 ; CIPESA, 2020) | SECONDAIRE |

**Limites.** Le site du Journal officiel (jo.gouv.sn) était injoignable pendant la recherche : aucune version n'a été
comparée au JO, sauf la loi n° 2021-25 et le décret n° 2008-721 (scan). Les textes non lus sont listés au point J26.

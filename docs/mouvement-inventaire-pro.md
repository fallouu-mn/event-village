# Inventaire partenaire / équipe / administration

Racine de tous les chemins : `(racine du dépôt)` (HEAD 9f00135952, arbre propre). Lecture seule : rien modifié, ni test, ni build, ni vérification à l'écran.

**Lecture de la colonne « fichier:ligne »** : bouton d'abord, puis `état` = variable de chargement, `T` = ligne du toast de succès, `F` = ligne du `set…(false)`.
**Marque (i)** : ligne relevée par recherche, bloc entier non relu. À ouvrir avant de modifier.

**Comportement B** (tous les `<Button isLoading>`) : icône de gauche remplacée d'un coup par le spinner, icône de droite retirée, puis libellé d'origine ; succès = toast seul. Écarts 1, 2, 3.
**Comportement D** : ConfirmDialog ou ReasonDialog = voile + montée de 8 px à l'ouverture, fermeture sèche, centré au téléphone. Écarts 5, 8.

**Constats transversaux**
- `lightVibration()` n'est appelée par aucun écran partenaire ou admin.
- Aucun tri d'interface n'existe dans ces espaces (ni `aria-sort`, ni bouton de tri) : seulement des filtres.
- L'icône croisée `.ev-bascule` existe (`app/globals.css:660-672`, 2 svg + `data-etat="a|b"`) et sert déjà dans `components/layout/AppLayout.tsx:577-580`.

## 0. Briques communes (à corriger en premier)

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Bouton en chargement | components/ui/Button.tsx:93-102 | spinner ↔ icône d'un coup, aucun état succès ; appui .98 conforme | 1, 2, 3 | prop `success` : coche + « Enregistré » 1,5 s, fondu croisé, `lightVibration` | **Traité** : coche, vibration, icône en fondu |
| Bouton icône en chargement | components/ui/IconButton.tsx:44, 35 | spinner sec ; appui = couleur seule | 3, 10 | fondu croisé + scale .95 | **Traité** : fondu croisé des icônes (IconSwap) |
| Fenêtre | components/ui/Modal.tsx:204 (fermeture), 206-212 (voile), 225 (entrée), 226 (sheetOnMobile), 262 (corps) | voile, entrée glissée et overscroll conformes ; fermeture `return null` sèche | 2, 5 | sortie 150 ms avant démontage | **Traité** : départ en 150 ms |
| Confirmation / motif | components/ui/ConfirmDialog.tsx:70, components/ui/ReasonDialog.tsx:74 | D | 5, 8 | `sheetOnMobile` par défaut | **Traité** : feuille au téléphone, départ en 150 ms |
| Toast | components/ui/ToastCard.tsx:81, components/ui/Toast.tsx:121, app/globals.css:460-485 | glisse depuis la droite même au téléphone, où il est en bas | 5 | monter du bas sous 640 px | **Traité** : 16 px et fondu |
| Bandeau d'état | components/ui/StatusBanner.tsx:52 | aucune entrée : apparaît d'un coup partout | 5 | glisser 8 px + fondu quand il arrive après une action | **Traité** : entrée glissée de 8 px avec fondu |
| Onglets | components/ui/Tabs.tsx:103 | indicateur glissé conforme ; rangée sans overscroll ; panneaux remplacés secs | 4, 2 | `overscroll-x-contain` ; entrée 8 px du panneau | **Traité** : panneau en fondu, rangée qui ne tire plus la page |
| Choix segmenté | components/ui/SegmentedControl.tsx:75 | fond choisi sans glissement | 2 | pastille en translateX | **Traité** : pastille qui glisse |
| Interrupteur | components/ui/Switch.tsx:81 | curseur glissé conforme ; loader sec | 3 mineur | fondu du loader | **Traité** : fondu croisé des icônes (IconSwap) |
| Étapes | components/ui/Stepper.tsx:51, 61 | numéro → coche et trait secs | 3, 2 | `.ev-bascule` ; trait en scaleX | **Traité** : fondu croisé des icônes (IconSwap) |
| Case à cocher | components/ui/Checkbox.tsx:66 | coche d'un coup | 3 | échelle .7→1 + fondu | **Traité** : fondu croisé des icônes (IconSwap) |
| Puce de filtre | components/ui/FilterChip.tsx:29 | coche insérée, la puce s'élargit et pousse les voisines | 2, 3 | réserver la place, coche en fondu | **Traité** : coche en fondu |
| Effacer la recherche | components/ui/SearchField.tsx:58-74 | croix sèche | 3 mineur | fondu | **Traité** : croix en fondu |
| Pagination | components/ui/Pagination.tsx:43-62 | boutons désactivés sans spinner, liste remplacée d'un coup | 2, 10 | spinner sur le bouton touché, liste atténuée | **Traité** : état appuyé commun à tous les boutons |
| Dépôt d'image | components/ui/ImageUpload.tsx:149, 154, 183-185 | zone ↔ aperçu remplacés, 3 icônes sèches, « Image enregistrée » en petit texte | 1, 2, 3 | aperçu en fondu dans la zone, coche sur l'image | **Listé** : aperçu affiché dès qu’il est prêt ; message et bouton conformes |
| Tableau | components/ui/DataList.tsx:58 | défilement latéral sans overscroll, lignes sans entrée | 4 | `overscroll-x-contain` | **Traité** : rebond, la rangée ne tire plus la page |
| Feuille du bas | components/ui/BottomSheet.tsx:83 | liste sans overscroll | 4 | `overscroll-contain` | **Traité** : défilement contenu |

## 1. Navigation

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Changer d'activité | components/layout/ActivitySwitcher.tsx:59-70, 71-96 | liste sèche, sans voile ; chevron 69 fixe ; coche 90 sèche ; navigation immédiate sans retour | 5, 6, 3 | voile, glissé 8 px, chevron 180°, feuille au téléphone | **Traité** : fond assombri, entrée, flèche qui tourne |
| Menu du compte | components/layout/AccountMenu.tsx:95-149 | glisse -8 px + fondu 200 ms, pas de voile | 6 | voile scrim léger | **Traité** : fond assombri |
| Menu mobile | components/layout/PushMenu.tsx:121-160 | page reculée, entrées glissées, overscroll 154 | conforme (page non assombrie) | voile léger facultatif | **Traité** : fond assombri |
| Cloche | components/notifications/NotificationBell.tsx:290-293, 313-326 | compteur animé conforme ; bulle de repli sèche, texte « Chargement des notifications… » 324 | 5, 10 | glissé + squelette de 3 lignes | **Traité** : entrée, trois lignes d’attente |
| Panneau des notifications | components/layout/NotificationPanel.tsx:122-144, 180 | voile, glissé, overscroll, glisser pour fermer | conforme | — | Conforme, rien à changer |
| Tout marquer comme lu | components/layout/NotificationPanel.tsx:157-167 | seulement désactivé, puis le bloc disparaît sec | 1, 2 | coche dessinée, puis repli | Conforme, rien à changer |
| Marquer une comme lue | components/layout/NotificationPanel.tsx:242 | bouton et fond retirés d'un coup | 2 | fondu du fond et du bouton | **Traité** : fond de la ligne en fondu |
| Filtres Toutes / Non lues | components/layout/NotificationPanel.tsx:172-177 | couleur 150 ms, liste remplacée sèche | 2 mineur | fondu de liste | **Traité** : état appuyé commun à tous les boutons |
| Replier la barre latérale | components/layout/ProSidebar.tsx:76-84, 106-114, 73 | icône sèche 83 ; info-bulle montée sèche ; défilement sans overscroll | 3, 5, 4 | `.ev-bascule`, montage en 2 temps, overscroll | **Traité** : fondu croisé des icônes (IconSwap) |
| Barre du bas | components/layout/BottomNav.tsx:32 | réaction immédiate | conforme 7 | — | Conforme, rien à changer |

## 2. Partenaire : tableau de bord, événements, pilotage

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Compléter mon dossier | app/partner/dashboard/page.tsx:234 · isSending 169 · T 743 (après fermeture) · F 187 ; Modal 223 | B, progression en texte 171-175 | 1, 2, 5 | succès dans le bouton avant fermeture, feuille au téléphone | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Actualiser | app/partner/dashboard/page.tsx:456 ; app/partner/finance/page.tsx:583-592 ; app/partner/subscription/page.tsx:123 ; components/partner/team/TeamPanel.tsx:331 (i) ; components/partner/zones/ZonesEditor.tsx:209 (i) ; components/partner/pilotage/InvitationsTab.tsx:558 (i) ; components/partner/pilotage/CashRefundsList.tsx:152 ; components/events/RefundProgress.tsx:70 (i) | RefreshCw remplacé d'un coup par le spinner, aucun signe de fin | 3 | faire tourner l'icône elle-même | Conforme, rien à changer |
| Actualiser (statistiques) | app/partner/stats/page.tsx:184 | désactivé seulement ; toute la page devient squelette 220-229 | 1, 2 | garder les chiffres atténués | Conforme, rien à changer |
| Période des statistiques | app/partner/stats/page.tsx:194, 199-213 | tout remplacé par squelette ; formulaire de dates sec | 2, 5 | garder les anciens chiffres, glisser le formulaire | Conforme, rien à changer |
| Transitions (envoyer, publier…) sur la liste | components/partner/events-list/PartnerEventCard.tsx:133-140 ; app/partner/events/page.tsx:154-195 (T 158), Modal 352-368, motif 387-398 | B, puis badge remplacé sec après relecture | 1, 2, 5 | coche dans le bouton, badge en fondu | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Mêmes transitions sur la fiche | app/partner/events/[id]/page.tsx:126-157 (T 130), 239-243, Modal 330-346, motif 365-376 | idem, boutons en haut de page | 1, 2, 8 | barre basse au téléphone | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart ; **Listé** : action en haut de page : voir la liste pour Fallou |
| Supprimer un brouillon | app/partner/events/page.tsx:402-435 · deleting · T 216 | carte disparaît sèche | 1, 2 | replier la carte, « Annuler » dans le toast si possible | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Annuler l'événement (partenaire et admin) | components/events/EventCancelDialog.tsx:156, 167 · submitting · T 145 | B dans une fenêtre | 1, 2 | coche avant fermeture | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Rechercher un événement | app/partner/events/page.tsx:294-314 | bouton muet, puis squelette | 1, 10 | spinner sur « Rechercher » | Conforme, rien à changer |
| Étapes du formulaire | components/events/EventForm.tsx:1532-1583, icône 1561, trait 1539-1544, Précédent/Suivant 1984-1992 | contenu, pastille et trait changés d'un coup | 2, 3, 5 | contenu glissé 12 px selon le sens, pastille `.ev-bascule` | **Traité** : entrée glissée de 8 px avec fondu, pastille en fondu croisé |
| Enregistrer brouillon / modifications | components/events/EventForm.tsx:1994 · submitting 1192 · T 1210, 1281 · F 1294 | B, plus bannière verte 1495-1504 en haut de page, hors de l'écran | 1, 2 | succès dans le bouton de la barre basse 1973 | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Envoyer pour validation | components/events/EventForm.tsx:1978 · sending 1193 · T 1151 puis push 1152 · F 1295 | B puis changement de page immédiat | 1, 2 | coche 600 ms puis navigation ; vibration | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur (avant la navigation) |
| Reprendre / effacer le brouillon gardé | components/events/EventForm.tsx:1462-1478 · T 982 | bandeau retiré sec | 5 | repli | Conforme, rien à changer |
| « Prévenir les clients », « Quitter » | components/events/EventForm.tsx:2007-2018, 2021-2040 | D ; la première se ferme avant l'enregistrement 2026-2027 | 1, 5 | garder ouverte pendant l'envoi | **Traité** : feuille au téléphone, départ en 150 ms |
| Catégorie de **billets** (pas d'événement) : enregistrer, désactiver, ajouter, supprimer | components/events/EventTicketing.tsx:759, 751, 768, 724-731 + 773 · item.busy 614 · F 598/606/621 | B sans toast ; bandeau 745-756 sec au-dessus ; section ajoutée ou retirée sèche 671/675 | 1, 2, 5 | succès dans le bouton, repli et glissé | **Traité** : attente dans le bouton, bandeau de résultat en entrée glissée (pas de message, donc pas de coche) |
| Contrôle des entrées | components/events/EntryControlEditor.tsx:96 · saving 46 · T 58 · F 62 ; pastille couleur components/events/ScanColorPicker.tsx:108 | B ; coche de couleur sèche | 1, 2, 3 | succès dans le bouton, coche en fondu | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Zones et portes : enregistrer | components/partner/zones/ZonesEditor.tsx:253 · saving 151 · T 169 · F 186 ; confirmations 269-278 | B | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Ajouter / retirer zone ou porte | components/partner/zones/ZonesEditor.tsx:249 ; components/events/ZoneListEditor.tsx:145-149, 160, 164 | lignes sèches, retrait sans annulation | 2, 5 | glisser / replier | **Traité** : état appuyé commun à tous les boutons |
| Calendrier des événements | components/events/EventCalendar.tsx:111-119, 142-163 | mois et jour remplacés secs | 2, 5 | glisser 12 px selon le sens | **Traité** : entrée glissée de 8 px avec fondu |
| Inviter par numéro | components/partner/pilotage/InvitationsTab.tsx:359, 344, 383 → 389-395 · sending 238 · F 266 | pas de toast : bandeau 376-380 sec ; lignes sèches | 1, 2, 5 | succès dans le bouton | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Nommer / annuler une invitation | components/partner/pilotage/InvitationsTab.tsx:589 · savingName 459 · T 463 · F 469 ; 518 → 567-576 · T 478 | B ; D | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Générer le PIN du régisseur | components/partner/pilotage/CashTab.tsx:265 → 303-319 · generating · T 186 → Modal 322 | D, puis seconde fenêtre | 1, 2, 5 | transformer la même fenêtre : code révélé sur place | **Traité** : feuille au téléphone, départ en 150 ms |
| Valider un écart de caisse | components/partner/pilotage/CashTab.tsx:135 · busy 98 · T 101 · F 110 | B, ligne disparaît sèche | 1, 2 | coche puis repli | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Fermer une caisse (organisateur) | components/partner/pilotage/CashTab.tsx:343-353 | fenêtre ShiftModals, toast 353 | 1, 2, 8 | feuille au téléphone | **Traité** : feuille au téléphone, départ en 150 ms |
| Espèces rendues | components/partner/pilotage/CashRefundsList.tsx:123, 229-244 · marking 101 · T 107 · F 115 | D, cellule remplacée sèche | 1, 2 | bouton → « Rendu » sur place | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Rembourser un billet | components/partner/pilotage/TicketRefundPanel.tsx:267, 289, 317 → 331-340 ; résultat 273 | deux fenêtres, bandeau sec en tête | 1, 2, 5, 9 | une fenêtre en 2 étapes | **Traité** : feuille au téléphone, départ en 150 ms |
| Exports | components/partner/pilotage/ClosingTab.tsx:253 · T 140 · F 144 ; components/partner/ClosingReportModal.tsx:168, 178 · T 135 · F 140 (Modal 145) | B ; deux boutons `sm` dans la fenêtre | 1, 2, 8 | coche dans le bouton, `lg` au téléphone | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Premiers pas | components/partner/onboarding/FirstEventSteps.tsx:140 | Circle → CheckCircle2 d'un coup | 3 | `.ev-bascule` | **Traité** : fondu croisé des icônes (IconSwap) |

## 3. Partenaire : page publique, profil, équipe, campagnes, finance

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Page publique : enregistrer | app/partner/page-publique/page.tsx:268 · saving 115 · T 124 · F 130 | B, puis `setForm(null)` 125 : le formulaire est effacé et relu | 1, 2 | garder le formulaire, succès dans le bouton | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Copier le lien | app/partner/page-publique/page.tsx:249 (162-170, T 165) | icône fixe, toast seul | 1, 2 | icône croisée + « Copié » 2 s | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Médias : monter, descendre, retirer | app/partner/page-publique/page.tsx:189, 192, 195 | aucun toast ni animation ; retrait sans confirmation ; tout désactivé par `mediaBusy` | 1, 2 | déplacement animé, retrait annulable | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Ajouter une vidéo | app/partner/page-publique/page.tsx:316 · mediaBusy 135 · aucun T · F 146 | spinner seul, qui tourne aussi pour les photos | 1, 2 | état propre, carte glissée | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Profil de la fiche | app/partner/profile/page.tsx:368 · isSaving 146 · T 165 · F 170 | B, bouton non collé en bas | 1, 2, 8 | barre basse au téléphone | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Profil personnel, avatar | components/profile/ProfileForm.tsx:312 · isSaving 136 · T 143 · F 163, renvoi 287 (T 222) ; components/profile/AvatarEditor.tsx:95, 121 (T 48, 64) | B | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Mot de passe, numéro, suppression du compte | components/profile/PasswordChangeDialog.tsx:181, 202 ; components/profile/PhoneChangeDialog.tsx:171, 181, 187, 210 ; components/profile/AccountDeletionDialog.tsx:101, 180, 203 (tous (i)) | B en fenêtre | 1, 2, 5 | feuille + succès | **Traité** : étapes et bandeau de réussite en entrée glissée, fenêtre qui repart |
| Répondre à un avis | app/partner/avis/page.tsx:101 · busy 52 · T 57, 62 · F 68 | B, formulaire → texte sec | 1, 2 | transformer en réponse publiée | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Inscription, ouverture d'activité | app/partner/register/page.tsx:525, 533, 715 ; app/pro/ouvrir/page.tsx:209 (i) | B | 1, 2 | succès dans le bouton | **Traité** : attente dans le bouton, étapes et bandeau en entrée glissée |
| Équipe : inviter | components/partner/team/TeamDialogs.tsx:164, 212 (Modal 153, 202) · busy 112 · T 127 · F 146 ; ouverture components/partner/team/TeamPanel.tsx:329-336 | B ; bouton en haut | 1, 2, 5, 8 | feuille, bouton bas | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Équipe : affecter / modifier | components/partner/team/TeamDialogs.tsx:306 (Modal 296) · busy 257 · T 266 · F 283 ; 339, 370 (i) | B | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Équipe : suspendre, retirer, renvoyer | components/partner/team/TeamPanel.tsx:189-230 · T 195, 199, 207, 212 ; dialogue 557 | toast, ligne retirée sèche | 1, 2 | repli de la ligne | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Équipe : filtres et détails | components/partner/team/TeamPanel.tsx:397, 401-409, 298, 365 | boutons bruts ; `<details>` secs | 2, 5 | FilterChip, ouverture glissée | **Traité** : état appuyé commun à tous les boutons |
| Campagne : brouillon, envoyer, programmer | components/campaigns/PartnerCampaignComposer.tsx:208, 211, 214 · busy 87-88 · T 92, 98 | un seul `busy` : les 3 boutons tournent ensemble ; icône 213 sèche | 1, 2, 3 | état par action | **Traité** : chargement du seul bouton touché, coche |
| Campagne : pause, reprendre, annuler, suspendre | components/campaigns/CampaignList.tsx:153, 157, 161 → 174, 165 → 185 · busy 70 · T 75 · F 84 | état par ligne (bien) ; bouton Pause ↔ Reprendre remplacé sec | 1, 2, 3 | un bouton qui bascule | **Traité** : un seul bouton qui change d’état sur place |
| Arrêt public d'une campagne | components/campaigns/StopCampaignClient.tsx:56, 84, 85 (i) | B | 2 | transformer en confirmation | Conforme, rien à changer |
| Mise en avant : durée, jour | app/partner/mise-en-avant/[id]/page.tsx:203-219, 245-263 | couleurs 150 ms, prix changé sec | 1 mineur | vibration, prix en `.ev-count-pop` | Conforme, rien à changer |
| Mise en avant : payer | app/partner/mise-en-avant/[id]/page.tsx:302, 318 (barre fixe 309) → PaymentModal 324 | action en bas, feuille de paiement | conforme 8 (bouton `md`) | `size="lg"` ligne 318 | Exclu exprès (paiement) |
| Abonnement : choisir, renouveler | app/partner/subscription/page.tsx:151, 219, 243, 256 → 312 | feuille de paiement | conforme 5, 6 | 219 et 243 : une seule principale | **Traité** : état appuyé commun à tous les boutons |
| Abonnement : mois / trimestre | components/subscriptions/PlanCard.tsx:94-109 (appel subscription/page.tsx:230) | fond choisi sans glissement, prix secs | 2 | pastille glissée, prix en fondu | **Traité** : pastille qui glisse |
| Retrait : code SMS | app/partner/finance/page.tsx:802, 867 · isSendingCode · T 501 · F 506 | formulaire → code remplacé sec 692/812 | 2, 5 | glisser l'étape | **Traité** : entrée glissée de 8 px avec fondu |
| Retrait : confirmer | app/partner/finance/page.tsx:863 · isSubmitting 519 · F 557 | pas de toast, étape « done » 550, bandeau 891 sec | 1, 2 | coche animée + vibration | **Traité** : entrée glissée de 8 px avec fondu |
| Retrait : opérateur | app/partner/finance/page.tsx:706-732 | coche 729 sèche | 3 | fondu | **Traité** : état appuyé commun à tous les boutons |
| Préférences, appareil | components/notifications/OptionalConsentCard.tsx:71 (T 47) ; components/notifications/PushDeviceCard.tsx:227, 233, 239 ; app/profile/notifications/page.tsx:341 | interrupteur glissé + toast | proche du conforme | vibration | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |

## 4. Équipe : scanner, guichet, caisse

Le verdict plein écran `components/scan/CombatFlashOverlay.tsx:251` est instantané par choix (règle 7) et imposé par `tests/scanner-combat-ui.test.ts` : **ne pas animer**.

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Choisir l'événement, commencer | components/scan/ScannerStartScreen.tsx:158-182, 209 | radio 200 ms, bouton `lg` | conforme | vibration au départ | Conforme, rien à changer |
| Changer de porte | components/scan/ScannerStartScreen.tsx:206 → Modal 100, bouton 101 · busy 81 · T 88 · F 95 | B, « Lecture des portes… » 104 | 1, 2, 5, 10 | feuille, squelette de 3 lignes | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Caméra / saisie (contrôleur) | app/controller/scanner/page.tsx:1133-1152, contenu 1081-1111 | couleur du bouton, contenu remplacé sec | 2 | pastille glissée ; garder bref (7) | **Traité** : pastille qui glisse (règle 7 : bref) |
| Caméra / saisie / guichet (organisateur) | app/partner/scan/page.tsx:527-556, contenu 559-600 | idem ; guichet inséré sec, pousse la caméra | 2, 5 | glisser le panneau | **Traité** : panneau en 150 ms |
| Attente « Envoi… » | app/controller/scanner/page.tsx:1049-1061 | calque sec | conforme 7 | — | Conforme, rien à changer |
| Bandeaux de scan | app/controller/scanner/page.tsx:1119-1129 ; app/partner/scan/page.tsx:579-587 ; components/scan/ScanResultPanel.tsx:96 | secs ; résultat en fondu seul | 5 | glisser 8 px | **Traité** : entrée glissée de 8 px avec fondu (StatusBanner) ; verdict plein écran instantané, imposé par un test |
| Torche, changer de caméra | components/scan/CameraQrScanner.tsx:544-553 (icône 551), 561-568 | icône et libellé échangés secs | 3 | `.ev-bascule` + vibration | **Traité** : fondu croisé des icônes (IconSwap) |
| Veille / erreur caméra | components/scan/CameraQrScanner.tsx:491-529 | calques secs | 5 mineur | fondu 150 ms | Conforme, rien à changer |
| Liste des invités | app/controller/scanner/page.tsx:1157, 1074 ; components/scan/GuestListPanel.tsx:182 · searching, 205, 153 · admitting (F 122), 157, 214 | écrans remplacés secs, cases natives | 2, 5 | glisser liste → fiche | Conforme, rien à changer |
| Vérifier / valider un billet | components/scan/ManualEntryForm.tsx:95 · checking, 152 · isSubmitting, 174 ; carte 116 | carte sèche | 5 | glisser 8 px | Conforme, rien à changer : le résultat doit être instantané |
| Derniers scans | components/scan/ScanHistoryList.tsx:60-75 | chevron tourne, panneau sec ; « Lecture de l'historique… » 88 | 5 | glisser le panneau | **Traité** : entrée glissée de 8 px avec fondu |
| Réglages de l'appareil | app/controller/scanner/page.tsx:1181-1196 | `<details>` sec | 5 | idem | Conforme, rien à changer |
| Vendre au guichet | components/scan/CounterSalePanel.tsx:299 (selling ou quoting), quantités 238-244, moyens 267, total 284, succès 282 | spinner aussi pendant le calcul ; bandeau sec ; panneau organisateur remonté par `key` (partner/scan:562-565) | 1, 2 | succès dans le bouton + vibration ; chiffre `.ev-count-pop` | **Traité** : attente dans le bouton ; **Listé** : pas de coche (le bandeau « Vente enregistrée » arrive juste au-dessus du bouton ; usage répété, règle 7) |
| Ouvrir la caisse | components/scan/ScannerShiftBanner.tsx:94 → components/shifts/ShiftModals.tsx:118, 160 · loading 91 · F 113 | aucun toast ; bandeau jaune → vert sec ; `noValidate` conservé | 1, 2, 8 | feuille, coche, fondu de bandeau | **Traité** : feuille au téléphone, départ en 150 ms, attente dans le bouton |
| Clôturer, récapitulatif | components/scan/ScannerShiftBanner.tsx:68 → components/shifts/ShiftModals.tsx:245, 256 · loading 211 · F 240 → 343, 352, 353 | fenêtre fermée, autre ouverte | 2, 8 | transformer la même fenêtre | **Traité** : feuille au téléphone, départ en 150 ms |
| Accueil des tables | components/event-tables/DoorList.tsx:153, 154 (icône Maximize sèche), 233 (chevron conforme), 237 (fondu seul), 141 (plein écran sans overscroll) | — | 3, 4, 5 | fondu croisé, glissé, overscroll | **Traité** : fondu croisé des icônes (IconSwap) |
| Profil et première connexion contrôleur | app/controller/profile/page.tsx:391 · saving 186 · T 198 · F 206 ; app/controller/setup/page.tsx:267 · loading 128 · push 150 · F 155 | B | 1, 2 | succès dans le bouton | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |

## 5. Restaurant : commandes, carte

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Accepter / préparer / prête (tableau) | components/orders/partner/orders/OrderCard.tsx:142-163 (isLoading 147) ; components/orders/partner/orders/OrdersBoard.tsx:276-288, T 280 | glisse de colonne par `startViewTransition` 178-188, boutons `lg` | 1 (2 et 8 conformes) | vibration | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Nouvelle commande | components/orders/partner/orders/OrderCard.tsx:78, 84 | `animate-ping` en boucle tant que « fresh » | 6 | 2 pulsations puis arrêt | Conforme, rien à changer (coupé par « réduire les animations ») |
| Accepter, préparer, prête, confier, partir, remettre (fiche) | components/orders/partner/orders/OrderDetail.tsx:293, 304, 309, 324, 341, 381 · busy · act 93-128 · T 97 | B, bloc d'actions remplacé sec ; remise : vibration 102-104 + coche 170-182 (fondu + zoom) | 1, 2 (remise conforme) | fondu entre étapes | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Refuser / annuler | components/orders/partner/orders/OrderDetail.tsx:297, 399 → 408-420, 423-435 | D | 5 | feuille | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Son des commandes | components/orders/partner/orders/OrdersBoard.tsx:348 | Volume2 ↔ VolumeX sec | 3 | `.ev-bascule` | **Traité** : fondu croisé des icônes (IconSwap) |
| Mode comptoir | components/orders/partner/orders/OrdersBoard.tsx:141-160 | `<dialog>` sec à l'entrée et à la sortie | 5 | glisser 16 px + fondu | **Traité** : fenêtre native qui arrive et repart |
| Vues et statuts | components/orders/partner/orders/OrdersBoard.tsx:383, 413 | panneaux secs | 2 | entrée 8 px | **Traité** : panneau en fondu |
| Pause | components/orders/partner/orders/OrdersPause.tsx:137, 186, 200, 153-190 · set 82 · T 88 · F 95 ; suggestion 105 fondu seul | 3 durées remplacées par « Reprendre » d'un coup | 2, 3, 5 | transformer le bouton choisi | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Plat du jour épuisé | components/orders/partner/orders/DaySummary.tsx:125-131 · busy 43 · toast annulable 47 | ligne retirée sèche | 2 (annulation conforme) | repli | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Livreurs : inviter, retirer | components/orders/partner/orders/CouriersView.tsx:129, 160-167 (T 52, 67) | B ; D | 1, 2 | idem | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Caisse livreur ; client absent | components/orders/partner/orders/CourierCash.tsx:130-136 · busy 61 · T 67 · F 76 ; components/orders/partner/orders/DeliveryFollowUp.tsx:114, 120-125 | B ; D | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Étapes du livreur | components/orders/courier/DeliverySteps.tsx:66 | icône → coche sèche | 3 | `.ev-bascule` | **Traité** : fondu croisé des icônes (IconSwap) |
| Fermeture : prévenir / annuler | components/orders/partner/closures/ClosureOrders.tsx:143, 159-164 (T 79, 99) | B ; D | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Disponibilité (afficher, masquer, épuisé) | components/orders/partner/catalog/CatalogView.tsx:73-85 (T 78), cartes 283, 297 | toast, badge sec | 1, 2 | badge en fondu, vibration | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Retirer / remettre un plat | components/orders/partner/catalog/CatalogView.tsx:341-349 (T 129), 327-331 (T 91) | carte disparaît ou apparaît sèche | 2, 5 | repli / glissé | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Filtrer la carte, choisir l'établissement | components/orders/partner/catalog/CatalogView.tsx:232-243 ; components/orders/partner/catalog/VenuePicker.tsx:17 | grille remplacée sèche, rangée sans overscroll | 2, 4 | fondu, `overscroll-x-contain` | **Traité** : état appuyé commun à tous les boutons |
| Renommer une catégorie de carte | components/orders/partner/catalog/CatalogView.tsx:262 · busy 107 · T 112 · F 120 | formulaire sec 245-265 | 1, 2, 5 | glissé + succès | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Ajouter une catégorie de carte | components/orders/partner/catalog/CategoryPicker.tsx:73 · busy 35 · T 42 · F 46 | B | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Produit : enregistrer | components/orders/partner/catalog/ProductEditor.tsx:359 · saving 149 · T 161 (push 162), 177 · F 182 | B | 1, 2 | succès puis navigation | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Réglages de vente ; portions | components/orders/partner/catalog/SalesSettingsView.tsx:251 · saving 98 · T 109 · F 114 ; components/orders/partner/catalog/DailyPortions.tsx:77 · busy 35 · T 39 · F 44 | B | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Suppléments | components/orders/partner/catalog/ProductOptionsEditor.tsx:85, 102, 108, 111, 128 · busy 35 · T 40 · F 47 | Check → spinner sec ; ligne ↔ formulaire sec ; retrait sans confirmation | 1, 2, 3 | fondu, repli, annulation | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Zones de livraison | components/orders/partner/catalog/DeliveryZonesEditor.tsx:191, 223, 228, 229 → 250, 246 · busy 126 · T 130 · F 137 | idem | 1, 2, 3 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Ordre des zones | components/orders/partner/catalog/DeliveryZonesEditor.tsx:198 (glisser animé), 226-227 (flèches) · busy 56 · F 68 | flèches : lignes échangées sèches, annonce lecteur d'écran seule | 2 | translateY des deux lignes | Conforme, rien à changer |

## 6. Tables (restaurant, événement) et salles

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Accepter / refuser une demande | components/tables/partner/PendingRequests.tsx:102-123 (106, refus 112) ; components/tables/partner/ReservationDetailView.tsx:148-176 (149, 159) | T useReservationActions.tsx:62 ; carte disparaît sèche ; actions au milieu de la fiche | 1, 2, 8 | coche puis repli, barre basse | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Arrivée, absent, terminer… | components/tables/partner/DayTimeline.tsx:131-165 (135) ; components/tables/partner/useReservationActions.tsx:57-71, dialogues 124, 141, 155 | B ; D | 1, 2, 5 | badge en fondu | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Enregistrer le paiement | components/tables/partner/useReservationActions.tsx:174 (Modal 162, feuille 170) · busyId 57 · T 62 · F 71 | B, feuille conforme | 1, 2 | succès dans le bouton | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Jours, détails, annonces | components/tables/partner/DayStrip.tsx:40 ; components/tables/partner/DayTimeline.tsx:266-272 ; components/tables/partner/PlanningView.tsx:293, 300-308 | jour changé sec ; « Afficher/Masquer » échangés ; annonce en fondu seul ; rafraîchir conforme | 2, 4, 5 | glissés, overscroll | **Traité** : entrée glissée de 8 px avec fondu (TablesNow), rangée contenue |
| Fiche établissement | components/tables/editor/VenueForm.tsx:669, 673, 677 · saving 319 · T 332, 343, 347, 359 · F 338, 349, 367 | libellé « Enregistrement… » puis « Aucune modification » ; retour en partie présent | 1, 2 | coche « Enregistré » entre les deux | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Renvoyer en validation | components/tables/editor/VenueEditView.tsx:99 · sending 72 · T 76 · F 80 | B | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Plan de salle | components/tables/editor/PlanEditorView.tsx:135 (affiché 146 et 200) · saving 120 · T 125 · F 130 | libellé devient « Plan enregistré » | proche du conforme (2) | coche dessinée + vibration | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Zones et tables | components/tables/editor/ZonesTablesManager.tsx:60, 111, 307, 352, 366 ; icônes 65, 116 ; suppression 401 ; repli 378-396 · busy 182 · T 187, 207, 224, 247 · F 193, 211, 228, 252 | « Enregistrer » apparaît et disparaît sec 59, 110 ; même fichier : 4 toasts | 1, 2, 3, 5 | `.ev-bascule`, lignes glissées | **Traité** : fondu croisé des icônes (IconSwap) ; liste vivante |
| Horaires | components/tables/editor/HoursEditor.tsx:111, 118, 143, 163, 173 | plages sèches ; « Copier sur tous les jours » agit sans retour propre au bouton | 1, 2, 5 | coche 2 s, glissé | **Traité** : entrée glissée de 8 px avec fondu |
| Photos : ordre, retrait | components/tables/editor/PhotosEditor.tsx:60-68 ; components/halls/partner/HallForm.tsx:932-940 | vignettes échangées sèches, retrait sans annulation, annonce invisible | 1, 2 | déplacement animé, annulation | **Traité** : liste vivante (la ligne part, les voisines se referment) |
| Fermetures | components/tables/editor/ClosuresView.tsx:400 (aperçu 168/177), 480 · busy 183 · T 191 · F 215 ; choix 294-307, 342-355 ; retirer 492-497 (T 225) ; bandeau 247 | formulaire ↔ aperçu remplacés secs 286/406 | 1, 2, 5 | glisser l'étape, pastille glissée | **Traité** : entrée glissée de 8 px avec fondu |
| Tables d'un événement | components/event-tables/TablesEditor.tsx:360 · busy 92 · T 105 · F 110 (barre 350 : entrée conforme, sortie sèche) ; vente 258 (T 129) ; retirer 262 → 379 (T 143) ; copier les tables 222 (T 158) ; liste 229 fondu seul ; icône 368 | B | 1, 2, 5 | « Enregistré » dans la barre puis sortie glissée | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; icône en fondu croisé |
| Type de table | components/event-tables/TableTypeDialog.tsx:133 · busy 89 · F 115 (feuille 129) | T dans TablesEditor.tsx:121 | 1, 2 | succès avant fermeture | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Salle : enregistrer, envoyer | components/halls/partner/HallForm.tsx:972, 976, 980 · saving 442 · T 456, 466, 471, 481 · F 462, 489 | B, puis `router.push` 467/472/483 et bandeau sur la fiche (HallSheetView.tsx:181-192) | 1, 2 | coche puis navigation | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Salle : renvoyer, retirer ou remettre en vente, supprimer | components/halls/partner/useHallActions.tsx:76-124 · T 81, 102, 110 · F 122, dialogue 129 ; boutons components/halls/partner/HallSheetView.tsx:166, components/halls/partner/HallsListView.tsx:104, 108, 117 | toast **et** bandeau sec 142 | 1, 2, 5 | un seul retour, sur la carte | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Calendrier de salle | components/halls/partner/HallCalendar.tsx:120, 138-155, 195-208, 242 | mois et liste secs | 2, 5 | glisser selon le sens | **Listé** : calendrier du partenaire : changement de mois laissé instantané (règle 7, usage répété) |
| Photo affichée | components/halls/partner/HallSheetView.tsx:81 | image remplacée sèche | 2 | fondu croisé | **Listé** : photo : même raison que la fiche salle |
| Annuler une réservation de salle | components/halls/partner/ReservationDetailView.tsx:212 → 228-240 · cancelling 105 · T 112 · F 118, bandeau 131 | D, double retour | 1, 2 | un retour sur place | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |

## 7. Administration

| action | fichier:ligne | comportement actuel | écart | correction | statut |
|---|---|---|---|---|---|
| Comptes : créer | app/admin/users/page.tsx:682 (Modal 610) · isCreating · T 219 | B | 1, 2, 5 | feuille + succès | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Permissions | app/admin/users/page.tsx:770 (Modal 693) · isSavingPerms 327 · T 343 · F 348 ; liste 733 | B ; « Chargement… » 707 ; liste interne sans overscroll dans une fenêtre qui défile déjà | 1, 2, 4, 10 | un seul défilement, squelette de cases | **Traité** : feuille au téléphone, départ en 150 ms |
| Renvoyer le lien | app/admin/users/page.tsx:549 · resendingId · T 250 | B | 1, 2 | « Envoyé » sur place | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Suspendre, réactiver, supprimer | app/admin/users/page.tsx:576 → 782-802 (T 282) ; 587 → 833-842 (T 377) | D, badge sec | 1, 2, 5 | badge en fondu | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Rôle, numéro | app/admin/users/page.tsx:535, 542 ; components/admin/RoleChangeDialog.tsx:174, 179 (Modal 185, T 157) ; components/admin/PhoneChangeFlow.tsx:136, 151 (Modal 171) | étapes sèches | 1, 2 | glisser l'étape | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Candidatures : valider, refuser | components/admin/PartnerCandidates.tsx:687-698 (T 263), 701-713 (T 280), dossier 482 | fenêtre sur fenêtre, les deux se ferment d'un coup, ligne sèche | 1, 2, 6 | coche, puis repli de la ligne | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Pièces du dossier | components/admin/PartnerCandidates.tsx:634, 660 | spinner, puis nouvel onglet | 3 | commun | Conforme, rien à changer |
| Suspendre / réactiver un partenaire | components/admin/PartnerCandidates.tsx:495, 500 → components/admin/PartnerStatusDialog.tsx:108-120 (T 311, 314) | D | 1, 2 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Événement : valider, refuser, suspendre, clore | app/admin/events/[id]/page.tsx:869-884, 902-914 · isSubmitting 445 · T 461 · F 469 ; annuler 918 | D, sans feuille | 1, 2, 5 | coche dans la fenêtre, badge en fondu | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Salle ; restaurant : décider | components/halls/admin/HallDecision.tsx:212-244 · 120 · T 135 · F 143 ; components/tables/admin/VenueDecision.tsx:216-248 · 124 · T 139 · F 147 | D | 1, 2, 5 | idem | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Produits à vérifier | components/orders/admin/ProductReviewView.tsx:369-381, 464, 489-499, 600 · saving 525 · F 540 ; bandeaux 203, 561 | bandeau sec, pas de toast | 1, 2, 5 | succès dans le bouton | **Listé** : bandeau de résultat déjà en entrée glissée ; pas de message, donc pas de coche |
| Commande : décision, argent | components/orders/admin/AdminOrderDetailView.tsx:86 · busy 62 · F 70, bandeau 162 ; components/orders/admin/AdminOrderMoneyActions.tsx:112-122, 304, 316 ; panneau 292 fondu seul | pas de toast ; remontée douce 125 conforme | 1, 2, 5 | glisser le panneau | **Traité** : entrée glissée de 8 px avec fondu (bandeau) |
| Avis : masquer, réafficher | app/admin/avis/page.tsx:119, 121, 167, 169 → 179-189 · busy 79 · T 83 · F 91 | un seul `busy` : tous les « Réafficher » tournent | 1, 2 | état par ligne, badge en fondu | **Traité** : chargement du seul bouton touché, coche |
| Signalements | app/admin/signalements/page.tsx:98, 99 → 110-119 · busy 122 · T 125 · F 131 | D, ligne sèche | 1, 2 | repli | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| À la une | app/admin/a-la-une/FeaturedDialogs.tsx:149, 270, 333 (Modal 138, 259, 321) · busy 116, 237, 301 · T 124, 245, 307 · F 132, 253, 315 | B | 1, 2, 5 | feuille + succès | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Ordre de la une | app/admin/a-la-une/page.tsx:235-252 · saving 100 · F 119 | lignes échangées sèches, aucun retour visible ; toutes les flèches désactivées | 1, 2 | translateY | **Traité** : deux lignes échangées se croisent |
| Abonnements | app/admin/abonnements/page.tsx:212, 235, 254, 302, 320 · saving 113 · T 117 · F 126 | **les 5 boutons tournent ensemble** | 1, 2 | état par bouton | **Traité** : chargement du seul bouton touché, coche |
| Limites de médias ; offre | app/admin/abonnements/MediaLimitsCard.tsx:95 · saving 44 · T 51 · F 56 ; app/admin/abonnements/PlanEditDialog.tsx:100 (Modal 90) | B | 1, 2 | succès dans le bouton | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Mises en avant | app/admin/mise-en-avant/page.tsx:84, 115, 236, 275, 311 ; retirer 106 → 107 · saving 162 · T 166 · F 173 | **`saving` partagé : tous les forfaits tournent** | 1, 2 | état par bouton | **Traité** : chargement du seul bouton touché, coche |
| Réglages financiers | app/admin/finance-settings/page.tsx:553 → 598-605 · isSaving 366 · T 382 · F 390 ; 408 | les deux boutons chargent ; formulaire 488 sec | 1, 2, 5 | valeur qui change en fondu | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur ; fenêtre qui repart |
| Informations légales | app/admin/informations-legales/page.tsx:54, 80-88 · busy 85 · T 149 ; publier 125 · busy 105 · T 108 · F 113 | B | 1, 2 | succès dans le bouton | **Traité** : coche sur le bouton touché et vibration, après la réponse du serveur |
| Campagnes (assistant) | components/campaigns/AdminCampaignWizard.tsx:290, 293, 296 · busy 120, 150 · T 123, 158 · F 128, 163 | `busy` partagé, étapes sèches | 1, 2, 5 | état par action | **Traité** : chargement du seul bouton touché, entrée glissée |
| Campagnes (réglages) | components/campaigns/AdminCampaignSettings.tsx:175, 192-193, 208-209, 223, 253 → 260-271 · busy 111 · T 116 · F 125 | D ; Eye/EyeOff 208 sec | 1, 2, 3 | `.ev-bascule` | **Traité** : fondu croisé des icônes (IconSwap) |
| Remboursements à relancer ; message à relancer ; parrainage | components/admin/RefundsToRetry.tsx:455-464 ; app/admin/notifications/[id]/page.tsx:544-552 (T 381) ; app/admin/referral/page.tsx:308 (toast annulable 142) | bandeau 417 sec ; B ; conforme | 1, 2 | idem | **Traité** : entrée glissée de 8 px avec fondu (bandeau) et coche |
| Vérification d'identité, codes | components/admin/AdminStepUpGate.tsx:255, 343, 348, 356 ; components/admin/IdentityConfirm.tsx:148, 151, 158 ; components/admin/BackupCodesPanel.tsx:107 (tous (i)) | `busy` partagé, icône de fenêtre sèche (332, 139) | 2, 3 | glisser l'étape | **Traité** : icône en fondu croisé ; **Listé** : chargement partagé des fenêtres de code, une seule action à la fois |
| Réessayer | components/admin/finance/MoneyWaiting.tsx:97 ; components/admin/TodoToday.tsx:256 | spinner | conforme 10 | — | Conforme, rien à changer |
| Journal : détail | app/admin/audit/page.tsx:265 (Modal), 284 (`<details>`), filtres 184, 192, 200 | `<details>` sec, liste remplacée | 2, 5 | glissé | **Listé** : détail technique, rarement ouvert |
| Filtres | app/admin/users/page.tsx:448 ; app/admin/referral/page.tsx:253-255 ; components/orders/admin/AdminOrdersListView.tsx:141 ; listes déroulantes : app/admin/commissions/page.tsx:150, app/admin/finance/page.tsx:348, app/admin/notifications/page.tsx:526, 532, app/admin/retraits/page.tsx:152, 164, components/admin/finance/PeriodPicker.tsx:53 | résultats remplacés par squelette, ou inchangés pendant la lecture | 2, 10 | liste atténuée dès le toucher | **Traité** : état appuyé commun à tous les boutons |
| Actualiser | app/admin/audit/page.tsx:165 ; app/admin/commissions/page.tsx:135 ; app/admin/referral/page.tsx:174 ; app/admin/retraits/page.tsx:137 ; app/admin/support/page.tsx:108 ; app/admin/users/page.tsx:400 ; app/admin/communications/page.tsx:107 ; app/admin/finance-settings/page.tsx:408 | spinner sec | 3 | icône qui tourne | Conforme, rien à changer |
| Pagination | app/admin/audit/page.tsx:257 ; commissions:188 ; events:394 ; finance:376 ; halls:420 ; notifications:588 ; retraits:202 ; venues:391 (chacun `app/admin/<nom>/page.tsx`) ; components/admin/finance/DebtsList.tsx:85, OwedDetail.tsx:48, RefundsToPayList.tsx:85 | page remplacée ; `scrollTo` sec : events:400, halls:426, venues:397 | 2 | `behavior: 'smooth'` sauf mouvement réduit | **Traité** : état appuyé commun à tous les boutons |
| Voir plus | components/orders/stats/OrderStatsView.tsx:634 (i) | lignes sèches | 5 | `.ev-stagger` | Conforme, rien à changer |

## (a) Boutons « Copier »
1. `components/partner/pilotage/CashTab.tsx:338-339` : Copy → Check **et** libellé d'un coup ; ne revient jamais à « Copier » tant que le même PIN est affiché (`setCopied(true)` 204, remis à faux seulement au nouveau PIN 185).
2. `app/partner/page-publique/page.tsx:249` : icône et libellé ne changent pas, toast 165 seul.
3. `components/tables/editor/HoursEditor.tsx:173` : copie locale d'horaires, aucun retour sur le bouton.
4. `components/event-tables/TablesEditor.tsx:222` : copie des tables d'un autre événement, toast 158.
5. Hors périmètre strict, même défaut : `components/referral/ReferralInvite.tsx:151-152` (sec, retour après 2 s).

## (b) « Enregistrer » dont le succès n'est visible que par un toast ou un petit texte
Tous utilisent `components/ui/Button.tsx` (ou IconButton si indiqué). Format : `bouton | état | set(true) | toast | set(false)`.

| fichier | bouton | état | true | toast | false |
|---|---|---|---|---|---|
| app/partner/page-publique/page.tsx | 268 | saving | 115 | 124 | 130 |
| app/partner/profile/page.tsx | 368 | isSaving | 146 | 165 | 170 |
| app/partner/avis/page.tsx | 101 | busy | 52 | 57, 62 | 68 |
| components/events/EventForm.tsx | 1994 / 1978 | submitting / sending | 1192 / 1193 | 1210, 1281 / 1151 | 1294 / 1295 |
| components/events/EventTicketing.tsx | 759 | item.busy | 614 | aucun (bandeau 745) | 598, 606, 621 |
| components/events/EntryControlEditor.tsx | 96 | saving | 46 | 58 | 62 |
| components/partner/zones/ZonesEditor.tsx | 253 | saving | 151 | 169 | 186 |
| components/partner/pilotage/InvitationsTab.tsx | 589 | savingName | 459 | 463 | 469 |
| components/partner/team/TeamDialogs.tsx | 306 | busy | 257 | 266 | 283 |
| components/scan/ScannerStartScreen.tsx | 101 | busy | 81 | 88 | 95 |
| components/event-tables/TablesEditor.tsx | 360 | busy='save' | 92 | 105 | 110 |
| components/event-tables/TableTypeDialog.tsx | 133 | busy | 89 | TablesEditor:121 | 115 |
| components/halls/partner/HallForm.tsx | 972, 976, 980 | saving | 442 | 456, 466, 471, 481 | 462, 489 |
| components/tables/editor/VenueForm.tsx | 669, 673, 677 | saving | 319 | 332, 343, 347, 359 | 338, 349, 367 |
| components/tables/editor/PlanEditorView.tsx | 135 | saving | 120 | 125 | 130 |
| components/tables/editor/ZonesTablesManager.tsx | 60, 111 | busy | 182 | 187 | 193 |
| components/tables/editor/ClosuresView.tsx | 480 | busy='confirm' | 183 | 191 | 215 |
| components/tables/partner/useReservationActions.tsx | 174 | busyId | 57 | 62 | 71 |
| components/orders/partner/catalog/ProductEditor.tsx | 359 | saving | 149 | 161, 177 | 182 |
| components/orders/partner/catalog/SalesSettingsView.tsx | 251 | saving | 98 | 109 | 114 |
| components/orders/partner/catalog/DailyPortions.tsx | 77 | busy | 35 | 39 | 44 |
| components/orders/partner/catalog/CatalogView.tsx | 262 | busy | 107 | 112 | 120 |
| components/orders/partner/catalog/DeliveryZonesEditor.tsx | 191 (IconButton) | busy | 126 | 130 | 137 |
| components/orders/partner/catalog/ProductOptionsEditor.tsx | 85 (IconButton) | busy | 35 | 40 | 47 |
| components/profile/ProfileForm.tsx | 312 | isSaving | 136 | 143 | 163 |
| app/controller/profile/page.tsx | 391 | saving | 186 | 198 | 206 |
| app/admin/users/page.tsx | 770 | isSavingPerms | 327 | 343 | 348 |
| app/admin/abonnements/page.tsx | 212, 235, 254, 302, 320 | saving (partagé) | 113 | 117 | 126 |
| app/admin/abonnements/MediaLimitsCard.tsx | 95 | saving=code | 44 | 51 | 56 |
| app/admin/abonnements/PlanEditDialog.tsx | 100 | saving (reçu de la page) | abonnements/page:113 | :117 | :126 |
| app/admin/mise-en-avant/page.tsx | 84, 236, 275, 311 | saving (partagé) | 162 | 166 | 173 |
| app/admin/finance-settings/page.tsx | 553 puis 605 | isSaving | 366 | 382 | 390 |
| app/admin/informations-legales/page.tsx | 84 / 125 | busy | 85 / 105 | 149 / 108 | 85 / 113 |
| app/admin/a-la-une/FeaturedDialogs.tsx | 149, 270, 333 | busy | 116, 237, 301 | 124, 245, 307 | 132, 253, 315 |
| components/campaigns/AdminCampaignWizard.tsx | 290 | busy | 120 | 123 | 128 |
| components/campaigns/PartnerCampaignComposer.tsx | 208 | busy | 87 | 92 | 88 |
| components/campaigns/AdminCampaignSettings.tsx | 271 | busy | 111 | 116 | 125 |
| components/orders/admin/ProductReviewView.tsx | 600 | saving | 525 | aucun (bandeau 561) | 540 |

Attention aux écrans où le bouton est **démonté juste après** le succès (un état succès n'y serait pas vu sans délai) : page-publique (`setForm(null)` 125), EventForm 1152/1211, HallForm 467/472/483, VenueForm 344/361, ProductEditor 162, ZonesTablesManager (clé de ligne 283, 326, 385 : la ligne est remontée), et toutes les fenêtres qui se ferment.

## (c) Menus et popovers écrits à la main
- `components/layout/ActivitySwitcher.tsx:71-96` : ni voile ni entrée (**le pire**).
- `components/layout/AccountMenu.tsx:95-149` : entrée glissée, pas de voile.
- `components/notifications/NotificationBell.tsx:313-326` : ni voile ni entrée (repli de chargement).
- `components/layout/ProSidebar.tsx:106-114` : info-bulle sèche.

## (d) Icônes échangées d'un coup
- **Eye/EyeOff** : app/controller/profile/page.tsx:348 ; app/controller/setup/page.tsx:233 ; components/profile/PasswordChangeDialog.tsx:175 ; components/campaigns/AdminCampaignSettings.tsx:208.
- **EyeOff/RotateCcw** : components/tables/editor/ZonesTablesManager.tsx:65, 116.
- **Check/X** (règles du mot de passe) : app/controller/profile/page.tsx:371 ; app/controller/setup/page.tsx:246.
- **Pause/Play** : components/orders/partner/orders/OrdersPause.tsx:153-190 ; components/campaigns/CampaignList.tsx:153/157 ; components/scan/CameraQrScanner.tsx:557.
- **Son, torche, réseau** : components/orders/partner/orders/OrdersBoard.tsx:348 ; components/scan/CameraQrScanner.tsx:551 ; components/scan/ScanStatusBar.tsx:49.
- **Plein écran, barre latérale** : components/event-tables/DoorList.tsx:154 ; components/layout/ProSidebar.tsx:83.
- **Copy/Check** : components/partner/pilotage/CashTab.tsx:338.
- **Étape → coche** : components/ui/Stepper.tsx:51 ; components/events/EventForm.tsx:1561 ; components/partner/onboarding/FirstEventSteps.tsx:140 ; components/orders/courier/DeliverySteps.tsx:66.
- **Send/CalendarClock** : components/campaigns/PartnerCampaignComposer.tsx:213 ; components/campaigns/AdminCampaignWizard.tsx:295.
- **Map/Rows** : components/event-tables/TablesEditor.tsx:368.
- **Chevron fixe** : components/layout/ActivitySwitcher.tsx:69.
- Conformes : components/event-tables/DoorList.tsx:233 ; components/scan/ScanHistoryList.tsx:72 ; components/layout/AppLayout.tsx:577-580.

## (e) Défilements internes
- **Horizontal SANS overscroll** : components/ui/Tabs.tsx:103 ; components/ui/DataList.tsx:58 ; components/ui/DateField.tsx:90 ; components/ui/Gallery.tsx:128, 214 ; components/orders/partner/catalog/CatalogView.tsx:232 ; components/orders/partner/catalog/VenuePicker.tsx:17 ; components/orders/partner/orders/OrdersBoard.tsx:311 ; components/orders/stats/OrderStatsView.tsx:434 ; components/tables/partner/DayStrip.tsx:40 ; app/admin/audit/page.tsx:292, 300, 308.
- **Vertical SANS overscroll** : app/admin/users/page.tsx:733 ; components/layout/ProSidebar.tsx:73 ; components/event-tables/DoorList.tsx:141 ; components/scan/CombatFlashOverlay.tsx:251 ; components/ui/BottomSheet.tsx:83.
- **Avec overscroll** : components/ui/Modal.tsx:262 ; components/layout/NotificationPanel.tsx:180 ; components/layout/PushMenu.tsx:154 ; app/admin/a-la-une/FeaturedDialogs.tsx:169 ; components/orders/partner/orders/OrdersBoard.tsx:144.

## (f) « fixed inset-0 » et portails hors Modal
- components/layout/NotificationPanel.tsx:122, 128, 142 (conforme).
- components/layout/PushMenu.tsx:129 (conforme).
- components/scan/CombatFlashOverlay.tsx:251 (voulu, testé).
- components/orders/partner/orders/OrdersBoard.tsx:141 (`<dialog>` sec).
- components/ui/JoyBurst.tsx:168 (décor).
- app/controller/scanner/page.tsx:1050 (calque `absolute`).
- Barres fixes : components/events/EventForm.tsx:1973 ; app/partner/mise-en-avant/[id]/page.tsx:309 ; components/event-tables/TablesEditor.tsx:350.
- **Fenêtres sans `sheetOnMobile`** : toutes, sauf components/event-tables/TableTypeDialog.tsx:129, components/tables/partner/useReservationActions.tsx:170 et components/payment/PaymentModal.tsx:568.

## (g) Chargements
- **Texte ou spinner seul** : app/admin/users/page.tsx:707 ; app/partner/layout.tsx:34-36 ; app/partner/scan/page.tsx:59, 464 ; app/controller/scanner/page.tsx:100, 110, 115, 119, 938-947, 1218 ; components/scan/CounterSalePanel.tsx:200 ; components/scan/ScannerStartScreen.tsx:43, 104 ; components/scan/ScanHistoryList.tsx:88 ; components/orders/partner/orders/OrderDetail.tsx:318 ; components/orders/partner/orders/DaySummary.tsx:92 ; components/orders/partner/orders/OrdersBoard.tsx:364 ; app/partner/dashboard/page.tsx:692 ; components/notifications/NotificationBell.tsx:324 ; components/admin/finance/PeriodPicker.tsx:85.
- **Mauvaise forme, partenaire** : app/partner/events/page.tsx:319-320 (carte de chiffre à la place d'une carte d'événement) ; app/partner/events/[id]/page.tsx:45, 325 ; app/partner/events/[id]/porte/page.tsx:14 ; app/controller/porte/[id]/page.tsx:13 ; components/events/EventForm.tsx:96, 104, 1318-1319 ; components/event-tables/DoorList.tsx:122 ; components/partner/pilotage/InfosTab.tsx:19 ; components/partner/pilotage/InvitationsTab.tsx:536-538, 633-635 ; components/partner/team/TeamPanel.tsx:165-169 ; app/partner/dashboard/page.tsx:617-618, 649 ; app/partner/subscription/page.tsx:134-135 ; app/partner/calendar/page.tsx:70-71 ; app/partner/stats/page.tsx:225 ; app/partner/avis/page.tsx:136 ; app/partner/campagnes/page.tsx:44 ; app/partner/mise-en-avant/page.tsx:35.
- **Mauvaise forme, restaurant** : components/orders/partner/orders/OrdersBoard.tsx:398, 482 ; components/orders/partner/orders/OrderDetail.tsx:141-142 ; components/orders/partner/orders/CouriersView.tsx:136.
- **Mauvaise forme, admin** : app/admin/users/page.tsx:458-460 ; app/admin/avis/page.tsx:133 ; app/admin/services/page.tsx:212 ; app/admin/events/[id]/page.tsx:51 ; app/admin/mise-en-avant/page.tsx:196 ; app/admin/abonnements/MediaLimitsCard.tsx:70.

## (h) Trop d'options, ou action loin du pouce

| écran | fichier:ligne | problème | règle | correction |
|---|---|---|---|---|
| Carte d'événement | components/partner/events-list/PartnerEventCard.tsx:133-176 | 6-7 boutons au même niveau | 9 | 1 principale + « Plus » en feuille |
| Fiche événement | app/partner/events/[id]/page.tsx:236-267, 310 | publier en haut, 8-9 onglets | 8, 9 | barre basse, onglets regroupés |
| Mes événements | app/partner/events/page.tsx:237-244, 257-314 | créer en haut ; 5 chiffres + onglets + recherche avant la liste | 8, 9 | bouton bas, chiffres repliés |
| Commandes | components/orders/partner/orders/OrdersBoard.tsx:334-355, 383, 413 | 5 actions, pause et résumé avant les commandes ; 2 rangées d'onglets | 8, 9 | commandes d'abord |
| Salles | components/halls/partner/HallsListView.tsx:94-126 | 5-6 boutons `sm` par carte | 8, 9 | « Voir » + menu |
| Planning des tables | components/tables/partner/PlanningView.tsx:239-249 ; components/tables/partner/DayTimeline.tsx:131-165 | 4 liens, jusqu'à 5 boutons par réservation | 9 | action suivante + « Plus » |
| Fiche réservation | components/tables/partner/ReservationDetailView.tsx:148-176 | actions au milieu | 8 | barre basse |
| Équipe | components/partner/team/TeamPanel.tsx:329-336 | « Inviter » en haut | 8 | bouton bas |
| Scanner | app/controller/scanner/page.tsx:1131-1196 | 5 blocs au même niveau | 9 | caméra + « Plus » |
| Formulaires longs | app/partner/profile/page.tsx:368 ; app/partner/page-publique/page.tsx:268 ; components/halls/partner/HallForm.tsx:967-984 ; components/tables/editor/VenueForm.tsx:666-681 | bouton en bas du flux, non collé | 8 | reprendre la barre d'EventForm:1973 |
| Zones de livraison | components/orders/partner/catalog/DeliveryZonesEditor.tsx:222-230 | 6 commandes par ligne | 9 | modifier + glisser |
| Comptes | app/admin/users/page.tsx:524-597 | jusqu'à 5-6 boutons `sm` par ligne | 9 | menu « Gérer » |
| Permissions | app/admin/users/page.tsx:716-758 | profils + toutes les cases | 9 | groupes repliés |
| Abonnements (admin) | app/admin/abonnements/page.tsx:200-325 | 5 formulaires, 4 boutons principaux | 6, 9 | sections repliées |
| Mises en avant (admin) | app/admin/mise-en-avant/page.tsx:105, 236, 275, 311 | un formulaire ouvert par forfait + 3 autres | 6, 9 | « Modifier » ouvre une feuille |

## Exclus (catégories) : signalés seulement
- components/events/CategoryChipsBar.tsx (dont rangée sans overscroll :56)
- app/_accueil/CategoryRow.tsx
- `CategoryRadios` dans components/events/EventForm.tsx:2045-2123 : **même fichier que les étapes et « Enregistrer »**, risque de conflit avec l'autre lot.

Je n'ai pas trouvé d'écran admin des catégories dans `app/admin/` à ce commit. `app/admin/services/page.tsx` n'en est pas un : c'est un catalogue en lecture seule (onglets 272).

## Ordre conseillé
1. `components/ui/Button.tsx:93-102` (succès + fondu + vibration), puis le brancher sur le tableau (b) en traitant les cas de démontage.
2. `components/ui/Modal.tsx:204`, puis la feuille par défaut dans `ConfirmDialog.tsx:70` et `ReasonDialog.tsx:74`.
3. `components/ui/Tabs.tsx:103`, `DataList.tsx:58`, `StatusBanner.tsx:52`, `FilterChip.tsx:29`.
4. `components/layout/ActivitySwitcher.tsx:71-96`, puis les icônes de (d) avec `.ev-bascule`.
5. Les états de chargement partagés : app/admin/abonnements, app/admin/mise-en-avant, app/admin/avis, PartnerCampaignComposer, AdminCampaignWizard.

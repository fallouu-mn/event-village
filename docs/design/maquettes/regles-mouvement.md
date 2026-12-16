# Règles de mouvement et d'expérience — Event Village (décision de Fallou)

À copier dans `design-system/event-village/MASTER.md` et à rappeler dans `CLAUDE.md` : elles s'appliquent à **tout** l'écran, de chaque lot.

1. **Un retour qu'on sent.** Après une action (payer, réserver, ajouter un favori, enregistrer), la personne doit *sentir* que ça a marché : l'élément touché réagit lui-même (coche qui se dessine, bouton qui devient « Ajouté ✓ », cœur qui se remplit avec un petit rebond), plus une vibration courte sur Android. Pas seulement un petit « Enregistré » dans un coin.
2. **Transformer plutôt que remplacer.** Quand un élément change d'état (bouton → chargement → succès, carte → détail, onglet actif), il grandit ou se transforme sur place. L'œil le suit et ne le perd jamais. Jamais de disparition/réapparition sèche.
3. **Changement d'icône avec un léger flou.** Passage d'une icône à une autre (soleil ↔ lune, cœur vide ↔ plein, menu ↔ fermer) : fondu croisé avec un flou de 2 à 4 px et une légère mise à l'échelle, 150 à 200 ms. Un changement d'un coup ressemble à un bug.
4. **Rebond en bout de défilement**, là où le web le permet sans risque : carrousels, rangées horizontales, feuilles du bas, listes internes. Résistance douce puis retour. Pas de détournement du défilement de la page entière (on garde le comportement natif du téléphone).
5. **Des entrées qui glissent.** Un élément qui apparaît (feuille, notification, carte, menu) arrive en glissant de 8 à 16 px depuis sa direction logique, avec un fondu. Jamais un simple fondu seul.
6. **Une seule chose en avant à la fois.** Une seule action principale par écran. Quand une fenêtre, une feuille ou un menu s'ouvre, le reste s'assombrit. Rien ne clignote en boucle.
7. **Plus un bouton sert, moins il bouge.** Les actions fréquentes (barre du bas, onglets, retour, quantité +/−) réagissent instantanément, presque sans animation. Les animations marquées sont réservées aux moments rares (paiement réussi, premier billet).
8. **Gros et proche.** Les actions importantes sont grandes (48 px et plus) et à portée du pouce, en bas de l'écran sur téléphone.
9. **Moins de choix.** Chaque option en plus fait hésiter. On retire, on regroupe, on choisit une valeur par défaut intelligente plutôt que d'ajouter un choix.
10. **Réponse en moins d'une seconde.** Tout toucher donne un retour visuel en moins de 100 ms (état appuyé). Tout écran affiche quelque chose d'utile en moins d'une seconde (squelette à la bonne forme, données en cache), même si le chargement complet prend plus longtemps.

**Toujours :** durées de 150 à 300 ms, courbes douces, tout est coupé ou réduit avec « réduire les animations », et aucune animation ne doit faire baisser les mesures de vitesse (on anime uniquement la transformation et l'opacité).

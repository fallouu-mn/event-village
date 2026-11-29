# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fumee.spec.ts >> fumée : créer, soumettre, valider, publier, acheter, scanner, piloter
- Location: e2e/fumee.spec.ts:99:5

# Error details

```
Test timeout of 1200000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e2]:
    - complementary [ref=f2e4]:
      - generic [ref=f2e5]:
        - link "Event Village, accueil" [ref=f2e7] [cursor=pointer]:
          - /url: /
          - generic [ref=f2e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=f2e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=f2e16]:
        - generic [ref=f2e17]:
          - paragraph [ref=f2e18]: Gestion
          - generic [ref=f2e19]:
            - link "Tableau de bord" [ref=f2e20] [cursor=pointer]:
              - /url: /partner/dashboard
            - link "Événements" [ref=f2e27] [cursor=pointer]:
              - /url: /partner/events
            - link "Équipe" [ref=f2e31] [cursor=pointer]:
              - /url: /partner/team
        - generic [ref=f2e38]:
          - paragraph [ref=f2e39]: Outils
          - generic [ref=f2e40]:
            - link "Finances" [ref=f2e41] [cursor=pointer]:
              - /url: /partner/finance
            - link "Statistiques" [ref=f2e45] [cursor=pointer]:
              - /url: /partner/stats
            - link "Scanner les billets" [ref=f2e49] [cursor=pointer]:
              - /url: /partner/scan
            - link "Calendrier" [ref=f2e57] [cursor=pointer]:
              - /url: /partner/calendar
            - link "Abonnement" [ref=f2e61] [cursor=pointer]:
              - /url: /partner/subscription
            - link "Profil partenaire" [ref=f2e66] [cursor=pointer]:
              - /url: /partner/profile
        - link "Retour au site" [ref=f2e72] [cursor=pointer]:
          - /url: /
      - generic [ref=f2e78]:
        - link "Aïssatou OrgaA Partenaire" [ref=f2e79] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=f2e81]: AO
          - generic [ref=f2e82]:
            - generic [ref=f2e83]: Aïssatou OrgaA
            - generic [ref=f2e84]: Partenaire
        - generic [ref=f2e85]:
          - button "Se déconnecter" [ref=f2e86] [cursor=pointer]
          - button "Basculer le thème" [ref=f2e91] [cursor=pointer]
    - generic [ref=f2e95]:
      - banner [ref=f2e96]:
        - link "Rechercher un événement…" [ref=f2e98] [cursor=pointer]:
          - /url: /explore
        - generic [ref=f2e103]:
          - button "Notifications, 7 non lues" [ref=f2e105] [cursor=pointer]:
            - generic [ref=f2e109]: "7"
          - button "Aïssatou OrgaA" [ref=f2e111] [cursor=pointer]:
            - generic [aria-hidden] [ref=f2e112]: AO
      - main [ref=f2e114]:
        - generic [ref=f2e116]:
          - generic [ref=f2e117]:
            - generic [ref=f2e118]:
              - heading "Contrôle des entrées" [level=1] [ref=f2e119]
              - paragraph [ref=f2e127]: QR dynamique de l’application, ou numéro du billet avec pièce d’identité.
            - link "Tableau de bord" [ref=f2e128] [cursor=pointer]:
              - /url: /partner/dashboard
          - generic [ref=f2e133]:
            - generic [ref=f2e134]: Événement contrôlé
            - combobox "Événement contrôlé" [ref=f2e137] [cursor=pointer]:
              - option "Fumée — Concert des Parcelles 21.12.17 — 29 nov. 2026" [selected]
          - status [ref=f2e138]: "Vos entrées : 0 entrée"
          - group "Mode de contrôle" [ref=f2e141]:
            - button "Caméra" [pressed] [ref=f2e142] [cursor=pointer]
            - button "Saisie manuelle" [ref=f2e148] [cursor=pointer]
            - button "Guichet" [ref=f2e153] [cursor=pointer]
          - generic [ref=f2e161]:
            - generic "Image de la caméra" [ref=f2e162]
            - generic [ref=f2e163]:
              - status [ref=f2e168]:
                - paragraph [ref=f2e169]: Caméra en veille
                - paragraph [ref=f2e170]: "Aucun billet lu depuis 3 minutes : la caméra est coupée pour la batterie."
              - button "Reprendre le contrôle" [ref=f2e171] [cursor=pointer]
          - 'button "Derniers scans Vous : 0 entrée, 0 refus" [ref=f2e178] [cursor=pointer]':
            - generic [ref=f2e183]:
              - generic [ref=f2e184]: Derniers scans
              - generic [ref=f2e185]: "Vous : 0 entrée, 0 refus"
  - alert [ref=f2e188]
```
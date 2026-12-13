# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · fumee-superadmin >> admin-accueil-argent-qui-attend — Administration — accueil : « Argent qui attend » en tête (liens directs vers la page Finance)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /^argent qui attend$/i })
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: /^argent qui attend$/i }) with timeout 15000ms
  - waiting for getByRole('heading', { name: /^argent qui attend$/i })

```

```yaml
- complementary:
  - link "Event Village, accueil":
    - /url: /
    - text: Event Village
  - button "Replier la barre latérale" [expanded]
  - navigation "Navigation principale":
    - text: Administration
    - link "Tableau de bord":
      - /url: /admin/dashboard
    - paragraph: Gestion
    - link "Événements":
      - /url: /admin/events
    - link "Partenaires":
      - /url: /admin/partners
    - link "Support billets":
      - /url: /admin/support
    - link "Comptes":
      - /url: /admin/users
    - link "Catalogues et services":
      - /url: /admin/services
    - link "Salles à valider":
      - /url: /admin/halls
    - link "Produits à vérifier":
      - /url: /admin/products
    - link "Commandes":
      - /url: /admin/orders
    - link "Signalements":
      - /url: /admin/signalements
    - link "Avis":
      - /url: /admin/avis
    - paragraph: Finances
    - link "Finance":
      - /url: /admin/finance
    - link "Retraits":
      - /url: /admin/retraits
    - link "Abonnements":
      - /url: /admin/abonnements
    - link "Mise en avant":
      - /url: /admin/mise-en-avant
    - paragraph: Engagement
    - link "Parrainage":
      - /url: /admin/referral
    - link "Commissions":
      - /url: /admin/commissions
    - link "Campagnes":
      - /url: /admin/communications
    - link "À la une":
      - /url: /admin/a-la-une
    - paragraph: Système
    - link "Réglages":
      - /url: /admin/finance-settings
    - link "Informations légales":
      - /url: /admin/informations-legales
    - link "Journal d’audit":
      - /url: /admin/audit
    - link "Notifications":
      - /url: /admin/notifications
    - link "Sécurité du compte":
      - /url: /admin/securite
    - link "Retour au site":
      - /url: /
  - link "Elhadji SuperAdmin Super-administrateur":
    - /url: /profile
  - button "Se déconnecter"
  - 'button "Mode d''affichage : passer en mode sombre"'
- banner:
  - link "Rechercher un événement…":
    - /url: /explore
  - button "Notifications, 65 non lues": "65"
  - button "Elhadji SuperAdmin"
- main:
  - heading "Tableau de bord" [level=1]
  - paragraph: Dossiers à traiter et vue d’ensemble de la plateforme.
  - status: Mis à jour à 01:16
  - button "Actualiser"
  - region "À faire maintenant":
    - heading "À faire maintenant" [level=2]
    - list:
      - listitem:
        - paragraph: "Argent qui attend : 2 versements à reprendre, aucune créance"
        - paragraph: 50 400 F CFA attendus par des clients ou des partenaires depuis plus de 30 minutes.
        - link "Voir les versements à reprendre":
          - /url: /admin/finance#versements-a-reprendre
      - listitem:
        - paragraph: 4 événements à valider
        - paragraph: Le plus ancien attend depuis moins d’une heure.
        - link "Examiner les événements":
          - /url: /admin/events?status=EN_ATTENTE
      - listitem:
        - paragraph: 1 salle à valider
        - paragraph: La plus ancienne attend depuis moins d’une heure.
        - link "Examiner les salles":
          - /url: /admin/halls
      - listitem:
        - paragraph: 1 établissement à valider
        - paragraph: Le plus ancien attend depuis moins d’une heure.
        - link "Examiner les établissements":
          - /url: /admin/venues
      - listitem:
        - paragraph: 1 événement suspendu à décider
        - paragraph: "1 à venir : réactivez-le ou annulez-le."
        - link "Voir les événements suspendus":
          - /url: /admin/events?status=SUSPENDU
      - listitem:
        - paragraph: 1 écart de caisse à valider
        - paragraph: "Événement : « Nuit du Sabar — édition d’automne ». Recomptez l’argent avec le contrôleur avant de valider."
        - link "Voir la caisse":
          - /url: /partner/events/42a534ff-f2b7-48e7-99ac-d69eaa10a2c2?tab=caisse
      - listitem:
        - paragraph: 1 envoi en échec aujourd’hui
        - paragraph: SMS, emails ou notifications qui ne sont pas partis.
        - link "Voir les envois en échec":
          - /url: /admin/notifications?status=FAILED
  - region "Indicateurs":
    - heading "Indicateurs" [level=2]
    - group "Période des indicateurs":
      - button "7 jours"
      - button "30 jours"
      - button "Ce mois-ci" [pressed]
    - paragraph: Ce mois-ci — du 1er au 13 décembre 2026. Chaque variation compare à la période précédente comparable (du 1er au 13 novembre 2026).
    - paragraph: Frais encaissés
    - paragraph: 68 158,21 F CFA
    - paragraph: 0 sur la période précédente.
    - paragraph: Billets vendus
    - paragraph: "267"
    - paragraph: 0 sur la période précédente.
    - paragraph: Nouveaux comptes
    - paragraph: "43"
    - paragraph: 0 sur la période précédente.
    - paragraph: Nouveaux partenaires
    - paragraph: "6"
    - paragraph: 0 sur la période précédente.
    - region "Ventes par jour":
      - heading "Ventes par jour" [level=3]
      - paragraph: Billets créés chaque jour de la période (heure de Dakar).
      - 'img "Ventes par jour : 267 billets du 2026-12-01 au 2026-12-13"'
      - text: 2026-12-01 267 billet(s) 2026-12-13
    - region "Activité récente":
      - heading "Activité récente" [level=3]
      - list:
        - listitem:
          - text: Envoi de notification en échec
          - time: dim. 13 déc. 2026 à 00:57
        - listitem:
          - text: Versement au statut incertain
          - time: dim. 13 déc. 2026 à 00:57
        - listitem:
          - text: Versement au statut incertain
          - time: dim. 13 déc. 2026 à 00:57
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
        - listitem:
          - text: Événement soumis à validation
          - time: dim. 13 déc. 2026 à 00:56
  - region "Raccourcis":
    - heading "Raccourcis" [level=2]
    - link "Parrainage et ambassadeurs":
      - /url: /admin/referral
    - link "Journal d’audit":
      - /url: /admin/audit
    - link "Catalogues et services":
      - /url: /admin/services
- alert
```

# Test source

```ts
  1703 |             await expect(page.getByRole('tab', { name: /^salles de fête/i })).toHaveAttribute('aria-selected', 'true');
  1704 |             await expect(page.getByText('Service désactivé', { exact: true })).toBeVisible();
  1705 |             await expect(page.getByText('Ce service est fermé par son interrupteur : il est masqué au public. Les données restent consultables ici.')).toBeVisible();
  1706 |         },
  1707 |     },
  1708 |     {
  1709 |         // Lot 9 bis (7.3, B114) : sous fumee-superadmin, réponse au format du contrat 4.1 ; voir l'en-tête du fichier
  1710 |         id: 'admin-remboursements-a-reprendre', titre: 'Administration — finances : versements à reprendre (Renvoyer, Marquer versé ; réponses imposées)',
  1711 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  1712 |         stubResponses: CASHOUTS_STUBS,
  1713 |         ready: async ({ page }) => {
  1714 |             const { resend } = await cashoutsReady(page);
  1715 |             await revealCenter(resend.first());
  1716 |         },
  1717 |     },
  1718 |     // ── Finition 3a : argent de l'administration (sous fumee-superadmin ; réponses imposées cohérentes) ──
  1719 |     {
  1720 |         id: 'admin-finance-chiffres', titre: 'Administration — finance : période, « Gagné par Event Village », « Dû aux partenaires » (haut de page)',
  1721 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  1722 |         stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
  1723 |         ready: async ({ page }) => { await f3aFiguresReady(page); },
  1724 |     },
  1725 |     {
  1726 |         id: 'admin-finance-retirable', titre: 'Administration — finance : « Retirable par Event Village » et « Créances » (solde lu à 14:32)',
  1727 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  1728 |         stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
  1729 |         ready: async ({ page }) => {
  1730 |             await f3aFiguresReady(page);
  1731 |             await revealCenter(page.getByRole('heading', { name: /^retirable par event village$/i }));
  1732 |         },
  1733 |     },
  1734 |     {
  1735 |         id: 'admin-finance-rien-a-retirer', titre: 'Administration — finance : rien n’est retirable (compte insuffisant, manque affiché)',
  1736 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  1737 |         stubResponses: [f3aSummary(F3A_WITHDRAWABLE_ZERO), F3A_DEBTS, F3A_PAYMENTS],
  1738 |         ready: async ({ page }) => {
  1739 |             await f3aFiguresReady(page);
  1740 |             const text = page.getByText('Rien n’est retirable pour le moment : l’argent du compte est dû aux partenaires et aux clients.').first();
  1741 |             await expect(text).toBeVisible();
  1742 |             await revealCenter(text);
  1743 |         },
  1744 |     },
  1745 |     {
  1746 |         id: 'admin-finance-solde-illisible', titre: 'Administration — finance : solde SamirPay illisible, aucun chiffre retirable',
  1747 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  1748 |         stubResponses: [f3aSummary(F3A_WITHDRAWABLE_UNREADABLE), F3A_DEBTS, F3A_PAYMENTS],
  1749 |         ready: async ({ page }) => {
  1750 |             await f3aFiguresReady(page);
  1751 |             const text = page.getByText('Solde SamirPay illisible pour le moment').first();
  1752 |             await expect(text).toBeVisible();
  1753 |             await revealCenter(text);
  1754 |         },
  1755 |     },
  1756 |     {
  1757 |         id: 'admin-finance-detail-gagne', titre: 'Administration — finance : détail de ce qui a été gagné (chaque ligne et sa date)',
  1758 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  1759 |         stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
  1760 |         ready: async ({ page }) => {
  1761 |             await f3aFiguresReady(page);
  1762 |             const h = page.getByRole('heading', { name: /^détail de ce qui a été gagné$/i });
  1763 |             await expect(h).toBeVisible();
  1764 |             await h.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  1765 |         },
  1766 |     },
  1767 |     {
  1768 |         id: 'admin-finance-calcul-retirable', titre: 'Administration — finance : calcul de ce qui est retirable (solde, dû, réserve de prudence)',
  1769 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  1770 |         stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
  1771 |         ready: async ({ page }) => {
  1772 |             await f3aFiguresReady(page);
  1773 |             const h = page.getByRole('heading', { name: /^calcul de ce qui est retirable$/i });
  1774 |             await expect(h).toBeVisible();
  1775 |             await h.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  1776 |         },
  1777 |     },
  1778 |     {
  1779 |         id: 'admin-finance-creances', titre: 'Administration — finance : créances (qui, pourquoi, depuis, reste dû)',
  1780 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance#creances',
  1781 |         stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
  1782 |         ready: async ({ page }) => {
  1783 |             await f3aFiguresReady(page);
  1784 |             await expect(page.getByText('Sahel Événements').filter({ visible: true }).first()).toBeVisible();
  1785 |             await page.getByRole('heading', { name: /^créances$/i, level: 2 }).last().evaluate((el) => el.scrollIntoView({ block: 'start' }));
  1786 |         },
  1787 |     },
  1788 |     {
  1789 |         id: 'admin-finance-paiements', titre: 'Administration — finance : paiements encaissés (statuts en français, écart signalé, pages)',
  1790 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance',
  1791 |         stubResponses: [f3aSummary(F3A_WITHDRAWABLE), F3A_DEBTS, F3A_PAYMENTS],
  1792 |         ready: async ({ page }) => {
  1793 |             await f3aFiguresReady(page);
  1794 |             await expect(page.getByText('Remboursement en cours').filter({ visible: true }).first()).toBeVisible();
  1795 |             await page.getByRole('heading', { name: /^paiements encaissés$/i }).evaluate((el) => el.scrollIntoView({ block: 'start' }));
  1796 |         },
  1797 |     },
  1798 |     {
  1799 |         id: 'admin-accueil-argent-qui-attend', titre: 'Administration — accueil : « Argent qui attend » en tête (liens directs vers la page Finance)',
  1800 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard',
  1801 |         stubResponses: [F3A_WAITING],
  1802 |         ready: async ({ page }) => {
> 1803 |             await expect(page.getByRole('heading', { name: /^argent qui attend$/i })).toBeVisible();
       |                                                                                       ^ Error: expect(locator).toBeVisible() failed
  1804 |             await expect(page.getByRole('link', { name: /^traiter les versements/i })).toBeVisible();
  1805 |         },
  1806 |     },
  1807 |     // ── Finition 3b : accueil, menu et droits, réglages, création d'un administrateur ──
  1808 |     {
  1809 |         id: 'admin-accueil-a-faire', titre: 'Administration — accueil : « À faire aujourd’hui » en tête (une carte par file, « À jour »)',
  1810 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard',
  1811 |         stubResponses: [F3B_TODO, F3A_WAITING],
  1812 |         ready: async ({ page }) => {
  1813 |             await expect(page.getByRole('heading', { name: /^à faire aujourd[’']hui$/i })).toBeVisible({ timeout: 30_000 });
  1814 |             await expect(page.getByRole('link', { name: /^examiner les événements/i })).toBeVisible();
  1815 |         },
  1816 |     },
  1817 |     {
  1818 |         id: 'admin-accueil-rien-a-faire', titre: 'Administration — accueil : « Rien d’urgent aujourd’hui. »',
  1819 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard', views: ['mobile-clair', 'ordinateur-sombre'],
  1820 |         stubResponses: [F3B_TODO_EMPTY, F3A_WAITING],
  1821 |         ready: async ({ page }) => {
  1822 |             await expect(page.getByText(/^rien d[’']urgent aujourd[’']hui\.$/i)).toBeVisible({ timeout: 30_000 });
  1823 |         },
  1824 |     },
  1825 |     {
  1826 |         id: 'admin-mes-droits', titre: 'Administration — « Mes droits » d’un ADMIN qui ne gère que les événements (menu filtré à l’ordinateur)',
  1827 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/mes-droits',
  1828 |         stubResponses: [F3B_LIMITED_ADMIN_ME, F3B_TODO_LIMITED],
  1829 |         ready: async ({ page }) => {
  1830 |             await expectHeading(page, /^mes droits$/i);
  1831 |             await expect(page.getByRole('heading', { name: /^vous pouvez$/i })).toBeVisible();
  1832 |             await expect(page.getByRole('heading', { name: /^vous ne pouvez pas$/i })).toBeVisible();
  1833 |         },
  1834 |     },
  1835 |     {
  1836 |         id: 'admin-menu-droits-limites', titre: 'Administration — menu d’un ADMIN qui ne gère que les événements (téléphone, tiroir ouvert)',
  1837 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard', views: MOBILE_VIEWS,
  1838 |         stubResponses: [F3B_LIMITED_ADMIN_ME, F3B_TODO_LIMITED],
  1839 |         ready: async ({ page }) => {
  1840 |             await expect(page.getByRole('heading', { name: /^à faire aujourd[’']hui$/i })).toBeVisible({ timeout: 30_000 });
  1841 |         },
  1842 |         actions: async ({ page }) => {
  1843 |             await page.getByRole('button', { name: /^ouvrir le menu$/i }).click();
  1844 |             await expect(page.getByRole('link', { name: /^mes droits$/i }).filter({ visible: true }).first()).toBeVisible();
  1845 |             await expect(page.getByRole('link', { name: /^finance$/i }).filter({ visible: true }), 'Finance masquée sans droit sur l’argent').toHaveCount(0);
  1846 |         },
  1847 |     },
  1848 |     {
  1849 |         id: 'admin-reglages', titre: 'Administration — Réglages de la plateforme : sommaire des thèmes, défaut et alertes',
  1850 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance-settings',
  1851 |         ready: async ({ page }) => {
  1852 |             await expectHeading(page, /^réglages de la plateforme$/i);
  1853 |             await expect(page.getByRole('navigation', { name: /^sommaire des réglages$/i })).toBeVisible({ timeout: 30_000 });
  1854 |         },
  1855 |     },
  1856 |     {
  1857 |         id: 'admin-reglages-borne', titre: 'Administration — Réglages : valeur hors bornes dite sous le champ, avant tout envoi',
  1858 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance-settings',
  1859 |         ready: async ({ page }) => {
  1860 |             await expect(page.getByRole('navigation', { name: /^sommaire des réglages$/i })).toBeVisible({ timeout: 30_000 });
  1861 |         },
  1862 |         actions: async ({ page }) => {
  1863 |             await page.getByRole('button', { name: /^modifier frais de service$/i }).click();
  1864 |             const field = page.getByLabel(/^nouvelle valeur/i).first();
  1865 |             await field.fill('60');
  1866 |             await field.blur();
  1867 |             await expect(page.getByText(/^choisissez entre 0 et 50 %\.$/i)).toBeVisible();
  1868 |         },
  1869 |     },
  1870 |     {
  1871 |         id: 'admin-reglages-confirmation', titre: 'Administration — Réglages : confirmation « Avant → Après » avec le motif (non confirmée)',
  1872 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/finance-settings',
  1873 |         ready: async ({ page }) => {
  1874 |             await expect(page.getByRole('navigation', { name: /^sommaire des réglages$/i })).toBeVisible({ timeout: 30_000 });
  1875 |         },
  1876 |         actions: async ({ page }) => {
  1877 |             await page.getByRole('button', { name: /^modifier frais de service$/i }).click();
  1878 |             await page.getByLabel(/^nouvelle valeur/i).first().fill('6');
  1879 |             await page.getByLabel(/^motif/i).first().fill('Décision du comité du 16 novembre');
  1880 |             await page.getByRole('button', { name: /^vérifier et enregistrer$/i }).click();
  1881 |             const dialog = anyDialog(page, /^confirmer le changement/i);
  1882 |             await expect(dialog).toBeVisible();
  1883 |             await expect(dialog.getByText(/personne n[’']est prévenu/i)).toBeVisible();
  1884 |         },
  1885 |     },
  1886 |     {
  1887 |         // Lot « administrateurs par e-mail » (modification signalée au rapport) : création d'un compte sans choix
  1888 |         // « Administrateur », phrase du chemin permis ; la grille des droits s'ouvre après « Changer le rôle ».
  1889 |         id: 'admin-creation-administrateur', titre: 'Administration — créer un compte : client ou contrôleur ; pour nommer un administrateur, adresse vérifiée puis « Changer le rôle »',
  1890 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/users',
  1891 |         stubResponses: [F3B_USERS_EMPTY],
  1892 |         actions: async ({ page }) => { await f3bOpenCreateAccount(page); },
  1893 |     },
  1894 |     {
  1895 |         id: 'admin-droits-apres-creation', titre: 'Administration — après la nomination d’un administrateur (« Changer le rôle », adresse vérifiée) : ses droits, profil « Validation » choisi (nomination simulée)',
  1896 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/users',
  1897 |         stubResponses: [D1C_USERS, LADMEL_PROMOTE, F3B_NEW_ADMIN_RIGHTS],
  1898 |         ready: async ({ page }) => {
  1899 |             await expectHeading(page, /^comptes et administrateurs$/i);
  1900 |             await expect(page.getByText('Mamadou Kébé', { exact: true })).toBeVisible({ timeout: 30_000 });
  1901 |         },
  1902 |         actions: async ({ page }) => {
  1903 |             const row = page.getByRole('listitem').filter({ hasText: 'Mamadou Kébé' });
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> sombre · fumee-superadmin >> admin-menu-droits-limites — Administration — menu d’un ADMIN qui ne gère que les événements (téléphone, tiroir ouvert)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /^à faire aujourd[’']hui$/i })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: /^à faire aujourd[’']hui$/i }) with timeout 30000ms
  - waiting for getByRole('heading', { name: /^à faire aujourd[’']hui$/i })

```

```yaml
- banner:
  - button "Ouvrir le menu"
  - link "Event Village, accueil":
    - /url: /
  - button "Notifications, 65 non lues": "65"
  - 'button "Mode d''affichage : passer en mode clair"'
  - link "Mon profil (Awa Ndiaye)":
    - /url: /profile
- main:
  - heading "Tableau de bord" [level=1]
  - paragraph: Dossiers à traiter et vue d’ensemble de la plateforme.
  - status: Mise à jour en cours
  - button "Actualiser"
  - region "À faire maintenant":
    - heading "À faire maintenant" [level=2]
    - list:
      - listitem:
        - paragraph: 3 événements à valider
        - paragraph: Le plus ancien attend depuis 28 jours.
        - link "Examiner les événements":
          - /url: /admin/events?status=EN_ATTENTE
    - paragraph:
      - text: Vous ne voyez que ce que vos droits vous permettent de traiter.
      - link "Voir mes droits":
        - /url: /admin/mes-droits
  - region "Indicateurs":
    - heading "Indicateurs" [level=2]
    - group "Période des indicateurs":
      - button "7 jours"
      - button "30 jours"
      - button "Ce mois-ci" [pressed]
    - paragraph: "Action non autorisée : votre compte n’a pas la permission « Consulter les statistiques »."
  - region "Raccourcis":
    - heading "Raccourcis" [level=2]
    - link "Parrainage et ambassadeurs":
      - /url: /admin/referral
    - link "Catalogues et services":
      - /url: /admin/services
- navigation "Navigation rapide":
  - link "Accueil":
    - /url: /admin/dashboard
  - link "Validation":
    - /url: /admin/events
- alert
```

# Test source

```ts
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
  1803 |             await expect(page.getByRole('heading', { name: /^argent qui attend$/i })).toBeVisible();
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
> 1840 |             await expect(page.getByRole('heading', { name: /^à faire aujourd[’']hui$/i })).toBeVisible({ timeout: 30_000 });
       |                                                                                            ^ Error: expect(locator).toBeVisible() failed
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
  1904 |             await row.getByRole('button', { name: /^changer le rôle$/i }).click();
  1905 |             const dialog = anyDialog(page, /^changer le rôle de mamadou kébé \?$/i);
  1906 |             await expect(dialog).toBeVisible();
  1907 |             await dialog.getByRole('radio', { name: /^administrateur/i }).check();
  1908 |             await dialog.getByLabel(/^motif/i).fill('Rejoint l’équipe Event Village');
  1909 |             await dialog.getByRole('button', { name: /^passer en administrateur$/i }).click();
  1910 |             const rights = anyDialog(page, /^droits de mamadou kébé/i);
  1911 |             await expect(rights).toBeVisible({ timeout: 30_000 });
  1912 |             await rights.getByRole('button', { name: /^validation$/i }).click();
  1913 |             await expect(rights.getByRole('checkbox', { name: /^gérer les événements/i })).toBeChecked();
  1914 |             await expect(rights.getByRole('checkbox', { name: /^consulter les événements/i }), 'la lecture suit l’écriture').toBeChecked();
  1915 |         },
  1916 |     },
  1917 |     {
  1918 |         id: 'admin-changer-role', titre: 'Administration — comptes : liste remplie, fenêtre « Changer le rôle » (quatre rôles en cartes, qui est prévenu ; aucune écriture)',
  1919 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/users',
  1920 |         stubResponses: [D1C_USERS],
  1921 |         ready: async ({ page }) => {
  1922 |             await expectHeading(page, /^comptes et administrateurs$/i);
  1923 |             await expect(page.getByText('Ousmane Faye', { exact: true })).toBeVisible({ timeout: 30_000 });
  1924 |         },
  1925 |         actions: async ({ page }) => {
  1926 |             const row = page.getByRole('listitem').filter({ hasText: 'Ousmane Faye' });
  1927 |             await row.getByRole('button', { name: /^changer le rôle$/i }).click();
  1928 |             const dialog = anyDialog(page, /^changer le rôle de ousmane faye \?$/i);
  1929 |             await expect(dialog).toBeVisible();
  1930 |             await expect(dialog.getByRole('radio')).toHaveCount(4);
  1931 |             await expect(dialog.getByRole('radio', { name: /^administrateur/i })).toBeDisabled();
  1932 |             await dialog.getByRole('radio', { name: /^super-administrateur/i }).check();
  1933 |             await expect(dialog.getByText(/chaque super-administrateur reçoit un sms d’alerte/i)).toBeVisible();
  1934 |             await expect(dialog.getByRole('button', { name: /^passer en super-administrateur$/i })).toBeDisabled();
  1935 |             await expect(dialog.getByRole('button', { name: /^garder le rôle actuel$/i })).toBeVisible();
  1936 |         },
  1937 |     },
  1938 |     {
  1939 |         // Lot « administrateurs par e-mail » : comptes sans adresse vérifiée signalés ; promotion impossible (aucune écriture)
  1940 |         id: 'admin-sans-email-verifie', titre: 'Administration — comptes sans adresse e-mail vérifiée : mention, bandeau du nombre, « Changer le rôle » sans promotion possible',
```
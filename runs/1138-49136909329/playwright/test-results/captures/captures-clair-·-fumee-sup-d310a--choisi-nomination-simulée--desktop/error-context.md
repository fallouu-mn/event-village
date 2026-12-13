# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · fumee-superadmin >> admin-droits-apres-creation — Administration — après la nomination d’un administrateur (« Changer le rôle », adresse vérifiée) : ses droits, profil « Validation » choisi (nomination simulée)
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog', { name: /^droits de mamadou kébé/i }).or(getByRole('alertdialog', { name: /^droits de mamadou kébé/i }))
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('dialog', { name: /^droits de mamadou kébé/i }).or(getByRole('alertdialog', { name: /^droits de mamadou kébé/i })) with timeout 30000ms
  - waiting for getByRole('dialog', { name: /^droits de mamadou kébé/i }).or(getByRole('alertdialog', { name: /^droits de mamadou kébé/i }))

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
    - link "Erreurs":
      - /url: /admin/erreurs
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
  - link "Accueil de l’administration":
    - /url: /admin/dashboard
  - heading "Comptes et administrateurs" [level=1]
  - paragraph: Créez un compte, donnez ses permissions à un administrateur, suspendez ou supprimez un compte.
  - button "Actualiser"
  - button "Créer un compte"
  - searchbox "Rechercher un compte"
  - group "Filtrer par rôle":
    - button "Tous" [pressed]
    - button "Super-administrateur"
    - button "Administrateur"
    - button "Partenaire"
    - button "Contrôleur"
    - button "Client"
  - list "Comptes":
    - listitem:
      - paragraph: Ousmane Faye
      - text: "Administrateur Actif Téléphone : +221 77 000 00 41 Email : ousmane.faye@exemple.sn"
      - button "Permissions"
      - button "Changer le rôle"
      - button "Changer le numéro"
      - button "Suspendre"
      - button "Supprimer"
    - listitem:
      - paragraph: Khadija Sarr
      - text: "Contrôleur Suspendu Activation en attente Téléphone : +221 76 000 00 42 Email : Non renseigné"
      - button "Changer le rôle"
      - button "Renvoyer le lien"
      - button "Réactiver"
      - button "Supprimer"
    - listitem:
      - paragraph: Mamadou Kébé
      - text: "Client Actif Ambassadeur Téléphone : +221 78 000 00 43 Email : mamadou.kebe@exemple.sn"
      - button "Changer le rôle"
      - button "Suspendre"
      - button "Supprimer"
- alert
- dialog "Permissions de Mamadou Kébé":
  - heading "Permissions de Mamadou Kébé" [level=2]
  - paragraph: Effet immédiat ; la personne voit ses nouveaux écrans en rechargeant la page. Elle n’est pas prévenue.
  - button "Fermer"
  - paragraph: Partez d’un profil prêt, puis ajustez les cases. Une permission qui modifie amène toujours la permission de voir.
  - group "Profils prêts":
    - button "Validation"
    - button "Support client"
    - button "Finance"
    - button "Lecture seule"
    - button "Aucune permission"
  - group "Événements et partenaires":
    - text: Événements et partenaires
    - checkbox "Consulter les événements Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues."
    - text: Consulter les événements Voir les événements, leur pilotage, leurs équipes, leurs caisses et les catalogues.
    - checkbox "Gérer les événements Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse."
    - text: Gérer les événements Valider, refuser, suspendre, réactiver, clore ou annuler un événement ; valider un écart de caisse.
    - 'checkbox "Consulter les partenaires et leurs contacts Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts."'
    - text: "Consulter les partenaires et leurs contacts Voir les candidatures et les dossiers des partenaires : pièces, NINEA, contacts."
    - checkbox "Valider les partenaires Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu."
    - text: Valider les partenaires Valider, refuser ou réactiver un partenaire. Le partenaire en est prévenu.
    - 'checkbox "Suspendre les partenaires Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, cette permission ne suffit pas à un administrateur."'
    - text: "Suspendre les partenaires Suspendre un partenaire. Attention : seul le super-administrateur peut le faire, cette permission ne suffit pas à un administrateur."
    - checkbox "Valider les salles et les établissements Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue."
    - text: Valider les salles et les établissements Valider, refuser, suspendre ou réactiver une salle de fête ou un établissement de tables. La partenaire en est prévenue.
  - group "Comptes et messages":
    - text: Comptes et messages
    - checkbox "Consulter les comptes Voir la liste des comptes et les chercher."
    - text: Consulter les comptes Voir la liste des comptes et les chercher.
    - checkbox "Gérer les comptes Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur."
    - text: Gérer les comptes Créer, suspendre, réactiver ou supprimer des comptes de clients et de contrôleurs, jamais un administrateur.
    - checkbox "Consulter les envois de messages Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes."
    - text: Consulter les envois de messages Voir les envois de SMS, d’emails et de notifications, et recevoir leurs alertes.
    - checkbox "Relancer les envois de messages Relancer un envoi en échec."
    - text: Relancer les envois de messages Relancer un envoi en échec.
    - checkbox "Gérer les communications Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur)."
    - text: Gérer les communications Préparer et envoyer les campagnes d’Event Village (les réglages restent au super-administrateur).
  - group "Argent":
    - text: Argent
    - 'checkbox "Consulter les paiements Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances."'
    - text: "Consulter les paiements Voir la finance : ce que gagne Event Village, ce qui est dû, les paiements et les créances."
    - 'checkbox "Gérer les remboursements Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé."'
    - text: "Gérer les remboursements Traiter les versements à reprendre : renvoyer, marquer versé ou constater non versé."
    - checkbox "Gérer le parrainage Voir les taux du parrainage."
    - text: Gérer le parrainage Voir les taux du parrainage.
    - 'checkbox "Consulter les statistiques Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes."'
    - text: "Consulter les statistiques Voir les indicateurs de l’accueil : volume, revenu, nombre de comptes."
  - group "Terrain et réglages":
    - text: Terrain et réglages
    - checkbox "Contrôler les entrées et tenir une caisse Contrôler les entrées et tenir une caisse sur un événement."
    - text: Contrôler les entrées et tenir une caisse Contrôler les entrées et tenir une caisse sur un événement.
    - checkbox "Lire les réglages Lire les réglages de la plateforme ; seul le super-administrateur les change."
    - text: Lire les réglages Lire les réglages de la plateforme ; seul le super-administrateur les change.
  - button "Annuler"
  - button "Enregistrer les permissions"
```

# Test source

```ts
  1811 |         stubResponses: [F3B_TODO, F3A_WAITING],
  1812 |         ready: async ({ page }) => {
  1813 |             await expect(page.getByRole('heading', { name: /^à faire maintenant$/i })).toBeVisible({ timeout: 30_000 });
  1814 |             await expect(page.getByRole('link', { name: /^examiner les événements/i })).toBeVisible();
  1815 |         },
  1816 |     },
  1817 |     {
  1818 |         id: 'admin-accueil-rien-a-faire', titre: 'Administration — accueil : « Rien à faire pour le moment. » (lot 13g-1)',
  1819 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard', views: ['mobile-clair', 'ordinateur-sombre'],
  1820 |         stubResponses: [F3B_TODO_EMPTY, F3A_WAITING],
  1821 |         ready: async ({ page }) => {
  1822 |             await expect(page.getByText(/^rien à faire pour le moment\.$/i)).toBeVisible({ timeout: 30_000 });
  1823 |         },
  1824 |     },
  1825 |     {
  1826 |         id: 'admin-mes-droits', titre: 'Administration — « Mes permissions » d’un ADMIN qui ne gère que les événements (menu filtré à l’ordinateur)',
  1827 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/mes-droits',
  1828 |         stubResponses: [F3B_LIMITED_ADMIN_ME, F3B_TODO_LIMITED],
  1829 |         ready: async ({ page }) => {
  1830 |             await expectHeading(page, /^mes permissions$/i); // lot UX-A : permissions (glossaire)
  1831 |             await expect(page.getByRole('heading', { name: /^vous pouvez$/i })).toBeVisible();
  1832 |             await expect(page.getByRole('heading', { name: /^vous ne pouvez pas$/i })).toBeVisible();
  1833 |         },
  1834 |     },
  1835 |     {
  1836 |         id: 'admin-menu-droits-limites', titre: 'Administration — menu d’un ADMIN qui ne gère que les événements (téléphone, tiroir ouvert)',
  1837 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/dashboard', views: MOBILE_VIEWS,
  1838 |         stubResponses: [F3B_LIMITED_ADMIN_ME, F3B_TODO_LIMITED],
  1839 |         ready: async ({ page }) => {
  1840 |             await expect(page.getByRole('heading', { name: /^à faire maintenant$/i })).toBeVisible({ timeout: 30_000 });
  1841 |         },
  1842 |         actions: async ({ page }) => {
  1843 |             await page.getByRole('button', { name: /^ouvrir le menu$/i }).click();
  1844 |             await expect(page.getByRole('link', { name: /^mes permissions$/i }).filter({ visible: true }).first()).toBeVisible();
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
> 1911 |             await expect(rights).toBeVisible({ timeout: 30_000 });
       |                                  ^ Error: expect(locator).toBeVisible() failed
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
  1941 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/users',
  1942 |         stubResponses: [LADMEL_USERS],
  1943 |         ready: async ({ page }) => {
  1944 |             await expectHeading(page, /^comptes et administrateurs$/i);
  1945 |             await expect(page.getByText('Mamadou Kébé', { exact: true })).toBeVisible({ timeout: 30_000 });
  1946 |         },
  1947 |         actions: async ({ page }) => {
  1948 |             await expect(page.getByText(/^1 compte d’administration sans adresse e-mail vérifiée$/i)).toBeVisible();
  1949 |             await expect(page.getByText(/^e-mail non vérifié$/i).filter({ visible: true }).first()).toBeVisible();
  1950 |             const row = page.getByRole('listitem').filter({ hasText: 'Mamadou Kébé' });
  1951 |             await row.getByRole('button', { name: /^changer le rôle$/i }).click();
  1952 |             const dialog = anyDialog(page, /^changer le rôle de mamadou kébé \?$/i);
  1953 |             await expect(dialog).toBeVisible();
  1954 |             // Correctif d'écran (modification signalée au rapport) : le bandeau reste à l'écran (plus de motif qui prend le
  1955 |             // focus), ni motif ni bouton « Passer en … », un seul bouton « Fermer »
  1956 |             await expect(dialog.getByText(/exige une adresse e-mail vérifiée/i)).toBeInViewport();
  1957 |             await expect(dialog.getByRole('radio', { name: /^administrateur/i })).toBeDisabled();
  1958 |             await expect(dialog.getByRole('button', { name: /^passer en/i })).toHaveCount(0);
  1959 |             await expect(dialog.getByLabel(/^motif/i)).toHaveCount(0);
  1960 |             await expect(dialog.getByRole('button', { name: /^fermer$/i }).filter({ hasText: /^fermer$/i }), 'bouton « Fermer » du pied (la croix n’a pas de texte)').toBeVisible();
  1961 |         },
  1962 |     },
  1963 |     // ── Finition 3d : recours et suppléance (sous fumee-superadmin ; réponses imposées, aucune écriture réelle) ──
  1964 |     // Point 5 : la ligne unique de l'argent est capturée par admin-accueil (F3B_TODO : versements et créances).
  1965 |     // Points 2a et 3 : « Changer le numéro » et « Changer le rôle » s'ouvrent sur une ligne de /admin/users. Design 1c : la
  1966 |     // page passe aux jetons (liste remplie capturée par admin-changer-role, plus haut) ; PhoneChangeFlow est capturé par
  1967 |     // admin-numero-apres-secours ; les deux boutons sont aussi prouvés par f3d-ecrans.
  1968 |     // Design 1b (point 3) : « À la une » choisi par le Superadmin (ajouter, ordonner, retirer, dates, motif, journal)
  1969 |     {
  1970 |         id: 'admin-a-la-une', titre: 'Administration — « À la une » de l’accueil (super-administrateur)', role: 'fumee-superadmin', needsIds: false,
  1971 |         path: () => '/admin/a-la-une',
  1972 |         ready: async ({ page }) => {
  1973 |             await expect(page.getByText(/étiquette vue par les visiteurs/i).first()).toBeVisible({ timeout: 30_000 });
  1974 |             await expect(page.locator('[aria-busy="true"]')).toHaveCount(0, { timeout: 30_000 });
  1975 |         },
  1976 |     },
  1977 |     {
  1978 |         id: 'admin-securite', titre: 'Administration — « Sécurité du compte » du super-administrateur : codes de secours restants, son numéro',
  1979 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/securite',
  1980 |         stubResponses: [F3D_BACKUP_STATUS],
  1981 |         ready: async ({ page }) => {
  1982 |             await expectHeading(page, /^sécurité du compte$/i);
  1983 |             await expect(page.getByText(/il vous reste/i)).toBeVisible({ timeout: 30_000 });
  1984 |             await expect(page.getByRole('heading', { name: /^mon numéro de téléphone$/i })).toBeVisible();
  1985 |         },
  1986 |     },
  1987 |     {
  1988 |         id: 'admin-codes-de-secours', titre: 'Administration — codes de secours montrés une seule fois (« Imprimez-les ou notez-les en lieu sûr », création simulée)',
  1989 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/securite',
  1990 |         stubResponses: [F3D_BACKUP_NONE, F3D_BACKUP_CREATED],
  1991 |         ready: async ({ page }) => {
  1992 |             await expect(page.getByRole('button', { name: /^créer mes codes de secours$/i })).toBeVisible({ timeout: 30_000 });
  1993 |         },
  1994 |         actions: async ({ page }) => {
  1995 |             await page.getByRole('button', { name: /^créer mes codes de secours$/i }).click();
  1996 |             await expect(page.getByText(/^imprimez-les ou notez-les en lieu sûr$/i)).toBeVisible();
  1997 |             await expect(page.getByRole('list', { name: /^vos 10 codes de secours$/i }).getByRole('listitem')).toHaveCount(10);
  1998 |         },
  1999 |     },
  2000 |     {
  2001 |         id: 'admin-numero-apres-secours', titre: 'Administration — après un code de secours : son nouveau numéro, code envoyé au nouveau numéro (envoi simulé)',
  2002 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/securite?numero=1',
  2003 |         stubResponses: [F3D_BACKUP_STATUS, F3D_PHONE_START],
  2004 |         ready: async ({ page }) => {
  2005 |             await expect(page.getByText(/^code de secours accepté$/i)).toBeVisible({ timeout: 30_000 });
  2006 |         },
  2007 |         actions: async ({ page }) => {
  2008 |             await page.getByLabel(/^nouveau numéro/i).fill('76 555 44 33');
  2009 |             await page.getByRole('button', { name: /^envoyer le code au nouveau numéro$/i }).click();
  2010 |             await expect(page.getByText(/saisissez les 6 chiffres reçus au 76 555 44 33/i)).toBeVisible();
  2011 |         },
```
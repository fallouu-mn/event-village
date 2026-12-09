# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: captures.spec.ts >> clair · fumee-superadmin >> admin-sans-email-verifie — Administration — comptes sans adresse e-mail vérifiée : mention, bandeau du nombre, « Changer le rôle » sans promotion possible
- Location: e2e/captures.spec.ts:203:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog', { name: /^changer le rôle de mamadou kébé \?$/i }).or(getByRole('alertdialog', { name: /^changer le rôle de mamadou kébé \?$/i })).getByRole('button', { name: /^fermer$/i })
Expected: visible
Error: strict mode violation: getByRole('dialog', { name: /^changer le rôle de mamadou kébé \?$/i }).or(getByRole('alertdialog', { name: /^changer le rôle de mamadou kébé \?$/i })).getByRole('button', { name: /^fermer$/i }) resolved to 2 elements:
    1) <button type="button" aria-label="Fermer" data-modal-close="true" class="inline-flex h-11 w-11 min-h-11 min-w-11 flex-shrink-0 items-center justify-center rounded-xl cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:cursor-not-allowed disabled:opacity-50 bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground-strong -mr-2 -mt-1">…</button> aka getByLabel('Fermer')
    2) <button type="button" class="inline-flex items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-[background-color,border-color,color,filter,transform] duration-fast ease-standard motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-11 px-4 text-sm rounded-xl bg-primary text-primary-foreground hover:bg-pr…>…</button> aka locator('button').filter({ hasText: 'Fermer' })

Call log:
  - Expect "toBeVisible" getByRole('dialog', { name: /^changer le rôle de mamadou kébé \?$/i }).or(getByRole('alertdialog', { name: /^changer le rôle de mamadou kébé \?$/i })).getByRole('button', { name: /^fermer$/i }) with timeout 15000ms
  - waiting for getByRole('dialog', { name: /^changer le rôle de mamadou kébé \?$/i }).or(getByRole('alertdialog', { name: /^changer le rôle de mamadou kébé \?$/i })).getByRole('button', { name: /^fermer$/i })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - complementary [ref=e4]:
      - generic [ref=e5]:
        - link "Event Village, accueil" [ref=e7] [cursor=pointer]:
          - /url: /
          - generic [ref=e8]: Event Village
        - button "Replier la barre latérale" [expanded] [ref=e11] [cursor=pointer]
      - navigation "Navigation principale" [ref=e16]:
        - generic [ref=e17]: Administration
        - link "Tableau de bord" [ref=e22] [cursor=pointer]:
          - /url: /admin/dashboard
        - generic [ref=e29]:
          - paragraph [ref=e30]: Gestion
          - generic [ref=e31]:
            - link "Événements" [ref=e32] [cursor=pointer]:
              - /url: /admin/events
            - link "Comptes" [ref=e36] [cursor=pointer]:
              - /url: /admin/users
            - link "Catalogues et services" [ref=e43] [cursor=pointer]:
              - /url: /admin/services
            - link "Salles à valider" [ref=e49] [cursor=pointer]:
              - /url: /admin/halls
            - link "Produits à vérifier" [ref=e55] [cursor=pointer]:
              - /url: /admin/products
            - link "Commandes" [ref=e60] [cursor=pointer]:
              - /url: /admin/orders
            - link "Signalements" [ref=e65] [cursor=pointer]:
              - /url: /admin/signalements
        - generic [ref=e69]:
          - paragraph [ref=e70]: Finances
          - generic [ref=e71]:
            - link "Finance" [ref=e72] [cursor=pointer]:
              - /url: /admin/finance
            - link "Abonnements" [ref=e76] [cursor=pointer]:
              - /url: /admin/abonnements
            - link "Mise en avant" [ref=e80] [cursor=pointer]:
              - /url: /admin/mise-en-avant
        - generic [ref=e85]:
          - paragraph [ref=e86]: Engagement
          - generic [ref=e87]:
            - link "Parrainage" [ref=e88] [cursor=pointer]:
              - /url: /admin/referral
            - link "Campagnes" [ref=e93] [cursor=pointer]:
              - /url: /admin/communications
            - link "À la une" [ref=e98] [cursor=pointer]:
              - /url: /admin/a-la-une
        - generic [ref=e102]:
          - paragraph [ref=e103]: Système
          - generic [ref=e104]:
            - link "Réglages" [ref=e105] [cursor=pointer]:
              - /url: /admin/finance-settings
            - link "Informations légales" [ref=e110] [cursor=pointer]:
              - /url: /admin/informations-legales
            - link "Journal d’audit" [ref=e116] [cursor=pointer]:
              - /url: /admin/audit
            - link "Notifications" [ref=e121] [cursor=pointer]:
              - /url: /admin/notifications
            - link "Scanner" [ref=e128] [cursor=pointer]:
              - /url: /scan
            - link "Sécurité du compte" [ref=e136] [cursor=pointer]:
              - /url: /admin/securite
        - link "Retour au site" [ref=e142] [cursor=pointer]:
          - /url: /
      - generic [ref=e147]:
        - link "Elhadji SuperAdmin Super-administrateur" [ref=e148] [cursor=pointer]:
          - /url: /profile
          - generic [aria-hidden] [ref=e150]: ES
          - generic [ref=e151]:
            - generic [ref=e152]: Elhadji SuperAdmin
            - generic [ref=e153]: Super-administrateur
        - generic [ref=e154]:
          - button "Se déconnecter" [ref=e155] [cursor=pointer]
          - 'button "Mode d''affichage : passer en mode sombre" [ref=e160] [cursor=pointer]':
            - generic [ref=e161]: "Mode d'affichage :"
            - generic [ref=e162]: passer en mode sombre
    - generic [ref=e168]:
      - banner [ref=e169]:
        - link "Rechercher un événement…" [ref=e171] [cursor=pointer]:
          - /url: /explore
        - generic [ref=e176]:
          - button "Notifications, 65 non lues" [ref=e178] [cursor=pointer]:
            - generic [ref=e182]: "65"
          - button "Elhadji SuperAdmin" [ref=e184] [cursor=pointer]:
            - generic [aria-hidden] [ref=e185]: ES
      - main [ref=e187]:
        - generic [ref=e189]:
          - generic [ref=e190]:
            - link "Accueil de l’administration" [ref=e192] [cursor=pointer]:
              - /url: /admin/dashboard
            - generic [ref=e197]:
              - generic [ref=e198]:
                - heading "Comptes et administrateurs" [level=1] [ref=e199]
                - paragraph [ref=e200]: Créez un compte, donnez ses droits à un administrateur, suspendez ou supprimez un compte.
              - generic [ref=e201]:
                - button "Actualiser" [ref=e202] [cursor=pointer]
                - button "Créer un compte" [ref=e210] [cursor=pointer]
          - status [ref=e216]:
            - generic [ref=e221]:
              - paragraph [ref=e222]: 1 compte d’administration sans adresse e-mail vérifiée
              - generic [ref=e223]: Un compte d’administration ne réinitialise son mot de passe que par le lien envoyé à son adresse e-mail. Demandez au titulaire d’ajouter et de vérifier son adresse depuis son profil (filtre Administrateur ou Super-administrateur, mention « E-mail non vérifié »).
          - generic [ref=e224]:
            - searchbox "Rechercher un compte" [ref=e226]
            - group "Filtrer par rôle" [ref=e227]:
              - button "Tous" [pressed] [ref=e228] [cursor=pointer]:
                - generic [aria-hidden] [ref=e229]: ✓
                - text: Tous
              - button "Super-administrateur" [ref=e230] [cursor=pointer]
              - button "Administrateur" [ref=e231] [cursor=pointer]
              - button "Partenaire" [ref=e232] [cursor=pointer]
              - button "Contrôleur" [ref=e233] [cursor=pointer]
              - button "Client" [ref=e234] [cursor=pointer]
          - list "Comptes" [ref=e235]:
            - listitem [ref=e236]:
              - generic [ref=e237]:
                - generic [ref=e238]:
                  - paragraph [ref=e239]: Ousmane Faye
                  - generic [ref=e240]: Administrateur
                  - generic [ref=e242]: Actif
                  - generic [ref=e244]: E-mail non vérifié
                - generic [ref=e246]:
                  - generic [ref=e247]:
                    - generic [ref=e250]: "Téléphone :"
                    - generic [ref=e251]: +221 77 000 00 41
                  - generic [ref=e252]:
                    - generic [ref=e256]: "Email :"
                    - generic [ref=e257]: ousmane.faye@exemple.sn
              - generic [ref=e258]:
                - button "Permissions" [ref=e259] [cursor=pointer]
                - button "Changer le rôle" [ref=e266] [cursor=pointer]
                - button "Changer le numéro" [ref=e281] [cursor=pointer]
                - button "Suspendre" [ref=e283] [cursor=pointer]
                - button "Supprimer" [ref=e285] [cursor=pointer]
            - listitem [ref=e291]:
              - generic [ref=e292]:
                - generic [ref=e293]:
                  - paragraph [ref=e294]: Mamadou Kébé
                  - generic [ref=e295]: Client
                  - generic [ref=e297]: Actif
                - generic [ref=e299]:
                  - generic [ref=e300]:
                    - generic [ref=e303]: "Téléphone :"
                    - generic [ref=e304]: +221 78 000 00 43
                  - generic [ref=e305]:
                    - generic [ref=e309]: "Email :"
                    - generic [ref=e310]: Non renseigné
              - generic [ref=e311]:
                - button "Changer le rôle" [ref=e312] [cursor=pointer]
                - button "Suspendre" [ref=e327] [cursor=pointer]
                - button "Supprimer" [ref=e329] [cursor=pointer]
  - alert [ref=e335]
  - dialog [ref=e338]:
    - generic [ref=e339]:
      - generic [ref=e354]:
        - heading "Changer le rôle de Mamadou Kébé ?" [level=2] [ref=e355]
        - paragraph [ref=e356]: "Rôle actuel : Client."
      - button "Fermer" [ref=e357] [cursor=pointer]
    - generic [ref=e363]:
      - status [ref=e364]:
        - generic [ref=e369]:
          - paragraph [ref=e370]: Adresse e-mail non vérifiée
          - generic [ref=e371]: "Un compte d’administration exige une adresse e-mail vérifiée (la réinitialisation du mot de passe passe par elle) : le titulaire ajoute son adresse et la vérifie depuis son profil, puis vous recommencez."
      - group "Nouveau rôle" [ref=e373]:
        - generic [ref=e375]:
          - radio "Client Rôle actuel Achète des billets, sans accès professionnel." [disabled] [ref=e376]
          - generic [ref=e377]:
            - generic [ref=e378]:
              - generic [ref=e379]: Client
              - generic [ref=e380]: Rôle actuel
            - generic [ref=e381]: Achète des billets, sans accès professionnel.
        - generic [ref=e382]:
          - 'radio "Contrôleur Scanne les billets des événements où un partenaire l’affecte. Ne se donne pas ici : créez un compte de contrôleur." [disabled] [ref=e383]'
          - generic [ref=e384]:
            - generic [ref=e385]: Contrôleur
            - generic [ref=e387]: "Scanne les billets des événements où un partenaire l’affecte. Ne se donne pas ici : créez un compte de contrôleur."
        - generic [ref=e388]:
          - 'radio "Administrateur Agit selon les droits que vous lui donnez. Adresse e-mail non vérifiée : le titulaire l’ajoute et la vérifie depuis son profil." [disabled] [ref=e389]'
          - generic [ref=e390]:
            - generic [ref=e391]: Administrateur
            - generic [ref=e393]: "Agit selon les droits que vous lui donnez. Adresse e-mail non vérifiée : le titulaire l’ajoute et la vérifie depuis son profil."
        - generic [ref=e394]:
          - radio "Super-administrateur Tous les droits, dont les réglages et la création d’administrateurs. Passez d’abord par administrateur." [disabled] [ref=e395]
          - generic [ref=e396]:
            - generic [ref=e397]: Super-administrateur
            - generic [ref=e399]: Tous les droits, dont les réglages et la création d’administrateurs. Passez d’abord par administrateur.
    - button "Fermer" [active] [ref=e401] [cursor=pointer]
```

# Test source

```ts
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
> 1960 |             await expect(dialog.getByRole('button', { name: /^fermer$/i })).toBeVisible();
       |                                                                             ^ Error: expect(locator).toBeVisible() failed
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
  2012 |     },
  2013 |     {
  2014 |         id: 'admin-telephone-perdu', titre: 'Administration — fenêtre du code administrateur : « J’ai perdu mon téléphone » (mot de passe et code de secours)',
  2015 |         role: 'fumee-superadmin', needsIds: false, path: () => '/admin/mes-droits',
  2016 |         stubResponses: [F3D_STEP_UP_SMS],
  2017 |         ready: async ({ page }) => {
  2018 |             await expect(page.getByRole('button', { name: /^j[’']ai perdu mon téléphone$/i })).toBeVisible({ timeout: 30_000 });
  2019 |         },
  2020 |         actions: async ({ page }) => {
  2021 |             await page.getByRole('button', { name: /^j[’']ai perdu mon téléphone$/i }).click();
  2022 |             await expect(page.getByLabel(/^code de secours/i)).toBeVisible();
  2023 |             await expect(page.getByRole('button', { name: /^utiliser le code de secours$/i })).toBeVisible();
  2024 |         },
  2025 |     },
  2026 |     {
  2027 |         id: 'admin-equipe-organisatrices', titre: 'Administration — page Équipe : choisir l’organisatrice dans une liste avec recherche',
  2028 |         role: 'fumee-superadmin', needsIds: true, path: () => '/partner/team',
  2029 |         ready: async ({ page }) => {
  2030 |             await expect(page.getByRole('heading', { name: /^choisissez l[’']organisatrice$/i })).toBeVisible({ timeout: 30_000 });
  2031 |             await expect(page.getByRole('list', { name: /^organisatrices$/i })).toBeVisible({ timeout: 30_000 });
  2032 |         },
  2033 |     },
  2034 |     {
  2035 |         id: 'admin-especes-rendues', titre: 'Administration — événement annulé : « Marquer rendu » à la place de l’organisatrice, motif (non confirmé)',
  2036 |         role: 'fumee-superadmin', needsIds: true, path: pilotage('annule'),
  2037 |         ready: async ({ page }) => {
  2038 |             const heading = page.getByRole('heading', { name: /^espèces à rembourser par l[’']organisateur/i });
  2039 |             await expect(heading).toBeVisible({ timeout: 30_000 });
  2040 |             await revealCenter(heading);
  2041 |         },
  2042 |         actions: async ({ page }) => {
  2043 |             await page.getByRole('button', { name: /^marquer rendu : espèces de la vente/i }).first().click();
  2044 |             const dialog = anyDialog(page, /^marquer ces espèces rendues/i);
  2045 |             await expect(dialog).toBeVisible();
  2046 |             await expect(dialog.getByLabel(/^motif/i)).toBeVisible();
  2047 |         },
  2048 |     },
  2049 |     {
  2050 |         id: 'admin-ecart-a-valider', titre: 'Administration — Pilotage, Caisse : « Valider l’écart » pour un admin qui gère les événements',
  2051 |         role: 'fumee-superadmin', needsIds: true, path: pilotage('ceSoir'),
  2052 |         stubResponses: [F3D_CASH],
  2053 |         actions: async ({ page }) => {
  2054 |             await openTab(page, /^caisse/i);
  2055 |             const heading = page.getByRole('heading', { name: /^écarts à valider$/i });
  2056 |             await expect(heading).toBeVisible({ timeout: 30_000 });
  2057 |             await expect(page.getByRole('button', { name: /^valider l[’']écart de la caisse de moussa ndiaye$/i })).toBeVisible();
  2058 |             await revealCenter(heading);
  2059 |         },
  2060 |     },
```
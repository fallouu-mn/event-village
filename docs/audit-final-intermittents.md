# Tests intermittents à traiter à l'audit final

Un test est ici quand il devient rouge sans que le code en cause ait changé, et que sa correction est remise à l'audit final. Liste réunie le 17/12/2026 à partir des rapports de lots ; seuls les cas encore ouverts y sont.

| Test | Ce qu'on voit | Runs rouges | Cause | Source |
|---|---|---|---|---|
| `e2e/lot12d.responsive.spec.ts`, ligne 410 : « livreur, administration, fermeture, pause, signalement, allergènes », thème sombre | Page « Catalogues et services » (`/admin/services`) : le lien « Ouvrir les commandes » (`lien-commandes`) existe deux fois au chargement, et Playwright refuse de choisir (`strict mode violation`) | 1245 ; vert aux runs 1242 et 1244, ce dernier avec le même code | **Probable, non prouvée :** la copie envoyée par le serveur et celle du navigateur coexistent un court instant, comme autrefois le champ de recherche d'Explorer (`docs/explorer-recherche-rapport.md`). Le code n'écrit ce lien qu'une fois, et le relevé pris juste après l'échec n'en montre plus qu'un | `docs/badge-en-cours-rapport.md`, § 6 |
| `e2e/captures.spec.ts`, écran `pilotage-apercu` | axe signale une page sans titre (`document-title`) | 1155, 1174, 1184, et avant | Non établie | `docs/design-rapport.md` |
| `e2e/lot12c.responsive.spec.ts` | Connexion refusée, `LOGIN_RATE_LIMITED` (429) | Run rapide du commit `f52358a88` | La limite de connexions par adresse est partagée par tous les tests du run ; ce test est à aligner sur `lot11cc` et `cvcb`, qui se connectent moins souvent | `docs/ux-b-rapport.md` |

**Avant de corriger `lot12d`**, vérifier si un utilisateur peut voir le lien en double. Si oui, c'est la page qu'il faut corriger ; un `.first()` dans le test ne ferait que cacher le défaut.

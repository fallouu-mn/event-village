# Documentation technique — PDF pour l'équipe d'hébergement

`Event-Village-Documentation-Technique-v4.0.pdf` : document de passation (version 4.0, 10/12/2026), A4, 16 chapitres,
établi d'après `main` (commit `a8e4d1e19`) et les documents du dépôt.

## Reconstruire le PDF

```bash
node docs/documentation-technique/construire-pdf.mjs
```

- Aucune construction de l'application, aucune dépendance nouvelle : le script utilise le Chromium de Playwright déjà
  installé (`npx playwright install chromium` si besoin).
- Sources : `style.css` et `sources/*.html`, assemblés dans l'ordre des noms (`00-debut.html` = couverture,
  historique, sigles). Les titres `<h1>` et `<h2>` sont numérotés par le script ; le sommaire et ses numéros de page
  sont calculés en deux passes (destinations nommées du PDF).
- Schémas de séquence : blocs `<pre class="sequence" data-titre="…">` convertis en SVG (syntaxe en tête du script).
- En-tête, pied et numéro de page : boîtes de marge `@page` de `style.css`.

## Règles pour une version suivante

- Aucun secret, aucune valeur de clé, aucune référence de projet Supabase, aucun numéro de téléphone ni e-mail
  personnel : les variables d'environnement sont citées par leur nom seulement.
- Ce que le dépôt ne dit pas s'écrit « à confirmer avec l'équipe Event Village ».
- Ajouter une ligne à l'historique des versions (`sources/00-debut.html`) et changer le numéro de version dans
  `style.css` (pied de page), la couverture et le nom du fichier de sortie (`construire-pdf.mjs`).
- Avant de livrer : rechercher les motifs de secrets dans le texte extrait du PDF et dans les sources.

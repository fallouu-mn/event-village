# Préparation de la production — rapport (lot `_lprod_`)

Base : `origin/main` (`f6f780851`), branche `prod/preparation`, worktree séparé.
Le lot 13g-1 était déjà fusionné dans `main` au départ de ce lot : aucune de ses
pages n'a été retouchée ; seules sa navigation et le catalogue d'avis ont reçu
les entrées indispensables ci-dessous. Migrations nouvelles (non portées au
manifeste, ajout au commit de fusion) : `20270222000001_lprod_erreurs.sql`.

## Erreurs (migration `20270222000001_lprod_erreurs.sql`)
- Tables classées (registre `TABLES_CLASSEES`) : `public.app_error_groups`
  (types regroupés par empreinte : source, nom, message assaini, compteur,
  dates) et `public.app_error_events` (occurrences : groupe, chemin, date).
- `public.app_error_record` (service_role seul) enregistre et alerte :
  erreur nouvelle ou seuil (20, 40…) → `ADMIN_APP_ERROR` (cloche + e-mail) ;
  pic (20 en 10 min) → `ADMIN_APP_ERROR_SPIKE` (SMS seul, un par pic).
- Recopie par ajouts seuls de `public.retention_purge` (inscrite à
  `REDEFINITIONS_ARGENT`) : purge des erreurs de plus de 30 jours, avant
  l'étape des paiements anciens inchangée, dans la tâche `retention` existante.

## Charge — à compléter après le run de mesure.
## CSP — à compléter après le run complet.
## Runs — à compléter.

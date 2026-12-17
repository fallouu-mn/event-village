-- ============================================================================
-- EVENT VILLAGE — LOT « CATÉGORIES » — 03 : VÉRIFICATION (LECTURE SEULE) — À EXÉCUTER APRÈS LES MIGRATIONS
--   20270303000001_lcat_categories.sql et 20270303000002_lcat_evenements.sql
-- ============================================================================
-- Une ligne par point : point | statut (OK / ÉCHEC) | detail. Toutes les lignes doivent dire OK.
-- Une seule instruction SELECT (l'éditeur SQL n'affiche que le dernier résultat). Rien n'est écrit.
-- ============================================================================

WITH
fns AS (
    SELECT p.oid, n.nspname, p.proname, p.prosecdef, COALESCE(array_to_string(p.proconfig, ' '), '') AS config, p.prosrc,
           has_function_privilege('anon', p.oid, 'EXECUTE') AS anon_exec,
           has_function_privilege('authenticated', p.oid, 'EXECUTE') AS auth_exec,
           has_function_privilege('service_role', p.oid, 'EXECUTE') AS service_exec
      FROM pg_proc p
      JOIN pg_namespace n ON n.oid = p.pronamespace
     WHERE n.nspname IN ('public', 'private') AND p.prokind = 'f'
       AND (p.proname LIKE 'event\_categor%' OR p.proname IN ('event_create', 'event_update', 'storage_public_citations'))
),
attendues(name) AS (
    VALUES ('event_categories_admin_list'), ('event_category_create'), ('event_category_update'), ('event_category_set_visible'),
           ('event_categories_reorder'), ('event_category_delete'), ('event_create'), ('event_update'), ('storage_public_citations')
),
origine(id, photo_url) AS (
    VALUES ('CONCERT', '/accueil/categorie-concert.webp'), ('FESTIVAL', '/accueil/categorie-festival.webp'),
           ('FOOD', '/accueil/categorie-food.webp'), ('SALLE', '/accueil/categorie-salle.webp')
),
checks(point, ok, detail) AS (
    SELECT '1. les quatre catégories d''origine sont dans la table',
           NOT EXISTS (SELECT 1 FROM origine o WHERE NOT EXISTS (SELECT 1 FROM public.event_categories c WHERE c.id = o.id)),
           (SELECT string_agg(c.sort_order || '. ' || c.name || CASE WHEN c.is_visible THEN '' ELSE ' (masquée)' END, ' / ' ORDER BY c.sort_order) FROM public.event_categories c)
    UNION ALL
    SELECT '1. elles ont leur photo de l''accueil (juste après la migration, avant tout changement à l''écran)',
           NOT EXISTS (SELECT 1 FROM origine o JOIN public.event_categories c USING (id) WHERE c.photo_url IS DISTINCT FROM o.photo_url),
           (SELECT string_agg(c.id || ' : ' || COALESCE(c.photo_url, 'sans photo'), ' / ' ORDER BY c.sort_order) FROM public.event_categories c JOIN origine o USING (id))
    UNION ALL
    SELECT '1. au moins une catégorie visible',
           EXISTS (SELECT 1 FROM public.event_categories WHERE is_visible),
           (SELECT count(*) FROM public.event_categories WHERE is_visible) || ' visible(s)'
    UNION ALL
    SELECT '2. aucun événement ne cite une catégorie absente',
           NOT EXISTS (SELECT 1 FROM public.events e WHERE e.category IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.event_categories c WHERE c.id = e.category::text)),
           (SELECT COALESCE(string_agg(x.c || ' : ' || x.n, ' / ' ORDER BY x.c), 'aucun événement')
              FROM (SELECT COALESCE(e.category::text, '(sans catégorie)') AS c, count(*) AS n FROM public.events e GROUP BY 1) x)
    UNION ALL
    SELECT '2. events.category est un texte',
           (SELECT format_type(atttypid, atttypmod) = 'text' FROM pg_attribute WHERE attrelid = 'public.events'::regclass AND attname = 'category' AND NOT attisdropped),
           (SELECT format_type(atttypid, atttypmod) FROM pg_attribute WHERE attrelid = 'public.events'::regclass AND attname = 'category' AND NOT attisdropped)
    UNION ALL
    SELECT '2. clé étrangère validée vers event_categories, suppression refusée',
           EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'events_category_fkey' AND conrelid = 'public.events'::regclass
                      AND confrelid = 'public.event_categories'::regclass AND confdeltype = 'r' AND convalidated),
           (SELECT COALESCE(string_agg(pg_get_constraintdef(oid), ' / '), 'absente') FROM pg_constraint WHERE conname = 'events_category_fkey')
    UNION ALL
    SELECT '3. event_categories : RLS activée',
           (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.event_categories'::regclass), 'pg_class.relrowsecurity'
    UNION ALL
    SELECT '3. event_categories : aucune politique',
           NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'event_categories'),
           (SELECT COALESCE(string_agg(policyname, ', '), 'aucune') FROM pg_policies WHERE schemaname = 'public' AND tablename = 'event_categories')
    UNION ALL
    SELECT '3. event_categories : aucun droit pour anon ni authenticated',
           NOT EXISTS (SELECT 1 FROM unnest(ARRAY['anon', 'authenticated']) r, unnest(ARRAY['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE']) d
                        WHERE has_table_privilege(r, 'public.event_categories', d)),
           (SELECT COALESCE(string_agg(r || ' ' || d, ', '), 'aucun') FROM unnest(ARRAY['anon', 'authenticated']) r, unnest(ARRAY['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE']) d
             WHERE has_table_privilege(r, 'public.event_categories', d))
    UNION ALL
    SELECT '3. event_categories : service_role lit, et rien de plus',
           has_table_privilege('service_role', 'public.event_categories', 'SELECT')
           AND NOT EXISTS (SELECT 1 FROM unnest(ARRAY['INSERT', 'UPDATE', 'DELETE', 'TRUNCATE']) d WHERE has_table_privilege('service_role', 'public.event_categories', d)),
           (SELECT string_agg(d, ', ') FROM unnest(ARRAY['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE']) d WHERE has_table_privilege('service_role', 'public.event_categories', d))
    UNION ALL
    SELECT '4. les neuf fonctions du lot existent, une seule fois chacune',
           (SELECT count(*) FROM fns WHERE nspname = 'public') = 9 AND NOT EXISTS (SELECT 1 FROM attendues a WHERE NOT EXISTS (SELECT 1 FROM fns f WHERE f.proname = a.name AND f.nspname = 'public')),
           (SELECT string_agg(proname, ', ' ORDER BY proname) FROM fns WHERE nspname = 'public')
    UNION ALL
    SELECT '4. SECURITY DEFINER et search_path fixé partout',
           NOT EXISTS (SELECT 1 FROM fns WHERE NOT prosecdef OR config NOT LIKE '%search_path=%'),
           (SELECT COALESCE(string_agg(proname, ', '), 'aucune en défaut') FROM fns WHERE NOT prosecdef OR config NOT LIKE '%search_path=%')
    UNION ALL
    SELECT '4. exécutables par service_role seulement',
           NOT EXISTS (SELECT 1 FROM fns WHERE nspname = 'public' AND (anon_exec OR auth_exec OR NOT service_exec)),
           (SELECT COALESCE(string_agg(proname, ', '), 'aucune en défaut') FROM fns WHERE nspname = 'public' AND (anon_exec OR auth_exec OR NOT service_exec))
    UNION ALL
    SELECT '4. aides internes : exécutables par aucun rôle de l''API',
           (SELECT count(*) FROM fns WHERE nspname = 'private') = 4 AND NOT EXISTS (SELECT 1 FROM fns WHERE nspname = 'private' AND (anon_exec OR auth_exec OR service_exec)),
           (SELECT string_agg(proname, ', ' ORDER BY proname) FROM fns WHERE nspname = 'private')
    UNION ALL
    SELECT '5. ' || proname || ' lit la table des catégories', prosrc LIKE '%public.event_categories%', 'corps de public.' || proname
      FROM fns WHERE proname IN ('event_create', 'event_update', 'storage_public_citations')
)
SELECT point, CASE WHEN ok THEN 'OK' ELSE 'ÉCHEC' END AS statut, detail FROM checks ORDER BY point;

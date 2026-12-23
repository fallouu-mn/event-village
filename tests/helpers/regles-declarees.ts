/**
 * Lot B3 — registre des règles RLS redéfinies (lu par tests/audit/lb3-regles-recopiees.test.ts).
 *
 * Règle : à partir de 20270314, une migration qui change, recrée ou retire une règle RLS part de sa DERNIÈRE version. Toute
 * différence s'inscrit ici, avec le texte entier de la règle avant et après : c'est ce texte que relit la contre-vérification.
 * Une règle recréée à l'identique n'a rien à inscrire. Le registre des recopies fait la même chose pour les fonctions.
 *
 *  - fichier : la migration ; regle : « schéma.table / nom » ;
 *  - avant : la dernière version, telle que le test l'affiche (commande, rôles, USING, WITH CHECK ; espaces réduits) ;
 *  - apres : la nouvelle version, ou null si la règle est retirée ;
 *  - raison : au moins quatre mots, et chaque condition retirée nommée (CLAUDE.md § 1 bis) ; rapport : le rapport du lot, qui cite la règle et le fichier.
 *
 * Une entrée qui ne correspond à aucun changement rend le test rouge.
 */
export type RegleDeclaree = { fichier: string; regle: string; avant: string; apres: string | null; raison: string; rapport: string };

export const REGLES_DECLAREES: readonly RegleDeclaree[] = [
    // ── Lot B3 (C1, étape 6) ──
    {
        fichier: '20270314000002_lb3_colonnes.sql',
        regle: 'public.halls / halls_read_public',
        avant: "SELECT TO public USING ((is_active = TRUE AND validation_status = 'VALIDEE' AND public.partner_listed(partner_id)) OR public.is_partner_owner(partner_id))",
        apres: null,
        raison: 'étape 6 : règle retirée tout entière, donc ses deux conditions : salle active, validée et d’un partenaire listé ; ou salle du propriétaire. Sans effet : anon et authenticated n’ont plus aucun droit de lecture sur halls depuis 20261210000001',
        rapport: 'docs/lot-b3-fuites-rapport.md',
    },
];

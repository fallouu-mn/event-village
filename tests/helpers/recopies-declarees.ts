/**
 * Lot 13-0 — registre des recopies déclarées (lu par tests/audit/lot13-0-recopies-generales.test.ts).
 *
 * Règle : à partir de 20261231 (lots 13 et suivants), une migration qui redéfinit une fonction déjà définie part de sa
 * DERNIÈRE définition et garde chacune de ses lignes (commentaires retirés, espaces réduits). Une ligne qui disparaît ou
 * change est inscrite ici, une entrée par ligne, et le lot la signale à son rapport (relu par sa contre-vérification).
 *
 *  - fichier : nom du fichier de migration qui contient la recopie (ex. 20270110000002_l13c1_commissions.sql) ;
 *  - fonction : schéma.nom (ex. public.calculate_referral_commissions) ;
 *  - ligneOrigine : la ligne de la définition précédente, recopiée telle quelle ;
 *  - nouvelleLigne : la ligne qui la remplace (elle doit être dans la recopie), ou null si la ligne est retirée exprès ;
 *    une ligne remplacée par plusieurs lignes : une entrée par nouvelle ligne, avec la même ligneOrigine ;
 *  - raison : obligatoire (non vide) pour les fonctions d'argent ; conseillée pour toutes.
 *
 * Une entrée qui ne correspond à aucune ligne perdue (fichier, fonction ou ligne introuvables) rend le test rouge.
 */
export type RecopieDeclaree = {
    fichier: string;
    fonction: string;
    ligneOrigine: string;
    nouvelleLigne: string | null;
    raison: string;
};

export const RECOPIES_DECLAREES: readonly RecopieDeclaree[] = [
    // Lot 12e-1, correctifs après contre-vérification (T1b, docs/audit-lot12e1.md) : la synthèse financière déduit du net
    // les reprises de remboursements parties en créance ; deux clés ajoutées à la fin de la réponse
    {
        fichier: '20270105000002_l12e1cv_correctifs.sql',
        fonction: 'public.finance_partner_summary',
        ligneOrigine: "'cash_tickets', v_cash_count);",
        nouvelleLigne: "'cash_tickets', v_cash_count,",
        raison: 'la réponse continue avec refunded_debt et debt_by_target (reprises parties en créance, à reprendre sur les prochaines ventes, déduites du net) pour que l’écran Finances reste égal aux statistiques des commandes (T1b, décision du 29/11)',
    },
];

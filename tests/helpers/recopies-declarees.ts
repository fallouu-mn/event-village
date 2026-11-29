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

export const RECOPIES_DECLAREES: readonly RecopieDeclaree[] = [];

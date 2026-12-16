/**
 * Lot « Mes billets rapide » — compilation du JavaScript en arrière-plan (aucun effet sur ce que fait le code).
 *
 * Au démarrage d'une page, Chrome compile une à une, sur le fil principal, les fonctions de React, de Next et de l'écran au
 * moment de leur premier appel : c'est une grande part de la tâche de démarrage (la plus longue de chaque page). Un commentaire
 * en première ligne d'un fichier, « //# allFunctionsCalledOnLoad » (« Explicit JavaScript Compile Hints », Chrome 136 et
 * suivants, donc Chrome Android), lui demande de tout compiler pendant le téléchargement, hors du fil principal. Mesuré sur
 * react-dom + Next seuls, processeur ralenti ×4 : tâche de 455 ms → 315 ms (médianes de 12 chargements). Safari, Firefox et les
 * anciens Chrome ignorent ce commentaire : rien ne change pour eux.
 *
 * Posé seulement sur les morceaux du PREMIER chargement et sur le client Supabase (chargé après l'affichage sur toutes les
 * pages connectées) : pas sur ce qui se charge à la demande (carte, graphiques…), où la plupart des fonctions ne servent pas.
 * Ajouté après la minification (qui retire les commentaires) et avant les cartes de source (décalage d'une ligne suivi).
 */
const NOM = 'EvCompileHintsPlugin';
export const COMPILE_HINT = '//# allFunctionsCalledOnLoad\n';

const SUPABASE = /[\\/]node_modules[\\/]@supabase[\\/]/;

export class CompileHintsPlugin {
    apply(compiler) {
        const { webpack } = compiler;
        compiler.hooks.thisCompilation.tap(NOM, (compilation) => {
            compilation.hooks.processAssets.tap(
                { name: NOM, stage: webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 50 },
                () => {
                    const { chunkGraph } = compilation;
                    const supabase = (chunk) => {
                        for (const m of chunkGraph.getChunkModulesIterable(chunk)) {
                            // `modules` : modules réunis en un seul par webpack (concaténation)
                            if ([m, ...(m.modules ?? [])].some((x) => SUPABASE.test(x.resource ?? ''))) return true;
                        }
                        return false;
                    };
                    for (const chunk of compilation.chunks) {
                        if (!chunk.canBeInitial() && !supabase(chunk)) continue;
                        for (const file of chunk.files) {
                            if (!file.endsWith('.js') || !compilation.getAsset(file)) continue;
                            compilation.updateAsset(file, (source) => (
                                String(source.source()).startsWith(COMPILE_HINT) ? source : new webpack.sources.ConcatSource(COMPILE_HINT, source)
                            ));
                        }
                    }
                },
            );
        });
    }
}

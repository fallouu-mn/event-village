/**
 * Lot « Next 16 » — `.next/app-build-manifest.json` recréé pour la mesure du poids JavaScript (aucun effet sur l'application).
 *
 * Next 15 écrivait ce manifeste (AppBuildManifestPlugin, next/dist/build/webpack/plugins/app-build-manifest-plugin.js) :
 * pour chaque entrée du routeur `app/` (« /layout », « /template », « /page », « /events/[id]/page »…), les fichiers .js et
 * .css de l'entrée `main-app` puis ceux de l'entrée elle-même, sans doublon. Next 16 ne l'écrit plus (constante
 * APP_BUILD_MANIFEST retirée), alors que scripts/js-budget.mjs (budgets, verify), scripts/poids-rapport.mjs (diagnostic)
 * et le job « perf » le lisent.
 *
 * Ce greffon refait EXACTEMENT le calcul de Next 15, avec les fonctions de Next lui-même (getEntrypointFiles,
 * getAppRouteFromEntrypoint, SYSTEM_ENTRYPOINTS, toujours présentes en Next 16) et à la même étape (processAssets,
 * PROCESS_ASSETS_STAGE_ADDITIONS, fichier `app-build-manifest.json` à la racine du dossier de construction). next.config.mjs
 * ne l'ajoute qu'à la construction webpack du navigateur en production. Le fichier n'est pas servi (seul .next/static l'est)
 * et n'est lu par aucune page : la mesure compte donc les mêmes fichiers qu'avant la montée.
 */
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { getEntrypointFiles } = require('next/dist/build/webpack/plugins/build-manifest-plugin');
const getAppRouteFromEntrypoint = require('next/dist/server/get-app-route-from-entrypoint').default;
const { CLIENT_STATIC_FILES_RUNTIME_MAIN_APP, SYSTEM_ENTRYPOINTS } = require('next/dist/shared/lib/constants');

const NOM = 'EvAppBuildManifestPlugin';
export const APP_BUILD_MANIFEST = 'app-build-manifest.json';

export class AppBuildManifestPlugin {
    apply(compiler) {
        const { webpack } = compiler;
        compiler.hooks.make.tap(NOM, (compilation) => {
            compilation.hooks.processAssets.tap(
                { name: NOM, stage: webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONS },
                () => {
                    const manifest = { pages: {} };
                    const mainFiles = new Set(getEntrypointFiles(compilation.entrypoints.get(CLIENT_STATIC_FILES_RUNTIME_MAIN_APP)));
                    for (const entrypoint of compilation.entrypoints.values()) {
                        if (!entrypoint.name) continue;
                        if (SYSTEM_ENTRYPOINTS.has(entrypoint.name)) continue;
                        const pagePath = getAppRouteFromEntrypoint(entrypoint.name);
                        if (!pagePath) continue;
                        manifest.pages[pagePath] = [...new Set([...mainFiles, ...getEntrypointFiles(entrypoint)])];
                    }
                    compilation.emitAsset(APP_BUILD_MANIFEST, new webpack.sources.RawSource(JSON.stringify(manifest, null, 2)));
                },
            );
        });
    }
}

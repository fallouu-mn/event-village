/** Tournage de la vidéo (workflow « Vidéo de présentation » seulement). Une séquence = un test ; les séquences se suivent, une en échec n'arrête pas les autres. */
import path from 'node:path';
import { defineConfig } from '@playwright/test';
import { FR_CONTEXT, FR_LANG_ARG, frBrowserEnv } from '../../e2e/support/devices';
import { APP_URL } from '../../e2e/support/env';

const RACINE = path.resolve(__dirname, '../..');
export default defineConfig({
    testDir: __dirname,
    outputDir: path.join(RACINE, '.video/essais'),
    fullyParallel: false,
    workers: 1,
    retries: 1, // une hésitation de la machine ne doit pas coûter une exécution ; une séquence ratée deux fois reste en échec
    timeout: 9 * 60_000,
    expect: { timeout: 20_000 },
    reporter: [['list']],
    use: {
        baseURL: APP_URL, ...FR_CONTEXT, serviceWorkers: 'block', trace: 'off', video: 'off', screenshot: 'off', actionTimeout: 20_000, navigationTimeout: 45_000,
        launchOptions: {
            args: ['--host-resolver-rules=MAP localhost 127.0.0.1', '--enable-blink-features=LangAttributeAwareFormControlUI', FR_LANG_ARG, '--force-color-profile=srgb', '--font-render-hinting=none'],
            env: frBrowserEnv(),
        },
    },
    projects: [
        { name: 'preparer', testMatch: /preparer\.film\.ts$/ },
        { name: 'film', testMatch: /sequences\.film\.ts$/ },
    ],
});

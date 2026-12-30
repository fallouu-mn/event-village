// Rend la planche de style : une image par <section data-image> de planche.html (1920 × 1080), dans docs/video/planche.
// Usage : node video/planche/rendre.mjs   (Chrome installé sur la machine, playwright-core du dépôt ; aucune application lancée)
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ici = dirname(fileURLToPath(import.meta.url));
const racine = resolve(ici, '../..');
const require = createRequire(join(process.env.EV_NODE_MODULES ?? racine, 'package.json'));
const { chromium } = require('playwright-core');

const navigateur = await chromium.launch({ channel: 'chrome', args: ['--allow-file-access-from-files'] });
try {
    const page = await navigateur.newPage({ viewport: { width: 1920, height: 1080 } });
    page.on('pageerror', (e) => { throw e; });
    await page.goto(pathToFileURL(join(ici, 'planche.html')).href);
    await page.evaluate(() => document.fonts.ready);
    for (const section of await page.locator('section[data-image]').all()) {
        const nom = await section.getAttribute('data-image');
        await section.screenshot({ path: join(racine, 'docs/video/planche', `${nom}.png`) });
        console.log(nom);
    }
} finally {
    await navigateur.close();
}

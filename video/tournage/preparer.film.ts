import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';
import { TEST_PASSWORD } from '../../tests/helpers/fixture-data';
import { lireDonnees, poser, type Cle } from '../donnees/graine';
import { etatDe } from './moteur';

test('données du film', async () => {
    const d = await poser();
    console.log(`[film] données posées : concert ${d.concert}, salle ${d.salle}, restaurant ${d.restaurant}`);
});

// L'accueil est une page préparée d'avance, refaite au plus toutes les 60 s : celle du démarrage ne connaît pas encore les données
test('accueil à jour', async ({ request }) => {
    test.setTimeout(300_000);
    await expect.poll(async () => { const h = await (await request.get('/')).text(); return h.includes('data-ev-slide') && h.includes('Mbalax sous les étoiles'); }, { timeout: 280_000, intervals: [3_000] }).toBe(true);
});

for (const qui of ['cliente', 'organisatrice', 'controleur', 'livreur'] as Cle[]) {
    test(`connexion : ${qui}`, async ({ page, context }) => {
        const c = lireDonnees().comptes[qui];
        await page.goto('/login');
        await page.getByLabel(/e-?mail ou t[ée]l[ée]phone/i).first().fill(c.email);
        await page.getByLabel(/^mot de passe$/i).fill(TEST_PASSWORD);
        await page.getByRole('button', { name: /^se connecter$/i }).click();
        await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 45_000 });
        await expect(page.locator('body')).toBeVisible();
        await context.clearCookies({ name: 'ev-theme' });
        fs.mkdirSync(path.dirname(etatDe(qui)), { recursive: true });
        await context.storageState({ path: etatDe(qui) });
    });
}

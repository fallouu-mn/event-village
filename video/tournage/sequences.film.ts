/**
 * Les séquences du film, dans l'ordre du découpage (docs/video/decoupage.md). Chaque séquence est indépendante autant que possible ;
 * une séquence en échec publie son écran et sa structure (moteur : constat), et le tournage continue.
 */
import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { test, expect, type Browser, type BrowserContext, type Locator, type Page } from '@playwright/test';
import { acceptPaymentTerms, fakeServices, payWithSwipeBar } from '../../e2e/support/parcours';
import { rpcOk, serviceClient } from '../../e2e/support/service';
import { buildTicketPayload, generateTicketCode } from '../../lib/security/totp';
import { lireDonnees, poserLeSoir, sqlLocal, type Cle } from '../donnees/graine';
import { IMAGES, Plateau } from './moteur';

interface Outils { ouvrir: (qui: Cle | null, theme: 'light' | 'dark', o?: { horloge?: boolean; avant?: (c: BrowserContext) => Promise<void> }) => Promise<Plateau> }

function sequence(nom: string, f: (o: Outils) => Promise<void>): void {
    test(nom, async ({ browser }: { browser: Browser }) => {
        const plateaux: Plateau[] = [];
        try {
            await f({ ouvrir: async (qui, theme, o) => { const p = await Plateau.ouvrir(browser, qui, theme, o); plateaux.push(p); return p; } });
        } catch (e) {
            for (const [i, p] of plateaux.entries()) await p.constat(plateaux.length > 1 ? `${nom}-${i + 1}` : nom, e);
            throw e;
        } finally {
            for (const p of plateaux) await p.fermer().catch(() => undefined);
        }
    });
}

const vu = (l: Locator) => (): Promise<boolean> => l.first().isVisible();
const adresse = (page: Page, re: RegExp) => async (): Promise<boolean> => re.test(new URL(page.url()).pathname);
const centrer = (l: Locator): Promise<void> => l.first().evaluate((e) => { e.scrollIntoView({ block: 'center' }); });

/** Paiement prêt (opérateur, numéro du compte, conditions) : hors champ. */
async function preparerPaiement(p: Plateau, portee: Locator, local: string): Promise<void> {
    await p.vivre();
    const wave = portee.getByRole('radio', { name: /^wave/i });
    if (!(await wave.isChecked())) await wave.dispatchEvent('click');
    await expect(wave).toBeChecked();
    const numero = portee.getByLabel(/numéro.*payeur|numéro/i).first();
    if ((await numero.inputValue()).replace(/\D/g, '').slice(-9) !== local) await numero.fill(local);
    await acceptPaymentTerms(portee);
}
/** L'opérateur (faux, local) confirme ; la page l'apprend par sa relecture normale. */
async function confirmer(p: Plateau, etape: string, local: string, message: RegExp): Promise<void> {
    const fait = await fakeServices('/__test/samirpay/complete', { telephone: local });
    if (fait.status !== 200) throw new Error(`[film] confirmation du paiement : ${JSON.stringify(fait)}`);
    const titre = p.page.getByText('Paiement confirmé').first();
    await p.etape(etape, () => p.page.clock.fastForward(3_100), {
        depuis: vu(titre), max: 230, calme: 26, cadres: { titre, etapes: p.page.getByRole('list', { name: 'Étapes du paiement' }), message: p.page.getByText(message) },
    });
}

sequence('billet', async ({ ouvrir }) => {
    const d = lireDonnees(), c = d.comptes.cliente;
    const p = await ouvrir('cliente', 'dark'), { page } = p;
    await p.aller('/');
    await p.parcourir();
    const une = page.locator('article[data-ev-slide]').first();
    await expect(une).toContainText('Mbalax sous les étoiles');
    const bouton = une.locator('.ev-une-bouton');
    await p.photo('accueil.haut', { carte: une, bouton });
    const b = await bouton.boundingBox();
    if (!b || b.y + b.height > 780) await p.defiler('accueil.defile', await bouton.evaluate((e) => e.getBoundingClientRect().bottom + window.scrollY - 700), 600, 0, { cadres: { carte: une, bouton } });
    await p.photo('accueil.repos', { carte: une, bouton, titre: une.locator('.ev-une-lien') });
    await p.appui('accueil.fiche', bouton, { max: 140, jusqua: async () => await adresse(page, /^\/events\//)() && await page.getByRole('heading', { level: 1 }).first().isVisible() });

    await p.prete();
    if (!new URL(page.url()).pathname.includes(d.concert)) await p.aller(`/events/${d.concert}`);
    await p.parcourir();
    const achat = page.getByRole('region', { name: 'Achat des billets' });
    const choisir = achat.getByRole('button', { name: /choisir mes billets/i });
    await p.photo('fiche.haut', { titre: page.getByRole('heading', { level: 1 }), date: page.getByText(/26 juin 2027/).first(), lieu: page.getByText('Esplanade des Filaos').first(), barre: achat, choisir });
    await p.appui('fiche.choisir', choisir, { max: 140, calme: 14 });
    await p.prete();
    const plus = page.getByRole('button', { name: /ajouter un billet standard/i });
    await p.photo('billets.repos', { plus, barre: achat });
    await p.appui('billets.un', plus, { cadres: { barre: achat }, jusqua: vu(page.getByRole('button', { name: /^acheter.*\(1\)|^acheter 1 billet/i })) });
    await p.vivre(); await p.prete(700);
    await p.appui('billets.deux', plus, { cadres: { barre: achat }, jusqua: vu(page.getByRole('button', { name: /^acheter.*\(2\)|^acheter 2 billets/i })) });
    await p.vivre(); await p.prete(900);
    const acheter = page.getByRole('button', { name: /^acheter/i }).last();
    await p.photo('billets.total', { plus, barre: achat, acheter });
    const fenetre = page.getByRole('dialog').first();
    await p.appui('billets.acheter', acheter, { max: 120, calme: 14, jusqua: vu(fenetre.getByRole('radio', { name: /^wave/i }).locator('xpath=..')) });
    await p.prete();
    const wave = fenetre.getByRole('radio', { name: /^wave/i }), om = fenetre.getByRole('radio', { name: /orange money/i });
    const boites = { wave: wave.locator('xpath=..'), om: om.locator('xpath=..') };
    await p.photo('paiement.repos', boites);
    await p.etape('paiement.om', () => om.dispatchEvent('click'), { cadres: boites });
    await p.etape('paiement.wave', () => wave.dispatchEvent('click'), { cadres: boites });
    await preparerPaiement(p, fenetre, c.local);
    const geste = await p.glisserPourPayer('barre.billet', fenetre);
    await geste.lacher();
    await p.vivre();
    await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 45_000 });
    await page.getByText(/validez le paiement/i).first().waitFor();
    await p.prete(400);
    await p.etape('validation.attente', async () => undefined, { compte: 150, cadres: { etapes: page.getByRole('list', { name: 'Étapes du paiement' }) } });
    await confirmer(p, 'validation.confirmee', c.local, /c’est réservé/i);
});

sequence('mes-billets', async ({ ouvrir }) => {
    const p = await ouvrir('cliente', 'dark'), { page } = p;
    await p.aller('/tickets');
    const qr = page.getByRole('button', { name: /agrandir le qr code/i }).first();
    await qr.waitFor({ timeout: 45_000 });
    await p.photo('billets.haut', { qr });
    await centrer(qr);
    await p.prete();
    await p.photo('billets.liste', { qr, billet: page.locator('article[aria-label^="Billet pour"]').first() });
    await p.appui('billets.qr', qr, { max: 80, cadres: { code: page.getByRole('button', { name: /fermer le qr en grand/i }) } });
    // Le code change tout seul : en temps réel, une image par seconde affichée, puis le nouveau code
    const r = await ouvrir('cliente', 'dark', { horloge: false });
    await r.aller('/tickets');
    const q2 = r.page.getByRole('button', { name: /agrandir le qr code/i }).first();
    await q2.waitFor({ timeout: 45_000 });
    await q2.click();
    const grand = r.page.getByRole('dialog'), compte = grand.getByText(/nouveau code dans \d+ s/i), dessin = grand.locator('svg').first();
    await compte.waitFor();
    await r.prete(600);
    const secondes = async (): Promise<number> => Number(/dans (\d+) s/i.exec(await compte.innerText())?.[1] ?? -1);
    const attendre = async (n: (s: number) => boolean): Promise<number> => { for (let i = 0; i < 1_200; i++) { const s = await secondes(); if (n(s)) return s; await new Promise((x) => setTimeout(x, 40)); } throw new Error('[film] décompte du code immobile'); };
    await attendre((s) => s === 5 || s === 4);
    const cadres = { code: grand.getByRole('button', { name: /fermer le qr en grand/i }), compte };
    const avant = await dessin.innerHTML();
    for (const n of [4, 3, 2, 1]) { await attendre((s) => s <= n || s > 10); await r.photo(`qr.${n}`, cadres); }
    await expect.poll(async () => (await dessin.innerHTML()) !== avant, { timeout: 15_000 }).toBe(true);
    await r.photo('qr.neuf', cadres);
    await attendre((s) => s > 3);
    await new Promise((x) => setTimeout(x, 1_050));
    await r.photo('qr.neuf2', cadres);
});

sequence('salles', async ({ ouvrir }) => {
    const d = lireDonnees();
    const p = await ouvrir('cliente', 'light'), { page } = p;
    await p.aller('/halls?date=2027-07-10');
    await p.parcourir();
    const carte = page.locator(`a[href^="/halls/${d.salle}"]`).first();
    await carte.waitFor();
    await p.photo('salles.haut', { carte });
    await p.defiler('salles.defile', carte, 900, 150, { cadres: { carte } });
    await p.photo('salles.carte', { carte });
});

sequence('salle', async ({ ouvrir }) => {
    const d = lireDonnees();
    const p = await ouvrir('cliente', 'light'), { page } = p;
    await p.aller(`/halls/${d.salle}`);
    await p.parcourir();
    const suivante = page.getByRole('button', { name: 'Photo suivante' });
    for (let i = 0; i < 3; i++) { await suivante.click(); await p.prete(500); }
    const galerie = page.getByRole('region', { name: /photos de la salle/i }).or(page.locator('[aria-roledescription="galerie"]')).first();
    await p.photo('salle.haut', { galerie, titre: page.getByRole('heading', { level: 1 }), suivante });
    await p.appui('salle.photo2', suivante, { cadres: { galerie }, calme: 16 });
    await p.appui('salle.photo3', suivante, { cadres: { galerie }, calme: 16 });
    const invites = page.getByText(/jusqu.à 350 invités/i).first(), prix = page.getByText(/450\s000\sF\sCFA/).first();
    await p.defiler('salle.infos', invites, 700, 330, { cadres: { invites, prix } });

});

sequence('reservation', async ({ ouvrir }) => {
    const d = lireDonnees(), c = d.comptes.cliente;
    const p = await ouvrir('cliente', 'light'), { page } = p;
    await p.aller(`/halls/${d.salle}`);
    await p.parcourir();
    // Calendrier : juillet 2027, hors champ
    const juillet = page.getByRole('heading', { name: /juillet 2027/i });
    for (let i = 0; i < 12 && !(await juillet.isVisible()); i++) { await page.getByRole('button', { name: 'Mois suivant' }).click(); await new Promise((r) => setTimeout(r, 350)); }
    await juillet.waitFor();
    const bande = page.getByRole('list', { name: /jours de juillet 2027/i }), jour = bande.getByRole('button', { name: /samedi 10 juillet 2027/i });
    await jour.waitFor();
    await jour.evaluate((e) => { const l = e.closest('ul') as HTMLElement; l.scrollLeft = (e.closest('li') as HTMLElement).offsetLeft - l.clientWidth / 2 + 28; });
    const barre = page.getByRole('region', { name: 'Réservation de la salle' });
    await p.defiler('salle.calendrier', juillet, 800, 260, { cadres: { jour, bande, mois: juillet } });
    await p.appui('salle.jour', jour, { cadres: { bande, mois: juillet, barre }, max: 120, calme: 16, jusqua: vu(page.getByText(/189\s000|180\s000|472\s500/).first()) });
    await p.vivre();
    const lu = page.getByRole('checkbox', { name: /j.ai lu les conditions d.annulation/i });
    await lu.waitFor();
    await lu.check();
    const reserver = page.getByRole('button', { name: /^réserver et payer/i }).filter({ visible: true }).last();
    await expect(reserver).toBeEnabled();
    await centrer(page.getByText('Acompte').filter({ visible: true }).first()).catch(() => undefined);
    await p.prete();
    await p.photo('salle.acompte', { reserver, barre });
    const fenetre = page.getByRole('dialog').first();
    await p.appui('salle.reserver', reserver, { max: 160, calme: 16, jusqua: vu(fenetre.getByRole('radio', { name: /^wave/i }).locator('xpath=..')) });
    await preparerPaiement(p, fenetre, c.local);
    const geste = await p.glisserPourPayer('barre.salle', fenetre);
    await geste.lacher();
    await p.vivre();
    await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 45_000 });
    await page.getByText(/validez le paiement/i).first().waitFor();
    await p.prete(400);
    await confirmer(p, 'salle.confirmee', c.local, /votre salle est réservée/i);
    // La fiche de réservation, confirmée
    const { data } = await serviceClient().from('hall_reservations').select('id').eq('client_id', c.id).eq('hall_id', d.salle).order('created_at', { ascending: false }).limit(1);
    if (data?.[0]) {
        await p.aller(`/halls/reservations/${data[0].id}`);
        await p.photo('salle.reservation', { titre: page.getByRole('heading', { level: 1 }) });
    }
});

sequence('plats', async ({ ouvrir }) => {
    const p = await ouvrir('cliente', 'light'), { page } = p;
    await p.aller('/tables?plats=1');
    await p.parcourir();
    const rangee = page.locator('#tables-plats'), cartes = rangee.locator('li');
    await rangee.waitFor();
    await expect(cartes).toHaveCount(3);
    const voir = (n: string): Locator => cartes.filter({ hasText: n }).first();
    const cadres = { thieb: voir('Thiéboudienne'), yassa: voir('Yassa'), dibi: voir('Dibi'), rangee };
    await p.photo('plats.haut', cadres);
    await p.defiler('plats.defile', rangee, 600, 230, { cadres });
    await p.photo('plats.repos', cadres);
    for (const i of [1, 2]) {
        await p.etape(`plats.${i + 1}`, () => rangee.evaluate((e, k) => {
            const li = e.querySelectorAll('li')[k] as HTMLElement;
            const x = Math.min(e.scrollWidth - e.clientWidth, li.offsetLeft - (e.querySelector('li') as HTMLElement).offsetLeft - (k ? 40 : 0));
            (window as unknown as { __glisser: (c: Element, a: string, v: number, ms: number) => void }).__glisser(e, 'x', x, 420);
        }, i), { cadres });
    }

});

sequence('repas', async ({ ouvrir }) => {
    const d = lireDonnees(), c = d.comptes.cliente;
    const p = await ouvrir('cliente', 'light'), { page } = p;
    await p.aller(`/restaurants/${d.restaurant}/menu`);
    await p.parcourir();
    const yassa = page.getByRole('button', { name: /voir yassa poulet|plat du jour : yassa poulet/i }).filter({ visible: true }).first();
    await yassa.waitFor();
    await centrer(yassa);
    await p.prete();
    await p.photo('menu.repos', { yassa });
    const ajouter = page.getByRole('button', { name: /ajouter 1 yassa poulet/i });
    await p.appui('menu.plat', yassa, { max: 100, calme: 14, jusqua: vu(ajouter) });
    await p.prete(600);
    await p.photo('menu.feuille', { ajouter });
    const panier = page.getByRole('button', { name: /voir le panier/i });
    await p.appui('menu.ajouter', ajouter, { max: 120, calme: 16, jusqua: vu(panier) });
    await p.prete(400);
    const livraison = page.getByRole('radio', { name: /livraison/i }).filter({ visible: true }).first();
    await p.appui('menu.panier', panier, { max: 100, calme: 14, jusqua: vu(page.getByText('Votre panier').filter({ visible: true })) });
    await p.prete(400);
    await p.vivre();
    const retrait = page.getByRole('radio', { name: /retrait|emporter/i }).filter({ visible: true }).first();
    if (await livraison.isChecked() && await retrait.count()) await retrait.click();
    await livraison.scrollIntoViewIfNeeded();
    await p.prete(400);
    await p.appui('panier.livraison', livraison, { max: 80, calme: 14 });
    await p.vivre();
    await page.getByRole('button', { name: /^finaliser/i }).filter({ visible: true }).first().click();
    const zone = page.getByLabel(/zone de livraison/i).filter({ visible: true });
    await zone.selectOption(d.zone);
    await page.getByLabel(/adresse de livraison/i).filter({ visible: true }).fill('Cité Mamelles, immeuble bleu');
    const tel = page.getByLabel(/numéro à appeler/i).filter({ visible: true });
    if (!(await tel.inputValue())) await tel.fill(c.local);
    const conditions = page.locator('[data-panier-etape="conditions"]').filter({ visible: true }).first();
    await acceptPaymentTerms(conditions); // sans elles, « Commander » y ramène au lieu d'envoyer
    const commander = page.getByRole('button', { name: /^commander/i }).filter({ visible: true }).last();
    await expect(commander).toBeEnabled({ timeout: 20_000 });
    await p.prete(700);
    await p.photo('panier.commander', { commander });
    await p.vivre();
    await commander.click();
    await page.waitForURL(/\/orders\/[0-9a-f-]{36}/, { timeout: 45_000 });
    const volet = page.getByTestId('paiement-commande');
    await volet.waitFor();
    await p.prete();
    await p.photo('commande.payer', { volet });
    await preparerPaiement(p, volet, c.local);
    await centrer(volet.getByTestId('glisser-payer'));
    const geste = await p.glisserPourPayer('barre.commande', volet);
    await geste.lacher();
    await p.vivre();
    await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 45_000 });
    await page.getByText(/validez le paiement/i).first().waitFor();
    await p.prete(400);
    await confirmer(p, 'commande.confirmee', c.local, /commande confirmée/i);
});

sequence('suivi', async ({ ouvrir }) => {
    const d = lireDonnees(), { cliente: c, restauratrice: r, livreur: l } = d.comptes;
    const cree = await rpcOk('order_create', {
        client_id: c.id, venue_id: d.restaurant, payment: 'INTEGRAL', mode: 'LIVRAISON', zone_id: d.zone, address: 'Cité Mamelles, immeuble bleu', phone: c.local,
        items: [{ product_id: d.plats.yassa, quantity: 1, option_ids: [] }],
    });
    const id = String(cree.order_id), x = `${Date.now()}-${randomUUID().slice(0, 8)}`;
    const paie = await rpcOk('order_payment_create', { client_id: c.id, order_id: id, operator: 'WAVE', payer_phone: c.local, transaction_id: `TX-EV-${x}`, external_order_id: `ORD-EV-${x}` });
    const { error } = await serviceClient().rpc('order_payment_confirm', { p_payment_id: paie.payment_id, p_source: 'FILM' });
    if (error) throw new Error(`[film] paiement de la commande : ${error.message}`);
    // Un repas de midi : heures du jour écrites dans la base jetable, à trois minutes d'intervalle
    const jour = new Date().toISOString().slice(0, 10);
    const heures: Record<string, string> = { received_at: '12:04', accepted_at: '12:06', preparing_at: '12:09', ready_at: '12:24', en_route_at: '12:27', estimated_at: '12:40', handed_over_at: '12:38' };
    const midi = async (...cols: string[]): Promise<void> => {
        for (const k of [...cols, ...(cols.includes('handed_over_at') ? [] : ['estimated_at'])]) {
            await sqlLocal(`UPDATE public.orders SET ${k} = $2::timestamptz WHERE id = $1`, [id, `${jour}T${heures[k]}:00Z`]).catch((e: unknown) => console.warn(`[film] heure ${k} : ${e instanceof Error ? e.message : String(e)}`));
        }
    };
    await midi('received_at');
    const p = await ouvrir('cliente', 'light'), { page } = p;
    await p.aller(`/orders/${id}`);
    const frise = page.getByTestId('frise-commande'), marche = (k: string): Locator => frise.locator(`[data-etape="${k}"]`);
    await frise.waitFor();
    await page.evaluate(() => window.scrollTo(0, 0));
    await p.prete();
    const cadres = Object.fromEntries(['RECUE', 'ACCEPTEE', 'EN_PREPARATION', 'PRETE', 'EN_ROUTE', 'REMISE'].map((k) => [k, marche(k)]));
    await centrer(marche('PRETE'));
    await p.prete(400);
    await p.photo('suivi.RECUE', { ...cadres, frise });
    await p.ancrer('[data-testid="frise-commande"]');
    const relire = (): Promise<unknown> => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    const passer = async (cle: string, col: string, f: () => Promise<unknown>): Promise<void> => {
        await f();
        await midi(col);
        await p.etape(`suivi.${cle}`, relire, { cadres: { ...cadres, frise }, calme: 16, jusqua: async () => (await marche(cle).getAttribute('data-franchie')) === 'oui' });
    };
    const agir = (action: Record<string, unknown>) => (): Promise<unknown> => rpcOk('order_partner_action', { order_id: id, actor_id: r.id, ...action });
    await passer('ACCEPTEE', 'accepted_at', agir({ action: 'ACCEPTER' }));
    await passer('EN_PREPARATION', 'preparing_at', agir({ action: 'PREPARER' }));
    await passer('PRETE', 'ready_at', agir({ action: 'PRETE' }));
    await agir({ action: 'CONFIER', courier_id: l.id })();
    let code = '';
    await passer('EN_ROUTE', 'en_route_at', async () => { code = String((await rpcOk('order_courier_action', { order_id: id, actor_id: l.id, action: 'EN_ROUTE', minutes: 12 })).handover_code ?? ''); });
    if (!/^\d{4}$/.test(code)) throw new Error('[film] code de remise absent');
    await p.ancrer(null);
    await p.prete();
    await centrer(marche('EN_ROUTE'));
    await p.prete(400);
    await p.photo('suivi.route', { ...cadres, frise });
    const cases = page.getByTestId('case-code').first();
    await cases.waitFor();
    await centrer(page.getByRole('heading', { name: 'Votre code de remise' }));
    await p.prete();
    await p.photo('suivi.code', { titre: page.getByRole('heading', { name: 'Votre code de remise' }), case1: page.getByTestId('case-code').nth(0), case4: page.getByTestId('case-code').nth(3) });

    // Le livreur saisit le code
    const v = await ouvrir('livreur', 'light');
    await v.aller(`/courier/orders/${id}`);
    const saisie = v.page.getByRole('group', { name: 'Code de remise à 4 chiffres' });
    await saisie.waitFor();
    await centrer(saisie);
    await v.prete();
    const remettre = v.page.getByRole('button', { name: /remettre la commande/i });
    await v.photo('livreur.repos', { saisie, remettre });
    await v.vivre();
    await saisie.getByRole('textbox').first().focus();
    const taper = (n: number) => (): Promise<void> => v.page.keyboard.type(code[n]);
    await v.etape('livreur.code', async () => undefined, { cadres: { saisie, remettre }, puis: { 4: taper(0), 16: taper(1), 28: taper(2), 40: taper(3) }, pauses: true, max: 70 });
    await v.appui('livreur.remettre', remettre, { max: 120, calme: 16, jusqua: vu(v.page.getByRole('heading', { name: 'Commande remise' })), cadres: { titre: v.page.getByRole('heading', { name: 'Commande remise' }) } });
    await p.vivre();
    await centrer(marche('EN_ROUTE'));
    await p.prete(400);
    await midi('handed_over_at');
    await p.etape('suivi.REMISE', relire, { cadres: { ...cadres, frise }, calme: 16, jusqua: async () => (await marche('REMISE').getAttribute('data-franchie')) === 'oui' });
    await p.vivre();
    await p.aller(`/orders/${id}`); // relue : l'heure de midi, écrite juste après la remise
    await frise.waitFor();
    await expect(marche('REMISE')).toContainText('12:38');
    await centrer(marche('EN_ROUTE'));
    await p.prete();
    await p.photo('suivi.livree', { ...cadres, frise });
});

sequence('creation', async ({ ouvrir }) => {
    const p = await ouvrir('organisatrice', 'dark'), { page } = p;
    await p.aller('/partner/events/new');
    const titre = page.getByLabel(/^titre/i);
    await titre.waitFor();
    await centrer(titre);
    await p.prete();
    await titre.focus();
    const texte = 'Mbalax sous les étoiles', frappes: Record<number, () => Promise<void>> = {};
    [...texte].forEach((lettre, i) => { frappes[3 + i * 3] = () => page.keyboard.insertText(lettre); });
    await p.etape('creer.titre', async () => undefined, { puis: frappes, pauses: true, max: 3 + texte.length * 3 + 16, cadres: { titre } });
    await p.vivre();
    const radio = page.getByRole('radio', { name: /concerts/i }).or(page.getByRole('button', { name: /^concerts/i })).first();
    await radio.click().catch((e: unknown) => console.warn(`[film] catégorie : ${String(e).split('\n')[0]}`));
    const affiche = page.getByLabel(/affiche/i).first(), cadreAffiche = page.locator('img[src*="blob:"], img[src*="public-images"]').first();
    await centrer(page.getByText(/affiche de l.événement/i));
    await p.prete(500);
    await p.photo('creer.sansaffiche', {});
    await p.etape('creer.affiche', () => affiche.setInputFiles(path.resolve('video/donnees/photos/mbalax.webp')), { max: 160, calme: 30, jusqua: vu(cadreAffiche), cadres: { affiche: cadreAffiche } });
    await p.prete();
    await centrer(cadreAffiche).catch(() => undefined);
    await p.prete(400);
    await p.photo('creer.fini', { affiche: cadreAffiche });

});

sequence('une', async ({ ouvrir }) => {
    const d = lireDonnees(), c = d.comptes.organisatrice;
    const p = await ouvrir('organisatrice', 'dark'), { page } = p;
    // Mise à la une : la mise en avant offerte (décor de l'accueil) est retirée, l'organisatrice en achète une vraie
    await sqlLocal(`DELETE FROM public.promotion_orders WHERE event_id = $1`, [d.concert]);
    await p.aller(`/partner/mise-en-avant/${d.concert}`);
    const durees = page.getByRole('radiogroup').getByRole('radio');
    await durees.first().waitFor();
    await p.prete();
    const recap = page.getByRole('region', { name: 'Récapitulatif' }), payer = recap.getByRole('button', { name: 'Payer' });
    const choisie = await durees.evaluateAll((l) => l.findIndex((e) => e.getAttribute('aria-checked') === 'true'));
    const autre = durees.nth(choisie === 0 ? 1 : 0);
    await autre.click();
    await p.prete(500);
    await p.photo('une.haut', { duree: durees.nth(Math.max(0, choisie)), recap, payer });
    await p.appui('une.duree', durees.nth(Math.max(0, choisie)), { cadres: { recap, payer }, calme: 14 });
    const fenetre = page.getByRole('dialog').first();
    await p.appui('une.payer', payer, { max: 120, calme: 14, jusqua: vu(fenetre.getByRole('radio', { name: /^wave/i }).locator('xpath=..')) });
    await preparerPaiement(p, fenetre, c.local);
    await payWithSwipeBar(fenetre);
    await page.waitForURL(/\/paiement\/[0-9a-f-]{36}/, { timeout: 45_000 });
    await page.getByText(/validez le paiement/i).first().waitFor();
    const paiement = /paiement\/([0-9a-f-]{36})/.exec(page.url())?.[1];
    await p.prete(400);
    await confirmer(p, 'une.confirmee', c.local, /votre sortie est à la une/i);
    await p.aller(`/partner/mise-en-avant/${d.concert}?payee=${paiement}`);
    const merci = page.getByRole('heading', { name: /votre sortie est à la une/i });
    await merci.waitFor();
    await p.photo('une.merci', { merci, apercu: page.getByLabel(/aperçu de votre sortie/i) });
});

/** Caméra du contrôleur : ce qu'elle voit est le vrai écran de la cliente, tenu à la main (image dessinée dans le flux). */
function cameraDuFilm(): void {
    const appareils = navigator.mediaDevices;
    if (!appareils) return;
    const toile = document.createElement('canvas');
    toile.width = 1080; toile.height = 1350;
    const c = toile.getContext('2d')!;
    let image: HTMLImageElement | null = null, contenu: string | null = null, approche = 0;
    const peindre = (): void => {
        const g = c.createRadialGradient(540, 560, 80, 540, 680, 900);
        g.addColorStop(0, '#4a3a2e'); g.addColorStop(1, '#17110d');
        c.fillStyle = g; c.fillRect(0, 0, 1080, 1350);
        if (!image) return;
        const l = 700, h = l * image.height / image.width, y = 675 - h * 0.47 + (1 - approche) * 1100;
        c.save();
        c.translate(540, y + h / 2); c.rotate(-0.035);
        c.fillStyle = '#050505';
        c.beginPath(); c.roundRect(-l / 2 - 22, -h / 2 - 22, l + 44, h + 44, 96); c.fill();
        c.beginPath(); c.roundRect(-l / 2, -h / 2, l, h, 78); c.clip();
        c.drawImage(image, -l / 2, -h / 2, l, h);
        c.restore();
    };
    peindre();
    window.setInterval(peindre, 16);
    const camera = { deviceId: 'film', groupId: 'film', kind: 'videoinput', label: 'Caméra', toJSON: () => ({ deviceId: 'film' }) } as unknown as MediaDeviceInfo;
    appareils.getUserMedia = async () => toile.captureStream(60);
    appareils.enumerateDevices = async () => [camera];
    const w = window as unknown as Record<string, unknown>;
    w.__camera = {
        montrer: (url: string) => new Promise<void>((oui, non) => { const i = new Image(); i.onload = () => { image = i; peindre(); oui(); }; i.onerror = () => non(new Error('image illisible')); i.src = url; }),
        approcher: (p: number) => { approche = p; peindre(); },
        lire: (p: string | null) => { contenu = p; },
    };
    w.BarcodeDetector = class {
        static async getSupportedFormats(): Promise<string[]> { return ['qr_code']; }
        async detect(): Promise<unknown[]> { return contenu ? [{ rawValue: contenu, format: 'qr_code', cornerPoints: [], boundingBox: new DOMRectReadOnly(0, 0, 1, 1) }] : []; }
    };
}

async function scanner(d: ReturnType<typeof lireDonnees>, billet: string): Promise<void> {
    const { data, error } = await serviceClient().from('tickets').select('totp_secret, security_version').eq('id', billet).single();
    if (error || !data) throw new Error(`[film] secret du billet : ${error?.message}`);
    const charge = buildTicketPayload(billet, generateTicketCode(billet, String(data.totp_secret), new Date()));
    const { data: r, error: e } = await serviceClient().rpc('ticket_scan', { p: {
        scanner_id: d.comptes.controleur.id, event_id: d.soir!.evenement, method: 'QR', payload_hash: createHash('sha256').update(charge).digest('hex'), ticket_id: billet,
        totp_ok: true, secret_version: Number(data.security_version), client_key: `film-${randomUUID()}`,
    } });
    if (e || (r as { result?: string } | null)?.result !== 'valid') throw new Error(`[film] entrée : ${e?.message ?? JSON.stringify(r)}`);
}

sequence('entree', async ({ ouvrir }) => {
    const d = await poserLeSoir(), soir = d.soir!;
    for (const b of soir.billets.slice(0, 63)) await scanner(d, b);
    // L'écran de la cliente : son billet du soir, en grand. Le film se passe le 26 juin 2027 : le concert porte cette date le temps de la
    // photo, puis redevient celui d'aujourd'hui, le seul jour où le vrai scanner accepte ses billets.
    const jours = 'start_date::text AS a, start_time::text AS b, end_date::text AS c, end_time::text AS d';
    const [vrai] = await sqlLocal<{ a: string; b: string; c: string; d: string }>(`SELECT ${jours} FROM public.events WHERE id = $1`, [soir.evenement]);
    const dater = (a: string, b: string, c: string, e: string): Promise<unknown> => sqlLocal(`UPDATE public.events SET start_date = $2, start_time = $3, end_date = $4, end_time = $5 WHERE id = $1`, [soir.evenement, a, b, c, e]);
    await dater('2027-06-26', '21:00', '2027-06-27', '02:00').catch((e: unknown) => console.warn(`[film] date du film refusée : ${e instanceof Error ? e.message : String(e)}`));
    const a = await ouvrir('cliente', 'dark');
    await a.aller('/tickets');
    const { data: t } = await serviceClient().from('tickets').select('ticket_number').eq('id', soir.billetAminata).single();
    const vignette = a.page.locator('[data-ev-ticket-thumb]').filter({ hasText: String(t?.ticket_number ?? '') });
    if (await vignette.count()) await vignette.first().getByRole('button').click();
    const qr = a.page.getByRole('button', { name: /agrandir le qr code/i }).first();
    await qr.waitFor({ timeout: 45_000 });
    await qr.click();
    await a.prete();
    await a.photo('entree.cliente', { code: a.page.getByRole('button', { name: /fermer le qr en grand/i }) });
    await dater(vrai.a, vrai.b, vrai.c, vrai.d);
    const ecran = `data:image/jpeg;base64,${fs.readFileSync(path.join(IMAGES, 'entree.cliente', '000.jpg')).toString('base64')}`;

    const p = await ouvrir('controleur', 'dark', { avant: async (x) => { await x.addInitScript(cameraDuFilm); } }), { page } = p;
    await p.aller('/controller/scanner');
    const commencer = page.getByRole('button', { name: /(commencer|reprendre) le contrôle/i }).first();
    await commencer.waitFor({ timeout: 45_000 });
    await p.photo('scanner.depart', { commencer });
    await p.vivre();
    await commencer.click();
    await page.getByText('Présentez le QR').first().waitFor({ timeout: 45_000 });
    const camera = page.getByLabel('Image de la caméra');
    type Camera = { montrer: (u: string) => Promise<void>; approcher: (n: number) => void; lire: (s: string | null) => void };
    await page.evaluate((u) => (window as unknown as { __camera: Camera }).__camera.montrer(u), ecran);
    await p.prete(900);
    await p.photo('scanner.repos', { camera });
    // Le téléphone de la cliente entre dans le champ
    const approches: Record<number, () => Promise<unknown>> = {};
    for (let i = 0; i <= 30; i++) approches[i] = () => page.evaluate((v) => (window as unknown as { __camera: Camera }).__camera.approcher(1 - Math.pow(1 - v, 3)), i / 30);
    await p.etape('scanner.approche', async () => undefined, { puis: approches, pauses: true, max: 46, cadres: { camera } });
    const { data: s } = await serviceClient().from('tickets').select('totp_secret').eq('id', soir.billetAminata).single();
    const charge = buildTicketPayload(soir.billetAminata, generateTicketCode(soir.billetAminata, String(s?.totp_secret), new Date()));
    const valide = page.getByText('Entrée validée').filter({ visible: true }).first();
    await p.etape('scanner.valide', () => page.evaluate((v) => (window as unknown as { __camera: Camera }).__camera.lire(v), charge), {
        depuis: vu(valide), max: 90, calme: 24, cadres: { valide, nom: page.getByText('Aminata Sarr').filter({ visible: true }).first() },
    });
});

sequence('entrees-en-direct', async ({ ouvrir }) => {
    const d = await poserLeSoir(), soir = d.soir!;
    const p = await ouvrir('organisatrice', 'dark', { horloge: false }), { page } = p;
    await p.aller(`/partner/events/${soir.evenement}?tab=entrees`);
    const libelle = page.getByText('Entrées validées', { exact: true }).first();
    await libelle.waitFor({ timeout: 45_000 });
    await centrer(libelle);
    await p.prete(1_500);
    const carte = libelle.locator('xpath=ancestor::*[contains(@class,"rounded")][1]');
    const lireNombre = async (): Promise<number> => Number(/(\d[\d\s]*)/.exec((await carte.innerText()).replace(/entrées validées/i, ''))?.[1]?.replace(/\s/g, '') ?? NaN);
    const depart = await lireNombre();
    if (!Number.isFinite(depart)) throw new Error(`[film] compteur illisible : ${await carte.innerText()}`);
    await p.photo('entrees.0', { carte, libelle });
    const reste = soir.billets.slice(100, 112);
    for (const [i, b] of reste.entries()) {
        await scanner(d, b);
        const attendu = depart + i + 1;
        const seul = await expect.poll(lireNombre, { timeout: 8_000 }).toBe(attendu).then(() => true, () => false);
        if (!seul) {
            console.warn(`[film] entrées : pas de signal temps réel pour ${attendu}, page relue`);
            await p.aller(`/partner/events/${soir.evenement}?tab=entrees`);
            await libelle.waitFor();
            await centrer(libelle);
            await expect.poll(lireNombre, { timeout: 15_000 }).toBe(attendu);
        }
        await new Promise((r) => setTimeout(r, 250));
        await p.photo(`entrees.${i + 1}`, { carte, libelle });
    }
    p.noter('entrees', { depart, nombre: reste.length, images: [], avant: {}, apres: {} });
});

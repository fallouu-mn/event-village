/**
 * Données du film : personnes, événements, salles et restaurant INVENTÉS, posés dans la base Supabase jetable du workflow de
 * vidéo (jamais ailleurs : e2e/support/env.ts refuse toute adresse qui n'est pas locale). Ni seed:test ni seed:demo : l'accueil
 * ne montre que ce qui est écrit ici. Les services salles, tables et commandes ne sont ouverts que dans cette base.
 * Photos : celles de l'application (public/accueil), dans leur taille d'origine ; aucune photo nouvelle.
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { Client } from 'pg';
import { TEST_PASSWORD } from '../../tests/helpers/fixture-data';
import { e2eConfig } from '../../e2e/support/env';
import { createPublishedEvent, rpcOk, serviceClient } from '../../e2e/support/service';
import { dakarParts } from '../../e2e/support/parcours';

const RACINE = process.cwd();
export const DOSSIER = path.join(RACINE, '.video');
const FICHIER = path.join(DOSSIER, 'donnees.json');
const PHOTOS = path.join(RACINE, 'video/donnees/photos');

export type Cle = 'organisatrice' | 'cliente' | 'controleur' | 'livreur' | 'restauratrice';
export interface Compte { id: string; email: string; local: string; prenom: string; nom: string }
export interface Donnees {
    superadmin: string;
    comptes: Record<Cle, Compte>;
    foule: string[];
    organisateurId: string;
    concert: string;
    soir: { evenement: string; billets: string[]; billetAminata: string } | null;
    salle: string;
    restaurant: string;
    zone: string;
    plats: Record<'thieb' | 'yassa' | 'dibi', string>;
}

export function lireDonnees(): Donnees {
    return JSON.parse(fs.readFileSync(FICHIER, 'utf8')) as Donnees;
}
function ecrire(d: Donnees): void {
    fs.mkdirSync(DOSSIER, { recursive: true });
    fs.writeFileSync(FICHIER, JSON.stringify(d, null, 1));
}

/** SQL direct dans la base LOCALE (hôte vérifié), pour ce qu'aucune fonction ne permet : heures crédibles, mise à la une offerte. */
export async function sqlLocal<T extends Record<string, unknown>>(texte: string, valeurs: unknown[] = []): Promise<T[]> {
    e2eConfig();
    const url = process.env.SUPABASE_DB_URL ?? '';
    if (!['localhost', '127.0.0.1'].includes(new URL(url).hostname)) throw new Error('[film] SUPABASE_DB_URL non locale');
    const c = new Client({ connectionString: url, application_name: 'ev-film' });
    await c.connect();
    try {
        await c.query('BEGIN');
        await c.query(`SELECT set_config('event_village.order_flow', 'on', true)`);
        const r = await c.query(texte, valeurs);
        await c.query('COMMIT');
        return r.rows as T[];
    } finally {
        await c.end();
    }
}

async function compte(prenom: string, nom: string, telephone: string, role: string): Promise<Compte> {
    const s = serviceClient();
    const email = `${prenom}.${nom}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() + '@film.eventvillage.test';
    const { data, error } = await s.auth.admin.createUser({
        email, password: TEST_PASSWORD, email_confirm: true, phone: `+221${telephone}`, phone_confirm: true,
        user_metadata: { first_name: prenom, last_name: nom, phone: `+221${telephone}`, is_demo_fixture: true },
    });
    if (error || !data.user) throw new Error(`[film] compte ${email} : ${error?.message}`);
    const id = data.user.id;
    const { error: e1 } = await s.from('users').upsert({
        id, first_name: prenom, last_name: nom, phone: `+221${telephone}`, email, role, status: 'ACTIF', referral_status: 'STANDARD',
        phone_verified_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    }, { onConflict: 'id' });
    if (e1) throw new Error(`[film] profil ${email} : ${e1.message}`);
    await s.rpc('notif_optional_consent_set', { p_user: id, p_accept: true });
    const { error: e2 } = await s.from('user_roles').upsert([...new Set(['CLIENT', role])].map((r) => ({ user_id: id, role: r })), { onConflict: 'user_id,role' });
    if (e2) throw new Error(`[film] rôle ${email} : ${e2.message}`);
    return { id, email, local: telephone, prenom, nom };
}

async function partenaire(c: Compte, nom: string, description: string, adresse: string, activites: string[]): Promise<string> {
    const s = serviceClient();
    const { data: plan } = await s.from('subscription_plans').select('id').eq('code', 'STARTER').maybeSingle();
    const { data, error } = await s.from('partners').insert({
        user_id: c.id, company_name: nom, commercial_name: nom, description, address: adresse, city: 'Dakar', phone: `+221${c.local}`, email: c.email,
        is_verified: true, status: 'VALIDE', subscription_plan_id: plan?.id ?? null,
        trial_started_at: new Date(Date.now() - 20 * 86_400_000).toISOString(), trial_ends_at: new Date(Date.now() + 60 * 86_400_000).toISOString(),
    }).select('id').single();
    if (error || !data) throw new Error(`[film] partenaire ${nom} : ${error?.message}`);
    for (const a of activites) {
        const { error: e } = await s.from('partner_activities').upsert({ partner_id: data.id, activity_type: a, is_active: true }, { onConflict: 'partner_id,activity_type' });
        if (e) console.warn(`[film] activité ${a} : ${e.message}`);
    }
    return String(data.id);
}

export async function deposer(dossier: 'events' | 'halls' | 'venues' | 'products', partenaireId: string, photo: string): Promise<string> {
    const octets = fs.readFileSync(path.join(PHOTOS, `${photo}.webp`));
    const chemin = `${dossier}/${partenaireId}/${Date.now()}_${randomUUID().replace(/-/g, '').slice(0, 8)}.webp`;
    const stock = serviceClient().storage.from('public-images');
    const { error } = await stock.upload(chemin, octets, { contentType: 'image/webp', upsert: false });
    if (error) throw new Error(`[film] dépôt de ${photo} : ${error.message}`);
    return stock.getPublicUrl(chemin).data.publicUrl;
}

const reglage = async (cle: string, valeur: unknown, acteur: string): Promise<void> => {
    const { data, error } = await serviceClient().rpc('finance_setting_set', { p_key: cle, p_value: { value: valeur }, p_actor: acteur, p_reason: 'Base jetable du tournage de la vidéo de présentation' });
    if (error || (data as { ok?: boolean } | null)?.ok !== true) throw new Error(`[film] réglage ${cle} : ${error?.message ?? JSON.stringify(data)}`);
};

/** Une étape dont le film peut se passer : son échec est écrit, pas fatal. */
async function facultatif(nom: string, f: () => Promise<unknown>): Promise<void> {
    try { await f(); } catch (e) { console.warn(`[film] FACULTATIF « ${nom} » : ${e instanceof Error ? e.message : String(e)}`); }
}

export async function poser(): Promise<Donnees> {
    const s = serviceClient();
    const superadmin = await compte('Régie', 'Film', '700000001', 'SUPERADMIN');
    const organisatrice = await compte('Ndèye', 'Faye', '700000002', 'PARTENAIRE');
    const restauratrice = await compte('Khady', 'Ndour', '700000003', 'PARTENAIRE');
    const cliente = await compte('Aminata', 'Sarr', '700000004', 'CLIENT');
    const controleur = await compte('Ibou', 'Diatta', '700000005', 'CONTROLEUR');
    const livreur = await compte('Modou', 'Fall', '700000006', 'CLIENT');
    const foule: string[] = [];
    for (const [i, [p, n]] of ([['Awa', 'Diop'], ['Cheikh', 'Sow'], ['Mariama', 'Ba']] as const).entries()) foule.push((await compte(p, n, `70000001${i}`, 'CLIENT')).id);

    for (const cle of ['features.halls_enabled', 'features.tables_enabled', 'features.orders_enabled']) await reglage(cle, true, superadmin.id);
    await facultatif('contrôle ouvert dès le matin', () => reglage('access.scan_window_before_hours', 48, superadmin.id));

    // ── Le concert et les autres sorties de l'accueil ──
    const org = await partenaire(organisatrice, 'Ndeggo Productions', 'Concerts et soirées à Dakar.', 'Almadies, Dakar', ['ORGANISATEUR']);
    const sortie = async (o: { titre: string; description: string; photo: string; jour: string; heure: string; fin: [string, string]; lieu: string; places: Array<[string, number, number]> }): Promise<string> =>
        createPublishedEvent({
            partnerUserId: organisatrice.id, superadminId: superadmin.id, title: o.titre, description: o.description,
            startDate: o.jour, startTime: `${o.heure}:00`, endDate: o.fin[0], endTime: `${o.fin[1]}:00`, location: o.lieu, city: 'Dakar', capacity: 1500,
            imageUrl: await deposer('events', org, o.photo), latitude: 14.7392, longitude: -17.5021,
            categories: o.places.map(([name, price, total]) => ({ name, price, total })),
        });
    const concert = await sortie({
        titre: 'Mbalax sous les étoiles', photo: 'mbalax', jour: '2027-06-26', heure: '21:00', fin: ['2027-06-27', '02:00'], lieu: 'Esplanade des Filaos',
        description: 'Une nuit de mbalax en plein air, face à la mer. Sabar, guitares et voix de Dakar jusqu’au bout de la nuit.',
        places: [['Standard', 5000, 900], ['VIP', 15000, 150]],
    });
    await sortie({ titre: 'Djembé au crépuscule', photo: 'djembe', jour: '2027-07-03', heure: '18:30', fin: ['2027-07-03', '22:00'], lieu: 'Plage des Filaos', description: 'Percussions et danse au coucher du soleil, les pieds dans le sable.', places: [['Entrée', 3000, 300]] });
    await sortie({ titre: 'La Nuit des Voix', photo: 'voix', jour: '2027-07-16', heure: '20:00', fin: ['2027-07-16', '23:30'], lieu: 'Théâtre de Verdure des Filaos', description: 'Les plus belles voix de la nouvelle scène, en acoustique.', places: [['Entrée', 4000, 400]] });
    await sqlLocal(
        `WITH o AS (INSERT INTO public.promotion_orders (partner_id, event_id, plan_code, days, start_day, end_day, kind, status, list_price, amount_paid, reason, activated_at)
                    VALUES ($1, $2, 'OFFERT', 3, current_date, current_date + 2, 'OFFERT', 'ACTIVE', 0, 0, 'Tournage de la vidéo de présentation', now()) RETURNING id)
         INSERT INTO public.promotion_days (day, slot, order_id, event_id)
         SELECT g.day::date, 1, o.id, $2 FROM o, generate_series(current_date, current_date + 2, interval '1 day') AS g(day)`, [org, concert]);

    // ── Les salles ──
    const salleDe = async (o: { nom: string; description: string; capacite: number; prix: number; adresse: string; photos: string[] }): Promise<string> => {
        const images: string[] = [];
        for (const p of o.photos) images.push(await deposer('halls', org, p));
        const { data, error } = await s.from('halls').insert({
            partner_id: org, name: o.nom, description: o.description, capacity: o.capacite, price_per_day: o.prix, price_per_hour: null,
            deposit_mode: 'POURCENTAGE', deposit_value: 40, cancellation_policy: 'SOUPLE', address: o.adresse, city: 'Dakar', latitude: 14.7466, longitude: -17.5141,
            amenities: ['Climatisation', 'Sonorisation', 'Piste de danse', 'Cuisine équipée', 'Parking surveillé', 'Groupe électrogène'], images, is_active: true,
        }).select('id').single();
        if (error || !data) throw new Error(`[film] salle ${o.nom} : ${error?.message}`);
        await rpcOk('hall_validation_decide', { actor_id: superadmin.id, hall_id: String(data.id), decision: 'VALIDER', reason: null });
        return String(data.id);
    };
    await salleDe({ nom: 'Salle Ndaje', description: 'Grande salle de spectacle avec scène et lumières.', capacite: 600, prix: 600_000, adresse: 'Route des Almadies', photos: ['ndaje'] });
    const salle = await salleDe({ nom: 'Les Jardins de Ngor', description: 'Un grand salon fleuri pour les mariages, les baptêmes et les belles tablées, à deux pas de la plage.', capacite: 350, prix: 450_000, adresse: 'Ngor, Dakar', photos: ['jardins-1', 'jardins-2', 'jardins-3'] });
    // Quelques samedis déjà pris : le calendrier d'une salle demandée
    for (const jour of ['2027-07-03', '2027-07-17']) {
        await facultatif(`salle prise le ${jour}`, async () => {
            const r = await rpcOk('hall_reserve', { client_id: foule[0], hall_id: salle, mode: 'JOUR', start_date: jour, units: 1, start_time: null, notes: null });
            const x = `${Date.now()}-${randomUUID().slice(0, 8)}`;
            const p = await rpcOk('hall_payment_create', { client_id: foule[0], reservation_id: r.reservation_id, part: 'ACOMPTE', operator: 'WAVE', payer_phone: '700000010', transaction_id: `TX-EV-${x}`, external_order_id: `ORD-EV-${x}` });
            const { data, error } = await s.rpc('hall_payment_confirm', { p_payment_id: p.payment_id, p_source: 'FILM' });
            if (error) throw new Error(error.message);
            console.log(`[film] ${jour} : ${JSON.stringify(data).slice(0, 200)}`);
        });
    }

    // ── Le restaurant, ses plats du jour, son livreur ──
    const resto = await partenaire(restauratrice, 'Le Bol de Khady', 'Cuisine de maison, au feu de bois.', 'Ouakam, Dakar', ['RESTAURANT']);
    const { data: lieu, error: eLieu } = await s.from('venues').insert({
        partner_id: resto, kind: 'RESTAURANT', name: 'Le Bol de Khady', description: 'Les plats de la maison, servis au bol ou livrés chauds.', address: 'Ouakam, Dakar', city: 'Dakar',
        latitude: 14.7241, longitude: -17.4887, confirmation_mode: 'AUTO', photos: [await deposer('venues', resto, 'bol')],
    }).select('id').single();
    if (eLieu || !lieu) throw new Error(`[film] restaurant : ${eLieu?.message}`);
    const restaurant = String(lieu.id), a = restauratrice.id;
    await rpcOk('venue_hours_set', { actor_id: a, venue_id: restaurant, hours: [1, 2, 3, 4, 5, 6, 7].map((weekday) => ({ weekday, opens_at: '00:00', closes_at: '24:00' })) });
    await rpcOk('venue_validation_decide', { actor_id: superadmin.id, venue_id: restaurant, decision: 'VALIDER', reason: null });
    await rpcOk('order_venue_settings_set', { actor_id: a, venue_id: restaurant, orders_open: true, modes: ['LIVRAISON', 'RETRAIT'], deposit_allowed: false, deposit_percent: null, pay_on_handover: false, prep_minutes: 20 });
    const z = await rpcOk('order_delivery_zone_set', { actor_id: a, venue_id: restaurant, name: 'Ouakam – Mermoz', fee: 1_000, min_order: 0 });
    const plat = async (nom: string, description: string, prix: number, photo: string | null): Promise<string> => {
        const { data, error } = await s.from('products').insert({
            partner_id: resto, venue_id: restaurant, status: 'DISPONIBLE', name: nom, description, price: prix, is_daily_special: true,
            images: photo ? [await deposer('products', resto, photo)] : [],
        }).select('id').single();
        if (error || !data) throw new Error(`[film] plat ${nom} : ${error?.message}`);
        await rpcOk('order_daily_portions_set', { actor_id: a, product_id: String(data.id), portions: 30 });
        return String(data.id);
    };
    const plats = {
        thieb: await plat('Thiéboudienne', 'Riz rouge, poisson et légumes du marché.', 3000, null),
        yassa: await plat('Yassa poulet', 'Poulet au citron et aux oignons fondants, riz blanc.', 3000, 'yassa'),
        dibi: await plat('Dibi d’agneau', 'Agneau grillé au feu de bois, oignons et moutarde.', 4500, null),
    };
    const inv = await rpcOk('order_courier_invite', { actor_id: a, phone: `+221${livreur.local}` });
    await rpcOk('order_courier_respond', { actor_id: livreur.id, invitation_id: inv.invitation_id, accept: true });

    const d: Donnees = {
        superadmin: superadmin.id, comptes: { organisatrice, cliente, controleur, livreur, restauratrice }, foule, organisateurId: org, concert, soir: null, salle, restaurant,
        zone: String((z.zone as Record<string, unknown>).id), plats,
    };
    ecrire(d);
    return d;
}

/**
 * Le soir du concert : même titre, mais aujourd'hui, pour le vrai scanner et les vraies entrées en direct. Posé après le tournage de
 * l'accueil (qui ne montre donc qu'un seul concert). Billets gratuits émis par la vraie fonction, une partie déjà entrée.
 */
export async function poserLeSoir(): Promise<Donnees> {
    const d = lireDonnees();
    if (d.soir) return d;
    const { organisatrice, cliente, controleur } = d.comptes;
    const maintenant = new Date();
    const vingtEtUne = new Date(maintenant); vingtEtUne.setUTCHours(21, 0, 0, 0);
    const debut = vingtEtUne.getTime() - maintenant.getTime() > 20 * 60_000 ? vingtEtUne : new Date(Math.ceil((maintenant.getTime() + 30 * 60_000) / 300_000) * 300_000);
    const a = dakarParts(debut), z = dakarParts(new Date(debut.getTime() + 5 * 3_600_000));
    const evenement = await createPublishedEvent({
        partnerUserId: organisatrice.id, superadminId: d.superadmin, title: 'Mbalax sous les étoiles', description: 'Une nuit de mbalax en plein air, face à la mer.',
        startDate: a.date, startTime: `${a.time}:00`, endDate: z.date, endTime: `${z.time}:00`, location: 'Esplanade des Filaos', city: 'Dakar', capacity: 1500,
        imageUrl: await deposer('events', d.organisateurId, 'mbalax'), latitude: 14.7392, longitude: -17.5021,
        categories: [{ name: 'Standard', price: 0, total: 900, maxPerOrder: 50 }],
    });
    const s = serviceClient();
    const { data: cat, error: eCat } = await s.from('ticket_categories').select('id').eq('event_id', evenement).single();
    if (eCat || !cat) throw new Error(`[film] catégorie du soir : ${eCat?.message}`);
    const prendre = async (qui: string, n: number): Promise<string[]> => {
        const { data, error } = await s.rpc('free_tickets_claim', { p_user_id: qui, p_event_id: evenement, p_items: [{ category_id: cat.id, quantity: n }] });
        const r = data as { ok?: boolean; ticket_ids?: string[] } | null;
        if (error || r?.ok !== true || !r.ticket_ids?.length) throw new Error(`[film] billets du soir : ${error?.message ?? JSON.stringify(data)}`);
        return r.ticket_ids;
    };
    const [billetAminata] = await prendre(cliente.id, 1);
    const billets: string[] = [];
    for (const f of d.foule) billets.push(...await prendre(f, 50));
    const { error } = await s.from('event_controllers').upsert({ event_id: evenement, user_id: controleur.id, can_accept_cash: false, created_by: organisatrice.id }, { onConflict: 'event_id,user_id' });
    if (error) throw new Error(`[film] contrôleur du soir : ${error.message}`);
    d.soir = { evenement, billets, billetAminata };
    ecrire(d);
    return d;
}
